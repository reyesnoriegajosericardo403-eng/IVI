// QA: capturas por parada. Uso: node tools/shots.mjs <salida> <indices|all|a-b> [--mid] [--url=...] [--w=1280] [--wait=700]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' };
const [out = 'shots', sel = 'all', ...rest] = process.argv.slice(2);
const opt = Object.fromEntries(rest.filter((r) => r.startsWith('--')).map((r) => { const [k, v] = r.slice(2).split('='); return [k, v ?? true]; }));
const url = opt.url || 'http://deck.local/index.html';
const W = +(opt.w || 1280), H = Math.round((W * 9) / 16);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch(opt.gl ? { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : {});
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
// Sirve los archivos del deck desde disco interceptando peticiones (sin servidor local)
await page.route('http://deck.local/**', (route) => {
  const p = decodeURIComponent(new URL(route.request().url()).pathname);
  const f = join(ROOT, p);
  if (!existsSync(f)) return route.fulfill({ status: 404, body: '' });
  route.fulfill({ status: 200, body: readFileSync(f), contentType: MIME[extname(f)] || 'application/octet-stream' });
});
await page.goto(url + '#p0');
await page.waitForFunction(() => window.__stops && window.__stops.length > 0, null, { timeout: 60000 });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => ({ n: window.__stops.length, gl: !!window.__world, valu: !!window.__valu }));
const n = info.n;
let list = [];
if (sel === 'all') list = [...Array(n).keys()];
else for (const part of sel.split(',')) { if (part.includes('-')) { const [a, b] = part.split('-').map(Number); for (let i = a; i <= Math.min(b, n - 1); i++) list.push(i); } else list.push(+part); }
for (const i of list) {
  if (opt.mid && i > 0) {
    const tm = await page.evaluate((i) => { const a = window.__stops[i - 1].t, b = window.__stops[i].t; return a + (b - a) * 0.45; }, i);
    await page.evaluate((tm) => { window.__go(0, true); window.__M.time(tm); }, tm);
    await page.waitForTimeout(450);
    await page.screenshot({ path: `${out}/m${String(i).padStart(3, '0')}.png` });
  }
  await page.evaluate((i) => window.__go(i, true), i);
  await page.waitForTimeout(+(opt.wait || 700));
  await page.screenshot({ path: `${out}/p${String(i).padStart(3, '0')}.png` });
}
console.log(JSON.stringify(info), 'captured', list.length);
console.log(errors.length ? errors.slice(0, 30).join('\n') : 'sin errores de consola');
await browser.close();
