/* Demo data for Version 3 (Moin's Figma "Version 6", node 271:1759).
   Figures are wired so every number on the page agrees with the design:
   – 10 branches, all leased · 5 still need setup
   – December: 8 open payments = ₾45,821.22 · 3 overdue · 3 amounts still to enter
   – Upcoming: 27 items = 24 payments (3 overdue) + 3 lease decisions
   – Page 1 of the Upcoming table is exactly the Figma rows. */

export const TODAY = new Date('2026-12-13T00:00:00');

export type Currency = 'GEL' | 'USD' | 'EUR';
export const RATES: Record<Currency, number> = { GEL: 1, USD: 0.37, EUR: 0.34 }; // demo rates
export const SYMBOL: Record<Currency, string> = { GEL: '₾', USD: '$', EUR: '€' };

export interface Person { id: string; name: string; initials: string; tone: string }
export const PEOPLE: Person[] = [
  { id: 'giorgi', name: 'Giorgi K.', initials: 'GK', tone: '#dceafd' },
  { id: 'mariam', name: 'Mariam T.', initials: 'MT', tone: '#d5f3ec' },
  { id: 'nino', name: 'Nino B.', initials: 'NB', tone: '#e7e2fe' },
  { id: 'luka', name: 'Luka M.', initials: 'LM', tone: '#ffe6d3' },
];
export const person = (id: string) => PEOPLE.find((p) => p.id === id)!;

