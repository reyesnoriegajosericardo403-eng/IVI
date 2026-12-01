# Presentación IVI — entorno de herramientas

| Herramienta | Qué hace | Dónde está |
|---|---|---|
| **HyperFrames** (HeyGen) | Escribes HTML → vídeo MP4 | dependencia npm `hyperframes` + skills en `.claude/skills/hyperframes*` |
| **Lemo-Opuscar** | Estilos de película hechos con código | skill `.claude/skills/lemo-opuscar` (la librería de estilos se descarga a `~/lemo-opuscar` en el primer uso) |
| **Claude Animation Base** | Dibujos animados pintados a mano (p5.js + p5.brush) | `herramientas/claude-animation-base/` |
| **Paper Shaders** | Fondos animados (degradados, grano, semitono, metal líquido) | npm `@paper-design/shaders` / `-react` |

Uso: `cd presentacion && npm install && npx hyperframes --help`.
Requiere Node 22+ y ffmpeg.
