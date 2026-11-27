export type Lang = 'en' | 'ta' | 'tanglish';

export interface Scores {
  snake: number;
  loyalty: number;
  ghosting: number;
  drama: number;
  moneyReturn: number;
  leak: number;
  caring: number;
  partnerCrime: number;
}

export interface QuestionOption {
  label: string;
  emoji: string;
  weights: Partial<Scores>;
}

export interface Question {
  id: string;
  text: string;
  type: 'choice';
  options: QuestionOption[];
}

export interface InvestigationType {
  id: string;
  label: string;
  emoji: string;
}

export interface Result {
  friend: string;
  investigator: string;
  scores: Scores;
  verdict: string;
  overall: number;
}
