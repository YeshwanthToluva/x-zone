// ─────────────────────────────────────────────────────────────
//  Asset-free UI sound engine — synthesized "glassy" clicks/ticks.
//  No mp3s to ship or license. Context starts on first user gesture.
// ─────────────────────────────────────────────────────────────
let ctx = null;
let master = null;
let enabled = true;
let started = false;

export function initSfx() {
  if (started) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  ctx = new Ctx();
  master = ctx.createGain();
  master.gain.value = 0.55;
  master.connect(ctx.destination);
  started = true;
}

export function setSfxEnabled(v) {
  enabled = v;
}
export function sfxStarted() {
  return started;
}

// one glassy partial
function partial({ freq, type = "sine", dur = 0.08, gain = 0.2, delay = 0 }) {
  const t = ctx.currentTime + delay;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(master);
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.connect(g);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function guard() {
  if (!enabled || !ctx) return false;
  if (ctx.state === "suspended") ctx.resume();
  return true;
}

// crisp hover tick (audible, but lighter than a click)
export function playHover() {
  if (!guard()) return;
  partial({ freq: 1950, type: "sine", dur: 0.055, gain: 0.1 });
  partial({ freq: 3900, type: "sine", dur: 0.032, gain: 0.04 });
}

// bright glassy click (fundamental + slightly inharmonic overtone = "glass")
export function playClick() {
  if (!guard()) return;
  partial({ freq: 1850, type: "triangle", dur: 0.09, gain: 0.16 });
  partial({ freq: 3720, type: "sine", dur: 0.07, gain: 0.07 });
  partial({ freq: 5550, type: "sine", dur: 0.05, gain: 0.03, delay: 0.012 });
}

// deeper confirming "enter" thunk for primary CTAs
export function playEnter() {
  if (!guard()) return;
  partial({ freq: 440, type: "sine", dur: 0.18, gain: 0.18 });
  partial({ freq: 880, type: "triangle", dur: 0.12, gain: 0.08 });
  partial({ freq: 1320, type: "sine", dur: 0.09, gain: 0.05, delay: 0.02 });
}

// short rising whoosh for reveals/transitions
export function playWhoosh() {
  if (!guard()) return;
  const t = ctx.currentTime;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(400, t);
  bp.frequency.exponentialRampToValueAtTime(2600, t + 0.22);
  bp.Q.value = 1.2;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.06, t + 0.06);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
  src.connect(bp);
  bp.connect(g);
  g.connect(master);
  src.start(t);
  src.stop(t + 0.26);
}
