# Prompt maestro · InValue · Módulo 6 · Portafolio de inversión

> Versión mejorada del pedido del autor (2026-12-16). Fuente: «Módulo 6 · Portafolio de Inversión · Investigación ampliada»
> (segunda edición, julio de 2026). Reglas fijas de estilo: `curso-inversion/ESTILO.md`.

## Pedido original (resumen fiel)

- Presentación cinematográfica del Módulo 6, que es corto: **estructurar cada tema** y darle una explicación más extensa.
- Cada tema en **3 partes, o 4 si hace falta**, bien organizado.
- **Respetar el orden** en que el autor acomodó los temas en el documento.
- Diseño: «sorpréndeme como diseñador profesional», con todas las instrucciones de diseño que ya existen y **sin repetir errores**.
- El contenido que se agregue debe salir de **fuentes oficiales y corroborables** (CFA Institute y similares). **Nada de
  Wikipedia ni enciclopedias**.
- La dinámica de la clase no está definida: queda como pendiente, con el cuadrito de participaciones listo.

## Prompt mejorado

Crea la presentación cinematográfica en 3D del Módulo 6 «Portafolio de inversión» del curso InValue. Cuéntala como
**una travesía en velero**: el portafolio es el barco, la meta es el puerto, el perfil es el barco y el estómago de su
capitán, la estrategia es la ruta y el rebalanceo es el timón que corrige la deriva. La metáfora debe ayudar, no
distraer: cada escena dice primero la idea en lenguaje llano, luego el dato o la ecuación, y al final el ejemplo con
números.

1. **Orden del autor intacto.** Tres bloques y nueve temas, en el orden del documento:
   - Bloque I · Planear la travesía (Sección 1): metas, perfil, datos del portafolio, datos de un portafolio profesional.
   - Bloque II · Elegir el rumbo (Sección 2): pasiva contra activa, diversificación, asset allocation, DCA.
   - Bloque III · Mantener el rumbo (Sección 3): rebalanceo.
   - Dentro de cada tema, los apartados también van en el orden del documento (p. ej., DCA: concepto → importancia →
     momentos de aplicación → ejemplo).
2. **Cada tema en 3 o 4 partes** (ver estructura abajo), con una tira «Parte n de N» en el encabezado para que el grupo
   sepa dónde va. Portada de capítulo con bandera de señales marítimas.
3. **Contenido ampliado sólo con fuentes oficiales o académicas verificables**: CFA Institute (curriculum, *Financial
   Analysts Journal*, GIPS), S&P Dow Jones Indices (SPIVA), DALBAR, Vanguard Research, CONDUSEF, CNBV, CONSAR,
   Banco de México, Nobelprize.org y artículos originales en revistas arbitradas (*Journal of Finance*, *Journal of
   Business*, *JFQA*, *Econometrica*). Se quitan las referencias de enciclopedia (Britannica) y de blogs de bancos.
4. **Verificar cada cifra** del documento contra su fuente; lo que no cuadre se corrige en la presentación y se anota
   en «Datos para revisar» del guion.
5. **Matemática visible**: cada fórmula (aportación para una meta, peso, rendimiento total, volatilidad, Sharpe,
   varianza de dos activos, beta de cartera, costo promedio del DCA) se arma pieza por pieza y termina en un ejemplo.
6. **Simuladores** (palancas abajo a la izquierda, números arriba, escena que responde): calculadora de la meta,
   Sharpe, correlación, asignación por perfil, beta de la cartera, DCA y deriva/rebalanceo. Modelos ilustrativos,
   anotados como tales.
7. **Diseño** (dirección de arte nueva, dentro de ESTILO.md): ver abajo. Capítulos alternos día/noche; títulos redondos;
   cartelas Liquid Glass; cámara que empuja y sigue al barco; VALU de capitán.
