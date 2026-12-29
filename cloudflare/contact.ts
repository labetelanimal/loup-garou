import { CONTACT_EMAIL, CONTACT_LIMITS } from '../lib/contact';

type Mail = {
  to: string;
  from: { name: string; email: string };
  replyTo: string;
  subject: string;
  text: string;
};
export type ContactHost = {
  send(mail: Mail): Promise<unknown>;
  limit(key: string, max: number, period: number): Promise<boolean>;
};
// Adresse d'envoi : même domaine que la boîte, activé dans Cloudflare Email Sending.
const SENDER = 'formulaire@' + CONTACT_EMAIL.split('@')[1];
const HOUR = 3600000;
const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
const field = (value: unknown, max: number) =>
  typeof value === 'string' && value.trim() && value.length <= max ? value.trim() : null;

export async function handleContact(request: Request, host: ContactHost): Promise<Response> {
  if (request.method !== 'POST') return reply(405, 'Méthode non autorisée.');
  if (request.headers.get('origin') !== new URL(request.url).origin)
    return reply(403, 'Origine non autorisée.');
  if (!request.headers.get('content-type')?.startsWith('application/json'))
    return reply(415, 'Format de requête invalide.');
  const raw = await request.text();
  if (raw.length > 16000) return reply(413, 'Message trop long.');
  let body: Record<string, unknown> | null = null;
  try {
    body = JSON.parse(raw);
  } catch {}
  // Champ invisible : seuls les robots le remplissent. On fait comme si c'était envoyé.
  if (body?.website) return reply(200);
  const subject = field(body?.subject, CONTACT_LIMITS.subject);
  const message = field(body?.message, CONTACT_LIMITS.message);
  const email = field(body?.email, CONTACT_LIMITS.email);
  if (!subject || !message) return reply(400, 'Remplis l’objet et la demande.');
  if (!email || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]{2,}$/.test(email))
    return reply(400, 'Vérifie ton adresse e-mail.');
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(request.headers.get('cf-connecting-ip') ?? 'local'),
  );
  const ip = Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, '0')).join('');
  // Par personne, puis pour tout le site : la boîte ne doit pas pouvoir être noyée.
  if (!(await host.limit('contact:' + ip, 5, HOUR)) || !(await host.limit('contact', 300, 24 * HOUR)))
    return reply(429, 'Trop de messages envoyés pour le moment.');
  try {
    await host.send({
      to: CONTACT_EMAIL,
      from: { name: 'Formulaire Loup-Garou', email: SENDER },
      replyTo: email,
      subject: '[Loup-Garou] ' + subject.replace(/[\p{Cc}\s]+/gu, ' '),
      text: `${message}\n\n--\nDe : ${email}\nRéponds à ce mail pour lui écrire directement.`,
    });
    return reply(200);
  } catch (e) {
    const { code, message: detail } = e as { code?: string; message?: string };
    console.error(`Message de contact non envoyé : ${code ?? ''} ${detail ?? e}`);
    return reply(503, 'L’envoi ne marche pas pour le moment.');
  }
}
