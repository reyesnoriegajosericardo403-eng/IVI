// Guion único (fuente de verdad) del Módulo 5 · Parte 3 «Análisis técnico». steps[0] = al llegar; steps[i] = clic i.
// src = parte del documento «Módulo 5 · Sección 3 · Análisis técnico (edición extendida)».
// ch = capítulo: 0 apertura · 1 leer la gráfica · 2 confirmar la entrada · 3 velas japonesas · 4 MACD y Bollinger
// · 5 el último paso · 6 cierre. opt = tema complementario (apagado se salta solo; se prende en el selector o el Índice).
// Cada fórmula se cuenta en tres tiempos: la idea → la ecuación hecha dibujo → así se ve en la plataforma.
// Todas las cifras salen de src/ta.js con los datos de src/data.js (prueba: node tools/tatest.mjs).
export const CHAPTERS = [
  { key: 'apertura', name: 'Apertura', color: '#0A2B42' },
  { key: 'leer', name: 'Leer la gráfica', color: '#1E9FB0' },
  { key: 'entrada', name: 'Confirmar la entrada', color: '#7E57C2' },
  { key: 'velas', name: 'Velas japonesas', color: '#E8632F' },
  { key: 'macd', name: 'MACD y Bollinger', color: '#2962FF' },
  { key: 'paso', name: 'El último paso', color: '#20A070' },
  { key: 'cierre', name: 'Cierre', color: '#0A2B42' },
];

// Temas complementarios (botones del selector). on = encendido por defecto.
export const OPTS = [
  { k: 'graficas', name: 'Heikin-Ashi y Renko', sub: 'Otras dos formas de dibujar el precio', ch: 1, ic: 'candle', on: false },
  { k: 'dow', name: 'La Teoría de Dow', sub: 'El origen: tres fases y seis premisas', ch: 1, ic: 'doc', on: false },
  { k: 'multi', name: 'Multitemporalidad', sub: 'El bosque y el árbol, según tu perfil', ch: 1, ic: 'search', on: false },
  { k: 'volumen', name: 'OBV y VWAP', sub: 'El volumen acumulado y su centro de gravedad', ch: 1, ic: 'chart', on: false },
  { k: 'sesgos', name: 'Sesgos psicológicos', sub: 'Operar por venganza y el FOMO', ch: 1, ic: 'alert', on: false },
  { k: 'fibo', name: 'Retrocesos de Fibonacci', sub: 'Los cocientes de una sucesión del siglo XIII', ch: 2, ic: 'percent', on: false },
  { k: 'fuerza', name: 'Fuerza relativa y correlación', sub: 'Contra el índice y entre tus acciones', ch: 2, ic: 'scale', on: false },
  { k: 'patrones', name: 'Más patrones de velas', sub: 'Envolvente bajista, estrella, soldados, banderas', ch: 3, ic: 'grid', on: false },
  { k: 'gestion', name: 'Trailing stop y caso espejo', sub: 'Proteger lo ganado y cuándo vender', ch: 5, ic: 'shield', on: false },
  { k: 'disciplina', name: 'Backtesting y diario', sub: 'Probar, registrar y cuándo no operar', ch: 5, ic: 'check', on: false },
];
export const DOMS = [];

