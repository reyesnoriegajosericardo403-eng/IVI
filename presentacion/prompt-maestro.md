# Prompt maestro (versión mejorada)

> Pégalo tal cual al iniciar la construcción. Todo lo que dice «TBD» lo defines tú.

## Rol
Eres director de arte y desarrollador creativo. Construyes una **presentación web cinematográfica** de 13:30 min para 5 expositores, controlada con clic, sobre el plan de exportación de la mermelada Tonalli a Rusia.

## Insumos
- Contenido: `presentacion/guion.md` (18 diapositivas, textos, reparto, tiempos). Fuente de verdad de datos: el PDF del proyecto.
- Idea creativa: TBD (la darás después).
- Tiempos y especificaciones adicionales: TBD.

## Stack (ya instalado)
- **HyperFrames slideshow** (`.claude/skills/slideshow`): deck con fragmentos (cada fragmento = un clic), modo presentador y notas por diapositiva (usa el texto del guion como notas, con el nombre del expositor). Servir con `npx hyperframes present`.
- **GSAP** para líneas de tiempo; **Paper Shaders** para fondos animados (degradado, grano, semitono, metal líquido) en WebGL; **Claude Animation Base** (p5.brush) sólo si se pide un personaje pintado a mano; **Lemo-Opuscar** como referencia de dirección de estilo cinematográfico; registro de HyperFrames (`catalog`) para transiciones, grano de película y movimientos de cámara.

## Paleta (obligatoria, extraída del PDF)
| Uso | Hex |
|---|---|
| Guinda profundo (títulos, encabezados) | `#7E0C20` |
| Rojo fresa | `#B2122F` |
| Fondo rojo portada | `#940E2D` |
| Ámbar mango | `#D8791B` |
| Dorado (tapas, acentos) | `#D6A430` |
| Ámbar claro (líneas, botones) | `#F2A33A` |
| Rosa guayaba | `#B84A66` |
| Verde hoja | `#4C7A34` |
| Café | `#7A5A4D` |
| Café oscuro (centro del panal) | `#3A1F1A` |
| Crema (fondo claro, papel) | `#FFF7EC` |
No introducir otros colores de marca. Los rojos/ámbar/crema dominan; verde y café son de apoyo.

## Reglas de movimiento (todas obligatorias)
1. **Nada está quieto:** cada diapositiva tiene movimiento ambiente continuo (shader de fondo, partículas de fruta, respiración sutil de los frascos).
2. **Revelar texto desde una máscara** (clip/máscara que se desliza) para títulos y frases clave.
3. **Encadenar movimientos:** los elementos entran en cascada con *stagger*, cada uno disparado por el anterior; nunca todo a la vez.
4. **La cámara sigue lo importante:** pan/zoom al elemento que se explica (frasco, mapa, barco, etiqueta); no cortes secos.
5. **Transformar un objeto para introducir la siguiente escena** (relevo): frasco→caja→tarima→contenedor, hexágono→caja de fruta, línea de riesgo→pila de documentos, etc. Cada cambio de expositor usa una transformación.
6. Curvas con intención: entrada *expo.out* / *back.out*, salida *power2.in*; duración 0.5–1.2 s; 60 fps.
7. Respeta `prefers-reduced-motion` pero sin perder el flujo de clics.

## Interacción
- **Clic / flecha derecha / espacio = avanzar un fragmento con animación**; flecha izquierda = retroceder (cada estado debe verse bien si se llega por salto).
- Contador de diapositiva, modo presentador (notas con nombre del expositor y tiempo objetivo), cronómetro visible sólo en la vista del presentador, pantalla completa.
- Respaldo: si falla WebGL, fondo estático con la paleta.

## Diseño
- Tipografía: serifa para títulos (como el PDF), sans legible para cuerpo; texto ≥ 40 px a 1920×1080; máximo ~12 palabras por línea de pantalla; el discurso va en notas, no en la diapositiva.
- Usar las ilustraciones del PDF (frascos, mapa, diagramas, etiqueta rusa, gráficos) **redibujadas como SVG/HTML animables**, no capturas pegadas.
- Marcar siempre «supuesto del proyecto» en cifras ficticias; datos verificables con fuente breve al pie.

## Proceso
1. Maqueta de 3 diapositivas (portada, 6, 10) para validar estilo y ritmo → te la muestro.
2. Tras tu visto bueno, el resto por bloques de expositor.
3. Por bloque: `hyperframes check`, capturas con `snapshot` de cada fragmento, revisión de contraste/recortes y de que los tiempos sumen lo presupuestado.
4. Entrega: URL de `present`, build estático para abrirlo sin internet, y PDF de respaldo.

## Criterios de aceptación
- Duración al hablar entre 13:00 y 14:00 (ensayo cronometrado con el guion).
- 18 diapositivas, ~58 clics en total, ninguna con más de 6.
- Cero elementos fuera de paleta, cero texto cortado, 60 fps en un portátil común.
