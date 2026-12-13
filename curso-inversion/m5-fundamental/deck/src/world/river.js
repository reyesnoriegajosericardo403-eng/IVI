// Set «river»: el río del tiempo del DCF. Sobre un malecón, cinco pilas de monedas = los flujos de caja libre de La Espiga
// (años 1 a 5) y un bloque de 16 pilas = el valor terminal. Un anillo de luz sale del portal «Hoy» y, al pasar, encoge
// cada pila a su valor presente; queda la silueta de lo que valía en el futuro.
// Parámetros: show (crecen las pilas) · tv (crece el valor terminal) · disc (0 futuro → 1 presente; mueve el anillo)
// · arch (portal) · l_y (etiquetas de los años) · l_tv · l_today
// drive = { on, f: [6], p: [6] } (pesos; el último es el valor terminal): el simulador del DCF manda sobre las alturas.
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, clamp, back, addLabel } from './kit.js';
import { FT, FS, coin } from './props.js';

export const RV_CAM = {
  wide: { az: 0, el: 17, dist: 44, tx: 2.5, ty: 2.6, tz: 0, shift: 0 },
  right: { az: -10, el: 16, dist: 44, tx: 3, ty: 2.6, tz: 0, shift: 300 },
  years: { az: -6, el: 14, dist: 30, tx: -2, ty: 2.2, tz: 0, shift: 0 },
  today: { az: 18, el: 12, dist: 18, tx: -10, ty: 2.4, tz: 0, shift: 0 },
  tv: { az: -16, el: 18, dist: 30, tx: 9, ty: 2.8, tz: 0, shift: 0 },
  sim: { az: 0, el: 22, dist: 50, tx: 3, ty: 1.2, tz: 0, shift: 0 },
  coverIn: { az: 30, el: 8, dist: 14, tx: -6, ty: 2.0, tz: 0, shift: 0 },
  cover: { az: -14, el: 16, dist: 42, tx: 3, ty: 2.4, tz: 0, shift: 380 },
};
// valores del caso base (pesos)
export const FCF = [56710.0, 60112.6, 63719.36, 67542.52, 71595.07];
export const PV = [51554.55, 49679.83, 47873.30, 46132.44, 44454.95];
export const TV = 1053470.3, PVTV = 654121.8;
const K = 3.2 / 71595; // altura por peso
const XS = [-6, -2.5, 1, 4.5, 8], X_TODAY = -12.5, X_TV = 15;
const R = 0.62;
const fmt = (n) => Math.round(n).toLocaleString('es-MX');

function grooveTex() {
  return canvasTex(64, 64, (c, W, H) => {
    c.fillStyle = '#e7b552'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(120,70,10,.38)'; c.fillRect(0, H - 9, W, 9);
    c.fillStyle = 'rgba(255,240,190,.55)'; c.fillRect(0, 0, W, 6);
  }, { repeat: true });
}
function flowTex() {
  return canvasTex(512, 128, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5fbcf0'); g.addColorStop(0.5, '#3fa9f5'); g.addColorStop(1, '#2a8fd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 4;
    for (let i = 0; i < 26; i++) { const x = (i * 97) % W, y = 14 + ((i * 37) % (H - 28)); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y - 6, x + 46, y); c.stroke(); }
  }, { repeat: true });
}
function plaqueTex(txt, col = '#0A2B42') {
  return canvasTex(320, 110, (c, W, H) => {
    c.fillStyle = col; roundRectPath(c, 4, 4, W - 8, H - 8, 22); c.fill();
    c.fillStyle = '#fff'; c.font = FT(60); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, H / 2 + 3);
  });
}

function stack(tex) {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ map: tex, metalness: 0.75, roughness: 0.32, clearcoat: 0.5 });
  const geo = new THREE.CylinderGeometry(R, R, 1, 40, 1); geo.translate(0, 0.5, 0);
  const body = new THREE.Mesh(geo, m); body.castShadow = true; body.receiveShadow = true; g.add(body);
  const top = coin('$', { r: R + 0.02, th: 0.1 }); top.castShadow = true; g.add(top);
  const ghost = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#ffe3a0', transparent: true, opacity: 0, depthWrite: false, roughness: 0.2, clearcoat: 1 }));
  ghost.scale.set(1.03, 1, 1.03); ghost.userData.noNight = true; g.add(ghost);
  g.userData = { body, top, ghost, tex };
  return g;
}

