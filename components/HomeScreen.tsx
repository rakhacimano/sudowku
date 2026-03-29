"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGame } from "@/lib/gameContext";
import { generatePuzzle } from "@/lib/sudoku";
import type { Difficulty, MistakesMode } from "@/lib/types";
import ScoreHistoryModal from "./ScoreHistoryModal";

// ─── Data ─────────────────────────────────────────────────────────────────────

const DIFFICULTIES: Difficulty[] = [
  "Beginner",
  "Easy",
  "Medium",
  "Hard",
  "Expert",
  "Master",
];

const DIFFICULTY_DESC: Record<Difficulty, string> = {
  Beginner: "50 clues",
  Easy: "45 clues",
  Medium: "36 clues",
  Hard: "30 clues",
  Expert: "25 clues",
  Master: "22 clues",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const { dispatch } = useGame();
  const router = useRouter();

  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [mistakesMode, setMistakesMode] = useState<MistakesMode>("strict");
  const [isLoading, setIsLoading] = useState(false);

  const [history, setHistory] = useState<any[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("sudoku_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleStart = () => {
    if (isLoading) return;
    setIsLoading(true);

    // Defer to the next tick so React can re-render the loading state
    // before the (potentially blocking) puzzle generation runs.
    setTimeout(() => {
      const { puzzle, solution } = generatePuzzle(difficulty);
      dispatch({
        type: "START",
        difficulty,
        mistakesMode,
        puzzle,
        solution,
      });
      router.push("/game");
    }, 30);
  };

  const toggleMistakesMode = () =>
    setMistakesMode((m) => (m === "strict" ? "zen" : "strict"));

  const topScoreForDifficulty = history
    .filter((h) => h.difficulty === difficulty)
    .reduce((max, h) => Math.max(max, h.score), 0);

  return (
    <main className="min-h-screen bg-primary-100 flex flex-col items-center justify-center px-5 py-14">
      {/* ── Logo / Header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col items-center mb-10 text-center">
        {/* Icon badge */}
        <div
          className="
            w-16 h-16 rounded-[22px] mb-5
            bg-primary-900 shadow-lg
            flex items-center justify-center
          "
          aria-hidden="true"
        >
          {/* Mini 3×3 grid icon */}
          <div className="grid grid-cols-3 gap-[3px]">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-[2px] ${
                  i % 2 === 0 ? "bg-primary-600" : "bg-primary-400"
                }`}
              />
            ))}
          </div>
        </div>

        <h1 className="text-4xl font-bold text-primary-900 tracking-tight leading-none">
          Sudoku
        </h1>
        <p className="text-primary-700 text-sm mt-2 leading-snug">
          Train your mind, one number at a time.
        </p>
      </div>

      {/* ── Difficulty selector ───────────────────────────────────────────── */}
      <section
        className="w-full max-w-sm mb-5"
        aria-labelledby="difficulty-label"
      >
        <div className="flex items-center justify-between mb-3">
          <h2
            id="difficulty-label"
            className="text-xs font-bold text-primary-800 uppercase tracking-widest"
          >
            Difficulty
          </h2>
          {topScoreForDifficulty > 0 && (
            <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest bg-primary-200 px-2 py-0.5 rounded-full">
              Best: {topScoreForDifficulty}
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {DIFFICULTIES.map((d) => {
            const isActive = difficulty === d;
            return (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                aria-pressed={isActive}
                className={[
                  "py-3 rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-95",
                  isActive
                    ? "bg-primary-900 text-primary-50 shadow-md"
                    : "bg-primary-200 text-primary-700 hover:bg-primary-300",
                ].join(" ")}
              >
                {d}
              </button>
            );
          })}
        </div>

        {/* Clue count hint */}
        <p className="text-xs text-primary-700 mt-2.5 text-center">
          {DIFFICULTY_DESC[difficulty]} given
        </p>
      </section>

      {/* ── Mistake Limit toggle ──────────────────────────────────────────── */}
      <section className="w-full max-w-sm mb-8" aria-labelledby="mistake-label">
        <h2
          id="mistake-label"
          className="text-xs font-bold text-primary-800 uppercase tracking-widest mb-3"
        >
          Rules
        </h2>

        <div className="bg-primary-200 rounded-2xl p-4">
          <div className="flex items-center justify-between gap-4">
            {/* Label */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-primary-900 leading-tight">
                Mistake Limit
              </p>
              <p className="text-xs text-primary-700 mt-0.5 leading-snug">
                {mistakesMode === "strict"
                  ? "3 mistakes = Game Over"
                  : "No limits — play at your pace"}
              </p>
            </div>

            {/* iOS-style toggle */}
            <button
              role="switch"
              aria-checked={mistakesMode === "strict"}
              aria-label="Toggle mistake limit"
              onClick={toggleMistakesMode}
              className={[
                "relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-700",
                mistakesMode === "strict" ? "bg-primary-800" : "bg-primary-400",
              ].join(" ")}
            >
              <span
                className={[
                  "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200",
                  mistakesMode === "strict" ? "translate-x-6" : "translate-x-1",
                ].join(" ")}
              />
            </button>
          </div>

          {/* Mode badge */}
          <div className="mt-3 flex items-center gap-2">
            <span
              className={[
                "text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full",
                mistakesMode === "strict"
                  ? "bg-primary-800 text-primary-100"
                  : "bg-primary-300 text-primary-700",
              ].join(" ")}
            >
              {mistakesMode === "strict" ? "⚔️  Strict" : "🧘 Zen"}
            </span>
            <span className="text-xs text-primary-700">
              {mistakesMode === "strict"
                ? "Mistakes cost a life"
                : "Endless tries, no pressure"}
            </span>
          </div>
        </div>
      </section>

      {/* ── Action Buttons ────────────────────────────────────────────────── */}
      <div className="w-full max-w-sm flex items-stretch gap-2">
        <button
          onClick={handleStart}
          disabled={isLoading}
          className={[
            "flex-1 py-4 rounded-2xl",
            "text-lg font-bold tracking-wide",
            "shadow-md active:scale-95 transition-all duration-150",
            isLoading
              ? "bg-primary-600 text-primary-200 cursor-not-allowed"
              : "bg-primary-900 text-primary-50 hover:bg-primary-800",
          ].join(" ")}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              Generating…
            </span>
          ) : (
            "Play"
          )}
        </button>

        <button
          onClick={() => setShowHistory(true)}
          aria-label="View Score History"
          className="
            w-16 flex items-center justify-center rounded-2xl
            bg-primary-200 text-primary-800 hover:bg-primary-300
            shadow-md active:scale-95 transition-all duration-150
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
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M3 3v18h18" />
            <path d="m19 9-5 5-4-4-3 3" />
          </svg>
        </button>
      </div>
      
      {/* PWA install hint */}
      <p className="text-xs text-primary-600 text-center mt-6">
        📲 Add to Home Screen for the best experience
      </p>

      {/* History Modal */}
      {showHistory && (
        <ScoreHistoryModal
          history={history}
          onClose={() => setShowHistory(false)}
        />
      )}
    </main>
  );
}
