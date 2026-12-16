// audio.js — synthesized paper-theatre sounds, no audio files: a rising
// chime per find (pitch climbs with the streak), a soft thud for a miss,
// a firefly shimmer for hints, a little arpeggio on a clear.

let ctx = null;

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { ctx = null; }
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.12) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.02);
}

export const sfx = {
  found(streak) {
    const base = 523 * Math.pow(1.059, Math.min(streak, 8));
    tone(base, 0, 0.22, "triangle", 0.14);
    tone(base * 1.5, 0.06, 0.3, "sine", 0.1);
  },
  miss() {
    tone(147, 0, 0.2, "sine", 0.13);
    tone(110, 0.05, 0.26, "sine", 0.1);
  },
  hint() {
    tone(1175, 0, 0.16, "sine", 0.07);
    tone(1568, 0.09, 0.22, "sine", 0.07);
  },
  cleared() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.34, "triangle", 0.12));
  },
  failed() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.14, 0.3, "sine", 0.1));
  },
};
