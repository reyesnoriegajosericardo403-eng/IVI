// Simuladores «Cómo impacta»: palancas (deslizadores, interruptores y botones de escenario) que viven fuera de la línea
// de tiempo. Cada clic de la narración lleva el simulador a un escenario (película) y el instructor lo puede mover a
// mano. o.drive(vista, st) mueve un set 3D (foso del castillo, pilas del río del tiempo) mientras el simulador está activo.
import gsap from 'gsap';
import { icon, fmt } from '../ui.js';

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
  const ctrl = `<div class="sim-ctrl glass ${o.ctrlCls || ''}" data-hot style="${o.ctrlStyle || ''}"><div class="sc-row">${ctrls}${tgs ? `<div class="tgs">${tgs}</div>` : ''}</div>
      <div class="sc-btns">${btns}<button class="sp ghost" data-reset>${icon('swap', 20, 2)}<span>Restablecer</span></button></div></div>`;
  return `<div class="sim sim-custom" id="sim-${id}">${ctrl}${o.custom || ''}</div>`;
}

// ---------- Conexión y estado ----------
// o: { state0, controls, toggles, buttons, steps: [estado|null por paso], compute(st) → vista, render?(el, vista, st), city: true|false, fin }
export function wireSim(root, id, o, sets) {
  const box = root.querySelector('#sim-' + id); if (!box) return null;
  const st = { ...o.state0 };
  const sim = { id, st, o, active: false, view: null, tw: null };
  const C = Object.fromEntries((o.controls || []).map((c) => [c.k, c]));
  const ins = [...box.querySelectorAll('.sl')].map((l) => ({ k: l.dataset.k, l, inp: l.querySelector('input'), v: l.querySelector('.sl-v') }));
  const tgs = [...box.querySelectorAll('[data-tg]')];
  const fmtC = (c, v) => (c.fmt ? c.fmt(v) : (+v).toFixed(c.dec ?? 1) + (c.unit ?? ''));
  function syncCtrls() {
    for (const I of ins) { const c = C[I.k], v = st[I.k]; if (document.activeElement !== I.inp) I.inp.value = v; I.v.textContent = fmtC(c, v); I.l.style.setProperty('--p', ((v - c.min) / (c.max - c.min) * 100).toFixed(1) + '%'); }
    for (const b of tgs) { const on = !!st[b.dataset.tg]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
  }
  sim.update = () => {
    syncCtrls();
    const view = (sim.view = o.compute(st));
    if (o.render) o.render(box, view, st);
    if (sim.active && o.drive) o.drive(view, st);
  };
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
    let p = (o.steps || [])[step];
    if (!seq) p = cumulative(step);
    else if (typeof p === 'function') p = p(st);
    if (p) sim.tween(p, o.stepDur ?? 1.6); else sim.update();
  };
  sim.deactivate = () => { sim.active = false; sim.lastStep = -1; if (sim.tw) { sim.tw.kill(); sim.tw = null; } if (o.release) o.release(); };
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

// Animación de entrada del tablero en la línea de tiempo
export function showSim(ctx, el, t) {
  const cr = el.querySelector('.sim-ctrl');
  if (cr) ctx.show(cr, t + 0.35, { y: 30, d: 0.7 });
  return t + 1.3;
}
export { fmt };
