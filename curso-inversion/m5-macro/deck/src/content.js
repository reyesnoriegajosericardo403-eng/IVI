// Guion único (fuente de verdad) del Módulo 5 · Parte 1 «Análisis macroeconómico». steps[0] = al llegar; steps[i] = clic i.
// src = parte del documento «Módulo 5 · Parte 1 · Análisis macroeconómico (extenso)» o «dinámica».
// ch = capítulo: 0 apertura · 1 ciclos · 2 indicadores · 3 eventos · 4 macro → empresa · 5 ★ curva · 6 ★ indicadores líderes · 7 cierre
// opt = tema complementario (se prende o se apaga en el selector de temas y en el Índice; apagado se salta solo).
export const CHAPTERS = [
  { key: 'apertura', name: 'Apertura', color: '#0A2B42' },
  { key: 'ciclos', name: 'Ciclos económicos', color: '#2E9E7A' },
  { key: 'indicadores', name: 'Indicadores macroeconómicos', color: '#3FA9F5' },
  { key: 'eventos', name: 'Eventos que también afectan', color: '#E8632F' },
  { key: 'empresa', name: 'De la macro a la empresa', color: '#D9A441' },
  { key: 'curva', name: 'Curva de rendimientos', color: '#7B5BD6' },
  { key: 'lideres', name: 'Indicadores líderes', color: '#20B486' },
  { key: 'cierre', name: 'Cierre', color: '#0A2B42' },
];

// Temas complementarios (botones del selector). on = encendido por defecto.
export const OPTS = [
  { k: 'sorpresa', name: 'Sorpresa vs. consenso', sub: 'Por qué el mercado reacciona a lo inesperado', ch: 2, ic: 'news', on: false },
  { k: 'pibreal', name: 'PIB real y brecha del producto', sub: 'Nominal, real y potencial', ch: 2, ic: 'chart', on: false },
  { k: 'fiscal', name: 'Política fiscal', sub: 'Gasto, impuestos y la reforma de 2017', ch: 2, ic: 'bank', on: false },
  { k: 'volcker', name: 'La Era Volcker', sub: 'Tasas de 19 % para vencer la inflación', ch: 2, ic: 'bolt', on: false },
  { k: 'crisis', name: 'Cinco crisis', sub: 'Puntocom, 2008, Taper Tantrum, COVID y 2022', ch: 2, ic: 'zigzag', on: false },
  { k: 'tequila', name: 'Efecto Tequila', sub: 'La crisis mexicana de 1994-1995', ch: 2, ic: 'flag', on: false },
  { k: 'curva', name: 'Curva de rendimientos', sub: 'La alarma de recesión del mercado de bonos', ch: 5, ic: 'percent', on: false },
  { k: 'lei', name: 'Indicadores líderes', sub: 'Líderes, coincidentes y rezagados', ch: 6, ic: 'clock', on: false },
];
// Dominós extra (los dos de ciclos siempre van). Con los de inflación y tasas se completan las 4 participaciones.
export const DOMS = [
  { k: 'dom_pib', name: 'Dominó del PIB', sub: 'El PIB crece 5 %', on: false },
  { k: 'dom_inf', name: 'Dominó de la inflación', sub: 'La inflación sube a 9 %', on: true },
  { k: 'dom_tasa', name: 'Dominó de las tasas', sub: 'Banxico sube la tasa a 11 %', on: true },
  { k: 'dom_des', name: 'Dominó del desempleo', sub: 'El desempleo sube a 8 %', on: false },
  { k: 'dom_geo', name: 'Dominó del petróleo', sub: 'El petróleo llega a 130 dólares', on: false },
];

