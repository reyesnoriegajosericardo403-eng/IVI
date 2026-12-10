// Set «props»: mesa de objetos protagonistas (peldaños M1-M7, moneda, escudo, cofre VOC, puntos, pastel, sello, trío).
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, shadowBlob, gold, std, phys, prng, clamp, smooth, back, easeInOut, D2R, addLabel } from './kit.js';

const vis = (g, v, pop = true) => { g.visible = v > 0.001; if (g.visible) g.scale.setScalar(pop ? Math.max(0.001, back(v)) * (g.userData.s || 1) : (g.userData.s || 1)); };

// Escudo de armas (heater) con banda y tres bolsas
export function heaterShape(w = 2, h = 2.4) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, h / 2); s.lineTo(w / 2, h / 2); s.lineTo(w / 2, 0.05 * h);
  s.quadraticCurveTo(w / 2, -h * 0.32, 0, -h / 2); s.quadraticCurveTo(-w / 2, -h * 0.32, -w / 2, 0.05 * h); s.closePath();
  return s;
}
export function pouch(color = '#C8452E', tie = '#D9A441') {
  const g = new THREE.Group();
  const pts = [[0, 0], [0.18, 0.02], [0.3, 0.14], [0.33, 0.3], [0.27, 0.46], [0.14, 0.56], [0.1, 0.6], [0.16, 0.7], [0.12, 0.76], [0, 0.78]].map(([x, y]) => new THREE.Vector2(x, y));
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), phys(color, { roughness: 0.55, sheen: 0.4 }));
  g.add(m);
  const t = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.025, 8, 24), new THREE.MeshStandardMaterial({ color: tie, metalness: 0.8, roughness: 0.35 })); t.rotation.x = Math.PI / 2; t.position.y = 0.6; g.add(t);
  return g;
}
export function buildShield() {
  const g = new THREE.Group();
  const face = canvasTex(512, 620, (c, w, h) => {
    c.fillStyle = '#E8B935'; c.fillRect(0, 0, w, h);
    const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(120,60,0,.18)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.save(); c.translate(w / 2, h * 0.42); c.rotate(Math.atan2(h, w) * 0.92); c.fillStyle = '#B8322A'; c.fillRect(-w, -78, w * 2, 156); c.restore();
  });
  const geo = new THREE.ExtrudeGeometry(heaterShape(2, 2.4), { depth: 0.18, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.07, bevelSegments: 4, curveSegments: 24 });
  geo.computeBoundingBox();
  // UV planas para la cara
  const uv = geo.attributes.uv, p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 1.07) / 2.14, (p.getY(i) + 1.27) / 2.54);
  const front = new THREE.MeshPhysicalMaterial({ map: face, roughness: 0.42, clearcoat: 0.5 });
  const rim = new THREE.MeshPhysicalMaterial({ color: '#8a6a2a', metalness: 0.9, roughness: 0.35 });
  const mesh = new THREE.Mesh(geo, [front, rim]); mesh.position.z = -0.12; g.add(mesh);
  // borde dorado
  const edgePts = heaterShape(2.08, 2.5).getPoints(60).map((v) => new THREE.Vector3(v.x, v.y, 0.15));
  const edge = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts, true), 120, 0.05, 8, true), gold()); g.add(edge);
  // tres bolsas sobre la banda
  const along = [[-0.55, 0.62], [0, 0.12], [0.55, -0.38]];
  along.forEach(([x, y]) => { const b = pouch(); b.scale.setScalar(0.62); b.position.set(x, y - 0.24, 0.16); g.add(b); });
  return g;
}

