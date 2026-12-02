// Puerto de Veracruz al atardecer → buque portacontenedores → San Petersburgo.
// La grúa sube el contenedor Tonalli; al cruzar la borda se transfiere el riesgo (CIF).
import * as THREE from 'three';
import { canvasTexture } from './world.js';
import { C } from '../art.js';

const SHIP_L = 64, SHIP_B = 11, SHIP_H = 6;
const ARRIVAL_X = 420;
const QUAY_Z = -13; // borde del muelle (el buque atraca en z ≈ 0)

function hullGeometry() {
  const s = new THREE.Shape();
  const h = SHIP_L / 2, b = SHIP_B / 2;
  s.moveTo(-h, -b); s.lineTo(h - 12, -b); s.quadraticCurveTo(h - 2, -b * 0.85, h + 2, 0); s.quadraticCurveTo(h - 2, b * 0.85, h - 12, b);
  s.lineTo(-h, b); s.quadraticCurveTo(-h - 2, b, -h - 2, b * 0.6); s.lineTo(-h - 2, -b * 0.6); s.quadraticCurveTo(-h - 2, -b, -h, -b);
  const g = new THREE.ExtrudeGeometry(s, { depth: SHIP_H, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 2, curveSegments: 16 });
  g.rotateX(-Math.PI / 2); g.translate(0, -2.6, 0);
  return g;
}

function containerTexture(label) {
  return canvasTexture(512, 256, (g, w, h) => {
    g.fillStyle = '#A3162C'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 5, h); }
    if (label) { g.fillStyle = '#FBF5EC'; g.font = '700 86px BodoniTitle, serif'; g.fillText('TONALLI', 40, 150); }
  });
}

