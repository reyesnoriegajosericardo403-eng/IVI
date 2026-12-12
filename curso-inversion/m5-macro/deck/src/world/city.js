// Set «city»: la ciudad de la economía. Diez torres de sectores en arco (crecen o se encogen con el precio de sus
// acciones), banco central, fábrica con humo, pozo petrolero, tienditas, la casa de «tus finanzas» y autos en el
// anillo vial (más autos y más rápidos = más actividad). Los simuladores mueven S.h0..h9, S.act, S.ind y S.oil.
import { THREE, makeSet, canvasTex, roundedBox, std, phys, prng, clamp, lerp, addLabel, radialTex, shadowBlob, nightSpot } from './kit.js';
import { govBuilding, warehouse, shops } from './props.js';
import { SECTORS } from '../sectors.js';

export const CITY_CAM = {
  wide: { az: 0, el: 22, dist: 31, tx: 0, ty: 1.6, tz: 0.6, shift: 0, fov: 30 },
  left: { az: 6, el: 20, dist: 30, tx: 0.4, ty: 1.8, tz: 0.4, shift: -330, fov: 30 },
  right: { az: -8, el: 20, dist: 31, tx: 0, ty: 1.8, tz: 0.4, shift: 420, fov: 30 },
  towers: { az: 0, el: 13, dist: 24, tx: 0, ty: 3.2, tz: -2.4, shift: -300, fov: 30 },
  low: { az: -24, el: 6, dist: 19, tx: 0, ty: 2.4, tz: 1.0, shift: 380, fov: 32 },
  bank: { az: -30, el: 14, dist: 13, tx: -5.2, ty: 1.6, tz: 3.4, shift: 420, fov: 30 },
  home: { az: 12, el: 16, dist: 11, tx: 0, ty: 1.0, tz: 5.4, shift: 420, fov: 30 },
  oil: { az: 34, el: 12, dist: 12, tx: 6.8, ty: 1.4, tz: -0.6, shift: -380, fov: 30 },
  fac: { az: 30, el: 14, dist: 12, tx: 5.3, ty: 1.4, tz: 3.4, shift: 420, fov: 30 },
  sim: { az: 0, el: 22, dist: 35, tx: 0, ty: 2.0, tz: 0.4, shift: -120, fov: 30 },
  cover: { az: -30, el: 24, dist: 33, tx: 0.6, ty: 1.8, tz: 0.4, shift: 420, fov: 30 },
  coverIn: { az: -48, el: 9, dist: 15, tx: 2.4, ty: 2.6, tz: -1.5, shift: 0, fov: 30 },
};
export const CITY0 = { h0: 1, h1: 1, h2: 1, h3: 1, h4: 1, h5: 1, h6: 1, h7: 1, h8: 1, h9: 1, act: 0.65, ind: 0.6, oil: 0.5, lt: 0, l_bank: 0, l_fac: 0, l_home: 0, l_oil: 0 };
export const TOWER_H = 3.4;

