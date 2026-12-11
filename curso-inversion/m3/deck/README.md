# Deck M3 · código fuente

Presentación cinemática (GSAP + Three.js) del Módulo 3 «Instrumentos de inversión». Usa el mismo motor que el M1 y el M2.
El contenido vive en un solo archivo: `src/content.js` (guion por clic, glosario, datos a revisar y referencias).
Hilo narrativo: «La galería del riesgo: del hielo al fuego» (9 vitrinas, cada una con las 5 preguntas ①–⑤).

```
npm install
node build.mjs                 # dist/app.js + fuentes
node tools/standalone.mjs      # ../documentos/InValue-M3-Instrumentos-de-inversion.html (un solo archivo, offline)
node tools/guion.mjs           # ../documentos/guion.md + InValue-M3-Guion-y-estudio.pdf
node tools/shots.mjs <salida> all --wait=1500   # captura de cada parada (QA)
```

- `src/main.js` motor: escenario 1920×1080, línea de tiempo maestra con paradas, navegación, herramientas de clase.
- `src/valu.js` + `src/world/valuModel.js` VALU en 3D (vivo; vestuario y mini-VALU para personajes).
- `src/world/*.js` escenarios 3D: estudio, galería del riesgo (9 pedestales hielo→fuego), museo de la historia,
  balanza (con variante Forex), trato del préstamo (bono), fondo, índice, ETF (flujo y cápsulas), FIBRAS (ciudad y
  reparto), pastel de la empresa (acciones), commodities (estandarización, futuros y familias), puerto y casa de
  cambio (Forex) y blockchain (cripto). Se registran en `src/world/sets.js`.
  Ojo: los parámetros propios de un set no pueden llamarse como los de la cámara (dist, az, el, tx, ty, tz, shift, fov).
- `src/slides/a–e.js` escenas por bloque; cada escena registra tantas paradas como pasos tiene en `content.js`.
  `src/slides/common.js` trae las plantillas (portada de vitrina, historia, balanza), las tarjetas Liquid Glass
  (`ccard`, `showCard`) y la cámara (`cam`, `setS`, `valuAt`).
