// Set «globe»: globo estilo mapa antiguo (ladrillo sobre pergamino), pines, rutas de la VOC con barco.
import { THREE, makeSet, canvasTex, addLabel, clamp, D2R, phys, std } from './kit.js';
import { feature } from 'topojson-client';
import world50 from 'world-atlas/countries-50m.json';

export const ll = (lat, lon, r = 1) => { const a = lat * D2R, b = lon * D2R; return new THREE.Vector3(r * Math.cos(a) * Math.cos(b), r * Math.sin(a), -r * Math.cos(a) * Math.sin(b)); };

export const PLACES = {
  brujas: [51.21, 3.22], amberes: [51.22, 4.4], amsterdam: [52.37, 4.9], viena: [48.21, 16.37], filadelfia: [39.95, -75.17],
  batavia: [-6.2, 106.8], banda: [-4.53, 129.9],
};

function paintMap(c, W, H) {
  // mar pergamino + retícula
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#E9DAC2'); g.addColorStop(0.5, '#F1E5D1'); g.addColorStop(1, '#E6D4B8');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(142,63,63,.16)'; c.lineWidth = 2;
  for (let lon = -180; lon <= 180; lon += 15) { const x = ((lon + 180) / 360) * W; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let lat = -75; lat <= 75; lat += 15) { const y = ((90 - lat) / 180) * H; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const fc = feature(world50, world50.objects.countries);
  const X = (lon) => ((lon + 180) / 360) * W, Y = (lat) => ((90 - lat) / 180) * H;
  const drawRing = (ring, off) => {
    let prev = null;
    ring.forEach(([lon, lat], i) => {
      if (prev !== null) { while (lon - prev > 180) lon -= 360; while (prev - lon > 180) lon += 360; }
      prev = lon;
      const x = X(lon) + off, y = Y(lat);
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    });
    c.closePath();
  };
  const paths = (f, off) => {
    const geo = f.geometry; if (!geo) return;
    const polys = geo.type === 'Polygon' ? [geo.coordinates] : geo.coordinates;
    polys.forEach((poly) => poly.forEach((ring) => drawRing(ring, off)));
  };
  for (const off of [-W, 0, W]) {
    c.beginPath(); fc.features.forEach((f) => paths(f, off));
    c.fillStyle = '#8E3F3F'; c.fill('evenodd');
  }
  c.strokeStyle = 'rgba(246,230,208,.55)'; c.lineWidth = 1.6;
  for (const off of [-W, 0, W]) { c.beginPath(); fc.features.forEach((f) => paths(f, off)); c.stroke(); }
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

function ship() {
  const g = new THREE.Group();
  const hullS = new THREE.Shape(); hullS.moveTo(-1, 0.25); hullS.lineTo(1.15, 0.3); hullS.quadraticCurveTo(0.9, -0.3, 0.4, -0.35); hullS.lineTo(-0.7, -0.35); hullS.quadraticCurveTo(-1, -0.2, -1, 0.25);
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(hullS, { depth: 0.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), std('#6b3d22', { roughness: 0.7 }));
  hull.position.z = -0.25; g.add(hull);
  const sailM = new THREE.MeshStandardMaterial({ color: '#fbf6ea', roughness: 0.8, side: THREE.DoubleSide });
  [-0.45, 0.15, 0.7].forEach((x, i) => {
    const h = i === 1 ? 1.6 : 1.25;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, h, 8), std('#3b2416')); mast.position.set(x, 0.3 + h / 2, 0); g.add(mast);
    const sg = new THREE.PlaneGeometry(0.62, h * 0.55, 6, 4); const p = sg.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.cos(p.getY(k) * 2) * 0.08 + Math.cos(p.getX(k) * 4) * 0.04); sg.computeVertexNormals();
    const s = new THREE.Mesh(sg, sailM); s.rotation.y = Math.PI / 2; s.position.set(x + 0.02, 0.45 + h * 0.5, 0); g.add(s);
  });
  const flag = canvasTex(60, 40, (c) => { ['#AE1C28', '#ffffff', '#21468B'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, (i * 40) / 3, 60, 40 / 3 + 1); }); });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.26), new THREE.MeshBasicMaterial({ map: flag, side: THREE.DoubleSide })); fl.position.set(0.35, 2.05, 0); fl.rotation.y = Math.PI / 2; g.add(fl);
  return g;
}

