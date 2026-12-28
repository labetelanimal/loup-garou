import {
  apply,
  newRoom,
  player,
  narratorView,
  playerView,
  validName,
  RuleError,
  type Room,
  type Action,
  type View,
} from './engine';
export type Presence = { session: string; player_id: string | null };
export interface LgStore {
  prepare(sql: string): {
    bind(...args: unknown[]): {
      first<T>(): Promise<T | null>;
      all<T>(): Promise<{ results: T[] }>;
      run(): Promise<{ meta: { changes: number } }>;
    };
  };
  /** Temps réel : une base par salle. Le code, les connexions et les quotas viennent de l'hôte. */
  live?: {
    code: string;
    online(): Presence[];
    limit(key: string, max: number, period: number): Promise<boolean>;
  };
}
type Auth = { hash: string; playerId: string | null };
type Envelope = {
  game: Room;
  pinHash: string;
  longSecret?: boolean;
  lastBadge?: number;
  salt: string;
  auth: Record<string, Auth>;
  transfers: Record<string, number>;
  recent: Record<string, string>;
};
type Row = { code: string; state: string; revision: number; updated_at: number };
export const AGE = 7 * 86400000;
const headers = {
  'Cache-Control': 'no-store, private, max-age=0',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};
function reply(data: unknown, status = 200, cookie?: string) {
  return Response.json(data, {
    status,
    headers: { ...headers, ...(cookie ? { 'Set-Cookie': cookie } : {}) },
  });
}
const random = (n = 32) =>
  Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => x.toString(16).padStart(2, '0')).join(
    '',
  );
async function hash(v: string) {
  return Array.from(
    new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))),
    (x) => x.toString(16).padStart(2, '0'),
  ).join('');
}
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newSecret() {
  return Array.from(crypto.getRandomValues(new Uint8Array(12)), (v) => alphabet[v % 32]).join('');
}

