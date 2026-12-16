// Set «desk»: la mesa de análisis de VALU. Tres monitores con gráficas de Trigal dibujadas con los mismos datos y
// fórmulas de la presentación (velas + EMA 50/200 · RSI y MACD · libro de órdenes), ventana con la ciudad (día y noche),
// lámpara, taza y planta. De día y de noche (S.night lo pone open()).
// Parámetros: scr (brillo de pantallas) · lamp · focus (0 nada · 1 izquierda · 2 centro · 3 derecha) · l_m0, l_m1, l_m2
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, roundedBox, std, phys, prng, clamp, addLabel } from './kit.js';
import { FS } from './props.js';
import { TRIGAL, IDX } from '../data.js';
import { ema, rsi, macd } from '../ta.js';

export const DK_CAM = {
  wide: { az: 0, el: 9, dist: 15, tx: 0, ty: 3.5, tz: 0, shift: 0 },
  right: { az: -10, el: 8, dist: 15, tx: 0.4, ty: 3.5, tz: 0, shift: 420 },
  screens: { az: 0, el: 3, dist: 8.6, tx: 0, ty: 3.75, tz: -0.6, shift: 0 },
  center: { az: 0, el: 2, dist: 5.2, tx: 0, ty: 3.8, tz: -0.9, shift: 0 },
  side: { az: -30, el: 10, dist: 12, tx: 0.6, ty: 3.4, tz: 0, shift: 0 },
  coverIn: { az: 26, el: 4, dist: 7, tx: -1.4, ty: 3.6, tz: 0, shift: 0 },
  cover: { az: -18, el: 7, dist: 13, tx: 0.4, ty: 3.4, tz: 0, shift: 560 },
};
const UP = '#089981', DN = '#F23645', BG = '#131722', GRID = '#2A2E39';
const C = TRIGAL.c, A = 290, B = 420;
const E50 = ema(C, 50), E200 = ema(C, 200), R = rsi(C, 14), MD = macd(C, 12, 26, 9);

