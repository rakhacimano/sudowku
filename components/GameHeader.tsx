"use client";

import { useRouter } from "next/navigation";
import { useGame } from "@/lib/gameContext";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <button
      onClick={onPress}
      aria-label="Back to home"
      className="
        w-10 h-10 flex items-center justify-center
        rounded-xl bg-primary-200
        text-primary-800
        active:bg-primary-300 active:scale-90
        transition-all duration-100
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </button>
  );
}

function MistakeHearts({ mistakeCount }: { mistakeCount: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${3 - mistakeCount} lives remaining`}
    >
      {[0, 1, 2].map((i) => {
        const isLost = i >= 3 - mistakeCount;
        return (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isLost ? "none" : "currentColor"}
            stroke="currentColor"
            strokeWidth="1.5"
            className={`w-5 h-5 transition-all duration-300 ${
              isLost ? "text-primary-300" : "text-red-400"
            }`}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        );
      })}
    </div>
  );
}

function PauseButton({
  isPaused,
  onPress,
}: {
  isPaused: boolean;
  onPress: () => void;
}) {
  return (
    <button
      onClick={onPress}
      aria-label={isPaused ? "Resume game" : "Pause game"}
      className="
        w-10 h-10 flex items-center justify-center
        rounded-xl bg-primary-200
        text-primary-800
        active:bg-primary-300 active:scale-90
        transition-all duration-100
      "
    >
      {isPaused ? (
        /* Play icon */
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        /* Pause icon */
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function GameHeader() {
  const { state, dispatch } = useGame();
  const router = useRouter();

  const isPaused = state.gameStatus === "paused";
  const isOver = state.gameStatus === "won" || state.gameStatus === "gameover";

  const handleBack = () => {
    dispatch({ type: "RESET" });
    router.push("/");
  };

  const handlePauseResume = () => {
    if (isPaused) {
      dispatch({ type: "RESUME" });
    } else if (state.gameStatus === "playing") {
      dispatch({ type: "PAUSE" });
    }
  };

  return (
    <header
      className="
      sticky top-0 z-30
      flex items-center justify-between
      px-4 py-3
      bg-primary-100/95 backdrop-blur-sm
      border-b border-primary-200
    "
    >
      {/* Left: back */}
      <BackButton onPress={handleBack} />

      {/* Centre: difficulty label + score + timer */}
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-[10px] font-bold text-primary-800 uppercase tracking-widest leading-none">
            {state.difficulty}
          </span>
          <span className="text-[10px] font-bold text-primary-400 leading-none">
            •
          </span>
          <span className="text-[10px] font-bold text-primary-800 uppercase tracking-widest leading-none">
            {state.score} PTS
          </span>
        </div>
        <span
          className={`
            text-2xl font-bold tabular-nums leading-none tracking-tight
            transition-colors duration-300
            ${isPaused ? "text-primary-600" : "text-primary-900"}
          `}
          aria-live="off"
          aria-label={`Elapsed time: ${formatTime(state.elapsedSeconds)}`}
        >
          {formatTime(state.elapsedSeconds)}
        </span>
      </div>

      {/* Right: hearts (strict only) + pause */}
      <div className="flex items-center gap-2.5">
        {state.mistakesMode === "strict" && !isOver && (
          <MistakeHearts mistakeCount={state.mistakeCount} />
        )}
        {state.mistakesMode === "zen" && !isOver && (
          <span
            className="text-[10px] font-bold text-primary-700 uppercase tracking-wider"
            aria-label="Zen mode — no mistake limit"
          >
            Zen
          </span>
        )}
        <PauseButton isPaused={isPaused} onPress={handlePauseResume} />
      </div>
    </header>
  );
}
