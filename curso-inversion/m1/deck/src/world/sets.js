// Registro de sets 3D (cada uno en su archivo). Si uno falla, los demás siguen.
import { makeProps } from './props.js';
import { makeGlobe } from './globe.js';
import { makeHouse } from './house.js';
import { makeTree } from './tree.js';
import { makeAvenue } from './avenue.js';
import { makeIpo } from './ipo.js';
import { makeFlow } from './flow.js';
import { makePyramid } from './pyramid.js';
import { makePhone } from './phone.js';
import { makeVoc } from './vocoffice.js';
import { makeBroker } from './broker.js';

const MAKERS = { props: makeProps, globe: makeGlobe, house: makeHouse, tree: makeTree, avenue: makeAvenue, ipo: makeIpo, flow: makeFlow, pyramid: makePyramid, phone: makePhone, voc: makeVoc, broker: makeBroker };

export function makeSets() {
  const sets = {};
  for (const [k, fn] of Object.entries(MAKERS)) {
    try { sets[k] = fn(); } catch (e) { console.warn('Set 3D no disponible:', k, e); sets[k] = stub(k); }
  }
  return sets;
}
// set vacío con los mismos campos (para que la línea de tiempo no falle)
function stub(name) { return { name, S: new Proxy({ fade: 0 }, { get: (o, p) => (p in o ? o[p] : 0) }), P: { on: 0 }, labels: [], scene: null, update: null }; }
