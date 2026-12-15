import { useEffect, useRef, useState, type RefObject } from 'react';

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** Animates a number from its previous value to `target`. Re-runs whenever target changes. */
export function useCountUp(target: number, duration = 900, enabled = true) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(enabled && !reduced ? 0 : target);
  const from = useRef(enabled && !reduced ? 0 : target);
  useEffect(() => {
    if (!enabled) return;
    if (reduced) { setValue(target); from.current = target; return; }
    let start = -1;
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      if (start < 0) start = now;
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const v = a + (target - a) * easeOutCubic(t);
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); from.current = target; };
  }, [target, duration, enabled, reduced]);
  return value;
}

/** Simulated request: resolves after `delay` ms. Bump `key` to refetch. */
export type QueryStatus = 'loading' | 'success' | 'error';
export function useSimulatedQuery(key: unknown, delay = 1100, fail = false): QueryStatus {
  const [status, setStatus] = useState<QueryStatus>('loading');
  useEffect(() => {
    setStatus('loading');
    const t = setTimeout(() => setStatus(fail ? 'error' : 'success'), delay);
    return () => clearTimeout(t);
  }, [key, delay, fail]);
  return status;
}

export function useClickOutside(ref: RefObject<HTMLElement | null>, onOutside: () => void, active = true) {
  useEffect(() => {
    if (!active) return;
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onOutside(); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onOutside(); };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', handler); document.removeEventListener('keydown', esc); };
  }, [ref, onOutside, active]);
}

export function useHotkey(key: string, handler: () => void) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === key) { e.preventDefault(); handler(); }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [key, handler]);
}
