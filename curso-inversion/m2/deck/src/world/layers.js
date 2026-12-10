// Set «layers»: dos torres de capas de cristal. Precio (azul, se mueve) y valor (dorado, firme). Cada capa cae del cielo.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, clamp, back, smooth, addLabel } from './kit.js';

export const PRICE_L = ['Órdenes', 'Oferta y demanda', 'Noticias', 'Precio observado hoy'];
export const VALUE_L = ['Flujos de efectivo futuros', 'Crecimiento esperado', 'Riesgo y tiempo', 'Valor presente estimado'];

function capTex(t, col) { return canvasTex(512, 128, (c, w, h) => { c.fillStyle = col; roundRectPath(c, 0, 0, w, h, 30); c.fill(); c.fillStyle = '#fff'; c.font = '700 82px "InValue Titulos", Comfortaa'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, w / 2, h / 2 + 5); }); }
function tower(labels, col, glassCol, cap) {
  const g = new THREE.Group(), slabs = [];
  const matB = new THREE.MeshPhysicalMaterial({ color: glassCol, roughness: 0.12, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false });
  const edge = new THREE.MeshBasicMaterial({ color: col });
  labels.forEach((l, i) => {
    const s = new THREE.Group(); s.position.y = 0.4 + i * 0.95; g.add(s);
    const m = new THREE.Mesh(roundedBox(4.2, 0.7, 2.6, 0.12), matB.clone()); m.renderOrder = 1; s.add(m);
    const e = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.05, 0.05), edge); e.position.set(0, -0.33, 1.29); s.add(e);
    slabs.push(s);
  });
  const c = new THREE.Group(); c.position.y = 0.4 + labels.length * 0.95 + 0.2; g.add(c);
  const cm = new THREE.Mesh(roundedBox(4.6, 1.0, 2.9, 0.18), phys(col, { roughness: 0.3, clearcoat: 0.8 })); c.add(cm);
  const ct = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.95), new THREE.MeshBasicMaterial({ map: capTex(cap, col), transparent: true })); ct.position.z = 1.46; c.add(ct);
  slabs.push(c);
  return { g, slabs };
}

export function makeLayers() {
  const set = makeSet('layers', { fov: 30, shadow: 12, key: 2.4, keyPos: [4, 12, 10], hemi: 1.1, sky: '#ffffff', ground: '#6a7a8a', rim: 1.3, S: { az: 0, el: 12, dist: 20, tx: 0, ty: 2.6, drift: 0.8 }, dragK: 0.45 });
  const S = set.S; Object.assign(S, { pre: 0, val: 0, jitter: 1, caps: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const P = tower(PRICE_L, '#1A84C4', '#cfe6f7', 'Precio'); P.g.position.x = -3.4; sc.add(P.g);
  const V = tower(VALUE_L, '#C8902E', '#f8e8c4', 'Valor'); V.g.position.x = 3.4; sc.add(V.g);
  [P.g, V.g].forEach((g) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.1, 0.12, 48), phys('#ffffff', { roughness: 0.3 })); b.position.y = 0.0; g.add(b); });
  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });
  PRICE_L.forEach((l, i) => addLabel(set, l, () => P.slabs[i].localToWorld(new THREE.Vector3(0, 0, 1.35)), 'l_p' + i, 'light', { ay: -50 }));
  VALUE_L.forEach((l, i) => addLabel(set, l, () => V.slabs[i].localToWorld(new THREE.Vector3(0, 0, 1.35)), 'l_v' + i, 'light', { ay: -50 }));
  set.update = (time) => {
    // tapa (i = 4): aparece con S.caps y sube conforme entran las capas; capas: entran deslizándose desde afuera
    const drop = (sl, k, i, jit, side) => {
      if (i === 4) { const c = clamp(S.caps); sl.visible = c > 0.001; sl.scale.setScalar(Math.max(0.001, back(c))); sl.position.y = 0.6 + Math.min(4, Math.max(0, k)) * 0.95 + (jit ? Math.sin(time * 3.1) * 0.06 : 0); sl.position.x = jit ? Math.sin(time * 2.3) * 0.08 : 0; return; }
      const kk = clamp(k - i); sl.visible = kk > 0.001; const e = smooth(0, 1, kk);
      sl.position.y = 0.4 + i * 0.95 + (jit ? Math.sin(time * 3.1 + i * 1.7) * 0.06 : 0);
      sl.position.x = side * (1 - e) * 9 + (jit ? Math.sin(time * 2.3 + i) * 0.08 : 0); sl.rotation.y = (jit ? Math.sin(time * 1.7 + i) * 0.04 : 0) + side * (1 - e) * 0.6;
      sl.children[0].material.opacity = 0.55 * e;
    };
    P.slabs.forEach((s, i) => drop(s, S.pre, i, S.jitter > 0.5, -1));
    V.slabs.forEach((s, i) => drop(s, S.val, i, false, 1));
    ['l_p', 'l_v'].forEach((k, j) => { for (let i = 0; i < 4; i++) S[k + i] = clamp((j ? S.val : S.pre) - i - 0.6) * 2.5 > 1 ? 1 : clamp(((j ? S.val : S.pre) - i - 0.6) * 2.5); });
  };
  return set;
}
