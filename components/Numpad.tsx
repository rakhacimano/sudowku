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
    <div className="w-full max-w-[480px] mx-auto px-1 sm:px-2 no-select">
      <div className="flex flex-row items-center justify-between gap-1 sm:gap-1.5 mb-2">
        {NUMBERS.map((num) => {
          const isComplete = numberCounts[num] >= 9;
          return (
            <button
              key={num}
              onClick={() => handleNumber(num)}
              disabled={!isPlayable || isComplete}
              aria-label={`Input ${num}`}
              className={[
                'flex-1 aspect-[3/4] sm:aspect-square flex items-center justify-center',
                'rounded-lg sm:rounded-xl text-lg sm:text-2xl font-bold',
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

        {/* Erase button — appended to the row */}
        <button
          onClick={handleErase}
          disabled={!isPlayable}
          aria-label="Erase selected cell"
          className={[
            'flex-1 aspect-[3/4] sm:aspect-square flex flex-col items-center justify-center gap-0.5',
            'rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold',
            'transition-all duration-100 active:scale-95',
            isPlayable
              ? 'bg-primary-300 text-primary-800 hover:bg-primary-400 active:bg-primary-500'
              : 'bg-primary-100 text-primary-400 cursor-not-allowed',
          ].join(' ')}
        >
          {/* Eraser icon (SVG) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="sm:w-5 sm:h-5"
          >
            <path d="M20 20H7L3 16l11-11 6 6-4 4" />
            <path d="M6.5 17.5l4-4" />
          </svg>
          <span className="sr-only sm:not-sr-only">Del</span>
        </button>
      </div>
    </div>
  );
}
