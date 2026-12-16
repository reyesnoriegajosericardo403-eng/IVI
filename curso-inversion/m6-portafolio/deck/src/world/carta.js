// Set «carta»: mesa de navegación con la carta de la travesía (islas azules con costa blanca, curvas de profundidad,
// rosa de los vientos, cartela), la ruta punteada de latón por los 9 puertos (banderas A–I), el barquito que avanza y
// la cámara que lo sigue. Utilería: compás, bitácora abierta, taza, catalejo y lápiz.
// S: route (0..1 ruta dibujada) · prog (0..10 posición del barco: 0 zarpar · 1..9 puertos · 10 llegada) · follow (0..1)
//    hot (resaltado) · hotI (puerto resaltado) · pins (cuántas banderas, 0..10) · lbl (cuántas etiquetas) · token · book
import { THREE, makeSet, canvasTex, roundedBox, std, phys, prng, clamp, addLabel, nightSpot, radialTex } from './kit.js';
import { sailboat } from './sea.js';
import { drawFlag, flagSVG, FLAG_LETTERS } from '../flags.js';

const FT = (px) => `700 ${px}px "InValue Titulos", Comfortaa, sans-serif`;
const FS = (px, w = 700, it = '') => `${it} ${w} ${px}px "Open Sans", sans-serif`;
const FR = (px, it = 'italic') => `${it} 500 ${px}px Fraunces, Georgia, serif`;
export const CW = 16, CH = 16 / 1.5;
// puertos en coordenadas de la carta (u a la derecha, v hacia abajo)
export const PORTS = [[0.08, 0.8], [0.17, 0.58], [0.25, 0.36], [0.36, 0.22], [0.47, 0.37], [0.55, 0.6], [0.63, 0.78], [0.73, 0.64], [0.79, 0.42], [0.87, 0.25], [0.93, 0.12]];
export const PORT_NAMES = ['Zarpar', '¿Qué quiero lograr?', 'Mi perfil', 'Datos del portafolio', 'Portafolio profesional', 'Pasiva vs. activa', 'Diversificación', 'Asset allocation', 'DCA', 'Rebalanceo', 'Llegada'];
export const portXZ = (i) => [(PORTS[i][0] - 0.5) * CW, (PORTS[i][1] - 0.5) * CH];
const SIDE = [1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 1];

