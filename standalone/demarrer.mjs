import { DatabaseSync } from 'node:sqlite';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { extname, resolve, dirname } from 'node:path';
import { isIP } from 'node:net';
import { createHash, timingSafeEqual } from 'node:crypto';
import { pageHeaders } from './security.mjs';
import worker from './worker.js';
const root = fileURLToPath(new URL('.', import.meta.url));
const dataDir = resolve(dirname(process.argv[1]), 'data');
mkdirSync(dataDir, { recursive: true, mode: 0o700 });
const sql = new DatabaseSync(resolve(dataDir, 'parties.sqlite'));
sql.exec('CREATE TABLE IF NOT EXISTS migrations(name TEXT PRIMARY KEY)');
for (const name of readdirSync(resolve(root, 'migrations'))
  .filter((x) => x.endsWith('.sql'))
  .sort()) {
  if (sql.prepare('SELECT name FROM migrations WHERE name=?').get(name)) continue;
  sql.exec('BEGIN');
  sql.exec(readFileSync(resolve(root, 'migrations', name), 'utf8'));
  sql.prepare('INSERT INTO migrations VALUES (?)').run(name);
  sql.exec('COMMIT');
}
const DB = {
  prepare(query) {
    const stmt = sql.prepare(query);
    return {
      bind(...args) {
        return {
          first: () => stmt.get(...args) ?? null,
          all: () => ({ results: stmt.all(...args) }),
          run: () => ({ meta: stmt.run(...args) }),
        };
      },
    };
  },
};
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
};
const port = Number(process.env.PORT || 3000),
  host = process.env.HOST || '127.0.0.1';
const origin = new URL(process.env.PUBLIC_ORIGIN || 'http://localhost:' + port).origin;
// Seul le relais explicitement déclaré peut fournir l'adresse du joueur.
// X-Real-IP est un en-tête unique que le relais doit écraser systématiquement.
const normalize = (ip) => (ip?.startsWith('::ffff:') && isIP(ip.slice(7)) === 4 ? ip.slice(7) : ip);
const trustedProxy = normalize(process.env.TRUSTED_PROXY_IP);
if (trustedProxy && !isIP(trustedProxy))
  throw new Error('TRUSTED_PROXY_IP doit être une adresse IP unique.');
// Interface sur Cloudflare : seul le Worker qui connaît ce secret peut utiliser l'API.
const relaySecret = process.env.RELAY_SECRET;
if (relaySecret && relaySecret.length < 32)
  throw new Error('RELAY_SECRET doit contenir au moins 32 caractères.');
const digest = (text) => createHash('sha256').update(text).digest();
const fromRelay = (req) =>
  timingSafeEqual(digest(String(req.headers['x-relay-secret'] ?? '')), digest(relaySecret));
createServer(async (req, res) => {
  for (const [name, value] of Object.entries(pageHeaders)) res.setHeader(name, value);
  if (origin.startsWith('https://')) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  try {
    const url = new URL(req.url, origin);
    if (url.origin !== origin) return res.writeHead(400).end();
    const path = url.pathname;
    if (path === '/api/werewolf') {
      // Jamais 401, 403 ou 404 ici : l'interface oublierait la place du joueur.
      if (relaySecret && !fromRelay(req))
        return res
          .writeHead(503, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
          .end(JSON.stringify({ error: 'Serveur de jeu mal relié à Cloudflare.' }));
      const headers = new Headers();
      for (const k of ['cookie', 'origin', 'content-type'])
        if (req.headers[k]) headers.set(k, req.headers[k]);
      const remote = normalize(req.socket.remoteAddress);
      const client = relaySecret
        ? req.headers['x-relay-client-ip']
        : trustedProxy && remote === trustedProxy
          ? req.headers['x-real-ip']
          : remote;
      if (typeof client !== 'string' || !isIP(client)) return res.writeHead(400).end();
      headers.set('cf-connecting-ip', normalize(client));
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 32000) return res.writeHead(413).end();
      }
      const response = await worker.fetch(
        new Request(url, { headers, method: req.method, body: body || undefined }),
        { DB },
      );
      res.writeHead(response.status, Object.fromEntries(response.headers));
      return res.end(Buffer.from(await response.arrayBuffer()));
    }
    if (path === '/api' || path.startsWith('/api/')) return res.writeHead(404).end();
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    const file = ['/', '/loup-garou', '/loup-garou/'].includes(path) ? '/index.html' : path;
    if (!/^\/[\w./-]+$/.test(file) || file.includes('..') || !types[extname(file)])
      return res.writeHead(404).end();
    const bytes = readFileSync(resolve(root, 'public') + file);
    const head = { 'Content-Type': types[extname(file)], 'Accept-Ranges': 'bytes' };
    if (/^\/(media|fonts)\//.test(file)) head['Cache-Control'] = 'public, max-age=86400';
    // Videos are read in ranges by phones (Safari requires it).
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (req.headers.range) {
      const size = bytes.length;
      let start = range && range[1] !== '' ? Number(range[1]) : size - Number(range?.[2] || 0);
      let end =
        range && range[1] !== '' && range[2] !== '' ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (!range || (range[1] === '' && range[2] === '') || start < 0 || start >= size || start > end)
        return res.writeHead(416, { 'Content-Range': `bytes */${size}` }).end();
      return res
        .writeHead(206, {
          ...head,
          'Content-Range': `bytes ${start}-${end}/${size}`,
          'Content-Length': end - start + 1,
        })
        .end(bytes.subarray(start, end + 1));
    }
    res.writeHead(200, { ...head, 'Content-Length': bytes.length }).end(bytes);
  } catch (e) {
    res.writeHead(e.code === 'ENOENT' ? 404 : 500).end();
  }
}).listen(port, host, () => console.log('Jeu disponible : ' + origin));
