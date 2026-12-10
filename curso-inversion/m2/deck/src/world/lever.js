// Set «lever»: apalancamiento como una palanca de verdad. La bisagra está a la izquierda; cerca de ella va la posición
// (tu bloque dorado + 9 bloques prestados). Un movimiento chico ahí (±10 %) se vuelve uno grande en la punta (±100 % de tu dinero).
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, clamp, back, smooth, lerp, addLabel } from './kit.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
const HINGE = new THREE.Vector3(-6.2, 2.2, 0), LEN = 13.4, POS = 1.8, MAXA = 0.15;

function blockTex(t, col, fg = '#fff') { return canvasTex(256, 256, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = F(800, t.length > 4 ? 52 : 72); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, w / 2, h / 2 + 4); }); }

export function makeLever() {
  const set = makeSet('lever', { fov: 30, shadow: 14, key: 2.4, keyPos: [3, 12, 10], hemi: 1.05, sky: '#ffffff', ground: '#6a7a8a', rim: 1.1, S: { az: 0, el: 10, dist: 22, tx: 0.6, ty: 2.4, drift: 0.7 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { show: 0, you: 0, loan: 0, tilt: 0, crash: 0, gauge: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.18 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const ALL = new THREE.Group(); sc.add(ALL);
  // bisagra
  const ped = new THREE.Mesh(roundedBox(1.6, 2.2, 1.6, 0.1), phys('#0A2B42', { roughness: 0.4 })); ped.position.set(HINGE.x, 1.1, 0); ALL.add(ped);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.9, 24), std('#c9d1d9', { metalness: 0.9, roughness: 0.25 })); pin.rotation.x = Math.PI / 2; pin.position.copy(HINGE); ALL.add(pin);
  // tabla (pivote en la bisagra)
  const arm = new THREE.Group(); arm.position.copy(HINGE); ALL.add(arm);
  const plankM = phys('#c98a4b', { roughness: 0.5, clearcoat: 0.3 });
  const plank = new THREE.Mesh(roundedBox(LEN, 0.32, 1.4, 0.08), plankM); plank.position.x = LEN / 2; plank.position.y = 0.2; arm.add(plank);
  // posición: tu bloque + 9 prestados
  const posG = new THREE.Group(); posG.position.set(POS, 0.36, 0); arm.add(posG);
  const bGeo = roundedBox(0.62, 0.62, 0.62, 0.06);
  const youB = new THREE.Mesh(bGeo, [new THREE.MeshPhysicalMaterial({ map: blockTex('TÚ', '#D9A441'), metalness: 0.6, roughness: 0.3 })]); youB.material = new THREE.MeshPhysicalMaterial({ map: blockTex('TÚ', '#D9A441'), metalness: 0.5, roughness: 0.3 }); youB.position.set(-0.33, 0.31, 0.33); posG.add(youB);
  const loans = [];
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(bGeo, new THREE.MeshPhysicalMaterial({ map: blockTex('$', '#8a97a5'), roughness: 0.4 })); const k = i + 1; b.position.set(-0.33 + (k % 2) * 0.66, 0.31 + Math.floor(k / 4) * 0.66, k % 4 < 2 ? 0.33 : -0.33); posG.add(b); loans.push(b); }
  // punta: monedas = tu dinero
  const tip = new THREE.Group(); tip.position.set(LEN - 0.6, 0.36, 0); arm.add(tip);
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.1, 32), gold()); tip.add(tray);
  const coins = [];
  for (let i = 0; i < 20; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.1, 28), gold()); c.position.y = 0.1 + i * 0.11; c.rotation.y = i * 0.4; tip.add(c); coins.push(c); }
  // regla de % junto a la punta
  const ruler = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 6.4), new THREE.MeshBasicMaterial({ map: canvasTex(200, 920, (c, w, h) => { c.fillStyle = 'rgba(255,255,255,.92)'; roundRectPath(c, 0, 0, w, h, 26); c.fill(); const ys = [[80, '+100 %', '#1f8a52'], [h / 2, '0 %', '#0B2236'], [h - 80, '−100 %', '#c0392b']]; ys.forEach(([y, t, col]) => { c.fillStyle = col; c.fillRect(16, y - 4, 50, 8); c.font = F(800, 34); c.fillText(t, 72, y + 12); }); }), transparent: true }));
  const tipRest = HINGE.clone().add(new THREE.Vector3(LEN - 0.6, 0.36, 0));
  ruler.position.set(tipRest.x + 2.0, tipRest.y + 0.4, 0); ALL.add(ruler);
  const marker = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 3), new THREE.MeshBasicMaterial({ color: '#0B2236' })); marker.rotation.z = Math.PI / 2; ALL.add(marker);
  // marca de 10 % cerca de la bisagra
  const small = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5), new THREE.MeshBasicMaterial({ map: canvasTex(160, 260, (c, w, h) => { c.fillStyle = 'rgba(255,255,255,.92)'; roundRectPath(c, 0, 0, w, h, 20); c.fill(); c.fillStyle = '#1f8a52'; c.font = F(800, 30); c.fillText('+10%', 14, 46); c.fillStyle = '#c0392b'; c.fillText('−10%', 14, h - 22); }), transparent: true }));
  small.position.set(HINGE.x + POS, HINGE.y + 3.4, -0.9); ALL.add(small);
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c, w) => { c.strokeStyle = '#D2463F'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(128, 10); c.lineTo(100, 90); c.lineTo(150, 130); c.lineTo(110, 200); c.lineTo(130, 250); c.stroke(); }), transparent: true, depthWrite: false })); ALL.add(crack);
  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });

  addLabel(set, 'Posición: $10,000', () => posG.localToWorld(new THREE.Vector3(0, 2.4, 0)), 'l_pos', 'light');
  addLabel(set, 'Tú: $1,000', () => youB.localToWorld(new THREE.Vector3(0, 0, 0.5)), 'l_you', 'light', { ax: -100, ay: -50, dx: -24 });
  addLabel(set, 'Prestado: $9,000', () => posG.localToWorld(new THREE.Vector3(0.7, 0.9, 0.4)), 'l_loan', 'light', { ax: 0, ay: -50, dx: 30 });
  addLabel(set, 'Tu dinero', () => tip.localToWorld(new THREE.Vector3(0, -0.4, 1.0)), 'l_tip', 'light', { ay: 0, dy: 10 });
  addLabel(set, 'Bisagra', () => HINGE.clone().add(new THREE.Vector3(0, -2.4, 1.0)), 'l_hinge', 'light', { ay: 0 });
  set.spots = { hinge: [HINGE.x, 0, 1.4], tip: [tipRest.x, 0, 1.4] };

  const v = new THREE.Vector3();
  set.update = (time) => {
    ALL.visible = S.show > 0.001; ALL.scale.setScalar(Math.max(0.001, back(clamp(S.show))));
    const a = S.tilt * MAXA + (S.crash > 0.5 ? Math.sin(time * 20) * 0.004 : 0);
    arm.rotation.z = a;
    youB.visible = S.you > 0.01; youB.scale.setScalar(Math.max(0.001, back(clamp(S.you))));
    loans.forEach((b, i) => { const k = clamp(S.loan * 9 - i); b.visible = k > 0.01; b.scale.setScalar(Math.max(0.001, back(k))); });
    const n = Math.round(10 + 10 * S.tilt);
    coins.forEach((c, i) => { c.visible = i < n && S.you > 0.5; });
    tip.localToWorld(v.set(0, 0, 0)); marker.position.set(ruler.position.x - 0.85, v.y + 0.0 - (S.tilt < 0 ? 0 : 0), 0.1);
    const t01 = clamp((S.tilt + 1) / 2); marker.position.y = ruler.position.y - 2.8 + t01 * 5.6;
    plankM.color.set(S.crash > 0.5 ? '#c96a5a' : '#c98a4b');
    crack.visible = S.crash > 0.5; crack.position.set(HINGE.x + POS + 2.2, HINGE.y + 0.5 + Math.sin(a) * 4, 0.9);
    ruler.visible = marker.visible = S.gauge > 0.01; ruler.material.opacity = clamp(S.gauge); small.visible = S.gauge > 0.01; small.material.opacity = clamp(S.gauge);
  };
  return set;
}
