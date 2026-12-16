# Estilo fijo de las presentaciones InValue

Reglas que valen para **todas** las presentaciones del curso, de aquí en adelante (M1, M2, M3…).

## Títulos: tipografía redonda y «esponjosa»

- **Todos los títulos** van en una letra redonda, en negritas y un poco esponjosa, como **Arista Pro Bold** y como VALU.
  Esto incluye portadas, separadores de capítulo, títulos de lámina, píldoras de título, cifras grandes y rótulos 3D con texto.
- Como Arista Pro es de licencia comercial, el deck usa el equivalente libre (OFL) **Comfortaa 700 estática**, engordada
  con un trazo del mismo color:
  ```css
  @font-face { font-family: 'InValue Titulos'; src: url(fonts/titulos.woff2) format('woff2'); font-weight: 700; }
  --f-display: 'InValue Titulos', 'Comfortaa', system-ui, sans-serif;
  .t-display { font-family: var(--f-display); font-weight: 700; letter-spacing: .03em;
               -webkit-text-stroke: .045em currentColor; paint-order: stroke fill; }
  ```
  (títulos chicos: trazo `.035em`). Archivo de origen: `@fontsource/comfortaa/files/comfortaa-latin-700-normal.woff2`.
- **No usar la Comfortaa variable**: con el trazo aparecen picos en algunas letras (contornos encimados). La estática no los tiene.
- En texturas de canvas (Three.js) usar `'700 <px> "InValue Titulos", Comfortaa'` y redibujar al cargar la fuente.
- Si se consigue el archivo con licencia de **Arista Pro Bold**, basta con cambiar `titulos.woff2` y quitar el trazo.
- El texto corrido y los datos siguen en **Open Sans**; las citas de época pueden ir en Fraunces.

## Cartelas sobre mapas o escenas 3D: Liquid Glass

