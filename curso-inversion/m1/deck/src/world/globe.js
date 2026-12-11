// Set «globe»: globo con países en azul sobre océano pergamino, parches regionales de alta resolución,
// resalte discreto del lugar mencionado (país + pulso), rutas de la VOC y figuras «pop-up» (puertos, flotas, guerra, piratas, marineros).
import { THREE, makeSet, canvasTex, addLabel, clamp, D2R, phys, std, smooth, prng } from './kit.js';
import { feature } from 'topojson-client';
import world50 from 'world-atlas/countries-50m.json';
import us10 from 'us-atlas/states-10m.json';
import { miniValu } from './valuModel.js';

export const ll = (lat, lon, r = 1) => { const a = lat * D2R, b = lon * D2R; return new THREE.Vector3(r * Math.cos(a) * Math.cos(b), r * Math.sin(a), -r * Math.cos(a) * Math.sin(b)); };

export const PLACES = {
  brujas: [51.21, 3.22], amberes: [51.22, 4.4], amsterdam: [52.37, 4.9], viena: [48.21, 16.37], filadelfia: [39.95, -75.17],
  batavia: [-6.2, 106.8], banda: [-4.53, 129.9],
};
// Resaltes: país o estado que se ilumina cuando se menciona el lugar
const HILITE = { brujas: ['c', 'Belgium'], amberes: ['c', 'Belgium'], amsterdam: ['c', 'Netherlands'], viena: ['c', 'Austria'], filadelfia: ['s', 'Pennsylvania'] };

const COUNTRIES = feature(world50, world50.objects.countries).features;
const STATES = feature(us10, us10.objects.states).features;
const LAND = ['#1B5DB0', '#1E6BBD', '#1A56A6', '#2275C4', '#1D63B5', '#1A70C0'];
const landCol = (f) => LAND[(parseInt(f.id, 10) || f.properties.name.length) % LAND.length];

