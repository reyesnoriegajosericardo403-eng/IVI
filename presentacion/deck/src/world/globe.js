// Globo 3D: fronteras vectoriales nítidas, estados de México, líneas de abasto que fluyen hacia Zamora,
// ruta marítima suave con transbordo en Róterdam, zonas de conflicto rayadas y ruta descartada.
import * as THREE from 'three';
import { feature, mesh } from 'topojson-client';
import topo from '../data/countries-50m.json';
import mxStates from '../data/mx-states.json';
import { C } from '../art.js';

const rad = (d) => (d * Math.PI) / 180;
export const ll = (lon, lat, r = 1) => new THREE.Vector3(
  r * Math.cos(rad(lat)) * Math.cos(rad(lon)), r * Math.sin(rad(lat)), -r * Math.cos(rad(lat)) * Math.sin(rad(lon)));

export const PLACES = {
  zamora: [-102.28, 19.99], losReyes: [-102.47, 19.59], zitacuaro: [-100.36, 19.43], soconusco: [-92.26, 14.9],
  irapuato: [-101.35, 20.67], sanQuintin: [-115.95, 30.56], veracruz: [-96.13, 19.19], rotterdam: [4.05, 51.95],
  skagen: [10.75, 57.95], baltico: [19.6, 57.2], finlandia: [25.5, 59.8], spb: [30.2, 59.93], novorossiysk: [37.78, 44.72],
  bosforo: [29.05, 41.15], marNegro: [34.5, 43.3], marRojo: [38.8, 20.5], aden: [48.5, 12.6], ucrania: [31.5, 49.0],
};

const LAND_ROUTE = [PLACES.zamora, [-101.19, 19.70], [-100.0, 19.62], [-99.15, 19.45], [-98.2, 19.05], [-97.1, 18.86], [-96.6, 19.05], PLACES.veracruz];
const SEA_ROUTE = [PLACES.veracruz, [-95.0, 20.6], [-92.5, 22.5], [-88.0, 24.0], [-84.0, 24.3], [-81.5, 24.15], [-80.0, 25.0], [-79.6, 26.6], [-79.0, 29.0],
  [-76.5, 32.5], [-70, 37], [-60, 41], [-45, 45], [-30, 47.5], [-15, 48.8], [-7, 49.3], [-3, 50.0], [0.5, 50.5], [1.6, 51.0], [3.0, 51.65], PLACES.rotterdam];
const FEEDER_ROUTE = [PLACES.rotterdam, [3.8, 52.6], [4.6, 53.4], [6.0, 54.1], [7.4, 54.9], [7.6, 56.0], [8.3, 57.2], [9.4, 57.75], [10.3, 58.05], [10.95, 57.85],
  [11.25, 57.35], [11.8, 56.6], [12.6, 56.02], [12.75, 55.72], [12.85, 55.4], [13.6, 55.0], [14.7, 54.85], [15.6, 55.0], [17.5, 55.7], [19.6, 57.2], [20.6, 58.3],
  [21.8, 59.1], [23.5, 59.55], [25.0, 59.75], [26.5, 59.9], [27.8, 60.0], [28.9, 60.0], [29.6, 59.97], PLACES.spb];
const ALT_ROUTE = [[-30, 47.5], [-20, 42], [-12, 37.2], [-5.6, 35.97], [0, 37], [8, 38], [11.6, 37.4], [17, 36], [22, 35.6], [25.5, 37.5], [26.2, 40.0],
  [28.0, 40.75], PLACES.bosforo, [30.2, 42.0], [34, 43.5], PLACES.novorossiysk];

// zonas de conflicto (polígonos aproximados, solo agua; Ucrania se toma del mapa)
const BLACK_SEA = [[27.4, 42.0], [27.9, 43.4], [28.7, 44.5], [29.7, 45.4], [30.9, 46.6], [32.4, 46.2], [33.6, 46.2], [35.0, 45.4], [36.6, 45.5], [37.5, 46.6], [39.3, 47.3],
  [38.3, 46.2], [38.3, 44.6], [39.9, 43.4], [41.7, 41.5], [40.0, 40.9], [37.0, 41.2], [35.0, 42.1], [33.2, 42.0], [31.0, 41.1], [29.0, 41.1]];
