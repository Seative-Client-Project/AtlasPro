import { Fragment } from 'react';
import aiBubble from '../assets/ai-bubble.png';
import { BRANCHES_TO_FINISH, KEY_DATES, SETUP, TEAM, type KeyDate } from '../data/mock';
import { ArrowUpRight01Icon, MapsIcon } from '../icons';
import { photo } from '../lib/assets';
import { cx, daysUntil, formatDate } from '../lib/format';
import { Button, Icon, IconButton, Skeleton } from './ui';

function CardHead({ title, id, count, action }: { title: string; id: string; count?: number; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="card-head">
      <h2 id={id} className="t-card-title">{title}</h2>
      {count !== undefined && <span className="count mono">{count}</span>}
      <span className="grow" />
      {action && <button className="link" onClick={action.onClick}>{action.label}</button>}
    </div>
  );
}

const Divider = () => <span className="divider" aria-hidden="true" />;

/* ---------------- Key lease dates ---------------- */
export function KeyLeaseDates({ loading, onReview, onLeases }: { loading: boolean; onReview: (d: KeyDate) => void; onLeases: () => void }) {
  const dates = [...KEY_DATES].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <section className="card side-card" aria-labelledby="dates-title">
      <CardHead title="Key lease dates" id="dates-title" count={dates.length} action={{ label: 'View all', onClick: onLeases }} />
      <div className="list">
        {dates.map((d, i) => {
          const n = daysUntil(d.date);
          const tone = n <= 7 ? 'danger' : n <= 45 ? 'warning' : 'neutral';
          return (
            <Fragment key={d.id}>
              {i > 0 && <Divider />}
              {loading ? <div className="date-row"><Skeleton w={48} h={50} r={12} /><span className="stack grow"><Skeleton w={110} h={15} /><Skeleton w={150} h={13} /></span></div> : (
                <button className="date-row" onClick={() => onReview(d)} aria-label={`${d.tag}, ${d.branch}, ${formatDate(d.date, { day: 'numeric', month: 'long' })}, in ${n} days`}>
                  <span className="date-chip"><span className="date-chip__m">{formatDate(d.date, { month: 'short' })}</span><span className="date-chip__d mono">{formatDate(d.date, { day: 'numeric' })}</span></span>
                  <span className="stack grow"><span className="t-row-title truncate">{d.tag}</span><span className="t-body muted truncate">{d.branch}</span></span>
                  <span className={cx('tag', `tag--${tone}`)}>{n} {n === 1 ? 'day' : 'days'}</span>
                </button>
              )}
            </Fragment>
          );
        })}
      </div>
      <div className="card-foot">
        <span className="dot dot--teal" aria-hidden="true" /><span className="t-body body grow">No notice dates missed</span>
        <button className="link" onClick={onLeases}>Open leases</button>
      </div>
    </section>
  );
}

/* ---------------- Team ---------------- */
export function Team({ loading, onTeam, onMember }: { loading: boolean; onTeam: () => void; onMember: (name: string) => void }) {
  const online = TEAM.filter((t) => t.online).length;
  return (
    <section className="card side-card" aria-labelledby="team-title">
      <CardHead title="Team" id="team-title" count={TEAM.length} action={{ label: 'View all', onClick: onTeam }} />
      <div className="list">
        {TEAM.map((m, i) => (
          <Fragment key={m.id}>
            {i > 0 && <Divider />}
            {loading ? <div className="member"><Skeleton w={48} h={48} r={24} /><span className="stack grow"><Skeleton w={120} h={15} /><Skeleton w={130} h={13} /></span></div> : (
              <button className="member" onClick={() => onMember(m.name)}>
                <span className="member__avatar" style={{ background: m.tone }}>{m.initials}{m.online && <span className="member__online" title="Online now" />}</span>
                <span className="stack grow"><span className="t-row-title truncate">{m.name}</span><span className="t-mono-s muted">{m.phone}</span></span>
                <span className="role">{m.role}</span>
              </button>
            )}
          </Fragment>
        ))}
      </div>
      <div className="card-foot">
        <span className="t-body body grow">{online > 1 ? `${online} people are online` : 'Nobody else is online right now'}</span>
      </div>
    </section>
  );
}

/* ---------------- Branches to finish ---------------- */
export function BranchesToFinish({ loading, onOpen }: { loading: boolean; onOpen: (name: string | 'all') => void }) {
  return (
    <section className="card finish" aria-labelledby="finish-title">
      <CardHead title="Branches to finish" id="finish-title" count={SETUP.todo} action={{ label: 'View all', onClick: () => onOpen('all') }} />
      <div className="finish__list">
        {BRANCHES_TO_FINISH.map((b, i) => (
          <Fragment key={b.id}>
            {i > 0 && <Divider />}
            {loading ? <div className="branch"><Skeleton w={104} h={104} r={16} /><span className="stack grow"><Skeleton w={90} h={22} r={11} /><Skeleton w={150} h={16} /><Skeleton w={130} h={13} /></span></div> : (
              <div className="branch">
                <img className="branch__photo" src={photo(b.photo)} alt="" width={104} height={104} loading="lazy" />
                <div className="branch__body">
                  <div className="branch__top">
                    <span className="stack branch__text">
                      <span className="next-tag">Next: {b.next}</span>
                      <span className="t-branch truncate">{b.name}</span>
                      <span className="branch__where t-body muted"><Icon icon={MapsIcon} size={14} /><span className="truncate">{b.city} · Leased · {b.area} m²</span></span>
                    </span>
                    <IconButton icon={ArrowUpRight01Icon} label={`Continue setup: ${b.name}`} size={36} iconSize={16} variant="inset" className="open-btn" onClick={() => onOpen(b.name)} tooltip="top" />
                  </div>
                  <div className="steps" role="img" aria-label={`${b.done} of ${b.steps} setup steps done`}>
                    <span className="steps__bar">{Array.from({ length: b.steps }, (_, s) => <span key={s} className={cx('steps__seg', s < b.done && 'is-done')} style={{ animationDelay: `${s * 80 + i * 120}ms` }} />)}</span>
                    <span className="steps__n mono">{b.done} of {b.steps}</span>
                  </div>
                </div>
              </div>
            )}
          </Fragment>
        ))}
      </div>
      <div className="card-foot"><span className="t-body muted">{SETUP.todo} of {SETUP.total} branches still need setup</span></div>
    </section>
  );
}

/* ---------------- Atlaspro AI ---------------- */
export function AiCard({ readings, onAsk }: { readings: number; onAsk: () => void }) {
  return (
    <section className="card ai-card" aria-labelledby="ai-title">
      <div className="ai-card__top">
        <span className="ai-tag">{"\u2726\u00a0\u00a0Atlaspro AI"}</span>
        <span className="t-body muted">{readings} of 120 readings left</span>
      </div>
      <div className="ai-card__body">
        <div className="ai-card__mid">
          <img className="ai-card__img" src={aiBubble} alt="" width={115} height={90} />
          <h2 id="ai-title" className="t-card-title ai-card__q">Ask about lease ends, notice dates, payments due or overdue, or anything else.</h2>
        </div>
        <div className="ai-card__cta">
          <span className="ai-ready">{"\u2022\u00a0\u00a0"}{readings > 0 ? 'Ready to answer' : 'No readings left this month'}</span>
          <Button variant="dark" className="ai-card__btn" onClick={onAsk} disabled={readings <= 0}>Ask a question</Button>
        </div>
      </div>
    </section>
  );
}
