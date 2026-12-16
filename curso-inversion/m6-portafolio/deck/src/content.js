// Guion único (fuente de verdad) del Módulo 6 «Portafolio de inversión». steps[0] = al llegar; steps[i] = clic i.
// src = parte del documento «Módulo 6 · Portafolio de Inversión · Investigación ampliada» (segunda edición).
// Orden del autor intacto: Sección 1 (temas 1–4) · Sección 2 (temas 5–8) · Sección 3 (tema 9).
// ch = capítulo (0 apertura … 10 cierre) · part = [n, N] (parte n de N del tema) · opt = tema complementario.
// Hilo: «La travesía del portafolio» con Marina, una inversionista ficticia. Cifras verificadas en prompt-maestro.md.
export const CHAPTERS = [
  { key: 'apertura', name: 'Apertura', color: '#0A2540' },
  { key: 'metas', name: '¿Qué quiero lograr?', color: '#1695A8', flag: 'A', block: 1 },
  { key: 'perfil', name: 'Mi perfil de inversionista', color: '#7C5CC4', flag: 'B', block: 1 },
  { key: 'datos', name: 'Datos del portafolio', color: '#C9862A', flag: 'C', block: 1 },
  { key: 'pro', name: 'Portafolio profesional', color: '#1E4FA0', flag: 'D', block: 1 },
  { key: 'activa', name: 'Pasiva vs. activa', color: '#D7263D', flag: 'E', block: 2 },
  { key: 'diver', name: 'Diversificación', color: '#16A085', flag: 'F', block: 2 },
  { key: 'alloc', name: 'Asset allocation', color: '#2C6FB7', flag: 'G', block: 2 },
  { key: 'dca', name: 'DCA', color: '#E0892B', flag: 'H', block: 2 },
  { key: 'rebal', name: 'Rebalanceo', color: '#2E9E5B', flag: 'I', block: 3 },
  { key: 'cierre', name: 'Cierre', color: '#0A2540' },
];
export const BLOCKS = ['', 'Bloque I · Planear la travesía', 'Bloque II · Elegir el rumbo', 'Bloque III · Mantener el rumbo'];
// Partes de cada tema (tira «Parte n de N» del encabezado)
export const PARTS = {
  1: ['La meta es el destino', 'Las tres coordenadas', 'Corto, mediano y largo plazo', 'Varias metas a la vez'],
  2: ['Qué es el perfil', 'Capacidad y tolerancia', 'Los tres perfiles', 'El perfil cambia'],
  3: ['La bitácora mínima', 'Peso y clase de activo', 'Costo base y valor de mercado'],
  4: ['Rendimiento total', 'Volatilidad', 'Índice de Sharpe', 'Pesos, comisiones y honestidad'],
  5: ['Dos formas de navegar', 'La evidencia del SPIVA', 'La brecha del comportamiento', '¿Qué hago con esto?'],
  6: ['Concepto', 'Tipos', 'Errores comunes', 'Recomendaciones por perfil'],
  7: ['Concepto', 'La decisión que más pesa', 'Asignación por perfil', 'Beta por sector'],
  8: ['Concepto', 'Importancia', 'Momentos de aplicación', 'Ejemplo'],
  9: ['Concepto y justificación', 'Métodos', 'Evidencia', 'Costos y recomendación'],
};

// Temas complementarios (botones del selector). on = encendido por defecto.
export const OPTS = [
  { k: 'twr', name: 'Ponderado por tiempo o por dinero', sub: 'Cómo miden las GIPS el rendimiento de un gestor', ch: 4, ic: 'clock', on: false },
  { k: 'aritmetica', name: 'La aritmética de la gestión activa', sub: 'El argumento de Sharpe (1991) en un pastel', ch: 5, ic: 'percent', on: false },
  { k: 'crisis', name: 'La correlación en crisis', sub: 'Por qué la diversificación se debilita en las tormentas', ch: 6, ic: 'alert', on: false },
  { k: 'siefores', name: 'Las Siefores generacionales', sub: 'Tu Afore ya usa una ruta por edad', ch: 7, ic: 'users', on: false },
];
export const DOMS = [];