// Check character for a single typo or an adjacent swap. Never correct a code automatically.
export function roomCode(bytes = crypto.getRandomValues(new Uint8Array(5))) {
  const shift = (v: number) => ((v << 1) & 31) ^ (v & 16 ? 5 : 0);
  let check = 0;
  let code = '';
  for (const byte of bytes) {
    const symbol = byte % 32;
    code += alphabet[symbol];
    check = shift(check) ^ symbol;
  }
  return code + alphabet[shift(check)];
}
function codeOf(v: unknown) {
  if (typeof v !== 'string' || !/^[A-HJ-NP-Z2-9]{6}$/.test(v))
    throw new RuleError('Le code de salle contient 6 lettres ou chiffres.');
  return v;
}
function sessionOf(v: unknown) {
  return typeof v === 'string' && /^[a-f0-9]{24}$/.test(v) ? v : null;
}
function tokenOf(req: Request, id: string | null) {
  if (!id) return null;
  return (
    req.headers.get('cookie')?.match(new RegExp(`(?:^|;\\s*)lg_${id}=([a-f0-9]{64})(?:;|$)`))?.[1] ??
    null
  );
}
function cookieOf(req: Request, id: string, token: string) {
  return `lg_${id}=${token}; HttpOnly; SameSite=Strict; Path=/api/werewolf; Max-Age=604800${new URL(req.url).protocol === 'https:' ? '; Secure' : ''}`;
}
async function read(db: LgStore, code: string) {
  return db
    .prepare('SELECT code,state,revision,updated_at FROM lg_rooms WHERE code=? AND updated_at>?')
    .bind(code, Date.now() - AGE)
    .first<Row>();
}
async function authorize(req: Request, e: Envelope, session: string | null) {
  const token = tokenOf(req, session);
  if (!token || !session || !e.auth[session] || e.auth[session].hash !== (await hash(token)))
    return null;
  return e.auth[session];
}
async function limit(db: LgStore, key: string, max: number, period: number) {
  if (db.live) return db.live.limit(key, max, period);
  const now = Date.now();
  const row = await db
    .prepare(
      'INSERT INTO lg_limits (key,count,expires) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN expires<? THEN 1 ELSE count+1 END, expires=CASE WHEN expires<? THEN ? ELSE expires END RETURNING count',
    )
    .bind(key, now + period, now, now, now + period)
    .first<{ count: number }>();
  return !!row && row.count <= max;
}
async function heartbeat(db: LgStore, code: string, session: string, auth: Auth) {
  await db
    .prepare(
      'INSERT INTO lg_presence (session,room_code,player_id,seen_at) VALUES (?,?,?,?) ON CONFLICT(session) DO UPDATE SET seen_at=excluded.seen_at, room_code=excluded.room_code,player_id=excluded.player_id WHERE lg_presence.seen_at<?',
    )
    .bind(session, code, auth.playerId, Date.now(), Date.now() - 8000)
    .run();
}
async function onlineSeats(db: LgStore, code: string) {
  const recent = await db
    .prepare('SELECT session,player_id FROM lg_presence WHERE room_code=? AND seen_at>?')
    .bind(code, Date.now() - 30000)
    .all<Presence>();
  return [...recent.results, ...(db.live?.online() ?? [])];
}
async function view(db: LgStore, e: Envelope, session: string, revision: number): Promise<View> {
  const auth = e.auth[session];
  const online = await onlineSeats(db, e.game.code);
  const present = [
    ...new Set(
      online.flatMap((p) =>
        p.player_id && e.auth[p.session]?.playerId === p.player_id ? [p.player_id] : [],
      ),
    ),
  ];
  return {
    ...(auth.playerId === null ? narratorView(e.game) : playerView(e.game, auth.playerId)),
    session,
    revision,
    online: present,
    serverTime: Date.now(),
  };
}
/** Vues à pousser aux connexions déjà authentifiées ; null si la place n'existe plus. */
export async function seatViews(db: LgStore, code: string, sessions: string[]) {
  const row = await read(db, code);
  const e: Envelope | null = row && JSON.parse(row.state);
  return Promise.all(
    sessions.map(async (session) => {
      const auth = e?.auth[session];
      if (!row || !e || !auth) return null;
      if (auth.playerId && !e.game.players.some((p) => p.id === auth.playerId)) return null;
      return view(db, e, session, row.revision);
    }),
  );
}
export async function handleWerewolf(req: Request, db: LgStore): Promise<Response> {
  try {
    const url = new URL(req.url);
    const origin = req.headers.get('origin');
    if (origin && origin !== url.origin) return reply({ error: 'Origine non autorisée.' }, 403);
    if (req.method === 'GET') {
      const code = codeOf(url.searchParams.get('code'));
      const session = sessionOf(url.searchParams.get('session'));
      if (!session) return reply({ error: 'Rejoins la salle pour retrouver ta place.' }, 401);
      const row = await read(db, code);
      if (!row) return reply({ error: 'Salle introuvable ou expirée après 7 jours sans action.' }, 404);
      const e: Envelope = JSON.parse(row.state);
      const auth = await authorize(req, e, session);
      if (!auth)
        return reply(
          {
            missingCookie: Boolean(e.auth[session]) && !tokenOf(req, session),
            error: 'Tu as été déconnecté de cette salle. Ta place a été retirée ou reprise ailleurs.',
          },
          401,
        );
      if (auth.playerId && !e.game.players.some((p) => p.id === auth.playerId))
        return reply({ error: 'Tu as été retiré de cette salle.' }, 403);
      await heartbeat(db, code, session, auth);
      return reply(await view(db, e, session, row.revision));
    }
    if (req.method !== 'POST') return reply({ error: 'Méthode non autorisée.' }, 405);
    if (!req.headers.get('content-type')?.startsWith('application/json'))
      return reply({ error: 'Format de requête invalide.' }, 415);
    const raw = await req.text();
    if (raw.length > 16000) return reply({ error: 'Requête trop longue.' }, 413);
    const b = JSON.parse(raw);
    if (!b || typeof b !== 'object' || Array.isArray(b))
      return reply({ error: 'Requête invalide.' }, 400);
    const op = b.operation;
    if (!['create', 'join', 'recover', 'action', 'acknowledge'].includes(op))
      return reply({ error: 'Opération inconnue.' }, 400);
    let session = sessionOf(b.session);
    let cookie: string | undefined;
    const ip = await hash(req.headers.get('cf-connecting-ip') ?? 'local-preview');
    if (op === 'create') {
      if (!(await limit(db, `create:${ip}`, 30, 3600000)))
        return reply({ error: 'Trop de créations de salles. Réessaie dans une heure.' }, 429);
      const expected = b.expected;
      const token = random();
      session = random(12);
      const pin = newSecret();
      const salt = random();
      for (let attempt = 0; attempt < (db.live ? 1 : 16); attempt++) {
        const code = db.live?.code ?? roomCode();
        const game = newRoom(code, expected);
        const e: Envelope = {
          game,
          pinHash: await hash(salt + pin),
          longSecret: true,
          salt,
          auth: { [session]: { hash: await hash(token), playerId: null } },
          transfers: {},
          recent: {},
        };
        const inserted = await db
          .prepare('INSERT OR IGNORE INTO lg_rooms (code,state,revision,updated_at) VALUES (?,?,0,?)')
          .bind(code, JSON.stringify(e), Date.now())
          .run();
        if (inserted.meta.changes) {
          await heartbeat(db, code, session, e.auth[session]);
          if (!db.live) {
            await db
              .prepare('DELETE FROM lg_rooms WHERE updated_at<?')
              .bind(Date.now() - AGE)
              .run();
            await db
              .prepare('DELETE FROM lg_presence WHERE seen_at<?')
              .bind(Date.now() - AGE)
              .run();
            await db.prepare('DELETE FROM lg_limits WHERE expires<?').bind(Date.now()).run();
          }
          return reply({ ...(await view(db, e, session, 0)), pin }, 201, cookieOf(req, session, token));
        }
      }
      return reply({ error: 'Impossible de créer une salle. Réessaie.' }, 503);
    }
    const code = codeOf(b.code);
    const pin = typeof b.pin === 'string' ? b.pin.replace(/[ -]/g, '').toUpperCase() : '';
    const legacy = /^[0-9]{6}$/.test(pin);
    if (op === 'recover') {
      if (!legacy && !/^[A-HJ-NP-Z2-9]{12}$/.test(pin))
        return reply({ error: 'Vérifie le format du code narrateur.' }, 400);
      // Old, short PINs still require a network quota. New high-entropy secrets have
      // independent browser budgets; no public room code can lock out the whole table.
      const browser =
        typeof b.browser === 'string' && /^[a-f0-9]{32}$/.test(b.browser)
          ? await hash(b.browser)
          : null;
      const scope = legacy ? 'legacy:' + ip : browser ? 'device:' + browser : 'network:' + ip;
      if (!(await limit(db, 'recovery:' + scope, 5, 900000)))
        return reply(
          { error: 'Trop de tentatives. Réessaie dans 15 minutes depuis ce navigateur.' },
          429,
        );
    }
    if (op === 'join' && !(await limit(db, `join:${ip}`, 180, 900000)))
      return reply({ error: 'Trop de tentatives. Réessaie dans 15 minutes.' }, 429);
    for (let attempt = 0; attempt < (op === 'acknowledge' ? 24 : 4); attempt++) {
      const row = await read(db, code);
      if (!row) return reply({ error: 'Salle introuvable ou expirée.' }, 404);
      const e: Envelope = JSON.parse(row.state);
      let auth = await authorize(req, e, session);
      if (op === 'join') {
        if (auth && session) {
          await heartbeat(db, code, session, auth);
          return reply(await view(db, e, session, row.revision));
        }
        const name = validName(b.name);
        let p = e.game.players.find(
          (p) => p.name.toLocaleLowerCase('fr') === name.toLocaleLowerCase('fr'),
        );
        if (p) {
          // Restore a seat after storage loss only with its original HttpOnly proof.
          for (const [id, owner] of Object.entries(e.auth)) {
            if (owner.playerId !== p.id || !(await authorize(req, e, id))) continue;
            await heartbeat(db, code, id, owner);
            return reply(await view(db, e, id, row.revision));
          }
          if (!e.transfers[p.id] || e.transfers[p.id] < Date.now())
            return reply(
              {
                error:
                  'Ce pseudo est déjà utilisé. Choisis une variante ou demande au narrateur d’autoriser la reconnexion.',
              },
              409,
            );
          delete e.transfers[p.id];
          for (const [key, value] of Object.entries(e.auth))
            if (value.playerId === p.id) delete e.auth[key];
        } else {
          if (!['lobby', 'configuration'].includes(e.game.phase))
            return reply(
              {
                error:
                  'La partie a commencé. Le narrateur peut autoriser la récupération d’une place existante.',
              },
              409,
            );
          if (e.game.players.length >= e.game.expected)
            return reply({ error: 'La salle a atteint le nombre de joueurs prévu.' }, 409);
          p = player(crypto.randomUUID(), name);
          e.game.players.push(p);
          e.game.config.seatsConfirmed = false;
        }
        e.lastBadge = Math.max(e.lastBadge ?? 0, ...e.game.players.map((q) => q.badge ?? 0)) + 1;
        p.badge = e.lastBadge;
        session = random(12);
        const token = random();
        auth = { hash: await hash(token), playerId: p.id };
        e.auth[session] = auth;
        cookie = cookieOf(req, session, token);
      } else if (op === 'recover') {
        if (!!e.longSecret === legacy || (await hash(e.salt + pin)) !== e.pinHash)
          return reply({ error: 'Code de salle ou code narrateur incorrect.' }, 403);
        for (const [key, value] of Object.entries(e.auth))
          if (value.playerId === null) delete e.auth[key];
        session = random(12);
        const token = random();
        auth = { hash: await hash(token), playerId: null };
        e.auth[session] = auth;
        cookie = cookieOf(req, session, token);
      } else {
        if (!auth || !session)
          return reply({ error: 'Cette place n’est pas autorisée sur cet appareil.' }, 401);
        if (typeof b.requestId !== 'string' || !/^[a-zA-Z0-9-]{16,80}$/.test(b.requestId))
          return reply({ error: 'Identifiant d’action invalide.' }, 400);
        const key = session + ':' + b.requestId;
        const digest = await hash(JSON.stringify([op, b.action ?? null]));
        if (e.recent[key]) {
          if (e.recent[key] !== digest)
            return reply({ error: 'Cet identifiant a déjà servi pour une autre action.' }, 409);
          return reply(await view(db, e, session, row.revision));
        }
        if (op === 'action' && auth.playerId !== null)
          return reply({ error: 'Seul le narrateur peut piloter la partie.' }, 403);
        // Reading one's card is a commutative update: several players may confirm together.
        if (op === 'action' && b.revision !== row.revision)
          return reply({ error: 'La salle a avancé. Vérifie la mise à jour puis réessaie.' }, 409);
        if (op === 'acknowledge') {
          if (auth.playerId === null)
            return reply({ error: 'Le narrateur ne reçoit pas de carte.' }, 403);
          const p = e.game.players.find((p) => p.id === auth!.playerId);
          if (!p || !p.alive || e.game.phase !== 'discovery')
            return reply({ error: 'Tu ne peux pas modifier la partie à ce moment.' }, 403);
          // Clients predating dealId can still finish their current discovery.
          if (b.dealId !== undefined && b.dealId !== (e.game.dealId ?? null))
            return reply({ error: 'Cette carte appartient à la partie précédente.' }, 409);
          if (p.read) return reply(await view(db, e, session, row.revision));
          p.read = true;
        } else {
          if (auth.playerId !== null)
            return reply({ error: 'Seul le narrateur peut piloter la partie.' }, 403);
          const a = b.action as Action;
          if (!a || typeof a !== 'object' || Array.isArray(a))
            return reply({ error: 'Action invalide.' }, 400);
          if (a.type === 'transfer') {
            const p = e.game.players.find((p) => p.id === a.id);
            if (!p) return reply({ error: 'Joueur introuvable.' }, 400);
            e.transfers[p.id] = Date.now() + 300000;
          } else {
            if (a.type === 'start') {
              const presence = await onlineSeats(db, code);
              if (
                !e.game.players.every((p) =>
                  presence.some(
                    (q) => q.player_id === p.id && e.auth[q.session]?.playerId === p.id,
                  ),
                )
              )
                return reply(
                  { error: 'Tous les joueurs doivent être connectés pour lancer la partie.' },
                  409,
                );
            }
            e.game = apply(e.game, a);
            if (a.type === 'remove' && typeof a.id === 'string') {
              delete e.transfers[a.id];
              for (const [key, value] of Object.entries(e.auth))
                if (value.playerId === a.id) delete e.auth[key];
            }
          }
        }
        e.recent[key] = digest;
        const keys = Object.keys(e.recent);
        for (const old of keys.slice(0, Math.max(0, keys.length - 150))) delete e.recent[old];
      }
      const saved = await db
        .prepare(
          'UPDATE lg_rooms SET state=?, revision=revision+1, updated_at=? WHERE code=? AND revision=?',
        )
        .bind(JSON.stringify(e), Date.now(), code, row.revision)
        .run();
      if (saved.meta.changes && session && auth) {
        await heartbeat(db, code, session, auth);
        return reply(await view(db, e, session, row.revision + 1), 200, cookie);
      }
    }
    return reply({ error: 'Une autre action a modifié la salle. Actualise et réessaie.' }, 409);
  } catch (e) {
    if (e instanceof RuleError) return reply({ error: e.message }, 400);
    if (e instanceof SyntaxError) return reply({ error: 'Requête invalide.' }, 400);
    console.error('Werewolf request failed', e instanceof Error ? e.message : 'unknown');
    return reply({ error: 'La connexion à la salle est momentanément indisponible. Réessaie.' }, 503);
  }
}
