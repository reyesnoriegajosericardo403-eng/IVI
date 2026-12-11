// Set «avenue»: de la calle de Plateros (1894) al Centro Bursátil de Paseo de la Reforma 255 (1990-2008).
// La avenida es RECTA (como Reforma en la vida real) y la cámara la recorre como un travelling de cine.
// Réplica del Centro Bursátil (arq. Juan José Díaz Infante, 1990): torre angular con «alas» de cristal negro
// y cumbre plateada de planos inclinados, y al frente la semiesfera de cristal espejo (32 m de diámetro) del Piso de Remates.
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, gold, prng, clamp, smooth, lerp, easeInOut, addLabel, D2R } from './kit.js';

export const MILES = [0.05, 0.27, 0.49, 0.71, 0.9];

// Eje de la avenida: z = Z0 - LEN·s (recta hacia -z); +x es la acera derecha (sur, donde está la BMV)
const Z0 = 60, LEN = 130;
const zAt = (s) => Z0 - LEN * s;
const Z_OLD = zAt(0.33), Z_MID = zAt(0.6), Z_END = -96;
const GLORIETA = { z: zAt(0.735), r: 6.2 };
const BMV = { dome: [19.5, -60.5], tower: [27, -69.5] };

function strip(sc, x0, x1, za, zb, mat, y = 0.02) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, za - zb), mat);
  m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (za + zb) / 2); m.receiveShadow = true; sc.add(m); return m;
}
// copia con su propio repeat (comparte el canvas; tex.clone() no sirve porque userData guarda el job del canvas)
function rep(tex, rx, ry) { const t = new THREE.CanvasTexture(tex.image); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.needsUpdate = true; return t; }

// caja con la tapa inclinada: top(x, z) devuelve la altura de cada esquina superior
function slopedBox(w, h, d, top) {
  const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > h - 1e-4) p.setY(i, top(p.getX(i), p.getZ(i)));
  g.computeVertexNormals(); return g;
}

