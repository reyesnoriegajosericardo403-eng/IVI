// Simuladores «Cómo impacta»: palancas (deslizadores, interruptores y botones de escenario) que viven fuera de la línea
// de tiempo. Cada clic de la narración lleva el simulador a un escenario (película) y el instructor lo puede mover a
// mano. Las escenas con ciudad usan un tablero fijo: 4 fichas (las mismas del dominó) + acciones por sector + bonos.
import gsap from 'gsap';
import { icon, fmt } from '../ui.js';
import { SECTORS } from '../sectors.js';
import { TENORS, economy, payment, BASE } from '../model.js';
import { DOM_NODES } from '../content.js';

export const SIMS = {};
const sgn = (v, d = 1) => (v > 0.04 ? '+' : v < -0.04 ? '−' : '') + Math.abs(v).toFixed(d);
export const pct = (v, d = 1) => sgn(v, d) + ' %';
export const money = (v) => '$' + Math.round(v).toLocaleString('es-MX');

// ---------- HTML ----------
// o: { controls: [{ k, label, min, max, step, unit, dec, fmt(v) }], toggles: [{ k, label }], buttons: [{ label, st }], kind: 'city'|'custom', custom, ctrlStyle }
export function simHTML(id, o) {
  const ctrls = (o.controls || []).map((c) => `<label class="sl" data-k="${c.k}"><span class="sl-k">${c.label}</span><b class="sl-v"></b>
      <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" aria-label="${c.label}"><span class="sl-mm"><i>${c.minL ?? c.min}</i><i>${c.maxL ?? c.max}</i></span></label>`).join('');
  const tgs = (o.toggles || []).map((g) => `<button class="tg" data-tg="${g.k}" aria-pressed="false"><i></i><span>${g.label}</span></button>`).join('');
  const btns = (o.buttons || []).map((b, i) => `<button class="sp" data-ps="${i}">${b.ic ? icon(b.ic, 22, 2) : ''}<span>${b.label}</span></button>`).join('');
  const ctrl = `<div class="sim-ctrl glass" data-hot style="${o.ctrlStyle || ''}"><div class="sc-row">${ctrls}${tgs ? `<div class="tgs">${tgs}</div>` : ''}</div>
      <div class="sc-btns">${btns}<button class="sp ghost" data-reset>${icon('swap', 20, 2)}<span>Restablecer</span></button></div></div>`;
  if (o.kind !== 'city') return `<div class="sim sim-custom" id="sim-${id}">${ctrl}${o.custom || ''}</div>`;
  const kpis = `<div class="sim-kpis">${DOM_NODES.map((n) => `<div class="kpi glass" data-n="${n.k}" style="--nc:${n.col}"><span class="ki">${icon(n.ic, 26, 2)}</span><div class="kt"><small>${n.name}</small><b class="kv">—</b><em class="kc"></em></div></div>`).join('')}</div>`;
  const rows = (list, cls) => list.map((r) => `<div class="br ${cls}" style="--bc:${r.col}"><span class="bk"><i></i>${r.short}</span><span class="bt"><s></s><u></u></span><b class="bv">0.0 %</b></div>`).join('');
  const panel = `<div class="sim-panel glass" data-hot><div class="swrap"><i class="hl"></i><h5>${icon('chart', 24, 2)} Acciones por sector <small>precio</small></h5>${rows(SECTORS, 'sec')}</div>
      <div class="bwrap"><i class="hl"></i><h5 class="h-b">${icon('doc', 24, 2)} Bonos <small>precio</small></h5>${rows(TENORS, 'bond')}</div><p class="sim-note">Modelo ilustrativo · todo lo demás igual</p></div>`;
  return `<div class="sim sim-city" id="sim-${id}">${kpis}${panel}${ctrl}</div>`;
}