export const SLIDES = [
  // ---------------- 0 · Apertura ----------------
  {
    id: 's01', ch: 0, src: ['portada'], title: 'Análisis técnico',
    steps: [
      'Bienvenidos a la tercera y última parte del Módulo 5: el análisis técnico. Ya sabemos qué está pasando en la economía y qué empresa vale la pena; hoy aprendemos a leer la gráfica.',
      'VALU se pone los audífonos de analista técnico: hoy vamos a seguir a Trigal, una harinera ficticia que le vende harina a La Espiga, para decidir cuándo conviene comprarla.',
    ],
  },
  {
    id: 's02', ch: 0, src: ['Introducción'], title: 'Qué, cuánto y cuándo',
    steps: [
      'El Módulo 5 tiene tres partes. El análisis macroeconómico dice qué está pasando en la economía; el fundamental, si una empresa vale lo que cuesta; y el técnico, cuál es el momento más razonable para entrar o salir.',
      'Imaginemos que Trigal ya pasó las dos primeras pruebas: el entorno la favorece y su valor supera su precio. Falta la última pregunta: ¿cuándo compramos?',
      'Ojo: el análisis técnico es el que más rápido se aprende a usar y también el que más rápido se aprende a usar mal. Por eso hoy cada herramienta se explica con su fórmula, con un dibujo y con un ejemplo sencillo.',
    ],
  },
  {
    id: 's03', ch: 0, src: ['guía del instructor'], title: 'Hoy vemos…',
    steps: [
      'Antes de empezar elijo los temas complementarios: Heikin-Ashi, Teoría de Dow, OBV y VWAP, Fibonacci y otros. Los apagados se saltan solos; con el botón Índice puedo regresar aquí o brincar a cualquier escena.',
    ],
  },
  {
    id: 's04', ch: 0, src: ['Introducción'], title: 'No predice: inclina la probabilidad',
    steps: [
      'Algo que ningún curso debería omitir: ninguna herramienta de hoy predice el futuro con certeza. Lo que hacen, bien usadas y combinadas, es inclinar la probabilidad a nuestro favor.',
      'Como un buen jugador de cartas: no sabe qué carta va a salir, pero lee las señales y, a lo largo de muchas manos, toma la decisión que más le conviene. Y al final veremos que administrar el riesgo pesa tanto como la señal de entrada.',
    ],
  },

  // ---------------- 1 · Leer la gráfica ----------------
  {
    id: 's05', ch: 1, src: ['Parte 1'], title: 'Leer la gráfica',
    steps: [
      'Capítulo 1: leer una gráfica sin complicaciones. No requiere fórmulas, sino práctica para reconocer cinco elementos que aparecen en cualquier gráfica de cualquier acción: las velas, la tendencia, la temporalidad, los soportes y resistencias, y el volumen.',
    ],
  },
  {
    id: 's06', ch: 1, src: ['Parte 1 · Tipos de gráficas'], title: 'Anatomía de una vela',
    steps: [
      'Así se movió Trigal durante un solo día de operaciones: subió, bajó y volvió a subir. Una gráfica de velas resume todo ese recorrido en una sola figura.',
      'Se queda con cuatro datos: dónde abrió, el precio más alto, el más bajo y dónde cerró. En inglés se les dice OHLC: Open, High, Low y Close.',
      'El cuerpo va de la apertura al cierre y las mechas llegan al máximo y al mínimo. Si cerró arriba de donde abrió la vela es verde; si cerró abajo, roja.',
      'Ejemplo sencillo: cada vela es el resumen de un partido de un día. Te dice con qué marcador empezó, con cuál terminó y hasta dónde llegó en el camino; el color dice quién ganó, compradores o vendedores.',
    ],
  },
  {
    id: 's07', ch: 1, src: ['Parte 1 · Tipos de gráficas', 'Gráfico 1'], title: 'Velas contra línea',
    steps: [
      'Las velas son el estándar de la industria porque guardan los cuatro datos de cada periodo. Aquí están 25 días de Trigal en velas.',
      'La gráfica de líneas es más simple: sólo une los cierres. Se lee más fácil, pero pierde lo que pasó dentro de cada día.',
    ],
  },
  {
    id: 'o01', ch: 1, opt: 'graficas', src: ['Parte 1 · Heikin-Ashi y Renko'], title: 'Heikin-Ashi y Renko',
    steps: [
      'Heikin-Ashi significa «barra promedio» en japonés. Cada vela promedia sus propios cuatro precios y abre a la mitad de la vela Heikin-Ashi anterior.',
      'Resultado: velas más suaves, con rachas largas del mismo color, que dejan ver la tendencia; a cambio, ya no muestran el precio exacto de cada día.',
      'Renko ignora el tiempo: sólo dibuja un ladrillo nuevo cuando el precio se mueve una cantidad fija, aquí dos pesos, y filtra los movimientos pequeños. Ningún tipo de gráfica es mejor en absoluto: cambias detalle por claridad.',
    ],
  },
  {
    id: 's08', ch: 1, src: ['Parte 1 · Tendencias', 'Gráfico 2'], title: 'Tendencias',
    steps: [
      'Una tendencia es la dirección general del precio. Alcista: máximos y mínimos cada vez más altos, como subir una escalera.',
      'Bajista: máximos y mínimos cada vez más bajos. Lateral: el precio se mueve en un rango, como caminar por un pasillo plano.',
      'El CFA Institute lo precisa: lo que define una tendencia es el patrón de máximos y mínimos sucesivos, no un precio aislado. Saber en qué pasillo camina el precio es el primer paso antes de decidir cualquier otra cosa.',
    ],
  },
  {
    id: 'o02', ch: 1, opt: 'dow', src: ['Parte 1 · Teoría de Dow'], title: 'El origen: la Teoría de Dow',
    steps: [
      'La idea de tendencia tiene un origen documentado: Charles Dow, cofundador de Dow Jones & Company y primer editor del Wall Street Journal, escribió entre 1900 y 1902 los editoriales que dieron forma a la Teoría de Dow.',
      'Las tendencias tienen tres fases, como una fiesta: primero llegan los que ya sabían que iba a estar buena, la acumulación; luego llega casi todo el mundo, la participación pública; y al final los rezagados, cuando los primeros ya se van, la distribución.',
      'William Hamilton y Robert Rhea ordenaron sus ideas en seis premisas que se siguen citando: el mercado descuenta todo, tiene tres tendencias, las primarias tienen tres fases, los índices se confirman entre sí, el volumen confirma y una tendencia sigue vigente hasta que hay una señal clara de reversión.',
    ],
  },
  {
    id: 's09', ch: 1, src: ['Parte 1 · Temporalidades', 'Gráfico 3'], title: 'Temporalidades',
    steps: [
      'La temporalidad es el tiempo que representa cada vela: un mes, una semana, un día, cuatro horas, una hora o hasta un minuto.',
      'Cinco velas diarias forman una semanal con una regla simple: abre donde abrió la primera, cierra donde cerró la última, y su máximo y su mínimo son los extremos de toda la semana.',
      'Ejemplo sencillo: es el mismo partido visto en un resumen de un minuto, en tiempo real o en súper cámara lenta. Las velas semanales sirven para el largo plazo, las diarias y de cuatro horas para el swing trading, y las de minutos para el trading intradía.',
    ],
  },
  {
    id: 'o03', ch: 1, opt: 'multi', src: ['Parte 1 · Multitemporalidad'], title: 'El bosque y el árbol',
    steps: [
      'Los analistas con experiencia revisan más de una temporalidad: primero una amplia, semanal o diaria, para ver la tendencia de fondo, y luego se acercan a cuatro horas o una hora sólo para afinar la entrada.',
      'Como planear un viaje: primero el mapa del país para saber la dirección y después el de la ciudad para encontrar la calle. Y la temporalidad debe ir con tu perfil: quien invierte a largo plazo no necesita gráficas de un minuto. Los perfiles de inversionista los verás en el Módulo 6.',
    ],
  },
  {
    id: 's10', ch: 1, src: ['Parte 1 · Soportes y resistencias', 'Gráfico 4'], title: 'Soportes y resistencias',
    steps: [
      'El soporte es un piso donde la fuerza compradora ha detenido las caídas; la resistencia, un techo donde la fuerza vendedora ha frenado las subidas.',
      'Como una pelota que rebota dentro de un cuarto: mientras rebote entre el mismo piso y el mismo techo sabes qué esperar. Lo interesante es cuando rompe el techo o atraviesa el piso.',
      'Principio de cambio de polaridad: cuando una resistencia se rompe con fuerza, tiende a convertirse en el nuevo soporte. El techo de ayer es el piso de hoy.',
    ],
  },
  {
    id: 's11', ch: 1, src: ['Parte 1 · Volumen', 'Gráfico 5'], title: 'Volumen',
    steps: [
      'El volumen es cuántas acciones se negociaron en el periodo. Se dibuja en barras abajo del precio y sirve para validar la fuerza de un movimiento.',
      'Un rompimiento de resistencia se confirma sólo si llega con un volumen inusualmente alto: aquí, más del doble del promedio de los veinte días anteriores. Sin volumen, aumenta el riesgo de un falso rompimiento.',
      'Ejemplo sencillo: el volumen es el aplauso. Si sale un cantante y aplauden tres personas, no significa mucho; si todo el estadio se pone de pie, algo real está pasando.',
    ],
  },
  {
    id: 'o04', ch: 1, opt: 'volumen', src: ['Parte 1 · OBV'], title: 'On-Balance Volume (OBV)',
    steps: [
      'El OBV lo desarrolló Joseph Granville en los años sesenta: acumula el volumen de cada día, sumándolo si el precio cerró al alza y restándolo si cerró a la baja.',
      'La fórmula es una suma corrida: OBV de hoy igual al OBV de ayer, más o menos el volumen de hoy. Si el precio no cambia, el OBV tampoco.',
      'Si el OBV sube con fuerza mientras el precio sigue de lado, la presión compradora se está acumulando por debajo. Como una alberca que se llena con una manguera delgada: el nivel tarda en notarse, pero si la manguera lleva horas abierta, va a subir.',
    ],
  },
  {
    id: 'o05', ch: 1, opt: 'volumen', src: ['Parte 1 · VWAP'], title: 'Precio promedio ponderado por volumen (VWAP)',
    steps: [
      'El VWAP es el precio promedio del día, pero cada precio pesa según cuántas acciones se negociaron ahí. No trata igual una operación de 100 acciones que una de 100,000.',
      'Se calcula así: para cada tramo, el precio típico, que es máximo más mínimo más cierre entre tres, por su volumen; se suma todo y se divide entre el volumen total. Es el centro de gravedad del volumen.',
      'Los operadores institucionales lo usan para calificar su ejecución: comprar por debajo del VWAP del día se considera, en términos relativos, una buena compra. Como el promedio de la escuela que pesa más los exámenes finales que las tareas.',
    ],
  },
  {
    id: 'o06', ch: 1, opt: 'sesgos', src: ['Parte 1 · Sesgos psicológicos'], title: 'Sesgos frente a la gráfica',
    steps: [
      'Operar por venganza: después de una pérdida, abrir de inmediato una posición más grande para recuperar todo de un golpe, sin una señal real. Es como apostar el doble en la ruleta justo después de perder.',
      'El FOMO, el miedo a quedarse fuera: comprar tarde sólo porque la acción ya subió mucho, sin revisar si el RSI o las Bandas de Bollinger ya marcan sobrecompra. Es correr tras un autobús sin fijarte a dónde va. El diario de trading del capítulo 5 es la mejor vacuna.',
    ],
  },
  {
    id: 's12', ch: 1, src: ['Parte 1'], title: 'Así se ve en la plataforma',
    steps: [
      'Todo junto, como lo verás en una plataforma de gráficas como TradingView: Trigal en velas diarias, con el volumen abajo y los precios a la derecha.',
      'Arriba eliges la temporalidad, y con la herramienta de líneas trazas el soporte y la resistencia. La barra de volumen más alta coincide con el rompimiento.',
      'Arriba a la izquierda, la leyenda muestra los cuatro datos de la vela en la que está el cursor: apertura, máximo, mínimo y cierre. Ya sabes leer una gráfica; ahora vamos a confirmar el momento con matemáticas.',
    ],
  },

  // ---------------- 2 · Confirmar la entrada ----------------
  {
    id: 's13', ch: 2, src: ['Parte 2'], title: 'Confirmar la entrada',
    steps: [
      'Capítulo 2. Leer la gráfica no basta para decidir cuándo comprar. Para quitarle subjetividad al «a mí me parece que ya va a subir», el análisis técnico usa indicadores: fórmulas objetivas y repetibles. Vamos a dibujar cada una.',
    ],
  },
  {
    id: 's14', ch: 2, src: ['Parte 2 · Medias móviles'], title: 'El promedio móvil simple',
    steps: [
      'Empecemos por el promedio móvil simple de cinco días: se suman los últimos cinco cierres y se dividen entre cinco. Todos pesan lo mismo, como bloques de igual tamaño.',
      'Mañana la ventana se recorre un día: entra el cierre más nuevo y sale el más viejo. Cada promedio es un punto, y al unirlos sale una línea que suaviza el ruido.',
      'Entre más larga la ventana, más suave y más lenta la línea. La de cinco días casi pega al precio; una de cincuenta sigue sólo el movimiento de fondo.',
    ],
  },
  {
    id: 's15', ch: 2, src: ['Parte 2 · EMA 50 y EMA 200'], title: 'La media móvil exponencial',
    steps: [
      'La media móvil exponencial, EMA, también promedia, pero le da más peso a los precios recientes que a los antiguos.',
      'Su fórmula es una receta de dos ingredientes: EMA de hoy igual a k por el precio de hoy, más uno menos k por la EMA de ayer. El factor k vale dos entre N más uno.',
      'Para la EMA 50, k vale 3.9 %: el precio de hoy pesa 3.9 % y todo el pasado pesa el resto. Los pesos se desvanecen hacia atrás y siempre suman 100 %.',
      'Para la EMA 200, k vale apenas 1 %: es el gran barómetro de largo plazo. Precio arriba de la EMA 200, mercado alcista; abajo, tendencia bajista estructural.',
    ],
  },
  {
    id: 's16', ch: 2, src: ['Parte 2 · Medias móviles'], title: 'Cómo impacta · simple contra exponencial',
    steps: [
      'Simulador: el periodo N y el tipo de promedio. La línea se recalcula sobre Trigal y abajo se ven los pesos que recibe cada día.',
      'Con N de 10, la exponencial reacciona más rápido que la simple a la misma subida: k vale 18 %.',
      'Con N de 50, las dos se vuelven lentas y suaves. Entre más grande el periodo, menos peso tiene cada día nuevo.',
    ],
  },
  {
    id: 's17', ch: 2, src: ['Parte 2 · EMA 50 y EMA 200', 'Gráfico 6'], title: 'El cruce dorado',
    steps: [
      'Pongamos las dos medias sobre Trigal: la EMA 50, de mediano plazo, y la EMA 200, de largo plazo.',
      'Cuando la EMA 50 cruza por encima de la EMA 200 se forma el cruce dorado, Golden Cross: muchos operadores lo leen como confirmación de una tendencia alcista. El cruce contrario se llama cruce de la muerte, Death Cross.',
      'Ejemplo sencillo: dos corredores; uno rápido que reacciona a cada cambio de ritmo y uno lento y constante. Cuando el rápido rebasa al lento, el ritmo reciente se está acelerando de forma sostenida. La definición clásica usa medias simples de 50 y 200; con exponenciales también se usa.',
    ],
  },
  {
    id: 's18', ch: 2, src: ['Parte 2 · RSI'], title: 'RSI: la fuerza relativa',
    steps: [
      'El Índice de Fuerza Relativa, RSI, lo creó J. Welles Wilder en 1978. Es un oscilador entre 0 y 100 que mide la velocidad y la magnitud de los cambios recientes, normalmente en ventanas de 14 periodos.',
      'Tomamos los 14 cambios diarios de Trigal: las subidas como bloques verdes y las bajadas como bloques rojos.',
      'Promedio de ganancias: la suma de las subidas entre 14. Promedio de pérdidas: la suma de las bajadas entre 14. Ojo: se divide entre los 14 días, contando como cero los que no subieron o no bajaron.',
      'La fuerza relativa, RS, es el cociente: promedio de ganancias entre promedio de pérdidas. Como una balanza: si pesan más las subidas, RS es mayor que 1.',
    ],
  },
  {
    id: 's19', ch: 2, src: ['Parte 2 · RSI', 'Gráfico 7'], title: 'RSI: de RS a una escala de 0 a 100',
    steps: [
      'RS puede ir de cero a infinito. La fórmula RSI igual a 100 menos 100 entre uno más RS lo aplasta a una escala de 0 a 100: RS de 1 da 50, y RS de 2 da 66.7.',
      'El ejemplo del documento: promedio de ganancias 1.2 pesos y de pérdidas 0.6. RS = 1.2 entre 0.6 = 2, y RSI = 100 menos 100 entre 3 = 66.7: impulso alcista fuerte, cerca de 70 pero sin sobrecompra.',
      'Al día siguiente no se vuelve a sumar todo: Wilder suaviza. Promedio nuevo igual a trece veces el anterior más el dato de hoy, entre 14. Así lo calculan las plataformas.',
      'Así se ve en la plataforma: un panel abajo del precio con la línea morada y las guías de 70 y 30. Arriba de 70, sobrecompra: el precio subió muy rápido. Abajo de 30, sobreventa. Es el acelerómetro del coche: no dice a dónde vas, sino qué tan brusco fue el acelerón.',
    ],
  },
  {
    id: 's20', ch: 2, src: ['Parte 2 · RSI'], title: 'Cómo impacta · el RSI',
    steps: [
      'Simulador: mueve el promedio de ganancias y el de pérdidas. La balanza calcula RS y el punto recorre la curva hasta el RSI.',
      'Ganancias 1.2 y pérdidas 0.6: RS 2, RSI 66.7, el ejemplo del documento.',
      'Si las ganancias suben a 1.5 con las mismas pérdidas, RS vale 2.5 y el RSI llega a 71.4: arriba de 70, sobrecompra.',
      'Al revés, ganancias 0.4 y pérdidas 1.0: RS 0.4, RSI 28.6, sobreventa.',
    ],
  },
  {
    id: 's21', ch: 2, src: ['Parte 2 · Divergencias', 'Gráfico 13'], title: 'Divergencias',
    steps: [
      'Una de las señales más valiosas del RSI no es su nivel, sino compararlo con el precio. Divergencia bajista: el precio marca un máximo más alto, pero el RSI marca un máximo más bajo.',
      'Aunque el precio siga subiendo, el impulso se está debilitando por dentro: como un corredor que avanza pero cada vez respira con más dificultad. Las divergencias suelen anticipar cambios de tendencia antes que un simple cruce de 70 o 30.',
    ],
  },
  {
    id: 's22', ch: 2, src: ['Parte 2 · Rompimientos y rebotes'], title: 'Rompimientos y rebotes',
    steps: [
      'Un rompimiento de resistencia se confirma sólo con volumen alto. El operador prudente no compra en el instante del rompimiento: espera el rebote, el «testeo» del antiguo techo, que ahora es piso.',
      'Como cruzar una puerta que estaba cerrada: cuando por fin se abre, no corres a cruzarla sin ver; te asomas, confirmas que sí se abrió bien, y cruzas con más confianza y con un riesgo controlado.',
    ],
  },
  {
    id: 's23', ch: 2, src: ['Parte 2 · Errores comunes'], title: 'Errores al adivinar el piso o el techo',
    steps: [
      'El error más citado: intentar adivinar el piso o el techo, comprar sólo porque «ya bajó mucho» o vender porque «ya subió mucho», sin confirmación y contra la tendencia. Es como atrapar un cuchillo que va cayendo: mejor esperar a que caiga y se quede quieto.',
      'Otros errores: mover el stop loss cuando el precio se le acerca, lo que se conoce como «mover la portería»; usar un solo indicador, por ejemplo comprar porque el RSI está en 25 con la tendencia claramente bajista; y saturar la gráfica hasta la parálisis por análisis.',
      'Y dos más: ignorar el contexto macro y fundamental de las Partes 1 y 2, porque ningún patrón resiste un mal reporte trimestral, y cambiar de estrategia tras una o dos pérdidas sin darle tiempo.',
    ],
  },
  {
    id: 'o07', ch: 2, opt: 'fibo', src: ['Parte 2 · Fibonacci'], title: 'Retrocesos de Fibonacci',
    steps: [
      'La sucesión de Fibonacci, descrita por Leonardo de Pisa en el siglo XIII: cada número es la suma de los dos anteriores. Al dividir un número entre el siguiente sale 0.618; entre el que está dos lugares adelante, 0.382; y tres lugares adelante, 0.236.',
      'Los niveles se trazan entre un mínimo y un máximo recientes: nivel igual a máximo menos el movimiento por el porcentaje. Si Trigal subió de 80 a 120, el 38.2 % queda en 104.72 y el 61.8 % en 95.28. El 50 % no sale de la sucesión: es una convención; y el 78.6 % es la raíz de 0.618.',
      'En la plataforma, la herramienta dibuja los niveles de colores con dos clics. Advertencia: no hay una explicación causal comprobada; funcionan en parte porque muchos operadores los vigilan. Una profecía que, hasta cierto punto, se cumple sola.',
    ],
  },
  {
    id: 'o08', ch: 2, opt: 'fuerza', src: ['Parte 2 · Fuerza relativa comparada', 'Correlación'], title: 'Contra el índice y entre tus acciones',
    steps: [
      'La fuerza relativa comparada, que no es el RSI, mide a una acción contra su índice de referencia, como el S&P/BMV IPC o el S&P 500. Se dibuja como la línea del cociente: precio de la acción entre el nivel del índice.',
      'Si Trigal sube 15 % y el índice 5 %, el cociente pasa de 1 a 1.15 entre 1.05: 1.095, es decir, 9.5 % mejor que el mercado. Es sacar 8 cuando el promedio del salón fue 6.',
      'Correlación: si dos acciones de tu portafolio son del mismo sector y muestran la misma señal al mismo tiempo, probablemente responden al mismo factor, no a dos análisis independientes. Como dos amigos que leyeron la misma reseña antes de opinar.',
    ],
  },

  // ---------------- 3 · Velas japonesas ----------------
  {
    id: 's24', ch: 3, src: ['Parte 3'], title: 'Velas japonesas',
    steps: [
      'Capítulo 3, tema nuevo del documento: los patrones de velas japonesas, el lenguaje visual más usado por cualquiera que mira una gráfica de precios. Para entenderlos viajamos al Japón del siglo XVIII.',
    ],
  },
  {
    id: 's25', ch: 3, src: ['Parte 3 · Origen e historia'], title: 'Homma y el mercado de arroz',
    steps: [
      'Munehisa Homma, comerciante de Sakata, hizo fortuna en el siglo XVIII con el arroz que se negociaba en el mercado de Dojima, en Osaka. La tradición le atribuye las velas y un libro, «La fuente del oro».',
      'Su gran aporte fue entender que el precio del arroz no sólo dependía de la cosecha, sino de las emociones de los comerciantes: el miedo, la codicia y las expectativas. Se cuenta que tenía mensajeros con banderas en los techos, de Sakata a Osaka, para saber los precios antes que nadie.',
      'El método se quedó en Japón más de dos siglos, hasta que Steve Nison lo tradujo y en 1991 publicó «Japanese Candlestick Charting Techniques». Hoy las velas son el estándar de casi cualquier plataforma. Como el sushi: existía desde hace generaciones antes de volverse famoso en Occidente.',
    ],
  },
  {
    id: 's26', ch: 3, src: ['Parte 3 · Cuatro patrones clásicos', 'Gráfico 8'], title: 'Cuatro patrones clásicos',
    steps: [
      'El martillo: cuerpo pequeño arriba y una sombra inferior de al menos el doble del cuerpo. Aparece tras una caída: los vendedores dominaron casi todo el día, pero los compradores remontaron al cierre.',
      'El doji: apertura y cierre prácticamente iguales, con sombras a ambos lados. Indecisión: un empate en el juego de tira y afloja.',
      'La envolvente alcista: dos velas; la segunda, verde, envuelve por completo el cuerpo de la roja anterior. Los compradores tomaron el control, como el equipo que no sólo empata, sino que remonta.',
      'La estrella fugaz: la imagen espejo del martillo, cuerpo pequeño abajo y sombra superior larga, después de una subida. El impulso existió, pero lo rechazaron con fuerza, como el salto de altura que tumba la barra.',
    ],
  },
  {
    id: 's27', ch: 3, src: ['Parte 3 · Cuatro patrones clásicos'], title: 'Cómo impacta · laboratorio de velas',
    steps: [
      'Simulador: mueve la apertura, el máximo, el mínimo y el cierre. La vela se dibuja sola y las reglas dicen qué patrón es.',
      'Abre en 100, baja hasta 96.5 y cierra en 100.6: sombra inferior de más del doble del cuerpo. Martillo.',
      'Abre y cierra casi en el mismo precio, con sombras a los dos lados: doji.',
      'Abre en 100, sube hasta 104 y cierra en 100.5: estrella fugaz. Recuerda: el patrón por sí solo no basta; cuenta dónde aparece.',
    ],
  },
  {
    id: 'o09', ch: 3, opt: 'patrones', src: ['Parte 3 · Tres patrones adicionales', 'Gráfico 14'], title: 'Tres patrones más',
    steps: [
      'La envolvente bajista: una vela roja que envuelve el cuerpo de la verde anterior después de una subida larga. Los vendedores tomaron el control.',
      'La estrella del amanecer, en tres actos: una vela roja larga, luego una pequeña de indecisión y luego una verde larga que recupera buena parte de lo perdido. Es más confiable porque pide tres periodos de confirmación.',
      'Los tres soldados blancos: tres velas verdes seguidas, cada una cerrando más alto y con cuerpos largos. Tres victorias claras convencen más que una sola.',
    ],
  },
  {
    id: 'o10', ch: 3, opt: 'patrones', src: ['Parte 3 · Patrones de continuación'], title: 'Banderas y triángulos',
    steps: [
      'Patrones de continuación: después de un movimiento fuerte, una pausa antes de seguir en la misma dirección. La bandera es una consolidación pequeña e inclinada contra la tendencia: el corredor baja el ritmo unos segundos.',
      'El triángulo, ascendente, descendente o simétrico, comprime el rango entre dos líneas que convergen, como un resorte que acumula energía para el siguiente movimiento, hacia arriba o hacia abajo. Distinguir reversión de continuación evita creer que toda pausa es un cambio de tendencia.',
    ],
  },
  {
    id: 's28', ch: 3, src: ['Parte 3 · Recomendaciones', 'Advertencia importante'], title: 'Antes de confiar en una vela',
    steps: [
      'Tres recomendaciones: busca el patrón en el contexto correcto, porque un martillo sobre un soporte después de una caída larga pesa más que uno en medio de un rango; confírmalo con el volumen; y prefiere temporalidades amplias, porque las de minutos dan más señales y más errores.',
      'Nison insiste en que las velas son herramientas de confirmación, no de predicción: se leen junto con la tendencia, el volumen y los indicadores de impulso. Ningún patrón garantiza nada por sí solo.',
    ],
  },

  // ---------------- 4 · MACD y Bollinger ----------------
  {
    id: 's29', ch: 4, src: ['Parte 4'], title: 'MACD y Bandas de Bollinger',
    steps: [
      'Capítulo 4, otro tema nuevo del documento: después de las medias móviles y el RSI, los dos indicadores más usados en la práctica profesional. Uno mide el impulso y el otro la volatilidad.',
    ],
  },
  {
    id: 's30', ch: 4, src: ['Parte 4 · MACD'], title: 'MACD paso a paso',
    steps: [
      'El MACD, convergencia y divergencia de medias móviles, lo desarrolló Gerald Appel a finales de los setenta. Empieza con dos corredores sobre el precio: la EMA de 12 periodos, rápida, y la de 26, lenta.',
      'La línea MACD es la distancia entre ellos: EMA 12 menos EMA 26. Medimos esa distancia día por día con una regla y la llevamos al panel de abajo: cada medida es un punto de la línea.',
      'La línea de señal es la EMA de 9 periodos de la propia línea MACD. Y el histograma es la diferencia entre las dos: barras positivas cuando el MACD va arriba de la señal, negativas cuando va abajo.',
      'Así se ve en la plataforma: la línea MACD azul, la señal naranja y el histograma de cuatro tonos, más oscuro cuando la barra crece y más claro cuando se encoge. Un cruce del MACD sobre la señal es una referencia alcista; el contrario, bajista.',
    ],
  },
  {
    id: 's31', ch: 4, src: ['Parte 4 · Ejemplo numérico del MACD'], title: 'El MACD con números',
    steps: [
      'Un día, la EMA 12 de una acción está en 105.40 y la EMA 26 en 103.10: la línea MACD vale 105.40 menos 103.10, igual a 2.30. Si unos días antes valía 1.10, la distancia se está ampliando: el impulso alcista se acelera.',
      'Ojo: el MACD es un indicador rezagado; refleja cambios que ya están en marcha. Marvin Appel, hijo de su creador, advierte que en periodos muy cortos, como el intradía, genera demasiado ruido: se diseñó para semanas o meses.',
    ],
  },
  {
    id: 's32', ch: 4, src: ['Parte 4 · MACD'], title: 'Cómo impacta · el MACD',
    steps: [
      'Simulador: los periodos rápido, lento y de señal. El panel se recalcula sobre Trigal.',
      'Con periodos más cortos, 6, 13 y 5, el MACD reacciona antes, pero da más cruces falsos.',
      'Con periodos más largos, 19, 39 y 9, la línea se suaviza y llega tarde. Los clásicos 12, 26 y 9 son un punto medio.',
    ],
  },
  {
    id: 's33', ch: 4, src: ['Parte 4 · Bandas de Bollinger'], title: 'Bandas de Bollinger paso a paso',
    steps: [
      'John Bollinger las desarrolló en los años ochenta, al notar que la volatilidad cambia todo el tiempo. Empiezan con el promedio móvil simple de 20 periodos.',
      'Luego medimos qué tan lejos queda cada cierre de ese promedio: son los desvíos. Algunos quedan arriba y otros abajo.',
      'Cada desvío se eleva al cuadrado, literalmente un cuadrado; se promedian las áreas, y la raíz cuadrada de ese promedio es la desviación estándar, sigma: el lado del cuadrado promedio.',
      'La banda superior es el promedio más dos sigmas y la inferior, el promedio menos dos sigmas. En la plataforma: la base azul, la banda superior roja, la inferior verde y un relleno azul tenue.',
    ],
  },
  {
    id: 's34', ch: 4, src: ['Parte 4 · Ejemplo numérico de Bollinger', 'Squeeze'], title: 'Bollinger con números y el squeeze',
    steps: [
      'El ejemplo del documento: promedio de 20 periodos en 50 pesos y desviación estándar de 1.50. Banda superior: 50 más 2 por 1.50, igual a 53. Inferior: 47. Si el precio está en 52.80, ronda la banda superior: posible sobrecompra de corto plazo.',
      'El squeeze, la compresión: cuando las bandas se juntan, la volatilidad está inusualmente baja y suele venir un movimiento fuerte. Como una liga elástica muy encogida: tarde o temprano algo la va a estirar.',
      'Ojo: las bandas no dicen hacia dónde será el movimiento, sólo que es probable. Por eso se combinan con el MACD: si el precio rompe la banda superior justo cuando el MACD confirma impulso alcista, la señal conjunta es más confiable.',
    ],
  },
  {
    id: 's35', ch: 4, src: ['Parte 4 · Bandas de Bollinger'], title: 'Cómo impacta · Bandas de Bollinger',
    steps: [
      'Simulador: el periodo y cuántas sigmas. Se cuentan los cierres que quedan dentro de las bandas y el ancho de banda.',
      'Con una sigma, las bandas abrazan el precio y muchos cierres quedan fuera.',
      'Con tres sigmas, casi todo queda dentro, pero las bandas avisan poco. Las dos sigmas de Bollinger son el punto de equilibrio.',
    ],
  },
  {
    id: 's36', ch: 4, src: ['Parte 4 · Tabla comparativa'], title: '¿Cuándo usar cada indicador?',
    steps: [
      'La EMA 50 y 200 miden la dirección de la tendencia; el RSI, la velocidad del movimiento; el MACD, si el impulso se acelera o se apaga; y las Bandas de Bollinger, la volatilidad.',
      'Ninguno es superior a los demás: cada uno mide una dimensión distinta, y su valor aparece cuando se usan juntos, como en el caso aplicado del siguiente capítulo.',
    ],
  },

  // ---------------- 5 · El último paso ----------------
  {
    id: 's37', ch: 5, src: ['Parte 5'], title: 'El último paso',
    steps: [
      'Capítulo 5. Todo lo anterior tiene un propósito concreto: decidir un precio específico para comprar y ejecutar bien la compra en la plataforma de tu casa de bolsa, la del Módulo 2.',
    ],
  },
  {
    id: 's38', ch: 5, src: ['Parte 5 · Orden limitada contra orden a mercado', 'Gráfico 11'], title: 'Orden a mercado contra orden limitada',
    steps: [
      'La orden a mercado compra de inmediato al mejor precio disponible en ese instante, sin garantía de cuál será. Si pides 900 acciones y en el primer precio sólo hay 300, el resto se llena más caro.',
      'Eso es el deslizamiento: el precio promedio pagado es la suma de cada lote por su precio entre el total de acciones, y sale más alto de lo que veías en pantalla. Pasa sobre todo en momentos de alta volatilidad, como justo después de una noticia.',
      'La orden limitada fija el precio máximo: sólo se ejecuta a ese precio o a uno mejor; si el mercado nunca llega, no se ejecuta. Es decirle al vendedor de mangos «te compro el kilo, pero sólo si me lo dejas en 25 pesos o menos». Aplica en GBM y en cualquier casa de bolsa: cambia el botón, no el principio.',
    ],
  },
  {
    id: 's39', ch: 5, src: ['Parte 5 · Caso aplicado', 'Gráfico 15'], title: 'Caso aplicado: seis señales',
    steps: [
      'El caso que integra todo. Primera señal, la tendencia: en Trigal la EMA 50 lleva semanas por encima de la EMA 200.',
      'Segunda: el precio regresa a un soporte en 100 pesos que ya respetó dos veces; es el antiguo techo, que ahora funciona como piso.',
      'Tercera: el RSI está en 34, cerca de la sobreventa, sin divergencia bajista.',
      'Cuarta: justo sobre el soporte aparece un martillo.',
      'Quinta: el histograma del MACD es negativo pero empieza a encogerse: el impulso bajista se agota.',
      'Sexta: el volumen del día del martillo es más del doble del promedio de los diez días anteriores.',
      'Ninguna señal sola, sino las seis juntas, dan la confianza para colocar una orden limitada en el soporte, con el stop loss un poco debajo del martillo. En las semanas siguientes, Trigal regresó a la resistencia de 112.',
    ],
  },
  {
    id: 's40', ch: 5, src: ['Parte 5 · Relación riesgo/beneficio', 'Gráfico 16'], title: 'La relación riesgo/beneficio',
    steps: [
      'Antes de cualquier orden se calcula cuánto arriesgas y cuánto puedes ganar. Compras en 100 y pones el stop loss en 96: arriesgas 4 pesos. El objetivo es la siguiente resistencia, 112: puedes ganar 12.',
      'La fórmula: objetivo menos entrada, entre entrada menos stop. 12 entre 4 igual a 3. Se escribe 1:3: por cada peso que arriesgas buscas ganar tres.',
      'Con 1:3 basta acertar una de cada cuatro veces para no perder, sin contar comisiones: uno entre uno más tres, 25 %. Por eso muchos profesionales no entran con menos de 1:2: la estrategia puede ser rentable aunque aciertes menos de la mitad. Como la feria donde jugar cuesta 4 y ganar paga 12.',
    ],
  },
  {
    id: 's41', ch: 5, src: ['Parte 5 · Regla del 1 % al 2 %'], title: 'La regla del 1 % al 2 %',
    steps: [
      'La gestión de capital decide cuánto arriesgar en cada operación: no más del 1 al 2 % del portafolio, por muy convencido que estés. Con 100,000 pesos y la regla del 1 %, el riesgo máximo es 1,000 pesos.',
      'Si el stop está a 4 pesos de la entrada, el tamaño máximo es 1,000 entre 4: 250 acciones. Ojo con la confusión común: la posición vale 25,000 pesos, el 25 % del portafolio; el 1 % es lo que arriesgas, no lo que compras.',
      'La razón matemática: las pérdidas grandes cuestan desproporcionadamente más. Perder 10 % pide ganar 11.1 % para regresar; perder 50 % pide ganar 100 %. Limitar el riesgo por operación es lo que más protege tu capital.',
    ],
  },
  {
    id: 's42', ch: 5, src: ['Parte 5 · Riesgo/beneficio y tamaño de posición'], title: 'Cómo impacta · riesgo y tamaño',
    steps: [
      'Simulador: capital, porcentaje de riesgo, entrada, stop y objetivo. Calcula la relación, el número de acciones, el monto y el porcentaje mínimo de aciertos.',
      'El caso del documento: 100,000 pesos, 1 %, entrada 100, stop 96, objetivo 112. Relación 1:3 y 250 acciones.',
      'Si el stop se aleja a 92, el riesgo por acción se duplica: sólo caben 125 acciones y la relación baja a 1:1.5. Un stop lejano no arriesga más dinero: compra menos acciones.',
    ],
  },
  {
    id: 'o11', ch: 5, opt: 'gestion', src: ['Parte 5 · Trailing stop'], title: 'El stop loss dinámico (trailing stop)',
    steps: [
      'El trailing stop se ajusta solo hacia arriba cuando el precio sube, pero nunca baja. Su regla: stop de hoy igual al mayor entre el stop de ayer y el precio máximo alcanzado menos una distancia fija.',
      'Así va asegurando parte de la ganancia sin que tengas que vigilar todo el día. Como la cuerda de seguridad de una escalera que se acorta con cada escalón, pero nunca se afloja. La mayoría de las casas de bolsa mexicanas permite programarlo.',
    ],
  },
  {
    id: 'o12', ch: 5, opt: 'gestion', src: ['Parte 5 · El caso espejo'], title: 'El caso espejo: señales de venta',
    steps: [
      'Las seis señales al revés: la EMA 50 cruza por debajo de la EMA 200; el precio llega a una resistencia respetada; el RSI muestra divergencia bajista; aparece una estrella fugaz o una envolvente bajista; el histograma del MACD encoge su lado positivo; y hay volumen alto en la vela de reversión.',
      'Ninguna sola justifica vender, y la salida también va con orden limitada. Tratar la venta con el mismo rigor que la compra, y no como una reacción emocional tardía, separa a los inversionistas consistentes de los que no lo son.',
    ],
  },
  {
    id: 'o13', ch: 5, opt: 'disciplina', src: ['Parte 5 · Backtesting', 'Cuándo no operar', 'Diario de trading'], title: 'Probar, registrar y saber esperar',
    steps: [
      'Backtesting: aplicar una regla, por ejemplo comprar en cada cruce dorado confirmado por un martillo, sobre datos históricos, para ver cuántas veces habría funcionado. Es probarse la ropa antes de comprarla. Pero lo que funcionó en el pasado no garantiza el futuro.',
      'Cuándo es mejor no operar: días de muy bajo volumen, como antes de un festivo; justo antes de un reporte trimestral; o en periodos de alta incertidumbre macro. Como no manejar en una tormenta aunque tu coche esté perfecto.',
      'El diario de trading registra cada operación. El ejemplo del documento: 15 de marzo de 2026, cruce dorado más martillo sobre soporte, entrada 100, stop 96, objetivo 112, relación 1:3, 250 acciones, cerrada en 109. Resultado: 9 pesos por 250 acciones, más 2,250 pesos, 2.25 veces lo arriesgado.',
    ],
  },
  {
    id: 'o14', ch: 5, opt: 'disciplina', src: ['Parte 5 · Recomendaciones', 'Preguntas frecuentes'], title: 'Al iniciar una posición',
    steps: [
      'Recomendaciones: entra en dos o tres compras parciales, no de golpe; que la señal técnica sea consistente con el análisis fundamental y el ciclo; define el stop antes de comprar; anota la razón de cada entrada; compárate contra un índice; y revisa si las señales que te hicieron entrar siguen vigentes, sin «casarte» con la posición.',
      'Preguntas frecuentes: no necesitas las 16 herramientas; los analistas consistentes usan de tres a cinco que conocen a fondo. Si dos indicadores se contradicen, manda la temporalidad más amplia; ante la duda, espera. Y dominarlas toma meses de estudio, backtesting y diario, mejor primero con práctica simulada.',
    ],
  },

  // ---------------- 6 · Cierre ----------------
  {
    id: 's43', ch: 6, src: ['Gráfico 12'], title: 'El proceso en seis pasos',
    steps: [
      'El proceso completo: identificar la tendencia, ubicar soportes y resistencias, confirmar con EMA, RSI y MACD, buscar un patrón de vela, verificar el volumen y colocar una orden limitada.',
      'Y antes de colocarla, el tamaño de posición, el stop y la relación riesgo/beneficio. La paciencia también es una decisión activa.',
    ],
  },
  {
    id: 's44', ch: 6, src: ['Anexo: checklist'], title: 'Checklist antes de cualquier orden',
    steps: [
      'Diez preguntas antes de cualquier orden: tendencia, nivel de entrada, volumen, RSI y divergencias, patrón de vela, MACD y Bollinger.',
      'Y las cuatro de disciplina: riesgo/beneficio de al menos 1:2, tamaño con la regla del 1 al 2 %, stop decidido antes de entrar, y coherencia con el análisis fundamental y el ciclo. Si varias respuestas son no, esperar es válido.',
    ],
  },
  {
    id: 's45', ch: 6, src: ['Anexo: glosario de fórmulas'], title: 'Las fórmulas de hoy',
    steps: [
      'Todas las fórmulas de hoy en una sola pantalla: medias móviles, RSI, MACD, Bollinger, OBV, VWAP, Fibonacci, riesgo/beneficio y tamaño de posición. Cada una ya la vimos dibujada.',
    ],
  },
  {
    id: 's46', ch: 6, src: ['Tabla maestra de referencia rápida'], title: 'Las 16 herramientas',
    steps: [
      'La tabla maestra: las 16 herramientas del documento y qué te dice cada una, para tenerla a la mano antes de analizar cualquier gráfica.',
    ],
  },
  {
    id: 's47', ch: 6, src: ['Conclusión'], title: 'El Módulo 5 completo',
    steps: [
      'Con esto se completa el Módulo 5: el análisis macroeconómico dice qué pasa en la economía, el fundamental si una empresa vale lo que cuesta, y el técnico cuándo es el mejor momento para entrar o salir. Se complementan; ignorar uno deja parte de la decisión al azar.',
      'Si sólo recuerdas dos ideas: ninguna señal técnica funciona el cien por ciento de las veces, y por eso la gestión de riesgo, el tamaño, el stop y la relación riesgo/beneficio, no es opcional: es la condición de supervivencia.',
      'Lo que sigue es practicar: abre una plataforma como TradingView, observa gráficas reales varias semanas antes de arriesgar dinero, lleva tu diario desde la primera operación simulada y revisa con honestidad qué te funciona.',
    ],
  },
  {
    id: 's48', ch: 6, src: ['Referencias'], title: 'Fuentes',
    steps: [
      'Estas son las fuentes del documento de hoy, en formato APA, más las que se agregaron al verificar las fórmulas: Wilder para el RSI, Appel para el MACD y Bollinger para sus bandas.',
    ],
  },
  {
    id: 's49', ch: 6, src: ['cierre'], title: 'Fin',
    steps: [
      'Fin de la Parte 3 y del Módulo 5. Ya sabemos leer el entorno, valuar una empresa y elegir el momento, siempre protegiendo el capital. Nos vemos en el Módulo 6.',
    ],
  },
];