- Nada de cuadros blancos opacos encima de un mapa o escena: cristal translúcido con desenfoque
  (`backdrop-filter: blur(14px) saturate(180%)`, blanco 22-52 %, borde y brillo internos, texto #0B2236).
- Paneles grandes con mucho texto: el mismo cristal pero más lechoso (blanco 62-80 %) para que se lea.

## Mapas

- Países y territorios en **azules**, con fronteras blancas; zonas de detalle con nombres de países, mares y ciudades.
- La cámara **viaja y se acerca** al lugar que se menciona y lo resalta con discreción (relleno turquesa suave,
  contorno blanco, pin con pulsos), y apaga el resaltado anterior.

## Cámara y personajes

- Plano de cine: VALU se ve desde un ligero contrapicado (cámara a la altura del pecho), no de frente plano.
- Escenas con ambientación y detalles (utilería, luz cálida, sombras), cámaras que empujan hacia lo importante.

## VALU definitivo (desde 2026-12-12)

- **Forma**: la de la hoja de referencia de 8 vistas (frente, 45°, 90°… y vistas superior/inferior). Cabeza esférica
  apoyada sobre un cuerpo de huevo (más ancho abajo), brazos de aleta separados del cuerpo, logo blanco en relieve
  (barra arriba, anillo redondeado abajo). Fuente única: `m*/deck/src/world/valuModel.js` (igual en los cuatro módulos).
- **Color**: degradado vertical con la paleta #1695A8 (teal arriba) · #177DB4 · #1556A3 · #0C357C (azul profundo abajo).
  **Piel mate y suave** (aterciopelada, con grano finísimo y un contorno de luz teal), nunca plástico brillante.
  En los sets 3D se compensa la luz de día para que no se vea cian deslavado.
- **Personalidad** (estilo mascota cómica y amable): gira la cabeza hacia la escena y el cursor, se asoma, se estira,
  saluda, brinca, da maromas, se ríe con cosquillas, se marea si le dan muchos clics y se duerme si nadie lo toca.
- **Clic en VALU**: cuadrito tipo globo con un dato curioso, pista, reto rápido o plática **solo cuando le dan clic**;
  los textos de cada escena viven en `m*/deck/src/tips.js` (exactos, cortos, con humor, sin recomendar inversiones).
- **VALU «huevo» (sólo M5 · Parte 3, desde 2026-12-16)**: a pedido del autor, en el análisis técnico la panza es más
  redonda y abultada en el centro, literalmente como un huevo (`EGG` en `m5-tecnico/deck/src/world/valuModel.js`). Las
  demás presentaciones conservan el VALU definitivo.
- **VALU capitán (sólo M6, desde 2026-12-16)**: en «Portafolio de inversión» lleva gorra de patrón (`skipper` en
  `m6-portafolio/deck/src/world/valuModel.js`) y vuelve a la forma definitiva (`EGG = 0`, sin panza de huevo).
- **Nombres de clase nuevos** (desde 2026-12-16): antes de crear una clase, buscar en `style.css` que no exista ya una
  regla global con ese nombre (`.pill`, `.d3`, `.post`, `.tg`, `.x3`, `.lk` causaron tarjetas descuadradas). Para ajustar
  una tarjeta `ccard`, usar `.card.cc.<clase>` (si no, el estilo base gana y la tarjeta se desborda).
- **Cuadrito de participaciones** (desde el M2): desplegable y movible, arriba a la derecha bajo el botón «i»; misma
  cuenta que el marcador (M) y la ruleta (R).

## Ritmo de cine: capítulos día / noche (desde 2026-12-11)

- En módulos con varios capítulos del mismo tipo (por ejemplo, los instrumentos del M3), los capítulos **alternan
  día y noche**: uno con fondo blanco y el siguiente con un ambiente oscuro de cine (como cripto en el M3). Cada noche
  tiene su propio color (azul medianoche, verde azulado, ciudad cálida, ámbar…), para que el cambio de tema se note
  sin leer.
- De noche, **todo el set se vuelve nocturno**: piso y muros oscuros y brillantes, niebla oscura, luz de contorno del
  color del capítulo; cartelas en **cristal oscuro** y etiquetas 3D oscuras con texto blanco.
- **Capa de cine** en todas las escenas: portadas de capítulo como secuencia de título (barras de cinemascope,
  número gigante con tipografía cinética, barrido de luz), partículas según el ambiente (polvo dorado, escarcha,
  burbujas, bokeh, brasas, chispas), cámara que siempre empuja un poco, viñeta suave de noche y cortinilla de color
  al cambiar de capítulo.

## Dinámicas en vivo (desde 2026-12-11)

- Las dinámicas de la guía del instructor viven **dentro** de la presentación: escena con tarjeta (objetivo,
  duración, participantes, recompensa) y botones que no avanzan la lámina.
- Herramientas comunes (`curso-inversion/shared/dinamicas.js`): **R** ruleta de alumnos, **M** marcador de
  participaciones ($ y puntos), **T** temporizador. Todo sin red y guardado en el navegador.

## Finanzas como historias (desde el M4)

- Los temas de números se cuentan **primero como escenas con VALUs** (vender, hornear, repartir, anunciar, pagar) y
  **después** se muestran los números del ejemplo, renglón por renglón, con contadores. El ejercicio va al final.

## Simuladores «cómo impacta» (desde el M5)

- Todo «cómo impacta» es un **simulador**: palancas (deslizadores, interruptores, escenarios) a la izquierda abajo,
  números clave arriba a la izquierda, tablero de efectos a la derecha (acciones por sector, bonos, tus finanzas) y
  la escena 3D que responde al centro. Cada clic mueve las palancas como película; entre clics el presentador las
  mueve a mano. «Restablecer» regresa al escenario de la escena. Las palancas nunca avanzan la presentación.
- Si se llega saltando (Índice o regreso), el simulador muestra el escenario **acumulado** de ese paso, no el inicial.
- Modelos ilustrativos con cifras redondas «todo lo demás igual», anotados en «Datos para revisar» del guion.
- Los paneles de datos sobre la ciudad usan cristal oscuro casi sólido para que no se cuelen las torres.

## Dinámica «Efecto dominó» (desde el M5)

- Va **entre el «qué es» y el «cómo impacta»** de cada tema. Escena oscura (azul marino) con la ficha de SITUACIÓN y
  cuatro fichas obligatorias (Sociedad · Empresas · Tu portafolio · Tus finanzas personales), ficha extra, «Cadena de
  VALU», ruleta del equipo, 5 minutos y «+$15 al equipo…». El letrero dice «Participación n de N».

## Índice y temas complementarios (desde el M5)

- Botón **«Índice»** fijo arriba a la derecha (tecla G o I): capítulos, escenas en tarjetas y temas; «Ir al inicio».
  Código común: `curso-inversion/shared/navegador.js` (para sumarlo a las demás presentaciones).
- Los temas que quizá no dé tiempo de ver son **complementarios**: se escogen con botones al inicio, vienen apagados
  y la presentación los salta; desde el Índice se encienden con un toque.
- Ojo técnico: en el motor `#stage > *` ocupa todo el escenario; los elementos fijos nuevos necesitan su propia regla
  `#stage > .clase { inset: auto; … }`, y sus clases no deben chocar con las de las escenas (`.sim`, `.tg`, `.opt`).

## Dirección náutica del M6 · «La travesía del portafolio» (desde 2026-12-16)

- Los temas del documento son **puertos de una carta náutica**, en el mismo orden; cada puerto tiene su bandera de
  señales (A–I) y su portada: la cámara baja sobre la carta azul hasta el puerto, que se enciende (regla de mapas).
- Dos escenarios 3D: el **mar** (velero, faro, boyas, barcos de metas) y la **carta sobre la mesa** (ruta, banderas,
  brújula, bitácora). Los capítulos alternan día y noche.
- **Prefijo `m6-`** para todas las clases nuevas del M6 (además de buscar choques en `style.css`): `.hd`, `.yr`, `.ln`
  y `.ic` son reglas globales y descuadran tarjetas si se reutilizan.
- Sobre la carta blanca o la luz del faro, el **cristal oscuro lleva tinte** (`rgba(16,30,48,.8)`): el cristal oscuro
  transparente se vuelve blanco y el texto desaparece.
- QA: además de las capturas, correr un detector de bloques encimados por parada (tarjetas con `left/top` en línea que
  se tocan, se salen por abajo o pisan a VALU) antes de entregar.
