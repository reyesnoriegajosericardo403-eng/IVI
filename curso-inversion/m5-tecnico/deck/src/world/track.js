// Set «track»: la pista de los dos corredores. Dos VALU con número en el pecho: el rápido (EMA corta, ámbar) y el
// constante (EMA larga, azul). En el cruce dorado el rápido rebasa al lento; en el MACD una cinta métrica mide la
// distancia entre los dos (EMA 12 − EMA 26).
// Parámetros: xa, xb (posición en x del rápido y del lento) · run (0 quietos → 1 corriendo) · tape (cinta métrica)
// · names (0: «EMA 50 / EMA 200» · 1: «EMA 12 / EMA 26») · l_a, l_b, l_tape, l_cross
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, prng, clamp, addLabel } from './kit.js';
import { FT, FS } from './props.js';
import { buildValu } from './valuModel.js';

export const TR_CAM = {
  wide: { az: 0, el: 9, dist: 30, tx: 0, ty: 2.2, tz: 0, shift: 0 },
  follow: { az: 6, el: 7, dist: 22, tx: 0, ty: 2.0, tz: 0, shift: 0 },
  close: { az: 16, el: 6, dist: 14, tx: 0, ty: 1.9, tz: 0, shift: 0 },
  right: { az: -8, el: 8, dist: 26, tx: 0, ty: 2.2, tz: 0, shift: 420 },
  cover: { az: -18, el: 7, dist: 24, tx: 0, ty: 2.2, tz: 0, shift: 520 },
};
const NAMES = [['EMA 50', 'EMA 200'], ['EMA 12', 'EMA 26']];
const LANE_A = 1.2, LANE_B = -1.2, SC = 0.42;

function trackTex() {
  return canvasTex(1024, 512, (c, w, h) => {
    c.fillStyle = '#c8553d'; c.fillRect(0, 0, w, h);
    const r = prng(5); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${90 + r() * 60},${30 + r() * 20},${20 + r() * 20},${r() * 0.2})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = 'rgba(255,255,255,.92)'; for (let k = 0; k <= 4; k++) c.fillRect(0, (k / 4) * h - 4, w, 8);
  }, { repeat: true });
}
function bibTex(job) {
  return canvasTex(256, 200, (c, w, h, key) => {
    const [i, k] = String(key ?? '0-0').split('-').map(Number), txt = NAMES[k][i];
    c.fillStyle = '#ffffff'; roundRectPath(c, 6, 6, w - 12, h - 12, 22); c.fill();
    c.strokeStyle = i === 0 ? '#F7A21B' : '#2962FF'; c.lineWidth = 12; roundRectPath(c, 12, 12, w - 24, h - 24, 18); c.stroke();
    c.fillStyle = '#0B2236'; c.font = FS(34, 800); c.textAlign = 'center'; c.fillText('EMA', w / 2, 70);
    c.font = FT(84); c.fillStyle = i === 0 ? '#c97a00' : '#2962FF'; c.fillText(txt.split(' ')[1], w / 2, 160);
  }, { key: job });
}
function crowdTex() {
  return canvasTex(1024, 256, (c, w, h) => {
    c.fillStyle = '#3a4656'; c.fillRect(0, 0, w, h); const r = prng(8), cols = ['#F23645', '#2962FF', '#F7A21B', '#ffffff', '#089981', '#7E57C2', '#36CBCA'];
    for (let i = 0; i < 1600; i++) { c.fillStyle = cols[Math.floor(r() * cols.length)]; const x = r() * w, y = r() * h; c.beginPath(); c.arc(x, y, 3 + r() * 2.5, 0, Math.PI * 2); c.fill(); }
  }, { repeat: true });
}

function runner(i) {
  const P = buildValu({ seg: 40 });
  const g = new THREE.Group(); P.root.scale.setScalar(SC); g.add(P.root);
  // cinta en la frente y número en el pecho
  const col = i === 0 ? '#F7A21B' : '#2962FF';
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.09, 8, 40), phys(col, { roughness: 0.5 })); band.rotation.x = Math.PI / 2; band.position.y = 0.55; P.head.add(band);
  const bt = bibTex(i + '-0');
  const bib = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.98), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.7, side: THREE.DoubleSide }));
  bib.position.set(0, 1.85, 1.02); bib.rotation.x = -0.12; P.bodyPivot.add(bib);
  return { g, P, bt };
}