function windowsTex(seed) {
  return canvasTex(128, 256, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    const r = prng(seed);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) { c.fillStyle = r() < 0.72 ? '#ffd98a' : '#5d7790'; c.fillRect(10 + j * 28, 8 + i * 17.6, 20, 11); }
  });
}
function glassTex(seed) {
  return canvasTex(128, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#dfe9f1'); g.addColorStop(1, '#bfd2e2'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const r = prng(seed + 3);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) { c.fillStyle = r() < 0.5 ? 'rgba(120,170,210,.55)' : 'rgba(255,255,255,.65)'; c.fillRect(10 + j * 28, 8 + i * 17.6, 20, 11); }
  });
}
function house() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(roundedBox(1.5, 1.0, 1.2, 0.06), std('#fff6ea', { roughness: 0.7 })); b.position.y = 0.5; g.add(b);
  const s = new THREE.Shape(); s.moveTo(-0.9, 0); s.lineTo(0.9, 0); s.lineTo(0, 0.7); s.closePath();
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1.35, bevelEnabled: false }), std('#E8632F', { roughness: 0.55 })); roof.position.set(0, 1.0, -0.67); g.add(roof);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.55), std('#8a5a2b')); door.position.set(-0.3, 0.28, 0.61); g.add(door);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.32), phys('#bfe6ff', { roughness: 0.1 })); win.material.userData.nightGlow = 1.2; win.material.userData.nightGlowColor = '#ffd98a'; win.position.set(0.33, 0.55, 0.61); g.add(win);
  const tree = new THREE.Group(); tree.position.set(1.15, 0, 0.3);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.5, 8), std('#7a5230')); tr.position.y = 0.25; tree.add(tr);
  const cr = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12), std('#48a868', { roughness: 0.8 })); cr.position.y = 0.72; tree.add(cr); g.add(tree);
  return g;
}
function factory() {
  const g = warehouse({ w: 2.6, d: 1.5, color: '#e3e8ee' });
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 2.4, 16), std('#b9c3cc', { roughness: 0.5 })); ch.position.set(0.85, 1.2, -0.35); g.add(ch);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.18, 16), std('#E8632F')); band.position.set(0.85, 2.1, -0.35); g.add(band);
  g.userData.top = new THREE.Vector3(0.85, 2.45, -0.35);
  return g;
}
function derrick() {
  const g = new THREE.Group(), steel = std('#3a4654', { metalness: 0.6, roughness: 0.4 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 0.7), steel); base.position.y = 0.08; g.add(base);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.14), steel); post.position.set(0, 0.7, 0); g.add(post);
  const beam = new THREE.Group(); beam.position.set(0, 1.25, 0); g.add(beam);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 0.12), std('#F2A33A', { roughness: 0.5 })); beam.add(arm);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 20, 1, false, 0, Math.PI), std('#F2A33A')); head.rotation.x = Math.PI / 2; head.rotation.z = -Math.PI / 2; head.position.x = 0.9; beam.add(head);
  const cw = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.34, 0.3), steel); cw.position.x = -0.85; beam.add(cw);
  g.userData.beam = beam;
  return g;
}

