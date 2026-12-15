import { RATES, SYMBOL, TODAY, type Currency } from '../data/mock';

const DAY = 86_400_000;

export function daysUntil(iso: string): number {
  return Math.round((new Date(iso + 'T00:00:00').getTime() - TODAY.getTime()) / DAY);
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', opts);
}

export function dueLabel(iso: string): string {
  const d = daysUntil(iso);
  if (d < 0) return `Overdue ${-d} ${-d === 1 ? 'day' : 'days'}`;
  if (d === 0) return 'Today';
  if (d === 1) return 'Tomorrow';
  return `In ${d} days`;
}

export function money(gel: number, currency: Currency, decimals = true) {
  const v = gel * RATES[currency];
  return SYMBOL[currency] + v.toLocaleString('en-US', { minimumFractionDigits: decimals ? 2 : 0, maximumFractionDigits: decimals ? 2 : 0 });
}

/** ₾64k style */
export function moneyShort(gel: number, currency: Currency) {
  return SYMBOL[currency] + Math.round((gel * RATES[currency]) / 1000) + 'k';
}

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
