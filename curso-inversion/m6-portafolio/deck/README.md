# Deck M5 · Parte 3 · código fuente

Presentación cinemática (GSAP + Three.js) del Módulo 5, Parte 3 «Análisis técnico». Usa el mismo motor que el M1–M5·2,
con simuladores en vivo (src/slides/sim.js), temas complementarios (src/topics.js) y el Índice compartido (../../shared/navegador.js).
El contenido vive en un solo archivo: `src/content.js` (guion por clic, glosario, datos a revisar y referencias).
Hilo narrativo: cada herramienta se cuenta en tres pasos, «La idea → La ecuación dibujada → En la plataforma», y todo
converge en el caso Trigal (empresa ficticia, datos sintéticos reproducibles en `src/data.js`): seis señales, una orden
limitada, stop loss y riesgo/beneficio. VALU usa aquí su versión «huevo» (panza más redonda), sólo en esta parte.

```
npm install
node build.mjs                 # dist/app.js + fuentes
node tools/standalone.mjs      # ../documentos/InValue-M5-3-Analisis-tecnico.html (un solo archivo, offline)
node tools/guion.mjs           # ../documentos/guion.md + InValue-M5-3-Guion-y-estudio.pdf
node tools/map.mjs             # mapa de paradas por escena (avisa si paradas ≠ pasos del guion)
node tools/straddle.mjs        # avisa si alguna animación cruza una parada
node tools/simtest.mjs         # prueba los controles de cada simulador
node tools/shots.mjs <salida> all --wait=900   # captura de cada parada (QA)
```

- `src/main.js` motor: escenario 1920×1080, línea de tiempo maestra con paradas, navegación, herramientas de clase.
- `src/world/*.js` escenarios 3D, registrados en `src/world/sets.js`: estudio, escritorio de trading con tres monitores
  (`desk.js`), velas 3D (`candles.js`), pista de precios (`track.js`) y el mercado de arroz de Dojima (`dojima.js`).
  Ojo: los parámetros propios de un set no pueden llamarse como los de la cámara (dist, az, el, tx, ty, tz, shift, fov).
- `src/slides/chart.js` dibuja las gráficas «estilo plataforma» (velas, volumen, paneles de RSI/MACD, bandas, líneas,
  posición larga) con los colores por defecto de las plataformas de gráficas, sin logotipos. `src/ta.js` calcula SMA, EMA,
  RSI (Wilder), MACD, Bollinger, OBV, VWAP, Fibonacci, patrones de vela, riesgo/beneficio y tamaño de posición.
- `src/slides/a–d.js` escenas por capítulo (a: leer la gráfica · b: medias, RSI, divergencias, Fibonacci · c: velas, MACD,
  Bollinger · d: la orden, el caso Trigal, gestión de riesgo y cierre). `src/slides/parts.js` trae la tarjeta de fórmula
  (`fx`), el `stepper` de tres pasos y la caja de plataforma (`pfBox`); `src/slides/common.js` las tarjetas Liquid Glass.
- Nombres de clase: antes de crear una clase nueva, busca que no exista ya una regla global con ese nombre en `style.css`
  (`.pill`, `.d3`, `.post`, `.tg`, `.x3`, `.lk` ya causaron choques). Las tarjetas `ccard` se ajustan con `.card.cc.<clase>`.
- Dinámicas (ruleta, marcador, temporizador): `../../shared/dinamicas.js`. La dinámica de esta clase está pendiente.