export const SLIDES = [
  // ---------------- 0 · Apertura ----------------
  {
    id: 'a01', ch: 0, src: ['portada'], title: 'Portafolio de inversión',
    steps: [
      'Bienvenidos al Módulo 6: el portafolio de inversión. En los módulos anteriores aprendimos a conocer los instrumentos y a analizarlos; hoy aprendemos a juntarlos en un plan que funcione para nuestra vida.',
      'VALU se pone la gorra de capitán, porque hoy vamos a contar el portafolio como una travesía en velero: hay que saber a qué puerto vamos, qué barco tenemos, qué ruta tomamos y cómo corregimos el rumbo cuando el viento nos desvía.',
    ],
  },
  {
    id: 'a02', ch: 0, src: ['Introducción'], title: 'Un portafolio traduce metas en decisiones',
    steps: [
      'Un portafolio no es una lista de cosas que compraste. Es la traducción concreta de tus metas de vida en decisiones de cuánto dinero pones en cada tipo de inversión.',
      'La CONDUSEF lo resume en un orden: primero fijar una meta clara, luego hacer un presupuesto y conocer tu propio perfil de riesgo. Sólo entonces tiene sentido escoger instrumentos.',
      'Hoy nos acompaña Marina, una inversionista ficticia de 32 años. Tiene tres sueños: no quedarse sin colchón ante una emergencia, juntar el enganche de un departamento y retirarse con tranquilidad. Vamos a armar su portafolio con ella, paso por paso.',
    ],
  },
  {
    id: 'a03', ch: 0, src: ['guía del instructor'], title: 'Hoy vemos…',
    steps: [
      'Antes de zarpar elijo los temas complementarios: cómo se mide el rendimiento de un gestor, la aritmética de la gestión activa, la correlación en crisis y las Siefores generacionales. Los apagados se saltan solos; desde el botón Índice puedo regresar aquí o brincar a cualquier escena.',
    ],
  },
  {
    id: 'a04', ch: 0, src: ['Introducción'], title: 'La ruta de la travesía',
    steps: [
      'Esta es la carta de navegación de hoy: tres bloques y nueve puertos, en el mismo orden del documento del módulo.',
      'Bloque uno, planear la travesía: qué quiero lograr, cuál es mi perfil, qué datos lleva mi portafolio y qué vigila un profesional.',
      'Bloque dos, elegir el rumbo: inversión pasiva contra activa, diversificación, asignación de activos y el promedio de costo, el DCA.',
      'Bloque tres, mantener el rumbo: el rebalanceo, el tema que se agregó a la investigación porque sin él el paso del tiempo cambia en silencio el riesgo de la cartera. Cada tema viene en tres o cuatro partes; arriba siempre verás en qué parte vamos.',
    ],
  },

  // ---------------- 1 · ¿Qué quiero lograr? ----------------
  {
    id: 'm01', ch: 1, src: ['Sección 1'], title: '¿Qué quiero lograr con mis inversiones?',
    steps: [
      'Bloque uno, primer puerto: la meta. Saltarse este paso es, según la CONDUSEF, uno de los errores más comunes del inversionista que empieza: escoger primero el producto y preguntarse después si era el adecuado.',
    ],
  },
  {
    id: 'm02', ch: 1, part: [1, 4], src: ['Sección 1 · ¿Qué quiero lograr?'], title: 'La meta es el destino',
    steps: [
      'Ningún capitán sale del puerto sin saber a dónde va. Sin destino no hay forma de escoger el barco, la ruta ni cuánta comida subir. Con el dinero pasa igual: sin meta no se puede escoger horizonte, riesgo ni instrumentos.',
      'La meta ordena todo lo demás en cadena: la meta define el horizonte, el tiempo que falta; y el horizonte define cuánto riesgo de mercado puede aguantar razonablemente la cartera.',
      'Por eso una meta a 30 años puede aguantar las caídas de la bolsa, porque hay tiempo para recuperarse; una meta a 3 años no tiene ese margen y necesita instrumentos más líquidos y estables.',
      'En el lenguaje del CFA Institute, esto se escribe en una Política de Inversión: objetivos de rendimiento y de riesgo, y restricciones como el horizonte, la liquidez, los impuestos y las circunstancias de cada persona. Es la carta de navegación por escrito.',
    ],
  },
  {
    id: 'm03', ch: 1, part: [2, 4], src: ['Sección 1 · ¿Qué quiero lograr?'], title: 'Las tres coordenadas de una meta',
    steps: [
      'Una meta deja de ser un deseo cuando tiene tres coordenadas, igual que un punto en la carta náutica: cuánto, cuándo y con cuánto al mes.',
      'Primera, el monto objetivo: cuánto dinero se necesita. Marina quiere juntar 300 mil pesos para el enganche.',
      'Segunda, la fecha objetivo: cuándo lo necesita. Marina lo quiere dentro de 5 años.',
      'Tercera, la aportación periódica: cuánto hay que ahorrar cada mes, a una tasa razonable, para llegar. Ésta sale de una fórmula: la meta multiplicada por la tasa del mes, entre el factor de crecimiento menos uno.',
      'Con 7 % anual, Marina necesita unos 4,190 pesos al mes. Sin rendimiento, tendría que apartar 5,000. Los 810 pesos de diferencia al mes los pone el interés compuesto: casi 48,600 pesos en total.',
      'Un detalle profesional: los precios suben. Si la inflación anda en el objetivo del Banco de México, 3 % al año, lo que hoy cuesta 300 mil costará unos 347,800 dentro de 5 años. Conviene fijar la meta en pesos del futuro.',
    ],
  },
  {
    id: 'm04', ch: 1, part: [2, 4], src: ['Sección 1 · ¿Qué quiero lograr?'], title: 'Simulador · La calculadora de la meta',
    steps: [
      'Simulador: la calculadora de la meta. Arriba ves la aportación mensual; abajo, cuánto pones tú y cuánto pone el rendimiento. Empezamos con el enganche de Marina: 300 mil en 5 años al 7 %.',
      'Si Marina se da el doble de tiempo, 10 años, la aportación baja a menos de la mitad: unos 1,730 pesos al mes. El tiempo es el aliado más barato.',
      'Ahora una meta de retiro: 3 millones en 30 años al 8 % anual. Mira cómo la mayor parte la pone el rendimiento, no la persona. Por eso conviene empezar pronto.',
      'Y si lo pone en una cuenta que no paga nada, 0 %, todo sale de su bolsillo. Mueve tú las palancas con el grupo: monto, años y tasa.',
    ],
  },
  {
    id: 'm05', ch: 1, part: [3, 4], src: ['Sección 1 · ¿Qué quiero lograr?'], title: 'Corto, mediano y largo plazo',
    steps: [
      'Las metas se agrupan por su horizonte, y cada grupo pide un tipo de barco distinto.',
      'Corto plazo, menos de 2 años: el fondo de emergencia, el enganche de un bien o un viaje planeado. Piden instrumentos muy líquidos y de bajo riesgo, como Cetes o fondos de deuda de corto plazo.',
      'Mediano plazo, de 2 a 7 años: los estudios o el inicio de un negocio. Permiten una mezcla moderada de deuda y renta variable.',
      'Largo plazo, más de 7 años: el retiro o el patrimonio familiar. Toleran más renta variable, porque el tiempo diluye la volatilidad de corto plazo.',
      'Y antes de todo, el puerto de abrigo: la CONDUSEF recomienda un fondo de emergencia de tres a seis meses de tus gastos fijos. Si Marina gasta 15 mil al mes, son entre 45 y 90 mil pesos guardados donde los pueda sacar rápido.',
    ],
  },
  {
    id: 'm06', ch: 1, part: [4, 4], src: ['Sección 1 · ¿Qué quiero lograr?'], title: 'Varias metas a la vez',
    steps: [
      'En la vida real casi nadie tiene una sola meta. Marina tiene tres al mismo tiempo, cada una con su propio horizonte.',
      'La solución profesional es separar el portafolio en compartimentos: una sub-cartera por meta. Se le llama inversión por objetivos, en inglés goals-based investing.',
      'Tiene base académica: el Nobel Richard Thaler estudió la contabilidad mental, nuestra costumbre de poner el dinero en cajitas. Das, Markowitz, Scheid y Statman demostraron en 2010 que usar esas cajitas a propósito, una por meta, puede ser tan eficiente como una sola cartera.',
      'Así queda Marina: el fondo de emergencia en deuda de corto plazo, el enganche en una mezcla moderada y el retiro con más renta variable. Tres barcos, tres rutas, un mismo capitán.',
    ],
  },

  // ---------------- 2 · Perfil ----------------
  {
    id: 'p01', ch: 2, src: ['Sección 1'], title: 'Definir mi perfil de inversionista',
    steps: [
      'Segundo puerto: el perfil de inversionista. Junto con la meta es el segundo pilar sobre el que se diseña cualquier portafolio.',
    ],
  },
  {
    id: 'p02', ch: 2, part: [1, 4], src: ['Sección 1 · Perfil'], title: 'Qué es el perfil y de qué se construye',
    steps: [
      'El perfil es la categoría que describe tu tolerancia al riesgo, tu horizonte y tu experiencia. Es como saber qué barco tienes y qué tan bien navegas antes de salir a mar abierto.',
      'Se construye con varias piezas: tus objetivos, el horizonte, la edad, la estabilidad de tu trabajo, tus conocimientos y experiencia, y tu disposición a aguantar pérdidas temporales.',
      'En México no es opcional: desde 2015 las reglas de la CNBV para los servicios de inversión piden que la casa de bolsa o el banco conozca tu perfil, normalmente con un cuestionario, antes de darte asesoría.',
      'Y que lo que te recomienden sea razonable para ese perfil. Si un producto es más riesgoso que tu perfil, no te lo deberían recomendar. Por eso conviene contestar el cuestionario con honestidad, no con la respuesta que suena mejor.',
    ],
  },
  {
    id: 'p03', ch: 2, part: [2, 4], src: ['Sección 1 · Perfil'], title: 'Capacidad y tolerancia',
    steps: [
      'Dentro del perfil hay dos medidas que se confunden mucho. El CFA Institute las llama capacidad y disposición; el documento, capacidad y tolerancia.',
      'La capacidad es objetiva: cuánto riesgo te puedes permitir sin poner en peligro la meta. Depende del horizonte, de la estabilidad de tus ingresos y de tener un colchón de liquidez. Es qué tan resistente es el barco.',
      'La tolerancia es subjetiva y psicológica: cuánta caída aguantas sin tomar decisiones impulsivas. Es el estómago del capitán cuando llegan las olas.',
      'Cuando no coinciden, la regla profesional es quedarse con la más conservadora de las dos. Alguien con un barco muy fuerte pero que se marea con nada debe navegar como si su barco fuera pequeño: así no abandona la ruta en el peor momento.',
    ],
  },
  {
    id: 'p04', ch: 2, part: [3, 4], src: ['Sección 1 · Perfil', 'Tabla de perfiles'], title: 'Los tres perfiles y por qué importan',
    steps: [
      'Los perfiles se agrupan en tres grandes familias.',
      'Conservador: tolerancia baja; cuida el capital antes que el rendimiento. Horizonte corto a mediano. Cetes, fondos de deuda gubernamental y pagarés bancarios.',
      'Moderado: acepta algo de volatilidad a cambio de más rendimiento esperado. Horizonte mediano a largo. Mezcla de deuda y renta variable y fondos indexados balanceados.',
      'Agresivo, que el documento llama riesgoso: prioriza el crecimiento y aguanta caídas temporales importantes. Horizonte largo. Renta variable, ETF sectoriales y mercados emergentes.',
      '¿Por qué importa tanto? Porque perder duele más de lo que alegra ganar. Kahneman y Tversky lo midieron: una pérdida pesa más o menos el doble que una ganancia del mismo tamaño. Un conservador con todo en bolsa probablemente venderá en pánico en la primera caída y convertirá una baja temporal en una pérdida real.',
    ],
  },
  {
    id: 'p05', ch: 2, part: [4, 4], src: ['Sección 1 · Perfil'], title: 'El perfil cambia',
    steps: [
      'El perfil no es un tatuaje. La CONDUSEF recuerda que hay que revisarlo cuando cambian la edad, los ingresos, la familia o la experiencia.',
      'Los profesionales usan cuestionarios que convierten preguntas como «¿qué harías si tu cartera cae 20 %?» en una puntuación. Contestarlo cada año permite ver con números si tu perfil cambió.',
      'También hay eventos que obligan a revisarlo: un hijo, un cambio de trabajo, una herencia, o acercarte a la fecha de tu meta.',
      'Marina hoy es moderada. Cuando falten dos años para el enganche, esa sub-cartera debería volverse conservadora, aunque ella siga siendo moderada en su retiro.',
    ],
  },

  // ---------------- 3 · Datos ----------------
  {
    id: 'd01', ch: 3, src: ['Sección 1'], title: '¿Qué datos debe llevar un portafolio?',
    steps: [
      'Tercer puerto: la bitácora. Un portafolio bien documentado no es sólo el registro de qué compraste: es la bitácora que dice si la travesía sigue rumbo a la meta.',
    ],
  },
  {
    id: 'd02', ch: 3, part: [1, 3], src: ['Sección 1 · Datos'], title: 'La bitácora mínima',
    steps: [
      'Como mínimo, cada posición del portafolio registra nueve datos.',
      'Qué compré: el instrumento y el emisor. Cuándo y a cuánto: la fecha y el precio de adquisición. Cuánto: la cantidad de títulos y el monto invertido.',
      'Y cómo encaja en el todo: la moneda, el peso dentro de la cartera y la clase de activo a la que pertenece: renta fija, renta variable, efectivo o alternativos.',
      'Ésta es la bitácora de Marina con seis posiciones. Sin este registro no sabría si su estrategia funciona o si sólo está reaccionando a las noticias del día.',
    ],
  },
  {
    id: 'd03', ch: 3, part: [2, 3], src: ['Sección 1 · Datos'], title: 'Peso y clase de activo',
    steps: [
      'El peso de una posición es su valor entre el valor total de la cartera. Así de simple, y es el dato que más se vigila.',
      'Marina tiene 211,900 pesos. Sus Cetes valen 60,600: pesan 28.6 %. Su ETF de acciones mexicanas vale 56,000: pesa 26.4 %.',
      'Sumando por clase de activo: 47.9 % en renta fija, 48.4 % en renta variable y 3.8 % en efectivo. Ésa es su mezcla real, la que define su riesgo.',
      'Y aquí está la conexión con el último tema del día: si la renta variable sube mucho, su peso crece solo. Vigilar el peso es lo que avisa cuándo hay que rebalancear.',
    ],
  },
  {
    id: 'd04', ch: 3, part: [3, 3], src: ['Sección 1 · Datos'], title: 'Costo base y valor de mercado',
    steps: [
      'Un registro completo distingue dos números por posición: el costo base, lo que pagaste, y el valor de mercado, lo que vale hoy.',
      'Marina compró 100 acciones de La Espiga a 120 pesos: costo base de 12,000. Hoy cotizan en 135: valor de mercado de 13,500.',
      'La diferencia, 1,500 pesos, es una ganancia no realizada: existe en papel mientras no vendas. Si vende, se vuelve realizada.',
      'Y ahí aparecen los impuestos: en México, la ganancia por vender acciones en la bolsa paga 10 % de ISR, según el artículo 129 de la Ley del ISR. Sobre esos 1,500 serían 150 pesos. Por eso el costo base se guarda siempre.',
    ],
  },

  // ---------------- 4 · Portafolio profesional ----------------
  {
    id: 'f01', ch: 4, src: ['Sección 1'], title: 'Datos de un portafolio profesional',
    steps: [
      'Cuarto puerto: el tablero de instrumentos. Un portafolio gestionado con criterio profesional no sólo pregunta cuánto ganó, sino cuánto riesgo tomó para lograrlo. Son las mismas métricas que estudia el programa CFA.',
    ],
  },
  {
    id: 'f02', ch: 4, part: [1, 4], src: ['Sección 1 · Portafolio profesional'], title: 'Rendimiento total',
    steps: [
      'Primer instrumento del tablero: el rendimiento total. Suma lo que subió el precio y lo que te pagaron en el camino: dividendos o intereses.',
      'La fórmula: precio final menos precio inicial, más lo cobrado, todo entre el precio inicial.',
      'La Espiga pasó de 120 a 135 y pagó 3 pesos de dividendo: 15 más 3 entre 120, igual a 15 %. Si sólo miras el precio verías 12.5 %; el rendimiento total cuenta la historia completa.',
    ],
  },
  {
    id: 'o01', ch: 4, part: [1, 4], opt: 'twr', src: ['Sección 1 · GIPS', 'complemento'], title: 'Ponderado por tiempo o por dinero',
    steps: [
      'Complemento: hay dos formas de medir el rendimiento cuando entra y sale dinero. Las normas GIPS del CFA Institute piden la ponderada por tiempo para comparar gestores.',
      'Ejemplo: Marina empieza el año con 100 mil. En el primer semestre sube 10 % y llega a 110 mil; entonces mete otros 100 mil. En el segundo semestre cae 10 %: termina con 189 mil.',
      'Ponderado por tiempo: 1.10 por 0.90, menos uno: −1 %. Mide la habilidad del gestor, sin importar cuándo entró el dinero.',
      'Ponderado por dinero: Marina puso 200 mil y tiene 189 mil: su experiencia real fue de alrededor de −7.3 % al año. La diferencia la causó el momento de su aportación, justo antes de la caída. Las dos son correctas; responden preguntas distintas.',
    ],
  },
  {
    id: 'f03', ch: 4, part: [2, 4], src: ['Sección 1 · Portafolio profesional'], title: 'Volatilidad',
    steps: [
      'Segundo instrumento: la volatilidad, que se mide con la desviación estándar. Dice qué tanto se alejan los rendimientos de su promedio. Es el oleaje de la travesía.',
      'Dos barcos con el mismo rendimiento promedio, 8 % al año durante 5 años. El barco A navega en agua tranquila: 6, 9, 7, 10 y 8 %. El barco B, en tormenta: 25, menos 12, 18, menos 5 y 14 %.',
      'La desviación estándar de A es de 1.6 puntos; la de B, de casi 16. Mismo promedio, oleaje diez veces mayor.',
      'Y algo que sorprende: con 100 mil, A termina con unos 146,900 pesos y B con unos 140,600. Mismo promedio y distinto resultado: la volatilidad le cobra al interés compuesto. Por eso un profesional nunca juzga un rendimiento sin mirar el oleaje.',
    ],
  },
  {
    id: 'f04', ch: 4, part: [3, 4], src: ['Sección 1 · Índice de Sharpe'], title: 'Índice de Sharpe',
    steps: [
      'Tercer instrumento: el Índice de Sharpe. Lo propuso William F. Sharpe en 1966, en su artículo «Mutual Fund Performance»; en 1990 compartió el Nobel de Economía con Harry Markowitz y Merton Miller.',
      'Responde una pregunta simple: ¿cuánto rendimiento extra recibiste por cada unidad de riesgo que aguantaste?',
      'Arriba va el premio: el rendimiento del portafolio menos la tasa libre de riesgo, lo que habrías ganado sin arriesgar, en Cetes. Abajo va el riesgo: la desviación estándar del portafolio.',
      'Comparemos. El portafolio A rindió 12 % con volatilidad de 15 %; el B, 10 % con volatilidad de 6 %. Con Cetes al 7 %: A da 5 entre 15, 0.33; B da 3 entre 6, 0.50. B ganó menos, pero te pagó más por cada unidad de oleaje.',
    ],
  },
  {
    id: 'f05', ch: 4, part: [3, 4], src: ['Sección 1 · Índice de Sharpe'], title: 'Simulador · Índice de Sharpe',
    steps: [
      'Simulador: dos barcos, A y B. Mueve su rendimiento y su volatilidad y mira cuál navega mejor por cada ola. Empezamos con el ejemplo: 0.33 contra 0.50.',
      'Si A sube su rendimiento a 16 %, su Sharpe llega a 0.60 y ahora sí supera a B: ganó más y compensó su oleaje.',
      'Si la tasa libre de riesgo sube a 9 %, el premio de los dos se encoge. Con Cetes más altos, arriesgarse paga menos.',
      'Regresamos al ejemplo, pero ahora B se vuelve tan agitado como A: su ventaja desaparece, porque con el mismo oleaje gana el que rinde más. Mueve tú las palancas: el índice siempre compara premio contra oleaje.',
    ],
  },
  {
    id: 'f06', ch: 4, part: [4, 4], src: ['Sección 1 · Portafolio profesional', 'GIPS'], title: 'Pesos, comisiones y medir con honestidad',
    steps: [
      'Último instrumento: el peso por clase de activo y por emisor. Vigilar que nada haya crecido de más es la señal que activa el rebalanceo.',
      'Y las comisiones. La CONDUSEF pide investigarlas y vigilarlas, porque erosionan el rendimiento en silencio, año tras año.',
      'Con números: 100 mil pesos a 20 años, con un rendimiento bruto de 9 %. Con comisión de 0.25 % al año terminas con unos 535 mil; con 1.75 % al año, con unos 405 mil. La diferencia, casi 130 mil pesos, se la quedó la comisión.',
      'Por último, medir con honestidad. Desde 1999 el CFA Institute administra las normas GIPS, voluntarias y mundiales, que prohíben trucos como mostrar sólo la mejor cuenta o escoger el periodo que hace lucir mejor una estrategia. Es el mismo criterio para tu propio portafolio: medir igual, siempre.',
    ],
  },

  // ---------------- 5 · Pasiva vs. activa ----------------
  {
    id: 'v01', ch: 5, src: ['Sección 2'], title: 'Inversión pasiva vs. inversión activa',
    steps: [
      'Bloque dos: elegir el rumbo. Quinto puerto, quizá el debate más estudiado de toda la industria: ¿intentas ganarle al mercado o simplemente lo copias?',
    ],
  },
  {
    id: 'v02', ch: 5, part: [1, 4], src: ['Sección 2 · Pasiva vs. activa'], title: 'Dos formas de navegar',
    steps: [
      'La inversión activa busca superar a un índice de referencia, el benchmark. Un gestor, o tú mismo, escoge instrumentos con el análisis fundamental o técnico que vimos en el Módulo 5. Es el capitán que hace zigzag buscando mejor viento.',
      'La inversión pasiva renuncia a eso a propósito: sólo copia un índice completo con fondos indexados o ETF, como vimos en el Módulo 3. Es el barco que aprovecha la corriente.',
      'La diferencia clave está en los costos. El zigzag cuesta: más análisis, más operaciones y comisiones más altas. Copiar el índice cuesta poco.',
      'La pregunta entonces es: ¿el zigzag gana lo suficiente para pagar sus costos? Para eso hay datos de más de veinte años.',
    ],
  },
  {
    id: 'v03', ch: 5, part: [2, 4], src: ['Sección 2 · Pasiva vs. activa', 'Gráfico 2'], title: 'La evidencia del SPIVA',
    steps: [
      'S&P Dow Jones Indices publica desde 2002 el reporte SPIVA, que compara a los fondos activos contra su índice. Cuenta también a los fondos que cerraron por malos resultados.',
      'En 2025, el 79 % de los fondos activos de acciones grandes de Estados Unidos quedó por debajo del S&P 500. En 2024 había sido el 65 %.',
      'Lo más fuerte es la persistencia: a 15 años, cerca del 90 % quedó por debajo; a 20 años, cerca del 93 %. Ojo: el gráfico del documento pone 65 % a 10 años, pero ése es el dato de 2024 a un año; a 10 años la cifra es mucho más alta.',
      'Y en México: el SPIVA de América Latina reporta que en 2025 el 75.6 % de los fondos de acciones mexicanas quedó por debajo del S&P/BMV IRT, que subió 35.2 % ese año. Superar al mercado de forma sostenida es la excepción, no la regla.',
    ],
  },
  {
    id: 'o02', ch: 5, part: [2, 4], opt: 'aritmetica', src: ['Sección 2 · Pasiva vs. activa', 'complemento'], title: 'La aritmética de la gestión activa',
    steps: [
      'Complemento: en 1991 William Sharpe publicó en el Financial Analysts Journal, la revista del CFA Institute, un argumento de pura aritmética.',
      'El mercado completo es la suma de los inversionistas pasivos y los activos. Los pasivos, por definición, obtienen el rendimiento del mercado antes de costos.',
      'Entonces los activos, en conjunto, también obtienen el rendimiento del mercado antes de costos: lo que unos ganan de más, otros lo ganan de menos.',
      'Después de costos, el peso promedio invertido de forma activa tiene que rendir menos que el pasivo, porque paga más. No dice que ningún gestor gane; dice que el promedio no puede.',
    ],
  },
  {
    id: 'v04', ch: 5, part: [3, 4], src: ['Sección 2 · Pasiva vs. activa', 'Gráfico 5'], title: 'La brecha del comportamiento',
    steps: [
      'Ahora los inversionistas, no los fondos. DALBAR mide desde 1994 cuánto gana el inversionista promedio comparado con el mercado en el que invierte.',
      'En 2022 el S&P 500 cayó 18.1 % y el inversionista promedio de acciones, 21.2 %. En 2023 el mercado subió 26.3 % y el inversionista, 20.8 %.',
      'En 2024 la brecha fue enorme: 25.0 % del mercado contra 16.5 % del inversionista, 848 puntos base en un solo año. En 2025 se cerró a 0.72 puntos, la tercera más chica desde 1985.',
      'La causa no es el producto: es el capitán. Comprar en la euforia y vender en el pánico. Por eso el perfil bien definido y la disciplina valen tanto como escoger el instrumento.',
    ],
  },
  {
    id: 'v05', ch: 5, part: [4, 4], src: ['Sección 2 · Pasiva vs. activa'], title: '¿Qué hago con esto?',
    steps: [
      'El SPIVA no dice que la gestión activa sea inútil siempre. Hay mercados menos eficientes, como algunos emergentes o la deuda especulativa, donde ciertos gestores han mostrado ventajas.',
      'Pero sí obliga a una pregunta con evidencia en la mano: ¿estoy dispuesto a pagar más comisión por una gestión que, en el mercado más grande y estudiado del mundo, rara vez compensa su costo?',
      'Y DALBAR agrega otra capa: aunque elijas un vehículo pasivo y barato, tu propio comportamiento puede seguir siendo la fuente más grande de bajo rendimiento.',
      'Para Marina, la conclusión práctica es un núcleo pasivo y barato, y si quiere, una porción pequeña activa que pueda vigilar, sin dejar que las emociones manejen el timón.',
    ],
  },

  // ---------------- 6 · Diversificación ----------------
  {
    id: 'x01', ch: 6, src: ['Sección 2'], title: 'Diversificación',
    steps: [
      'Sexto puerto: la diversificación. No es una simple recomendación de sentido común: es un resultado matemático que ganó un premio Nobel.',
    ],
  },
  {
    id: 'x02', ch: 6, part: [1, 4], src: ['Sección 2 · Diversificación · Concepto'], title: 'Markowitz y la correlación',
    steps: [
      'Diversificar es repartir el capital entre activos que no se mueven igual, para bajar el riesgo total sin sacrificar en la misma proporción el rendimiento. Como un barco con compartimentos estancos: si uno se inunda, el barco sigue a flote.',
      'Harry Markowitz lo demostró en 1952 en «Portfolio Selection», en el Journal of Finance, y por eso compartió el Nobel de 1990. Antes se buscaban acciones baratas una por una; después, la pregunta fue cómo se comportan juntas.',
      'La pieza clave es la correlación, rho: va de menos 1 a más 1. Más 1, se mueven idéntico y no hay diversificación real; 0, son independientes; menos 1, se mueven al revés.',
      'La ecuación de dos activos lo muestra: la varianza del portafolio suma los riesgos de cada uno más un término que depende de rho. Con 60 % en acciones de volatilidad 18 % y 40 % en bonos de 6 %: si rho es 1, la cartera tiene 13.2 %; si rho es 0, sólo 11.1 %; si fuera menos 1, 8.4 %. Mismo dinero, menos oleaje.',
    ],
  },
  {
    id: 'x03', ch: 6, part: [1, 4], src: ['Sección 2 · Diversificación · Concepto'], title: 'Simulador · La correlación',
    steps: [
      'Simulador: mueve la correlación y el peso en acciones, y mira cómo cambia la volatilidad de la cartera. La curva muestra todas las mezclas posibles entre los dos activos.',
      'Con correlación 1 la curva es una recta: mezclar no ayuda, sólo promedia.',
      'Con correlación 0 la curva se dobla hacia la izquierda: hay mezclas con menos riesgo que el activo más tranquilo por sí solo.',
      'Con correlación menos 1, en teoría, existe una mezcla sin riesgo. En la vida real casi no hay activos así; el objetivo realista es juntar activos con la correlación más baja posible.',
    ],
  },
  {
    id: 'x04', ch: 6, part: [2, 4], src: ['Sección 2 · Diversificación · Tipos', 'Gráfico 6'], title: 'Tipos de diversificación',
    steps: [
      'La diversificación tiene cinco dimensiones que se complementan.',
      'Por clase de activo: renta fija, renta variable, efectivo y alternativos, que responden distinto a un mismo entorno. Geográfica: varios países, para no depender del riesgo político o cambiario de una sola economía.',
      'Sectorial: industrias con ciclos distintos, como tecnología, energía, consumo básico y salud. Por emisor: no concentrar en una sola empresa, por sólida que parezca. Y temporal: aportar a lo largo del tiempo, el DCA que veremos más adelante.',
      'La diversificación por emisor tiene un límite claro. El riesgo de cada empresa se puede eliminar casi por completo; el riesgo del mercado, no. Meir Statman calculó en 1987 que se necesitan al menos 30 a 40 acciones al azar para estar bien diversificado.',
    ],
  },
  {
    id: 'x05', ch: 6, part: [3, 4], src: ['Sección 2 · Diversificación · Errores'], title: 'Errores comunes',
    steps: [
      'Cuatro errores frecuentes. Primero, la diversificación de nombre: 15 acciones distintas que son del mismo sector y del mismo país. Ante el mismo golpe se mueven juntas.',
      'Segundo, sobrediversificar: tantos pedazos que los costos y el seguimiento se vuelven inmanejables, sin bajar más el riesgo.',
      'Tercero, ignorar la correlación real: en las crisis, las correlaciones entre activos de riesgo tienden a subir. Justo cuando más se necesita la protección, se debilita.',
      'Cuarto, confundir el número de posiciones con diversificación. Lo que importa es cómo se mueven entre sí, no cuántas líneas tiene el estado de cuenta.',
    ],
  },
  {
    id: 'o03', ch: 6, part: [3, 4], opt: 'crisis', src: ['Sección 2 · Diversificación · Errores', 'complemento'], title: 'La correlación en crisis',
    steps: [
      'Complemento: Longin y Solnik estudiaron en 2001, en el Journal of Finance, los mercados accionarios de varios países y encontraron que su correlación aumenta en los mercados bajistas, no en los alcistas.',
      'En la industria se dice que en las crisis «las correlaciones se van a uno»: los activos de riesgo caen juntos.',
      'La defensa no es más acciones de otros países, sino otra clase de activo: deuda de alta calidad y efectivo, que suelen comportarse distinto en esos momentos.',
      'Por eso el asset allocation, que veremos enseguida, es el primer compartimento estanco del barco.',
    ],
  },
  {
    id: 'x06', ch: 6, part: [4, 4], src: ['Sección 2 · Diversificación · Recomendaciones'], title: 'Recomendaciones por perfil',
    steps: [
      'Cómo diversifica cada perfil. Conservador: la mayor parte en renta fija de corto y mediano plazo, con 10 a 20 % en renta variable muy diversificada, por ejemplo un fondo indexado global, para que la inflación no se coma su poder de compra.',
      'Moderado: una mezcla equilibrada, de 40 a 60 % en cada clase, con diversificación geográfica y sectorial a propósito dentro de las acciones.',
      'Agresivo: renta variable diversificada en el mundo, de 70 a 90 % o más, incluso mercados emergentes, aceptando más volatilidad de corto plazo.',
      'Diversificar es tan serio que en Estados Unidos se volvió deber legal: la Uniform Prudent Investor Act de 1994, basada en las reglas de inversión prudente de 1992, obliga a quien administra dinero ajeno a diversificar. El documento dice 1992 para la ley; la ley es de 1994.',
    ],
  },

  // ---------------- 7 · Asset allocation ----------------
  {
    id: 'k01', ch: 7, src: ['Sección 2'], title: 'Asset allocation',
    steps: [
      'Séptimo puerto: la asignación de activos, en inglés asset allocation. Es la decisión de cuánto lastre y cuánta vela lleva el barco.',
    ],
  },
  {
    id: 'k02', ch: 7, part: [1, 4], src: ['Sección 2 · Asset allocation · Concepto'], title: 'Entre clases, no dentro',
    steps: [
      'Asignar activos es decidir qué porcentaje va a cada clase, renta fija, renta variable, efectivo y alternativos, antes de escoger los instrumentos concretos.',
      'La diferencia con la diversificación: la diversificación opera dentro de cada clase, por ejemplo repartir las acciones entre sectores. El asset allocation opera entre las clases.',
      'En el barco: la renta fija es el lastre de la quilla, da estabilidad; la renta variable es la vela, da velocidad. Mucha vela y poco lastre: rápido pero se escora con cada ráfaga.',
      'Poco a poco veremos que esta mezcla, más que cualquier acción en particular, decide cómo se va a sentir la travesía.',
    ],
  },
  {
    id: 'k03', ch: 7, part: [2, 4], src: ['Sección 2 · Asset allocation · Concepto'], title: 'La decisión que más pesa',
    steps: [
      'Uno de los estudios más citados de la historia: Brinson, Hood y Beebower, 1986, en el Financial Analysts Journal. Analizaron 91 grandes planes de pensiones de Estados Unidos entre 1974 y 1983.',
      'Encontraron que la política de asignación de activos explicaba, en promedio, el 93.6 % de la variación del rendimiento de cada plan a lo largo del tiempo; el market timing y la selección de valores, muy poco. En 1991 lo confirmaron con 82 planes: 91.5 %.',
      'Aquí hay que corregir una lectura del documento: ese 90 % no habla de las diferencias entre fondos. Ibbotson y Kaplan lo aclararon en 2000: explica cerca del 90 % de los altibajos de un fondo en el tiempo, cerca del 40 % de las diferencias entre fondos y cerca del 100 % del nivel de rendimiento.',
      'La conclusión práctica se sostiene: la decisión más importante no es qué acción comprar, sino qué porcentaje pones en renta variable frente a renta fija.',
    ],
  },
  {
    id: 'k04', ch: 7, part: [3, 4], src: ['Sección 2 · Asset allocation · Por perfil', 'Gráfico 1'], title: 'Asignación según el perfil',
    steps: [
      'Los rangos ilustrativos por perfil, que deben ajustarse a la meta, al horizonte y a la situación de cada quien.',
      'Conservador: 70 a 85 % renta fija, 10 a 20 % renta variable y 5 a 10 % efectivo o alternativos.',
      'Moderado: 40 a 55 % renta fija, 40 a 55 % renta variable y 5 a 10 % efectivo o alternativos.',
      'Agresivo: 10 a 25 % renta fija, 70 a 85 % renta variable y hasta 5 % efectivo o alternativos. Marina, moderada, está en 48 % de renta variable: dentro de su rango.',
    ],
  },
  {
    id: 'k05', ch: 7, part: [3, 4], src: ['Sección 2 · Asset allocation · Por perfil'], title: 'Simulador · Lastre y vela',
    steps: [
      'Simulador: mueve el porcentaje en renta variable y mira cómo cambian el rendimiento esperado, el oleaje y el año muy malo, que aquí es el rendimiento esperado menos dos veces la volatilidad. Supuestos ilustrativos: acciones con 10 % esperado y volatilidad de 18 %; renta fija con 7 % y 6 %; correlación de 0.1.',
      'Conservador, 15 % en acciones: el barco casi no se escora. Rendimiento esperado cercano a 7.5 %, oleaje de 6 % y un año muy malo cerca de menos 4.6 %.',
      'Moderado, 50 %: más velocidad y más escora. Rendimiento esperado de 8.5 %, oleaje cercano a 10 % y un año muy malo cerca de menos 11 %.',
      'Agresivo, 80 %: el más rápido en promedio, 9.4 %, pero un año muy malo puede rondar menos 20 %. La pregunta no es cuál rinde más, sino cuál aguantas sin saltar del barco.',
    ],
  },
  {
    id: 'o04', ch: 7, part: [3, 4], opt: 'siefores', src: ['Sección 2 · Asset allocation', 'complemento'], title: 'Las Siefores generacionales',
    steps: [
      'Complemento mexicano: desde diciembre de 2019 tu Afore invierte en Siefores generacionales, fondos agrupados por año de nacimiento.',
      'Es lo que en el mundo se llama fondo con fecha objetivo: cuando eres joven lleva más renta variable y, conforme se acerca tu retiro, va pasando a renta fija.',
      'Es asset allocation que cambia con el tiempo por diseño: una ruta de lastre y vela pensada para tu edad.',
      'Antes, el trabajador cambiaba de Siefore al cumplir ciertas edades; ahora su fondo lo acompaña toda la vida laboral y se ajusta solo.',
    ],
  },
  {
    id: 'k06', ch: 7, part: [4, 4], src: ['Sección 2 · Asset allocation · Beta por sector', 'Gráfico 7'], title: 'Beta por sector',
    steps: [
      'Dentro de la renta variable hay otra medida de riesgo: la beta. Dice qué tan sensible es una acción o un sector a los movimientos del mercado: cuánto viento atrapa su vela.',
      'Beta 1: se mueve en promedio como el mercado. Mayor que 1: amplifica, como tecnología o consumo discrecional. Menor que 1: se mueve menos, como servicios públicos o consumo básico.',
      'La beta viene del modelo CAPM que Sharpe publicó en 1964 a partir de Markowitz. Para estimarla por sector, los analistas usan la base pública que actualiza Aswath Damodaran en NYU Stern: promedia muchas empresas para reducir el ruido de una sola.',
      'Y la beta de una cartera es el promedio ponderado de las betas. Un conservador que, sin saberlo, llena sus acciones de semiconductores puede tener mucho más riesgo de mercado del que su perfil tolera, aunque crea estar diversificado.',
    ],
  },
  {
    id: 'k07', ch: 7, part: [4, 4], src: ['Sección 2 · Asset allocation · Beta por sector'], title: 'Simulador · La beta de la cartera',
    steps: [
      'Simulador: reparte la parte de acciones entre sectores defensivos, el mercado completo y sectores cíclicos, y mira la beta total. Betas ilustrativas con base en la metodología de Damodaran.',
      'Todo en el mercado completo: beta 1. La vela atrapa exactamente el viento del mercado.',
      'Todo en cíclicos, como tecnología y semiconductores: beta de alrededor de 1.4. Si el mercado cae 10 %, esta parte tiende a caer cerca de 14 %.',
      'Todo en defensivos: beta cercana a 0.55. Si el mercado cae 10 %, tiende a caer cerca de 5.5 %. La beta permite que tu riesgo sea una decisión, no un accidente.',
    ],
  },

  // ---------------- 8 · DCA ----------------
  {
    id: 'c01', ch: 8, src: ['Sección 2'], title: 'DCA · Dollar Cost Averaging',
    steps: [
      'Octavo puerto: el promedio de costo, en inglés Dollar Cost Averaging o DCA. Es la diversificación en el tiempo.',
    ],
  },
  {
    id: 'c02', ch: 8, part: [1, 4], src: ['Sección 2 · DCA · Concepto'], title: 'Concepto y fórmula',
    steps: [
      'El DCA consiste en invertir una cantidad fija cada cierto tiempo, por ejemplo cada mes, sin importar si el precio está alto o bajo.',
      'Como la aportación es fija, compra más unidades cuando el precio está bajo y menos cuando está alto. Como subir provisiones en cada puerto: con el mismo dinero cargas más barriles donde están baratos.',
      'La fórmula: costo promedio igual a la suma de las aportaciones entre la suma de las unidades compradas.',
      'Por esa razón el costo promedio queda siempre igual o por debajo del precio promedio simple: los meses baratos pesan más. Es una propiedad matemática, no una predicción.',
    ],
  },
  {
    id: 'c03', ch: 8, part: [2, 4], src: ['Sección 2 · DCA · Importancia'], title: 'Importancia: un problema de conducta',
    steps: [
      'Aquí viene la parte honesta. Vanguard comparó invertir todo de una vez contra hacerlo por partes en Estados Unidos, Reino Unido y Australia: invertir todo de golpe ganó alrededor del 68 % de las veces.',
      'La razón: los mercados suben más veces de las que bajan, y el dinero invertido de inmediato pasa más tiempo trabajando. El documento menciona un rango de 62 a 74 %; en la fuente encontramos alrededor de 68 %, dos de cada tres.',
      'Entonces, ¿para qué sirve el DCA? Para resolver un problema de conducta: el miedo a invertir justo antes de una caída, que hace que mucha gente pospone su entrada para siempre. Vanguard también encontró que hacerlo por partes casi siempre le gana a quedarse en efectivo.',
      'Y conecta con DALBAR: si el problema del inversionista promedio es mantener la disciplina, el DCA vale por la probabilidad de que sí la mantengas. La estrategia perfecta en el papel no sirve si por ansiedad nunca la ejecutas.',
    ],
  },
  {
    id: 'c04', ch: 8, part: [3, 4], src: ['Sección 2 · DCA · Momentos de aplicación'], title: 'Momentos de aplicación',
    steps: [
      'Cuatro momentos en los que el DCA tiene sentido. Primero, cuando recibes un ingreso recurrente: el sueldo o tu negocio. Ahí el DCA no es una elección, es la consecuencia natural de tu flujo de dinero.',
      'Segundo, cuando llega una suma grande de golpe, una herencia o un bono, y tu tolerancia es baja: dividir la entrada reduce el riesgo de arrepentimiento, aun sabiendo que en promedio rinde un poco menos.',
      'Tercero, en periodos de mucha incertidumbre, cuando los resultados posibles de entrar de una vez son más dispersos de lo normal.',
      'Cuarto, la estrategia híbrida: dividir una suma grande en pocas partes, de tres a seis meses, en lugar de un DCA de años. Un punto medio entre entrar pronto y entrar con calma.',
    ],
  },
  {
    id: 'c05', ch: 8, part: [4, 4], src: ['Sección 2 · DCA · Ejemplo', 'Gráfico 3'], title: 'Ejemplo: 2,000 pesos al mes',
    steps: [
      'El ejemplo del documento: 2,000 pesos al mes en un fondo indexado, durante cuatro meses.',
      'Mes 1, precio 100: compra 20 unidades. Mes 2, precio 80: compra 25. Mes 3, precio 110: compra 18.18. Mes 4, precio 95: compra 21.05.',
      'Total aportado: 8,000 pesos. Unidades: 84.23. Costo promedio: 8,000 entre 84.23, alrededor de 95 pesos.',
      'El precio promedio simple fue de 96.25. El costo promedio quedó más abajo porque el mes 2, el más barato, compró más unidades. Ése es el mecanismo central del DCA.',
    ],
  },
  {
    id: 'c06', ch: 8, part: [4, 4], src: ['Sección 2 · DCA · Ejemplo'], title: 'Simulador · El promedio de costo',
    steps: [
      'Simulador: mueve los precios de los cuatro meses. Arriba comparamos el costo promedio con el precio promedio simple. Empezamos con el ejemplo: 94.97 contra 96.25.',
      'Si el mes 2 se desploma a 50, ese mes compra 40 unidades y el costo promedio baja con fuerza.',
      'Si los cuatro meses cuestan lo mismo, el costo promedio y el precio promedio son iguales: el DCA no hace magia, sólo aprovecha la variación.',
      'Y si el precio sube mes con mes, el DCA compra cada vez menos unidades. Ahí invertir todo al inicio habría ganado, como dice Vanguard.',
    ],
  },

  // ---------------- 9 · Rebalanceo ----------------
  {
    id: 'r01', ch: 9, src: ['Sección 3'], title: 'Rebalanceo de portafolio',
    steps: [
      'Bloque tres: mantener el rumbo. Último puerto, el tema que se agregó a la investigación: el rebalanceo. Definir la mezcla resuelve el punto de partida; el rebalanceo la mantiene durante toda la travesía.',
    ],
  },
  {
    id: 'r02', ch: 9, part: [1, 4], src: ['Sección 3 · Concepto y justificación', 'Gráfico 4'], title: 'La deriva y el termostato',
    steps: [
      'Ningún portafolio se queda quieto. Si las acciones suben más que los bonos, su peso crece solo y la cartera toma más riesgo sin que tú lo decidas. En la industria se le llama drift; en el mar, deriva.',
      'Rebalancear es vender una parte de lo que creció de más y comprar lo que quedó abajo, para volver a la mezcla original.',
      'Vanguard lo ilustra con una cartera 60/40 que nunca se rebalanceó desde finales de 1989: para finales de 2021 ya tenía cerca de 80 % en acciones. El documento usa un caso de 2020 a 2021 que termina en 72/28; no lo encontramos en el artículo, así que lo tomamos como ilustración.',
      'Es un termostato: así como la calefacción se apaga al llegar a la temperatura deseada, el rebalanceo devuelve la cartera a su nivel de riesgo. Y lo hace justo cuando un activo subió mucho y podría estar más caro y más vulnerable.',
    ],
  },
  {
    id: 'r03', ch: 9, part: [1, 4], src: ['Sección 3 · Concepto y justificación'], title: 'Simulador · La deriva',
    steps: [
      'Simulador: una cartera 60/40 durante 10 años con rendimientos ilustrativos. La línea es el peso en acciones; la banda es la meta más o menos 5 puntos.',
      'Sin rebalanceo, la deriva lleva a la cartera muy por arriba de su meta: termina con mucho más riesgo del que Marina escogió.',
      'Con rebalanceo anual, cada año vuelve a 60 %. Más trabajo, pero el riesgo se queda en su lugar.',
      'Con umbral de 5 puntos, sólo se ajusta cuando se sale de la banda: menos operaciones con un control parecido. Mueve tú la regla y el umbral.',
    ],
  },
  {
    id: 'r04', ch: 9, part: [2, 4], src: ['Sección 3 · Métodos'], title: 'Métodos de rebalanceo',
    steps: [
      'Cuatro métodos. Por calendario: revisar y ajustar en fechas fijas, trimestral, semestral o anual, sin importar cuánto se haya movido.',
      'Por umbral: ajustar sólo cuando una clase se desvía más de un porcentaje fijo de su meta, por ejemplo 5 puntos, sin importar la fecha.',
      'Híbrido: revisar en fechas fijas, pero operar sólo si la desviación supera el umbral. Junta la sencillez del calendario con la eficiencia del umbral.',
      'Con flujos nuevos: en lugar de vender, dirigir las aportaciones nuevas, por ejemplo las del DCA, a la clase que quedó abajo. Rebalancea sin vender y sin generar impuestos.',
    ],
  },
  {
    id: 'r05', ch: 9, part: [3, 4], src: ['Sección 3 · Evidencia empírica'], title: 'Lo que dice la evidencia',
    steps: [
      'Vanguard estudió en 2010 datos de 1926 a 2009 y concluyó que no hay una frecuencia ni un umbral óptimos: rebalancear cada mes, cada trimestre o cada año da resultados ajustados por riesgo parecidos, pero los costos suben mucho con la frecuencia.',
      'En 2022 precisó: lo mejor no es ni muy frecuente, mensual o trimestral, ni muy espaciado, cada dos años. Para quien administra su propio dinero, revisar una o dos veces al año con un umbral de unos 5 puntos captura casi todo el beneficio.',
      'Daryanani propuso en 2008 el rebalanceo oportunista: revisar seguido pero operar poco, con bandas de 20 % alrededor de cada peso. Encontró que el beneficio del rebalanceo puede más que duplicarse frente al anual.',
      'Y Vanguard, en 2024, para sus fondos con fecha objetivo: ajustar cuando la desviación pasa de 200 puntos base y regresar a 175. Estimó un beneficio de 15 a 22 puntos base al año en la etapa de acumulación y una desviación máxima de alrededor de 2 %. Requiere vigilancia diaria, algo que los fondos sí pueden hacer.',
    ],
  },
  {
    id: 'r06', ch: 9, part: [4, 4], src: ['Sección 3 · Costos y recomendación práctica'], title: 'Costos y recomendación práctica',
    steps: [
      'Todo rebalanceo que vende tiene costos: comisiones y, a veces, impuestos. En México, vender acciones con ganancia en la bolsa paga 10 % de ISR. Por eso primero se usan las aportaciones nuevas para comprar lo que quedó abajo.',
      'Perfil conservador: con tanta renta fija, la deriva es lenta; revisar cada seis meses o cada año suele bastar.',
      'Perfil moderado: revisión anual con un umbral de referencia de unos 5 puntos por clase de activo, un punto de partida consistente con la evidencia.',
      'Perfil agresivo: con más renta variable la deriva se acumula más rápido; conviene revisar cada seis meses o usar el método híbrido.',
    ],
  },

  // ---------------- 10 · Cierre ----------------
  {
    id: 'z01', ch: 10, src: ['Conclusión'], title: 'Un proceso sin atajos',
    steps: [
      'Construir un portafolio sólido es un proceso en orden, sin atajos.',
      'Primero, planear: qué quiero lograr, cuándo y cuál es mi perfil. Segundo, elegir el rumbo con evidencia: pasiva o activa, diversificación, asignación de activos y disciplina de aportación.',
      'Tercero, mantener el rumbo: rebalancear para que el paso del tiempo no convierta, sin que lo notes, una cartera prudente en una de riesgo desmedido.',
      'El hilo de todo: ninguna decisión por intuición o por moda; todas desde un método que se pueda verificar, respaldado por reguladores, universidades y gestoras con datos.',
    ],
  },
  {
    id: 'z02', ch: 10, src: ['Conclusión'], title: 'La bitácora del capitán',
    steps: [
      'La bitácora del capitán: diez preguntas para revisar tu propio portafolio. ¿Tengo cada meta con monto, fecha y aportación? ¿Tengo mi fondo de emergencia?',
      '¿Conozco mi perfil y lo revisé este año? ¿Mi bitácora tiene costo base, valor y peso de cada posición? ¿Sé cuánto pago de comisiones?',
      '¿Mi mezcla de renta fija y variable va con mi perfil? ¿Mi diversificación es real o sólo de nombre? ¿Aporto con disciplina?',
      '¿Y cuándo voy a rebalancear: en qué fecha o con qué umbral? Si contestas las diez, ya tienes un portafolio, no sólo una colección de inversiones.',
    ],
  },
  {
    id: 'z03', ch: 10, src: ['Referencias'], title: 'Referencias',
    steps: [
      'Estas son las fuentes del documento del módulo, en formato APA, más las que se agregaron al verificar cada cifra: CFA Institute, S&P Dow Jones Indices, DALBAR, Vanguard, CONDUSEF, CNBV, CONSAR, Banco de México y los artículos originales. Sin enciclopedias.',
    ],
  },
  {
    id: 'z04', ch: 10, src: ['cierre'], title: 'Fin del Módulo 6',
    steps: [
      'Fin del Módulo 6. Ya sabemos a dónde vamos, con qué barco, por qué ruta y cómo corregir el rumbo. Buen viento y buena travesía.',
    ],
  },
];