export function makeRiver() {
  const set = makeSet('river', { fov: 30, shadow: 26, key: 1.9, keyPos: [6, 18, 12], hemi: 1.15, sky: '#f6fbff', ground: '#b8cad8', rim: 1.0, fog: ['#eef6fc', 70, 150], S: { ...RV_CAM.wide, drift: 0.7 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { show: 0, tv: 0, disc: 0, arch: 0, l_y: 0, l_tv: 0, l_today: 0 });
  set.drive = { on: 0, f: [...FCF, TV], p: [...PV, PVTV] };
  nightSpot(set, X_TODAY, 0, { r: 3, h: 12, k: 1 }); nightSpot(set, 1, 0, { r: 6, h: 14, k: 0.8 }); nightSpot(set, X_TV, 0, { r: 4, h: 14, k: 0.8 });

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 120), std('#e8f1f8', { roughness: 0.9 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);
  const pier = new THREE.Mesh(new THREE.BoxGeometry(38, 0.32, 7.6), std('#f7fafc', { roughness: 0.6 })); pier.position.set(3, 0.16, -0.6); pier.receiveShadow = true; sc.add(pier);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(38, 0.12, 0.3), std('#c9d6e0')); edge.position.set(3, 0.36, 3.15); sc.add(edge);
  const flow = flowTex(); flow.repeat.set(8, 1);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(60, 3.6), new THREE.MeshStandardMaterial({ map: flow, roughness: 0.15, metalness: 0.05 })); river.rotation.x = -Math.PI / 2; river.position.set(3, 0.04, 5.2); river.receiveShadow = true; river.userData.noNight = true; sc.add(river);
  // línea del tiempo pintada en el malecón
  const line = new THREE.Mesh(new THREE.BoxGeometry(33, 0.02, 0.12), std('#3FA9F5', { emissive: '#3FA9F5', emissiveIntensity: 0.3 })); line.position.set(2, 0.33, 2.2); sc.add(line);

  // portal «Hoy»
  const archG = new THREE.Group(); archG.position.set(X_TODAY, 0.32, -0.6); sc.add(archG);
  const goldM = phys('#D9A441', { metalness: 0.95, roughness: 0.25, clearcoat: 0.6 });
  const arc = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.2, 16, 48, Math.PI), goldM); arc.position.y = 2.2; arc.rotation.y = Math.PI / 2; arc.castShadow = true; archG.add(arc);
  [-2.2, 2.2].forEach((z) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 2.2, 16), goldM); p.position.set(0, 1.1, z); p.castShadow = true; archG.add(p); });
  const portal = new THREE.Mesh(new THREE.CircleGeometry(2.0, 40, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#7fd0ff', transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  portal.position.y = 2.2; portal.rotation.y = Math.PI / 2; portal.userData.noNight = true; archG.add(portal);
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.2), portal.material); fill.position.y = 1.1; fill.rotation.y = Math.PI / 2; archG.add(fill);
  const todayP = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.69), new THREE.MeshStandardMaterial({ map: plaqueTex('Hoy', '#D9A441'), transparent: true })); todayP.rotation.x = -Math.PI / 2; todayP.position.set(X_TODAY, 0.34, 2.2); sc.add(todayP);
  addLabel(set, '<b>Hoy</b><small>aquí se suma todo</small>', new THREE.Vector3(X_TODAY, 5.2, -0.6), 'l_today', 'light');

  // anillo que «descuenta»
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.09, 12, 64), new THREE.MeshBasicMaterial({ color: '#7fd0ff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  ring.rotation.y = Math.PI / 2; ring.position.set(X_TODAY, 2.4, -0.6); ring.userData.noNight = true; sc.add(ring);
  const sheet = new THREE.Mesh(new THREE.CircleGeometry(3.3, 48), new THREE.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide }));
  sheet.rotation.y = Math.PI / 2; sheet.userData.noNight = true; ring.add(sheet);

  // pilas de los años 1 a 5 (la textura de canvas guarda su «job» en userData, que no se puede clonar)
  const cloneTex = (src) => { const ud = src.userData; src.userData = {}; const t = src.clone(); src.userData = ud; t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const tex = grooveTex();
  const years = XS.map((x, i) => {
    const t = cloneTex(tex);
    const g = stack(t); g.position.set(x, 0.32, -0.6); sc.add(g);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.55), new THREE.MeshStandardMaterial({ map: plaqueTex('Año ' + (i + 1)), transparent: true })); pl.rotation.x = -Math.PI / 2; pl.position.set(x, 0.34, 2.2); sc.add(pl);
    const el = addLabel(set, `<b>Año ${i + 1}</b><small class="rv">$0</small>`, () => g.localToWorld(new THREE.Vector3(0, g.userData.h + 0.9, 0)), 'l_y', 'light');
    g.userData.el = el.querySelector('.rv'); g.userData.last = null; g.userData.h = 0;
    return g;
  });
  // bloque del valor terminal (4 × 4 pilas)
  const tvG = new THREE.Group(); tvG.position.set(X_TV, 0.32, -0.9); sc.add(tvG);
  const tvs = [];
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const t = cloneTex(tex); const g = stack(t); g.position.set((a - 1.5) * 1.36, 0, (b - 1.5) * 1.36); tvG.add(g); tvs.push(g); }
  const tvPl = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.62), new THREE.MeshStandardMaterial({ map: plaqueTex('Año 6 → ∞', '#7B5BD6'), transparent: true })); tvPl.rotation.x = -Math.PI / 2; tvPl.position.set(X_TV, 0.34, 2.5); sc.add(tvPl);
  const tvEl = addLabel(set, '<b>Valor terminal</b><small class="rv">$0</small>', () => tvG.localToWorld(new THREE.Vector3(0, tvG.userData.h + 1.0, 0)), 'l_tv', 'light');
  tvG.userData = { el: tvEl.querySelector('.rv'), last: null, h: 0 };

  const HMAX = 8.5; // tope de altura (con supuestos extremos el valor terminal se dispara)
  const setH = (g, h, f, d) => {
    const b = g.userData; h = Math.min(HMAX, h); f = Math.min(HMAX, f);
    b.body.scale.y = Math.max(0.001, h); b.top.position.y = h + 0.05; b.top.visible = h > 0.02;
    b.tex.repeat.set(1, Math.max(1, h * 7));
    b.ghost.scale.y = Math.max(0.001, f); b.ghost.material.opacity = clamp(d) * 0.3 * (f > h + 0.05 ? 1 : 0);
    g.userData.h = h;
  };
  set.update = (time) => {
    const D = set.drive, f = D.on ? D.f : [...FCF, TV], p = D.on ? D.p : [...PV, PVTV];
    const show = clamp(S.show), tvk = clamp(S.tv), disc = clamp(S.disc);
    flow.offset.x = -time * 0.05;
    // anillo: recorre el futuro mientras disc va de 0 a 1
    const rx = X_TODAY - 1.5 + (X_TV + 5 - X_TODAY + 1.5) * disc;
    const ringOn = disc > 0.005 && disc < 0.995 && !D.on;
    ring.material.opacity = ringOn ? 0.9 : 0; sheet.material.opacity = ringOn ? 0.18 : 0; ring.position.x = rx;
    const dOf = (x) => (D.on ? 1 : clamp((rx - x) / 2.2 + 0.5));
    years.forEach((g, i) => {
      const d = dOf(XS[i]), v = f[i] + (p[i] - f[i]) * d, gr = back(clamp(show * 1.4 - i * 0.1));
      setH(g, v * K * gr, f[i] * K * gr, d);
      const r = Math.round(v * clamp(show * 3)); if (r !== g.userData.last) { g.userData.last = r; g.userData.el.textContent = '$' + fmt(r); }
    });
    const dT = dOf(X_TV), vT = f[5] + (p[5] - f[5]) * dT, grT = back(tvk);
    tvs.forEach((g) => setH(g, (vT / 16) * K * grT, (f[5] / 16) * K * grT, dT));
    tvG.userData.h = Math.min(HMAX, (vT / 16) * K * grT);
    const rT = Math.round(vT); if (rT !== tvG.userData.last) { tvG.userData.last = rT; tvG.userData.el.textContent = '$' + fmt(rT); }
    archG.scale.setScalar(Math.max(0.001, back(clamp(S.arch))));
    portal.material.opacity = clamp(S.arch) * (0.18 + 0.06 * Math.sin(time * 2));
  };
  return set;
}