function blob(g, cx, cy, R, seed, grow = 0) {
  const r = prng(seed), k = [2, 3, 5, 7].map((n) => [n, 0.05 + r() * 0.12, r() * 6.28]);
  g.beginPath();
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2; let rr = R; for (const [n, amp, ph] of k) rr += R * amp * Math.sin(n * a + ph);
    rr += grow; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.86;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.closePath();
}
function chartTex() {
  return canvasTex(2400, 1600, (g, W, H) => {
    // papel
    const pg = g.createLinearGradient(0, 0, W, H); pg.addColorStop(0, '#f3f8fb'); pg.addColorStop(1, '#e6f0f6'); g.fillStyle = pg; g.fillRect(0, 0, W, H);
    // retícula
    g.strokeStyle = 'rgba(30,79,160,.10)'; g.lineWidth = 2;
    for (let x = 60; x < W; x += 170) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 60; y < H; y += 170) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // islas: una por puerto (el puerto queda en su costa) y algunas de adorno
    const P = PORTS.map(([u, v]) => [u * W, v * H]);
    const isl = [];
    P.forEach(([x, y], i) => {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], L = Math.hypot(tx, ty) || 1;
      const nx = -ty / L * SIDE[i], ny = tx / L * SIDE[i], R = 70 + ((i * 37) % 50);
      isl.push([x + nx * R * 1.05, y + ny * R * 1.05, R, 11 + i * 7]);
    });
    [[150, 180, 150, 3], [1180, 1420, 120, 5], [1530, 1220, 70, 8], [2160, 820, 110, 13], [650, 1250, 85, 17], [1950, 1480, 60, 19], [980, 980, 55, 23], [1370, 160, 75, 29]].forEach((d) => isl.push(d));
    // curvas de profundidad
    for (const [x, y, R, s] of isl) for (const [gr, al] of [[64, 0.12], [36, 0.2], [16, 0.32]]) { blob(g, x, y, R, s, gr); g.strokeStyle = `rgba(30,111,180,${al})`; g.lineWidth = 2.5; g.stroke(); }
    g.save(); g.fillStyle = 'rgba(146,196,228,.28)'; for (const [x, y, R, s] of isl) { blob(g, x, y, R, s, 36); g.fill(); } g.restore();
    // tierra azul con costa blanca
    for (const [x, y, R, s] of isl) {
      const lg = g.createRadialGradient(x - R * 0.3, y - R * 0.3, R * 0.1, x, y, R * 1.3); lg.addColorStop(0, '#3d86c6'); lg.addColorStop(1, '#1f5f95');
      blob(g, x, y, R, s); g.fillStyle = lg; g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.stroke();
      blob(g, x, y, R * 0.55, s + 1); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; g.stroke();
      blob(g, x, y, R * 0.25, s + 2); g.stroke();
    }
    // sondeos
    const r = prng(31); g.fillStyle = 'rgba(30,79,160,.42)'; g.font = FR(26); g.textAlign = 'center';
    for (let i = 0; i < 90; i++) { const x = 90 + r() * (W - 180), y = 90 + r() * (H - 180); if (isl.some(([a, b, R]) => Math.hypot(a - x, b - y) < R * 1.5)) continue; g.fillText(String(Math.round(6 + r() * 60)), x, y); }
    // bloques
    g.setLineDash([18, 14]); g.strokeStyle = 'rgba(201,162,39,.55)'; g.lineWidth = 4;
    [0.51, 0.835].forEach((u) => { g.beginPath(); g.moveTo(u * W, 70); g.lineTo(u * W, H - 70); g.stroke(); });
    g.setLineDash([]);
    g.fillStyle = 'rgba(11,34,54,.62)'; g.font = FS(30, 800); g.textAlign = 'center';
    [[0.3, 'BLOQUE I · PLANEAR LA TRAVESÍA'], [0.673, 'BLOQUE II · ELEGIR EL RUMBO'], [0.915, 'BLOQUE III']].forEach(([u, t]) => { g.fillText(t, u * W, 104); });
    g.font = FS(24, 700); g.fillText('MANTENER EL RUMBO', 0.915 * W, 136);
    // rosa de los vientos
    const rx = 0.36 * W, ry = 0.74 * H, RR = 170;
    g.save(); g.translate(rx, ry);
    for (const [rad, al] of [[RR, 0.5], [RR * 0.82, 0.35]]) { g.beginPath(); g.arc(0, 0, rad, 0, 7); g.strokeStyle = `rgba(11,34,54,${al})`; g.lineWidth = 3; g.stroke(); }
    for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2, l = i % 6 ? 10 : 22; g.beginPath(); g.moveTo(Math.cos(a) * RR, Math.sin(a) * RR); g.lineTo(Math.cos(a) * (RR - l), Math.sin(a) * (RR - l)); g.strokeStyle = 'rgba(11,34,54,.5)'; g.lineWidth = 2; g.stroke(); }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2, L = i % 4 === 0 ? RR * 0.95 : i % 2 ? RR * 0.45 : RR * 0.68, wd = i % 4 === 0 ? 22 : 14;
      [[1, i % 2 ? '#C9A227' : '#14325a'], [-1, i % 2 ? '#e7cf7a' : '#2C6FB7']].forEach(([sd, c]) => { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.lineTo(Math.cos(a + sd * 0.5) * wd, Math.sin(a + sd * 0.5) * wd); g.closePath(); g.fillStyle = c; g.fill(); });
    }
    g.fillStyle = '#14325a'; g.font = FT(48); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N', 0, -RR - 34);
    g.restore(); g.textBaseline = 'alphabetic';
    // cartela
    const cx0 = 0.69 * W, cy0 = 0.86 * H, cw = 0.27 * W, chh = 0.105 * H;
    g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(cx0, cy0, cw, chh); g.strokeStyle = '#14325a'; g.lineWidth = 4; g.strokeRect(cx0, cy0, cw, chh); g.lineWidth = 1.5; g.strokeRect(cx0 + 10, cy0 + 10, cw - 20, chh - 20);
    g.fillStyle = '#14325a'; g.textAlign = 'center'; g.font = FT(46); g.fillText('Carta de la travesía', cx0 + cw / 2, cy0 + 70);
    g.font = FS(24, 600); g.fillStyle = '#3d5466'; g.fillText('InValue · Módulo 6 · Portafolio de inversión · escala ilustrativa', cx0 + cw / 2, cy0 + 120);
    // marco con regla alterna
    g.fillStyle = '#14325a'; g.fillRect(0, 0, W, 30); g.fillRect(0, H - 30, W, 30); g.fillRect(0, 0, 30, H); g.fillRect(W - 30, 0, 30, H);
    g.fillStyle = '#ffffff'; for (let x = 30, k = 0; x < W - 30; x += 85, k++) if (k % 2) { g.fillRect(x, 8, 85, 14); g.fillRect(x, H - 22, 85, 14); }
    for (let y = 30, k = 0; y < H - 30; y += 85, k++) if (k % 2) { g.fillRect(8, y, 14, 85); g.fillRect(W - 22, y, 14, 85); }
    // anclas en los puertos de salida y llegada
    [[0, 'Puerto de salida'], [10, 'Puerto de llegada']].forEach(([i, t]) => { const [x, y] = P[i]; g.fillStyle = '#14325a'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.font = FS(24, 800); g.textAlign = i ? 'right' : 'left'; g.fillText(t, x + (i ? -26 : 26), y + 46); });
  });
}
function planks() {
  return canvasTex(1024, 1024, (c, w, h) => {
    const r = prng(4);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, base = 92 + r() * 26;
      c.fillStyle = `rgb(${base + 36},${base - 6},${base - 42})`; c.fillRect(x, 0, 128, h);
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(50,24,8,${0.05 + r() * 0.08})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const xx = x + r() * 128; c.moveTo(xx, 0); c.bezierCurveTo(xx + 8, h * 0.3, xx - 8, h * 0.6, xx + 4, h); c.stroke(); }
      c.fillStyle = 'rgba(30,14,4,.55)'; c.fillRect(x, 0, 3, h);
    }
  }, { repeat: true });
}
function flagTex(L) { return canvasTex(192, 136, (g, w, h) => { g.clearRect(0, 0, w, h); drawFlag(g, L, 4, 4, w - 8, h - 8); }); }
function pin(L) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.0, 8), std('#c9a227', { metalness: 0.9, roughness: 0.3 })); pole.position.y = 0.5; g.add(pole);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), std('#c9a227', { metalness: 0.9, roughness: 0.3 })); head.position.y = 1.02; g.add(head);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.35, 8, 1), new THREE.MeshStandardMaterial({ map: flagTex(L), transparent: true, side: THREE.DoubleSide, roughness: 0.7 })); fl.position.set(0.27, 0.8, 0); g.add(fl);
  g.userData.fl = fl;
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function compass() {
  const g = new THREE.Group(), brass = std('#c9a227', { metalness: 0.95, roughness: 0.28 });
  const box = new THREE.Mesh(roundedBox(1.9, 0.3, 1.9, 0.12), std('#5b3a22', { roughness: 0.5 })); box.position.y = 0.15; g.add(box);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.86, 0.14, 40), brass); ring.position.y = 0.36; g.add(ring);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.74, 48), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (c, w) => { c.fillStyle = '#f6f0de'; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; c.strokeStyle = '#14325a'; c.lineWidth = i % 9 ? 1.5 : 4; c.beginPath(); c.moveTo(Math.cos(a) * 118, Math.sin(a) * 118); c.lineTo(Math.cos(a) * (i % 9 ? 106 : 96), Math.sin(a) * (i % 9 ? 106 : 96)); c.stroke(); } c.fillStyle = '#14325a'; c.font = FT(34); c.textAlign = 'center'; c.textBaseline = 'middle'; [['N', 0, -78], ['S', 0, 80], ['E', 80, 0], ['O', -80, 0]].forEach(([t, x, y]) => c.fillText(t, x, y)); }), roughness: 0.5 }));
  dial.rotation.x = -Math.PI / 2; dial.position.y = 0.44; g.add(dial);
  const needle = new THREE.Group(); needle.position.y = 0.47; g.add(needle);
  const nS = new THREE.Shape(); nS.moveTo(0, 0.6); nS.lineTo(0.07, 0); nS.lineTo(-0.07, 0); nS.closePath();
  const n1 = new THREE.Mesh(new THREE.ShapeGeometry(nS), new THREE.MeshStandardMaterial({ color: '#D7263D' })); n1.rotation.x = -Math.PI / 2; needle.add(n1);
  const n2 = n1.clone(); n2.material = new THREE.MeshStandardMaterial({ color: '#14325a' }); n2.rotation.z = Math.PI; needle.add(n2);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.76, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: 0.9, roughness: 0.05, transparent: true, opacity: 0.25 })); glass.scale.y = 0.25; glass.position.y = 0.42; g.add(glass);
  g.userData.needle = needle;
  return g;
}
function dividers() {
  const g = new THREE.Group(), m = std('#d6dbe1', { metalness: 0.95, roughness: 0.22 });
  [-1, 1].forEach((sd) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.006, 2.2, 8), m); leg.rotation.z = Math.PI / 2 + sd * 0.16; leg.position.set(0, 0.05, sd * 0.17); g.add(leg); });
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 16), std('#c9a227', { metalness: 0.9, roughness: 0.3 })); hinge.position.set(-1.1, 0.06, 0); g.add(hinge);
  return g;
}
function logbook() {
  const g = new THREE.Group();
  const cover = new THREE.Mesh(roundedBox(3.4, 0.08, 2.3, 0.03), std('#5a1f24', { roughness: 0.6 })); cover.position.y = 0.04; g.add(cover);
  const pageT = (side) => canvasTex(512, 700, (c, w, h) => {
    c.fillStyle = '#f7f0de'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(30,79,160,.28)'; c.lineWidth = 2; for (let y = 120; y < h - 20; y += 44) { c.beginPath(); c.moveTo(28, y); c.lineTo(w - 28, y); c.stroke(); }
    c.strokeStyle = 'rgba(215,38,61,.4)'; c.beginPath(); c.moveTo(96, 40); c.lineTo(96, h - 20); c.stroke();
    c.fillStyle = '#14325a';
    if (side) { c.font = FT(52); c.fillText('Bitácora', 40, 84); c.font = FR(30); ['Meta: enganche', '$300,000 · 5 años', 'Perfil: moderado', 'Cetes · 28.6 %', 'Deuda · 19.3 %', 'ETF México · 26.4 %'].forEach((t, i) => c.fillText(t, 110, 154 + i * 44)); }
    else { c.font = FR(30); ['ETF global · 15.6 %', 'La Espiga · 6.4 %', 'Efectivo · 3.8 %', '', 'Revisar: anual', 'Umbral: ±5 pp'].forEach((t, i) => c.fillText(t, 110, 110 + i * 44)); }
  });
  [-1, 1].forEach((sd) => { const pg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.15), new THREE.MeshStandardMaterial({ map: pageT(sd < 0), roughness: 0.85 })); pg.rotation.x = -Math.PI / 2; pg.rotation.y = sd * 0.06; pg.position.set(sd * 0.82, 0.1 + 0.02, 0); g.add(pg); });
  const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.9), std('#C9A227')); ribbon.rotation.x = -Math.PI / 2; ribbon.position.set(0.1, 0.13, 1.4); g.add(ribbon);
  return g;
}
function mug() {
  const g = new THREE.Group(), m = phys('#14325a', { roughness: 0.35, clearcoat: 0.6 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.85, 28), m); b.position.y = 0.42; g.add(b);
  const cof = new THREE.Mesh(new THREE.CircleGeometry(0.39, 24), std('#3b2314')); cof.rotation.x = -Math.PI / 2; cof.position.y = 0.76; g.add(cof);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 20), m); h.position.set(0.48, 0.45, 0); g.add(h);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.425, 0.425, 0.1, 28), std('#C9A227', { metalness: 0.6 })); band.position.y = 0.6; g.add(band);
  return g;
}
function spyglass() {
  const g = new THREE.Group(), brass = std('#c9a227', { metalness: 0.95, roughness: 0.25 }), lea = std('#5b3a22', { roughness: 0.6 });
  [[0.16, 1.4, -0.7, brass], [0.13, 1.1, 0.55, lea], [0.1, 0.9, 1.5, brass]].forEach(([r, l, x, m]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 20), m); c.rotation.z = Math.PI / 2; c.position.set(x, r, 0); g.add(c); });
  return g;
}

