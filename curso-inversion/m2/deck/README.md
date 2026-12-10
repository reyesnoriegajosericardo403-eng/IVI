# Deck M2 · código fuente

Presentación cinemática (GSAP + Three.js) del Módulo 2 «Plataforma y conceptos clave». Usa el mismo motor que el M1.
El contenido vive en un solo archivo: `src/content.js` (guion por clic, glosario, datos a revisar y referencias).

```
npm install
node build.mjs                 # dist/app.js + fuentes
node tools/standalone.mjs      # ../documentos/InValue-M2-Plataforma-y-conceptos.html (un solo archivo, offline)
node tools/guion.mjs           # ../documentos/guion.md + InValue-M2-Guion-y-estudio.pdf
node tools/shots.mjs <salida> all --wait=1500   # captura de cada parada (QA)
```

- `src/main.js` motor: escenario 1920×1080, línea de tiempo maestra con paradas, navegación, herramientas de clase.
- `src/valu.js` + `src/world/valuModel.js` VALU en 3D (vivo; vestuario: audífonos, casco, sudadera, saco, canasta…).
- `src/world/*.js` escenarios 3D: estudio, emblemas, duelo trading/inversión, reloj de arena, vías (renta fija y
  variable), podios de perfil, mercado de puestos, gráficas, liquidez, torres de precio y valor, palanca, mar,
  escritorio con monitores, bróker y celular. Se registran en `src/world/sets.js`.
- `src/slides/a–d.js` escenas por bloque; cada escena registra tantas paradas como pasos tiene en `content.js`.
  `src/slides/common.js` trae las tarjetas de concepto (`ccard`, `showCard`) y la cámara (`cam`, `setS`, `valuAt`).
