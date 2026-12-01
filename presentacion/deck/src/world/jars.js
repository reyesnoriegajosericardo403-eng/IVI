// Frascos Tonalli en 3D: vidrio, mermelada con semillas, tapa dorada moleteada y etiquetas reales
// (español al frente, ruso atrás). Se colocan por coordenadas del escenario: J[sabor] = {x, y, h, ...}.
import * as THREE from 'three';
import { stageCamera, canvasTexture, svgImage } from './world.js';
import { strawberry, mango, guava, C } from '../art.js';

export const FLAVORS = {
  fresa: { jam: '#A50E27', accent: C.fresa, es: 'Mermelada de fresa', ru: 'Джем клубничный', ruFruit: 'клубника', fruit: strawberry },
  mango: { jam: '#DD7410', accent: C.ambar, es: 'Mermelada de mango', ru: 'Джем из манго', ruFruit: 'манго', fruit: mango },
  guayaba: { jam: '#B23C5A', accent: C.guayaba, es: 'Mermelada de guayaba', ru: 'Джем из гуавы', ruFruit: 'гуава', fruit: guava },
};
const KEYS = Object.keys(FLAVORS);

const R = 0.333, LABEL_R = 0.3348, FRONT = Math.PI * 1.15, BACK = Math.PI * 0.75;