function chartTex() {
  return canvasTex(1024, 600, (g, W, H) => {
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    const lo = 92, hi = 116, y = (p) => 40 + (1 - (p - lo) / (hi - lo)) * (H - 150), n = B - A, bw = (W - 90) / n, x = (i) => 10 + (i - A + 0.5) * bw;
    g.strokeStyle = GRID; g.lineWidth = 1.5; for (let p = 94; p <= 114; p += 4) { g.beginPath(); g.moveTo(0, y(p)); g.lineTo(W - 80, y(p)); g.stroke(); g.fillStyle = '#787B86'; g.font = FS(18, 600); g.fillText(p, W - 70, y(p) + 6); }
    // volumen
    const vmax = Math.max(...TRIGAL.v.slice(A, B));
    for (let i = A; i < B; i++) { const h = (TRIGAL.v[i] / vmax) * 80; g.fillStyle = C[i] >= TRIGAL.o[i] ? 'rgba(8,153,129,.45)' : 'rgba(242,54,69,.45)'; g.fillRect(x(i) - bw * 0.35, H - 20 - h, bw * 0.7, h); }
    for (let i = A; i < B; i++) {
      const col = C[i] >= TRIGAL.o[i] ? UP : DN; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(x(i), y(TRIGAL.h[i])); g.lineTo(x(i), y(TRIGAL.l[i])); g.stroke();
      const t = y(Math.max(TRIGAL.o[i], C[i])), b = y(Math.min(TRIGAL.o[i], C[i])); g.fillRect(x(i) - bw * 0.34, t, bw * 0.68, Math.max(1.5, b - t));
    }
    const line = (arr, col) => { g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); for (let i = A; i < B; i++) { const f = i === A ? 'moveTo' : 'lineTo'; g[f](x(i), y(arr[i])); } g.stroke(); };
    line(E50, '#F7A21B'); line(E200, '#2962FF');
    g.strokeStyle = 'rgba(8,153,129,.9)'; g.setLineDash([10, 8]); g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, y(100)); g.lineTo(W - 80, y(100)); g.stroke(); g.setLineDash([]);
    g.fillStyle = UP; roundRectPath(g, W - 80, y(C[B - 1]) - 14, 76, 28, 5); g.fill(); g.fillStyle = '#fff'; g.font = FS(17, 700); g.fillText(C[B - 1].toFixed(2), W - 74, y(C[B - 1]) + 6);
    g.fillStyle = '#D1D4DC'; g.font = FS(22, 700); g.fillText('TRIGAL · 1D', 16, 30); g.fillStyle = '#F7A21B'; g.fillText('EMA 50', 180, 30); g.fillStyle = '#2962FF'; g.fillText('EMA 200', 290, 30);
  });
}
function indTex() {
  return canvasTex(1024, 600, (g, W, H) => {
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    const n = B - A, bw = (W - 90) / n, x = (i) => 10 + (i - A + 0.5) * bw;
    // RSI arriba
    const ry = (v) => 50 + (1 - v / 100) * 230;
    g.fillStyle = 'rgba(126,87,194,.12)'; g.fillRect(0, ry(70), W - 80, ry(30) - ry(70));
    g.strokeStyle = '#787B86'; g.setLineDash([8, 8]); g.lineWidth = 1.5; [70, 50, 30].forEach((v) => { g.beginPath(); g.moveTo(0, ry(v)); g.lineTo(W - 80, ry(v)); g.stroke(); g.fillStyle = '#787B86'; g.font = FS(18, 600); g.fillText(v, W - 60, ry(v) + 6); }); g.setLineDash([]);
    g.strokeStyle = '#7E57C2'; g.lineWidth = 3; g.beginPath(); for (let i = A; i < B; i++) g[i === A ? 'moveTo' : 'lineTo'](x(i), ry(R[i])); g.stroke();
    g.fillStyle = '#D1D4DC'; g.font = FS(22, 700); g.fillText('RSI 14', 16, 34);
    // MACD abajo
    const mx = 3.2, my = (v) => 455 - (v / mx) * 120;
    g.strokeStyle = GRID; g.beginPath(); g.moveTo(0, my(0)); g.lineTo(W - 80, my(0)); g.stroke();
    for (let i = A; i < B; i++) { const v = MD.hist[i], pv = MD.hist[i - 1]; g.fillStyle = v >= 0 ? (pv < v ? '#26A69A' : '#B2DFDB') : (pv < v ? '#FFCDD2' : '#FF5252'); const t = Math.min(my(0), my(v)); g.fillRect(x(i) - bw * 0.32, t, bw * 0.64, Math.abs(my(v) - my(0))); }
    const ln = (arr, col) => { g.strokeStyle = col; g.lineWidth = 2.6; g.beginPath(); for (let i = A; i < B; i++) g[i === A ? 'moveTo' : 'lineTo'](x(i), my(arr[i])); g.stroke(); };
    ln(MD.line, '#2962FF'); ln(MD.signal, '#FF6D00');
    g.fillStyle = '#D1D4DC'; g.font = FS(22, 700); g.fillText('MACD 12 26 9', 16, 330);
  });
}
function bookTex() {
  return canvasTex(1024, 600, (g, W, H) => {
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    g.fillStyle = '#D1D4DC'; g.font = FS(26, 700); g.fillText('Libro de órdenes · TRIGAL', 30, 46);
    const asks = [[100.6, 900], [100.4, 600], [100.2, 300]], bids = [[100.0, 500], [99.8, 800], [99.6, 1100]];
    const row = (y, p, q, col, bg) => { g.fillStyle = bg; g.fillRect(30, y - 30, (q / 1100) * 520, 42); g.fillStyle = col; g.font = FS(28, 700); g.fillText(p.toFixed(2), 40, y); g.fillStyle = '#D1D4DC'; g.fillText(q.toLocaleString('es-MX'), 400, y); };
    asks.forEach(([p, q], k) => row(110 + k * 56, p, q, DN, 'rgba(242,54,69,.16)'));
    bids.forEach(([p, q], k) => row(300 + k * 56, p, q, UP, 'rgba(8,153,129,.16)'));
    g.fillStyle = '#2A2E39'; roundRectPath(g, 600, 90, 390, 400, 22); g.fill();
    g.fillStyle = '#D1D4DC'; g.font = FS(26, 700); g.fillText('Orden limitada', 630, 140);
    [['Compra', '250 acc.'], ['Precio', '$100.00'], ['Stop', '$96.00'], ['Objetivo', '$112.00']].forEach(([a, b], k) => { g.fillStyle = '#787B86'; g.font = FS(24, 600); g.fillText(a, 630, 200 + k * 58); g.fillStyle = '#fff'; g.font = FS(26, 700); g.fillText(b, 800, 200 + k * 58); });
    g.fillStyle = UP; roundRectPath(g, 630, 420, 330, 52, 14); g.fill(); g.fillStyle = '#fff'; g.font = FS(26, 700); g.textAlign = 'center'; g.fillText('Colocar orden', 795, 455); g.textAlign = 'left';
  });
}
function cityTex(night) {
  return canvasTex(1024, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    if (night) { g.addColorStop(0, '#081530'); g.addColorStop(0.65, '#1b2d55'); g.addColorStop(1, '#3a3560'); } else { g.addColorStop(0, '#9fd2f5'); g.addColorStop(0.7, '#d8eefb'); g.addColorStop(1, '#f4f9fd'); }
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const r = prng(night ? 3 : 4);
    for (let i = 0; i < 26; i++) {
      const bw = 30 + r() * 60, bh = 90 + r() * 280, x = r() * w, y = h - bh;
      c.fillStyle = night ? `rgba(${12 + r() * 14},${20 + r() * 20},${46 + r() * 30},1)` : `rgba(${150 + r() * 40},${175 + r() * 30},${200 + r() * 25},1)`; c.fillRect(x, y, bw, bh);
      for (let yy = y + 10; yy < h - 8; yy += 16) for (let xx = x + 6; xx < x + bw - 6; xx += 12) if (r() < (night ? 0.45 : 0.25)) { c.fillStyle = night ? `rgba(255,${200 + r() * 40},${120 + r() * 60},${0.5 + r() * 0.5})` : 'rgba(255,255,255,.55)'; c.fillRect(xx, yy, 6, 8); }
    }
  });
}

