import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { unstable_startWorker } from 'wrangler';
import type { Action, View } from '../lib/werewolf/engine';

// La configuration déployée (wrangler.jsonc) dans le vrai moteur de Cloudflare, en local.
let worker: Awaited<ReturnType<typeof unstable_startWorker>>;
let site: string;
let ip = 0;
before(async () => {
  worker = await unstable_startWorker({
    config: 'wrangler.jsonc',
    dev: { server: { port: 0 }, inspector: false, persist: false, watch: false, logLevel: 'error' },
  });
  site = (await worker.url).origin;
});
after(() => worker.dispose());

type Seat = Awaited<ReturnType<typeof post>>;
async function post(body: object, cookie = '', address = `198.51.100.${++ip % 250}`) {
  const res = await fetch(site + '/api/werewolf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: site, Cookie: cookie, 'CF-Connecting-IP': address },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as any;
  return { res, data, cookie: res.headers.get('set-cookie')?.split(';')[0] ?? cookie };
}
let request = 0;
const act = (seat: Seat, revision: number, action: Action) =>
  post(
    {
      operation: 'action',
      code: seat.data.code,
      session: seat.data.session,
      revision,
      requestId: `action-de-test-${++request}`.padEnd(20, '0'),
      action,
    },
    seat.cookie,
  );
const query = (seat: Seat) => `/api/werewolf?code=${seat.data.code}&session=${seat.data.session}`;
const get = (seat: Seat) => fetch(site + query(seat), { headers: { Cookie: seat.cookie } });

/** Un téléphone : garde la dernière vue reçue et permet d'attendre la suivante. */
async function phone(seat: Seat, origin = site) {
  const ws = new WebSocket(site.replace('http', 'ws') + query(seat), {
    headers: { Cookie: seat.cookie, Origin: origin },
  } as any);
  const views: View[] = [];
  let wake = () => {};
  let closed = 0;
  let dismissed = false;
  ws.onmessage = (e) => {
    if (e.data === 'check') dismissed = true;
    else views.push(JSON.parse(e.data));
    wake();
  };
  ws.onclose = (e) => ((closed = e.code), wake());
  ws.onerror = () => {};
  const until = async <T>(what: string, check: () => T | false | undefined) => {
    const end = Date.now() + 5000;
    for (;;) {
      const found = check();
      if (found) return found;
      assert.ok(Date.now() < end, 'Rien reçu : ' + what);
      await new Promise<void>((ok) => ((wake = ok), setTimeout(ok, 200)));
    }
  };
  return {
    ws,
    views,
    view: (what: string, check: (v: View) => boolean) =>
      until(what, () => (views.length && check(views.at(-1)!) ? views.at(-1) : undefined)),
    closed: () => until('fermeture', () => closed),
    dismissed: () => until('place à vérifier', () => dismissed),
  };
}
async function table(names: string[]) {
  const narrator = await post({ operation: 'create', expected: names.length });
  assert.equal(narrator.res.status, 201);
  const players = [];
  for (const name of names)
    players.push(await post({ operation: 'join', code: narrator.data.code, name }));
  return { narrator, players };
}

test('live: every phone is told about a join, without asking', async () => {
  const narrator = await post({ operation: 'create', expected: 5 });
  assert.equal(narrator.res.headers.get('x-live'), '1');
  const screen = await phone(narrator);
  await screen.view('première vue', (v) => v.revision === 0);
  const alice = await post({ operation: 'join', code: narrator.data.code, name: 'Alice' });
  const seen = await screen.view('arrivée d’Alice', (v) => v.revision === 1);
  assert.deepEqual(seen.players.map((p) => p.name), ['Alice']);
  assert.deepEqual(seen.online, [alice.data.you]);
  const hers = await phone(alice);
  const view = await hers.view('vue d’Alice', () => true);
  // Chacun reçoit sa propre vue : jamais celle du narrateur.
  assert.equal(view.mode, 'player');
  assert.ok(!('full' in view) && !('pin' in view));
  screen.ws.close();
  hers.ws.close();
});

test('live: a removed player is disconnected and only then forgets the seat', async () => {
  const { narrator, players } = await table(['Alice', 'Bruno', 'Chloé', 'David', 'Emma']);
  const hers = await phone(players[0]);
  await hers.view('connexion', () => true);
  const out = await act(narrator, 5, { type: 'remove', id: players[0].data.you } as Action);
  assert.equal(out.res.status, 200);
  await hers.dismissed();
  assert.equal((await get(players[0])).status, 401);
  assert.equal((await get(players[1])).status, 200);
});

test('live: connections need the seat cookie and the same site', async () => {
  const { players } = await table(['Alice', 'Bruno', 'Chloé', 'David', 'Emma']);
  for (const [seat, origin] of [
    [{ ...players[0], cookie: '' }, site],
    [{ ...players[0], cookie: players[1].cookie }, site],
    [players[0], 'https://pirate.exemple.fr'],
  ] as const) {
    const bad = await phone(seat, origin);
    await bad.closed();
    assert.equal(bad.views.length, 0);
  }
});

test('live: simultaneous updates all land and stale narrator actions are refused', async () => {
  const names = Array.from({ length: 20 }, (_, i) => 'Joueur ' + (i + 1));
  const narrator = await post({ operation: 'create', expected: 20 });
  const screen = await phone(narrator);
  const joined = [];
  // Le moteur réessaie quatre fois en cas de collision : on rejoint par petits groupes.
  for (let i = 0; i < 20; i += 4)
    joined.push(
      ...(await Promise.all(
        names.slice(i, i + 4).map((name) => post({ operation: 'join', code: narrator.data.code, name })),
      )),
    );
  assert.deepEqual([...new Set(joined.map((j) => j.res.status))], [200]);
  const full = await screen.view('20 joueurs', (v) => v.players.length === 20);
  assert.equal(full.revision, 20);
  assert.equal(full.online.length, 20);
  assert.equal((await act(narrator, 3, { type: 'remove', id: full.players[0].id } as Action)).res.status, 409);
  screen.ws.close();
});

test('live: unknown rooms, bad requests and quotas answer like the other servers', async () => {
  const seat = { data: { code: 'ABC234', session: 'a'.repeat(24) }, cookie: '' } as Seat;
  assert.equal((await get(seat)).status, 404);
  assert.equal((await post({ operation: 'join', code: 'ABC234', name: 'Alice' })).res.status, 404);
  assert.equal((await post({ operation: 'join', code: 'nul', name: 'Alice' })).res.status, 400);
  assert.equal((await post({ operation: 'autre' })).res.status, 400);
  assert.equal((await fetch(site + '/api/werewolf', { method: 'DELETE' })).status, 405);
  assert.equal((await fetch(site + '/loup-garou')).headers.get('content-type'), 'text/html; charset=utf-8');
  const statuses = [];
  for (let i = 0; i < 7; i++)
    statuses.push(
      (
        await post({
          operation: 'recover',
          code: 'ABC234',
          pin: 'ABCDEFGHJKLM',
          browser: 'b'.repeat(32),
        })
      ).res.status,
    );
  assert.deepEqual(statuses, [404, 404, 404, 404, 404, 429, 429]);
});
