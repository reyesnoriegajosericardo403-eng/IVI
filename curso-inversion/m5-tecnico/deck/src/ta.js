// Indicadores técnicos exactos, con las mismas definiciones que usan las plataformas de gráficas:
// EMA y RMA (Wilder) arrancan con el promedio simple de los primeros N datos; la desviación estándar de Bollinger es
// poblacional (divide entre N); el OBV es la suma corrida del volumen con el signo del cambio; el VWAP se ancla a la
// sesión. Cada función regresa un arreglo del mismo largo que la entrada (null donde todavía no hay datos).

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

// Promedio móvil simple
export function sma(x, n) {
  const out = new Array(x.length).fill(null);
  let s = 0, k = 0;
  for (let i = 0; i < x.length; i++) {
    if (!isNum(x[i])) { s = 0; k = 0; continue; }
    s += x[i]; k++;
    if (k > n) { s -= x[i - n]; k = n; }
    if (k === n) out[i] = s / n;
  }
  return out;
}

// Promedio con suavizado exponencial genérico (alpha) que arranca con el promedio simple
function smooth(x, n, alpha) {
  const out = new Array(x.length).fill(null);
  let prev = null, seed = [], started = false;
  for (let i = 0; i < x.length; i++) {
    const v = x[i];
    if (!isNum(v)) { if (started) out[i] = null; continue; }
    if (!started) {
      seed.push(v);
      if (seed.length === n) { prev = seed.reduce((a, b) => a + b, 0) / n; out[i] = prev; started = true; }
      continue;
    }
    prev = alpha * v + (1 - alpha) * prev;
    out[i] = prev;
  }
  return out;
}
export const emaK = (n) => 2 / (n + 1);
export const ema = (x, n) => smooth(x, n, emaK(n));
export const rma = (x, n) => smooth(x, n, 1 / n);

// Pesos que da la EMA a los últimos datos (el más reciente primero): k, k(1−k), k(1−k)², …
export const emaWeights = (n, m) => Array.from({ length: m }, (_, i) => emaK(n) * Math.pow(1 - emaK(n), i));

// RSI de Wilder: promedios de subidas y bajadas con RMA de N (cuentan los N periodos, con ceros)
export function rsiParts(c, n = 14) {
  const up = c.map((v, i) => (i === 0 ? null : Math.max(v - c[i - 1], 0)));
  const dn = c.map((v, i) => (i === 0 ? null : Math.max(c[i - 1] - v, 0)));
  const au = rma(up, n), ad = rma(dn, n);
  const rs = au.map((u, i) => (u === null || ad[i] === null ? null : ad[i] === 0 ? Infinity : u / ad[i]));
  const rsi = au.map((u, i) => (u === null || ad[i] === null ? null : ad[i] === 0 ? 100 : u === 0 ? 0 : 100 - 100 / (1 + u / ad[i])));
  return { up, dn, au, ad, rs, rsi };
}
export const rsi = (c, n = 14) => rsiParts(c, n).rsi;
export const rsiFromRS = (rs) => (rs === Infinity ? 100 : 100 - 100 / (1 + rs));

// MACD: EMA rápida − EMA lenta; señal = EMA de la línea MACD; histograma = MACD − señal
export function macd(c, f = 12, s = 26, g = 9) {
  const ef = ema(c, f), es = ema(c, s);
  const line = c.map((_, i) => (ef[i] === null || es[i] === null ? null : ef[i] - es[i]));
  const signal = ema(line, g);
  const hist = line.map((v, i) => (v === null || signal[i] === null ? null : v - signal[i]));
  return { ef, es, line, signal, hist };
}

// Desviación estándar poblacional móvil
export function stdev(x, n) {
  const m = sma(x, n);
  return x.map((_, i) => {
    if (m[i] === null) return null;
    let s = 0; for (let j = i - n + 1; j <= i; j++) s += (x[j] - m[i]) ** 2;
    return Math.sqrt(s / n);
  });
}
// Bandas de Bollinger
export function bollinger(c, n = 20, k = 2) {
  const mid = sma(c, n), sd = stdev(c, n);
  const up = mid.map((m, i) => (m === null ? null : m + k * sd[i]));
  const lo = mid.map((m, i) => (m === null ? null : m - k * sd[i]));
  const width = mid.map((m, i) => (m === null ? null : (up[i] - lo[i]) / m));
  return { mid, sd, up, lo, width };
}

