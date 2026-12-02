// Planta Tonalli en 3D: once máquinas en línea, todas en movimiento.
// La cámara (P.tx, P.ty, P.tz, P.az, P.el, P.dist) y los indicadores (P.weigh, P.dose, P.brix, P.cool, P.qc, P.pal, P.wrap)
// los mueve la línea de tiempo; bandas, burbujas, vapor y frascos corren solos con el reloj.
import * as THREE from 'three';
import { canvasTexture } from './world.js';

export const STATIONS = [
  { x: 0, name: 'Recepción y pesaje', does: 'Se pesa cada entrega, se inspecciona y recibe su número de lote.', ctrl: 'Estado de la fruta, peso y registro del lote.', lim: 'Sin moho, golpes ni materia extraña; todo lote registrado.' },
  { x: 7.5, name: 'Lavado y desinfección', does: 'La fruta se sumerge, se lava con agua potable y sube por una banda con aspersores.', ctrl: 'Agua potable y concentración del desinfectante.', lim: 'Concentración dentro de la ficha técnica; enjuague completo.' },
  { x: 12.4, name: 'Despulpado', does: 'Corte de la fresa; el mango y la guayaba pasan por el tamiz y salen como pulpa.', ctrl: 'Tamaño de malla y ausencia de materia extraña.', lim: 'Malla íntegra; pulpa sin semillas duras ni fragmentos.' },
  { x: 18, name: 'Formulación', does: 'Se pesan fruta, azúcar, pectina y ácido cítrico según la receta de cada sabor.', ctrl: 'Pesos de la receta y porcentaje de fruta.', lim: 'Mínimo 45 % de fruta en fresa y 40 % en mango y guayaba.' },
  { x: 24, name: 'Cocción', does: 'La marmita de vapor concentra la mezcla mientras el agitador evita que se pegue.', ctrl: 'Punto de control crítico: °Brix y temperatura.', lim: 'Cerca de 65 °Brix al final de la cocción.' },
  { x: 30, name: 'Llenado en caliente', does: 'La llenadora de pistones dosifica 300 g en cada frasco.', ctrl: 'Peso neto y temperatura de llenado.', lim: '300 g netos; producto caliente, cerca de 85 °C o más.' },
  { x: 37, name: 'Cierre e inversión', does: 'La tapadora cierra al vacío y el volteador invierte el frasco para esterilizar la tapa.', ctrl: 'Punto de control crítico: hermeticidad y vacío.', lim: 'Tapa sellada y vacío presente en el 100 % de los frascos.' },
  { x: 42.5, name: 'Enfriamiento', does: 'Un túnel de aspersión baja la temperatura poco a poco.', ctrl: 'Curva de temperatura.', lim: 'Descenso gradual, sin choque térmico, hasta cerca de 40 °C.' },
  { x: 48, name: 'Control de calidad', does: 'Se mide °Brix, pH, vacío y sellado antes de liberar el lote.', ctrl: 'Liberación del lote.', lim: '≈ 65 °Brix, pH ácido (≈ 3.0 a 3.5) y vacío presente.' },
  { x: 55.6, name: 'Etiquetado y encartonado', does: 'Se aplica la etiqueta en ruso y la encartonadora agrupa 12 frascos por caja.', ctrl: 'Etiqueta correcta con los 10 elementos y conteo por caja.', lim: '12 frascos por caja; etiqueta en ruso legible y completa.' },
  { x: 63, name: 'Paletizado y almacén', does: 'El robot arma la tarima de 120 cajas y la emplayadora la envuelve.', ctrl: 'Tarima NOM-144, estabilidad y rotación PEPS.', lim: '10 capas de 12 cajas; tarima tratada y emplayada.' },
];

const BELT_Y = 0.9, BELT0 = 27.6, BELT1 = 58.3, SPACING = 0.5, SPEED = 0.55;
const N_JARS = Math.ceil((BELT1 - BELT0) / SPACING) + 2;
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));

function screen(w, h, px = 256) {
  const tex = canvasTexture(Math.round(px * w / h), px, () => {});
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  let last = '';
  return {
    mesh,
    draw(key, fn) {
      if (key === last) return; last = key;
      const c = tex.image, g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); fn(g, c.width, c.height); tex.needsUpdate = true;
    },
  };
}
function flowMat(color) {
  return new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(color) }, uK: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'varying vec2 vUv; uniform float uT, uK; uniform vec3 uC; void main(){ float d = smoothstep(.35,.5,fract(vUv.x*14. - uT*1.4)) - smoothstep(.5,.65,fract(vUv.x*14. - uT*1.4)); gl_FragColor = vec4(uC*(.75+.6*d*uK), 1.); }',
  });
}

