// Empaqueta la presentación en UN solo archivo HTML (código, 3D, estilos y fuentes incluidos) para abrirlo sin internet.
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (p, enc) => readFileSync(new URL(p, root), enc);
let css = read('style.css', 'utf8').replace(/url\((dist\/fonts\/[^)]+\.woff2)\)/g, (_, p) => `url(data:font/woff2;base64,${read(p).toString('base64')})`);
const js = read('dist/deck.js', 'utf8').replace(/<\/script/gi, '<\\/script');
let html = read('index.html', 'utf8');
html = html.replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${css}\n</style>`);
html = html.replace('<script src="dist/deck.js"></script>', () => `<script>\n${js}\n</script>`);
if (/href="style\.css"|src="dist\//.test(html)) throw new Error('quedaron referencias externas');
const out = new URL('../documentos/Presentacion-Tonalli.html', root);
writeFileSync(out, html);
console.log('ok', (html.length / 1024 / 1024).toFixed(2), 'MB');
