// VALU vivo: su propio canvas por encima de las láminas. La línea de tiempo anima S; el reloj real le da la vida:
// respira, parpadea con el aro, mira a su alrededor y al cursor, gira e inclina la cabeza, se aburre si nadie le hace
// caso y reacciona con chistes de cuerpo (cosquillas, mareo, voltereta) cuando le dan clic.
// El mismo archivo sirve a M1–M4 (los accesorios que un módulo no tiene simplemente no existen).
import { THREE, clamp, lerp, smooth, D2R, easeInOut, radialTex, prng } from './world/kit.js';
import { buildValu, setAcc, VALU_H } from './world/valuModel.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function createValu(canvas) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true }); } catch (e) { return null; }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(1920, 1080, false);

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  // Cámara de cine: a la altura del pecho de VALU (ligero contrapicado) con lente desplazada,
  // así el plano z = 0 sigue en px del escenario 1:1 pero lo vemos de frente, no desde arriba.
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 10, 20000);
  const CAM = { h: 0.36, d: 4.2 };
  function aimCamera() {
    const camY = S.y - S.h * CAM.h, D = Math.max(700, S.h * CAM.d);
    camera.position.set(S.x, -camY, D); camera.rotation.set(0, 0, 0);
    camera.fov = 2 * Math.atan(1080 / D) / D2R; camera.near = D * 0.2; camera.far = D * 3;
    camera.setViewOffset(3840, 2160, 1920 - S.x, 1080 - camY, 1920, 1080);
    camera.updateProjectionMatrix();
  }

  // luz de estudio como la hoja de giro: clave cálida arriba a la izquierda, contraluces turquesa
  const hemi = new THREE.HemisphereLight('#eaf8ff', '#0c1f3f', 0.3);
  const key = new THREE.DirectionalLight('#fff3e4', 0.95); key.position.set(-0.7, 0.75, 1);
  const rim = new THREE.DirectionalLight('#7fe6ff', 1.25); rim.position.set(0.95, 0.45, -0.75);
  const rim2 = new THREE.DirectionalLight('#a9c8ff', 0.6); rim2.position.set(-1, 0.3, -0.7);
  const fill = new THREE.DirectionalLight('#d6e8ff', 0.25); fill.position.set(1, -0.1, 0.9);
  scene.add(hemi, key, rim, rim2, fill);

  const P = buildValu({ seg: 64, live: true });
  const holder = new THREE.Group(); holder.add(P.root); scene.add(holder);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: radialTex('rgba(5,20,40,.55)'), transparent: true, depthWrite: false }));
  scene.add(shadow);

  // Parámetros de la línea de tiempo
  const S = {
    on: 0, x: 1500, y: 980, h: 360, yaw: 0, roll: 0, lookX: 0, lookY: 0,
    wave: 1, hop: 1, spin: 1, cheer: 1, nod: 1, shake: 1, bounce: 1,
    think: 0, point: 0, pointAng: 30, brow: 0, eyeS: 1, talk: 0, follow: 1,
    chef: 0, apron: 0, tie: 0, captain: 0, skipper: 0, lupa: 0, merchant: 0, wink: 0, angry: 0,
    phones: 0, hardhat: 0, hoodie: 0, jacket: 0, shieldH: 0, coinH: 0, arrowH: 0, stick: 0, basket: 0, hold: 0, carry: 0, fill: 0, sit: 0,
  };
  const st = {
    lastX: S.x, lastT: 0, walk: 0, dragYaw: 0, dragging: false, react: null, expr: null, mx: 960, my: 540, ptrT: -99,
    blinkAt: 2, blinkT: -1, blink2: false, rnd: prng(7),
    // mirada propia: vistazos a los lados, cabeza curiosa
    gAt: 3, gYaw: 0, gPitch: 0, gRoll: 0, gy: 0, gp: 0, gr: 0,
    // actividad: si nadie hace nada, VALU hace cositas; si pasa mucho rato, le da sueño
    actT: 0, idleAt: 12, idle: null, sleep: 0, talkUntil: -1, wakeT: -9,
  };

  const env = (p, a = 0.12, b = 0.82) => smooth(0, a, p) * (1 - smooth(b, 1, p));
  const busy = () => S.wave < 1 || S.hop < 1 || S.spin < 1 || S.cheer < 1 || S.nod < 1 || S.shake < 1 ||
    S.point > 0.01 || S.think > 0.01 || S.talk > 0.01 || S.angry > 0.01 || S.lupa > 0.01 || S.hold > 0.01 || S.carry > 0.01 || S.sit > 0.01;
  const IDLE_ACTS = ['stretch', 'bounce', 'sway', 'peek', 'look'];

  function update(time) {
    const dt = Math.min(0.1, Math.max(0.001, time - st.lastT)); st.lastT = time;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // caminar: velocidad de x
    const vx = (S.x - st.lastX) / dt; st.lastX = S.x;
    const targetWalk = clamp(Math.abs(vx) / 420, 0, 1);
    st.walk += (targetWalk - st.walk) * Math.min(1, dt * 10);
    const walk = st.walk;
    if (walk > 0.05) st.actT = time; // si camina, está ocupado

    // ---- reacción por clic (reloj real) ----
    let rHop = 0, rSpin = 0, rWave = 0, rSquish = 0, rFlip = 0, rGiggle = 0, rDizzy = 0, rNod = 0;
    if (st.react) {
      const p = (time - st.react.t0) / st.react.d, k = st.react.k;
      if (p >= 1) st.react = null;
      else if (k === 'hop') rHop = Math.sin(p * Math.PI);
      else if (k === 'spin') rSpin = easeInOut(p);
      else if (k === 'wave') rWave = p;
      else if (k === 'squish') rSquish = Math.sin(p * Math.PI);
      else if (k === 'flip') { rFlip = easeInOut(clamp((p - 0.12) / 0.76)); rHop = Math.sin(clamp((p - 0.08) / 0.84) * Math.PI) * 1.6; rSquish = p < 0.12 ? Math.sin(p / 0.12 * Math.PI) * 0.8 : p > 0.9 ? Math.sin((p - 0.9) / 0.1 * Math.PI) * 0.6 : 0; }
      else if (k === 'giggle') { rGiggle = env(p, 0.08, 0.8); rHop = Math.abs(Math.sin(p * Math.PI * 4)) * 0.25 * rGiggle; }
      else if (k === 'dizzy') { rDizzy = env(p, 0.05, 0.75); rSpin = easeInOut(clamp(p / 0.45)) * 2; }
      else if (k === 'nod') rNod = Math.sin(p * Math.PI * 3) * env(p) * 0.25;
    }
    // expresión (reloj real): squint feliz, sorpresa, orgullo
    let eHappy = 0, eSurp = 0, eProud = 0;
    if (st.expr) {
      const p = (time - st.expr.t0) / st.expr.d;
      if (p >= 1) st.expr = null;
      else { const e = env(p, 0.1, 0.8); if (st.expr.k === 'happy') eHappy = e; else if (st.expr.k === 'surprise') eSurp = e; else if (st.expr.k === 'proud') eProud = e; }
    }
    eHappy = Math.max(eHappy, rGiggle);

    // ---- vida propia: aburrimiento y sueño ----
    const quiet = time - st.actT;
    const free = S.on > 0.9 && !busy() && !st.react && !st.dragging && walk < 0.05;
    if (!free) st.idleAt = Math.max(st.idleAt, time + 6);
    if (free && !st.idle && time > st.idleAt && quiet > 8 && st.sleep < 0.05 && !reduce) {
      const k = IDLE_ACTS[Math.floor(st.rnd() * IDLE_ACTS.length)];
      st.idle = { k, t0: time, d: k === 'stretch' ? 2.6 : k === 'sway' ? 3.2 : k === 'peek' ? 2.8 : k === 'bounce' ? 1.4 : 2.2 };
      st.idleAt = time + st.idle.d + 9 + st.rnd() * 9;
    }
    let iStretch = 0, iBounce = 0, iSway = 0, iPeek = 0, iLook = 0;
    if (st.idle) {
      const p = (time - st.idle.t0) / st.idle.d, k = st.idle.k;
      if (p >= 1 || !free) st.idle = null;
      else if (k === 'stretch') iStretch = env(p, 0.25, 0.7);
      else if (k === 'bounce') iBounce = Math.abs(Math.sin(p * Math.PI * 2)) * env(p, 0.05, 0.9);
      else if (k === 'sway') iSway = Math.sin(p * Math.PI * 4) * env(p, 0.15, 0.85);
      else if (k === 'peek') iPeek = env(p, 0.2, 0.75);
      else if (k === 'look') iLook = Math.sin(p * Math.PI * 2) * env(p, 0.1, 0.9);
    }
    const sleepy = free && quiet > 75 && !reduce;
    st.sleep += ((sleepy ? 1 : 0) - st.sleep) * Math.min(1, dt * (sleepy ? 0.35 : 4));
    const sl = st.sleep;

    const k = S.h / VALU_H;
    const hopP = (S.hop < 1 ? Math.sin(S.hop * Math.PI) : 0);
    const cheerP = S.cheer < 1 ? S.cheer : 1;
    const cheerHop = cheerP < 1 ? Math.abs(Math.sin(cheerP * Math.PI * 2)) * env(cheerP, 0.1, 0.85) : 0;
    const lift = (hopP * 1.1 + rHop * 0.7 + cheerHop * 0.45 + iBounce * 0.22 + walk * Math.abs(Math.sin(time * 11)) * 0.12) * k;
    holder.position.set(S.x, -S.y + lift, 0);
    holder.scale.setScalar(k);
    holder.visible = S.on > 0.01;

    // escala de aparición con rebote
    const on = clamp(S.on);
    const pop = on < 1 ? on * (1 + Math.sin(on * Math.PI) * 0.12) : 1;
    // aplastar/estirar en saltos (y al respirar; dormido respira lento y hondo)
    const squash = (S.hop < 1 ? (Math.sin(S.hop * Math.PI * 2) * -0.06) : 0) + rSquish * -0.12 + iBounce * 0.05 - iStretch * 0.05 + eProud * -0.03;
    const breath = reduce ? 0 : Math.sin(time * lerp(2.1, 0.9, sl)) * lerp(0.012, 0.03, sl);
    const sitK = S.sit * 0.07;
    P.root.scale.set(pop * (1 - squash * 0.6 - breath * 0.4 + sitK), pop * (1 + squash + breath - sitK), pop * (1 - squash * 0.6 - breath * 0.4 + sitK));

    // giro del cuerpo: yaw base + caminar + spin + arrastre + un leve vaivén propio
    if (!st.dragging) st.dragYaw *= Math.pow(0.04, dt);
    const walkYaw = Math.sign(vx) * walk * 55 * D2R;
    const spin = (S.spin < 1 ? easeInOut(S.spin) * Math.PI * 2 : 0) + rSpin * Math.PI * 2;
    const sway = reduce ? 0 : Math.sin(time * 0.55) * 0.07 * (1 - sl);
    P.root.rotation.y = S.yaw * D2R + walkYaw + spin + st.dragYaw + sway + st.gy * 0.25 + iSway * 0.12;
    P.root.rotation.z = (S.roll * D2R) + walk * Math.sin(time * 11) * 0.1 + (reduce ? 0 : Math.sin(time * 0.9) * 0.015) + iSway * 0.09 + rGiggle * Math.sin(time * 38) * 0.05 + rDizzy * Math.sin(time * 5) * 0.12;
    // voltereta hacia atrás (alrededor del centro del cuerpo)
    const fl = -rFlip * Math.PI * 2, cy = VALU_H * 0.45 * P.root.scale.y;
    P.root.rotation.x = fl + iPeek * 0.06;
    P.root.position.set(0, cy - cy * Math.cos(fl), -cy * Math.sin(fl));

    // ---- mirada ----
    // vistazos propios cada pocos segundos (menos si el cursor se está moviendo)
    const ptrRecent = time - st.ptrT < 1.6;
    if (time > st.gAt) {
      const big = st.rnd() < 0.35;
      st.gYaw = (st.rnd() * 2 - 1) * (big ? 0.62 : 0.3);
      st.gPitch = (st.rnd() * 2 - 1) * 0.12;
      st.gRoll = st.rnd() < 0.3 ? (st.rnd() < 0.5 ? -1 : 1) * 0.2 : 0; // cabeza curiosa
      st.gAt = time + (st.gYaw === 0 ? 1 : 1.2 + st.rnd() * 2.4);
      if (st.rnd() < 0.4) { st.gYaw = 0; st.gPitch = 0; st.gRoll = 0; } // vuelve a mirar al público
    }
    const talking = time < st.talkUntil;
    const gK = (1 - S.point) * (1 - S.think) * (talking ? 0.15 : ptrRecent ? 0.35 : 1) * (1 - sl);
    st.gy = lerp(st.gy, st.gYaw * gK, Math.min(1, dt * 3.2));
    st.gp = lerp(st.gp, st.gPitch * gK, Math.min(1, dt * 3.2));
    st.gr = lerp(st.gr, st.gRoll * gK, Math.min(1, dt * 2.5));

    const curX = clamp((st.mx - S.x) / 700, -1, 1), curY = clamp((S.y - S.h * 0.8 - st.my) / 500, -1, 1);
    const fol = S.follow * (1 - S.point) * (1 - S.think) * (ptrRecent ? 1 : 0.35) * (1 - sl);
    const pa = S.pointAng * D2R;
    const lx = S.lookX + curX * 0.65 * fol + Math.cos(pa) * 0.55 * S.point, ly = S.lookY + curY * 0.4 * fol + Math.sin(pa) * 0.3 * S.point;
    const nodP = S.nod < 1 ? Math.sin(S.nod * Math.PI * 3) * env(S.nod) * 0.22 : 0;
    const shakeP = S.shake < 1 ? Math.sin(S.shake * Math.PI * 4) * env(S.shake) * 0.3 : 0;
    const talk = S.talk * Math.sin(time * 9) * 0.03 + (talking ? Math.sin(time * 10) * 0.035 : 0);
    // asomarse hacia el centro del escenario (como si leyera la lámina)
    const peekYaw = iPeek * (S.x > 960 ? -0.55 : 0.55);
    const lookAround = iLook * 0.7;
    const yawT = clamp(lx * 0.8 + st.gy + shakeP + peekYaw + lookAround + rGiggle * Math.sin(time * 30) * 0.08, -0.85, 0.85);
    const pitchT = -ly * 0.4 + st.gp + nodP + rNod + talk - eProud * 0.18 + iStretch * -0.15 + sl * 0.32 + (sl > 0.5 ? Math.sin(time * 0.9) * 0.05 : 0);
    const rollT = S.think * 0.2 + st.gr + (reduce ? 0 : Math.sin(time * 0.7) * 0.03) + rDizzy * Math.sin(time * 9) * 0.28 + eHappy * 0.08 + iSway * 0.12 + sl * 0.18;
    P.headPivot.rotation.y = lerp(P.headPivot.rotation.y, yawT, Math.min(1, dt * 7));
    P.headPivot.rotation.x = lerp(P.headPivot.rotation.x, pitchT, Math.min(1, dt * 7));
    P.headPivot.rotation.z = lerp(P.headPivot.rotation.z, rollT, Math.min(1, dt * 6));

    // ---- brazos ----
    let rz = P.armR.userData.rest, lz = P.armL.userData.rest, rx = 0, lx2 = 0;
    const sw = walk * Math.sin(time * 11) * 0.35;
    rx += sw; lx2 -= sw;
    // señalar
    if (S.point > 0.001) {
      const a = S.pointAng;
      const right = Math.cos(a * D2R) >= 0;
      const th = right ? (a + 90) * D2R : (a - 270) * D2R;
      if (right) rz = lerp(rz, th, S.point); else lz = lerp(lz, th, S.point);
    }
    // pensar: mano a la barbilla
    if (S.think > 0.001) { rz = lerp(rz, 2.35, S.think); rx = lerp(rx, -0.9, S.think); }
    // saludar
    const wv = S.wave < 1 ? S.wave : (rWave || 1);
    if (wv < 1) { const e = env(wv, 0.15, 0.8); rz = lerp(rz, 2.6 + Math.sin(wv * Math.PI * 7) * 0.35, e); }
    // celebrar
    if (cheerP < 1) { const e = env(cheerP, 0.12, 0.85); rz = lerp(rz, 2.75, e); lz = lerp(lz, -2.75, e); }
    // enojo: aletas arriba, sacudiéndose
    if (S.angry > 0.001) { const a = S.angry; rz = lerp(rz, 2.3 + Math.sin(time * 13) * 0.35, a); lz = lerp(lz, -2.3 - Math.sin(time * 13 + 1.2) * 0.35, a); P.root.rotation.z += Math.sin(time * 31) * 0.025 * a; }
    // lupa: sostener al frente
    if (S.lupa > 0.001) { rz = lerp(rz, 1.25, S.lupa); rx = lerp(rx, -0.55, S.lupa); }
    // sostener un objeto al frente (escudo, moneda, flecha, puntero)
    if (S.hold > 0.001) { rz = lerp(rz, 1.05, S.hold); rx = lerp(rx, -0.75, S.hold); }
    // cargar la canasta con la aleta izquierda
    if (S.carry > 0.001) { lz = lerp(lz, -0.42, S.carry); lx2 = lerp(lx2, -0.35, S.carry); }
    // vida propia: estirarse, bailar, risa (aletas a la panza), mareo (aletas flojas), voltereta (aletas arriba), sueño
    if (iStretch > 0.001) { rz = lerp(rz, 2.9, iStretch); lz = lerp(lz, -2.9, iStretch); }
    if (iSway) { rz += iSway * 0.35; lz += iSway * 0.35; }
    if (rGiggle > 0.001) { rz = lerp(rz, 0.55 + Math.sin(time * 34) * 0.12, rGiggle); lz = lerp(lz, -0.55 - Math.sin(time * 34) * 0.12, rGiggle); rx = lerp(rx, -0.6, rGiggle); lx2 = lerp(lx2, -0.6, rGiggle); }
    if (rDizzy > 0.001) { rz = lerp(rz, 0.7 + Math.sin(time * 6) * 0.4, rDizzy); lz = lerp(lz, -0.7 + Math.sin(time * 6 + 2) * 0.4, rDizzy); }
    if (rFlip > 0.001 && rFlip < 0.999) { const e = Math.sin(rFlip * Math.PI); rz = lerp(rz, 2.6, e); lz = lerp(lz, -2.6, e); }
    if (eProud > 0.001) { rz = lerp(rz, 0.45, eProud); lz = lerp(lz, -0.45, eProud); }
    if (sl > 0.001) { rz = lerp(rz, P.armR.userData.rest * 0.4, sl); lz = lerp(lz, P.armL.userData.rest * 0.4, sl); }
    P.armR.rotation.z = lerp(P.armR.rotation.z, rz, Math.min(1, dt * 12));
    P.armL.rotation.z = lerp(P.armL.rotation.z, lz, Math.min(1, dt * 12));
    P.armR.rotation.x = lerp(P.armR.rotation.x, rx, Math.min(1, dt * 12));
    P.armL.rotation.x = lerp(P.armL.rotation.x, lx2, Math.min(1, dt * 12));

    // ---- el aro es el ojo: parpadea, entrecierra (feliz o con sueño), se agranda (sorpresa) y gira (mareo) ----
    if (time > st.blinkAt) { st.blinkT = time; st.blink2 = st.rnd() < 0.22; st.blinkAt = time + (st.blink2 ? 0.32 : 2.2 + st.rnd() * 3.2); if (st.blink2) st.blink2 = false; }
    const bp = (time - st.blinkT) / 0.16;
    const blink = bp >= 0 && bp < 1 ? Math.sin(bp * Math.PI) : 0;
    const wake = clamp(1 - (time - st.wakeT) / 0.9);
    const surprise = Math.max(0, S.brow) + eSurp + wake * 0.8, sad = Math.max(0, -S.brow);
    const squint = Math.max(eHappy * 0.5, sl * (0.7 + Math.sin(time * 0.7) * 0.08));
    const ey = clamp(1 - blink * 0.85 - S.wink * 0.8 - squint + surprise * 0.1, 0.06, 1.3);
    P.eye.scale.set(S.eyeS * (1 + surprise * 0.06 + eHappy * 0.04), S.eyeS * ey, 1);
    P.eye.rotation.z = rDizzy ? Math.sin(time * 7) * 0.5 * rDizzy : lerp(P.eye.rotation.z, 0, Math.min(1, dt * 8));
    P.brow.position.y = surprise * 0.12 - sad * 0.04 + S.think * 0.05 + eHappy * 0.05 + eProud * 0.06 - sl * 0.05;
    P.brow.rotation.z = -sad * 0.18 + S.think * 0.16 + rDizzy * Math.sin(time * 4) * 0.2 + sl * 0.06;

    // accesorios (los que el módulo no tiene no existen y se ignoran)
    setAcc(P, 'chef', S.chef); setAcc(P, 'apron', S.apron); setAcc(P, 'tie', S.tie); setAcc(P, 'captain', S.captain); setAcc(P, 'skipper', S.skipper); setAcc(P, 'lupa', S.lupa);
    setAcc(P, 'merchant', S.merchant); setAcc(P, 'cape', S.merchant); setAcc(P, 'bag', S.merchant);
    setAcc(P, 'phones', S.phones); setAcc(P, 'hardhat', S.hardhat);
    setAcc(P, 'hoodie', S.hoodie); setAcc(P, 'hoodieL', S.hoodie); setAcc(P, 'hoodieR', S.hoodie);
    setAcc(P, 'jacket', S.jacket); setAcc(P, 'jacketL', S.jacket); setAcc(P, 'jacketR', S.jacket);
    setAcc(P, 'shieldH', S.shieldH); setAcc(P, 'coinH', S.coinH); setAcc(P, 'arrowH', S.arrowH); setAcc(P, 'stick', S.stick); setAcc(P, 'basket', S.basket);
    if (P.acc.basket) P.acc.basket.userData.fill.children.forEach((b) => { const k2 = clamp(S.fill - b.userData.i); b.visible = k2 > 0.01; b.scale.setScalar(Math.max(0.001, k2)); });
    if (P.acc.coinH) P.acc.coinH.rotation.y = -0.4 + Math.sin(time * 1.6) * 0.35;

    // sombra
    const sh = 1 - clamp(lift / (S.h * 0.3)) * 0.6;
    shadow.position.set(S.x, -S.y + S.h * 0.012, -S.h * 0.22);
    shadow.scale.set(S.h * 0.78 * sh * pop, S.h * 0.11 * sh * pop, 1);
    aimCamera();
    shadow.visible = holder.visible;
    shadow.material.opacity = sh;
  }

  const REACTS = { hop: 0.7, spin: 1.1, wave: 1.6, squish: 0.7, flip: 1.25, giggle: 1.5, dizzy: 2.4, nod: 0.9 };
  return {
    S, P, renderer,
    update, render() { renderer.render(scene, camera); },
    resize(pr) { renderer.setPixelRatio(pr); renderer.setSize(1920, 1080, false); },
    // rectángulo aproximado en coordenadas del escenario
    hit(x, y) { if (S.on < 0.5) return false; const w = S.h * 0.42; return x > S.x - w && x < S.x + w && y > S.y - S.h * 1.02 && y < S.y + 10; },
    react(kind) {
      const ks = ['hop', 'spin', 'wave', 'squish', 'flip', 'nod'];
      const k = kind || ks[Math.floor(Math.random() * ks.length)];
      st.react = { k, t0: st.lastT, d: REACTS[k] || 0.8 };
      if (st.sleep > 0.3) st.wakeT = st.lastT; // despierta de un brinco
      st.actT = st.lastT; st.sleep = 0;
      return k;
    },
    express(kind, d = 1.6) { st.expr = { k: kind, t0: st.lastT, d }; },
    talk(sec = 2) { st.talkUntil = st.lastT + sec; st.gYaw = 0; st.gPitch = 0; },
    // cualquier actividad de la clase (clic, tecla, cambio de lámina) lo mantiene despierto
    poke() { if (st.sleep > 0.3) st.wakeT = st.lastT; st.actT = st.lastT; },
    asleep: () => st.sleep > 0.5,
    // cabeza en coordenadas del escenario (para colocar globos)
    head() { return { x: S.x, y: S.y - S.h * 0.8, r: S.h * 0.2, on: S.on > 0.5 && holder.visible }; },
    pointer(x, y) { st.mx = x; st.my = y; st.ptrT = st.lastT; st.actT = st.lastT; },
    drag(dx, active) { st.dragging = active; if (active) st.dragYaw = dx * 0.012; },
  };
}
