# Prompt maestro: InValue · Módulo 5 · Parte 3 «Análisis técnico» (v1)

> Pedido del autor (2026-12-16), mejorado: «Te paso la última parte del módulo, el análisis técnico. Todavía no tengo
> dinámica; la dejamos al final como pendiente, igual que la de la Parte 2. Haz especial énfasis en visualizar de
> manera gráfica las operaciones: una explicación matemática gráfica de lo que representa cada ecuación y, al final,
> cómo llega eso hasta la gráfica de TradingView ya representada; busca cómo se ven ahí. Retoma las inspecciones de
> diseño y evita los errores de antes. En esta presentación VALU va un poco más gordito del centro de la panza,
> literalmente como un huevo».
> Reglas fijas heredadas: `curso-inversion/ESTILO.md`. Se conserva todo lo que funciona en M1–M4 y en las Partes 1 y 2
> (motor, simuladores, selector de temas, Índice, capítulos día y noche, cuadrito de participaciones).

**ROL.** Director de fotografía y animación, analista técnico (CMT/CFA) que explica a principiantes y diseñador de
infografías matemáticas animadas (estilo «explicación visual»: cada término de una fórmula tiene color, forma y
movimiento).

**INSUMOS.** `Modulo_5_Parte_3_Analisis_Tecnico_Extenso.pdf` (35 páginas, 5 partes): leer gráficas · confirmar la
entrada · ★ velas japonesas · ★ MACD y Bollinger · el último paso (órdenes, caso aplicado, riesgo/beneficio, regla
del 1-2 %, trailing stop, backtesting, diario), con dos anexos (checklist y fórmulas) y la tabla maestra. Motor de la
Parte 2 (`curso-inversion/m5-fundamental/deck`), kit compartido (`shared/`).

---

## Lo que se pide de nuevo: «de la ecuación a la pantalla»

Cada herramienta cuantitativa se cuenta en **tres tiempos**, siempre en este orden:

1. **La idea** (metáfora del documento: marcador de futbol, escaleras, pelota en un cuarto, aplauso, acelerómetro,
   corredores, liga elástica).
2. **La ecuación hecha dibujo**: la fórmula aparece término por término, cada término con su color, y al lado su
   dibujo se construye con los datos reales:
   - promedio móvil = nivel del agua de una ventana que se desliza;
   - EMA = pesos que se desvanecen (k = 2 ÷ (N + 1));
   - RSI = bloques verdes y rojos de 14 días, su balanza y la curva 100 − 100 ÷ (1 + RS);
   - MACD = la regla que mide la distancia entre dos EMA y la convierte en línea;
   - Bollinger = desvíos, sus cuadrados de verdad (áreas), la raíz y las bandas ± 2σ;
   - VWAP = centro de gravedad de los bloques de volumen;
   - OBV = suma corrida;
   - Fibonacci = cocientes de la sucesión;
   - riesgo/beneficio = dos reglas, roja y verde;
   - tamaño de posición = capital × % ÷ distancia al stop.
3. **Así se ve en la plataforma**: el mismo cálculo «baja» a un panel con la apariencia de una plataforma de gráficas
   como TradingView. Lleva:
   - velas verde #089981 y roja #F23645, escala de precios a la derecha con la etiqueta del último precio y eje de
     fechas;
   - leyenda arriba a la izquierda («EMA 50 · 104.35»), barra de temporalidades e ícono de herramientas;
   - los colores por defecto de cada indicador:
     - RSI morado #7E57C2 con líneas 70/30 grises #787B86 y relleno morado tenue;
     - MACD azul #2962FF, señal naranja #FF6D00 e histograma de cuatro tonos (#26A69A · #B2DFDB · #FFCDD2 · #FF5252);
     - Bollinger: base #2962FF, superior #F23645, inferior #089981 y relleno azul de 5 %;
     - Fibonacci con sus niveles de colores.

   Sin logotipos ni marcas: se nombra la plataforma como referencia («así lo verás en plataformas como TradingView»).
   Las capturas reales no se incrustan (derechos y archivo sin red); se recrean con los mismos colores y la misma
   disposición, y además se mueven.

**Todas las cifras se calculan con el código (`src/ta.js`)** a partir de los datos que se muestran: nada dibujado
a mano. Una prueba (`tools/tatest.mjs`) compara las fórmulas con los ejemplos del documento.

## Aprendizajes (repasarlos antes de escribir una línea)

**Se repite**
- Guion único en `content.js`, una idea por clic. Las notas, el guion PDF y el estudio salen de ahí.
- Primero la historia o la escena y después los números, cada número con su contador.
- Simuladores con palancas grandes. Cada clic las mueve como película y el instructor las mueve a mano entre clics.
  Si se llega saltando, se muestra el escenario acumulado.
- Selector de temas al inicio (los complementarios apagados se saltan solos) y botón Índice (teclas G e I).
- Capítulos que alternan día y noche, cada uno con su color; portadas con cinemascope y número gigante.
- Archivo HTML único sin red, paradas iguales a pasos, 0 errores en consola.

