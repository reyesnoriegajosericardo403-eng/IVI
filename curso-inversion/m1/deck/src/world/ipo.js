// Set «ipo»: carrusel con el camino de «VALU tacos» hasta la bolsa (puesto → sucursales → mapa → preparación → autorización → IPO).
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, smooth, back, addLabel, D2R } from './kit.js';
import { feature } from 'topojson-client';
import world50 from 'world-atlas/countries-50m.json';
import { miniValu } from './valuModel.js';

// 7 estaciones: la última (todo el país) cierra el círculo junto al puesto de tacos
export const STATION_ANG = [0, 1, 2, 3, 4, 5, 6].map((i) => (i * 360) / 7);
export const RAD = 5.4;

function stripes(a = '#C8452E', b = '#fbf6ea', n = 8) { return canvasTex(256, 128, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect((i * w) / n, 0, w / n + 1, h); } }); }
function signTex(text, bg = '#8E3F3F', fg = '#fff6e0', font = '700 84px Fraunces') { return canvasTex(512, 160, (c, w, h) => { c.fillStyle = bg; roundRectPath(c, 4, 4, w - 8, h - 8, 26); c.fill(); c.fillStyle = fg; c.font = font; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 + 6); }); }

export function temple(label = 'BOLSA', color = '#ffffff', accent = '#3889B6') {
  const g = new THREE.Group(); const m = phys(color, { roughness: 0.45 }), a = phys(accent, { roughness: 0.4 });
  [[3.4, 0.2, 2.4], [3.1, 0.2, 2.1], [2.8, 0.2, 1.8]].forEach(([w, h, d], i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.y = 0.1 + i * 0.2; g.add(b); });
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 1.7, 16), m); c.position.set(-1.1 + i * 0.55, 0.6 + 0.85, 0.55); g.add(c); const c2 = c.clone(); c2.position.z = -0.55; g.add(c2); }
  const ent = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.34, 1.9), a); ent.position.y = 2.47; g.add(ent);
  const ps = new THREE.Shape(); ps.moveTo(-1.55, 0); ps.lineTo(1.55, 0); ps.lineTo(0, 0.75); ps.closePath();
  const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(ps, { depth: 1.9, bevelEnabled: false }), m); ped.position.set(0, 2.64, -0.95); g.add(ped);
  const tx = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.3), new THREE.MeshBasicMaterial({ map: signTex(label, accent, '#ffffff', '700 96px "Open Sans"'), transparent: true })); tx.position.set(0, 2.47, 0.96); g.add(tx);
  return g;
}