function bigCoin() {
  const g = new THREE.Group();
  const face = (neg) => canvasTex(512, 512, (c, w) => {
    const base = neg ? ['#E0457E', '#9c1146'] : ['#F2C35B', '#B9832A'];
    const gr = c.createRadialGradient(w * 0.4, w * 0.35, 10, w / 2, w / 2, w / 2); gr.addColorStop(0, base[0]); gr.addColorStop(1, base[1]);
    c.fillStyle = gr; c.beginPath(); c.arc(w / 2, w / 2, w / 2, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 14; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 40, 0, 7); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.92)'; c.font = `700 ${neg ? 250 : 300}px "Open Sans"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(neg ? '−$' : '$', w / 2, w / 2 + 14);
  });
  const edgeM = new THREE.MeshPhysicalMaterial({ color: '#C8962F', metalness: 1, roughness: 0.32 });
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.22, 64, 1, true), edgeM); cyl.rotation.x = Math.PI / 2; g.add(cyl);
  const fa = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshPhysicalMaterial({ map: face(false), metalness: 0.75, roughness: 0.3, clearcoat: 0.6 })); fa.position.z = 0.111; g.add(fa);
  const fb = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshPhysicalMaterial({ map: face(true), metalness: 0.45, roughness: 0.32, clearcoat: 0.6 })); fb.position.z = -0.111; fb.rotation.y = Math.PI; g.add(fb);
  // canto estriado
  const ridges = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.2, 0.05), edgeM, 90);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2; q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a); m4.compose(new THREE.Vector3(Math.cos(a) * 1.005, Math.sin(a) * 1.005, 0), q, new THREE.Vector3(1, 1, 1)); ridges.setMatrixAt(i, m4.clone().multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2))); }
  g.add(ridges);
  return g;
}

function stairs() {
  const g = new THREE.Group();
  const cols = ['#1E9FB0', '#1A84C4', '#1B6CB8', '#1B5DB0', '#174C9A', '#133F8A', '#0F2F6E'];
  const names = ['Introducción', 'Plataforma', 'Instrumentos', 'Finanzas', 'Análisis', 'Portafolio', 'IA'];
  const steps = [];
  for (let i = 0; i < 7; i++) {
    const hgt = 0.5 + i * 0.42;
    const box = new THREE.Mesh(roundedBox(1.5, hgt, 1.6, 0.08, 3), phys(cols[i], { roughness: 0.38, clearcoat: 0.4 }));
    box.position.set(-4.5 + i * 1.5, hgt / 2, 0); box.castShadow = box.receiveShadow = true;
    const lab = canvasTex(256, 256, (c, w, h) => { c.fillStyle = 'rgba(255,255,255,.95)'; c.font = '700 120px "InValue Titulos", Comfortaa'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('M' + (i + 1), w / 2, h / 2 + 6); });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: lab, transparent: true, toneMapped: false }));
    plate.position.set(0, Math.min(hgt / 2 - 0.5, 0.1), 0.81); if (hgt < 1.1) plate.position.y = 0; box.add(plate);
    const s = new THREE.Group(); s.add(box); g.add(s);
    steps.push({ s, box, hgt, name: names[i] });
  }
  const top = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), new THREE.MeshStandardMaterial({ color: '#F2C35B', emissive: '#D9A441', emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.3 }));
  top.position.set(-4.5 + 6 * 1.5, 0.5 + 6 * 0.42 + 0.6, 0); g.add(top);
  g.userData = { steps, top };
  return g;
}

function chest() {
  const g = new THREE.Group();
  const wood = phys('#6b3d22', { roughness: 0.7 });
  const body = new THREE.Mesh(roundedBox(2.4, 1.3, 1.5, 0.08), wood); body.position.y = 0.65; g.add(body);
  const lid = new THREE.Group(); lid.position.set(0, 1.3, -0.75); g.add(lid);
  const lidM = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.4, 32, 1, false, 0, Math.PI), wood); lidM.rotation.z = Math.PI / 2; lidM.position.z = 0.75; lid.add(lidM);
  const gm = gold();
  [-0.9, 0.9].forEach((x) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.34, 1.54), gm); b.position.set(x, 0.65, 0); g.add(b); });
  const plate = canvasTex(512, 200, (c, w, h) => { c.fillStyle = '#D9A441'; roundRectPath(c, 6, 6, w - 12, h - 12, 26); c.fill(); c.fillStyle = '#3a2112'; c.font = '700 130px "Open Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('VOC', w / 2, h / 2 + 8); });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.43), new THREE.MeshStandardMaterial({ map: plate, metalness: 0.5, roughness: 0.4 })); pl.position.set(0, 0.68, 0.77); g.add(pl);
  const bars = [];
  const barGeo = new THREE.CylinderGeometry(0.22, 0.32, 0.2, 4, 1); barGeo.rotateY(Math.PI / 4); barGeo.scale(1.6, 1, 0.7);
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(barGeo, gm); g.add(b); bars.push(b); }
  g.userData = { lid, bars };
  return g;
}

