import type { Currency } from '../data/types';

export const BDT_RATE = 120;

export function formatMoney(usd: number, currency: Currency, decimals = false): string {
  if (currency === 'BDT') return `৳${Math.round(usd * BDT_RATE).toLocaleString('en-US')}`;
  return decimals ? `$${usd.toFixed(2)}` : `$${Math.round(usd).toLocaleString('en-US')}`;
}