// ---------- Vista de ciudad a partir de la economía ----------
export function cityView(e, fin) {
  const best = e.sec.indexOf(Math.max(...e.sec)), worst = e.sec.indexOf(Math.min(...e.sec));
  const kpi = {
    soc: { v: e.u.toFixed(1) + ' %', c: `Desempleo: ${Math.round(e.u)} de cada 100 que buscan trabajo no lo encuentran`, tone: e.u > BASE.u + 0.3 ? 'dn' : e.u < BASE.u - 0.3 ? 'up' : '' },
    emp: { v: pct(e.earnAvg), c: `Utilidades promedio · más: ${SECTORS[best].short} ${pct(e.sec[best], 0)} · menos: ${SECTORS[worst].short} ${pct(e.sec[worst], 0)}`, tone: e.earnAvg > 0.5 ? 'up' : e.earnAvg < -0.5 ? 'dn' : '' },
    port: { v: pct(e.port), c: `Portafolio 60/40 · acciones ${pct(e.eq)} · bonos 10 años ${pct(e.bonds[2])}`, tone: e.port > 0.3 ? 'up' : e.port < -0.3 ? 'dn' : '' },
    fin: finKpi(fin, e),
  };
  return {
    sec: e.sec, bonds: e.bonds, kpi,
    city: { h: e.sec.map((v) => 1 + v / 100 * 1.8), act: Math.max(0.12, Math.min(1.1, 0.65 + 0.11 * (e.g - 2))), ind: Math.max(0.1, Math.min(1.1, 0.62 + 0.12 * (e.g - 2))), oil: Math.max(0, Math.min(1, (e.oil - 30) / 110)) },
    bank: `tasa ${e.r.toFixed(2)} %`, oilTxt: `US$${Math.round(e.oil)}`, facTxt: `PIB ${pct(e.g)}`, homeTxt: e.kpi_home || '',
    e,
  };
}
function finKpi(kind, e) {
  if (kind === 'salary') { const v = 20000 / (1 + e.pi / 100); return { v: money(v), c: `Lo que compra tu sueldo de $20,000 dentro de un año (inflación ${e.pi.toFixed(1)} %) · tasa real de CETES ${pct(e.real)}`, tone: e.pi > 4.5 ? 'dn' : e.pi < 3.5 ? 'up' : '' }; }
  if (kind === 'credit') { const rate = e.r + 4, v = payment(1e6, rate, 20); return { v: money(v) + '/mes', c: `Crédito de $1,000,000 a 20 años al ${rate.toFixed(1)} % · tus CETES: ${money(e.r * 1000)} al año por cada $100,000`, tone: e.r > 7.3 ? 'dn' : e.r < 6.7 ? 'up' : '' }; }
  if (kind === 'gas') { const v = 24 + 0.08 * (e.oil - 75); return { v: '$' + v.toFixed(2) + '/L', c: `Litro de gasolina (ilustrativo) · inflación ${e.pi.toFixed(1)} % · CETES real ${pct(e.real)}`, tone: e.oil > 80 ? 'dn' : e.oil < 70 ? 'up' : '' }; }
  if (kind === 'job') { const r = e.u < 4.5 ? 'bajo' : e.u < 6 ? 'medio' : 'alto'; return { v: 'Riesgo ' + r, c: e.u < 3.6 ? 'Las empresas compiten por personal: más aumentos, pero presión de inflación' : `Con desempleo de ${e.u.toFixed(1)} %, cada vacante tiene más competencia`, tone: r === 'bajo' ? 'up' : r === 'alto' ? 'dn' : '' }; }
  if (kind === 'divers') { const k = e.focus ?? 4; return { v: pct(e.sec[k]), c: `Si tuvieras todo en ${SECTORS[k].short} · diversificado en los 10 sectores: ${pct(e.eq)}`, tone: e.sec[k] < -1 ? 'dn' : '' }; }
  return { v: pct(e.real), c: `Tasa real de tus CETES · $100,000 ganan ${money(e.r * 1000)} al año y la inflación se lleva ${money(e.pi * 1000)}`, tone: e.real < 2.5 ? 'dn' : e.real > 3.5 ? 'up' : '' };
}

