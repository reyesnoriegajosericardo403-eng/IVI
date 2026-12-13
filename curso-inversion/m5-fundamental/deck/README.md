# Deck M5 · Parte 2 · código fuente

Presentación cinemática (GSAP + Three.js) del Módulo 5, Parte 2 «Análisis fundamental». Usa el mismo motor que el M1–M5·1,
con simuladores en vivo (src/slides/sim.js), temas complementarios (src/topics.js) y el Índice compartido (../../shared/navegador.js).
El contenido vive en un solo archivo: `src/content.js` (guion por clic, glosario, datos a revisar y referencias).
Hilo narrativo: «La Espiga bajo la lupa»: VALU abre el expediente de la panadería del Módulo 4 y lo llena con seis preguntas
(qué hace, fortalezas, riesgos, métricas, ¿cara o barata?, decisión).

```
npm install
node build.mjs                 # dist/app.js + fuentes
node tools/standalone.mjs      # ../documentos/InValue-M5-2-Analisis-fundamental.html (un solo archivo, offline)
node tools/guion.mjs           # ../documentos/guion.md + InValue-M5-2-Guion-y-estudio.pdf
node tools/map.mjs             # mapa de paradas por escena (avisa si paradas ≠ pasos del guion)
node tools/shots.mjs <salida> all --wait=900   # captura de cada parada (QA)
```

- `src/main.js` motor: escenario 1920×1080, línea de tiempo maestra con paradas, navegación, herramientas de clase.
- `src/world/*.js` escenarios 3D, registrados en `src/world/sets.js`: estudio, ciudad, panadería La Espiga (del M4), balanza
  (Balance General), caja con tres tuberías (flujo de efectivo), castillo con foso (ventajas competitivas y cinco fuerzas)
  y río del tiempo (DCF: pilas de flujos que se encogen a valor presente y el valor terminal).
  Ojo: los parámetros propios de un set no pueden llamarse como los de la cámara (dist, az, el, tx, ty, tz, shift, fov).
  Cámara: `shift` positivo mueve la escena 3D a la derecha (las tarjetas viven a la izquierda).
- `src/slides/a–d.js` escenas por bloque; cada escena registra tantas paradas como pasos tiene en `content.js`.
  `src/slides/common.js` trae las plantillas (portada de capítulo, tablas con conteo, barras), las tarjetas Liquid Glass
  (`ccard`, `showCard`) y la cámara (`cam`, `setS`, `valuAt`). `src/slides/simslide.js` arma una escena de simulador.
- Dinámicas (ruleta, marcador, temporizador): `../../shared/dinamicas.js`. La dinámica de esta clase está pendiente.
