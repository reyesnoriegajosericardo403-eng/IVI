# Pendientes de presentaciones

Recordatorios para regresar a cada presentación del curso InValue y mejorarla. Se organizan **por módulo** y, dentro
de cada módulo, **por categoría** (Diseño · Contenido · Edición · Otros). Cuando pasas una idea, Claude la acomoda en
su módulo y categoría; al resolverla se marca `[x]` con la fecha.

Formato: `- [ ] **Qué** — detalle · dónde: escena/lámina · archivos: rutas` (agregado el AAAA-MM-DD).

---

## Módulo 1 · Introducción al mercado de valores

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m1/deck/`

### Diseño

- [x] **VALU definitivo** — modelo ajustado a la hoja de referencia de 8 vistas (silueta, logo y paleta #1695A8 ·
  #177DB4 · #1556A3 · #0C357C), piel mate en lugar de plástico brillante, gira la cabeza, más reacciones y se duerme si
  nadie lo toca; el mismo VALU en las escenas 3D (de día se compensa la luz para conservar el azul). · archivos:
  curso-inversion/m1/deck/src/world/valuModel.js, curso-inversion/m1/deck/src/valu.js, curso-inversion/m1/deck/src/tips.js, curso-inversion/shared/valuTalk.js · (agregado y resuelto 2026-12-12)
- [x] **Clic en VALU → cuadrito de datos** — solo al darle clic: dato curioso, pista, reto rápido o plática de cada
  escena (archivo tips.js, fácil de editar). · archivos: curso-inversion/m1/deck/src/tips.js · (agregado y resuelto 2026-12-12)
- [ ] **Conector de modelado 3D (lupa.art)** — no se pudo instalar desde la sesión: conéctalo en claude.ai →
  Personalizar → Conectores y abre una sesión nueva si quieres que escanee la hoja de VALU y compare con el
  modelo actual (hoy VALU está modelado a mano sobre la hoja). · archivos: curso-inversion/m*/deck/src/world/valuModel.js · (agregado 2026-12-12)
- [x] **Animación del bróker en «¿Dónde compro las acciones?»** — la misma del Módulo 2 con el contenido del M1:
  tú → GBM (CNBV y SHCP) → BMV · BIVA (con el SIC) → se cruza la orden → Indeval → tu portafolio. · archivos:
  curso-inversion/m1/deck/src/world/broker.js, curso-inversion/m1/deck/src/slides/c.js · (agregado y resuelto 2026-12-11)
- [x] **Fondo blanco en «Historia y datos»** — todo el capítulo de historia usa un fondo crema; cambiarlo a blanco
  (mantener los acentos del capítulo). · dónde: capítulo 2 «Historia y datos» (desde la portada hasta la BMV) ·
  archivos: curso-inversion/m1/deck/src/main.js (paletas `PAL`), curso-inversion/m1/deck/src/slides/b.js · (agregado 2026-12-10 · resuelto 2026-12-11: fondo, cortinillas y niebla blancos)
- [x] **Más elementos visuales de las especias** — en el viaje de la VOC faltan las especias que traían de Asia:
  canela, clavo, nuez moscada, pimienta, y otros objetos que expliquen esa parte (sacos, barriles, costales en el
  puerto, el barco cargado de regreso). · dónde: escena VOC «Ida: Europa → Asia» y «Regreso: a vender muy caro» ·
  archivos: curso-inversion/m1/deck/src/world/globe.js, curso-inversion/m1/deck/src/slides/b.js · (agregado 2026-12-10 · resuelto 2026-12-11: chips de las 4 especias, puesto con costales y barriles en las islas, barco cargado de regreso y puesto «a precio de oro» en Ámsterdam)
- [x] **«Mercados globales: el pánico, el sicomoro y el pacto» más cinematográfica** — mejor cámara y ritmo, y
  ambientar todo el entorno en 1792 (Wall Street de la época: casas de ladrillo de estilo federal, calle de tierra o
  empedrada, faroles, carretas, ropa y sombreros de época para los corredores). · dónde: escena del sicomoro de
  Buttonwood · archivos: curso-inversion/m1/deck/src/world/tree.js, curso-inversion/m1/deck/src/slides/b.js · (agregado 2026-12-10 · resuelto 2026-12-11: casas federales de ladrillo, calle empedrada, faroles, carretas, papeles volando en el pánico, corredores con capa y sombrero, y cámara de grúa, dolly-zoom y primer plano)
- [x] **Pines rojos que se vean bien en el mapa de México** — los pines del mapa no se distinguían; hacerlos más
  grandes, rojos, con sombra/contorno. · dónde: «¿Cómo llega una empresa a la bolsa?» · archivos:
  curso-inversion/m1/deck/src/world/ipo.js · (agregado 2026-12-10 · resuelto 2026-12-11: pines rojos grandes con centro blanco, punta y sombra)

### Contenido

- [x] **Cerrar el círculo de «¿Cómo llega una empresa a la bolsa?»** — falta la parte final del círculo: un mapa de
  México con más ubicaciones marcadas con pines rojos (la empresa ya creció por todo el país). · dónde: final del
  carrusel de la IPO de «VALU tacos» · archivos: curso-inversion/m1/deck/src/world/ipo.js,
  curso-inversion/m1/deck/src/slides/c.js, curso-inversion/m1/deck/src/content.js · (agregado 2026-12-10 · resuelto 2026-12-11: séptima estación «El círculo se cierra», mapa con 50 taquerías y tarjeta del ciclo socios → taquerías → ganancias)
- [x] **Pregunta «¿Cuánto es una ganancia alta?» en la estafa** — antes de que aparezca «Ganancias muy altas», lanzar
  la pregunta al grupo; después, al mostrar la información, explicar que hay que compararla con la **tasa de
  referencia: CETES** y su tasa vigente (si te prometen mucho más que CETES, sospecha). · dónde: «¿Cómo identifico una
  estafa?» · archivos: curso-inversion/m1/deck/src/slides/c.js, curso-inversion/m1/deck/src/content.js ·
  (agregado 2026-12-10 · resuelto 2026-12-11: pregunta con ruleta y «Ver respuesta», y barras CETES ≈ 6 % al año contra «10 % al mes»; la tasa es editable en pantalla)

### Edición

- (sin pendientes)

### Otros

- [x] **Dinámicas en vivo de la guía del instructor** — icebreaker «Foto: mi gasto más culposo» (ruleta y temporizadores),
  «¿Dónde puedo invertir legalmente?» (búsqueda en el listado de la CNBV), apertura en vivo de una cuenta y «Así
  funcionan las participaciones» (marcador y ruleta); teclas R / M / T en cualquier escena. · archivos:
  curso-inversion/m1/deck/src/slides/e.js, curso-inversion/shared/dinamicas.js · (agregado y resuelto 2026-12-11)
- [ ] **Confirmar la tasa de CETES el día de la clase** — la escena de estafas dice ≈ 6.2 % al año (primera subasta de
  diciembre de 2026); el número es editable en pantalla, pero conviene revisarlo en Banxico antes de clase. · dónde:
  «¿Cómo identifico una estafa?» · archivos: curso-inversion/m1/deck/src/slides/c.js · (agregado 2026-12-11)

---

## Módulo 2 · Plataforma y conceptos clave

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m2/deck/`