// Escenas del menú de capítulos (M)
export const MENU = ['a01', 'a04', 'm01', 'p01', 'd01', 'f01', 'v01', 'x01', 'k01', 'c01', 'r01', 'z01', 'z03'];
export const SKIP = {};
export const DOM_NODES = [];
export const DYN_SETS = {};

// ---------- Material de estudio: glosario (ficha «i») y preguntas de repaso ----------
export const STUDY = {
  a02: { terms: [['Portafolio de inversión', 'Conjunto de inversiones organizado para cumplir metas concretas con un nivel de riesgo acorde al perfil.']], qa: [['¿Qué tres pasos recomienda la CONDUSEF antes de escoger un instrumento?', 'Fijar una meta clara, hacer un presupuesto y conocer el propio perfil de riesgo.']] },
  m02: { terms: [['Horizonte de inversión', 'Tiempo que falta para necesitar el dinero de una meta.'], ['Política de Inversión (IPS)', 'Documento que fija objetivos de rendimiento y riesgo y restricciones (horizonte, liquidez, impuestos, legales y circunstancias únicas).']], qa: [['¿Por qué la meta ordena las demás decisiones?', 'Porque define el horizonte, y el horizonte define cuánto riesgo de mercado se puede aguantar.']] },
  m03: { terms: [['Aportación periódica', 'Cantidad fija que se ahorra cada periodo para llegar a la meta: meta × r ÷ ((1 + r)ⁿ − 1).'], ['Meta en pesos del futuro', 'Monto de la meta ajustado por la inflación esperada hasta la fecha objetivo.']], qa: [['¿Cuáles son las tres coordenadas de una meta?', 'Monto objetivo, fecha objetivo y aportación periódica.'], ['Marina quiere 300 mil en 5 años al 7 % anual. ¿Cuánto aporta al mes?', 'Unos 4,190 pesos (sin rendimiento serían 5,000).']] },
  m05: { terms: [['Fondo de emergencia', 'Ahorro líquido de tres a seis meses de gastos fijos para imprevistos (CONDUSEF).']], qa: [['¿Qué tipo de instrumentos pide una meta de corto plazo?', 'Muy líquidos y de bajo riesgo: Cetes o fondos de deuda de corto plazo.']] },
  m06: { terms: [['Inversión por objetivos', 'Separar el portafolio en sub-carteras, una por meta, cada una con su horizonte y su riesgo.'], ['Contabilidad mental', 'Tendencia a clasificar el dinero en «cajitas» según su uso (Thaler).']] },
  p02: { terms: [['Perfil de inversionista', 'Categoría que describe la tolerancia al riesgo, el horizonte y la experiencia de una persona.'], ['Razonabilidad', 'Regla de la CNBV: lo que se recomienda debe ser adecuado al perfil del cliente.']], qa: [['¿Desde cuándo las reglas de la CNBV piden perfilar al cliente en servicios asesorados?', 'Desde las disposiciones de servicios de inversión de 2015.']] },
  p03: { terms: [['Capacidad de riesgo', 'Cuánto riesgo te puedes permitir objetivamente (horizonte, ingresos, colchón).'], ['Tolerancia al riesgo', 'Cuánta caída aguantas emocionalmente sin decidir por impulso.']], qa: [['Si la capacidad es alta y la tolerancia baja, ¿qué se hace?', 'Se navega con la más conservadora de las dos.']] },
  p04: { terms: [['Aversión a la pérdida', 'Una pérdida pesa más o menos el doble que una ganancia del mismo tamaño (Kahneman y Tversky).']], qa: [['¿Por qué es peligroso un portafolio por encima de tu perfil?', 'Porque aumenta la probabilidad de vender en pánico y volver real una caída temporal.']] },
  d02: { terms: [['Clase de activo', 'Renta fija, renta variable, efectivo o alternativos.']], qa: [['Menciona los datos mínimos de cada posición.', 'Instrumento, emisor, fecha, precio de compra, títulos, monto, moneda, peso y clase de activo.']] },
  d03: { terms: [['Peso de una posición', 'Valor de la posición ÷ valor total de la cartera.']], qa: [['Si una posición vale 56,000 y la cartera 211,900, ¿cuánto pesa?', '26.4 %.']] },
  d04: { terms: [['Costo base', 'Lo que se pagó originalmente por una posición.'], ['Ganancia no realizada', 'Diferencia entre valor de mercado y costo base mientras no se vende.']], qa: [['¿Qué ISR paga en México la ganancia por vender acciones en bolsa?', '10 % sobre la ganancia (artículo 129 de la Ley del ISR).']] },
  f02: { terms: [['Rendimiento total', '(Precio final − precio inicial + dividendos o intereses) ÷ precio inicial.']], qa: [['La Espiga pasó de 120 a 135 y pagó 3 de dividendo. ¿Rendimiento total?', '15 % (sólo precio: 12.5 %).']] },
  o01: { terms: [['Rendimiento ponderado por tiempo', 'Encadena los rendimientos de cada subperiodo; quita el efecto de las aportaciones y retiros.'], ['Rendimiento ponderado por dinero', 'Tasa interna de retorno de los flujos del inversionista; refleja su experiencia real.']] },
  f03: { terms: [['Volatilidad', 'Desviación estándar de los rendimientos: qué tanto se alejan de su promedio.']], qa: [['¿Dos carteras con el mismo promedio terminan igual?', 'No: la más volátil suele terminar con menos por el efecto del interés compuesto.']] },
  f04: { terms: [['Índice de Sharpe', '(Rendimiento del portafolio − tasa libre de riesgo) ÷ desviación estándar.'], ['Tasa libre de riesgo', 'Lo que se gana sin arriesgar; en México se suele usar Cetes.']], qa: [['A: 12 % y σ 15 %; B: 10 % y σ 6 %; Rf 7 %. ¿Cuál tiene mejor Sharpe?', 'B: 0.50 contra 0.33.']] },
  f06: { terms: [['GIPS', 'Normas globales y voluntarias del CFA Institute para calcular y presentar rendimientos con honestidad.']], qa: [['¿Cuánto cuesta en 20 años pagar 1.75 % en lugar de 0.25 % sobre 100 mil al 9 % bruto?', 'Cerca de 130 mil pesos.']] },
  v02: { terms: [['Benchmark', 'Índice de referencia contra el que se compara una estrategia.'], ['Inversión pasiva', 'Replicar un índice completo con fondos indexados o ETF, al menor costo.']] },
  v03: { terms: [['SPIVA', 'Reporte de S&P Dow Jones Indices (desde 2002) que compara fondos activos contra su índice, incluidos los que cerraron.']], qa: [['¿Qué porcentaje de fondos activos de gran capitalización de EE. UU. quedó por debajo del S&P 500 en 2025?', '79 %.']] },
  v04: { terms: [['QAIB', 'Estudio anual de DALBAR (desde 1994) sobre el rendimiento del inversionista promedio frente al mercado.']], qa: [['¿Cuál fue la brecha de 2024 según DALBAR?', '848 puntos base: 16.54 % contra 25.02 %.']] },
  x02: { terms: [['Correlación (ρ)', 'Medida de −1 a +1 de qué tanto se mueven juntos dos activos.'], ['Teoría Moderna de Portafolios', 'Marco de Markowitz (1952): el riesgo de la cartera depende de cómo se mueven juntos sus activos.']], qa: [['60/40 con σ 18 % y 6 %: ¿volatilidad si ρ = 1 y si ρ = 0?', '13.2 % y 11.1 %.']] },
  x04: { terms: [['Riesgo específico', 'Riesgo propio de una empresa; se elimina casi por completo diversificando.'], ['Riesgo sistemático', 'Riesgo del mercado completo; no se elimina diversificando.']] },
  x05: { qa: [['¿Por qué 15 acciones del mismo sector no son diversificación?', 'Porque están muy correlacionadas: ante el mismo golpe se mueven juntas.']] },
  k02: { terms: [['Asset allocation', 'Decisión de qué porcentaje va a cada clase de activo, antes de escoger instrumentos.']] },
  k03: { qa: [['¿Qué explica el 90 % de Brinson, Hood y Beebower?', 'La variación del rendimiento de un fondo a lo largo del tiempo (no las diferencias entre fondos, que son ≈ 40 %).']] },
  k06: { terms: [['Beta (β)', 'Sensibilidad de una acción o sector a los movimientos del mercado; el mercado tiene beta 1.'], ['CAPM', 'Modelo de valuación de activos de Sharpe (1964) del que viene la beta.']], qa: [['¿Cuál es la beta de una cartera?', 'El promedio ponderado de las betas de sus posiciones.']] },
  c02: { terms: [['DCA', 'Invertir una cantidad fija a intervalos regulares, sin importar el precio.'], ['Costo promedio', 'Suma de aportaciones ÷ suma de unidades compradas.']] },
  c03: { qa: [['¿Qué gana más seguido según Vanguard: todo de golpe o por partes?', 'Todo de golpe, alrededor del 68 % de las veces; por partes casi siempre le gana a quedarse en efectivo.']] },
  c05: { qa: [['2,000 al mes a 100, 80, 110 y 95: ¿costo promedio?', '8,000 ÷ 84.23 ≈ 95 pesos, contra 96.25 de precio promedio.']] },
  r02: { terms: [['Deriva (drift)', 'Cambio del peso de cada clase de activo por los movimientos del mercado, sin que el inversionista decida.'], ['Rebalanceo', 'Vender lo que creció de más y comprar lo que quedó abajo para volver a la mezcla objetivo.']] },
  r04: { terms: [['Rebalanceo por umbral', 'Ajustar sólo cuando una clase se aleja de su meta más de un porcentaje fijo.'], ['Rebalanceo con flujos', 'Dirigir las aportaciones nuevas a la clase que quedó abajo, sin vender.']] },
  r05: { qa: [['¿Hay una frecuencia óptima de rebalanceo según Vanguard?', 'No; se recomienda ni muy frecuente ni muy espaciado: revisar una o dos veces al año con un umbral razonable.']] },
};

