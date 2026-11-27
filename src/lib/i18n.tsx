import { createContext, useContext, useState } from 'react';
import en from '\.\./translations/en';
import ta from '\.\./translations/ta';
import tg from '\.\./translations/tanglish';

const packs: Record<string, any> = { en, ta, tanglish: tg };
const Ctx = createContext<any>(null);

export function LangProvider({ children }: any) {
  const [lang, setLang] = useState('en');
  return <Ctx.Provider value={{ lang, setLang, t: (k: string) => (packs[lang] as any)?.[k] ?? (en as any)[k] ?? k }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
