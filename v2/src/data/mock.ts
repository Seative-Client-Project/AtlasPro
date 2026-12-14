/* Demo data for the Version 2 home (Figma node 5:29509).
   Figures are wired so every number on the page agrees with the design:
   – December open payments sum to ₾45,821.00 (left to pay), of ₾64,548 due → 29% paid
   – Upcoming: 27 items = 24 payments (3 overdue) + 3 lease decisions
   – Monthly costs Jan–Nov sum to ₾695,800 vs ₾704,000 budget → ₾8,200 under budget */

export const TODAY = new Date('2026-12-13T00:00:00');

export type Currency = 'GEL' | 'USD' | 'EUR';
export const RATES: Record<Currency, number> = { GEL: 1, USD: 0.37, EUR: 0.34 }; // demo rates
export const SYMBOL: Record<Currency, string> = { GEL: '₾', USD: '$', EUR: '€' };

export interface Person { id: string; name: string; initials: string; tone: string }
export const PEOPLE: Person[] = [
  { id: 'ronald', name: 'Ronald R.', initials: 'RR', tone: '#dceafd' },
  { id: 'courtney', name: 'Courtney', initials: 'C', tone: '#d5f3ec' },
  { id: 'floyd', name: 'Floyd M.', initials: 'FM', tone: '#dceafd' },
  { id: 'ralph', name: 'Ralph E.', initials: 'RE', tone: '#e7e2fe' },
  { id: 'jane', name: 'Jane C.', initials: 'JC', tone: '#d5f3ec' },
  { id: 'marvin', name: 'Marvin', initials: 'M', tone: '#ffe6d3' },
];
export const person = (id: string) => PEOPLE.find((p) => p.id === id)!;

export interface Branch { id: string; label: string; city: string }
export const BRANCHES: Branch[] = [
  { id: 'rose', label: 'Rose Revolution Square', city: 'Tbilisi' },
  { id: 'chav', label: '44 Chavchavadze, Batumi', city: 'Batumi' },
  { id: 'didube', label: 'Didube Metro', city: 'Tbilisi' },
  { id: 'tmall', label: 'Tbilisi Mall', city: 'Tbilisi' },
  { id: 'citymall', label: 'City Mall Popup', city: 'Tbilisi' },
  { id: 'cpk', label: 'Central Park Kiosk', city: 'Kutaisi' },
  { id: 'otar', label: '7 Otar Taktakishvili St.', city: 'Tbilisi' },
  { id: 'boulevard', label: 'Batumi Boulevard Shop', city: 'Batumi' },
  { id: 'vake', label: 'Vake Park Corner', city: 'Tbilisi' },
  { id: 'kstation', label: 'Kutaisi Station', city: 'Kutaisi' },
];
export const branch = (id: string) => BRANCHES.find((b) => b.id === id)!;

export type Kind = 'electricity' | 'water' | 'rent' | 'lease_end' | 'notice';
export const KIND_LABEL: Record<Kind, string> = { electricity: 'Electricity', water: 'Water', rent: 'Rent', lease_end: 'Lease ends', notice: 'Notice deadline' };
export const isLease = (k: Kind) => k === 'lease_end' || k === 'notice';
export const isUtility = (k: Kind) => k === 'electricity' || k === 'water';

export interface UpcomingItem {
  id: string; kind: Kind; branch: string; due: string; owner: string;
  amount: number | null;
  /** Utility bill whose amount still has to be entered (the figure shown is the estimate). */
  needsAmount?: boolean;
  state: 'open' | 'paid' | 'done';
}

const u = (id: string, kind: Kind, b: string, due: string, owner: string, amount: number | null, needsAmount = false): UpcomingItem =>
  ({ id, kind, branch: b, due, owner, amount, needsAmount, state: 'open' });

