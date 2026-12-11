// Set «index»: un índice como columnas de cristal con su peso (ancho) y su movimiento (alto).
// S.dA, S.dB, S.dC: cambio en % de cada acción · la columna dorada es el índice (promedio ponderado).
// Modo réplica (S.rep = 1): el índice como reglas (contornos) y el fondo que construye la misma cartera (S.build).
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';
import { coin, ticket, FT } from './props.js';

export const W = [0.6, 0.2, 0.2];
const COLS = [['A', -4.6, '#1A84C4'], ['B', -1.7, '#7B5CC4'], ['C', 0.5, '#1E9FB0']];
const width = (w) => 0.7 + w * 3.2;
const H0 = 3.0, K = 0.22;
const fmtP = (v) => `${v > 0.05 ? '▲ +' : v < -0.05 ? '▼ ' : ''}${v.toFixed(1)} %`;

export function makeIndex() {
  const set = makeSet('index', { fov: 32, shadow: 12, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 8, dist: 22, tx: 0, ty: 2.8, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { dA: 0, dB: 0, dC: 0, cols: 1, idx: 0, rep: 0, build: 0, you: 0, crowd: 0, wl: 1 });
  const sc = set.scene;
  nightSpot(set, -3.2, 0, { r: 3.6, h: 11 }); nightSpot(set, 3.4, 0, { r: 3.6, h: 11 }); nightSpot(set, 7.6, 2.6, { r: 2.4, h: 9, k: 0.7 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), std('#f1f6f8', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const plat = new THREE.Mesh(new THREE.BoxGeometry(14, 0.3, 4.2), phys('#ffffff', { roughness: 0.3, clearcoat: 0.5 })); plat.position.set(-0.4, 0.15, 0); plat.receiveShadow = true; sc.add(plat);
  // línea base (precio inicial)
  const base = new THREE.Mesh(new THREE.BoxGeometry(14, 0.03, 0.03), std('#0B2236', { transparent: true, opacity: 0.35 })); base.position.set(-0.4, 0.3 + H0, 1.6); sc.add(base);
  const mkCol = (col, w, glassy) => {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), glassy ? new THREE.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false }) : phys(col, { roughness: 0.25, clearcoat: 0.8, transparent: true, opacity: 0.92 }));
    m.castShadow = !glassy; g.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: glassy ? 0.9 : 0.5 })); g.add(e);
    g.userData = { m, e, w };
    return g;
  };
  const cols = COLS.map(([n, x, c], i) => { const g = mkCol(c, width(W[i])); g.position.set(x, 0.3, 0); sc.add(g); return g; });
  const idxC = mkCol('#D9A441', 1.6); idxC.position.set(4.6, 0.3, 0); idxC.userData.m.material.metalness = 0.6; sc.add(idxC);
  // modo réplica: reglas (contornos) a la izquierda, fondo a la derecha
  const rules = COLS.map(([n, , c], i) => { const g = mkCol(c, width(W[i]) * 0.7, true); g.position.set(-6.2 + i * 1.9, 0.3, -0.6); sc.add(g); return g; });
  const fundC = COLS.map(([n, , c], i) => { const g = mkCol(c, width(W[i]) * 0.7); g.position.set(1.4 + i * 1.9, 0.3, -0.6); sc.add(g); return g; });
  const box = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.4, 2.6), new THREE.MeshPhysicalMaterial({ color: '#dff3ff', transparent: true, opacity: 0.12, roughness: 0.02, depthWrite: false, side: THREE.DoubleSide })); box.position.set(3.3, 2.5, -0.6); sc.add(box);
  const boxE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6.4, 4.4, 2.6)), new THREE.LineBasicMaterial({ color: '#1E9FB0' })); boxE.position.copy(box.position); sc.add(boxE);
  const you = miniValu({ seg: 30 }); you.root.scale.setScalar(2.2 / 4.82); you.root.position.set(8.4, 0.3, 2.2); you.root.rotation.y = -0.9; sc.add(you.root);
  const crowd = [0, 1, 2, 3].map((i) => { const v = miniValu({ seg: 24 }); v.root.scale.setScalar(1.7 / 4.82); v.root.position.set(6.6 + (i % 2) * 1.2, 0.3, 3.4 + Math.floor(i / 2) * 1.0 - (i % 2) * 0.3); v.root.rotation.y = -0.7; sc.add(v.root); return v; });
  const yc = coin('$', { r: 0.3, th: 0.09 }); yc.rotation.x = Math.PI / 2; sc.add(yc);
  const yt = ticket('Participación', '#1E9FB0', { sub: 'del fondo' }); yt.scale.setScalar(0.62); sc.add(yt);
  // flecha guía (índice → fondo)
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 4), std('#1E9FB0', { emissive: '#1E9FB0', emissiveIntensity: 0.4 })); arrow.rotation.z = -Math.PI / 2; arrow.position.set(-0.6, 2.2, -0.6); sc.add(arrow);
  // etiquetas
  const lA = addLabel(set, '', () => cols[0].position.clone().add(new THREE.Vector3(0, cols[0].scale.y / 2 + 0.35, 0)), 'l_a', 'light');
  const lB = addLabel(set, '', () => cols[1].position.clone().add(new THREE.Vector3(0, cols[1].scale.y / 2 + 0.35, 0)), 'l_b', 'light');
  const lC = addLabel(set, '', () => cols[2].position.clone().add(new THREE.Vector3(0, cols[2].scale.y / 2 + 0.95, 0)), 'l_c', 'light');
  const lI = addLabel(set, '', () => idxC.position.clone().add(new THREE.Vector3(0, idxC.scale.y / 2 + 0.35, 0)), 'l_i', 'light idx');
  COLS.forEach(([n], i) => addLabel(set, `Peso ${Math.round(W[i] * 100)} %`, () => cols[i].position.clone().add(new THREE.Vector3(0, -0.05, 2.2)), 'l_w', 'light wt', { ay: 0 }));
  addLabel(set, 'Índice<small>define activos y pesos</small>', () => new THREE.Vector3(-4.3, 5.4, -0.6), 'l_rule', 'light');
  addLabel(set, 'Fondo<small>invierte para replicarlo</small>', () => new THREE.Vector3(3.3, 5.4, -0.6), 'l_fund', 'light');
  addLabel(set, 'Tú', () => new THREE.Vector3(8.4, 3.0, 2.2), 'l_you', 'light');
  addLabel(set, 'Muchos inversionistas<small>propiedad colectiva</small>', () => new THREE.Vector3(7.4, 2.6, 4.2), 'l_crowd', 'light', { ay: 0, dy: 40 });
  const keys = ['', '', '', ''];
  set.update = (time) => {
    const rep = clamp(S.rep) > 0.5, d = [S.dA, S.dB, S.dC], show = clamp(S.cols);
    cols.forEach((g, i) => { const h = Math.max(0.3, H0 + d[i] * K) * Math.max(0.001, back(show)); g.visible = !rep && show > 0.001; g.scale.set(g.userData.w, h, 2.2); g.position.y = 0.3 + h / 2; const up = d[i] > 0.05, dn = d[i] < -0.05; g.userData.e.material.color.set(up ? '#2E8B57' : dn ? '#E0457E' : COLS[i][2]); });
    const iv = W[0] * S.dA + W[1] * S.dB + W[2] * S.dC, ih = Math.max(0.3, H0 + iv * K) * Math.max(0.001, back(clamp(S.idx)));
    idxC.visible = !rep && S.idx > 0.001; idxC.scale.set(1.6, ih, 2.2); idxC.position.y = 0.3 + ih / 2;
    base.visible = !rep;
    const tx = [`Acción ${COLS[0][0]} · ${fmtP(S.dA)}`, `Acción ${COLS[1][0]} · ${fmtP(S.dB)}`, `Acción ${COLS[2][0]} · ${fmtP(S.dC)}`, `<b>ÍNDICE · ${fmtP(iv)}</b>`];
    [lA, lB, lC, lI].forEach((el, k) => { if (keys[k] !== tx[k]) { keys[k] = tx[k]; el.innerHTML = tx[k]; } });
    lI.classList.toggle('up', iv > 0.05); lI.classList.toggle('dn', iv < -0.05);
    // réplica
    rules.forEach((g, i) => { g.visible = rep; const h = 1.2 + W[i] * 5; g.scale.set(g.userData.w, h, 1.6); g.position.y = 0.3 + h / 2; });
    fundC.forEach((g, i) => { const b = clamp(S.build * 3 - i); g.visible = rep && b > 0.001; const h = (1.2 + W[i] * 5) * smooth(0, 1, b); g.scale.set(g.userData.w, Math.max(0.01, h), 1.6); g.position.y = 0.3 + h / 2; });
    box.visible = boxE.visible = rep; arrow.visible = rep; arrow.position.x = -0.6 + Math.sin(time * 2) * 0.15;
    const y = clamp(S.you); you.root.visible = rep && y > 0.001; you.root.scale.setScalar((2.2 / 4.82) * Math.max(0.001, back(clamp(y * 3))));
    const yv = clamp(y * 2 - 0.4), tv = clamp(y * 2 - 1);
    yc.visible = rep && yv > 0.001 && yv < 0.999; yc.position.lerpVectors(new THREE.Vector3(7.8, 2.0, 2.2), new THREE.Vector3(5.4, 3.6, -0.2), smooth(0, 1, yv)); yc.position.y += Math.sin(yv * Math.PI) * 1.4; yc.rotation.z = yv * 6;
    yt.visible = rep && tv > 0.001; yt.position.lerpVectors(new THREE.Vector3(5.4, 3.6, -0.2), new THREE.Vector3(7.7, 2.4, 2.6), smooth(0, 1, tv)); yt.position.y += Math.sin(tv * Math.PI) * 1.2; yt.rotation.set(0, -0.6 + (1 - tv) * 3, 0);
    crowd.forEach((v, i) => { const c = clamp(S.crowd * 2 - i * 0.25); v.root.visible = rep && c > 0.001; v.root.scale.setScalar((1.7 / 4.82) * Math.max(0.001, back(c))); });
  };
  return set;
}
