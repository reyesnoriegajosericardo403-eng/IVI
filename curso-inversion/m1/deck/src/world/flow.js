// Set «flow»: tú → casa de bolsa → bolsa (BMV / BIVA con SIC). Órdenes (monedas) van; títulos (hojas) regresan.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, back, addLabel } from './kit.js';
import { temple } from './ipo.js';

function office() {
  const g = new THREE.Group();
  const win = canvasTex(256, 512, (c, w, h) => { c.fillStyle = '#dfe9f0'; c.fillRect(0, 0, w, h); for (let y = 0; y < 14; y++) for (let x = 0; x < 5; x++) { c.fillStyle = `rgba(28,70,110,${0.5 + ((x + y) % 3) * 0.12})`; c.fillRect(12 + x * 48, 12 + y * 35, 38, 24); } });
  const t = new THREE.Mesh(roundedBox(2.4, 4.2, 2.2, 0.08), phys('#ffffff', { map: win, roughness: 0.2, clearcoat: 0.8, envMapIntensity: 0.9 })); t.position.y = 2.1; g.add(t);
  const sign = canvasTex(512, 200, (c, w, h) => { c.fillStyle = '#111'; roundRectPath(c, 0, 0, w, h, 34); c.fill(); c.fillStyle = '#fff'; c.font = '800 120px "Open Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GBM', w / 2, h / 2 + 6); });
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.62), new THREE.MeshBasicMaterial({ map: sign })); s.position.set(0, 4.75, 0.2); g.add(s);
  const base = new THREE.Mesh(roundedBox(3, 0.3, 2.8, 0.06), phys('#e9eef2')); base.position.y = 0.15; g.add(base);
  return g;
}
function chevrons(len) {
  const tex = canvasTex(256, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(56,137,182,.9)'; for (let i = 0; i < 4; i++) { const x = i * 64 + 10; c.beginPath(); c.moveTo(x, 8); c.lineTo(x + 26, 32); c.lineTo(x, 56); c.lineTo(x + 14, 56); c.lineTo(x + 40, 32); c.lineTo(x + 14, 8); c.closePath(); c.fill(); } }, { repeat: true });
  tex.repeat.set(len / 1.2, 1);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.04;
  return m;
}

export function makeFlow() {
  const set = makeSet('flow', { fov: 30, shadow: 12, key: 2.4, hemi: 1.05, sky: '#f4fbff', ground: '#51677a', S: { az: -8, el: 16, dist: 17, tx: 2.2, ty: 1.6, drift: 0.8 }, dragK: 0.5 });
  const S = set.S; Object.assign(S, { gbm: 0, bolsa: 0, sic: 0, orders: 0, back: 0, indeval: 0, pathA: 0, pathB: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const gbm = office(); gbm.position.set(0, 0, 0); sc.add(gbm);
  const bolsas = new THREE.Group(); bolsas.position.set(6.2, 0, 0); sc.add(bolsas);
  const bmv = temple('BMV', '#ffffff', '#0A2B42'); bmv.position.set(0, 0, -1.4); bolsas.add(bmv);
  const biva = temple('BIVA', '#ffffff', '#3889B6'); biva.position.set(0.4, 0, 1.9); biva.scale.setScalar(0.85); bolsas.add(biva);
  // SIC: globito que orbita la BMV
  const sicT = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#1E9FB0'; roundRectPath(c, 0, 0, w, h, 60); c.fill(); c.fillStyle = '#fff'; c.font = '800 76px "Open Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SIC', w / 2, h / 2 + 4); });
  const sic = new THREE.Group(); bolsas.add(sic);
  const sg = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), phys('#1A84C4', { roughness: 0.35, clearcoat: 0.6 })); sic.add(sg);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.03, 8, 48), gold()); ring.rotation.x = 1.2; sic.add(ring);
  const sicLbl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshBasicMaterial({ map: sicT, transparent: true })); sicLbl.position.y = 0.95; sic.add(sicLbl);
  // Indeval: bóveda
  const vault = new THREE.Group(); vault.position.set(6.2, 0, 5.2); sc.add(vault);
  const vb = new THREE.Mesh(roundedBox(2, 1.6, 1.6, 0.1), phys('#59606b', { metalness: 0.6, roughness: 0.35 })); vb.position.y = 0.8; vault.add(vb);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 10, 32), gold()); wheel.position.set(0, 0.85, 0.82); vault.add(wheel);
  // caminos
  const pA = chevrons(4.4); pA.position.set(-3.3, 0.04, 0); sc.add(pA);
  const pB = chevrons(4.0); pB.position.set(3.1, 0.04, 0); sc.add(pB);
  // órdenes (monedas) y títulos (hojas)
  const coins = [], sheets = [];
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 24), gold()); c.rotation.x = Math.PI / 2; sc.add(c); coins.push(c); }
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.02), std('#fbf8f0')); sc.add(s); sheets.push(s); }
  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });

  addLabel(set, 'Casa de bolsa<small>intermediario · regulada por CNBV y SHCP</small>', () => new THREE.Vector3(1.3, 3.4, 0.8), 'l_gbm', '', { ax: 0, ay: -50, dx: 14 });
  addLabel(set, 'Bolsas: BMV y BIVA', () => new THREE.Vector3(6.4, 4.1, 0), 'l_bolsas');
  addLabel(set, 'SIC · acciones extranjeras en pesos', () => sic.localToWorld(new THREE.Vector3(0, 1.4, 0)), 'l_sic');
  addLabel(set, 'Indeval · resguardo', () => new THREE.Vector3(6.2, 2.3, 5.2), 'l_indeval');

  const X0 = -6.2;
  set.update = (time) => {
    const sh = (o, v) => { o.visible = v > 0.001; o.scale.setScalar(Math.max(0.001, back(clamp(v))) * (o.userData.s || 1)); };
    sh(gbm, S.gbm); sh(bolsas, S.bolsa); sh(sic, S.sic); sh(vault, S.indeval);
    sic.position.set(Math.cos(time * 0.8) * 1.9, 3.4 + Math.sin(time * 1.6) * 0.15, -1.4 + Math.sin(time * 0.8) * 1.2); sic.rotation.y = time;
    pA.visible = S.pathA > 0.001; pA.material.opacity = S.pathA; pA.material.map.offset.x = -time * 0.6;
    pB.visible = S.pathB > 0.001; pB.material.opacity = S.pathB; pB.material.map.offset.x = -time * 0.6;
    coins.forEach((c, i) => { const ph = (time * 0.35 + i / 6) % 1; const x = X0 + ph * 12.4; c.visible = S.orders > 0.01; c.position.set(x, 0.5 + Math.sin(ph * Math.PI * 6) * 0.08 + (Math.abs(x) < 1.6 ? 4 : 0) * 0, 0.45); c.scale.setScalar(S.orders * (Math.abs(x) < 1.4 ? 0.001 : 1)); c.rotation.z = time * 3; });
    sheets.forEach((s, i) => { const ph = (time * 0.3 + i / 6) % 1; const x = 6.2 - ph * 12.4; s.visible = S.back > 0.01; s.position.set(x, 0.55 + Math.sin(ph * Math.PI * 4) * 0.1, -0.45); s.rotation.set(0.3, time * 2 + i, 0.2); s.scale.setScalar(S.back * (Math.abs(x) < 1.4 ? 0.001 : 1)); });
  };
  return set;
}
