// Set «charts»: gráficas 3D. Tres grupos que se prenden por separado:
//  bars    → rendimiento: torre de $1,000 contra torre de $1,100 (la moneda extra brilla).
//  pv      → precio vs valor: línea de valor intrínseco y línea de precio que la cruza (zonas verde/roja).
//  candles → análisis gráfico: velas, volumen, lupas de precio/volumen/periodo y el futuro en niebla.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, back, smooth, addLabel } from './kit.js';
import { magnifier } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;

function coinStack(n, glowTop) {
  const g = new THREE.Group(), coins = [];
  const geo = new THREE.CylinderGeometry(0.95, 0.95, 0.2, 48);
  const tex = canvasTex(256, 256, (c, w) => { c.fillStyle = '#E3B04B'; c.fillRect(0, 0, w, w); c.strokeStyle = '#C8902E'; c.lineWidth = 14; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 20, 0, 7); c.stroke(); c.fillStyle = '#9a6a16'; c.font = F(800, 92); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$100', w / 2, w / 2 + 4); });
  const faceM = new THREE.MeshPhysicalMaterial({ map: tex, metalness: 0.9, roughness: 0.3 }), sideM = gold();
  for (let i = 0; i < n; i++) {
    const top = glowTop && i === n - 1;
    const m = new THREE.Mesh(geo, top ? [new THREE.MeshPhysicalMaterial({ color: '#2EE59D', emissive: '#2EAE6A', emissiveIntensity: 0.6, metalness: 0.5, roughness: 0.3 }), new THREE.MeshPhysicalMaterial({ map: tex, emissive: '#2EAE6A', emissiveIntensity: 0.35, metalness: 0.7, roughness: 0.3 }), faceM] : [sideM, faceM, faceM]);
    m.position.y = 0.1 + i * 0.22; m.rotation.y = i * 0.3; g.add(m); coins.push(m);
  }
  g.userData.coins = coins;
  return g;
}
function panel(w, h, dark) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(roundedBox(w, h, 0.16, 0.06), new THREE.MeshPhysicalMaterial({ color: dark ? '#0d1b2b' : '#ffffff', roughness: 0.25, clearcoat: 0.8, transparent: !dark, opacity: dark ? 1 : 0.92 }));
  g.add(b);
  const grid = canvasTex(1024, 512, (c, W, H) => { c.strokeStyle = dark ? 'rgba(255,255,255,.08)' : 'rgba(11,34,54,.08)'; c.lineWidth = 2; for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo((i * W) / 12, 0); c.lineTo((i * W) / 12, H); c.stroke(); } for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, (i * H) / 6); c.lineTo(W, (i * H) / 6); c.stroke(); } });
  const gm = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, h - 0.4), new THREE.MeshBasicMaterial({ map: grid, transparent: true, depthWrite: false })); gm.position.z = 0.085; g.add(gm);
  return g;
}
function lineMesh(pts, r, mat) { const c = new THREE.CatmullRomCurve3(pts); const m = new THREE.Mesh(new THREE.TubeGeometry(c, pts.length * 3, r, 8), mat); return m; }

