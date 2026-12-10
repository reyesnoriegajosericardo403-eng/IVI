// Set «hourglass»: ingresos activos vs pasivos. Reloj de arena al centro; a la izquierda un VALU obrero levanta un muro
// (cada ladrillo = dinero, sólo mientras trabaja); a la derecha un VALU de traje descansa y aun así le llega dinero
// de rentas, dividendos, CETES y un curso grabado.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, back, smooth, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
const coinGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.05, 20);

function hourglass() {
  const g = new THREE.Group();
  const wood = phys('#7a4a2a', { roughness: 0.45, clearcoat: 0.4 });
  const capB = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.5, 0.28, 40), wood); capB.position.y = 0.14; g.add(capB);
  const capT = capB.clone(); capT.position.y = 5.06; g.add(capT);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 4.8, 12), wood); p.position.set(Math.cos(a) * 1.3, 2.6, Math.sin(a) * 1.3); g.add(p); }
  const prof = [[0.02, 0.28], [0.9, 0.34], [1.12, 0.8], [1.08, 1.5], [0.7, 2.15], [0.2, 2.5], [0.13, 2.6], [0.2, 2.7], [0.7, 3.05], [1.08, 3.7], [1.12, 4.4], [0.9, 4.86], [0.02, 4.92]].map(([r, y]) => new THREE.Vector2(r, y));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), new THREE.MeshPhysicalMaterial({ color: '#eaf6ff', transparent: true, opacity: 0.22, roughness: 0.04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
  glass.renderOrder = 2; g.add(glass);
  const sandM = std('#E3B65A', { roughness: 0.9 });
  const top = new THREE.Mesh(new THREE.ConeGeometry(0.98, 1.6, 40), sandM); top.rotation.x = Math.PI; top.position.y = 3.6; g.add(top); top.geometry.translate(0, 0, 0);
  const pile = new THREE.Mesh(new THREE.ConeGeometry(1.02, 1.3, 40), sandM); g.add(pile);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.1, 8), sandM); stream.position.y = 1.55; g.add(stream);
  g.userData = { top, pile, stream };
  return g;
}
function brickWall() {
  const g = new THREE.Group(), m = std('#B5553C', { roughness: 0.8 }), bricks = [];
  const geo = roundedBox(0.62, 0.28, 0.34, 0.03, 2);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) { const b = new THREE.Mesh(geo, m); b.position.set(c * 0.66 + (r % 2) * 0.33, 0.16 + r * 0.31, 0); b.visible = false; g.add(b); bricks.push(b); }
  g.userData.bricks = bricks;
  return g;
}
function house() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(roundedBox(1.0, 0.8, 0.9, 0.04), phys('#f4efe6')); b.position.y = 0.4; g.add(b);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.55, 4), phys('#8E3F3F')); roof.position.y = 1.07; roof.rotation.y = Math.PI / 4; g.add(roof);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.4), std('#5e3519')); door.position.set(0, 0.2, 0.456); g.add(door);
  const key = new THREE.Group(), kg = gold(); key.add(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 8, 20), kg)); const sh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.04), kg); sh.position.x = 0.24; key.add(sh); key.position.set(0.62, 0.55, 0.3); g.add(key);
  return g;
}
function certificate(title, col) {
  const tex = canvasTex(320, 220, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.strokeStyle = col; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = col; c.font = F(800, 44); c.textAlign = 'center'; c.fillText(title, w / 2, 92); c.fillStyle = '#9a7b4a'; c.fillRect(60, 130, 200, 8); c.fillRect(80, 152, 160, 8); c.beginPath(); c.arc(w - 60, h - 50, 24, 0, 7); c.fillStyle = '#c9473f'; c.fill(); });
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.76, 0.03), [std('#fbf6ea'), std('#fbf6ea'), std('#fbf6ea'), std('#fbf6ea'), new THREE.MeshStandardMaterial({ map: tex }), std('#fbf6ea')]);
  m.position.y = 0.55; m.rotation.x = -0.2;
  const g = new THREE.Group(); g.add(m);
  const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.3), std('#3a3833')); st.position.y = 0.09; g.add(st);
  return g;
}
function courseLaptop() {
  const g = new THREE.Group();
  const al = std('#cfd5dc', { metalness: 0.7, roughness: 0.35 });
  g.add(new THREE.Mesh(roundedBox(1.1, 0.05, 0.75, 0.02), al));
  const tex = canvasTex(320, 200, (c, w, h) => { c.fillStyle = '#0d2236'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(130, 60); c.lineTo(200, 100); c.lineTo(130, 140); c.closePath(); c.fill(); c.fillStyle = '#24C5CB'; c.fillRect(20, 176, 180, 8); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(200, 176, 100, 8); });
  const lid = new THREE.Group(); lid.position.set(0, 0.02, -0.36); g.add(lid);
  const l = new THREE.Mesh(roundedBox(1.1, 0.72, 0.03, 0.015), al); l.position.y = 0.36; lid.add(l);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.64), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); s.position.set(0, 0.36, 0.02); lid.add(s);
  lid.rotation.x = -0.25;
  return g;
}
function lounger() {
  const g = new THREE.Group(), m = phys('#2E6F8E', { roughness: 0.6 }), w = std('#c9a77a');
  const seat = new THREE.Mesh(roundedBox(1.1, 0.14, 1.6, 0.06), m); seat.position.set(0, 0.5, 0.3); g.add(seat);
  const backr = new THREE.Mesh(roundedBox(1.1, 0.14, 1.4, 0.06), m); backr.position.set(0, 1.05, -0.75); backr.rotation.x = -1.05; g.add(backr);
  [[-0.5, 0.9], [0.5, 0.9], [-0.5, -0.4], [0.5, -0.4]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 8), w); l.position.set(x, 0.25, z); g.add(l); });
  return g;
}
function zzz() {
  const t = canvasTex(128, 128, (c, w) => { c.fillStyle = '#ffffff'; c.font = '700 96px "InValue Titulos", Comfortaa'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('z', w / 2, w / 2); });
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, color: '#0A2B42' }));
}

