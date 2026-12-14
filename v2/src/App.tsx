import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CommandPalette, AiPanel } from './components/Overlays';
import { KpiTiles, LeftToPay, MonthlyCosts } from './components/Overview';
import { BranchesToFinish, KeyLeaseDates, PortfolioSetup, TeamBar } from './components/SideCards';
import { ToastProvider, useToast } from './components/Toast';
import { TopBar } from './components/TopBar';
import { Button, Dropdown } from './components/ui';
import { Upcoming } from './components/Upcoming';
import { KEY_DATES, UPCOMING, type Currency, type UpcomingItem } from './data/mock';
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

  const openItems = items.filter((i) => i.state === 'open');
  const overdue = openItems.filter((i) => daysUntil(i.due) < 0);
  const oldestLate = overdue.length ? Math.max(...overdue.map((i) => -daysUntil(i.due))) : 0;

  const navigate = useCallback((page: string) => {
    if (page === 'Home') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    toast.show(<><b>{page}</b> isn’t part of this prototype — only Home is.</>, { tone: 'info' });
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
      <TopBar active="Home" onNavigate={navigate} onOpenSearch={() => setPalette(true)} onOpenAi={() => setAi({ open: true })} readings={readings}
        accountingBadge={overdue.length} mobileNav={mobileNav} setMobileNav={setMobileNav} />

      <main id="main" className="page">
        <div className="page-header">
          <h1 className="t-page-title">Portfolio overview</h1>
          <div className="page-actions">
            <Dropdown label="Report currency" align="right" width={200}
              items={(['GEL', 'USD', 'EUR'] as Currency[]).map((c) => ({ id: c, label: c, hint: c === 'GEL' ? '₾' : c === 'USD' ? '$' : '€', selected: c === currency }))}
              onSelect={(c) => setCurrency(c as Currency)}
              trigger={({ open, toggle, ref }) => <Button ref={ref} variant="surface" className={open ? 'is-open' : undefined} trailing="chevron" onClick={toggle} aria-expanded={open} aria-haspopup="menu">Report in {currency}</Button>} />
            <Dropdown label="Export report" align="right" width={220}
              items={[{ id: 'PDF', label: 'PDF', icon: Pdf01Icon }, { id: 'CSV', label: 'CSV', icon: Csv01Icon }, { id: 'Excel', label: 'Excel', icon: Xls01Icon }]}
              onSelect={doExport}
              trigger={({ open, toggle, ref }) => <Button ref={ref} variant="surface" className={open ? 'is-open' : undefined} leading={Download04Icon} loading={exporting} onClick={toggle} aria-expanded={open} aria-haspopup="menu">{exporting ? 'Exporting…' : 'Export report'}</Button>} />
          </div>
        </div>

        <div className="grid">
          <div className="area-overview">
            <KpiTiles loading={loading} overdueCount={overdue.length} oldestLate={oldestLate} keyDates={KEY_DATES.length} onNavigate={navigate} />
            <MonthlyCosts currency={currency} loading={loading} />
          </div>
          <div className="area-pay">
            <LeftToPay items={items} currency={currency} setCurrency={setCurrency} loading={loading}
              onOpenAccounting={() => navigate('Accounting')}
              onOverdue={() => { setTab('overdue'); scrollToUpcoming(); }}
              onBill={(id) => setOpenBill(id)} />
          </div>
          <div className="area-today">
            <Upcoming ref={upcomingRef} items={items} setItems={setItems} currency={currency} status={status} onRetry={() => setReload((r) => r + 1)}
              tab={tab} setTab={setTab} branchFilter={branchFilter} setBranchFilter={setBranchFilter}
              openBill={openBill} clearOpenBill={() => setOpenBill(null)} forceEmpty={preview === 'empty'} />
            <TeamBar readings={readings} onAsk={(q) => setAi({ open: true, q })} onTeam={() => navigate('Team')} />
          </div>
          <div className="area-side">
            <PortfolioSetup loading={loading} onContinue={() => toast.show('Setup continues with Batumi Boulevard Shop — branch details.', { tone: 'info' })} />
            <KeyLeaseDates loading={loading} onReview={(d) => d.leaseItem && setOpenBill(d.leaseItem)} />
            <BranchesToFinish loading={loading} onOpen={(name) => name === 'all' ? navigate('Branches') : toast.show(<>Opening <b>{name}</b> — next step: branch details.</>, { tone: 'info' })} />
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
