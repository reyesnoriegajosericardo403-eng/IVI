// Escena de simulador: título, set 3D opcional, tablero y una parada por escenario de la narración.
import { open } from './common.js';
import { simHTML, wireSim, showSim } from './sim.js';

// o (escena): { pal, kick, html, sets, valu, beat(ctx, el, t, i), intro(ctx, el, t), beatDur, cls, look }
export function simSlide(ctx, t, S, sim, o = {}) {
  const html = simHTML(S.id, sim) + (o.html || '');
  const { el, tt } = open(ctx, t, { id: S.id, title: o.title || S.title.replace(/^Simulador · /, ''), kick: o.kick || 'Simulador · mueve las palancas', pal: o.pal, sets: o.sets || [], html, look: o.look || 'skipper', valu: o.valu, camFrom: o.camFrom, cls: 'simsc ' + (o.cls || '') });
  if (sim.ctrlNote) { const n = document.createElement('p'); n.className = 'sc-note'; n.textContent = sim.ctrlNote; el.querySelector('.sim-ctrl').appendChild(n); }
  const sm = wireSim(el, S.id, sim, ctx.sets);
  ctx.live(t + 0.9, () => sm.activate(0, true));
  const t2 = showSim(ctx, el, t + 1.0);
  if (o.intro) o.intro(ctx, el, t);
  ctx.valu.act(t + 2.2, 'point', 1.2);
  t = ctx.stop(Math.max(tt, t2 + 0.4, o.minFirst ? t + o.minFirst : 0));
  for (let i = 1; i < S.steps.length; i++) {
    const k = i;
    ctx.live(t + 0.02, () => sm.activate(k, true));
    if (o.beat) o.beat(ctx, el, t, i);
    else ctx.valu.act(t + 0.3, i % 2 ? 'nod' : 'point', 1.0);
    t = ctx.stop(t + (o.beatDur ?? 1.4));
  }
  return t;
}
