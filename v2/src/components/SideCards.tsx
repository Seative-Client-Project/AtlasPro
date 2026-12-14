import { useEffect, useRef, useState } from 'react';
import { BRANCHES_TO_FINISH, KEY_DATES, KPI, SETUP, TEAM, type KeyDate } from '../data/mock';
import { ArrowLeft02Icon, ArrowRight02Icon, Calendar03Icon, SparklesIcon, Store01Icon } from '../icons';
import { photo } from '../lib/assets';
import { cx, daysUntil, formatDate } from '../lib/format';
import { usePrefersReducedMotion } from '../lib/hooks';
import { Button, Icon, IconButton, Skeleton } from './ui';

/* ---------------- Portfolio setup ---------------- */
export function PortfolioSetup({ loading, onContinue }: { loading: boolean; onContinue: () => void }) {
  const pct = (SETUP.done / SETUP.total) * 100;
  const [grow, setGrow] = useState(false);
  useEffect(() => { if (!loading) { const t = requestAnimationFrame(() => setGrow(true)); return () => cancelAnimationFrame(t); } }, [loading]);
  return (
    <section className="card setup" aria-labelledby="setup-title">
      <div className="row-between">
        <h2 id="setup-title" className="t-panel">Portfolio setup</h2>
        <Button variant="inset" size="sm" className="btn--chip btn--arrow" trailing={ArrowRight02Icon} onClick={onContinue}>Continue setup</Button>
      </div>
      <div className="setup__bar" role="progressbar" aria-valuemin={0} aria-valuemax={SETUP.total} aria-valuenow={SETUP.done} aria-label={`${SETUP.done} of ${SETUP.total} branches fully set up`}>
        <span className="setup__done" style={{ width: grow ? `${pct}%` : 0 }} />
      </div>
      <div className="row-between">
        <p className="setup__label">{loading ? <Skeleton w={130} h={16} /> : <><span className="t-body-lsb">{SETUP.done} branches</span><span className="t-small muted">fully set up</span></>}</p>
        <p className="t-body-lsb">of {SETUP.total}</p>
      </div>
    </section>
  );
}