function tacoStand() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(roundedBox(2.2, 1.1, 1.1, 0.08), phys('#C8452E', { roughness: 0.5 })); body.position.y = 0.85; g.add(body);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.5), new THREE.MeshBasicMaterial({ map: signTex('VALU tacos', '#fbf6ea', '#8E3F3F', '700 92px Fraunces') })); front.position.set(0, 0.9, 0.56); g.add(front);
  [-0.8, 0.8].forEach((x) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 10, 24), std('#2b2b2b')); w.position.set(x, 0.3, 0.56); g.add(w); });
  [-1, 1].forEach((x) => [-0.45, 0.45].forEach((z) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), std('#8a8f96', { metalness: 0.7 })); p.position.set(x, 2, z); g.add(p); }));
  const aw = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 1.4), std('#ffffff', { map: stripes() })); aw.position.y = 2.62; aw.rotation.x = 0.12; g.add(aw);
  const trompo = new THREE.Group(); trompo.position.set(0.55, 1.4, 0);
  const meat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.7, 16), std('#b5541f', { roughness: 0.8 })); meat.position.y = 0.35; trompo.add(meat);
  const pine = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), std('#F2C35B')); pine.position.y = 0.78; trompo.add(pine);
  const spit = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.1, 6), std('#ccc', { metalness: 0.8 })); spit.position.y = 0.45; trompo.add(spit);
  g.add(trompo); g.userData.trompo = trompo;
  return g;
}
function shop(name, color) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(roundedBox(1.7, 1.5, 1.4, 0.06), std(color, { roughness: 0.8 })); b.position.y = 0.75; g.add(b);
  const aw = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.5), std('#ffffff', { map: stripes('#2E8B57') })); aw.position.set(0, 1.25, 0.85); aw.rotation.x = 0.35; g.add(aw);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.45), new THREE.MeshBasicMaterial({ map: signTex(name, '#0A2B42', '#ffffff', '700 80px "Open Sans"') })); s.position.set(0, 1.75, 0.72); g.add(s);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.85), std('#3a2a20')); door.position.set(-0.35, 0.43, 0.71); g.add(door);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), phys('#bfe3f7', { roughness: 0.1 })); win.position.set(0.35, 0.65, 0.71); g.add(win);
  return g;
}
// Pin rojo de mapa: cabeza redonda con centro blanco, punta cónica y sombra de contacto
const PIN_M = () => phys('#E0322E', { roughness: 0.28, clearcoat: 0.8 });
function redPin(scale = 1) {
  const p = new THREE.Group(), red = PIN_M();
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.3, 14), red); tip.rotation.x = Math.PI; tip.position.y = 0.17; p.add(tip);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), red); hd.position.y = 0.4; p.add(hd);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), std('#ffffff', { roughness: 0.4 })); dot.position.set(0, 0.42, 0.1); p.add(dot);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.005; sh.scale.set(1.25, 0.8, 1); sh.userData.noShadow = true; p.add(sh);
  p.scale.setScalar(scale);
  return p;
}
const CITIES = [[19.43, -99.13], [19.04, -98.2], [20.67, -103.35], [25.69, -100.32], [32.51, -117.04], [20.97, -89.62], [21.16, -86.85], [17.07, -96.72], [28.63, -106.07], [29.07, -110.96], [19.17, -96.13], [21.12, -101.68], [20.59, -100.39], [16.85, -99.88], [24.14, -110.31], [24.8, -107.39], [25.54, -103.41], [17.99, -92.93], [22.23, -97.86], [22.15, -100.97]];
const MORE = [[32.62, -115.45], [31.69, -106.42], [25.42, -101.0], [21.88, -102.29], [22.77, -102.58], [24.03, -104.65], [19.7, -101.19], [19.28, -99.66], [18.92, -99.23], [20.1, -98.76], [16.75, -93.12], [19.85, -90.53], [18.5, -88.3], [19.54, -96.91], [21.5, -104.89], [19.24, -103.72], [23.22, -106.42], [31.87, -116.6], [27.48, -99.52], [26.09, -98.28], [25.87, -97.5], [20.65, -105.23], [25.79, -108.99], [27.49, -109.94], [19.32, -98.24], [20.52, -100.81], [20.68, -101.35], [19.41, -102.06], [14.9, -92.26], [18.13, -94.46]];
function mexico(cities = CITIES, o = {}) {
  const fc = feature(world50, world50.objects.countries);
  const mx = fc.features.find((f) => +f.id === 484);
  const polys = mx.geometry.type === 'Polygon' ? [mx.geometry.coordinates] : mx.geometry.coordinates;
  polys.sort((a, b) => b[0].length - a[0].length);
  const k = 0.13, P = ([lon, lat]) => new THREE.Vector2((lon + 102) * k, (lat - 23) * k);
  const shapes = polys.slice(0, 3).map((poly) => new THREE.Shape(poly[0].map(P)));
  const geo = new THREE.ExtrudeGeometry(shapes, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
  geo.rotateX(-Math.PI / 2);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, phys(o.color || '#2E8B57', { roughness: 0.55, clearcoat: 0.3 })));
  // pines rojos grandes, con centro blanco y sombra, para que se distingan sobre el mapa
  const pins = cities.map(([lat, lon], i) => {
    const p = redPin(o.pin || 1.15); const v = P([lon, lat]); p.position.set(v.x, 0.27, -v.y);
    g.add(p); return p;
  });
  g.userData.pins = pins;
  return g;
}
function stamp() {
  const g = new THREE.Group();
  const doc = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.04, 2.3), std('#fbf8f0')); doc.position.y = 0.62; g.add(doc);
  const block = new THREE.Mesh(roundedBox(2.2, 0.6, 2.6, 0.06), phys('#e9eef2')); block.position.y = 0.3; g.add(block);
  const lines = canvasTex(256, 320, (c, w, h) => { c.strokeStyle = 'rgba(30,40,50,.35)'; c.lineWidth = 5; for (let y = 40; y < 200; y += 26) { c.beginPath(); c.moveTo(30, y); c.lineTo(w - 30 - (y % 3) * 25, y); c.stroke(); } });
  const ln = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.0), new THREE.MeshBasicMaterial({ map: lines, transparent: true })); ln.rotation.x = -Math.PI / 2; ln.position.y = 0.645; g.add(ln);
  const mark = canvasTex(256, 256, (c, w) => { c.strokeStyle = '#2E8B57'; c.lineWidth = 16; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 14, 0, 7); c.stroke(); c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 135); c.lineTo(112, 176); c.lineTo(190, 86); c.stroke(); });
  const imp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: mark, transparent: true, opacity: 0 })); imp.rotation.x = -Math.PI / 2; imp.position.set(0, 0.65, 0.45); g.add(imp);
  const st = new THREE.Group(); g.add(st);
  const base = new THREE.Mesh(roundedBox(0.95, 0.28, 0.95, 0.05), phys('#8E3F3F')); base.position.y = 0.14; st.add(base);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.6, 16), phys('#4a2a18')); neck.position.y = 0.58; st.add(neck);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), phys('#4a2a18')); knob.position.y = 0.98; st.add(knob);
  g.userData = { st, imp };
  return g;
}
function ticker() {
  const g = new THREE.Group();
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.4, 12), std('#2b2b2b')); leg.position.y = 0.7; g.add(leg);
  const frame = new THREE.Mesh(roundedBox(3.6, 2.1, 0.22, 0.08), std('#16202a', { roughness: 0.4 })); frame.position.y = 2.3; g.add(frame);
  const tex = canvasTex(1024, 600, (c, w, h) => {
    c.fillStyle = '#071521'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1E9FB0'; c.font = '700 54px "Open Sans"'; c.fillText('OFERTA PÚBLICA INICIAL', 60, 92);
    c.fillStyle = '#ffffff'; c.font = '700 150px "InValue Titulos", Comfortaa'; c.fillText('VALU', 60, 260);
    c.fillStyle = '#7CE0A8'; c.font = '700 70px "Open Sans"'; c.fillText('▲ $20.00', 560, 250);
    c.fillStyle = 'rgba(255,255,255,.8)'; c.font = '600 42px "Open Sans"';
    c.fillText('Precio inicial  $20.00 MXN', 60, 370); c.fillText('Símbolo  VALU', 60, 430); c.fillText('Fecha  día de la colocación', 60, 490); c.fillText('Hora  08:30', 60, 550);
  });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.95), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(0, 2.3, 0.115); g.add(scr);
  const N = 160, conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.1, 0.16), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6 }), N);
  const r = prng(77), c = new THREE.Color(), pal = ['#D9A441', '#1E9FB0', '#C8452E', '#2E8B57', '#ffffff', '#1B5DB0'];
  const seeds = []; for (let i = 0; i < N; i++) { conf.setColorAt(i, c.set(pal[i % pal.length])); seeds.push([r() * 6 - 3, r() * 3 - 1.5, r(), r() * 6.28]); }
  conf.frustumCulled = false; g.add(conf);
  g.userData = { conf, seeds };
  return g;
}

