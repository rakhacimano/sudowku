"use client";

import { useRouter } from "next/navigation";
import { useGame } from "@/lib/gameContext";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

const DIFFICULTY_EMOJI: Record<string, string> = {
  Beginner: "🌱",
  Easy: "😊",
  Medium: "🧩",
  Hard: "🔥",
  Expert: "⚡",
  Master: "👑",
};

export default function WinModal() {
  const { state, dispatch } = useGame();
  const router = useRouter();

  const handlePlayAgain = () => {
    dispatch({ type: "RESET" });
    router.push("/");
  };

  const emoji = DIFFICULTY_EMOJI[state.difficulty] ?? "🎉";

  return (
    /* Backdrop */
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-8 sm:pb-0 animate-fade-in">
      {/* Semi-transparent scrim */}
      <div className="absolute inset-0 bg-primary-950/60" aria-hidden="true" />

      {/* Card */}
      <div className="relative w-full max-w-sm bg-primary-50 rounded-3xl shadow-2xl overflow-hidden animate-modal-in">
        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary-400 via-primary-600 to-primary-800" />

        <div className="px-7 pt-8 pb-7 flex flex-col items-center text-center">
          {/* Trophy / celebration graphic */}
          <div className="w-20 h-20 rounded-3xl bg-primary-100 flex items-center justify-center mb-5 shadow-inner text-4xl select-none">
            🎉
          </div>

          {/* Headline */}
          <h2 className="text-2xl font-bold text-primary-900 tracking-tight mb-1">
            Puzzle Solved!
          </h2>
          <p className="text-primary-700 text-sm mb-6">
            Excellent work — board cleared.
          </p>

          {/* Stats row */}
          <div className="w-full grid grid-cols-2 gap-3 mb-7">
            {/* Time card */}
            <div className="bg-primary-100 rounded-2xl px-4 py-4 flex flex-col items-center gap-1">
              <span className="text-xs font-semibold text-primary-800 uppercase tracking-wider">
                Time
              </span>
              <span className="text-3xl font-bold text-primary-900 tabular-nums leading-none">
                {formatTime(state.elapsedSeconds)}
              </span>
            </div>

            {/* Difficulty card */}
            <div className="bg-primary-100 rounded-2xl px-4 py-4 flex flex-col items-center gap-1">
              <span className="text-xs font-semibold text-primary-800 uppercase tracking-wider">
                Difficulty
              </span>
              <span className="text-lg font-bold text-primary-900 leading-none mt-0.5">
                {emoji} {state.difficulty}
              </span>
            </div>
          </div>

          {/* Mistakes summary (only shown in strict mode) */}
          {state.mistakesMode === "strict" && (
            <p className="text-xs text-primary-700 mb-5">
              {state.mistakeCount === 0
                ? "✨ Perfect — no mistakes!"
                : `${state.mistakeCount} mistake${state.mistakeCount === 1 ? "" : "s"} made`}
            </p>
          )}

          {/* Play again CTA */}
          <button
            onClick={handlePlayAgain}
            className="
              w-full py-4
              bg-primary-800 text-primary-50
              text-lg font-bold rounded-2xl
              shadow-md
              active:scale-95 transition-transform
            "
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