function dotsGrid() {
  const N = 1143, cols = 41;
  const geo = new THREE.SphereGeometry(0.085, 10, 8);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.4 });
  const m = new THREE.InstancedMesh(geo, mat, N); m.frustumCulled = false;
  const r = prng(1602), col = new THREE.Color(), pal = ['#1E9FB0', '#1A84C4', '#1B5DB0', '#2fb6d6'];
  const pos = [];
  for (let i = 0; i < N; i++) {
    const cx = i % cols, cy = Math.floor(i / cols);
    pos.push(new THREE.Vector3((cx - (cols - 1) / 2) * 0.24 + (r() - 0.5) * 0.05, (cy - 14) * 0.24 + (r() - 0.5) * 0.05, (r() - 0.5) * 0.2));
    col.set(pal[Math.floor(r() * pal.length)]); m.setColorAt(i, col);
  }
  m.userData = { pos, N, order: [...Array(N).keys()].sort(() => r() - 0.5) };
  return m;
}

function pie(colors, fracs, thick = 0.5) {
  // cada rebanada es un sólido cerrado: tapa, base, borde curvo y las dos caras del corte
  const g = new THREE.Group(); let a0 = 0; const slices = [];
  fracs.forEach((f, i) => {
    const a = f * Math.PI * 2, bev = 0.035;
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, 1 - bev, a0, a0 + a, false); sh.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: thick - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 4, curveSegments: Math.max(12, Math.round(96 * f)) });
    geo.rotateX(-Math.PI / 2); geo.translate(0, -thick / 2 + bev, 0);
    const m = new THREE.Mesh(geo, phys(colors[i], { roughness: 0.36, clearcoat: 0.55, clearcoatRoughness: 0.25 }));
    const mid = a0 + a / 2; m.userData.dir = new THREE.Vector3(Math.cos(mid), 0, -Math.sin(mid));
    m.castShadow = m.receiveShadow = true; g.add(m); slices.push(m); a0 += a;
  });
  g.userData.slices = slices;
  return g;
}
function bulb() {
  const g = new THREE.Group();
  const pts = [[0.0, 1.9], [0.45, 1.86], [0.78, 1.62], [0.9, 1.25], [0.8, 0.85], [0.55, 0.55], [0.42, 0.25], [0.4, 0.0]].map(([x, y]) => new THREE.Vector2(x, y)).reverse();
  const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshPhysicalMaterial({ color: '#ffe9a8', emissive: '#F2C35B', emissiveIntensity: 0.55, transparent: true, opacity: 0.85, roughness: 0.15, clearcoat: 1 }));
  g.add(glass);
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.06, 10, 32), std('#59606b', { metalness: 0.8, roughness: 0.35 })); r.rotation.x = Math.PI / 2; r.position.y = -0.08 - i * 0.13; g.add(r); }
  const key = new THREE.Group();
  const kg = gold();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 12, 32), kg); key.add(ring);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 12), kg); shaft.rotation.z = Math.PI / 2; shaft.position.x = -1.0; key.add(shaft);
  [[-1.4, -0.16], [-1.15, -0.13]].forEach(([x, y]) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.1), kg); t.position.set(x, y, 0); key.add(t); });
  key.position.set(1.05, 1.1, 0.4); key.rotation.y = -0.4; g.add(key);
  return g;
}
function laptop() {
  const g = new THREE.Group();
  const al = std('#cfd5dc', { metalness: 0.7, roughness: 0.35 });
  const base = new THREE.Mesh(roundedBox(2.6, 0.1, 1.7, 0.04), al); g.add(base);
  const scr = new THREE.Group(); scr.position.set(0, 0.05, -0.84); g.add(scr);
  const lid = new THREE.Mesh(roundedBox(2.6, 1.7, 0.07, 0.035), al); lid.position.y = 0.85; scr.add(lid);
  const tex = canvasTex(640, 400, (c, w, h) => {
    c.fillStyle = '#0d2236'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#1E9FB0'; c.lineWidth = 10; c.beginPath(); [[30, 320], [130, 260], [220, 290], [330, 170], [430, 210], [560, 80], [610, 100]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    c.fillStyle = 'rgba(217,164,65,.9)'; [70, 150, 230, 310].forEach((x, i) => c.fillRect(x + 300, 330 - i * 30, 40, 40 + i * 30));
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); screen.position.set(0, 0.85, 0.04); scr.add(screen);
  scr.rotation.x = -0.22;
  return g;
}
function badge() {
  const g = new THREE.Group();
  const geo = new THREE.ExtrudeGeometry(heaterShape(2, 2.4), { depth: 0.25, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 4, curveSegments: 24 });
  const sh = new THREE.Mesh(geo, phys('#23678F', { roughness: 0.35, clearcoat: 0.6 })); sh.position.z = -0.12; g.add(sh);
  const ck = new THREE.Shape(); ck.moveTo(-0.55, 0.05); ck.lineTo(-0.18, -0.35); ck.lineTo(0.6, 0.48); ck.lineTo(0.45, 0.62); ck.lineTo(-0.18, -0.04); ck.lineTo(-0.4, -0.12); ck.closePath();
  const cm = new THREE.Mesh(new THREE.ExtrudeGeometry(ck, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 }), phys('#ffffff', { roughness: 0.3, emissive: '#ffffff', emissiveIntensity: 0.15 }));
  cm.position.set(0, 0.05, 0.18); g.add(cm);
  const edgePts = heaterShape(2.1, 2.52).getPoints(60).map((v) => new THREE.Vector3(v.x, v.y, 0.2));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts, true), 120, 0.05, 8, true), gold()));
  return g;
}

