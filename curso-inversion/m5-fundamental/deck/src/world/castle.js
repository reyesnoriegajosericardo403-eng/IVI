// Set «castle»: el castillo de La Espiga y su foso (moat). El foso se ensancha con cada ventaja competitiva; cinco faros
// en la orilla son las cinco fuentes de Morningstar; cinco flechas desde fuera son las cinco fuerzas de Porter; panaderos
// rivales (mini VALUs de gorra roja) intentan llegar al castillo.
// Parámetros: moat (0..1 ancho del foso) · src0..src4 (faros encendidos) · fon (flechas visibles) · f0..f4 (fuerza de cada
// flecha 0..1) · fv0..fv4 (cada flecha visible, 1 de inicio) · atk (los rivales avanzan 0..1) · bridge (0 abajo, 1 levantado) · l_m0..l_m4, l_f0..l_f4, l_castle, l_moat (etiquetas)
// drive = { on, moat, f: [5], src: [5]|null }: un simulador manda sobre el foso, las fuerzas y los faros mientras está activo.
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, roundedBox, std, phys, clamp, back, addLabel, prng } from './kit.js';
import { FT, FS } from './props.js';
import { miniValu, cap, apron } from './valuModel.js';
import { concha } from './bakery.js';

export const CS_CAM = {
  wide: { az: -18, el: 30, dist: 40, tx: 0, ty: 1.2, tz: 0, shift: 0 },
  front: { az: -8, el: 18, dist: 26, tx: 0, ty: 2.4, tz: 0, shift: 0 },
  right: { az: -22, el: 26, dist: 32, tx: 0, ty: 1.6, tz: 0, shift: 430 },
  left: { az: 20, el: 26, dist: 32, tx: 0, ty: 1.6, tz: 0, shift: -430 },
  moat: { az: -12, el: 36, dist: 28, tx: 0, ty: 0.4, tz: 0.6, shift: 430 },
  forces: { az: 0, el: 52, dist: 58, tx: 0, ty: 0, tz: -1.2, shift: 470 },
  forcesL: { az: 0, el: 50, dist: 50, tx: 0, ty: 0, tz: 0, shift: -440 },
  sim: { az: -10, el: 40, dist: 36, tx: 0, ty: 0.2, tz: 0.6, shift: 470 },
  coverIn: { az: -40, el: 12, dist: 15, tx: 0.6, ty: 3.2, tz: 0, shift: 0 },
  cover: { az: -26, el: 26, dist: 34, tx: 0, ty: 1.8, tz: 0, shift: 430 },
};
export const SOURCES = [['Efecto de red', 'más usuarios, más valor', '#3FA9F5'], ['Costos de transición', 'cambiar de proveedor cuesta', '#2E9E7A'], ['Activos intangibles', 'marcas, patentes, licencias', '#D9A441'], ['Ventajas de costos', 'producir más barato', '#E8632F'], ['Escala eficiente', 'sólo caben uno o dos', '#7B5BD6']];
export const FORCES = [['Rivalidad', 'entre competidores actuales', '#E8632F'], ['Nuevos competidores', 'barreras de entrada', '#D9434F'], ['Sustitutos', 'otra forma de cubrir la necesidad', '#7B5BD6'], ['Proveedores', 'su poder de negociación', '#F2A33A'], ['Clientes', 'su poder de negociación', '#1A84C4']];
const R0 = 4.3; // radio de la isla
const wOf = (m) => 0.35 + 4.4 * clamp(m); // ancho del foso
const SRC_ANG = [36, 108, 180, 252, 324].map((d) => (d * Math.PI) / 180);
const F_ANG = [180, 252, 324, 36, 108].map((d) => (d * Math.PI) / 180); // rivalidad atrás; nuevos y sustitutos a la izquierda; proveedores y clientes a la derecha