export const SLIDES = [
  // ---------------- 0 · Apertura ----------------
  {
    id: 's01', ch: 0, src: ['portada'], title: 'Análisis macroeconómico',
    steps: [
      'Bienvenidos al Módulo 5. Hoy empezamos la primera de tres partes: el análisis macroeconómico, el clima en el que viven todas las empresas.',
      'VALU se pone la corbata de economista: hoy vamos a recorrer la ciudad de la economía y a mover sus palancas con nuestras propias manos.',
    ],
  },
  {
    id: 's02', ch: 0, src: ['Sección 1'], title: 'El Módulo 5 en tres partes',
    steps: [
      'El Módulo 5 tiene tres presentaciones: hoy, análisis macroeconómico; después, análisis fundamental; y al final, análisis técnico.',
      'Es el enfoque top-down, de lo general a lo particular: primero el entorno, luego la empresa, y al final el momento de comprar o vender. Así ordena el CFA Institute su currículo.',
      'Hoy nos quedamos arriba, en el clima. La pregunta que vamos a repetir toda la clase: ¿qué hago con mi dinero, y por qué, dado lo que está pasando en la economía?',
    ],
  },
  {
    id: 's03', ch: 0, src: ['guía del instructor'], title: 'Hoy vemos…',
    steps: [
      'Antes de empezar, elijo los temas complementarios de hoy. Los apagados se saltan solos; con el botón Índice puedo regresar aquí o brincar a cualquier escena.',
    ],
  },
  {
    id: 's04', ch: 0, src: ['Introducción'], title: 'Ninguna empresa vive en el vacío',
    steps: [
      'Esta es nuestra ciudad. Cada torre es un sector de la bolsa: crece si sus acciones suben y se encoge si bajan. Y ninguna de esas empresas vive en el vacío.',
      'Vende a consumidores cuyo ingreso depende del empleo. Si el empleo cae, sus ventas caen.',
      'Se financia con deuda cuyo costo depende de las tasas de interés, y compra insumos cuyo precio depende de la inflación.',
      'Y su acción se negocia en un mercado que sube y baja con el ciclo económico. Por eso la macro no es una materia aparte: es el techo bajo el que vive toda decisión de inversión.',
    ],
  },

  // ---------------- 1 · Ciclos económicos ----------------
  {
    id: 's05', ch: 1, src: ['Parte 1'], title: 'Capítulo 1 · Ciclos económicos',
    steps: [
      'Capítulo uno: los ciclos económicos.',
      'La economía no crece en línea recta: respira. Hoy vamos a ver en qué fase está, qué le pasa a la bolsa en cada una y qué sectores conviene favorecer o evitar.',
    ],
  },
  {
    id: 's06', ch: 1, src: ['Parte 1'], title: '¿Qué es un ciclo económico?',
    steps: [
      'Un ciclo económico son las subidas y bajadas recurrentes y naturales de la actividad económica alrededor de su tendencia de crecimiento de largo plazo.',
      'En Estados Unidos, la autoridad que fecha las recesiones es el NBER. Y no usa sólo la regla de «dos trimestres con PIB negativo»: evalúa qué tan profunda, qué tan extendida y cuánto dura la caída.',
      'Para invertir, memorizar definiciones sirve de poco. Lo que mueve tu cartera es saber qué sectores favorecer y cuáles evitar en cada fase, con evidencia histórica.',
    ],
  },
  {
    id: 's07', ch: 1, src: ['Parte 1', 'tabla resumen'], title: 'Las cuatro fases',
    steps: [
      'El CFA Institute divide el ciclo en cuatro fases. Vamos a recorrerlas con la ciudad.',
      'Expansión: el PIB crece, la gente consume, hay crédito y empleo. En la bolsa, mercado alcista, con consumo discrecional, tecnología e industriales al frente.',
      'Auge o desaceleración: las fábricas al límite, presiones de inflación y el banco central sube tasas. La bolsa se vuelve volátil y rota hacia energía, materiales y defensivos.',
      'Recesión: cae el consumo y sube el desempleo. Mercado bajista: consumo básico, salud y servicios públicos aguantan mejor que el resto.',
      'Recuperación: la economía toca fondo y se reactiva con tasas bajas y estímulos. El desempleo sigue alto, pero la bolsa ya sube con fuerza.',
    ],
  },
  {
    id: 'd01', ch: 1, src: ['dinámica'], title: 'Dinámica · Efecto dominó',
    steps: [
      'Ahora ustedes. La dinámica se llama Efecto dominó: formen equipos de dos. La ruleta va a elegir a cuatro equipos durante la clase; cada participación vale quince pesos.',
      'Cómo se juega: les doy una situación. En cinco minutos arman una cadena de fichas: la situación empuja a la sociedad, a las empresas, a tu portafolio y a tus finanzas personales. Si encuentran más fichas, mejor.',
      'Las dos primeras participaciones son de ciclos económicos. Después de cada dominó vemos en el simulador qué pasa en realidad. ¡Que gire la ruleta!',
    ],
  },
  {
    id: 'd02', ch: 1, src: ['dinámica'], title: 'Efecto dominó · Recesión',
    steps: [
      'Situación: llega una recesión. La economía se contrae dos trimestres seguidos y las empresas dejan de contratar. Tienen cinco minutos.',
      'Tiempo. Que el equipo derribe sus fichas: sociedad, empresas, tu portafolio y tus finanzas. Si se les pasó una ficha, la cadena de VALU ayuda.',
    ],
  },
  {
    id: 'd03', ch: 1, src: ['dinámica'], title: 'Efecto dominó · Recuperación',
    steps: [
      'Situación: la economía tocó fondo. Banxico baja las tasas y el gobierno anuncia estímulos. ¿Qué pasa cuando empieza la recuperación? Cinco minutos.',
      'Tiempo. Segundo equipo: derriben su cadena. Fíjense en qué ficha se mueve primero y cuál al último.',
    ],
  },
  {
    id: 's08', ch: 1, src: ['Parte 1', 'Fidelity AART'], title: 'Cómo impacta · Simulador del ciclo',
    steps: [
      'Ahora sí, la realidad. Este tablero tiene las mismas cuatro fichas del dominó: sociedad, empresas, tu portafolio y tus finanzas. A la derecha, cada sector de la bolsa y los bonos. Puedo mover la fase a mano en cualquier momento.',
      'Expansión: las torres cíclicas crecen más que las defensivas, el desempleo baja y el portafolio gana.',
      'Auge: la inflación aprieta y el banco central sube la tasa. Casi todo se frena; energía aguanta gracias al petróleo y los bonos largos sufren.',
      'Recesión: los cíclicos se desploman, los defensivos apenas se mueven y el desempleo sube. Ojo: los bonos suben porque las tasas bajan.',
      'Recuperación: con tasas bajas, la bolsa rebota aunque el desempleo siga alto. La bolsa mira hacia adelante. Muevan la fase y pregunten: ¿cuál ficha del dominó se parecía a esto?',
    ],
  },
  {
    id: 's09', ch: 1, src: ['Parte 1', 'gráfico 1'], title: 'El reloj del ciclo',
    steps: [
      'Este es el reloj del ciclo de Fidelity, con datos desde 1962: en cada fase, ciertos sectores tienden a liderar.',
      'Inclinar la cartera hacia los sectores que llevan el viento a favor se llama asignación táctica de activos: ajustes temporales sobre la estructura de largo plazo del Módulo 6, sin abandonar la diversificación.',
      'El momento más peligroso es el auge: muchos persiguen a los ganadores de la expansión justo cuando pierden impulso. La señal más directa de esa fase es el ritmo de alzas de tasas.',
    ],
  },
  {
    id: 's10', ch: 1, src: ['Parte 1'], title: '2008 · La Gran Recesión',
    steps: [
      'El ejemplo más citado: la Gran Recesión. Empezó con el colapso de las hipotecas de alto riesgo, subprime, y explotó con la quiebra de Lehman Brothers en septiembre de 2008.',
      'El S&P 500 llegó a caer más de 50 % desde su máximo hasta marzo de 2009. Consumo básico y salud cayeron bastante menos que el mercado.',
      'Y ahí se comete el error más caro: vender en pánico cerca del mínimo. Warren Buffett lo resumió en 2008: sé temeroso cuando otros son codiciosos, y codicioso cuando otros son temerosos.',
    ],
  },
  {
    id: 's11', ch: 1, src: ['Parte 1', 'AnalystPrep 2023'], title: 'La bolsa se adelanta',
    steps: [
      'Dos líneas: la economía real y la bolsa. Miren cuál toca fondo primero.',
      'La bolsa suele tocar su mínimo entre tres y seis meses antes que la economía. Cuando las noticias por fin suenan bien, buena parte de la recuperación bursátil ya ocurrió.',
      'Por eso el error en la recuperación es el contrario al de la recesión: esperar a que todo suene bien. Al arranque suelen liderar consumo discrecional, tecnología e industriales.',
    ],
  },
  {
    id: 's12', ch: 1, src: ['Parte 1', 'Fidelity'], title: 'Ningún ciclo es igual',
    steps: [
      'Advertencia: ningún ciclo se repite igual. Fidelity aclara que su ciclo típico es una ilustración; la economía ha llegado a saltarse una fase o a regresar a la anterior.',
      'Entonces el ciclo es un marco de probabilidades: sirve para ajustar poco a poco, nunca para apostar todo o nada.',
    ],
  },

  // ---------------- 2 · Indicadores ----------------
  {
    id: 's13', ch: 2, src: ['Parte 2'], title: 'Capítulo 2 · Indicadores macroeconómicos',
    steps: [
      'Capítulo dos: los indicadores macroeconómicos. Cae la noche en la ciudad.',
      'Son estadísticas oficiales que publican bancos centrales e institutos como Banxico o el INEGI. Miden la temperatura y la dirección de la economía. Vamos con los cuatro grandes: PIB, inflación, tasas y desempleo.',
    ],
  },
  {
    id: 'o01', ch: 2, opt: 'sorpresa', src: ['Parte 2 · introducción'], title: 'El mercado reacciona a la sorpresa',
    steps: [
      'En portales como Investing.com, cada dato trae tres números: el real, la previsión de los analistas y el dato previo.',
      'El mercado no reacciona al nivel del dato, sino a la sorpresa: la diferencia entre el real y lo que ya se esperaba. Lo esperado ya está en el precio.',
      'Muevan el dato real: si sale igual que la previsión, casi no pasa nada aunque sea alto. Si se aleja, el precio salta en minutos. Antes de reaccionar a un titular, revisen la previsión.',
    ],
  },
  {
    id: 's14', ch: 2, src: ['Parte 2 · PIB'], title: 'Producto Interno Bruto',
    steps: [
      'El PIB es el valor de todos los bienes y servicios finales que produce un país en un periodo.',
      'Se calcula con el enfoque del gasto: consumo, más inversión, más gasto del gobierno, más exportaciones netas. En Estados Unidos, el consumo es cerca de dos terceras partes.',
      'Para invertir, el PIB es un indicador de confirmación, no de anticipación: cuando sale, la bolsa normalmente ya se movió. Y es la base de la tasa de crecimiento de largo plazo que usaremos en valuación.',
    ],
  },
  {
    id: 'o02', ch: 2, opt: 'pibreal', src: ['Parte 2 · PIB'], title: 'PIB real y brecha del producto',
    steps: [
      'El PIB nominal se mide a precios corrientes; el real descuenta la inflación. Un país puede crecer 8 % nominal y, con 6 % de inflación, crecer sólo cerca de 2 % de verdad.',
      'El PIB potencial es lo máximo que una economía puede producir sin calentarse. La diferencia con el PIB real es la brecha del producto.',
      'Si el PIB real pasa por encima del potencial mucho tiempo, estamos en auge y la inflación se acelera; muy por debajo, en recesión o recuperación incompleta.',
    ],
  },
  {
    id: 'd04', ch: 2, opt: 'dom_pib', src: ['dinámica'], title: 'Efecto dominó · El PIB crece 5 %',
    steps: [
      'Situación: el PIB crece 5 % este año, mucho más de lo esperado. Cinco minutos para su cadena.',
      'Tiempo. Derriben las fichas: ¿quién gana más, quién gana menos y quién podría perder?',
    ],
  },
  {
    id: 's15', ch: 2, src: ['Parte 2 · PIB', 'Okun'], title: 'Cómo impacta · El PIB',
    steps: [
      'Simulador del PIB. La palanca es el crecimiento de la economía; el resto se queda igual.',
      'PIB de 5 %: todos ganan, pero los cíclicos ganan mucho más. Consumo discrecional, industriales y financieras venden más; el desempleo baja.',
      'PIB de menos 3 %: los cíclicos se desploman y los defensivos casi no se mueven. La gente sigue comprando comida y medicinas.',
      'La lección: el ciclo pega más a quien vende lo que se puede posponer. Muevan la palanca y vean qué torres son más sensibles.',
    ],
  },
  {
    id: 's16', ch: 2, src: ['Parte 2 · Inflación'], title: 'Inflación',
    steps: [
      'La inflación es el aumento generalizado y sostenido de los precios. En México se mide con el INPC. Banxico tiene meta de 3 % con un intervalo de más-menos 1 punto desde 2008.',
      'Banxico separa la subyacente, la tendencia sin lo más volátil, de la no subyacente, con choques que la política monetaria casi no controla. En 2022, la inflación de Estados Unidos llegó a 9.1 % en junio.',
      'Detalle de experto: la Reserva Federal no usa el CPI para su meta de 2 %, sino el PCE, que suele dar lecturas un poco menores.',
    ],
  },
  {
    id: 'd05', ch: 2, opt: 'dom_inf', src: ['dinámica'], title: 'Efecto dominó · La inflación sube',
    steps: [
      'Situación: la inflación sube de 4 % a 9 % en un año. Cinco minutos.',
      'Tiempo. Derriben su cadena: ¿qué empresas pueden subir precios y cuáles no?',
    ],
  },
  {
    id: 's17', ch: 2, src: ['Parte 2 · Inflación', 'Parte 4'], title: 'Cómo impacta · La inflación',
    steps: [
      'Simulador de inflación. Arriba, la inflación; abajo, si el banco central reacciona o no.',
      'Inflación de 9 % sin reacción: tu sueldo compra menos, tus CETES pierden contra la inflación y las empresas sin poder de fijación de precios ven caer sus márgenes.',
      'Ahora el banco central reacciona y sube la tasa. Los bonos largos caen y las empresas de crecimiento sufren, porque sus flujos lejanos valen menos hoy.',
      'La pregunta clave: ¿la empresa puede trasladar el alza de costos a sus clientes? Eso se llama poder de fijación de precios, pricing power.',
    ],
  },
  {
    id: 'o03', ch: 2, opt: 'fiscal', src: ['Parte 2 · Política fiscal'], title: 'Política fiscal',
    steps: [
      'La otra gran palanca es la política fiscal: el gasto y los impuestos que deciden el gobierno y el congreso. Es la G de la fórmula del PIB, y su calendario es menos predecible que el del banco central.',
      'Ejemplo: en 2017, Estados Unidos bajó la tasa corporativa de 35 % a 21 %. De cada 100 pesos de utilidad antes de impuestos quedaban 65; ahora 79, un 21.5 % más. Mucho de ese ahorro se fue a recompras de acciones.',
    ],
  },
  {
    id: 's18', ch: 2, src: ['Parte 2 · Tasas'], title: 'Tasas de interés',
    steps: [
      'La tasa de interés es el costo del dinero en el tiempo. La tasa de referencia es a la que el banco central presta a los bancos a un día.',
      'Si sube, la política es restrictiva: el crédito se encarece y se frena el consumo. Si baja, es acomodaticia. En 2022 y 2023 la Fed pasó de casi 0 % a 5.25-5.50 %, uno de los ciclos más rápidos de la historia.',
      'El Nasdaq fue el más golpeado: las empresas de crecimiento valen por utilidades muy lejanas, y con tasas altas esas utilidades valen menos hoy.',
    ],
  },
  {
    id: 's19', ch: 2, src: ['Parte 2 · Tasas'], title: 'Tasa real: la ecuación de Fisher',
    steps: [
      'La tasa nominal es la que ves publicada. La real descuenta la inflación esperada: tasa real ≈ tasa nominal − inflación.',
      'Por eso una tasa alta puede seguir siendo acomodaticia: si la inflación es todavía más alta, la tasa real es negativa. Los bancos centrales deciden mirando la tasa real.',
    ],
  },
  {
    id: 'd06', ch: 2, opt: 'dom_tasa', src: ['dinámica'], title: 'Efecto dominó · Suben las tasas',
    steps: [
      'Situación: Banxico sube la tasa de referencia de 7 % a 11 %. Cinco minutos.',
      'Tiempo. Derriben su cadena. Pista: piensen en quién debe dinero y en quién tiene dinero ahorrado.',
    ],
  },
  {
    id: 's20', ch: 2, src: ['Parte 2 · Tasas', 'Parte 4'], title: 'Cómo impacta · Las tasas',
    steps: [
      'Simulador de tasas. La palanca es la tasa de referencia del banco central de la ciudad. Hoy, 7 %.',
      'Sube a 11 %: tus CETES pagan más, pero tu crédito cuesta más. Las torres con más deuda y las de crecimiento se encogen; las financieras aguantan por su margen.',
      'Miren los bonos: todos bajan de precio, y entre más largo el plazo, más caen. Un bono a 30 años sufre mucho más que unos CETES a 28 días.',
      'Ahora baja a 4 %: los bonos largos suben con fuerza y las torres de crecimiento se recuperan. Pero tus CETES ya casi no le ganan a la inflación.',
      'Antes de comprar, pregúntense: ¿hacia dónde van las tasas y qué tan sensible es esta empresa, por su deuda y por lo lejos que están sus utilidades?',
    ],
  },
  {
    id: 'o04', ch: 2, opt: 'volcker', src: ['Parte 2 · Era Volcker'], title: 'La Era Volcker',
    steps: [
      'A finales de los setenta, Estados Unidos tenía inflación de dos dígitos por los choques petroleros y una política laxa. En agosto de 1979 llega Paul Volcker a la Reserva Federal.',
      'Su estrategia fue radical: la tasa de fondos federales superó 19 % a principios de 1981. El costo: dos recesiones entre 1980 y 1982 y desempleo de más de 10 %.',
      'A mediados de los ochenta la inflación quedó controlada y vinieron casi dos décadas estables, la Gran Moderación. Lección: un banco central puede provocar una recesión para anclar la inflación.',
    ],
  },
  {
    id: 's21', ch: 2, src: ['Parte 2 · Desempleo'], title: 'Desempleo',
    steps: [
      'El desempleo mide qué parte de la población activa busca trabajo y no lo encuentra. Es un indicador rezagado: se mueve después de que la economía ya cambió.',
      'El choque más brusco: en Estados Unidos pasó de 3.5 % en enero de 2020 a 14.7 % en abril, el más alto desde la Gran Depresión, y luego bajó también muy rápido.',
      'Por ser rezagado, sirve para confirmar una fase, no para decidir cuándo entrar o salir. Cuando sube fuerte, la bolsa probablemente ya cayó meses antes.',
    ],
  },
  {
    id: 'd07', ch: 2, opt: 'dom_des', src: ['dinámica'], title: 'Efecto dominó · Sube el desempleo',
    steps: [
      'Situación: el desempleo pasa de 3 % a 8 %. Cinco minutos.',
      'Tiempo. Derriben su cadena: ¿qué pasa con el consumo y con las empresas que dependen de él?',
    ],
  },
  {
    id: 's22', ch: 2, src: ['Parte 2 · Desempleo', 'Okun'], title: 'Cómo impacta · El desempleo',
    steps: [
      'Simulador de desempleo. La palanca es la tasa de desempleo; la ciudad ajusta el consumo y el crecimiento con la ley de Okun.',
      'Desempleo de 7 %: menos sueldos, menos consumo. Los cíclicos sufren mucho y los defensivos aguantan.',
      'Desempleo de 3 %: casi todos tienen trabajo, las empresas compiten por personal, suben los sueldos y aparece presión de inflación.',
      'Recuerden: el desempleo llega tarde. Úsenlo para confirmar, no para anticipar.',
    ],
  },
  {
    id: 'o05', ch: 2, opt: 'crisis', src: ['Parte 2 · ejemplos históricos'], title: 'Cinco crisis, una lección',
    steps: [
      'Puntocom, 2000 a 2002: tasas bajas inflaron empresas de internet sin utilidades; la Fed subió tasas y el Nasdaq cayó más de 75 %. Gran Recesión: el desempleo superó 10 %, tasas casi en cero y compras de activos, QE.',
      'Taper Tantrum, 2013: la Fed sólo insinuó que compraría menos bonos y las tasas largas subieron. COVID, 2020: el S&P 500 cayó más de 30 % en menos de un mes y luego tuvo una de sus recuperaciones más rápidas.',
      '2022: inflación de cuatro décadas y las alzas más rápidas en cuarenta años; cayeron acciones y bonos al mismo tiempo. En las cinco, la bolsa se movió antes que los indicadores.',
    ],
  },
  {
    id: 'o06', ch: 2, opt: 'tequila', src: ['Parte 2 · Efecto Tequila'], title: 'El Efecto Tequila',
    steps: [
      'Un episodio mexicano: tras años con tipo de cambio semifijo y un déficit de cuenta corriente creciente, en diciembre de 1994 Banxico tuvo que dejar de defender al peso.',
      'El peso se devaluó más de 100 % en semanas; en 1995 la inflación superó 50 %, los CETES pasaron de 80 % y el PIB tuvo una de sus peores caídas.',
      'Se necesitó un rescate internacional. La lección, treinta años después: ningún indicador se analiza aislado; todo se movió a la vez.',
    ],
  },

  // ---------------- 3 · Eventos ----------------
  {
    id: 's23', ch: 3, src: ['Parte 3'], title: 'Capítulo 3 · Eventos que también afectan',
    steps: [
      'Capítulo tres: eventos que también mueven a la bolsa.',
      'No siempre aparecen en el PIB o en la inflación, pero mueven precios: geopolítica, regulación, recompras de acciones y flujos de fondos.',
    ],
  },
  {
    id: 's24', ch: 3, src: ['Parte 3 · Geopolítica'], title: 'Geopolítica',
    steps: [
      'Guerras, tensiones comerciales y sanciones agregan primas de riesgo. Casi siempre llegan por el precio de la energía, que se reparte a toda la economía por costos de producción y transporte.',
      'En 1973, el embargo petrolero de la OPEP por la guerra de Yom Kippur multiplicó por cuatro el precio del petróleo y vino una década de estanflación. En 2022, la invasión rusa a Ucrania provocó otro choque energético.',
      'No todo es energía: con el Brexit, en junio de 2016, la libra se desplomó. Esos choques suelen pegar primero al mercado de divisas.',
    ],
  },
  {
    id: 'd08', ch: 3, opt: 'dom_geo', src: ['dinámica'], title: 'Efecto dominó · Choque petrolero',
    steps: [
      'Situación: estalla un conflicto y el petróleo pasa de 75 a 130 dólares por barril. Cinco minutos.',
      'Tiempo. Derriben su cadena: ¿quién gana con el petróleo caro?',
    ],
  },
  {
    id: 's25', ch: 3, src: ['Parte 3 · Geopolítica'], title: 'Cómo impacta · El petróleo',
    steps: [
      'Simulador del petróleo. La palanca es el precio del barril; la ciudad ajusta inflación y crecimiento.',
      'Petróleo a 130 dólares: energía se dispara; consumo discrecional e industriales se encogen porque la energía es su insumo. La gasolina y la inflación suben.',
      'Si además el banco central reacciona, la tasa sube y se encogen las torres con más deuda y los bonos.',
      'Y al revés: petróleo a 40 dólares, como en 2020. Energía se desploma y casi todos los demás respiran.',
    ],
  },
  {
    id: 's26', ch: 3, src: ['Parte 3 · Regulaciones'], title: 'Cómo impacta · La regulación',
    steps: [
      'Un cambio de reglas puede borrar valor de golpe, aunque el PIB, la inflación y las tasas no se muevan.',
      'China, 2021: nuevas reglas antimonopolio y de datos, y una ley que prácticamente eliminó el negocio de las tutorías privadas. Alibaba y Tencent perdieron una parte enorme de su valor en meses. Miren: sólo cae una torre.',
      'Estados Unidos, 2010: la Ley Dodd-Frank, respuesta a 2008, exigió más capital y pruebas de estrés a los bancos. El riesgo regulatorio no sigue ciclos: hay que revisarlo en cada tesis.',
    ],
  },
  {
    id: 's27', ch: 3, src: ['Parte 3 · Recompras'], title: 'Cómo impacta · Las recompras',
    steps: [
      'Una recompra es cuando la empresa compra sus propias acciones en bolsa. Hay menos acciones, así que cada una se lleva un pedazo más grande de la utilidad.',
      'Si recompra 10 % de sus acciones, la utilidad por acción sube 11.1 % aunque la utilidad total no cambie. Muevan las palancas.',
      'Por eso hay que separar el crecimiento genuino de la utilidad del crecimiento «artificial» por tener menos acciones. Los dos suben la UPA; sólo uno es negocio.',
      'El S&P 500 recompró 942,500 millones de dólares en 2024, récord, 18.5 % más que en 2023. Apple, 104,200 millones sólo en 2024. Desde 2023 existe un impuesto de 1 % a las recompras en Estados Unidos.',
    ],
  },
  {
    id: 's28', ch: 3, src: ['Parte 3 · Flujos'], title: 'Cómo impacta · Los flujos de fondos',
    steps: [
      'Fondos de pensiones, soberanos y mutuos mueven tanto dinero que pueden mover precios sin que cambie nada en la empresa. Según el ICI, en 2026 los fondos activos tuvieron salidas y los indexados, entradas.',
      'Un fondo indexado compra en proporción al peso de cada empresa en el índice. Muevan la entrada de dinero: las más grandes reciben la mayor parte, sin importar sus fundamentales.',
      'Las aportaciones automáticas al retiro, los 401(k) en Estados Unidos y las AFORES en México, son una demanda estable a lo largo del ciclo.',
    ],
  },
  {
    id: 's29', ch: 3, src: ['Parte 3 · ejemplos consolidados'], title: 'Cómo impacta · 2022: todo junto',
    steps: [
      'En la vida real, los eventos se enciman. Vamos a armar 2022 paso a paso en la ciudad.',
      'Primero, el choque energético: el petróleo sube. Energía gana; casi todos los demás pierden.',
      'Después, la inflación más alta en cuatro décadas: los márgenes se aprietan y el poder de compra cae.',
      'Y encima, las alzas de tasas más rápidas en cuarenta años: caen las acciones y también los bonos. La diversificación falló justo cuando más se necesitaba.',
    ],
  },

  // ---------------- 4 · Macro → empresa ----------------
  {
    id: 's30', ch: 4, src: ['Parte 4'], title: 'Capítulo 4 · De la macro a la empresa',
    steps: [
      'Capítulo cuatro: conectar la macro con una empresa en particular.',
      'La pregunta de este capítulo: ¿el entorno macroeconómico fortalece o debilita la tesis de inversión de esta empresa?',
    ],
  },
  {
    id: 's31', ch: 4, src: ['Parte 4', 'gráfico 11'], title: 'La cadena de transmisión',
    steps: [
      'Una variable macro no llega directo al precio. Recorre una cadena.',
      'Variable macro, luego costo de capital y demanda, luego utilidades, luego valor intrínseco y, al final, precio de mercado.',
      'Cada eslabón es un punto donde el analista interviene. Y además hay que revisar el ciclo propio de la industria, de dónde vienen sus ventas y su exposición al tipo de cambio.',
    ],
  },
  {
    id: 's32', ch: 4, src: ['Parte 4 · GICS'], title: 'Cíclicos, defensivos y sensibles',
    steps: [
      'La industria usa la clasificación GICS. Primero, los cíclicos: consumo discrecional, industriales, financieras y materiales. Su demanda depende del ingreso y la confianza.',
      'Los defensivos: consumo básico, salud y servicios públicos. Cubren necesidades que no se posponen.',
      'Y los sensibles: energía, tecnología y comunicaciones, con matices propios como el precio de las materias primas. Ojo: dentro de un sector defensivo puede haber empresas muy cíclicas, y al revés.',
    ],
  },
  {
    id: 's33', ch: 4, src: ['Parte 4 · dos preguntas'], title: 'Cómo impacta · Las dos preguntas',
    steps: [
      'Para conectar macro y empresa, dos preguntas. Comparemos dos empresas ficticias: Marca Fuerte, con clientes fieles y poca deuda, y Precio Bajo, que compite por precio y debe mucho.',
      'Pregunta uno: inflación contra poder de fijación de precios. Sube la inflación: Marca Fuerte traslada el costo; Precio Bajo se come el margen.',
      'Pregunta dos: alza de tasas contra apalancamiento. Sube la tasa: la cobertura de intereses de Precio Bajo se derrumba.',
      'Las marcas fuertes, los pocos sustitutos y los costos de cambio, las ventajas competitivas, dan poder de fijación de precios. La cobertura de intereses mide la vulnerabilidad a las tasas.',
    ],
  },
  {
    id: 's34', ch: 4, src: ['Parte 4 · La Espiga'], title: 'Cómo impacta · La Espiga y las tasas',
    steps: [
      '¿Se acuerdan de La Espiga, la panadería del Módulo 4? En el año 2 tuvo utilidad de operación de 230,000 pesos e intereses de 25,000: cobertura de 9.2 veces.',
      'Llega un ciclo de alza de tasas y sus intereses se duplican a 50,000. Con la misma utilidad, la cobertura cae a 4.6 veces. Todavía sana, pero con mucho menos margen.',
      'Muevan la tasa y la utilidad: el mismo negocio, sin cometer ningún error, puede pasar de cómodo a apretado sólo por la macro.',
    ],
  },
  {
    id: 's35', ch: 4, src: ['Parte 4 · síntesis'], title: '¿Viento de cola o de frente?',
    steps: [
      'Antes de cerrar cualquier tesis, un analista debe responder en una sola oración: ¿el entorno macro es viento de cola o viento de frente para esta empresa?',
      'Y justificarlo con datos: fase del ciclo, indicadores y eventos. Esa oración conecta esta clase con el análisis fundamental.',
    ],
  },

  // ---------------- 5 · ★ Curva de rendimientos ----------------
  {
    id: 'o07', ch: 5, opt: 'curva', src: ['Parte 5'], title: 'Capítulo 5 · Curva de rendimientos',
    steps: [
      'Capítulo cinco, tema complementario: la curva de rendimientos.',
      'Es la alarma de recesión más vigilada por el propio banco central de Estados Unidos. Sale del mercado de bonos, el más grande del mundo.',
    ],
  },
  {
    id: 'o08', ch: 5, opt: 'curva', src: ['Parte 5'], title: '¿Qué es la curva de rendimientos?',
    steps: [
      'La curva une las tasas de los bonos de un mismo gobierno a distintos plazos, de meses a 30 años. Normalmente sube: prestar a más plazo paga más, por el riesgo de inflación, de tasa y de liquidez.',
      'Se invierte cuando los bonos cortos pagan más que los largos. Eso significa que el mercado espera que el banco central tenga que bajar tasas, normalmente por una desaceleración.',
      'Arturo Estrella y Frederic Mishkin, de la Fed de Nueva York, publicaron en 1996 un modelo que convierte la diferencia entre el bono a 10 años y la letra a 3 meses en probabilidad de recesión en 12 meses.',
    ],
  },
  {
    id: 'o09', ch: 5, opt: 'curva', src: ['Parte 5 · ejemplo numérico'], title: 'Cómo impacta · El modelo de la Fed de Nueva York',
    steps: [
      'Curva normal: el bono a 10 años rinde 4.50 % y la letra a 3 meses, 2.50 %. Diferencia de más 2 puntos. Probabilidad de recesión: cerca de 4 %.',
      'Curva invertida: diferencia de menos 1.15. La probabilidad salta a cerca de 58 %. El documento dice 55 %; recalculado con la fórmula da 57.7 %.',
      'El umbral de alerta es 30 %, y se cruza justo cuando la curva se aplana: diferencia cercana a cero.',
      'Muevan las dos tasas y vean cómo cambia la curva y la probabilidad.',
    ],
  },
  {
    id: 'o10', ch: 5, opt: 'curva', src: ['Parte 5 · historial'], title: 'Historial y falsas alarmas',
    steps: [
      'La diferencia entre el bono a 10 años y la letra a 3 meses se invirtió antes de todas las recesiones de Estados Unidos desde 1970.',
      'Se invirtió en 2000 y llegó la recesión de 2001; en 2006-2007, la de diciembre de 2007; en mayo de 2019, la de 2020. La de 2022-2023 todavía no tiene recesión declarada.',
      'Pero hubo falsas alarmas, como 1966 y 1998, y el rezago va de 6 a 24 meses. Es una señal de riesgo, no un cronómetro.',
    ],
  },
  {
    id: 'o11', ch: 5, opt: 'curva', src: ['Parte 5 · aplicación'], title: '¿Qué hago con la curva?',
    steps: [
      'Si la curva se invierte: revisar la deuda de las empresas de tu cartera y subir poco a poco los defensivos. Cuando se normaliza: mantener la disciplina de largo plazo, no adivinar el fondo.',
      'El modelo ya se usa en la Eurozona, el Reino Unido, Canadá, Japón y emergentes. Para México importa la curva de Estados Unidos, porque nuestros ciclos van de la mano.',
    ],
  },

  // ---------------- 6 · ★ Indicadores líderes ----------------
  {
    id: 'o12', ch: 6, opt: 'lei', src: ['Parte 6'], title: 'Capítulo 6 · Indicadores líderes, coincidentes y rezagados',
    steps: [
      'Capítulo seis, tema complementario: indicadores líderes, coincidentes y rezagados.',
      'Sirven para anticipar el cambio de fase, en vez de sólo describirlo cuando ya es evidente.',
    ],
  },
  {
    id: 'o13', ch: 6, opt: 'lei', src: ['Parte 6'], title: 'Antes, durante y después',
    steps: [
      'Los indicadores se clasifican por tiempo: los líderes se mueven antes que la economía; los coincidentes, al mismo tiempo; los rezagados, después.',
      'La idea viene del NBER en los años treinta. Desde 1995 los publica cada mes The Conference Board, fundado en 1916: el índice líder LEI, el coincidente CEI y el rezagado LAG.',
      'El coincidente incluye empleo, ingreso, ventas y producción industrial. El rezagado, la duración del desempleo e inventarios. La tasa de desempleo es un rezagado clásico.',
    ],
  },
  {
    id: 'o14', ch: 6, opt: 'lei', src: ['Parte 6 · componentes'], title: 'Los diez del índice líder',
    steps: [
      'El LEI combina diez indicadores elegidos porque anticipan los giros y se parecen poco entre sí.',
      'Dos de ellos ya los conocen: el precio de las acciones del S&P 500 y el diferencial de tasas, la curva. La bolsa y los bonos no sólo reflejan la economía: la anticipan.',
    ],
  },
  {
    id: 'o15', ch: 6, opt: 'lei', src: ['Parte 6'], title: 'Cómo impacta · Quién avisa primero',
    steps: [
      'Tres líneas y una recesión. Vamos a ver quién avisa primero.',
      'El índice líder empieza a caer meses antes: en promedio unos siete, con un rango de 4 a 10.',
      'El coincidente cae justo cuando empieza la recesión, y el rezagado, como el desempleo, sigue empeorando cuando la economía ya se recupera.',
      'Muevan el adelanto del LEI y la línea de tiempo. Si el LEI cae varios meses seguidos, la probabilidad de desaceleración en 6 a 12 meses es alta.',
    ],
  },
  {
    id: 'o16', ch: 6, opt: 'lei', src: ['Parte 6 · NBER'], title: 'Las recesiones del NBER',
    steps: [
      'Las últimas cinco recesiones fechadas por el NBER: 1981-82, 16 meses; 1990-91, 8; 2001, 8; la Gran Recesión, 18; y COVID, 2 meses, la más corta.',
      'Según el documento, a todas las precedió una curva invertida y una caída del LEI. Aun así, ningún indicador es infalible: se combinan y se usan para ajustar poco a poco.',
    ],
  },

  // ---------------- 7 · Cierre ----------------
  {
    id: 's36', ch: 7, src: ['tabla maestra'], title: 'El tablero del analista',
    steps: [
      'Este es el tablero del analista: las seis partes en una sola tabla, para revisarla antes de cualquier ajuste a la cartera.',
      'Qué revisar, dónde consultarlo y cuál es la señal de alerta. Un analista lo revisa cada semana o cada mes, nunca una pieza aislada.',
    ],
  },
  {
    id: 's37', ch: 7, src: ['Conclusión'], title: 'Tres preguntas para cualquier momento',
    steps: [
      'Uno: ¿en qué fase del ciclo probablemente estamos?',
      'Dos: ¿qué dicen los indicadores oficiales y las señales del mercado sobre hacia dónde va la economía?',
      'Tres: ¿qué podría cambiar el panorama sin avisar: geopolítica, regulación o flujos? La macro no elimina la incertidumbre, pero te deja decidir con los ojos abiertos.',
    ],
  },
  {
    id: 's38', ch: 7, src: ['Conclusión', 'Referencias'], title: 'Lo que sigue',
    steps: [
      'La próxima clase bajamos del clima a la empresa: análisis fundamental. Y después, el momento de comprar o vender: análisis técnico.',
      'Las fuentes de hoy: bancos centrales, institutos de estadística y organizaciones de investigación.',
    ],
  },
  {
    id: 's39', ch: 7, src: ['cierre'], title: 'Fin',
    steps: ['Gracias. Recuerden: ningún indicador es perfecto; combinarlos con disciplina, sí funciona.'],
  },
];