8. **QA sin repetir errores**: clases nuevas con prefijo `m6-` (ninguna choca con el CSS heredado), tarjetas `ccard`
   ajustadas con `.card.cc.<clase>`, `text-anchor` en línea dentro de SVG, ninguna etiqueta 3D detrás de una
   cartela, ningún texto que se salga de su caja, vidrio legible en escenas de día, capturas de todas las paradas,
   prueba de simuladores, de «animación que cruza una parada» y del HTML único sin red.
9. **Entrega**: HTML único sin internet, guion del presentador + material de estudio en PDF, guion.md, LEEME, zip,
   artefacto publicado, links y pendientes actualizados.

## Dirección de arte · «La travesía del portafolio»

- **Idea**: carta náutica azul + velero en un mar 3D vivo. Cada tema es un puerto de la ruta; la cámara viaja por la
  carta y se acerca al puerto del capítulo (regla de mapas: azules, cámara que sigue el lugar).
- **Paleta**: azul tinta (#0A2540), azul carta (#1F5F95), turquesa VALU (#1695A8), blanco vela (#F7F4EC), latón
  (#C9A227) y los colores de las banderas de señales (rojo #D7263D, amarillo #F4C430, azul #1E4FA0).
- **Banderas de señales marítimas** (Código Internacional de Señales, dominio público) como sistema de capítulos: cada
  capítulo tiene su bandera (A, B, C… I) ondeando en la portada y su color en el Índice y la barra de avance.
- **Mar**: olas que crecen con la volatilidad, el barco se escora según cuánta vela (renta variable) lleva frente a su
  lastre (renta fija), faro en el puerto de la meta, flota de regata para activa contra pasiva, noche con luna y faro.
- **Cabina de navegación** (escenas de datos): mesa de cartas con bitácora, compás de latón e instrumentos.
- **VALU** con gorra de capitán (blanca, visera azul marino, ancla de latón). Forma definitiva (no la panza de huevo
  del M5 · Parte 3).
- **Tipografía**: títulos InValue Titulos; texto Open Sans; entradas de bitácora en Fraunces cursiva.

## Estructura (9 temas, 3–4 partes cada uno)

| # | Tema (orden del documento) | Partes |
|---|---|---|
| 0 | Apertura | Portada · Un portafolio traduce metas en decisiones · Hoy vemos (selector) · La ruta de la travesía |
| 1 | ¿Qué quiero lograr con mis inversiones? | 1 La meta es el destino · 2 Las tres coordenadas: monto, fecha y aportación (+ simulador) · 3 Corto, mediano y largo plazo · 4 Varias metas a la vez |
| 2 | Definir mi perfil de inversionista | 1 Qué es y de qué se construye · 2 Capacidad y tolerancia · 3 Los tres perfiles y por qué importan · 4 El perfil cambia |
| 3 | ¿Qué datos debe llevar un portafolio? | 1 La bitácora mínima · 2 Peso y clase de activo · 3 Costo base y valor de mercado |
| 4 | Datos de un portafolio profesional | 1 Rendimiento total · 2 Volatilidad · 3 Índice de Sharpe (+ simulador) · 4 Pesos, comisiones y medir con honestidad (GIPS) |
| 5 | Inversión pasiva vs. activa | 1 Dos formas de navegar · 2 La evidencia del SPIVA · 3 La brecha del comportamiento (DALBAR) · 4 ¿Qué hago con esto? |
| 6 | Diversificación | 1 Concepto: Markowitz y la correlación (+ simulador) · 2 Tipos de diversificación · 3 Errores comunes · 4 Recomendaciones por perfil |
| 7 | Asset allocation | 1 Concepto · 2 La decisión que más pesa (Brinson; Ibbotson y Kaplan) · 3 Asignación por perfil (+ simulador) · 4 Beta por sector (+ simulador) |
| 8 | DCA | 1 Concepto y fórmula · 2 Importancia · 3 Momentos de aplicación · 4 Ejemplo (+ simulador) |
| 9 | Rebalanceo de portafolio | 1 Concepto y justificación (+ simulador de deriva) · 2 Métodos · 3 Evidencia · 4 Costos y recomendación práctica |
| 10 | Cierre | Conclusión: metas → estrategia → mantenimiento · Bitácora del capitán · Referencias · Fin |

Temas complementarios (apagados de inicio, se encienden en el selector o el Índice): rendimiento ponderado por
tiempo contra ponderado por dinero (GIPS) · la aritmética de la gestión activa (Sharpe, 1991) · la correlación en
crisis · las Siefores generacionales (CONSAR).

## Cifras verificadas y correcciones al documento

- **SPIVA EE. UU., cierre de 2025** (S&P DJI, marzo de 2026): 79 % de los fondos activos de gran capitalización
  quedaron por debajo del S&P 500 en 2025 (65 % en 2024). A 15 años ≈ 90 % y a 20 años ≈ 93 %. **El gráfico 2 del
  documento pone 65 % a 10 años**: ese 65 % es la cifra de 2024 a un año; a 10 años la cifra es mucho más alta
  (≈ 85 %, confirmar decimal en el reporte). También pone 88 % a 15 años; el reporte da ≈ 90 %.
- **SPIVA América Latina, cierre de 2025**: 75.6 % de los fondos de renta variable mexicana quedaron por debajo del
  S&P/BMV IRT, que subió 35.2 % en 2025 (dato nuevo, de México).
- **DALBAR QAIB**: 2022 −21.17 % contra −18.11 %; 2023 20.79 % contra 26.29 %; 2024 16.54 % contra 25.02 % (848 pb);
  2025 17.16 % contra 17.88 % (72 pb, la tercera brecha más chica desde 1985). Coincide con el gráfico 5.
- **Brinson, Hood y Beebower (1986)**: 91 planes de pensiones, 1974–1983; la política explicó en promedio 93.6 % de la
  **variación en el tiempo** del rendimiento de cada plan. **El documento dice que explica la variación entre fondos**:
  eso lo respondió Ibbotson y Kaplan (2000, *FAJ*): ≈ 90 % en el tiempo, ≈ 40 % entre fondos, ≈ 100 % del nivel.
- **Ley de inversión prudente**: la *Uniform Prudent Investor Act* es de **1994**; el *Restatement (Third) of Trusts:
  Prudent Investor Rule* es de 1992. El documento dice «revisión de 1992 de la UPIA».
- **Vanguard · suma total contra promedio de costo**: la suma total ganó ≈ 68 % de las veces (Vanguard, 2023; antes
  «dos de cada tres», 2012). El rango 62–74 % del documento no se encontró en la fuente.
- **Vanguard · deriva**: el ejemplo verificable es una cartera 60/40 sin rebalancear desde fines de 1989 que llegó a
  ≈ 80 % en acciones a fines de 2021 (Vanguard, 2022). El caso «60/40 de 2020 → 72/28 en 2021» del documento no se
  encontró en el artículo: se usa como ilustración propia y se anota.
- **Vanguard (2024) · 200/175**: beneficio esperado de 15 a 22 pb al año en la etapa de acumulación y desviación
  máxima ≈ 2 %. El documento dice 5–21 pb.
- **Daryanani (2008)**: bandas relativas de 20 % revisadas con frecuencia; el beneficio del rebalanceo «más que se
  duplica» frente al anual. El «+0.4 pp» del documento no se pudo confirmar: se dice sin la cifra.
- **Vanguard (2010; 2022)**: no hay una frecuencia óptima; ni muy frecuente (mensual o trimestral) ni muy espaciada
  (cada dos años). Revisión anual o semestral con umbral de 5 puntos es la práctica que se sugiere.
- **Statman (1987, *JFQA*)**: una cartera de acciones elegidas al azar necesita al menos 30–40 acciones para estar bien
  diversificada (dato agregado).
- Ejemplo del DCA verificado: 84.23 unidades, costo promedio $94.97 ≈ $95.00 contra precio promedio $96.25.