export function makeIpo() {
  const set = makeSet('ipo', { fov: 32, shadow: 12, key: 2.4, hemi: 1.05, sky: '#f4fbff', ground: '#51677a', S: { az: 0, el: 20, dist: 11.5, ty: 1.2, tz: RAD, drift: 0.8 }, dragK: 0.5 });
  const S = set.S; Object.assign(S, { rot: 0, on0: 0, on1: 0, mx: 0, pins: 0, on3: 0, stampT: 0, on4: 0, on5: 0, confetti: 0, glow: 0, socios: 0, on6: 0, pins2: 0 });
  const sc = set.scene;
  const disc = new THREE.Group(); sc.add(disc);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 8.2, 0.5, 96), phys('#ffffff', { roughness: 0.5 })); top.position.y = -0.25; top.receiveShadow = true; disc.add(top);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(8.2, 0.12, 12, 120), phys('#3889B6', { roughness: 0.35 })); rim.rotation.x = Math.PI / 2; rim.position.y = -0.02; disc.add(rim);
  const path = new THREE.Mesh(new THREE.RingGeometry(RAD - 0.35, RAD + 0.35, 120), std('#dcebf4', { roughness: 0.7 })); path.rotation.x = -Math.PI / 2; path.position.y = 0.01; path.receiveShadow = true; disc.add(path);
  const tmp = temple('BOLSA'); tmp.scale.setScalar(1.15); disc.add(tmp);
  const halo = new THREE.Mesh(new THREE.RingGeometry(2.3, 2.7, 64), new THREE.MeshBasicMaterial({ color: '#1E9FB0', transparent: true, opacity: 0, side: THREE.DoubleSide })); halo.rotation.x = -Math.PI / 2; halo.position.y = 0.03; disc.add(halo);
  const at = (i, obj) => { const a = STATION_ANG[i] * D2R; obj.position.set(Math.sin(a) * RAD, 0, Math.cos(a) * RAD); obj.rotation.y = a; disc.add(obj); return obj; };
  const st0 = at(0, tacoStand());
  const st1 = at(1, new THREE.Group()); const sA = shop('Puebla', '#E2CFA8'), sB = shop('CDMX', '#C98E5E'); sA.position.x = -1.1; sB.position.x = 1.1; sA.rotation.y = 0.2; sB.rotation.y = -0.2; st1.add(sA, sB);
  const st2 = at(2, new THREE.Group()); const mx = mexico(); mx.position.set(0, 0.05, 0); mx.scale.setScalar(0.95); st2.add(mx);
  const st3 = at(3, new THREE.Group());
  const bank = temple('BANCO', '#f4f1ea', '#0A2B42'); bank.scale.setScalar(0.55); bank.position.set(-1.3, 0, -0.4); st3.add(bank);
  for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.07, 1.2), std(i % 2 ? '#fbf8f0' : '#eef2f5')); d.position.set(1.4, 0.04 + i * 0.075, 0.3); d.rotation.y = (i % 3) * 0.08; st3.add(d); }
  const advisors = [-0.2, 0.5, 1.2].map((x, i) => { const P = miniValu({ hat: 'tie', shadows: true }); P.root.scale.setScalar(0.3); P.root.position.set(x, 0, 1.3); P.root.rotation.y = -0.3 + i * 0.3; st3.add(P.root); return P; });
  const st4 = at(4, stamp());
  const st5 = at(5, ticker());
  // estación 6 (cierra el círculo): VALU tacos por todo el país
  const st6 = at(6, new THREE.Group()); const mx2 = mexico([...CITIES, ...MORE], { pin: 0.85, color: '#2E8B57' }); mx2.scale.setScalar(1.12); st6.add(mx2);
  const stations = [st0, st1, st2, st3, st4, st5, st6];
  stations.forEach((s) => s.traverse((m) => { if (m.isMesh && !m.isInstancedMesh && !m.userData.noShadow) { m.castShadow = true; } }));
  tmp.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  // socios: puntos que orbitan la bolsa
  const NS = 220, soc = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 10, 8), std('#ffffff', { roughness: 0.4 }), NS); soc.frustumCulled = false; disc.add(soc);
  const rr = prng(9), cc = new THREE.Color(), socSeed = []; for (let i = 0; i < NS; i++) { soc.setColorAt(i, cc.set(['#1E9FB0', '#1A84C4', '#1B5DB0', '#D9A441'][i % 4])); socSeed.push([2.8 + rr() * 4.6, rr() * 6.28, 0.3 + rr() * 2.6, 0.2 + rr() * 0.5]); }

  addLabel(set, 'CNBV', () => st4.localToWorld(new THREE.Vector3(-1.3, 1.6, 0.6)), 'l_cnbv');
  addLabel(set, 'BMV', () => st4.localToWorld(new THREE.Vector3(1.3, 1.6, 0.6)), 'l_bmvlbl');
  addLabel(set, 'Banco de inversión', () => st3.localToWorld(new THREE.Vector3(-1.3, 2.4, -0.4)), 'l_bank');
  addLabel(set, 'Auditoría', () => st3.localToWorld(new THREE.Vector3(1.4, 1.0, 0.3)), 'l_audit');
  addLabel(set, 'Asesores', () => st3.localToWorld(new THREE.Vector3(0.5, 1.9, 1.3)), 'l_adv');
  addLabel(set, '<span class="num" id="ipo-n">0</span> taquerías VALU', () => st6.localToWorld(new THREE.Vector3(0, 2.6, 0)), 'l_country');

  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3();
  set.update = (time) => {
    disc.rotation.y = -S.rot * D2R;
    const showS = (o, v) => { o.visible = v > 0.001; o.scale.setScalar(Math.max(0.001, back(clamp(v)))); };
    showS(st0, S.on0); st0.userData.trompo.rotation.y = time * 1.5;
    showS(sA, clamp(S.on1 * 2)); showS(sB, clamp(S.on1 * 2 - 0.6));
    showS(st2, S.mx);
    mx.userData.pins.forEach((p, i) => { const v = i < 2 ? clamp(S.mx * 2 - 0.8) : clamp(S.pins * 20 - (i - 2)); p.visible = v > 0.01; p.scale.setScalar(1.15 * Math.max(0.001, back(v))); });
    showS(st6, S.on6);
    const n2 = mx2.userData.pins.length;
    mx2.userData.pins.forEach((p, i) => { const v = clamp(S.pins2 * (n2 + 6) - i * 1); p.visible = v > 0.01; p.position.y = 0.27 + (1 - clamp(v * 1.4)) * 0.9; p.scale.setScalar(0.85 * Math.max(0.001, back(v))); });
    showS(st3, S.on3);
    advisors.forEach((P, i) => { P.headPivot.rotation.y = Math.sin(time * 0.8 + i * 2) * 0.4; P.armR.rotation.z = 0.2 + Math.max(0, Math.sin(time * 2 + i * 2)) * 0.8; });
    showS(st4, S.on4);
    const sp = S.stampT, down = sp < 0.5 ? smooth(0, 0.5, sp) : 1 - smooth(0.6, 1, sp);
    st4.userData.st.position.set(0, 2.2 - down * 1.55 + (sp >= 1 ? 0 : 0), 0.45); st4.userData.st.rotation.z = (1 - down) * 0.2 * (sp < 1 ? 1 : 0);
    if (sp >= 1) st4.userData.st.position.set(-0.6, 0.65, -0.6);
    st4.userData.imp.material.opacity = smooth(0.48, 0.52, sp);
    showS(st5, S.on5);
    const cf = st5.userData.conf, seeds = st5.userData.seeds;
    cf.visible = S.confetti > 0.001;
    if (cf.visible) seeds.forEach(([x, z, ph, rot], i) => { const fall = (S.confetti * 2.2 + ph) % 1; V.set(x + Math.sin(time * 2 + i) * 0.2, 5 - fall * 5, z + 1.5); Q.setFromEuler(new THREE.Euler(time * 3 + rot, time * 2 + i, 0)); SC.setScalar(S.confetti < 0.98 ? 1 : 0); M4.compose(V, Q, SC); cf.setMatrixAt(i, M4); });
    cf.instanceMatrix.needsUpdate = true;
    halo.material.opacity = S.glow * (0.55 + 0.25 * Math.sin(time * 3));
    const nT = Math.round(clamp(S.pins2) * n2), ipoN = document.getElementById('ipo-n'); if (ipoN && ipoN.textContent !== String(nT)) ipoN.textContent = nT;
    soc.visible = S.socios > 0.001;
    if (soc.visible) for (let i = 0; i < NS; i++) { const [r, a, y, sp2] = socSeed[i]; const v = clamp(S.socios * NS / 40 - i / 40); const aa = a + time * sp2; V.set(Math.sin(aa) * r, y + Math.sin(time + i) * 0.1, Math.cos(aa) * r); SC.setScalar(v); M4.compose(V, Q.identity(), SC); soc.setMatrixAt(i, M4); }
    soc.instanceMatrix.needsUpdate = true;
  };
  set.stations = stations;
  return set;
}
