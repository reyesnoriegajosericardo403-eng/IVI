# Prompt maestro — InValue · Módulo 3 + ajustes al M2 y M1 (v1)

> Versión mejorada del pedido del autor (2026-12-11): «aplica estos cambios al módulo 2, replica la animación del
> bróker en el módulo 1 y hazme el módulo 3 como un absoluto cine explicativo y fácil de entender».
> Reglas fijas heredadas: `curso-inversion/ESTILO.md`. Todo lo que funcionó en M1 y M2 se conserva.

**ROL.** Director de arte de cine de animación + asesor bursátil que enseña a principiantes absolutos.

---

## Parte A · Ajustes al Módulo 2 (y uno al Módulo 1)

| # | Escena | Qué cambia | Criterio de «listo» |
|---|---|---|---|
| A1 | M2 · Rendimiento | Se vuelve **interactiva**: botones **Tasa (%)** / **Monto ($)** y **Recta** (interés simple) / **Curva** (interés compuesto) sobre una gráfica grande. La fórmula activa se muestra y se resalta con los números del ejemplo; un deslizador de años (1–10) mueve el punto. | El presentador cambia %/$ y recta/curva con un clic sin avanzar la lámina; la gráfica y la fórmula cambian al instante. |
| A2 | M2 · Liquidez y solvencia | Otra explicación, más cotidiana: **«¿Cuánto tardas en convertirlo en efectivo sin malbaratarlo?»** con un cronómetro y una regla de descuento (efectivo = 0 s y 0 %; acción = minutos y ~0 %; oro = días; casa = meses y rebaja). Solvencia = **la mochila de VALU**: lo que tiene contra lo que debe, en una balanza con montos. | Se entiende sin leer: cada activo «corre» hacia la caja y llega más tarde y con menos dinero. |
| A3 | M2 · Mr. Market | Debajo de la cartela, un **ejemplo**: el señor Mercado toca la puerta cada día con un precio distinto por la misma tiendita que vale $100 (eufórico $140, deprimido $70). Tú decides si le vendes, le compras o lo ignoras. | Tres días animados con el ánimo del señor Mercado y la decisión de VALU. |
| A4 | M2 · Apalancamiento | La **tabla = capital**: su largo representa tu dinero ($1,000) y descansa sobre una **gráfica de precio**; al subir/bajar el precio ±10 % la punta sube/baja y tu capital ±10 %. Después la tabla **se alarga** con una parte de **otro color = dinero prestado** ($9,000, 10x): el mismo ±10 % mueve $1,000 → ±100 % de tu dinero. | Dos fases claras (sin y con préstamo), con medidor de tu capital y el mismo movimiento de mercado. |
| A5 | M2 · Portales de noticias | Los dos portales con sus **colores característicos** (solo colores y nombre en texto, sin logotipos): Yahoo Finance en **morado** (≈ #7D2EFF / #6001D2) e Investing.com en **negro con amarillo/ámbar** (≈ #111 / #F7B500). | Se reconocen a la primera, sin copiar logotipos. |
| A6 | M2 · General | Pulido cinematográfico donde haga falta: llegadas con más movimiento de cámara, luz y profundidad. | Ninguna escena se queda «quieta» al llegar. |
| A7 | M1 · ¿Dónde compro las acciones? | Se reemplaza el set de flujo por la **animación del bróker del M2** (cuenta → casa de bolsa → bolsa, boletos que viajan, cruce de órdenes), con el contenido del M1: GBM regulada por CNBV y SHCP, BMV y BIVA, el SIC (Apple, Amazon) y el recorrido hasta Indeval y tu portafolio. | Mismos 5 clics del guion del M1. |
| A8 | M2 · GBM: lo que debes revisar | **Se queda como pendiente**: tomar capturas de pantalla reales de la app de GBM para hacer una réplica fiel. | Anotado en `PENDIENTES-PRESENTACIONES.md`. |

---

## Parte B · Módulo 3 «Instrumentos de inversión»

**MISIÓN.** Convertir «M3 InValue» (53 láminas de Canva) en una película de clic, **muy fácil de entender**, con el
hilo **«La galería del riesgo: del hielo al fuego»**. VALU recorre una galería donde cada instrumento vive en su
vitrina; el **termómetro de riesgo** (cubos de hielo = calma, flamas = riesgo, igual que el PDF) se va calentando de
la deuda del gobierno (hielo) a las criptomonedas (fuego). Mismo público, mismo expositor y mismo uso que M1 y M2.

**INSUMOS.** `M3 InValue.pdf` (orden y diseño: obligatorio respetarlo) y `Modulo_3_Instrumentos_de_Inversion.docx`
(datos con fuentes institucionales: Banxico, SHCP, CNBV, BMV, Bank of England, TreasuryDirect, Vanguard, State Street,
S&P DJI, CME Group, BIS, FMI, World Gold Council, SIFMA).

**REGLA DE ORO DE CLARIDAD.** Cada instrumento responde siempre las mismas 5 preguntas, en el mismo orden y con la
misma señal visual: **① ¿Qué es? ② ¿Cómo funciona? ③ ¿De dónde viene? ④ ¿Qué me da y qué arriesgo? ⑤ Ejemplos.**
Una idea por clic, un ejemplo con pesos cuando aplique, frase de cierre en una línea.

**QUÉ SE HEREDA (sin excepción).** Motor del M2 (escenario 1920×1080, timeline GSAP con paradas reversibles, sets
Three.js, VALU 3D vivo en su capa, notas/presentador/lápiz/foco/menú/calidad), tarjetas Liquid Glass (`ccard`),
títulos en «InValue Titulos», fondos claros en blanco (nunca crema), `topscrim` para que nada se encime con el título,
VALU en la esquina sin tapar textos, HTML único sin red, guion + PDF de estudio, zip + LEEME, artefacto + link.

**PALETA DEL M3.** Navy `#0A2B42` (portada, cierre) · Hielo `#3FA9F5` / `#BFE6FF` (riesgo bajo) · Ámbar `#F2A33A`
(riesgo medio) · Fuego `#E8492F` (riesgo alto) · Dorado `#D9A441` = dinero · Verde `#2E8B57` = ganancia ·
Magenta/rojo = pérdida. Cada capítulo tiñe la escena con su temperatura de riesgo.

**ESCENAS (orden del PDF; láminas entre corchetes).**

| Cap. | Escenas | Metáfora 3D / animación |
|---|---|---|
| 0 | Portada [1] · ¿Qué puedo comprar? [2-3] | VALU en el puf con audífonos y laptop; luego la **galería**: 8 vitrinas que se encienden con su termómetro de riesgo (nota: «riesgo orientativo»). |
| 1 Deuda gubernamental (1/5) | Portada [4] · Cómo funciona [5] · Historia [6] · A favor / a vigilar [7] · Ejemplos CETES, Bonos M, UDIBONOS [8] | Certificado con águila + edificio de gobierno con columnas; VALU entrega **capital** y recibe el **título**; al vencimiento regresa capital + rendimiento. Museo con 1694 Banco de Inglaterra, 1790 Hamilton, 1978 CETES. Balanza a favor / a vigilar. Tres «rieles» de pago: CETES a descuento ($9.92 → $10), Bonos M cupón cada 182 días, UDIBONOS ajustados por inflación. |
| 2 Deuda corporativa (2/5) | Portada [9] · Qué es [10] · Historia [11] · La tasa no cuenta toda la historia [12] · Ejemplos [13] | Certificado de empresa + torre; capas del bono (principal, intereses, vencimiento) «eres acreedor, no accionista»; siglo XX y agencias calificadoras (A, BBB, C); termómetro de impago → rendimiento exigido; escalera grado de inversión → alto rendimiento → convertible → papel comercial. |
| 3 Fondos indexados (2/5) | Portada [14] · ¿Qué es un fondo? [15] · Un índice, muchos movimientos [16] · Mismo país, distintas muestras [17] · Ahora sí [18] · El índice marca las reglas [19] · Historia [20] · Ventajas y desventajas [21] · Ejemplos [22] | Pecera de cristal donde caen aportaciones de varios VALU → cartera; **índice = balanza ponderada** de pilares que suben y bajan (el índice puede subir aunque algunas bajen); 6 índices (S&P 500, Dow Jones, Russell 2000, Nasdaq, DAX, S&P/BMV IPC); canasta con S&P 500 · IPC · FTSE; 1976 Bogle y el Vanguard 500. |
| 4 ETF (2-3/5, depende del contenido) | Portada [23] · Una cartera que cotiza [24] · Origen de SPY [25] · Ventajas y límites [26] · Mismo formato, exposiciones distintas [27] · ¿Cómo distinguirlos? [28] | Canasta de cristal sobre la bolsa con boletos SPY · QQQ · EEM · VNQ; la canasta se vuelve **un solo boleto** que se compra y vende todo el día (reloj vivo); 1987 → 1993 SPY; fondo tradicional (precio al cierre) contra ETF (precio durante el día). |
| 5 FIBRAS (3/5) | Portada [29] · Del inmueble al certificado [30] · El problema que resolvían [31] · Acceso con riesgos [32] · ¿Qué negocio hay detrás? [33] | Mini ciudad (naves, oficinas, locales, hotel) cobrando **rentas** que bajan como monedas a un **fideicomiso** y salen como **CBFI** a VALU; ≥ 95 % del resultado fiscal se distribuye; REITs 1960 → FUNO 2011; FUNO diversificada · Fibra Prologis industrial · FibraHotel. |
| 6 Acciones individuales (4/5) | Portada [34] · Una parte de la empresa [35] · VOC 1602 [36] · Cada ventaja tiene contraparte [37] | Edificio-pastel con una rebanada dorada (la acción); derechos económicos (dividendos) y corporativos (voto); la VOC como recuerdo del M1; diagrama «mariposa»: selección, concentración, costos y liquidez con su contraparte. |
| 7 Commodities (3/5) | Portada [38] · La lógica de una materia prima [39] · De la cosecha al contrato [40] · Lo que aportan y no garantizan [41] · Tres familias [42] | Barril, lingotes, maíz, café; dos productores con trigo del **mismo estándar** → precio por oferta y demanda; VALU agricultor y VALU chef pactan precio (1848 CBOT Chicago, 1865 futuros); metales · energéticos · agrícolas en tres plataformas. |
| 8 Forex (3/5) | Portada [43] · Par de divisas [44] · Historia [45] · Ventajas y riesgos [46] · En la práctica [47] | Monedas € $ £ ¥ gigantes; balanza EUR/USD (moneda base / cotizada); 1944 Bretton Woods → 1971 fin del dólar-oro → 1973 tipos flotantes; importadora mexicana que necesita dólares, fija el tipo de cambio y paga al barco del proveedor. |
| 9 Criptomonedas (5/5) | Portada [48] · Qué son [49] · Historia y evolución [50] · Ventajas y desventajas [51] · Ejemplos de uso [52] | Cadena de bloques de cristal que se enlazan y validan; moneda dorada; línea de tiempo 1980-90 → 2008 whitepaper → 2009 red → altcoins → 2020+; balanza con descentralización/accesibilidad/rapidez vs volatilidad/seguridad/regulación. |
| Cierre | El espectro completo (síntesis) · Fuentes · FIN [53] | La galería completa del hielo al fuego con los 9 instrumentos; recordatorio: ningún instrumento es «mejor», depende de tu perfil y horizonte; VALU en el puf de noche. |

**VALU (vestuario por tema).** Audífonos + sudadera (portada y cierre), saco (deuda y acciones), casco (productor de
materias primas), canasta (fondos y ETF), lupa (revisar la cartera y el negocio detrás). Se usa el vestuario que ya
existe en el modelo; lo nuevo (sombrero, gorro de chef) sólo si cabe sin romper la silueta de VALU.

**MOVIMIENTO.** Cada portada de instrumento es un «momento héroe»: la cámara vuela hacia su vitrina, el objeto gira,
el termómetro se llena (cubos → flamas) con sonido. Una acción protagonista por clic. Cartelas por máscara.

**ENTREGA.** HTML único offline · PDF de guion y estudio · zip + LEEME · artefacto publicado · link en
`curso-inversion/LINKS-PRESENTACIONES.md` · pendientes en `PENDIENTES-PRESENTACIONES.md` · commit/push a la rama.

**ACEPTACIÓN.** Las 53 láminas presentes y en orden (tabla en `guion.md`); paradas == pasos; atrás correcto;
0 errores de consola; 0 peticiones de red; texto ≥ 22 px; nada encimado con el título ni con VALU; lista de datos a
revisar.

### Decisiones tomadas sin preguntar (se pueden cambiar)
- La **deuda corporativa** va como capítulo 2 (orden del PDF), aunque el documento la trata como «novena familia».
- Niveles del termómetro: los que marca el PDF donde los muestra (commodities 3/5, forex 3/5, cripto 5/5); en el
  resto, los del cuadro de síntesis del documento (deuda gubernamental 1/5, corporativa 2/5, indexados 2/5,
  ETF 2/5 «depende de su contenido», FIBRAS 3/5, acciones 4/5). Siempre con la nota «riesgo orientativo».
- Nombres reales (Vanguard, SPY, FUNO, Fibra Prologis, FibraHotel, S&P 500…) sólo en texto: sin logotipos.
- La lámina 36 (VOC) se resume en una escena: el viaje completo ya se vio en el M1.
- Se agrega una escena final de **síntesis** (cuadro del documento) antes del FIN.