### Diseño

- [x] **VALU definitivo** — modelo ajustado a la hoja de referencia de 8 vistas (silueta, logo y paleta #1695A8 ·
  #177DB4 · #1556A3 · #0C357C), piel mate en lugar de plástico brillante, gira la cabeza, más reacciones y se duerme si
  nadie lo toca; el mismo VALU en las escenas 3D (de día se compensa la luz para conservar el azul). · archivos:
  curso-inversion/m2/deck/src/world/valuModel.js, curso-inversion/m2/deck/src/valu.js, curso-inversion/m2/deck/src/tips.js, curso-inversion/shared/valuTalk.js · (agregado y resuelto 2026-12-12)
- [x] **Clic en VALU → cuadrito de datos** — solo al darle clic: dato curioso, pista, reto rápido o plática de cada
  escena (archivo tips.js, fácil de editar). · archivos: curso-inversion/m2/deck/src/tips.js · (agregado y resuelto 2026-12-12)
- [x] **Cuadrito de participaciones desplegable y movible** — arriba a la derecha: participaciones, puntos y pesos
  acumulados; se abre/cierra y se arrastra; sirve para anotar una participación extra; total del curso si las clases
  se dieron en el mismo navegador. · archivos: curso-inversion/shared/dinamicas.js · (agregado y resuelto 2026-12-12)
- [x] **Rendimiento con gráfica dinámica** — tasa (%) o monto ($), recta (simple) y curva (compuesto), fórmula con
  números en vivo, tasa y años ajustables. · dónde: «Rendimiento» · archivos: curso-inversion/m2/deck/src/slides/c.js ·
  (agregado y resuelto 2026-12-11)
- [x] **Liquidez y solvencia más entendible** — carrera para convertir en efectivo (efectivo, acción, oro, casa) y
  balanza con montos ($800,000 vs. $500,000). · archivos: curso-inversion/m2/deck/src/world/liquidity.js · (resuelto 2026-12-11)
- [x] **Ejemplo de Mr. Market** — la tiendita de $100: lunes eufórico $140 (véndele), martes asustado $70 (cómprale),
  miércoles $100 (ignóralo). · dónde: «Precio por debajo o por encima del valor» · (resuelto 2026-12-11)
- [x] **Apalancamiento: la tabla es el dinero** — tabla corta sobre una gráfica llega a ±10 %; se alarga 10× con la
  parte prestada en azul y el mismo movimiento lleva la punta a ±100 %. · archivos:
  curso-inversion/m2/deck/src/world/lever.js · (resuelto 2026-12-11)
- [x] **Portales con sus colores** — Yahoo Finance morado, Investing.com negro con ámbar (solo nombres en texto, sin
  logotipos). · archivos: curso-inversion/m2/deck/src/world/desk.js · (resuelto 2026-12-11)

### Contenido

- [ ] **Verificar los datos de GBM antes de la clase** — claves de los fondos (GBMF2, GBMDIV2, GBMF3, GBMGUBL),
  comisiones vigentes y servicios de la app; las pantallas del celular son genéricas e ilustrativas. · dónde: «Renta
  fija vs. Renta variable» y «GBM: lo que debes revisar» · archivos: curso-inversion/m2/deck/src/content.js,
  curso-inversion/m2/deck/src/world/phone.js · (agregado 2026-12-10)
- [ ] **Confirmar horarios y la nota del IPAB** — BMV/BIVA 9:30–16:00 h de Nueva York (8:30–15:00 h o 7:30–14:00 h
  del centro de México según el horario de verano de EUA) y que el IPAB protege depósitos bancarios, no inversiones en
  casas de bolsa. · dónde: «GBM: lo que debes revisar» (horarios y seguridad) · archivos:
  curso-inversion/m2/deck/src/content.js, curso-inversion/m2/deck/src/world/phone.js · (agregado 2026-12-10)
- [ ] **Revisar los textos que se interpretaron o suavizaron** — círculo rojo sobre Investing.com («el que más
  usaremos»), frase cortada de la lámina 13 y la frase suavizada de la lámina 7; solvencia y apalancamiento se
  agregaron con datos del documento (no tenían lámina). · dónde: escenas 6, 12, 16, 19 y 24 · archivos:
  curso-inversion/m2/deck/src/content.js · (agregado 2026-12-10)

- [ ] **Preparar los materiales de las dinámicas** — el cuestionario de los 10 conceptos (en pantalla sólo hay una
  pregunta de ejemplo y el PIN es editable), los enlaces del test de perfil y de los videos de compra y venta para
  compartirlos por el grupo, la operación de práctica entre semana y el activo del ejercicio de fin de semana
  (IVVPESO, editable; no es recomendación). · dónde: escenas 21, 22 y 33 · archivos:
  curso-inversion/m2/deck/src/slides/e.js · (agregado 2026-12-11)

### Edición

- (sin pendientes)

### Otros

- [x] **Dinámicas en vivo** — integradas las de la guía del instructor: reflexión del día con frase editable y cuatro
  ideas (escena 2), «Ahora leen ustedes» con ruleta, +$15 y marcador (escena 13) y el «Relevo» arriba a la derecha en
  los conceptos 5 a 10 (escenas 14 a 20), cuestionario con PIN editable y podio (21), perfil de inversionista con
  medidor (22), exploración de la plataforma con token ilustrativo (32) y práctica en casa (33). $15 = 2 puntos,
  hasta 12 participaciones ($180); teclas R / M / T. · archivos: curso-inversion/m2/deck/src/slides/e.js,
  curso-inversion/m2/deck/src/main.js, curso-inversion/shared/dinamicas.js · (agregado y resuelto 2026-12-11)
- [ ] **Réplica fiel de la app de GBM con capturas reales** — toda la escena «GBM: lo que debes revisar» (seguridad,
  enlazar cuenta bancaria, comisiones, horarios, servicios y formas de comprar) se rehará con **capturas de pantalla
  de la aplicación** que tú tomes, para que el celular 3D se vea real y cada pantalla se explique tal como aparece.
  Pásame las capturas (una por pantalla) y la armo. · dónde: escena 31 «GBM: lo que debes revisar» · archivos:
  curso-inversion/m2/deck/src/world/phone.js, curso-inversion/m2/deck/src/slides/d.js · (agregado 2026-12-11)
- [ ] **Ensayar en el iPad y en el proyector** — recorrer las 111 paradas; probar F (pantalla completa), Q (calidad
  ligera) si va lenta y R / M / T (ruleta, marcador y temporizador) con la lista real del grupo. · dónde: toda la presentación · archivos:
  curso-inversion/m2/documentos/InValue-M2-Plataforma-y-conceptos.html · (agregado 2026-12-10)

---

## Módulo 3 · Instrumentos de inversión

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m3/deck/`

### Diseño

- [x] **VALU definitivo** — modelo ajustado a la hoja de referencia de 8 vistas (silueta, logo y paleta #1695A8 ·
  #177DB4 · #1556A3 · #0C357C), piel mate en lugar de plástico brillante, gira la cabeza, más reacciones y se duerme si
  nadie lo toca; el mismo VALU en las escenas 3D (de día se compensa la luz para conservar el azul). · archivos:
  curso-inversion/m3/deck/src/world/valuModel.js, curso-inversion/m3/deck/src/valu.js, curso-inversion/m3/deck/src/tips.js, curso-inversion/shared/valuTalk.js · (agregado y resuelto 2026-12-12)
- [x] **Clic en VALU → cuadrito de datos** — solo al darle clic: dato curioso, pista, reto rápido o plática de cada
  escena (archivo tips.js, fácil de editar). · archivos: curso-inversion/m3/deck/src/tips.js · (agregado y resuelto 2026-12-12)
- [x] **Cuadrito de participaciones desplegable y movible** — arriba a la derecha: participaciones, puntos y pesos
  acumulados; se abre/cierra y se arrastra; sirve para anotar una participación extra; total del curso si las clases
  se dieron en el mismo navegador. · archivos: curso-inversion/shared/dinamicas.js · (agregado y resuelto 2026-12-12)
- [ ] **Revisar el rediseño «cine» y pedir correcciones** — capítulos alternos día/noche (noche: deuda
  gubernamental, fondos indexados, FIBRAS, commodities y cripto; día: corporativa, ETF, acciones y Forex), barrido de
  luz entre vitrinas, franjas de cine en cada portada, número gigante de la vitrina, partículas por capítulo (escarcha,
  burbujas, bokeh, brasas, chispas) y conos de luz en los sets. Recorrerla completa y anotar aquí lo que haya que
  corregir (colores, ritmo, algo que no se lea). · dónde: toda la presentación · archivos:
  curso-inversion/m3/deck/src/slides/common.js (`NIGHT_CH`, `FXCH`), curso-inversion/m3/deck/src/world/kit.js
  (`NIGHTS`, `applyNight`), curso-inversion/m3/deck/src/fx.js, curso-inversion/m3/deck/style.css · (agregado 2026-12-11)

### Contenido

- [ ] **Confirmar los niveles orientativos del termómetro** — el PDF solo marca commodities 3/5, Forex 3/5 y cripto
  5/5; el resto sale del cuadro de síntesis del documento (gubernamental 1, corporativa 2, indexados 2, ETF 2,
  FIBRAS 3, acciones 4). · dónde: portadas de cada vitrina y «La galería completa» · archivos:
  curso-inversion/m3/deck/src/world/props.js (`LEVELS`), curso-inversion/m3/deck/src/content.js · (agregado 2026-12-11)
- [ ] **Verificar cifras y ejemplos con nombre** — CETE $9.92 → $10, EUR/USD = 1.08 y USD/MXN ≈ 18 (ilustrativos);
  Vanguard, SPY, VOO, FUNO, Fibra Prologis, FibraHotel vigentes y con ese nombre. · dónde: escenas 7, 23–24, 32, 43
  y 46 · archivos: curso-inversion/m3/deck/src/content.js (`REVIEW`) · (agregado 2026-12-11)
- [ ] **Aclarar «seguras por diseño» en cripto** — la red puede ser segura, pero cuentas, claves y plataformas pueden
  ser hackeadas (ya se dice en la balanza; decidir si se refuerza en la escena 48). · archivos:
  curso-inversion/m3/deck/src/slides/e.js · (agregado 2026-12-11)
- [ ] **Lámina 3 del PDF** — muestra 8 familias; se agregó la deuda corporativa como segunda vitrina para que coincida
  con el capítulo 2. Confirmar que así se queda. · archivos: curso-inversion/m3/deck/src/content.js · (agregado 2026-12-11)

- [ ] **Revisar las dinámicas que redactó Claude** — las 6 «Preguntas de campeón» (3 fáciles × $10 y 3 difíciles ×
  $20 sobre el M2) y las 9 personas de «Asesor por un día» con su sugerencia del instructor; cambiar nombres, edades o
  respuestas si no se parecen a tu grupo. · dónde: escenas «Preguntas de campeón» y «Asesor por un día» · archivos:
  curso-inversion/m3/deck/src/content.js (`CHAMP`, `ASESOR`) · (agregado 2026-12-11)

### Edición

- (sin pendientes)

### Otros

- [ ] **Ensayar en el iPad y en el proyector** — recorrer las 195 paradas; probar F (pantalla completa) y Q (calidad
  ligera) si va lenta; probar R (ruleta), M (marcador) y T (temporizador). · dónde: toda la presentación · archivos:
  curso-inversion/m3/documentos/InValue-M3-Instrumentos-de-inversion.html · (agregado 2026-12-11)
- [ ] **Cargar la lista de alumnos de cada grupo** — R → «Editar lista»: pegar los nombres (uno por renglón) y ponerle
  nombre al grupo (p. ej. «Sábado»). Se guarda en el navegador de ese equipo; si el navegador no deja guardar (p. ej.
  dentro de la vista del artefacto), se vuelve a pegar al abrir. · dónde: ruleta (tecla R) · (agregado 2026-12-11)

---

## Módulo 4 · Finanzas para inversores

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m4/deck/`

### Diseño

- [x] **VALU definitivo** — modelo ajustado a la hoja de referencia de 8 vistas (silueta, logo y paleta #1695A8 ·
  #177DB4 · #1556A3 · #0C357C), piel mate en lugar de plástico brillante, gira la cabeza, más reacciones y se duerme si
  nadie lo toca; el mismo VALU en las escenas 3D (de día se compensa la luz para conservar el azul). · archivos:
  curso-inversion/m4/deck/src/world/valuModel.js, curso-inversion/m4/deck/src/valu.js, curso-inversion/m4/deck/src/tips.js, curso-inversion/shared/valuTalk.js · (agregado y resuelto 2026-12-12)
- [x] **Clic en VALU → cuadrito de datos** — solo al darle clic: dato curioso, pista, reto rápido o plática de cada
  escena (archivo tips.js, fácil de editar). · archivos: curso-inversion/m4/deck/src/tips.js · (agregado y resuelto 2026-12-12)
- [x] **Cuadrito de participaciones desplegable y movible** — arriba a la derecha: participaciones, puntos y pesos
  acumulados; se abre/cierra y se arrastra; sirve para anotar una participación extra; total del curso si las clases
  se dieron en el mismo navegador. · archivos: curso-inversion/shared/dinamicas.js · (agregado y resuelto 2026-12-12)
- [ ] **Revisar la primera versión y pedir correcciones** — «Una película en tres cámaras»: La Espiga (panadería de
  VALUs: cocina, mostrador, reparto, marketing, oficina, banco, gobierno y dueños), el cine (la película), el pan en
  rebanadas (análisis vertical y márgenes), la balanza (la foto), la caja con tres tuberías y la cámara de seguridad
  (la caja), «Todo está conectado» y la taquería El Buen Sazón. Recorrerla completa y anotar aquí lo que haya que
  corregir. · dónde: toda la presentación · archivos: curso-inversion/m4/deck/src/slides/a.js–d.js,
  curso-inversion/m4/deck/src/world/*.js, curso-inversion/m4/deck/style.css · (agregado 2026-12-11)
- [ ] **Capítulo 1 «Mis finanzas como empresa» sin escenario 3D** — usa fondo menta con las calculadoras en vivo y
  la ruleta de imprevistos; decidir si se le agrega un set (p. ej. el cuarto de VALU con su alcancía y sus recibos).
  · dónde: escenas 7–11 · archivos: curso-inversion/m4/deck/src/slides/a.js · (agregado 2026-12-11)

### Contenido

- [ ] **Unidades de La Espiga** — el documento dice «en miles de pesos», pero las cantidades se leen como pesos (una
  panadería con ventas de 1,200,000 al año); la presentación las muestra en pesos. Confirmar. · dónde: capítulos 2 a
  5 · archivos: curso-inversion/m4/deck/src/content.js (`ER`, `BG`, `FE`, `REVIEW`) · (agregado 2026-12-11)
- [ ] **Cantidades de la ruleta de imprevistos** — los 7 imprevistos salen de la guía del instructor; las cantidades
  ($5,000, $300, $2,000…) las redactó Claude como ejemplo: ajustarlas al grupo. · dónde: «La ruleta de imprevistos» ·
  archivos: curso-inversion/m4/deck/src/content.js (`IMP`) · (agregado 2026-12-11)
- [ ] **Valor de las participaciones de la taquería** — la guía dice «a definir según la dinámica»; la ruleta usa
  $10 por respuesta como sugerencia. · dónde: capítulo 6 «Tu turno» · archivos: curso-inversion/m4/deck/src/slides/d.js
  · (agregado 2026-12-11)
- [ ] **Orden de las dinámicas** — «Mis finanzas como empresa» va antes de La Espiga (la guía pide empezar por las
  situaciones personales); para el grupo entre semana cada bloque «Ahora con números» trae el botón «Saltar números».
  Confirmar que así se queda. · archivos: curso-inversion/m4/deck/src/content.js · (agregado 2026-12-11)

### Edición

- (sin pendientes)

### Otros

- [ ] **Ensayar en el iPad y en el proyector** — recorrer las 126 paradas; probar F (pantalla completa) y Q (calidad
  ligera) si va lenta; probar R (ruleta), M (marcador), T (temporizador), las calculadoras del capítulo 1 y el botón
  «Saltar números». · dónde: toda la presentación · archivos:
  curso-inversion/m4/documentos/InValue-M4-Finanzas-para-inversores.html · (agregado 2026-12-11)

---

## Módulo 5 · Parte 1 · Análisis macroeconómico

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m5-macro/deck/` · el Módulo 5
tiene tres presentaciones (macro → fundamental → técnico).

### Diseño

- [x] **Ciudad 3D de la economía** — diez torres de sector, banco central, fábrica, pozo petrolero y casa; responde a
  cada palanca (torres que suben/bajan, luces, letreros de tasa y petróleo). · archivos:
  curso-inversion/m5-macro/deck/src/world/city.js · (agregado y resuelto 2026-12-12)
- [x] **Cada «cómo impacta» es un simulador** — simuladores con palancas (deslizadores, interruptores, escenarios)
  (14 «cómo impacta», más el de sorpresa vs. consenso) que mueven acciones por sector, bonos y finanzas personales; cada clic los anima como película. · archivos:
  curso-inversion/m5-macro/deck/src/slides/sim.js, simslide.js, a.js–d.js · (agregado y resuelto 2026-12-12)
- [x] **Selector de temas al inicio + Índice persistente** — botones de temas complementarios (apagados se saltan) y
  botón «Índice» arriba a la derecha para ir al inicio o a cualquier escena (enciende la escena si estaba apagada). ·
  archivos: curso-inversion/m5-macro/deck/src/topics.js, curso-inversion/shared/navegador.js · (agregado y resuelto 2026-12-12)
- [ ] **Revisar la primera versión y pedir correcciones** — recorrerla completa (178 paradas con todo encendido) y
  anotar aquí lo que haya que corregir. · dónde: toda la presentación · archivos:
  curso-inversion/m5-macro/deck/src/slides/*.js, curso-inversion/m5-macro/deck/style.css · (agregado 2026-12-12)

### Contenido

- [ ] **Error del documento en el modelo de la Fed** — con diferencial −1.15 el documento dice ≈ 55 %; con su propia
  fórmula da 57.7 % (la presentación muestra 57.7 % y lo menciona). Corregir el documento o confirmar. · dónde:
  «Cómo impacta · El modelo de la Fed de Nueva York» · archivos: curso-inversion/m5-macro/deck/src/content.js (`REVIEW`) · (agregado 2026-12-12)
- [ ] **Datos históricos aproximados** — inflación y desempleo de EE. UU., alzas de la Fed, S&P 500 2007-2010, Era
  Volcker y composición del PIB están redondeados; verificar si se quieren cifras exactas. · archivos:
  curso-inversion/m5-macro/deck/src/content.js · (agregado 2026-12-12)
- [ ] **Situaciones y «cadena de VALU» del dominó** — las redactó Claude a partir del documento; ajustarlas al grupo.
  · archivos: curso-inversion/m5-macro/deck/src/content.js (`DOMINO`) · (agregado 2026-12-12)
- [ ] **Zonas de cobertura de intereses de La Espiga** — (≥5 holgada · 3–5 justa · 1.5–3 vigilancia · <1.5 peligro)
  son orientativas. · archivos: curso-inversion/m5-macro/deck/src/slides/c.js · (agregado 2026-12-12)

### Edición

- (sin pendientes)

### Otros

- [x] **Índice en M1–M4** — el mismo botón «Índice» (curso-inversion/shared/navegador.js) ya está en M1, M2, M3
  y M4 (tecla G o I; «Ir al inicio»); republicadas. · archivos: curso-inversion/m1..m4/deck/src/main.js · (agregado y resuelto 2026-12-12)
- [ ] **Ensayar en el iPad y en el proyector** — selector de temas, Índice (G o I), simuladores (mover palancas entre
  clics), dominó (ruleta, 5 min, escribir en fichas, +$15) y Q si va lenta. · archivos:
  curso-inversion/m5-macro/documentos/InValue-M5-1-Analisis-macroeconomico.html · (agregado 2026-12-12)
- [ ] **Partes 2 y 3 del Módulo 5** — la Parte 2 (análisis fundamental) ya está publicada (2026-12-13, ver su apartado
  abajo); falta la Parte 3, análisis técnico (pendiente su documento). · (agregado 2026-12-12) · resuelto 2026-12-16: Parte 3 creada
  (ver su apartado abajo).
- [x] **Índice: números de escena legibles** — en los capítulos azul marino (Apertura y Cierre) los números de escena
  del Índice casi no se veían; se aclararon en curso-inversion/shared/navegador.js. Parte 1 reconstruida y republicada.
  · (agregado y resuelto 2026-12-13)

---

## Módulo 5 · Parte 2 · Análisis fundamental

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m5-fundamental/deck/` · hilo:
«La Espiga bajo la lupa» (la panadería del Módulo 4) · 172 paradas con todo encendido (110 con los temas por defecto).

### Diseño

- [x] **Un escenario 3D por capítulo, alternando día y noche** — tienda de La Espiga, castillo con foso (fuentes de
  ventaja y cinco fuerzas), báscula de los estados financieros, mesa de consejo, río del tiempo del DCF, ciudad de
  múltiplos (torres a la altura de su P/E) y mostrador de la decisión. · archivos:
  curso-inversion/m5-fundamental/deck/src/world/*.js · (agregado y resuelto 2026-12-13)
- [x] **11 simuladores «cómo impacta»** — margen de seguridad, cascada de La Espiga, foso y ROIC, tablero de la
  industria, tablero de salud, DuPont, tarjeta de gobierno, CAPM y WACC, DCF en vivo, comparables y «¿compro, mantengo
  o vendo?». · archivos: curso-inversion/m5-fundamental/deck/src/slides/a.js–d.js · (agregado y resuelto 2026-12-13)
- [x] **QA visual de las 172 paradas** — cámaras, etiquetas 3D, solapes con el cuadrito de participaciones, animaciones
  que se quedaban a medias en una parada (herramienta tools/straddle.mjs) y prueba de cada simulador
  (tools/simtest.mjs). · (agregado y resuelto 2026-12-13)
- [ ] **Revisar la primera versión y pedir correcciones** — recorrerla completa y anotar aquí lo que haya que
  corregir. · dónde: toda la presentación · archivos: curso-inversion/m5-fundamental/deck/src/slides/*.js,
  curso-inversion/m5-fundamental/deck/style.css · (agregado 2026-12-13)

### Contenido

- [ ] **Escenarios del documento** — con sus propios supuestos el pesimista da 754,169 y el optimista 1,054,714 (el
  documento dice ≈ 650,000 y ≈ 1,180,000). La presentación usa los calculados y lo explica. Corregir el documento o
  confirmar. · dónde: «Sensibilidad y escenarios» · archivos: curso-inversion/m5-fundamental/deck/src/content.js
  (`REVIEW`) · (agregado 2026-12-13)
- [ ] **Redondeos del DCF** — valor base exacto 893,817 (el documento 893,900) y precio por acción 89.38 (el documento
  89.39); los márgenes no cambian. · archivos: curso-inversion/m5-fundamental/deck/src/content.js · (agregado 2026-12-13)
- [ ] **DCF a la empresa tratado como valor de las acciones** — en rigor valor de las acciones ≈ 797,300 (893,817 −
  deuda neta 96,500). Se respetó el ejemplo del documento y se aclara en «¿Cómo interpretarlo y usarlo?». · (agregado 2026-12-13)
- [ ] **Otras notas del documento** — cita al «Módulo 6» como ya estudiado (la presentación dice «lo verás en el
  Módulo 6»); falta la revisión de la OCDE de 2015 (agregada); el gráfico 5 pinta en ámbar deuda a capital 0.59 y ROE
  23 % aunque el texto dice que están sanos; la frase «el precio es lo que pagas…» Buffett la atribuye a Graham; Porter
  da ≈ 6.4× (el documento «casi seis»); el máximo del CAPE fue diciembre de 1999 ≈ 44. · archivos:
  curso-inversion/m5-fundamental/deck/src/content.js (`REVIEW`) · (agregado 2026-12-13)
- [ ] **Insumos ilustrativos** — CAPM (Rf 8 %, β 0.65, prima 5 %), múltiplos de «panaderías comparables» y semáforos
  del tablero de salud son orientativos; ajustarlos si se quieren otros. · (agregado 2026-12-13)

### Edición

- (sin pendientes)

### Otros

- [ ] **Dinámica de la clase** — el autor la definirá; el cuadrito de participaciones (R ruleta, M marcador,
  T temporizador; $15 por participación) ya está listo para integrarla. · archivos:
  curso-inversion/m5-fundamental/deck/src/content.js, curso-inversion/m5-fundamental/deck/src/slides/ · (agregado 2026-12-13)
- [x] **Reconstruir y republicar M1–M4 para el Índice legible** — el arreglo de los números de escena del Índice
  (curso-inversion/shared/navegador.js) sólo llega a M1–M4 cuando se reconstruyen y republican. · archivos:
  curso-inversion/m1..m4/deck/ · (agregado 2026-12-13 · resuelto 2026-12-16: M1 v7, M2 v6, M3 v6, M4 v5 y zips)
- [ ] **Ensayar en el iPad y en el proyector** — selector de temas, Índice (G o I), simuladores (mover palancas entre
  clics) y Q si va lenta. · archivos:
  curso-inversion/m5-fundamental/documentos/InValue-M5-2-Analisis-fundamental.html · (agregado 2026-12-13)

---

## Módulo 5 · Parte 3 · Análisis técnico

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m5-tecnico/deck/` · hilo:
«La idea → La ecuación dibujada → En la plataforma» con el caso Trigal (empresa ficticia) · 166 paradas con todo
encendido · VALU «huevo» (panza más redonda) sólo en esta parte.

### Diseño

- [x] **Matemática visual de cada fórmula** — SMA, EMA, cruce dorado, RSI (de RS a la escala 0–100), divergencias,
  Fibonacci, velas, MACD, Bollinger, OBV, VWAP, riesgo/beneficio, regla del 1 % y trailing stop: primero la idea, luego
  la ecuación dibujada paso a paso y al final cómo se ve en una plataforma de gráficas (colores por defecto de
  TradingView, sin logotipos ni capturas). · archivos: curso-inversion/m5-tecnico/deck/src/slides/a.js–d.js,
  curso-inversion/m5-tecnico/deck/src/slides/chart.js · (agregado y resuelto 2026-12-16)
- [x] **Escenarios 3D** — escritorio de trading con tres monitores (de día y de noche), velas 3D, pista de precios y el
  mercado de arroz de Dojima. · archivos: curso-inversion/m5-tecnico/deck/src/world/*.js · (agregado y resuelto 2026-12-16)
- [x] **Simuladores «cómo impacta»** — simple contra exponencial, RSI, laboratorio de velas, MACD, Bollinger y riesgo y
  tamaño de posición. · (agregado y resuelto 2026-12-16)
- [x] **QA visual de las 166 paradas** — choques de nombres de clase con estilos heredados (tarjeta del RSI, etiquetas de
  la orden, velas posteriores), tarjetas que tocaban a VALU o se desbordaban, etiquetas encimadas en las gráficas y
  animaciones que cruzaban una parada (tools/straddle.mjs). · (agregado y resuelto 2026-12-16)
- [ ] **Revisar la primera versión y pedir correcciones** — recorrerla completa y anotar aquí lo que haya que
  corregir. · dónde: toda la presentación · archivos: curso-inversion/m5-tecnico/deck/src/slides/*.js,
  curso-inversion/m5-tecnico/deck/style.css · (agregado 2026-12-16)

### Contenido

- [ ] **RSI del documento** — en la fórmula de Wilder los promedios dividen entre los 14 periodos (los días sin subida
  o sin bajada cuentan como cero); la frase del documento sólo da RS = 2 en un caso particular. La presentación lo
  explica con un ejemplo. · archivos: curso-inversion/m5-tecnico/deck/src/content.js (`REVIEW`) · (agregado 2026-12-16)
- [ ] **Fuerza relativa comparada** — el documento divide rendimientos (15 % ÷ 5 % = 3), lo que falla si el índice
  rinde 0 % o negativo; la presentación usa la línea de cociente precio ÷ índice (1.15 ÷ 1.05 = 9.5 % mejor). Confirmar.
  · (agregado 2026-12-16)
- [ ] **Gráficos 6, 8, 9, 10, 14 y 15 del documento** — medias, bandas y MACD con picos falsos en las orillas (relleno
  de ceros); la envolvente alcista dibujada con una sola vela; la estrella del amanecer en desorden. La presentación los
  recalcula y redibuja; corregir el documento. · (agregado 2026-12-16)
- [ ] **Datos agregados que no están en el documento** — creador del RSI (Wilder, 1978), histograma del MACD (Aspray,
  1986), aciertos mínimos con 1:3 (25 %), valor de la posición en la regla del 1 % (25,000 = 25 %) y resultado del
  diario (+2,250 = 2.25 R). Confirmar que se queden. · (agregado 2026-12-16)
- [ ] **Referencias al Módulo 6 como ya estudiado y al «Manual Práctico de Decisión del Módulo 5»** — la
  presentación dice «lo verás en el Módulo 6»; confirmar si el manual existe. · (agregado 2026-12-16)

### Edición

- (sin pendientes)

### Otros

- [ ] **Dinámica de la clase** — el autor la definirá (igual que la de la Parte 2); el cuadrito de participaciones
  (R ruleta, M marcador, T temporizador; $15 por participación) ya está listo para integrarla. · archivos:
  curso-inversion/m5-tecnico/deck/src/content.js, curso-inversion/m5-tecnico/deck/src/slides/ · (agregado 2026-12-16)
- [ ] **Ensayar en el iPad y en el proyector** — selector de temas, Índice (G o I), simuladores y Q si va lenta.
  · archivos: curso-inversion/m5-tecnico/documentos/InValue-M5-3-Analisis-tecnico.html · (agregado 2026-12-16)

## Módulo 6 · Portafolio de inversión

Presentación: ver `curso-inversion/LINKS-PRESENTACIONES.md` · código: `curso-inversion/m6-portafolio/deck/` · hilo:
«La travesía del portafolio» (carta náutica con 9 puertos en el orden del documento, banderas de señales A–I, Marina
como inversionista ficticia) · 200 paradas con los temas de inicio, 216 con todo · VALU capitán (gorra de patrón).

### Diseño

- [x] **Cada tema en 3 o 4 partes** — los 9 temas del documento, en su orden, con tira «Parte n de N» y portada de
  puerto sobre la carta náutica. · archivos: curso-inversion/m6-portafolio/deck/src/content.js,
  curso-inversion/m6-portafolio/deck/src/slides/*.js · (agregado y resuelto 2026-12-16)
- [x] **Escenarios 3D** — mar con velero, faro, boyas y tres barcos de metas; carta náutica sobre la mesa con ruta,
  banderas, brújula y bitácora; capítulos alternos de día y de noche. · archivos:
  curso-inversion/m6-portafolio/deck/src/world/sea.js, curso-inversion/m6-portafolio/deck/src/world/carta.js
  · (agregado y resuelto 2026-12-16)
- [x] **Simuladores «cómo impacta»** — calculadora de la meta, índice de Sharpe, correlación, lastre y vela, beta de la
  cartera, promedio de costo (DCA) y deriva del rebalanceo. · (agregado y resuelto 2026-12-16)
- [x] **QA visual de las 216 paradas** — tarjetas encimadas (detector automático por parada), cristal oscuro ilegible
  sobre la carta blanca, choques de clases heredadas (`.hd`, `.yr`, `.ln`), etiquetas 3D bajo el Índice y la lámina de
  referencias. · (agregado y resuelto 2026-12-16)
- [ ] **Revisar la primera versión y pedir correcciones** — recorrerla completa y anotar aquí lo que haya que
  corregir. · dónde: toda la presentación · archivos: curso-inversion/m6-portafolio/deck/src/slides/*.js,
  curso-inversion/m6-portafolio/deck/style.css · (agregado 2026-12-16)
- [ ] **Referencias de diseño del autor** — el autor tiene referencias de diseño para compartir después de ver esta
  primera versión; aplicarlas sin romper ESTILO.md. · (agregado 2026-12-16)

### Contenido

- [ ] **SPIVA (gráfico 2 del documento)** — el 65 % es el dato de 2024 a un año, no a 10 años. La presentación usa el
  cierre de 2025 (79 % a un año, ≈ 90 % a 15 y ≈ 93 % a 20) y agrega México (75.6 %). Corregir el documento.
  · archivos: curso-inversion/m6-portafolio/deck/src/slides/c.js · (agregado 2026-12-16)
- [ ] **Brinson, Hood y Beebower** — el documento lee el 90 % como diferencias entre fondos; es la variación en el
  tiempo (Ibbotson y Kaplan 2000: ≈ 90 / 40 / 100). Corregir el documento. · (agregado 2026-12-16)
- [ ] **UPIA** — la ley es de 1994; 1992 es el Restatement (Third) of Trusts. · (agregado 2026-12-16)
- [ ] **Vanguard** — suma total contra DCA ≈ 68 % (no 62–74 %); beneficio del rebalanceo 15–22 pb (no 5–21 pb); el
  caso «72/28 de 2020–2021» no aparece en el artículo (se usa como ilustración). · (agregado 2026-12-16)
- [ ] **Daryanani (2008)** — el «+0.4 pp al año» no se pudo confirmar; la presentación sólo dice que el beneficio
  puede más que duplicarse. · (agregado 2026-12-16)
- [ ] **Betas por sector** — son las del gráfico 7 del documento (ilustrativas, metodología Damodaran); confirmar con
  el archivo de enero de 2026 si se quieren citar como datos. · (agregado 2026-12-16)
- [ ] **Datos agregados que no están en el documento** — SPIVA México 2025, DALBAR 2025 (72 pb), Sharpe 1966 y
  Nobel 1990, Statman 1987, Longin y Solnik 2001, Das y otros 2010, Kahneman y Tversky, CNBV 2015, ISR del 10 %
  (art. 129 LISR) y Siefores generacionales (CONSAR 2019). Confirmar que se queden. · (agregado 2026-12-16)

### Edición

- (sin pendientes)

### Otros

- [ ] **Dinámica de la clase** — el autor la definirá; el cuadrito de participaciones (R ruleta, M marcador,
  T temporizador; $15 por participación) ya está listo para integrarla. · archivos:
  curso-inversion/m6-portafolio/deck/src/content.js, curso-inversion/m6-portafolio/deck/src/slides/
  · (agregado 2026-12-16)
- [ ] **Ensayar en el iPad y en el proyector** — selector de temas, Índice (G o I), simuladores y Q si va lenta.
  · archivos: curso-inversion/m6-portafolio/documentos/InValue-M6-Portafolio-de-inversion.html · (agregado 2026-12-16)
