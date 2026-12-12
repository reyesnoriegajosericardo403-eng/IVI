# Deck M5 · Parte 1 · código fuente

Presentación cinemática (GSAP + Three.js) del Módulo 5, Parte 1 «Análisis macroeconómico». Usa el mismo motor que el M1–M4, más simuladores en vivo (src/slides/sim.js), la ciudad 3D (src/world/city.js), el dominó (src/slides/domino.js), temas complementarios (src/topics.js) y el Índice compartido (../../shared/navegador.js).
El contenido vive en un solo archivo: `src/content.js` (guion por clic, glosario, datos a revisar, preguntas de la taquería y referencias).
Hilo narrativo: «Una película en tres cámaras»: La Espiga (panadería de VALUs) grabada por la película (Estado de Resultados),
la foto (Balance General) y la cámara de la caja (Flujo de efectivo); al final, la taquería El Buen Sazón para practicar con números.

```
npm install
node build.mjs                 # dist/app.js + fuentes
node tools/standalone.mjs      # ../documentos/InValue-M5-1-Analisis-macroeconomico.html (un solo archivo, offline)
node tools/guion.mjs           # ../documentos/guion.md + InValue-M5-1-Guion-y-estudio.pdf
node tools/map.mjs             # mapa de paradas por escena (avisa si paradas ≠ pasos del guion)
node tools/shots.mjs <salida> all --wait=900   # captura de cada parada (QA)
```

- `src/main.js` motor: escenario 1920×1080, línea de tiempo maestra con paradas, navegación, herramientas de clase.
- `src/valu.js` + `src/world/valuModel.js` VALU en 3D (vivo; vestuario: mandil y gorro de panadero, sudadera, lupa).
- `src/world/*.js` escenarios 3D: estudio, panadería La Espiga (cocina, mostrador, reparto, marketing, oficina, banco,
  gobierno y dueños; cámara de fotos, cámara de cine y cámara de seguridad), cine (la película), pan en rebanadas
  (análisis vertical y márgenes), balanza (Balance General), caja con tres tuberías (flujo de efectivo) y taquería.
  Se registran en `src/world/sets.js`.
  Ojo: los parámetros propios de un set no pueden llamarse como los de la cámara (dist, az, el, tx, ty, tz, shift, fov).
  Cámara: `shift` positivo mueve la escena 3D a la derecha (las tarjetas viven a la izquierda).
- `src/slides/a–d.js` escenas por bloque; cada escena registra tantas paradas como pasos tiene en `content.js`.
  `src/slides/common.js` trae las plantillas (portada de capítulo, tablas con conteo, barras, calculadoras),
  las tarjetas Liquid Glass (`ccard`, `showCard`) y la cámara (`cam`, `setS`, `valuAt`).
- Dinámicas (ruleta, marcador, temporizador, preguntas con respuesta): `../../shared/dinamicas.js`.
