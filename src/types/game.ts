export type LetterStatus = 'correct' | 'present' | 'absent' | 'empty';

export interface Letter {
  value: string;
  status: LetterStatus;
}

export interface GuessRow {
  letters: Letter[];
}

export interface GameState {
  guesses: GuessRow[];
  currentGuess: string;
  currentRow: number;
  gameStatus: 'playing' | 'won' | 'lost';
  targetWord: string;
}

export interface KeyboardLetter {
  key: string;
  status: LetterStatus;
}