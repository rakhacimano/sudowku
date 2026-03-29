"use client";

import { useGame } from "@/lib/gameContext";

export default function PauseOverlay() {
  const { dispatch } = useGame();

  return (
    <div className="fixed inset-0 z-40 bg-primary-100/95 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in">
      {/* Icon */}
      <div className="w-20 h-20 rounded-3xl bg-primary-200 flex items-center justify-center mb-6 shadow-inner">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-10 h-10 text-primary-700"
        >
          <path
            fillRule="evenodd"
            d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      {/* Text */}
      <h2 className="text-3xl font-bold text-primary-900 mb-2 tracking-tight">
        Paused
      </h2>
      <p className="text-primary-700 text-sm mb-10 text-center px-8">
        Board hidden to keep things fair 👀
      </p>

      {/* Resume button */}
      <button
        onClick={() => dispatch({ type: "RESUME" })}
        className="
          flex items-center gap-2.5
          px-10 py-4
          bg-primary-800 text-primary-50
          text-lg font-bold rounded-2xl
          shadow-md
          active:scale-95 transition-transform
        "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
        >
          <path
            fillRule="evenodd"
            d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
            clipRule="evenodd"
          />
        </svg>
        Resume
      </button>
    </div>
  );
}
