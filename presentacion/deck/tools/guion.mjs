// Genera presentacion/guion.md desde src/content.js
import { writeFileSync } from 'node:fs';
import { SLIDES, TEAM } from '../src/content.js';
const words = (s) => s.split(/\s+/).filter(Boolean).length;
let md = '# Guion — Tonalli: de Michoacán a San Petersburgo\n\n';
md += 'Generado desde `deck/src/content.js` (no editar a mano). Ritmo de referencia: 120 palabras por minuto (ritmo de exposición con pausas).\n\n';
md += '| # | Diapositiva | Expositor | Clics | Palabras | Tiempo al hablar |\n|---|---|---|---|---|---|\n';
let total = 0, totW = 0; const per = {};
for (const s of SLIDES) {
  const w = s.steps.reduce((a, b) => a + words(b), 0); const t = Math.round(w / 120 * 60);
  total += t; totW += w; per[s.who] = (per[s.who] || 0) + t;
  md += `| ${s.n} | ${s.title} | ${TEAM[s.who].name.split(' ')[0]} | ${s.steps.length - 1} | ${w} | ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} |\n`;
}
md += `\n**Total:** ${totW} palabras, ≈ ${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')} de voz, más unos 60 s de animación sin voz en los relevos → 13:30–14:30.\n\n`;
md += Object.entries(per).map(([k, t]) => `- ${TEAM[k].name}: ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`).join('\n') + '\n\n---\n';
for (const s of SLIDES) {
  md += `\n## ${s.n}. ${s.title} — ${TEAM[s.who].name}\n\n`;
  s.steps.forEach((p, i) => { md += `${i === 0 ? '**Al llegar:**' : `**Clic ${i}:**`} ${p}\n\n`; });
}
writeFileSync(new URL('../../guion.md', import.meta.url), md);
console.log('palabras', totW, 'segundos', total, per);
