// Un solo lienzo WebGL para todo el 3D del deck. Cada «set» (globo, frascos, contenedor, buque)
// tiene su escena y su cámara; se dibujan en orden y solo los que están encendidos (on > 0).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const PX = 1080; // alto del escenario en px

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.setSize(1920, 1080, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.autoClear = false;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const sets = [];
  // arrastre del usuario (girar objetos 3D); cada set decide qué hace con él
  const drag = { x: 0, y: 0, active: false };

  function add(set) { sets.push(set); return set; }
  function render(time) {
    renderer.clear();
    for (const s of sets) {
      if (!(s.P.on > 0.001)) continue;
      s.update(time, drag);
      renderer.clearDepth();
      renderer.render(s.scene, s.camera);
    }
  }
  return {
    THREE, renderer, env, sets, drag, add, render,
    setPixelRatio(r) { renderer.setPixelRatio(r); renderer.setSize(1920, 1080, false); },
    anyOn: () => sets.some((s) => s.P.on > 0.001),
  };
}

// Cámara fija para colocar objetos por coordenadas del escenario (px).
export function stageCamera(fov = 28, z = 12) {
  const cam = new THREE.PerspectiveCamera(fov, 16 / 9, 0.1, 100);
  cam.position.set(0, 0, z);
  const k = (2 * z * Math.tan((fov * Math.PI) / 360)) / PX; // unidades por px en z = 0
  return { cam, k, toWorld: (x, y) => [(x - 960) * k, -(y - 540) * k] };
}

// Proyecta un punto 3D a px del escenario.
export function toStage(v, camera) {
  const p = v.clone().project(camera);
  return { x: (p.x * 0.5 + 0.5) * 1920, y: (-p.y * 0.5 + 0.5) * 1080, z: p.z };
}

// Textura de canvas utilitaria
// Las texturas con texto se vuelven a dibujar cuando terminan de cargar las fuentes.
const REDRAW = [];
export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (draw.length) REDRAW.push(() => { const g = c.getContext('2d'); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; });
  return t;
}
export const redrawTextures = () => REDRAW.forEach((f) => f());

// Sombra suave radial (para objetos que flotan)
export function blobShadow(size = 1, alpha = 0.45) {
  const tex = canvasTexture(256, 256, (g) => {
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, `rgba(20,6,6,${alpha})`); r.addColorStop(1, 'rgba(20,6,6,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  return m;
}

export const svgImage = (svg) => new Promise((res) => {
  const img = new Image();
  img.onload = () => res(img); img.onerror = () => res(null);
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
});