function bannerTex() {
  return canvasTex(512, 220, (c, W, H) => {
    c.fillStyle = '#D9434F'; roundRectPath(c, 4, 4, W - 8, H - 8, 26); c.fill();
    c.strokeStyle = '#F6D58A'; c.lineWidth = 10; roundRectPath(c, 18, 18, W - 36, H - 36, 18); c.stroke();
    c.fillStyle = '#fff'; c.font = FT(84); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('La Espiga', W / 2, H / 2 + 4);
  });
}
function waterTex() {
  return canvasTex(512, 512, (c, W) => {
    c.clearRect(0, 0, W, W);
    const r = prng(7);
    for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * W, l = 10 + r() * 40; c.strokeStyle = `rgba(255,255,255,${0.15 + r() * 0.35})`; c.lineWidth = 2 + r() * 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 4, x + l, y); c.stroke(); }
  }, { repeat: true });
}
function beaconTex(col, n) {
  return canvasTex(160, 160, (c, W) => {
    c.fillStyle = col; c.beginPath(); c.arc(W / 2, W / 2, W / 2 - 4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.font = FT(86); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), W / 2, W / 2 + 6);
  });
}
function tree(r) {
  const g = new THREE.Group(), s = 0.7 + r() * 0.8;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.16 * s, 0.9 * s, 8), std('#7a5434')); trunk.position.y = 0.45 * s; g.add(trunk);
  const col = ['#5aa469', '#4c9a5d', '#6db776', '#3f8a52'][Math.floor(r() * 4)];
  for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry((0.9 - k * 0.22) * s, 1.1 * s, 9), std(col, { roughness: 0.8 })); c.position.y = (1.0 + k * 0.55) * s; c.castShadow = true; g.add(c); }
  return g;
}
function arrow(col) {
  const g = new THREE.Group(), m = phys(col, { roughness: 0.3, clearcoat: 0.6, emissive: col, emissiveIntensity: 0.25 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1, 20), m); shaft.rotation.x = Math.PI / 2; shaft.castShadow = true;
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.3, 24), m); head.rotation.x = Math.PI / 2; head.castShadow = true;
  const sp = new THREE.Group(); sp.add(shaft); const hp = new THREE.Group(); hp.add(head);
  g.add(sp, hp);
  g.userData = { shaft: sp, head: hp, m };
  return g;
}