/* ---------------- Key lease dates (carousel) ---------------- */
export function KeyLeaseDates({ loading, onReview }: { loading: boolean; onReview: (d: KeyDate) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const reduced = usePrefersReducedMotion();
  const onScroll = () => {
    const el = track.current; if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  useEffect(() => { onScroll(); window.addEventListener('resize', onScroll); return () => window.removeEventListener('resize', onScroll); }, [loading]);
  const move = (dir: 1 | -1) => {
    const el = track.current; if (!el) return;
    const card = el.querySelector<HTMLElement>('.date-card');
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 236) + 12), behavior: reduced ? 'auto' : 'smooth' });
  };
  return (
    <section className="card dates" aria-labelledby="dates-title">
      <div className="dates__head">
        <span className="icon-circle icon-circle--inset"><Icon icon={Calendar03Icon} size={18} /></span>
        <h2 id="dates-title" className="t-panel grow">Key lease dates</h2>
        <div className="dates__arrows">
          <IconButton icon={ArrowLeft02Icon} label="Previous dates" size={32} iconSize={16} variant="surface" disabled={edge.start} onClick={() => move(-1)} tooltip={false} />
          <IconButton icon={ArrowRight02Icon} label="Next dates" size={32} iconSize={16} variant="primary" disabled={edge.end} onClick={() => move(1)} tooltip={false} />
        </div>
      </div>
      <p className="t-body muted dates__sub">{KEY_DATES.length} dates in the next 90 days · {KPI.activeLeases} active leases</p>
      <div className="dates__track" ref={track} onScroll={onScroll} tabIndex={0} aria-label="Key lease dates, scroll sideways">
        {loading && [0, 1].map((i) => <div key={i} className="date-card"><Skeleton w={90} h={21} r={11} /><span className="grow" /><Skeleton w={120} h={18} /><Skeleton w={150} h={14} /><span className="grow" /><Skeleton w={100} h={34} /></div>)}
        {!loading && KEY_DATES.map((d, i) => {
          const days = daysUntil(d.date);
          return (
            <article key={d.id} className={cx('date-card', d.highlight && 'is-highlight')} style={{ animationDelay: `${i * 70}ms` }}>
              <div className="date-card__top">
                <span className={cx('tag', d.tagWeight === 600 && 'tag--strong')}>{d.tag}</span>
                <span className="t-small-m tabular">{formatDate(d.date)}</span>
              </div>
              <div className="date-card__mid">
                <h3 className="t-tile-sb">{d.branch}</h3>
                <p className="t-small date-card__note">{d.note}</p>
              </div>
              <div className="date-card__bot">
                <p className="t-date tabular">{d.action ? `${days} ${days === 1 ? 'day' : 'days'}` : `In ${days} days`}</p>
                {d.action === 'review' && <Button variant="dark" size="sm" className="btn--chip" onClick={() => onReview(d)}>Review</Button>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Branches to finish ---------------- */
/** Segmented ring from Figma: 50×50, ring 4.5px (inner radius 82%), segments start at 12 o'clock, 7.2° gaps. */
function arc(r: number, a0: number, a1: number) {
  const p = (a: number) => [25 + r * Math.cos((a * Math.PI) / 180), 25 + r * Math.sin((a * Math.PI) / 180)].map((v) => v.toFixed(3)).join(' ');
  return `M ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`;
}
function StepRing({ done, steps, delay }: { done: number; steps: number; delay: number }) {
  const span = 360 / steps, gap = 7.2, r = 22.75;
  return (
    <span className="ring" role="img" aria-label={`${done} of ${steps} steps done`}>
      <svg viewBox="0 0 50 50" width="50" height="50" aria-hidden="true">
        {Array.from({ length: steps }, (_, i) => {
          const a0 = -90 + i * span + (i ? 0.75 : 0);
          return <path key={i} d={arc(r, a0, a0 + span - gap)} className={cx('ring__seg', i < done && 'is-done')} pathLength={1}
            style={{ animationDelay: `${delay + i * 120}ms` }} />;
        })}
      </svg>
      <span className="ring__label tabular">{done}/{steps}</span>
    </span>
  );
}

export function BranchesToFinish({ loading, onOpen }: { loading: boolean; onOpen: (name: string) => void }) {
  return (
    <section className="card finish" aria-labelledby="finish-title">
      <div className="finish__head">
        <span className="icon-circle icon-circle--inset"><Icon icon={Store01Icon} size={18} /></span>
        <h2 id="finish-title" className="t-panel grow">Branches to finish</h2>
        <a href="#branches" className="link link--sb" onClick={(e) => { e.preventDefault(); onOpen('all'); }}>View all</a>
      </div>
      <div className="finish__list">
        {BRANCHES_TO_FINISH.map((b, i) => (
          <button key={b.id} className="finish__row" onClick={() => onOpen(b.name)} style={{ animationDelay: `${i * 80}ms` }} aria-label={`${b.name}: ${b.done} of ${b.steps} steps. Next: ${b.next}`}>
            {loading ? <Skeleton w={50} h={50} r={12} /> : <img className="finish__photo" src={photo(b.photo)} alt="" width={50} height={50} />}
            <span className="finish__body">
              <span className="t-body-lsb truncate">{b.name}</span>
              <span className="t-small muted truncate">{b.city} · Next: {b.next}</span>
            </span>
            {loading ? <Skeleton w={50} h={50} r={25} /> : <StepRing done={b.done} steps={b.steps} delay={300 + i * 120} />}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Team + Ask AI ---------------- */
export function TeamBar({ readings, onAsk, onTeam }: { readings: number; onAsk: (q: string) => void; onTeam: () => void }) {
  const [text, setText] = useState('');
  const example = 'Which leases end before March?';
  return (
    <section className="card team-bar" aria-label="Team and Atlaspro AI">
      <button className="team" onClick={onTeam} aria-label={`Team: ${TEAM.length} people in this workspace`}>
        <span className="avatars" aria-hidden="true">
          {TEAM.slice(0, 2).map((t) => <img key={t.id} src={photo(t.photo!)} alt="" width={36} height={36} />)}
          <span className="avatars__more">+{TEAM.length - 2}</span>
        </span>
        <span className="stack"><span className="t-user2">Team</span><span className="t-small muted">{TEAM.length} people in this workspace</span></span>
      </button>
      <form className="ask" onSubmit={(e) => { e.preventDefault(); onAsk(text.trim() || example); setText(''); }}>
        <span className="orb"><Icon icon={SparklesIcon} size={18} /></span>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={`Ask Atlaspro AI: “${example}”`} aria-label="Ask Atlaspro AI" />
        <span className="t-small-m muted2 ask__readings tabular">{readings} readings left</span>
        <button type="submit" className="ask__send" aria-label="Send question"><Icon icon={ArrowRight02Icon} size={18} /></button>
      </form>
    </section>
  );
}
