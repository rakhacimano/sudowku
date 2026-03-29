export type Difficulty = 'Beginner' | 'Easy' | 'Medium' | 'Hard' | 'Expert' | 'Master';

export type GameStatus = 'idle' | 'playing' | 'paused' | 'won' | 'gameover';

export type MistakesMode = 'strict' | 'zen';

export type MilestoneKey = 25 | 50 | 75 | 90;

export interface GameState {
  puzzle: (number | null)[][];
  solution: number[][];
  userGrid: (number | null)[][];
  selectedCell: [number, number] | null;
  errorCell: [number, number] | null;
  difficulty: Difficulty;
  mistakesMode: MistakesMode;
  mistakeCount: number;
  gameStatus: GameStatus;
  elapsedSeconds: number;
  progressPct: number;
  milestonesShown: MilestoneKey[];
  score: number;
}

export interface GameHistoryEntry {
  id: string;
  date: string;
  score: number;
  difficulty: Difficulty;
  mistakesMode: MistakesMode;
  elapsedSeconds: number;
  mistakeCount: number;
}

export type GameAction =
  | {
      type: 'START';
      difficulty: Difficulty;
      mistakesMode: MistakesMode;
      puzzle: (number | null)[][];
      solution: number[][];
    }
  | { type: 'SELECT_CELL'; row: number; col: number }
  | { type: 'INPUT_NUMBER'; num: number }
  | { type: 'ERASE' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'TICK' }
  | { type: 'MARK_MILESTONE'; milestone: MilestoneKey }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESET' };
