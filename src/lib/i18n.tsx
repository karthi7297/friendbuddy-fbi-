import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang } from '../types';
import en from '../translations/en';
import ta from '../translations/ta';
import tanglish from '../translations/tanglish';

type Dict = Record<string, string>;

const packs: Record<Lang, Dict> = {
  en: en as Dict,
  ta: ta as Dict,
  tanglish: tanglish as Dict,
};

const STORAGE_KEY = 'friendship-fbi-lang';
const LANGS: Lang[] = ['en', 'ta', 'tanglish'];

function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'ta' || value === 'tanglish';
}

function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* localStorage unavailable (private mode) */
  }
  return 'en';
}

function htmlLang(lang: Lang): string {
  return lang === 'tanglish' ? 'en' : lang;
}

export interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  useEffect(() => {
    document.documentElement.lang = htmlLang(lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore persistence failure */
    }
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const pack = packs[lang] ?? packs.en;
      let str = pack[key] ?? packs.en[key] ?? key;
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          str = str.split(`{${name}}`).join(String(value));
        }
      }
      return str;
    },
    [lang],
  );

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLang(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useLang must be used within a LangProvider');
  return ctx;
}

export { LANGS };