const RED_SEA = [[32.6, 29.9], [34.9, 28.0], [35.0, 26.5], [36.5, 24.5], [38.5, 21.5], [40.2, 18.5], [42.0, 15.8], [42.8, 13.5], [43.5, 12.6], [45.5, 12.9], [48.5, 13.9],
  [51.3, 15.3], [53.5, 15.8], [53.0, 12.6], [51.3, 11.6], [48.0, 11.2], [45.0, 10.6], [43.3, 11.5], [42.5, 12.6], [41.0, 14.3], [39.3, 15.7], [38.5, 18.0], [37.3, 21.0],
  [36.0, 23.5], [34.6, 25.6], [33.4, 27.6], [32.3, 29.8]];

function sphereCurve(pts, r = 1.0035, lift = 0, samples = 18) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = ll(...pts[i]), b = ll(...pts[i + 1]);
    for (let k = 0; k < samples; k++) {
      const s = k / samples;
      const v = a.clone().lerp(b, s).normalize();
      out.push(v.multiplyScalar(r));
    }
  }
  out.push(ll(...pts[pts.length - 1], r));
  if (lift) { // arco elevado (líneas de abasto)
    const n = out.length - 1;
    out.forEach((v, i) => v.multiplyScalar(1 + Math.sin((i / n) * Math.PI) * lift));
  }
  return new THREE.CatmullRomCurve3(out, false, 'centripetal', 0.5);
}

