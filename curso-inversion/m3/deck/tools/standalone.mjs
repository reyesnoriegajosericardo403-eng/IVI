// Empaqueta el deck en UN solo HTML sin dependencias externas (CSS, fuentes y JS en línea).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = process.argv[2] || join(ROOT, '..', 'documentos', 'InValue-M3-Instrumentos-de-inversion.html');
let css = readFileSync(join(ROOT, 'style.css'), 'utf8');
css = css.replace(/url\((dist\/fonts\/[^)]+\.woff2)\)/g, (_, p) => `url(data:font/woff2;base64,${readFileSync(join(ROOT, p)).toString('base64')})`);
const js = readFileSync(join(ROOT, 'dist', 'app.js'), 'utf8').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
let html = readFileSync(join(ROOT, 'index.html'), 'utf8');
html = html.replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${css}\n</style>`);
html = html.replace('<script src="dist/app.js"></script>', () => `<script>\n${js}\n</script>`);
if (/(href|src)="(?!data:|#)/.test(html.replace(/<script>[\s\S]*<\/script>/, ''))) console.warn('Aviso: quedó alguna referencia externa');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log('ok', out, (html.length / 1048576).toFixed(2) + ' MB');