export function makeAvenue() {
  const set = makeSet('avenue', { fov: 40, shadow: 60, key: 2.5, keyPos: [-30, 42, 18], hemi: 1.0, sky: '#fff6ea', ground: '#6a6a66', S: { el: 12, dist: 12, drift: 0.35 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { s: 0.01, modern: 0, dome: 0 });
  const sc = set.scene; const fog = new THREE.Fog('#f5f3ef', 28, 110); sc.fog = fog;

  // ---------- texturas ----------
  const cobble = canvasTex(256, 256, (c, w, h) => {
    const r = prng(4); c.fillStyle = '#8f7f6c'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = -11; x < w; x += 22) { const l = 150 + r() * 45; c.fillStyle = `rgb(${l},${l - 14},${l - 30})`; roundRectPath(c, x + ((y / 16) % 2) * 11 + 1, y + 1, 20, 14, 5); c.fill(); }
  }, { repeat: true });
  const asphalt = canvasTex(256, 512, (c, w, h) => {
    const r = prng(7); c.fillStyle = '#5d5f63'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const l = 80 + r() * 40; c.fillStyle = `rgba(${l},${l},${l + 4},.35)`; c.fillRect(r() * w, r() * h, 2, 2); }
  }, { repeat: true });
  // calzada central de Reforma: 4 carriles con rayas discontinuas y doble línea amarilla
  const lanes = canvasTex(512, 512, (c, w, h) => {
    const r = prng(9); c.fillStyle = '#5a5c60'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { const l = 80 + r() * 40; c.fillStyle = `rgba(${l},${l},${l + 4},.35)`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = '#E9C24A'; c.fillRect(w / 2 - 9, 0, 6, h); c.fillRect(w / 2 + 3, 0, 6, h);
    c.fillStyle = '#efeae0'; [0.25, 0.75].forEach((k) => { for (let y = 0; y < h; y += 128) c.fillRect(w * k - 4, y, 8, 70); });
    c.fillRect(4, 0, 7, h); c.fillRect(w - 11, 0, 7, h);
  }, { repeat: true });
  const pavers = canvasTex(256, 256, (c, w, h) => {
    const r = prng(11); c.fillStyle = '#c9bfae'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { const l = 205 + r() * 25; c.fillStyle = `rgb(${l},${l - 8},${l - 20})`; c.fillRect(x + 1, y + 1, 30, 30); }
  }, { repeat: true });
  const grass = canvasTex(256, 256, (c, w, h) => {
    const r = prng(13); c.fillStyle = '#6f9a55'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { c.fillStyle = r() < 0.5 ? 'rgba(60,110,50,.5)' : 'rgba(150,190,100,.45)'; c.fillRect(r() * w, r() * h, 2, 3); }
  }, { repeat: true });
  // fachadas
  const colonial = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,.10)'; for (let y = 84; y < h; y += 84) c.fillRect(0, y - 6, w, 6);
    for (let fl = 0; fl < 3; fl++) for (let x = 0; x < 3; x++) {
      const X = 26 + x * 80, Y = 18 + fl * 84;
      c.fillStyle = 'rgba(245,235,215,.95)'; c.fillRect(X - 6, Y - 6, 52, 66);
      c.fillStyle = fl === 2 ? 'rgba(70,40,30,.9)' : 'rgba(40,46,58,.85)'; c.fillRect(X, Y, 40, fl === 2 ? 58 : 52);
      if (fl < 2) { c.fillStyle = 'rgba(30,30,30,.85)'; c.fillRect(X - 8, Y + 50, 56, 4); for (let k = 0; k < 7; k++) c.fillRect(X - 6 + k * 8, Y + 36, 2, 16); }
    }
  });
  const midFacade = canvasTex(256, 512, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 12; y++) { c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 10 + y * 42 + 30, w, 4); for (let x = 0; x < 5; x++) { c.fillStyle = 'rgba(30,48,70,.7)'; c.fillRect(14 + x * 48, 12 + y * 42, 34, 24); } }
  });
  const glassFacade = canvasTex(256, 512, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 32; y++) for (let x = 0; x < 6; x++) { c.fillStyle = `rgba(16,52,92,${0.42 + ((x * 7 + y * 3) % 5) * 0.07})`; c.fillRect(6 + x * 42, 4 + y * 16, 38, 13); }
  });
  // cristal del Centro Bursátil (negro y plateado), con montantes y entrepisos
  const darkGlass = canvasTex(256, 1024, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2a3a4a'); gr.addColorStop(0.5, '#101820'); gr.addColorStop(1, '#22313f'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(150,175,195,.16)'; for (let y = 0; y < h; y += 38) c.fillRect(0, y, w, 2); for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2, h);
    const sky = c.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, 'rgba(190,215,235,.35)'); sky.addColorStop(0.45, 'rgba(190,215,235,0)'); c.fillStyle = sky; c.fillRect(0, 0, w, h);
  });
  const silverGlass = canvasTex(256, 1024, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#c3ccd3'); gr.addColorStop(0.5, '#eef2f5'); gr.addColorStop(1, '#aeb9c2'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(70,90,110,.35)'; for (let y = 0; y < h; y += 38) c.fillRect(0, y, w, 3); for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 2, h);
  });

  // ---------- suelo y calles (todo recto) ----------
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(320, 420), std('#cdbfa6', { roughness: 1, envMapIntensity: 0.1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.z = -30; ground.receiveShadow = true; sc.add(ground);
  const L_old = Z0 + 6 - Z_OLD, L_mid = Z_OLD - Z_MID, L_ref = Z_MID - Z_END;
  // 1894 · calle de Plateros: empedrado angosto
  strip(sc, -3, 3, Z0 + 6, Z_OLD, std('#ffffff', { map: rep(cobble, 2.4, L_old / 2.4), roughness: 0.95 }));
  [-1, 1].forEach((sd) => strip(sc, sd > 0 ? 3 : -4.4, sd > 0 ? 4.4 : -3, Z0 + 6, Z_OLD, std('#ffffff', { map: rep(pavers, 0.6, L_old / 2), roughness: 0.9 }), 0.09));
  // 1933-1975 · avenida que se ensancha
  strip(sc, -5, 5, Z_OLD, Z_MID, std('#ffffff', { map: rep(lanes, 1, L_mid / 9), roughness: 0.9 }));
  [-1, 1].forEach((sd) => strip(sc, sd > 0 ? 5 : -7.5, sd > 0 ? 7.5 : -5, Z_OLD, Z_MID, std('#ffffff', { map: rep(pavers, 1.2, L_mid / 2), roughness: 0.9 }), 0.09));
  // Paseo de la Reforma: calzada central, camellones arbolados, laterales y banquetas anchas
  strip(sc, -5, 5, Z_MID, Z_END, std('#ffffff', { map: rep(lanes, 1, L_ref / 9), roughness: 0.9 }));
  [-1, 1].forEach((sd) => {
    const X = (a, b) => (sd > 0 ? [a, b] : [-b, -a]);
    const [c0, c1] = X(5, 7.6); const cam = new THREE.Mesh(new THREE.BoxGeometry(c1 - c0, 0.22, Z_MID - Z_END), std('#ffffff', { map: rep(grass, 1, L_ref / 3), roughness: 1 }));
    cam.position.set((c0 + c1) / 2, 0.11, (Z_MID + Z_END) / 2); cam.receiveShadow = true; sc.add(cam);
    const curb = std('#e8e2d6', { roughness: 0.8 }); [c0, c1].forEach((x) => { const k = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, Z_MID - Z_END), curb); k.position.set(x, 0.13, (Z_MID + Z_END) / 2); sc.add(k); });
    const [l0, l1] = X(7.6, 11.2); strip(sc, l0, l1, Z_MID, Z_END, std('#ffffff', { map: rep(asphalt, 1, L_ref / 6), roughness: 0.9 }));
    const [b0, b1] = X(11.2, 15); strip(sc, b0, b1, Z_MID, Z_END, std('#ffffff', { map: rep(pavers, 1.6, L_ref / 2), roughness: 0.9 }), 0.09);
  });
  // glorieta con columna (monumento en el centro de la avenida)
  const glo = new THREE.Group(); glo.position.set(0, 0, GLORIETA.z); sc.add(glo);
  const ringRoad = new THREE.Mesh(new THREE.RingGeometry(GLORIETA.r, GLORIETA.r + 4.2, 64), std('#ffffff', { map: rep(asphalt, 4, 1), roughness: 0.9 })); ringRoad.rotation.x = -Math.PI / 2; ringRoad.position.y = 0.035; ringRoad.receiveShadow = true; glo.add(ringRoad);
  const island = new THREE.Mesh(new THREE.CylinderGeometry(GLORIETA.r, GLORIETA.r + 0.1, 0.3, 64), std('#ffffff', { map: rep(grass, 3, 3) })); island.position.y = 0.15; island.receiveShadow = true; glo.add(island);
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.8, 0.5, 48), std('#e6ddcb', { roughness: 0.7 })); plinth.position.y = 0.5; glo.add(plinth);
  const stone = std('#efe8da', { roughness: 0.55 });
  [[3.0, 1.2, 1.4], [2.3, 0.9, 2.45]].forEach(([w, h, y]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w * 1.4, h, w * 1.4), stone); b.position.y = y - h / 2 + 0.5; glo.add(b); });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 15, 24), stone); shaft.position.y = 2.9 + 7.5; glo.add(shaft);
  for (let k = 0; k < 4; k++) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.66 - k * 0.025, 0.07, 8, 24), gold()); band.rotation.x = Math.PI / 2; band.position.y = 4.5 + k * 3.6; glo.add(band); }
  const capital = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.6, 0.8, 24), stone); capital.position.y = 18.3; glo.add(capital);
  const fig = new THREE.Group(); fig.position.y = 18.7; glo.add(fig);
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.7, 12), gold()); body.position.y = 0.85; fig.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), gold()); head.position.y = 1.85; fig.add(head);
  const wingG = new THREE.Shape(); wingG.moveTo(0, 0); wingG.quadraticCurveTo(0.9, 0.5, 1.3, 1.6); wingG.quadraticCurveTo(0.6, 1.0, 0, 0.6);
  [-1, 1].forEach((sd) => { const wg = new THREE.Mesh(new THREE.ExtrudeGeometry(wingG, { depth: 0.05, bevelEnabled: false }), gold()); wg.position.set(0.1 * sd, 1.1, -0.15); wg.scale.x = sd; wg.rotation.y = sd * 0.5; fig.add(wg); });
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.0, 8), gold()); arm.position.set(0.3, 1.8, 0.1); arm.rotation.z = -0.5; fig.add(arm);
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 8, 16), gold()); wreath.position.set(0.55, 2.25, 0.1); fig.add(wreath);

  // ---------- edificios ----------
  const r = prng(1894);
  const old = [], cornice = [], mid = [], tall = [];
  const pushRow = (sd, za, zb, fn) => { let z = za; while (z > zb) { const b = fn(z); if (b) { b.z = z - b.d / 2; b.side = sd; } z -= (b ? b.d : 4) + (b && b.gap ? b.gap : 0); } };
  [-1, 1].forEach((sd) => {
    pushRow(sd, Z0 + 6, Z_OLD - 1, () => {
      const w = 6, d = 3.6 + r() * 2.2, h = 4.4 + Math.floor(r() * 3) * 1.15;
      const col = ['#9b4a3a', '#d9c3a0', '#c98e5e', '#b8684c', '#e2cfa8', '#a35c42', '#d6b07a'][Math.floor(r() * 7)];
      const b = { x: sd * (4.4 + w / 2), w, d, h, col }; old.push(b); return b;
    });
    pushRow(sd, Z_OLD - 1, Z_MID, () => {
      const w = 7 + r() * 3, d = 5 + r() * 3, h = 9 + r() * 10, col = ['#d8d2c4', '#b9b4a8', '#c7b79a', '#9fa7ad', '#ddd5c2'][Math.floor(r() * 5)];
      const b = { x: sd * (7.8 + w / 2), w, d, h, col, gap: 0.4 }; mid.push(b); return b;
    });
    pushRow(sd, Z_MID - 2, Z_END - 30, (z) => {
      if (sd > 0 && z < -32 && z > -88) return null; // terreno del Centro Bursátil y su entorno abierto
      const w = 7 + r() * 4, d = 6 + r() * 5, h = 16 + r() * 30, col = ['#8fb4cf', '#6f97b8', '#a9c6d9', '#5d7f9c', '#c6d3dc'][Math.floor(r() * 5)];
      const b = { x: sd * (15.6 + w / 2 + r() * 2), w, d, h, col, gap: 3 + r() * 5 }; tall.push(b); return b;
    });
  });
  // fondo detrás del Centro Bursátil (más bajo, para no competir con su silueta)
  for (let z = -30; z > -96; z -= 9 + r() * 4) { const w = 7 + r() * 5, h = 9 + r() * 12; mid.push({ x: 44 + r() * 14, z, w, d: 7 + r() * 4, h, col: ['#d8d2c4', '#c6d3dc', '#b9c4cc'][Math.floor(r() * 3)] }); }
  old.forEach((b) => cornice.push({ x: b.x - b.side * 0.12, z: b.z, w: b.w + 0.25, d: b.d - 0.1, h: 0.32, y: b.h, col: '#efe6d2' }));
  const inst = (list, mat, geo = new THREE.BoxGeometry(1, 1, 1)) => {
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
    list.forEach((b, i) => { M4.compose(new THREE.Vector3(b.x, (b.y || 0) + b.h / 2, b.z), q, new THREE.Vector3(b.w, b.h, b.d)); m.setMatrixAt(i, M4); m.setColorAt(i, c.set(b.col)); });
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; sc.add(m); return m;
  };
  inst(old, std('#ffffff', { map: colonial, roughness: 0.75, envMapIntensity: 0.3 }));
  inst(cornice, std('#ffffff', { roughness: 0.7 }));
  inst(mid, std('#ffffff', { map: midFacade, roughness: 0.6, envMapIntensity: 0.4 }));
  inst(tall, phys('#ffffff', { map: glassFacade, roughness: 0.18, metalness: 0.35, clearcoat: 0.8, envMapIntensity: 0.9 }));

  // árboles (camellones y banquetas), faroles y coches
  const trees = [], trunks = [], lamps = [];
  for (let z = Z_OLD - 3; z > Z_END; z -= 4.2) {
    const inRef = z < Z_MID;
    const xs = inRef ? [6.3, -6.3, 13.4, -13.4] : [6.4, -6.4];
    xs.forEach((x) => {
      if (Math.abs(z - GLORIETA.z) < GLORIETA.r + 5 && Math.abs(x) < 8) return;
      if (x > 0 && z < -44 && z > -68) return; // vista despejada hacia la BMV
      if (x > 12 && z < -32 && z > -88 && r() < 0.6) return;
      const s = 0.8 + r() * 0.5; trees.push({ x: x + (r() - 0.5) * 0.4, z: z + (r() - 0.5), s, col: ['#4f7f3f', '#5e8f48', '#3f6e3a', '#6b9a4e'][Math.floor(r() * 4)] });
    });
  }
  trees.forEach((t) => trunks.push({ x: t.x, z: t.z, w: 0.22 * t.s, h: 2.0 * t.s, d: 0.22 * t.s, col: '#6b4a32' }));
  inst(trunks, std('#ffffff', { roughness: 0.9 }), new THREE.CylinderGeometry(0.5, 0.6, 1, 6));
  inst(trees.map((t) => ({ x: t.x, z: t.z, y: 1.5 * t.s, w: 2.4 * t.s, h: 2.6 * t.s, d: 2.4 * t.s, col: t.col })), std('#ffffff', { roughness: 0.85, flatShading: true }), new THREE.IcosahedronGeometry(0.55, 1));
  for (let z = Z0 + 2; z > Z_OLD; z -= 6.5) [-3.5, 3.5].forEach((x) => lamps.push({ x, z }));
  const lampPole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.08, 3.2, 8), std('#1d1d1d', { roughness: 0.5, metalness: 0.4 }), lamps.length);
  const lampHead = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.12, 0.45, 6), std('#fff0c4', { emissive: '#ffcf7a', emissiveIntensity: 0.6 }), lamps.length);
  const M4 = new THREE.Matrix4();
  lamps.forEach((l, i) => { M4.makeTranslation(l.x, 1.6, l.z); lampPole.setMatrixAt(i, M4); M4.makeTranslation(l.x, 3.35, l.z); lampHead.setMatrixAt(i, M4); });
  [lampPole, lampHead].forEach((m) => { m.castShadow = true; m.frustumCulled = false; sc.add(m); });
  // coches que circulan (sólo en la parte moderna): +x baja hacia -z, -x sube hacia +z
  const cars = [], carCols = ['#c8372d', '#f2f2f2', '#2b5fa8', '#e7b622', '#3a3a3a', '#2f8a6a', '#d9d4c8'];
  [[1.4, -1], [3.6, -1], [-1.4, 1], [-3.6, 1], [9.4, -1], [-9.4, 1]].forEach(([x, dir], li) => { for (let k = 0; k < 5; k++) cars.push({ x, dir, off: k / 5 + r() * 0.08, sp: 0.018 + r() * 0.01 + li * 0.002, col: carCols[Math.floor(r() * carCols.length)] }); });
  const carBody = new THREE.InstancedMesh(new THREE.BoxGeometry(1.15, 0.55, 2.3), std('#ffffff', { roughness: 0.35, metalness: 0.3 }), cars.length);
  const carTop = new THREE.InstancedMesh(new THREE.BoxGeometry(1.0, 0.45, 1.2), std('#1c2a36', { roughness: 0.15, metalness: 0.5 }), cars.length);
  const cc = new THREE.Color(); cars.forEach((c, i) => carBody.setColorAt(i, cc.set(c.col)));
  [carBody, carTop].forEach((m) => { m.castShadow = true; m.frustumCulled = false; sc.add(m); });

  // ---------- hitos ----------
  const plaque = std('#3b2f28', { roughness: 0.6 });
  MILES.forEach((s, i) => {
    const z = zAt(s), x = s < 0.33 ? 3.75 : s < 0.6 ? 6.2 : 6.3;
    const g = new THREE.Group(); g.position.set(x, s >= 0.6 ? 0.22 : 0.09, z);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.4, 0.9), std(i < 2 ? '#d6c6a8' : '#e9eef2', { roughness: 0.7 })); ped.position.y = 1.2; g.add(ped);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.6, 4), std('#D9A441', { metalness: 0.8, roughness: 0.35 })); cap.rotation.y = Math.PI / 4; cap.position.y = 2.7; g.add(cap);
    const pl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.7), plaque); pl.position.set(-0.47, 1.6, 0); g.add(pl);
    sc.add(g); set['mile' + i] = g;
  });

  // ---------- Centro Bursátil (Reforma 255) ----------
  const bmv = new THREE.Group(); sc.add(bmv);
  const plaza = new THREE.Mesh(new THREE.BoxGeometry(22, 0.2, 40), std('#ffffff', { map: rep(pavers, 5, 9), roughness: 0.85 })); plaza.position.set(26, 0.1, -64); plaza.receiveShadow = true; bmv.add(plaza);
  // torre: núcleo plateado más alto, con remate de planos inclinados, y dos alas de cristal negro con cubiertas en pendiente
  const tower = new THREE.Group(); tower.position.set(BMV.tower[0], 0.2, BMV.tower[1]); tower.rotation.y = 0.18; bmv.add(tower);
  const dark = phys('#ffffff', { map: darkGlass, roughness: 0.08, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 });
  const silver = phys('#ffffff', { map: silverGlass, roughness: 0.12, metalness: 0.75, clearcoat: 1, envMapIntensity: 1.5 });
  // núcleo plateado: remate en cuña muy inclinada (la «cumbre de plata»)
  const core = new THREE.Mesh(slopedBox(4.6, 30, 4.6, (x, z) => (x < 0 ? 38 : 31) + (z > 0 ? 0.8 : -0.8)), silver); tower.add(core);
  // alas de cristal negro, con cubiertas en pendiente opuesta y desfasadas
  const wingA = new THREE.Mesh(slopedBox(5.2, 20, 5.0, (x, z) => (x > 0 ? 31 : 22) + (z > 0 ? -1.5 : 0)), dark); wingA.position.set(0.6, 0, 4.7); tower.add(wingA);
  const wingB = new THREE.Mesh(slopedBox(5.2, 20, 5.0, (x, z) => (x > 0 ? 21 : 29.5) + (z < 0 ? -1.5 : 0)), dark); wingB.position.set(-0.4, 0, -4.7); tower.add(wingB);
  const prow = new THREE.Mesh(slopedBox(3.4, 12, 3.4, (x, z) => (z > 0 ? 26 : 17)), dark); prow.rotation.y = Math.PI / 4; prow.position.set(-3.6, 0, 0.3); tower.add(prow);
  const podium = new THREE.Mesh(new THREE.BoxGeometry(18, 2.2, 18), std('#d9d6cf', { roughness: 0.6 })); podium.position.set(0, 1.1, 0); tower.add(podium);
  const lobby = new THREE.Mesh(new THREE.BoxGeometry(18.1, 1.2, 18.1), phys('#1d2a36', { roughness: 0.1, metalness: 0.5, clearcoat: 1 })); lobby.position.set(0, 1.0, 0); tower.add(lobby);
  // domo: semiesfera geodésica de cristal espejo (32 m ≈ 9.4 u de diámetro)
  const R = 4.7, ico = new THREE.IcosahedronGeometry(R, 3), ip = ico.attributes.position, keep = [];
  for (let i = 0; i < ip.count; i += 3) {
    const cy = (ip.getY(i) + ip.getY(i + 1) + ip.getY(i + 2)) / 3; if (cy < -0.25) continue;
    for (let k = 0; k < 3; k++) keep.push(ip.getX(i + k), Math.max(0, ip.getY(i + k)), ip.getZ(i + k));
  }
  const domeGeo = new THREE.BufferGeometry(); domeGeo.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); domeGeo.computeVertexNormals();
  const domeG = new THREE.Group(); domeG.position.set(BMV.dome[0], 0.75, BMV.dome[1]); bmv.add(domeG);
  const domeMat = new THREE.MeshPhysicalMaterial({ color: '#d6e9f4', metalness: 0.95, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.8, flatShading: true });
  const dome = new THREE.Mesh(domeGeo, domeMat); domeG.add(dome);
  const frames = new THREE.LineSegments(new THREE.EdgesGeometry(domeGeo, 1), new THREE.LineBasicMaterial({ color: '#33485a', transparent: true, opacity: 0.55 })); frames.scale.setScalar(1.003); domeG.add(frames);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.25, R + 0.45, 0.75, 64), std('#e6e2da', { roughness: 0.6 })); drum.position.y = -0.37; domeG.add(drum);
  const steps = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.4, R + 1.6, 0.25, 64), std('#d4cfc4', { roughness: 0.7 })); steps.position.y = -0.62; domeG.add(steps);
  const domeGlow = new THREE.Mesh(new THREE.SphereGeometry(R * 1.02, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#bfe8ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); domeG.add(domeGlow);
  // letrero monumental frente a Reforma
  const signT = canvasTex(1024, 192, (c, w, h) => {
    c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1c2a36'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '700 74px "InValue Titulos", Comfortaa, sans-serif'; c.fillText('Bolsa Mexicana de Valores', w / 2, 82);
    c.font = '600 38px "Open Sans", sans-serif'; c.fillStyle = '#5a6b78'; c.fillText('Centro Bursátil · Paseo de la Reforma 255', w / 2, 150);
  });
  const sign = new THREE.Group(); sign.position.set(15.6, 0.2, -53.5); sign.rotation.y = -Math.PI / 2 + 0.35; bmv.add(sign);
  const sMat = std('#d9d6cf');
  const sw = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.35, 0.5), [sMat, sMat, sMat, sMat, std('#ffffff', { map: signT, roughness: 0.5 }), sMat]); sw.position.y = 0.68; sign.add(sw);
  bmv.traverse((m) => { if (m.isMesh && m !== plaza && m !== domeGlow) { m.castShadow = true; m.receiveShadow = true; } });
  glo.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  const labels = ['1894 · Plateros No. 9', '1933 · Ley Reglamentaria', '1975 · Nace la BMV', '1990 · Reforma 255', '2005-2008 · Siefores e IPO'];
  labels.forEach((txt, i) => addLabel(set, txt, () => set['mile' + i].localToWorld(new THREE.Vector3(0, 3.4, 0)), 'l_m' + i, 'light'));
  addLabel(set, 'Centro Bursátil · BMV<small>domo de cristal de 32 m · Reforma 255</small>', () => domeG.localToWorld(new THREE.Vector3(0, R + 1.2, 0)), 'l_bmv', 'light');

  // ---------- cámara: travelling por la avenida y plano final contrapicado de la BMV ----------
  const warm = new THREE.Color('#efe2cf'), cool = new THREE.Color('#dcebf4'), tmp = new THREE.Color();
  const T = new THREE.Vector3(), C = new THREE.Vector3(), T2 = new THREE.Vector3(23, 15.6, -64.5), C2 = new THREE.Vector3(-11, 8, -42);
  const q = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  set.update = (time) => {
    const s = clamp(S.s, 0, 0.93), k = smooth(0.5, 0.78, s);
    const lat = lerp(1.5, 3.0, k), hgt = lerp(4.0, 6.2, k);
    C.set(lat + Math.sin(s * 9) * 0.35, hgt, zAt(Math.max(0, s - 0.015)));
    T.set(lat * 0.35, lerp(2.4, 3.6, k), zAt(Math.min(1, s + 0.075)));
    const e = easeInOut(S.dome);
    if (e > 0) { C.lerp(C2, e); T.lerp(T2, e); }
    const d = C.clone().sub(T);
    S.tx = T.x; S.ty = T.y; S.tz = T.z; S.dist = d.length(); S.az = Math.atan2(d.x, d.z) / D2R; S.el = Math.asin(d.y / S.dist) / D2R;
    fog.color.copy(tmp.copy(warm).lerp(cool, S.modern));
    // tráfico (aparece con la avenida moderna)
    const show = smooth(0.15, 0.5, S.modern);
    cars.forEach((c, i) => {
      const u = (((c.off + time * c.sp) % 1) + 1) % 1;
      const z = c.dir < 0 ? lerp(Z_OLD, Z_END, u) : lerp(Z_END, Z_OLD, u);
      const lane = Math.abs(c.x) > 8 && z > Z_MID ? 0 : 1; // laterales sólo en Reforma
      const free = Math.abs(z - GLORIETA.z) < GLORIETA.r + 1 ? 0 : 1;
      const k0 = Math.max(0.0001, show * lane * free);
      q.setFromAxisAngle(UP, c.dir < 0 ? 0 : Math.PI);
      M4.compose(V.set(c.x, 0.42, z), q, SC.set(k0, k0, k0)); carBody.setMatrixAt(i, M4);
      M4.compose(V.set(c.x, 0.88, z + 0.1 * c.dir), q, SC.set(k0, k0, k0)); carTop.setMatrixAt(i, M4);
    });
    carBody.instanceMatrix.needsUpdate = true; carTop.instanceMatrix.needsUpdate = true;
    domeGlow.material.opacity = 0.18 * clamp(S.dome) * (0.6 + 0.4 * Math.sin(time * 1.6));
  };
  return set;
}
