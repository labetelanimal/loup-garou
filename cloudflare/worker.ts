// Le jeu complet sur Cloudflare : pages statiques, et un objet « Room » par salle.
import { handleWerewolf, roomCode, type LgStore } from '../lib/werewolf/api';
import { handleContact } from './contact';
import type { Env } from './room';
export { Quota, Room } from './room';

// Demande sans salle valide : le moteur répond par l'erreur habituelle avant de lire la base.
const nowhere: LgStore = {
  prepare() {
    throw new Error('Aucune salle');
  },
};
async function route(request: Request, env: Env, url: URL): Promise<Response> {
  const headers = new Headers(request.headers);
  headers.delete('X-Room-Create');
  const send = (code: string, body?: string) => {
    headers.set('X-Room-Code', code);
    return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(
      new Request(request.url, { method: request.method, headers, body }),
    );
  };
  if (request.method !== 'POST') {
    const code = url.searchParams.get('code') ?? '';
    return request.method === 'GET' && valid(code) ? send(code) : handleWerewolf(request, nowhere);
  }
  const raw = await request.text();
  let body: { operation?: unknown; code?: unknown } | null = null;
  try {
    body = JSON.parse(raw);
  } catch {}
  if (body?.operation === 'create') {
    headers.set('X-Room-Create', '1');
    // 503 = code déjà pris (très rare) : on en tire un autre.
    let response = await send(roomCode(), raw);
    for (let i = 0; i < 3 && response.status === 503; i++) response = await send(roomCode(), raw);
    return response;
  }
  if (valid(body?.code)) return send(body.code, raw);
  return handleWerewolf(
    new Request(request.url, { method: 'POST', headers, body: raw }),
    nowhere,
  );
}
const valid = (code: unknown): code is string =>
  typeof code === 'string' && /^[A-HJ-NP-Z2-9]{6}$/.test(code);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/werewolf') {
      try {
        const response = await route(request, env, url);
        if (response.status === 101) return response;
        const result = new Response(response.body, response);
        // Annonce le temps réel. X-Poll-Ms ne sert que si le réseau du joueur le bloque.
        result.headers.set('X-Live', '1');
        result.headers.set('X-Poll-Ms', '5000');
        return result;
      } catch (e) {
        console.error(`Salle indisponible : ${e}`);
        // 502 : l'action a pu passer, l'interface réessaie avec le même identifiant.
        return Response.json({ error: 'Serveur de jeu injoignable.' }, { status: 502 });
      }
    }
    if (url.pathname === '/api/contact')
      return handleContact(request, {
        send: (mail) => env.EMAIL.send(mail),
        limit: (key, max, period) => env.QUOTAS.get(env.QUOTAS.idFromName(key)).hit(max, period),
      });
    if (url.pathname === '/loup-garou' || url.pathname === '/loup-garou/') {
      url.pathname = '/';
      return env.ASSETS.fetch(new Request(url, request));
    }
    return new Response('Introuvable', {
      status: 404,
      headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  },
} satisfies ExportedHandler<Env>;
