// Globo 3D con la ruta de Tonalli: Zamora → Veracruz → Atlántico → Báltico → San Petersburgo.
import * as THREE from 'three';
import { feature } from 'topojson-client';
import topo from './countries-110m.json';
import { C } from './art.js';

const R = 1;
const rad = (d) => (d * Math.PI) / 180;
export const ll = (lon, lat, r = R) => new THREE.Vector3(
  r * Math.cos(rad(lat)) * Math.cos(rad(lon)), r * Math.sin(rad(lat)), -r * Math.cos(rad(lat)) * Math.sin(rad(lon)));

// puntos intermedios por círculo máximo
function leg(pts, r = 1.006, per = 24) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = ll(...pts[i], 1), b = ll(...pts[i + 1], 1);
    const ang = a.angleTo(b);
    for (let k = 0; k < per; k++) {
      const q = new THREE.Quaternion().setFromUnitVectors(a, b.clone().normalize());
      const s = k / per;
      const v = a.clone().applyQuaternion(new THREE.Quaternion().identity().slerp(q, s)).normalize();
      out.push(v.multiplyScalar(r + Math.sin(Math.PI * s) * ang * 0.006));
    }
  }
  out.push(ll(...pts[pts.length - 1], r));
  return out;
}

export const PLACES = {
  zamora: { name: 'Zamora, Mich.', lonlat: [-102.28, 19.99] },
  veracruz: { name: 'Puerto de Veracruz', lonlat: [-96.13, 19.19] },
  spb: { name: 'San Petersburgo', lonlat: [30.3, 59.93] },
  chiapas: { name: 'Soconusco, Chis.', lonlat: [-92.25, 15.0] },
};
const LAND_PTS = [PLACES.zamora.lonlat, [-99.5, 19.9], [-97.6, 19.5], PLACES.veracruz.lonlat];
const SEA_PTS = [PLACES.veracruz.lonlat, [-91, 21.6], [-86, 22.3], [-81.4, 24.3], [-78, 27.5], [-65, 36], [-40, 45], [-18, 49], [-4, 50], [3.4, 52.1],
  [6.5, 55], [9.5, 57.9], [11.3, 57.4], [12.6, 55.7], [14.5, 55.2], [19, 57.4], [21.5, 58.9], [26, 59.9], PLACES.spb.lonlat];

