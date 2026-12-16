// QA: prueba cada simulador «Cómo impacta»: deslizadores, interruptores, botones de escenario y «Restablecer».
// Verifica que la vista cambie, que no avance la parada al tocar y que no haya errores ni NaN/undefined en pantalla.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SLIDES } from '../src/content.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' };
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
await page.route('http://deck.local/**', (route) => {
  const f = join(ROOT, decodeURIComponent(new URL(route.request().url()).pathname));
  if (!existsSync(f)) return route.fulfill({ status: 404, body: '' });
  route.fulfill({ status: 200, body: readFileSync(f), contentType: MIME[extname(f)] || 'application/octet-stream' });
});
await page.goto('http://deck.local/index.html#p0');
await page.waitForFunction(() => window.__stops && window.__stops.length > 0, null, { timeout: 60000 });
await page.waitForTimeout(1200);
const sims = await page.evaluate(() => Object.keys(window.__sims));
const slideIdx = Object.fromEntries(SLIDES.map((S, i) => [S.id, i]));
const stopOf = await page.evaluate(({ ids, si }) => Object.fromEntries(ids.map((id) => [id, window.__stops.findIndex((s) => s.slide === si[id])])), { ids: sims, si: slideIdx });
let bad = 0;
// texto + estilos en línea (los interruptores que sólo muestran u ocultan líneas cambian la opacidad, no el texto)
const snap = () => page.evaluate((id) => { const b = document.querySelector('#sim-' + id); return b ? b.innerText.replace(/\s+/g, ' ') + '|' + [...b.querySelectorAll('[style]')].map((e) => e.getAttribute('style')).join(';') : ''; }, cur);
let cur = '';
for (const id of sims) {
  cur = id;
  let i = stopOf[id];
  if (i < 0) { console.log(id, 'sin parada'); bad++; continue; }
  await page.evaluate((i) => window.__go(i, true), i);
  await page.waitForTimeout(2200);
  const idx0 = await page.evaluate(() => window.__idx);
  const t0 = await snap();
  const rep = [];
  // deslizadores: al máximo y al mínimo
  const nSl = await page.locator(`#sim-${id} input[type=range]`).count();
  for (let k = 0; k < nSl; k++) {
    const before = await snap();
    await page.locator(`#sim-${id} input[type=range]`).nth(k).evaluate((r) => { r.value = r.max; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); });
    await page.waitForTimeout(250);
    const after = await snap();
    if (after === before) rep.push(`deslizador ${k} no cambió la vista`);
    await page.locator(`#sim-${id} input[type=range]`).nth(k).evaluate((r) => { r.value = r.min; r.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.waitForTimeout(250);
  }
  const tg = await page.locator(`#sim-${id} .tg`).count();
  for (let k = 0; k < tg; k++) { const b = await snap(); await page.locator(`#sim-${id} .tg`).nth(k).click(); await page.waitForTimeout(1900); if ((await snap()) === b) rep.push(`interruptor ${k} no cambió la vista`); }
  const bt = await page.locator(`#sim-${id} [data-ps]`).count();
  for (let k = 0; k < bt; k++) { await page.locator(`#sim-${id} [data-ps]`).nth(k).click(); await page.waitForTimeout(1900); }
  const txt = await snap();
  if (/NaN|undefined|Infinity/.test(txt)) rep.push('texto con NaN/undefined/Infinity: ' + txt.match(/.{0,40}(NaN|undefined|Infinity).{0,20}/)[0]);
  await page.locator(`#sim-${id} [data-reset]`).click();
  await page.waitForTimeout(2000);
  const t1 = await snap();
  if (t1 !== t0) rep.push('Restablecer no regresó al escenario de la parada');
  const idx1 = await page.evaluate(() => window.__idx);
  if (idx1 !== idx0) rep.push(`la parada cambió al interactuar (${idx0} → ${idx1})`);
  if (rep.length) bad++;
  console.log(`${id} (parada ${i}) · ${nSl} deslizadores · ${tg} interruptores · ${bt} botones → ${rep.length ? rep.join(' | ') : 'ok'}`);
}
console.log(errors.length ? errors.join('\n') : 'sin errores de consola', '·', bad ? bad + ' con problemas' : 'todos ok');
await browser.close();
