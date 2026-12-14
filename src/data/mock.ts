// Mock data for the Atlaspro home prototype.
// Values on page 1 of "Upcoming", the KPI cards and the side cards match the live
// admin (atlaspro.ge/admin, 14 Dec 2026). Items beyond page 1 are placeholders
// so pagination, filters and sorting can be exercised — replace with API data.

export const TODAY = new Date('2026-12-14T00:00:00');

export type ItemKind = 'lease_end' | 'notice' | 'rent' | 'electricity' | 'water';
export type Priority = 'high' | 'low';
export type ItemState = 'open' | 'paid' | 'reviewed';

export interface UpcomingItem {
  id: string;
  kind: ItemKind;
  branch: string;
  city: string;
  due: string; // ISO date
  priority: Priority;
  amount: number | null; // GEL
  responsible: string;
  state: ItemState;
}

export const KIND_LABEL: Record<ItemKind, string> = {
  lease_end: 'Lease ends',
  notice: 'Notice deadline',
  rent: 'Rent',
  electricity: 'Electricity',
  water: 'Water',
};

export const isLease = (k: ItemKind) => k === 'lease_end' || k === 'notice';

const P = (id: string, kind: ItemKind, branch: string, city: string, due: string, amount: number, responsible: string): UpcomingItem =>
  ({ id, kind, branch, city, due, priority: 'low', amount, responsible, state: 'open' });
const L = (id: string, kind: ItemKind, branch: string, city: string, due: string, responsible: string): UpcomingItem =>
  ({ id, kind, branch, city, due, priority: 'high', amount: null, responsible, state: 'open' });

export const UPCOMING: UpcomingItem[] = [
  // Leases (3)
  L('l1', 'lease_end', 'Tbilisi Mall', 'Tbilisi', '2026-12-16', 'Nino Beridze'),
  L('l2', 'notice', '7 Otar Taktakishvili Street', 'Tbilisi', '2026-12-21', 'Nino Beridze'),
  L('l3', 'lease_end', 'Didube Metro', 'Tbilisi', '2027-01-10', 'Nino Beridze'),
  // December payments still to pay (5) — sum ₾45,821.22
  P('p1', 'rent', 'City Mall Popup', 'Tbilisi', '2026-12-16', 6412.07, 'Designer Account'),
  P('p2', 'rent', '7 Otar Taktakishvili Street', 'Tbilisi', '2026-12-21', 13455.52, 'Designer Account'),
  P('p3', 'rent', 'Central Park Kiosk', 'Kutaisi', '2026-12-30', 8549.43, 'Grock Bot'),
  P('p4', 'rent', '44 Chavchavadze Street', 'Batumi', '2026-12-30', 3664.04, 'Grock Bot'),
  P('p5', 'rent', 'Batumi Boulevard Shop', 'Batumi', '2026-12-31', 13740.16, 'Designer Account'),
  // January (16) — placeholder data
  P('p6', 'electricity', 'Tbilisi Mall', 'Tbilisi', '2027-01-05', 1284.5, 'Grock Bot'),
  P('p7', 'water', 'Rose Revolution Square', 'Tbilisi', '2027-01-06', 312.0, 'Grock Bot'),
  P('p8', 'rent', 'Tbilisi Mall', 'Tbilisi', '2027-01-08', 15900.0, 'Designer Account'),
  P('p9', 'electricity', 'Didube Metro', 'Tbilisi', '2027-01-08', 2412.07, 'Grock Bot'),
  P('p10', 'rent', 'Rose Revolution Square', 'Tbilisi', '2027-01-12', 9870.0, 'Designer Account'),
  P('p11', 'rent', 'Didube Metro', 'Tbilisi', '2027-01-15', 7350.0, 'Designer Account'),
  P('p12', 'electricity', 'City Mall Popup', 'Tbilisi', '2027-01-16', 640.2, 'Grock Bot'),
  P('p13', 'rent', 'City Mall Popup', 'Tbilisi', '2027-01-16', 6412.07, 'Designer Account'),
  P('p14', 'water', '44 Chavchavadze Street', 'Batumi', '2027-01-18', 186.4, 'Grock Bot'),
  P('p15', 'rent', 'White Bridge Corner', 'Kutaisi', '2027-01-20', 4980.0, 'Designer Account'),
  P('p16', 'rent', '7 Otar Taktakishvili Street', 'Tbilisi', '2027-01-21', 13455.52, 'Designer Account'),
  P('p17', 'electricity', 'Central Park Kiosk', 'Kutaisi', '2027-01-22', 455.9, 'Grock Bot'),
  P('p18', 'rent', 'Old Town Corner', 'Batumi', '2027-01-25', 5240.0, 'Designer Account'),
  P('p19', 'rent', 'Central Park Kiosk', 'Kutaisi', '2027-01-30', 8549.43, 'Grock Bot'),
  P('p20', 'rent', '44 Chavchavadze Street', 'Batumi', '2027-01-30', 3664.04, 'Grock Bot'),
  P('p21', 'rent', 'Batumi Boulevard Shop', 'Batumi', '2027-01-31', 13740.16, 'Designer Account'),
];

