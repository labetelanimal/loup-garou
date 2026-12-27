'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Action, View } from '@/lib/werewolf/engine';
export type Saved = { code: string; session: string };
// getRandomValues is also available on local HTTP previews; IDs remain unpredictable.
function requestId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('');
}
function recoveryBrowser() {
  const key = 'lg:recovery-device';
  try {
    const saved = localStorage.getItem(key);
    if (saved && /^[a-f0-9]{32}$/.test(saved)) return saved;
    const id = requestId();
    localStorage.setItem(key, id);
    return id;
  } catch {
    return undefined;
  }
}

function stored(store: 'sessionStorage' | 'localStorage', key: string): Saved | null {
  try {
    const value = JSON.parse(window[store].getItem(key) ?? 'null');
    if (/^[A-HJ-NP-Z2-9]{6}$/.test(value?.code) && /^[a-f0-9]{24}$/.test(value?.session))
      return value;
  } catch {}
  return null;
}
function persist(place: Saved) {
  const raw = JSON.stringify(place);
  try { sessionStorage.setItem('lg:place', raw); } catch {}
  try { localStorage.setItem('lg:last', raw); } catch {}
  try { localStorage.setItem('lg:room:' + place.code, raw); } catch {}
}
type Receipt = { session: string; dealId: string | null; requestId: string };
function pendingReceipt(r: View): Receipt | null {
  try {
    const value = JSON.parse(localStorage.getItem('lg:read:' + r.code) ?? 'null');
    if (value?.session === r.session && typeof value.requestId === 'string') return value;
  } catch {}
  return null;
}