export function createShip(world, labelLayer) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, 16 / 9, 0.5, 2000);
  const fogCol = new THREE.Color('#C9603A');
  scene.fog = new THREE.Fog(fogCol, 120, 700);
  // cielo
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uMix: { value: 0 } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vP; uniform float uMix;
      void main(){ float y = clamp(vP.y, -0.2, 1.0);
        vec3 a1 = vec3(0.95,0.64,0.23), b1 = vec3(0.55,0.05,0.13), c1 = vec3(0.23,0.12,0.10);
        vec3 a2 = vec3(0.72,0.62,0.55), b2 = vec3(0.36,0.25,0.22), c2 = vec3(0.16,0.09,0.08);
        vec3 lo = mix(a1, a2, uMix), mi = mix(b1, b2, uMix), hi = mix(c1, c2, uMix);
        vec3 col = y < 0.08 ? mix(lo, mi, smoothstep(-0.05, 0.08, y)) : mix(mi, hi, smoothstep(0.08, 0.6, y));
        float sun = pow(max(0., dot(vP, normalize(vec3(-0.2, 0.06, -1.0)))), 280.) * (1. - uMix);
        gl_FragColor = vec4(col + vec3(1.0,0.85,0.5) * sun * 1.5, 1.0); }`,
  }));
  scene.add(sky);
  // mar
  const seaGeo = new THREE.PlaneGeometry(2400, 900, 220, 80); seaGeo.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaGeo, new THREE.ShaderMaterial({
    fog: true, transparent: false,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uT: { value: 0 }, uMix: { value: 0 } }]),
    vertexShader: `uniform float uT; varying float vH; varying vec3 vW; #include <fog_pars_vertex>
      void main(){ vec3 p = position;
        float h = sin(p.x*0.06 + uT*1.1)*0.35 + sin(p.z*0.09 - uT*1.4)*0.28 + sin((p.x+p.z)*0.15 + uT*2.1)*0.12;
        p.y += h; vH = h; vec4 wp = modelMatrix * vec4(p,1.); vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition; #include <fog_vertex> }`.replace(/#include <fog_pars_vertex>/, '\n#include <fog_pars_vertex>\n').replace(/#include <fog_vertex>/, '\n#include <fog_vertex>\n'),
    fragmentShader: `uniform float uT, uMix; varying float vH; varying vec3 vW; #include <fog_pars_fragment>
      void main(){
        vec3 deep = mix(vec3(0.22,0.07,0.07), vec3(0.14,0.10,0.10), uMix);
        vec3 crest = mix(vec3(0.85,0.42,0.16), vec3(0.55,0.47,0.42), uMix);
        float glint = smoothstep(0.38, 0.75, vH) * 0.6;
        float path = exp(-pow((vW.x + 0.2*vW.z*0.0) * 0.004, 2.)) * smoothstep(-400., 0., vW.z) * 0.0;
        vec3 col = mix(deep, crest, glint + path);
        gl_FragColor = vec4(col, 1.);
        #include <fog_fragment>
      }`.replace(/#include <fog_pars_fragment>/, '\n#include <fog_pars_fragment>\n').replace(/#include <fog_fragment>/, '\n#include <fog_fragment>\n'),
  }));
  scene.add(sea);
  scene.add(new THREE.HemisphereLight('#FFD9A8', '#1A060B', 1.1));
  const sun = new THREE.DirectionalLight('#FFC27A', 2.2); sun.position.set(-60, 40, -160); scene.add(sun);
  const fill = new THREE.DirectionalLight('#FFF0DD', 0.7); fill.position.set(40, 30, 80); scene.add(fill);

  // muelles (Veracruz en x = 0, San Petersburgo en x = ARRIVAL_X)
  const concrete = new THREE.MeshStandardMaterial({ color: '#9C8476', roughness: 0.95 });
  const craneM = new THREE.MeshStandardMaterial({ color: '#E7A43A', roughness: 0.6, metalness: 0.2 });
  const darkM = new THREE.MeshStandardMaterial({ color: '#1A060B', roughness: 0.7 });
  const ports = [];
  for (const px of [0, ARRIVAL_X]) {
    const g = new THREE.Group(); g.position.x = px; scene.add(g);
    const quay = new THREE.Mesh(new THREE.BoxGeometry(160, 3, 40), concrete); quay.position.set(0, -0.3, QUAY_Z - 20); g.add(quay);
    // grúa pórtico
    const crane = new THREE.Group(); crane.position.set(6, 0, QUAY_Z - 8); g.add(crane);
    for (const x of [-6, 6]) for (const z of [-8, 6]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.9, 26, 0.9), craneM); leg.position.set(x, 14, z); crane.add(leg); }
    for (const x of [-6, 6]) { const beam = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 15), craneM); beam.position.set(x, 26.5, -1); crane.add(beam); }
    const boom = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 58), craneM); boom.position.set(0, 28, 14); crane.add(boom);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 3), darkM); cab.position.set(0, 26, 4); crane.add(cab);
    const trolley = new THREE.Mesh(new THREE.BoxGeometry(3, 1.2, 3), darkM); crane.add(trolley);
    const spreader = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.4, 2.6), craneM); crane.add(spreader);
    const cableGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, -1, 0)]);
    const cable = new THREE.Line(cableGeo, new THREE.LineBasicMaterial({ color: '#1A060B' })); crane.add(cable);
    // contenedores apilados en patio (ambiente)
    const yard = new THREE.InstancedMesh(new THREE.BoxGeometry(6, 2.6, 2.4), new THREE.MeshStandardMaterial({ roughness: 0.8 }), 60);
    const pal = [C.cafe, '#8C3A2E', C.ambar, '#5E6B3A', C.guayaba, '#6B4A3A', C.dorado];
    const m4 = new THREE.Matrix4(); let k = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) for (let t = 0; t < 2; t++) { m4.makeTranslation(-60 + i * 6.6, 2.5 + t * 2.62, QUAY_Z - 22 - j * 2.6); yard.setMatrixAt(k, m4); yard.setColorAt(k, new THREE.Color(pal[(k * 5) % pal.length])); k++; }
    g.add(yard);
    ports.push({ g, crane, trolley, spreader, cable });
  }

  // buque
  const ship = new THREE.Group(); scene.add(ship);
  const hull = new THREE.Mesh(hullGeometry(), new THREE.MeshStandardMaterial({ color: '#1A060B', roughness: 0.6, metalness: 0.2 }));
  ship.add(hull);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(SHIP_L + 2, 0.7, SHIP_B + 0.7), new THREE.MeshStandardMaterial({ color: C.fresa, roughness: 0.6 }));
  stripe.position.y = -1.6; ship.add(stripe);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(SHIP_L - 6, 0.3, SHIP_B - 0.6), new THREE.MeshStandardMaterial({ color: '#6B4A3A', roughness: 0.9 }));
  deck.position.set(1, 3.85, 0); ship.add(deck);
  const bridge = new THREE.Group(); bridge.position.set(-SHIP_L / 2 + 5, 4, 0); ship.add(bridge);
  const crema = new THREE.MeshStandardMaterial({ color: '#F4E6D2', roughness: 0.7 });
  const winTex = canvasTexture(256, 64, (g, w, h) => { g.fillStyle = '#F4E6D2'; g.fillRect(0, 0, w, h); g.fillStyle = '#1A060B'; for (let x = 8; x < w; x += 22) g.fillRect(x, 22, 14, 18); });
  const winM = new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.6 });
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(7 - i * 0.6, 2.4, SHIP_B - 1 - i * 0.4), [winM, winM, crema, crema, winM, winM]); b.position.y = 1.2 + i * 2.4; bridge.add(b); }
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 4, 16), new THREE.MeshStandardMaterial({ color: C.ambar, roughness: 0.6 })); funnel.position.set(-2, 11, 0); bridge.add(funnel);
  // carga en cubierta
  const stack = new THREE.InstancedMesh(new THREE.BoxGeometry(6, 2.55, 2.38), new THREE.MeshStandardMaterial({ roughness: 0.75 }), 7 * 4 * 3);
  const cpal = ['#8C3A2E', C.cafe, '#5E6B3A', C.ambar, '#6B4A3A', C.guayaba, '#4A3A5A', C.dorado, '#2E4A5A'];
  const m4 = new THREE.Matrix4(); let k = 0;
  const SLOT = { bay: 3, row: 3, tier: 2 }; // hueco para el contenedor Tonalli
  for (let bay = 0; bay < 7; bay++) for (let row = 0; row < 4; row++) for (let tier = 0; tier < 3; tier++) {
    const hole = bay === SLOT.bay && row === SLOT.row && tier === SLOT.tier;
    m4.makeTranslation(-14 + bay * 6.3, 5.3 + tier * 2.6, -3.75 + row * 2.5);
    if (hole) m4.makeScale(0, 0, 0);
    stack.setMatrixAt(k, m4); stack.setColorAt(k, new THREE.Color(cpal[(k * 4 + bay) % cpal.length])); k++;
  }
  ship.add(stack);
  const slotLocal = new THREE.Vector3(-14 + SLOT.bay * 6.3, 5.3 + SLOT.tier * 2.6, -3.75 + SLOT.row * 2.5);
  // contenedor Tonalli
  const ttex = containerTexture(true);
  const plain = new THREE.MeshStandardMaterial({ color: '#A3162C', roughness: 0.55, metalness: 0.3 });
  const tonM = new THREE.MeshStandardMaterial({ map: ttex, roughness: 0.55, metalness: 0.3, emissive: '#3a0008', emissiveIntensity: 0.2 });
  const tonalli = new THREE.Mesh(new THREE.BoxGeometry(6.06, 2.59, 2.44), [plain, plain, plain, plain, tonM, tonM]);
  scene.add(tonalli);
  // trincado: barras de amarre y tensores que aseguran el contenedor a la cubierta
  const lash = new THREE.Group(); tonalli.add(lash);
  const lashM = new THREE.MeshStandardMaterial({ color: '#CFAE6B', metalness: 1, roughness: 0.35 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.87, 8), lashM);
    bar.position.set(sx * 3.08, -2.6, sz * 0.61); bar.rotation.x = sz * 0.44; lash.add(bar);
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 10), lashM); tb.position.set(sx * 3.08, -3.3, sz * 0.28); tb.rotation.x = sz * 0.44; lash.add(tb);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.22), lashM); tl.position.set(sx * 2.9, -1.32, sz * 1.08); lash.add(tl); }
  lash.visible = false;
  const glow = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.0, 2.9), new THREE.MeshBasicMaterial({ color: C.ambarClaro, transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false }));
  scene.add(glow);
  // camión en muelle
  const truck = new THREE.Group(); scene.add(truck);
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(7, 0.5, 2.4), darkM); chassis.position.y = 1.1; truck.add(chassis);
  const tcab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 2.4), new THREE.MeshStandardMaterial({ color: C.crema, roughness: 0.6 })); tcab.position.set(4.6, 1.9, 0); truck.add(tcab);
  for (const x of [-2.5, -1.2, 2.2, 4.6]) for (const z of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 16), darkM); w.rotation.x = Math.PI / 2; w.position.set(x, 0.55, z); truck.add(w); }

  // etiquetas
  const labels = {};
  const addLabel = (key, html, cls = '') => { const el = document.createElement('div'); el.className = 'clabel ' + cls; el.innerHTML = html; labelLayer.appendChild(el); labels[key] = { el, pos: new THREE.Vector3() }; };
  addLabel('ver', 'Puerto de Veracruz', 'big');
  addLabel('spb', 'Puerto de San Petersburgo', 'big');
  addLabel('ton', 'Contenedor Tonalli', 'tag fresa');

  const S = { lift: 0, sail: 0, unload: 0, sky: 0, glow: 0, follow: 0, fx: 0, fy: 6, fz: -6, az: 30, el: 16, dist: 70, lVer: 0, lSpb: 0, lTon: 0 };
  const P = { on: 0 };
  const truckPos = new THREE.Vector3(6, 0, QUAY_Z - 6);
  const v = new THREE.Vector3();
  const view = { az: 0, el: 0 };
  // trayectoria de la grúa: muelle → arriba → sobre el buque → abajo
  function craneMove(t, from, to, port) {
    const up = 22;
    let p;
    if (t < 0.3) { const e = t / 0.3; p = from.clone(); p.y = from.y + (up - from.y) * (1 - Math.pow(1 - e, 2)); }
    else if (t < 0.7) { const e = (t - 0.3) / 0.4, s = e * e * (3 - 2 * e); p = new THREE.Vector3(from.x + (to.x - from.x) * s, up, from.z + (to.z - from.z) * s); }
    else { const e = (t - 0.7) / 0.3, s = 1 - Math.pow(1 - e, 3); p = to.clone(); p.y = up + (to.y - up) * s; }
    const lp = p.clone().sub(port.g.position).sub(port.crane.position);
    port.trolley.position.set(0, 27, lp.z); port.spreader.position.set(0, lp.y + 1.5, lp.z);
    const pos = port.cable.geometry.attributes.position; pos.setXYZ(0, 0, 27, lp.z); pos.setXYZ(1, 0, lp.y + 1.5, lp.z); pos.needsUpdate = true;
    return p;
  }
  function update(time, drag) {
    view.az = -drag.x * 0.2; view.el = Math.max(-10, Math.min(30, drag.y * 0.1));
    sea.material.uniforms.uT.value = time; sea.material.uniforms.uMix.value = S.sky; sky.material.uniforms.uMix.value = S.sky;
    fogCol.set('#C9603A').lerp(new THREE.Color('#6E5A52'), S.sky); scene.fog.color.copy(fogCol);
    // buque
    const e = S.sail;
    const shipX = ARRIVAL_X * (e * e * (3 - 2 * e));
    ship.position.set(shipX, Math.sin(time * 0.8) * 0.18, 0);
    ship.rotation.z = Math.sin(time * 0.6) * 0.008; ship.rotation.x = Math.sin(time * 0.5) * 0.006;
    const slotW = ship.localToWorld(slotLocal.clone());
    // contenedor: muelle → buque (Veracruz) → buque → muelle (San Petersburgo)
    const onTruck0 = truckPos.clone().setY(2.6);
    const onTruck1 = truckPos.clone().setX(truckPos.x + ARRIVAL_X).setY(2.6);
    let p;
    if (S.lift < 1) p = craneMove(S.lift, onTruck0, slotW, ports[0]);
    else if (S.unload > 0) p = craneMove(S.unload, slotW, onTruck1, ports[1]);
    else { p = slotW; const pt = ports[0]; pt.trolley.position.set(0, 27, 8); pt.spreader.position.set(0, 20, 8); const ps = pt.cable.geometry.attributes.position; ps.setXYZ(0, 0, 27, 8); ps.setXYZ(1, 0, 20, 8); ps.needsUpdate = true; }
    if (S.unload <= 0) craneMove(0, slotW, onTruck1, ports[1]);
    tonalli.position.copy(p); tonalli.rotation.set(ship.rotation.x * (S.lift >= 1 && S.unload <= 0 ? 1 : 0), 0, 0);
    lash.visible = S.lift >= 0.999 && S.unload < 0.02;
    glow.position.copy(p); glow.material.opacity = S.glow * (0.35 + 0.25 * Math.sin(time * 4));
    truck.position.copy(S.unload > 0.5 ? truckPos.clone().setX(truckPos.x + ARRIVAL_X) : truckPos);
    // cámara
    const az = THREE.MathUtils.degToRad(S.az + view.az + Math.sin(time * 0.15) * 1.5), el = THREE.MathUtils.degToRad(S.el + view.el);
    const F = new THREE.Vector3(S.fx + shipX * S.follow, S.fy, S.fz);
    cam.position.set(F.x + S.dist * Math.cos(el) * Math.sin(az), F.y + S.dist * Math.sin(el), F.z + S.dist * Math.cos(el) * Math.cos(az));
    cam.lookAt(F); cam.updateMatrixWorld();
    labels.ver.pos.set(-20, 8, QUAY_Z - 14); labels.spb.pos.set(ARRIVAL_X - 20, 8, QUAY_Z - 14); labels.ton.pos.copy(p).setY(p.y + 3.2);
    for (const [k, lb] of Object.entries({ ver: [labels.ver, S.lVer], spb: [labels.spb, S.lSpb], ton: [labels.ton, S.lTon] })) {
      const [l, on] = lb; v.copy(l.pos).project(cam);
      const show = on > 0.01 && v.z < 1 && Math.abs(v.x) < 1.2;
      l.el.style.opacity = show ? on : 0;
      if (show) l.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * 1920).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * 1080).toFixed(1)}px)`;
    }
  }
  return { name: 'ship', scene, camera: cam, P, S, update };
}
