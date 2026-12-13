// Números de La Espiga (Año 2, Módulo 4) y fórmulas de valuación que comparten escenas y simuladores.
// Todo se recalculó (ver REVIEW en content.js): DCF base = 893,817.
export const E = {
  sales: 1200000, cogs: 690000, opex: 280000, ebit: 230000, int: 25000, ni: 143500, dep: 45000, ebitda: 275000,
  ca: 428500, inv1: 120000, inv2: 140000, cl: 145000, assets: 988500, liab: 365000, equity: 623500,
  debt: 255000, cash: 158500, netDebt: 96500, ocf: 158500, capex: 105000, fcf0: 53500, tax: 0.3, shares: 10000,
};
// DCF de cinco años + valor terminal de Gordon. g, w y gp en %.
export function dcf(g = 6, w = 10, gp = 3, fcf0 = E.fcf0, n = 5) {
  const fcf = [], pv = [];
  let f = fcf0;
  for (let i = 1; i <= n; i++) { f *= 1 + g / 100; fcf.push(f); pv.push(f / Math.pow(1 + w / 100, i)); }
  const ok = w - gp > 0.05;
  const tv = ok ? (f * (1 + gp / 100)) / ((w - gp) / 100) : NaN, pvtv = ok ? tv / Math.pow(1 + w / 100, n) : NaN;
  const sum = pv.reduce((a, b) => a + b, 0);
  return { fcf, pv, sum, tv, pvtv, total: sum + pvtv, share: pvtv / (sum + pvtv), ok };
}
export const BASE = dcf();            // 893,817
export const PES = dcf(2), OPT = dcf(10); // 754,169 · 1,054,714
export const perShare = (v) => v / E.shares;
// CAPM y WACC (insumos ilustrativos que reproducen el 10 % del documento)
export const WE = E.equity / (E.equity + E.debt), WD = E.debt / (E.equity + E.debt); // 0.7097 · 0.2903
export const KD0 = (E.int / E.debt) * 100; // 9.8039 %
export function wacc(rf = 8, beta = 0.65, prem = 5, kd = KD0) {
  const ke = rf + beta * prem, kdt = kd * (1 - E.tax);
  return { ke, kdt, w: WE * ke + WD * kdt };
}
export const f0 = (n, d = 0) => n.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
export const m0 = (n) => '$' + f0(Math.round(n));
