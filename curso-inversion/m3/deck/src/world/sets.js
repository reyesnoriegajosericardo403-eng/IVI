// Registro de sets 3D (cada uno en su archivo). Si uno falla, los demás siguen.
import { makeStudio } from './studio.js';
import { makeGallery } from './gallery.js';
import { makeMuseum } from './museum.js';
import { makeBalance } from './balance.js';
import { makeDeal } from './deal.js';
import { makeFund } from './fund.js';
import { makeIndex } from './index3d.js';
import { makeEtf } from './etf.js';
import { makeFibra } from './fibra.js';
import { makePie } from './pie.js';
import { makeCommod } from './commod.js';
import { makePort } from './port.js';
import { makeChain } from './chain.js';

const MAKERS = { studio: makeStudio, gallery: makeGallery, museum: makeMuseum, balance: makeBalance, deal: makeDeal, fund: makeFund, index: makeIndex, etf: makeEtf, fibra: makeFibra, pie: makePie, commod: makeCommod, port: makePort, chain: makeChain };

export function makeSets() {
  const sets = {};
  for (const [k, fn] of Object.entries(MAKERS)) {
    try { sets[k] = fn(); } catch (e) { console.warn('Set 3D no disponible:', k, e); sets[k] = stub(k); }
  }
  return sets;
}
// set vacío con los mismos campos (para que la línea de tiempo no falle)
function stub(name) { return { name, S: new Proxy({ fade: 0 }, { get: (o, p) => (p in o ? o[p] : 0) }), P: { on: 0 }, labels: [], scene: null, update: null }; }
