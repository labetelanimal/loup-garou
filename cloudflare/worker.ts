// Interface sur Cloudflare, moteur et base sur ton serveur Docker.
// Le navigateur ne parle qu'à Cloudflare : les cookies restent sur le même site.
type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  BACKEND_URL?: string;
  RELAY_SECRET?: string;
  POLL_MS?: string;
};
// L'interface oublie la place du joueur sur 401, 403 ou 404 : une panne du relais
// répond donc toujours en 5xx. 502/504 = réessayable, 503 = réglage à corriger.
const failure = (status: number, error: string) =>
  Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

async function relay(request: Request, env: Env, search: string) {
  if (request.method !== 'GET' && request.method !== 'POST')
    return failure(405, 'Méthode non autorisée.');
  let target: URL;
  try {
    target = new URL('/api/werewolf' + search, env.BACKEND_URL);
  } catch {
    console.error('BACKEND_URL absent ou invalide.');
    return failure(503, 'Serveur de jeu non configuré.');
  }
  if (!env.RELAY_SECRET) {
    console.error('RELAY_SECRET absent.');
    return failure(503, 'Serveur de jeu non configuré.');
  }
  // Liste fermée : rien de ce que le navigateur envoie ne peut imiter le relais.
  const headers = new Headers({
    'X-Relay-Secret': env.RELAY_SECRET,
    'X-Relay-Client-IP': request.headers.get('cf-connecting-ip') ?? '',
  });
  for (const name of ['cookie', 'origin', 'content-type']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  try {
    const body = request.method === 'POST' ? await request.text() : undefined;
    const response = await fetch(target, {
      method: request.method,
      headers,
      body,
      redirect: 'manual',
      signal: AbortSignal.timeout(9000),
    });
    if (!response.headers.get('content-type')?.startsWith('application/json')) {
      console.error(`Réponse inattendue de ${target.host} : ${response.status}`);
      return failure(502, 'Serveur de jeu injoignable.');
    }
    const result = new Response(response.body, response);
    result.headers.set('X-Poll-Ms', env.POLL_MS || '2500');
    return result;
  } catch (e) {
    console.error(`Serveur ${target.host} injoignable : ${e}`);
    return failure(502, 'Serveur de jeu injoignable.');
  }
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/werewolf') return relay(request, env, url.search);
    if (url.pathname === '/loup-garou' || url.pathname === '/loup-garou/') {
      url.pathname = '/';
      return env.ASSETS.fetch(new Request(url, request));
    }
    return new Response('Introuvable', {
      status: 404,
      headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  },
};
