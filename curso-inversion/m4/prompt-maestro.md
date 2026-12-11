# Prompt maestro — InValue · Rediseño «cine» del M3 + dinámicas en vivo (M1–M4) + Módulo 4 + pendientes del M1 (v1)

> Versión mejorada del pedido del autor (2026-12-11): «el M3 se siente poco cinematográfico y monótono; no se distingue
> el paso entre un instrumento y otro (solo cripto, por su fondo oscuro). Alterna fondo blanco y fondo oscuro, dale
> movimiento, dinamismo y más detalle. Integra las dinámicas planeadas para cada clase (por ejemplo, una ruleta para
> escoger quién lee). Hazme el Módulo 4 de finanzas como historias y escenas con VALUs, y al final de esas escenas los
> ejemplos y ejercicios con números. Ejecuta los pendientes del M1».
> Reglas fijas heredadas: `curso-inversion/ESTILO.md`. Todo lo que ya funciona en M1, M2 y M3 se conserva.

**ROL.** Director de fotografía y de animación (cine) + diseñador de experiencias de clase + contador que explica
finanzas a principiantes como si contara una película.

**INSUMOS.** `Modulo_4_Finanzas_para_Inversores_Ampliado.docx` (contenido del M4, con fuentes CINIF NIF A-3/B-2/B-3/B-6,
IFRS IAS 1/IAS 7 y Damodaran) · `Dinamica(s)_de_Modulo_1..4_Dinamicas.docx` (guía del instructor) ·
`curso-inversion/PENDIENTES-PRESENTACIONES.md` (pendientes del M1) · motores de M1, M2 y M3 en `curso-inversion/mN/deck`.

---

## Parte A · Módulo 3 en clave de cine

**Problema.** Todas las vitrinas comparten fondo claro, misma luz y misma cámara; el cambio de instrumento no se siente.

**Regla 1 · Capítulos alternos día / noche** (el último, cripto, ya es noche):

| Cap. | Instrumento | Ambiente | Paleta de fondo | Detalle cinematográfico propio |
|---|---|---|---|---|
| 1 | Deuda gubernamental | **Noche** azul medianoche | `#06152A → #0F3A66`, acento hielo `#7FD0FF` | escarcha que cae, luz fría de luna, columnas iluminadas desde abajo |
| 2 | Deuda corporativa | Día blanco | blanco / hielo | polvo dorado a contraluz |
| 3 | Fondos indexados | **Noche** verde azulado | `#04161A → #0E4A4F`, acento turquesa `#3FE0C5` | burbujas que suben (la pecera), reflejos de agua |
| 4 | ETF | Día blanco | blanco / menta | destellos al cruzar boletos |
| 5 | FIBRAS | **Noche** de ciudad | `#0C0A1E → #2A1E4A`, acento dorado `#FFC86B` | ventanas encendidas, luciérnagas/bokeh cálido |
| 6 | Acciones | Día blanco | blanco / arena | confeti de rebanadas al repartir |
| 7 | Commodities | **Noche** ámbar | `#150B04 → #4A2A0E`, acento `#FFB255` | brasas y polvo de grano en el aire |
| 8 | Forex | Día blanco | blanco / mar | gaviotas/brisa, monedas brillando |
| 9 | Criptomonedas | **Noche** morada (ya existe) | la actual | chispas digitales |

- En capítulos de noche **todo el set se vuelve nocturno** (piso y muros oscuros y brillantes, niebla oscura, luz de
  contorno con el acento del capítulo, luz principal cálida o fría), las cartelas pasan a **cristal oscuro**
  (`glass-dark`) y las etiquetas 3D a cristal oscuro con texto blanco. Portada, museo de historia, balanza y escenas
  de ejemplo del capítulo heredan el mismo ambiente.
- La portada del M3, el mapa «¿Qué puedo comprar?» y la síntesis siguen como están (navy / día).

**Regla 2 · Capa de cine** (para todas las escenas del M3 y, desde ahora, de cualquier módulo):
1. **Portadas de capítulo como secuencia de título**: barras de cinemascope que entran, número de capítulo gigante
   con tipografía cinética, barrido de luz sobre el título, cámara que vuela (dolly + órbita) y partículas del ambiente.
2. **Partículas por ambiente** (lienzo 2D ligero, sin red): escarcha, polvo dorado, burbujas, bokeh, brasas,
   chispas. Se encienden y apagan con la línea de tiempo (reversibles).
3. **Cámara que respira**: además del vaivén actual, cada parada tiene un empuje lento hacia lo importante.
4. **Viñeta y grano suave** en escenas de noche; destello de transición entre capítulos (cortinilla del color
   del capítulo con barrido).
