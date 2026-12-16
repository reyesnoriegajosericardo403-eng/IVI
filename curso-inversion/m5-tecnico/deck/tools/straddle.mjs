// QA: busca animaciones de la línea de tiempo que cruzan una parada (quedarían congeladas a medias al pausar).
// Uso: node tools/straddle.mjs [--all]   (sin --all sólo reporta contadores y apariciones; con --all, todo tween)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' };
const ALL = process.argv.includes('--all');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.route('http://deck.local/**', (route) => {
  const f = join(ROOT, decodeURIComponent(new URL(route.request().url()).pathname));
  if (!existsSync(f)) return route.fulfill({ status: 404, body: '' });
  route.fulfill({ status: 200, body: readFileSync(f), contentType: MIME[extname(f)] || 'application/octet-stream' });
});
await page.goto('http://deck.local/index.html#p0');
await page.waitForFunction(() => window.__stops && window.__stops.length > 0, null, { timeout: 60000 });
const res = await page.evaluate((ALL) => {
  const M = window.__M, stops = window.__stops.map((s) => s.t), out = [];
  const kids = M.getChildren(true, true, false);
  const desc = (tw) => {
    const tg = tw.targets()[0];
    if (!tg) return '?';
    if (tg.nodeType === 1) {
      const sc = tg.closest('.scene');
      return (sc ? sc.id || sc.className.split(' ')[1] : '') + ' ' + tg.tagName.toLowerCase() + '.' + String(tg.className && tg.className.baseVal !== undefined ? tg.className.baseVal : tg.className).split(' ').slice(0, 2).join('.') + ' "' + (tg.textContent || '').trim().slice(0, 28) + '"';
    }
    return 'obj ' + Object.keys(tw.vars).filter((k) => !['duration', 'ease', 'immediateRender', 'onUpdate', 'stagger', 'overwrite'].includes(k)).slice(0, 4).join(',');
  };
  for (const tw of kids) {
    const s = tw.startTime(), e = s + tw.totalDuration();
    if (tw.totalDuration() <= 0) continue;
    const isCount = !!tw.vars.onUpdate && 'v' in tw.vars;
    const isShow = tw.targets()[0] && tw.targets()[0].nodeType === 1 && ('autoAlpha' in tw.vars || 'opacity' in tw.vars);
    if (!ALL && !isCount && !isShow) continue;
    for (let i = 0; i < stops.length; i++) {
      const st = stops[i];
      if (st > s + 0.02 && st < e - 0.02) { out.push({ stop: i, kind: isCount ? 'count' : isShow ? 'show' : 'tween', over: +(e - st).toFixed(2), what: desc(tw) }); break; }
    }
  }
  return out;
}, ALL);
console.log(res.length ? res.map((r) => `#${r.stop} ${r.kind} +${r.over}s ${r.what}`).join('\n') : 'ninguna animación cruza una parada');
await browser.close();
