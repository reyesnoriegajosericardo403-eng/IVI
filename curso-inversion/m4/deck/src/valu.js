// VALU vivo: su propio canvas por encima de las láminas. La línea de tiempo anima S; el reloj real da la vida (respirar, parpadear, mirar).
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

  const hemi = new THREE.HemisphereLight('#eaf8ff', '#0c1f3f', 0.35);
  const key = new THREE.DirectionalLight('#fff3e4', 1.15); key.position.set(-0.7, 0.75, 1);
  const rim = new THREE.DirectionalLight('#7fe6ff', 1.25); rim.position.set(0.95, 0.45, -0.75);
  const rim2 = new THREE.DirectionalLight('#a9c8ff', 0.6); rim2.position.set(-1, 0.3, -0.7);
  const fill = new THREE.DirectionalLight('#d6e8ff', 0.25); fill.position.set(1, -0.1, 0.9);
  scene.add(hemi, key, rim, rim2, fill);

  const P = buildValu({ seg: 64 });
  const holder = new THREE.Group(); holder.add(P.root); scene.add(holder);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: radialTex('rgba(5,20,40,.55)'), transparent: true, depthWrite: false }));
  scene.add(shadow);

  // Parámetros de la línea de tiempo
  const S = {
    on: 0, x: 1500, y: 980, h: 360, yaw: 0, roll: 0, lookX: 0, lookY: 0,
    wave: 1, hop: 1, spin: 1, cheer: 1, nod: 1, shake: 1, bounce: 1,
    think: 0, point: 0, pointAng: 30, brow: 0, eyeS: 1, talk: 0, follow: 1,
    chef: 0, apron: 0, tie: 0, captain: 0, lupa: 0, merchant: 0, wink: 0, angry: 0,
    phones: 0, hardhat: 0, hoodie: 0, jacket: 0, shieldH: 0, coinH: 0, arrowH: 0, stick: 0, basket: 0, hold: 0, carry: 0, fill: 0, sit: 0,
  };
  const st = { lastX: S.x, lastT: 0, walk: 0, dragYaw: 0, dragging: false, react: null, mx: 960, my: 540, blinkAt: 2, blinkT: -1, rnd: prng(7) };

  const env = (p, a = 0.12, b = 0.82) => smooth(0, a, p) * (1 - smooth(b, 1, p));

  function update(time) {
    const dt = Math.min(0.1, Math.max(0.001, time - st.lastT)); st.lastT = time;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // caminar: velocidad de x
    const vx = (S.x - st.lastX) / dt; st.lastX = S.x;
    const targetWalk = clamp(Math.abs(vx) / 420, 0, 1);
    st.walk += (targetWalk - st.walk) * Math.min(1, dt * 10);
    const walk = st.walk;

    // reacción por clic (reloj real)
    let rHop = 0, rSpin = 0, rWave = 0, rSquish = 0;
    if (st.react) {
      const p = (time - st.react.t0) / st.react.d;
      if (p >= 1) st.react = null;
      else if (st.react.k === 'hop') rHop = Math.sin(p * Math.PI);
      else if (st.react.k === 'spin') rSpin = easeInOut(p);
      else if (st.react.k === 'wave') rWave = p;
      else if (st.react.k === 'squish') rSquish = Math.sin(p * Math.PI);
    }

    const k = S.h / VALU_H;
    const hopP = (S.hop < 1 ? Math.sin(S.hop * Math.PI) : 0);
    const cheerP = S.cheer < 1 ? S.cheer : 1;
    const cheerHop = cheerP < 1 ? Math.abs(Math.sin(cheerP * Math.PI * 2)) * env(cheerP, 0.1, 0.85) : 0;
    const lift = (hopP * 1.1 + rHop * 0.7 + cheerHop * 0.45 + walk * Math.abs(Math.sin(time * 11)) * 0.12) * k;
    holder.position.set(S.x, -S.y + lift, 0);
    holder.scale.setScalar(k);
    holder.visible = S.on > 0.01;

    // escala de aparición con rebote
    const on = clamp(S.on);
    const pop = on < 1 ? on * (1 + Math.sin(on * Math.PI) * 0.12) : 1;
    // aplastar/estirar en saltos
    const squash = (S.hop < 1 ? (Math.sin(S.hop * Math.PI * 2) * -0.06) : 0) + rSquish * -0.12;
    const breath = reduce ? 0 : Math.sin(time * 2.1) * 0.012;
    const sitK = S.sit * 0.07;
    P.root.scale.set(pop * (1 - squash * 0.6 - breath * 0.4 + sitK), pop * (1 + squash + breath - sitK), pop * (1 - squash * 0.6 - breath * 0.4 + sitK));

    // giro: yaw base + caminar + spin + arrastre
    if (!st.dragging) st.dragYaw *= Math.pow(0.04, dt);
    const walkYaw = Math.sign(vx) * walk * 55 * D2R;
    const spin = (S.spin < 1 ? easeInOut(S.spin) * Math.PI * 2 : 0) + rSpin * Math.PI * 2;
    P.root.rotation.y = S.yaw * D2R + walkYaw + spin + st.dragYaw;
    P.root.rotation.z = (S.roll * D2R) + walk * Math.sin(time * 11) * 0.1 + (reduce ? 0 : Math.sin(time * 0.9) * 0.015);

    // mirada: parámetro de línea de tiempo + cursor cuando está tranquilo
    const curX = clamp((st.mx - S.x) / 700, -1, 1), curY = clamp((S.y - S.h * 0.8 - st.my) / 500, -1, 1);
    const fol = S.follow * (1 - S.point) * (1 - S.think);
    const pa = S.pointAng * D2R;
    const lx = S.lookX + curX * 0.5 * fol + Math.cos(pa) * 0.55 * S.point, ly = S.lookY + curY * 0.35 * fol + Math.sin(pa) * 0.3 * S.point;
    const nodP = S.nod < 1 ? Math.sin(S.nod * Math.PI * 3) * env(S.nod) * 0.22 : 0;
    const shakeP = S.shake < 1 ? Math.sin(S.shake * Math.PI * 4) * env(S.shake) * 0.3 : 0;
    const talk = S.talk * Math.sin(time * 9) * 0.03;
    P.headPivot.rotation.y = lerp(P.headPivot.rotation.y, lx * 0.6 + shakeP, Math.min(1, dt * 8));
    P.headPivot.rotation.x = lerp(P.headPivot.rotation.x, -ly * 0.35 + nodP + talk, Math.min(1, dt * 8));
    P.headPivot.rotation.z = lerp(P.headPivot.rotation.z, S.think * 0.2 + (reduce ? 0 : Math.sin(time * 0.7) * 0.03), Math.min(1, dt * 6));

    // brazos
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
    P.armR.rotation.z = lerp(P.armR.rotation.z, rz, Math.min(1, dt * 12));
    P.armL.rotation.z = lerp(P.armL.rotation.z, lz, Math.min(1, dt * 12));
    P.armR.rotation.x = lerp(P.armR.rotation.x, rx, Math.min(1, dt * 12));
    P.armL.rotation.x = lerp(P.armL.rotation.x, lx2, Math.min(1, dt * 12));

    // ceja y ojo (parpadeo)
    if (time > st.blinkAt) { st.blinkT = time; st.blinkAt = time + 2.2 + st.rnd() * 3.2; }
    const bp = (time - st.blinkT) / 0.16;
    const blink = bp >= 0 && bp < 1 ? Math.sin(bp * Math.PI) : 0;
    const surprise = Math.max(0, S.brow), sad = Math.max(0, -S.brow);
    P.eye.scale.set(S.eyeS * (1 + surprise * 0.06), S.eyeS * (1 - blink * 0.85 - S.wink * 0.8 + surprise * 0.1), 1);
    P.brow.position.y = surprise * 0.12 - sad * 0.04 + S.think * 0.05;
    P.brow.rotation.z = -sad * 0.18 + S.think * 0.16;

    // accesorios
    setAcc(P, 'chef', S.chef); setAcc(P, 'apron', S.apron); setAcc(P, 'tie', S.tie); setAcc(P, 'captain', S.captain); setAcc(P, 'lupa', S.lupa);
    setAcc(P, 'merchant', S.merchant); setAcc(P, 'cape', S.merchant); setAcc(P, 'bag', S.merchant);
    setAcc(P, 'phones', S.phones); setAcc(P, 'hardhat', S.hardhat);
    setAcc(P, 'hoodie', S.hoodie); setAcc(P, 'hoodieL', S.hoodie); setAcc(P, 'hoodieR', S.hoodie);
    setAcc(P, 'jacket', S.jacket); setAcc(P, 'jacketL', S.jacket); setAcc(P, 'jacketR', S.jacket);
    setAcc(P, 'shieldH', S.shieldH); setAcc(P, 'coinH', S.coinH); setAcc(P, 'arrowH', S.arrowH); setAcc(P, 'stick', S.stick); setAcc(P, 'basket', S.basket);
    if (P.acc.basket) P.acc.basket.userData.fill.children.forEach((b) => { const k = clamp(S.fill - b.userData.i); b.visible = k > 0.01; b.scale.setScalar(Math.max(0.001, k)); });
    if (P.acc.coinH) P.acc.coinH.rotation.y = -0.4 + Math.sin(time * 1.6) * 0.35;

    // sombra
    const sh = 1 - clamp(lift / (S.h * 0.3)) * 0.6;
    shadow.position.set(S.x, -S.y + S.h * 0.012, -S.h * 0.22);
    shadow.scale.set(S.h * 0.78 * sh * pop, S.h * 0.11 * sh * pop, 1);
    aimCamera();
    shadow.visible = holder.visible;
    shadow.material.opacity = sh;
  }

  return {
    S, P, renderer,
    update, render() { renderer.render(scene, camera); },
    resize(pr) { renderer.setPixelRatio(pr); renderer.setSize(1920, 1080, false); },
    // rectángulo aproximado en coordenadas del escenario
    hit(x, y) { if (S.on < 0.5) return false; const w = S.h * 0.42; return x > S.x - w && x < S.x + w && y > S.y - S.h * 1.02 && y < S.y + 10; },
    react(kind) { const now = performance.now() / 1000; const t = st.lastT; const ks = ['hop', 'spin', 'wave', 'squish']; const k = kind || ks[Math.floor(Math.random() * ks.length)]; st.react = { k, t0: t, d: k === 'wave' ? 1.6 : k === 'spin' ? 1.1 : 0.7 }; return k; },
    pointer(x, y) { st.mx = x; st.my = y; },
    drag(dx, active) { st.dragging = active; if (active) st.dragYaw = dx * 0.012; },
  };
}
