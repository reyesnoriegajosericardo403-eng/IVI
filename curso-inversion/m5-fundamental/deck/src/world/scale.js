// Set «scale»: la balanza del Balance General de La Espiga (Año 2). Cada bloque mide lo que vale.
// Izquierda (activo): efectivo · cuentas por cobrar · inventarios · propiedad, planta y equipo.
// Derecha (pasivo + capital): cuentas por pagar · porción corriente · deuda de largo plazo · capital social · utilidades retenidas.
// Parámetros: a0..a3, p0..p2, k0..k1 (cada bloque cae a su plato) · tilt (inclinación extra) · eq (brillo del fiel)
// · hlC (resalta lo circulante) · l_a0.. l_p0.. l_k0.. (etiquetas) · l_A, l_P, l_K (totales)
import { THREE, makeSet, nightSpot, canvasTex, roundedBox, std, phys, clamp, smooth, back, addLabel } from './kit.js';

export const SC_CAM = {
  front: { az: 0, el: 8, dist: 30, tx: 0, ty: 5.8, tz: 0, shift: 0 },
  left: { az: -12, el: 9, dist: 18, tx: -4.6, ty: 3.6, tz: 0, shift: 0 },
  right: { az: 12, el: 9, dist: 18, tx: 4.6, ty: 3.6, tz: 0, shift: 0 },
};
const K = 0.0042 / 1000; // altura por peso
export const SC_L = [['Efectivo', 158500, '#7FD0FF', 1], ['Cuentas por cobrar', 130000, '#3FA9F5', 1], ['Inventarios', 140000, '#1A84C4', 1], ['Propiedad, planta y equipo', 560000, '#0B4F8A', 0]];
export const SC_R = [['Cuentas por pagar', 110000, '#F2A33A', 1], ['Porción corriente de la deuda', 35000, '#EE7F35', 1], ['Deuda de largo plazo', 220000, '#D9434F', 0], ['Capital social', 300000, '#2E9E7A', 0], ['Utilidades retenidas', 323500, '#7CCB8E', 0]];
const TOTAL = 988500, HW = 4.6, ROD = 2.6, PIV = 8.2;
const fmt = (n) => n.toLocaleString('es-MX');

