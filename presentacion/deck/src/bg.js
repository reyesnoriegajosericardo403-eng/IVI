// Fondo vivo con Paper Shaders (mesh gradient). Paletas tweenables.
import { ShaderMount, meshGradientFragmentShader, getShaderColorFromString } from '@paper-design/shaders';

export const PALETTES = {
  guinda: ['#1A060B', '#5C0F22', '#8A1430', '#2B0A12'],
  crema:  ['#FBF5EC', '#F2E4CB', '#E5CC9B', '#FBF5EC'],
  noche:  ['#14040A', '#1A060B', '#4A0D1C', '#1A060B'],
  oceano: ['#0E0307', '#1A060B', '#36091A', '#120409'],
};

const hex2 = (h) => getShaderColorFromString(h);
const lerp = (a, b, k) => a + (b - a) * k;

export function createBg(parent) {
  const cur = PALETTES.guinda.map(hex2);
  const mount = new ShaderMount(parent, meshGradientFragmentShader, {
    u_colors: cur, u_colorsCount: cur.length,
    u_distortion: 0.85, u_swirl: 0.25, u_grainMixer: 0.25, u_grainOverlay: 0.18,
    u_fit: 2, u_scale: 1.1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0,
    u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0,
  }, undefined, 0.35, 0, 1, 1920 * 1080);

  const state = { cols: cur.map((c) => c.slice()) };
  function mix(from, to, k) {
    const A = PALETTES[from].map(hex2), B = PALETTES[to].map(hex2);
    state.cols = A.map((c, i) => c.map((v, j) => lerp(v, B[i][j], k)));
    mount.setUniforms({ u_colors: state.cols, u_colorsCount: state.cols.length });
  }
  return { mount, mix };
}

// Tween de paleta dentro de la línea de tiempo maestra (reversible).
export function palette(M, t, dur, from, to, bg) {
  const p = { k: 0 };
  M.fromTo(p, { k: 0 }, { k: 1, duration: dur, ease: 'power2.inOut', immediateRender: false, onUpdate: () => bg.mix(from, to, p.k) }, t);
}
