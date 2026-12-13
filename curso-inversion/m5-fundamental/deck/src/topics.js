// Temas complementarios y dominós extra: qué está encendido (se guarda en el navegador) y qué escenas se saltan.
import { OPTS, DOMS, SLIDES } from './content.js';

const KEY = 'invalue.m5.fundamental.temas';
const ALL = [...OPTS, ...DOMS];
let state = {};
try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
const subs = new Set();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* sin almacenamiento */ } };

export const topics = {
  list: ALL,
  isOn: (k) => (k in state ? !!state[k] : !!(ALL.find((o) => o.k === k) || {}).on),
  set(k, v) { state[k] = !!v; save(); subs.forEach((f) => f(k)); },
  toggle(k) { topics.set(k, !topics.isOn(k)); },
  setMany(keys, v) { keys.forEach((k) => { state[k] = !!v; }); save(); subs.forEach((f) => f(null)); },
  reset() { state = {}; save(); subs.forEach((f) => f(null)); },
  on: (f) => { subs.add(f); return () => subs.delete(f); },
  // ¿la escena i se muestra?
  slideOn: (i) => { const S = SLIDES[i]; return !S || !S.opt || topics.isOn(S.opt); },
  name: (k) => (ALL.find((o) => o.k === k) || {}).name || k,
};