// ---- dibujo de mapas en canvas ----
function trace(c, f, P, unwrap) {
  const geo = f.geometry; if (!geo) return;
  const polys = geo.type === 'Polygon' ? [geo.coordinates] : geo.type === 'MultiPolygon' ? geo.coordinates : [];
  for (const poly of polys) for (const ring of poly) {
    let prev = null;
    ring.forEach(([lon, lat], i) => {
      if (unwrap && prev !== null) { while (lon - prev > 180) lon -= 360; while (prev - lon > 180) lon += 360; }
      prev = lon;
      const [x, y] = P(lon, lat);
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    });
    c.closePath();
  }
}
function ocean(c, W, H, grat, P) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#EFE4D2'); g.addColorStop(0.5, '#F6EEE2'); g.addColorStop(1, '#ECDFCB');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (grat) {
    c.strokeStyle = 'rgba(27,93,176,.13)'; c.lineWidth = grat.w;
    for (let lon = -180; lon <= 180; lon += grat.step) { c.beginPath(); for (let lat = -88; lat <= 88; lat += 2) { const [x, y] = P(lon, lat); lat === -88 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
    for (let lat = -75; lat <= 75; lat += grat.step) { c.beginPath(); for (let lon = -180; lon <= 180; lon += 2) { const [x, y] = P(lon, lat); lon === -180 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
  }
}
function lands(c, feats, P, o) {
  const offs = o.offs || [0];
  // aguas someras: halo turquesa bajo la costa
  for (const off of offs) { c.beginPath(); feats.forEach((f) => trace(c, f, (lo, la) => { const [x, y] = P(lo, la); return [x + off, y]; }, o.unwrap)); c.strokeStyle = 'rgba(36,197,203,.22)'; c.lineWidth = o.halo; c.lineJoin = 'round'; c.stroke(); }
  for (const f of feats) for (const off of offs) { c.beginPath(); trace(c, f, (lo, la) => { const [x, y] = P(lo, la); return [x + off, y]; }, o.unwrap); c.fillStyle = o.fill ? o.fill(f) : landCol(f); c.fill('evenodd'); }
  for (const off of offs) {
    c.beginPath(); feats.forEach((f) => trace(c, f, (lo, la) => { const [x, y] = P(lo, la); return [x + off, y]; }, o.unwrap));
    c.strokeStyle = o.border || 'rgba(255,255,255,.62)'; c.lineWidth = o.bw; c.stroke();
  }
}
function paintBase(c, W, H) {
  const P = (lon, lat) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];
  ocean(c, W, H, { step: 15, w: 2 }, P);
  lands(c, COUNTRIES, P, { offs: [-W, 0, W], unwrap: true, halo: 9, bw: 1.3 });
}
function mapText(c, txt, x, y, o = {}) {
  c.save(); c.font = o.font || '700 30px "Open Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle';
  if (o.ls) c.letterSpacing = o.ls;
  if (o.halo) { c.lineWidth = o.halo; c.strokeStyle = o.haloC || 'rgba(10,30,70,.55)'; c.lineJoin = 'round'; c.strokeText(txt, x, y); }
  c.fillStyle = o.color || 'rgba(255,255,255,.86)'; c.fillText(txt, x, y); c.restore();
}
// Parche regional (lon0..lon1, lat0..lat1) pintado con detalle: países, estados, nombres, ciudades
function paintPatch(c, W, H, R) {
  const P = (lon, lat) => [((lon - R.lon[0]) / (R.lon[1] - R.lon[0])) * W, ((R.lat[1] - lat) / (R.lat[1] - R.lat[0])) * H];
  const k = W / (R.lon[1] - R.lon[0]); // px por grado
  ocean(c, W, H, { step: 5, w: Math.max(1.5, k / 50) }, P);
  lands(c, COUNTRIES, P, { halo: k * 0.14, bw: Math.max(1.6, k / 60) });
  if (R.states) {
    c.beginPath(); STATES.forEach((f) => trace(c, f, P)); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = Math.max(1.2, k / 90); c.setLineDash([k / 14, k / 22]); c.stroke(); c.setLineDash([]);
  }
  (R.seas || []).forEach(([t, lon, lat, s]) => { const [x, y] = P(lon, lat); mapText(c, t, x, y, { font: `italic 500 ${Math.round(k * (s || 0.22))}px Fraunces`, color: 'rgba(27,93,176,.55)' }); });
  (R.names || []).forEach(([t, lon, lat, s]) => { const [x, y] = P(lon, lat); mapText(c, t.toUpperCase(), x, y, { font: `700 ${Math.round(k * (s || 0.2))}px "Open Sans"`, ls: `${Math.round(k * 0.03)}px`, color: 'rgba(255,255,255,.72)' }); });
  (R.cities || []).forEach(([t, lon, lat, dx = 0.25]) => {
    const [x, y] = P(lon, lat), r = Math.max(4, k * 0.045);
    c.beginPath(); c.arc(x, y, r * 1.8, 0, 7); c.fillStyle = 'rgba(255,255,255,.35)'; c.fill();
    c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#F6EEE2'; c.fill(); c.lineWidth = r * 0.5; c.strokeStyle = '#0B2C7E'; c.stroke();
    if (t) { c.save(); c.textAlign = 'left'; mapText(c, t, 0, 0, {}); c.restore(); c.save(); c.font = `600 ${Math.round(k * 0.17)}px "Open Sans"`; c.textAlign = dx < 0 ? 'right' : 'left'; c.textBaseline = 'middle'; c.lineWidth = k * 0.05; c.strokeStyle = 'rgba(8,30,70,.6)'; c.lineJoin = 'round'; c.strokeText(t, x + dx * k, y); c.fillStyle = '#ffffff'; c.fillText(t, x + dx * k, y); c.restore(); }
  });
  // bordes suaves para fundirse con el globo base
  c.globalCompositeOperation = 'destination-in';
  const fx = c.createLinearGradient(0, 0, W, 0); fx.addColorStop(0, 'rgba(0,0,0,0)'); fx.addColorStop(0.06, '#000'); fx.addColorStop(0.94, '#000'); fx.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = fx; c.fillRect(0, 0, W, H);
  const fy = c.createLinearGradient(0, 0, 0, H); fy.addColorStop(0, 'rgba(0,0,0,0)'); fy.addColorStop(0.08, '#000'); fy.addColorStop(0.92, '#000'); fy.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = fy; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over';
}
const REGIONS = {
  europa: {
    lon: [-6, 22], lat: [42, 56], w: 4096, h: 2048,
    names: [['Francia', 2.4, 46.6, 0.3], ['Bélgica', 4.75, 50.45, 0.13], ['Países Bajos', 5.7, 52.75, 0.13], ['Alemania', 10.3, 51.3, 0.3], ['Austria', 14.3, 47.55, 0.17],
      ['Suiza', 8.1, 46.75, 0.14], ['Italia', 12.4, 43.0, 0.24], ['Reino Unido', -1.9, 52.6, 0.18], ['Chequia', 15.3, 49.85, 0.16], ['Polonia', 19.5, 52.2, 0.24], ['Dinamarca', 9.2, 55.6, 0.14], ['Hungría', 19.4, 47.1, 0.18], ['Luxemburgo', 6.1, 49.3, 0.07]],
    seas: [['Mar del Norte', 3.4, 54.9, 0.26], ['Canal de la Mancha', -2.6, 50.0, 0.14], ['Mar Adriático', 14.6, 43.3, 0.17], ['Golfo de Vizcaya', -3.8, 45.3, 0.2]],
    cities: [['Londres', -0.13, 51.5], ['París', 2.35, 48.86], ['Colonia', 6.96, 50.94], ['Venecia', 12.33, 45.44], ['Génova', 8.93, 44.41], ['Florencia', 11.25, 43.77], ['Hamburgo', 9.99, 53.55], ['Praga', 14.42, 50.08],
      ['', 3.22, 51.21], ['', 4.4, 51.22], ['', 4.9, 52.37], ['', 16.37, 48.21]],
  },
  usa: {
    lon: [-82, -68], lat: [37, 45], w: 2048, h: 1170, states: true,
    names: [['Pensilvania', -77.6, 41.1, 0.2], ['Nueva York', -75.3, 43.1, 0.2], ['Ohio', -81.2, 40.3, 0.18], ['Virginia', -79.2, 37.8, 0.18], ['Maryland', -76.9, 39.05, 0.11], ['Nueva Jersey', -74.45, 40.15, 0.09], ['Massachusetts', -71.9, 42.3, 0.1], ['Canadá', -73.5, 44.85, 0.16]],
    seas: [['Océano Atlántico', -71.0, 38.6, 0.26]],
    cities: [['Nueva York', -74.0, 40.71, 0.22], ['Boston', -71.06, 42.36], ['Baltimore', -76.61, 39.29, -0.22], ['', -75.17, 39.95]],
  },
  asia: {
    lon: [100, 134], lat: [-10, 4], w: 2048, h: 843,
    names: [['Sumatra', 101.6, -0.6, 0.32], ['Borneo', 114.2, 0.6, 0.4], ['Java', 110.2, -7.35, 0.26], ['Célebes', 121.0, -2.0, 0.26], ['Nueva Guinea', 131.5, -6.8, 0.22]],
    seas: [['Mar de Java', 111.5, -5.0, 0.3], ['Mar de Banda', 126.8, -6.0, 0.28], ['Océano Índico', 106, -8.9, 0.3], ['Islas Molucas', 127.6, -0.2, 0.2]],
    cities: [['Batavia (hoy Yakarta)', 106.8, -6.2, -0.25], ['', 129.9, -4.53]],
  },
};

// ---- resalte de país/estado: textura propia en un pedazo de esfera, encima del mapa ----
function hiliteMesh(kind, name) {
  const f = (kind === 's' ? STATES : COUNTRIES).find((x) => x.properties.name === name);
  if (!f) return null;
  let a = [999, 999, -999, -999];
  const scan = (co) => { if (typeof co[0] === 'number') { a = [Math.min(a[0], co[0]), Math.min(a[1], co[1]), Math.max(a[2], co[0]), Math.max(a[3], co[1])]; } else co.forEach(scan); };
  scan(f.geometry.coordinates);
  const m = 0.6, R = { lon: [a[0] - m, a[2] + m], lat: [a[1] - m, a[3] + m] };
  const kx = 180, W = Math.min(2048, Math.ceil((R.lon[1] - R.lon[0]) * kx)), H = Math.min(2048, Math.ceil((R.lat[1] - R.lat[0]) * kx));
  const P = (lon, lat) => [((lon - R.lon[0]) / (R.lon[1] - R.lon[0])) * W, ((R.lat[1] - lat) / (R.lat[1] - R.lat[0])) * H];
  const tex = canvasTex(W, H, (c) => {
    c.save(); c.shadowColor = 'rgba(120,245,255,.95)'; c.shadowBlur = 26;
    c.beginPath(); trace(c, f, P); c.fillStyle = 'rgba(36,197,203,.5)'; c.fill('evenodd'); c.restore();
    c.beginPath(); trace(c, f, P); c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = 'rgba(255,255,255,.95)'; c.stroke();
  });
  const geo = new THREE.SphereGeometry(1.0016, 48, 32, Math.PI + R.lon[0] * D2R, (R.lon[1] - R.lon[0]) * D2R, (90 - R.lat[1]) * D2R, (R.lat[1] - R.lat[0]) * D2R);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  mesh.renderOrder = 2; mesh.visible = false;
  return mesh;
}

function routeMat(color = '#D9A441', dashed = 0) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uP: { value: 0 }, uT: { value: 0 }, uC: { value: new THREE.Color(color) }, uD: { value: dashed }, uA: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float uP, uT, uD, uA; uniform vec3 uC; varying vec2 vUv;
      void main(){ if (vUv.x > uP) discard; float head = smoothstep(uP - 0.04, uP, vUv.x);
        float flow = 0.75 + 0.25 * sin((vUv.x * 60.0 - uT * 3.0));
        float dash = uD > 0.5 ? step(0.45, fract(vUv.x * 40.0)) : 1.0; if (dash < 0.5) discard;
        vec3 col = mix(uC * flow, vec3(1.0, 0.95, 0.8), head * 0.7); gl_FragColor = vec4(col, uA); }`,
  });
}

// ---- barcos y figuras ----
const flagTex = (kind) => canvasTex(96, 64, (c, w, h) => {
  if (kind === 'pirate') { c.fillStyle = '#111'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f1e8'; c.beginPath(); c.arc(w / 2, h * 0.42, 13, 0, 7); c.fill(); c.fillRect(w / 2 - 8, h * 0.5, 16, 9); c.fillStyle = '#111'; c.beginPath(); c.arc(w / 2 - 5, h * 0.4, 3.6, 0, 7); c.arc(w / 2 + 5, h * 0.4, 3.6, 0, 7); c.fill(); c.strokeStyle = '#f4f1e8'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(w / 2 - 22, h * 0.78); c.lineTo(w / 2 + 22, h * 0.95); c.moveTo(w / 2 + 22, h * 0.78); c.lineTo(w / 2 - 22, h * 0.95); c.stroke(); return; }
  if (kind === 'rival') { c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#B3262B'; c.fillRect(w * 0.42, 0, w * 0.16, h); c.fillRect(0, h * 0.4, w, h * 0.2); return; }
  ['#D9822B', '#ffffff', '#21468B'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, (i * h) / 3, w, h / 3 + 1); });
  c.fillStyle = '#1b1b22'; c.font = '700 22px "Open Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('VOC', w / 2, h / 2 + 1);
});
export function ship(kind = 'voc') {
  const g = new THREE.Group();
  const dark = kind === 'pirate';
  const hullS = new THREE.Shape(); hullS.moveTo(-1, 0.25); hullS.lineTo(1.15, 0.3); hullS.quadraticCurveTo(0.9, -0.3, 0.4, -0.35); hullS.lineTo(-0.7, -0.35); hullS.quadraticCurveTo(-1, -0.2, -1, 0.25);
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(hullS, { depth: 0.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), std(dark ? '#2a2422' : '#6b3d22', { roughness: 0.7 }));
  hull.position.z = -0.25; g.add(hull);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 0.62), std(dark ? '#7a1d18' : '#D9A441', { roughness: 0.5 })); stripe.position.set(0.05, 0.12, 0); g.add(stripe);
  const castle = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.5), std(dark ? '#3a302c' : '#7d4a2a')); castle.position.set(-0.75, 0.42, 0); g.add(castle);
  const sailM = new THREE.MeshStandardMaterial({ color: dark ? '#2b2b30' : '#fbf6ea', roughness: 0.8, side: THREE.DoubleSide });
  [-0.45, 0.15, 0.7].forEach((x, i) => {
    const h = i === 1 ? 1.6 : 1.25;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, h, 8), std('#3b2416')); mast.position.set(x, 0.3 + h / 2, 0); g.add(mast);
    const sg = new THREE.PlaneGeometry(0.62, h * 0.55, 6, 4); const p = sg.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.cos(p.getY(k) * 2) * 0.08 + Math.cos(p.getX(k) * 4) * 0.04); sg.computeVertexNormals();
    const s = new THREE.Mesh(sg, sailM); s.rotation.y = Math.PI / 2; s.position.set(x + 0.02, 0.45 + h * 0.5, 0); g.add(s);
  });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.32), new THREE.MeshBasicMaterial({ map: flagTex(kind), side: THREE.DoubleSide })); fl.position.set(0.39, 2.08, 0); fl.rotation.y = Math.PI / 2; g.add(fl);
  g.userData.flag = fl;
  // carga de especias: costales y barriles sobre cubierta (se muestra al regresar)
  const cargo = new THREE.Group(); cargo.visible = false; g.add(cargo);
  [[-0.16, 0.1, '#c9a46e'], [0.02, -0.12, '#b8925c'], [0.43, 0.08, '#c9a46e'], [0.95, -0.06, '#b8925c']].forEach(([x, z, c]) => { const sk = sack(c, 0.17); sk.position.set(x, 0.3, z); cargo.add(sk); });
  [[-0.95, 0.12], [0.9, 0.14]].forEach(([x, z]) => { const b = keg(0.12); b.position.set(x, 0.3, z); cargo.add(b); });
  g.userData.cargo = cargo;
  return g;
}
// ---- especias: costal, barril y puesto del mercado ----
const SPICE = { pimienta: '#2b2421', clavo: '#5a3020', nuez: '#9a6a3c', canela: '#a0522d' };
function sack(color = '#c9a46e', r = 0.3, heap = null) {
  const g = new THREE.Group();
  const pts = [[0, 0], [r * 0.95, 0.02], [r * 1.05, r * 0.6], [r * 0.95, r * 1.35], [r * 0.7, r * 1.6], [r * 0.6, r * 1.7]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 18), std(color, { roughness: 0.95 })));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.64, r * 0.1, 6, 18), std('#8a6a3e', { roughness: 0.95 })); rim.rotation.x = Math.PI / 2; rim.position.y = r * 1.68; g.add(rim);
  if (heap) { const h = new THREE.Mesh(new THREE.SphereGeometry(r * 0.62, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(heap, { roughness: 0.9 })); h.scale.y = 0.6; h.position.y = r * 1.66; g.add(h); }
  return g;
}
function keg(r = 0.3) {
  const g = new THREE.Group();
  const pts = [[r * 0.85, 0], [r, r * 0.6], [r * 1.05, r * 1.1], [r, r * 1.6], [r * 0.85, r * 2.2]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 18), std('#8a5a33', { roughness: 0.75 })));
  [r * 0.35, r * 1.85].forEach((y) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r * 0.95, r * 0.06, 6, 24), std('#3a3a3a', { metalness: 0.6, roughness: 0.4 })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); });
  const lid = new THREE.Mesh(new THREE.CircleGeometry(r * 0.85, 18), std('#6e4426')); lid.rotation.x = -Math.PI / 2; lid.position.y = r * 2.2; g.add(lid);
  return g;
}
const awningTex = () => canvasTex(256, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fbf6ea' : '#B3262B'; c.fillRect((i * w) / 8, 0, w / 8 + 1, h); } });
function spiceStall(o = {}) {
  const g = new THREE.Group(), wood = std('#7a4a2a', { roughness: 0.8 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.1, 0.9), wood); top.position.set(0, 0.78, -0.2); g.add(top);
  [[-1.05, -0.55], [1.05, -0.55], [-1.05, 0.15], [1.05, 0.15]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.08), wood); l.position.set(x, 0.39, z); g.add(l); });
  [[-1.1, -0.62], [1.1, -0.62], [-1.1, 0.5], [1.1, 0.5]].forEach(([x, z], i) => { const h = i < 2 ? 2.25 : 1.85; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, h, 6), std('#5b3a20')); p.position.set(x, h / 2, z); g.add(p); });
  const aw = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.05, 1.35), std('#ffffff', { map: awningTex(), roughness: 0.8 })); aw.position.set(0, 2.05, -0.06); aw.rotation.x = 0.28; g.add(aw);
  // especias sobre la mesa: montones de colores, rajas de canela, nueces y clavos
  [['pimienta', -0.75], ['clavo', -0.25], ['nuez', 0.25]].forEach(([k, x]) => { const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.12, 16), std('#d8c7a6')); bowl.position.set(x, 0.89, -0.25); g.add(bowl); const h = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(SPICE[k], { roughness: 0.9 })); h.scale.y = 0.75; h.position.set(x, 0.94, -0.25); g.add(h); });
  for (let i = 0; i < 7; i++) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 8), std(SPICE.canela, { roughness: 0.85 })); st.rotation.z = Math.PI / 2; st.position.set(0.78, 0.88 + (i % 3) * 0.06, -0.42 + i * 0.05); g.add(st); }
  // costales al frente y barriles a los lados
  [[-0.78, 0.55, 'pimienta'], [-0.22, 0.62, 'clavo'], [0.34, 0.6, 'nuez'], [0.9, 0.5, 'canela']].forEach(([x, z, k]) => { const sk = sack('#c9a46e', 0.3, SPICE[k]); sk.position.set(x, 0, z); g.add(sk); });
  [[-1.45, 0.1], [1.48, 0.05]].forEach(([x, z]) => { const b = keg(0.3); b.position.set(x, 0, z); g.add(b); });
  if (o.sell) {
    const coinM = std('#E3B34C', { metalness: 0.7, roughness: 0.3, emissive: '#7a5410', emissiveIntensity: 0.25 });
    [[-0.45, 0], [-0.3, 0.12], [0.55, 0.05]].forEach(([x, dz], k) => { for (let i = 0; i < 4 + k * 2; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.035, 16), coinM); c.position.set(x, 0.85 + i * 0.038, -0.02 + dz); g.add(c); } });
  }
  return g;
}
function port() {
  const g = new THREE.Group();
  const pier = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.7), std('#8a5a32', { roughness: 0.8 })); pier.position.set(0.3, 0.08, 0.7); g.add(pier);
  for (let i = 0; i < 6; i++) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 6), std('#5b3a20')); post.position.set(-0.8 + i * 0.44, 0.05, 1.02); g.add(post); }
  const wh = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 0.8), std('#e9dcc4', { roughness: 0.8 })); wh.position.set(-0.5, 0.4, -0.15); g.add(wh);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.62, 0.55, 4, 1), std('#B34A32', { roughness: 0.7 })); roof.rotation.y = Math.PI / 4; roof.scale.set(1.3, 1, 0.95); roof.position.set(-0.5, 1.07, -0.15); g.add(roof);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.5, 10), std('#d8c7a6')); tower.position.set(0.75, 0.75, -0.2); g.add(tower);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.4, 10), std('#B34A32')); cap.position.set(0.75, 1.7, -0.2); g.add(cap);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.8, 6), std('#3b2416')); pole.position.set(0.75, 2.2, -0.2); g.add(pole);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.33), new THREE.MeshBasicMaterial({ map: flagTex('voc'), side: THREE.DoubleSide })); fl.position.set(1.0, 2.45, -0.2); g.add(fl);
  [[0.2, 0.3, 0.2], [0.5, 0.3, 0.45], [0.3, 0.55, 0.3]].forEach(([x, y, z]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.26), std('#b0773f')); b.position.set(x - 0.2, y - 0.05, z + 0.3); g.add(b); });
  return g;
}
const symTex = (kind) => canvasTex(128, 128, (c, w) => {
  if (kind === 'angry') { c.strokeStyle = '#E0322E'; c.lineWidth = 13; c.lineCap = 'round'; [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([dx, dy]) => { c.beginPath(); const cx = w / 2 + dx * 30, cy = w / 2 + dy * 30; c.arc(cx + dx * 8 + dy * 8, cy + dy * 8 - dx * 8, 22, Math.atan2(-dy, -dx) - 0.9, Math.atan2(-dy, -dx) + 0.9); c.stroke(); }); return; }
  if (kind === 'coin') { const g = c.createRadialGradient(w * 0.4, w * 0.35, 6, w / 2, w / 2, w / 2); g.addColorStop(0, '#FFE28A'); g.addColorStop(1, '#C8922E'); c.fillStyle = g; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 4, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 18, 0, 7); c.stroke(); c.fillStyle = '#8a5a12'; c.font = '800 64px "Open Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ƒ', w / 2, w / 2 + 4); return; }
  if (kind === 'smoke') { const g = c.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(250,248,240,.95)'); g.addColorStop(0.6, 'rgba(220,215,205,.6)'); g.addColorStop(1, 'rgba(220,215,205,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); return; }
  if (kind === 'flash') { const g = c.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,250,210,1)'); g.addColorStop(0.35, 'rgba(255,170,60,.9)'); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); }
});

export function makeGlobe() {
  const set = makeSet('globe', { fov: 30, hemi: 1.15, key: 1.7, keyPos: [-4, 6, 9], rim: 0.5, S: { az: 0, el: 0, dist: 3.4, drift: 0.6 }, dragK: 0.6 });
  const S = set.S;
  Object.assign(S, { lon: 5, lat: 40, r1: 0, r2: 0, ship: 0, shipU: 0, shipR: 0, spin: 0, voc: 0, ports: 0, fleet: 0, war: 0, pirates: 0, sailors: 0, mood: 0, sail: 0, spices: 0, market: 0, cargo: 0 });
  const g = new THREE.Group(); set.scene.add(g); set.globeG = g;
  const tex = canvasTex(4096, 2048, (c, W, H) => paintBase(c, W, H));
  tex.anisotropy = 8;
  g.add(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, metalness: 0 })));
  // parches de detalle
  const patches = Object.values(REGIONS).map((R) => {
    const t = canvasTex(R.w, R.h, (c, W, H) => paintPatch(c, W, H, R)); t.anisotropy = 8;
    const geo = new THREE.SphereGeometry(1.0008, 64, 40, Math.PI + R.lon[0] * D2R, (R.lon[1] - R.lon[0]) * D2R, (90 - R.lat[1]) * D2R, (R.lat[1] - R.lat[0]) * D2R);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.85, depthWrite: false, opacity: 0 }));
    m.renderOrder = 1; g.add(m); return m;
  });
  // halo suave
  const atm = new THREE.Mesh(new THREE.SphereGeometry(1.1, 64, 48), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.62 - dot(vN, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(0.72, 0.9, 1.0, 1.0) * i * 1.2; }',
  }));
  set.scene.add(atm);

  // resaltes
  const hl = {};
  Object.entries(HILITE).forEach(([k, [kind, name]]) => { const m = hiliteMesh(kind, name); if (m) { g.add(m); hl[k] = m; } S['hl_' + k] = 0; });

  // pines + pulso
  const pins = {};
  const pinGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.09, 6); pinGeo.translate(0, 0.045, 0);
  const headGeo = new THREE.SphereGeometry(0.018, 16, 12);
  const ringGeo = new THREE.RingGeometry(0.78, 1, 48); ringGeo.rotateX(-Math.PI / 2);
  Object.entries(PLACES).forEach(([k, [la, lo]]) => {
    const p = new THREE.Group(); const pos = ll(la, lo, 1);
    p.position.copy(pos); p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
    p.add(new THREE.Mesh(pinGeo, std('#0B2C7E')));
    const hd = new THREE.Mesh(headGeo, phys('#F2C35B', { metalness: 0.5, roughness: 0.3, emissive: '#D9A441', emissiveIntensity: 0.45 })); hd.position.y = 0.09; p.add(hd);
    const rings = [0, 1].map(() => { const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, toneMapped: false })); r.position.y = 0.002; p.add(r); return r; });
    p.userData.rings = rings;
    p.scale.setScalar(0.001); g.add(p); pins[k] = p; S['pin_' + k] = 0;
  });
  set.pins = pins;

  // rutas VOC
  const way = [[52.37, 4.9], [50, -3], [38, -17], [16, -26], [-6, -24], [-26, -6], [-37, 18], [-39, 48], [-31, 78], [-14, 100], [-6.2, 106.8], [-5, 119], [-4.53, 129.9]];
  const mk = (pts, lift) => new THREE.CatmullRomCurve3(pts.map(([a, b], i) => ll(a, b, 1.012 + Math.sin((i / (pts.length - 1)) * Math.PI) * lift)), false, 'centripetal');
  const c1 = mk(way, 0.03), c2 = mk(way.slice().reverse().map(([a, b]) => [a - 3.5, b]), 0.05);
  const m1 = routeMat('#D9A441'), m2 = routeMat('#24C5CB', 1);
  const t1 = new THREE.Mesh(new THREE.TubeGeometry(c1, 400, 0.0055, 8), m1), t2 = new THREE.Mesh(new THREE.TubeGeometry(c2, 400, 0.0055, 8), m2);
  t1.renderOrder = t2.renderOrder = 3; g.add(t1, t2);
  const sh = ship(); sh.scale.setScalar(0.045); g.add(sh); sh.visible = false;
  set.routes = { c1, c2 };

  // ---- figuras «pop-up» del viaje (de pie hacia la cámara, como un libro desplegable) ----
  const pop = new THREE.Group(); set.scene.add(pop);
  const items = [];
  const addPop = (obj, lat, lon, size, param, o = {}) => { obj.userData.base = size; const it = { obj, lat, lon, size, param, lean: o.lean ?? 0.82, yaw: o.yaw || 0, bob: o.bob || 0, i: items.length }; pop.add(obj); items.push(it); return it; };
  const PORTS = [['Ámsterdam', 52.6, 4.75], ['Cabo de Buena Esperanza', -33.9, 18.4], ['Batavia', -6.1, 106.8]];
  const portItems = PORTS.map(([n, la, lo], i) => addPop(port(), la, lo, 0.034, 'ports', { yaw: i === 0 ? -0.5 : 0.3 }));
  const fleet = [[-12, 62], [-24, 30], [8, -27], [-36, 74]].map(([la, lo], i) => addPop(ship(), la, lo, 0.03, 'fleet', { bob: 1, yaw: i % 2 ? 0.4 : -0.3 }));
  const warA = addPop(ship(), -2.5, 88.5, 0.032, 'war', { bob: 1, yaw: 0.1 }), warB = addPop(ship('rival'), -1.8, 93.5, 0.032, 'war', { bob: 1, yaw: Math.PI - 0.1 });
  const pirate = addPop(ship('pirate'), -16, 54, 0.034, 'pirates', { bob: 1, yaw: 0.3 });
  // especias: el puesto en las islas (ida) y la venta en Ámsterdam (regreso)
  const spiceIt = addPop(spiceStall(), -3.3, 127.6, 0.034, 'spices', { yaw: 0.25 });
  const marketIt = addPop(spiceStall({ sell: true }), 51.7, 6.4, 0.03, 'market', { yaw: -0.35 });
  // humo y fogonazos de cañón
  const smokeM = new THREE.SpriteMaterial({ map: symTex('smoke'), transparent: true, depthWrite: false }), flashM = new THREE.SpriteMaterial({ map: symTex('flash'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const puffs = [...Array(8).keys()].map((i) => { const s = new THREE.Sprite(i % 4 === 0 ? flashM : smokeM); pop.add(s); return s; });
  // marineros VALU (Ámsterdam)
  const angryM = new THREE.SpriteMaterial({ map: symTex('angry'), transparent: true, depthWrite: false }), coinM = new THREE.SpriteMaterial({ map: symTex('coin'), transparent: true, depthWrite: false });
  const capCols = ['#B33A2E', '#1F4D73', '#2E6B4F', '#B33A2E', '#C8952F'];
  const sailors = [[51.9, 1.6], [50.7, 3.6], [52.3, 5.4], [50.6, 7.2], [51.9, 9.0]].map(([la, lo], i) => {
    const P = miniValu({ outfit: 'sailor', capColor: capCols[i], scarf: i % 2 ? '#f1e6d2' : '#C8452E', seg: 26 });
    const it = addPop(P.root, la, lo, 0.016, 'sailors', { lean: 0.9, yaw: (i - 2) * 0.18 }); it.P = P;
    it.angry = new THREE.Sprite(angryM); pop.add(it.angry);
    it.coin = new THREE.Sprite(coinM); pop.add(it.coin);
    return it;
  });
  const vocLbl = (html, getPos, p, o) => addLabel(set, html, getPos, p, 'light', o);
  const topOf = (it, k = 1.1) => () => it.obj.localToWorld(new THREE.Vector3(0, k * (it.P ? 5.6 : 2.4), 0));
  vocLbl('Puertos', topOf(portItems[1], 1.05), 'l_ports');
  vocLbl('Flotas', topOf(fleet[0], 1.05), 'l_fleet');
  vocLbl('Guerras', () => warA.obj.localToWorld(new THREE.Vector3(1.8, 2.5, 0)), 'l_war');
  vocLbl('Piratas', topOf(pirate, 1.05), 'l_pirates');
  vocLbl('¿Y nuestra paga?', topOf(sailors[2], 1.25), 'l_angry');
  vocLbl('¡Ya nos pagaron!', topOf(sailors[2], 1.25), 'l_happy');
  vocLbl('Especias en Ámsterdam<small>¡a precio de oro!</small>', topOf(marketIt, 1.05), 'l_market');
  vocLbl('Costales y barriles<small>listos para cargar el barco</small>', () => spiceIt.obj.localToWorld(new THREE.Vector3(0, 0.4, 0)), 'l_spices', { ax: -100, ay: -50, dx: -22 });

  // etiquetas de lugares
  const L = (html, pos, p, cls = 'light', o) => addLabel(set, html, pos, p, cls, o);
  const pinTop = (k) => () => pins[k].localToWorld(new THREE.Vector3(0, 0.12, 0));
  L('Brujas, Bélgica', pinTop('brujas'), 'l_brujas');
  L('1531 · Amberes<small>Bélgica</small>', pinTop('amberes'), 'l_amberes');
  L('1602 · Ámsterdam<small>Países Bajos</small>', pinTop('amsterdam'), 'l_amsterdam');
  L('1771 · Viena<small>Austria</small>', pinTop('viena'), 'l_viena');
  L('1790 · Filadelfia<small>Pensilvania, EUA</small>', pinTop('filadelfia'), 'l_filadelfia');
  L('Ámsterdam', pinTop('amsterdam'), 'l_ams2');
  L('Islas de las especias<small>pimienta · clavo · nuez moscada · canela</small>', pinTop('banda'), 'l_banda', 'light', { ax: 0, ay: -50, dx: 18 });
  L('3 meses de ida', () => g.localToWorld(c1.getPointAt(0.42).clone().multiplyScalar(1.04)), 'l_ida');
  L('3 meses de regreso', () => g.localToWorld(c2.getPointAt(0.55).clone().multiplyScalar(1.04)), 'l_vuelta', 'light', { dy: 46, ay: 0 });

  const up = new THREE.Vector3(), wp = new THREE.Vector3(), n = new THREE.Vector3(), camUp = new THREE.Vector3(), toCam = new THREE.Vector3(), fw = new THREE.Vector3(), xx = new THREE.Vector3(), M4 = new THREE.Matrix4();
  set.update = (time) => {
    g.rotation.set(S.lat * D2R, -Math.PI / 2 - S.lon * D2R, 0, 'XYZ');
    g.updateMatrixWorld(true);
    const near = clamp((S.dist - 1) / 3.4, 0.09, 1.05); // tamaño de pines constante en pantalla
    const det = 1 - smooth(2.3, 3.4, S.dist); // los parches aparecen al acercarse
    patches.forEach((m) => { m.material.opacity = det; m.visible = det > 0.01; });
    Object.entries(pins).forEach(([k, p]) => {
      const v = clamp(S['pin_' + k]); p.visible = v > 0.001;
      p.scale.setScalar(Math.max(0.001, (v < 1 ? v * (1 + Math.sin(v * Math.PI) * 0.4) : 1) * near));
      const h = clamp(S['hl_' + k] ?? 0);
      p.userData.rings.forEach((r, j) => { const ph = (time * 0.7 + j * 0.5) % 1; r.visible = h > 0.01; r.scale.setScalar(0.02 + ph * 0.09); r.material.opacity = h * (1 - ph) * 0.9; });
    });
    Object.entries(hl).forEach(([k, m]) => { const h = clamp(S['hl_' + k]); m.visible = h > 0.01; m.material.opacity = h * (0.78 + 0.22 * Math.sin(time * 2.4)); });
    m1.uniforms.uP.value = S.r1; m2.uniforms.uP.value = S.r2; m1.uniforms.uT.value = m2.uniforms.uT.value = time;
    t1.visible = S.r1 > 0.001; t2.visible = S.r2 > 0.001;
    sh.visible = S.ship > 0.01;
    if (sh.visible) {
      const c = S.shipR > 0.5 ? c2 : c1, u = clamp(S.shipU, 0.001, 0.999);
      const p = c.getPointAt(u), tg = c.getTangentAt(u);
      up.copy(p).normalize();
      sh.position.copy(p).addScaledVector(up, 0.004 + Math.sin(time * 3) * 0.0015);
      sh.up.copy(up); sh.lookAt(sh.position.clone().add(tg)); sh.rotateY(-Math.PI / 2);
      sh.scale.setScalar(0.045 * clamp(S.ship) * Math.max(0.6, near));
      const cg = sh.userData.cargo, cv = clamp(S.cargo); cg.visible = cv > 0.01; cg.scale.setScalar(Math.max(0.001, cv < 1 ? cv * (1 + Math.sin(cv * Math.PI) * 0.3) : 1));
    }
    // figuras pop-up
    set.camera.updateMatrixWorld(); camUp.set(0, 1, 0).applyQuaternion(set.camera.quaternion);
    const fsz = clamp((S.dist - 1) / 1.6, 0.55, 1.9);
    const happy = S.mood;
    for (const it of items) {
      const v = clamp(S[it.param] ?? 0) * clamp(S.voc);
      wp.copy(ll(it.lat, it.lon, 1)).applyMatrix4(g.matrixWorld); n.copy(wp).sub(g.position).normalize();
      toCam.copy(set.camera.position).sub(wp).normalize();
      const facing = n.dot(toCam);
      it.obj.visible = v > 0.01 && facing > 0.12;
      if (!it.obj.visible) { if (it.angry) { it.angry.visible = false; it.coin.visible = false; } continue; }
      up.copy(n).multiplyScalar(1 - it.lean).addScaledVector(camUp, it.lean).normalize();
      fw.copy(toCam).addScaledVector(up, -toCam.dot(up)).normalize();
      fw.applyAxisAngle(up, it.yaw);
      xx.crossVectors(up, fw).normalize();
      M4.makeBasis(xx, up, fw); it.obj.quaternion.setFromRotationMatrix(M4);
      const s = it.size * fsz * Math.max(0.001, v < 1 ? v * (1 + Math.sin(v * Math.PI) * 0.3) : 1);
      it.obj.scale.setScalar(s);
      it.obj.position.copy(wp).addScaledVector(n, 0.002);
      if (it.bob) { it.obj.position.addScaledVector(up, Math.sin(time * 2 + it.i) * s * 0.06); it.obj.rotateZ(Math.sin(time * 1.6 + it.i) * 0.06); }
      if (it.P) {
        // marineros: enojados (mood 0) → felices (mood 1)
        const P = it.P, ph = time * (happy > 0.5 ? 7 : 12) + it.i * 1.3;
        const jump = happy * Math.abs(Math.sin(ph * 0.55)) * s * 1.4;
        it.obj.position.addScaledVector(up, jump);
        const ang = 1 - happy;
        P.armR.rotation.z = ang * (2.2 + Math.sin(ph) * 0.35) + happy * (2.7 + Math.sin(ph * 0.55) * 0.2);
        P.armL.rotation.z = -(ang * (2.2 + Math.sin(ph + 1.1) * 0.35) + happy * (2.7 + Math.sin(ph * 0.55 + 0.4) * 0.2));
        P.inner.rotation.z = Math.sin(ph * 2.3) * 0.05 * ang;
        P.headPivot.rotation.x = ang * 0.12 - happy * 0.15;
        const top = it.obj.localToWorld(new THREE.Vector3(0, 7.1, 0));
        it.angry.visible = ang > 0.05; it.angry.position.copy(top); it.angry.scale.setScalar(s * 2.6 * ang * (0.9 + 0.15 * Math.sin(time * 9 + it.i)));
        it.angry.material.opacity = ang;
        it.coin.visible = happy > 0.05; it.coin.position.copy(top).addScaledVector(up, s * (0.5 + Math.abs(Math.sin(ph * 0.55)) * 0.8)); it.coin.scale.setScalar(s * 2.2 * happy);
      }
    }
    // cañonazos (ciclo continuo)
    const war = clamp(S.war) * clamp(S.voc) * (1 - happy) * (warA.obj.visible ? 1 : 0);
    puffs.forEach((p, i) => {
      const src = i < 4 ? warA : warB, ph = (time * 0.8 + i * 0.27) % 1, flash = i % 4 === 0;
      p.visible = war > 0.01;
      if (!p.visible) return;
      const s = src.size * fsz;
      p.position.copy(src.obj.position).addScaledVector(up.set(0, 1, 0).applyQuaternion(src.obj.quaternion), s * (0.7 + ph * 0.6)).addScaledVector(fw.set(0, 0, 1).applyQuaternion(src.obj.quaternion), s * (i < 4 ? 1 : -1) * (0.9 + ph * 0.8));
      p.scale.setScalar(s * (flash ? 1.6 * (1 - ph) : 0.9 + ph * 1.6));
      p.material.opacity = war * (flash ? (ph < 0.3 ? 1 : 0) : (1 - ph) * 0.85);
    });
  };
  return set;
}