export function makeCity() {
  const set = makeSet('city', { fov: 30, shadow: 16, key: 2.2, keyPos: [9, 16, 10], hemi: 1.05, rim: 1.0, fog: ['#eef4f8', 48, 95], S: { ...CITY_CAM.wide }, dragK: 0.4 });
  const sc = set.scene, S = set.S;
  Object.assign(S, { act: 0.65, ind: 0.6, oil: 0.5, lt: 0, l_bank: 0, l_fac: 0, l_home: 0, l_oil: 0, l_grp: 0 });
  SECTORS.forEach((_, i) => { S['h' + i] = 1; });

  // isla y anillo vial
  const ground = new THREE.Mesh(new THREE.CircleGeometry(11.5, 96), std('#eaf1f4', { roughness: 0.92 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.userData.nightSurface = true; sc.add(ground);
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(7.6, 96), std('#dcebdc', { roughness: 0.95 })); lawn.rotation.x = -Math.PI / 2; lawn.position.y = 0.01; lawn.receiveShadow = true; sc.add(lawn);
  const road = new THREE.Mesh(new THREE.RingGeometry(8.0, 9.2, 128), std('#56636f', { roughness: 0.85 })); road.rotation.x = -Math.PI / 2; road.position.y = 0.015; road.receiveShadow = true; sc.add(road);
  const dash = canvasTex(1024, 32, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.85)'; for (let x = 0; x < w; x += 64) c.fillRect(x, 12, 34, 8); }, { repeat: true });
  dash.repeat.set(6, 1);
  const lane = new THREE.Mesh(new THREE.RingGeometry(8.57, 8.63, 160, 1), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7 })); lane.rotation.x = -Math.PI / 2; lane.position.y = 0.02; sc.add(lane);
  const shadowAll = shadowBlob(26, 26, 0.18); shadowAll.position.y = -0.02; sc.add(shadowAll);

  // torres de sectores
  const towers = [];
  const tags = [];
  SECTORS.forEach((sx, i) => {
    const a = (-78 + (156 * i) / (SECTORS.length - 1)) * Math.PI / 180, R = 5.6;
    const x = R * Math.sin(a), z = -R * Math.cos(a) + 1.2;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -a * 0.6; sc.add(g);
    const body = new THREE.Group(); g.add(body);
    const wt = i % 2 ? windowsTex(i + 1) : glassTex(i + 1);
    const mat = std('#ffffff', { map: wt, roughness: 0.4, metalness: 0.1, emissive: '#ffffff', emissiveMap: wt, emissiveIntensity: 0.05 });
    const side = std('#e2e9ef', { roughness: 0.6 });
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.15, TOWER_H, 1.15), [mat, mat, side, side, mat, mat]); box.position.y = TOWER_H / 2; box.castShadow = true; body.add(box);
    const crown = new THREE.Group(); g.add(crown);
    const cm = phys(sx.col, { roughness: 0.35, clearcoat: 0.5 });
    const band = new THREE.Mesh(roundedBox(1.3, 0.34, 1.3, 0.06), cm); band.position.y = 0.17; band.castShadow = true; crown.add(band);
    const cap = new THREE.Mesh(roundedBox(0.8, 0.22, 0.8, 0.05), std('#f4f7fa')); cap.position.y = 0.45; crown.add(cap);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 6), std('#9aa9b6', { metalness: 0.6 })); ant.position.y = 0.9; crown.add(ant);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: sx.col })); tip.position.y = 1.27; crown.add(tip);
    const plinth = new THREE.Mesh(roundedBox(1.55, 0.16, 1.55, 0.05), std('#cfd9e1')); plinth.position.y = 0.08; g.add(plinth);
    const top = new THREE.Object3D(); crown.add(top); top.position.y = 1.45;
    const el = addLabel(set, `<span class="sec-n" style="--sc:${sx.col}">${sx.tag}</span><b class="sec-v"></b>`, top, 'lt', 'lbl-sec');
    tags.push(el);
    towers.push({ g, body, crown, mat, h: 1 });
  });
  set.tags = tags;

  // banco central, fábrica, pozo, tienditas y casa
  const bank = govBuilding(); bank.scale.setScalar(1.35); bank.position.set(-5.4, 0, 3.6); bank.rotation.y = 0.55; sc.add(bank);
  const bankTop = new THREE.Object3D(); bankTop.position.set(-5.4, 3.9, 3.6); sc.add(bankTop);
  set.bankTag = addLabel(set, '<span class="sec-n" style="--sc:#0A2B42">Banco central</span><b class="sec-v">tasa 7.00 %</b>', bankTop, 'l_bank', 'lbl-sec');
  const fac = factory(); fac.position.set(5.3, 0, 3.4); fac.rotation.y = -0.6; sc.add(fac);
  const facTop = new THREE.Object3D(); facTop.position.set(5.6, 3.3, 3.2); sc.add(facTop);
  set.facTag = addLabel(set, '<span class="sec-n" style="--sc:#E8632F">Fábricas</span><b class="sec-v">producción</b>', facTop, 'l_fac', 'lbl-sec');
  const der = derrick(); der.position.set(7.3, 0, -1.2); der.rotation.y = -1.1; sc.add(der);
  const oilTop = new THREE.Object3D(); oilTop.position.set(7.3, 2.4, -1.2); sc.add(oilTop);
  set.oilTag = addLabel(set, '<span class="sec-n" style="--sc:#1f2a36">Petróleo</span><b class="sec-v">US$75</b>', oilTop, 'l_oil', 'lbl-sec');
  const sh = shops(); sh.scale.setScalar(1.25); sh.position.set(-2.4, 0, 5.2); sh.rotation.y = 0.15; sc.add(sh);
  const home = house(); home.position.set(1.9, 0, 5.4); home.rotation.y = -0.25; sc.add(home);
  const homeTop = new THREE.Object3D(); homeTop.position.set(1.9, 2.3, 5.4); sc.add(homeTop);
  set.homeTag = addLabel(set, '<span class="sec-n" style="--sc:#E8632F">Tus finanzas</span><b class="sec-v">tu casa</b>', homeTop, 'l_home', 'lbl-sec');
  nightSpot(set, 0, -3.2, { r: 4.2, h: 12, k: 0.6 });

  // humo
  const smokeT = radialTex('rgba(235,240,245,.9)', 'rgba(235,240,245,0)');
  const puffs = Array.from({ length: 14 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0 })); sc.add(s); return { s, ph: i / 14 }; });
  const facTopW = new THREE.Vector3(); fac.updateMatrixWorld(true); fac.localToWorld(facTopW.copy(fac.userData.top));

  // autos
  const carCols = ['#E8632F', '#1A84C4', '#F2A33A', '#2E9E7A', '#ffffff', '#C2416B', '#5B4BC4'];
  const r = prng(17);
  const cars = Array.from({ length: 18 }, (_, i) => {
    const c = new THREE.Group();
    const b = new THREE.Mesh(roundedBox(0.62, 0.22, 0.32, 0.07), phys(carCols[i % carCols.length], { roughness: 0.3, clearcoat: 0.8 })); b.position.y = 0.17; c.add(b);
    const top = new THREE.Mesh(roundedBox(0.34, 0.16, 0.28, 0.06), phys('#dcefff', { roughness: 0.1 })); top.position.set(-0.04, 0.33, 0); c.add(top);
    sc.add(c);
    return { c, a: (i / 18) * Math.PI * 2 + r() * 0.2, lane: i % 2 ? 8.35 : 8.85, dir: i % 2 ? 1 : -1, k: i / 18 };
  });

  // drive: cuando un simulador está activo manda él (alturas, actividad, humo y petróleo); si no, la línea de tiempo (S)
  set.drive = { on: 0, h: SECTORS.map(() => 1), act: 0.65, ind: 0.6, oil: 0.5 };
  set.resetTags = () => { tags.forEach((t) => { t.querySelector('.sec-v').textContent = ''; t.classList.remove('up', 'dn'); }); set.bankTag.querySelector('.sec-v').textContent = 'tasa 7.00 %'; set.oilTag.querySelector('.sec-v').textContent = 'US$75'; set.facTag.querySelector('.sec-v').textContent = 'producción'; };
  set.resetTags();
  let last = 0;
  set.update = (time) => {
    const dt = Math.min(0.05, time - last); last = time;
    const D = set.drive.on ? set.drive : null;
    const night = clamp(S.night), act = clamp(D ? D.act : S.act, 0, 1.2), ind = D ? D.ind : S.ind, oilK = D ? D.oil : S.oil;
    towers.forEach((T, i) => {
      const target = clamp(D ? D.h[i] : S['h' + i] ?? 1, 0.3, 2.1);
      T.h = lerp(T.h, target, 0.08);
      T.body.scale.y = T.h; T.crown.position.y = TOWER_H * T.h;
      T.mat.emissiveIntensity = (0.04 + 0.9 * night) * (0.25 + 0.75 * act);
    });
    puffs.forEach((p) => {
      const k = (time * 0.12 * (0.6 + ind) + p.ph) % 1;
      p.s.position.set(facTopW.x + k * 1.2, facTopW.y + k * 3.2, facTopW.z - k * 0.4);
      p.s.scale.setScalar(0.4 + k * 1.6);
      p.s.material.opacity = clamp(ind) * 0.7 * Math.sin(k * Math.PI) * clamp(S.fade);
    });
    der.userData.beam.rotation.z = Math.sin(time * (0.8 + 3.2 * clamp(oilK))) * 0.32;
    const vis = Math.round(4 + 14 * clamp(act));
    cars.forEach((C, i) => {
      C.c.visible = i < vis;
      C.a += C.dir * dt * (0.05 + 0.22 * act);
      C.c.position.set(Math.cos(C.a) * C.lane, 0, Math.sin(C.a) * C.lane);
      C.c.rotation.y = -C.a + (C.dir > 0 ? -Math.PI / 2 : Math.PI / 2);
    });
  };
  return set;
}