/* Order = display order. Page 1 is exactly the Figma rows; the rest follow by due date. */
export const UPCOMING: UpcomingItem[] = [
  u('u1', 'electricity', 'rose', '2026-12-10', 'ronald', null, true),
  u('u2', 'water', 'chav', '2026-12-12', 'courtney', 1319.5, true),
  u('u3', 'electricity', 'didube', '2026-12-10', 'floyd', 2512.0, true),
  u('u4', 'lease_end', 'tmall', '2026-12-16', 'ralph', null),
  u('u5', 'rent', 'citymall', '2026-12-16', 'jane', 6412.07),
  u('u6', 'rent', 'cpk', '2026-12-30', 'marvin', 8549.43),
  u('u7', 'notice', 'otar', '2026-12-21', 'ronald', null),
  u('u8', 'rent', 'otar', '2026-12-21', 'courtney', 13455.52),
  u('u9', 'electricity', 'tmall', '2026-12-28', 'floyd', 1908.44),
  u('u10', 'rent', 'chav', '2026-12-30', 'jane', 3664.04),
  u('u11', 'rent', 'boulevard', '2026-12-31', 'marvin', 8000.0),
  u('u12', 'rent', 'rose', '2027-01-05', 'ronald', 9870.0),
  u('u13', 'rent', 'didube', '2027-01-05', 'floyd', 7240.0),
  u('u14', 'rent', 'tmall', '2027-01-05', 'ralph', 11320.0),
  u('u15', 'electricity', 'citymall', '2027-01-08', 'jane', 1146.3),
  u('u16', 'water', 'boulevard', '2027-01-09', 'marvin', 412.8),
  u('u17', 'lease_end', 'didube', '2027-01-10', 'ralph', null),
  u('u18', 'electricity', 'cpk', '2027-01-10', 'marvin', 688.15),
  u('u19', 'rent', 'vake', '2027-01-12', 'courtney', 5960.0),
  u('u20', 'water', 'rose', '2027-01-12', 'ronald', 534.2),
  u('u21', 'electricity', 'otar', '2027-01-14', 'courtney', 1284.6),
  u('u22', 'rent', 'citymall', '2027-01-16', 'jane', 6412.07),
  u('u23', 'water', 'didube', '2027-01-18', 'floyd', 467.9),
  u('u24', 'rent', 'kstation', '2027-01-20', 'marvin', 4180.0),
  u('u25', 'electricity', 'rose', '2027-01-22', 'ronald', 2036.75),
  u('u26', 'rent', 'cpk', '2027-01-30', 'marvin', 8549.43),
  u('u27', 'rent', 'chav', '2027-02-01', 'jane', 3664.04),
];

/** What is due in December in total (paid + open). Open December items sum to 45,821.00. */
export const DUE_THIS_MONTH = 64548;

export const KPI = { branches: 10, toFinish: 5, cities: 3, acquisitionsOpened: 1, acquisitionsGoal: 5, activeLeases: 10 };

export interface KeyDate { id: string; branch: string; date: string; tag: string; tagWeight: 500 | 600; note: string; action?: 'review'; highlight?: boolean; leaseItem?: string }
export const KEY_DATES: KeyDate[] = [
  { id: 'k1', branch: 'Tbilisi Mall', date: '2026-12-16', tag: 'Renew or end', tagWeight: 500, note: 'Lease ends · decide renewal', action: 'review', leaseItem: 'u4' },
  { id: 'k2', branch: 'Didube Metro', date: '2027-01-10', tag: 'Lease ends', tagWeight: 600, note: 'Lease ends', leaseItem: 'u17' },
  { id: 'k3', branch: '7 Otar Taktakishvili St.', date: '2026-12-21', tag: 'Notice deadline', tagWeight: 500, note: 'Send notice to landlord', highlight: true, leaseItem: 'u7' },
  { id: 'k4', branch: 'Central Park Kiosk', date: '2027-03-01', tag: 'Notice deadline', tagWeight: 600, note: 'Send notice to landlord' },
];

export const SETUP = { done: 5, total: 10 };
export interface FinishBranch { id: string; name: string; city: string; photo: string; steps: number; done: number; next: string }
export const BRANCHES_TO_FINISH: FinishBranch[] = [
  { id: 'boulevard', name: 'Batumi Boulevard Shop', city: 'Batumi', photo: 'branch-batumi', steps: 4, done: 3, next: 'Branch details' },
  { id: 'cpk', name: 'Central Park Kiosk', city: 'Kutaisi', photo: 'branch-central-park', steps: 4, done: 3, next: 'Branch details' },
  { id: 'citymall', name: 'City Mall Popup', city: 'Tbilisi', photo: 'branch-city-mall', steps: 4, done: 3, next: 'Branch details' },
];

export const TEAM = [
  { id: 'da', name: 'Designer Account', photo: 'avatar-da' },
  { id: 'nb', name: 'Nino Beridze', photo: 'avatar-nb' },
  { id: 'gb', name: 'Grock Bot' },
  { id: 'rr', name: 'Ronald R.' },
];

export const NOTIFICATIONS = [
  { id: 'n1', title: 'Electricity bill overdue', body: 'Rose Revolution Square · amount to enter', when: '3 days ago', unread: true },
  { id: 'n2', title: 'Water bill overdue', body: '44 Chavchavadze, Batumi · ₾1,319.50', when: 'Yesterday', unread: true },
  { id: 'n3', title: 'Lease ends in 3 days', body: 'Tbilisi Mall · decide renewal', when: 'Today', unread: true },
  { id: 'n4', title: 'Notice deadline in 8 days', body: '7 Otar Taktakishvili St. · send notice', when: 'Today', unread: false },
];