async function drawFront(f, tex) {
  const img = await svgImage(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400">${f.fruit(1)}</svg>`);
  const c = tex.image, g = c.getContext('2d'), W = c.width, H = c.height;
  g.fillStyle = '#FEF6EB'; g.fillRect(0, 0, W, H);
  g.fillStyle = f.accent; g.fillRect(0, 0, W, 118); g.fillRect(0, H - 54, W, 54);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.fillStyle = '#FFF7EC'; g.font = '800 82px Alegreya, serif';
  if ('letterSpacing' in g) g.letterSpacing = '8px';
  g.fillText('TONALLI', W / 2 + 4, 90);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  if (img) g.drawImage(img, W / 2 - 92, 132, 184, 184);
  g.fillStyle = f.accent; g.font = '700 52px Alegreya, serif'; g.fillText(f.es, W / 2, 372);
  g.fillStyle = '#7A5A4D'; g.font = '500 36px "Golos Text", sans-serif'; g.fillText(f.ru, W / 2, 424);
  g.fillStyle = '#FFF7EC'; g.font = '600 27px "Golos Text", sans-serif'; g.fillText('300 g    Hecho en México', W / 2, H - 17);
  tex.needsUpdate = true;
}

function drawBack(f, tex) {
  const c = tex.image, g = c.getContext('2d'), W = c.width, H = c.height;
  g.fillStyle = '#FEF6EB'; g.fillRect(0, 0, W, H);
  g.fillStyle = f.accent; g.fillRect(0, 0, W, 60);
  g.fillStyle = '#FFF7EC'; g.font = '700 30px "Golos Text", sans-serif'; g.textAlign = 'left'; g.fillText(f.ru, 74, 42);
  const rows = [
    `Состав: ${f.ruFruit}, сахар, пектин, лимонная кислота`,
    'Масса нетто: 300 г',
    'Дата изготовления: указана на крышке',
    'Срок годности: 24 месяца',
    'Хранить при 0…+25 °C, после вскрытия — в холодильнике',
    'Изготовитель: Tonalli Conservas Sustentables, Мексика',
    'Импортёр: ООО «…», Санкт-Петербург, Россия',
    'Пищевая ценность на 100 г: углеводы 62 г, 250 ккал',
  ];
  const num = (n, x, y) => { g.fillStyle = f.accent; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 19px "Golos Text"'; g.textAlign = 'center'; g.fillText(n, x, y + 7); g.textAlign = 'left'; };
  num(1, 40, 31);
  rows.forEach((r, i) => { const y = 102 + i * 44; num(i + 2, 40, y - 8); g.fillStyle = '#3A1F1A'; g.font = '500 23px "Golos Text", sans-serif'; g.fillText(r, 74, y); });
  // EAC + código de barras
  const y0 = H - 92; num(10, 40, y0 + 30);
  g.strokeStyle = '#3A1F1A'; g.lineWidth = 4; g.strokeRect(74, y0, 150, 62);
  g.fillStyle = '#3A1F1A'; g.font = '800 46px "Golos Text"'; g.fillText('EAC', 92, y0 + 48);
  for (let i = 0; i < 70; i++) { const w = (i * 7) % 3 + 1; g.fillRect(W - 360 + i * 4.6, y0, w, 62); }
  tex.needsUpdate = true;
}

function buildJar(f, env) {
  const grp = new THREE.Group();
  const inner = new THREE.Group(); grp.add(inner); // inner: rotación del frasco; grp: posición/escala
  const body = new THREE.Group(); inner.add(body); body.position.y = -0.5; // pivote al centro
  const P = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y));
  const glassPts = P([[0, 0], [0.24, 0], [0.3, 0.012], [0.325, 0.04], [R, 0.09], [R, 0.6], [0.326, 0.66], [0.305, 0.715], [0.283, 0.745], [0.28, 0.78]]);
  const jamPts = P([[0, 0.014], [0.23, 0.014], [0.29, 0.026], [0.314, 0.05], [0.322, 0.09], [0.322, 0.6], [0.315, 0.66], [0.297, 0.715], [0, 0.715]]);
  const jam = new THREE.Mesh(new THREE.LatheGeometry(jamPts, 72), new THREE.MeshPhysicalMaterial({
    color: f.jam, roughness: 0.3, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.15,
    emissive: new THREE.Color(f.jam), emissiveIntensity: 0.06, envMap: env, envMapIntensity: 0.55,
  }));
  body.add(jam);
  // semillas y trozos de fruta pegados al vidrio
  const seedGeo = new THREE.SphereGeometry(0.0075, 8, 6);
  const seeds = new THREE.InstancedMesh(seedGeo, new THREE.MeshStandardMaterial({ color: '#FFE9C9', roughness: 0.5 }), 90);
  const m4 = new THREE.Matrix4(); let s = 3;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2, y = 0.05 + rnd() * 0.63, r = 0.3245;
    m4.compose(new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, rnd())), new THREE.Vector3(1, 1.7, 0.5));
    seeds.setMatrixAt(i, m4);
  }
  body.add(seeds);
  const glass = new THREE.Mesh(new THREE.LatheGeometry(glassPts, 72), new THREE.MeshPhysicalMaterial({
    color: '#ffffff', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.11, clearcoat: 1, clearcoatRoughness: 0.03,
    envMap: env, envMapIntensity: 1.8, depthWrite: false, specularIntensity: 1,
  }));
  glass.renderOrder = 2; body.add(glass);
  // tapa dorada con moleteado
  const knurl = canvasTexture(512, 32, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 2, h); });
  knurl.wrapS = THREE.RepeatWrapping; knurl.repeat.set(6, 1);
  const gold = new THREE.MeshStandardMaterial({ color: '#D9A83A', metalness: 1, roughness: 0.28, envMap: env, envMapIntensity: 1.3, bumpMap: knurl, bumpScale: 0.5 });
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.15, 96, 1, false), gold);
  lid.position.y = 0.82; body.add(lid);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.284, 0.3, 0.022, 96), new THREE.MeshStandardMaterial({ color: '#E2B54E', metalness: 1, roughness: 0.22, envMap: env, envMapIntensity: 1.3 }));
  cap.position.y = 0.906; body.add(cap);
  // etiquetas
  const front = canvasTexture(1536, 508, () => {}); drawFront(f, front);
  const back = canvasTexture(1024, 520, () => {}); drawBack(f, back);
  const lblMat = (map) => new THREE.MeshStandardMaterial({ map, roughness: 0.85, metalness: 0, envMap: env, envMapIntensity: 0.25, side: THREE.FrontSide });
  const fl = new THREE.Mesh(new THREE.CylinderGeometry(LABEL_R, LABEL_R, 0.4, 96, 1, true, -FRONT / 2, FRONT), lblMat(front));
  fl.position.y = 0.36; body.add(fl);
  const bl = new THREE.Mesh(new THREE.CylinderGeometry(LABEL_R, LABEL_R, 0.4, 96, 1, true, Math.PI - BACK / 2, BACK), lblMat(back));
  bl.position.y = 0.36; body.add(bl);
  return { grp, inner, front, back, redraw: () => { drawFront(f, front); drawBack(f, back); } };
}