export const MENU = ['s01', 's03', 's04', 's05', 's07', 'd01', 's08', 's09', 's13', 's14', 's16', 's18', 's20', 's21', 's23', 's25', 's27', 's29', 's30', 's33', 's34', 'o07', 'o09', 'o12', 'o15', 's36', 's37'];
export const SKIP = {};

// ---------------- Efecto dominó: situaciones y cadena de ejemplo de VALU ----------------
export const DOMINO = {
  d02: { q: '¿Qué pasa si llega una recesión?', sit: 'La economía se contrae dos trimestres seguidos y las empresas dejan de contratar.', n: 'ciclo',
    chain: ['Más desempleo y menos consumo; las familias recortan gastos que se pueden posponer.', 'Caen las ventas de autos, viajes y restaurantes; recortan inversión y personal.', 'Caen las acciones cíclicas; los defensivos y los bonos aguantan mejor.', 'Riesgo de perder el empleo: conviene tener fondo de emergencia y no vender en pánico.'] },
  d03: { q: '¿Qué pasa cuando empieza la recuperación?', sit: 'La economía tocó fondo: Banxico baja las tasas y el gobierno anuncia estímulos.', n: 'ciclo',
    chain: ['El desempleo sigue alto un tiempo (llega tarde), pero la confianza empieza a regresar.', 'El crédito se abarata: las empresas vuelven a invertir y a vender más.', 'La bolsa sube antes que la economía; los cíclicos lideran el rebote.', 'Tus CETES pagan menos; tu crédito se abarata; esperar a que todo suene bien sale caro.'] },
  d04: { q: '¿Qué pasa si el PIB crece 5 %?', sit: 'El PIB crece 5 % este año, mucho más de lo esperado.', n: 'pib',
    chain: ['Más empleo y mejores sueldos; la gente consume con confianza.', 'Ventas y utilidades al alza, sobre todo en cíclicos.', 'Suben las acciones; los bonos podrían bajar si se espera que suban las tasas.', 'Más oportunidades de trabajo y de aumento; cuidado con endeudarte de más.'] },
  d05: { q: '¿Qué pasa si la inflación sube de 4 % a 9 %?', sit: 'La inflación sube de 4 % a 9 % en un año.', n: 'inflación',
    chain: ['Todo cuesta más; los que menos ganan sufren más; hay descontento.', 'Suben los costos: sólo las que tienen poder de fijación de precios protegen su margen.', 'Si el banco central sube tasas, caen bonos largos y acciones de crecimiento.', 'Tu sueldo compra menos; tus ahorros pierden si rinden menos que la inflación.'] },
  d06: { q: '¿Qué pasa si Banxico sube la tasa de 7 % a 11 %?', sit: 'Banxico sube la tasa de referencia de 7 % a 11 %.', n: 'tasas',
    chain: ['El crédito se encarece: se compran menos casas y autos a crédito.', 'Las endeudadas pagan más intereses; se frena la inversión.', 'Caen los bonos (más los largos) y las acciones de crecimiento; los CETES nuevos pagan más.', 'Tu tarjeta y tu crédito cuestan más; tus CETES rinden más.'] },
  d07: { q: '¿Qué pasa si el desempleo pasa de 3 % a 8 %?', sit: 'El desempleo pasa de 3 % a 8 %.', n: 'desempleo',
    chain: ['Más familias sin ingreso; cae el consumo y aumenta la inseguridad económica.', 'Bajan las ventas, sobre todo de lo que se puede posponer.', 'Caen los cíclicos; el banco central podría bajar tasas y los bonos suben.', 'Más difícil conseguir trabajo o aumento: fondo de emergencia primero.'] },
  d08: { q: '¿Qué pasa si el petróleo llega a 130 dólares?', sit: 'Estalla un conflicto y el petróleo pasa de 75 a 130 dólares por barril.', n: 'petróleo',
    chain: ['Suben la gasolina, el transporte y la comida.', 'Petroleras ganan; aerolíneas, transportistas y manufactura pierden margen.', 'Sube energía en tu portafolio; caen las que usan mucha energía.', 'Gastas más en gasolina y en todo lo que se transporta.'] },
};
export const DOM_NODES = [
  { k: 'soc', name: 'Sociedad', ic: 'users', col: '#3FA9F5' },
  { k: 'emp', name: 'Empresas', ic: 'bank', col: '#E8632F' },
  { k: 'port', name: 'Tu portafolio', ic: 'chart', col: '#7B5BD6' },
  { k: 'fin', name: 'Tus finanzas', ic: 'wallet', col: '#2E9E7A' },
];
export const DYN_SETS = {};

