// QA del kit de dinámicas: abre ruleta, casos, marcador y temporizador y toma capturas.
// Uso: node tools/dyn-shots.mjs <salida> [--stop=7] [--w=1280]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHARED = join(ROOT, '..', '..', 'shared');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' };
const [out = 'dyn', ...rest] = process.argv.slice(2);
const opt = Object.fromEntries(rest.filter((r) => r.startsWith('--')).map((r) => { const [k, v] = r.slice(2).split('='); return [k, v ?? true]; }));
const W = +(opt.w || 1280), H = Math.round((W * 9) / 16);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
await page.route('http://deck.local/**', (route) => {
  const p = decodeURIComponent(new URL(route.request().url()).pathname);
  const f = p.startsWith('/shared/') ? join(SHARED, p.slice(8)) : join(ROOT, p);
  if (!existsSync(f)) return route.fulfill({ status: 404, body: '' });
  route.fulfill({ status: 200, body: readFileSync(f), contentType: MIME[extname(f)] || 'application/octet-stream' });
});
await page.goto('http://deck.local/index.html#p0');
await page.waitForFunction(() => window.__stops && window.__stops.length > 0 && window.__D, null, { timeout: 60000 });
await page.waitForTimeout(1200);
const stop = +(opt.stop || 7);
await page.evaluate((i) => window.__go(i, true), stop);
await page.waitForTimeout(1200);
const shot = async (n) => { await page.screenshot({ path: `${out}/${n}.png` }); };

// 1 · Ruleta de alumnos (tecla R), girar y capturar a media vuelta y al final
await page.keyboard.press('r');
await page.waitForTimeout(700);
await shot('01-ruleta');
await page.keyboard.press(' ');
await page.waitForTimeout(2200);
await shot('02-ruleta-girando');
await page.waitForTimeout(5200);
await shot('03-ruleta-elegido');
// Otorgar al elegido si hay botón
const awarded = await page.evaluate(() => { const b = document.querySelector('#dyn [data-k="give"]'); if (b && !b.disabled && b.offsetParent) { b.click(); return true; } return false; });
await page.waitForTimeout(600);
await shot('04-ruleta-otorgado');
// Editor de lista
await page.evaluate(() => { const b = document.querySelector('#dyn [data-k="edit"]'); if (b) b.click(); });
await page.waitForTimeout(500);
await shot('05-ruleta-editar');
await page.keyboard.press('Escape');
await page.keyboard.press('Escape');
await page.waitForTimeout(500);

// 2 · Marcador (tecla M): debe mostrar el premio
await page.keyboard.press('m');
await page.waitForTimeout(700);
await shot('06-marcador');
console.log('marcador:', await page.evaluate(() => (document.querySelector('#dyn [data-k="total"]') || {}).textContent));
await page.keyboard.press('Escape');
await page.waitForTimeout(500);

// 3 · Temporizador (tecla T) y arrancarlo
await page.keyboard.press('t');
await page.waitForTimeout(600);
await page.evaluate(() => { const b = document.querySelector('#dyn .dyn-timer [data-k="go"]'); if (b) b.click(); });
await page.waitForTimeout(2300);
const bar = await page.$('#dyn .dyn-timer .tt');
if (bar) { const b = await bar.boundingBox(); await page.mouse.move(b.x + 40, b.y + b.height / 2); await page.mouse.down(); await page.mouse.move(b.x - 300, b.y + 400, { steps: 8 }); await page.mouse.up(); }
await page.waitForTimeout(400);
await shot('07-temporizador');

// 4 · Ruleta de casos (Asesor por un día)
const firstStop = (id) => page.evaluate((id) => { const k = [...document.querySelectorAll('#scenes > section')].findIndex((s) => s.dataset.scene === id); return window.__stops.findIndex((s) => s.slide === k); }, id);
const asesor = await firstStop('d02');
if (asesor >= 0) { await page.evaluate((i) => window.__go(i + 1, true), asesor); await page.waitForTimeout(1500); }
await page.evaluate(() => { const b = document.querySelector('.scene.on [data-dyn="casos"], [data-dyn="casos"]'); if (b) b.click(); });
await page.waitForTimeout(700);
await page.keyboard.press(' ');
await page.waitForTimeout(7600);
await shot('08-casos');
await page.evaluate(() => { const b = document.querySelector('#dyn [data-k="showhint"]'); if (b) b.click(); });
await page.waitForTimeout(500);
await shot('09-casos-sugerencia');
await page.keyboard.press('Escape');
await page.waitForTimeout(400);

// 5 · Pregunta de campeón con respuesta revelada
const champ = await firstStop('d01');
if (champ >= 0) {
  await page.evaluate((i) => window.__go(i + 3, true), champ);
  await page.waitForTimeout(1500);
  await page.evaluate(() => { const b = [...document.querySelectorAll('[data-dyn="reveal"]')].find((x) => x.offsetParent && getComputedStyle(x.closest('.dyn-q') || x).opacity > 0.5); if (b) b.click(); });
  await page.waitForTimeout(600);
  await shot('10-pregunta-revelada');
}
console.log('award:', awarded, 'asesor:', asesor, 'champ:', champ);
console.log(errors.length ? errors.slice(0, 20).join('\n') : 'sin errores de consola');
await browser.close();
