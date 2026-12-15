import { Calendar03Icon, Cancel01Icon, Home01Icon, Location01Icon, Money04Icon, Search01Icon, SentIcon, SparklesIcon, Store01Icon } from '../icons';
import type { IconSvgElement } from '@hugeicons/react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { branch, BRANCHES, isLease, KEY_DATES, KIND_LABEL, type Currency, type UpcomingItem } from '../data/mock';
import { cx, daysUntil, formatDate, money } from '../lib/format';
import { NAV } from './TopBar';
import { Icon, IconButton } from './ui';

/* ---------------- ⌘K command palette ---------------- */
interface Result { id: string; group: string; label: string; hint?: string; icon: IconSvgElement; run: () => void }

export function CommandPalette({ open, onClose, items, onPickBranch, onNavigate }: {
  open: boolean; onClose: () => void; items: UpcomingItem[]; onPickBranch: (b: string) => void; onNavigate: (id: string) => void;
}) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) { setQ(''); setSel(0); requestAnimationFrame(() => input.current?.focus()); } }, [open]);

  const results = useMemo<Result[]>(() => {
    const s = q.trim().toLowerCase();
    const pages: Result[] = NAV.map((p) => ({ id: 'p-' + p, group: 'Pages', label: p, hint: 'Page', icon: p === 'Home' ? Home01Icon : Location01Icon, run: () => onNavigate(p) }));
    const branches: Result[] = BRANCHES.map((b) => ({ id: 'b-' + b.id, group: 'Branches', label: b.label, hint: b.city, icon: Store01Icon, run: () => onPickBranch(b.id) }));
    const upcoming = items.filter((i) => i.state === 'open').slice(0, 40).map((i) => ({
      id: 'u-' + i.id, group: 'Upcoming', label: `${KIND_LABEL[i.kind]} · ${branch(i.branch).label}`, hint: formatDate(i.due, { day: 'numeric', month: 'short' }),
      icon: isLease(i.kind) ? Calendar03Icon : Money04Icon, run: () => onPickBranch(i.branch),
    }));
    const all = [...pages, ...branches, ...upcoming];
    return (s ? all.filter((r) => `${r.label} ${r.hint ?? ''}`.toLowerCase().includes(s)) : [...branches.slice(0, 5), ...upcoming.slice(0, 4), ...pages.slice(0, 3)]).slice(0, 12);
  }, [q, items, onPickBranch, onNavigate]);

  useEffect(() => { setSel(0); }, [q]);
  if (!open) return null;
  const run = (r?: Result) => { if (!r) return; r.run(); onClose(); };
  const groups = Array.from(new Set(results.map((r) => r.group)));
  return (
    <div className="modal-backdrop modal-backdrop--top" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search">
        <div className="palette__input">
          <Icon icon={Search01Icon} size={20} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search branches, leases, landlords…" aria-label="Search" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={results[sel]?.id}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === 'Enter') run(results[sel]);
              if (e.key === 'Escape') onClose();
            }} />
          <kbd className="kbd kbd--inset">Esc</kbd>
        </div>
        <div className="palette__list" id="palette-list" role="listbox">
          {results.length === 0 && <p className="palette__empty t-body muted">No results for “{q}”. Try a branch name or a city.</p>}
          {groups.map((g) => (
            <div key={g}>
              <p className="palette__group t-caption-m muted">{g}</p>
              {results.filter((r) => r.group === g).map((r) => {
                const idx = results.indexOf(r);
                return (
                  <button key={r.id} id={r.id} role="option" aria-selected={idx === sel} className={cx('palette__item', idx === sel && 'is-active')} onMouseMove={() => setSel(idx)} onClick={() => run(r)}>
                    <span className="icon-circle icon-circle--inset icon-circle--sm"><Icon icon={r.icon} size={16} /></span>
                    <span className="t-body-m grow">{r.label}</span>
                    {r.hint && <span className="t-small muted">{r.hint}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="palette__foot t-caption muted"><span><kbd className="kbd kbd--inset">↑</kbd><kbd className="kbd kbd--inset">↓</kbd> to move</span><span><kbd className="kbd kbd--inset">↵</kbd> to open</span></div>
      </div>
    </div>
  );
}

/* ---------------- Ask Atlaspro AI ---------------- */
interface Msg { from: 'you' | 'ai'; body: ReactNode }

function answer(q: string, items: UpcomingItem[], currency: Currency): ReactNode {
  const s = q.toLowerCase();
  if (/(lease|notice|march|renew)/.test(s)) {
    return (<>
      <p>These lease dates come up before the end of March:</p>
      <ul>{[...KEY_DATES].sort((a, b) => a.date.localeCompare(b.date)).map((d) => <li key={d.id}><b>{d.branch}</b> — {d.tag.toLowerCase()} {formatDate(d.date, { day: 'numeric', month: 'short', year: 'numeric' })} (in {daysUntil(d.date)} days)</li>)}</ul>
      <p className="muted">Tbilisi Mall needs a renew-or-end decision first.</p>
    </>);
  }
  if (/(pay|overdue|rent|due|owe)/.test(s)) {
    const dec = items.filter((i) => !isLease(i.kind) && i.state === 'open' && i.due.startsWith('2026-12'));
    const sum = dec.reduce((a, i) => a + (i.amount ?? 0), 0);
    const late = dec.filter((i) => daysUntil(i.due) < 0).length;
    return (<>
      <p>{late > 0 ? <><b>{late} {late === 1 ? 'bill is' : 'bills are'} overdue.</b> </> : 'Nothing is overdue. '}<b>{dec.length} payments</b> are left in December, totalling <b>{money(sum, currency)}</b>:</p>
      <ul>{dec.map((i) => <li key={i.id}>{KIND_LABEL[i.kind]} · {branch(i.branch).label} — {i.amount == null ? 'amount to enter' : money(i.amount, currency)}, {formatDate(i.due, { day: 'numeric', month: 'short' })}</li>)}</ul>
    </>);
  }
  return <p>In this prototype I can answer questions about <b>lease dates</b> and <b>payments due</b>. Try “Which leases end before March?”</p>;
}

export function AiPanel({ open, onClose, readings, setReadings, items, currency, initialQuestion }: {
  open: boolean; onClose: () => void; readings: number; setReadings: (n: number) => void; items: UpcomingItem[]; currency: Currency; initialQuestion?: string;
}) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [thinking, setThinking] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const asked = useRef<string | undefined>(undefined);

  const ask = (q: string) => {
    if (!q.trim() || thinking || readings <= 0) return;
    setMsgs((m) => [...m, { from: 'you', body: q }]);
    setText(''); setThinking(true); setReadings(readings - 1);
    setTimeout(() => { setMsgs((m) => [...m, { from: 'ai', body: answer(q, items, currency) }]); setThinking(false); }, 1400);
  };
  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => input.current?.focus());
    if (initialQuestion && asked.current !== initialQuestion) { asked.current = initialQuestion; ask(initialQuestion); }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialQuestion]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [msgs, thinking]);

  return (
    <>
      <div className={cx('drawer-scrim', open && 'is-open')} onClick={onClose} aria-hidden="true" />
      <aside className={cx('drawer', open && 'is-open')} aria-label="Ask Atlaspro AI" aria-hidden={!open} inert={!open}>
        <div className="drawer__head">
          <span className="orb orb--lg"><Icon icon={SparklesIcon} size={18} /></span>
          <div className="grow"><p className="t-tile">Atlaspro AI</p><p className="t-small muted tabular">{readings} readings left</p></div>
          <IconButton icon={Cancel01Icon} label="Close" variant="inset" size={36} iconSize={18} onClick={onClose} tooltip={false} />
        </div>
        <div className="drawer__body">
          {msgs.length === 0 && !thinking && (
            <div className="ai-empty">
              <p className="t-panel">What would you like to know?</p>
              <p className="t-body muted">Answers use your portfolio data. Each question uses one reading.</p>
              <div className="ai-suggestions">
                {['Which leases end before March?', 'What payments are due this month?', 'Lease ends and notice dates'].map((q) => (
                  <button key={q} className="suggestion-chip" onClick={() => ask(q)}>{q}</button>
                ))}
              </div>
            </div>
          )}
          {msgs.map((m, i) => <div key={i} className={cx('bubble', `bubble--${m.from}`)}>{m.body}</div>)}
          {thinking && <div className="bubble bubble--ai bubble--typing" aria-label="Atlaspro AI is typing"><span /><span /><span /></div>}
          <div ref={end} />
        </div>
        <form className="drawer__input" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
          <textarea ref={input} rows={1} value={text} onChange={(e) => setText(e.target.value)} placeholder={readings > 0 ? 'Ask about leases, payments, branches…' : 'No readings left this month'}
            disabled={readings <= 0} aria-label="Your question" onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(text); } }} />
          <button type="submit" className="send" disabled={!text.trim() || thinking || readings <= 0} aria-label="Send"><Icon icon={SentIcon} size={18} /></button>
        </form>
      </aside>
    </>
  );
}