// ---------------- Estudio: glosario por escena y preguntas de repaso ----------------
export const STUDY = {
  s02: { terms: [['Top-down', 'De lo general a lo particular: entorno macro → empresa → momento de compra (CFA Institute).'], ['Análisis macroeconómico', 'Estudio del entorno (ciclo, PIB, inflación, tasas, empleo) que condiciona a todas las empresas.']] },
  s06: { terms: [['Ciclo económico', 'Fluctuaciones recurrentes de la actividad alrededor de su tendencia de largo plazo.'], ['NBER', 'National Bureau of Economic Research: fecha oficialmente las recesiones de EE. UU. por profundidad, difusión y duración.']] },
  s07: { terms: [['Expansión', 'PIB, consumo, crédito y empleo al alza; mercado alcista.'], ['Auge', 'Capacidad al límite, inflación y alzas de tasas; volatilidad.'], ['Recesión', 'Contracción significativa; mercado bajista.'], ['Recuperación', 'La economía toca fondo y se reactiva; la bolsa se adelanta.']], qa: [['¿Qué sectores suelen aguantar mejor una recesión?', 'Consumo básico, salud y servicios públicos (defensivos).']] },
  s09: { terms: [['Asignación táctica', 'Ajustes temporales a la cartera según el ciclo, sobre la asignación estratégica de largo plazo.'], ['Rotación sectorial', 'Cambio de liderazgo de los sectores a lo largo del ciclo (Fidelity AART).']] },
  s10: { terms: [['Subprime', 'Hipotecas de alto riesgo cuyo colapso detonó la crisis de 2008.'], ['Mercado bajista', 'Caída prolongada y amplia de los precios de las acciones.']] },
  s11: { qa: [['¿Cuántos meses antes suele tocar fondo la bolsa respecto a la economía?', 'Entre tres y seis meses (AnalystPrep, 2023).']] },
  s14: { terms: [['PIB', 'Valor de los bienes y servicios finales producidos en un periodo.'], ['C + I + G + (X − M)', 'Consumo + inversión + gasto de gobierno + exportaciones netas.']] },
  o02: { terms: [['PIB real', 'PIB ajustado por inflación.'], ['Brecha del producto', 'PIB real − PIB potencial.']] },
  s16: { terms: [['INPC', 'Índice Nacional de Precios al Consumidor (INEGI).'], ['Inflación subyacente', 'Excluye los precios más volátiles; refleja la tendencia.'], ['PCE', 'Índice de precios del gasto de consumo personal: la medida preferida de la Fed (meta 2 %).']] },
  s17: { terms: [['Pricing power', 'Poder de fijación de precios: trasladar costos al cliente sin perder ventas.']], qa: [['¿Qué empresas sufren más con la inflación?', 'Las que no pueden subir precios (compiten por precio) y las de crecimiento si el banco central sube tasas.']] },
  o03: { terms: [['Política fiscal', 'Gasto público e impuestos decididos por el gobierno y el congreso.']] },
  s18: { terms: [['Tasa de referencia', 'Tasa a la que el banco central presta a los bancos a un día.'], ['Restrictiva / acomodaticia', 'Tasa que frena / estimula la economía.']] },
  s19: { terms: [['Tasa real', 'Tasa nominal − inflación esperada (ecuación de Fisher).']], qa: [['Si la tasa es 7 % y la inflación 9 %, ¿cuál es la tasa real?', 'Aproximadamente −2 %.']] },
  s20: { terms: [['Duración', 'Sensibilidad del precio de un bono a la tasa: entre más largo el plazo, más se mueve.'], ['Cobertura de intereses', 'Utilidad de operación ÷ gastos financieros.']], qa: [['Si suben las tasas, ¿qué bono cae más: CETES a 28 días o un bono a 30 años?', 'El de 30 años.']] },
  s21: { terms: [['Indicador rezagado', 'Se mueve después de que la economía ya cambió de dirección.']] },
  s22: { terms: [['Ley de Okun', 'Regla empírica: más crecimiento ↔ menos desempleo.']] },
  o06: { terms: [['Devaluación', 'Pérdida de valor de una moneda frente a otra.'], ['Cuenta corriente', 'Balance de lo que un país vende y compra al exterior (más rentas y transferencias).']] },
  s24: { terms: [['Estanflación', 'Inflación alta con crecimiento débil.'], ['Prima de riesgo', 'Rendimiento extra que se exige por la incertidumbre.']] },
  s27: { terms: [['Recompra (buyback)', 'La empresa compra sus propias acciones; baja el número de acciones.'], ['UPA (EPS)', 'Utilidad neta ÷ acciones en circulación.']], qa: [['Si una empresa recompra 10 % de sus acciones y su utilidad no cambia, ¿cuánto sube la UPA?', '1 ÷ 0.9 − 1 = 11.1 %.']] },
  s28: { terms: [['Fondo indexado', 'Replica un índice comprando en proporción a su peso.'], ['AFORE', 'Administradora de Fondos para el Retiro (México).']] },
  s31: { terms: [['Valor intrínseco', 'Lo que vale una empresa por los flujos que generará.'], ['Viento de cola / de frente', 'Entorno que favorece / perjudica a la empresa.']] },
  s32: { terms: [['GICS', 'Global Industry Classification Standard: clasificación sectorial estándar.'], ['Cíclicos', 'Discrecional, industriales, financieras, materiales.'], ['Defensivos', 'Consumo básico, salud, servicios públicos.'], ['Sensibles', 'Energía, tecnología, comunicaciones.']] },
  s34: { qa: [['La Espiga: EBIT 230,000 e intereses 50,000. ¿Cobertura?', '4.6 veces.']] },
  o08: { terms: [['Curva de rendimientos', 'Tasas de los bonos de un mismo emisor a distintos plazos.'], ['Curva invertida', 'Los plazos cortos pagan más que los largos.']] },
  o09: { terms: [['Spread 10a − 3m', 'Tasa del bono a 10 años menos la letra a 3 meses.'], ['Modelo probit', 'P(recesión) = Φ(−0.5333 − 0.6330 × spread).']], qa: [['Con spread de +2.00, ¿qué probabilidad da el modelo?', 'Φ(−1.80) ≈ 3.6 %, cerca de 4 %.']] },
  o13: { terms: [['LEI', 'Índice líder del Conference Board (10 componentes).'], ['CEI', 'Índice coincidente.'], ['LAG', 'Índice rezagado.']] },
};

