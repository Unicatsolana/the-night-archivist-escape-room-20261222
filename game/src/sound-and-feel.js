// Tiny WebAudio feedback: every click, clunk and chime answers at once.
// No audio files, no network — oscillators only, created on first gesture.

let ctx = null;
function audio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur = 0.09, type = 'sine', gain = 0.08, when = 0) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator(), amp = ac.createGain();
  const t = ac.currentTime + when;
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export const feel = {
  tap: () => tone(660, 0.05, 'triangle', 0.05),
  pickup: () => { tone(880, 0.09, 'triangle', 0.09); tone(1320, 0.12, 'triangle', 0.07, 0.07); },
  keyTurn: () => { tone(220, 0.08, 'square', 0.05); tone(330, 0.1, 'square', 0.05, 0.09); },
  clunk: () => tone(95, 0.18, 'sine', 0.16),
  ringTurn: () => { tone(440, 0.05, 'square', 0.04); tone(554, 0.06, 'square', 0.04, 0.05); },
  keypadBeep: () => tone(1046, 0.06, 'sine', 0.06),
  denied: () => { tone(196, 0.16, 'sawtooth', 0.06); tone(185, 0.2, 'sawtooth', 0.06, 0.14); },
  chime: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.34, 'sine', 0.08, i * 0.16)),
  safeOpen: () => { tone(147, 0.22, 'sine', 0.14); tone(880, 0.14, 'triangle', 0.08, 0.18); },
  boltSlide: () => { tone(120, 0.24, 'triangle', 0.14); tone(392, 0.16, 'triangle', 0.08, 0.2); },
  escape: () => [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.4, 'triangle', 0.09, i * 0.13)),
};
