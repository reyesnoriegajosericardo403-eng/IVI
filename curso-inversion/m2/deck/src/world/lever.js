// Set «lever»: apalancamiento como una tabla sobre una gráfica.
// El LARGO de la tabla es el dinero que mueves. La bisagra está en 0 %; el mercado inclina la tabla (el ángulo es el
// movimiento del mercado) y la ALTURA de la punta es lo que ganas o pierdes, medido en % de TU dinero.
//  · Tabla corta (solo tus $1,000): mercado ±10 % → la punta llega a ±10 %.
//  · La tabla se alarga 10× con la parte prestada (otro color): el mismo ±10 % lleva la punta a ±100 %.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, clamp, back, addLabel } from './kit.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
export const LV = { Y0: 4.6, HX: -6.7, LL: 13.4, LS: 1.34, H: 3.6 };
const { Y0, HX, LL, LS, H } = LV;
const TH = Math.asin(H / LL); // inclinación que equivale a «mercado ±10 %»
const PW = 15.6, PH = 8.8, PX = HX + PW / 2 - 0.9, PZ = -0.9;
const P10 = H / 10;

function panelTex() {
  const s = 100, W = PW * s, Hh = PH * s, y0 = Hh / 2;
  return canvasTex(W, Hh, (c) => {
    c.fillStyle = 'rgba(255,255,255,.96)'; roundRectPath(c, 0, 0, W, Hh, 40); c.fill();
    c.save(); roundRectPath(c, 0, 0, W, Hh, 40); c.clip();
    let g = c.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, 'rgba(46,170,106,.16)'); g.addColorStop(1, 'rgba(46,170,106,.03)'); c.fillStyle = g; c.fillRect(0, 0, W, y0);
    g = c.createLinearGradient(0, y0, 0, Hh); g.addColorStop(0, 'rgba(210,70,63,.03)'); g.addColorStop(1, 'rgba(210,70,63,.16)'); c.fillStyle = g; c.fillRect(0, y0, W, Hh - y0);
    c.restore();
    c.strokeStyle = 'rgba(11,34,54,.06)'; c.lineWidth = 2;
    for (let x = s; x < W; x += s) { c.beginPath(); c.moveTo(x, 20); c.lineTo(x, Hh - 20); c.stroke(); }
    for (let k = -10; k <= 10; k++) {
      const y = y0 - k * P10 * s; const a = Math.abs(k);
      c.strokeStyle = k === 0 ? '#0B2236' : a === 10 ? (k > 0 ? 'rgba(31,138,82,.7)' : 'rgba(192,57,43,.7)') : a === 5 ? 'rgba(11,34,54,.22)' : a === 1 ? (k > 0 ? 'rgba(31,138,82,.55)' : 'rgba(192,57,43,.55)') : 'rgba(11,34,54,.08)';
      c.lineWidth = k === 0 ? 5 : a === 10 || a === 1 ? 4 : a === 5 ? 3 : 2;
      c.setLineDash(a === 1 ? [14, 10] : []);
      c.beginPath(); c.moveTo(24, y); c.lineTo(W - 24, y); c.stroke();
    }
    c.setLineDash([]);
    c.fillStyle = 'rgba(11,34,54,.55)'; c.font = F(800, 30); c.fillText('GANANCIA O PÉRDIDA DE TU DINERO', 44, 58);
  });
}

