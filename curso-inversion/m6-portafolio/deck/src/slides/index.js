import { SLIDES } from '../content.js';
import { generic } from './generic.js';
import * as A from './a.js';
import * as COV from './covers.js';
import * as B from './b.js';
import * as C from './c.js';
import * as D from './d.js';
const all = { ...A.default, ...COV.default, ...B.default, ...C.default, ...D.default };
export const MODULES = Object.fromEntries(SLIDES.map((s) => [s.id, all[s.id] || { build: generic }]));