// ---------- Datos para revisar (van al final del guion) ----------
export const REVIEW = [
  'SPIVA EE. UU. (cierre de 2025, publicado en marzo de 2026): 79 % a un año (65 % en 2024); ≈ 90 % a 15 años y ≈ 93 % a 20 años (89.93 % y 92.89 % según citas del reporte). El gráfico 2 del documento pone 65 % a 10 años y 88 % a 15 años: el 65 % es el dato de 2024 a un año. Confirmar el porcentaje a 10 años (≈ 85 %) en el PDF del reporte antes de citarlo con decimales.',
  'SPIVA América Latina (cierre de 2025): 75.6 % de los fondos de renta variable mexicana por debajo del S&P/BMV IRT, que subió 35.2 % en 2025. Dato agregado.',
  'DALBAR QAIB: 2022 −21.17 % contra −18.11 %; 2023 20.79 % contra 26.29 %; 2024 16.54 % contra 25.02 % (848 pb); 2025 17.16 % contra 17.88 % (72 pb, tercera brecha más chica desde 1985, reporte 2026). Coinciden con el gráfico 5.',
  'Brinson, Hood y Beebower (1986): 91 planes, 1974–1983, 93.6 % de la variación en el tiempo. El documento interpreta que explica la variación «entre fondos»; Ibbotson y Kaplan (2000) aclaran: ≈ 90 % en el tiempo, ≈ 40 % entre fondos, ≈ 100 % del nivel. La presentación usa la lectura correcta.',
  'La Uniform Prudent Investor Act es de 1994 (Uniform Law Commission); el Restatement (Third) of Trusts: Prudent Investor Rule es de 1992. El documento dice «revisión de 1992 de la UPIA».',
  'Vanguard, suma total contra promedio de costo: ≈ 68 % (2023; «dos de cada tres» en 2012). El rango 62–74 % del documento no se encontró en la fuente.',
  'Vanguard (2022), deriva: el ejemplo verificable es 60/40 sin rebalancear desde fines de 1989 → ≈ 80 % en acciones a fines de 2021. El caso «60/40 a inicios de 2020 → 72/28 a fines de 2021» del documento no se encontró; se presenta como ilustración.',
  'Vanguard (2024), «The rebalancing edge»: umbral 200 pb y destino 175 pb; beneficio de 15–22 pb al año en acumulación (el documento dice 5–21 pb) y desviación máxima ≈ 2 %.',
  'Daryanani (2008): el «+0.4 pp al año» del documento no se pudo confirmar; se dice sólo que el beneficio puede más que duplicarse frente al anual.',
  'GIPS: el documento dice «desde 1999». Las GIPS se publicaron por primera vez en 1999 (antes existían las AIMR-PPS); confirmar en gipsstandards.org si se quiere citar el año.',
  'Fondo de emergencia de tres a seis meses de gastos fijos: recomendación difundida por la CONDUSEF; confirmar el material vigente en condusef.gob.mx.',
  'Siefores generacionales: transición del 13 de diciembre de 2019 (CONSAR). Confirmar el número vigente de Siefores en gob.mx/consar.',
  'Ejemplos numéricos propios (verificados): meta de 300 mil a 5 años al 7 % → 4,190.36 al mes; a 10 años → 1,733.25; retiro de 3 millones a 30 años al 8 % → 2,012.94; meta con inflación de 3 % → 347,782.',
  'Volatilidad: A = 6, 9, 7, 10, 8 % (σ muestral 1.58; 146,870 al final con 100 mil); B = 25, −12, 18, −5, 14 % (σ muestral 15.76; 140,573). Sharpe: A 0.33, B 0.50 con Rf 7 %. Comisiones: 535,285 contra 405,458 (diferencia 129,827).',
  'TWR/MWR: TWR −1 %; MWR ≈ −7.29 % (raíz de 100,000(1 + r) + 100,000(1 + r)^0.5 = 189,000).',
  'Markowitz: 60/40, σ 18 % y 6 % → 13.2 % (ρ = 1), 11.06 % (ρ = 0), 8.4 % (ρ = −1).',
  'Simuladores de correlación y de asignación (supuestos ilustrativos): acciones 10 % y σ 18 %; renta fija 7 % y σ 6 %; en asignación ρ = 0.1. «Año muy malo» = rendimiento esperado − 2σ (15 % en acciones → 7.45 % y −4.6 %; 50 % → 8.5 % y −11.0 %; 80 % → 9.4 % y −19.7 %).',
  'Betas por sector ilustrativas (gráfico 7 del documento, con base en la metodología de Damodaran): servicios públicos 0.45, consumo básico 0.60, salud 0.75, consumo discrecional 1.15, tecnología 1.30, semiconductores 1.55. Confirmar contra el archivo de Damodaran de enero de 2026 antes de citarlas como datos.',
  'Simulador de deriva: rendimientos ilustrativos (no históricos) a 10 años; regla de umbral de 5 puntos revisada una vez al año.',
  'Marina, La Espiga y los montos de su bitácora son ficticios.',
  'Dinámica de la clase: pendiente de que el autor la defina. El cuadrito de participaciones (R ruleta, M marcador, T temporizador; $15 por participación) ya está disponible.',
];