export function makeLever() {
  const set = makeSet('lever', { fov: 30, shadow: 14, key: 2.3, keyPos: [3, 12, 12], hemi: 1.1, sky: '#ffffff', ground: '#6a7a8a', rim: 1.0, S: { az: 0, el: 6, dist: 27, tx: 0, ty: Y0, drift: 0.5 }, dragK: 0.3 });
  const S = set.S; Object.assign(S, { show: 0, ext: 0, tilt: 0, crash: 0, lvl: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const ALL = new THREE.Group(); sc.add(ALL);

  // la gráfica de fondo
  const board = new THREE.Mesh(roundedBox(PW + 0.3, PH + 0.3, 0.2, 0.08), std('#dfe7ee', { roughness: 0.6 })); board.position.set(PX, Y0, PZ - 0.12); ALL.add(board);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: panelTex(), transparent: true })); panel.position.set(PX, Y0, PZ + 0.02); ALL.add(panel);
  [-1, 1].forEach((k) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, Y0 - PH / 2 + 0.2, 12), std('#9fb0bf')); leg.position.set(PX + k * (PW / 2 - 1), (Y0 - PH / 2) / 2, PZ - 0.12); ALL.add(leg); });

  // poste y bisagra (en 0 %)
  const post = new THREE.Mesh(roundedBox(0.8, Y0, 0.8, 0.08), phys('#0A2B42', { roughness: 0.4 })); post.position.set(HX, Y0 / 2, 0); ALL.add(post);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 1.15, 24), std('#7f8fa0', { metalness: 0.8, roughness: 0.3 })); pin.rotation.x = Math.PI / 2; pin.position.set(HX, Y0, 0); ALL.add(pin);

  // la tabla: parte dorada (tu dinero) + parte azul que se agrega (dinero prestado)
  const arm = new THREE.Group(); arm.position.set(HX, Y0, 0); ALL.add(arm);
  const goldM = phys('#D9A441', { metalness: 0.35, roughness: 0.35, clearcoat: 0.6 });
  const youP = new THREE.Mesh(roundedBox(LS, 0.3, 0.9, 0.06), goldM); youP.position.x = LS / 2; arm.add(youP);
  const extG = new THREE.Group(); extG.position.x = LS; arm.add(extG);
  const loanM = phys('#4E7FB8', { roughness: 0.4, clearcoat: 0.5 });
  const loanP = new THREE.Mesh(roundedBox(LL - LS, 0.3, 0.9, 0.06), loanM); loanP.position.x = (LL - LS) / 2; extG.add(loanP);
  const seam = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.94), std('#ffffff')); seam.position.x = LS; arm.add(seam);
  const tipDot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), new THREE.MeshBasicMaterial({ color: '#0B2236' })); arm.add(tipDot);
  const juncDot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), new THREE.MeshBasicMaterial({ color: '#b07a1c' })); juncDot.position.x = LS; arm.add(juncDot);

  // arco del ángulo (= movimiento del mercado)
  const arcM = new THREE.MeshBasicMaterial({ color: '#1f8a52', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
  let arc = new THREE.Mesh(new THREE.RingGeometry(0.2, 1.15, 32, 1, 0, 0.01), arcM); arc.position.set(HX, Y0, 0.5); ALL.add(arc); let arcA = 0.01;

  // línea de nivel que marca hasta dónde llegó la punta
  const lvlM = new THREE.MeshBasicMaterial({ color: '#1f8a52', transparent: true, opacity: 0.0, depthWrite: false });
  const lvl = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.5, 0.07), lvlM); lvl.position.set(PX, Y0, PZ + 0.05); ALL.add(lvl);
  const lvl2M = new THREE.MeshBasicMaterial({ color: '#D9A441', transparent: true, opacity: 0.0, depthWrite: false });
  const lvl2 = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.5, 0.05), lvl2M); lvl2.position.set(PX, Y0, PZ + 0.04); ALL.add(lvl2);

  const crack = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c) => { c.strokeStyle = '#D2463F'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(128, 10); c.lineTo(100, 90); c.lineTo(150, 130); c.lineTo(110, 200); c.lineTo(130, 250); c.stroke(); }), transparent: true, depthWrite: false })); ALL.add(crack);
  sc.traverse((m) => { if (m.isMesh && m !== floor && m !== panel && m !== lvl && m !== lvl2 && m !== arc && m !== crack) m.castShadow = true; });

  const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
  const RX = PX + PW / 2 + 0.25;
  // escala de la gráfica (a la derecha)
  [[10, '+100 %', '+$1,000', '#1f8a52'], [5, '+50 %', '+$500', '#1f8a52'], [-5, '−50 %', '−$500', '#c0392b'], [-10, '−100 %', '−$1,000', '#c0392b']].forEach(([k, a, b, col]) =>
    addLabel(set, `<b style="color:${col}">${a}</b><small>${b}</small>`, () => V(RX, Y0 + k * P10), 'l_g' + (k > 0 ? 'p' : 'm') + Math.abs(k), 'light', { ax: 0, ay: -50 }));
  addLabel(set, '<b>0 %</b>', () => V(RX, Y0), 'l_gz', 'light', { ax: 0, ay: -50 });
  addLabel(set, '<b>0 %</b>', () => V(HX + LS + 0.45, Y0), 'l_zero', 'light', { ax: 0, ay: -50 });
  // niveles de ±10 % junto a la tabla corta
  addLabel(set, '<b style="color:#1f8a52">+10 %</b><small>+$100</small>', () => V(HX + LS + 0.45, Y0 + P10), 'l_t10', 'light', { ax: 0, ay: -50 });
  addLabel(set, '<b style="color:#c0392b">−10 %</b><small>−$100</small>', () => V(HX + LS + 0.45, Y0 - P10), 'l_tm10', 'light', { ax: 0, ay: -50 });
  // el mercado
  addLabel(set, '<b style="color:#1f8a52">▲ Mercado +10 %</b>', () => V(HX - 0.2, Y0 + 1.25), 'l_mup', 'light', { ax: -50, ay: -100 });
  addLabel(set, '<b style="color:#c0392b">▼ Mercado −10 %</b>', () => V(HX - 0.2, Y0 + 1.25), 'l_mdn', 'light', { ax: -50, ay: -100 });
  // partes de la tabla
  const onArm = (x, y) => () => arm.localToWorld(V(x, y, 0.2));
  addLabel(set, 'Tu capital: $1,000<small>el largo de la tabla = tu dinero</small>', onArm(LS / 2, 0.35), 'l_cap', 'light');
  addLabel(set, '<b style="color:#9a6a16">Tú: $1,000</b>', onArm(LS / 2, 0.35), 'l_you', 'light');
  addLabel(set, '<b style="color:#2f5f96">Prestado: $9,000</b><small>la tabla se alarga 10×</small>', onArm(LS + (LL - LS) * 0.55, 0.35), 'l_loan', 'light');
  addLabel(set, '<b style="color:#9a6a16">Sin préstamo: solo +10 %</b><small>línea dorada</small>', () => V(HX + 0.4, Y0 + 1.5), 'l_jup', 'light', { ax: 0, ay: -100 });
  addLabel(set, '<b style="color:#9a6a16">Sin préstamo: solo −10 %</b><small>línea dorada</small>', () => V(HX + 0.4, Y0 - 2.35), 'l_jdn', 'light', { ax: 0, ay: 0 });
  set.spots = { hinge: [HX, 0, 1.4] };

  const v = new THREE.Vector3();
  set.update = (time) => {
    ALL.visible = S.show > 0.001; ALL.scale.setScalar(Math.max(0.001, back(clamp(S.show))));
    const ext = clamp(S.ext);
    extG.visible = ext > 0.002; extG.scale.x = Math.max(0.001, ext); seam.visible = ext > 0.02;
    const a = S.tilt * TH + (S.crash > 0.5 ? Math.sin(time * 22) * 0.006 : 0);
    arm.rotation.z = a;
    const L = LS + (LL - LS) * ext;
    tipDot.position.x = L; juncDot.visible = ext > 0.5;
    // arco
    const want = Math.max(0.01, Math.abs(a));
    if (Math.abs(want - arcA) > 0.004) { arc.geometry.dispose(); arc.geometry = new THREE.RingGeometry(0.2, 1.15, 32, 1, a < 0 ? a : 0, want); arcA = want; }
    arc.visible = Math.abs(S.tilt) > 0.02; arcM.color.set(a >= 0 ? '#1f8a52' : '#c0392b');
    // línea de nivel en la punta
    arm.localToWorld(v.set(L, 0, 0)); lvl.position.y = v.y / Math.max(0.001, ALL.scale.y) ;
    const on = clamp(Math.abs(S.tilt) * 3) * clamp(S.lvl);
    lvlM.opacity = 0.85 * on; lvlM.color.set(S.tilt >= 0 ? '#1f8a52' : '#c0392b'); lvl.visible = on > 0.01;
    arm.localToWorld(v.set(LS, 0, 0)); lvl2.position.y = v.y / Math.max(0.001, ALL.scale.y);
    lvl2M.opacity = 0.8 * on * clamp((ext - 0.5) * 2); lvl2.visible = lvl2M.opacity > 0.01;
    const red = S.crash > 0.5;
    loanM.color.set(red ? '#c0574a' : '#4E7FB8'); goldM.color.set(red ? '#c98a6a' : '#D9A441');
    crack.visible = red; arm.localToWorld(v.set(LS + (LL - LS) * 0.45, 0, 0)); crack.position.set(v.x, v.y + 0.2, 0.6);
  };
  return set;
}
