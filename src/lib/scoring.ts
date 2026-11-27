import type { Scores } from '../types';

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
  label: string;
  emoji: string;
  color: string;
  explain: (v: number, name: string) => string;
}

const band = (v: number, a: string, b: string, c: string, d: string) => (v <= 25 ? a : v <= 50 ? b : v <= 75 ? c : d);

export const TRAITS: TraitMeta[] = [
  {
    key: 'snake', label: 'Snake Level', emoji: '🐍', color: '#7FA300',
    explain: (v, n) => band(v,
      `${n} wouldn't betray a sandwich. Certified angel.`,
      `${n} has a sneaky streak, but it's mostly harmless.`,
      `${n} says "trust me" while hiding the evidence.`,
      `${n} IS the snake. The snake is ${n}. We are sorry.`),
  },
  {
    key: 'loyalty', label: 'Loyalty', emoji: '🛡️', color: '#00A9C9',
    explain: (v, n) => band(v,
      `${n} would trade your location for a coupon.`,
      `${n} is around sometimes. Like a limited-time offer.`,
      `${n} has your back, unless there's a better plan.`,
      `${n} would fight a bear for you. Unprompted.`),
  },
  {
    key: 'ghosting', label: 'Ghosting', emoji: '👻', color: '#7C3AED',
    explain: (v, n) => band(v,
      `${n} replies before you finish typing. Concerning, honestly.`,
      `${n} vanishes occasionally, then reappears with snacks.`,
      `${n} treats "seen" as a full reply.`,
      `${n} is less a friend and more a notification.`),
  },
  {
    key: 'drama', label: 'Drama', emoji: '🎭', color: '#FF2E88',
    explain: (v, n) => band(v,
      `${n} is the calm in every chaos. Suspiciously normal.`,
      `${n} brings mild cinema. Popcorn optional.`,
      `${n} turns a typo into a three-part series.`,
      `${n} is the main character of every group chat.`),
  },
  {
    key: 'moneyReturn', label: 'Money Return Probability', emoji: '💸', color: '#FF7A1A',
    explain: (v, n) => band(v,
      `Money given to ${n} enters a black hole. RIP.`,
      `${n} will return it eventually. Maybe. Ask nicely.`,
      `${n} pays back most of it, with interest in stories.`,
      `${n} pays back before you remember you lent it. Legend.`),
  },
  {
    key: 'leak', label: 'Secret Leakage', emoji: '🤫', color: '#D64C86',
    explain: (v, n) => band(v,
      `${n} is a vault. A human, gossiping vault.`,
      `${n} leaks one secret per full moon. Manageable.`,
      `${n} tells "one person" who tells everyone else.`,
      `${n} is a group chat with legs.`),
  },
  {
    key: 'caring', label: 'Caring Level', emoji: '🧸', color: '#5B49C9',
    explain: (v, n) => band(v,
      `${n} cares deeply. About themselves. Mostly.`,
      `${n} sends one "u ok?" and calls it support.`,
      `${n} shows up when it matters. Usually.`,
      `${n} would give you the last slice. And the blanket.`),
  },
  {
    key: 'partnerCrime', label: 'Partner-in-Crime', emoji: '🤝', color: '#009E74',
    explain: (v, n) => band(v,
      `${n} would never do anything mildly illegal. Boring.`,
      `${n} would hold the lookout bag. Reluctantly.`,
      `${n} is in. No questions asked, details later.`,
      `${n} is already planning the heist and you are the driver.`),
  },
];

const SIGNALS = (s: Scores) => [
  { title: 'CERTIFIED SNAKE', emoji: '🐍', value: s.snake },
  { title: 'PART-TIME GHOST', emoji: '👻', value: s.ghosting },
  { title: 'DRAMA KING / QUEEN', emoji: '🎭', value: s.drama },
  { title: 'HUMAN GOSSIP MACHINE', emoji: '📢', value: s.leak },
  { title: 'ALLERGIC TO REPAYMENT', emoji: '💸', value: 100 - s.moneyReturn },
  { title: 'LOW-KEY DISLOYAL', emoji: '🛡️', value: 100 - s.loyalty },
  { title: 'EMOTIONALLY ELSEWHERE', emoji: '🧊', value: 100 - s.caring },
  { title: 'PARTNER IN CRIME', emoji: '🤝', value: s.partnerCrime },
];

const VERDICTS: Record<string, (n: string) => string> = {
  'CERTIFIED SNAKE': (n) => `${n} smiles at you while quietly rearranging the evidence. Trust no one. Especially ${n}.`,
  'PART-TIME GHOST': (n) => `${n} has read your messages, thought about replying, and then went to sleep. Again.`,
  'DRAMA KING / QUEEN': (n) => `${n} could turn a group chat about lunch into a nine-episode series.`,
  'HUMAN GOSSIP MACHINE': (n) => `If you tell ${n} a secret, consider it published. The group chat already knows.`,
  'ALLERGIC TO REPAYMENT': (n) => `${n} has a very personal relationship with the word "tomorrow".`,
  'LOW-KEY DISLOYAL': (n) => `${n} has your back in theory. In practice, they are "busy".`,
  'EMOTIONALLY ELSEWHERE': (n) => `${n} is technically present but emotionally on a different continent.`,
  'PARTNER IN CRIME': (n) => `${n} would absolutely help you hide a body. Metaphorically. Probably.`,
  'ACTUALLY A GOOD FRIEND': (n) => `Shocking news: ${n} is a genuinely good friend. Please do not ruin this by showing them the report.`,
};

export function classify(s: Scores, name: string) {
  const strongest = SIGNALS(s).sort((a, b) => b.value - a.value)[0];
  const title = strongest.value >= 50 ? strongest.title : 'ACTUALLY A GOOD FRIEND';
  const emoji = title === 'ACTUALLY A GOOD FRIEND' ? '😇' : strongest.emoji;
  return { title, emoji, verdict: VERDICTS[title](name) };
}

export function overallScore(s: Scores) {
  const good = s.loyalty + s.moneyReturn + s.caring + s.partnerCrime;
  const safe = (100 - s.snake) + (100 - s.ghosting) + (100 - s.drama) + (100 - s.leak);
  return Math.round((good + safe) / 8);
}
