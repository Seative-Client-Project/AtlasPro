import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { ArrowDown01Icon, Cancel01Icon, Tick02Icon } from '../icons';
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../lib/format';
import { useClickOutside } from '../lib/hooks';

export function Icon({ icon, size = 20, className, strokeWidth }: { icon: IconSvgElement; size?: number; className?: string; strokeWidth?: number }) {
  // No default stroke override: each path keeps the exact stroke width exported from Figma.
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} color="currentColor" className={cx('icon', className)} aria-hidden="true" />;
}

export function Spinner({ size = 16, label }: { size?: number; label?: string }) {
  return (
    <span className="spinner" style={{ width: size, height: size }} role={label ? 'status' : undefined} aria-label={label}>
      <svg viewBox="0 0 24 24" width={size} height={size}><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="42 100" strokeLinecap="round" /></svg>
    </span>
  );
}

type BtnVariant = 'surface' | 'inset' | 'outline' | 'primary' | 'dark' | 'ghost' | 'danger';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant; size?: 'md' | 'sm'; leading?: IconSvgElement; trailing?: IconSvgElement | 'chevron'; loading?: boolean; children?: ReactNode;
  ref?: React.Ref<HTMLButtonElement>;
}
export function Button({ variant = 'surface', size = 'md', leading, trailing, loading, children, className, disabled, ...rest }: ButtonProps) {
  return (
    <button {...rest} disabled={disabled || loading} aria-busy={loading || undefined} className={cx('btn', `btn--${variant}`, `btn--${size}`, loading && 'is-loading', className)}>
      {loading ? <Spinner size={16} /> : leading && <Icon icon={leading} size={18} />}
      {children && <span className="btn__label">{children}</span>}
      {trailing && !loading && <Icon icon={trailing === 'chevron' ? ArrowDown01Icon : trailing} size={16} className="btn__trail" />}
    </button>
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconSvgElement; label: string; size?: number; iconSize?: number; variant?: 'surface' | 'inset' | 'primary' | 'ghost'; badge?: number; tooltip?: boolean | 'bottom' | 'top' | 'right';
  ref?: React.Ref<HTMLButtonElement>;
}
export function IconButton({ icon, label, size = 40, iconSize = 20, variant = 'surface', badge, tooltip = 'bottom', className, ...rest }: IconButtonProps) {
  const btn = (
    <button {...rest} aria-label={label} className={cx('icon-btn', `icon-btn--${variant}`, className)} style={{ width: size, height: size }}>
      <Icon icon={icon} size={iconSize} />
      {badge ? <span className="icon-btn__badge" aria-hidden="true">{badge > 9 ? '9+' : badge}</span> : null}
    </button>
  );
  return tooltip ? <Tooltip text={label} side={tooltip === true ? 'bottom' : tooltip}>{btn}</Tooltip> : btn;
}

export type Tone = 'danger' | 'warning' | 'neutral' | 'success' | 'info';
export function StatusChip({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={cx('chip', `chip--${tone}`)}><span className="chip__dot" aria-hidden="true" />{children}</span>;
}

export function Pill({ tone, children }: { tone: 'green' | 'blue' | 'orange' | 'violet' | 'neutral'; children: ReactNode }) {
  return <span className={cx('pill', `pill--${tone}`)}>{children}</span>;
}

export function Skeleton({ w, h = 14, r = 8, className }: { w?: number | string; h?: number; r?: number; className?: string }) {
  return <span className={cx('skeleton', className)} style={{ width: w ?? '100%', height: h, borderRadius: r }} aria-hidden="true" />;
}

type TipSide = 'top' | 'bottom' | 'right';
/* Places a bubble next to its anchor in viewport coordinates: flips to the other side when there is no room and stays 8px inside the screen. */
function placeTip(a: DOMRect, b: DOMRect, side: TipSide) {
  const m = 8, gap = side === 'right' ? 10 : 8, vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  let s: TipSide = side;
  if (s === 'top' && a.top - gap - b.height < m) s = 'bottom';
  else if (s === 'bottom' && a.bottom + gap + b.height > vh - m) s = 'top';
  else if (s === 'right' && a.right + gap + b.width > vw - m) s = a.top - gap - b.height >= m ? 'top' : 'bottom';
  let x: number, y: number;
  if (s === 'right') { x = a.right + gap; y = a.top + a.height / 2 - b.height / 2; }
  else { x = a.left + a.width / 2 - b.width / 2; y = s === 'top' ? a.top - gap - b.height : a.bottom + gap; }
  x = Math.min(Math.max(x, m), vw - m - b.width);
  y = Math.min(Math.max(y, m), vh - m - b.height);
  return { x: Math.round(x), y: Math.round(y), s };
}

/* Tooltip bubbles render in a fixed layer on document.body, so no card, sticky sidebar or overflow can cover or clip them. */
export function Tooltip({ text, side = 'top', children }: { text: ReactNode; side?: TipSide; children: ReactNode }) {
  const id = useId();
  const anchor = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const show = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const el = anchor.current;
      if (el && !el.closest('.dropdown')?.querySelector('.menu')) setOpen(true);
    }, 250);
  };
  const hide = () => { window.clearTimeout(timer.current); setOpen(false); };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    if (!open || !anchor.current || !bubble.current) return;
    const b = bubble.current;
    const p = placeTip(anchor.current.getBoundingClientRect(), b.getBoundingClientRect(), side);
    b.style.left = `${p.x}px`; b.style.top = `${p.y}px`;
    b.dataset.side = p.s;
    const raf = requestAnimationFrame(() => b.classList.add('is-shown'));
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', close, true); window.removeEventListener('resize', close); };
  }, [open, side, text]);
  return (
    <span ref={anchor} className={cx('tt', `tt--${side}`)} aria-describedby={open ? id : undefined}
      onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide} onPointerDown={hide} onKeyDown={(e) => e.key === 'Escape' && hide()}>
      {children}
      {open && createPortal(<span ref={bubble} role="tooltip" id={id} className="tt__bubble">{text}</span>, document.body)}
    </span>
  );
}