// ---------- Conexión y estado ----------
// o: { state0, controls, toggles, buttons, steps: [estado|null por paso], compute(st) → vista, render?(el, vista, st), city: true|false, fin }
export function wireSim(root, id, o, sets) {
  const box = root.querySelector('#sim-' + id); if (!box) return null;
  const st = { ...o.state0 }, city = sets && sets.city;
  const sim = { id, st, o, active: false, view: null, tw: null };
  const C = Object.fromEntries((o.controls || []).map((c) => [c.k, c]));
  const ins = [...box.querySelectorAll('.sl')].map((l) => ({ k: l.dataset.k, l, inp: l.querySelector('input'), v: l.querySelector('.sl-v') }));
  const tgs = [...box.querySelectorAll('[data-tg]')];
  const rowsS = [...box.querySelectorAll('.br.sec')], rowsB = [...box.querySelectorAll('.br.bond')];
  const kpis = Object.fromEntries([...box.querySelectorAll('.kpi')].map((k) => [k.dataset.n, k]));
  const fmtC = (c, v) => (c.fmt ? c.fmt(v) : (+v).toFixed(c.dec ?? 1) + (c.unit ?? ''));
  function syncCtrls() {
    for (const I of ins) { const c = C[I.k], v = st[I.k]; if (document.activeElement !== I.inp) I.inp.value = v; I.v.textContent = fmtC(c, v); I.l.style.setProperty('--p', ((v - c.min) / (c.max - c.min) * 100).toFixed(1) + '%'); }
    for (const b of tgs) { const on = !!st[b.dataset.tg]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
  }
  function bar(row, v, scale) {
    const w = Math.min(50, Math.abs(v) / scale * 50);
    const s = row.querySelector('s'); s.style.left = (v >= 0 ? 50 : 50 - w) + '%'; s.style.width = w + '%';
    row.classList.toggle('up', v > 0.05); row.classList.toggle('dn', v < -0.05);
    row.querySelector('.bv').textContent = pct(v);
  }
  sim.update = () => {
    syncCtrls();
    const view = (sim.view = o.compute(st));
    if (view.sec) { const sc = Math.max(20, ...view.sec.map(Math.abs), ...view.bonds.map(Math.abs)); view.sec.forEach((v, i) => bar(rowsS[i], v, sc)); view.bonds.forEach((v, i) => bar(rowsB[i], v, sc)); }
    if (view.kpi) for (const [k, K] of Object.entries(view.kpi)) { const el = kpis[k]; if (!el) continue; el.querySelector('.kv').textContent = K.v; el.querySelector('.kc').textContent = K.c; el.classList.toggle('up', K.tone === 'up'); el.classList.toggle('dn', K.tone === 'dn'); }
    if (o.render) o.render(box, view, st);
    if (sim.active) push();
  };
  function push() {
    if (!city || !city.drive) return;
    const v = sim.view;
    if (v && v.city) {
      city.drive.on = 1; Object.assign(city.drive, v.city);
      if (city.tags) city.tags.forEach((t, i) => { const b = t.querySelector('.sec-v'); b.textContent = pct(v.sec[i], 0); t.classList.toggle('up', v.sec[i] > 0.5); t.classList.toggle('dn', v.sec[i] < -0.5); });
      if (city.bankTag) city.bankTag.querySelector('.sec-v').textContent = v.bank;
      if (city.oilTag) city.oilTag.querySelector('.sec-v').textContent = v.oilTxt;
      if (city.facTag) city.facTag.querySelector('.sec-v').textContent = v.facTxt;
    } else city.drive.on = 0;
  }
  sim.tween = (target, d = 1.3) => {
    if (sim.tw) sim.tw.kill();
    const num = {}, inst = {};
    for (const [k, v] of Object.entries(target || {})) ((o.toggles || []).some((g) => g.k === k) || typeof v !== 'number' || (o.instant || []).includes(k) ? inst : num)[k] = v;
    Object.assign(st, inst);
    sim.tw = Object.keys(num).length ? gsap.to(st, { ...num, duration: d, ease: 'power2.inOut', onUpdate: sim.update, onComplete: () => { sim.tw = null; if (o.normalize) o.normalize(st); sim.update(); } }) : null;
    sim.update();
  };
  // force = viene de la línea de tiempo al avanzar; sin force (al llegar) no repite un escenario ya aplicado
  // escenario acumulado hasta el paso k (para llegar saltando o retrocediendo)
  const cumulative = (k) => { const tmp = { ...o.state0 }; for (let i = 0; i <= k; i++) { let p = (o.steps || [])[i]; if (typeof p === 'function') p = p(tmp); if (p) Object.assign(tmp, p); } return tmp; };
  sim.activate = (step, force) => {
    const again = sim.active && sim.lastStep === step && !force;
    const seq = sim.active && sim.lastStep === step - 1;
    sim.active = true;
    if (again) { sim.update(); return; }
    sim.lastStep = step;
    if (city && city.drive) city.drive.on = o.city === false ? 0 : 1;
    let p = (o.steps || [])[step];
    if (!seq) p = cumulative(step);
    else if (typeof p === 'function') p = p(st);
    if (p) sim.tween(p, o.stepDur ?? 1.6); else sim.update();
  };
  sim.deactivate = () => { sim.active = false; sim.lastStep = -1; if (sim.tw) { sim.tw.kill(); sim.tw = null; } };
  // eventos (no avanzan: todo vive dentro de [data-hot])
  for (const I of ins) {
    I.inp.addEventListener('input', () => { if (sim.tw) { sim.tw.kill(); sim.tw = null; } st[I.k] = +I.inp.value; sim.update(); });
    I.inp.addEventListener('keydown', (e) => e.stopPropagation());
  }
  for (const b of tgs) b.addEventListener('click', () => { st[b.dataset.tg] = st[b.dataset.tg] ? 0 : 1; sim.update(); });
  box.querySelectorAll('[data-ps]').forEach((b) => b.addEventListener('click', () => { const p = o.buttons[+b.dataset.ps].st; sim.tween(typeof p === 'function' ? p(st) : p); }));
  const rs = box.querySelector('[data-reset]'); if (rs) rs.addEventListener('click', () => sim.tween(o.state0));
  sim.update();
  SIMS[id] = sim;
  return sim;
}

// Simulador de ciudad: palancas → economía → vista
export function citySim(o) {
  return { ...o, kind: 'city', compute: (st) => { const e = economy(o.econ(st)); if (o.decorate) o.decorate(e, st); return cityView(e, o.fin); } };
}
// Animación de entrada del tablero en la línea de tiempo
export function showSim(ctx, el, t) {
  const kp = [...el.querySelectorAll('.kpi')], pn = el.querySelector('.sim-panel'), cr = el.querySelector('.sim-ctrl');
  if (kp.length) ctx.show(kp, t, { x: -30, y: 0, st: 0.12, d: 0.6 });
  if (pn) { ctx.show(pn, t + 0.2, { x: 40, y: 0, d: 0.7 }); ctx.show([...pn.querySelectorAll('.br')], t + 0.5, { x: 16, y: 0, st: 0.04, d: 0.4 }); }
  if (cr) ctx.show(cr, t + 0.35, { y: 30, d: 0.7 });
  return t + 1.3;
}
export { fmt };
