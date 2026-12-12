// Escena de simulador: título, ciudad (o vista propia), tablero y una parada por escenario de la narración.
import { open, cam, setS } from './common.js';
import { CITY_CAM, CITY0 } from '../world/city.js';
import { simHTML, wireSim, showSim, citySim } from './sim.js';
export { citySim };

// o (escena): { pal, kick, html, cam, valu, beat(ctx, el, t, i), intro(ctx, el, t) }
export function simSlide(ctx, t, S, sim, o = {}) {
  const isCity = sim.kind === 'city';
  const html = simHTML(S.id, sim) + (sim.ctrlNote ? '' : '') + (o.html || '');
  const { el, tt } = open(ctx, t, { id: S.id, title: o.title || S.title.replace(/^Cómo impacta · /, ''), kick: o.kick || 'Cómo impacta · simulador', pal: o.pal, sets: isCity ? ['city'] : (o.sets || []), html, look: 'analyst', valu: o.valu, cls: 'simsc ' + (o.cls || '') });
  if (sim.ctrlNote) { const n = document.createElement('p'); n.className = 'sc-note'; n.textContent = sim.ctrlNote; el.querySelector('.sim-ctrl').appendChild(n); }
  if (isCity) {
    setS(ctx, 'city', t, { ...CITY0, lt: 1, l_bank: 1, l_fac: 1, l_oil: o.oil ? 1 : 0 }, 0.9);
    cam(ctx, 'city', t + 0.2, { ...CITY_CAM.sim, ...(o.cam || {}) }, 1.8);
  }
  const sm = wireSim(el, S.id, sim, ctx.sets);
  ctx.live(t + 0.9, () => sm.activate(0, true));
  const t2 = showSim(ctx, el, t + 1.0);
  if (o.intro) o.intro(ctx, el, t);
  ctx.valu.act(t + 2.2, 'point', 1.2);
  t = ctx.stop(Math.max(tt, t2 + 0.4));
  for (let i = 1; i < S.steps.length; i++) {
    const k = i;
    ctx.live(t + 0.02, () => sm.activate(k, true));
    if (o.beat) o.beat(ctx, el, t, i);
    else ctx.valu.act(t + 0.3, i % 2 ? 'nod' : 'point', 1.0);
    t = ctx.stop(t + (o.beatDur ?? 1.4));
  }
  return t;
}