export function createJars(world) {
  const scene = new THREE.Scene();
  const { cam, k, toWorld } = stageCamera(26, 14);
  scene.add(new THREE.HemisphereLight('#FFF1DC', '#3A1F1A', 0.9));
  const key = new THREE.DirectionalLight('#FFE3BD', 2.4); key.position.set(-4, 6, 7); scene.add(key);
  const rim = new THREE.DirectionalLight('#FFD08A', 2.2); rim.position.set(6, 3, -5); scene.add(rim);
  const fill = new THREE.DirectionalLight('#FFF7EC', 0.6); fill.position.set(3, -2, 6); scene.add(fill);

  const shadowTex = canvasTexture(256, 128, (g) => {
    const r = g.createRadialGradient(128, 64, 0, 128, 64, 128); r.addColorStop(0, 'rgba(25,6,8,.55)'); r.addColorStop(1, 'rgba(25,6,8,0)');
    g.setTransform(1, 0, 0, 0.5, 0, 32); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  });
  const P = { on: 0 };
  const J = {}, objs = {};
  KEYS.forEach((key, i) => {
    const o = buildJar(FLAVORS[key], world.env);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.32), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    scene.add(o.grp, sh); o.sh = sh; objs[key] = o;
    // x, y: centro en px · h: alto en px · ry/rx/rz en grados · float: 0..1 flotación · shadow: 0..1
    J[key] = { x: 960, y: 1600, h: 420, ry: 0, rx: 0, rz: 0, float: 1, shadow: 1, z: 0 };
  });
  const ease = { x: 0 };
  function update(time, drag) {
    ease.x += ((drag.active ? drag.x : 0) - ease.x) * (drag.active ? 0.35 : 0.06);
    KEYS.forEach((key, i) => {
      const j = J[key], o = objs[key];
      const bob = Math.sin(time * 1.05 + i * 2.1) * 9 * j.float;
      const [wx, wy] = toWorld(j.x, j.y + bob);
      const s = j.h * k;
      o.grp.position.set(wx, wy, j.z);
      o.grp.scale.setScalar(s);
      o.inner.rotation.set(
        THREE.MathUtils.degToRad(j.rx + Math.sin(time * 0.7 + i) * 3 * j.float),
        THREE.MathUtils.degToRad(j.ry + Math.sin(time * 0.42 + i * 1.3) * 9 * j.float + ease.x * 0.45),
        THREE.MathUtils.degToRad(j.rz + Math.sin(time * 0.55 + i * 0.7) * 2.5 * j.float));
      o.grp.visible = j.y < 1500 && j.y > -400;
      const [sx, sy] = toWorld(j.x, j.y + j.h * 0.56);
      o.sh.position.set(sx, sy, j.z - 0.6);
      o.sh.scale.setScalar(s * (0.95 - bob * 0.002));
      o.sh.material.opacity = j.shadow * (0.85 - Math.abs(bob) * 0.02);
      o.sh.visible = o.grp.visible && j.shadow > 0.01;
    });
  }
  return { name: 'jars', scene, camera: cam, P, J, objs, update, redraw: () => KEYS.forEach((k2) => objs[k2].redraw()) };
}
