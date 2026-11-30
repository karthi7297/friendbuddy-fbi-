import type { Lang, Localized, Scores } from '../types';

export function emptyScores(): Scores {
  return { snake: 20, loyalty: 60, ghosting: 20, drama: 20, moneyReturn: 65, leak: 20, caring: 55, partnerCrime: 30 };
}

export function applyDelta(s: Scores, d: Partial<Scores>) {
  for (const k of Object.keys(d) as (keyof Scores)[]) {
    s[k] = Math.max(0, Math.min(100, s[k] + (d[k] ?? 0)));
  }
}

export function clamp(s: Scores) {
  for (const k of Object.keys(s) as (keyof Scores)[]) s[k] = Math.max(0, Math.min(100, Math.round(s[k])));
  return s;
}

export type TraitKey = keyof Scores;

export interface TraitMeta {
  key: TraitKey;
  label: Localized;
  emoji: string;
  color: string;
}

export const TRAITS: TraitMeta[] = [
  { key: 'snake', emoji: '🐍', color: '#7FA300', label: { en: 'Snake Level', ta: 'பாம்பு நிலை', tanglish: 'Snake Level' } },
  { key: 'loyalty', emoji: '🛡️', color: '#00A9C9', label: { en: 'Loyalty', ta: 'விசுவாசம்', tanglish: 'Loyalty' } },
  { key: 'ghosting', emoji: '👻', color: '#7C3AED', label: { en: 'Ghosting', ta: 'கோஸ்ட் செய்தல்', tanglish: 'Ghosting' } },
  { key: 'drama', emoji: '🎭', color: '#FF2E88', label: { en: 'Drama', ta: 'டிராமா', tanglish: 'Drama' } },
  { key: 'moneyReturn', emoji: '💸', color: '#FF7A1A', label: { en: 'Money Return Probability', ta: 'பணம் திருப்பி தரும் விகிதம்', tanglish: 'Money Return Chance' } },
  { key: 'leak', emoji: '🤫', color: '#D64C86', label: { en: 'Secret Leakage', ta: 'ரகசியம் கசியும் அபாயம்', tanglish: 'Secret Leak Aagura Chance' } },
  { key: 'caring', emoji: '🧸', color: '#5B49C9', label: { en: 'Caring Level', ta: 'அக்கறை நிலை', tanglish: 'Caring Level' } },
  { key: 'partnerCrime', emoji: '🤝', color: '#009E74', label: { en: 'Partner-in-Crime', ta: 'கூட்டணி குற்றவாளி', tanglish: 'Partner-in-Crime' } },
];

type SignalKey =
  | 'snake' | 'ghost' | 'drama' | 'gossip'
  | 'money' | 'disloyal' | 'elseif' | 'partner';

interface Signal {
  key: SignalKey;
  emoji: string;
  value: (s: Scores) => number;
}

const SIGNALS: Signal[] = [
  { key: 'snake', emoji: '🐍', value: (s) => s.snake },
  { key: 'ghost', emoji: '👻', value: (s) => s.ghosting },
  { key: 'drama', emoji: '🎭', value: (s) => s.drama },
  { key: 'gossip', emoji: '📢', value: (s) => s.leak },
  { key: 'money', emoji: '💸', value: (s) => 100 - s.moneyReturn },
  { key: 'disloyal', emoji: '🛡️', value: (s) => 100 - s.loyalty },
  { key: 'elseif', emoji: '🧊', value: (s) => 100 - s.caring },
  { key: 'partner', emoji: '🤝', value: (s) => s.partnerCrime },
];

const VERDICT_KEYS: Record<SignalKey | 'good', string> = {
  snake: 'verdict_snake',
  ghost: 'verdict_ghost',
  drama: 'verdict_drama',
  gossip: 'verdict_gossip',
  money: 'verdict_money',
  disloyal: 'verdict_disloyal',
  elseif: 'verdict_elseif',
  partner: 'verdict_partner',
  good: 'verdict_good',
};

export interface Classification {
  titleKey: SignalKey | 'good';
  emoji: string;
  verdict: string;
}

/**
 * Classifies the scores. The returned `titleKey` is a stable, language-independent
 * identifier; `verdict` is already localized for the requested language.
 * Scoring logic is identical to the original implementation.
 */
export function classify(s: Scores, name: string, _lang: Lang, translate: (key: string, vars?: Record<string, string | number>) => string): Classification {
  const ranked = SIGNALS.map((signal) => ({ signal, value: signal.value(s) })).sort((a, b) => b.value - a.value);
  const strongest = ranked[0];
  const titleKey: SignalKey | 'good' = strongest.value >= 50 ? strongest.signal.key : 'good';
  const emoji = titleKey === 'good' ? '😇' : strongest.signal.emoji;
  const verdict = translate(VERDICT_KEYS[titleKey], { name });
  return { titleKey, emoji, verdict };
}

export function overallScore(s: Scores) {
  const good = s.loyalty + s.moneyReturn + s.caring + s.partnerCrime;
  const safe = (100 - s.snake) + (100 - s.ghosting) + (100 - s.drama) + (100 - s.leak);
  return Math.round((good + safe) / 8);
}