export function makeCastle() {
  const set = makeSet('castle', { fov: 30, shadow: 22, key: 2.0, keyPos: [9, 18, 12], hemi: 1.15, sky: '#fff8ec', ground: '#7d9a6a', rim: 1.0, fog: ['#eef4ea', 60, 140], S: { ...CS_CAM.wide, drift: 0.7 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { moat: 0.35, fon: 0, atk: 0, bridge: 0, l_castle: 0, l_moat: 0 });
  for (let i = 0; i < 5; i++) { S['src' + i] = 0; S['f' + i] = 0.5; S['fv' + i] = 1; }
  set.drive = { on: 0, moat: 0.35, f: [0.5, 0.5, 0.5, 0.5, 0.5], src: null };
  nightSpot(set, 0, 0, { r: 6, h: 16, k: 1 }); nightSpot(set, 0, 9, { r: 3, h: 12, k: 0.5 });

  // pradera, árboles y colinas
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), std('#cfe3b4', { roughness: 0.95 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);
  const r = prng(11);
  for (let i = 0; i < 46; i++) { const a = r() * Math.PI * 2, d = 17 + r() * 26; const t = tree(r); t.position.set(Math.sin(a) * d, 0, Math.cos(a) * d - 4); if (Math.cos(a) > 0.55 && d < 26) continue; sc.add(t); }
  for (let i = 0; i < 7; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(10 + r() * 8, 20, 12), std('#bcd7a2', { roughness: 1 })); h.scale.y = 0.35; h.position.set(-60 + i * 20, -2, -55 - r() * 10); sc.add(h); }

  // isla y castillo
  const island = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0 + 0.15, 0.5, 64), std('#b9d49b', { roughness: 0.9 })); island.position.y = 0.2; island.receiveShadow = true; sc.add(island);
  const stone = std('#eadfcb', { roughness: 0.75 }), stoneD = std('#d8c9b0', { roughness: 0.8 }), roofM = phys('#D9434F', { roughness: 0.45, clearcoat: 0.4 });
  const CW = 5.4, WH = 1.6, WT = 0.45, top = 0.45;
  const walls = new THREE.Group(); walls.position.y = top; sc.add(walls);
  [[0, CW / 2, 0], [0, -CW / 2, 0], [CW / 2, 0, Math.PI / 2], [-CW / 2, 0, Math.PI / 2]].forEach(([x, z, ry]) => {
    const w = new THREE.Mesh(new THREE.BoxGeometry(CW, WH, WT), stone); w.position.set(x, WH / 2, z); w.rotation.y = ry; w.castShadow = true; w.receiveShadow = true; walls.add(w);
    for (let k = -4; k <= 4; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, WT + 0.06), stoneD); const along = k * 0.6; m.position.set(x + (ry ? 0 : along), WH + 0.17, z + (ry ? along : 0)); m.rotation.y = ry; m.castShadow = true; walls.add(m); }
  });
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.74, 2.5, 20), stone); t.position.set(sx * CW / 2, 1.25, sz * CW / 2); t.castShadow = true; walls.add(t);
    const rf = new THREE.Mesh(new THREE.ConeGeometry(0.86, 1.2, 20), roofM); rf.position.set(sx * CW / 2, 3.1, sz * CW / 2); rf.castShadow = true; walls.add(rf);
  });
  const gate = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.15, 0.2), std('#4a3424')); gate.position.set(0, 0.58, CW / 2 + 0.16); walls.add(gate);
  const keep = new THREE.Mesh(roundedBox(2.3, 3.0, 2.3, 0.12), stone); keep.position.set(0, 1.5, -0.3); keep.castShadow = true; walls.add(keep);
  const win = std('#3a2a1e', { emissive: '#ffb347', emissiveIntensity: 0 }); win.userData.nightGlow = 1.2; win.userData.nightGlowColor = '#ffb347';
  [[-0.5, 2.0], [0.5, 2.0], [0, 1.2]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.5), win); w.position.set(x, y, 0.86); walls.add(w); });
  const dome = concha('#f3d3a0', 3.9); dome.position.set(0, 3.0, -0.3); walls.add(dome);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 8), std('#5b4636')); pole.position.set(0.9, 4.2, -0.3); walls.add(pole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.73, 12, 2), new THREE.MeshStandardMaterial({ map: bannerTex(), side: THREE.DoubleSide, roughness: 0.7 })); flag.position.set(1.78, 4.9, -0.3); walls.add(flag);
  flag.material.userData.nightGlow = 0.5;
  const flagPos = flag.geometry.attributes.position, flag0 = Float32Array.from(flagPos.array);

  // foso: agua (anillo), brillo y orilla; se reconstruye cuando cambia el ancho
  const waterM = phys('#3ea6e0', { roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, metalness: 0.05 });
  const sparkM = new THREE.MeshBasicMaterial({ map: waterTex(), transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
  const bankM = std('#a58b67', { roughness: 0.9 });
  const water = new THREE.Mesh(new THREE.RingGeometry(R0, R0 + 1, 96, 1), waterM); water.rotation.x = -Math.PI / 2; water.position.y = 0.03; water.receiveShadow = true; water.userData.noNight = true; sc.add(water);
  const spark = new THREE.Mesh(new THREE.RingGeometry(R0, R0 + 1, 96, 1), sparkM); spark.rotation.x = -Math.PI / 2; spark.position.y = 0.05; spark.userData.noNight = true; sc.add(spark);
  const bank = new THREE.Mesh(new THREE.CylinderGeometry(R0 + 1.3, R0 + 1.3, 0.12, 96, 1, true), bankM); bank.position.y = 0.06; sc.add(bank);
  const rim = new THREE.Mesh(new THREE.RingGeometry(R0 + 1, R0 + 1.35, 96, 1), bankM); rim.rotation.x = -Math.PI / 2; rim.position.y = 0.12; sc.add(rim);
  const bridge = new THREE.Group(); bridge.position.set(0, top + 0.02, R0 - 0.1); sc.add(bridge);
  const plank = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.14, 1), std('#8a6040', { roughness: 0.8 })); plank.position.z = 0.5; plank.castShadow = true; bridge.add(plank);
  let lastW = -1;
  function rebuild(W) {
    const ro = R0 + W;
    [water, spark].forEach((m) => { m.geometry.dispose(); m.geometry = new THREE.RingGeometry(R0, ro, 96, 1); });
    rim.geometry.dispose(); rim.geometry = new THREE.RingGeometry(ro, ro + 0.4, 96, 1);
    bank.geometry.dispose(); bank.geometry = new THREE.CylinderGeometry(ro, ro, 0.12, 96, 1, true);
    plank.scale.z = W + 0.6; plank.position.z = (W + 0.6) / 2;
    lastW = W;
  }

  // faros de las cinco fuentes (en la orilla exterior)
  const beacons = SOURCES.map(([n, , col], i) => {
    const g = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 2.2, 10), std('#5b4636')); post.position.y = 1.1; g.add(post);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.14, 32), [std(col), new THREE.MeshStandardMaterial({ map: beaconTex(col, i + 1) }), new THREE.MeshStandardMaterial({ map: beaconTex(col, i + 1) })]);
    disc.rotation.x = Math.PI / 2; disc.position.y = 2.6; g.add(disc);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 14), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); glow.position.y = 2.6; glow.userData.noNight = true; g.add(glow);
    g.userData = { disc, glow };
    g.visible = false; sc.add(g);
    addLabel(set, `<b>${n}</b>`, () => g.localToWorld(new THREE.Vector3(0, 3.5, 0)), 'l_m' + i, 'light');
    return g;
  });
  addLabel(set, '<b>La Espiga</b><small>marca local y recetas propias</small>', new THREE.Vector3(0, 6.6, -0.3), 'l_castle', 'light');
  addLabel(set, '<b>El foso</b><small>la ventaja que frena a la competencia</small>', () => new THREE.Vector3(-(R0 + wOf(cur.moat) / 2) * 0.7, 0.6, (R0 + wOf(cur.moat) / 2) * 0.7), 'l_moat', 'light', { ay: 0 });

  // las cinco fuerzas: flechas que empujan hacia el castillo
  const arrows = FORCES.map(([n, s, col], i) => {
    const a = arrow(col); a.visible = false; sc.add(a);
    addLabel(set, `<b>${n}</b><small>${s}</small>`, () => a.localToWorld(new THREE.Vector3(0, 0.9, -a.userData.len - 0.4)), 'l_f' + i, 'light');
    return a;
  });

  // panaderos rivales
  const rivals = [-52, -30, -10, 12, 34, 56].map((deg, i) => {
    const P = miniValu({ seg: 24 }); P.head.add(cap('#D9434F')); P.bodyPivot.add(apron('#fbfaf6', '#D9434F'));
    P.root.scale.multiplyScalar(0.36); P.root.visible = false; sc.add(P.root);
    return { P, a: (deg * Math.PI) / 180, k: i };
  });

  const cur = { moat: S.moat, f: [0.5, 0.5, 0.5, 0.5, 0.5], src: [0, 0, 0, 0, 0] };
  rebuild(wOf(cur.moat));
  const _p = new THREE.Vector3();
  set.update = (time) => {
    const D = set.drive, tm = D.on ? D.moat : S.moat;
    cur.moat += (tm - cur.moat) * 0.14;
    if (Math.abs(cur.moat - tm) < 0.0005) cur.moat = tm;
    const W = wOf(cur.moat), ro = R0 + W;
    if (Math.abs(W - lastW) > 0.004) rebuild(W);
    sparkM.map.offset.set(time * 0.01, time * 0.004);
    water.position.y = 0.03 + Math.sin(time * 1.4) * 0.01;
    bridge.rotation.x = -clamp(S.bridge) * 1.35;
    // bandera ondeando
    for (let i = 0; i < flagPos.count; i++) { const x = flag0[i * 3]; flagPos.setZ(i, Math.sin(x * 3.2 - time * 4) * 0.08 * (x + 0.85)); }
    flagPos.needsUpdate = true;
    // faros
    beacons.forEach((g, i) => {
      const tv = D.on && D.src ? D.src[i] : S['src' + i];
      cur.src[i] = D.on && D.src ? cur.src[i] + (tv - cur.src[i]) * 0.16 : tv;
      const v = clamp(cur.src[i]); g.visible = v > 0.01;
      if (!g.visible) return;
      const a = SRC_ANG[i]; g.position.set(Math.sin(a) * (ro + 0.9), 0, Math.cos(a) * (ro + 0.9));
      g.scale.setScalar(Math.max(0.001, back(v)));
      g.userData.glow.material.opacity = v * (0.25 + 0.12 * Math.sin(time * 3 + i));
    });
    // flechas
    const fon = clamp(S.fon);
    arrows.forEach((a, i) => {
      const fv = fon * clamp(S['fv' + i]);
      a.visible = fv > 0.01; if (!a.visible) return;
      const tf = D.on ? D.f[i] : S['f' + i];
      cur.f[i] += (tf - cur.f[i]) * 0.14;
      const f = clamp(cur.f[i]), ang = F_ANG[i], L = 1.4 + 3.6 * f, push = Math.sin(time * 3 + i) * 0.18 * f;
      const tip = ro + 0.9 + (1 - f) * 3.2 + push - (1 - fv) * 6;
      a.position.set(Math.sin(ang) * tip, 0.9, Math.cos(ang) * tip);
      a.lookAt(0, 0.9, 0);
      const th = 0.6 + 0.8 * f;
      a.userData.head.position.z = 0.65 * th; a.userData.head.scale.setScalar(th);
      a.userData.shaft.scale.set(th, th, L); a.userData.shaft.position.z = -L / 2;
      a.userData.len = L;
      a.userData.m.emissiveIntensity = 0.15 + 0.6 * f;
      a.scale.setScalar(Math.max(0.001, fv));
    });
    // rivales: avanzan hacia la orilla; si el foso es muy angosto, lo cruzan
    const atk = clamp(S.atk), cross = cur.moat < 0.2 ? smoothK(atk, 0.55, 1) : 0;
    rivals.forEach(({ P, a, k }) => {
      P.root.visible = atk > 0.01; if (!P.root.visible) return;
      const edge = ro + 0.75, far = 17;
      let d = far + (edge - far) * Math.min(1, atk / 0.6);
      if (cross > 0) d = edge + (2.4 - edge) * cross;
      const wob = Math.sin(time * 6 + k * 1.7);
      P.root.position.set(Math.sin(a) * d, (cross > 0 && cross < 1 ? Math.abs(Math.sin(cross * Math.PI)) * 0.8 : 0) + (atk < 1 ? Math.abs(wob) * 0.08 : 0), Math.cos(a) * d);
      P.root.rotation.y = a + Math.PI + wob * 0.06;
    });
  };
  function smoothK(v, a, b) { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
  return set;
}
