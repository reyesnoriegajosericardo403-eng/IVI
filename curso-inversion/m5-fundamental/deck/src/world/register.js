// Set «register»: la cámara de la caja (Flujo de efectivo). Un tanque de vidrio con monedas = el efectivo,
// una caja registradora con pantalla y tres tuberías: operación (entra), inversión (sale al horno nuevo) y financiamiento (entra del banco).
// Parámetros: op, inv, fin (cada tubería crece y fluye) · cash (efectivo que marca la pantalla y el tanque) · rec (luz REC)
// · l_op, l_inv, l_fin (etiquetas sin números) · l_opn, l_invn, l_finn (con números) · l_cash
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, roundedBox, std, phys, clamp, back, addLabel } from './kit.js';
import { FT, FS, coin } from './props.js';
import { roleValu } from './valuModel.js';
import { concha, bolillo } from './bakery.js';

export const RG_CAM = {
  wide: { az: 0, el: 14, dist: 31, tx: 0, ty: 3.2, tz: -1.5, shift: 0 },
  tank: { az: -8, el: 8, dist: 14, tx: 0, ty: 3.0, tz: -1, shift: 0 },
  op: { az: -26, el: 12, dist: 19, tx: -5.5, ty: 2.8, tz: 0, shift: 0 },
  inv: { az: 24, el: 12, dist: 19, tx: 5.5, ty: 2.6, tz: 0, shift: 0 },
  fin: { az: 0, el: 20, dist: 20, tx: 0, ty: 3.2, tz: -5, shift: 0 },
};
const TANK = new THREE.Vector3(0, 0, -1.2), TR = 1.7, TH = 4.6, MAXC = 200000;

