// Genera el guion del presentador (Markdown) y el PDF de guion + estudio a partir de content.js.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { SLIDES, CHAPTERS, STUDY, REVIEW, REFERENCES } from '../src/content.js';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, '..', 'documentos');
const WPM = 120, ANIM = 2.5; // palabras por minuto · segundos de animación por clic
const words = (s) => s.trim().split(/\s+/).length;
const secs = (S) => S.steps.reduce((a, s) => a + (words(s) / WPM) * 60 + ANIM, 0);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const total = SLIDES.reduce((a, S) => a + secs(S), 0);
const nClicks = SLIDES.reduce((a, S) => a + S.steps.length, 0);
const label = (i) => (i === 0 ? 'Al llegar' : `Clic ${i}`);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------- Markdown ----------
let md = `# Guion del presentador — InValue · Módulo 1 · Introducción al mercado de valores\n\n`;
md += `Duración estimada de la narración: **${mmss(total)} min** (a ${WPM} palabras por minuto, más ~${ANIM} s de animación por clic). Sin contar participaciones ni dinámicas.\n\n`;
md += `${SLIDES.length} escenas · ${nClicks} paradas (cada clic es una parada). La presentación avanza con clic, flecha derecha o espacio.\n\n`;
md += `## Correspondencia con la presentación original\n\n| Escena | Título | Láminas originales | Clics | Tiempo |\n|---|---|---|---|---|\n`;
const srcTxt = (S) => (S.src.length ? S.src.join(', ') : 'dinámica');
SLIDES.forEach((S, i) => { md += `| ${i + 1} | ${S.title} | ${srcTxt(S)} | ${S.steps.length} | ${mmss(secs(S))} |\n`; });
md += `\n## Guion por escena\n`;
let ch = -1;
SLIDES.forEach((S, i) => {
  if (S.ch !== ch) { ch = S.ch; md += `\n### ${CHAPTERS[ch].name}\n`; }
  md += `\n#### ${i + 1}. ${S.title}  _(${S.src.length ? 'láminas ' + S.src.join(', ') : 'dinámica en vivo'} · ${mmss(secs(S))})_\n\n`;
  S.steps.forEach((s, k) => { md += `- **${label(k)}:** ${s}\n`; });
});
md += `\n## Datos para revisar antes de la clase\n\n` + REVIEW.map((r) => `- [ ] ${r}`).join('\n') + '\n';
md += `\n## Referencias\n\n` + REFERENCES.map((r) => `- ${r}`).join('\n') + '\n';
writeFileSync(join(DOCS, 'guion.md'), md);

