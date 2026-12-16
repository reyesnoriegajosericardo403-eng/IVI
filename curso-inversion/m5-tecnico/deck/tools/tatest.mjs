// Prueba de cifras: fórmulas contra los ejemplos del documento y condiciones del caso aplicado en la serie TRIGAL.
// node tools/tatest.mjs            → revisa todo
// node tools/tatest.mjs --tune N   → busca semillas de TRIGAL que cumplan las seis señales (0..N)
import { sma, ema, emaK, rsiParts, rsiFromRS, macd, bollinger, obv, vwap, heikin, renko, aggregate, fibLevels, candleKind, risk, recover } from '../src/ta.js';
import { makeSeries, TRIGAL_SPEC, IDX, SERIES } from '../src/data.js';

let bad = 0;
const ok = (cond, msg) => { console.log((cond ? '  ok  ' : '  MAL ') + msg); if (!cond) bad++; };
const near = (a, b, e = 0.01) => Math.abs(a - b) <= e;

function checkCase(S, quiet) {
  const c = S.c, h = IDX.hammer;
  const e50 = ema(c, 50), e200 = ema(c, 200), R = rsiParts(c, 14), M = macd(c), v10 = S.v.slice(h - 10, h).reduce((a, b) => a + b, 0) / 10;
  let above = 0; for (let i = h; i > h - 60; i--) if (e50[i] > e200[i]) above++;
  let gc = -1; for (let i = 201; i < IDX.start + 10; i++) if (e50[i - 1] <= e200[i - 1] && e50[i] > e200[i]) gc = i;
  const k = candleKind(S.o[h], S.h[h], S.l[h], S.c[h]);
  // pruebas del soporte en 100 (mínimos entre 99 y 101.6) después del rompimiento
  const tests = []; for (let i = IDX.breakout + 5; i < h; i++) { if (S.l[i] < 101.6 && S.l[i] > 98.6 && S.l[i] <= Math.min(...S.l.slice(i - 3, i + 4))) tests.push(i); }
  const r = {
    rsi: R.rsi[h], above, gc, kind: k.k, hist: M.hist[h], histPrev: M.hist[h - 1], volX: S.v[h] / v10, close: c[h], tests: tests.length,
    rsiMin: Math.min(...R.rsi.slice(60, 160).filter((x) => x !== null)), rsiMax: Math.max(...R.rsi.slice(IDX.start, h).filter((x) => x !== null)),
    after: Math.max(...c.slice(h, h + 30)),
  };
  r.pass = r.rsi > 33.5 && r.rsi < 34.5 && above === 60 && gc > 205 && gc < 250 && k.k === 'hammer' && r.hist < 0 && r.hist > r.histPrev && r.volX >= 1.5 && r.tests >= 2 && r.rsiMin < 30 && r.rsiMax > 70 && r.after >= 112;
  if (!quiet) console.log(r);
  return r;
}

const tune = process.argv.indexOf('--tune');
if (tune > 0) {
  const N = +process.argv[tune + 1] || 300;
  const hits = [];
  for (let s = 0; s <= N; s++) { const r = checkCase(makeSeries({ ...TRIGAL_SPEC, seed: s }), true); if (r.pass) hits.push([s, r.rsi.toFixed(2), r.gc, r.volX.toFixed(2)]); }
  console.log('semillas que cumplen:', hits.slice(0, 20));
  process.exit(0);
}

console.log('Ejemplos del documento');
ok(near(rsiFromRS(1.2 / 0.6), 66.67), 'RSI con RS = 2 → 66.7');
ok(near(105.40 - 103.10, 2.30), 'MACD 105.40 − 103.10 = 2.30');
ok(near(50 + 2 * 1.5, 53) && near(50 - 2 * 1.5, 47), 'Bollinger 50 ± 2 × 1.5 = 53 / 47');
const rk = risk({ cap: 100000, pct: 1, entry: 100, stop: 96, target: 112 });
ok(near(rk.ratio, 3) && rk.shares === 250 && rk.pos === 25000 && near(rk.breakeven, 25), 'riesgo 100/96/112 → 1:3, 250 acciones, posición 25,000, aciertos mínimos 25 %');
ok(near(recover(0.1) * 100, 11.11) && near(recover(0.5) * 100, 100), 'pérdida −10 % → +11.1 %; −50 % → +100 %');
ok((109 - 100) * 250 === 2250, 'diario: cerrada en 109 → +2,250');
ok(near(1.15 / 1.05, 1.0952, 0.0001), 'fuerza relativa 1.15 ÷ 1.05 = 1.095');
ok(near(emaK(50), 0.0392, 0.0001) && near(emaK(200), 0.00995, 0.00001) && near(emaK(12), 0.1538, 0.0001), 'k = 2 ÷ (N + 1): 50 → 0.0392 · 200 → 0.00995 · 12 → 0.1538');
// precisión del RSI: 8 subidas de 1.2 y 6 bajadas de 0.6 en 14 días
{ const au = (8 * 1.2) / 14, ad = (6 * 0.6) / 14; ok(near(au / ad, 2.667, 0.001) && near(rsiFromRS(au / ad), 72.73, 0.01), 'RSI de Wilder con 8 subidas de 1.2 y 6 bajadas de 0.6 → RS 2.67, RSI 72.7'); }
const F = fibLevels(80, 120);
ok(F.map((x) => +x.p.toFixed(2)).join(',') === '120,110.56,104.72,100,95.28,88.56,80', 'Fibonacci 80 → 120: 110.56 · 104.72 · 100 · 95.28 · 88.56');
ok(near(89 / 144, 0.618, 0.001) && near(34 / 89, 0.382, 0.001) && near(21 / 89, 0.236, 0.001) && near(Math.sqrt(0.618), 0.786, 0.001), 'cocientes de Fibonacci 0.618 · 0.382 · 0.236 · √0.618 = 0.786');