export function makeGlobe() {
  const set = makeSet('globe', { fov: 30, hemi: 1.25, key: 1.6, keyPos: [-4, 6, 9], rim: 0.6, S: { az: 0, el: 0, dist: 3.4, drift: 0.6 }, dragK: 0.6 });
  const S = set.S;
  Object.assign(S, { lon: 5, lat: 40, r1: 0, r2: 0, ship: 0, shipU: 0, shipR: 0, spin: 0 });
  const g = new THREE.Group(); set.scene.add(g); set.globeG = g;
  const tex = canvasTex(4096, 2048, (c, W, H) => paintMap(c, W, H));
  tex.anisotropy = 8;
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0 }));
  g.add(sphere);
  // halo cálido
  const atm = new THREE.Mesh(new THREE.SphereGeometry(1.1, 64, 48), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.62 - dot(vN, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(1.0, 0.82, 0.6, 1.0) * i * 1.4; }',
  }));
  set.scene.add(atm);

  // pines
  const pins = {};
  const pinGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.09, 6); pinGeo.translate(0, 0.045, 0);
  const headGeo = new THREE.SphereGeometry(0.018, 16, 12);
  Object.entries(PLACES).forEach(([k, [la, lo]]) => {
    const p = new THREE.Group(); const pos = ll(la, lo, 1);
    p.position.copy(pos); p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
    p.add(new THREE.Mesh(pinGeo, std('#3a2a22')));
    const hd = new THREE.Mesh(headGeo, phys('#D9A441', { metalness: 0.6, roughness: 0.3, emissive: '#8a5a10', emissiveIntensity: 0.3 })); hd.position.y = 0.09; p.add(hd);
    p.scale.setScalar(0.001); g.add(p); pins[k] = p; S['pin_' + k] = 0;
  });
  set.pins = pins;

  // rutas VOC
  const way = [[52.37, 4.9], [50, -3], [38, -17], [16, -26], [-6, -24], [-26, -6], [-37, 18], [-39, 48], [-31, 78], [-14, 100], [-6.2, 106.8], [-5, 119], [-4.53, 129.9]];
  const mk = (pts, lift) => new THREE.CatmullRomCurve3(pts.map(([a, b], i) => ll(a, b, 1.012 + Math.sin((i / (pts.length - 1)) * Math.PI) * lift)), false, 'centripetal');
  const c1 = mk(way, 0.03), c2 = mk(way.slice().reverse().map(([a, b]) => [a - 3.5, b]), 0.05);
  const m1 = routeMat('#D9A441'), m2 = routeMat('#1A84C4', 1);
  const t1 = new THREE.Mesh(new THREE.TubeGeometry(c1, 400, 0.0055, 8), m1), t2 = new THREE.Mesh(new THREE.TubeGeometry(c2, 400, 0.0055, 8), m2);
  t1.renderOrder = t2.renderOrder = 3; g.add(t1, t2);
  const sh = ship(); sh.scale.setScalar(0.045); g.add(sh); sh.visible = false;
  set.routes = { c1, c2 };

  // etiquetas
  const L = (html, pos, p, cls = 'light', o) => addLabel(set, html, pos, p, cls, o);
  const pinTop = (k) => () => pins[k].localToWorld(new THREE.Vector3(0, 0.11, 0));
  L('Brujas, Bélgica', pinTop('brujas'), 'l_brujas');
  L('1531 · Amberes', pinTop('amberes'), 'l_amberes', 'light', { dx: -18, ax: -100, ay: -20 });
  L('1602 · Ámsterdam', pinTop('amsterdam'), 'l_amsterdam', 'light', { dx: 18, ax: 0, ay: -100 });
  L('1771 · Viena', pinTop('viena'), 'l_viena');
  L('1790 · Filadelfia', pinTop('filadelfia'), 'l_filadelfia');
  L('Ámsterdam', pinTop('amsterdam'), 'l_ams2');
  L('Islas de las especias<small>pimienta · nuez moscada · clavo</small>', pinTop('banda'), 'l_banda', 'light', { ax: -100, ay: -50, dx: -16 });
  L('3 meses de ida', () => g.localToWorld(c1.getPointAt(0.42).clone().multiplyScalar(1.04)), 'l_ida');
  L('3 meses de regreso', () => g.localToWorld(c2.getPointAt(0.55).clone().multiplyScalar(1.04)), 'l_vuelta', 'light', { dy: 46, ay: 0 });

  const up = new THREE.Vector3();
  set.update = (time) => {
    g.rotation.set(S.lat * D2R, -Math.PI / 2 - S.lon * D2R, 0, 'XYZ');
    Object.entries(pins).forEach(([k, p]) => { const v = clamp(S['pin_' + k]); p.visible = v > 0.001; p.scale.setScalar(Math.max(0.001, v < 1 ? v * (1 + Math.sin(v * Math.PI) * 0.4) : 1)); });
    m1.uniforms.uP.value = S.r1; m2.uniforms.uP.value = S.r2; m1.uniforms.uT.value = m2.uniforms.uT.value = time;
    t1.visible = S.r1 > 0.001; t2.visible = S.r2 > 0.001;
    sh.visible = S.ship > 0.01;
    if (sh.visible) {
      const c = S.shipR > 0.5 ? c2 : c1, u = clamp(S.shipU, 0.001, 0.999);
      const p = c.getPointAt(u), tg = c.getTangentAt(u);
      up.copy(p).normalize();
      sh.position.copy(p).addScaledVector(up, 0.004 + Math.sin(time * 3) * 0.0015);
      sh.up.copy(up); sh.lookAt(sh.position.clone().add(tg)); sh.rotateY(-Math.PI / 2);
      sh.scale.setScalar(0.045 * clamp(S.ship));
    }
  };
  return set;
}
