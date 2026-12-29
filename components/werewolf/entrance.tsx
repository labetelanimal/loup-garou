'use client';
import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Users,
  Mic,
  BookOpen,
  LockKeyhole,
  RotateCcw,
  Play,
  Clapperboard,
} from 'lucide-react';
import type { RoomApi } from '@/app/loup-garou/page';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { roleIds, type RoleId, ROLES } from '@/lib/werewolf/roles';
import { RoleCard, RoleHelp } from './cards';
import { Counter } from './configurator';
import { ContactFooter } from './contact';

const stories = [
  ['triche-v27', 'Triche au village'],
  ['cupidon-v27', 'La flèche de Cupidon'],
  ['potion', 'La mauvaise fiole'],
  ['vote', 'Le vote du village'],
  ['nuit', 'Derrière les volets'],
  ['victoire-v27', 'La meute a gagné'],
];
import { promo } from '@/lib/werewolf/media';
const cleanCode = (value: string) =>
  value
    .toUpperCase()
    .replace(/[^A-HJ-NP-Z2-9]/g, '')
    .slice(0, 6);
export function Entrance({ api }: { api: RoomApi }) {
  const [mode, show] = useState('home'),
    [code, setCode] = useState(''),
    [name, setName] = useState(''),
    [pin, setPin] = useState(''),
    [expected, setExpected] = useState(8);
  const [help, setHelp] = useState<RoleId | null>(null),
    [clip, setClip] = useState('');
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const linked = new URLSearchParams(location.search).get('salle');
    if (linked) {
      setCode(cleanCode(linked));
      show('join');
    }
    setAnimated(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  function change(next: string) {
    show(next);
    api.setError('');
    setPin('');
    setClip('');
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (mode === 'home') return change('join');
    if (mode === 'create') void api.post({ operation: 'create', expected });
    else if (mode === 'recover') void api.post({ operation: 'recover', code, pin });
    else void api.post({ operation: 'join', code, name });
  }
  const field = (
    <input
      type="text"
      inputMode="text"
      autoCorrect="off"
      enterKeyHint="next"
      className="v-input gate-code"
      aria-label="Code de la salle"
      placeholder="CODE"
      required
      autoComplete="off"
      autoCapitalize="characters"
      spellCheck={false}
      minLength={6}
      maxLength={6}
      pattern="[A-HJ-NP-Z2-9]{6}"
      title="6 lettres ou chiffres, sans I, O, 0 ni 1"
      onPaste={(e) => {
        const code = cleanCode(e.clipboardData.getData('text'));
        if (code.length === 6) {
          e.preventDefault();
          setCode(code);
        }
      }}
      value={code}
      onChange={(e) => setCode(cleanCode(e.target.value))}
    />
  );
  if (api.restoring)
    return (
      <main className="gate gate-edit">
        <div className="gate-art" aria-hidden="true"><img src={promo('hero.webp')} alt="" /></div>
        <section className="gate-content">
          <div className="gate-form">
            <h1>Retour au village</h1>
            <p role="status">{api.connected ? 'Reconnexion à ' + api.restoring.code + '…' : 'On attend le retour du réseau pour retrouver ta place…'}</p>
            <button className="v-button v-ghost" onClick={api.cancelResume}>Retour à l’accueil</button>
          </div>
        </section>
      </main>
    );
  const home = mode === 'home' || mode === 'stories' || mode === 'roles';
  return (
    <main className={'gate ' + (home ? '' : 'gate-edit')}>
      <meta name="theme-color" content="#180e17" />
      <div className="gate-art" aria-hidden="true">
        <img src={promo('hero.webp')} alt="" />
        {animated && mode === 'home' && (
          <video
            muted
            playsInline
            autoPlay
            src={promo('hero-v27.mp4')}
            poster={promo('hero.webp')}
            onTimeUpdate={({ currentTarget: film }) => {
              // Suivre le temps réel du film, même en cas de chargement lent.
              film.classList.toggle('gate-cast', film.currentTime >= 4.7);
            }}
            onEnded={() => setAnimated(false)}
            onError={() => setAnimated(false)}
          />
        )}
      </div>
      <div className="gate-nav">
        {home ? (
          <>
            <button onClick={() => change('stories')}>
              <Clapperboard size={17} /> Histoires
            </button>
            <button onClick={() => change('roles')}>
              <BookOpen size={17} /> Les rôles
            </button>
          </>
        ) : (
          <button onClick={() => change('home')}>
            <ArrowLeft size={17} /> Retour
          </button>
        )}
      </div>
      <section className="gate-content">
        {home ? (
          <>
            <h1>
              Loup<span>-</span>Garou
            </h1>
            <div className="gate-facts">
              <Users size={16} />5 à 20 joueurs <i />
              <Mic size={15} />1 narrateur <i />
              {roleIds.length} rôles
            </div>
            <form onSubmit={submit} className="gate-join">
              {field}
              <button className="v-button">
                Rejoindre <ArrowRight size={19} />
              </button>
            </form>
            <button className="v-button v-ghost v-wide" onClick={() => change('create')}>
              Créer une partie
            </button>
            <div className="gate-links">
              {api.saved && (
                <button className="v-link" onClick={() => void api.resume()}>
                  <RotateCcw size={15} /> Revenir dans {api.saved.code}
                </button>
              )}
              <button className="v-link" onClick={() => change('recover')}>
                <LockKeyhole size={14} /> Reprendre la narration
              </button>
            </div>
            <ContactFooter />
          </>
        ) : (
          <form onSubmit={submit} className="gate-form" key={mode}>
            <h1>
              {mode === 'create'
                ? 'Créer une partie'
                : mode === 'recover'
                  ? 'Reprendre la narration'
                  : 'Rejoins le village'}
            </h1>
            {mode === 'create' ? (
              <>
                <div className="v-entry-number">
                  Joueurs{' '}
                  <Counter min={5} max={20} label="joueur" value={expected} onChange={setExpected} />
                </div>
                <p className="v-muted">Tu seras le narrateur. Ne te compte pas parmi les joueurs.</p>
              </>
            ) : (
              <>
                <label>Code de la salle{field}</label>
                {mode === 'recover' ? (
                  <label>
                    Code secret du narrateur
                    <input
                      type="password"
                      className="v-input"
                      autoCapitalize="characters"
                      autoComplete="off"
                      placeholder="XXXX-XXXX-XXXX"
                      required
                      minLength={6}
                      maxLength={16}
                      pattern="[A-HJ-NP-Z2-9]{12}|[0-9]{6}"
                      title="12 caractères, ou 6 chiffres pour les anciennes salles"
                      value={pin}
                      onChange={(e) => setPin(e.target.value.toUpperCase().replace(/[ -]/g, ''))}
                    />
                  </label>
                ) : (
                  <label>
                    Ton pseudo
                    <input
                      autoFocus
                      className="v-input"
                      autoComplete="nickname"
                      required
                      maxLength={20}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Comment on t’appelle ?"
                    />
                  </label>
                )}
              </>
            )}
            <button className="v-button v-wide" disabled={!api.ready || api.busy}>
              {api.busy
                ? 'Connexion…'
                : mode === 'create'
                  ? 'Créer la salle'
                  : mode === 'recover'
                    ? 'Reprendre'
                    : 'Entrer dans la salle'}{' '}
              <ArrowRight size={18} />
            </button>
          </form>
        )}
      </section>
      <Dialog
        open={mode === 'stories' || mode === 'roles'}
        onOpenChange={(o) => {
          if (!o) change('home');
        }}
      >
        <DialogContent showCloseButton={false} className="v-dialog album-dialog">
          <header>
            <DialogTitle>{mode === 'roles' ? 'Les 27 rôles' : 'Histoires du village'}</DialogTitle>
            <button aria-label="Fermer" className="v-icon-button" onClick={() => change('home')}>
              <X size={20} />
            </button>
          </header>
          <DialogDescription className="sr-only">Choisis un portrait</DialogDescription>
          {clip ? (
            <>
              <button className="v-link" onClick={() => setClip('')}>
                <ArrowLeft size={16} /> Toutes les histoires
              </button>
              <video
                key={clip}
                className="reel"
                src={promo(clip + '.mp4')}
                poster={promo(clip + '.webp')}
                playsInline
                autoPlay
                controls
              />
            </>
          ) : (
            <div className="album">
              {mode === 'roles'
                ? roleIds.map((id) => (
                    <button key={id} onClick={() => setHelp(id)} aria-label={ROLES[id].name}>
                      <RoleCard role={id} named />
                    </button>
                  ))
                : stories.map(([id, title]) => (
                    <button key={id} onClick={() => setClip(id)}>
                      <img alt="" src={promo(id + '.webp')} />
                      <Play size={22} fill="white" />
                      {title}
                    </button>
                  ))}
            </div>
          )}
          <RoleHelp role={help} onClose={() => setHelp(null)} />
        </DialogContent>
      </Dialog>
    </main>
  );
}
