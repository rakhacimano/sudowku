import { useState } from "react";
import type { GameHistoryEntry, Difficulty } from "@/lib/types";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function ScoreHistoryModal({
  history,
  onClose,
}: {
  history: GameHistoryEntry[];
  onClose: () => void;
}) {
  const [filterMode, setFilterMode] = useState<Difficulty | "All">("All");

  const filtered =
    filterMode === "All"
      ? history
      : history.filter((h) => h.difficulty === filterMode);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 animate-fade-in">
      <div
        className="absolute inset-0 bg-primary-950/60"
        aria-hidden="true"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm max-h-full bg-primary-50 rounded-3xl shadow-2xl overflow-hidden animate-modal-in flex flex-col">
        {/* Header */}
        <div className="px-5 pt-6 pb-4 border-b border-primary-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-primary-900">Score History</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-200 text-primary-800 hover:bg-primary-300"
          >
            ✕
          </button>
        </div>

        {/* Filter bar */}
        <div className="px-5 py-3 overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-2 border-b border-primary-200">
          {(["All", "Beginner", "Easy", "Medium", "Hard", "Expert", "Master"] as const).map(
            (diff) => (
              <button
                key={diff}
                onClick={() => setFilterMode(diff)}
                className={`
                  px-3 py-1.5 rounded-full text-xs font-semibold
                  transition-colors duration-150
                  ${
                    filterMode === diff
                      ? "bg-primary-900 text-primary-50"
                      : "bg-primary-200 text-primary-800 hover:bg-primary-300"
                  }
                `}
              >
                {diff}
              </button>
            )
          )}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <p className="text-center text-primary-500 text-sm mt-10">
              No games played yet.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-primary-100 p-3 rounded-2xl flex items-center justify-between gap-3"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary-900">
                      {entry.score} pts
                    </span>
                    <span className="text-[10px] text-primary-600 font-medium">
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex flex-col items-end text-right">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] uppercase font-bold text-primary-800 tracking-wider">
                        {entry.difficulty}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary-300 text-primary-900 font-bold">
                        {entry.mistakesMode === "strict" ? "Strict" : "Zen"}
                      </span>
                    </div>
                    <span className="text-xs text-primary-700 font-semibold mt-0.5">
                      {formatTime(entry.elapsedSeconds)}{" "}
                      {entry.mistakesMode === "strict" && entry.mistakeCount > 0
                        ? `• ${entry.mistakeCount} error`
                        : ""}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