export const REFERENCES = [
  'Banco de México. (s.f.). Objetivo de inflación del 3 % con un intervalo de variabilidad de ± 1 punto porcentual. https://www.banxico.org.mx',
  'Brinson, G. P., Hood, L. R., & Beebower, G. L. (1986). Determinants of portfolio performance. Financial Analysts Journal, 42(4), 39–44. https://doi.org/10.2469/faj.v42.n4.39',
  'Brinson, G. P., Singer, B. D., & Beebower, G. L. (1991). Determinants of portfolio performance II: An update. Financial Analysts Journal, 47(3), 40–48. https://doi.org/10.2469/faj.v47.n3.40',
  'CFA Institute. (2010). Elements of an investment policy statement for individual investors. https://rpc.cfainstitute.org/policy/positions/elements-of-an-investment-policy-statement-for-individual-investors',
  'CFA Institute. (2017). Harry M. Markowitz: Profile of an industry leader. Financial Analysts Journal. https://rpc.cfainstitute.org/research/financial-analysts-journal/2017/harry-m-markowitz-profile-of-an-industry-leader',
  'CFA Institute. (2019). 2020 Global Investment Performance Standards (GIPS®) for firms. https://www.gipsstandards.org',
  'CFA Institute. (2026). Basics of portfolio planning and construction [Refresher reading]. https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/basics-of-portfolio-planning-and-construction',
  'Comisión Nacional Bancaria y de Valores. (2015). Disposiciones de carácter general aplicables a las entidades financieras y demás personas que proporcionen servicios de inversión. Diario Oficial de la Federación, 9 de enero de 2015.',
  'Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros. (s.f.). Tu ABC de inversión. Revista Proteja su Dinero. https://revista.condusef.gob.mx/inversion/pymes/2015/04/tu-abc-de-inversion/',
  'Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros. (2022). Glosario de inversión para principiantes. Revista Proteja su Dinero. https://revista.condusef.gob.mx/inversion/2022/01/glosario-de-inversion-para-principiantes/',
  'Comisión Nacional del Sistema de Ahorro para el Retiro. (2019). SIEFORES Generacionales. https://www.gob.mx/consar',
  'DALBAR, Inc. (2024). Investor behavior continues to hinder returns [Comunicado, 30.º reporte QAIB]. https://www.dalbar.com/PressReleases/doc/QAIB2024_PR.pdf',
  'DALBAR, Inc. (2025). Investors missed the best of 2024’s market gains, latest DALBAR investor behavior report finds [Comunicado]. https://www.dalbar.com/press-release/',
  'DALBAR, Inc. (2026). DALBAR’s 2026 QAIB report shows narrower investor gap amid a complex and volatile market year [Comunicado]. https://www.dalbar.com/PressReleases/doc/2026QAIBReportPressRelease.pdf',
  'Damodaran, A. (1999). Estimating risk parameters [Documento de trabajo]. NYU Stern School of Business. https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/beta.pdf',
  'Damodaran, A. (2026). Betas by sector (US). NYU Stern School of Business. https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/Betas.html',
  'Daryanani, G. (2008). Opportunistic rebalancing: A new paradigm for wealth managers. Journal of Financial Planning, 21(1), 48–61.',
  'Das, S., Markowitz, H., Scheid, J., & Statman, M. (2010). Portfolio optimization with mental accounts. Journal of Financial and Quantitative Analysis, 45(2), 311–334.',
  'Ibbotson, R. G., & Kaplan, P. D. (2000). Does asset allocation policy explain 40, 90, or 100 percent of performance? Financial Analysts Journal, 56(1), 26–33. https://rpc.cfainstitute.org/research/financial-analysts-journal/2000/does-asset-allocation-policy-explain-40-90-or-100-percent-of-performance',
  'Jaconetti, C. M., Kinniry, F. M., Jr., & Zilbering, Y. (2010). Best practices for portfolio rebalancing. Vanguard Research.',
  'Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. Econometrica, 47(2), 263–291.',
  'Ley del Impuesto sobre la Renta. Artículo 129. Cámara de Diputados del H. Congreso de la Unión. https://www.diputados.gob.mx/LeyesBiblio/',
  'Longin, F., & Solnik, B. (2001). Extreme correlation of international equity markets. The Journal of Finance, 56(2), 649–676.',
  'Markowitz, H. (1952). Portfolio selection. The Journal of Finance, 7(1), 77–91.',
  'Nobelprize.org. (1990). The Prize in Economic Sciences 1990: Harry M. Markowitz, Merton H. Miller, William F. Sharpe [Comunicado de prensa]. https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/',
  'S&P Dow Jones Indices. (2026a). SPIVA® U.S. scorecard: Year-end 2025. https://www.spglobal.com/spdji/en/spiva/article/spiva-us/',
  'S&P Dow Jones Indices. (2026b). SPIVA® Latin America scorecard: Year-end 2025. https://www.spglobal.com/spdji/en/spiva/article/spiva-latin-america/',
  'Sharpe, W. F. (1964). Capital asset prices: A theory of market equilibrium under conditions of risk. The Journal of Finance, 19(3), 425–442.',
  'Sharpe, W. F. (1966). Mutual fund performance. The Journal of Business, 39(1), 119–138.',
  'Sharpe, W. F. (1991). The arithmetic of active management. Financial Analysts Journal, 47(1), 7–9.',
  'Sharpe, W. F. (1994). The Sharpe ratio. The Journal of Portfolio Management, 21(1), 49–58.',
  'Statman, M. (1987). How many stocks make a diversified portfolio? Journal of Financial and Quantitative Analysis, 22(3), 353–363.',
  'Thaler, R. H. (1999). Mental accounting matters. Journal of Behavioral Decision Making, 12(3), 183–206.',
  'Tversky, A., & Kahneman, D. (1992). Advances in prospect theory: Cumulative representation of uncertainty. Journal of Risk and Uncertainty, 5(4), 297–323.',
  'Uniform Law Commission. (1994). Uniform Prudent Investor Act. https://www.uniformlaws.org',
  'Vanguard. (2012). Dollar-cost averaging just means taking risk later (A. Shtekhman, C. Tasopoulos y B. Wimmer). Vanguard Research.',
  'Vanguard. (2022a). Rational rebalancing: An analytical approach to multiasset portfolio rebalancing decisions. Vanguard Research.',
  'Vanguard. (2022b). Tuning in to the right frequency for rebalancing [Resumen de investigación]. https://corporate.vanguard.com',
  'Vanguard. (2023). Cost averaging: Invest now or temporarily hold your cash? Vanguard Research.',
  'Vanguard. (2024). The rebalancing edge: Optimizing target-date fund rebalancing through threshold-based strategies. Vanguard Research.',
];