function pipe(points, col) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.3);
  const geo = new THREE.TubeGeometry(curve, 120, 0.36, 20, false);
  const glass = new THREE.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0.28, roughness: 0.08, metalness: 0, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
  const tube = new THREE.Mesh(geo, glass);
  const core = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.07, 8, false), new THREE.MeshBasicMaterial({ color: col, toneMapped: false, transparent: true, opacity: 0.9 }));
  const g = new THREE.Group(); g.add(tube, core);
  const coins = Array.from({ length: 9 }, () => { const c = coin('$', { r: 0.24, th: 0.07 }); g.add(c); return c; });
  const rings = [0.02, 0.98].map((t) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 10, 28), phys(col, { metalness: 0.6, roughness: 0.3 })); const p = curve.getPointAt(t), d = curve.getTangentAt(t); r.position.copy(p); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d); g.add(r); return r; });
  return { g, curve, tube, core, coins, rings, idx: geo.index.count, cidx: core.geometry.index.count };
}
function display() {
  const tex = canvasTex(512, 160, (c, W, H, key) => {
    c.fillStyle = '#061a10'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(124,255,176,.08)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2);
    c.fillStyle = '#7CFFB0'; c.font = '700 78px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('$ ' + Number(key || 0).toLocaleString('es-MX'), W / 2, H / 2 + 4);
  }, { key: 80000 });
  return tex;
}
function newOven() {
  const g = new THREE.Group(), steel = phys('#c5ccd3', { metalness: 0.75, roughness: 0.3 });
  const body = new THREE.Mesh(roundedBox(2.6, 2.2, 1.8, 0.12), steel); body.position.y = 1.1; body.castShadow = true; g.add(body);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.7), new THREE.MeshStandardMaterial({ color: '#2a1408', emissive: '#ff8a2a', emissiveIntensity: 0.8 })); w.position.set(0, 1.2, 0.91); g.add(w);
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), new THREE.MeshBasicMaterial({ map: canvasTex(320, 100, (c, W, H) => { c.fillStyle = '#EE7F35'; roundRectPath(c, 4, 4, W - 8, H - 8, 18); c.fill(); c.fillStyle = '#fff'; c.font = FS(44, 800); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('¡NUEVO!', W / 2, H / 2 + 2); }), transparent: true, toneMapped: false }));
  tag.position.set(0, 2.55, 0.5); g.add(tag); g.userData.tag = tag;
  return g;
}
function miniBank() {
  const g = new THREE.Group(), stone = std('#e9e4da', { roughness: 0.7 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 1.6), stone); body.position.y = 1.1; g.add(body);
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 2.2, 14), stone); c.position.set(-1.2 + i * 0.8, 1.1, 0.9); g.add(c); }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.3, 0.9, 4), std('#2d4a63')); roof.rotation.y = Math.PI / 4; roof.scale.z = 0.5; roof.position.y = 2.65; g.add(roof);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.42), new THREE.MeshStandardMaterial({ map: canvasTex(400, 84, (c, W, H) => { c.fillStyle = '#2d4a63'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = FT(58); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BANCO', W / 2, H / 2 + 3); }) })); s.material.userData.nightGlow = 0.7; s.position.set(0, 2.0, 0.81); g.add(s);
  return g;
}

export function makeRegister() {
  const set = makeSet('register', { fov: 30, shadow: 16, key: 1.6, keyPos: [5, 15, 10], hemi: 1.0, sky: '#f4fff9', ground: '#b9c7c0', rim: 1.1, fog: ['#eef5f2', 46, 110], S: { ...RG_CAM.wide, drift: 0.7 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { op: 0, inv: 0, fin: 0, cash: 80000, rec: 0, flow: 1 });
  nightSpot(set, 0, -1, { r: 4, h: 14, k: 1 }); nightSpot(set, -8.5, 1, { r: 3, h: 12, k: 0.7 }); nightSpot(set, 8.5, 1, { r: 3, h: 12, k: 0.7 }); nightSpot(set, 0, -9, { r: 3, h: 12, k: 0.6 });
  const grid = canvasTex(512, 512, (c, w) => { c.fillStyle = '#e8efec'; c.fillRect(0, 0, w, w); c.strokeStyle = 'rgba(32,180,134,.18)'; c.lineWidth = 2; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, w); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } }, { repeat: true });
  grid.repeat.set(20, 10);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), new THREE.MeshStandardMaterial({ map: grid, roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 30), std('#f1f6f4', { roughness: 0.9 })); wall.position.set(0, 12, -13); sc.add(wall);
  // tanque de vidrio con monedas (= el efectivo)
  const glass = new THREE.MeshPhysicalMaterial({ color: '#dff7ee', transparent: true, opacity: 0.22, roughness: 0.04, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, TH, 48, 1, true), glass); tank.position.copy(TANK).setY(TH / 2 + 0.4); sc.add(tank);
  const ringM = phys('#20B486', { metalness: 0.7, roughness: 0.25 });
  [0.4, TH + 0.4].forEach((y) => { const r = new THREE.Mesh(new THREE.TorusGeometry(TR + 0.02, 0.1, 12, 48), ringM); r.rotation.x = Math.PI / 2; r.position.copy(TANK).setY(y); sc.add(r); });
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(TR + 0.3, TR + 0.5, 0.4, 48), phys('#24303c', { metalness: 0.5, roughness: 0.35 })); pedestal.position.copy(TANK).setY(0.2); sc.add(pedestal);
  const goldT = canvasTex(256, 256, (c, w) => { c.fillStyle = '#E7B851'; c.fillRect(0, 0, w, w); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(${Math.random() < 0.5 ? '255,240,190' : '150,95,20'},${0.25 + Math.random() * 0.3})`; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * w, 14, 6, 0, 0, 7); c.fill(); } }, { repeat: true });
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(TR - 0.08, TR - 0.08, 1, 48), new THREE.MeshStandardMaterial({ map: goldT, metalness: 0.6, roughness: 0.35, emissive: '#5a3a08', emissiveIntensity: 0.25 })); sc.add(fill);
  const topCoins = Array.from({ length: 7 }, (_, i) => { const c = coin('$', { r: 0.34, th: 0.08 }); c.rotation.set(0.2 * i, i, 0.3); sc.add(c); return c; });
  // caja registradora al frente con pantalla
  const reg = new THREE.Group(); reg.position.set(0, 0, 2.6); sc.add(reg);
  const body = phys('#20B486', { roughness: 0.35, clearcoat: 0.7 });
  const rb = new THREE.Mesh(roundedBox(3.2, 1.3, 2.2, 0.12), body); rb.position.y = 0.65; reg.add(rb);
  const keys = new THREE.Mesh(roundedBox(2.6, 0.5, 1.1, 0.08), phys('#f5efe0')); keys.position.set(0, 1.45, 0.3); keys.rotation.x = -0.4; reg.add(keys);
  const head = new THREE.Mesh(roundedBox(2.4, 0.9, 0.4, 0.1), body); head.position.set(0, 2.25, -0.6); reg.add(head);
  const dTex = display();
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.66), new THREE.MeshBasicMaterial({ map: dTex, toneMapped: false })); scr.position.set(0, 2.25, -0.39); reg.add(scr);
  const recM = new THREE.MeshBasicMaterial({ color: '#ff3b3b', toneMapped: false, transparent: true });
  const rec = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), recM); rec.position.set(1.05, 2.62, -0.5); reg.add(rec);
  // estaciones: mostrador (operación), horno nuevo (inversión), banco (financiamiento)
  const counter = new THREE.Group(); counter.position.set(-9, 0, 1.5); sc.add(counter);
  const ct = new THREE.Mesh(roundedBox(3.4, 1.2, 1.4, 0.08), std('#b98345')); ct.position.y = 0.6; counter.add(ct);
  [concha('#f6e3c4'), concha('#f4b6c8'), bolillo(), concha('#7a4a2a')].forEach((b, i) => { b.position.set(-1.1 + i * 0.75, 1.2, 0); b.scale.multiplyScalar(1.3); counter.add(b); });
  const seller = roleValu('seller', 2.4, 26); seller.root.position.set(-0.4, 0, -1.4); counter.add(seller.root);
  const buyer = roleValu('cafe', 2.3, 26); buyer.root.position.set(1.3, 0, 1.6); buyer.root.rotation.y = -2.6; counter.add(buyer.root);
  const ov = newOven(); ov.position.set(9.2, 0, 1.2); ov.rotation.y = -0.4; sc.add(ov);
  const worker = roleValu('supplier', 2.3, 26); worker.root.position.set(7.0, 0, 2.6); worker.root.rotation.y = -0.6; sc.add(worker.root);
  const bk = miniBank(); bk.position.set(0, 0, -10); sc.add(bk);
  const banker = roleValu('banker', 2.3, 26); banker.root.position.set(2.4, 0, -8.6); banker.root.rotation.y = -0.3; sc.add(banker.root);
  // tuberías
  const P = {
    op: pipe([[-9, 1.6, 1.5], [-8.6, 4.2, 0.8], [-5.5, 6.4, -0.4], [-2.2, 6.6, -1.2], [-0.6, 5.6, -1.2]], '#20B486'),
    inv: pipe([[1.3, 1.6, -1.2], [3.2, 1.8, -0.6], [5.6, 2.8, 0.4], [7.6, 3.4, 1.0], [8.8, 2.4, 1.2]], '#EE7F35'),
    fin: pipe([[0, 2.6, -9.2], [0, 5.4, -7.6], [0.3, 7.0, -4.6], [0.4, 6.4, -2.4], [0.4, 5.5, -1.6]], '#1A84C4'),
  };
  Object.values(P).forEach((p) => sc.add(p.g));
  // etiquetas
  const L = (html, pos, p, o) => addLabel(set, html, pos, p, 'light', o);
  L('<b>Operación</b><small>vender pan − pagar harina, sueldos y renta</small>', new THREE.Vector3(-6.4, 7.6, -0.2), 'l_op');
  L('<b>Inversión</b><small>comprar un horno nuevo</small>', new THREE.Vector3(6.6, 4.6, 0.8), 'l_inv');
  L('<b>Financiamiento</b><small>bancos y dueños</small>', new THREE.Vector3(0.3, 8.2, -5), 'l_fin');
  L('<b>Operación +158,500</b><small>entra</small>', new THREE.Vector3(-6.4, 7.6, -0.2), 'l_opn');
  L('<b>Inversión −105,000</b><small>sale: horno y equipo</small>', new THREE.Vector3(6.6, 4.6, 0.8), 'l_invn');
  L('<b>Financiamiento +25,000</b><small>entra: más deuda</small>', new THREE.Vector3(0.3, 8.2, -5), 'l_finn');
  L('<b>Efectivo en caja</b><small>lo que de verdad hay</small>', new THREE.Vector3(0, TH + 1.4, -1.2), 'l_cash');
  let shown = -1;
  set.update = (time) => {
    const cash = Math.max(0, S.cash), k = Math.round(cash / 500) * 500;
    if (k !== shown) { shown = k; dTex.userData.job.redraw(k); }
    const lvl = 0.05 + (cash / MAXC) * (TH - 0.2);
    fill.scale.y = lvl; fill.position.copy(TANK).setY(0.4 + lvl / 2);
    topCoins.forEach((c, i) => { const a = i * 0.9 + time * 0.2; c.position.set(TANK.x + Math.cos(a) * 0.8 * (i % 3) * 0.5, 0.45 + lvl + 0.04 + (i % 2) * 0.06, TANK.z + Math.sin(a) * 0.8 * (i % 3) * 0.5); });
    recM.opacity = clamp(S.rec) * (Math.sin(time * 5) > 0 ? 1 : 0.15);
    for (const [key, p] of Object.entries(P)) {
      const v = clamp(S[key]), on = v > 0.005; p.g.visible = on; if (!on) continue;
      const grow = Math.min(1, v * 1.25);
      p.tube.geometry.setDrawRange(0, Math.floor((p.idx / 6) * grow) * 6); p.core.geometry.setDrawRange(0, Math.floor((p.cidx / 6) * grow) * 6);
      p.rings[0].visible = true; p.rings[1].visible = grow > 0.98;
      const flowing = v > 0.8 ? clamp((v - 0.8) / 0.2) * clamp(S.flow) : 0;
      p.coins.forEach((c, i) => { const u = (time * 0.18 + i / p.coins.length) % 1; c.visible = flowing > 0.02 && u < grow; if (!c.visible) return; p.curve.getPointAt(u, c.position); c.rotation.set(time * 5 + i, time * 3, 0); c.scale.setScalar(flowing); });
    }
    seller.armR.rotation.z = seller.armR.userData.rest + Math.max(0, Math.sin(time * 3)) * 0.6 * clamp(S.op);
    buyer.armR.rotation.z = buyer.armR.userData.rest + 0.9 * clamp(S.op);
    banker.armR.rotation.z = banker.armR.userData.rest + 0.8 * clamp(S.fin);
    worker.armR.rotation.z = worker.armR.userData.rest + (0.5 + Math.sin(time * 4) * 0.3) * clamp(S.inv);
    ov.userData.tag.visible = clamp(S.inv) > 0.6; ov.userData.tag.lookAt(set.camera.position);
  };
  return set;
}
