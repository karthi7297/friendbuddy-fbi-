import type { Lang, Scores } from '../types';
import type { TraitKey } from './scoring';
import { getQuestion } from '../data/questions';

export interface AnswerRecord {
  questionId: string;
  optionIndex: number;
  weights: Partial<Scores>;
}

export interface EvidenceItem {
  tag: string;
  quote: string;
  note: string;
}

const TRAIT_TAG_KEY: Record<TraitKey, string> = {
  snake: 'traitTag_snake',
  loyalty: 'traitTag_loyalty',
  ghosting: 'traitTag_ghosting',
  drama: 'traitTag_drama',
  moneyReturn: 'traitTag_moneyReturn',
  leak: 'traitTag_leak',
  caring: 'traitTag_caring',
  partnerCrime: 'traitTag_partnerCrime',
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

export function buildEvidence(
  friend: string,
  scores: Scores,
  answers: AnswerRecord[],
  lang: Lang,
  translate: (key: string, vars?: Record<string, string | number>) => string,
): EvidenceItem[] {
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
    const question = answer ? getQuestion(answer.questionId) : undefined;
    const option = question && answer ? question.options[answer.optionIndex] : undefined;
    const raw = option?.label[lang] || translate('noTrace', { name: friend });
    const isGood = GOOD_TRAITS.includes(trait) ? scores[trait] >= 50 : scores[trait] < 50;
    return {
      tag: `${translate('exhibit', { letter: 'ABC'[index] })} · ${translate(TRAIT_TAG_KEY[trait])}`,
      quote: `"${clip(raw)}"`,
      note: translate(`note_${trait}_${isGood ? 'good' : 'bad'}`),
    };
  });
}