// Mundo 3D compartido: un renderer, fondo shader (mesh gradient) y sets que se dibujan en orden.
import { THREE, camRig, applyFade, applyNight, updateLabels, clamp } from './kit.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const hex3 = (h) => { const n = parseInt(h.replace('#', ''), 16); return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };

const BG_FRAG = `
precision highp float;
uniform vec3 c0, c1, c2, c3; uniform float t; uniform float glow; varying vec2 vUv;
float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main(){
  vec2 uv = vUv; vec2 q = vec2(uv.x * 1.7778, uv.y);
  q += 0.035 * vec2(sin(q.y * 5.0 + t * 0.21), cos(q.x * 4.0 - t * 0.17));
  vec2 p0 = vec2(0.25 + 0.12 * sin(t * 0.11), 0.80 + 0.08 * cos(t * 0.13));
  vec2 p1 = vec2(1.55 + 0.10 * cos(t * 0.09), 0.78 + 0.10 * sin(t * 0.12));
  vec2 p2 = vec2(0.45 + 0.14 * cos(t * 0.07), 0.12 + 0.08 * sin(t * 0.10));
  vec2 p3 = vec2(1.30 + 0.12 * sin(t * 0.08), 0.20 + 0.09 * cos(t * 0.11));
  float w0 = 1.0 / (pow(distance(q, p0), 2.2) + 0.03);
  float w1 = 1.0 / (pow(distance(q, p1), 2.2) + 0.03);
  float w2 = 1.0 / (pow(distance(q, p2), 2.2) + 0.03);
  float w3 = 1.0 / (pow(distance(q, p3), 2.2) + 0.03);
  vec3 col = (c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3) / (w0 + w1 + w2 + w3);
  col += glow * 0.06 * smoothstep(0.9, 0.0, distance(q, vec2(1.25, 0.55)));
  col += (h21(gl_FragCoord.xy + t) - 0.5) / 255.0 * 2.0;
  gl_FragColor = vec4(col, 1.0);
}`;

export function createWorld(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  renderer.autoClear = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setSize(1920, 1080, false);

  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;

  // Fondo
  const bgU = { c0: { value: hex3('#041a2b') }, c1: { value: hex3('#0a2e4a') }, c2: { value: hex3('#0e4a6e') }, c3: { value: hex3('#123b5e') }, t: { value: 0 }, glow: { value: 1 } };
  const bgScene = new THREE.Scene();
  const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const bgMat = new THREE.ShaderMaterial({ uniforms: bgU, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: BG_FRAG, depthTest: false, depthWrite: false, toneMapped: false });
  bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

  const sets = [];
  const drag = { x: 0, y: 0, active: false, set: null };
  const world = {
    renderer, env, sets, drag, THREE,
    q: { shadows: true },
    add(set) {
      set.scene.environment = env;
      sets.push(set);
      const layer = document.createElement('div');
      layer.id = 'lbl-' + set.name; layer.style.cssText = 'position:absolute;inset:0;display:none';
      set.labels.forEach((L) => layer.appendChild(L.el));
      document.getElementById('labels').appendChild(layer);
      set.layer = layer;
      return set;
    },
    // paleta: 4 colores hex
    setBg(a, b, k) {
      ['c0', 'c1', 'c2', 'c3'].forEach((c, i) => { const A = hex3(a[i]), B = hex3(b[i]); bgU[c].value.set(A.x + (B.x - A.x) * k, A.y + (B.y - A.y) * k, A.z + (B.z - A.z) * k); });
    },
    setGlow(v) { bgU.glow.value = v; },
    activeSet() { let best = null; for (const s of sets) if (s.P.on > 0.5 && s.dragK > 0) best = s; return best; },
    resize(pr) { renderer.setPixelRatio(pr); renderer.setSize(1920, 1080, false); },
    render(time) {
      bgU.t.value = time;
      renderer.clear();
      renderer.render(bgScene, bgCam);
      for (const s of sets) if (s.layer) { const d = s.P.on > 0.001 ? 'block' : 'none'; if (s.layer.style.display !== d) s.layer.style.display = d; }
      const order = sets.filter((s) => s.P.on > 0.001).sort((a, b) => (a.S.layer || 0) - (b.S.layer || 0));
      for (const s of order) {
        if (s.update) s.update(time, drag);
        camRig(s, time, drag);
        applyFade(s);
        applyNight(s);
        updateLabels(s);
        if (s.S.fade <= 0.002) continue;
        renderer.clearDepth();
        renderer.render(s.scene, s.camera);
      }
    },
  };
  return world;
}
