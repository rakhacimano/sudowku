'use client';

// ─── Types ────────────────────────────────────────────────────────────────────

interface SudokuCellProps {
  value: number | null;
  /** True when the number was part of the original puzzle clue */
  isPrefilled: boolean;
  /** This cell is the currently tapped / active cell */
  isSelected: boolean;
  /** Same row, column, or 3×3 box as the selected cell */
  isRelated: boolean;
  /** Has the same numeric value as the selected cell (and selected has a value) */
  isSameNumber: boolean;
  /** A wrong number was just entered here — triggers the flash animation */
  isError: boolean;
  /** Is this cell currently performing the completion wave animation? */
  isAnimating?: boolean;
  /** Delay parameter for the staggered wave effect */
  animDelay?: string;
  onClick: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SudokuCell({
  value,
  isPrefilled,
  isSelected,
  isRelated,
  isSameNumber,
  isError,
  isAnimating = false,
  animDelay,
  onClick,
}: SudokuCellProps) {
  // ── Background ─────────────────────────────────────────────────────────────
  // Priority: error > selected > same-number > related > normal
  let bgClass: string;

  if (isError) {
    // Flash animation defined in globals.css; keeps a soft red while errorCell is set
    bgClass = 'animate-error-flash';
  } else if (isSelected) {
    bgClass = 'bg-primary-800';
  } else if (isSameNumber && value !== null) {
    // Highlight every other occurrence of the same digit
    bgClass = 'bg-primary-400';
  } else if (isRelated) {
    // Subtly tint the entire row / column / box
    bgClass = 'bg-primary-200';
  } else {
    bgClass = 'bg-white';
  }

  // ── Text colour & weight ───────────────────────────────────────────────────
  let textClass: string;

  if (isError) {
    textClass = 'text-red-600 font-semibold';
  } else if (isSelected) {
    // White text on the dark selected background
    textClass = isPrefilled
      ? 'text-primary-50 font-bold'
      : 'text-primary-100 font-semibold';
  } else if (isPrefilled) {
    // Given clues are bold and darker — they are immutable
    textClass = 'text-primary-900 font-bold';
  } else {
    // Player-entered correct numbers
    textClass = 'text-primary-700 font-semibold';
  }

  return (
    <button
      onClick={onClick}
      aria-label={value ? `Cell value ${value}` : 'Empty cell'}
      style={isAnimating && animDelay ? { animationDelay: animDelay } : undefined}
      className={[
        // Fill the grid cell completely
        'w-full h-full relative',
        // Centre the digit
        'flex items-center justify-center',
        // Typography
        'text-lg leading-none select-none',
        // Smooth background transitions (skipped for the error flash)
        isError ? '' : 'transition-colors duration-100',
        // Applied state classes
        bgClass,
        textClass,
        // The wave animation applies a transform and z-index leap
        isAnimating ? 'animate-wave origin-center' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {value !== null ? value : ''}
    </button>
  );
}
