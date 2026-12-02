// Genera documentos/guion-estudio.html (y de ahí el PDF) desde content.js + estudio.js
import { writeFileSync } from 'node:fs';
import { SLIDES, TEAM } from '../src/content.js';
import { EXTRA, CIFRAS, GENERALES } from './estudio.js';
const COL = { diego: '#B2122F', daniel: '#5E8A45', tania: '#C77418', jose: '#5C0F22', natalia: '#B84A66' };
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
const per = {}; let tot = 0;
const rows = SLIDES.map((s) => { const w = s.steps.reduce((a, b) => a + words(b), 0), t = Math.round(w / 120 * 60); per[s.who] = (per[s.who] || 0) + t; tot += t; return { s, w, t }; });
const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const F = '../deck/dist/fonts/';
let h = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Guion y guía de estudio · Tonalli</title><style>
@font-face{font-family:Bodoni;src:url(${F}bodoni-latin.woff2);font-weight:400 900;unicode-range:U+0000-00FF,U+2000-206F,U+20AC,U+2190-2199,U+2212}
@font-face{font-family:Bodoni;src:url(${F}bodoni-latin-ext.woff2);font-weight:400 900;unicode-range:U+0100-024F}
@font-face{font-family:Bodoni;font-style:italic;src:url(${F}bodoni-latin-italic.woff2);font-weight:400 900}
@font-face{font-family:BodoniTitle;src:url(${F}bodoni-title-latin.woff2);font-weight:400 900;unicode-range:U+0000-00FF,U+2000-206F,U+20AC,U+2190-2199,U+2212}
@font-face{font-family:BodoniTitle;src:url(${F}bodoni-title-latin-ext.woff2);font-weight:400 900;unicode-range:U+0100-024F}
@font-face{font-family:Jost;src:url(${F}jost-latin.woff2);font-weight:300 800;unicode-range:U+0000-00FF,U+2000-206F,U+20AC,U+2190-2199,U+2212,U+2264-2265}
@font-face{font-family:Jost;src:url(${F}jost-latin-ext.woff2);font-weight:300 800;unicode-range:U+0100-024F}
@font-face{font-family:Jost;src:url(${F}jost-cyr.woff2);font-weight:300 800;unicode-range:U+0400-045F}
@page{size:Letter;margin:16mm 15mm 18mm 15mm}
@page :first{margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Jost,sans-serif;color:#1A060B;font-size:10.4pt;line-height:1.5;background:#FBF5EC;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,.serif{font-family:Bodoni,Didot,serif;font-weight:700}
h1,h2,.who h2,.slide>header h3{font-family:BodoniTitle,Bodoni,serif;letter-spacing:.01em}
.cover{height:279.4mm;background:radial-gradient(ellipse at 75% 25%,#5C0F22 0%,#2B0A12 60%,#1A060B 100%);color:#FFF7EC;padding:34mm 26mm;page-break-after:always;position:relative}
.cover h1{font-size:46pt;color:#FBF5EC;line-height:1;letter-spacing:-.01em;margin-top:44mm}
.cover p.s{font-family:Bodoni;font-size:19pt;margin-top:10mm;opacity:.92;max-width:130mm;line-height:1.3}
.cover .team{position:absolute;left:26mm;bottom:30mm;font-size:10.5pt;line-height:1.9}
.cover .rule{width:22mm;height:1.2mm;background:#CFAE6B;margin:9mm 0}
h2.sec{font-size:22pt;color:#5C0F22;margin:0 0 4mm}
.lead{font-family:Bodoni;font-size:12.5pt;line-height:1.4;color:#6A4A3E;margin-bottom:5mm}
table{width:100%;border-collapse:collapse;font-size:9.6pt}
th{background:#5C0F22;color:#FFF7EC;text-align:left;padding:2mm 3mm;font-weight:600}
td{padding:2mm 3mm;border-bottom:.3mm solid rgba(58,31,26,.18);vertical-align:top}
tr:nth-child(even) td{background:rgba(207,174,107,.12)}
.num{font-variant-numeric:tabular-nums}
.sw{display:inline-block;width:3mm;height:3mm;border-radius:50%;margin-right:2mm;vertical-align:-.3mm}
.slide{margin:0 0 7mm;border-radius:2.5mm;overflow:hidden;background:#FFFDF8;border:.3mm solid rgba(58,31,26,.15)}
.slide>header{break-after:avoid;padding:3.4mm 5mm;color:#FFF7EC;display:flex;justify-content:space-between;align-items:baseline}
.slide>header h3{font-size:15pt}.slide>header span{font-size:9pt;opacity:.92}
.slide .body{padding:4mm 5mm 4mm}
.step{margin-bottom:2.6mm;break-inside:avoid}.terms dt,.terms dd,.qa p{break-inside:avoid}.qa p.q{break-after:avoid}.step b{font-family:Bodoni;font-weight:800;font-size:10.5pt;margin-right:1.6mm}
.step p{display:inline;font-family:Bodoni;font-size:11.2pt;line-height:1.38}
.nota{font-size:9pt;background:rgba(207,174,107,.18);padding:2mm 3mm;border-radius:1.5mm;margin:1mm 0 3mm}
h4{break-after:avoid;font-family:Bodoni;font-size:12pt;margin:3.4mm 0 1.4mm;color:#5C0F22}
.terms{display:grid;grid-template-columns:42mm 1fr;gap:1.2mm 4mm;font-size:9.4pt;line-height:1.38}
.terms dt{font-weight:700;color:#1A060B}.terms dd{color:#5a3b32}
.qa p.q{font-weight:700;font-size:9.6pt;margin-top:1.8mm}.qa p.a{font-size:9.4pt;color:#5a3b32;padding-left:3mm;border-left:.6mm solid #CFAE6B;margin-left:.6mm}
.who{break-before:page;margin:0 0 4mm;padding:5mm 6mm;border-radius:2.5mm;color:#FFF7EC;display:flex;justify-content:space-between;align-items:center}
.who h2{font-size:20pt}.who span{font-size:9.6pt;opacity:.92;text-align:right}
.nobreak{break-inside:avoid}
</style></head><body>
<section class="cover"><div class="serif" style="font-size:12pt;opacity:.85">Guion y guía de estudio</div>
<h1>Tonalli:<br>de Michoacán<br>a San Petersburgo</h1><div class="rule"></div>
<p class="s">Plan de exportación de mermelada Tonalli: cadena de suministro sustentable y logística internacional.</p>
<div class="team">${Object.values(TEAM).map((t) => `${t.name}<br>`).join('')}</div></section>
<section><h2 class="sec">Cómo usar este documento</h2>
<p class="lead">Cada diapositiva trae lo que se dice en cada clic, los términos que hay que dominar y las preguntas que podría hacer la profesora, con una respuesta corta. Lean el guion en voz alta con cronómetro; luego estudien los términos y practiquen las preguntas sin mirar.</p>
<h4>Reparto y tiempos</h4>
<table><tr><th>Expositor</th><th>Tramo</th><th>Diapositivas</th><th class="num">Tiempo</th></tr>
${Object.entries(TEAM).map(([k, t]) => { const ids = SLIDES.filter((s) => s.who === k).map((s) => s.n); return `<tr><td><span class="sw" style="background:${COL[k]}"></span>${t.name}</td><td>${t.role}</td><td class="num">${ids[0]}–${ids[ids.length - 1]}</td><td class="num">${mmss(per[k])}</td></tr>`; }).join('')}
<tr><td colspan="3"><b>Total (voz, a 120 palabras por minuto)</b></td><td class="num"><b>${mmss(tot)}</b></td></tr></table>
<p style="font-size:9.4pt;margin-top:3mm;color:#6A4A3E">Se suman unos 60 a 90 segundos de animación sin voz entre relevos: total aproximado 13:30 a 14:30. Límite del trabajo: 15:00.</p>
<h4 style="break-before:page">Cifras que hay que saberse de memoria</h4>
<table class="nobreak"><tr><th style="width:42mm">Tema</th><th>Dato</th></tr>${CIFRAS.map(([a, b]) => `<tr><td><b>${a}</b></td><td class="num">${b}</td></tr>`).join('')}</table>
<p style="font-size:9pt;margin-top:3mm;color:#6A4A3E">Los costos y tiempos son estimaciones de planeación, no cotizaciones: díganlo así si preguntan.</p>
</section>`;
let cur = null;
for (const { s, w, t } of rows) {
  if (s.who !== cur) { cur = s.who; h += `<div class="who" style="background:${COL[cur]}"><h2>${TEAM[cur].name}</h2><span>${TEAM[cur].role}<br>${mmss(per[cur])} · diapositivas ${SLIDES.filter((x) => x.who === cur).map((x) => x.n).join(', ')}</span></div>`; }
  const e = EXTRA[s.n];
  h += `<article class="slide"><header style="background:${COL[s.who]}"><h3>${s.n}. ${s.title}</h3><span class="num">${mmss(t)} · ${w} palabras · ${s.steps.length - 1} clic${s.steps.length === 2 ? '' : 's'}</span></header><div class="body">
  <h4 style="margin-top:0">Lo que se dice</h4>${s.steps.map((p, i) => `<div class="step"><b style="color:${COL[s.who]}">${i === 0 ? 'Al llegar' : 'Clic ' + i}</b><p>${esc(p)}</p></div>`).join('')}
  ${e.nota ? `<div class="nota"><b>Ojo:</b> ${esc(e.nota)}</div>` : ''}
  <h4>Para repasar</h4><dl class="terms">${e.terms.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
  <h4>Si pregunta la profesora</h4><div class="qa">${e.qa.map(([q, a]) => `<p class="q">${esc(q)}</p><p class="a">${esc(a)}</p>`).join('')}</div></div></article>`;
}
h += `<section style="break-before:page"><h2 class="sec">Preguntas que cruzan todo el trabajo</h2><p class="lead">Preguntas de síntesis: conviene que cualquiera del equipo pueda contestarlas.</p>
<div class="qa">${GENERALES.map(([q, a]) => `<div class="nobreak"><p class="q" style="font-size:10.4pt">${esc(q)}</p><p class="a" style="font-size:10pt">${esc(a)}</p></div>`).join('')}</div></section></body></html>`;
writeFileSync(new URL('../../documentos/guion-estudio.html', import.meta.url), h);
console.log('ok', h.length);