**No se repite (errores que ya pasaron y su revisión obligatoria)**
- Cámaras que cortan etiquetas 3D o las dejan bajo el cuadrito de participaciones (x 1400–1880, y 176–232) o bajo
  VALU (abajo a la derecha). Revisión: contacto de capturas de **todas** las paradas.
- Textos 3D tapados por tarjetas; etiquetas que chocan entre sí.
- Animaciones que se quedan a medias en una parada. Revisión: `tools/straddle.mjs`, que debe decir «ninguna
  animación cruza una parada».
- Contadores que muestran un valor intermedio en la parada (parada demasiado pronto).
- Simuladores con NaN, «−0.0 %», signos raros o que avanzan la lámina. Revisión: `tools/simtest.mjs`.
- Tarjetas con reglas CSS de menor especificidad (`.card.cc` gana) y listas recortadas. Revisión: medir en las
  capturas.
- Números del documento sin recalcular, gráficas del documento copiadas con sus defectos.
- Clases CSS que chocan entre escenas: prefijos propios (`.ta-`, `.pf-`, `.mx-`).

## VALU «huevo» (sólo en esta presentación)

El cuerpo engorda en el centro de la panza, como un huevo: radio × (1 + 0.13 · e^(−((y − 1.5)/0.95)²)). Lo más ancho
pasa de 1.04 a ≈ 1.17, a la altura de la panza. Las aletas se abren 0.08 para no tocarlo; corbata y accesorios
siguen la nueva silueta porque usan `bodyRadiusAt`. Vestuario: analista técnico con audífonos y corbata.

## Hilo · «El momento de entrar»

Trigal, la harinera ficticia que le vende harina a La Espiga, ya pasó el examen de las Partes 1 y 2: entorno
favorable y vale más de lo que cuesta. Hoy VALU responde la última pregunta del Módulo 5, **¿cuándo?**: lee la
gráfica, confirma con indicadores, reconoce las velas, mide el impulso y la volatilidad, y termina colocando una
orden limitada con stop, objetivo y tamaño calculados.

| Cap. | Ambiente | Contenido (★ = complementario, apagado de inicio) |
|---|---|---|
| 0 Apertura | navy · sala de operaciones de noche | Portada · Qué, cuánto y cuándo · Selector de temas · No predice: inclina la probabilidad |
| 1 Leer la gráfica | día · valle de velas 3D | Portada · Anatomía de una vela (OHLC) · Velas contra línea · ★ Heikin-Ashi y Renko · Tendencias · ★ Teoría de Dow · Temporalidades · ★ Multitemporalidad y perfil · Soportes y resistencias · Volumen · ★ OBV · ★ VWAP · ★ Sesgos · En la plataforma |
| 2 Confirmar la entrada | noche índigo · valle de velas | Portada · Promedio simple · EMA · Sim. simple contra exponencial · Cruce dorado · RSI: fuerza relativa · RSI: la curva · Sim. RSI · Divergencias · Rompimientos y rebotes · Errores comunes · ★ Fibonacci · ★ Fuerza relativa y correlación |
| 3 Velas japonesas | día · mercado de arroz de Dojima | Portada · Homma y Nison · Cuatro patrones clásicos · Sim. laboratorio de velas · ★ Tres patrones más · ★ Banderas y triángulos · Recomendaciones |
| 4 MACD y Bollinger | noche · estadio con pista | Portada · MACD paso a paso · Sim. MACD · Bollinger paso a paso · Sim. Bollinger · Squeeze · Tabla comparativa |
| 5 El último paso | día · escritorio de VALU | Portada · Orden a mercado contra limitada · Caso aplicado (seis señales) · Riesgo/beneficio · Regla del 1 % al 2 % · Sim. riesgo y tamaño · ★ Trailing stop · ★ Caso espejo · ★ Backtesting, diario y cuándo no operar · ★ Al iniciar una posición |
| 6 Cierre | navy | El proceso en seis pasos · Checklist · Fórmulas · Tabla maestra · Las tres partes del Módulo 5 · Fuentes · FIN |

### Sets 3D (nuevos)
- **Valle de velas:** velas gigantes sobre piso brillante, con planos de cristal para soporte y resistencia, pelota
  que rebota, volumen al frente y escalera de tendencias.
- **Sala de operaciones:** escritorio con tres monitores cuyas gráficas se dibujan con los datos, y ciudad de
  noche.
- **Mercado de arroz de Dojima, siglo XVIII:** bodegas de madera, pacas de arroz, faroles y banderas en los techos
  (los mensajeros de Homma).
- **Estadio:** pista donde dos corredores (EMA rápida y EMA lenta) se acercan y se alejan.

