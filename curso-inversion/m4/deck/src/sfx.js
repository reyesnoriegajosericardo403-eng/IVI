// Audio procedural con WebAudio: 0 archivos. Apagado por defecto (tecla S).
let ctx = null, master = null, on = false, lastScrub = 0;
export const sound = { get on() { return on; } };

function ensure() {
  if (ctx) return true;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.55;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    return true;
  } catch (e) { return false; }
}
export function toggleSound() {
  on = !on;
  if (on && ensure() && ctx.state === 'suspended') ctx.resume();
  return on;
}
// Durante saltos rápidos (retroceder, menú) no suena nada
export function muteFor(ms) { lastScrub = performance.now() + ms; }

function noise(dur) {
  const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = w * 0.5 + last * 3; }
  const s = ctx.createBufferSource(); s.buffer = b; return s;
}
function env(g, t, a, peak, dur) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}
function tone(type, f0, f1, dur, peak = 0.3, delay = 0) {
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  env(g, t, 0.008, peak, dur); o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
}

const LIB = {
  whoosh() {
    const t = ctx.currentTime, s = noise(0.9), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'bandpass'; f.Q.value = 0.9; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.35); f.frequency.exponentialRampToValueAtTime(500, t + 0.85);
    env(g, t, 0.18, 0.32, 0.85); s.connect(f).connect(g).connect(master); s.start(t);
  },
  pop() { tone('sine', 520, 980, 0.12, 0.28); },
  tick() { tone('triangle', 1800, 1500, 0.05, 0.12); },
  boing() { tone('sine', 260, 640, 0.22, 0.3); tone('sine', 640, 300, 0.25, 0.18, 0.18); },
  thump() {
    tone('sine', 140, 48, 0.32, 0.6);
    const t = ctx.currentTime, s = noise(0.15), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.value = 900; env(g, t, 0.004, 0.3, 0.14); s.connect(f).connect(g).connect(master); s.start(t);
  },
  clink() { tone('sine', 2400, 2300, 0.25, 0.14); tone('sine', 3150, 3000, 0.2, 0.08, 0.02); },
  chime() { [523, 659, 784].forEach((f, i) => tone('sine', f, f, 0.6, 0.16, i * 0.09)); },
  crash() {
    const t = ctx.currentTime, s = noise(1.4), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.setValueAtTime(1600, t); f.frequency.exponentialRampToValueAtTime(120, t + 1.2);
    env(g, t, 0.01, 0.55, 1.3); s.connect(f).connect(g).connect(master); s.start(t); tone('sine', 90, 35, 0.9, 0.5);
  },
  alarm() { tone('square', 660, 660, 0.12, 0.07); tone('square', 520, 520, 0.12, 0.07, 0.16); },
  // obturador de cámara (la foto) y claqueta
  click() {
    const t = ctx.currentTime;
    [0, 0.07].forEach((d) => { const s = noise(0.05), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'highpass'; f.frequency.value = 1800; env(g, t + d, 0.002, 0.4, 0.045); s.connect(f).connect(g).connect(master); s.start(t + d); });
  },
  clap() { tone('square', 220, 90, 0.08, 0.25); const t = ctx.currentTime, s = noise(0.12), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.frequency.value = 1400; env(g, t, 0.002, 0.5, 0.1); s.connect(f).connect(g).connect(master); s.start(t); },
};

export function sfx(name) {
  if (!on || !ctx || performance.now() < lastScrub) return;
  try { LIB[name] && LIB[name](); } catch (e) { /* sin audio */ }
}