5. **Más detalle** en los sets: conos de luz en las vitrinas de noche, charcos de luz en el piso, objetos que flotan.

**Aceptación.** Al pasar de un instrumento al siguiente el cambio se nota sin leer (día ↔ noche, color y partículas);
ninguna escena llega «quieta»; texto legible en las dos versiones (≥ 22 px, contraste AA); 0 errores de consola;
paradas == pasos. Se agrega un pendiente en el M3: **«Revisar el rediseño y pedir correcciones»**.

---

## Parte B · Dinámicas en vivo dentro de las presentaciones (M1–M4)

**Kit compartido** `curso-inversion/shared/dinamicas.js` (se empaqueta dentro de cada HTML, funciona sin red):

| Herramienta | Tecla | Qué hace |
|---|---|---|
| **Ruleta de alumnos** | **R** | Rueda con los nombres del grupo; gira con sonido y frena con suspenso; opción «quitar al elegido» para que no repita. Lista editable (pegar nombres, uno por renglón), guardada en el navegador por grupo. |
| **Marcador de participaciones** | **M** | Suma por alumno: $ y puntos ($15 = 2 puntos por defecto; cada dinámica trae su valor), total contra el presupuesto de la clase. Se guarda por módulo; se puede deshacer y reiniciar. |
| **Temporizador** | **T** | Cuenta regresiva grande (2, 5, 10, 15 min o libre) con aviso al final. |
| **Tarjetas de dinámica** | — | Escenas propias con objetivo, duración, participantes y recompensa, y botones: «Girar ruleta», «Iniciar ⏱», «+$ a quien participó». |
| **Preguntas con respuesta oculta** | — | Pregunta → clic en «Ver respuesta»; botón de premio que suma al marcador. |
| **Ruleta de casos** | — | Gira entre casos (personas ficticias o imprevistos) y muestra la tarjeta del caso elegido. |

Ningún botón avanza la presentación (son elementos «hot»). Todo funciona con mouse, teclado o toque en el iPad.

**Dónde va cada dinámica**

| Módulo | Dinámica (guía del instructor) | En la presentación |
|---|---|---|
| M1 | Icebreaker «Foto: mi gasto más culposo» (3 al azar, sin recompensa) | Escena nueva después del mapa de la clase, con ruleta y temporizador de 15 min. |
| M1 | «Apertura en vivo de cuenta de inversión» (demostración GBM) | Tarjeta «En vivo» en el capítulo de GBM: qué observar (identidad, seguridad, datos bancarios) + temporizador. |
| M1 | «¿Dónde puedo invertir legalmente?» (SHCP y CNBV) | Escena nueva después de «¿Cómo sé que una casa de bolsa es segura?»: dónde verificar, paso a paso. |
| M1 | «Explicación del sistema de participaciones» (cierre) | Escena de cierre: desde el M2, $15 = 2 puntos; se muestra el marcador. |
| M2 | «La reflexión del día» | Escena después de la portada con la frase editable por el instructor. |
| M2 | «Lectura activa con relevo» (del concepto 5 en adelante, $15 = 2 pts) | Escena «Ahora leen ustedes» + botón flotante **«¿Quién sigue?»** (ruleta) y **«+$15»** en los conceptos 5 a 10. |
| M2 | «Kahoot de los 12 conceptos» · «Descubre tu perfil» · «Exploración guiada de la plataforma» · videos posteriores | Tarjetas de dinámica en su lugar (después de los conceptos, después del Kahoot, en el capítulo de GBM y antes del FIN). |
| M3 | Icebreaker «Preguntas de campeón» (3 fáciles × $10 + 3 difíciles × $20 sobre el M2) | Escena después del mapa, con las 6 preguntas, respuesta oculta, ruleta y marcador. |
| M3 | «Asesor por un día» (parejas, 9 personas ficticias, $15 por presentador, máx. $90) | Escena después de la síntesis: ruleta de casos con 9 tarjetas (3 conservadoras, 3 moderadas, 3 de mayor tolerancia), temporizadores de 2 y 5 min. |
| M3 | «Mi radiografía financiera» (tarea para el M4) | Escena antes del FIN con el formato de presupuesto semanal y balance personal. |
| M4 | «Mi peor error financiero» (4 al azar, $10 c/u) | Escena después de la portada. |
| M4 | «Mis finanzas como si fueran una empresa» + casos hipotéticos | Capítulo propio: tu película (ingresos − gastos), tu foto (tienes − debes), tu cámara de cartera; **calculadora en vivo** y **ruleta de imprevistos** (7 casos de la guía) que muestra qué se mueve en cada estado. |
| M4 | «Conoce el perfil financiero de tus padres» (tarea) | Escena antes del FIN. |

