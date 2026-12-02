// Recorrido 3D «Once documentos, dos aduanas»: mesa con el expediente → garita de Veracruz → carga a bordo
// → garita de San Petersburgo → almacén del importador. Todo lo mueve S (línea de tiempo) salvo el ambiente.
import * as THREE from 'three';
import { canvasTexture } from './world.js';

export const DOCS = [
  { n: 'Contrato de compraventa', by: 'Tonalli e importador', why: 'Fija precio, Incoterm CIF, forma de pago y arbitraje.', miss: 'No hay reglas claras de pago ni de riesgo; el banco no libera el cobro.' },
  { n: 'Factura comercial y CFDI', by: 'Tonalli', why: 'Valor de la mercancía; el CFDI lleva el complemento de comercio exterior.', miss: 'No se puede tramitar el pedimento ni acreditar la exportación ante el SAT.' },
  { n: 'Lista de empaque', by: 'Tonalli', why: 'Detalle de cajas, tarimas y pesos del embarque.', miss: 'La revisión tarda más; una diferencia de peso puede retener la carga.' },
  { n: 'Carta de instrucciones', by: 'Tonalli', why: 'Indica al agente aduanal y al transportista cómo despachar.', miss: 'El agente no puede actuar a nombre de Tonalli; el despacho se retrasa.' },
  { n: 'Pedimento de exportación A1', by: 'Agente aduanal', why: 'Declaración de exportación definitiva ante la aduana mexicana.', miss: 'La mercancía no puede salir legalmente de México.' },
  { n: 'Conocimiento de embarque', by: 'Naviera', why: 'Recibo de la carga, contrato de transporte y título de la mercancía.', miss: 'El comprador no puede reclamar el contenedor en destino.' },
  { n: 'Póliza de seguro', by: 'Aseguradora', why: 'Cubre la carga; en CIF, al menos el 110 % del valor.', miss: 'Se incumple el CIF y una rotura de vidrio queda sin cobertura.' },
  { n: 'Certificado de origen', by: 'Si se solicita', why: 'Acredita que la mercancía es mexicana.', miss: 'Si el importador lo pide y no está, puede haber retención.' },
  { n: 'Certificado de libre venta', by: 'COFEPRIS, si se solicita', why: 'Prueba que el producto se vende legalmente en México.', miss: 'La verificación sanitaria en destino puede detenerse.' },
  { n: 'Declaración de conformidad EAC', by: 'Importador', why: 'Acredita que cumple los reglamentos de la Unión Económica Euroasiática.', miss: 'No se puede vender en Rusia: retención o reexportación.' },
  { n: 'Declaración de importación', by: 'Importador o agente ruso', why: 'Declara la mercancía en Rusia y calcula arancel e IVA.', miss: 'No hay liberación; se acumulan almacenaje y multas.' },
];
const GATE_INFO = {
  sem: { n: 'Selección automatizada', by: 'Sistema de la aduana', why: 'Verde: desaduanamiento libre. Rojo: reconocimiento, revisión documental o física.', miss: 'Con documentos incompletos el reconocimiento detecta la falta y la carga se retiene.' },
  ped: DOCS[4],
  eac: DOCS[9],
  pay: { n: 'Arancel e IVA', by: 'Lo paga el importador', why: 'Arancel 4 466 USD + IVA 9 651 USD = 14 117 USD por contenedor (estimación). El IVA es acreditable.', miss: 'Sin pago no hay liberación.' },
};

const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const DESK = new THREE.Vector3(-8, 0, 9), GMX = 14, PORT = 30, GRU = 70, WARE = 84;

