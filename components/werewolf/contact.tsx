'use client';
import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CONTACT_EMAIL, CONTACT_LIMITS } from '@/lib/contact';

export function ContactFooter() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<'idle' | 'busy' | 'sent'>('idle');
  const [error, setError] = useState('');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'busy') return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setState('busy');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      });
      // Sans réponse JSON, ce serveur ne gère pas l'envoi : il reste l'adresse.
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) return setState('sent');
      setError(data.error ?? 'L’envoi ne marche pas pour le moment.');
    } catch {
      setError('Le message n’est pas parti. Vérifie ta connexion.');
    }
    setState('idle');
  }
  const address = <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>;
  return (
    <footer className="gate-footer">
      <button
        className="v-link"
        onClick={() => {
          setState('idle');
          setError('');
          setOpen(true);
        }}
      >
        <Mail size={14} /> Un problème ? Contacte-nous
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false} className="v-dialog contact-dialog">
          <header>
            <DialogTitle>Contacte-nous</DialogTitle>
            <button aria-label="Fermer" className="v-icon-button" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </header>
          {state === 'sent' ? (
            <div className="contact-sent" role="status">
              <CheckCircle2 size={40} />
              <DialogDescription>Message envoyé, merci ! On te répond par e-mail.</DialogDescription>
              <button className="v-button v-wide" onClick={() => setOpen(false)}>
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <DialogDescription>Un bug, une question, une idée ? Écris-nous.</DialogDescription>
              <label>
                Objet
                <input
                  className="v-input"
                  name="subject"
                  required
                  maxLength={CONTACT_LIMITS.subject}
                  placeholder="Ex. : je n’arrive pas à rejoindre"
                />
              </label>
              <label>
                Ta demande
                <textarea
                  className="v-input"
                  name="message"
                  required
                  rows={3}
                  maxLength={CONTACT_LIMITS.message}
                />
              </label>
              <label>
                Ton e-mail, pour te répondre
                <input
                  className="v-input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={CONTACT_LIMITS.email}
                />
              </label>
              <input className="contact-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {error && (
                <p className="contact-error" role="alert">
                  {error} Tu peux nous écrire à {address}.
                </p>
              )}
              <button className="v-button v-wide" disabled={state === 'busy'}>
                {state === 'busy' ? 'Envoi…' : 'Envoyer'} <Send size={17} />
              </button>
              <p className="contact-address">Ou directement par e-mail : {address}</p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </footer>
  );
}