export const CT_CAM = {
  over: { az: 0, el: 66, dist: 17.6, tx: 0, ty: 0, tz: 0.5, fov: 32, shift: 0, follow: 0 },
  overL: { az: 0, el: 64, dist: 18.5, tx: -0.4, ty: 0, tz: 0.5, fov: 32, shift: 360, follow: 0 },
  port: { az: -14, el: 46, dist: 6.4, tx: 0, ty: 0, tz: 0, fov: 32, shift: 300, follow: 1 },
  portIn: { az: -26, el: 34, dist: 9.5, tx: 0, ty: 0, tz: 0, fov: 32, shift: 300, follow: 1 },
  book: { az: 8, el: 50, dist: 6.8, tx: -10.2, ty: 0, tz: 4.2, fov: 32, shift: 420, follow: 0 },
  table: { az: -22, el: 38, dist: 22, tx: 0, ty: 0, tz: 1, fov: 32, shift: 0, follow: 0 },
};

export function makeCarta() {
  const set = makeSet('carta', { fov: 32, shadow: 14, key: 2.0, keyPos: [-6, 14, 8], hemi: 1.05, sky: '#f4f8ff', ground: '#4a3424', rim: 0.9, fog: ['#e9f2f8', 40, 90], S: { ...CT_CAM.over, drift: 0.6 }, dragK: 0.3 });
  const S = set.S; Object.assign(S, { route: 1, prog: 0, follow: 0, hot: 0, hotI: 1, pins: 10, lbl: 0, lbl0: 0, one: -1, oneA: 0, token: 1, book: 1 });
  const sc = set.scene;
  const wood = planks(); wood.repeat.set(4, 3);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), std('#ffffff', { map: wood, roughness: 0.55 })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; sc.add(table);
  const paper = new THREE.Mesh(new THREE.BoxGeometry(CW + 0.12, 0.02, CH + 0.12), std('#e9e0c8', { roughness: 0.9 })); paper.position.y = 0.01; paper.receiveShadow = true; sc.add(paper);
  const chartM = new THREE.MeshStandardMaterial({ map: chartTex(), roughness: 0.82 }); chartM.userData.nightGlow = 0.42; chartM.userData.nightGlowColor = '#ffe1b0';
  const chart = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), chartM); chart.rotation.x = -Math.PI / 2; chart.position.y = 0.022; chart.receiveShadow = true; sc.add(chart);
  // pesas de latón en las esquinas
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.34, 24), std('#c9a227', { metalness: 0.9, roughness: 0.3 })); w.position.set(a * (CW / 2 - 0.25), 0.19, b * (CH / 2 - 0.25)); w.castShadow = true; sc.add(w); });
  // ruta punteada (instancias a lo largo de la curva)
  const pts = PORTS.map((_, i) => { const [x, z] = portXZ(i); return new THREE.Vector3(x, 0.04, z); });
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
  const ND = 260, dash = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.02, 0.05), std('#C9A227', { metalness: 0.7, roughness: 0.3, emissive: '#5a4300', emissiveIntensity: 0.2 }), ND);
  const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < ND; i++) { const t = (i + 0.5) / ND, p = curve.getPointAt(t), tg = curve.getTangentAt(t); qq.setFromAxisAngle(up, Math.atan2(-tg.z, tg.x)); m4.compose(p, qq, one); dash.setMatrixAt(i, m4); }
  dash.count = ND; sc.add(dash);
  // arc-length de cada puerto (para revelar la ruta hasta un puerto)
  const LUT = curve.getLengths(400), total = LUT[LUT.length - 1];
  const tOf = (i) => i / (PORTS.length - 1);
  // banderas
  const pins = FLAG_LETTERS.map((L, k) => { const p = pin(L); const [x, z] = portXZ(k + 1); p.position.set(x, 0.03, z); sc.add(p); return p; });
  // resaltado del puerto: relleno turquesa, contorno blanco y pulsos
  const hl = new THREE.Group(); sc.add(hl);
  const fill = new THREE.Mesh(new THREE.CircleGeometry(0.62, 48), new THREE.MeshBasicMaterial({ color: '#3fd1c7', transparent: true, opacity: 0, depthWrite: false })); fill.rotation.x = -Math.PI / 2; fill.position.y = 0.03; fill.userData.noNight = true; hl.add(fill);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.66, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.032; ring.userData.noNight = true; hl.add(ring);
  const pulses = [0, 1, 2].map(() => { const p = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.56, 48), new THREE.MeshBasicMaterial({ color: '#3fd1c7', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); p.rotation.x = -Math.PI / 2; p.position.y = 0.034; p.userData.noNight = true; hl.add(p); return p; });
  // barquito
  const token = sailboat({ simple: true, num: '', stripe: '#14325a', stripe2: '#1695A8', pennant: '#D7263D' }); token.scale.setScalar(0.11);
  const tokG = new THREE.Group(); tokG.add(token); sc.add(tokG);
  const tokSh = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshBasicMaterial({ map: radialTex('rgba(0,0,0,.35)'), transparent: true, depthWrite: false })); tokSh.rotation.x = -Math.PI / 2; tokSh.position.y = 0.035; tokG.add(tokSh);
  // utilería
  const cp = compass(); cp.position.set(10.0, 0, 2.6); cp.rotation.y = 0.3; sc.add(cp);
  const dv = dividers(); dv.position.set(4.6, 0.03, 4.6); dv.rotation.y = 0.5; sc.add(dv);
  const lb = logbook(); lb.position.set(-10.4, 0, 4.0); lb.rotation.y = 0.12; sc.add(lb);
  const mg = mug(); mg.position.set(10.3, 0, -3.6); sc.add(mg);
  const sg = spyglass(); sg.position.set(-10.6, 0, -3.4); sg.rotation.y = -0.4; sc.add(sg);
  const pencil = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 6), std('#F4C430')); pencil.rotation.set(0, 0.8, Math.PI / 2); pencil.position.set(-6.4, 0.07, 5.0); sc.add(pencil);
  sc.traverse((m) => { if (m.isMesh && m !== table && m !== chart && m !== paper && !m.userData.noNight) m.castShadow = true; });
  nightSpot(set, 0, 0.5, { h: 14, r: 7.5, col: '#ffd08a', k: 0.9 });
  const lamp = new THREE.PointLight('#ffcf8a', 0, 30, 1.4); lamp.position.set(0, 9, 1); sc.add(lamp);
  // etiquetas de los puertos
  PORT_NAMES.forEach((n, i) => {
    const [x, z] = portXZ(i), L = FLAG_LETTERS[i - 1];
    addLabel(set, `${L ? flagSVG(L, 34, 24) : ''}<b>${i && i < 10 ? i + ' · ' : ''}${n}</b>`, new THREE.Vector3(x, i && i < 10 ? 1.25 : 0.4, z), 'l_p' + i, 'light pin m6-port');
  });
  set.spots = { book: [-10.4, 0.2, 4.0] };
  const tk = new THREE.Vector3();
  set.followPos = () => tk;
  set.curve = curve;
  set.update = (time) => {
    const N = S.night || 0, F = clamp(S.fade);
    // ruta revelada por longitud
    dash.count = Math.round(clamp(S.route) * ND);
    // banderas que aparecen y ondean
    pins.forEach((p, k) => { const v = clamp(S.pins - k); p.visible = v > 0.01; p.scale.setScalar(Math.max(0.001, v) * (1 + (S.hot > 0.01 && Math.round(S.hotI) === k + 1 ? 0.35 * S.hot : 0))); const fp = p.userData.fl.geometry.attributes.position; for (let i = 0; i < fp.count; i++) { const x = fp.getX(i); fp.setZ(i, Math.sin(x * 9 + time * 4 + k) * 0.03 * (x + 0.25)); } fp.needsUpdate = true; });
    for (let i = 0; i < PORTS.length; i++) S['l_p' + i] = Math.max(i >= S.lbl0 - 0.01 ? clamp(S.lbl - i) : 0, Math.round(S.one) === i ? clamp(S.oneA) : 0);
    // barquito sobre la ruta
    const t = clamp(S.prog / (PORTS.length - 1), 0, 1), pt = curve.getPoint(t), tg = curve.getTangent(Math.min(0.999, Math.max(0.001, t)));
    tk.set(pt.x, 0, pt.z);
    tokG.position.set(pt.x, 0.05 + Math.sin(time * 2) * 0.012, pt.z);
    tokG.rotation.set(Math.sin(time * 1.6) * 0.05, Math.atan2(-tg.z, tg.x), 0);
    tokG.visible = S.token > 0.01; tokG.scale.setScalar(Math.max(0.001, S.token));
    // resaltado
    const hi = Math.round(S.hotI), [hx, hz] = portXZ(Math.max(0, Math.min(10, hi)));
    hl.position.set(hx, 0, hz);
    fill.material.opacity = 0.32 * S.hot * F; ring.material.opacity = 0.9 * S.hot * F;
    pulses.forEach((p, i) => { const ph = (time * 0.6 + i / 3) % 1; p.scale.setScalar(1 + ph * 1.8); p.material.opacity = (1 - ph) * 0.8 * S.hot * F; });
    cp.userData.needle.rotation.y = Math.sin(time * 0.7) * 0.12 + 0.2;
    lamp.intensity = 60 * N;
    lb.visible = S.book > 0.01;
  };
  return set;
}
