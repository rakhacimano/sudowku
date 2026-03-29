'use client';

import React, { createContext, useContext, useReducer } from 'react';
import type { GameState, GameAction, MilestoneKey, Difficulty, MistakesMode } from './types';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function calculateProgress(
  puzzle: (number | null)[][],
  userGrid: (number | null)[][],
): number {
  let totalEmpty = 0;
  let filled = 0;
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (puzzle[r][c] === null) {
        totalEmpty++;
        if (userGrid[r][c] !== null) filled++;
      }
    }
  }
  return totalEmpty === 0 ? 100 : Math.round((filled / totalEmpty) * 100);
}

// ─── Initial state ────────────────────────────────────────────────────────────

const initialState: GameState = {
  puzzle: [],
  solution: [],
  userGrid: [],
  selectedCell: null,
  errorCell: null,
  difficulty: 'Medium' as Difficulty,
  mistakesMode: 'strict' as MistakesMode,
  mistakeCount: 0,
  gameStatus: 'idle',
  elapsedSeconds: 0,
  progressPct: 0,
  milestonesShown: [],
};

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    // ── Start a new game ──────────────────────────────────────────────────────
    case 'START':
      return {
        ...initialState,
        puzzle: action.puzzle,
        solution: action.solution,
        // userGrid mirrors the puzzle initially (pre-filled cells are non-null)
        userGrid: action.puzzle.map((row) => [...row]),
        difficulty: action.difficulty,
        mistakesMode: action.mistakesMode,
        gameStatus: 'playing',
      };

    // ── Select a cell ─────────────────────────────────────────────────────────
    case 'SELECT_CELL':
      return { ...state, selectedCell: [action.row, action.col] };

    // ── Input a number ────────────────────────────────────────────────────────
    case 'INPUT_NUMBER': {
      if (!state.selectedCell || state.gameStatus !== 'playing') return state;

      const [row, col] = state.selectedCell;

      // Cannot modify a pre-filled clue
      if (state.puzzle[row][col] !== null) return state;

      // Cannot overwrite an already correctly placed user entry
      if (state.userGrid[row][col] !== null) return state;

      const isCorrect = state.solution[row][col] === action.num;

      if (isCorrect) {
        const newUserGrid = state.userGrid.map((r) => [...r]);
        newUserGrid[row][col] = action.num;

        const progressPct = calculateProgress(state.puzzle, newUserGrid);

        // Win condition: every cell equals the solution
        const isWon = newUserGrid.every((r, ri) =>
          r.every((cell, ci) => cell === state.solution[ri][ci]),
        );

        return {
          ...state,
          userGrid: newUserGrid,
          progressPct,
          errorCell: null,
          gameStatus: isWon ? 'won' : 'playing',
        };
      }

      // Wrong number ─ flash the cell, possibly consume a life
      const newMistakeCount =
        state.mistakesMode === 'strict'
          ? state.mistakeCount + 1
          : state.mistakeCount;

      const isGameOver =
        state.mistakesMode === 'strict' && newMistakeCount >= 3;

      return {
        ...state,
        errorCell: [row, col],
        mistakeCount: newMistakeCount,
        gameStatus: isGameOver ? 'gameover' : state.gameStatus,
      };
    }

    // ── Erase a user-entered cell ─────────────────────────────────────────────
    case 'ERASE': {
      if (!state.selectedCell || state.gameStatus !== 'playing') return state;

      const [row, col] = state.selectedCell;

      // Cannot erase a pre-filled clue
      if (state.puzzle[row][col] !== null) return state;

      const newUserGrid = state.userGrid.map((r) => [...r]);
      newUserGrid[row][col] = null;

      const progressPct = calculateProgress(state.puzzle, newUserGrid);

      return { ...state, userGrid: newUserGrid, progressPct, errorCell: null };
    }

    // ── Pause / Resume ────────────────────────────────────────────────────────
    case 'PAUSE':
      if (state.gameStatus !== 'playing') return state;
      return { ...state, gameStatus: 'paused' };

    case 'RESUME':
      if (state.gameStatus !== 'paused') return state;
      return { ...state, gameStatus: 'playing' };

    // ── Timer tick ────────────────────────────────────────────────────────────
    case 'TICK':
      if (state.gameStatus !== 'playing') return state;
      return { ...state, elapsedSeconds: state.elapsedSeconds + 1 };

    // ── Record a reached milestone ────────────────────────────────────────────
    case 'MARK_MILESTONE': {
      const m = action.milestone as MilestoneKey;
      if (state.milestonesShown.includes(m)) return state;
      return { ...state, milestonesShown: [...state.milestonesShown, m] };
    }

    // ── Clear error highlight after animation ─────────────────────────────────
    case 'CLEAR_ERROR':
      return { ...state, errorCell: null };

    // ── Full reset back to home ───────────────────────────────────────────────
    case 'RESET':
      return { ...initialState };

    default:
      return state;
  }
}

// ─── Context & Provider ───────────────────────────────────────────────────────

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextType {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within a <GameProvider>');
  return ctx;
}