export const MENU = ['s01', 's03', 's04', 's06', 's08', 's09', 's10', 's11', 's12', 's14', 's15', 's17', 's18', 's19', 's21', 's25', 's26', 's30', 's33', 's34', 's38', 's39', 's40', 's41', 's43', 's44'];
export const SKIP = {};
export const DOM_NODES = [];
export const DYN_SETS = {};

// ---------------- Estudio: glosario por escena y preguntas de repaso ----------------
export const STUDY = {
  s06: { terms: [['Vela japonesa', 'Resume un periodo con cuatro precios: apertura, máximo, mínimo y cierre (OHLC).'], ['Cuerpo y mechas', 'El cuerpo va de la apertura al cierre; las mechas o sombras llegan al máximo y al mínimo.']], qa: [['Abre en 100, toca 103 y 98 y cierra en 101.5: ¿de qué color es la vela y dónde terminan sus mechas?', 'Verde (cerró arriba de donde abrió); mechas en 103 y 98.']] },
  s07: { terms: [['Gráfica de líneas', 'Une sólo los precios de cierre.']] },
  o01: { terms: [['Heikin-Ashi', 'Cierre = (A + Máx + Mín + C) ÷ 4; apertura = punto medio de la vela Heikin-Ashi anterior.'], ['Renko', 'Ladrillos de tamaño fijo que se dibujan sólo cuando el precio se mueve esa cantidad; ignora el tiempo.']] },
  s08: { terms: [['Tendencia alcista', 'Máximos y mínimos cada vez más altos.'], ['Tendencia bajista', 'Máximos y mínimos cada vez más bajos.'], ['Tendencia lateral', 'El precio se mueve en un rango.']] },
  o02: { terms: [['Teoría de Dow', 'Ideas de Charles Dow (1900-1902) ordenadas por Hamilton y Rhea: fundamento histórico del análisis técnico.'], ['Fases', 'Acumulación, participación pública y distribución.']] },
  s09: { terms: [['Temporalidad (timeframe)', 'Tiempo que representa cada vela: mensual, semanal, diaria, 4 horas, 1 hora, 1 minuto.']], qa: [['Lunes abre en 50; en la semana el máximo es 54 y el mínimo 48; el viernes cierra en 52. ¿Cómo es la vela semanal?', 'A 50 · Máx 54 · Mín 48 · C 52, verde.']] },
  s10: { terms: [['Soporte', 'Nivel donde la fuerza compradora ha detenido las caídas.'], ['Resistencia', 'Nivel donde la fuerza vendedora ha frenado las subidas.'], ['Cambio de polaridad', 'Una resistencia rota con fuerza tiende a volverse soporte (y al revés).']] },
  s11: { terms: [['Volumen', 'Cantidad de acciones negociadas en el periodo.'], ['Falso rompimiento', 'Rompimiento sin volumen que se regresa.']] },
  o04: { terms: [['OBV', 'OBV hoy = OBV ayer ± volumen de hoy (+ si cerró al alza, − si cerró a la baja). Granville, 1963.']], qa: [['OBV 1,000; hoy cierra al alza con volumen 300 y mañana a la baja con 200: ¿OBV?', '1,300 y luego 1,100.']] },
  o05: { terms: [['VWAP', 'Σ(precio típico × volumen) ÷ Σ volumen, desde el inicio de la sesión.'], ['Precio típico', '(Máximo + mínimo + cierre) ÷ 3.']] },
  o06: { terms: [['Revenge trading', 'Operar por venganza para recuperar una pérdida.'], ['FOMO', 'Fear of missing out: miedo a quedarse fuera.']] },
  s14: { terms: [['Media móvil simple (SMA)', 'Suma de los últimos N cierres ÷ N; todos pesan igual.']], qa: [['Cierres 10, 11, 12, 13, 14: ¿SMA de 5? Si mañana cierra en 16, ¿la nueva?', '12; luego (11 + 12 + 13 + 14 + 16) ÷ 5 = 13.2.']] },
  s15: { terms: [['Media móvil exponencial (EMA)', 'EMA hoy = k × precio + (1 − k) × EMA ayer, con k = 2 ÷ (N + 1).']], qa: [['¿Cuánto vale k para la EMA 50 y para la EMA 200?', '2 ÷ 51 ≈ 3.9 % y 2 ÷ 201 ≈ 1 %.']] },
  s17: { terms: [['Cruce dorado (Golden Cross)', 'La media de 50 cruza por encima de la de 200.'], ['Cruce de la muerte (Death Cross)', 'La media de 50 cruza por debajo de la de 200.']] },
  s18: { terms: [['RSI', 'Índice de Fuerza Relativa de Wilder (1978): oscilador de 0 a 100, normalmente de 14 periodos.'], ['RS', 'Promedio de ganancias ÷ promedio de pérdidas (cada promedio divide entre los 14 periodos).']] },
  s19: { terms: [['Sobrecompra / sobreventa', 'RSI arriba de 70 / abajo de 30.'], ['Suavizado de Wilder', 'Promedio nuevo = (anterior × 13 + dato de hoy) ÷ 14.']], qa: [['Ganancia promedio 1.2 y pérdida promedio 0.6: ¿RSI?', 'RS = 2 → 100 − 100 ÷ 3 = 66.7.']] },
  s21: { terms: [['Divergencia bajista', 'Precio con máximo más alto y RSI con máximo más bajo.'], ['Divergencia alcista', 'Precio con mínimo más bajo y RSI con mínimo más alto.']] },
  s22: { terms: [['Testeo (pullback)', 'Regreso al nivel roto para comprobar que ahora funciona como soporte.']] },
  s23: { terms: [['Stop loss', 'Orden de salida de emergencia en un precio decidido de antemano.'], ['Parálisis por análisis', 'Tantos indicadores que se contradicen y no dejan decidir.']] },
  o07: { terms: [['Retroceso de Fibonacci', 'Nivel = máximo − (máximo − mínimo) × porcentaje (23.6, 38.2, 50, 61.8 y 78.6 %).']], qa: [['Subió de 80 a 120: ¿dónde queda el 61.8 %?', '120 − 40 × 0.618 = 95.28.']] },
  o08: { terms: [['Fuerza relativa comparada', 'Línea del cociente precio de la acción ÷ nivel del índice.'], ['Correlación', 'Qué tanto se mueven juntos dos activos (de −1 a 1).']] },
  s25: { terms: [['Munehisa Homma', 'Comerciante de arroz de Sakata (siglo XVIII), pionero del análisis del sentimiento.'], ['Steve Nison', 'Introdujo las velas en Occidente con su libro de 1991.']] },
  s26: { terms: [['Martillo', 'Cuerpo pequeño arriba y sombra inferior ≥ 2 veces el cuerpo, tras una caída.'], ['Doji', 'Apertura ≈ cierre: indecisión.'], ['Envolvente alcista', 'Dos velas: la verde envuelve el cuerpo de la roja anterior.'], ['Estrella fugaz', 'Cuerpo pequeño abajo y sombra superior larga, tras una subida.']] },
  o09: { terms: [['Estrella del amanecer', 'Roja larga, pequeña de indecisión y verde larga.'], ['Tres soldados blancos', 'Tres velas verdes largas seguidas, cada una cerrando más alto.']] },
  o10: { terms: [['Bandera', 'Consolidación breve e inclinada contra la tendencia.'], ['Triángulo', 'Rango que se comprime entre dos líneas que convergen.']] },
  s30: { terms: [['MACD', 'EMA(12) − EMA(26) (Appel, finales de los setenta).'], ['Línea de señal', 'EMA(9) de la línea MACD.'], ['Histograma', 'MACD − señal.']] },
  s31: { qa: [['EMA 12 = 105.40 y EMA 26 = 103.10: ¿MACD?', '2.30.']] },
  s33: { terms: [['Bandas de Bollinger', 'Media de 20 ± 2 desviaciones estándar.'], ['Desviación estándar (σ)', 'Raíz del promedio de los desvíos al cuadrado.']] },
  s34: { terms: [['Squeeze', 'Las bandas se juntan: volatilidad baja que suele anteceder un movimiento fuerte.']], qa: [['Media 50 y σ 1.50: ¿bandas?', '53 y 47.']] },
  s38: { terms: [['Orden a mercado', 'Se ejecuta ya, al mejor precio disponible.'], ['Orden limitada', 'Sólo se ejecuta al precio fijado o a uno mejor.'], ['Deslizamiento (slippage)', 'Diferencia entre el precio esperado y el realmente pagado.']] },
  s40: { terms: [['Relación riesgo/beneficio', '(Objetivo − entrada) ÷ (entrada − stop); 3 se escribe 1:3.']], qa: [['Entrada 50, stop 48, objetivo 56: ¿relación?', '6 ÷ 2 = 3 → 1:3.']] },
  s41: { terms: [['Tamaño de posición', '(Capital × % de riesgo) ÷ distancia al stop.']], qa: [['Capital 50,000, riesgo 2 %, stop a 5 pesos: ¿cuántas acciones?', '1,000 ÷ 5 = 200 acciones.']] },
  o11: { terms: [['Trailing stop', 'Stop que sube con el precio y nunca baja.']] },
  o13: { terms: [['Backtesting', 'Probar una regla con datos históricos.'], ['Diario de trading', 'Registro de cada operación: señal, tamaño, riesgo/beneficio y resultado.']] },
};