function drawTexture() {
  const W = 4096, H = 2048;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const sea = g.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, '#3A1F1A'); sea.addColorStop(.5, '#4A1D1E'); sea.addColorStop(1, '#2A1411');
  g.fillStyle = sea; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,230,200,.07)'; g.lineWidth = 1.5;
  for (let lon = -180; lon <= 180; lon += 15) { const x = (lon + 180) / 360 * W; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let lat = -90; lat <= 90; lat += 15) { const y = (90 - lat) / 180 * H; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const fx = (lon) => (lon + 180) / 360 * W, fy = (lat) => (90 - lat) / 180 * H;
  const feats = feature(topo, topo.objects.countries).features;
  for (const f of feats) {
    const id = +f.id;
    const fill = id === 484 ? C.ambar : id === 643 ? C.fresa : '#F3E3CB';
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    g.beginPath();
    for (const poly of polys) for (const ring of poly) {
      ring.forEach(([lon, lat], i) => (i ? g.lineTo(fx(lon), fy(lat)) : g.moveTo(fx(lon), fy(lat))));
      g.closePath();
    }
    g.fillStyle = fill; g.fill();
    g.strokeStyle = 'rgba(58,31,26,.55)'; g.lineWidth = 1.6; g.stroke();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

export function createGlobe(canvas, labelLayer) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(1920, 1080, false); renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1920 / 1080, 0.01, 100);
  scene.add(new THREE.AmbientLight(0xffffff, 1.6));
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.4); sun.position.set(-3, 2, 4); scene.add(sun);

  const tex = drawTexture();
  const globe = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, metalness: 0, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.42 }));
  scene.add(globe);

  const atmo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.07, 64, 48), new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { c: { value: new THREE.Color(C.ambarClaro) } },
    vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 n; uniform vec3 c; void main(){ float i = pow(0.62 - dot(n, vec3(0.,0.,1.)), 3.2); gl_FragColor = vec4(c, 1.) * clamp(i, 0., 1.) * 1.1; }',
  }));
  scene.add(atmo);

  // polvo de estrellas (determinista)
  const sp = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 700; i++) { const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, r = 5 + rnd() * 6, s = Math.sqrt(1 - u * u); sp.push(r * s * Math.cos(t), r * u, r * s * Math.sin(t)); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffe9c8, size: 0.018, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(stars);

  // rutas
  const mkRoute = (pts, color, glow, radius, segs) => {
    const curve = new THREE.CatmullRomCurve3(leg(pts), false, 'centripetal');
    const geo = new THREE.TubeGeometry(curve, segs, radius, 8, false);
    const glowGeo = new THREE.TubeGeometry(curve, segs, radius * 3.2, 8, false);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color }));
    const gm = new THREE.Mesh(glowGeo, new THREE.MeshBasicMaterial({ color: glow, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(mesh, gm);
    mesh.geometry.setDrawRange(0, 0); gm.geometry.setDrawRange(0, 0);
    return { curve, mesh, gm, segs, ri: 8 * 6 };
  };
  const land = mkRoute(LAND_PTS, C.fresa, C.ambarClaro, 0.0042, 160);
  const sea = mkRoute(SEA_PTS, C.dorado, C.ambarClaro, 0.0042, 900);
  const reveal = (r, p) => { const n = Math.floor(Math.max(0, Math.min(1, p)) * r.segs) * r.ri; r.mesh.geometry.setDrawRange(0, n); r.gm.geometry.setDrawRange(0, n); };

  // barco con contenedores (Tonalli)
  const ship = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.016), new THREE.MeshBasicMaterial({ color: C.cafeOscuro })); ship.add(hull);
  [C.fresa, C.ambar, C.guayaba, C.hoja, C.dorado].forEach((c, i) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.012), new THREE.MeshBasicMaterial({ color: c })); b.position.set(-0.02 + i * 0.01, 0.01, 0); ship.add(b);
  });
  ship.visible = false; scene.add(ship);
  const glowSprite = new THREE.Mesh(new THREE.SphereGeometry(0.012, 16, 12), new THREE.MeshBasicMaterial({ color: C.ambarClaro, transparent: true, opacity: 0.9 }));
  scene.add(glowSprite); glowSprite.visible = false;

  // nodos + etiquetas
  const nodes = {}; const labels = [];
  const addNode = (key, lon, lat, text, cls = '') => {
    const pos = ll(lon, lat, 1.004);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.014, 0.02, 40), new THREE.MeshBasicMaterial({ color: C.ambarClaro, side: THREE.DoubleSide, transparent: true, opacity: 0 }));
    ring.position.copy(pos); ring.lookAt(pos.clone().multiplyScalar(2));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 16, 12), new THREE.MeshBasicMaterial({ color: C.crema, transparent: true, opacity: 0 }));
    dot.position.copy(pos);
    scene.add(ring, dot);
    const el = document.createElement('div'); el.className = 'glabel ' + cls; el.innerHTML = `<b>${text}</b>`; labelLayer.appendChild(el);
    nodes[key] = { ring, dot, el, pos, on: 0 };
    labels.push(nodes[key]);
  };
  addNode('zamora', ...PLACES.zamora.lonlat, 'Zamora, Mich.');
  addNode('veracruz', ...PLACES.veracruz.lonlat, 'Veracruz', 'below');
  addNode('spb', ...PLACES.spb.lonlat, 'San Petersburgo', 'above');

  const G = { a: 0, b: 0, dist: 6, follow: 1, shift: 0, shipOn: 0, nodeZamora: 0, nodeVeracruz: 0, nodeSpb: 0, lonBias: 0, latBias: 0, spin: 0 };
  const wide = ll(-38, 42, 1).normalize();
  const tmp = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);

  function render(time = 0) {
    reveal(land, G.a); reveal(sea, G.b);
    const headLand = land.curve.getPointAt(Math.min(0.999, G.a));
    const headSea = sea.curve.getPointAt(Math.max(0.001, Math.min(0.999, G.b)));
    const onSea = G.b > 0.001;
    const head = onSea ? headSea : headLand;
    glowSprite.position.copy(head); glowSprite.visible = G.a > 0.001 && !G.shipOn;
    ship.visible = G.shipOn > 0.01 && onSea;
    if (ship.visible) {
      const p = headSea.clone(), tg = sea.curve.getTangentAt(Math.min(0.999, G.b)).normalize(), n = p.clone().normalize();
      ship.position.copy(p.clone().add(n.clone().multiplyScalar(0.006)));
      const x = tg, z = new THREE.Vector3().crossVectors(x, n).normalize(), y = new THREE.Vector3().crossVectors(z, x).normalize();
      ship.setRotationFromMatrix(new THREE.Matrix4().makeBasis(x, y, z)); ship.scale.setScalar(G.shipOn);
    }
    nodes.zamora.on = G.nodeZamora; nodes.veracruz.on = G.nodeVeracruz; nodes.spb.on = G.nodeSpb;
    for (const n of labels) {
      const pulse = 1 + 0.35 * Math.sin(time * 3.2);
      n.ring.material.opacity = n.on * 0.9; n.ring.scale.setScalar(pulse * (0.8 + 0.2 * n.on));
      n.dot.material.opacity = n.on;
    }
    const focus = tmp.copy(wide).lerp(head.clone().normalize(), G.follow).normalize();
    focus.applyAxisAngle(up, rad(G.lonBias) + Math.sin(time * 0.35) * 0.012);
    cam.position.copy(focus).multiplyScalar(G.dist);
    cam.up.copy(up); cam.lookAt(0, 0, 0);
    cam.setViewOffset(1920, 1080, -G.shift, 0, 1920, 1080);
    cam.updateMatrixWorld();
    stars.rotation.y = time * 0.01;
    renderer.render(scene, cam);
    // etiquetas HTML proyectadas (nítidas)
    const camDir = cam.position.clone().normalize();
    for (const n of labels) {
      const v = n.pos.clone().project(cam);
      const facing = n.pos.clone().normalize().dot(camDir);
      const show = n.on > 0.02 && facing > 0.12;
      n.el.style.opacity = show ? n.on : 0;
      n.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * 1920}px, ${(-v.y * 0.5 + 0.5) * 1080}px) translate(-50%, -50%)`;
    }
  }
  return { G, render, canvas, setPixelRatio: (r) => { renderer.setPixelRatio(r); renderer.setSize(1920, 1080, false); } };
}