Presupuestos de la guía: M1 $0 · M2 hasta 12 × $15 · M3 $180 · M4 $40 + actividad principal.

---

## Parte C · Módulo 4 «Finanzas para inversores: la película de La Espiga»

**MISIÓN.** Que los estados financieros **no se vean como finanzas sino como una película**. Hilo: la panadería
ficticia **La Espiga**, atendida por VALUs. Tres «cámaras» graban el mismo negocio:

- 🎞 **La película** = Estado de Resultados: lo que pasó **durante** el año (cómo las ventas se convierten en utilidad).
- 📷 **La foto** = Balance General: lo que la panadería **tiene, debe y es de sus dueños** en una fecha.
- 📹 **La cámara de la caja** = Flujo de Efectivo: solo el dinero que **de verdad** entró y salió.

**REGLA DE ORO.** En cada capítulo: **primero escenas** (VALUs haciendo cosas, sin números), **después «Ahora con
números»** (tablas de La Espiga construidas renglón por renglón, con contadores) y al final del módulo **el
ejercicio** (Taquería El Buen Sazón). Una idea por clic; cada término nuevo aparece pegado a lo que VALU está haciendo.

| Estado / término | Escena con VALUs |
|---|---|
| Ventas netas | VALUs vendedores en el mostrador; clientes que pagan; una cafetería que pide 200 conchas y paga en 30 días. |
| Costo de ventas | VALU panadero con harina, huevo, mantequilla y el horno: lo que cuesta hacer lo que se vendió. |
| Utilidad bruta | De la hogaza de ventas se va la rebanada del costo; lo que queda. |
| Gastos de operación | VALU repartidor en la camioneta (transporte), VALU de marketing con carteles y redes, VALU administrador con papeles, renta y luz del local. |
| Utilidad de operación (EBIT) | Lo que deja el negocio en sí, antes del banco y del gobierno. |
| Intereses · impuestos | El banco cobra los intereses del préstamo del horno; el gobierno cobra 30 %. |
| Utilidad neta | Lo que de verdad queda para los dueños. |
| Depreciación (D&A) | El horno y la camioneta se desgastan un poco cada año: es un gasto que no sale de la caja. |
| Activos | La cámara de fotos recorre: caja, el pagaré de la cafetería, harina y pan en anaquel, horno, camioneta y local. |
| Pasivos | La factura del proveedor de harina, la parte del préstamo que se paga este año y el préstamo largo. |
| Capital contable | Lo que pusieron los socios + las utilidades que se quedaron en la panadería. |
| Capital de trabajo · liquidez | El colchón del día a día; una panadería puede ganar mucho y quedarse sin efectivo. |
| Flujo de efectivo | Una caja registradora con tres tuberías: operación, inversión (horno nuevo) y financiamiento (préstamo). |

**ESCENAS.**

| Cap. | Ambiente | Escenas |
|---|---|---|
| 0 Apertura | navy | Portada · Dinámica «Mi peor error financiero» · ¿Por qué un inversionista lee finanzas? (M5 cara/barata, M6 portafolio; NIF del CINIF e IFRS del IASB) · Conoce La Espiga y sus tres cámaras · El reparto: 6 palabras clave |
| 1 Mis finanzas como empresa | día | Portada de la dinámica (fin de semana / entre semana) · Tu semana es una película · Tu foto de hoy · Tu cartera bajo la cámara · Ruleta de imprevistos |
| 2 La película (Estado de Resultados) | noche de cine | Portada (proyector, claqueta) · Ventas · Costo de ventas y utilidad bruta · Gastos de operación y EBIT · Intereses, impuestos y utilidad neta · La cascada completa · **Con números**: tabla Año 1 vs Año 2 · Análisis vertical (Gráfico 1) · Análisis horizontal (Gráfico 2) · Márgenes · EBITDA y su advertencia |
| 3 La foto (Balance General) | día con flash | Portada (cámara, polaroid) · Lo que tiene · Lo que debe · Lo que es de los dueños · La ecuación que nunca se rompe · Liquidez y capital de trabajo · **Con números**: balance de La Espiga · capital contable, capital de trabajo y razón circulante |
| 4 La cámara de la caja (Flujo de efectivo) | noche de cámara de seguridad | Portada (REC) · Ganar no es tener efectivo · Tres tuberías · De la utilidad al efectivo · **Con números**: flujo de La Espiga |
| 5 Todo está conectado | día | Tres vistas de la misma historia · El viaje de la utilidad (143,500 → utilidades retenidas, → primera línea del flujo; cambios del balance → ajustes; 158,500 = efectivo del balance: «el cuadre») |
| 6 Tu turno | noche | Taquería El Buen Sazón: datos · Preguntas 1-2 · 3-4 · 5-6 · 7, con respuesta oculta, ruleta y temporizador |
| Cierre | navy | Las 6 palabras clave en una línea · Tarea: el perfil financiero de tus padres · Referencias · FIN |

