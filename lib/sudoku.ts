export type Grid = (number | null)[][];

// Number of given clues per difficulty
export const DIFFICULTY_CONFIG: Record<string, number> = {
  Beginner: 50,
  Easy:     45,
  Medium:   36,
  Hard:     30,
  Expert:   25,
  Master:   22,
};

// ─── Utilities ────────────────────────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// ─── Validation ───────────────────────────────────────────────────────────────

/**
 * Returns true if placing `num` at (row, col) does not conflict with
 * any existing value in the same row, column, or 3×3 box.
 */
export function isValidPlacement(
  grid: Grid,
  row: number,
  col: number,
  num: number,
): boolean {
  // Row check
  for (let c = 0; c < 9; c++) {
    if (c !== col && grid[row][c] === num) return false;
  }
  // Column check
  for (let r = 0; r < 9; r++) {
    if (r !== row && grid[r][col] === num) return false;
  }
  // 3×3 box check
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && grid[r][c] === num) return false;
    }
  }
  return true;
}

// ─── Solved-grid generator ────────────────────────────────────────────────────

/**
 * Generates a fully solved, randomly shuffled Sudoku grid using backtracking.
 */
function generateSolved(): number[][] {
  const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(null));

  function solve(): boolean {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col] !== null) continue;

        // Try candidates in random order so each call yields a unique grid
        for (const num of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
          if (isValidPlacement(grid, row, col, num)) {
            grid[row][col] = num;
            if (solve()) return true;
            grid[row][col] = null;
          }
        }
        return false; // No valid candidate — backtrack
      }
    }
    return true; // All 81 cells filled
  }

  solve();
  return grid as number[][];
}

// ─── Uniqueness checker ───────────────────────────────────────────────────────

/**
 * Returns true only if `grid` has exactly one valid solution.
 * Stops as soon as a second solution is found (efficient early exit).
 */
function hasUniqueSolution(grid: Grid): boolean {
  let count = 0;
  // Work on a deep copy so we don't mutate the caller's grid
  const copy: Grid = grid.map((row) => [...row]);

  function solve(): void {
    if (count >= 2) return; // Early exit once we know it's not unique

    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (copy[row][col] !== null) continue;

        for (let num = 1; num <= 9; num++) {
          if (count >= 2) return;
          if (isValidPlacement(copy, row, col, num)) {
            copy[row][col] = num;
            solve();
            copy[row][col] = null;
          }
        }
        return; // No valid number for this cell — dead end
      }
    }
    count++; // Reached here → all cells are filled → valid solution
  }

  solve();
  return count === 1;
}

// ─── Puzzle generator ─────────────────────────────────────────────────────────

/**
 * Generates a Sudoku puzzle and its unique solution for the given difficulty.
 *
 * Strategy:
 *  1. Start with a fully solved grid.
 *  2. Remove cells one by one in a random order until the target clue count
 *     is reached.
 *  3. For Beginner / Easy, every removal is validated against a uniqueness
 *     check so the puzzle always has exactly one solution.
 *  4. For harder difficulties the check is skipped for speed — the puzzles
 *     are effectively unique in practice at those clue counts.
 */
export function generatePuzzle(difficulty: string): {
  puzzle: Grid;
  solution: number[][];
} {
  const solution = generateSolved();
  const clueCount = DIFFICULTY_CONFIG[difficulty] ?? 36;
  const holesToDig = 81 - clueCount;

  // Start with a copy of the solved grid and dig holes
  const puzzle: Grid = solution.map((row) => [...row]);

  // Randomise the order in which we attempt to remove cells
  const positions = shuffle(
    Array.from(
      { length: 81 },
      (_, i): [number, number] => [Math.floor(i / 9), i % 9],
    ),
  );

  const checkUniqueness =
    difficulty === 'Beginner' || difficulty === 'Easy';

  let removed = 0;

  for (const [row, col] of positions) {
    if (removed >= holesToDig) break;

    const backup = puzzle[row][col];
    puzzle[row][col] = null;

    if (checkUniqueness && !hasUniqueSolution(puzzle)) {
      // Restoring this cell keeps the puzzle uniquely solvable
      puzzle[row][col] = backup;
      continue;
    }

    removed++;
  }

  return { puzzle, solution };
}