export function makeProps() {
  const set = makeSet('props', { fov: 30, shadow: 12, key: 2.2, hemi: 0.9, S: { az: 0, el: 14, dist: 15, ty: 1.5, drift: 0 } });
  const S = set.S;
  Object.assign(S, { stairs: 0, stairHi: -1, stairGlow: 0, coin: 0, coinFlip: 0, shield: 0, shieldSpin: 0, chest: 0, bars: 0, lid: 0, dots: 0, dotsOn: 0, pie: 0, pieOut: 0, pieGrow: 0, badge: 0, trio: 0, t1: 0, t2: 0, t3: 0, floor: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.18 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);

  const st = stairs(); sc.add(st);
  const coin = bigCoin(); coin.userData.s = 1.6; sc.add(coin);
  const shield = buildShield(); shield.userData.s = 1.35; sc.add(shield);
  const ch = chest(); sc.add(ch);
  const dots = dotsGrid(); sc.add(dots);
  const pieG = pie(['#1B5DB0', '#D9A441'], [0.8, 0.2], 0.55); sc.add(pieG);
  const bd = badge(); bd.userData.s = 1.2; sc.add(bd);
  const trio = new THREE.Group(); sc.add(trio);
  const tb = bulb(), tl = laptop(), tp = pie(['#E8A33D', '#5B3FB8', '#1F4D45', '#7A1528'], [0.22, 0.24, 0.24, 0.3], 0.45);
  tb.position.set(-4.2, 0.3, 0); tl.position.set(0, 0.3, 0.3); tp.position.set(4.2, 1.2, 0); tp.rotation.x = 0.45;
  const peds = [-4.2, 0, 4.2].map((x) => { const p = new THREE.Mesh(roundedBox(2.8, 0.3, 2.4, 0.08), phys('#ffffff', { roughness: 0.5 })); p.position.set(x, 0.15, 0); p.receiveShadow = true; trio.add(p); return p; });
  [tb, tl, tp].forEach((o) => { o.traverse((m) => { if (m.isMesh) m.castShadow = true; }); trio.add(o); });
  sc.traverse((m) => { if (m.isMesh && !m.isInstancedMesh && m !== floor) m.castShadow = true; });

  // etiquetas
  const stairTop = (i) => () => { const s = st.userData.steps[i]; return new THREE.Vector3(s.box.position.x, s.hgt + 0.25, 0); };
  addLabel(set, 'M7 · Uso de IA para invertir', stairTop(6), 'l_m7', '', { ax: -86, dy: -6 });
  addLabel(set, 'Hoy: M1', stairTop(0), 'l_m1');
  const pieLbl = addLabel(set, '<span class="num" id="pie-val">100 M</span><small>valor de la empresa</small>', () => new THREE.Vector3(pieG.position.x, pieG.position.y + 0.9 * pieG.scale.y + 0.4, 0), 'l_pie');
  addLabel(set, 'Tu pedazo', () => pieG.userData.slices[1].getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.6 * pieG.scale.y, 0)), 'l_slice');

  const tmp = new THREE.Matrix4(), qq = new THREE.Quaternion(), vv = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  set.update = (time) => {
    // peldaños
    st.visible = S.stairs > 0.001;
    if (st.visible) st.userData.steps.forEach((s, i) => {
      const k = smooth(i / 9, i / 9 + 0.3, S.stairs);
      s.s.scale.set(1, Math.max(0.001, k), 1); s.s.visible = k > 0.001;
      const hi = Math.abs(S.stairHi - i) < 0.5 ? 1 : 0;
      s.box.material.emissive = s.box.material.emissive || new THREE.Color();
      s.box.material.emissive.set('#1E9FB0'); s.box.material.emissiveIntensity = hi * (0.25 + 0.1 * Math.sin(time * 3));
      s.s.position.y = hi * 0.12;
    });
    st.userData.top.visible = S.stairs > 0.95;
    st.userData.top.rotation.y = time * 1.4; st.userData.top.position.y = 0.5 + 6 * 0.42 + 0.7 + Math.sin(time * 2) * 0.08;
    // moneda
    vis(coin, S.coin); coin.rotation.y = S.coinFlip * Math.PI + Math.sin(time * 1.2) * 0.35; coin.position.y = 2.6 + Math.sin(time * 1.6) * 0.12;
    // escudo
    vis(shield, S.shield); shield.rotation.y = (1 - easeInOut(S.shieldSpin)) * Math.PI * 2 + Math.sin(time * 0.8) * 0.12; shield.position.y = 2.0 + Math.sin(time * 1.1) * 0.08;
    // cofre y lingotes
    vis(ch, S.chest);
    ch.userData.lid.rotation.x = -S.lid * 1.6;
    ch.userData.bars.forEach((b, i) => {
      const k = clamp(S.bars * 1.4 - i * 0.2);
      const x = -5 + 5 * k, y = 1.4 + Math.sin(k * Math.PI) * 2.2 - (k > 0.95 ? (k - 0.95) * 10 : 0), z = 0.3 - i * 0.25;
      b.position.set(x + i * 0.1, y, z); b.rotation.set(k * 2, k * 3, 0); b.visible = S.bars > 0.001 && k < 0.999;
    });
    // puntos 1,143
    dots.visible = S.dotsOn > 0.001;
    if (dots.visible) {
      const n = Math.round(S.dots * dots.userData.N), P = dots.userData.pos, O = dots.userData.order;
      for (let j = 0; j < dots.userData.N; j++) {
        const i = O[j], on = j < n ? 1 : 0;
        vv.copy(P[i]); vv.y += Math.sin(time * 1.3 + i) * 0.015; tmp.compose(vv, qq, one.clone().multiplyScalar(on * S.dotsOn + 0.0001)); dots.setMatrixAt(i, tmp);
      }
      dots.instanceMatrix.needsUpdate = true;
    }
    // pastel
    vis(pieG, S.pie, false);
    if (pieG.visible) {
      const g = 1 + S.pieGrow * 1.24;
      pieG.scale.set(Math.max(0.001, back(S.pie)) * g * 1.4, Math.max(0.001, back(S.pie)) * 1.4, Math.max(0.001, back(S.pie)) * g * 1.4);
      const sl = pieG.userData.slices[1]; sl.position.copy(sl.userData.dir).multiplyScalar(S.pieOut * 0.45); sl.position.y = S.pieOut * 0.25;
      pieG.rotation.y = -0.6 + Math.sin(time * 0.5) * 0.08;
      const el = document.getElementById('pie-val'); if (el) { const v = Math.round(100 + S.pieGrow * 400); const txt = v + ' M'; if (el.textContent !== txt) el.textContent = txt; }
    }
    // sello
    vis(bd, S.badge); bd.rotation.y = Math.sin(time * 0.9) * 0.35; bd.position.y = 2.2 + Math.sin(time * 1.3) * 0.08;
    // trío
    trio.visible = S.trio > 0.001;
    if (trio.visible) {
      trio.position.y = (1 - easeInOut(S.trio)) * -3;
      [tb, tl, tp].forEach((o, i) => { const k = [S.t1, S.t2, S.t3][i]; o.scale.setScalar(0.75 + 0.25 * back(k)); o.position.y = (i === 2 ? 1.2 : 0.3) + k * 0.4 + Math.sin(time * 1.4 + i) * 0.05 * k; o.rotation.y = (i === 2 ? time * 0.4 : Math.sin(time * 0.6 + i) * 0.25); });
      tb.children[0].material.emissiveIntensity = 0.2 + S.t1 * 0.8;
    }
  };
  set.parts = { st, coin, shield, ch, dots, pieG, bd, trio };
  return set;
}
