'use client';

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
