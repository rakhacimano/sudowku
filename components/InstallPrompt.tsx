'use client';

import { useEffect, useState } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    // Don't show again if the user already dismissed this session
    const dismissed = sessionStorage.getItem('sudoku-install-dismissed');
    if (dismissed) return;

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      // Short delay so the page settles before the snackbar appears
      setTimeout(() => setVisible(true), 2800);
    };

    const handleInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt || installing) return;

    setInstalling(true);

    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === 'accepted') {
        setVisible(false);
        setDeferredPrompt(null);
      }
    } finally {
      setInstalling(false);
    }
  };

  const handleDismiss = () => {
    setVisible(false);
    // Remember dismissal for this session so we don't nag on every page load
    sessionStorage.setItem('sudoku-install-dismissed', '1');
  };

  if (!visible || !deferredPrompt) return null;

  return (
    <div
      role="region"
      aria-label="Install app prompt"
      className="
        fixed bottom-0 left-0 right-0 z-[60]
        px-4 pb-6
        flex justify-center
        pointer-events-none
        animate-slide-up
      "
    >
      <div
        className="
          pointer-events-auto
          w-full max-w-sm
          bg-primary-900
          rounded-2xl shadow-2xl
          overflow-hidden
        "
      >
        {/* Thin top accent bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-primary-600 via-primary-400 to-primary-600" />

        <div className="px-4 py-3.5 flex items-center gap-3">

          {/* Mini sudoku grid icon */}
          <div
            className="
              w-11 h-11 flex-shrink-0
              rounded-xl bg-primary-800
              flex items-center justify-center
            "
            aria-hidden="true"
          >
            <div className="grid grid-cols-3 gap-[3px]">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-[2px] ${
                    i % 2 === 0 ? 'bg-primary-500' : 'bg-primary-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-primary-50 leading-tight">
              Install Sudoku
            </p>
            <p className="text-xs text-primary-400 leading-tight mt-0.5">
              Play offline · No app store needed
            </p>
          </div>

          {/* Install CTA */}
          <button
            onClick={handleInstall}
            disabled={installing}
            aria-label="Install app to home screen"
            className="
              flex-shrink-0
              bg-primary-50 text-primary-900
              text-sm font-bold
              px-4 py-2 rounded-xl
              active:scale-95 transition-all duration-100
              disabled:opacity-60 disabled:cursor-not-allowed
            "
          >
            {installing ? (
              /* Spinner while the native prompt is open */
              <svg
                className="animate-spin w-4 h-4 text-primary-700"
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
            ) : (
              'Install'
            )}
          </button>

          {/* Dismiss — smaller, less emphasis */}
          <button
            onClick={handleDismiss}
            aria-label="Dismiss install prompt"
            className="
              flex-shrink-0 p-1.5
              rounded-lg
              text-primary-500
              hover:text-primary-300 hover:bg-primary-800
              active:scale-90
              transition-all duration-100
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