function monitor(tex, w = 3.0, h = 1.75) {
  const g = new THREE.Group();
  const bez = new THREE.Mesh(roundedBox(w + 0.14, h + 0.14, 0.1, 0.04, 3), std('#15171c', { roughness: 0.4, metalness: 0.3 })); g.add(bez);
  const scrM = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), scrM); scr.position.z = 0.056; scr.userData.noNight = true; g.add(scr);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.7, 0.08), std('#2a2d33', { metalness: 0.6, roughness: 0.35 })); neck.position.set(0, -h / 2 - 0.3, -0.08); g.add(neck);
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.5), std('#2a2d33', { metalness: 0.6, roughness: 0.35 })); foot.position.set(0, -h / 2 - 0.65, 0.05); g.add(foot);
  g.userData = { scrM, scr };
  return g;
}

export function makeDesk() {
  const set = makeSet('desk', { fov: 30, shadow: 10, key: 1.7, keyColor: '#fff1dc', keyPos: [-5, 10, 7], hemi: 1.0, sky: '#f6fbff', ground: '#9fb0c0', rim: 1.1, fog: ['#eef4f9', 30, 70], S: { ...DK_CAM.wide, drift: 0.7 }, dragK: 0.35 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { scr: 1, lamp: 1, focus: 0, l_m0: 0, l_m1: 0, l_m2: 0 });
  nightSpot(set, 0, 0.6, { r: 3.2, h: 8, k: 0.6 });
  // piso de madera y muro con ventana
  const wood = canvasTex(512, 512, (c, w, h) => { const r = prng(9); for (let i = 0; i < 6; i++) { const b = 150 + r() * 25; c.fillStyle = `rgb(${b + 40},${b},${b - 40})`; c.fillRect((i * w) / 6, 0, w / 6, h); c.fillStyle = 'rgba(60,35,15,.25)'; c.fillRect((i * w) / 6, 0, 2, h); } }, { repeat: true }); wood.repeat.set(6, 6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), std('#ffffff', { map: wood, roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wallM = std('#e9eef3', { roughness: 0.9 });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), wallM); wall.position.set(0, 7, -4); wall.receiveShadow = true; sc.add(wall);
  const win = new THREE.Group(); win.position.set(0, 6.3, -3.95); sc.add(win);
  const dayM = new THREE.MeshBasicMaterial({ map: cityTex(false), toneMapped: false }), nightM = new THREE.MeshBasicMaterial({ map: cityTex(true), toneMapped: false, transparent: true, opacity: 0 });
  const wd = new THREE.Mesh(new THREE.PlaneGeometry(11, 5), dayM); wd.userData.noNight = true; win.add(wd);
  const wn = new THREE.Mesh(new THREE.PlaneGeometry(11, 5), nightM); wn.position.z = 0.01; wn.userData.noNight = true; win.add(wn);
  const frM = std('#ffffff', { roughness: 0.4 });
  [[0, 2.55, 11.4, 0.16], [0, -2.55, 11.4, 0.16], [-5.6, 0, 0.16, 5.2], [5.6, 0, 0.16, 5.2], [-1.85, 0, 0.1, 5], [1.85, 0, 0.1, 5]].forEach(([x, y, w, h]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.16), frM); f.position.set(x, y, 0.06); win.add(f); });
  // escritorio
  const deskM = std('#c79a6b', { roughness: 0.5 }), legM = std('#2a2d33', { metalness: 0.5, roughness: 0.4 });
  const top = new THREE.Mesh(roundedBox(9, 0.14, 2.8, 0.05, 3), deskM); top.position.set(0, 2.4, -0.6); top.castShadow = true; top.receiveShadow = true; sc.add(top);
  [[-4.2, -1.7], [4.2, -1.7], [-4.2, 0.5], [4.2, 0.5]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.33, 0.1), legM); l.position.set(x, 1.16, z); l.castShadow = true; sc.add(l); });
  // monitores
  const texs = [indTex(), chartTex(), bookTex()];
  const mons = texs.map((t, k) => { const m = monitor(t); const a = (1 - k) * 0.42; m.position.set((k - 1) * 3.05 * Math.cos(a * 0.5), 3.85, -1.2 + Math.abs(k - 1) * 0.45); m.rotation.y = a; sc.add(m); return m; });
  // teclado, ratón, taza, planta y lámpara
  const kb = new THREE.Mesh(roundedBox(2.2, 0.06, 0.7, 0.03, 2), std('#e8ebef', { roughness: 0.5 })); kb.position.set(0, 2.51, 0.3); sc.add(kb);
  const ms = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.12, 4, 10), std('#e8ebef')); ms.rotation.x = Math.PI / 2; ms.scale.y = 0.5; ms.position.set(1.6, 2.52, 0.35); sc.add(ms);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.36, 24), phys('#1A84C4', { clearcoat: 0.8, roughness: 0.3 })); mug.position.set(-2.6, 2.65, 0.25); mug.castShadow = true; sc.add(mug);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.5, 20), std('#f4efe8')); pot.position.set(3.9, 2.72, -1.4); sc.add(pot);
  const lr = prng(3); for (let i = 0; i < 9; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), std('#2E9E7A', { roughness: 0.7 })); lf.scale.set(0.6, 1.5, 0.3); const a = (i / 9) * Math.PI * 2; lf.position.set(3.9 + Math.cos(a) * 0.2, 3.2 + lr() * 0.3, -1.4 + Math.sin(a) * 0.2); lf.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * 0.5); sc.add(lf); }
  const lampG = new THREE.Group(); lampG.position.set(-4.0, 2.47, -1.5); sc.add(lampG);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 8), legM); arm.position.set(0.3, 0.85, 0); arm.rotation.z = -0.35; lampG.add(arm);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.42, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#2a2d33', side: THREE.DoubleSide, emissive: '#ffcf8a', emissiveIntensity: 0.1 })); shade.position.set(0.65, 1.72, 0.1); shade.rotation.z = 0.6; lampG.add(shade);
  const bulb = new THREE.PointLight('#ffc27a', 0, 7, 1.6); bulb.position.set(-3.2, 3.9, -1.2); sc.add(bulb);
  const glow = new THREE.PointLight('#5f8bff', 0, 7, 2); glow.position.set(0, 3.8, 0.4); sc.add(glow);
  sc.traverse((m) => { if (m.isMesh && m !== floor && m !== wall) m.castShadow = true; });

  addLabel(set, '<b>RSI y MACD</b><small>el impulso</small>', () => mons[0].localToWorld(new THREE.Vector3(0, 1.15, 0)), 'l_m0', 'light');
  addLabel(set, '<b>Velas y medias</b><small>la tendencia</small>', () => mons[1].localToWorld(new THREE.Vector3(0, 1.15, 0)), 'l_m1', 'light');
  addLabel(set, '<b>La orden</b><small>precio, stop y objetivo</small>', () => mons[2].localToWorld(new THREE.Vector3(0, 1.15, 0)), 'l_m2', 'light');

  set.update = (time) => {
    const n = clamp(S.night), sb = clamp(S.scr);
    nightM.opacity = n;
    bulb.intensity = 9 * n * S.lamp; shade.material.emissiveIntensity = 0.1 + 0.9 * n * S.lamp;
    glow.intensity = 5 * n * sb * (0.92 + 0.08 * Math.sin(time * 2.3));
    const f = Math.round(S.focus);
    mons.forEach((m, k) => { const on = !f || f === k + 1; m.userData.scrM.color.setScalar((0.25 + 0.75 * sb) * (on ? 1 : 0.45)); });
  };
  return set;
}
