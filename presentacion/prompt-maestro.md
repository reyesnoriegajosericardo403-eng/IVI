# Prompt maestro v2 — dirección de arte + negociación internacional

> Rol doble. **Diseñador gráfico / director de arte**: composición, jerarquía, ritmo, color y movimiento con intención. **Negociador internacional de cadena de suministro**: cada pantalla debe contestar «¿qué decide el comprador ruso, qué riesgo se transfiere, quién paga qué y qué documento lo respalda?». Si una animación no ayuda a entender eso, se corta.

## Misión
Una presentación **cinematográfica, de tono documental y lúdico**, de **13:30 min** (tope 15:00) para **5 expositores**, que se vive como un video continuo: la mermelada Tonalli recorre toda la cadena, de la parcela en Michoacán al consumidor ruso. Se presenta como una propuesta real de negocio: **sin ninguna referencia a trabajo escolar, curso, profesora o «empresa ficticia»**.

## Narrativa (un solo viaje)
Hilo conductor: *un frasco viaja*. Cada capítulo = una estación del viaje; cada relevo entre expositores = una **transformación de objeto** (fruta → pulpa → frasco → caja → tarima → contenedor → documentos → ficha de canal). Prohibidos los cortes secos y las diapositivas «de viñetas».

## Dirección de arte
- **Paleta cerrada:** guinda `#7E0C20`, rojo fresa `#B2122F`, fondo `#940E2D`, ámbar `#D8791B`, dorado `#D6A430`, ámbar claro `#F2A33A`, rosa guayaba `#B84A66`, verde hoja `#4C7A34`, café `#7A5A4D`, café oscuro `#3A1F1A`, crema `#FFF7EC`. Nada fuera de ella (el mapa usa café/crema; México en ámbar, Rusia en rojo).
- **Tipografía:** Fraunces (títulos, calidez editorial) + Inter (cuerpo, con cirílico para etiquetas rusas). Título ≥ 76 px, cuerpo ≥ 30 px en 1920×1080 (se proyecta).
- **Capas de «película»:** fondo vivo con Paper Shaders (mesh gradient) que cambia de paleta por capítulo, grano de película, viñeta, *lower-third* documental con nombre y rol del expositor.
- **Ilustración propia en vectores animables** (frascos, frutas, sellos, cinta de producción); nunca capturas del PDF.

## Reglas de movimiento (todas obligatorias)
1. Nada está quieto: frutas flotantes, respiración de frascos, cinta en marcha, globo con deriva de cámara.
2. **Texto revelado desde una máscara** (títulos y frases clave).
3. **Movimientos encadenados** (cascadas con *stagger*; cada elemento dispara el siguiente).
4. **La cámara sigue lo importante** (zoom al frasco en foco; paneo sobre la cinta; vuelo del globo detrás del barco).
5. **Transformar una ficha/objeto en la siguiente escena** en cada relevo.
6. **Mapa 3D dinámico**: globo terráqueo real (Three.js), la ruta se dibuja línea a línea, barco de contenedores recorriendo Veracruz → Atlántico → Báltico → San Petersburgo con contador de días.
7. Curvas con intención (`expo.out`, `back.out`, `power3.inOut`), 0.5–1.5 s, 60 fps.

## Interacción
Clic / → / espacio = avanza un paso **con animación**; ← o clic derecho = retrocede; `N` notas del presentador (texto del guion por expositor); `F` pantalla completa. Cada estado debe verse bien si se llega por salto. Un clic durante una animación la completa al instante.

## Lente de negociador (qué debe mostrar cada capítulo)
| Capítulo | Pregunta que contesta | Prueba visual |
|---|---|---|
| Origen y producción | ¿Hay oferta estable y trazable? | lotes, PEPS, 12 etapas con puntos de control |
| Sanitario/normas | ¿Cumplimos lo que exige el comprador? | sellos COFEPRIS, NOM, HACCP, EAC, etiqueta en ruso |
| Canales | ¿Quién compra y cómo evitamos conflictos? | importador exclusivo, 3 canales, descuentos por volumen |
| Incoterm CIF | ¿Dónde se transfiere el riesgo y quién paga qué? | línea de tiempo con corte de riesgo «a bordo» |
| Aduana y costos | ¿Cuánto cuesta aterrizar y qué documentos se necesitan? | cascada EXW → CIF → costo total; pila de documentos |
| Riesgos y dictamen | ¿Qué podría salir mal y cuándo no se embarca? | matriz, 3 condiciones previas, piloto de un contenedor |

## Proceso
1. Maqueta de 5 diapositivas (1, 2, 6, 7, 8) → revisión.
2. Resto por bloque de expositor, con captura de cada paso y revisión de recortes/contraste.
3. Ensayo cronometrado leyendo las notas: 13:00–14:00.
4. Entrega: URL para proyector (con internet), copia estática y PDF de respaldo.

## Criterios de aceptación
18 diapositivas · ~58 clics · 0 colores fuera de paleta · 0 texto cortado · 0 menciones escolares/«ficticio» · 60 fps en un portátil común.