export const REVIEW = [
  'RSI (precisión al documento): en la fórmula de Wilder el promedio de ganancias y el de pérdidas dividen entre los 14 periodos (los días sin subida o sin bajada cuentan como cero), no entre los días que subió o bajó. La frase del documento «promedio de ganancia de 1.2 pesos en los días que subió» sólo da RS = 2 si hubo tantos días de subida como de bajada. Ejemplo: 8 subidas de 1.2 y 6 bajadas de 0.6 → promedios 0.686 y 0.257 → RS 2.67 → RSI 72.7. La presentación usa el ejemplo como promedios sobre 14 periodos (RS 2 → 66.7) y explica la regla. Después del arranque, Wilder suaviza: (anterior × 13 + hoy) ÷ 14.',
  'RSI: el documento no menciona al creador. Se agregó J. Welles Wilder Jr. (1978).',
  'Relación riesgo/beneficio: la fórmula del documento, (objetivo − entrada) ÷ (entrada − stop) = 12 ÷ 4 = 3, en rigor es beneficio ÷ riesgo; la notación 1:3 (riesgo:beneficio) sí es la habitual. Se agregó: con 1:3 basta acertar más del 25 % para no perder (1 ÷ (1 + 3)), sin contar comisiones.',
  'Regla del 1 %: 100,000 × 1 % = 1,000 ÷ 4 = 250 acciones (correcto). Se agregó que la posición vale 25,000 pesos (25 % del portafolio): el 1 % es lo que se arriesga, no lo que se compra.',
  'Diario de trading: el documento no calcula el resultado. Cerrada en 109 → (109 − 100) × 250 = +2,250 pesos = 2.25 veces el riesgo de 1,000.',
  'Fuerza relativa comparada: el documento dice «dividiendo el rendimiento de la acción entre el rendimiento del índice» (15 % ÷ 5 % = 3). Ese cociente falla si el índice rinde 0 % o negativo. La práctica es la línea de cociente precio ÷ índice: 1.15 ÷ 1.05 = 1.095 → 9.5 % mejor que el mercado. La presentación usa la línea de cociente.',
  'Fibonacci: 61.8 % ≈ 89 ÷ 144, 38.2 % ≈ 34 ÷ 89, 23.6 % ≈ 21 ÷ 89 y 78.6 % = √0.618. El 50 % no viene de la sucesión (es una convención heredada de la Teoría de Dow). Ejemplo de la presentación: 80 → 120 da 110.56 · 104.72 · 100 · 95.28 · 88.56.',
  'Gráficos 6, 10 y 15 del documento: las medias móviles y las bandas se desploman a ≈ 50-65 en ambos extremos (efecto de calcular con relleno de ceros). La presentación calcula EMA, SMA y bandas sólo donde hay datos suficientes, como lo hacen las plataformas.',
  'Gráfico 9 del documento: el MACD muestra picos de ≈ 25-30 en las orillas que no corresponden al precio (mismo efecto de bordes). La presentación lo recalcula.',
  'Gráfico 8 del documento: la «envolvente alcista» se dibuja con una sola vela; el patrón necesita dos (la verde envuelve a la roja anterior). Gráfico 14: la «estrella del amanecer» aparece en desorden (vela pequeña primero); el orden correcto es roja larga → pequeña → verde larga. La presentación los redibuja.',
  'Cruce dorado: la definición clásica usa medias simples (SMA) de 50 y 200; el documento usa EMA, que también es común. La presentación lo menciona.',
  'MACD: el histograma lo agregó Thomas Aspray en 1986 (dato de contexto, no está en el documento).',
  'Homma: se presenta como tradición. Los historiadores señalan que el dibujo de velas tal como hoy lo conocemos se difundió después de Homma, a partir de sus principios; «La fuente del oro» (1755) se le atribuye.',
  'Referencias del documento al Módulo 6 como ya estudiado (perfiles de inversionista, DALBAR, Dollar Cost Averaging, diversificación) y al «Manual Práctico de Decisión del Módulo 5»: como el Módulo 6 viene después, la presentación dice «lo verás en el Módulo 6». Confirmar si el manual existe.',
  'Datos de Trigal: serie ficticia y reproducible (src/data.js, semilla fija). En el martillo del caso aplicado: RSI 33.9 (se dice «34»), EMA 50 por encima de la EMA 200 durante los 60 días previos, histograma del MACD negativo que se encoge, volumen 2.3 veces el promedio de 10 días; el soporte de 100 se respetó dos veces antes. Cifras verificadas con node tools/tatest.mjs.',
  'Apariencia de la plataforma: se recrea con los colores por defecto de TradingView (velas #089981 / #F23645; RSI #7E57C2 con 70/30; MACD #2962FF, señal #FF6D00 e histograma #26A69A · #B2DFDB · #FFCDD2 · #FF5252; Bollinger base #2962FF, superior #F23645, inferior #089981). Sin logotipos ni capturas.',
  'Simuladores con supuestos explícitos: laboratorio de velas (reglas: doji si el cuerpo ≤ 10 % del rango; martillo / estrella si la sombra ≥ 2 veces el cuerpo y la contraria corta); simple contra exponencial; RSI (promedios directos); MACD y Bollinger sobre Trigal; riesgo y tamaño (acciones enteras, sin comisiones).',
  'Temas complementarios apagados por defecto (Heikin-Ashi y Renko, Teoría de Dow, multitemporalidad, OBV y VWAP, sesgos, Fibonacci, fuerza relativa y correlación, más patrones, trailing stop y caso espejo, backtesting y diario): se prenden en el selector del inicio o en el Índice.',
  'Dinámica de la clase: pendiente de que el autor la defina (igual que la de la Parte 2). El cuadrito de participaciones (R ruleta, M marcador, T temporizador; $15 por participación) ya está disponible.',
];

