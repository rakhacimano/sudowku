"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useGame } from "@/lib/gameContext";
import type { MilestoneKey } from "@/lib/types";

import GameHeader from "./GameHeader";
import SudokuGrid from "./SudokuGrid";
import Numpad from "./Numpad";
import PauseOverlay from "./PauseOverlay";
import WinModal from "./WinModal";
import GameOverModal from "./GameOverModal";
import MilestoneToast from "./MilestoneToast";
import ConfettiEffect from "./ConfettiEffect";

const MILESTONES: MilestoneKey[] = [25, 50, 75, 90];

export default function GameBoard() {
  const { state, dispatch } = useGame();
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Redirect to home if no game is in progress ───────────────────────────
  useEffect(() => {
    if (state.gameStatus === "idle") {
      router.replace("/");
    }
  }, [state.gameStatus, router]);

  // ── Timer ────────────────────────────────────────────────────────────────
  // Ticks every second while the game is in the 'playing' state.
  // Pausing, winning, or a game-over all stop the interval automatically.
  useEffect(() => {
    if (state.gameStatus === "playing") {
      timerRef.current = setInterval(() => {
        dispatch({ type: "TICK" });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state.gameStatus, dispatch]);

  // ── Error cell auto-clear ────────────────────────────────────────────────
  // After the CSS flash animation finishes (~700 ms) we remove the error
  // highlight so the cell returns to its normal / related / selected style.
  useEffect(() => {
    if (!state.errorCell) return;

    const timer = setTimeout(() => {
      dispatch({ type: "CLEAR_ERROR" });
    }, 750);

    return () => clearTimeout(timer);
  }, [state.errorCell, dispatch]);

  // ── Milestone detection ──────────────────────────────────────────────────
  // Watch progress percentage and fire MARK_MILESTONE for each threshold the
  // player crosses.  The reducer guards against duplicates.
  useEffect(() => {
    if (state.gameStatus !== "playing") return;

    for (const m of MILESTONES) {
      if (state.progressPct >= m && !state.milestonesShown.includes(m)) {
        dispatch({ type: "MARK_MILESTONE", milestone: m });
      }
    }
  }, [state.progressPct, state.gameStatus, state.milestonesShown, dispatch]);

  // ── Don't render until the game is ready ────────────────────────────────
  if (state.gameStatus === "idle") return null;

  const isWon = state.gameStatus === "won";
  const isGameOver = state.gameStatus === "gameover";
  const isPaused = state.gameStatus === "paused";

  return (
    <div className="min-h-screen bg-primary-100 flex flex-col">
      {/* ── Sticky header ──────────────────────────────────────────────── */}
      <GameHeader />

      {/* ── Main content ───────────────────────────────────────────────── */}
      <main
        className="
          flex-1 flex flex-col
          items-center justify-between
          px-4 pt-4 pb-6 gap-5
          max-w-lg mx-auto w-full
        "
      >
        {/* Progress bar — thin strip above the board */}
        <div className="w-full max-w-[400px] mx-auto">
          <div className="h-1 w-full bg-primary-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-700 rounded-full transition-all duration-500"
              style={{ width: `${state.progressPct}%` }}
              role="progressbar"
              aria-valuenow={state.progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${state.progressPct}% complete`}
            />
          </div>
          <div className="flex justify-between mt-1 px-0.5">
            <span className="text-[10px] text-primary-700 font-medium">
              {state.progressPct}% filled
            </span>
            {state.mistakesMode === "strict" && (
              <span className="text-[10px] text-primary-700 font-medium">
                {state.mistakeCount}/3 mistakes
              </span>
            )}
          </div>
        </div>

        {/* Board */}
        <SudokuGrid />

        {/* Numpad */}
        <Numpad />
      </main>

      {/* ── Overlays (rendered in z-index order) ───────────────────────── */}

      {/* Pause overlay — hides the board to prevent cheating */}
      {isPaused && <PauseOverlay />}

      {/* Win state */}
      {isWon && (
        <>
          <ConfettiEffect />
          <WinModal />
        </>
      )}

      {/* Game-over state */}
      {isGameOver && <GameOverModal />}

      {/* Milestone toasts — rendered last so they float above everything */}
      <MilestoneToast />
    </div>
  );
}
