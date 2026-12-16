// Set «dojima»: el mercado de arroz de Dojima (Osaka, siglo XVIII), recreado con piezas simples: bodegas kura de muros
// blancos y techos de teja, pacas de arroz (tawara) apiladas, linternas de papel, el canal y, en los techos y las
// colinas, la cadena de banderas con la que, según se cuenta, Homma recibía los precios antes que nadie.
// Parámetros: relay (0→1 se levantan las banderas de lejos hacia cerca) · lan (linternas) · wave · l_dojima, l_flags, l_rice
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, prng, clamp, back, addLabel } from './kit.js';
import { FT } from './props.js';

export const DJ_CAM = {
  wide: { az: -10, el: 11, dist: 36, tx: 0, ty: 3.4, tz: -2, shift: 0 },
  right: { az: -16, el: 10, dist: 34, tx: 1, ty: 3.4, tz: -2, shift: 420 },
  street: { az: 14, el: 6, dist: 20, tx: -3, ty: 2.6, tz: 1, shift: 0 },
  rice: { az: -24, el: 14, dist: 14, tx: 4.5, ty: 1.6, tz: 2.5, shift: 0 },
  flags: { az: -32, el: 16, dist: 48, tx: -8, ty: 7, tz: -18, shift: 0 },
  coverIn: { az: 30, el: 5, dist: 12, tx: -6, ty: 2.4, tz: 2, shift: 0 },
  cover: { az: -14, el: 9, dist: 30, tx: 2, ty: 3.6, tz: -2, shift: 520 },
};

function plasterTex() {
  return canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f4efe4'; c.fillRect(0, 0, w, h); const r = prng(2); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(120,100,70,${r() * 0.05})`; c.fillRect(r() * w, r() * h, 3, 3); } });
}
function namakoTex() {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#3b3f46'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#eceae2'; c.lineWidth = 9; c.lineCap = 'round';
    for (let k = -4; k < 8; k++) { c.beginPath(); c.moveTo(k * 48, 0); c.lineTo(k * 48 + h, h); c.stroke(); c.beginPath(); c.moveTo(k * 48 + h, 0); c.lineTo(k * 48, h); c.stroke(); }
  }, { repeat: true });
}
function tileTex() {
  return canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#4a5058'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { const g = c.createLinearGradient(x, 0, x + 32, 0); g.addColorStop(0, '#5c636c'); g.addColorStop(0.5, '#3a3f46'); g.addColorStop(1, '#2c3036'); c.fillStyle = g; c.fillRect(x, 0, 32, h); } for (let y = 0; y < h; y += 42) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, y, w, 4); } }, { repeat: true });
}
function strawTex() {
  return canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#d8b56a'; c.fillRect(0, 0, w, h); const r = prng(6); for (let i = 0; i < 900; i++) { c.strokeStyle = `rgba(${120 + r() * 60},${90 + r() * 40},${30 + r() * 20},${0.25 + r() * 0.3})`; c.lineWidth = 1 + r(); const y = r() * h; c.beginPath(); c.moveTo(r() * w, y); c.lineTo(r() * w, y + (r() - 0.5) * 6); c.stroke(); } }, { repeat: true });
}
function earthTex() {
  return canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#d9c49b'; c.fillRect(0, 0, w, h); const r = prng(12); for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${130 + r() * 50},${100 + r() * 40},${60 + r() * 30},${r() * 0.18})`; c.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4); } }, { repeat: true });
}
function signTex(txt) {
  return canvasTex(512, 160, (c, w, h) => { c.fillStyle = '#5a3418'; roundRectPath(c, 6, 6, w - 12, h - 12, 18); c.fill(); c.strokeStyle = '#d9a441'; c.lineWidth = 6; roundRectPath(c, 18, 18, w - 36, h - 36, 10); c.stroke(); c.fillStyle = '#f6e7c4'; c.font = FT(72); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h / 2 + 4); });
}
function bale(m, capM, ropeM) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.1, 24, 1), m); b.rotation.z = Math.PI / 2; g.add(b);
  [-0.56, 0.56].forEach((x) => { const cap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), capM); cap.scale.y = 0.22; cap.rotation.z = x > 0 ? -Math.PI / 2 : Math.PI / 2; cap.position.x = x; g.add(cap); });
  [-0.3, 0, 0.3].forEach((x) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.035, 6, 24), ropeM); r.rotation.y = Math.PI / 2; r.position.x = x; g.add(r); });
  return g;
}
function kura(w, d, h, mats) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.32, d), mats.namako); base.position.y = h * 0.16; g.add(base);
  const up = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.68, d), mats.plaster); up.position.y = h * 0.32 + h * 0.34; g.add(up);
  // techo a dos aguas
  const rh = d * 0.42, rl = Math.hypot(d / 2 + 0.5, rh);
  [-1, 1].forEach((s) => { const r = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.16, rl), mats.tile); r.position.set(0, h + rh / 2, (s * (d / 2 + 0.5)) / 2); r.rotation.x = s * Math.atan2(rh, d / 2 + 0.5); g.add(r); });
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.32, 0.36), mats.dark); ridge.position.y = h + rh + 0.06; g.add(ridge);
  const gable = new THREE.Shape(); gable.moveTo(-d / 2, 0); gable.lineTo(d / 2, 0); gable.lineTo(0, rh); gable.closePath();
  [-1, 1].forEach((s) => { const gm = new THREE.Mesh(new THREE.ShapeGeometry(gable), mats.plaster); gm.rotation.y = (s * Math.PI) / 2; gm.position.set((s * w) / 2, h, 0); g.add(gm); });
  const door = new THREE.Mesh(new THREE.BoxGeometry(w * 0.26, h * 0.48, 0.12), mats.dark); door.position.set(0, h * 0.24, d / 2 + 0.04); g.add(door);
  const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.16, h * 0.14, 0.1), mats.dark); win.position.set(-w * 0.28, h * 0.74, d / 2 + 0.04); g.add(win);
  const win2 = win.clone(); win2.position.x = w * 0.28; g.add(win2);
  return g;
}