console.log('Indicadores (identidades)');
{ const x = [1, 2, 3, 4, 5, 6]; const s = sma(x, 3); ok(s[2] === 2 && s[5] === 5, 'SMA 3'); const e = ema(x, 3); ok(e[2] === 2 && near(e[3], 3), 'EMA arranca con la SMA y sigue k·P + (1 − k)·EMA'); }
{ const b = bollinger([1, 2, 3, 4, 5], 5, 2); ok(near(b.sd[4], Math.sqrt(2)) && near(b.up[4], 3 + 2 * Math.sqrt(2)), 'σ poblacional de 1..5 = √2'); }
{ const o = obv([10, 11, 11, 10], [5, 7, 9, 4]); ok(o.join(',') === '0,7,7,3', 'OBV suma corrida'); }
{ const v = vwap([2, 4], [0, 2], [1, 3], [1, 3]); ok(near(v[1], (1 * 1 + 3 * 3) / 4), 'VWAP = Σ(precio típico × volumen) ÷ Σ volumen'); }
{ const a = aggregate({ o: [1, 2, 3, 4, 5], h: [2, 5, 4, 6, 6], l: [0.5, 1, 2, 3, 4], c: [2, 3, 4, 5, 5.5], v: [1, 1, 1, 1, 1] }, 5)[0]; ok(a.o === 1 && a.h === 6 && a.l === 0.5 && a.c === 5.5 && a.v === 5, 'vela semanal = A primera, Máx, Mín, C última'); }
{ const k = renko([100, 101, 102.1, 104.2, 101.9, 99.9], 2); ok(k.length >= 2, 'Renko arma ladrillos'); }
{ const ha = heikin([10], [12], [9], [11]); ok(near(ha.c[0], 10.5) && near(ha.o[0], 10.5), 'Heikin-Ashi C = (A + Máx + Mín + C) ÷ 4'); }
ok(candleKind(100.45, 101.05, 97.62, 100.92).k === 'hammer', 'la vela del caso es martillo');
ok(candleKind(100, 101, 99, 100.05).k === 'doji', 'doji');
ok(candleKind(100, 103.5, 99.85, 100.6).k === 'star', 'estrella fugaz');

console.log('Caso aplicado en TRIGAL');
const r = checkCase(makeSeries(TRIGAL_SPEC));
ok(r.pass, 'las seis señales coinciden en el martillo (RSI ≈ 34, EMA 50 > EMA 200, soporte probado, histograma que se encoge, volumen alto)');
console.log('Afirmaciones de las escenas sobre las series cortas');
{
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const sr = SERIES.sr, vx = sr.v[59] / avg(sr.v.slice(39, 59));
  ok(vx > 2 && vx < 2.5, `sr: volumen del rompimiento ×${vx.toFixed(2)} (más del doble del promedio de 20 días)`);
  ok(Math.max(...sr.c.slice(0, 56)) < 106.5 && Math.min(...sr.c.slice(0, 56)) > 93.5, 'sr: cierres dentro del rango 94–106 antes del rompimiento');
  ok(Math.min(...sr.c.slice(62)) > 105.5, 'sr: después del rompimiento los cierres respetan el antiguo techo (106) como piso');
  const d = SERIES.div, rd = rsiParts(d.c, 14).rsi;
  const pk = (a, b) => { let i0 = a; for (let i = a; i < b; i++) if (d.c[i] > d.c[i0]) i0 = i; return i0; };
  const i1 = pk(20, 32), i2 = pk(44, 56), r1 = Math.max(...rd.slice(20, 32)), r2 = Math.max(...rd.slice(44, 56));
  ok(d.c[i2] > d.c[i1] && r2 < r1 - 10, `div: máximo de precio más alto (${d.c[i1]} → ${d.c[i2]}) con RSI más bajo (${r1.toFixed(1)} → ${r2.toFixed(1)})`);
  ok(d.h[53] > d.h[27] && rd[53] < rd[27] - 10, `div (lo que muestra la lámina, velas 27 y 53): máximos ${d.h[27].toFixed(2)} → ${d.h[53].toFixed(2)} · RSI ${rd[27].toFixed(1)} → ${rd[53].toFixed(1)}`);
  const sq = SERIES.sq, bw = bollinger(sq.c, 20, 2).width, wMin = Math.min(...bw.slice(44, 62)), wMax = Math.max(...bw.slice(66, 90)), wPre = Math.max(...bw.slice(19, 40));
  ok(wMin < wPre / 3 && wMax > wMin * 8, `sq: ancho de banda ${(wPre * 100).toFixed(1)} % → ${(wMin * 100).toFixed(1)} % (squeeze) → ${(wMax * 100).toFixed(1)} %`);
  const ac = SERIES.acc, oa = obv(ac.c, ac.v), cr = [Math.min(...ac.c.slice(0, 57)), Math.max(...ac.c.slice(0, 57))];
  ok(cr[1] - cr[0] < 6 && oa[56] > oa[8] * 1.8, `acc: precio de lado (${cr[0]}–${cr[1]}) mientras el OBV pasa de ${oa[8].toLocaleString('es-MX')} a ${oa[56].toLocaleString('es-MX')}`);
}
console.log('Series cortas'); for (const [k, s] of Object.entries(SERIES)) console.log('  ', k, s.n, 'velas', Math.min(...s.l).toFixed(1), '→', Math.max(...s.h).toFixed(1));
console.log(bad ? `\n${bad} revisión(es) con problema` : '\ntodo en orden');
process.exit(bad ? 1 : 0);
