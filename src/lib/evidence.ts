import type { Scores } from '../types';
import type { TraitKey } from './scoring';

export interface AnswerRecord {
  question: string;
  optionLabel: string;
  weights: Partial<Scores>;
}

export interface EvidenceItem {
  tag: string;
  quote: string;
  note: string;
}

const TRAIT_TAG: Record<TraitKey, string> = {
  snake: 'SUSPICIOUS ACTIVITY',
  loyalty: 'LOYALTY FILE',
  ghosting: 'LAST SEEN LOG',
  drama: 'DRAMA TRANSCRIPT',
  moneyReturn: 'REPAYMENT RECORD',
  leak: 'LEAKED CHAT',
  caring: 'CARING REPORT',
  partnerCrime: 'CRIME LOG',
};

const NOTES: Record<TraitKey, { bad: string; good: string }> = {
  snake: { bad: 'Witness confirms: zero honesty.', good: 'Somehow not plotting. We checked.' },
  loyalty: { bad: 'Loyalty file is mostly dust.', good: 'Would fight a bear for you.' },
  ghosting: { bad: 'Last seen replying "bro" 3 days ago.', good: 'Replies before you finish typing.' },
  drama: { bad: 'Main character energy detected.', good: 'Suspiciously calm. Respect.' },
  moneyReturn: { bad: '₹500 is still under investigation.', good: 'Paid back before you asked.' },
  leak: { bad: 'The group chat already knows.', good: 'A vault. A human, gossiping vault.' },
  caring: { bad: 'Emotional support: limited stock.', good: 'Would give you the last slice.' },
  partnerCrime: { bad: 'Already planning the getaway.', good: 'Would never. Boring, but safe.' },
};

const GOOD_TRAITS: TraitKey[] = ['loyalty', 'moneyReturn', 'caring'];

const dominantTrait = (weights: Partial<Scores>): TraitKey | null => {
  let best: TraitKey | null = null;
  let strength = 0;
  for (const [key, value] of Object.entries(weights) as [TraitKey, number][]) {
    if (Math.abs(value) > strength) { strength = Math.abs(value); best = key; }
  }
  return best;
};

const clip = (text: string, max = 58) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

export function buildEvidence(friend: string, scores: Scores, answers: AnswerRecord[]): EvidenceItem[] {
  const counts = {} as Record<TraitKey, number>;
  for (const key of Object.keys(scores) as TraitKey[]) counts[key] = 0;
  const byTrait = {} as Record<TraitKey, AnswerRecord[]>;
  for (const key of Object.keys(scores) as TraitKey[]) byTrait[key] = [];

  for (const answer of answers) {
    const trait = dominantTrait(answer.weights);
    if (!trait) continue;
    counts[trait] += 1;
    for (const key of Object.keys(answer.weights) as TraitKey[]) byTrait[key].push(answer);
  }

  const heat = (key: TraitKey) => {
    const v = scores[key];
    const deviation = GOOD_TRAITS.includes(key) ? 100 - v : v;
    return deviation + counts[key] * 7;
  };

  const picks = (Object.keys(scores) as TraitKey[])
    .sort((a, b) => heat(b) - heat(a))
    .slice(0, 3);

  return picks.map((trait, index) => {
    const answer = byTrait[trait][0] ?? answers[0];
    const raw = answer?.optionLabel || `${friend} left absolutely no trace.`;
    const isGood = GOOD_TRAITS.includes(trait) ? scores[trait] >= 50 : scores[trait] < 50;
    return {
      tag: `EXHIBIT ${'ABC'[index]} · ${TRAIT_TAG[trait]}`,
      quote: `"${clip(raw)}"`,
      note: NOTES[trait][isGood ? 'good' : 'bad'],
    };
  });
}