// material de línea: revela con cabeza brillante, pulso que fluye y guiones opcionales
function flowMaterial(color, { dash = 0, alpha = 1, glow = false } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { uP: { value: 0 }, uT: { value: 0 }, uC: { value: new THREE.Color(color) }, uDash: { value: dash }, uA: { value: alpha }, uLen: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uP, uT, uDash, uA, uLen; uniform vec3 uC;
      void main(){
        float x = vUv.x; if (x > uP) discard;
        float head = smoothstep(uP - 0.035, uP, x);
        float flow = smoothstep(0.0, 0.5, fract((x - uT * 0.06) * uLen)) * 0.35;
        float a = uA;
        if (uDash > 0.) a *= step(0.45, fract(x * uDash - uT * 0.5));
        vec3 c = uC * (0.9 + flow) + vec3(1.0, 0.95, 0.85) * head * 0.7;
        gl_FragColor = vec4(c, a * (0.75 + 0.25 * head));
      }`,
  });
}

function tube(curve, radius, mat, segs = 600) {
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 6, false), mat);
  m.renderOrder = 5; return m;
}

function unwrap(ring) {
  const out = []; let shift = 0;
  ring.forEach(([lon, lat], i) => { if (i) { const d = lon + shift - out[i - 1][0]; if (d > 180) shift -= 360; else if (d < -180) shift += 360; } out.push([lon + shift, lat]); });
  return out;
}

function drawTexture() {
  const W = 4096, H = 2048;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const sea = g.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, '#24070F'); sea.addColorStop(0.5, '#33091A'); sea.addColorStop(1, '#14040A');
  g.fillStyle = sea; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,230,200,.055)'; g.lineWidth = 1.5;
  for (let lon = -180; lon <= 180; lon += 10) { const x = (lon + 180) / 360 * W; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let lat = -80; lat <= 80; lat += 10) { const y = (90 - lat) / 180 * H; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const fx = (lon) => (lon + 180) / 360 * W, fy = (lat) => (90 - lat) / 180 * H;
  for (const f of feature(topo, topo.objects.countries).features) {
    const id = +f.id;
    g.fillStyle = id === 484 ? '#D9B26A' : id === 643 ? C.fresa : '#F3E8D6';
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const off of [0, -W, W]) {
      g.beginPath();
      for (const poly of polys) for (const ring of poly) { unwrap(ring).forEach(([lon, lat], i) => (i ? g.lineTo(fx(lon) + off, fy(lat)) : g.moveTo(fx(lon) + off, fy(lat)))); g.closePath(); }
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function drawConflict() {
  const W = 4096, H = 2048, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const fx = (lon) => (lon + 180) / 360 * W, fy = (lat) => (90 - lat) / 180 * H;
  const hatch = document.createElement('canvas'); hatch.width = hatch.height = 24;
  const hg = hatch.getContext('2d'); hg.fillStyle = 'rgba(178,18,47,.28)'; hg.fillRect(0, 0, 24, 24);
  hg.strokeStyle = 'rgba(207,174,107,.95)'; hg.lineWidth = 4; hg.beginPath(); hg.moveTo(-6, 30); hg.lineTo(30, -6); hg.moveTo(-18, 18); hg.lineTo(18, -18); hg.moveTo(6, 42); hg.lineTo(42, 6); hg.stroke();
  const pat = g.createPattern(hatch, 'repeat');
  const poly = (pts) => { g.beginPath(); pts.forEach(([lo, la], i) => (i ? g.lineTo(fx(lo), fy(la)) : g.moveTo(fx(lo), fy(la)))); g.closePath(); };
  g.fillStyle = pat; poly(BLACK_SEA); g.fill(); poly(RED_SEA); g.fill();
  const feats = feature(topo, topo.objects.countries).features;
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
  for (const f of feats) {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    g.beginPath(); for (const p of polys) for (const ring of p) { ring.forEach(([lo, la], i) => (i ? g.lineTo(fx(lo), fy(la)) : g.moveTo(fx(lo), fy(la)))); g.closePath(); } g.fill();
  }
  g.globalCompositeOperation = 'source-over'; g.fillStyle = pat;
  const ua = feats.find((f) => +f.id === 804);
  if (ua) { const polys = ua.geometry.type === 'Polygon' ? [ua.geometry.coordinates] : ua.geometry.coordinates; g.beginPath(); for (const p of polys) for (const ring of p) { ring.forEach(([lo, la], i) => (i ? g.lineTo(fx(lo), fy(la)) : g.moveTo(fx(lo), fy(la)))); g.closePath(); } g.fill(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function lineSegmentsFromRings(rings, r, color, opacity) {
  const pos = [];
  for (const ring of rings) for (let i = 0; i < ring.length - 1; i++) {
    const a = ll(ring[i][0], ring[i][1], r), b = ll(ring[i + 1][0], ring[i + 1][1], r);
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
}

function mexicoFill() {
  const pos = [], col = [], c = new THREE.Color();
  const tone = { 'Michoacán': C.fresa, 'Chiapas': C.ambar, 'Guanajuato': '#D98C8F', 'Baja California': '#D98C8F' };
  for (const st of mxStates) {
    c.set(tone[st.name] || '#E6CB94');
    for (const ring of st.rings) {
      const pts = ring.slice(0, -1).map(([x, y]) => new THREE.Vector2(x, y));
      if (pts.length < 3) continue;
      const tris = THREE.ShapeUtils.triangulateShape(pts, []);
      for (const t of tris) for (const idx of t) { const v = ll(pts[idx].x, pts[idx].y, 1.0012); pos.push(v.x, v.y, v.z); col.push(c.r, c.g, c.b); }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
}

function makeShip(scale, nRows, palette) {
  const g = new THREE.Group();
  const hullGeo = new THREE.BoxGeometry(1, 0.16, 0.2, 10, 1, 2);
  const p = hullGeo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); if (x > 0.25) p.setZ(i, p.getZ(i) * (1 - (x - 0.25) * 2.2)); if (p.getY(i) < 0) p.setZ(i, p.getZ(i) * 0.8); }
  hullGeo.computeVertexNormals();
  g.add(new THREE.Mesh(hullGeo, new THREE.MeshStandardMaterial({ color: C.cafeOscuro, roughness: 0.6 })));
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.18), new THREE.MeshStandardMaterial({ color: C.crema, roughness: 0.6 }));
  bridge.position.set(-0.4, 0.17, 0); g.add(bridge);
  const box = new THREE.BoxGeometry(0.075, 0.05, 0.05);
  let k = 0;
  for (let i = 0; i < nRows; i++) for (let j = 0; j < 3; j++) for (let h = 0; h < 2; h++) {
    const m = new THREE.Mesh(box, new THREE.MeshStandardMaterial({ color: palette[(k++ * 7) % palette.length], roughness: 0.7 }));
    m.position.set(-0.28 + i * 0.08, 0.105 + h * 0.052, -0.055 + j * 0.055); g.add(m);
  }
  g.scale.setScalar(scale);
  return g;
}

export function createGlobe(world, labelLayer) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 16 / 9, 0.005, 100);
  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const sun = new THREE.DirectionalLight('#FFF0D8', 1.6); sun.position.set(-3, 3, 4); scene.add(sun);
  const globe = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshStandardMaterial({ map: drawTexture(), roughness: 0.9, emissive: '#ffffff', emissiveIntensity: 0.0 }));
  globe.material.emissiveMap = globe.material.map; globe.material.emissiveIntensity = 0.45;
  scene.add(globe);
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.08, 64, 48), new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { c: { value: new THREE.Color(C.ambarClaro) } },
    vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 n; uniform vec3 c; void main(){ float i = pow(0.64 - dot(n, vec3(0.,0.,1.)), 3.0); gl_FragColor = vec4(c, 1.) * clamp(i, 0., 1.); }',
  }));
  scene.add(atmo);
  // fronteras nítidas
  const borders = mesh(topo, topo.objects.countries, (a, b) => a !== b);
  scene.add(lineSegmentsFromRings(borders.coordinates, 1.0008, '#5C0F22', 0.7));
  const coast = mesh(topo, topo.objects.countries, (a, b) => a === b);
  scene.add(lineSegmentsFromRings(coast.coordinates, 1.0008, '#5C0F22', 0.55));
  // México por estados
  const mxFill = mexicoFill(); scene.add(mxFill);
  const mxLines = lineSegmentsFromRings(mxStates.flatMap((s) => s.rings), 1.0018, '#5C0F22', 0); scene.add(mxLines);
  // conflicto
  const conflict = new THREE.Mesh(new THREE.SphereGeometry(1.0025, 128, 96), new THREE.MeshBasicMaterial({ map: drawConflict(), transparent: true, opacity: 0, depthWrite: false }));
  scene.add(conflict);
  // estrellas
  const sp = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 900; i++) { const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, r = 6 + rnd() * 6, s = Math.sqrt(1 - u * u); sp.push(r * s * Math.cos(t), r * u, r * s * Math.sin(t)); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#FFE9C8', size: 0.02, transparent: true, opacity: 0.5, depthWrite: false })); scene.add(stars);

  // líneas
  const lines = {};
  const addLine = (key, pts, color, { r = 1.0035, lift = 0, radius = 0.0011, dash = 0, glow = true, segs = 400, len = 6 } = {}) => {
    const curve = sphereCurve(pts, r, lift);
    const core = tube(curve, radius, flowMaterial(color, { dash }), segs);
    core.material.uniforms.uLen.value = len;
    scene.add(core);
    let halo = null;
    if (glow) { halo = tube(curve, radius * 3.2, flowMaterial(color, { dash, alpha: 0.28, glow: true }), segs); halo.material.uniforms.uLen.value = len; scene.add(halo); }
    lines[key] = { curve, core, halo };
  };
  addLine('fresa', [PLACES.losReyes, PLACES.zamora], C.fresa, { lift: 0.006, radius: 0.0007, segs: 60, len: 3 });
  addLine('guayaba', [PLACES.zitacuaro, PLACES.zamora], C.guayaba, { lift: 0.01, radius: 0.0008, segs: 80, len: 3 });
  addLine('mango', [PLACES.soconusco, [-97.5, 16.8], [-100.5, 18.6], PLACES.zamora], C.ambarClaro, { lift: 0.025, radius: 0.0009, segs: 200, len: 6 });
  addLine('altGto', [PLACES.irapuato, PLACES.zamora], '#F7D9C4', { lift: 0.008, radius: 0.0006, dash: 40, glow: false, segs: 60 });
  addLine('altBc', [PLACES.sanQuintin, [-110, 27], PLACES.zamora], '#F7D9C4', { lift: 0.03, radius: 0.0007, dash: 60, glow: false, segs: 240 });
  addLine('land', LAND_ROUTE, C.fresa, { radius: 0.001, segs: 200, len: 8 });
  addLine('sea', SEA_ROUTE, C.dorado, { radius: 0.0022, segs: 1400, len: 30 });
  addLine('feeder', FEEDER_ROUTE, C.ambarClaro, { radius: 0.0014, segs: 900, len: 20 });
  addLine('alt', ALT_ROUTE, '#FF8A7A', { radius: 0.0016, dash: 90, glow: false, segs: 700 });

  // barcos
  const pal = [C.fresa, C.ambar, C.guayaba, C.hoja, C.dorado, C.crema, C.cafe];
  const bigShip = makeShip(0.075, 6, pal), feeder = makeShip(0.045, 3, pal);
  scene.add(bigShip, feeder);

  // nodos + etiquetas HTML proyectadas
  const nodes = {};
  const addNode = (key, lonlat, text, cls = '') => {
    const pos = ll(...lonlat, 1.004);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.006, 0.0095, 40), new THREE.MeshBasicMaterial({ color: C.ambarClaro, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false }));
    ring.position.copy(pos); ring.lookAt(pos.clone().multiplyScalar(2));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 16, 12), new THREE.MeshBasicMaterial({ color: C.crema, transparent: true, opacity: 0 }));
    dot.position.copy(pos);
    scene.add(ring, dot);
    const el = document.createElement('div'); el.className = 'glabel ' + cls; el.innerHTML = text; labelLayer.appendChild(el);
    nodes[key] = { ring, dot, el, pos, size: cls.includes('big') ? 1.6 : 1 };
  };
  addNode('zamora', PLACES.zamora, 'Zamora<small>planta Tonalli</small>', 'above');
  addNode('losReyes', PLACES.losReyes, 'Fresa<small>Zamora y Los Reyes</small>', 'left');
  addNode('zitacuaro', PLACES.zitacuaro, 'Guayaba<small>oriente de Michoacán</small>', 'right');
  addNode('soconusco', PLACES.soconusco, 'Mango Ataulfo<small>Soconusco, Chiapas</small>', 'right');
  addNode('irapuato', PLACES.irapuato, 'Fresa, alternativa<small>Guanajuato</small>', 'right alt');
  addNode('sanQuintin', PLACES.sanQuintin, 'Fresa, alternativa<small>Baja California</small>', 'right alt');
  addNode('veracruz', PLACES.veracruz, 'Veracruz<small>puerto de salida</small>', 'right');
  addNode('rotterdam', PLACES.rotterdam, 'Róterdam<small>transbordo a buque alimentador</small>', 'left');
  addNode('skagen', PLACES.skagen, 'Estrechos daneses', 'above');
  addNode('baltico', PLACES.baltico, 'Mar Báltico', 'right plain');
  addNode('finlandia', PLACES.finlandia, 'Golfo de Finlandia', 'above plain');
  addNode('spb', PLACES.spb, 'San Petersburgo<small>puerto de destino</small>', 'right');
  addNode('marNegro', PLACES.marNegro, 'Mar Negro<small>zona de guerra</small>', 'right alert');
  addNode('ucrania', PLACES.ucrania, 'Ucrania', 'plain alert');
  addNode('marRojo', PLACES.marRojo, 'Mar Rojo y Golfo de Adén<small>ataques a buques</small>', 'right alert');
  addNode('bosforo', PLACES.bosforo, '<b class="x">×</b>Ruta descartada<small>Novorossiysk</small>', 'below alert');

  // parámetros animables
  const G = {
    lon: -60, lat: 30, dist: 5, tilt: 0, follow: 0, shift: 0, spin: 0,
    mx: 0, mxLines: 0, conflict: 0,
    fresa: 0, guayaba: 0, mango: 0, altGto: 0, altBc: 0, land: 0, sea: 0, feeder: 0, alt: 0,
    bigShip: 0, feederShip: 0, labels: 1,
  };
  const L = {}; Object.keys(nodes).forEach((k) => (L[k] = 0)); // visibilidad de cada nodo/etiqueta

  const P = { on: 0 };
  const up = new THREE.Vector3(0, 1, 0);
  let dragLon = 0;
  function headOf(key, p) { const c = lines[key].curve; return c.getPointAt(Math.max(0.0005, Math.min(0.9995, p))); }
  function placeShip(ship, key, p, s) {
    ship.visible = s > 0.01 && p > 0.0005;
    if (!ship.visible) return;
    const c = lines[key].curve, t = Math.max(0.001, Math.min(0.999, p));
    const pos = c.getPointAt(t), tg = c.getTangentAt(t).normalize(), n = pos.clone().normalize();
    const z = new THREE.Vector3().crossVectors(tg, n).normalize(), y = new THREE.Vector3().crossVectors(z, tg).normalize();
    ship.position.copy(n.clone().multiplyScalar(1.0028));
    ship.setRotationFromMatrix(new THREE.Matrix4().makeBasis(tg, y, z));
    ship.scale.setScalar(ship.userData.s0 * s);
  }
  bigShip.userData.s0 = 0.075; feeder.userData.s0 = 0.045;

  function update(time, drag) {
    dragLon += ((drag.active ? -drag.x : 0) * 0.08 - dragLon) * 0.12;
    for (const [k, ln] of Object.entries(lines)) {
      const p = G[k];
      ln.core.visible = p > 0.0005; if (ln.halo) ln.halo.visible = p > 0.0005;
      ln.core.material.uniforms.uP.value = p; ln.core.material.uniforms.uT.value = time;
      if (ln.halo) { ln.halo.material.uniforms.uP.value = p; ln.halo.material.uniforms.uT.value = time; }
    }
    mxFill.material.opacity = G.mx * 0.92; mxFill.visible = G.mx > 0.01;
    mxLines.material.opacity = G.mxLines * 0.75; mxLines.visible = G.mxLines > 0.01;
    conflict.material.opacity = G.conflict * (0.8 + 0.2 * Math.sin(time * 2.4)); conflict.visible = G.conflict > 0.01;
    placeShip(bigShip, 'sea', G.sea, G.bigShip);
    placeShip(feeder, 'feeder', G.feeder, G.feederShip);
    // cámara
    let F = ll(G.lon + dragLon + Math.sin(time * 0.2) * 0.25, G.lat, 1);
    if (G.follow > 0) {
      const head = G.feeder > 0.0005 ? headOf('feeder', G.feeder) : G.sea > 0.0005 ? headOf('sea', G.sea) : headOf('land', G.land);
      F = F.lerp(head.clone().normalize(), G.follow).normalize();
    }
    const east = new THREE.Vector3().crossVectors(up, F).normalize();
    const north = new THREE.Vector3().crossVectors(F, east).normalize();
    const t = rad(G.tilt), h = G.dist - 1;
    const dir = F.clone().multiplyScalar(Math.cos(t)).add(north.clone().multiplyScalar(-Math.sin(t)));
    cam.position.copy(F).add(dir.multiplyScalar(h));
    cam.up.copy(north); cam.lookAt(F);
    cam.setViewOffset(1920, 1080, -G.shift, 0, 1920, 1080);
    cam.updateMatrixWorld();
    stars.rotation.y = time * 0.008;
    // nodos y etiquetas
    const camPos = cam.position;
    for (const [k, n] of Object.entries(nodes)) {
      const on = L[k] * G.labels;
      const pulse = 1 + 0.3 * Math.sin(time * 3 + n.pos.x * 10);
      const scale = Math.max(0.35, Math.min(2.2, (camPos.distanceTo(n.pos)) / 0.9));
      n.ring.material.opacity = on * 0.9; n.ring.scale.setScalar(pulse * scale * n.size);
      n.dot.material.opacity = on; n.dot.scale.setScalar(scale * n.size);
      n.ring.visible = n.dot.visible = on > 0.01;
      const v = n.pos.clone().project(cam);
      const facing = n.pos.clone().normalize().dot(camPos.clone().sub(n.pos).normalize());
      const show = on > 0.01 && facing > 0.08 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      n.el.style.opacity = show ? on : 0;
      if (show) n.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * 1920).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * 1080).toFixed(1)}px)`;
    }
  }
  return { name: 'globe', scene, camera: cam, P, G, L, update, lines };
}