export function createPlant(world, labelLayer) {
  const scene = new THREE.Scene();
  scene.environment = world.env;
  scene.fog = new THREE.Fog('#16050A', 16, 46);
  const cam = new THREE.PerspectiveCamera(34, 16 / 9, 0.05, 200);

  // ---- materiales ----
  const std = (color, rough = 0.5, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, envMapIntensity: 0.9, ...extra });
  const MT = {
    steel: std('#C9CDD2', 0.26, 1), steelD: std('#8D9399', 0.38, 1), paint: std('#5C0F22', 0.42, 0.25), ivory: std('#EDE3D1', 0.6),
    gold: std('#CFAE6B', 0.3, 1), dark: std('#1E1416', 0.7), rubber: std('#1A1719', 0.85), kraft: std('#C9A06A', 0.92), wood: std('#B88957', 0.85),
    jam: std('#A50E27', 0.28, 0, { emissive: '#3a0008', emissiveIntensity: 0.4 }), pulp: std('#B3162F', 0.35, 0, { emissive: '#40000a', emissiveIntensity: 0.4 }),
    fruit: std('#C0142F', 0.45, 0, { emissive: '#30000a', emissiveIntensity: 0.3 }), leaf: std('#5E8A45', 0.6),
    glass: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false, clearcoat: 1, envMapIntensity: 1.6 }),
    water: new THREE.MeshPhysicalMaterial({ color: '#BFD9D2', roughness: 0.08, transparent: true, opacity: 0.55, depthWrite: false, envMapIntensity: 1.2 }),
    film: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.15, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.4 }),
    lamp: new THREE.MeshBasicMaterial({ color: '#FFE3B0', toneMapped: false }),
  };
  const add = (geo, mat, x, y, z, parent = scene, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (shadow) { m.castShadow = true; m.receiveShadow = true; } parent.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, p, s) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p, s);
  const cyl = (rt, rb, h, mat, x, y, z, p, s, seg = 28, open = false) => add(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), mat, x, y, z, p, s);
  const legs = (x, z, w, d, h, p = scene) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.07, h, 0.07, MT.steelD, x + sx * w / 2, h / 2, z + sz * d / 2, p); };

  // ---- nave ----
  scene.add(new THREE.HemisphereLight('#FFE9D0', '#3A0D18', 1.35));
  const key = new THREE.DirectionalLight('#FFE2BC', 2.4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 40 }); key.shadow.bias = -0.0006;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#CFAE6B', 0.9); rim.position.set(20, 8, -14); scene.add(rim);
  const floorTex = canvasTexture(512, 512, (g, w, h) => { g.fillStyle = '#2A0C14'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(207,174,107,.08)'; g.lineWidth = 2; for (let i = 0; i <= w; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(40, 12);
  const floor = add(new THREE.PlaneGeometry(160, 48), std('#2A0C14', 0.7, 0.05, { map: floorTex, envMapIntensity: 0.12 }), 31, 0, 0, scene, false);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  for (const z of [-1.75, 1.75]) { const l = add(new THREE.PlaneGeometry(72, 0.06), new THREE.MeshBasicMaterial({ color: '#CFAE6B', transparent: true, opacity: 0.55 }), 31, 0.003, z, scene, false); l.rotation.x = -Math.PI / 2; }
  // muro de fondo con costillas y letrero
  const wallTex = canvasTexture(1024, 256, (g, w, h) => { g.fillStyle = '#26080F'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, 0, 6, h); g.fillStyle = 'rgba(207,174,107,.05)'; g.fillRect(x + 6, 0, 2, h); } });
  wallTex.wrapS = THREE.RepeatWrapping; wallTex.repeat.set(10, 1);
  add(new THREE.PlaneGeometry(160, 9), new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.8 }), 31, 4.5, -6, scene, false);
  const sign = canvasTexture(2048, 256, (g, w, h) => { g.fillStyle = '#CFAE6B'; g.font = '700 170px BodoniTitle, serif'; g.textAlign = 'center'; g.fillText('TONALLI', w / 2, 175); g.font = '400 46px Jost, sans-serif'; g.fillText('Planta Zamora, Michoacán', w / 2, 240); });
  add(new THREE.PlaneGeometry(12, 1.5), new THREE.MeshBasicMaterial({ map: sign, transparent: true, toneMapped: false }), 30, 5.2, -5.95, scene, false);
  // lámparas colgantes
  for (let x = -2; x <= 66; x += 6) {
    cyl(0.01, 0.01, 2.2, MT.dark, x, 5.4, 0.2, scene, false, 6);
    cyl(0.12, 0.42, 0.3, MT.paint, x, 4.2, 0.2, scene, false);
    const b = add(new THREE.CircleGeometry(0.36, 24), MT.lamp, x, 4.05, 0.2, scene, false); b.rotation.x = Math.PI / 2;
  }
  // aros de estación y aro de enfoque
  const hiRing = add(new THREE.RingGeometry(1.5, 1.62, 64), new THREE.MeshBasicMaterial({ color: '#CFAE6B', transparent: true, opacity: 0, toneMapped: false }), 0, 0.01, 0.4, scene, false);
  hiRing.rotation.x = -Math.PI / 2;

  const P = { on: 0 };
  const S = {
    tx: 31, ty: 1.2, tz: 0, az: 18, el: 30, dist: 46, hi: -1, hiK: 0, labels: 0,
    weigh: 0, dose: 0, brix: 0, cool: 0, qc: 0, pal: 0, wrap: 0,
  };
  const upd = []; // funciones de animación por máquina

  // ======================= 0 · Recepción y pesaje =======================
  {
    const x = 0, g = new THREE.Group(); g.position.x = x; scene.add(g);
    box(1.5, 0.1, 1.2, MT.steel, 0, 0.05, 0, g);
    box(1.6, 0.03, 1.3, MT.gold, 0, 0.012, 0, g, false);
    cyl(0.03, 0.03, 1.5, MT.steelD, 0.95, 0.75, -0.55, g);
    const scr = screen(0.75, 0.42); scr.mesh.position.set(0.95, 1.65, -0.5); g.add(scr.mesh);
    box(0.82, 0.5, 0.06, MT.paint, 0.95, 1.65, -0.54, g);
    // cajas de fresa
    const crates = new THREE.Group(); g.add(crates);
    const crate = (cx, cy, cz) => {
      const c = new THREE.Group(); c.position.set(cx, cy, cz); crates.add(c);
      box(0.6, 0.02, 0.4, MT.wood, 0, 0.01, 0, c); box(0.6, 0.26, 0.02, MT.wood, 0, 0.13, -0.19, c); box(0.6, 0.26, 0.02, MT.wood, 0, 0.13, 0.19, c);
      box(0.02, 0.26, 0.4, MT.wood, -0.29, 0.13, 0, c); box(0.02, 0.26, 0.4, MT.wood, 0.29, 0.13, 0, c);
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 10, 8), MT.fruit, 24); const m4 = new THREE.Matrix4();
      for (let i = 0; i < 24; i++) { m4.compose(new THREE.Vector3(-0.24 + (i % 6) * 0.095, 0.24 + ((i * 7) % 3) * 0.012, -0.13 + Math.floor(i / 6) * 0.085), new THREE.Quaternion(), new THREE.Vector3(1, 1.25, 1)); im.setMatrixAt(i, m4); }
      c.add(im);
    };
    crate(-0.32, 0, -0.2); crate(0.32, 0, -0.2); crate(-0.32, 0, 0.25); crate(0.32, 0, 0.25); crate(0, 0.28, 0);
    const tag = box(0.16, 0.003, 0.08, MT.ivory, 0.95, 1.33, -0.42, g, false);
    box(0.3, 0.2, 0.22, MT.dark, 0.95, 1.28, -0.55, g);
    upd.push((t) => {
      const w = S.weigh;
      crates.position.y = 0.1 + (1 - sm(0, 0.35, w)) * 0.5;
      const kg = 248.6 * sm(0.35, 0.85, w);
      scr.draw(kg.toFixed(1) + (w > 0.9 ? 'L' : ''), (c, W, H) => {
        c.fillStyle = '#0E1A12'; c.fillRect(0, 0, W, H); c.fillStyle = '#9FE0A8'; c.font = '600 120px Jost'; c.textAlign = 'right'; c.fillText(kg.toFixed(1), W - 90, 150);
        c.font = '500 50px Jost'; c.fillText('kg', W - 22, 150); c.textAlign = 'left'; c.fillStyle = '#CFAE6B'; c.font = '500 44px Jost';
        c.fillText(w > 0.9 ? 'LOTE TZ-0412' : 'PESANDO…', 26, 228);
      });
      tag.position.z = -0.42 + sm(0.9, 1, w) * 0.16; tag.visible = w > 0.9;
    });
  }

  // ======================= 1 · Lavado y desinfección =======================
  const fruitGeo = new THREE.SphereGeometry(0.06, 10, 8);
  {
    const x = 6, g = new THREE.Group(); g.position.x = x; scene.add(g);
    // tina
    legs(0, 0, 2.0, 0.9, 0.6, g);
    box(2.2, 0.04, 1.1, MT.steel, 0, 0.62, 0, g);
    box(2.2, 0.6, 0.04, MT.steel, 0, 0.92, -0.53, g); box(2.2, 0.6, 0.04, MT.steel, 0, 0.92, 0.53, g); box(0.04, 0.6, 1.1, MT.steel, -1.08, 0.92, 0, g);
    box(0.04, 0.6, 1.1, MT.steel, 1.08, 0.92, 0, g);
    const water = add(new THREE.PlaneGeometry(2.12, 1.02), MT.water, 0, 1.12, 0, g, false); water.rotation.x = -Math.PI / 2;
    const bub = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: '#F4FFFC', transparent: true, opacity: 0.7 }), 60); g.add(bub);
    const fl = new THREE.InstancedMesh(fruitGeo, MT.fruit, 30); g.add(fl);
    // banda elevadora inclinada hasta la tolva de la despulpadora
    const a = new THREE.Vector3(1.0, 1.05, 0), b = new THREE.Vector3(5.6, 2.55, 0), len = a.distanceTo(b), ang = Math.atan2(b.y - a.y, b.x - a.x);
    const beltTex = canvasTexture(256, 64, (c, W, H) => { c.fillStyle = '#1A1719'; c.fillRect(0, 0, W, H); c.fillStyle = '#3B3436'; for (let i = 0; i < W; i += 32) c.fillRect(i, 0, 8, H); });
    beltTex.wrapS = THREE.RepeatWrapping; beltTex.repeat.set(len * 3, 1);
    const inc = box(len, 0.05, 0.5, new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.8 }), (a.x + b.x) / 2, (a.y + b.y) / 2, 0, g);
    inc.rotation.z = ang;
    for (const sz of [-0.27, 0.27]) { const r = box(len, 0.12, 0.03, MT.steel, (a.x + b.x) / 2, (a.y + b.y) / 2 + 0.05, sz, g); r.rotation.z = ang; }
    for (const s of [0.25, 0.6, 0.92]) { const p = a.clone().lerp(b, s); box(0.06, p.y, 0.06, MT.steelD, p.x, p.y / 2, -0.25, g); box(0.06, p.y, 0.06, MT.steelD, p.x, p.y / 2, 0.25, g); }
    const spray = a.clone().lerp(b, 0.3); cyl(0.025, 0.025, 0.7, MT.steel, spray.x, spray.y + 0.45, 0, g).rotation.x = Math.PI / 2;
    const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshBasicMaterial({ color: '#DFF3EE', transparent: true, opacity: 0.8 }), 40); g.add(drops);
    const up = new THREE.InstancedMesh(fruitGeo, MT.fruit, 18); g.add(up);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s1 = new THREE.Vector3(1, 1.2, 1), v = new THREE.Vector3();
    upd.push((t) => {
      beltTex.offset.x = -t * 0.8;
      for (let i = 0; i < 60; i++) { const ph = (t * 0.5 + i * 0.137) % 1; v.set(-0.95 + ((i * 37) % 19) / 10, 0.68 + ph * 0.44, -0.45 + ((i * 13) % 9) / 10); m4.compose(v, q, new THREE.Vector3(1, 1, 1).multiplyScalar(0.6 + ph * 0.6)); bub.setMatrixAt(i, m4); }
      bub.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < 30; i++) { const an = t * 0.6 + i * 0.85, r = 0.25 + (i % 5) * 0.08; v.set(Math.cos(an) * r * 2.0, 1.12 + Math.sin(t * 3 + i) * 0.015, Math.sin(an) * r * 0.9); q.setFromEuler(new THREE.Euler(t + i, t * 0.7, 0)); m4.compose(v, q, s1); fl.setMatrixAt(i, m4); }
      fl.instanceMatrix.needsUpdate = true; q.identity();
      for (let i = 0; i < 18; i++) { const s = (t * 0.11 + i / 18) % 1; v.copy(a).lerp(b, s); v.y += 0.09; v.z = ((i * 7) % 5 - 2) * 0.08; if (s > 0.985) v.y -= 2; m4.compose(v, q, s1); up.setMatrixAt(i, m4); }
      up.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < 40; i++) { const ph = (t * 1.6 + i * 0.173) % 1; v.set(spray.x + ((i * 11) % 9 - 4) * 0.025, spray.y + 0.42 - ph * 0.42, ((i * 7) % 13 - 6) * 0.04); m4.compose(v, q, new THREE.Vector3(1, 2, 1)); drops.setMatrixAt(i, m4); }
      drops.instanceMatrix.needsUpdate = true;
    });
  }

  // ======================= 2 · Despulpado =======================
  const pipes = [];
  const pipe = (pts, r = 0.05) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.05);
    add(new THREE.TubeGeometry(curve, 120, r, 12, false), MT.steel, 0, 0, 0, scene, true);
    const fm = flowMat('#B3162F'); const fmesh = add(new THREE.TubeGeometry(curve, 120, r * 0.45, 8, false), fm, 0, 0, 0, scene, false);
    fm.transparent = false; fmesh.renderOrder = 2;
    // ventana: el flujo se ve a través de una franja de vidrio
    pipes.push(fm);
  };
  {
    const x = 12.4, g = new THREE.Group(); g.position.x = x; scene.add(g);
    legs(0, 0, 1.4, 0.8, 1.1, g);
    box(1.6, 0.06, 0.9, MT.paint, 0, 1.12, 0, g);
    const drum = new THREE.Group(); drum.position.set(0, 1.62, 0); g.add(drum);
    const d = cyl(0.42, 0.42, 1.4, MT.steel, 0, 0, 0, drum, true, 40); d.rotation.z = Math.PI / 2;
    for (let i = 0; i < 6; i++) { const rib = box(1.42, 0.05, 0.05, MT.gold, 0, 0, 0, drum); const an = (i / 6) * Math.PI * 2; rib.position.set(0, Math.cos(an) * 0.43, Math.sin(an) * 0.43); }
    cyl(0.55, 0.16, 0.6, new THREE.MeshStandardMaterial({ color: '#C9CDD2', metalness: 1, roughness: 0.3, side: THREE.DoubleSide }), -0.6, 2.35, 0, g, true, 28, true);
    box(0.5, 0.4, 0.5, MT.paint, 0.95, 1.4, -0.3, g);
    const chute = box(0.9, 0.04, 0.2, MT.steel, 0.75, 1.05, 0.55, g); chute.rotation.z = -0.5;
    const stream = cyl(0.045, 0.045, 0.9, flowMat('#B3162F'), 0.75, 1.1, 0.55, g, false, 10); stream.rotation.z = Math.PI / 2 - 0.5; pipes.push(stream.material);
    box(0.7, 0.5, 0.6, MT.steel, 1.35, 0.25, 0.7, g);
    const pulp = add(new THREE.PlaneGeometry(0.64, 0.54), MT.pulp, 1.35, 0.47, 0.7, g, false); pulp.rotation.x = -Math.PI / 2;
    // cae la fruta de la banda a la tolva
    const fall = new THREE.InstancedMesh(fruitGeo, MT.fruit, 8); g.add(fall);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1.2, 1);
    upd.push((t) => {
      drum.rotation.x = t * 2.2;
      for (let i = 0; i < 8; i++) { const ph = (t * 0.9 + i / 8) % 1; v.set(-0.8 + ph * 0.2, 2.6 - ph * ph * 0.7, ((i * 5) % 3 - 1) * 0.08); m4.compose(v, q, s1); fall.setMatrixAt(i, m4); }
      fall.instanceMatrix.needsUpdate = true;
    });
  }
  pipe([[13.75, 0.4, 1.0], [14.5, 0.3, 1.2], [16.2, 0.3, 1.2], [17.0, 2.4, 0.9], [17.6, 2.4, 0.4]]);

  // ======================= 3 · Formulación =======================
  {
    const x = 18, g = new THREE.Group(); g.position.x = x; scene.add(g);
    for (let i = 0; i < 3; i++) { const an = i * 2.1; box(0.07, 1.0, 0.07, MT.steelD, Math.cos(an) * 0.55, 0.5, Math.sin(an) * 0.55, g); }
    cyl(0.75, 0.62, 1.2, MT.steel, 0, 1.6, 0, g, true, 40);
    cyl(0.8, 0.8, 0.06, MT.gold, 0, 2.22, 0, g, true, 40);
    const swirlTex = canvasTexture(256, 256, (c, W, H) => { const r = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); r.addColorStop(0, '#7A0A1C'); r.addColorStop(1, '#B3162F'); c.fillStyle = r; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,200,200,.25)'; c.lineWidth = 6; for (let k = 0; k < 4; k++) { c.beginPath(); for (let a = 0; a < 12; a += 0.1) { const rr = a * 10; c.lineTo(W / 2 + Math.cos(a + k * 1.57) * rr, H / 2 + Math.sin(a + k * 1.57) * rr); } c.stroke(); } });
    const surf = add(new THREE.CircleGeometry(0.72, 40), new THREE.MeshStandardMaterial({ map: swirlTex, roughness: 0.3, emissive: '#30000a', emissiveIntensity: 0.4 }), 0, 2.12, 0, g, false); surf.rotation.x = -Math.PI / 2;
    // puente con motor y flecha del agitador
    box(1.9, 0.12, 0.14, MT.paint, 0, 2.7, 0, g); for (const sx of [-0.95, 0.95]) box(0.1, 2.7, 0.1, MT.paint, sx, 1.35, 0, g);
    box(0.36, 0.4, 0.36, MT.paint, 0, 2.95, 0, g); const shaft = cyl(0.03, 0.03, 0.75, MT.steel, 0, 2.4, 0, g, false, 8);
    const pad = box(0.6, 0.03, 0.08, MT.steel, 0, 2.16, 0, g, false);
    // tres tolvas: azúcar, pectina, ácido cítrico
    const names = ['Azúcar', 'Pectina', 'Ácido cítrico'], parts = [];
    for (let i = 0; i < 3; i++) {
      const hx = -0.75 + i * 0.75, hz = -1.25;
      cyl(0.32, 0.32, 0.5, MT.ivory, hx, 3.35, hz, g); cyl(0.32, 0.06, 0.45, MT.ivory, hx, 2.87, hz, g);
      box(0.05, 2.6, 0.05, MT.steelD, hx - 0.3, 1.3, hz - 0.1, g); box(0.05, 2.6, 0.05, MT.steelD, hx + 0.3, 1.3, hz - 0.1, g);
      const lbl = canvasTexture(512, 128, (c, W, H) => { c.fillStyle = '#5C0F22'; c.fillRect(0, 0, W, H); c.fillStyle = '#FBF5EC'; c.font = '600 58px Jost'; c.textAlign = 'center'; c.fillText(names[i], W / 2, 84); });
      add(new THREE.PlaneGeometry(0.62, 0.155), new THREE.MeshBasicMaterial({ map: lbl, toneMapped: false }), hx, 3.35, hz + 0.33, g, false);
      const ch = cyl(0.04, 0.04, 1.0, MT.steel, hx * 0.6, 2.45, -0.75, g, false, 8); ch.rotation.x = 0.85;
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.022, 0.022, 0.022), new THREE.MeshBasicMaterial({ color: i === 0 ? '#FFFFFF' : i === 1 ? '#F1E3C2' : '#FFF4B8' }), 24); g.add(im);
      parts.push({ im, hx, hz });
    }
    const scr = screen(0.7, 0.36); scr.mesh.position.set(0.95, 1.3, 0.62); scr.mesh.rotation.y = 0.35; g.add(scr.mesh);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    upd.push((t) => {
      surf.rotation.z = -t * 1.4; pad.rotation.y = t * 3; shaft.rotation.y = t * 3;
      parts.forEach((p, i) => {
        const on = clamp01(1 - Math.abs(S.dose - (i + 0.5)) * 2.2) ;
        p.im.visible = on > 0.02;
        for (let k = 0; k < 24; k++) { const ph = (t * 1.3 + k / 24) % 1; v.set(p.hx * (1 - ph) * 1.0 + p.hx * 0.25 * ph, 2.62 - ph * 0.5, p.hz * (1 - ph) + (-0.2) * ph); v.x += ((k * 7) % 5 - 2) * 0.012; m4.compose(v, q, one.set(on, on, on)); p.im.setMatrixAt(k, m4); }
        p.im.instanceMatrix.needsUpdate = true;
      });
      const pct = Math.round(45 * sm(0, 3, S.dose));
      scr.draw('f' + pct, (c, W, H) => { c.fillStyle = '#16050A'; c.fillRect(0, 0, W, H); c.fillStyle = '#CFAE6B'; c.font = '500 40px Jost'; c.fillText('Receta: fresa', 26, 62); c.fillStyle = '#FBF5EC'; c.font = '600 92px Jost'; c.fillText(`${pct} % fruta`, 26, 168); c.fillStyle = 'rgba(251,245,236,.6)'; c.font = '400 34px Jost'; c.fillText('mínimo 45 %', 26, 222); });
    });
  }
  pipe([[18.75, 0.5, 0.6], [19.6, 0.35, 1.2], [22.2, 0.35, 1.2], [23.0, 2.1, 0.9], [23.5, 2.1, 0.4]]);

  // ======================= 4 · Cocción (marmita) =======================
  {
    const x = 24, g = new THREE.Group(); g.position.x = x; scene.add(g);
    for (let i = 0; i < 3; i++) { const an = i * 2.1 + 0.5; box(0.08, 1.2, 0.08, MT.steelD, Math.cos(an) * 0.7, 0.6, Math.sin(an) * 0.7, g); }
    const bowl = add(new THREE.SphereGeometry(0.9, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), MT.steel, 0, 1.75, 0, g); bowl.material = MT.steel;
    const jacket = add(new THREE.SphereGeometry(0.93, 40, 12, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.2), MT.paint, 0, 1.75, 0, g);
    cyl(0.92, 0.92, 0.06, MT.gold, 0, 1.76, 0, g, true, 48, true);
    const surf = add(new THREE.CircleGeometry(0.86, 40), MT.jam, 0, 1.68, 0, g, false); surf.rotation.x = -Math.PI / 2;
    box(2.1, 0.1, 0.12, MT.paint, 0, 2.55, 0, g); for (const sx of [-1.05, 1.05]) box(0.1, 2.55, 0.1, MT.paint, sx, 1.27, 0, g);
    box(0.34, 0.38, 0.34, MT.paint, 0, 2.8, 0, g);
    const ag = new THREE.Group(); ag.position.set(0, 1.7, 0); g.add(ag);
    cyl(0.035, 0.035, 0.85, MT.steel, 0, 0.42, 0, ag, false, 8);
    for (const s of [-1, 1]) { const arm = box(0.75, 0.04, 0.06, MT.steel, s * 0.36, -0.05, 0, ag, false); arm.rotation.z = s * 0.4; }
    const bub = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 10, 8), MT.jam, 16); g.add(bub);
    const steamTex = canvasTexture(128, 128, (c, W, H) => { const r = c.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,248,240,.55)'); r.addColorStop(1, 'rgba(255,248,240,0)'); c.fillStyle = r; c.fillRect(0, 0, W, H); });
    const steam = []; for (let i = 0; i < 18; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false })); g.add(sp); steam.push(sp); }
    // manómetro y pantalla de °Brix
    const dialTex = canvasTexture(256, 256, (c, W, H) => { c.fillStyle = '#FBF5EC'; c.beginPath(); c.arc(128, 128, 118, 0, 7); c.fill(); c.strokeStyle = '#CFAE6B'; c.lineWidth = 10; c.stroke(); c.strokeStyle = '#1A060B'; c.lineWidth = 3; for (let k = 0; k <= 10; k++) { const a = Math.PI * 0.75 + k * Math.PI * 0.15; c.beginPath(); c.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); c.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108); c.stroke(); } c.strokeStyle = '#B2122F'; c.lineWidth = 8; c.beginPath(); c.arc(128, 128, 100, Math.PI * 0.75 + 1.3 * Math.PI * 0.6, Math.PI * 0.75 + 1.5 * Math.PI * 0.9); c.stroke(); c.fillStyle = '#1A060B'; c.font = '600 26px Jost'; c.textAlign = 'center'; c.fillText('°Brix', 128, 190); });
    const dial = add(new THREE.CircleGeometry(0.28, 40), new THREE.MeshBasicMaterial({ map: dialTex, toneMapped: false }), 1.2, 1.55, 0.35, g, false); dial.rotation.y = -0.3;
    cyl(0.31, 0.31, 0.06, MT.gold, 1.2, 1.55, 0.33, g, false, 40).rotation.x = Math.PI / 2;
    const needle = box(0.2, 0.018, 0.01, new THREE.MeshBasicMaterial({ color: '#B2122F' }), 0, 0, 0, dial, false); needle.geometry.translate(0.1, 0, 0); needle.position.z = 0.01;
    const scr = screen(0.62, 0.3); scr.mesh.position.set(1.2, 1.08, 0.38); scr.mesh.rotation.y = -0.3; g.add(scr.mesh);
    box(0.08, 1.4, 0.08, MT.steelD, 1.25, 0.7, 0.25, g);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3();
    upd.push((t) => {
      ag.rotation.y = t * 1.8;
      for (let i = 0; i < 16; i++) { const ph = (t * 0.9 + i * 0.29) % 1; const an = i * 2.4; v.set(Math.cos(an) * (0.15 + (i % 4) * 0.15), 1.68, Math.sin(an) * (0.15 + (i % 4) * 0.15)); const s = Math.sin(ph * Math.PI) * 0.9; m4.compose(v, q, new THREE.Vector3(s, s * 0.6, s)); bub.setMatrixAt(i, m4); }
      bub.instanceMatrix.needsUpdate = true;
      steam.forEach((sp, i) => { const ph = (t * 0.22 + i / steam.length) % 1; sp.position.set(Math.sin(i * 2.1 + t * 0.4) * 0.45 * (0.4 + ph), 1.8 + ph * 1.8, Math.cos(i * 1.7) * 0.4); sp.scale.setScalar(0.4 + ph * 1.2); sp.material.opacity = Math.sin(ph * Math.PI) * 0.7; });
      const bx = 20 + 45 * sm(0, 1, S.brix);
      needle.rotation.z = -(Math.PI * 0.75 + (bx / 80) * Math.PI * 1.5);
      scr.draw('b' + bx.toFixed(1), (c, W, H) => { c.fillStyle = '#16050A'; c.fillRect(0, 0, W, H); c.fillStyle = bx > 64 ? '#9FE0A8' : '#FBF5EC'; c.font = '600 120px Jost'; c.textAlign = 'center'; c.fillText(bx.toFixed(1) + ' °Bx', W / 2, 166); });
    });
  }
  pipe([[24.9, 1.2, 0.3], [25.8, 1.0, 1.1], [28.0, 1.0, 1.1], [29.4, 3.0, 0.6], [30, 3.05, 0]], 0.045);

  // ======================= banda de frascos 5 a 9 =======================
  const beltLen = BELT1 - BELT0;
  const jBeltTex = canvasTexture(256, 64, (c, W, H) => { c.fillStyle = '#1A1719'; c.fillRect(0, 0, W, H); c.fillStyle = '#2F2A2C'; for (let i = 0; i < W; i += 16) c.fillRect(i, 0, 6, H); });
  jBeltTex.wrapS = THREE.RepeatWrapping; jBeltTex.repeat.set(beltLen * 4, 1);
  box(beltLen, 0.05, 0.36, new THREE.MeshStandardMaterial({ map: jBeltTex, roughness: 0.8 }), (BELT0 + BELT1) / 2, BELT_Y - 0.025, 0);
  for (const z of [-0.21, 0.21]) box(beltLen, 0.08, 0.03, MT.steel, (BELT0 + BELT1) / 2, BELT_Y + 0.02, z);
  for (let x = BELT0 + 0.5; x < BELT1; x += 2.5) { box(0.06, BELT_Y - 0.05, 0.06, MT.steelD, x, (BELT_Y - 0.05) / 2, -0.17); box(0.06, BELT_Y - 0.05, 0.06, MT.steelD, x, (BELT_Y - 0.05) / 2, 0.17); }
  const J = {
    glass: new THREE.InstancedMesh(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 18), MT.glass, N_JARS),
    jam: new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 18), MT.jam, N_JARS),
    cap: new THREE.InstancedMesh(new THREE.CylinderGeometry(0.068, 0.068, 0.04, 18), MT.gold, N_JARS),
    lbl: new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0765, 0.0765, 0.075, 18, 1, true), std('#FBF5EC', 0.7), N_JARS),
  };
  Object.values(J).forEach((m) => { m.castShadow = true; scene.add(m); });
  J.glass.renderOrder = 3;

  // 5 · Llenadora
  const nozzles = [];
  {
    const x = 30, g = new THREE.Group(); g.position.x = x; scene.add(g);
    for (const sx of [-1.15, 1.15]) box(0.12, 2.4, 0.5, MT.paint, sx, 1.2, -0.1, g);
    box(2.42, 0.5, 0.6, MT.paint, 0, 2.3, -0.1, g); box(2.44, 0.04, 0.62, MT.gold, 0, 2.06, -0.1, g, false);
    cyl(0.45, 0.45, 0.6, MT.steel, 0, 2.85, -0.1, g, true, 32);
    for (let i = 0; i < 4; i++) { const n = new THREE.Group(); n.position.set(-0.75 + i * 0.5, 1.75, 0); g.add(n); cyl(0.05, 0.05, 0.5, MT.steel, 0, 0.0, 0, n, true, 12); cyl(0.05, 0.015, 0.12, MT.steel, 0, -0.31, 0, n, false, 12); nozzles.push(n); }
  }
  // 6 · Tapadora e inversor
  let chuck;
  const capFeed = [];
  {
    const x = 35.6, g = new THREE.Group(); g.position.x = x; scene.add(g);
    box(0.14, 2.2, 0.14, MT.paint, 0, 1.1, -0.55, g); box(0.14, 0.14, 0.7, MT.paint, 0, 2.1, -0.25, g);
    chuck = new THREE.Group(); chuck.position.set(0, 1.55, 0); g.add(chuck);
    box(0.3, 0.35, 0.3, MT.paint, 0, 0.3, 0, chuck); cyl(0.09, 0.09, 0.22, MT.steel, 0, 0.02, 0, chuck, false, 16);
    cyl(0.32, 0.25, 0.25, MT.steel, -0.7, 1.75, -0.7, g, true, 28);
    const rail = box(0.9, 0.03, 0.12, MT.steel, -0.35, 1.5, -0.38, g); rail.rotation.z = -0.35; rail.rotation.y = 0.5;
    for (let i = 0; i < 6; i++) { const c = cyl(0.068, 0.068, 0.03, MT.gold, 0, 0, 0, g, false, 16); capFeed.push(c); }
    // rieles del volteador
    for (const z of [-0.12, 0.12]) { const r = cyl(0.015, 0.015, 3.0, MT.steel, 2.6, 1.25, z, scene, false, 8); r.rotation.z = Math.PI / 2; r.position.x = x + 2.6; }
  }
  // 7 · Túnel de enfriamiento
  const mist = new THREE.InstancedMesh(new THREE.SphereGeometry(0.015, 6, 4), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.55 }), 70);
  let coolScr;
  {
    const x = 42.5, g = new THREE.Group(); g.position.x = x; scene.add(g);
    for (let i = 0; i < 6; i++) { const rx = -2.0 + i * 0.8; box(0.08, 1.0, 0.08, MT.paint, rx, 1.4, -0.45, g); box(0.08, 1.0, 0.08, MT.paint, rx, 1.4, 0.45, g); box(0.08, 0.08, 0.98, MT.paint, rx, 1.9, 0, g); }
    box(4.1, 0.02, 0.98, MT.glass, 0, 1.92, 0, g, false); box(4.1, 0.98, 0.02, MT.glass, 0, 1.4, 0.46, g, false); box(4.1, 0.98, 0.02, MT.glass, 0, 1.4, -0.46, g, false);
    cyl(0.03, 0.03, 4.0, MT.steel, 0, 1.82, 0, g, false, 8).rotation.z = Math.PI / 2;
    mist.position.x = x; scene.add(mist);
    coolScr = screen(0.9, 0.4); coolScr.mesh.position.set(0, 2.35, 0.3); g.add(coolScr.mesh);
    box(0.96, 0.46, 0.04, MT.paint, 0, 2.35, 0.27, g, false);
  }
  // 8 · Control de calidad
  let qcRing, lights, qcScr;
  {
    const x = 48, g = new THREE.Group(); g.position.x = x; scene.add(g);
    for (const z of [-0.45, 0.45]) box(0.1, 2.0, 0.1, MT.paint, 0, 1.0, z, g);
    box(0.16, 0.16, 1.0, MT.paint, 0, 2.0, 0, g); box(0.3, 0.3, 0.3, MT.dark, 0, 1.75, 0, g);
    qcRing = add(new THREE.TorusGeometry(0.16, 0.025, 10, 32), new THREE.MeshBasicMaterial({ color: '#CFAE6B', toneMapped: false }), 0, 1.58, 0, g, false); qcRing.rotation.x = Math.PI / 2;
    // mesa con refractómetro y potenciómetro
    box(1.4, 0.06, 0.6, MT.ivory, 0.2, 1.0, -1.0, g); legs(0.2, -1.0, 1.2, 0.45, 0.98, g);
    cyl(0.05, 0.05, 0.3, MT.dark, -0.2, 1.1, -1.0, g, true, 12).rotation.z = 1.2;
    box(0.3, 0.12, 0.22, MT.dark, 0.35, 1.09, -1.0, g); cyl(0.012, 0.012, 0.35, MT.steel, 0.55, 1.2, -0.95, g, false, 6);
    // semáforo de línea
    box(0.06, 1.6, 0.06, MT.steelD, 0.75, 0.8, 0.55, g);
    lights = ['#B2122F', '#E9A23B', '#7FD08A'].map((c, i) => add(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 16), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.1, roughness: 0.4 }), 0.75, 1.7 + (2 - i) * 0.15, 0.55, g, false));
    qcScr = screen(1.1, 0.62); qcScr.mesh.position.set(0.2, 1.75, -1.25); g.add(qcScr.mesh);
    box(1.16, 0.68, 0.04, MT.paint, 0.2, 1.75, -1.28, g, false); box(0.06, 0.7, 0.06, MT.steelD, 0.2, 1.38, -1.3, g);
  }
  // 9 · Etiquetadora y encartonadora
  let labelRoll, minis, caseBox, fullBox;
  {
    const x = 54.2, g = new THREE.Group(); g.position.x = x; scene.add(g);
    box(1.0, 1.1, 0.5, MT.paint, 0, 0.95, -0.55, g); box(1.02, 0.04, 0.52, MT.gold, 0, 1.5, -0.55, g, false);
    labelRoll = new THREE.Group(); labelRoll.position.set(-0.2, 1.75, -0.55); g.add(labelRoll);
    cyl(0.26, 0.26, 0.12, MT.ivory, 0, 0, 0, labelRoll, true, 32); cyl(0.07, 0.07, 0.14, MT.paint, 0, 0, 0, labelRoll, false, 16);
    for (let i = 0; i < 3; i++) box(0.02, 0.125, 0.04, MT.gold, Math.cos(i * 2.1) * 0.2, 0, Math.sin(i * 2.1) * 0.2, labelRoll, false);
    cyl(0.12, 0.12, 0.12, MT.ivory, 0.3, 1.75, -0.55, g, true, 24);
    box(0.08, 0.1, 0.16, MT.steel, 0.1, BELT_Y + 0.1, -0.24, g, false);
    // caja abierta al final de la banda
    const cx = BELT1 + 0.32;
    caseBox = new THREE.Group(); caseBox.position.set(cx, 0.55, 0); scene.add(caseBox);
    box(0.62, 0.02, 0.46, MT.kraft, 0, 0, 0, caseBox); box(0.62, 0.22, 0.02, MT.kraft, 0, 0.11, -0.23, caseBox); box(0.62, 0.22, 0.02, MT.kraft, 0, 0.11, 0.23, caseBox);
    box(0.02, 0.22, 0.46, MT.kraft, -0.31, 0.11, 0, caseBox); box(0.02, 0.22, 0.46, MT.kraft, 0.31, 0.11, 0, caseBox);
    box(0.7, 0.55, 0.5, MT.steelD, cx, 0.27, 0);
    minis = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.068, 0.068, 0.03, 14), MT.gold, 12); caseBox.add(minis);
    fullBox = box(0.62, 0.24, 0.46, MT.kraft, cx, 0.67, 0, scene);
    box(2.4, 0.08, 0.5, MT.steelD, cx + 1.3, 0.51, 0);
  }
  // 10 · Robot paletizador y emplayadora
  const PAL = new THREE.Vector3(63.7, 0, 1.0);
  let robot, turn, stack, filmM, film, carriage;
  {
    // tarima sobre mesa giratoria
    turn = new THREE.Group(); turn.position.copy(PAL); scene.add(turn);
    cyl(0.85, 0.85, 0.08, MT.steelD, 0, 0.04, 0, turn, true, 40);
    const pal = new THREE.Group(); pal.position.y = 0.08; turn.add(pal);
    [-0.33, -0.165, 0, 0.165, 0.33].forEach((z) => box(1.2, 0.022, 0.12, MT.wood, 0, 0.133, z, pal));
    for (const x of [-0.53, 0, 0.53]) for (const z of [-0.33, 0, 0.33]) box(0.14, 0.1, 0.1, MT.wood, x, 0.05, z, pal);
    stack = new THREE.InstancedMesh(new THREE.BoxGeometry(0.295, 0.127, 0.262), MT.kraft, 120); stack.castShadow = true; pal.add(stack);
    const m4 = new THREE.Matrix4(); let k = 0;
    for (let layer = 0; layer < 10; layer++) for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) { m4.makeTranslation(-0.45 + a * 0.3, 0.144 + 0.065 + layer * 0.13, -0.2667 + b * 0.2667); stack.setMatrixAt(k++, m4); }
    filmM = MT.film; filmM.opacity = 0.16; film = add(new THREE.CylinderGeometry(0.73, 0.73, 1, 40, 1, true), filmM, 0, 0, 0, pal, false);
    const mast = box(0.12, 2.0, 0.12, MT.paint, PAL.x + 1.05, 1.0, PAL.z - 0.5); carriage = box(0.25, 0.3, 0.25, MT.gold, PAL.x + 0.95, 0.4, PAL.z - 0.45);
    // robot
    robot = { base: new THREE.Group() }; robot.base.position.set(62.3, 0, 0.2); scene.add(robot.base);
    cyl(0.3, 0.36, 0.3, MT.paint, 0, 0.15, 0, robot.base, true, 24);
    robot.yaw = new THREE.Group(); robot.yaw.position.y = 0.3; robot.base.add(robot.yaw);
    cyl(0.22, 0.22, 0.3, MT.ivory, 0, 0.15, 0, robot.yaw, true, 20);
    robot.sh = new THREE.Group(); robot.sh.position.y = 0.4; robot.yaw.add(robot.sh);
    box(0.16, 1.0, 0.18, MT.ivory, 0, 0.5, 0, robot.sh); cyl(0.13, 0.13, 0.26, MT.paint, 0, 0, 0, robot.sh, true, 16).rotation.x = Math.PI / 2;
    robot.el = new THREE.Group(); robot.el.position.y = 1.0; robot.sh.add(robot.el);
    box(0.13, 0.9, 0.14, MT.ivory, 0, 0.45, 0, robot.el); cyl(0.1, 0.1, 0.22, MT.paint, 0, 0, 0, robot.el, true, 16).rotation.x = Math.PI / 2;
    robot.wr = new THREE.Group(); robot.wr.position.y = 0.9; robot.el.add(robot.wr);
    box(0.32, 0.05, 0.28, MT.gold, 0, 0.0, 0, robot.wr);
    robot.box = box(0.295, 0.127, 0.262, MT.kraft, 0, -0.09, 0, robot.wr);
  }

  // ---- etiquetas y fichas (HTML) ----
  const anchors = STATIONS.map((s, i) => new THREE.Vector3(s.x, [2.1, 2.9, 3.0, 3.8, 3.2, 3.3, 2.5, 2.4, 2.3, 2.1, 2.7][i], 0));
  const tags = STATIONS.map((s, i) => {
    const el = document.createElement('div'); el.className = 'plabel';
    el.innerHTML = `<b class="data">${String(i + 1).padStart(2, '0')}</b><span>${s.name}</span><button class="hot" data-hot="m${i}" aria-label="Ver ficha de ${s.name}">i</button>`;
    labelLayer.appendChild(el); return el;
  });
  const ficha = document.createElement('div'); ficha.className = 'ficha'; labelLayer.appendChild(ficha);
  function openFicha(i) {
    const s = STATIONS[i];
    ficha.innerHTML = `<button class="x" data-hot="close" aria-label="Cerrar">×</button><span class="n data">${String(i + 1).padStart(2, '0')}</span><h3>${s.name}</h3><p>${s.does}</p><dl><dt>Qué se controla</dt><dd>${s.ctrl}</dd><dt>Límite</dt><dd>${s.lim}</dd></dl>`;
    ficha.classList.add('open');
  }
  labelLayer.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hot]'); if (!b) return;
    const v = b.dataset.hot; if (v === 'close') ficha.classList.remove('open'); else if (v[0] === 'm') openFicha(+v.slice(1));
  });

  // ---- actualización ----
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), e = new THREE.Euler();
  const view = { az: 0, el: 0 };
  function jarState(x) {
    const fill = sm(BELT0 + 2.0, BELT0 + 3.3, x);
    const cap = x > 35.75; const lab = x > 54.35;
    let flip = 0; if (x > 37.0 && x < 40.0) flip = sm(37.0, 37.7, x) * (1 - sm(39.2, 39.9, x));
    let y = BELT_Y + 0.09, z = 0; if (x > BELT1 - 0.15) { y -= sm(BELT1 - 0.15, BELT1 + 0.25, x) * 0.42; }
    return { fill, cap, lab, flip, y, z };
  }
  function update(time, drag) {
    view.az += ((drag.active ? -drag.x * 0.12 : 0) - view.az) * 0.12; view.el += ((drag.active ? drag.y * 0.06 : 0) - view.el) * 0.12;
    upd.forEach((f) => f(time));
    pipes.forEach((m) => (m.uniforms.uT.value = time));
    jBeltTex.offset.x = -time * SPEED * 4 / 1;
    // frascos
    const shift = (time * SPEED) % SPACING;
    for (let i = 0; i < N_JARS; i++) {
      const x = BELT0 - SPACING + i * SPACING + shift;
      const st = jarState(x), vis = x > BELT0 + 0.1 && x < BELT1 + 0.25;
      const center = new THREE.Vector3(x, st.y, st.z);
      e.set(0, 0, st.flip * Math.PI); q.setFromEuler(e);
      const place = (mesh, oy, sy = 1) => { v.set(0, oy, 0).applyQuaternion(q).add(center); m4.compose(v, q, sc.set(vis ? 1 : 0, vis ? sy : 0, vis ? 1 : 0)); mesh.setMatrixAt(i, m4); };
      place(J.glass, 0);
      place(J.jam, -0.085 + 0.075 * st.fill, Math.max(0.001, 0.15 * st.fill));
      if (st.cap) place(J.cap, 0.11); else { m4.makeScale(0, 0, 0); J.cap.setMatrixAt(i, m4); }
      if (st.lab) place(J.lbl, -0.005); else { m4.makeScale(0, 0, 0); J.lbl.setMatrixAt(i, m4); }
    }
    Object.values(J).forEach((m) => (m.instanceMatrix.needsUpdate = true));
    // llenadora, tapadora, alimentador de tapas
    nozzles.forEach((n, i) => (n.position.y = 1.75 - Math.max(0, Math.sin(time * 4.4 + i * 0.4)) * 0.2));
    chuck.position.y = 1.55 - Math.max(0, Math.sin(time * 4.4)) * 0.18; chuck.children[1].rotation.y = time * 12;
    capFeed.forEach((c, i) => { const ph = (time * 0.5 + i / 6) % 1; c.position.set(-0.75 + ph * 0.75, 1.68 - ph * 0.28, -0.6 + ph * 0.35); c.rotation.z = -0.35; });
    // niebla del túnel
    for (let i = 0; i < 70; i++) { const ph = (time * 0.6 + i * 0.137) % 1; v.set(-2 + ((i * 29) % 40) / 10, 1.8 - ph * 0.8, ((i * 13) % 9 - 4) * 0.09); m4.compose(v, q.identity(), sc.set(1, 1, 1)); mist.setMatrixAt(i, m4); }
    mist.instanceMatrix.needsUpdate = true;
    const tc = 85 - 47 * sm(0, 1, S.cool);
    coolScr.draw('c' + Math.round(tc), (c, W, H) => { c.fillStyle = '#16050A'; c.fillRect(0, 0, W, H); const gr = c.createLinearGradient(30, 0, W - 30, 0); gr.addColorStop(0, '#B2122F'); gr.addColorStop(1, '#8FB36B'); c.fillStyle = gr; c.fillRect(30, 150, W - 60, 22); c.fillStyle = '#FBF5EC'; c.beginPath(); c.arc(30 + (W - 60) * sm(0, 1, S.cool), 161, 16, 0, 7); c.fill(); c.font = '600 92px Jost'; c.fillText(`${Math.round(tc)} °C`, 30, 112); c.font = '400 36px Jost'; c.fillStyle = 'rgba(251,245,236,.65)'; c.fillText('85 °C  →  38 °C', 30, 222); });
    // control de calidad
    const pulse = (time * SPEED) % SPACING < 0.12 ? 1 : 0.35;
    qcRing.material.color.set(pulse > 0.5 ? '#FFF1C9' : '#CFAE6B');
    const ok = S.qc > 0.55;
    lights[0].material.emissiveIntensity = 0.08; lights[1].material.emissiveIntensity = ok ? 0.08 : 0.5 + 0.5 * Math.sin(time * 6); lights[2].material.emissiveIntensity = ok ? 1.6 : 0.08;
    const rows = [['°Brix', '65.0'], ['pH', '3.3'], ['Vacío', 'OK'], ['Sellado', 'OK']];
    const nShow = Math.floor(sm(0.05, 0.85, S.qc) * 4 + 0.001);
    qcScr.draw('q' + nShow + ok, (c, W, H) => { c.fillStyle = '#16050A'; c.fillRect(0, 0, W, H); c.font = '500 34px Jost'; c.fillStyle = '#CFAE6B'; c.fillText('Lote TZ-0412', 28, 52); rows.slice(0, nShow).forEach(([k, val], i) => { c.fillStyle = 'rgba(251,245,236,.75)'; c.font = '400 40px Jost'; c.fillText(k, 28, 112 + i * 52); c.fillStyle = '#9FE0A8'; c.font = '600 40px Jost'; c.textAlign = 'right'; c.fillText(val, W - 28, 112 + i * 52); c.textAlign = 'left'; }); if (ok) { c.fillStyle = '#9FE0A8'; c.font = '600 30px Jost'; c.fillText('LIBERADO', W - 190, 52); } });
    // etiquetadora y caja
    labelRoll.rotation.y = -time * 3;
    const nIn = Math.floor((time * SPEED) / SPACING) % 13;
    for (let k = 0; k < 12; k++) { m4.compose(v.set(-0.225 + (k % 4) * 0.15, 0.2, -0.15 + Math.floor(k / 4) * 0.15), q.identity(), sc.setScalar(k < nIn ? 1 : 0)); minis.setMatrixAt(k, m4); }
    minis.instanceMatrix.needsUpdate = true;
    const cyc = ((time * SPEED) / SPACING / 13) % 1; fullBox.position.x = BELT1 + 0.32 + sm(0, 0.6, cyc) * 2.2; fullBox.visible = cyc < 0.62;
    // robot (ciclo de 4 s): toma en la mesa de rodillos y deja en la tarima
    const rc = (time / 4) % 1;
    const pickAng = Math.atan2(0 - 0.2, (BELT1 + 2.6) - 62.3), placeAng = Math.atan2(PAL.z - 0.2, PAL.x - 62.3);
    const toPlace = sm(0.25, 0.55, rc) * (1 - sm(0.75, 1, rc));
    robot.yaw.rotation.y = -(pickAng + (placeAng - pickAng) * toPlace);
    const dip = Math.max(sm(0.1, 0.2, rc) * (1 - sm(0.2, 0.28, rc)), sm(0.55, 0.62, rc) * (1 - sm(0.66, 0.74, rc)));
    robot.sh.rotation.z = -0.55 - dip * 0.3; robot.el.rotation.z = -1.35 - dip * 0.55; robot.wr.rotation.z = -(robot.sh.rotation.z + robot.el.rotation.z);
    robot.box.visible = rc > 0.22 && rc < 0.66;
    // tarima: capas por la línea de tiempo y emplayado
    const layers = Math.round(S.pal * 10); stack.count = layers * 12;
    turn.rotation.y = S.wrap * Math.PI * 6;
    film.visible = S.wrap > 0.01; const fh = Math.max(0.01, S.wrap * (0.15 + layers * 0.13)); film.scale.set(1, fh, 1); film.position.y = 0.14 + fh / 2;
    carriage.position.y = 0.3 + S.wrap * (layers * 0.13);
    // aro de enfoque
    const hi = S.hi;
    hiRing.visible = hi >= 0 && S.hiK > 0.01;
    if (hiRing.visible) { hiRing.position.x = STATIONS[Math.round(hi)].x; hiRing.material.opacity = S.hiK * (0.55 + 0.35 * Math.sin(time * 3)); }
    // cámara
    const az = THREE.MathUtils.degToRad(S.az + view.az + Math.sin(time * 0.18) * 1.2), el = THREE.MathUtils.degToRad(Math.max(4, Math.min(80, S.el + view.el)));
    const T = v.set(S.tx, S.ty, S.tz);
    cam.position.set(T.x + S.dist * Math.cos(el) * Math.sin(az), T.y + S.dist * Math.sin(el), T.z + S.dist * Math.cos(el) * Math.cos(az));
    scene.fog.near = S.dist * 0.9 + 4; scene.fog.far = S.dist * 2.4 + 16;
    cam.lookAt(T); cam.updateMatrixWorld();
    key.position.set(T.x - 6, 10, T.z + 7); key.target.position.set(T.x, 0, T.z); key.target.updateMatrixWorld();
    // etiquetas
    tags.forEach((el, i) => {
      const p = anchors[i].clone().project(cam);
      const near = cam.position.distanceTo(anchors[i]);
      const focus = Math.abs(i - hi) < 0.5 ? 1 : 0;
      const on = S.labels * (focus ? 1 : S.hi < 0 ? 0.9 : 0);
      const sy = (-p.y * 0.5 + 0.5) * 1080;
      const show = on > 0.02 && p.z < 1 && Math.abs(p.x) < 0.98 && sy > 250 && sy < 1020;
      el.style.opacity = show ? on : 0; el.style.pointerEvents = show ? 'auto' : 'none';
      el.classList.toggle('on', focus === 1);
      if (show) el.style.transform = `translate(${((p.x * 0.5 + 0.5) * 1920).toFixed(1)}px, ${((-p.y * 0.5 + 0.5) * 1080).toFixed(1)}px)`;
    });
  }
  scene.traverse((o) => { if (o.isInstancedMesh) o.frustumCulled = false; });
  return { name: 'plant', scene, camera: cam, P, S, update, closeFicha: () => ficha.classList.remove('open') };
}
