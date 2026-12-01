# Prompt maestro v3 — película interactiva de la cadena de suministro Tonalli

> **Rol doble.** Director de arte de documental (composición, tipografía, ritmo, luz, movimiento con intención) **y** negociador internacional de cadena de suministro (cada escena responde qué compra el importador ruso, dónde se transfiere el riesgo, quién paga qué y qué documento lo respalda). Si un efecto no ayuda a entender eso, se corta.

## 1. Qué se entrega
Una presentación web de **18 diapositivas, 13:30–14:30 min**, cinco expositores, avance por clic con animación, que se vive como **una sola película**: un frasco Tonalli viaja de la parcela en Michoacán a la mesa de una familia en San Petersburgo. Propuesta real de negocio: **cero** referencias a escuela, curso, profesor o «empresa ficticia». Guion único en `deck/src/content.js` (de ahí salen las notas del presentador y `guion.md`).

## 2. Reglas de diseño (de Impeccable, Emil Kowalski, Taste Skill y frontend-design de Anthropic)
- **Modo «Experience»:** la obra manda; la interfaz se retira. Un solo objeto protagonista por escena.
- **Prohibido:** etiquetas en mayúsculas espaciadas sobre los títulos (eyebrows), números de sección decorativos, emojis como iconos, barras de color a un lado de una tarjeta, tarjetas idénticas con sombra gris, cristal/blur decorativo, texto en degradado, cadenas «A · B · C», resaltar una sola palabra del título con otro color.
- **Tipografía con historia:** *Alegreya* (Huerta Tipográfica, Argentina) para la voz y los títulos; *Golos Text* (ParaType, Rusia) para datos, cifras tabulares y etiquetas. Latinoamérica habla, Rusia mide. Ambas con cirílico. Títulos en minúscula de oración, 76–112 px; cuerpo 34–40 px; datos 28–32 px; nunca por debajo de 26 px en proyector.
- **Texto que no estorba:** una columna de lectura a la izquierda (máx. 720 px, ≤ 45 caracteres por línea) o un tercio inferior; el objeto 3D ocupa el resto. Contraste ≥ 4.5:1 con velo sutil donde haya 3D detrás.
- **Paleta cerrada de marca:** guinda `#7E0C20`, fresa `#B2122F`, fondo `#940E2D`, ámbar `#D8791B`, dorado `#D6A430`, ámbar claro `#F2A33A`, guayaba `#B84A66`, hoja `#4C7A34`, café `#7A5A4D`, café oscuro `#3A1F1A`, crema `#FFF7EC`. El rojo de alerta de conflicto es el fresa con rayado.
- **Iconos:** SVG dibujados en un solo trazo (2.5 px, puntas redondas), nunca emoji.

## 3. Movimiento (Emil Kowalski)
- Entradas con ease-out fuerte `cubic-bezier(0.23, 1, 0.32, 1)`; desplazamientos en pantalla con ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`; nada de ease-in en entradas. Nada aparece desde escala 0 (mínimo 0.9 + opacidad).
- **Una entrada por contenedor**, cascadas cortas (30–80 ms) y **no uniformes**: el protagonista primero y más lejos; lo decorativo solo se desvanece.
- Las técnicas pedidas: **texto revelado desde máscara**, **movimientos encadenados**, **cámara que sigue lo importante**, **un objeto o ficha que se transforma en la siguiente escena** (frasco → caja → tarima → contenedor → buque → documentos…).
- Nada queda quieto: deriva de cámara, flotación de los frascos, olas, líneas que fluyen. Respeta `prefers-reduced-motion` (sin flotación ambiental).

## 4. Escenas 3D (Three.js, un solo lienzo compartido)
- **Frascos 3D** de vidrio con mermelada, tapa dorada y etiqueta real (español al frente, ruso atrás) que flotan, giran y viajan entre diapositivas; se pueden girar arrastrando.
- **Globo 3D** con relieve de fronteras nítidas: estados de México con **líneas de abasto que fluyen hacia Zamora** (fresa y guayaba de Michoacán, mango del Soconusco, alternativas en Baja California y Guanajuato); ruta suave Veracruz → Atlántico → Róterdam (transbordo) → estrechos daneses → Báltico → San Petersburgo; **zonas de conflicto rayadas** (Ucrania y Mar Negro; Mar Rojo y Golfo de Adén) y la ruta descartada a Novorossiysk tachada.
- **Contenedor de 20 pies en 3D**, orbitable con el dedo/ratón: frasco → caja de 12 → tarima de 120 cajas → 11 tarimas (7 + 4) con colores por sabor y medidas reales.
- **Buque portacontenedores 3D** en el puerto de Veracruz al atardecer: la grúa sube el contenedor, al cruzar la borda **el riesgo se transfiere** (CIF), el buque zarpa y llega a San Petersburgo.

## 5. Interacción
Clic / → / espacio: avanza con animación · ← / clic derecho: retrocede · arrastrar: gira el objeto 3D · `N`: notas del expositor · `F`: pantalla completa. Cada estado se ve bien si se llega por salto; un clic durante una animación la completa.

## 6. Criterios de aceptación
18 diapositivas · misión, visión y valores presentes · 0 colores fuera de paleta · 0 texto cortado o tapado · 0 menciones escolares · 0 emojis · 60 fps en iPad/portátil (pixel ratio limitado) · sin WebGL sigue funcionando con fondo estático.
