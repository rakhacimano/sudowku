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

export default function GameOverModal() {
  const { state, dispatch } = useGame();
  const router = useRouter();

  const handleTryAgain = () => {
    dispatch({ type: "RESET" });
    router.push("/");
  };

  return (
    /* Backdrop */
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-8 sm:pb-0 animate-fade-in">
      <div className="absolute inset-0 bg-primary-950/60" aria-hidden="true" />

      {/* Card */}
      <div className="relative w-full max-w-sm bg-primary-50 rounded-3xl shadow-2xl overflow-hidden animate-modal-in">
        {/* Red accent bar at top */}
        <div className="h-1.5 w-full bg-gradient-to-r from-red-400 to-red-300" />

        <div className="px-7 pt-7 pb-8 flex flex-col items-center text-center">
          {/* Emoji */}
          <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center mb-5 text-4xl shadow-inner">
            💔
          </div>

          {/* Heading */}
          <h2 className="text-2xl font-bold text-primary-900 mb-1 tracking-tight">
            Game Over
          </h2>
          <p className="text-primary-700 text-sm mb-6 leading-relaxed">
            You used all 3 lives on{" "}
            <span className="font-semibold text-primary-800">
              {state.difficulty}
            </span>{" "}
            mode. Don&apos;t give up!
          </p>

          {/* Stats row */}
          <div className="w-full grid grid-cols-2 gap-3 mb-7">
            {/* Time survived */}
            <div className="bg-primary-100 rounded-2xl px-4 py-3">
              <p className="text-xs font-semibold text-primary-800 uppercase tracking-wider mb-1">
                Time
              </p>
              <p className="text-2xl font-bold text-primary-800 tabular-nums">
                {formatTime(state.elapsedSeconds)}
              </p>
            </div>

            {/* Progress reached */}
            <div className="bg-primary-100 rounded-2xl px-4 py-3">
              <p className="text-xs font-semibold text-primary-800 uppercase tracking-wider mb-1">
                Progress
              </p>
              <p className="text-2xl font-bold text-primary-800">
                {state.progressPct}
                <span className="text-base font-semibold text-primary-700">
                  %
                </span>
              </p>
            </div>
          </div>

          {/* Mistake pips */}
          <div className="flex gap-2 mb-7">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center"
              >
                <span className="text-red-400 text-base leading-none">♥</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={handleTryAgain}
            className="
              w-full py-4
              bg-primary-800 text-primary-50
              text-lg font-bold rounded-2xl
              shadow-md
              active:scale-95 transition-transform
            "
          >
            Try Again
          </button>

          {/* Secondary: dismiss and stay */}
          <button
            onClick={() => router.push("/")}
            className="mt-3 text-sm text-primary-700 hover:text-primary-900 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
