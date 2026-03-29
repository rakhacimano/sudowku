'use client';

import { useGame } from '@/lib/gameContext';

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function Numpad() {
  const { state, dispatch } = useGame();

  const isPlayable = state.gameStatus === 'playing';

  // Count occurrences of each number in the correct userGrid
  const numberCounts = new Array(10).fill(0);
  state.userGrid.forEach((row) => {
    row.forEach((cell) => {
      if (cell !== null) {
        numberCounts[cell]++;
      }
    });
  });

  const handleNumber = (num: number) => {
    if (!isPlayable) return;
    dispatch({ type: 'INPUT_NUMBER', num });
  };

  const handleErase = () => {
    if (!isPlayable) return;
    dispatch({ type: 'ERASE' });
  };

  return (
    <div className="w-full max-w-[220px] mx-auto px-1 no-select">
      {/* Number grid: 3 × 3 */}
      <div className="grid grid-cols-3 gap-1.5 mb-1.5">
        {NUMBERS.map((num) => {
          const isComplete = numberCounts[num] >= 9;
          return (
            <button
              key={num}
              onClick={() => handleNumber(num)}
              disabled={!isPlayable || isComplete}
              aria-label={`Input ${num}`}
              className={[
                'aspect-square flex items-center justify-center',
                'rounded-lg text-xl font-bold',
                'transition-all duration-100',
                'active:scale-95',
                !isPlayable || isComplete
                  ? 'bg-primary-100 text-primary-400 cursor-not-allowed'
                  : 'bg-primary-200 text-primary-900 hover:bg-primary-300 active:bg-primary-400',
              ].join(' ')}
            >
              {isComplete ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="opacity-60"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                num
              )}
            </button>
          );
        })}
      </div>

      {/* Erase button — full width underneath */}
      <button
        onClick={handleErase}
        disabled={!isPlayable}
        aria-label="Erase selected cell"
        className={[
          'w-full py-2.5 flex items-center justify-center gap-1.5',
          'rounded-lg text-sm font-semibold',
          'transition-all duration-100',
          'active:scale-95',
          isPlayable
            ? 'bg-primary-300 text-primary-800 hover:bg-primary-400 active:bg-primary-500'
            : 'bg-primary-100 text-primary-400 cursor-not-allowed',
        ].join(' ')}
      >
        {/* Eraser icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 20H7L3 16l11-11 6 6-4 4" />
          <path d="M6.5 17.5l4-4" />
        </svg>
        Erase
      </button>
    </div>
  );
}