// ---------- HTML para PDF ----------
const font = (f) => `data:font/woff2;base64,${readFileSync(join(ROOT, 'dist', 'fonts', f)).toString('base64')}`;
const terms = [], qa = [];
SLIDES.forEach((S) => { const st = STUDY[S.id]; if (!st) return; (st.terms || []).forEach((t) => terms.push(t)); (st.qa || []).forEach((q) => qa.push(q)); });
terms.sort((a, b) => a[0].localeCompare(b[0], 'es'));
let html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(${font('fraunces.woff2')})}@font-face{font-family:O;src:url(${font('opensans.woff2')});font-weight:300 800}@font-face{font-family:C;src:url(${font('comfortaa.woff2')});font-weight:300 700}
@page{size:A4;margin:16mm 15mm 18mm}
body{font:10.5pt/1.5 O,sans-serif;color:#1b2430}
h1{font:700 26pt/1.1 C,sans-serif;color:#0A2B42;margin:0 0 6pt}
h2{font:600 17pt/1.2 F,serif;color:#8E3F3F;margin:20pt 0 8pt;break-after:avoid}
h3{font:700 10pt/1 O;letter-spacing:.12em;text-transform:uppercase;color:#3889B6;margin:18pt 0 6pt;break-after:avoid}
.sc{break-inside:avoid;margin:0 0 10pt;padding:8pt 10pt;border-left:3px solid #1E9FB0;background:#f6f9fb;border-radius:0 6pt 6pt 0}
.sc h4{font:700 11.5pt/1.2 O;margin:0 0 4pt;color:#0A2B42}.sc h4 small{font-weight:600;color:#7d8a96;font-size:8.5pt}
.st{display:grid;grid-template-columns:58pt 1fr;gap:6pt;margin:3pt 0}.st b{color:#23678F;font-size:9pt}
table{border-collapse:collapse;width:100%;font-size:9pt}td,th{border-bottom:1px solid #dde5ea;padding:3pt 5pt;text-align:left}th{color:#7d8a96;font-weight:700}
.lead{font-size:11pt;color:#3D5466}.box{padding:10pt 12pt;border-radius:8pt;background:#0A2B42;color:#fff;margin:10pt 0}.box b{color:#D9A441}
dl dt{font-weight:700;margin-top:6pt;color:#0A2B42}dl dd{margin:0 0 0 0;color:#3D5466}
.rv li{margin:3pt 0}.refs li{font-size:9pt;margin:2pt 0}
.cover{height:240mm;display:flex;flex-direction:column;justify-content:center}.cover .k{font:700 10pt O;letter-spacing:.14em;text-transform:uppercase;color:#1E9FB0}
.pb{break-before:page}
</style></head><body>
<section class="cover"><div class="k">InValue · Inversión en bolsa</div><h1>Módulo 1 · Introducción al mercado de valores</h1><p class="lead">Guion del presentador y material de estudio de la primera clase.</p>
<div class="box">Duración estimada de la narración: <b>${mmss(total)} min</b> · ${SLIDES.length} escenas · ${nClicks} clics.<br>Las participaciones y dinámicas se suman a este tiempo.</div>
<h3>Cómo se maneja</h3><table><tr><td>Clic · → · Espacio</td><td>Avanzar una parada</td></tr><tr><td>← · clic derecho</td><td>Retroceder</td></tr><tr><td>Arrastrar</td><td>Girar la escena 3D o a VALU</td></tr><tr><td>Clic en VALU</td><td>VALU reacciona (no avanza)</td></tr><tr><td>N · P</td><td>Notas · ventana del presentador</td></tr><tr><td>F · S</td><td>Pantalla completa · sonido</td></tr><tr><td>D · L</td><td>Lápiz · foco de luz (Esc borra)</td></tr><tr><td>G · I · Índice</td><td>Índice: capítulos y escenas (botón arriba a la derecha)</td></tr><tr><td>?</td><td>Ayuda</td></tr><tr><td>Q</td><td>Calidad alta / ligera</td></tr></table></section>
<section class="pb"><h2>Correspondencia con la presentación original</h2><table><tr><th>#</th><th>Escena</th><th>Láminas</th><th>Clics</th><th>Tiempo</th></tr>
${SLIDES.map((S, i) => `<tr><td>${i + 1}</td><td>${esc(S.title)}</td><td>${srcTxt(S)}</td><td>${S.steps.length}</td><td>${mmss(secs(S))}</td></tr>`).join('')}</table></section>
<section class="pb"><h2>Guion por escena</h2>`;
ch = -1;
SLIDES.forEach((S, i) => {
  if (S.ch !== ch) { ch = S.ch; html += `<h3>${CHAPTERS[ch].name}</h3>`; }
  html += `<div class="sc"><h4>${i + 1}. ${esc(S.title)} <small>· ${S.src.length ? 'láminas ' + S.src.join(', ') : 'dinámica en vivo'} · ${mmss(secs(S))}</small></h4>${S.steps.map((s, k) => `<div class="st"><b>${label(k)}</b><span>${esc(s)}</span></div>`).join('')}</div>`;
});
html += `</section><section class="pb"><h2>Material de estudio</h2><h3>Glosario</h3><dl>${terms.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
<h3>Preguntas de repaso</h3><dl>${qa.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></section>
<section class="pb"><h2>Datos para revisar antes de la clase</h2><ul class="rv">${REVIEW.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
<h2>Referencias</h2><ul class="refs">${REFERENCES.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section></body></html>`;
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(); const p = await b.newPage();
await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: join(DOCS, 'InValue-M1-Guion-y-estudio.pdf'), format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font:8px sans-serif;color:#7d8a96;width:100%;text-align:center">InValue · Módulo 1 · <span class="pageNumber"></span>/<span class="totalPages"></span></div>', margin: { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' } });
await b.close();
console.log('ok guion.md + PDF ·', mmss(total), 'min ·', nClicks, 'clics');
