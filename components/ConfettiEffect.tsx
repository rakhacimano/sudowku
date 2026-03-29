'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import react-confetti to avoid SSR issues
// (it references window / canvas APIs internally)
const ReactConfetti = dynamic(() => import('react-confetti'), { ssr: false });

// Warm-earthy confetti palette pulled from the primary design tokens
const CONFETTI_COLORS = [
  '#f1ebe4', // primary-200
  '#ece5db', // primary-300
  '#e8ded2', // primary-400
  '#b0a69a', // primary-600
  '#7f776d', // primary-700
  '#514b43', // primary-800
  '#27231e', // primary-900
  // A pop of warmth
  '#d4a96a',
  '#c8855a',
];

export default function ConfettiEffect({
  duration = 3000,
  pieceCount = 220,
}: {
  duration?: number;
  pieceCount?: number;
} = {}) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isRunning, setIsRunning] = useState(true);

  // Grab viewport dimensions client-side
  useEffect(() => {
    const update = () =>
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });

    update();

    // Also update if the user resizes mid-celebration
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Stop generating new pieces after duration; component stays mounted so pieces fall naturally
  useEffect(() => {
    const stopTimer = setTimeout(() => setIsRunning(false), duration);
    return () => clearTimeout(stopTimer);
  }, [duration]);

  // Don't render until we have real dimensions
  if (dimensions.width === 0) return null;

  return (
    <ReactConfetti
      width={dimensions.width}
      height={dimensions.height}
      // While isRunning is true new pieces spawn; after that the existing
      // ones drift off the screen naturally
      recycle={isRunning}
      numberOfPieces={isRunning ? pieceCount : 0}
      gravity={0.18}
      friction={0.995}
      wind={0.005}
      colors={CONFETTI_COLORS}
      // Keep the canvas on top of all modals
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 100,
        pointerEvents: 'none',
      }}
    />
  );
}
