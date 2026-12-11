// Registro de sets 3D del M4 (cada uno en su archivo). Si uno falla, los demás siguen.
import { makeStudio } from './studio.js';
import { makeBakery } from './bakery.js';
import { makeLoaf } from './loaf.js';
import { makeCinema } from './cinema.js';
import { makeScale } from './scale.js';
import { makeRegister } from './register.js';
import { makeTaqueria } from './taqueria.js';

const MAKERS = { studio: makeStudio, bakery: makeBakery, loaf: makeLoaf, cinema: makeCinema, scale: makeScale, register: makeRegister, taqueria: makeTaqueria };

export function makeSets() {
  const sets = {};
  for (const [k, fn] of Object.entries(MAKERS)) {
    try { sets[k] = fn(); } catch (e) { console.warn('Set 3D no disponible:', k, e); sets[k] = stub(k); }
  }
  return sets;
}
// set vacío con los mismos campos (para que la línea de tiempo no falle)
function stub(name) { return { name, S: new Proxy({ fade: 0 }, { get: (o, p) => (p in o ? o[p] : 0) }), P: { on: 0 }, labels: [], scene: null, update: null }; }
