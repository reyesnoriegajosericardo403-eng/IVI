// Escena genérica (respaldo mientras una escena no tiene módulo propio).
import { ml } from '../ui.js';
export function generic(ctx, t, S) {
  const el = ctx.scene(S.id, 'light');
  el.innerHTML = `<div class="title-bar"><h2 class="h2 t-display">${ml(S.title)}</h2></div>`;
  ctx.enter(el, t);
  let tt = ctx.reveal(el, t + 0.3);
  ctx.stop(tt + 0.2);
  for (let i = 1; i < S.steps.length; i++) ctx.stop(tt + 0.2 + i);
  return tt + 0.2 + S.steps.length - 1;
}