export function makeDojima() {
  const set = makeSet('dojima', { fov: 30, shadow: 30, key: 2.1, keyColor: '#ffe9c8', keyPos: [12, 18, 10], hemi: 1.05, sky: '#fff3df', ground: '#b9a27a', rim: 1.0, rimColor: '#ffd9a0', fog: ['#f6ead6', 60, 150], S: { ...DJ_CAM.wide, drift: 0.7 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { relay: 0, lan: 0, wave: 1, l_dojima: 0, l_flags: 0, l_rice: 0 });
  nightSpot(set, -4, 1, { r: 4, h: 12, k: 0.7 }); nightSpot(set, 5, 2, { r: 3.4, h: 10, k: 0.7 });
  const et = earthTex(); et.repeat.set(10, 10);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 200), std('#ffffff', { map: et, roughness: 0.95 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);
  // canal al frente
  const water = new THREE.Mesh(new THREE.PlaneGeometry(240, 7), new THREE.MeshStandardMaterial({ color: '#5aa6c8', roughness: 0.12, metalness: 0.1 })); water.rotation.x = -Math.PI / 2; water.position.set(0, 0.03, 10.5); water.userData.noNight = true; sc.add(water);
  const bank = new THREE.Mesh(new THREE.BoxGeometry(240, 0.5, 0.8), std('#9c958a', { roughness: 0.9 })); bank.position.set(0, 0.2, 6.8); bank.receiveShadow = true; sc.add(bank);
  const mats = { plaster: std('#ffffff', { map: plasterTex(), roughness: 0.9 }), namako: std('#ffffff', { map: namakoTex(), roughness: 0.8 }), tile: std('#ffffff', { map: tileTex(), roughness: 0.6 }), dark: std('#3a2a1e', { roughness: 0.7 }) };
  mats.namako.map.repeat.set(4, 1);
  [[-13, -6, 7, 5, 6], [-4.5, -7, 8, 5.6, 7], [5, -6.5, 7, 5, 6.2], [13.5, -6, 6.5, 4.8, 5.6], [-21, -7, 6, 4.6, 5.4], [21, -7, 6, 4.6, 5.2]].forEach(([x, z, w, d, h]) => { const k = kura(w, d, h, mats); k.position.set(x, 0, z); sc.add(k); });
  // letrero
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.81), new THREE.MeshStandardMaterial({ map: signTex('Dojima'), transparent: true })); sign.position.set(-4.5, 4.3, -4.13); sc.add(sign);
  // pacas de arroz apiladas
  const straw = strawTex(); straw.repeat.set(2, 1);
  const baleM = std('#ffffff', { map: straw, roughness: 0.95 }), capM = std('#c9a457', { roughness: 0.95 }), ropeM = std('#7a5a2c', { roughness: 0.9 });
  const pile = (x, z, rows, ry = 0) => { const g = new THREE.Group(); for (let r = 0; r < rows; r++) for (let k = 0; k < rows - r; k++) { const b = bale(baleM, capM, ropeM); b.position.set(0, 0.42 + r * 0.74, (k - (rows - r - 1) / 2) * 0.86); g.add(b); } g.position.set(x, 0, z); g.rotation.y = ry; sc.add(g); return g; };
  pile(4.5, 2.4, 3, 0.2); pile(7.4, 1.4, 2, -0.3); pile(-8.5, 1.8, 3, -0.15); pile(-11.4, 2.6, 2, 0.4); pile(1.2, -2.6, 2, 0.1);
  // mostrador con ábaco
  const ctr = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.0, 1.2), std('#7a4a2a', { roughness: 0.6 })); ctr.position.set(-2.4, 0.5, 1.6); ctr.castShadow = true; sc.add(ctr);
  const ab = new THREE.Group(); ab.position.set(-2.4, 1.08, 1.6); sc.add(ab);
  const abF = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 0.62), std('#3a2a1e')); ab.add(abF);
  for (let k = 0; k < 9; k++) for (let b = 0; b < 5; b++) { const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 10), std(b ? '#8E3F3F' : '#D9A441')); bd.position.set(-0.6 + k * 0.15, 0.06, -0.22 + b * 0.11 + (b ? 0.06 : 0)); ab.add(bd); }
  // linternas de papel
  const lanM = phys('#d9412e', { roughness: 0.6, emissive: '#ff7a3a', emissiveIntensity: 0.15 }); lanM.userData = { nightGlow: 1.6, nightGlowColor: '#ff9a4a' };
  const capL = std('#1d1d22');
  const lans = [];
  [[-13, -3.1], [-9.5, -3.1], [-6.2, -4.1], [-2.8, -4.1], [2.4, -3.6], [5.6, -3.6], [11, -3.1], [15.5, -3.1]].forEach(([x, z]) => {
    const g = new THREE.Group(); g.position.set(x, 3.6, z); sc.add(g);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.38, 20, 14), lanM); b.scale.y = 1.35; g.add(b);
    [-0.5, 0.5].forEach((y) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 16), capL); c.position.y = y; g.add(c); });
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.6, 4), capL); st.position.y = 0.82; g.add(st);
    lans.push(g);
  });
  const lanLights = [-8, 4, 13].map((x) => { const l = new THREE.PointLight('#ff9a4a', 0, 10, 1.8); l.position.set(x, 3.4, -2.6); sc.add(l); return l; });
  // colinas lejanas y cadena de banderas
  const hillM = std('#9fb6a0', { roughness: 1 });
  [[-60, -70, 22], [-25, -80, 18], [10, -85, 26], [45, -72, 20], [80, -80, 24]].forEach(([x, z, r]) => { const h = new THREE.Mesh(new THREE.ConeGeometry(r, r * 0.55, 7), hillM); h.position.set(x, r * 0.27, z); sc.add(h); });
  const flagM = new THREE.MeshStandardMaterial({ color: '#F23645', side: THREE.DoubleSide, roughness: 0.7, emissive: '#F23645', emissiveIntensity: 0.1 });
  flagM.userData = { nightGlow: 0.4, nightGlowColor: '#ff5a5a' };
  const poleM = std('#6b4a2a');
  const FL = [[60, -84, 13], [38, -74, 10.5], [16, -86, 13.5], [-6, -78, 11], [-20, -50, 4.2], [-16, -28, 3.2], [13.5, -6, 9.5], [-4.5, -7, 11], [-13, -6, 10]];
  const flags = FL.map(([x, z, y], i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
    const sc2 = i < 4 ? 2.6 : i < 6 ? 1.6 : 1;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * sc2, 0.06 * sc2, 3.2 * sc2, 6), poleM); pole.position.y = y + 1.6 * sc2; g.add(pole);
    const geo = new THREE.PlaneGeometry(1.6 * sc2, 1.0 * sc2, 10, 4); geo.translate(0.8 * sc2, 0, 0);
    const f = new THREE.Mesh(geo, flagM); f.position.set(0.05, y + 2.6 * sc2, 0); g.add(f);
    f.userData.base = geo.attributes.position.array.slice(); f.userData.sc = sc2; f.userData.y0 = y + 2.6 * sc2;
    return { g, f, pole };
  });
  sc.traverse((m) => { if (m.isMesh && m !== ground && m !== water) { m.castShadow = true; m.receiveShadow = true; } });
  ground.receiveShadow = true;

  addLabel(set, '<b>Mercado de arroz de Dojima</b><small>Osaka · siglo XVIII</small>', new THREE.Vector3(-4.5, 8.6, -7), 'l_dojima', 'light');
  addLabel(set, '<b>Banderas en los techos</b><small>de Sakata a Osaka, el precio viajaba de bandera en bandera</small>', new THREE.Vector3(-14, 8, -40), 'l_flags', 'light');
  addLabel(set, '<b>Pacas de arroz</b><small>el precio subía y bajaba con la cosecha… y con el miedo</small>', new THREE.Vector3(4.5, 3.4, 2.4), 'l_rice', 'light');

  set.update = (time) => {
    const rl = clamp(S.relay), n = clamp(S.night), lk = Math.max(clamp(S.lan), n);
    flags.forEach((F, i) => {
      const k = back(clamp(rl * (flags.length + 2) - i));
      F.f.scale.set(Math.max(0.001, k), Math.max(0.001, k), 1);
      F.f.position.y = F.f.userData.y0 - (1 - clamp(k)) * 1.2 * F.f.userData.sc;
      const p = F.f.geometry.attributes.position, b = F.f.userData.base, s = F.f.userData.sc;
      for (let v = 0; v < p.count; v++) { const x = b[v * 3]; p.setZ(v, Math.sin(x / s * 3 - time * 4 + i) * 0.12 * s * (x / (1.6 * s)) * S.wave); }
      p.needsUpdate = true;
    });
    lans.forEach((g, i) => { g.rotation.z = Math.sin(time * 1.3 + i) * 0.05; });
    lanM.emissiveIntensity = 0.15 + 0.85 * lk;
    lanLights.forEach((l, i) => (l.intensity = 14 * lk * (0.92 + 0.08 * Math.sin(time * 6 + i * 2))));
  };
  return set;
}