export function makeHourglass() {
  const set = makeSet('hourglass', { fov: 30, shadow: 12, key: 2.3, keyPos: [4, 11, 8], hemi: 1.0, sky: '#ffffff', ground: '#6a7a8a', rim: 1.0, S: { az: 0, el: 12, dist: 22, tx: 0, ty: 2.4, drift: 0.8 }, dragK: 0.45 });
  const S = set.S; Object.assign(S, { sand: 0, flow: 0, build: 0, work: 1, passive: 0, sleep: 0, src: 0, hg: 1, left: 1, right: 1 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.18 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const hg = hourglass(); sc.add(hg);
  // izquierda: obra
  const L = new THREE.Group(); L.position.set(-6.4, 0, 0); sc.add(L);
  const slab = new THREE.Mesh(roundedBox(5.4, 0.2, 3.4, 0.06), std('#c9ccd0', { roughness: 0.9 })); slab.position.y = 0.1; L.add(slab);
  const wall = brickWall(); wall.position.set(-2.2, 0.2, -0.9); L.add(wall);
  const worker = miniValu({ outfit: 'worker', seg: 36 }); worker.root.scale.setScalar(2.1 / 4.82); worker.root.position.set(1.6, 0.2, 0.4); worker.root.rotation.y = -0.7; L.add(worker.root);
  const carry = new THREE.Mesh(roundedBox(0.62, 0.28, 0.34, 0.03, 2), std('#B5553C', { roughness: 0.8 })); worker.armR.add(carry); carry.position.set(0.1, -2.3, 0.6); carry.scale.setScalar(2.2);
  const pileL = new THREE.Group(); pileL.position.set(2.2, 0.2, 1.2); L.add(pileL);
  const coinsL = []; for (let i = 0; i < 12; i++) { const c = new THREE.Mesh(coinGeo, gold()); c.position.set((i % 3) * 0.35 - 0.35, 0.03 + Math.floor(i / 3) * 0.055, 0); c.visible = false; pileL.add(c); coinsL.push(c); }
  const pause = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (c, w) => { c.fillStyle = '#D2463F'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(40, 34, 16, 60); c.fillRect(72, 34, 16, 60); }), transparent: true })); pause.position.set(1.6, 3.3, 0.4); L.add(pause);
  // derecha: descanso + fuentes de ingreso pasivo
  const R = new THREE.Group(); R.position.set(6.4, 0, 0); sc.add(R);
  const deck = new THREE.Mesh(roundedBox(5.4, 0.2, 3.4, 0.06), std('#d8c29e', { roughness: 0.8 })); deck.position.y = 0.1; R.add(deck);
  const lg = lounger(); lg.position.set(0.2, 0.2, 0.2); lg.rotation.y = -0.35; R.add(lg);
  const rest = miniValu({ outfit: 'suit', seg: 36 }); rest.root.scale.setScalar(2.0 / 4.82); rest.root.position.set(0.2, 0.62, 0.1); rest.root.rotation.set(-0.55, -0.35, 0); R.add(rest.root);
  const srcs = [house(), certificate('Acción', '#1A84C4'), certificate('CETES', '#2E8B57'), courseLaptop()];
  const SP = [[-1.9, 0.2, -1.1], [-0.6, 0.2, -1.4], [1.0, 0.2, -1.4], [2.1, 0.2, -0.6]];
  srcs.forEach((o, i) => { o.position.set(...SP[i]); R.add(o); });
  const pileR = new THREE.Group(); pileR.position.set(1.7, 0.2, 1.2); R.add(pileR);
  const coinsR = []; for (let i = 0; i < 15; i++) { const c = new THREE.Mesh(coinGeo, gold()); c.position.set((i % 3) * 0.35 - 0.35, 0.03 + Math.floor(i / 3) * 0.055, 0); c.visible = false; pileR.add(c); coinsR.push(c); }
  const fly = []; for (let i = 0; i < 12; i++) { const c = new THREE.Mesh(coinGeo, gold()); R.add(c); fly.push(c); }
  const zs = [zzz(), zzz(), zzz()]; zs.forEach((z) => R.add(z));
  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });

  addLabel(set, 'Ingreso activo<small>necesita tu tiempo</small>', () => new THREE.Vector3(-6.4, 4.0, 0), 'l_act', 'light');
  addLabel(set, 'Ingreso pasivo<small>sigue llegando</small>', () => new THREE.Vector3(6.4, 4.0, 0), 'l_pas', 'light');
  const SRC_N = ['Rentas', 'Dividendos', 'Intereses CETES', 'Cursos grabados'];
  SRC_N.forEach((n, i) => addLabel(set, n, () => new THREE.Vector3(6.4 + SP[i][0], 1.75, SP[i][2]), 'l_s' + i, 'light'));
  set.spots = { left: [-6.4, 0.2, 1.4], right: [6.4, 0.2, 1.6], hg: [0, 0, 1.6] };

  set.update = (time) => {
    const { top, pile, stream } = hg.userData;
    const s = clamp(S.sand);
    top.scale.set(Math.max(0.001, 1 - s * 0.85), Math.max(0.001, 1 - s), Math.max(0.001, 1 - s * 0.85)); top.position.y = 3.6 - s * 0.6;
    pile.scale.set(0.35 + s * 0.65, Math.max(0.001, 0.2 + s * 0.8), 0.35 + s * 0.65); pile.position.y = 0.3 + pile.scale.y * 0.65;
    stream.visible = S.flow > 0.05 && s < 0.99; stream.scale.x = stream.scale.z = 0.6 + Math.sin(time * 30) * 0.2;
    hg.visible = S.hg > 0.01; hg.scale.setScalar(Math.max(0.001, back(clamp(S.hg))));
    L.visible = S.left > 0.01; R.visible = S.right > 0.01;
    // obra
    const bricks = wall.userData.bricks, nb = Math.round(clamp(S.build) * bricks.length);
    bricks.forEach((b, i) => { b.visible = i < nb; });
    const w = S.work;
    worker.armR.rotation.z = 0.9 + Math.sin(time * 4) * 0.5 * w; worker.armR.rotation.x = -0.6;
    worker.armL.rotation.z = -0.9 - Math.sin(time * 4 + 1) * 0.3 * w;
    worker.headPivot.rotation.x = (1 - w) * 0.35; worker.root.position.y = 0.2 + Math.abs(Math.sin(time * 4)) * 0.04 * w;
    carry.visible = w > 0.5;
    const nc = Math.round(clamp(S.build) * coinsL.length); coinsL.forEach((c, i) => { c.visible = i < nc; });
    pause.visible = w < 0.5 && S.left > 0.5; pause.scale.setScalar(Math.max(0.001, (1 - w) * (1 + Math.sin(time * 4) * 0.05)));
    // pasivo
    srcs.forEach((o, i) => { const v = clamp(S.src - i); o.visible = v > 0.01; o.scale.setScalar(Math.max(0.001, back(v))); });
    const p = S.passive;
    fly.forEach((c, j) => {
      const i = j % 4, ph = (time * 0.32 + j / fly.length) % 1, a = SP[i], b = [1.7, 0.4, 1.2];
      c.visible = p > 0.05 && clamp(S.src - i) > 0.9;
      c.position.set(a[0] + (b[0] - a[0]) * ph, 1.2 + Math.sin(ph * Math.PI) * 1.6 + (b[1] - 1.2) * ph, a[2] + (b[2] - a[2]) * ph); c.rotation.set(time * 4 + j, 0, time * 3);
    });
    const nr = Math.round(clamp(p) * 7 + (p > 0.5 ? ((time * 0.6) % 8) : 0)); coinsR.forEach((c, i) => { c.visible = i < Math.min(coinsR.length, nr); });
    rest.headPivot.rotation.x = 0.25 * S.sleep + Math.sin(time * 1.2) * 0.04; rest.eye.scale.y = 1 - 0.85 * S.sleep;
    rest.armR.rotation.z = rest.armR.userData.rest + 0.5; rest.armL.rotation.z = rest.armL.userData.rest - 0.5;
    zs.forEach((z, i) => { const ph = (time * 0.4 + i / 3) % 1; z.visible = S.sleep > 0.1; z.position.set(0.7 + ph * 0.6, 2.4 + ph * 1.2, 0.2); z.scale.setScalar(0.25 + ph * 0.35); z.material.opacity = Math.sin(ph * Math.PI) * S.sleep; });
  };
  return set;
}