export function Avatar({ src, initials, size = 40, tone = 'violet', online }: { src?: string; initials: string; size?: number; tone?: 'violet' | 'blue' | 'peach' | 'teal'; online?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={cx('avatar', `avatar--${tone}`)} style={{ width: size, height: size, fontSize: size * 0.32 }}>
      {src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} /> : <span aria-hidden="true">{initials}</span>}
      {online && <span className="avatar__online" title="Online" />}
    </span>
  );
}

/* ---------------- Dropdown menu ---------------- */
export interface MenuItem { id: string; label: ReactNode; hint?: ReactNode; icon?: IconSvgElement; selected?: boolean; disabled?: boolean; danger?: boolean }
interface DropdownProps {
  trigger: (p: { open: boolean; toggle: () => void; ref: React.Ref<HTMLButtonElement>; 'aria-expanded': boolean; 'aria-haspopup': 'menu' }) => ReactNode;
  items?: MenuItem[]; onSelect?: (id: string) => void; align?: 'left' | 'right'; width?: number; header?: ReactNode; footer?: ReactNode; children?: ReactNode; label: string;
}
export function Dropdown({ trigger, items, onSelect, align = 'left', width = 240, header, footer, children, label }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(wrap, close, open);
  useEffect(() => {
    if (open) requestAnimationFrame(() => list.current?.querySelector<HTMLElement>('[role=menuitem]:not([aria-disabled=true]), [data-autofocus]')?.focus());
  }, [open]);
  const onKey = (e: React.KeyboardEvent) => {
    const els = Array.from(list.current?.querySelectorAll<HTMLElement>('[role=menuitem]:not([aria-disabled=true])') ?? []);
    const i = els.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); els[(i + 1) % els.length]?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); els[(i - 1 + els.length) % els.length]?.focus(); }
    if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); }
  };
  return (
    <div className="dropdown" ref={wrap}>
      {trigger({ open, toggle: () => setOpen((o) => !o), ref: btn, 'aria-expanded': open, 'aria-haspopup': 'menu' })}
      {open && (
        <div className={cx('menu', `menu--${align}`)} style={{ width }} role="menu" aria-label={label} ref={list} onKeyDown={onKey}>
          {header}
          {items?.map((it) => (
            <button key={it.id} role="menuitem" type="button" aria-disabled={it.disabled || undefined} tabIndex={-1}
              className={cx('menu__item', it.selected && 'is-selected', it.danger && 'is-danger')}
              onClick={() => { if (it.disabled) return; onSelect?.(it.id); setOpen(false); btn.current?.focus(); }}>
              {it.icon && <Icon icon={it.icon} size={18} />}
              <span className="menu__label">{it.label}</span>
              {it.hint && <span className="menu__hint">{it.hint}</span>}
              {it.selected && <Icon icon={Tick02Icon} size={16} className="menu__check" />}
            </button>
          ))}
          {children}
          {footer}
        </div>
      )}
    </div>
  );
}

/* ---------------- Modal ---------------- */
export function Modal({ open, onClose, title, children, footer, icon }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; icon?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>('[data-autofocus], button')?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) {
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])'));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); prev?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={id} ref={ref}>
        <div className="modal__head">
          {icon}
          <h2 id={id} className="modal__title">{title}</h2>
          <IconButton icon={Cancel01Icon} label="Close" variant="inset" size={36} iconSize={18} onClick={onClose} tooltip={false} />
        </div>
        <div className="modal__body">{children}</div>
        {footer && <div className="modal__foot">{footer}</div>}
      </div>
    </div>
  );
}
