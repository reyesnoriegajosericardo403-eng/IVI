// Set «candles»: el valle de las velas. 81 velas gigantes de la serie «sr» (rebota entre 94 y 106, rompe el techo con
// volumen y regresa a probarlo como piso). Atrás, una pared-gráfica con su escala de precios; adelante, el volumen.
// Dos losas de vidrio marcan el soporte (verde) y la resistencia (roja); una pelota recorre el precio rebotando.
// Parámetros: grow (0→1 aparecen las velas de izquierda a derecha) · sup · res (losas) · flip (el techo de ayer se vuelve
// piso: la losa de la derecha pasa de roja a verde) · ball (0→1 recorrido de la pelota) · vol (barras de volumen) · hot
// (resalta el volumen del rompimiento) · l_sup, l_res, l_flip, l_vol, l_brk (etiquetas)
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, clamp, back, addLabel } from './kit.js';
import { FT, FS } from './props.js';
import { SERIES } from '../data.js';

const SR = SERIES.sr, N = SR.n, DX = 0.62, X0 = -((N - 1) * DX) / 2;
export const CX = (i) => X0 + i * DX;
export const PY = (p) => (p - 86) * 0.5;
const BRK = 57; // la losa del techo se parte aquí: a la derecha es la que cambia de color
const VK = 2.0 / Math.max(...SR.v);
export const CN_CAM = {
  wide: { az: 0, el: 9, dist: 60, tx: 0, ty: 9.5, tz: 0, shift: 0 },
  right: { az: -6, el: 9, dist: 58, tx: 2, ty: 9.5, tz: 0, shift: 340 },
  range: { az: 8, el: 8, dist: 42, tx: -9, ty: 8.4, tz: 0, shift: 0 },
  brk: { az: -14, el: 8, dist: 30, tx: 12, ty: 9.2, tz: 0, shift: 0 },
  vol: { az: -10, el: 14, dist: 32, tx: 10, ty: 6, tz: 0, shift: 0 },
  low: { az: 24, el: 3, dist: 22, tx: -12, ty: 6.5, tz: 0, shift: 0 },
  coverIn: { az: 34, el: 4, dist: 16, tx: -14, ty: 6.5, tz: 0, shift: 0 },
  cover: { az: -16, el: 7, dist: 40, tx: 4, ty: 9, tz: 0, shift: 520 },
};
// recorrido de la pelota: rebota entre el piso y el techo, rompe arriba y regresa a probar el piso nuevo
const PATH = [[0, 100], [8, 106], [18, 94], [28, 106], [38, 94], [48, 106], [54, 100], [61, 109], [66, 112], [72, 106], [80, 115]];
function ballAt(i) {
  for (let k = 0; k < PATH.length - 1; k++) {
    const [a, pa] = PATH[k], [b, pb] = PATH[k + 1];
    if (i <= b) { const u = clamp((i - a) / (b - a)); const k2 = pb > pa ? 1 - (1 - u) * (1 - u) : u * u; return pa + (pb - pa) * k2; }
  }
  return PATH[PATH.length - 1][1];
}