// On-Balance Volume
export function obv(c, v) {
  const out = []; let acc = 0;
  for (let i = 0; i < c.length; i++) { if (i > 0) acc += Math.sign(c[i] - c[i - 1]) * v[i]; out.push(acc); }
  return out;
}
// VWAP de la sesión (precio típico = (máximo + mínimo + cierre) ÷ 3)
export function vwap(h, l, c, v) {
  let pv = 0, vv = 0;
  return c.map((_, i) => { const tp = (h[i] + l[i] + c[i]) / 3; pv += tp * v[i]; vv += v[i]; return pv / vv; });
}

// Heikin-Ashi
export function heikin(o, h, l, c) {
  const ha = { o: [], h: [], l: [], c: [] };
  for (let i = 0; i < c.length; i++) {
    const hc = (o[i] + h[i] + l[i] + c[i]) / 4;
    const ho = i === 0 ? (o[0] + c[0]) / 2 : (ha.o[i - 1] + ha.c[i - 1]) / 2;
    ha.o.push(ho); ha.c.push(hc); ha.h.push(Math.max(h[i], ho, hc)); ha.l.push(Math.min(l[i], ho, hc));
  }
  return ha;
}
// Renko clásico con cierres: un ladrillo por cada «box» completo; para voltear se necesitan dos boxes
export function renko(c, box) {
  const bricks = []; let base = Math.round(c[0] / box) * box, dir = 0;
  for (let i = 1; i < c.length; i++) {
    let p = c[i];
    while (true) {
      if (dir >= 0 && p >= base + box) { bricks.push({ o: base, c: base + box, i }); base += box; dir = 1; }
      else if (dir <= 0 && p <= base - box) { bricks.push({ o: base, c: base - box, i }); base -= box; dir = -1; }
      else if (dir > 0 && p <= base - 2 * box) { base -= box; bricks.push({ o: base, c: base - box, i }); base -= box; dir = -1; }
      else if (dir < 0 && p >= base + 2 * box) { base += box; bricks.push({ o: base, c: base + box, i }); base += box; dir = 1; }
      else break;
    }
  }
  return bricks;
}
// Agrupa velas (p. ej., 5 diarias → 1 semanal): apertura de la primera, máximo, mínimo, cierre de la última, volumen sumado
export function aggregate(bars, n) {
  const out = [];
  for (let i = 0; i < bars.o.length; i += n) {
    const j = Math.min(bars.o.length, i + n);
    out.push({ o: bars.o[i], h: Math.max(...bars.h.slice(i, j)), l: Math.min(...bars.l.slice(i, j)), c: bars.c[j - 1], v: bars.v.slice(i, j).reduce((a, b) => a + b, 0) });
  }
  return out;
}
// Retrocesos de Fibonacci de un movimiento al alza (mínimo → máximo)
export const FIB = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
export const fibLevels = (lo, hi, rs = FIB) => rs.map((r) => ({ r, p: hi - (hi - lo) * r }));

// Clasificación de una vela (reglas habituales de la literatura técnica)
export function candleKind(o, h, l, c) {
  const rng = Math.max(1e-9, h - l), body = Math.abs(c - o), up = h - Math.max(o, c), lo = Math.min(o, c) - l;
  if (body <= 0.1 * rng) return { k: 'doji', name: 'Doji', note: 'apertura ≈ cierre: indecisión' };
  if (lo >= 2 * body && up <= 0.35 * body + 0.05 * rng) return { k: 'hammer', name: 'Martillo', note: 'sombra inferior ≥ 2 × cuerpo: los compradores recuperaron terreno' };
  if (up >= 2 * body && lo <= 0.35 * body + 0.05 * rng) return { k: 'star', name: 'Estrella fugaz', note: 'sombra superior ≥ 2 × cuerpo: rechazo desde arriba' };
  if (body >= 0.8 * rng) return { k: 'long', name: c > o ? 'Vela larga verde' : 'Vela larga roja', note: c > o ? 'compradores al mando todo el periodo' : 'vendedores al mando todo el periodo' };
  return { k: 'normal', name: c >= o ? 'Vela verde' : 'Vela roja', note: c >= o ? 'cerró arriba de donde abrió' : 'cerró abajo de donde abrió' };
}

// Riesgo y tamaño de posición
export function risk({ cap, pct, entry, stop, target }) {
  const r = entry - stop, b = target - entry;
  const ratio = r > 0 ? b / r : NaN;
  const budget = cap * pct / 100;
  const shares = r > 0 ? Math.floor(budget / r) : 0;
  return { r, b, ratio, budget, shares, pos: shares * entry, posPct: (100 * shares * entry) / cap, maxLoss: shares * r, gain: shares * b, breakeven: Number.isFinite(ratio) ? 100 / (1 + ratio) : NaN };
}
// Ganancia necesaria para recuperar una pérdida L (en fracción)
export const recover = (L) => L / (1 - L);
