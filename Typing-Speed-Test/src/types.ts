export type Difficulty = 'easy' | 'medium' | 'hard';
export type TestMode = 'timed' | 'passage';

export interface Passage {
  id: string;
  text: string;
}

// Matches data.json exactly: keyed by difficulty, each value is an array of passages
export type PassageData = Record<Difficulty, Passage[]>;

export interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalTypedChars: number;
}