function wallTex(dark) {
  return canvasTex(2048, 1024, (c, W, H) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
    // la pared mide 60 × 18 unidades: y = 0 abajo, precio p → PY(p)
    const yOf = (p) => H - (PY(p) / 18) * H;
    for (let p = 88; p <= 120; p += 2) {
      const y = yOf(p);
      c.strokeStyle = p % 4 === 0 ? 'rgba(11,34,54,.14)' : 'rgba(11,34,54,.06)'; c.lineWidth = p % 4 === 0 ? 3 : 2;
      c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
      if (p % 4 === 0) { c.fillStyle = 'rgba(11,34,54,.55)'; c.font = FS(30, 700); c.textAlign = 'right'; c.fillText(p.toFixed(0), W - 18, y - 8); }
    }
    for (let x = 0; x < W; x += 128) { c.strokeStyle = 'rgba(11,34,54,.05)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  });
}
function floorTex() {
  return canvasTex(512, 512, (c, W, H) => {
    c.fillStyle = '#eef3f8'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(11,34,54,.08)'; c.lineWidth = 3;
    for (let k = 0; k <= 4; k++) { const v = (k / 4) * W; c.beginPath(); c.moveTo(v, 0); c.lineTo(v, H); c.stroke(); c.beginPath(); c.moveTo(0, v); c.lineTo(W, v); c.stroke(); }
  }, { repeat: true });
}
function tagTex(txt, col) {
  return canvasTex(256, 96, (c, W, H) => { c.fillStyle = col; roundRectPath(c, 4, 8, W - 8, H - 16, 18); c.fill(); c.fillStyle = '#fff'; c.font = FT(46); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, H / 2 + 2); });
}

export function makeCandles() {
  const set = makeSet('candles', { fov: 30, shadow: 34, key: 2.0, keyPos: [10, 26, 18], hemi: 1.1, sky: '#f4f9ff', ground: '#b9cad8', rim: 1.1, fog: ['#eef4fa', 80, 170], S: { ...CN_CAM.wide, drift: 0.7 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { grow: 1, sup: 0, res: 0, flip: 0, ball: 0, vol: 0, hot: 0, l_sup: 0, l_res: 0, l_flip: 0, l_vol: 0, l_brk: 0 });
  nightSpot(set, CX(20), 2, { r: 7, h: 22, k: 0.7 }); nightSpot(set, CX(62), 2, { r: 7, h: 22, k: 0.9 });

  const ft = floorTex(); ft.repeat.set(20, 12);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), std('#ffffff', { map: ft, roughness: 0.75 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 18), new THREE.MeshStandardMaterial({ map: wallTex(), roughness: 0.9 }));
  wall.position.set(0, 9, -3.6); wall.receiveShadow = true; wall.userData.nightSurface = true; wall.userData.nightWall = true; sc.add(wall);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(56, 0.3, 4.6), std('#f8fbfd', { roughness: 0.5 })); plinth.position.set(0, 0.15, -0.4); plinth.receiveShadow = true; sc.add(plinth);

  // velas
  const mUp = phys('#089981', { roughness: 0.3, clearcoat: 0.7 }), mDn = phys('#F23645', { roughness: 0.3, clearcoat: 0.7 });
  mUp.userData = { nightGlow: 0.55, nightGlowColor: '#0bd1ae' }; mDn.userData = { nightGlow: 0.55, nightGlowColor: '#ff4d5e' };
  const bodyG = new THREE.BoxGeometry(0.44, 1, 0.44); bodyG.translate(0, 0.5, 0);
  const wickG = new THREE.CylinderGeometry(0.05, 0.05, 1, 8); wickG.translate(0, 0.5, 0);
  const cs = [];
  for (let i = 0; i < N; i++) {
    const up = SR.c[i] >= SR.o[i], m = up ? mUp : mDn, g = new THREE.Group();
    const lo = Math.min(SR.o[i], SR.c[i]), hi = Math.max(SR.o[i], SR.c[i]);
    const b = new THREE.Mesh(bodyG, m); b.position.y = PY(lo); b.scale.y = Math.max(0.06, PY(hi) - PY(lo)); b.castShadow = true; g.add(b);
    const w = new THREE.Mesh(wickG, m); w.position.y = PY(SR.l[i]); w.scale.y = PY(SR.h[i]) - PY(SR.l[i]); g.add(w);
    g.position.set(CX(i), 0, 0); sc.add(g); cs.push(g);
  }
  // volumen (adelante, en el piso)
  const vM = std('#9fb3c4', { roughness: 0.5 }), vHot = phys('#F7A21B', { roughness: 0.3, emissive: '#F7A21B', emissiveIntensity: 0 });
  vHot.userData = { nightGlow: 0.6, nightGlowColor: '#F7A21B' };
  const vols = SR.v.map((v, i) => { const hot = i >= 59 && i <= 61; const b = new THREE.Mesh(bodyG, hot ? vHot : vM); b.position.set(CX(i), 0.3, 2.4); b.scale.set(1, Math.max(0.02, v * VK), 1); b.userData.h = v * VK; b.userData.hot = hot; b.castShadow = true; sc.add(b); return b; });
  // losas de vidrio
  const slab = (col, x0, x1, p) => {
    const m = new THREE.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0, roughness: 0.15, clearcoat: 1, emissive: col, emissiveIntensity: 0.25, depthWrite: false });
    m.userData = { nightGlow: 0.8, nightGlowColor: col };
    const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.1, 3.4), m); s.position.set((x0 + x1) / 2, PY(p), -0.1); s.renderOrder = 4; s.userData.noNight = true; sc.add(s);
    const e = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, toneMapped: false })); e.position.set((x0 + x1) / 2, PY(p), 1.62); e.userData.noNight = true; sc.add(e);
    return { s, e, m };
  };
  const xa = CX(0) - 0.6, xb = CX(BRK), xc = CX(N - 1) + 0.6;
  const supS = slab('#089981', xa, xb, 94);
  const resA = slab('#F23645', xa, xb, 106), resB = slab('#F23645', xb, xc, 106);
  const cRed = new THREE.Color('#F23645'), cGrn = new THREE.Color('#089981');
  // pelota
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 24), phys('#ffffff', { roughness: 0.2, clearcoat: 1, emissive: '#F7A21B', emissiveIntensity: 0.12 }));
  ball.castShadow = true; ball.visible = false; sc.add(ball);
  const ballSh = new THREE.Mesh(new THREE.CircleGeometry(0.7, 32), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0, depthWrite: false })); ballSh.rotation.x = -Math.PI / 2; ballSh.position.y = 0.32; sc.add(ballSh);
  // placas de precio en la pared
  [[94, '94', '#089981'], [106, '106', '#F23645']].forEach(([p, t, c]) => { const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.82), new THREE.MeshBasicMaterial({ map: tagTex(t, c), transparent: true, toneMapped: false, opacity: 0 })); pl.position.set(31.6, PY(p), -3.5); pl.userData.noNight = true; sc.add(pl); (p === 94 ? supS : resA).tag = pl; });

  addLabel(set, '<b>Soporte</b><small>el piso donde los compradores detienen la caída</small>', new THREE.Vector3(CX(8), PY(94) - 0.6, 1.8), 'l_sup', 'light', { ay: 0 });
  addLabel(set, '<b>Resistencia</b><small>el techo donde los vendedores frenan la subida</small>', new THREE.Vector3(CX(14), PY(106) + 1.6, 1.8), 'l_res', 'light');
  addLabel(set, '<b>El techo de ayer…</b><small>…es el piso de hoy</small>', new THREE.Vector3(CX(72), PY(106) - 0.8, 1.8), 'l_flip', 'light', { ay: 0 });
  addLabel(set, '<b>Volumen ×2.45</b><small>todo el estadio de pie</small>', new THREE.Vector3(CX(60), 3.0, 2.4), 'l_vol', 'light');
  addLabel(set, '<b>Rompimiento</b>', new THREE.Vector3(CX(60), PY(112) + 1.2, 0), 'l_brk', 'light');

  set.update = (time) => {
    const g = clamp(S.grow);
    cs.forEach((c, i) => { const k = back(clamp(g * (N + 8) / 8 - i / 8)); c.scale.set(1, Math.max(0.001, k), 1); c.visible = k > 0.002; });
    const vk = clamp(S.vol);
    vols.forEach((b, i) => { const k = back(clamp(vk * 1.6 - (i / N) * 0.6)); b.scale.y = Math.max(0.001, b.userData.h * k); b.visible = k > 0.002; if (b.userData.hot) b.material.emissiveIntensity = clamp(S.hot) * (0.5 + 0.25 * Math.sin(time * 5)); });
    const so = clamp(S.sup), ro = clamp(S.res), fl = clamp(S.flip);
    supS.m.opacity = so * 0.42; supS.e.material.opacity = so; if (supS.tag) supS.tag.material.opacity = so;
    resA.m.opacity = ro * 0.42; resA.e.material.opacity = ro; if (resA.tag) resA.tag.material.opacity = ro;
    resB.m.opacity = ro * 0.42; resB.e.material.opacity = ro;
    const cc = cRed.clone().lerp(cGrn, fl); resB.m.color.copy(cc); resB.m.emissive.copy(cc); resB.e.material.color.copy(cc);
    resB.m.userData.nightGlowColor = '#' + cc.getHexString();
    const bk = clamp(S.ball);
    ball.visible = bk > 0.001 && bk < 0.999;
    if (ball.visible) {
      const i = bk * (N - 1), p = ballAt(i), R = 0.62;
      // dentro del rango la pelota toca el piso (centro arriba del vidrio) y el techo (centro abajo); después del rompimiento va encima
      const inR = PY(94) + R + ((p - 94) / 12) * (PY(106) - PY(94) - 2 * R), above = PY(p) + R, b = clamp((i - 54) / 7);
      ball.position.set(CX(i), inR * (1 - b) + above * b, 0.2); ball.rotation.z = -i * 1.4;
      ballSh.position.set(ball.position.x, 0.32, 0.2); ballSh.material.opacity = 0.18;
    }
    else ballSh.material.opacity = 0;
  };
  return set;
}