function wrap(g, text, x, y, maxW, lh) {
  const words = text.split(' '); let line = '', yy = y;
  for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { g.fillText(line, x, yy); line = w; yy += lh; } else line = t; }
  if (line) g.fillText(line, x, yy); return yy;
}
function docTextures(d, i) {
  const ru = i >= 9;
  const front = canvasTexture(600, 840, (g, W, H) => {
    g.fillStyle = '#FBF5EC'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#5C0F22'; g.fillRect(0, 0, W, 86);
    g.fillStyle = '#CFAE6B'; g.font = '500 32px Jost'; g.fillText(String(i + 1).padStart(2, '0'), 36, 56);
    g.textAlign = 'right'; g.fillText(ru ? 'Санкт-Петербург' : 'Zamora · Veracruz', W - 36, 56); g.textAlign = 'left';
    g.fillStyle = '#5C0F22'; g.font = '700 52px BodoniTitle'; const yy = wrap(g, d.n, 36, 170, W - 72, 62);
    g.fillStyle = '#7A5A4D'; g.font = 'italic 500 32px Bodoni'; g.fillText(d.by, 36, yy + 52);
    g.fillStyle = 'rgba(26,6,11,.14)'; for (let k = 0; k < 9; k++) g.fillRect(36, yy + 100 + k * 34, (W - 72) * (k % 3 === 2 ? 0.6 : 0.95), 12);
    g.strokeStyle = '#CFAE6B'; g.lineWidth = 4; g.beginPath(); g.arc(W - 120, H - 120, 70, 0, 7); g.stroke();
    g.fillStyle = '#CFAE6B'; g.font = '700 28px BodoniTitle'; g.textAlign = 'center'; g.fillText(ru && i === 9 ? 'EAC' : 'TONALLI', W - 120, H - 110); g.textAlign = 'left';
    g.fillStyle = 'rgba(26,6,11,.5)'; g.fillRect(36, H - 96, 220, 3); g.font = '400 22px Jost'; g.fillText('Firma', 36, H - 62);
  });
  const back = canvasTexture(600, 840, (g, W, H) => {
    g.fillStyle = '#F3E8D4'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#5C0F22'; g.font = 'italic 600 40px Bodoni'; g.fillText('Para qué sirve', 40, 90);
    g.fillStyle = '#1A060B'; g.font = '400 34px Jost'; const y1 = wrap(g, d.why, 40, 150, W - 80, 46);
    g.fillStyle = '#B2122F'; g.font = 'italic 600 40px Bodoni'; g.fillText('Si falta', 40, y1 + 90);
    g.fillStyle = '#1A060B'; g.font = '400 34px Jost'; wrap(g, d.miss, 40, y1 + 150, W - 80, 46);
  });
  return { front, back };
}

