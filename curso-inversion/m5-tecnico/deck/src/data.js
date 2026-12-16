// Datos de precios ficticios y reproducibles (semilla fija). Cada serie se arma con «anclas» [vela, precio] unidas por
// un puente browniano en escala logarítmica; las velas (apertura, máximo, mínimo) y el volumen se derivan del cierre.
// Trigal es una harinera ficticia (le vende harina a La Espiga). Todos los indicadores se calculan con src/ta.js.

export function prng(seed = 1) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function gauss(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

// o: { anchors: [[i, p]], sigma, seed, wick, vol0, volNoise, spikes: { i: mult }, over: { i: {o,h,l,c,v} }, gap }
export function makeSeries(o) {
  const r = prng(o.seed || 7), A = o.anchors, n = A[A.length - 1][0] + 1, sig = o.sigma ?? 0.012;
  const lc = new Array(n);
  for (let s = 0; s < A.length - 1; s++) {
    const [i0, p0] = A[s], [i1, p1] = A[s + 1], L = i1 - i0;
    const w = [0]; for (let k = 1; k <= L; k++) w.push(w[k - 1] + gauss(r) * sig * (o.sigK?.[s] ?? 1));
    for (let k = 0; k <= L; k++) lc[i0 + k] = Math.log(p0) + (Math.log(p1) - Math.log(p0)) * (k / L) + (w[k] - (k / L) * w[L]);
  }
  const c = lc.map((x) => +Math.exp(x).toFixed(2));
  const op = [], hi = [], lo = [], vol = [];
  for (let i = 0; i < n; i++) {
    const prev = i ? c[i - 1] : c[0] * (1 - 0.003);
    const ov = +(prev * (1 + gauss(r) * (o.gap ?? 0.0025))).toFixed(2);
    const span = c[i] * (o.wick ?? 0.009);
    const h = Math.max(ov, c[i]) + Math.abs(gauss(r)) * span, l = Math.min(ov, c[i]) - Math.abs(gauss(r)) * span;
    op.push(ov); hi.push(+h.toFixed(2)); lo.push(+l.toFixed(2));
    const mv = Math.abs(c[i] - prev) / prev;
    vol.push(Math.round((o.vol0 ?? 100000) * (0.75 + 0.35 * r() + 14 * mv) * ((o.spikes || {})[i] || 1)));
  }
  for (const [k, b] of Object.entries(o.over || {})) {
    const i = +k;
    if (b.o != null) op[i] = b.o; if (b.h != null) hi[i] = b.h; if (b.l != null) lo[i] = b.l; if (b.c != null) c[i] = b.c; if (b.v != null) vol[i] = b.v;
    hi[i] = Math.max(hi[i], op[i], c[i]); lo[i] = Math.min(lo[i], op[i], c[i]);
  }
  return { o: op, h: hi, l: lo, c, v: vol, n };
}
export const slice = (S, a, b) => ({ o: S.o.slice(a, b), h: S.h.slice(a, b), l: S.l.slice(a, b), c: S.c.slice(a, b), v: S.v.slice(a, b), n: b - a });

// Fechas de las velas (días hábiles) para el eje de tiempo: la vela 0 es el 2 de enero de 2025
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export function dateOf(i, start = Date.UTC(2025, 0, 2)) {
  let d = new Date(start), k = 0;
  while (k < i) { d = new Date(d.getTime() + 864e5); const w = d.getUTCDay(); if (w !== 0 && w !== 6) k++; }
  return d;
}
export const fmtDate = (d) => `${d.getUTCDate()} ${MESES[d.getUTCMonth()]}`;
export const monthOf = (d) => MESES[d.getUTCMonth()];

// ---------------- Serie principal: TRIGAL, 420 velas diarias ----------------
// Bajada (0-120) → piso (120-170) → subida con cruce dorado (170-260) → techo en 100 (260-290) → rompimiento con
// volumen → techo en 112 y tres pruebas del soporte en 100 (cambio de polaridad) → martillo con volumen → rally.
export const TRIGAL_SPEC = {
  seed: 205, sigma: 0.011,
  anchors: [[0, 96], [40, 90], [80, 82], [110, 71], [122, 69.5], [140, 74], [158, 70.5], [175, 75], [205, 84], [232, 91], [258, 97.4], [268, 99.6], [276, 96.2], [284, 99.8], [289, 98.3], [293, 103.2], [312, 111.6], [318, 109.4], [330, 100.6], [336, 104.2], [346, 110.4], [352, 108.1], [362, 100.8], [368, 105.5], [376, 111.2], [382, 108.6], [387, 100.3], [388, 100.5], [404, 110.8], [419, 112.6]],
  spikes: { 293: 2.6, 294: 2.0, 295: 1.7, 388: 2.3 },
  over: { 388: { o: 100.45, h: 101.05, l: 97.62, c: 100.92 } },
};
export const IDX = { start: 260, hammer: 388, breakout: 293 };
export const TRIGAL = makeSeries(TRIGAL_SPEC);

// ---------------- Series cortas para las escenas ----------------
export const SERIES = {
  // tres tendencias (gráfico 2)
  up: makeSeries({ seed: 11, sigma: 0.013, anchors: [[0, 100], [8, 108], [12, 104.5], [20, 114], [25, 110.5], [33, 122], [38, 118.6], [46, 131], [50, 134]] }),
  down: makeSeries({ seed: 12, sigma: 0.013, anchors: [[0, 140], [8, 131], [12, 134.5], [20, 124], [25, 127.5], [33, 116], [38, 119.5], [46, 106], [50, 103]] }),
  side: makeSeries({ seed: 13, sigma: 0.012, anchors: [[0, 99], [6, 105.5], [13, 94.5], [20, 105.6], [27, 94.4], [34, 105.4], [41, 94.6], [48, 104.2], [50, 101]] }),
  // soporte y resistencia (gráfico 4): rebota entre 94 y 106, rompe el techo y luego lo usa de piso
  sr: makeSeries({ seed: 21, sigma: 0.009, anchors: [[0, 100], [8, 105.6], [18, 94.4], [28, 105.7], [38, 94.3], [48, 105.6], [54, 101.5], [60, 108.8], [66, 112], [72, 106.4], [80, 115]], spikes: { 59: 2.6, 60: 2.2, 61: 1.6 } }),
  // divergencia bajista (gráfico 13): máximo de precio más alto con impulso más débil
  div: makeSeries({ seed: 66, sigma: 0.01, anchors: [[0, 84], [10, 90], [14, 88], [26, 104], [34, 99], [52, 106.5], [60, 100], [64, 97]] }),
  // acumulación (OBV): el precio va de lado entre 98 y 103 pero los días de alza traen más volumen → el OBV sube; luego rompe
  acc: (() => { const s = makeSeries({ seed: 51, sigma: 0.007, anchors: [[0, 100], [10, 103], [20, 98.5], [30, 102.8], [40, 99], [50, 102.5], [56, 101], [64, 109]] }); for (let i = 1; i < s.n; i++) if (s.c[i] > s.c[i - 1]) s.v[i] = Math.round(s.v[i] * 1.8); return s; })(),
  // squeeze de Bollinger: calma y luego explosión
  sq: makeSeries({ seed: 41, sigma: 0.004, sigK: [2.2, 0.35, 3.0], anchors: [[0, 100], [30, 98], [62, 99.4], [90, 114]] }),
};

// ---------------- Un día por dentro (escena de la vela) y un día en tramos de 15 minutos (VWAP) ----------------
// day: 60 precios de un solo día de Trigal: sube, baja y vuelve a subir (apertura, máximo, mínimo y cierre salen de aquí)
export const DAY = (() => { const s = makeSeries({ seed: 77, sigma: 0.0016, anchors: [[0, 101.2], [12, 102.4], [26, 100.4], [48, 103.1], [59, 102.6]] }); const c = s.c; return { c, o: c[0], h: Math.max(...c), l: Math.min(...c), cl: c[c.length - 1], iH: c.indexOf(Math.max(...c)), iL: c.indexOf(Math.min(...c)) }; })();
// q15: 26 velas de 15 minutos (6.5 horas) con su volumen
export const Q15 = makeSeries({ seed: 88, sigma: 0.0028, anchors: [[0, 100], [6, 101.4], [13, 100.2], [20, 101.8], [25, 101.2]], vol0: 40000, wick: 0.004, gap: 0.001 });