**Cifras (verificadas: todo cuadra).** La Espiga Año 1 → Año 2: ventas 1,000,000 → 1,200,000; costo 600,000 → 690,000;
UB 400,000 → 510,000; gastos de operación 250,000 → 280,000; EBIT 150,000 → 230,000; D&A 40,000 → 45,000;
intereses 20,000 → 25,000; UAI 130,000 → 205,000; impuestos 39,000 → 61,500; UN 91,000 → 143,500; EBITDA
190,000 → 275,000. Balance: AC 300,000 → 428,500; PPE 500,000 → 560,000; activo 800,000 → 988,500; PC 120,000 → 145,000;
deuda LP 200,000 → 220,000; pasivo 320,000 → 365,000; capital 480,000 → 623,500. Flujo Año 2: operación 158,500;
inversión −105,000; financiamiento +25,000; neto +78,500; efectivo 80,000 → 158,500. Taquería: UB 200,000;
UO 80,000; UN 49,000; MB 40 %; MN 9.8 %; EBITDA 100,000; CT 150,000; CC 300,000.

**VALU.** Gorro y mandil de panadero en La Espiga; casco de repartidor; lupa para el análisis; sudadera y audífonos
en portada y cierre. Los VALUs trabajadores son figuras 3D dentro del set (misma silueta, colores de uniforme).

**Aceptación.** Igual que M3 (HTML único sin red, paradas == pasos, atrás correcto, 0 errores, texto ≥ 22 px, nada
encimado con el título ni con VALU) + cada estado se entiende primero sin números + el cuadre final se ve.

---

## Parte D · Pendientes del Módulo 1

1. Fondo **blanco** en todo el capítulo «Historia y datos» (adiós crema).
2. **Especias** en el viaje VOC: canela, clavo, nuez moscada y pimienta; costales, barriles y cajas en el puerto; el
   barco regresa cargado.
3. **Sicomoro 1792** más cinematográfico: Wall Street de época (casas de ladrillo federal, calle empedrada, faroles,
   carretas, sombreros de copa), mejor cámara y ritmo.
4. **Pines rojos** grandes con contorno y sombra en el mapa de México.
5. **Cerrar el círculo de la IPO**: mapa de México con muchas sucursales de «VALU tacos».
6. **«¿Cuánto es una ganancia alta?»** antes de «Ganancias muy altas»: compárala con la tasa de CETES.

---

## Entrega

HTML únicos offline (M1, M2, M3, M4) · guiones PDF · zip + LEEME · artefactos republicados (M1, M2, M3) y nuevo (M4) ·
`LINKS-PRESENTACIONES.md` · `PENDIENTES-PRESENTACIONES.md` (resueltos con fecha + pendiente de revisión del M3) ·
`docs/memoria-proyecto/06-pendientes.md` · explorador · commit/push a la rama.

### Decisiones tomadas sin preguntar (se pueden cambiar)
- Las 6 palabras clave se presentan como «reparto» al inicio y cada una se explica **dentro** de su escena (márgenes,
  vertical/horizontal y EBITDA en la película; capital contable, capital de trabajo y liquidez en la foto).
- La dinámica «Mis finanzas como empresa» va **antes** de la teoría de La Espiga, como pide la guía («usar situaciones
  personales antes de trasladar el razonamiento a las empresas»). Cada bloque «Con números» trae un botón **«Saltar
  números»** para los grupos entre semana, que según la guía no ven el caso de La Espiga.
- El documento dice «cifras en miles de pesos», pero las cantidades se leen como pesos (una panadería de
  1,200,000 de ventas al año). Se presentan **en pesos** y queda como dato a confirmar.
- La guía del M2 habla de «12 conceptos»; la presentación tiene 10. La ruleta de relevo va del concepto 5 al 10.
- Las preguntas de campeón (M3) y las 9 personas de «Asesor por un día» las redacto yo a partir del M2 y del M3;
  quedan editables en `content.js` y como pendiente de revisión.
- Las ligas oficiales de la SHCP y la CNBV no se incluyen (no se pudieron verificar desde aquí): la escena dice dónde
  buscar; queda pendiente pegar las ligas exactas.