export interface Branch { id: string; label: string; city: string }
export const BRANCHES: Branch[] = [
  { id: 'rose', label: '1 Rose Revolution Square', city: 'Tbilisi' },
  { id: 'chav', label: '44 Chavchavadze Street', city: 'Batumi' },
  { id: 'tmall', label: 'Tbilisi Mall', city: 'Tbilisi' },
  { id: 'citymall', label: 'City Mall Popup', city: 'Tbilisi' },
  { id: 'didube', label: 'Didube Metro', city: 'Tbilisi' },
  { id: 'cpk', label: 'Central Park Kiosk', city: 'Kutaisi' },
  { id: 'otar', label: '7 Otar Taktakishvili Street', city: 'Tbilisi' },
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

/* Order = display order. */
export const UPCOMING: UpcomingItem[] = [
  u('u1', 'electricity', 'rose', '2026-12-10', 'giorgi', 1284.5, true),
  u('u2', 'water', 'chav', '2026-12-12', 'mariam', 312.0, true),
  u('u3', 'lease_end', 'tmall', '2026-12-16', 'nino', null),
  u('u4', 'rent', 'citymall', '2026-12-16', 'luka', 6412.07),
  u('u5', 'electricity', 'didube', '2026-12-11', 'giorgi', 2512.0, true),
  u('u6', 'rent', 'otar', '2026-12-21', 'mariam', 13455.52),
  u('u7', 'rent', 'cpk', '2026-12-30', 'luka', 8549.43),
  u('u8', 'rent', 'chav', '2026-12-30', 'mariam', 3664.04),
  u('u9', 'rent', 'boulevard', '2026-12-31', 'luka', 9631.66),
  u('u10', 'rent', 'rose', '2027-01-05', 'giorgi', 9870.0),
  u('u11', 'rent', 'didube', '2027-01-05', 'giorgi', 7240.0),
  u('u12', 'rent', 'tmall', '2027-01-05', 'nino', 11320.0),
  u('u13', 'electricity', 'citymall', '2027-01-08', 'luka', 1146.3),
  u('u14', 'water', 'boulevard', '2027-01-09', 'luka', 412.8),
  u('u15', 'lease_end', 'didube', '2027-01-10', 'nino', null),
  u('u16', 'electricity', 'cpk', '2027-01-10', 'luka', 688.15),
  u('u17', 'rent', 'vake', '2027-01-12', 'mariam', 5960.0),
  u('u18', 'water', 'rose', '2027-01-12', 'giorgi', 534.2),
  u('u19', 'electricity', 'otar', '2027-01-14', 'mariam', 1284.6),
  u('u20', 'rent', 'citymall', '2027-01-16', 'luka', 6412.07),
  u('u21', 'water', 'didube', '2027-01-18', 'giorgi', 467.9),
  u('u22', 'rent', 'kstation', '2027-01-20', 'luka', 4180.0),
  u('u23', 'electricity', 'rose', '2027-01-22', 'giorgi', 2036.75),
  u('u24', 'rent', 'cpk', '2027-01-30', 'luka', 8549.43),
  u('u25', 'rent', 'chav', '2027-02-01', 'mariam', 3664.04),
  u('u26', 'water', 'kstation', '2027-02-04', 'luka', 298.4),
  u('u27', 'notice', 'cpk', '2027-03-01', 'nino', null),
];

export const KPI = { branches: 10, leased: 10, owned: 0, acquisitionsOpened: 1, acquisitionsGoal: 5, goals: 2 };

export interface KeyDate { id: string; branch: string; date: string; tag: string; leaseItem?: string }
export const KEY_DATES: KeyDate[] = [
  { id: 'k1', branch: 'Tbilisi Mall', date: '2026-12-16', tag: 'Lease ends', leaseItem: 'u3' },
  { id: 'k2', branch: 'Didube Metro', date: '2027-01-10', tag: 'Lease ends', leaseItem: 'u15' },
  { id: 'k3', branch: 'Central Park Kiosk', date: '2027-03-01', tag: 'Notice deadline', leaseItem: 'u27' },
];

/** Rent and utilities due each week (₾), as drawn in the Figma chart. 14 Dec is "this week". */
export const WEEKS = [
  { start: '2026-12-07', rent: 9800, utilities: 2090 },
  { start: '2026-12-14', rent: 15420, utilities: 3010 },
  { start: '2026-12-21', rent: 11160, utilities: 1610 },
  { start: '2026-12-28', rent: 13010, utilities: 2410 },
  { start: '2027-01-04', rent: 8590, utilities: 1850 },
  { start: '2027-01-11', rent: 12130, utilities: 2170 },
  { start: '2027-01-18', rent: 10440, utilities: 1370 },
  { start: '2027-01-25', rent: 14220, utilities: 2570 },
];
export const THIS_WEEK = '2026-12-14';

export const SETUP = { todo: 5, total: 10 };
export interface FinishBranch { id: string; name: string; city: string; area: number; photo: string; steps: number; done: number; next: string }
export const BRANCHES_TO_FINISH: FinishBranch[] = [
  { id: 'boulevard', name: 'Batumi Boulevard Shop', city: 'Batumi', area: 95, photo: 'branch-batumi', steps: 4, done: 3, next: 'Branch' },
  { id: 'cpk', name: 'Central Park Kiosk', city: 'Kutaisi', area: 140, photo: 'branch-central-park', steps: 4, done: 3, next: 'Branch' },
  { id: 'citymall', name: 'City Mall Popup', city: 'Tbilisi', area: 900, photo: 'branch-city-mall', steps: 4, done: 3, next: 'Branch' },
];

export const TEAM = [
  { id: 'da', name: 'Designer Account', initials: 'DA', tone: '#ffe6d3', phone: '+995 123 456 781', role: 'Member', online: true },
  { id: 'gb', name: 'Grock Bot', initials: 'GB', tone: '#dceafd', phone: '+995 555 123 123', role: 'Admin', online: false },
  { id: 'nb', name: 'Nino Beridze', initials: 'NB', tone: '#e7e2fe', phone: '+995 555 532 673', role: 'Lawyer', online: false },
];

export const NOTIFICATIONS = [
  { id: 'n1', title: 'Electricity bill overdue', body: '1 Rose Revolution Square · 3 days late', when: '3 days ago', unread: true },
  { id: 'n2', title: 'Water bill overdue', body: '44 Chavchavadze Street, Batumi · ₾312.00', when: 'Yesterday', unread: true },
  { id: 'n3', title: 'Electricity bill overdue', body: 'Didube Metro · 2 days late', when: '2 days ago', unread: true },
  { id: 'n4', title: 'Lease ends in 3 days', body: 'Tbilisi Mall · decide renewal', when: 'Today', unread: true },
  { id: 'n5', title: 'Rent due in 3 days', body: 'City Mall Popup · ₾6,412.07', when: 'Today', unread: true },
  { id: 'n6', title: 'Rent due in 8 days', body: '7 Otar Taktakishvili Street · ₾13,455.52', when: 'Today', unread: true },
  { id: 'n7', title: 'Branch setup unfinished', body: 'Batumi Boulevard Shop · next: branch details', when: 'Yesterday', unread: true },
];