export function makeCharts() {
  const set = makeSet('charts', { fov: 30, shadow: 12, key: 2.4, keyPos: [4, 10, 10], hemi: 1.1, sky: '#ffffff', ground: '#6a7a8a', rim: 1.0, S: { az: 0, el: 8, dist: 18, tx: 0, ty: 2.4, drift: 0.7 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { bars: 0, b1: 0, b2: 0, gain: 0, pv: 0, vdraw: 0, pdraw: 0, zones: 0, candles: 0, cdraw: 0, vol: 0, lensP: 0, lensV: 0, lensT: 0, future: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);

  // ---- BARS ----
  const BARS = new THREE.Group(); sc.add(BARS);
  const sA = coinStack(10, false), sB = coinStack(11, true); sA.position.x = -2.6; sB.position.x = 2.6; BARS.add(sA, sB);
  [sA, sB].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 0.2, 48), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); p.position.set(s.position.x, -0.1, 0); BARS.add(p); });
  const arc = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.4, 3.2, 0), new THREE.Vector3(0, 4.8, 0), new THREE.Vector3(1.4, 3.4, 0)), 30, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#2E8B57' })); BARS.add(arc);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 16), new THREE.MeshBasicMaterial({ color: '#2E8B57' })); head.position.set(1.45, 3.3, 0); head.rotation.z = -2.4; BARS.add(head);
  addLabel(set, 'Inversión inicial<small>$1,000</small>', () => new THREE.Vector3(-2.6, -0.3, 1.4), 'l_b1', 'light', { ay: 0, dy: 8 });
  addLabel(set, 'Al final del periodo<small>$1,100</small>', () => new THREE.Vector3(2.6, -0.3, 1.4), 'l_b2', 'light', { ay: 0, dy: 8 });
  addLabel(set, '+$100 · ganancia neta', () => new THREE.Vector3(0, 5.0, 0), 'l_gain', 'light');

  // ---- PV: precio vs valor ----
  const PV = new THREE.Group(); PV.position.set(0, 0.4, 0); sc.add(PV);
  const pnl = panel(14, 7.2, false); pnl.position.y = 3.6; PV.add(pnl);
  const N = 160, X = (x) => -6.4 + 12.8 * x, val = (x) => 1.6 + 2.4 * x + 0.25 * Math.sin(x * 3);
  const d = (x) => -1.05 * Math.sin(2 * Math.PI * x * 1.5) + 0.16 * Math.sin(2 * Math.PI * 9 * x + 1) + 0.09 * Math.sin(2 * Math.PI * 17 * x);
  const vPts = [], pPts = [];
  for (let i = 0; i <= N; i++) { const x = i / N; vPts.push(new THREE.Vector3(X(x), val(x), 0.2)); pPts.push(new THREE.Vector3(X(x), val(x) + d(x), 0.24)); }
  const vLine = lineMesh(vPts, 0.07, new THREE.MeshBasicMaterial({ color: '#C8902E' })); PV.add(vLine);
  const pLine = lineMesh(pPts, 0.06, new THREE.MeshBasicMaterial({ color: '#1A84C4' })); PV.add(pLine);
  // zonas entre precio y valor
  const zp = [], zc = [], green = new THREE.Color('#2EAE6A'), red = new THREE.Color('#D2463F');
  for (let i = 0; i < N; i++) { const x0 = i / N, x1 = (i + 1) / N; const c = d((x0 + x1) / 2) < 0 ? green : red; [[x0, val(x0)], [x1, val(x1)], [x1, val(x1) + d(x1)], [x0, val(x0)], [x1, val(x1) + d(x1)], [x0, val(x0) + d(x0)]].forEach(([x, y]) => { zp.push(X(x), y, 0.15); zc.push(c.r, c.g, c.b); }); }
  const zg = new THREE.BufferGeometry(); zg.setAttribute('position', new THREE.Float32BufferAttribute(zp, 3)); zg.setAttribute('color', new THREE.Float32BufferAttribute(zc, 3));
  const zones = new THREE.Mesh(zg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); zones.renderOrder = 5; PV.add(zones);
  addLabel(set, 'Valor intrínseco', () => new THREE.Vector3(X(0.97), val(0.97) - 0.25, 0.3), 'l_val', 'light', { ax: -100, ay: 0, dy: 10 });
  addLabel(set, 'Precio', () => new THREE.Vector3(X(0.5), val(0.5) + d(0.5) + 0.2, 0.3), 'l_pre', 'light');
  addLabel(set, '<b style="color:#1f8a52">Precio por debajo del valor</b>', () => new THREE.Vector3(X(0.17), val(0.17) - 1.4, 0.3), 'l_z1', 'light', { ay: 0 });
  addLabel(set, '<b style="color:#c0392b">Precio por encima del valor</b>', () => new THREE.Vector3(X(0.5), val(0.5) + d(0.5) + 1.15, 0.3), 'l_z2', 'light');
  addLabel(set, '<b style="color:#1f8a52">Por debajo</b>', () => new THREE.Vector3(X(0.84), val(0.84) - 1.3, 0.3), 'l_z3', 'light', { ay: 0 });

  // ---- CANDLES ----
  const CD = new THREE.Group(); sc.add(CD);
  const cp = panel(15, 8, false); cp.position.y = 4.2; CD.add(cp);
  const r = prng(17), NC = 44, candles = [], vols = [];
  let y = 3.4; const cx = (i) => -6.6 + i * 0.29;
  const bodyGeo = new THREE.BoxGeometry(0.2, 1, 0.12), wickGeo = new THREE.BoxGeometry(0.035, 1, 0.05);
  const upM = phys('#1A84C4', { roughness: 0.3, clearcoat: 0.6 }), dnM = phys('#E2556A', { roughness: 0.3, clearcoat: 0.6 });
  for (let i = 0; i < NC; i++) {
    const trend = i < 18 ? 0.09 : i < 30 ? -0.11 : 0.07;
    const o = y, c = o + trend + (r() - 0.5) * 0.55, hi = Math.max(o, c) + r() * 0.3, lo = Math.min(o, c) - r() * 0.3; y = c;
    const g = new THREE.Group(), up = c >= o, m = up ? upM : dnM;
    const b = new THREE.Mesh(bodyGeo, m); b.scale.y = Math.max(0.05, Math.abs(c - o)); b.position.y = (o + c) / 2; g.add(b);
    const wk = new THREE.Mesh(wickGeo, m); wk.scale.y = hi - lo; wk.position.y = (hi + lo) / 2; g.add(wk);
    g.position.set(cx(i), 1.2, 0.2); CD.add(g); candles.push(g);
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1, 0.08), new THREE.MeshPhysicalMaterial({ color: up ? '#7fb6e0' : '#f0a0ad', roughness: 0.4 })); const vh = 0.2 + r() * 0.9 + (i > 26 && i < 31 ? 0.8 : 0); v.scale.y = vh; v.position.set(cx(i), 0.6 + vh / 2, 0.18); CD.add(v); vols.push([v, vh]);
  }
  const fog = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 7.4), new THREE.MeshBasicMaterial({ map: canvasTex(256, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(220,232,242,0)'); g.addColorStop(0.35, 'rgba(220,232,242,.9)'); g.addColorStop(1, 'rgba(220,232,242,1)'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#7a95ab'; c.font = '700 150px "InValue Titulos", Comfortaa'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', w * 0.62, h * 0.45); }), transparent: true, depthWrite: false }));
  fog.position.set(6.25, 4.2, 0.3); fog.renderOrder = 5; CD.add(fog);
  const lenses = [[cx(16), 4.6], [cx(28), 1.35], [cx(40), 0.7]].map(([x, yy]) => { const l = magnifier(); l.position.set(x, yy, 0.9); l.scale.setScalar(1.15); l.rotation.z = 0.5; CD.add(l); return l; });
  const axis = new THREE.Mesh(new THREE.PlaneGeometry(13.4, 0.36), new THREE.MeshBasicMaterial({ map: canvasTex(1024, 28, (c, w, h) => { c.fillStyle = '#5c7385'; c.font = F(700, 20); ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov'].forEach((m, i) => c.fillText(m, 20 + i * 92, 21)); }), transparent: true })); axis.position.set(-0.2, 0.42, 0.2); CD.add(axis);
  addLabel(set, 'Precio<small>velas</small>', () => lenses[0].position.clone().add(new THREE.Vector3(0.9, 0.7, 0)), 'l_lp', 'light', { ax: 0, ay: -50 });
  addLabel(set, 'Volumen', () => lenses[1].position.clone().add(new THREE.Vector3(0.9, 0.5, 0)), 'l_lv', 'light', { ax: 0, ay: -50 });
  addLabel(set, 'Periodo', () => lenses[2].position.clone().add(new THREE.Vector3(-0.9, 0.6, 0)), 'l_lt', 'light', { ax: -100, ay: -50 });

  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });
  set.spots = { barsL: [-2.6, 0, 0], barsR: [2.6, 0, 0] };

  set.update = (time) => {
    BARS.visible = S.bars > 0.001; PV.visible = S.pv > 0.001; CD.visible = S.candles > 0.001;
    if (BARS.visible) {
      BARS.scale.setScalar(Math.max(0.001, clamp(S.bars)));
      sA.userData.coins.forEach((c, i) => { const k = clamp(S.b1 * 10 - i); c.visible = k > 0.01; c.position.y = 0.1 + i * 0.22 + (1 - smooth(0, 1, k)) * 3; });
      sB.userData.coins.forEach((c, i) => { const k = i < 10 ? clamp(S.b2 * 10 - i) : clamp(S.gain); c.visible = k > 0.01; c.position.y = 0.1 + i * 0.22 + (1 - smooth(0, 1, k)) * 3; if (i === 10) c.rotation.y = time * 1.5; });
      arc.visible = head.visible = S.gain > 0.5;
    }
    if (PV.visible) {
      PV.scale.setScalar(Math.max(0.001, clamp(S.pv)));
      const cnt = (m, k) => m.geometry.setDrawRange(0, Math.floor((m.geometry.index.count * clamp(k)) / 6) * 6);
      cnt(vLine, S.vdraw); cnt(pLine, S.pdraw); zones.material.opacity = 0.32 * clamp(S.zones);
    }
    if (CD.visible) {
      CD.scale.setScalar(Math.max(0.001, clamp(S.candles)));
      candles.forEach((g, i) => { const k = clamp(S.cdraw * NC - i); g.visible = k > 0.01; g.scale.y = Math.max(0.001, k); });
      vols.forEach(([v, vh], i) => { const k = clamp(S.vol * NC - i); v.visible = k > 0.01; v.scale.y = Math.max(0.001, vh * k); v.position.y = 0.6 + (vh * k) / 2; });
      [S.lensP, S.lensV, S.lensT].forEach((k, i) => { const l = lenses[i]; l.visible = k > 0.01; l.scale.setScalar(Math.max(0.001, back(clamp(k)) * 1.15)); l.rotation.z = 0.5 + Math.sin(time * 1.5 + i) * 0.08; });
      fog.visible = S.future > 0.01; fog.material.opacity = clamp(S.future);
    }
  };
  return set;
}
