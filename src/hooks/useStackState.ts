import { useCallback, useEffect, useState } from 'react';
import type { Currency, Language } from '../data/types';

const STACK_KEY = 'zero_dollar_ai_stack_v1';
const LANG_KEY = 'zero_dollar_ai_lang_v1';
const CURRENCY_KEY = 'zero_dollar_ai_curr_v1';

function readIds(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STACK_KEY) ?? '[]');
    return Array.isArray(value) && value.every((item): item is string => typeof item === 'string') ? value : [];
  } catch { return []; }
}

export function useStackState() {
  const [stack, setStack] = useState<string[]>(readIds);
  const [lang, setLang] = useState<Language>(() => localStorage.getItem(LANG_KEY) === 'bn' ? 'bn' : 'en');
  const [currency, setCurrency] = useState<Currency>(() => localStorage.getItem(CURRENCY_KEY) === 'BDT' ? 'BDT' : 'USD');

  useEffect(() => localStorage.setItem(STACK_KEY, JSON.stringify(stack)), [stack]);
  useEffect(() => localStorage.setItem(LANG_KEY, lang), [lang]);
  useEffect(() => localStorage.setItem(CURRENCY_KEY, currency), [currency]);

  const toggleTool = useCallback((id: string) => setStack((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]), []);
  return { stack, lang, currency, setLang, setCurrency, toggleTool };
}
