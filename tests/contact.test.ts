import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleContact, type ContactHost } from '../cloudflare/contact';

const SITE = 'https://village-garou.com';
const form = { subject: 'Bug', message: 'Ça bloque\nau vote', email: 'joueur@exemple.fr', website: '' };
const ask = (body: unknown, headers: Record<string, string> = {}) =>
  new Request(SITE + '/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: SITE, ...headers },
    body: JSON.stringify(body),
  });
function host(change: Partial<ContactHost> = {}) {
  const sent: any[] = [];
  return { sent, send: async (mail: unknown) => sent.push(mail), limit: async () => true, ...change };
}

test('contact: the message reaches the mailbox and a reply goes to the player', async () => {
  const h = host();
  assert.equal((await handleContact(ask({ ...form, subject: 'Bug\r\nBcc: x@y.fr' }), h)).status, 200);
  const [mail] = h.sent;
  assert.equal(mail.to, 'info@village-garou.com');
  assert.equal(mail.from.email, 'formulaire@village-garou.com');
  assert.equal(mail.replyTo, form.email);
  assert.equal(mail.subject, '[Loup-Garou] Bug Bcc: x@y.fr');
  assert.ok(mail.text.startsWith(form.message));
});
test('contact: nothing is sent for robots, other sites, bad fields or too many messages', async () => {
  const h = host();
  const status = async (request: Request) => (await handleContact(request, h)).status;
  assert.equal(await status(ask({ ...form, website: 'spam' })), 200);
  assert.equal(await status(ask(form, { Origin: 'https://pirate.exemple.fr' })), 403);
  for (const bad of [
    null,
    { ...form, subject: ' ' },
    { ...form, message: 'a'.repeat(4001) },
    { ...form, email: 'a@b.fr, c@d.fr' },
    { ...form, email: 'pas-une-adresse' },
  ])
    assert.equal(await status(ask(bad)), 400);
  assert.equal(h.sent.length, 0);
  const full = host({ limit: async () => false });
  assert.equal((await handleContact(ask(form), full)).status, 429);
  assert.equal(full.sent.length, 0);
});
test('contact: a sending failure is reported, never shown as sent', async () => {
  const down = host({
    send: async () => {
      throw new Error('E_SENDER_DOMAIN_NOT_AVAILABLE');
    },
  });
  assert.equal((await handleContact(ask(form), down)).status, 503);
});
