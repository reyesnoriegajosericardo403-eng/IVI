// Modelos de la «ciudad VALU» (economía ficticia, «todo lo demás igual»). Son ilustrativos pero explícitos y
// verificables: bonos por flujos descontados, acciones con P = F ÷ (r − g) por sector y canales de utilidades.
import { SECTORS } from './sectors.js';

export const BASE = { g: 2, pi: 4, r: 7, u: 4, oil: 75 };

// Normal estándar acumulada (Abramowitz–Stegun 7.1.26, error < 1.5e-7)
export function phi(x) {
  const t = 1 / (1 + 0.3275911 * Math.abs(x) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x / 2);
  return x >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}
// Estrella–Mishkin (1996): probabilidad de recesión en 12 meses con el spread 10a − 3m (puntos porcentuales)
export const pRec = (spread) => phi(-0.5333 - 0.633 * spread);

// Precio de un bono con cupón semestral (cupón y rendimiento en %, plazo en años), por cada 100 de valor nominal
export function bondPrice(cpn, y, T) {
  const n = Math.round(T * 2), c = cpn / 2, i = y / 200;
  let p = 0;
  for (let k = 1; k <= n; k++) p += c / Math.pow(1 + i, k);
  return p + 100 / Math.pow(1 + i, n);
}
export const TENORS = [
  { k: 'cete', name: 'CETES 28 días', short: 'CETES 28 d', T: 28 / 360, y0: 7.0, col: '#7fd0ff' },
  { k: 'm3', name: 'Bono M 3 años', short: 'Bono 3 años', T: 3, y0: 7.4, col: '#3FA9F5' },
  { k: 'm10', name: 'Bono M 10 años', short: 'Bono 10 años', T: 10, y0: 8.0, col: '#1A84C4' },
  { k: 'm30', name: 'Bono a 30 años', short: 'Bono 30 años', T: 30, y0: 8.4, col: '#133F8A' },
];
// Movimiento del rendimiento por plazo: lo corto sigue a la tasa del banco central; lo largo, a la inflación y al crecimiento
export function yieldMove(T, dr, dpi, dg) {
  const w = Math.exp(-T / 2.5);
  return dr * (0.2 + 0.8 * w) + dpi * 0.3 * (1 - w) + dg * 0.15 * (1 - w);
}
export function bondPct(b, dy) {
  if (b.T < 1) { const p0 = 1 / (1 + b.y0 / 100 * b.T), p1 = 1 / (1 + Math.max(0, b.y0 + dy) / 100 * b.T); return (p1 / p0 - 1) * 100; }
  return bondPrice(b.y0, b.y0, b.T) ? (bondPrice(b.y0, Math.max(0.1, b.y0 + dy), b.T) / bondPrice(b.y0, b.y0, b.T) - 1) * 100 : 0;
}

// Utilidades de un sector (cambio proporcional) por canal
export function earn(s, d) {
  return s.el * d.dg * 0.02 - s.lev * d.dr * 0.025 + (s.nim || 0) * d.dr * 0.03 - (1 - s.pp) * d.dpi * 0.02 + s.oil * d.doil * 0.5 + (d.shock ? d.shock[s.k] || 0 : 0);
}
// Precio: P = F ÷ (r − g). Cambia F (utilidades) y r (0.2 × tasa + prima de riesgo cuando el crecimiento esperado cae)
export function stockPct(s, d) {
  const dE = Math.max(-0.95, earn(s, d));
  const dk = 0.2 * d.dr + 0.15 * Math.max(0, -d.dg);
  return ((1 + dE) * s.sp / Math.max(0.8, s.sp + dk) - 1) * 100;
}
export const okun = (g) => 4 - 0.5 * (g - 2);
export const okunInv = (u) => 2 - 2 * (u - 4);
export const reactRate = (pi) => Math.min(20, Math.max(2, 7 + 1.5 * (pi - 4)));
// Pago mensual de un crédito (monto, tasa anual %, años)
export function payment(P, rate, years) { const i = rate / 1200, n = years * 12; return i ? P * i / (1 - Math.pow(1 + i, -n)) : P / n; }

// Economía completa a partir de las palancas: { g, pi, r, oil, u?, ge? (crecimiento que ya descuenta la bolsa), shock? }
export function economy(st) {
  const g = st.g ?? BASE.g, pi = st.pi ?? BASE.pi, r = st.r ?? BASE.r, oil = st.oil ?? BASE.oil;
  const ge = st.ge ?? g;
  const d = { dg: ge - BASE.g, dpi: pi - BASE.pi, dr: r - BASE.r, doil: (oil - BASE.oil) / BASE.oil, shock: st.shock };
  const sec = SECTORS.map((s) => stockPct(s, d));
  const ern = SECTORS.map((s) => earn(s, d) * 100);
  const dyl = TENORS.map((b) => yieldMove(b.T, d.dr, d.dpi, g - BASE.g));
  const bonds = TENORS.map((b, i) => bondPct(b, dyl[i]));
  const eq = sec.reduce((a, b) => a + b, 0) / sec.length;
  const port = 0.6 * eq + 0.4 * bonds[2];
  const u = st.u ?? okun(g);
  return { g, pi, r, oil, u, sec, ern, bonds, yields: TENORS.map((b, i) => b.y0 + dyl[i]), eq, port, earnAvg: ern.reduce((a, b) => a + b, 0) / ern.length, real: r - pi };
}

// ---------- Ciclo económico (simulador y escenas): 0 recuperación · 1 expansión · 2 auge · 3 recesión (cíclico, 4 = 0) ----------
export const PHASES = [
  { k: 'rec', name: 'Recuperación', col: '#20B486', g: 1.2, pi: 3.0, r: 5.0, u: 5.5, oil: 65 },
  { k: 'exp', name: 'Expansión', col: '#2E9E7A', g: 3.2, pi: 3.6, r: 6.5, u: 3.6, oil: 78 },
  { k: 'auge', name: 'Auge', col: '#F2A33A', g: 1.8, pi: 5.5, r: 8.5, u: 3.3, oil: 95 },
  { k: 'rcs', name: 'Recesión', col: '#E8492F', g: -2.5, pi: 3.2, r: 6.0, u: 6.0, oil: 55 },
];
export function phaseAt(ph) {
  const x = ((ph % 4) + 4) % 4, i = Math.floor(x), k = x - i, a = PHASES[i], b = PHASES[(i + 1) % 4];
  const L = (p) => a[p] + (b[p] - a[p]) * k;
  return { g: L('g'), pi: L('pi'), r: L('r'), u: L('u'), oil: L('oil') };
}
export const phaseName = (ph) => PHASES[Math.round(((ph % 4) + 4) % 4) % 4].name;
// la bolsa mira hacia adelante: descuenta el crecimiento de ~un tercio de fase después
export const cycleEcon = (ph) => ({ ...phaseAt(ph), ge: phaseAt(ph + 0.35).g });