### Verificación de cifras (hecha antes de construir)
- RSI: RS = 1.2 ÷ 0.6 = 2 → RSI = 100 − 100 ÷ 3 = 66.7 ✔.
  - **Precisión:** en la fórmula de Wilder los promedios dividen entre los 14 periodos, contando ceros, no entre los
    días que subió o bajó. La frase «promedio de ganancia en los días que subió» sólo coincide si hay tantos días de
    subida como de bajada. Ejemplo: 8 subidas de 1.2 y 6 bajadas de 0.6 → RS 2.67 → RSI 72.7.
  - Después del arranque, Wilder suaviza: promedio nuevo = (anterior × 13 + hoy) ÷ 14. Así lo calcula la
    plataforma.
- MACD 105.40 − 103.10 = 2.30 ✔. Bollinger 50 ± 2 × 1.5 = 53 / 47 ✔.
- Riesgo/beneficio (100 / 96 / 112) = 12 ÷ 4 = 3, es decir 1:3 ✔.
  - **Nota:** la fórmula del documento calcula beneficio ÷ riesgo; el nombre «riesgo/beneficio 1:3» lo escribe al
    revés.
  - Con 1:3 basta acertar más del 25 % para no perder (1 ÷ (1 + 3)), sin contar comisiones.
- Regla del 1 %: 100,000 × 1 % = 1,000 ÷ 4 = 250 acciones ✔. La posición vale 25,000 (25 % del capital): el 1 % es lo
  que se arriesga, no lo que se compra.
- Pérdidas asimétricas: −10 % pide +11.1 % ✔ y −50 % pide +100 % ✔.
- Diario: cerrada en 109 → +9 × 250 = **+2,250** (2.25 veces el riesgo), dato calculado por la presentación.
- **Fuerza relativa comparada:** «dividir el rendimiento de la acción entre el del índice» (15 % ÷ 5 % = 3) se rompe
  si el índice da 0 % o un número negativo. La práctica es la línea de cociente precio ÷ índice: 1.15 ÷ 1.05 = 1.095,
  es decir +9.5 % mejor que el mercado.
- Fibonacci:
  - 61.8 % ≈ 89 ÷ 144, 38.2 % ≈ 34 ÷ 89, 23.6 % ≈ 21 ÷ 89 y 78.6 % = √0.618.
  - **El 50 % no sale de la sucesión:** es una convención (de la Teoría de Dow).
- **Gráficas del documento con defectos:**
  - Gráficos 6, 10 y 15: las medias y bandas se desploman a ≈ 50–65 en los extremos (relleno con ceros).
  - Gráfico 9: picos falsos del MACD en las orillas.
  - Gráfico 8: la «envolvente alcista» aparece con una sola vela; el patrón tiene dos.
  - Gráfico 14: la estrella del amanecer está en desorden; va roja larga, luego pequeña y luego verde larga.

  La presentación recalcula y redibuja todas.
- Faltantes del documento:
  - el creador del RSI, J. Welles Wilder Jr. (1978);
  - el histograma del MACD, que agregó Thomas Aspray (1986);
  - el cruce dorado clásico se define con medias simples de 50 y 200; con EMA también se usa.
- Referencias a «Módulo 6» como ya estudiado (perfiles, DALBAR, DCA, diversificación) y al «Manual Práctico de
  Decisión del Módulo 5»: se dicen como «lo verás en el Módulo 6» y se anotan.
- Homma: la tradición le atribuye las velas y «La fuente del oro» (1755). Se cuenta como tradición: el dibujo de
  velas tal como lo conocemos se popularizó después, a partir de sus ideas.

### Simuladores
1. **Laboratorio de velas:** apertura, máximo, mínimo y cierre forman la vela y la clasifican (martillo, doji,
   estrella fugaz, vela larga).
2. **Simple contra exponencial:** el periodo N mueve k = 2 ÷ (N + 1), los pesos y la línea sobre el precio.
3. **RSI:** ganancia y pérdida promedio → RS → RSI sobre la curva y en el panel.
4. **MACD:** periodos rápido, lento y señal.
5. **Bollinger:** periodo y número de σ → bandas, porcentaje de cierres dentro y ancho de banda.
6. **Riesgo y tamaño:** capital, % de riesgo, entrada, stop y objetivo → relación, acciones, monto, pérdida máxima y
   el porcentaje de aciertos mínimo.

**Dinámica:** pendiente (el autor la definirá); quedan listos el cuadrito de participaciones ($15), R / M / T.

**Aceptación:**
- HTML único sin red, paradas iguales a pasos, atrás correcto, 0 errores.
- Texto de al menos 22 px y nada encimado.
- Cada fórmula con su dibujo y su panel de plataforma, cada número calculado.
- Simuladores probados a mano y con los clics; los temas apagados se saltan.

## Entrega
- HTML único, guion PDF, zip y LEEME, artefacto nuevo.
- `LINKS-PRESENTACIONES.md`, `PENDIENTES-PRESENTACIONES.md` (secciones M5 · Parte 3, dinámicas pendientes de las
  Partes 2 y 3), `06-pendientes.md`.
- Explorador, commit y push.
