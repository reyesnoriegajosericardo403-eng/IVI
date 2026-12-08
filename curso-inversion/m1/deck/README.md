# Deck M1 · código fuente

Presentación cinemática (GSAP + Three.js) del Módulo 1. El contenido vive en un solo archivo: `src/content.js`
(guion por clic, glosario, datos a revisar y referencias).

```
npm install
node build.mjs                 # dist/app.js + fuentes
node tools/standalone.mjs      # ../documentos/InValue-M1-Introduccion.html (un solo archivo, offline)
node tools/guion.mjs           # ../documentos/guion.md + InValue-M1-Guion-y-estudio.pdf
node tools/shots.mjs <salida> all --wait=1100   # captura de cada parada (QA)
```

- `src/main.js` motor: escenario 1920×1080, línea de tiempo maestra con paradas, navegación, herramientas de clase.
- `src/valu.js` + `src/world/valuModel.js` VALU en 3D (vivo: respira, parpadea, mira, camina, reacciona).
- `src/world/*.js` escenarios 3D (escalera, globo, casa Ter Beurse, sicomoro, avenida, IPO, flujo, pirámide, celular).
- `src/slides/a–d.js` escenas por bloque; cada escena registra tantas paradas como pasos tiene en `content.js`.
