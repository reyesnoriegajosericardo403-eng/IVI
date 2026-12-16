// Registro de sets 3D del M5 · Parte 3 (cada uno en su archivo). Si uno falla, los demás siguen.
import { makeStudio } from './studio.js';
import { makeCandles } from './candles.js';
import { makeDesk } from './desk.js';
import { makeDojima } from './dojima.js';
import { makeTrack } from './track.js';

const MAKERS = { studio: makeStudio, candles: makeCandles, desk: makeDesk, dojima: makeDojima, track: makeTrack };

export function makeSets() {
  const sets = {};
  for (const [k, fn] of Object.entries(MAKERS)) {
    try { sets[k] = fn(); } catch (e) { console.warn('Set 3D no disponible:', k, e); sets[k] = stub(k); }
  }
  return sets;
}
// set vacío con los mismos campos (para que la línea de tiempo no falle)
function stub(name) { return { name, S: new Proxy({ fade: 0 }, { get: (o, p) => (p in o ? o[p] : 0) }), P: { on: 0 }, labels: [], scene: null, update: null, drive: { on: 0, h: [], f: [], p: [] } }; }
