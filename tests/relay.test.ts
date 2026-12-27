import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import worker from '../cloudflare/worker';

// Le vrai serveur Node derrière le vrai relais Cloudflare, sans réseau externe.
const SITE = 'https://jeu.exemple.fr';
const SECRET = 'x'.repeat(32);
const PORT = 38471;
const BACKEND_URL = `http://127.0.0.1:${PORT}`;
const ASSETS = { fetch: async () => new Response('interface') };
const env = { ASSETS, BACKEND_URL, RELAY_SECRET: SECRET };
let dir: string;
let server: ChildProcess;

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'loup-garou-'));
  // Les données vont à côté du lanceur, donc dans le dossier temporaire.
  const launcher = join(dir, 'lanceur.mjs');
  await writeFile(launcher, `import ${JSON.stringify(pathToFileURL(resolve('standalone/demarrer.mjs')).href)};`);
  server = spawn(process.execPath, [launcher], {
    env: { ...process.env, HOST: '127.0.0.1', PORT: String(PORT), PUBLIC_ORIGIN: SITE, RELAY_SECRET: SECRET },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  await new Promise<void>((ok, fail) => {
    server.stdout!.once('data', () => ok());
    server.once('exit', (code) => fail(new Error('Serveur arrêté : ' + code)));
  });
});
after(async () => {
  server.kill();
  await rm(dir, { recursive: true, force: true });
});

const create = (ip: string, extra: Record<string, string> = {}) =>
  new Request(SITE + '/api/werewolf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: SITE, 'CF-Connecting-IP': ip, ...extra },
    body: JSON.stringify({ operation: 'create', expected: 8 }),
  });

test('relay: a room is created, its cookie works and the poll rate is announced', async () => {
  const created = await worker.fetch(create('198.51.100.1'), env);
  assert.equal(created.status, 201);
  const cookie = created.headers.get('set-cookie')!;
  assert.match(cookie, /HttpOnly; SameSite=Strict; .*Secure/);
  const room = await created.json();
  const get = (e: object) =>
    worker.fetch(
      new Request(`${SITE}/api/werewolf?code=${room.game?.code ?? room.code}&session=${room.session}`, {
        headers: { Cookie: cookie.split(';')[0], 'CF-Connecting-IP': '198.51.100.1' },
      }),
      { ...env, ...e },
    );
  const seen = await get({});
  assert.equal(seen.status, 200);
  assert.equal(seen.headers.get('x-poll-ms'), '2500');
  assert.equal((await get({ POLL_MS: '700' })).headers.get('x-poll-ms'), '700');
});

test('relay: limits follow the real player address, which a browser cannot forge', async () => {
  const statuses = [];
  for (let i = 0; i < 31; i++)
    statuses.push(
      (await worker.fetch(create('198.51.100.2', { 'X-Relay-Client-IP': `203.0.113.${i}` }), env)).status,
    );
  assert.deepEqual([statuses[29], statuses[30]], [201, 429]);
  assert.equal((await worker.fetch(create('198.51.100.3'), env)).status, 201);
});

test('relay: the server refuses direct calls and wrong secrets without a 401, 403 or 404', async () => {
  assert.equal((await fetch(BACKEND_URL + '/api/werewolf?code=ABC')).status, 503);
  assert.equal((await worker.fetch(create('198.51.100.4'), { ...env, RELAY_SECRET: 'faux' })).status, 503);
});

test('relay: outages and missing settings stay 5xx JSON', async () => {
  const html = createServer((_, res) => res.writeHead(404, { 'Content-Type': 'text/html' }).end('<p>non'));
  await new Promise<void>((ok) => html.listen(0, '127.0.0.1', ok));
  const { port } = html.address() as { port: number };
  const cases: [object, number][] = [
    [{ BACKEND_URL: `http://127.0.0.1:${port}` }, 502],
    [{ BACKEND_URL: 'http://127.0.0.1:9' }, 502],
    [{ BACKEND_URL: undefined }, 503],
    [{ BACKEND_URL: 'jeu.exemple.fr' }, 503],
    [{ RELAY_SECRET: undefined }, 503],
  ];
  for (const [change, status] of cases) {
    const res = await worker.fetch(create('198.51.100.5'), { ...env, ...change });
    assert.equal(res.status, status);
    assert.ok((await res.json()).error);
  }
  html.close();
});

test('relay: the invitation page is served by Cloudflare', async () => {
  assert.equal(await (await worker.fetch(new Request(SITE + '/loup-garou'), env)).text(), 'interface');
});