export function useRoom() {
  const [room, setRoom] = useState<View | null>(null);
  const roomRef = useRef<View | null>(null);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const [connected, setConnected] = useState(true);
  const [ready, setReady] = useState(false);
  const [pin, setPin] = useState<string | null>(null);
  const failed = useRef<any>(null);
  const navigation = useRef(0);
  const [restoring, setRestoring] = useState<Saved | null>(null);
  const pending = useRef<Receipt | null>(null);
  const flushing = useRef(false);
  const refreshId = useRef(0);
  const accept = useCallback((next: View) => {
    const old = roomRef.current;
    if (old?.code === next.code && old.session === next.session && old.revision > next.revision) return;
    roomRef.current = next;
    setRoom(next);
    setConnected(true);
  }, []);
  const remember = useCallback(
    (next: View) => {
      const place = { code: next.code, session: next.session };
      setSaved(place);
      persist(place);
      setRestoring(null);
      accept(next);
    },
    [accept],
  );
  // Rythme d'actualisation : 700 ms, ou celui demandé par le relais Cloudflare.
  const pollMs = useRef(700);
  const refresh = useCallback(
    async (place: Saved, open = false) => {
      const generation = navigation.current;
      const attempt = ++refreshId.current;
      try {
        const res = await fetch(
          `/api/werewolf?code=${encodeURIComponent(place.code)}&session=${encodeURIComponent(place.session)}`,
          { cache: 'no-store', signal: AbortSignal.timeout(10000) },
        );
        const asked = Number(res.headers.get('x-poll-ms'));
        pollMs.current = asked >= 700 && asked <= 10000 ? asked : 700;
        const data = await res.json();
        if (generation !== navigation.current || attempt !== refreshId.current) return false;
        if (!res.ok) {
          if (res.status === 401 && data.missingCookie) {
            setConnected(false);
            setError('Accès à ta place indisponible. Réessaie dans le même navigateur ou demande au narrateur d’autoriser la reconnexion.');
            setRestoring(null);
            return false;
          }
          if ([401, 403, 404].includes(res.status) && data.error) {
            if (open || roomRef.current?.session === place.session) {
              navigation.current++;
              failed.current = null;
              setPin(null);
              setRestoring(null);
              pending.current = null;
              setSaved(null);
              setConnected(true);
              for (const [storage, key] of [
                ['sessionStorage', 'lg:place'],
                ['localStorage', 'lg:last'],
                ['localStorage', 'lg:room:' + place.code],
              ] as const) {
                try {
                  const store = window[storage];
                  const previous = JSON.parse(store.getItem(key) ?? 'null');
                  if (previous?.session === place.session && previous.code === place.code)
                    store.removeItem(key);
                } catch {}
              }
              const url = new URL(location.href);
              if (url.searchParams.get('salle')?.toUpperCase() === place.code) {
                url.searchParams.delete('salle');
                history.replaceState(history.state, '', url);
              }
              roomRef.current = null;
              setRoom(null);
              setError(data.error);
            }
            return false;
          }
          throw new Error(data.error);
        }
        if (open) {
          remember(data);
          setError('');
        } else if (roomRef.current?.session === place.session) {
          accept(data);
          setError((message) => message.startsWith('Accès à ta place') ? '' : message);
        }
        return true;
      } catch {
        if (generation === navigation.current && attempt === refreshId.current) setConnected(false);
        return false;
      }
    },
    [accept, remember],
  );
  useEffect(() => {
    const linked = new URLSearchParams(location.search).get('salle')?.toUpperCase();
    const last = stored('sessionStorage', 'lg:place') ?? stored('localStorage', 'lg:last');
    const place = linked && linked !== last?.code ? stored('localStorage', 'lg:room:' + linked) : last;
    setSaved(place ?? last);
    setReady(true);
    if (place) setRestoring(place);
  }, []);

  // A phone can wake up before its network. Keep one polling loop even when
  // the initial GET failed and no room has been rendered yet.
  const active = room ?? restoring;
  useEffect(() => {
    if (!active?.session) return;
    let stopped = false;
    let cycle = 0;
    let failures = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const place = { code: active.code, session: active.session };
    const tick = async () => {
      clearTimeout(timer);
      const current = ++cycle;
      if (stopped || document.hidden) return;
      if (!busyRef.current) {
        const ok = await refresh(place, !room);
        if (stopped || current !== cycle) return;
        failures = ok ? 0 : failures + 1;
      }
      timer = setTimeout(tick, failures ? Math.min(8000, 1000 * 2 ** (failures - 1)) : pollMs.current);
    };
    const wake = () => {
      document.documentElement.dataset.lgHidden = String(document.hidden);
      void tick();
    };
    const offline = () => setConnected(false);
    if (room) timer = setTimeout(tick, 700);
    else void tick();
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('online', wake);
    window.addEventListener('pageshow', wake);
    window.addEventListener('focus', wake);
    window.addEventListener('offline', offline);
    return () => {
      stopped = true;
      refreshId.current++;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('online', wake);
      window.removeEventListener('pageshow', wake);
      window.removeEventListener('focus', wake);
      window.removeEventListener('offline', offline);
    };
  }, [active?.session, active?.code, !!room, refresh]);
  function cancelResume() {
    navigation.current++;
    refreshId.current++;
    setRestoring(null);
    setConnected(true);
  }
  async function post(payload: any) {
    if (busyRef.current) return;
    if (!roomRef.current) cancelResume();
    const generation = navigation.current;
    busyRef.current = true;
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/werewolf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          payload.operation === 'recover' ? { ...payload, browser: recoveryBrowser() } : payload,
        ),
        signal: AbortSignal.timeout(12000),
      });
      // Relais sans réponse du serveur : l'action a pu passer, on garde le même identifiant.
      if (res.status === 502 || res.status === 504) throw new DOMException('Relais', 'TimeoutError');
      const next = await res.json();
      if (navigation.current !== generation) return;
      if (!res.ok) {
        failed.current = null;
        if (res.status === 409 && roomRef.current)
          await refresh({ code: roomRef.current.code, session: roomRef.current.session });
        throw new Error(next.error ?? 'Action impossible.');
      }
      failed.current = null;
      if (roomRef.current?.session !== next.session) navigation.current++;
      remember(next);
      if (next.pin) setPin(next.pin);
      return next as View;
    } catch (e) {
      if (e instanceof Error && ['TimeoutError', 'TypeError', 'AbortError'].includes(e.name)) {
        failed.current = payload;
        setConnected(false);
        setError('La connexion a été interrompue. Tu peux réessayer la même action sans la doubler.');
      } else setError(e instanceof Error ? e.message : 'La connexion a été interrompue.');
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }
  function action(action: Action) {
    const r = roomRef.current;
    if (!r) return Promise.resolve(undefined);
    return post({
      operation: 'action',
      code: r.code,
      session: r.session,
      revision: r.revision,
      requestId: requestId(),
      action,
    });
  }
  // The pending receipt contains no role. Retry only after an authenticated
  // refresh, and only for the same seat and the same deal.
  const flushReceipt = useCallback(async (r: View) => {
    if (r.mode !== 'player') return;
    const receipt = pending.current ?? pendingReceipt(r);
    if (!receipt || receipt.session !== r.session) return;
    const clear = () => {
      if (pending.current === receipt) pending.current = null;
      if (pendingReceipt(r)?.requestId === receipt.requestId) {
        try { localStorage.removeItem('lg:read:' + r.code); } catch {}
      }
    };
    if (!r.canAcknowledge || r.me.read || receipt.dealId !== (r.dealId ?? null)) {
      clear();
      return;
    }
    if (flushing.current) return;
    flushing.current = true;
    const generation = navigation.current;
    try {
      const res = await fetch('/api/werewolf', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operation: 'acknowledge', code: r.code, revision: r.revision, ...receipt }),
        signal: AbortSignal.timeout(8000), keepalive: true,
      });
      if (!res.ok) return;
      const next = await res.json();
      if (generation === navigation.current && next.session === r.session) {
        clear();
        accept(next);
      }
    } catch {
      if (generation === navigation.current) setConnected(false);
    } finally {
      flushing.current = false;
    }
  }, [accept]);
  useEffect(() => {
    if (room && connected) void flushReceipt(room);
  }, [room, connected, flushReceipt]);
  function acknowledge() {
    const r = roomRef.current;
    if (r?.mode !== 'player' || !r.canAcknowledge || r.me.read) return;
    const receipt = { session: r.session, dealId: r.dealId ?? null, requestId: requestId() };
    pending.current = receipt;
    try { localStorage.setItem('lg:read:' + r.code, JSON.stringify(receipt)); } catch {}
    return flushReceipt(r);
  }
  function leaveView() {
    navigation.current++;
    pending.current = null;
    setRestoring(null);
    roomRef.current = null;
    setRoom(null);
    setPin(null);
    setError('');
    try {
      sessionStorage.removeItem('lg:place');
    } catch {}
  }
  return {
    room,
    ready,
    saved,
    error,
    setError,
    busy,
    connected,
    pin,
    setPin,
    post,
    action,
    acknowledge,
    leaveView,
    retry: failed.current ? () => post(failed.current) : null,
    restoring,
    cancelResume,
    resume: () => { if (saved) setRestoring({ ...saved }); },
  };
}
