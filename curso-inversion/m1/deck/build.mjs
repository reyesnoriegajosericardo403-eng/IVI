// Empaqueta src/main.js → dist/app.js y copia las fuentes a dist/fonts.
import { build } from 'esbuild';
import { mkdirSync, copyFileSync } from 'node:fs';
const fonts = {
  'comfortaa.woff2': '@fontsource-variable/comfortaa/files/comfortaa-latin-wght-normal.woff2',
  'titulos.woff2': '@fontsource/comfortaa/files/comfortaa-latin-700-normal.woff2',
  'fraunces.woff2': '@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2',
  'fraunces-italic.woff2': '@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2',
  'opensans.woff2': '@fontsource-variable/open-sans/files/open-sans-latin-wght-normal.woff2',
};
mkdirSync('dist/fonts', { recursive: true });
for (const [out, src] of Object.entries(fonts)) copyFileSync('node_modules/' + src, 'dist/fonts/' + out);
const dev = process.argv.includes('--dev');
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'iife', target: 'es2020', minify: !dev, sourcemap: dev ? 'inline' : false, outfile: 'dist/app.js', loader: { '.json': 'json' }, legalComments: 'none', logLevel: 'warning', tsconfigRaw: '{}' });
console.log('ok dist/app.js');
