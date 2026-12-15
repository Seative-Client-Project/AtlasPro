import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AiCard, BranchesToFinish, KeyLeaseDates, Team } from './components/Cards';
import { KpiGrid, WeekChart } from './components/Hero';
import { AiPanel, CommandPalette } from './components/Overlays';
import { ToastProvider, useToast } from './components/Toast';
import { TopBar } from './components/TopBar';
import { Button, Dropdown } from './components/ui';
import { Upcoming } from './components/Upcoming';
import { BRANCHES, isLease, UPCOMING, type Currency, type UpcomingItem } from './data/mock';
import { Csv01Icon, Download04Icon, Pdf01Icon, Xls01Icon } from './icons';
import { daysUntil } from './lib/format';
import { useHotkey, useSimulatedQuery } from './lib/hooks';

/** Preview states for review: ?state=loading | empty | error (or #loading …). */
function previewState(): 'loading' | 'empty' | 'error' | null {
  const s = new URLSearchParams(location.search).get('state') ?? location.hash.replace('#', '');
  return s === 'loading' || s === 'empty' || s === 'error' ? s : null;
}

function Home() {
  const toast = useToast();
  const preview = useMemo(previewState, []);
  const [items, setItems] = useState<UpcomingItem[]>(UPCOMING);
  const [currency, setCurrency] = useState<Currency>('GEL');
  const [readings, setReadings] = useState(120);
  const [tab, setTab] = useState<'all' | 'overdue' | 'payments' | 'lease'>('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [openBill, setOpenBill] = useState<string | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [palette, setPalette] = useState(false);
  const [ai, setAi] = useState<{ open: boolean; q?: string }>({ open: false });
  const [reload, setReload] = useState(0);
  const [exporting, setExporting] = useState(false);
  const upcomingRef = useRef<HTMLElement>(null);

  const query = useSimulatedQuery(reload, 1100, preview === 'error');
  const loading = preview === 'loading' || query === 'loading';
  const status = preview === 'loading' ? 'loading' : query;

  const openItems = preview === 'empty' ? [] : items.filter((i) => i.state === 'open');
  const overdue = openItems.filter((i) => daysUntil(i.due) < 0);
  const oldestLate = overdue.length ? Math.max(...overdue.map((i) => -daysUntil(i.due))) : 0;
  const december = openItems.filter((i) => !isLease(i.kind) && i.due.startsWith('2026-12'));
  const leftToPay = december.reduce((a, i) => a + (i.amount ?? 0), 0);
  const toEnter = december.filter((i) => i.needsAmount).length;

  const navigate = useCallback((page: string) => {
    if (page === 'Home') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    toast.show(<><b>{page}</b> isn’t part of this prototype. Only Home is.</>, { tone: 'info' });
  }, [toast]);
  const scrollToUpcoming = () => upcomingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  useHotkey('k', useCallback(() => setPalette(true), []));
  useHotkey('j', useCallback(() => setAi({ open: true }), []));
  useEffect(() => {
    if (!mobileNav) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileNav(false); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [mobileNav]);

  const doExport = (fmt: string) => {
    setExporting(true);
    setTimeout(() => { setExporting(false); toast.show(<>Report exported as <b>{fmt}</b></>, { tone: 'success' }); }, 1200);
  };

  return (
    <div className="app">
      <a href="#main" className="skip-link">Skip to content</a>
      <TopBar active="Home" onNavigate={navigate} onOpenSearch={() => setPalette(true)} mobileNav={mobileNav} setMobileNav={setMobileNav} />

      <main id="main" className="page">
        <div className="hero">
          <div className="hero__left">
            <div className="page-head">
              <div className="stack page-head__title">
                <h1 className="t-page-title">Portfolio overview</h1>
                <p className="t-sub muted">{BRANCHES.length} branches · Amounts in {currency} · As of 13 Dec 2026</p>
              </div>
              <div className="page-actions">
                <Dropdown label="Report currency" align="right" width={200}
                  items={(['GEL', 'USD', 'EUR'] as Currency[]).map((c) => ({ id: c, label: c, hint: c === 'GEL' ? '₾' : c === 'USD' ? '$' : '€', selected: c === currency }))}
                  onSelect={(c) => setCurrency(c as Currency)}
                  trigger={({ open, toggle, ref }) => (
                    <Button ref={ref} variant="surface" className={open ? 'is-open' : undefined} trailing="chevron" onClick={toggle} aria-expanded={open} aria-haspopup="menu">
                      <span className="muted fw-400">Report in:</span> {currency}
                    </Button>
                  )} />
                <Dropdown label="Export report" align="right" width={200}
                  items={[{ id: 'PDF', label: 'PDF', icon: Pdf01Icon }, { id: 'CSV', label: 'CSV', icon: Csv01Icon }, { id: 'Excel', label: 'Excel', icon: Xls01Icon }]}
                  onSelect={doExport}
                  trigger={({ open, toggle, ref }) => <Button ref={ref} variant="dark" className={open ? 'is-open' : undefined} leading={Download04Icon} loading={exporting} onClick={toggle} aria-expanded={open} aria-haspopup="menu">{exporting ? 'Exporting…' : 'Export'}</Button>} />
              </div>
            </div>
            <KpiGrid loading={loading} currency={currency} leftToPay={leftToPay} decPayments={december.length} overdue={overdue.length} toEnter={toEnter} oldestLate={oldestLate}
              onNavigate={navigate} onOverdue={() => { setTab('overdue'); scrollToUpcoming(); }} />
          </div>
          <WeekChart currency={currency} loading={loading} />
        </div>

        <div className="bottom">
          <div className="bottom__left">
            <div className="pair">
              <KeyLeaseDates loading={loading} onReview={(d) => d.leaseItem && setOpenBill(d.leaseItem)} onLeases={() => navigate('Leases')} />
              <Team loading={loading} onTeam={() => navigate('Team')} onMember={(n) => toast.show(<>Opening <b>{n}</b>’s profile.</>, { tone: 'info' })} />
            </div>
            <Upcoming ref={upcomingRef} items={items} setItems={setItems} currency={currency} status={status} onRetry={() => setReload((r) => r + 1)}
              tab={tab} setTab={setTab} branchFilter={branchFilter} setBranchFilter={setBranchFilter}
              openBill={openBill} clearOpenBill={() => setOpenBill(null)} forceEmpty={preview === 'empty'} onAccounting={() => navigate('Accounting')} />
          </div>
          <div className="bottom__right">
            <BranchesToFinish loading={loading} onOpen={(name) => name === 'all' ? navigate('Branches') : toast.show(<>Opening <b>{name}</b>. Next step: branch details.</>, { tone: 'info' })} />
            <AiCard readings={readings} onAsk={() => setAi({ open: true })} />
          </div>
        </div>
      </main>

      <CommandPalette open={palette} onClose={() => setPalette(false)} items={items}
        onPickBranch={(b) => { setBranchFilter(b); setTab('all'); scrollToUpcoming(); }} onNavigate={navigate} />
      <AiPanel open={ai.open} onClose={() => setAi({ open: false })} readings={readings} setReadings={setReadings} items={items} currency={currency} initialQuestion={ai.q} />
    </div>
  );
}

export default function App() {
  return <ToastProvider><Home /></ToastProvider>;
}
