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

/**
 * Lets a mouse drag a sideways-scrolling row (touch and trackpads already scroll it natively).
 * After a drag it snaps to the nearest child and swallows the click so nothing opens by accident.
 */
export function useDragScroll<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0;
    let startLeft = 0;
    let down = false;
    let moved = false;

    const snapToNearest = () => {
      const kids = Array.from(el.children) as HTMLElement[];
      if (!kids.length) return;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      let best = 0;
      let bestDist = Infinity;
      for (const k of kids) {
        const target = k.offsetLeft - pad;
        const d = Math.abs(target - el.scrollLeft);
        if (d < bestDist) { bestDist = d; best = target; }
      }
      el.scrollTo({ left: best, behavior: 'smooth' });
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (el.scrollWidth <= el.clientWidth + 1) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 5) return;
      if (!moved) {
        moved = true;
        el.style.scrollSnapType = 'none';
        el.style.scrollBehavior = 'auto';
        el.classList.add('is-dragging');
      }
      el.scrollLeft = startLeft - dx;
      e.preventDefault();
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (moved) {
        el.classList.remove('is-dragging');
        snapToNearest();
        window.setTimeout(() => { el.style.scrollSnapType = ''; el.style.scrollBehavior = ''; }, 400);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    };
    const onDragStart = (e: DragEvent) => { if (down) e.preventDefault(); };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('dragstart', onDragStart);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('dragstart', onDragStart);
    };
  }, [ref]);
}