export function createCustoms(world, labelLayer) {
  const scene = new THREE.Scene(); scene.environment = world.env;
  const fogCol = new THREE.Color('#2B0A12'); scene.fog = new THREE.Fog(fogCol, 26, 70);
  const cam = new THREE.PerspectiveCamera(34, 16 / 9, 0.05, 400);
  const std = (color, rough = 0.5, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const MT = {
    walnut: std('#3B1A12', 0.45), leather: std('#5C0F22', 0.55), gold: std('#CFAE6B', 0.3, 1), steel: std('#C9CDD2', 0.3, 1), dark: std('#1E1416', 0.7),
    ivory: std('#EDE3D1', 0.6), paint: std('#5C0F22', 0.45, 0.2), road: std('#2A2224', 0.9, 0, { envMapIntensity: 0.2 }), ground: std('#1C090E', 0.9, 0, { envMapIntensity: 0.15 }), concrete: std('#8E7E76', 0.9), glassD: std('#2E3A40', 0.15, 0.4),
    lampG: new THREE.MeshBasicMaterial({ color: '#FFE3B0', toneMapped: false }),
  };
  const add = (geo, mat, x, y, z, p = scene, sh = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (sh) { m.castShadow = true; m.receiveShadow = true; } p.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, p, sh) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p, sh);
  const cyl = (rt, rb, h, mat, x, y, z, p, sh, seg = 24) => add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, p, sh);
  const label = (w, h, draw, x, y, z, p = scene, ry = 0) => { const tex = canvasTexture(Math.round(512 * w / h), 512, draw); const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }), x, y, z, p, false); m.rotation.y = ry; return m; };

  const hemi = new THREE.HemisphereLight('#FFE4C4', '#2B0A12', 1.0); scene.add(hemi);
  const key = new THREE.DirectionalLight('#FFD9A8', 2.3); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 60 }); key.shadow.bias = -0.0006; scene.add(key, key.target);

  // suelo y carretera
  const ground = add(new THREE.PlaneGeometry(260, 120), MT.ground, 50, 0, 0, scene, false); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
  const road = add(new THREE.PlaneGeometry(100, 7), MT.road, 50, 0.005, 0, scene, false); road.rotation.x = -Math.PI / 2; road.receiveShadow = true;
  for (let x = 2; x < 100; x += 3) { const d = add(new THREE.PlaneGeometry(1.4, 0.12), new THREE.MeshBasicMaterial({ color: '#CFAE6B', transparent: true, opacity: 0.7 }), x, 0.01, 0, scene, false); d.rotation.x = -Math.PI / 2; }

  // ===== mesa del expediente =====
  const desk = new THREE.Group(); desk.position.copy(DESK); scene.add(desk);
  box(2.6, 0.07, 1.5, MT.walnut, 0, 0.9, 0, desk); for (const sx of [-1.2, 1.2]) for (const sz of [-0.65, 0.65]) box(0.07, 0.9, 0.07, MT.walnut, sx, 0.45, sz, desk);
  box(2.1, 0.01, 1.25, MT.leather, -0.12, 0.94, 0, desk, false);
  const rug = add(new THREE.PlaneGeometry(6, 4), std('#24070F', 0.95), 0, 0.006, 0.2, desk, false); rug.rotation.x = -Math.PI / 2; rug.receiveShadow = true;
  add(new THREE.PlaneGeometry(7, 3.4), std('#26080F', 0.8), 0, 1.7, -1.4, desk, false);
  cyl(0.12, 0.14, 0.04, MT.gold, 1.05, 0.955, -0.58, desk); const arm = cyl(0.015, 0.015, 0.6, MT.gold, 1.05, 1.25, -0.58, desk, false, 8);
  const shade = cyl(0.06, 0.16, 0.16, MT.gold, 0.92, 1.52, -0.5, desk); shade.rotation.z = 0.6;
  const lampL = new THREE.PointLight('#FFD9A0', 1.6, 4, 1.6); lampL.position.set(0.6, 1.5, -0.3); desk.add(lampL);
  // carpeta
  const folder = new THREE.Group(); folder.position.set(0.86, 0.95, 0.05); desk.add(folder);
  box(0.36, 0.012, 0.5, MT.leather, 0, 0, 0, folder);
  const lid = new THREE.Group(); lid.position.set(-0.18, 0.012, 0); folder.add(lid);
  const lidM = box(0.36, 0.012, 0.5, MT.leather, -0.18, 0, 0, lid); // abierta hacia la izquierda
  const flTex = canvasTexture(512, 256, (g, W, H) => { g.fillStyle = '#CFAE6B'; g.font = '700 70px BodoniTitle'; g.textAlign = 'center'; g.fillText('EXPEDIENTE', W / 2, 110); g.font = '400 40px Jost'; g.fillText('Embarque Tonalli · TZ-0412', W / 2, 180); });
  const flLbl = add(new THREE.PlaneGeometry(0.3, 0.15), new THREE.MeshBasicMaterial({ map: flTex, transparent: true, toneMapped: false }), -0.18, -0.008, 0, lid, false); flLbl.rotation.x = Math.PI / 2;
  // documentos
  const DW = 0.3, DH = 0.42;
  const docs = DOCS.map((d, i) => {
    const { front, back } = docTextures(d, i);
    const o = new THREE.Group(); desk.add(o);
    const f = new THREE.Group(); o.add(f);
    const fm = add(new THREE.PlaneGeometry(DW, DH), new THREE.MeshStandardMaterial({ map: front, roughness: 0.85 }), 0, 0, 0, f, false); fm.castShadow = true;
    const bm = add(new THREE.PlaneGeometry(DW, DH), new THREE.MeshStandardMaterial({ map: back, roughness: 0.85 }), 0, 0, -0.0005, f, false); bm.rotation.y = Math.PI;
    const col = i % 4, row = Math.floor(i / 4);
    const home = new THREE.Vector3(-1.02 + col * 0.38, 0.952 + i * 0.0004, -0.47 + row * 0.47);
    return { o, f, home, rz: ((i * 37) % 7 - 3) * 0.03 };
  });

  // ===== camión y contenedor =====
  const ctex = canvasTexture(1024, 440, (g, W, H) => { g.fillStyle = '#8E1530'; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 22) { g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x, 0, 7, H); } g.fillStyle = '#CFAE6B'; g.font = '700 150px BodoniTitle'; g.fillText('TONALLI', 60, 250); g.font = '400 42px Jost'; g.fillText('Conservas de origen · Zamora, Michoacán', 66, 330); });
  const cPlain = std('#8E1530', 0.55, 0.3), cSide = std('#ffffff', 0.55, 0.3, { map: ctex });
  const truck = () => {
    const t = new THREE.Group(); scene.add(t);
    box(8.2, 0.35, 2.3, MT.dark, 0, 0.95, 0, t);
    box(2.2, 2.4, 2.4, MT.ivory, 4.6, 1.9, 0, t); box(0.05, 0.9, 2.0, MT.glassD, 5.72, 2.4, 0, t, false); box(2.25, 0.25, 2.45, MT.paint, 4.6, 0.95, 0, t);
    for (const x of [-2.8, -1.6, 2.0, 4.6]) for (const z of [-1.05, 1.05]) { const w = cyl(0.5, 0.5, 0.36, MT.dark, x, 0.5, z, t, true, 18); w.rotation.x = Math.PI / 2; }
    const c = box(6.06, 2.59, 2.44, [cPlain, cPlain, cPlain, cPlain, cSide, cSide], -0.9, 2.42, 0, t);
    return { g: t, c };
  };
  const T1 = truck(), T2 = truck();

  // ===== garitas =====
  const gate = (gx, title, sub, ru) => {
    const g = new THREE.Group(); g.position.x = gx; scene.add(g);
    for (const sx of [-1.6, 1.6]) for (const sz of [-3.2, 3.2]) box(0.3, 4.6, 0.3, MT.ivory, sx, 2.3, sz, g);
    box(4.0, 0.35, 7.4, MT.paint, 0, 4.75, 0, g); box(4.06, 0.06, 7.46, MT.gold, 0, 4.55, 0, g, false);
    for (let k = -1; k <= 1; k++) { const b = add(new THREE.CircleGeometry(0.25, 20), MT.lampG, k * 1.1, 4.54, 0, g, false); b.rotation.x = Math.PI / 2; }
    label(4.0, 0.8, (c, W, H) => { c.fillStyle = '#5C0F22'; c.fillRect(0, 0, W, H); c.fillStyle = '#CFAE6B'; c.font = '700 200px BodoniTitle'; c.textAlign = 'center'; c.fillText(title, W / 2, 230); c.font = '400 120px Jost'; c.fillText(sub, W / 2, 400); }, 0, 4.75, 3.72, g);
    // caseta
    box(2.2, 2.6, 2.0, MT.ivory, -0.2, 1.3, -5.0, g); box(2.22, 0.9, 2.02, MT.glassD, -0.2, 1.75, -5.0, g, false); box(2.4, 0.15, 2.2, MT.paint, -0.2, 2.68, -5.0, g);
    // semáforo
    const pole = new THREE.Group(); pole.position.set(-1.1, 0, 3.7); g.add(pole);
    box(0.12, 2.2, 0.12, MT.dark, 0, 1.1, 0, pole); box(0.5, 0.95, 0.4, MT.dark, 0, 2.55, 0, pole);
    const red = add(new THREE.SphereGeometry(0.15, 16, 12), std('#B2122F', 0.3, 0, { emissive: '#B2122F', emissiveIntensity: 0.1 }), 0, 2.78, 0.2, pole, false);
    const green = add(new THREE.SphereGeometry(0.15, 16, 12), std('#7FD08A', 0.3, 0, { emissive: '#7FD08A', emissiveIntensity: 0.1 }), 0, 2.36, 0.2, pole, false);
    // pluma
    const bar = new THREE.Group(); bar.position.set(1.95, 1.05, 3.6); g.add(bar);
    box(0.3, 1.1, 0.3, MT.paint, 0, -0.5, 0, bar);
    const armB = new THREE.Group(); bar.add(armB);
    for (let k = 0; k < 9; k++) box(0.08, 0.1, 0.6, k % 2 ? MT.ivory : std('#B2122F', 0.5), 0, 0, -0.3 - k * 0.6, armB, false);
    // pantalla de la caseta
    const scrTex = canvasTexture(768, 384, () => {});
    const scr = add(new THREE.PlaneGeometry(1.8, 0.9), new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false }), -0.2, 3.25, -3.98, g, false);
    box(1.9, 1.0, 0.06, MT.dark, -0.2, 3.25, -4.03, g, false); box(0.1, 0.7, 0.1, MT.dark, -0.2, 2.75, -4.03, g, false);
    return { g, red, green, armB, scrTex, scr, last: '', ru };
  };
  const MXG = gate(GMX, 'ADUANA', 'Veracruz, México', false);
  const RUG = gate(GRU, 'ТАМОЖНЯ', 'San Petersburgo, Rusia', true);
  // sello 3D (pedimento / EAC) y hoja que se sella frente a la caseta
  const stampDoc = (gx, txt, color) => {
    const g = new THREE.Group(); g.position.set(gx - 0.2, 1.55, -3.5); scene.add(g);
    const paper = add(new THREE.PlaneGeometry(0.8, 1.1), std('#FBF5EC', 0.8), 0, 0, 0, g, false); paper.rotation.x = -0.25;
    const ink = canvasTexture(512, 512, (c, W, H) => { c.strokeStyle = color; c.lineWidth = 22; c.beginPath(); c.arc(W / 2, H / 2, 200, 0, 7); c.stroke(); c.lineWidth = 8; c.beginPath(); c.arc(W / 2, H / 2, 160, 0, 7); c.stroke(); c.fillStyle = color; c.font = '700 96px BodoniTitle'; c.textAlign = 'center'; c.fillText(txt[0], W / 2, H / 2 + 10); c.font = '600 44px Jost'; c.fillText(txt[1], W / 2, H / 2 + 80); });
    const mark = add(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: ink, transparent: true, toneMapped: false, depthWrite: false }), 0, 0.02, 0.06, g, false); mark.rotation.x = -0.25;
    const st = new THREE.Group(); g.add(st); cyl(0.05, 0.06, 0.3, MT.walnut, 0, 0.35, 0, st); cyl(0.2, 0.2, 0.08, MT.gold, 0, 0.16, 0, st);
    return { g, mark, st };
  };
  const SMX = stampDoc(GMX, ['A1', 'DESPACHADO'], '#B2122F'), SRU = stampDoc(GRU, ['EAC', 'CONFORME'], '#1A060B');

  // ===== puerto: grúa y buque =====
  const crane = new THREE.Group(); crane.position.set(PORT, 0, -1); scene.add(crane);
  for (const sx of [-2.5, 2.5]) for (const sz of [-3, 3]) box(0.4, 12, 0.4, std('#D9B26A', 0.5, 0.3), sx, 6, sz, crane);
  box(5.4, 0.7, 0.7, std('#D9B26A', 0.5, 0.3), 0, 12, -3, crane); box(5.4, 0.7, 0.7, std('#D9B26A', 0.5, 0.3), 0, 12, 3, crane);
  const boom = box(1.2, 0.9, 26, std('#D9B26A', 0.5, 0.3), 0, 12.8, -6, crane);
  const spreader = box(6.3, 0.35, 2.6, MT.gold, 0, 8, 0, crane);
  const ship = new THREE.Group(); ship.position.set(PORT, 0, -12); scene.add(ship);
  box(46, 4.5, 9, MT.dark, 0, 0.6, 0, ship); box(46.2, 0.6, 9.2, std('#B2122F', 0.5), 0, 2.4, 0, ship);
  box(6, 7, 8, MT.ivory, -18, 6.3, 0, ship); cyl(0.9, 1.1, 3, std('#D8791B', 0.5), -19, 11, 0, ship);
  const stackM = new THREE.InstancedMesh(new THREE.BoxGeometry(6, 2.5, 2.4), std('#ffffff', 0.7), 30); ship.add(stackM);
  { const m4 = new THREE.Matrix4(), pal = ['#5C0F22', '#7A5A4D', '#3E4A3A', '#D8791B', '#2B3A4A', '#B84A66']; let k = 0; for (let b = 0; b < 5; b++) for (let r = 0; r < 3; r++) for (let h = 0; h < 2; h++) { if (b === 2 && r === 2 && h === 1) { m4.makeScale(0, 0, 0); } else m4.makeTranslation(-10 + b * 6.4, 4.1 + h * 2.55, -2.6 + r * 2.6); stackM.setMatrixAt(k, m4); stackM.setColorAt(k, new THREE.Color(pal[(k * 5) % pal.length])); k++; } stackM.count = k; }
  const SLOT = new THREE.Vector3(-10 + 2 * 6.4, 4.1 + 2.55, -2.6 + 2 * 2.6);
  // almacén
  const ware = new THREE.Group(); ware.position.set(WARE + 4, 0, -2); scene.add(ware);
  box(9, 6, 10, MT.ivory, 0, 3, 0, ware); box(9.2, 0.5, 10.2, MT.paint, 0, 6.2, 0, ware);
  const door = box(3.4, 3.4, 0.1, std('#7A5A4D', 0.6, 0.3), -4.56, 1.7, 0, ware); door.rotation.y = Math.PI / 2;
  label(5, 1.0, (c, W, H) => { c.fillStyle = '#5C0F22'; c.font = '700 200px BodoniTitle'; c.textAlign = 'center'; c.fillText('Almacén', W / 2, 220); c.font = '400 110px Jost'; c.fillText('del importador', W / 2, 400); }, -4.58, 4.6, 0, ware, -Math.PI / 2);

  // ---- etiquetas interactivas ----
  const hot = [];
  const mkHot = (key, text) => { const el = document.createElement('div'); el.className = 'plabel'; el.innerHTML = `<span>${text}</span><button class="hot" data-hot="${key}" aria-label="Ver ficha: ${text}">i</button>`; labelLayer.appendChild(el); const h = { el, key, pos: new THREE.Vector3(), on: 0 }; hot.push(h); return h; };
  const docHot = DOCS.map((d, i) => mkHot('d' + i, String(i + 1).padStart(2, '0')));
  const gHot = { sem: mkHot('sem', 'Semáforo'), ped: mkHot('ped', 'Pedimento A1'), eac: mkHot('eac', 'Conformidad EAC'), pay: mkHot('pay', 'Arancel e IVA') };
  const ficha = document.createElement('div'); ficha.className = 'ficha'; labelLayer.appendChild(ficha);
  const open = (info, num) => {
    ficha.innerHTML = `<button class="x" data-hot="close" aria-label="Cerrar">×</button>${num ? `<span class="n data">${num}</span>` : ''}<h3>${info.n}</h3><dl><dt>Quién lo emite</dt><dd>${info.by}</dd><dt>Para qué sirve</dt><dd>${info.why}</dd></dl><button class="miss" data-hot="miss">¿Y si falta?</button><div class="missTxt">${info.miss}</div>`;
    ficha.classList.remove('showMiss'); ficha.classList.add('open');
  };
  labelLayer.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hot]'); if (!b) return; const v = b.dataset.hot;
    if (v === 'close') ficha.classList.remove('open'); else if (v === 'miss') ficha.classList.toggle('showMiss');
    else if (v[0] === 'd') { const i = +v.slice(1); open(DOCS[i], String(i + 1).padStart(2, '0')); } else if (GATE_INFO[v]) open(GATE_INFO[v]);
  });

  // ---- parámetros ----
  const S = {
    tx: -8.6, ty: 0.95, tz: 9.05, az: 0, el: 64, dist: 3.2,
    docsUp: 0, docsIn: 0, lid: 0, docHot: 0, gateHot: 0,
    t1: -14, semMX: 0, stampMX: 0, barMX: 0, lift: 0, sail: 0, cold: 0,
    t2: 56, semRU: 0, stampRU: 0, pay: 0, barRU: 0, door: 0,
  };
  const P = { on: 0 };
  const v = new THREE.Vector3(), q = new THREE.Quaternion();
  const view = { az: 0, el: 0 };
  const deskW = (p) => p.clone().add(DESK);
  function drawScreen(G, key, fn) { if (G.last === key) return; G.last = key; const c = G.scrTex.image, g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); fn(g, c.width, c.height); G.scrTex.needsUpdate = true; }
  function update(time, drag) {
    view.az += ((drag.active ? -drag.x * 0.1 : 0) - view.az) * 0.12; view.el += ((drag.active ? drag.y * 0.05 : 0) - view.el) * 0.12;
    // documentos: oleada de aparición (sube y gira) y vuelo a la carpeta
    const fpos = folder.position.clone();
    docs.forEach((d, i) => {
      const up = clamp01(S.docsUp * 1.7 - i * 0.065), inn = clamp01(S.docsIn - i * 0.82) ;
      const lift = Math.sin(up * Math.PI) * 0.22;
      const target = fpos.clone().add(new THREE.Vector3(0, 0.012 + i * 0.0025, 0));
      d.o.position.copy(d.home).lerp(target, sm(0, 1, inn)); d.o.position.y += lift + Math.sin(inn * Math.PI) * 0.35;
      d.o.rotation.set(-Math.PI / 2, 0, d.rz * (1 - inn));
      d.f.rotation.y = up * Math.PI * 2;
      const s = (0.25 + 0.75 * sm(0, 0.35, up)) * (1 - 0.1 * inn); d.o.scale.setScalar(s);
      d.o.visible = up > 0.001 || S.docsIn > 0;
    });
    lid.rotation.z = -Math.PI * sm(0, 1, S.lid) * 0.99;
    // camiones
    T1.g.position.set(S.t1, 0, 0); T2.g.position.set(S.t2, 0, 0);
    // carga a bordo con la grúa
    const onT = new THREE.Vector3(S.t1 - 0.9, 2.42, 0);
    const slotW = SLOT.clone().add(ship.position).add(new THREE.Vector3(S.sail * 60, 0, 0));
    let cp;
    if (S.lift <= 0) cp = onT; else {
      const l = S.lift, upY = 10;
      if (l < 0.3) { cp = onT.clone(); cp.y = onT.y + (upY - onT.y) * sm(0, 0.3, l); }
      else if (l < 0.7) { const k = sm(0.3, 0.7, l); cp = new THREE.Vector3(onT.x + (slotW.x - onT.x) * k, upY, onT.z + (slotW.z - onT.z) * k); }
      else { cp = slotW.clone(); cp.y = upY + (slotW.y - upY) * sm(0.7, 1, l); }
    }
    T1.c.position.copy(cp).sub(T1.g.position);
    spreader.position.set(cp.x - PORT, Math.max(cp.y + 1.5, 3.8), cp.z + 1);
    ship.position.x = PORT + S.sail * 60;
    // semáforos, plumas y sellos
    const blink = (k) => (k > 0 && k < 1 ? (Math.sin(time * 9) > 0 ? 1 : 0) : 0);
    MXG.red.material.emissiveIntensity = S.semMX < 1 ? 0.15 + 1.4 * blink(S.semMX) : 0.05; MXG.green.material.emissiveIntensity = S.semMX >= 1 ? 1.8 : 0.05;
    RUG.red.material.emissiveIntensity = S.semRU < 1 ? 0.15 + 1.4 * blink(S.semRU) : 0.05; RUG.green.material.emissiveIntensity = S.semRU >= 1 ? 1.8 : 0.05;
    MXG.armB.rotation.x = sm(0, 1, S.barMX) * Math.PI * 0.45; RUG.armB.rotation.x = sm(0, 1, S.barRU) * Math.PI * 0.45;
    for (const [St, k] of [[SMX, S.stampMX], [SRU, S.stampRU]]) {
      St.g.visible = k > 0.001 && k < 1.999;
      const down = sm(0.15, 0.45, k) * (1 - sm(0.55, 0.9, k));
      St.st.position.y = 0.6 - down * 0.55; St.st.position.z = 0.2 - down * 0.1;
      St.mark.material.opacity = sm(0.43, 0.5, k); St.mark.scale.setScalar(1.25 - 0.25 * sm(0.43, 0.6, k));
      St.g.scale.setScalar(sm(0, 0.15, k) * (1 - sm(1.6, 1.99, k)));
    }
    drawScreen(MXG, 'm' + (S.semMX >= 1 ? 1 : 0) + (S.stampMX > 0.5 ? 1 : 0), (c, W, H) => { c.fillStyle = '#16050A'; c.fillRect(0, 0, W, H); c.fillStyle = '#CFAE6B'; c.font = '500 44px Jost'; c.fillText('Pedimento A1 · Exportación', 34, 70); c.fillStyle = '#FBF5EC'; c.font = '600 64px Jost'; c.fillText(S.semMX >= 1 ? 'Desaduanamiento libre' : 'Selección automatizada…', 34, 180); c.fillStyle = S.stampMX > 0.5 ? '#9FE0A8' : 'rgba(251,245,236,.5)'; c.font = '500 44px Jost'; c.fillText(S.stampMX > 0.5 ? 'Despachado · IVA 0 %' : 'En revisión', 34, 280); });
    const paid = Math.round(14117 * sm(0, 1, S.pay));
    drawScreen(RUG, 'r' + paid + (S.semRU >= 1 ? 1 : 0), (c, W, H) => { c.fillStyle = '#16050A'; c.fillRect(0, 0, W, H); c.fillStyle = '#CFAE6B'; c.font = '500 40px Jost'; c.fillText('Декларация на товары', 34, 64); c.fillStyle = 'rgba(251,245,236,.75)'; c.font = '400 40px Jost'; c.fillText('Arancel + IVA', 34, 150); c.fillStyle = '#FBF5EC'; c.font = '600 92px Jost'; c.fillText(`${String(paid).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} USD`, 34, 252); c.fillStyle = S.semRU >= 1 ? '#9FE0A8' : 'rgba(251,245,236,.5)'; c.font = '500 40px Jost'; c.fillText(S.semRU >= 1 ? 'Выпуск разрешён · Liberado' : 'En trámite', 34, 330); });
    door.position.y = 1.7 + sm(0, 1, S.door) * 3.0;
    // luz y atmósfera: atardecer en Veracruz, cielo frío en San Petersburgo
    hemi.color.set('#FFE4C4').lerp(new THREE.Color('#E6E8EE'), S.cold); key.color.set('#FFD9A8').lerp(new THREE.Color('#F2F0EA'), S.cold);
    fogCol.set('#2B0A12').lerp(new THREE.Color('#1A1418'), S.cold); scene.fog.color.copy(fogCol);
    // cámara
    const az = THREE.MathUtils.degToRad(S.az + view.az + Math.sin(time * 0.2) * 1), el = THREE.MathUtils.degToRad(Math.max(4, Math.min(86, S.el + view.el)));
    const T = v.set(S.tx, S.ty, S.tz);
    cam.position.set(T.x + S.dist * Math.cos(el) * Math.sin(az), T.y + S.dist * Math.sin(el), T.z + S.dist * Math.cos(el) * Math.cos(az));
    cam.lookAt(T); cam.updateMatrixWorld();
    key.position.set(T.x - 8, 16, T.z + 10); key.target.position.copy(T); key.target.updateMatrixWorld();
    // etiquetas
    docs.forEach((d, i) => { docHot[i].pos.copy(d.o.position).add(DESK).add(new THREE.Vector3(0.1, 0.03, -0.16)); docHot[i].on = S.docHot * (1 - clamp01(S.docsIn - i * 0.82) > 0.5 ? 1 : 0); });
    gHot.sem.pos.set(GMX - 1.1, 3.2, 3.7); gHot.ped.pos.set(GMX - 0.2, 2.3, -3.5); gHot.eac.pos.set(GRU - 0.2, 2.3, -3.5); gHot.pay.pos.set(GRU - 0.2, 3.9, -4.0);
    gHot.sem.on = gHot.ped.on = S.gateHot === 1 ? 1 : 0; gHot.eac.on = gHot.pay.on = S.gateHot === 2 ? 1 : 0;
    for (const h of hot) {
      const p = h.pos.clone().project(cam);
      const show = h.on > 0.02 && p.z < 1 && Math.abs(p.x) < 1.02 && Math.abs(p.y) < 1.02;
      h.el.style.opacity = show ? h.on : 0; h.el.style.pointerEvents = show ? 'auto' : 'none';
      if (show) h.el.style.transform = `translate(${((p.x * 0.5 + 0.5) * 1920).toFixed(1)}px, ${((-p.y * 0.5 + 0.5) * 1080).toFixed(1)}px)`;
    }
  }
  scene.traverse((o) => { if (o.isInstancedMesh) o.frustumCulled = false; });
  return { name: 'customs', scene, camera: cam, P, S, update, closeFicha: () => ficha.classList.remove('open'), POS: { DESK, GMX, PORT, GRU, WARE } };
}