export function makeTrack() {
  const set = makeSet('track', { fov: 30, shadow: 18, key: 2.1, keyPos: [8, 16, 10], hemi: 1.1, sky: '#f4f9ff', ground: '#6f8f5a', rim: 1.1, fog: ['#eaf3f8', 60, 150], S: { ...TR_CAM.wide, drift: 0.6 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { xa: -6, xb: -2, run: 0, tape: 0, names: 0, l_a: 0, l_b: 0, l_tape: 0, l_cross: 0 });
  nightSpot(set, -8, 0, { r: 5, h: 16, k: 0.7 }); nightSpot(set, 8, 0, { r: 5, h: 16, k: 0.7 });
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), std('#7fae5c', { roughness: 0.95 })); grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true; sc.add(grass);
  const tt = trackTex(); tt.repeat.set(12, 1);
  const trk = new THREE.Mesh(new THREE.PlaneGeometry(220, 4.8), std('#ffffff', { map: tt, roughness: 0.85 })); trk.rotation.x = -Math.PI / 2; trk.position.y = 0.02; trk.receiveShadow = true; sc.add(trk);
  // gradas
  const crowd = crowdTex(); crowd.repeat.set(10, 1);
  for (let r = 0; r < 4; r++) { const st = new THREE.Mesh(new THREE.BoxGeometry(220, 1.2, 1.6), std('#ffffff', { map: crowd, roughness: 0.9 })); st.position.set(0, 0.6 + r * 1.2, -7 - r * 1.6); st.receiveShadow = true; sc.add(st); }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(220, 0.3, 7), std('#e8edf2')); roof.position.set(0, 8.4, -9.5); sc.add(roof);
  // marcas de distancia en la pista
  const markM = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  for (let x = -100; x <= 100; x += 10) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 4.8), markM); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03, 0); sc.add(m); }
  // corredores
  const A = runner(0), B = runner(1); sc.add(A.g, B.g);
  A.g.position.z = LANE_A; B.g.position.z = LANE_B;
  // cinta métrica
  const tapeM = phys('#F7D046', { roughness: 0.4, emissive: '#F7D046', emissiveIntensity: 0.2 }); tapeM.userData = { nightGlow: 0.6, nightGlowColor: '#F7D046' };
  const tape = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.5), tapeM); tape.position.set(0, 1.25, 0); tape.userData.noNight = true; sc.add(tape);
  const ticks = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: canvasTex(512, 64, (c, w, h) => { c.fillStyle = '#0B2236'; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 3, x % 64 ? 18 : 34); }, { repeat: true }), transparent: true })); ticks.rotation.x = -Math.PI / 2; ticks.position.set(0, 1.30, 0); sc.add(ticks);
  sc.traverse((m) => { if (m.isMesh && m !== grass && m !== trk) m.castShadow = true; });

  const la = addLabel(set, '<b class="tn">EMA 50</b><small>rápida: reacciona a cada cambio de ritmo</small>', () => A.g.localToWorld(new THREE.Vector3(0, 3.0, 0)), 'l_a', 'light');
  const lb = addLabel(set, '<b class="tn">EMA 200</b><small>lenta y constante</small>', () => B.g.localToWorld(new THREE.Vector3(0, 3.0, 0)), 'l_b', 'light');
  const lt = addLabel(set, '<b>Distancia = MACD</b><small class="tv"></small>', () => new THREE.Vector3((S.xa + S.xb) / 2, 1.5, 0), 'l_tape', 'light', { ay: 0, dy: 20 });
  addLabel(set, '<b>¡Cruce dorado!</b><small>el rápido rebasa al lento</small>', () => new THREE.Vector3(S.xb, 4.6, 0), 'l_cross', 'light');
  set.tapeText = lt.querySelector('.tv');
  let lastNames = -1;

  set.update = (time) => {
    const nm = Math.round(S.names);
    if (nm !== lastNames) { lastNames = nm; A.bt.userData.job.redraw('0-' + nm); B.bt.userData.job.redraw('1-' + nm); la.querySelector('.tn').textContent = NAMES[nm][0]; lb.querySelector('.tn').textContent = NAMES[nm][1]; }
    const run = clamp(S.run);
    [[A, S.xa, 9.5], [B, S.xb, 7.8]].forEach(([R, x, f], k) => {
      R.g.position.x = x;
      R.g.rotation.y = Math.PI / 2 - 0.55;
      const ph = time * f + k * 1.7, s = Math.sin(ph);
      R.P.bodyPivot.position.y = Math.abs(s) * 0.35 * run;
      R.P.bodyPivot.rotation.z = -0.16 * run;
      R.P.armL.rotation.x = s * 0.9 * run; R.P.armR.rotation.x = -s * 0.9 * run;
      R.P.headPivot.rotation.x = 0.06 * run;
    });
    const tp = clamp(S.tape), x0 = Math.min(S.xa, S.xb), x1 = Math.max(S.xa, S.xb), len = Math.max(0.01, x1 - x0);
    tape.visible = ticks.visible = tp > 0.01;
    tape.scale.x = len * tp; tape.position.x = x0 + (len * tp) / 2; ticks.scale.x = len * tp; ticks.position.x = tape.position.x; ticks.material.map.repeat.x = len / 4;
  };
  return set;
}
