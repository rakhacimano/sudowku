'use client';

// A simple Web Audio API synthesizer for UI sounds without external assets.
let audioCtx: AudioContext | null = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export type SoundEffect = 'wrong' | 'section' | 'milestone';

function playTone(freq: number, type: OscillatorType, duration: number, startTime: number, ctx: AudioContext) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  
  // Envelope
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(0.1, startTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(startTime);
  osc.stop(startTime + duration);
}

export function playSound(effect: SoundEffect) {
  const ctx = getContext();
  if (!ctx) return;
  
  const now = ctx.currentTime;
  
  switch (effect) {
    case 'wrong':
      // Low buzz
      playTone(150, 'sawtooth', 0.2, now, ctx);
      playTone(120, 'sawtooth', 0.3, now + 0.1, ctx);
      break;
    case 'section':
      // Ascending double chime
      playTone(660, 'sine', 0.2, now, ctx);
      playTone(880, 'sine', 0.4, now + 0.1, ctx);
      break;
    case 'milestone':
      // Happy major arpeggio
      playTone(440, 'triangle', 0.3, now, ctx);
      playTone(554.37, 'triangle', 0.3, now + 0.1, ctx);
      playTone(659.25, 'triangle', 0.6, now + 0.2, ctx);
      break;
  }
}
