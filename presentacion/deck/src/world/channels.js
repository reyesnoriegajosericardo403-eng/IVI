// San Petersburgo en maqueta: del muelle al importador exclusivo y de ahí, por tres caminos, a la mesa del consumidor.
// La línea de tiempo mueve S; el tráfico de los caminos, el agua y los pulsos corren con el reloj.
import * as THREE from 'three';
import { canvasTexture } from './world.js';
import { C } from '../art.js';

const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const ROUTES = {
  retail: { color: '#B2122F', to: V(17, 0, -9), name: 'Retail moderno', why: 'Volumen y anaquel: cadenas como X5 Group, el mayor minorista de alimentos de Rusia.' },
  horeca: { color: '#D86A86', to: V(18, 0, 0), name: 'Gourmet y HoReCa', why: 'Margen y relato de comercio justo, a través de un distribuidor especializado.' },
  online: { color: '#CFAE6B', to: V(17, 0, 9), name: 'Comercio electrónico', why: 'Cobertura nacional, con el importador como vendedor registrado.' },
};

function ribbon(curve, width, segs = 160) {
  const pos = [], uv = [], idx = [], up = V(0, 1, 0);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, p = curve.getPointAt(t), tg = curve.getTangentAt(t), side = new THREE.Vector3().crossVectors(up, tg).normalize().multiplyScalar(width / 2);
    pos.push(p.x + side.x, 0.03, p.z + side.z, p.x - side.x, 0.03, p.z - side.z); uv.push(t, 0, t, 1);
    if (i < segs) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function roadMat(color, len) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uP: { value: 0 }, uT: { value: 0 }, uC: { value: new THREE.Color(color) }, uL: { value: len }, uA: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uP, uT, uL, uA; uniform vec3 uC;
      void main(){
        if (vUv.x > uP) discard;
        float edge = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
        float c = abs(vUv.y - 0.5) * 2.0;
        float chev = fract(vUv.x * uL * 0.45 - c * 0.35 - uT * 0.9);
        float arrow = smoothstep(0.0, 0.08, chev) * (1.0 - smoothstep(0.22, 0.3, chev));
        vec3 base = mix(vec3(0.13,0.05,0.07), uC * 0.55, 0.35);
        vec3 col = mix(base, uC, arrow * 0.95);
        col = mix(uC, col, edge);
        float head = smoothstep(uP - 0.04, uP, vUv.x);
        col += vec3(1.0,0.92,0.8) * head * 0.6;
        gl_FragColor = vec4(col, uA * 0.96);
      }`,
  });
}

export function createChannels(world, labelLayer) {
  const scene = new THREE.Scene(); scene.environment = world.env;
  scene.fog = new THREE.Fog('#16050A', 50, 130);
  const cam = new THREE.PerspectiveCamera(32, 16 / 9, 0.3, 400);
  const std = (color, rough = 0.6, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const MT = {
    ground: std('#2A0B13', 0.9, 0, { envMapIntensity: 0.15 }), quay: std('#7E6E68', 0.9, 0, { envMapIntensity: 0.3 }), ivory: std('#EDE3D1', 0.6), stone: std('#C9B9A6', 0.75),
    burdeos: std('#5C0F22', 0.5, 0.15), fresa: std('#B2122F', 0.5), guayaba: std('#C2546B', 0.55), gold: std('#CFAE6B', 0.35, 0.8), dark: std('#1E1416', 0.7),
    glass: std('#3A4A52', 0.12, 0.5, { emissive: '#FFE3B0', emissiveIntensity: 0.18 }), win: new THREE.MeshBasicMaterial({ color: '#FFDFA8', toneMapped: false }), kraft: std('#C9A06A', 0.9),
    water: new THREE.MeshPhysicalMaterial({ color: '#1A0A14', roughness: 0.18, metalness: 0.2, clearcoat: 1, envMapIntensity: 0.9 }),
  };
  const add = (geo, mat, x, y, z, p = scene, sh = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (sh) { m.castShadow = true; m.receiveShadow = true; } p.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, p, sh) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p, sh);
  const sign = (w, h, draw, x, y, z, p = scene, ry = 0) => { const t = canvasTexture(Math.round(512 * w / h), 512, draw); const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }), x, y, z, p, false); m.rotation.y = ry; return m; };
  const signText = (title, sub, bg) => (g, W, H) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); } g.fillStyle = bg ? '#FBF5EC' : '#CFAE6B'; g.textAlign = 'center'; g.font = `700 ${sub ? 210 : 260}px BodoniTitle, serif`; g.fillText(title, W / 2, sub ? 250 : 340); if (sub) { g.font = '500 120px Jost, sans-serif'; g.fillText(sub, W / 2, 420); } };

  scene.add(new THREE.HemisphereLight('#FFE4C4', '#2B0A12', 1.15));
  const key = new THREE.DirectionalLight('#FFE0B8', 2.2); key.position.set(-20, 40, 26); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -45, right: 45, top: 30, bottom: -30, near: 1, far: 120 }); key.shadow.bias = -0.0008; scene.add(key);
  const rim = new THREE.DirectionalLight('#CFAE6B', 0.8); rim.position.set(30, 18, -30); scene.add(rim);

  // ---- terreno, agua y muelle ----
  const ground = add(new THREE.PlaneGeometry(220, 120), MT.ground, 30, 0, 0, scene, false); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
  const gridTex = canvasTexture(512, 512, (g, W, H) => { g.strokeStyle = 'rgba(207,174,107,.07)'; g.lineWidth = 2; for (let i = 0; i <= W; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, H); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(W, i); g.stroke(); } });
  gridTex.wrapS = gridTex.wrapT = THREE.RepeatWrapping; gridTex.repeat.set(30, 16);
  const grid = add(new THREE.PlaneGeometry(220, 120), new THREE.MeshBasicMaterial({ map: gridTex, transparent: true, depthWrite: false }), 30, 0.005, 0, scene, false); grid.rotation.x = -Math.PI / 2;
  const water = add(new THREE.PlaneGeometry(60, 120, 1, 1), MT.water, -46, -0.25, 0, scene, false); water.rotation.x = -Math.PI / 2; water.receiveShadow = true;
  box(6, 0.7, 40, MT.quay, -13, 0.1, 0);
  for (let z = -18; z <= 18; z += 4) box(0.3, 0.4, 0.3, MT.dark, -15.8, 0.6, z);
  const quayLine = add(new THREE.PlaneGeometry(0.12, 40), new THREE.MeshBasicMaterial({ color: '#CFAE6B' }), -15.6, 0.46, 0, scene, false); quayLine.rotation.x = -Math.PI / 2;
  sign(9, 1.6, signText('Puerto de San Petersburgo'), -13, 0.47, 14.5, scene).rotation.x = -Math.PI / 2;

  // ---- buque alimentador atracado ----
  const ship = new THREE.Group(); ship.position.set(-21.5, 0, 0); scene.add(ship);
  const hullS = new THREE.Shape(); hullS.moveTo(-3, -12); hullS.lineTo(3, -12); hullS.lineTo(3, 9); hullS.quadraticCurveTo(3, 12, 0, 14); hullS.quadraticCurveTo(-3, 12, -3, 9); hullS.lineTo(-3, -12);
  const hull = new THREE.ExtrudeGeometry(hullS, { depth: 3, bevelEnabled: false }); hull.rotateX(Math.PI / 2); hull.translate(0, 1.6, 0);
  add(hull, MT.dark, 0, 0, 0, ship); box(6.1, 0.4, 24, MT.fresa, 0, 1.2, -0.6, ship);
  box(5, 4, 4, MT.ivory, 0, 3.6, -10, ship); box(1.2, 2, 1.2, std('#D8791B', 0.5), 0, 6.2, -10.8, ship);
  const shipStack = new THREE.InstancedMesh(new THREE.BoxGeometry(2.4, 2.5, 6), std('#ffffff', 0.7), 12); ship.add(shipStack);
  { const m4 = new THREE.Matrix4(), pal = ['#5C0F22', '#7A5A4D', '#3E4A3A', '#D8791B', '#2B3A4A']; let k = 0; for (let r = 0; r < 2; r++) for (let b = 0; b < 3; b++) for (let h = 0; h < 2; h++) { m4.makeTranslation(-1.25 + r * 2.5, 2.9 + h * 2.55, -4.5 + b * 6.2); shipStack.setMatrixAt(k, m4); shipStack.setColorAt(k, new THREE.Color(pal[(k * 3) % pal.length])); k++; } shipStack.count = k; }
  // ---- grúa ----
  const crane = new THREE.Group(); crane.position.set(-13.4, 0.45, 2); scene.add(crane);
  const yel = std('#D9B26A', 0.5, 0.3);
  for (const sx of [-2.2, 2.2]) for (const sz of [-2, 2]) box(0.35, 11, 0.35, yel, sx, 5.5, sz, crane);
  box(4.8, 0.5, 0.5, yel, 0, 11, -2, crane); box(4.8, 0.5, 0.5, yel, 0, 11, 2, crane);
  box(14, 0.8, 1.0, yel, -4.5, 11.6, 0, crane);
  const trolley = box(1.2, 0.6, 1.4, MT.dark, 0, 11.1, 0, crane);
  const spreader = box(1.6, 0.25, 6.2, MT.gold, 0, 8, 0, crane);
  const cable = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, -1, 0)]), new THREE.LineBasicMaterial({ color: '#1E1416' })); crane.add(cable);

  // ---- contenedor Tonalli y camión ----
  const ctex = canvasTexture(1024, 440, (g, W, H) => { g.fillStyle = '#8E1530'; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 22) { g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x, 0, 7, H); } g.fillStyle = '#CFAE6B'; g.font = '700 170px BodoniTitle, serif'; g.fillText('TONALLI', 60, 270); });
  const cPlain = std('#8E1530', 0.55, 0.3), cSide = std('#ffffff', 0.55, 0.3, { map: ctex });
  const tonalli = box(2.44, 2.59, 6.06, [cSide, cSide, cPlain, cPlain, cPlain, cPlain], 0, 0, 0);
  const SHIP_SLOT = V(-21.5 + 1.25, 2.9 + 2.55 * 2, 2.0);
  const truck = new THREE.Group(); scene.add(truck);
  const vehicle = (parent, color, len = 7.5, cargoColor = null) => {
    const g = new THREE.Group(); parent.add(g);
    box(len, 0.35, 2.2, MT.dark, 0, 0.95, 0, g);
    box(1.9, 2.1, 2.2, std(color, 0.5), len / 2 - 0.6, 1.9, 0, g); box(0.05, 0.8, 1.9, MT.glass, len / 2 + 0.36, 2.35, 0, g, false);
    for (const x of [-len / 2 + 1.2, -len / 2 + 2.3, len / 2 - 0.9]) for (const z of [-1, 1]) { const w = add(new THREE.CylinderGeometry(0.45, 0.45, 0.32, 16), MT.dark, x, 0.45, z, g); w.rotation.x = Math.PI / 2; }
    if (cargoColor) box(len - 2.2, 2.0, 2.15, std(cargoColor, 0.6), -0.9, 2.1, 0, g);
    return g;
  };
  const truckBody = vehicle(truck, '#EDE3D1', 7.5);
  const TRUCK_PATH = new THREE.CatmullRomCurve3([V(-12.4, 0, 2), V(-9, 0, 2.2), V(-6.2, 0, 1.2), V(-4.6, 0, 0), V(-1, 0, 0)], false, 'catmullrom', 0.3);

  // ---- almacén del importador ----
  const wh = new THREE.Group(); scene.add(wh);
  box(8, 4.6, 8, MT.ivory, 0, 2.3, 0, wh); box(8.3, 0.5, 8.3, MT.burdeos, 0, 4.85, 0, wh);
  const door = box(0.1, 3.4, 3.2, std('#7A5A4D', 0.6, 0.3), -4.06, 1.7, 0, wh);
  box(0.12, 0.25, 3.6, MT.gold, -4.08, 3.55, 0, wh, false);
  for (const z of [-2.6, 0, 2.6]) { box(0.1, 2.6, 2.0, std('#7A5A4D', 0.6, 0.3), 4.06, 1.3, z, wh); box(0.8, 0.5, 2.2, MT.dark, 4.5, 0.25, z, wh); }
  const whSign = sign(7.6, 1.5, signText('Importador exclusivo', 'Санкт-Петербург', '#5C0F22'), 0, 6.0, 0.0, wh, 0);
  whSign.rotation.y = 0; whSign.position.z = 0.2;
  const eac = sign(1.1, 0.5, (g, W, H) => { g.fillStyle = '#FBF5EC'; g.fillRect(0, 0, W, H); g.strokeStyle = '#1A060B'; g.lineWidth = 26; g.strokeRect(20, 20, W - 40, H - 40); g.fillStyle = '#1A060B'; g.font = '800 300px Jost'; g.textAlign = 'center'; g.fillText('EAC', W / 2, 360); }, -4.13, 3.95, -1.0, wh, -Math.PI / 2);

  // ---- tres caminos ----
  const routes = {};
  const FROM = V(4.6, 0, 0);
  Object.entries(ROUTES).forEach(([k, r], i) => {
    const z0 = [-2.6, 0, 2.6][i];
    const curve = new THREE.CatmullRomCurve3([V(4.6, 0, z0), V(8, 0, z0 + (r.to.z - z0) * 0.25), V(11.5, 0, r.to.z * 0.85), V(r.to.x - 4.3, 0, r.to.z)], false, 'catmullrom', 0.4);
    const len = curve.getLength();
    const mat = roadMat(r.color, len);
    const mesh = add(ribbon(curve, 1.5), mat, 0, 0, 0, scene, false); mesh.renderOrder = 2;
    const vans = [0, 1].map(() => vehicle(scene, r.color, 3.6, '#EDE3D1'));
    vans.forEach((v) => v.scale.setScalar(0.42));
    routes[k] = { curve, mat, mesh, vans, len };
  });
  // a la mesa del consumidor
  const HOME = V(33, 0, 0);
  const homeRoads = Object.entries(ROUTES).map(([k, r]) => {
    const curve = new THREE.CatmullRomCurve3([V(r.to.x + 4.4, 0, r.to.z), V(r.to.x + 8, 0, r.to.z * 0.7), V(HOME.x - 5.5, 0, r.to.z * 0.18)], false, 'catmullrom', 0.4);
    const mat = roadMat(r.color, curve.getLength()); const mesh = add(ribbon(curve, 0.7), mat, 0, 0, 0, scene, false); mesh.renderOrder = 2;
    return { curve, mat };
  });

  // ---- destinos ----
  const dest = {};
  { // supermercado
    const g = new THREE.Group(); g.position.copy(ROUTES.retail.to); scene.add(g);
    box(8.5, 3.6, 6.5, MT.ivory, 0, 1.8, 0, g); box(8.7, 0.4, 6.7, MT.fresa, 0, 3.8, 0, g);
    box(8.52, 2.2, 0.1, MT.glass, 0, 1.3, 3.26, g, false); box(0.1, 2.2, 5.0, MT.glass, -4.26, 1.3, 0, g, false);
    const shelf = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.26, 10), std('#B2122F', 0.4), 120); g.add(shelf);
    const m4 = new THREE.Matrix4(); let k = 0; const cols = ['#B2122F', '#D8791B', '#C2546B'];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 40; c++) { m4.makeTranslation(-3.6 + (c % 20) * 0.37, 0.7 + r * 0.55, 2.7 - Math.floor(c / 20) * 0.5); shelf.setMatrixAt(k, m4); shelf.setColorAt(k, new THREE.Color(cols[(c >> 2) % 3])); k++; }
    sign(6.5, 1.2, signText('Retail moderno', null, '#B2122F'), 0, 4.65, 0.4, g);
    dest.retail = g;
  }
  { // gourmet y café
    const g = new THREE.Group(); g.position.copy(ROUTES.horeca.to); scene.add(g);
    box(7, 3.2, 5.5, MT.stone, 0, 1.6, 0, g); box(7.2, 0.35, 5.7, MT.burdeos, 0, 3.35, 0, g);
    const aw = box(7.2, 0.12, 1.6, MT.guayaba, 0, 2.6, 3.4, g); aw.rotation.x = 0.35;
    box(7.02, 1.8, 0.1, MT.glass, 0, 1.2, 2.76, g, false);
    for (const x of [-2.2, 0, 2.2]) { add(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 20), MT.ivory, x, 0.75, 4.6, g); add(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8), MT.dark, x, 0.37, 4.6, g); add(new THREE.ConeGeometry(0.9, 0.5, 16), MT.guayaba, x, 2.0, 4.6, g); add(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 6), MT.dark, x, 1.3, 4.6, g); add(new THREE.CylinderGeometry(0.09, 0.09, 0.2, 10), MT.fresa, x + 0.15, 0.88, 4.6, g); }
    sign(6, 1.1, signText('Gourmet y café', null, '#C2546B'), 0, 4.1, 0.5, g);
    dest.horeca = g;
  }
  { // centro de pedidos en línea
    const g = new THREE.Group(); g.position.copy(ROUTES.online.to); scene.add(g);
    box(8, 3.4, 6, MT.ivory, 0, 1.7, 0, g); box(8.2, 0.4, 6.2, MT.gold, 0, 3.6, 0, g);
    for (const x of [-2.4, 0, 2.4]) box(2.0, 2.4, 0.1, std('#7A5A4D', 0.6, 0.3), x, 1.2, 3.03, g);
    const phone = new THREE.Group(); phone.position.set(0, 6.6, 0.4); g.add(phone);
    box(1.6, 2.9, 0.18, MT.dark, 0, 0, 0, phone);
    sign(1.36, 2.5, (c, W, H) => { c.fillStyle = '#FBF5EC'; c.fillRect(0, 0, W, H); c.fillStyle = '#5C0F22'; c.fillRect(0, 0, W, 90); c.fillStyle = '#FBF5EC'; c.font = '600 60px Jost'; c.textAlign = 'center'; c.fillText('Заказ', W / 2, 64); c.fillStyle = '#B2122F'; c.beginPath(); c.roundRect(40, 140, W - 80, 260, 30); c.fill(); c.fillStyle = '#FBF5EC'; c.font = '700 70px BodoniTitle'; c.fillText('Tonalli', W / 2, 300); c.fillStyle = '#1A060B'; c.font = '500 52px Jost'; c.fillText('300 г', W / 2, 480); c.fillStyle = '#5E8A45'; c.beginPath(); c.roundRect(40, 760, W - 80, 120, 60); c.fill(); c.fillStyle = '#FBF5EC'; c.font = '600 56px Jost'; c.fillText('Купить', W / 2, 840); }, 0, 0, 0.1, phone);
    sign(6.4, 1.1, signText('Comercio electrónico', null, '#9C7E44'), 0, 4.4, 0.4, g);
    dest.online = g; dest.phone = phone;
  }
  { // hogar del consumidor
    const g = new THREE.Group(); g.position.copy(HOME); scene.add(g);
    box(7, 9, 6, std('#D9C6A8', 0.7), 2, 4.5, 0, g); box(7.2, 0.4, 6.2, MT.burdeos, 2, 9.2, 0, g);
    const wins = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.9, 1.1), MT.win, 30); g.add(wins);
    const m4 = new THREE.Matrix4(); let k = 0; for (let f = 0; f < 5; f++) for (let c = 0; c < 4; c++) { m4.makeRotationY(-Math.PI / 2); m4.setPosition(-1.52, 1.2 + f * 1.7, -2.1 + c * 1.4); wins.setMatrixAt(k++, m4); } wins.count = k;
    // la mesa con los tres frascos
    add(new THREE.CylinderGeometry(1.6, 1.6, 0.1, 32), std('#5C3A28', 0.5), -4.0, 1.0, 0, g); add(new THREE.CylinderGeometry(0.12, 0.2, 1.0, 10), std('#3B2418', 0.6), -4.0, 0.5, 0, g);
    add(new THREE.CylinderGeometry(1.4, 1.4, 0.02, 32), std('#FBF5EC', 0.8), -4.0, 1.06, 0, g, false);
    ['#B2122F', '#D8791B', '#C2546B'].forEach((c, i) => { const j = new THREE.Group(); j.position.set(-4.6 + i * 0.6, 1.07, -0.15 + (i % 2) * 0.3); g.add(j); add(new THREE.CylinderGeometry(0.2, 0.2, 0.45, 18), std(c, 0.3, 0, { emissive: c, emissiveIntensity: 0.12 }), 0, 0.23, 0, j); add(new THREE.CylinderGeometry(0.205, 0.205, 0.16, 18, 1, true), std('#FBF5EC', 0.7), 0, 0.22, 0, j); add(new THREE.CylinderGeometry(0.19, 0.19, 0.08, 18), MT.gold, 0, 0.5, 0, j); });
    add(new THREE.CylinderGeometry(0.35, 0.3, 0.06, 20), MT.ivory, -3.4, 1.09, 0.7, g); add(new THREE.BoxGeometry(0.8, 0.05, 0.5), std('#D9B26A', 0.7), -3.6, 1.1, -0.8, g);
    dest.home = g;
  }

  // ---- conflictos: distribuidor rival, territorio y precios ----
  const rival = new THREE.Group(); scene.add(rival); vehicle(rival, '#6E6E70', 7.5, '#8E8E90'); rival.scale.setScalar(0.5);
  const RIVAL_PATH = new THREE.CatmullRomCurve3([V(2, 0, -22), V(6, 0, -16), V(10, 0, -11.5), V(12.2, 0, -9.6)], false, 'catmullrom', 0.4);
  const clash = add(new THREE.RingGeometry(3.2, 3.6, 48), new THREE.MeshBasicMaterial({ color: '#B2122F', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), ROUTES.retail.to.x - 4, 0.06, -9, scene, false); clash.rotation.x = -Math.PI / 2;
  const terrTex = canvasTexture(1024, 512, (g, W, H) => { g.strokeStyle = '#CFAE6B'; g.lineWidth = 14; g.setLineDash([46, 30]); g.strokeRect(10, 10, W - 20, H - 20); g.fillStyle = 'rgba(207,174,107,.09)'; g.fillRect(10, 10, W - 20, H - 20); });
  const terr = add(new THREE.PlaneGeometry(48, 30), new THREE.MeshBasicMaterial({ map: terrTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), 14, 0.07, 0, scene, false); terr.rotation.x = -Math.PI / 2;

  // ---- descuentos: pilas de contenedores en el muelle ----
  const stacks = [];
  const stackMat = [std('#8E1530', 0.55, 0.3), std('#7A1028', 0.55, 0.3)];
  [[1, -15.5], [3, -10], [5, -4.5]].forEach(([n, z], si) => {
    const g = new THREE.Group(); g.position.set(-11.2, 0.45, z); scene.add(g);
    const cs = []; for (let i = 0; i < n; i++) { const c = box(2.44, 2.55, 5.2, stackMat[i % 2], 0, 1.28 + i * 2.6, 0, g); c.userData.y = 1.28 + i * 2.6; cs.push(c); }
    stacks.push({ g, cs });
  });

  // ---- etiquetas HTML ----
  const labels = [];
  const mk = (pos, html, cls) => { const el = document.createElement('div'); el.className = 'why ' + (cls || ''); el.innerHTML = html; labelLayer.appendChild(el); const l = { el, pos, k: 0 }; labels.push(l); return l; };
  const L = {
    port: mk(V(-14, 4, -6), '<b>El contenedor llega</b><span>Del buque alimentador al camión del importador.</span>'),
    home: mk(V(31, 3.0, 0), '<b class="price">Consumidor final ruso</b>', 'tag'),
    rival: mk(V(9, 3.8, -12), '<b>Distribuidor B</b><span>Quiere venderle al mismo supermercado.</span>', 'alert'),
    clash: mk(V(13, 4.5, -5), '<b>Conflicto horizontal</b><span>Dos distribuidores, un mismo cliente.</span>', 'alert'),
    terr: mk(V(-2, 0.8, -13.5), '<b>Territorio exclusivo</b><span>Un solo importador por territorio, por contrato.</span>'),
    pStore: mk(V(17, 9.2, -9), '<b class="price">Precio en tienda</b>', 'tag'),
    pOnline: mk(V(17, 11.6, 9), '<b class="price">Precio en línea, más bajo</b>', 'tag alert'),
    pFix: mk(V(17, 11.6, 9), '<b class="price">Precio mínimo sugerido</b>', 'tag'),
    vert: mk(V(-6.5, 6.2, 2), '<b>Conflicto vertical</b><span>Se previene con contrato: Incoterm, plazos y arbitraje.</span>'),
    d0: mk(V(-9.4, 4.0, -15.5), '<b>1 contenedor</b><span class="pct">0 %</span>', 'disc'),
    d1: mk(V(-9.4, 6.6, -10), '<b>2 o 3 por trimestre</b><span class="pct">3 %</span>', 'disc'),
    d2: mk(V(-9.4, 9.2, -4.5), '<b>4 o más por trimestre</b><span class="pct">5 %</span>', 'disc'),
  };

  const S = {
    tx: -16, ty: 0, tz: 0, az: -40, el: 72, dist: 70, shift: 0,
    lift: 0, truck: 0, door: 0, retail: 0, horeca: 0, online: 0, home: 0, traffic: 0,
    rival: 0, clash: 0, terr: 0, price: 0, fix: 0, stack: 0,
  };
  Object.keys(L).forEach((k) => (S['l_' + k] = 0));
  const P = { on: 0 };
  const view = { az: 0, el: 0 };
  const tmp = V(0, 0, 0);
  const place = (obj, curve, t, ahead = 0.01) => { const p = curve.getPointAt(clamp01(t)), q = curve.getPointAt(clamp01(t + ahead)); obj.position.set(p.x, 0, p.z); obj.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x); };
  function update(time, drag) {
    view.az += ((drag.active ? -drag.x * 0.1 : 0) - view.az) * 0.12; view.el += ((drag.active ? drag.y * 0.05 : 0) - view.el) * 0.12;
    // grúa: del buque al camión
    const onTruck = V(-12.4, 2.6, 2);
    let cp;
    if (S.truck > 0) { place(truck, TRUCK_PATH, S.truck * 0.999); cp = V(0, 2.6, 0).applyAxisAngle(V(0, 1, 0), truck.rotation.y).add(truck.position).add(V(0, 0, 0)); }
    else {
      place(truck, TRUCK_PATH, 0);
      const l = S.lift, up = 10.2;
      if (l < 0.3) { cp = SHIP_SLOT.clone(); cp.y += (up - SHIP_SLOT.y) * sm(0, 0.3, l); }
      else if (l < 0.7) { const k = sm(0.3, 0.7, l); cp = V(SHIP_SLOT.x + (onTruck.x - SHIP_SLOT.x) * k, up, SHIP_SLOT.z + (onTruck.z - SHIP_SLOT.z) * k); }
      else { cp = onTruck.clone(); cp.y = up + (onTruck.y - up) * sm(0.7, 1, l); }
    }
    tonalli.position.copy(cp); tonalli.rotation.y = S.truck > 0 ? truck.rotation.y + Math.PI / 2 : sm(0.3, 0.7, S.lift) * (truck.rotation.y + Math.PI / 2);
    const vis = S.truck < 0.985; tonalli.visible = vis; truck.visible = vis;
    const lx = cp.x - crane.position.x, ly = cp.y - crane.position.y;
    const craneT = S.truck > 0 ? 1 : S.lift;
    trolley.position.x = craneT < 1 ? lx : -4; spreader.position.set(craneT < 1 ? lx : -4, craneT < 1 ? ly + 1.45 : 8, craneT < 1 ? cp.z - crane.position.z : 0);
    { const ps = cable.geometry.attributes.position; ps.setXYZ(0, trolley.position.x, 11, spreader.position.z); ps.setXYZ(1, spreader.position.x, spreader.position.y, spreader.position.z); ps.needsUpdate = true; }
    door.position.y = 1.7 + sm(0, 1, S.door) * 2.9; door.scale.y = 1 - sm(0, 1, S.door) * 0.85;
    // caminos y tráfico
    Object.entries(routes).forEach(([k, r], i) => {
      r.mat.uniforms.uP.value = S[k]; r.mat.uniforms.uT.value = time; r.mesh.visible = S[k] > 0.001;
      r.vans.forEach((v, j) => {
        const run = S[k] >= 0.999 ? ((time * 0.1 + j / 2 + i * 0.17) % 1) : S[k] * (1 - j * 0.5);
        v.visible = S[k] > 0.02 && run > 0.02 && run < 0.98 && (S[k] >= 0.999 || j === 0);
        if (v.visible) place(v, r.curve, run);
      });
    });
    homeRoads.forEach((r) => { r.mat.uniforms.uP.value = S.home; r.mat.uniforms.uT.value = time; });
    dest.phone.rotation.y = Math.sin(time * 0.8) * 0.25; dest.phone.position.y = 6.6 + Math.sin(time * 1.3) * 0.15;
    // conflictos
    rival.visible = S.rival > 0.01; if (rival.visible) place(rival, RIVAL_PATH, Math.min(S.rival, 1) * 0.999 - Math.max(0, S.terr) * 0.45);
    clash.material.opacity = S.clash * (0.55 + 0.45 * Math.sin(time * 6)) * (1 - S.terr); clash.scale.setScalar(1 + 0.08 * Math.sin(time * 6));
    terr.material.opacity = S.terr;
    // descuentos
    stacks.forEach((st, si) => { st.cs.forEach((c, i) => { const t = clamp01(S.stack * 3 - si * 0.6 - i * 0.18); c.visible = t > 0.001; c.position.y = c.userData.y + (1 - sm(0, 1, t)) * 6; }); });
    // cámara
    const az = THREE.MathUtils.degToRad(S.az + view.az + Math.sin(time * 0.17) * 1.2), el = THREE.MathUtils.degToRad(Math.max(5, Math.min(86, S.el + view.el)));
    const T = tmp.set(S.tx, S.ty, S.tz);
    cam.position.set(T.x + S.dist * Math.cos(el) * Math.sin(az), T.y + S.dist * Math.sin(el), T.z + S.dist * Math.cos(el) * Math.cos(az));
    cam.lookAt(T); cam.setViewOffset(1920, 1080, -S.shift, 0, 1920, 1080); cam.updateMatrixWorld();
    for (const [k, l] of Object.entries(L)) {
      const on = S['l_' + k];
      const p = l.pos.clone().project(cam);
      const sx = (p.x * 0.5 + 0.5) * 1920, sy = (-p.y * 0.5 + 0.5) * 1080;
      const show = on > 0.01 && p.z < 1 && sx > 40 && sx < 1880 && sy > 280 && sy < 1040;
      l.el.style.opacity = show ? on : 0;
      if (show) l.el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
    }
  }
  scene.traverse((o) => { if (o.isInstancedMesh) o.frustumCulled = false; });
  return { name: 'channels', scene, camera: cam, P, S, update };
}
