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
