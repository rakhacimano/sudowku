'use client';

import { useEffect, useRef, useState } from 'react';
import { useGame } from '@/lib/gameContext';
import SudokuCell from './SudokuCell';

// ─── Border helpers ───────────────────────────────────────────────────────────

function getRightBorderClass(col: number): string {
  if (col === 8) return '';
  if (col === 2 || col === 5) return 'border-r-2 border-r-primary-800';
  return 'border-r border-r-primary-300';
}

function getBottomBorderClass(row: number): string {
  if (row === 8) return '';
  if (row === 2 || row === 5) return 'border-b-2 border-b-primary-800';
  return 'border-b border-b-primary-300';
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SudokuGrid() {
  const { state, dispatch } = useGame();

  // Track the previous state of the grid specifically to detect exactly *which* 
  // sections were just completed for targeted visual animations.
  const previousGrid = useRef(state.userGrid);
  
  // Maps cell index -> animation delay string
  const [animatingCells, setAnimatingCells] = useState<Map<number, string>>(new Map());

  useEffect(() => {
    // Basic setup / reset sync
    if (state.userGrid.length === 0 || previousGrid.current.length === 0) {
      previousGrid.current = state.userGrid;
      setAnimatingCells(new Map());
      return;
    }

    const newAnimations = new Map<number, string>();

    // 1. Detect completed rows
    for (let r = 0; r < 9; r++) {
      const oldFull = previousGrid.current[r].every((c) => c !== null);
      const newFull = state.userGrid[r].every((c) => c !== null);
      if (!oldFull && newFull) {
        // Stagger left-to-right
        for (let c = 0; c < 9; c++) newAnimations.set(r * 9 + c, `${c * 50}ms`);
      }
    }

    // 2. Detect completed columns
    for (let c = 0; c < 9; c++) {
      let oldFull = true;
      let newFull = true;
      for (let r = 0; r < 9; r++) {
        if (previousGrid.current[r][c] === null) oldFull = false;
        if (state.userGrid[r][c] === null) newFull = false;
      }
      if (!oldFull && newFull) {
        // Stagger top-to-bottom
        for (let r = 0; r < 9; r++) newAnimations.set(r * 9 + c, `${r * 50}ms`);
      }
    }

    // 3. Detect completed 3x3 boxes
    for (let br = 0; br < 3; br++) {
      for (let bc = 0; bc < 3; bc++) {
        let oldFull = true;
        let newFull = true;
        for (let r = br * 3; r < br * 3 + 3; r++) {
          for (let c = bc * 3; c < bc * 3 + 3; c++) {
            if (previousGrid.current[r][c] === null) oldFull = false;
            if (state.userGrid[r][c] === null) newFull = false;
          }
        }
        if (!oldFull && newFull) {
          // Stagger diagonally from top-left of the 3x3 box
          for (let r = br * 3; r < br * 3 + 3; r++) {
            for (let c = bc * 3; c < bc * 3 + 3; c++) {
              const localR = r % 3;
              const localC = c % 3;
              newAnimations.set(r * 9 + c, `${(localR + localC) * 50}ms`);
            }
          }
        }
      }
    }

    if (newAnimations.size > 0) {
      setAnimatingCells(newAnimations);
      // Clean up the animation classes after the entire staggered wave completes
      // (longest delay is ~400ms + 500ms animation duration = 900ms)
      const timer = setTimeout(() => setAnimatingCells(new Map()), 1000);
      previousGrid.current = state.userGrid;
      return () => clearTimeout(timer);
    }

    previousGrid.current = state.userGrid;
  }, [state.userGrid]);

  // Guard: puzzle not yet loaded
  if (!state.puzzle.length) return null;

  const selRow = state.selectedCell?.[0] ?? -1;
  const selCol = state.selectedCell?.[1] ?? -1;
  const errRow = state.errorCell?.[0] ?? -1;
  const errCol = state.errorCell?.[1] ?? -1;

  // The numeric value in the currently selected cell (if any)
  const selectedValue: number | null =
    selRow >= 0
      ? (state.userGrid[selRow]?.[selCol] ?? state.puzzle[selRow]?.[selCol] ?? null)
      : null;

  // Is (row, col) in the same row / column / 3×3 box as the selected cell?
  function isRelated(row: number, col: number): boolean {
    if (selRow < 0) return false;
    if (row === selRow || col === selCol) return true;
    return (
      Math.floor(row / 3) === Math.floor(selRow / 3) &&
      Math.floor(col / 3) === Math.floor(selCol / 3)
    );
  }

  // Current display value: player entry takes precedence over the puzzle clue
  function getCellValue(row: number, col: number): number | null {
    return state.userGrid[row]?.[col] ?? state.puzzle[row]?.[col] ?? null;
  }

  return (
    <div
      role="grid"
      aria-label="Sudoku board"
      className="
        grid grid-cols-9 grid-rows-9
        border-2 border-primary-800
        w-full aspect-square
        max-w-[400px] mx-auto
        rounded-sm overflow-hidden
        shadow-md
      "
    >
      {Array.from({ length: 81 }, (_, idx) => {
        const row = Math.floor(idx / 9);
        const col = idx % 9;

        const value      = getCellValue(row, col);
        const isPrefilled = state.puzzle[row]?.[col] !== null;
        const isSelected  = row === selRow && col === selCol;
        const isError     = row === errRow && col === errCol;

        // Related: same row / col / box but not the selected cell itself
        const related = !isSelected && isRelated(row, col);

        // Same number: another cell shares the same digit as the selected cell
        const isSameNumber =
          !isSelected &&
          selectedValue !== null &&
          value !== null &&
          value === selectedValue;

        // Applied wave animation
        const isAnimating = animatingCells.has(idx);
        const animDelay = animatingCells.get(idx);

        return (
          <div
            key={idx}
            role="gridcell"
            className={[
              getRightBorderClass(col),
              getBottomBorderClass(row),
            ].join(' ')}
          >
            <SudokuCell
              value={value}
              isPrefilled={isPrefilled}
              isSelected={isSelected}
              isRelated={related}
              isSameNumber={isSameNumber}
              isError={isError}
              isAnimating={isAnimating}
              animDelay={animDelay}
              onClick={() =>
                dispatch({ type: 'SELECT_CELL', row, col })
              }
            />
          </div>
        );
      })}
    </div>
  );
}
