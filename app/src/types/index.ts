// Types for WordleBot

export type GameMode = 
  | 'wordle' 
  | 'antiwordle' 
  | 'dordle' 
  | 'quordle' 
  | 'octordle'
  | 'xordle'
  | 'fibble'
  | 'warmle'
  | 'hardle'
  | 'woodle'
  | 'wpeaks'
  | 'thirdle'
  | 'spotle';

export type TileColor = 'G' | 'Y' | 'B' | 'X';

export interface GuessResult {
  word: string;
  average: number;
  wrong: number;
}

export interface WordList {
  all: string[];
  common: string[];
  length: number;
}

export interface GameState {
  guesses: { word: string; pattern: string }[];
  possibleAnswers: string[];
  unlikelyAnswers: string[];
}

export interface SolverSettings {
  wordLength: number;
  maxGuesses: number;
  answerType: 'restricted' | 'complete';
  hardMode: boolean;
  gameMode: GameMode;
}

export interface TestResult {
  average: number;
  wrongRate: number;
  scores: Record<number, number>;
  totalTested: number;
}

export const GAME_MODES: { value: GameMode; label: string; description: string }[] = [
  { value: 'wordle', label: 'Wordle', description: 'Classic Wordle game' },
  { value: 'dordle', label: 'Dordle', description: 'Two Wordle boards at once' },
  { value: 'quordle', label: 'Quordle', description: 'Four Wordle boards at once' },
  { value: 'octordle', label: 'Octordle', description: 'Eight Wordle boards at once' },
  { value: 'antiwordle', label: 'Antiwordle', description: 'Avoid guessing the word' },
  { value: 'xordle', label: 'Xordle', description: 'Two words with overlapping clues' },
  { value: 'fibble', label: 'Fibble', description: 'One clue is always a lie' },
  { value: 'warmle', label: 'Warmle', description: 'Hints within 3 letters' },
  { value: 'hardle', label: 'Hardle', description: 'Harder Wordle variant' },
  { value: 'woodle', label: 'Woodle', description: 'Count-based feedback only' },
  { value: 'wpeaks', label: 'W-Peaks', description: 'Alphabetical hints' },
  { value: 'thirdle', label: 'Thirdle', description: 'Three letter Wordle' },
  { value: 'spotle', label: 'Spotle', description: 'Find the spot' },
];

export const WORD_LENGTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11];

export const MAX_GUESSES_OPTIONS = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export const DEFAULT_SETTINGS: SolverSettings = {
  wordLength: 5,
  maxGuesses: 6,
  answerType: 'restricted',
  hardMode: false,
  gameMode: 'wordle',
};