export const REVIEW = [
  'Estrella–Mishkin: el documento dice que con spread de −1.15 la probabilidad es ≈ 55 %; con la fórmula, Φ(−0.5333 + 0.6330 × 1.15) = Φ(0.195) = 57.7 %. La presentación muestra ≈ 58 % y menciona la diferencia. Con +2.00 da 3.6 % (≈ 4 %, como dice el documento).',
  'Los simuladores usan la «ciudad VALU», una economía ficticia (tasa 7 %, inflación 4 %, PIB +2 %, desempleo 4 %, petróleo 75 dólares) y modelos ilustrativos «todo lo demás igual»: bonos con precio exacto por flujos descontados; acciones con P = F ÷ (r − g) por sector, más canales de utilidades (sensibilidad al PIB, deuda, margen financiero, poder de fijación de precios y petróleo); ley de Okun; regla de reacción del banco central. Las magnitudes son didácticas, no pronósticos.',
  'Las situaciones del Efecto dominó y la «cadena de VALU» de cada una las redactó Claude a partir del documento: ajustarlas al grupo si se desea (content.js · DOMINO).',
  'Valor de cada participación del dominó: $15 por equipo (como desde el M2); presupuesto de la clase $60 (4 equipos). Por defecto van los dominós de ciclos (2), inflación y tasas; los demás se prenden en el selector.',
  'Gráficas históricas aproximadas (datos públicos de BLS, Fed y S&P, redondeados): inflación de EE. UU. 2021-2023, alzas de la Fed 2022-2023, desempleo de EE. UU. 2020-2023, S&P 500 2007-2010 (en base 100) y la Era Volcker. Los valores que cita el documento (9.1 %, 5.25-5.50 %, 14.7 %, más de 19 %, más de 10 %, caída de más de 50 %) se respetan.',
  'Composición del PIB de EE. UU. (C ≈ 68 %, I ≈ 18 %, G ≈ 17 %, X − M ≈ −3 %) es ilustrativa, como en el gráfico 5 del documento.',
  'La Espiga: zonas de la cobertura de intereses (más de 5 veces holgada, 3 a 5 justa, 1.5 a 3 vigilancia, menos de 1.5 peligro) son orientativas; el documento sólo dice que 4.6 veces «todavía es saludable». Ajustar a los rangos que se den en el análisis fundamental.',
  'La tabla del NBER y la afirmación de que todas esas recesiones fueron precedidas por curva invertida y caída del LEI vienen del documento.',
  'Temas complementarios apagados por defecto (sorpresa, PIB real, política fiscal, Volcker, cinco crisis, Efecto Tequila, curva e indicadores líderes): se prenden en el selector del inicio o en el Índice; la elección se guarda en el navegador.',
];