export const REFERENCES = [
  'AnalystPrep. (s.f.-a). Key technical analysis indicators | CFA Level 1 guide.',
  'AnalystPrep. (s.f.-b). Trend, support & resistance lines | CFA Level 1.',
  'Appel, G. (2005). Technical analysis: Power tools for active investors. FT Prentice Hall.',
  'Bollinger, J. (2001). Bollinger on Bollinger Bands. McGraw-Hill.',
  'Bonigala, M. (s.f.). History of Japanese candlestick analysis.',
  'CFA Institute. (2022). Technical analysis revisited: Moving averages = above average returns? Enterprising Investor Blog.',
  'CFA Institute. (s.f.). Risk management: An introduction.',
  'CME Group. (s.f.). VWAP: Volume Weighted Average Price.',
  'Comisión Nacional Bancaria y de Valores. (s.f.). Casas de bolsa.',
  'DayTradingToolkit. (2026). RSI, MACD & Bollinger Bands: When they help (and when they lie).',
  'Dow, C. H. (1900-1902). Editoriales publicados en The Wall Street Journal.',
  'EBC Financial Group. (2025). Steve Nison\'s lessons on Japanese candlesticks.',
  'Financial Modeling Prep. (s.f.). Technical analysis 101: Understanding support and resistance.',
  'Forbes. (2008). Systems to lick the market.',
  'FTMO. (s.f.). Technical analysis: History of candlestick charts.',
  'Granville, J. E. (1963). Granville\'s new key to stock market profits. Prentice-Hall.',
  'Longbridge. (2026). US stock technical indicators: A guide to RSI, MACD, and Bollinger Bands.',
  'Nison, S. (1991). Japanese candlestick charting techniques. New York Institute of Finance.',
  'TradingSim. (s.f.). Stock trading indicators.',
  'Van Tharp Institute. (s.f.). Position sizing strategies.',
  'Verified Investing. (s.f.). From the shogunate to Wall St: The history of candlestick charts.',
  'Wilder, J. W., Jr. (1978). New concepts in technical trading systems. Trend Research.',
  'Zerodha Varsity. (s.f.). Indicators part 2: MACD, Bollinger Bands & trading signals.',
];