/** December totals. Already-paid amount = total − the 5 open December payments. */
export const MONTH = { label: 'December', total: 64548.0, alreadyPaid: 64548.0 - 45821.22 };

export const PORTFOLIO = { branches: 10, leased: 10, owned: 0, cities: 3, acquisitionsDone: 1, acquisitionsGoal: 5, goals: 2 };

export interface BranchSetup { name: string; city: string; stepsDone: number; stepsTotal: number; next: string; photo: string }
export const BRANCHES_TO_FINISH: BranchSetup[] = [
  { name: 'Batumi Boulevard Shop', city: 'Batumi', stepsDone: 3, stepsTotal: 4, next: 'Branch details', photo: 'batumi-boulevard-shop' },
  { name: 'Central Park Kiosk', city: 'Kutaisi', stepsDone: 3, stepsTotal: 4, next: 'Branch details', photo: 'central-park-kiosk' },
  { name: 'City Mall Popup', city: 'Tbilisi', stepsDone: 3, stepsTotal: 4, next: 'Branch details', photo: 'city-mall-popup' },
  { name: 'White Bridge Corner', city: 'Kutaisi', stepsDone: 3, stepsTotal: 4, next: 'Lease documents', photo: '' },
  { name: 'Old Town Corner', city: 'Batumi', stepsDone: 3, stepsTotal: 4, next: 'Lease documents', photo: '' },
];
export const BRANCHES_FULLY_SET_UP = 5;

export interface LeaseDate { kind: 'lease_end' | 'notice'; branch: string; date: string }
export const KEY_LEASE_DATES: LeaseDate[] = [
  { kind: 'lease_end', branch: 'Tbilisi Mall', date: '2026-12-16' },
  { kind: 'lease_end', branch: 'Didube Metro', date: '2027-01-10' },
  { kind: 'notice', branch: 'Central Park Kiosk', date: '2027-03-01' },
];

export interface Member { name: string; phone: string; role: 'Member' | 'Admin' | 'Lawyer'; initials: string; photo: string; you?: boolean; online?: boolean }
export const TEAM: Member[] = [
  { name: 'Designer Account', phone: '+995 123 456 781', role: 'Member', initials: 'DA', photo: 'designer-account', you: true, online: true },
  { name: 'Grock Bot', phone: '+995 555 123 123', role: 'Admin', initials: 'GB', photo: '' },
  { name: 'Nino Beridze', phone: '+995 555 532 673', role: 'Lawyer', initials: 'NB', photo: 'nino-beridze' },
];

export interface Notice { id: string; title: string; body: string; when: string; unread: boolean; tone: 'danger' | 'warning' | 'neutral' }
export const NOTIFICATIONS: Notice[] = [
  { id: 'n1', title: 'Lease ends in 2 days', body: 'Tbilisi Mall — decide whether to renew.', when: '2h ago', unread: true, tone: 'danger' },
  { id: 'n2', title: 'Rent due in 2 days', body: 'City Mall Popup · ₾6,412.07', when: '3h ago', unread: true, tone: 'warning' },
  { id: 'n3', title: 'Notice deadline in 7 days', body: '7 Otar Taktakishvili Street — send notice to landlord.', when: 'Yesterday', unread: true, tone: 'danger' },
  { id: 'n4', title: 'Branch setup incomplete', body: 'Batumi Boulevard Shop needs branch details.', when: 'Yesterday', unread: true, tone: 'neutral' },
  { id: 'n5', title: 'Rent due in 7 days', body: '7 Otar Taktakishvili Street · ₾13,455.52', when: '2 days ago', unread: true, tone: 'warning' },
  { id: 'n6', title: 'New team member', body: 'Nino Beridze joined as Lawyer.', when: '3 days ago', unread: true, tone: 'neutral' },
  { id: 'n7', title: 'Backup completed', body: 'Weekly backup finished successfully.', when: '5 days ago', unread: true, tone: 'neutral' },
];

export type Currency = 'GEL' | 'USD' | 'EUR';
/** Demo conversion rates (1 GEL = x). Replace with the live rate source. */
export const RATES: Record<Currency, number> = { GEL: 1, USD: 0.37, EUR: 0.34 };
export const SYMBOL: Record<Currency, string> = { GEL: '₾', USD: '$', EUR: '€' };
