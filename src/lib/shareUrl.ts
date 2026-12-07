import type { Currency } from '../data/types';

export function serializeShareUrl(ids: readonly string[], currency: Currency): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.searchParams.set('stack', ids.join(','));
  url.searchParams.set('curr', currency);
  return url.toString();
}

export function parseShareUrl(search = window.location.search): { ids: string[]; currency?: Currency } {
  const params = new URLSearchParams(search);
  const raw = params.get('stack') ?? '';
  const currency = params.get('curr');
  return {
    ids: raw.split(',').map((id) => id.trim()).filter(Boolean),
    currency: currency === 'USD' || currency === 'BDT' ? currency : undefined,
  };
}