export const REFERENCES = [
  'AnalystPrep. (2023). Business cycle phases | CFA Level 1.',
  'Banco de México. (s.f.). ¿Qué es la política monetaria? Banxico Educa.',
  'Banco de México. (s.f.). Crisis de 1994-1995 [Material de consulta histórica].',
  'Board of Governors of the Federal Reserve System. (2018). Predicting recession probabilities using the slope of the yield curve. FEDS Notes.',
  'Buffett, W. (2008, 16 de octubre). Buy American. I am. The New York Times.',
  'centralbank.watch. (2026). Recession probability 2026 | NY Fed yield curve model — 9 countries compared.',
  'CFA Institute. (s.f.). Understanding business cycles.',
  'Federal Reserve Bank of Cleveland. (s.f.). Yield curve and predicted GDP growth.',
  'Federal Reserve Bank of New York. (s.f.). The yield curve as a predictor of U.S. recessions.',
  'Fidelity Investments. (s.f.-a). The business cycle approach to equity sector investing.',
  'Fidelity Investments. (s.f.-b). The business cycle: Equity sector investing.',
  'Grokipedia. (2026). Conference Board Leading Economic Index.',
  'Investment Company Institute. (2026a, 2026b). Release: Active and index investing (marzo y mayo de 2026).',
  'National Bureau of Economic Research. (s.f.). Business cycle dating · US business cycle expansions and contractions.',
  "O'Connell, R. (CFA). (2026). Probability of recession: Key indicators and the NY Fed model.",
  'S&P Dow Jones Indices. (2025). S&P 500 Q1 2025 buybacks set quarterly record at $293 billion · Q4 2024 buybacks and 2024 record (+18.5 %).',
  'The Conference Board. (s.f.; 2023). US leading indicators · Description of components · LEI update.',
  'U.S. Bureau of Economic Analysis. (s.f.). Gross Domestic Product (GDP).',
  'U.S. Bureau of Labor Statistics. (s.f.). Consumer Price Index (CPI) · The employment situation.',
];
