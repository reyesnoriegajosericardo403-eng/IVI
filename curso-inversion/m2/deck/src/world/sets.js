// Registro de sets 3D (cada uno en su archivo). Si uno falla, los demás siguen.
import { makeStudio } from './studio.js';
import { makeEmblem } from './emblem.js';
import { makeDuel } from './duel.js';
import { makeHourglass } from './hourglass.js';
import { makeRails } from './rails.js';
import { makePodium } from './podium.js';
import { makeMarket } from './market.js';
import { makeCharts } from './charts.js';
import { makeLiquidity } from './liquidity.js';
import { makeLayers } from './layers.js';
import { makeLever } from './lever.js';
import { makeSea } from './sea.js';
import { makeDesk } from './desk.js';
import { makeBroker } from './broker.js';
import { makePhone } from './phone.js';

const MAKERS = {
  studio: makeStudio, emblem: makeEmblem, duel: makeDuel, hourglass: makeHourglass, rails: makeRails, podium: makePodium,
  market: makeMarket, charts: makeCharts, liquidity: makeLiquidity, layers: makeLayers, lever: makeLever, sea: makeSea,
  desk: makeDesk, broker: makeBroker, phone: makePhone,
};

export function makeSets() {
  const sets = {};
  for (const [k, fn] of Object.entries(MAKERS)) {
    try { sets[k] = fn(); } catch (e) { console.warn('Set 3D no disponible:', k, e); sets[k] = stub(k); }
  }
  return sets;
}
// set vacío con los mismos campos (para que la línea de tiempo no falle)
function stub(name) { return { name, S: new Proxy({ fade: 0 }, { get: (o, p) => (p in o ? o[p] : 0) }), P: { on: 0 }, labels: [], scene: null, update: null }; }