function blockTex(col) {
  return canvasTex(256, 256, (c, w) => {
    c.fillStyle = col; c.fillRect(0, 0, w, w);
    const g = c.createLinearGradient(0, 0, 0, w); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(0,0,0,.12)'); c.fillStyle = g; c.fillRect(0, 0, w, w);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, w - 16);
  });
}
function pan() {
  const g = new THREE.Group(), brass = phys('#D9A441', { metalness: 0.95, roughness: 0.22, clearcoat: 0.6 });
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 1.7, 0.22, 48), brass); g.add(dish);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.06, 10, 48), brass); rim.rotation.x = Math.PI / 2; rim.position.y = 0.11; g.add(rim);
  const rods = [0, 2.09, 4.19].map((a) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 8), brass); g.add(r); return { r, a }; });
  g.userData.rods = rods;
  return g;
}
export function makeScale() {
  const set = makeSet('scale', { fov: 30, shadow: 14, key: 1.9, keyPos: [5, 16, 12], hemi: 1.1, sky: '#ffffff', ground: '#cdd6df', rim: 1.0, fog: ['#f3f7fb', 50, 110], S: { ...SC_CAM.front, drift: 0.8 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { tilt: 0, eq: 0, hlC: 0 });
  SC_L.forEach((_, i) => (S['a' + i] = 0)); [0, 1, 2].forEach((i) => (S['p' + i] = 0)); [0, 1].forEach((i) => (S['k' + i] = 0));
  nightSpot(set, 0, 0, { r: 7, h: 16, k: 1 });
  // estudio fotográfico: piso y fondo curvo
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), std('#eef2f6', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 30), std('#f4f7fa', { roughness: 0.9 })); wall.position.set(0, 12, -9); sc.add(wall);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.6, 0.3, 64), std('#e3e9ef', { roughness: 0.4 })); disc.position.y = 0.15; disc.receiveShadow = true; sc.add(disc);
  // estructura
  const brass = phys('#D9A441', { metalness: 0.95, roughness: 0.22, clearcoat: 0.6 }), dark = phys('#24303c', { metalness: 0.6, roughness: 0.3, clearcoat: 0.6 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 0.5, 48), dark); base.position.y = 0.55; base.castShadow = true; sc.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, PIV - 0.8, 24), brass); post.position.y = 0.8 + (PIV - 0.8) / 2; post.castShadow = true; sc.add(post);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), brass); knob.position.y = PIV + 0.1; sc.add(knob);
  const glowM = new THREE.MeshBasicMaterial({ color: '#ffd36a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 16), glowM); glow.position.y = PIV + 0.1; sc.add(glow);
  const beamG = new THREE.Group(); beamG.position.y = PIV; sc.add(beamG);
  const beam = new THREE.Mesh(roundedBox(HW * 2 + 0.4, 0.3, 0.36, 0.12), brass); beam.castShadow = true; beamG.add(beam);
  const needle = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.6, 12), dark); needle.position.y = 0.95; beamG.add(needle);
  [-1, 1].forEach((sd) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), brass); e.position.x = sd * HW; beamG.add(e); });
  const pans = [pan(), pan()]; pans.forEach((p) => sc.add(p));
  // bloques
  const mk = (list, side) => {
    let y = 0.11;
    return list.map(([name, v, col, circ], i) => {
      const h = v * K, m = new THREE.MeshStandardMaterial({ map: blockTex(col), roughness: 0.45, transparent: true });
      const b = new THREE.Mesh(roundedBox(2.6, Math.max(0.12, h - 0.03), 1.9, Math.min(0.08, h / 3)), m); b.castShadow = true;
      const o = { b, m, y0: y + h / 2, h, v, circ, side, i }; y += h; pans[side].add(b); return o;
    });
  };
  const LB = mk(SC_L, 0), RB = mk(SC_R, 1);
  // etiquetas
  const L = (html, pos, p, o) => addLabel(set, html, pos, p, 'light', o);
  const _w = new THREE.Vector3();
  const at = (o, dx) => () => o.b.getWorldPosition(_w).add(new THREE.Vector3(dx, 0, 0));
  // etiquetas compactas de una línea (los bloques chicos miden menos que una etiqueta de dos renglones)
  const LS = (html, pos, p, o) => addLabel(set, html, pos, p, 'light sm', o);
  LB.forEach((o, i) => LS(`<b>${SC_L[i][0]}</b> ${fmt(SC_L[i][1])}`, at(o, -1.45), 'l_a' + i, { ax: -100, ay: -50, dx: -10 }));
  // la porción corriente (35,000) es muy delgada: se nombra junto con las cuentas por pagar como «pasivo circulante»
  const atPC = () => RB[0].b.getWorldPosition(_w).add(new THREE.Vector3(1.45, RB[1].h / 2, 0));
  LS('<b>Pasivo circulante</b> 145,000', atPC, 'l_p0', { ax: 0, ay: -50, dx: 10 });
  S.l_p1 = 0; // la porción corriente comparte etiqueta con las cuentas por pagar
  RB.forEach((o, i) => { if (i < 2) return; LS(`<b>${SC_R[i][0]}</b> ${fmt(SC_R[i][1])}`, at(o, 1.45), (i < 3 ? 'l_p' + i : 'l_k' + (i - 3)), { ax: 0, ay: -50, dx: 10 }); });
  L('<b>Activo total</b><small>988,500 · lo que tiene</small>', () => pans[0].getWorldPosition(_w).add(new THREE.Vector3(0, -0.6, 2.2)), 'l_A', { ay: 0 });
  L('<b>Pasivo + capital</b><small>365,000 + 623,500 = 988,500</small>', () => pans[1].getWorldPosition(_w).add(new THREE.Vector3(0, -0.6, 2.2)), 'l_P', { ay: 0 });
  const keys = (side) => (side === 0 ? LB.map((_, i) => 'a' + i) : [0, 1, 2].map((i) => 'p' + i).concat([0, 1].map((i) => 'k' + i)));
  const KL = keys(0), KR = keys(1);
  let cur = 0;
  set.update = (time) => {
    // peso de cada lado (solo cuenta lo que ya aterrizó)
    let wl = 0, wr = 0;
    LB.forEach((o, i) => { wl += o.v * smooth(0.55, 1, clamp(S[KL[i]])); });
    RB.forEach((o, i) => { wr += o.v * smooth(0.55, 1, clamp(S[KR[i]])); });
    const target = clamp((wl - wr) / TOTAL, -1, 1) * 0.2 + S.tilt;
    cur += (target - cur) * 0.06;
    const ang = cur + Math.sin(time * 2.2) * 0.004 * Math.exp(-Math.abs(target - cur) * 4);
    beamG.rotation.z = ang;
    pans.forEach((p, k) => {
      const sd = k === 0 ? -1 : 1, ex = sd * HW * Math.cos(ang), ey = PIV + sd * HW * Math.sin(ang);
      p.position.set(ex, ey - ROD, 0);
      p.userData.rods.forEach(({ r, a }) => { const bx = Math.cos(a) * 1.75, bz = Math.sin(a) * 1.75; const len = Math.hypot(bx, ROD, bz); r.scale.y = len; r.position.set(bx / 2, ROD / 2, bz / 2); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-bx, ROD, -bz).normalize()); });
    });
    const hl = clamp(S.hlC);
    [[LB, KL], [RB, KR]].forEach(([list, ks]) => list.forEach((o, i) => {
      const k = clamp(S[ks[i]]); o.b.visible = k > 0.01;
      const drop = 1 - smooth(0, 0.7, k), bounce = k > 0.7 && k < 1 ? Math.sin(((k - 0.7) / 0.3) * Math.PI) * 0.12 : 0;
      o.b.position.set(0, o.y0 + drop * 7 + bounce, 0); o.b.rotation.y = drop * 0.6 * (o.side ? -1 : 1);
      o.m.opacity = 1 - hl * (o.circ ? 0 : 0.78); o.m.depthWrite = o.m.opacity > 0.99;
      o.m.emissive.set(o.circ ? '#ffffff' : '#000000'); o.m.emissiveIntensity = o.circ ? hl * 0.18 : 0;
    }));
    glowM.opacity = clamp(S.eq) * (0.45 + Math.sin(time * 4) * 0.15);
  };
  return set;
}
