"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/lib/gameContext";
import type { MilestoneKey } from "@/lib/types";

// ─── Milestone copy ───────────────────────────────────────────────────────────

const MESSAGES: Record<MilestoneKey, { emoji: string; text: string }> = {
  25: { emoji: "🌱", text: "Great start! Keep it up." },
  50: { emoji: "⭐", text: "Halfway there! You're doing great." },
  75: { emoji: "🔥", text: "Almost done! The end is in sight." },
  90: { emoji: "🏁", text: "Just a few more blocks left!" },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function MilestoneToast() {
  const { state } = useGame();

  const [visible, setVisible] = useState(false);
  const [content, setContent] = useState<{
    emoji: string;
    text: string;
  } | null>(null);

  // Track which milestones we have already reacted to locally so we only
  // show each one once even if the component re-mounts.
  const prevShownRef = useRef<MilestoneKey[]>([]);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const prev = prevShownRef.current;
    const current = state.milestonesShown;

    // Find a milestone that is new since last render
    const newMilestone = current.find((m) => !prev.includes(m)) as
      | MilestoneKey
      | undefined;

    if (newMilestone !== undefined) {
      // Cancel any in-flight dismiss timer so we don't hide a new toast early
      if (dismissTimerRef.current) {
        clearTimeout(dismissTimerRef.current);
      }

      setContent(MESSAGES[newMilestone]);
      setVisible(true);

      // Auto-dismiss after 2.5 s
      dismissTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, 2500);
    }

    // Always sync the ref
    prevShownRef.current = [...current];

    return () => {
      if (dismissTimerRef.current) {
        clearTimeout(dismissTimerRef.current);
      }
    };
  }, [state.milestonesShown]);

  if (!visible || !content) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="
        fixed top-[72px] left-0 right-0
        flex justify-center
        px-4 z-50
        pointer-events-none
      "
    >
      <div
        className="
          animate-slide-right
          flex items-center gap-3
          bg-primary-900 text-primary-50
          px-5 py-3.5
          rounded-2xl shadow-xl
          text-sm font-semibold
          max-w-xs w-full
          pointer-events-auto
        "
      >
        {/* Emoji */}
        <span className="text-xl leading-none flex-shrink-0" aria-hidden="true">
          {content.emoji}
        </span>

        {/* Message */}
        <span className="leading-snug">{content.text}</span>

        {/* Progress indicator bar */}
        <div className="ml-auto flex-shrink-0 w-1 h-8 rounded-full bg-primary-700 overflow-hidden">
          <div
            className="w-full bg-primary-400 rounded-full"
            style={{
              height: "100%",
              animation: "shrink 2.5s linear forwards",
            }}
          />
        </div>
      </div>
    </div>
  );
}
