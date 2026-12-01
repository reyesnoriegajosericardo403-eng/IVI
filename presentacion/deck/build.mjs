import { build } from 'esbuild';
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'iife', outfile: 'dist/deck.js', minify: true, target: 'es2020', loader: { '.json': 'json' }, logOverride: { 'direct-eval': 'silent' }, logLevel: 'info' });
