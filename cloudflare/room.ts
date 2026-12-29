import { DurableObject } from 'cloudflare:workers';
import { AGE, handleWerewolf, seatViews, type LgStore, type Presence } from '../lib/werewolf/api';

export type Env = {
  ASSETS: Fetcher;
  ROOMS: DurableObjectNamespace<Room>;
  QUOTAS: DurableObjectNamespace<Quota>;
  EMAIL: SendEmail;
};
type Seat = { code: string; session: string; playerId: string | null; at: number };
// L'interface envoie « sync » toutes les 25 s tant que l'écran est allumé.
const SILENT = 60000;
const MAX_TABS = 3;

/** Une salle : son état, sa base et les téléphones connectés. Dort dès que rien ne bouge. */
export class Room extends DurableObject<Env> {
  private created = false;

  private exists() {
    // Une salle inexistante ne doit rien écrire : n'importe qui peut essayer des codes.
    this.created ||=
      this.ctx.storage.sql
        .exec("SELECT 1 FROM sqlite_master WHERE type='table' AND name='lg_rooms'")
        .toArray().length > 0;
    return this.created;
  }
  private create() {
    this.ctx.storage.sql.exec(
      `CREATE TABLE IF NOT EXISTS lg_presence (session TEXT PRIMARY KEY, room_code TEXT NOT NULL, player_id TEXT, seen_at INTEGER NOT NULL) WITHOUT ROWID;
       CREATE TABLE IF NOT EXISTS lg_rooms (code TEXT PRIMARY KEY, state TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL) WITHOUT ROWID;`,
    );
    this.created = true;
  }
  private exec(query: string, args: unknown[]) {
    if (!this.exists()) return { results: [], changes: 0 };
    const cursor = this.ctx.storage.sql.exec(query, ...(args as SqlStorageValue[]));
    return { results: cursor.toArray(), changes: cursor.rowsWritten };
  }
  private store(code: string): LgStore {
    return {
      prepare: (query) => ({
        bind: (...args) => ({
          first: async <T>() => (this.exec(query, args).results[0] ?? null) as T | null,
          all: async <T>() => ({ results: this.exec(query, args).results as T[] }),
          run: async () => ({ meta: { changes: this.exec(query, args).changes } }),
        }),
      }),
      live: {
        code,
        online: () => this.online(),
        limit: (key, max, period) =>
          this.env.QUOTAS.get(this.env.QUOTAS.idFromName(key)).hit(max, period),
      },
    };
  }
  private seats() {
    return this.ctx
      .getWebSockets()
      .filter((ws) => ws.readyState === WebSocket.OPEN)
      .map((ws) => ({ ws, seat: ws.deserializeAttachment() as Seat }));
  }
  private online(): Presence[] {
    return this.seats()
      .filter(({ seat }) => seat.at > Date.now() - SILENT)
      .map(({ seat }) => ({ session: seat.session, player_id: seat.playerId }));
  }
  private revision() {
    return this.exec('SELECT revision FROM lg_rooms', []).results[0]?.revision;
  }
  /** Envoie à chacun sa propre vue. Une place retirée ou reprise ailleurs est déconnectée. */
  private async push(code: string, only?: WebSocket) {
    const targets = this.seats().filter(({ ws }) => !only || ws === only);
    const views = await seatViews(this.store(code), code, targets.map(({ seat }) => seat.session));
    targets.forEach(({ ws }, i) => {
      try {
        if (views[i]) ws.send(JSON.stringify(views[i]));
        else this.dismiss(ws);
      } catch {
        // Téléphone parti entre-temps : il redemandera sa vue en revenant.
      }
    });
  }

  /** « check » : l'interface vérifie sa place par un GET, sans attendre la fermeture réseau. */
  private dismiss(ws: WebSocket) {
    ws.send('check');
    ws.close(4001, 'Place à vérifier');
  }

  async fetch(request: Request) {
    const code = request.headers.get('X-Room-Code')!;
    if (request.headers.get('Upgrade') === 'websocket') return this.open(request, code);
    if (request.headers.has('X-Room-Create')) this.create();
    const before = this.revision();
    const response = await handleWerewolf(request, this.store(code));
    if (response.status === 201) await this.ctx.storage.setAlarm(Date.now() + AGE);
    else if (this.revision() !== before) await this.push(code);
    return response;
  }
  private async open(request: Request, code: string) {
    // Un autre site ne doit pas pouvoir ouvrir la connexion avec les cookies du joueur.
    if (request.headers.get('Origin') !== new URL(request.url).origin)
      return Response.json({ error: 'Origine non autorisée.' }, { status: 403 });
    const known = this.online();
    const check = await handleWerewolf(
      new Request(request.url, { headers: { Cookie: request.headers.get('Cookie') ?? '' } }),
      this.store(code),
    );
    if (!check.ok) return check;
    const view = await check.json<{ session: string; mode: string; you?: string }>();
    const { 0: client, 1: server } = new WebSocketPair();
    const tabs = this.ctx.getWebSockets(view.session);
    for (const old of tabs.slice(0, Math.max(0, tabs.length - MAX_TABS + 1)))
      old.close(4000, 'Trop d’onglets');
    this.ctx.acceptWebSocket(server, [view.session]);
    const seat: Seat = { code, session: view.session, playerId: view.you ?? null, at: Date.now() };
    server.serializeAttachment(seat);
    await this.push(code, known.some((p) => p.session === seat.session) ? server : undefined);
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer) {
    if (message !== 'sync') return ws.close(1008, 'Message inconnu');
    const seat = ws.deserializeAttachment() as Seat;
    const back = !this.online().some((p) => p.session === seat.session);
    ws.serializeAttachment({ ...seat, at: Date.now() });
    // De retour après une veille : les autres doivent le voir aussi.
    await this.push(seat.code, back ? undefined : ws);
  }
  webSocketClose(ws: WebSocket) {
    try {
      ws.close();
    } catch {}
  }
  webSocketError() {}

  /** Efface la salle après sept jours sans action. */
  async alarm() {
    const updated = this.exec('SELECT updated_at FROM lg_rooms', []).results[0]?.updated_at;
    const expires = Number(updated ?? 0) + AGE;
    if (expires > Date.now()) return this.ctx.storage.setAlarm(expires);
    const seats = this.seats();
    await this.ctx.storage.deleteAll();
    this.created = false;
    for (const { ws } of seats) this.dismiss(ws);
  }
}

/** Compteur de tentatives par adresse ou navigateur (clé déjà hachée). */
export class Quota extends DurableObject<Env> {
  async hit(max: number, period: number) {
    const now = Date.now();
    let quota = await this.ctx.storage.get<{ count: number; expires: number }>('quota');
    if (!quota || quota.expires <= now) {
      quota = { count: 0, expires: now + period };
      await this.ctx.storage.setAlarm(quota.expires);
    }
    if (quota.count >= max) return false;
    await this.ctx.storage.put('quota', { ...quota, count: quota.count + 1 });
    return true;
  }
  async alarm() {
    await this.ctx.storage.deleteAll();
  }
}
