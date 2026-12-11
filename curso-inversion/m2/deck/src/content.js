// Guion único (fuente de verdad). steps[0] = al llegar; steps[i] = clic i.
// src = láminas del PDF original que cubre la escena (para la tabla de correspondencia; «doc» = tomado del documento).
// ch = capítulo: 0 portada/mapa · 1 Conceptos clave · 2 ¿Qué vamos a usar? · 3 Uso de plataforma GBM · 4 cierre
export const CHAPTERS = [
  { key: 'mapa', name: 'Mapa de la clase', color: '#0A2B42' },
  { key: 'conceptos', name: 'Conceptos clave', color: '#0A2B42' },
  { key: 'herramientas', name: '¿Qué vamos a usar?', color: '#8E3F3F' },
  { key: 'gbm', name: 'Uso de plataforma GBM', color: '#3A3833' },
  { key: 'cierre', name: 'Cierre', color: '#0A2B42' },
];

export const SLIDES = [
  {
    id: 's01', ch: 0, src: [1], title: 'Plataforma y conceptos clave',
    steps: [
      'Bienvenidos a la segunda clase de InValue. En la primera vimos qué es la bolsa y de dónde viene; hoy armamos nuestra caja de herramientas de inversionista.',
      'VALU ya está listo, con sus libros de inversiones, finanzas y economía. Hoy aprendemos a hablar como inversionistas y conocemos las plataformas que vamos a usar.',
    ],
  },
  {
    id: 'd01', ch: 0, src: [], title: 'Dinámica · La reflexión del día',
    steps: [
      'Antes de entrar a lo técnico, la reflexión del día. Léela en voz alta y cuéntales en una o dos frases por qué la elegiste. Si traes otra, da clic en la frase y escríbela, o toca una de las ideas de la derecha.',
      'Y conéctala con hoy: vamos a aprender a hablar como inversionistas y a conocer las plataformas que vamos a usar.',
    ],
  },
  {
    id: 's02', ch: 0, src: [2, 3, 4], title: 'Mapa de la clase',
    steps: [
      'La clase tiene tres partes. Primero: conceptos clave. Diez palabras que todo inversionista necesita entender antes de operar.',
      'Segundo: ¿qué vamos a ocupar? Las herramientas del curso: portales de noticias, una plataforma de gráficas y el bróker.',
      'Y tercero: el uso de la plataforma GBM, lo que conviene revisar antes de hacer tu primera operación.',
    ],
  },
  {
    id: 's03', ch: 1, src: [5], title: 'Conceptos clave',
    steps: ['Empezamos con los conceptos clave: la llave para entender todo lo que sigue en el curso.'],
  },
  {
    id: 's04', ch: 1, src: [6], title: '10 conceptos clave para empezar',
    steps: [
      'Estos son diez conceptos para empezar. No son para memorizar: son el vocabulario que vamos a usar en todas las clases.',
      'Los primeros cinco: trading e inversión, ingresos activos y pasivos, renta fija y variable, perfil de inversionista, y mercado y portafolio.',
      'Y los otros cinco: rendimiento, liquidez y solvencia, precio y valor, apalancamiento, y riesgo o volatilidad. Vamos uno por uno.',
    ],
  },
  {
    id: 's05', ch: 1, src: [7], title: 'Trading vs. Inversión',
    steps: [
      'Concepto uno: trading contra inversión. Los dos usan el mismo mercado, pero persiguen objetivos, plazos y ritmos muy distintos.',
      'El trading es de corto plazo, menos de un año, a veces días. Se apoya en el análisis técnico, o sea, en gráficas, y opera con alta frecuencia. La idea es encontrar activos volátiles para aprovechar sus subidas y bajadas.',
      'La inversión es de largo plazo, más de un año. Se apoya en el análisis fundamental y macroeconómico, y tiene baja frecuencia: compras y mantienes un lunes, dos meses, ocho meses… hasta que tú decidas. La idea es un conjunto de activos de alta calidad que haga crecer tu dinero durante años.',
      '¿Por qué importa? Según Vanguard, cada operación cuesta: comisiones y diferencias de compra-venta. Operar mucho erosiona el rendimiento; mantener con baja rotación evita esos costos y aprovecha el interés compuesto. Por eso, para quien empieza, la evidencia favorece invertir a largo plazo.',
    ],
  },
  {
    id: 's06', ch: 1, src: [8], title: 'Ingresos activos vs. pasivos',
    steps: [
      'Concepto dos: ingresos activos y pasivos. La diferencia está en el reloj de arena: dependen del tiempo que le dediques.',
      'Un ingreso activo necesita tu participación directa y continua: dar clases, trabajar en una fábrica, tu salario. Si dejas de trabajar, deja de llegar.',
      'Un ingreso pasivo se sigue generando con poca o nula participación una vez establecido: rentas, dividendos, intereses de deuda como los CETES, o la venta de plantillas y cursos grabados.',
      'Fíjense: el obrero se detiene y el muro deja de crecer; VALU descansa y el dinero sigue llegando. El objetivo de fondo de un portafolio es justo ese: ingresos que no dependan de cambiar más horas por más dinero.',
    ],
  },
  {
    id: 's07', ch: 1, src: [9], title: 'Renta fija vs. Renta variable',
    steps: [
      'Concepto tres: renta fija contra renta variable.',
      'En la renta fija inviertes sabiendo cuál va a ser el monto y el día en que lo recibes. Ejemplos: los CETES, deuda del Gobierno Federal que coloca el Banco de México; fondos de renta corporativa del bróker como GBMF2, GBMDIV2 y GBMF3, y fondos de renta gubernamental como GBMGUBL.',
      'En la renta variable inviertes sin saber el monto: depende del mercado. Ejemplos: acciones, que son fracciones de empresas; commodities o materias primas; ETF, que son como quinientas empresas en una; y criptomonedas, basadas en blockchain.',
      'En resumen: la fija es estable y predecible; la variable puede subir o bajar de forma importante, y tú participas tanto de las ganancias como de las pérdidas.',
    ],
  },
  {
    id: 's08', ch: 1, src: [10], title: 'Perfil de inversionista',
    steps: [
      'Concepto cuatro: ¿qué tipo de inversionista eres?',
      'Según la CONDUSEF, el perfil de inversionista describe tu tolerancia al riesgo, tu horizonte de tiempo y tu experiencia. La Comisión para el Mercado Financiero de Chile lo dice claro: conocer tu perfil es el primer paso antes de invertir.',
      'Hay tres grandes perfiles: conservador, moderado y agresivo. Vamos a conocer a cada uno.',
    ],
  },
  {
    id: 's09', ch: 1, src: [11], title: 'Perfil conservador',
    steps: [
      'El perfil conservador: su escudo es la protección.',
      'Invierte a corto plazo, menos de un año. Su objetivo es proteger su patrimonio, tiene baja tolerancia al riesgo y, normalmente, poca experiencia.',
      'Sus instrumentos típicos: bonos corporativos, CETES y fondos de deuda gubernamental.',
    ],
  },
  {
    id: 's10', ch: 1, src: [12], title: 'Perfil moderado',
    steps: [
      'El perfil moderado: busca el punto medio.',
      'Invierte a mediano plazo, de uno a tres años. Busca un balance entre seguridad y crecimiento, tiene tolerancia media al riesgo y un conocimiento intermedio.',
      'Sus instrumentos típicos: ETF temáticos, FIBRAS, deuda corporativa y acciones de empresas grandes, las llamadas big cap o mega cap.',
    ],
  },
  {
    id: 's11', ch: 1, src: [13], title: 'Perfil agresivo',
    steps: [
      'El perfil agresivo: va por todo, con la flecha hacia arriba.',
      'Invierte a largo plazo, más de diez años. Su objetivo es maximizar ganancias; acepta más riesgo a cambio de buscar más rendimiento, y tiene conocimientos amplios, a veces como profesión.',
      'Sus instrumentos típicos: acciones de alto crecimiento e instrumentos de mayor volatilidad. Ojo: ningún perfil es mejor que otro; lo importante es que el tuyo coincida con tus metas.',
    ],
  },
  {
    id: 'd02', ch: 1, src: [], title: 'Dinámica · Ahora leen ustedes',
    steps: [
      'Los primeros cuatro conceptos los expliqué yo. Desde el concepto cinco, leen ustedes: la ruleta elige quién lee en voz alta, yo digo «alto», y quien leía explica en sus palabras qué entendió. Cada participación vale quince pesos, dos puntos.',
      'Luego la ruleta elige a quien sigue, como un relevo, hasta el concepto diez. En cada concepto, a la derecha, tienen «¿Quién sigue?» y «más quince pesos».',
    ],
  },
  {
    id: 's12', ch: 1, src: [14], title: 'Mercado vs. Portafolio',
    steps: [
      'Concepto cinco: mercado contra portafolio. El mercado es un sistema organizado donde distintos instrumentos se negocian entre compradores y vendedores. Imagínenlo como un gran mercado con puestos.',
      'Cada puesto vende algo distinto: acciones, que dan participación en negocios; ETF, un conjunto de activos; FIBRAS, inmuebles que generan rentas; bonos, que pagan intereses; y commodities, recursos reales.',
      'VALU recorre los puestos y va eligiendo qué meter a su canasta.',
      'Esa canasta es su portafolio: la elección que decides mantener. Cada instrumento se comporta diferente, por eso, según tu perfil, hay que saber cuáles son los adecuados para ti.',
    ],
  },
  {
    id: 's13', ch: 1, src: [15], title: 'Rendimiento',
    steps: [
      'Concepto seis: rendimiento. Es el beneficio que genera una inversión, expresado como porcentaje del capital invertido en un periodo.',
      'La fórmula: rendimiento es igual a la ganancia neta entre la inversión inicial, por cien. Ejemplo: invertiste mil pesos y al año tienes mil cien. Ganaste cien pesos: diez por ciento.',
      'El mismo rendimiento se puede ver de dos formas: en tasa, el porcentaje, o en monto, los pesos. Con estos botones cambio la gráfica: es el mismo resultado con distinta lente.',
      'Ahora en el tiempo. Si cada año retiras tu ganancia, tu dinero crece en línea recta: interés simple. Si la reinviertes, la ganancia también gana: es la curva del interés compuesto.',
      'A diez años y con diez por ciento anual: en la recta llegas a dos mil pesos, cien por ciento; en la curva, a dos mil quinientos noventa y cuatro, ciento cincuenta y nueve por ciento. Puedo cambiar la tasa y los años para comparar.',
    ],
  },
  {
    id: 's14', ch: 1, src: [16, 'doc'], title: 'Liquidez y solvencia',
    steps: [
      'Concepto siete: liquidez. Es qué tan rápido conviertes algo en efectivo sin perder su valor. La pregunta clave: si hoy necesito el dinero, ¿cuánto tardo y cuánto pierdo?',
      '¡Arrancan! El efectivo ya es dinero: cero espera. Una acción de una empresa grande se vende en minutos y casi al mismo precio, porque hay muchos compradores.',
      'El oro tarda más: hay que llevarlo con un comprador y te descuentan algo. Y la casa puede tardar meses; si la quieres vender rápido, tienes que bajarle el precio.',
      '¿Por qué unos llegan antes? Donde hay muchos compradores y vendedores, con precios pegados, vendes rápido y completo. Donde hay pocos, tienes que bajar el precio. Y depende del momento: en una crisis, hasta lo líquido se vuelve lento.',
      'Su pariente, la solvencia, no mide la rapidez: mide si todo lo que tienes alcanza para pagar todo lo que debes. Si tienes ochocientos mil y debes quinientos mil, eres solvente. Banxico y la CNBV vigilan que los bancos mantengan niveles mínimos de solvencia y liquidez.',
    ],
  },
  {
    id: 's15', ch: 1, src: [17], title: 'Precio vs. Valor',
    steps: [
      'Concepto ocho: precio contra valor. Parecen lo mismo, pero no lo son.',
      'El precio es la cifra que se paga al instante por un activo. Es un acuerdo del mercado que se forma con las órdenes, la oferta y la demanda, las noticias y el precio observado hoy.',
      'El valor es lo que recibes: el beneficio económico futuro que puedes estimar. Se calcula con los flujos de efectivo futuros, el crecimiento esperado, el riesgo y el tiempo, traídos a valor presente: los flujos de caja descontados.',
      'Warren Buffett lo resumió en su carta de 2008: el precio es lo que pagas, el valor es lo que obtienes. Distinguirlos es clave para identificar activos baratos y oportunidades.',
    ],
  },
  {
    id: 's16', ch: 1, src: [18], title: 'Precio por debajo o por encima del valor',
    steps: [
      'Veámoslo en una gráfica. Esta línea es el valor intrínseco estimado de una empresa: crece despacio y con calma.',
      'Y esta es el precio en el mercado: sube y baja todos los días.',
      'Cuando el precio está por debajo del valor, zona verde, puede ser una oportunidad. Cuando está por encima, zona roja, puede estar sobrevalorado.',
      'Benjamin Graham lo explicaba con «Mr. Market»: un socio que cada día te ofrece precios según su estado de ánimo, no según el valor real del negocio. Más adelante en el curso veremos cómo calcular el valor intrínseco.',
      'Un ejemplo: tu tiendita vale cien pesos y ese valor no cambia. El lunes Mr. Market está eufórico y te ofrece ciento cuarenta: véndele. El martes está asustado y te la deja en setenta: cómprale. El miércoles está tranquilo y ofrece cien: ignóralo. Él pone el precio; tú decides si te conviene.',
    ],
  },
  {
    id: 's17', ch: 1, src: ['doc'], title: 'Apalancamiento',
    steps: [
      'Concepto nueve: apalancamiento. Es usar dinero prestado, deuda o margen, para tener una posición más grande que tu propio capital. Aquí, el largo de la tabla es el dinero que mueves.',
      'Primero, solo con tu dinero: tu tabla mide mil pesos. Si el mercado sube diez por ciento, la punta llega a más diez por ciento: ganas cien pesos. Si baja diez por ciento, llega a menos diez: pierdes cien. Hasta ahí alcanza tu tabla.',
      'Ahora la tabla se alarga diez veces. La parte azul es dinero prestado: tú pones mil pesos, te prestan nueve mil, y tu posición es de diez mil.',
      'El mercado sube el mismo diez por ciento: la misma inclinación, pero con una tabla diez veces más larga la punta sube diez veces más. Ganas mil pesos: el cien por ciento de tu dinero.',
      'Pero si baja diez por ciento, la punta cae a menos cien por ciento: pierdes mil pesos, todo tu capital, y además debes intereses. La palanca también multiplica la pérdida.',
      'Por eso la CONDUSEF advierte sobre endeudarse para invertir y la CNBV regula las operaciones con margen. Para quien empieza, es una herramienta de alto riesgo.',
    ],
  },
  {
    id: 's18', ch: 1, src: [19], title: 'Riesgo o volatilidad',
    steps: [
      'Concepto diez: riesgo o volatilidad. Es la magnitud y la frecuencia con la que cambia el precio de un activo, y representa su nivel de riesgo.',
      'Mayor volatilidad, mayor incertidumbre: el precio brinca de cien a ciento cuarenta y vuelve a caer, como un barco en una tormenta.',
      'Menor volatilidad: el precio es más predecible y estable, como navegar en un lago en calma.',
      'El termómetro más famoso es el VIX de la bolsa de Chicago, el «índice del miedo». Calcula cuánto se espera que se mueva el mercado en los próximos treinta días, pero no dice si va a subir o a bajar.',
    ],
  },
  {
    id: 'd03', ch: 1, src: [], title: 'Dinámica · Cuestionario de los conceptos',
    steps: [
      '¿Qué tanto aprendimos? Entren al cuestionario con el PIN de la pantalla. Cuentan los aciertos y la rapidez.',
      'Al terminar, revisamos las preguntas con más errores y reforzamos esos conceptos. Si quieres, los primeros lugares se llevan puntos.',
    ],
  },
  {
    id: 'd04', ch: 1, src: [], title: 'Dinámica · Descubre tu perfil de inversionista',
    steps: [
      'Ahora, cada quien descubre su perfil de inversionista. Abran el enlace del cuestionario que les comparto y contesten con honestidad: no hay respuestas buenas ni malas. Tienen diez minutos.',
      'Guarden su resultado, una captura basta. Hoy no lo analizamos a fondo: lo retomamos más adelante en el curso.',
    ],
  },
  {
    id: 's19', ch: 2, src: [20], title: '¿Qué vamos a usar?',
    steps: ['Segunda parte: ¿qué vamos a usar? Saber la teoría no basta; necesitamos dónde informarnos, dónde ver gráficas y dónde operar.'],
  },
  {
    id: 's20', ch: 2, src: [21], title: 'Portales de noticias',
    steps: [
      'Primera herramienta: portales de noticias, sitios web de información financiera. Reúnen noticias, precios, indicadores y datos de las empresas.',
      'Uno es Yahoo Finance.',
      'Y el que más vamos a usar en clase: Investing.com.',
    ],
  },
  {
    id: 's21', ch: 2, src: [22], title: 'Cómo usar un portal de noticias',
    steps: [
      'Los portales son noticias y datos para investigar antes de decidir. El método tiene cuatro pasos.',
      'Uno: consultar. Revisa la información en más de una fuente, por ejemplo Yahoo Finance e Investing.com.',
      'Dos: comparar fuentes y fechas. Una noticia vieja o de un solo lado puede engañarte.',
      'Tres: entender el contexto. ¿Por qué se movió el precio? ¿Es algo de la empresa o de todo el mercado?',
      'Y cuatro, la regla de oro: verifica la fuente antes de actuar.',
    ],
  },
  {
    id: 's22', ch: 2, src: [23], title: 'Plataforma de análisis técnico',
    steps: [
      'Segunda herramienta: una plataforma de análisis técnico. Usaremos TradingView.',
      'Es una plataforma de análisis gráfico y también una red social de inversionistas: ahí se ven las gráficas de casi cualquier activo y lo que otros opinan de ellas.',
    ],
  },
  {
    id: 's23', ch: 2, src: [24], title: 'Análisis gráfico en TradingView',
    steps: [
      'Con TradingView observamos cómo se ha movido un activo. Cada vela es un periodo de tiempo.',
      'Primero, el precio: cada vela muestra dónde abrió, dónde cerró, el máximo y el mínimo. Azul si cerró arriba, roja si cerró abajo.',
      'Segundo, el volumen: las barras de abajo dicen cuántas acciones se negociaron en cada periodo.',
      'Tercero, el periodo: puedes ver velas de un minuto, de un día, de una semana o de un mes.',
      'Y algo muy importante: el gráfico muestra el pasado; no asegura el futuro.',
    ],
  },
  {
    id: 's24', ch: 2, src: [25], title: 'Bróker',
    steps: [
      'Tercera herramienta: el bróker, o casa de bolsa. En este curso usaremos GBM.',
      'GBM, Grupo Bursátil Mexicano, es una casa de bolsa: un intermediario autorizado por la CNBV para comprar y vender valores por cuenta de sus clientes en la BMV o en BIVA, bajo la Ley del Mercado de Valores.',
    ],
  },
  {
    id: 's25', ch: 2, src: [26], title: 'Bróker: tu acceso al mercado',
    steps: [
      'El bróker es tu acceso para enviar órdenes al mercado. Una orden recorre tres pasos.',
      'Uno: eliges un activo dentro de tu cuenta de inversión. Por ejemplo, una acción, un ETF o una FIBRA.',
      'Dos: envías una orden. El bróker, GBM, recibe tu instrucción, por ejemplo «comprar», y la tramita al mercado.',
      'Tres: tu orden busca contraparte. Se cruza con una orden contraria de otro participante: tu compra con su venta.',
      'La cadena completa: tu cuenta de inversión, GBM como intermediario y el mercado, la bolsa de valores. Antes de operar, revisa siempre costos y condiciones.',
    ],
  },
  {
    id: 's26', ch: 3, src: ['agenda'], title: 'Uso de plataforma GBM',
    steps: ['Tercera parte: el uso de la plataforma GBM. La práctica la hacemos en vivo; aquí vemos por qué importa cada sección.'],
  },
  {
    id: 's27', ch: 3, src: [27], title: 'GBM: lo que debes revisar',
    steps: [
      'Seis cosas que debes conocer de la plataforma: seguridad, enlazar tu cuenta bancaria, comisiones, horarios, servicios y formas de comprar.',
      'Seguridad. GBM está autorizada y supervisada por la CNBV. Pero ojo: a diferencia de un depósito en el banco, tu inversión no está protegida por el IPAB y el riesgo de mercado es tuyo. Activa la verificación en dos pasos y cuida tu contraseña.',
      'Enlazar tu cuenta bancaria. El dinero se mueve por SPEI, el sistema de pagos del Banco de México, con tu CLABE de dieciocho dígitos. La cuenta debe estar a tu nombre: no se puede retirar a la cuenta de un tercero.',
      'Comisiones. Por operación, por manejo de cuenta o por retiro. Por pequeñas que parezcan, se acumulan: lo que importa es tu rendimiento neto, no el bruto.',
      'Horarios. La bolsa no opera las veinticuatro horas. La BMV y BIVA se alinean con Nueva York: de 9:30 a 16:00, hora de Nueva York. Fuera de ese horario no hay negociación activa.',
      'Servicios. Además de comprar y vender: fondos de inversión propios, asesoría, acceso a acciones extranjeras por el SIC y herramientas de análisis.',
      'Formas de comprar. A mercado, al precio de ese momento; limitada, tú pones el precio máximo; y compras programadas cada periodo, la forma disciplinada de invertir.',
    ],
  },
  {
    id: 'd05', ch: 3, src: [], title: 'Dinámica · Exploramos la plataforma en vivo',
    steps: [
      'Ahora lo vemos en vivo, con la pantalla compartida: la interfaz, dónde se consultan las comisiones, las funciones principales, la seguridad de la cuenta y cómo se vincula el token.',
      'El token es tu llave: nunca lo compartas, ni tu contraseña. Nadie de la casa de bolsa te los va a pedir.',
    ],
  },
  {
    id: 'd06', ch: 4, src: [], title: 'Dinámica · Para practicar en casa',
    steps: [
      'Para practicar: les comparto los videos de compra y venta en GBM. Grupos entre semana: revísenlos y hagan la operación que les indique. Grupos de fin de semana: revísenlos durante la semana y hagan la compra indicada con el activo del ejercicio.',
      'Ojo: es un ejercicio práctico de aprendizaje, nunca una recomendación personalizada de inversión.',
    ],
  },
  {
    id: 's28', ch: 4, src: [28], title: 'Fin',
    steps: [
      'Estas son las fuentes del módulo: reguladores, bancos centrales, bolsas y casas de inversión reconocidas.',
      'Y con esto terminamos la segunda clase. Ya tienes el vocabulario y las herramientas. ¡Nos vemos en la siguiente!',
    ],
  },
];

// Material de estudio (glosario y preguntas) para las fichas «i» y el PDF
export const STUDY = {
  s05: { terms: [['Trading', 'Operar a corto plazo (menos de un año) con análisis técnico y alta frecuencia.'], ['Inversión', 'Mantener activos de calidad a largo plazo (más de un año) con análisis fundamental.'], ['Costos de fricción', 'Comisiones y diferencias de compra-venta que se acumulan al operar mucho.']] },
  s06: { terms: [['Ingreso activo', 'Requiere tu participación directa y continua (salario, honorarios).'], ['Ingreso pasivo', 'Se sigue generando con poca o nula participación (rentas, dividendos, intereses).']], qa: [['¿Los dividendos son ingreso activo o pasivo?', 'Pasivo: llegan sin que tengas que dedicar horas de trabajo.']] },
  s07: { terms: [['Renta fija', 'Instrumentos de deuda con rendimiento pactado y fechas conocidas (CETES).'], ['Renta variable', 'Instrumentos sin rendimiento pactado; dependen del mercado (acciones, ETF).'], ['CETES', 'Certificados de la Tesorería de la Federación: deuda del Gobierno Federal de corto plazo.'], ['ETF', 'Fondo que cotiza en bolsa y agrupa muchos activos en un solo instrumento.']] },
  s08: { terms: [['Perfil de inversionista', 'Tu tolerancia al riesgo, horizonte de tiempo y experiencia.']], qa: [['¿Cuáles son los tres perfiles?', 'Conservador, moderado y agresivo.']] },
  s11: { terms: [['Big cap / mega cap', 'Empresas de gran tamaño en bolsa (alta capitalización).'], ['FIBRA', 'Fideicomiso de Infraestructura y Bienes Raíces: inmuebles que generan rentas.']] },
  s12: { terms: [['Mercado', 'Sistema organizado donde se negocian instrumentos entre compradores y vendedores.'], ['Portafolio', 'Conjunto de instrumentos que decides mantener.'], ['Commodities', 'Materias primas: oro, petróleo, granos.']] },
  s13: { terms: [['Rendimiento', '(Ganancia neta ÷ inversión inicial) × 100.']], qa: [['Invierto $2,000 y termino con $2,300, ¿cuál es mi rendimiento?', '($300 ÷ $2,000) × 100 = 15 %.']] },
  s14: { terms: [['Liquidez', 'Qué tan rápido conviertes un activo en efectivo sin perder valor.'], ['Spread', 'Diferencia entre el precio de compra y el de venta.'], ['Solvencia', 'Si tus activos totales alcanzan para cubrir tus obligaciones de largo plazo.']] },
  s15: { terms: [['Precio', 'Lo que se paga hoy en el mercado: acuerdo entre compradores y vendedores.'], ['Valor', 'Beneficio económico futuro estimado: flujos de efectivo descontados a valor presente.']] },
  s16: { terms: [['Valor intrínseco', 'El valor estimado de un activo según sus flujos futuros.'], ['Mr. Market', 'Metáfora de Benjamin Graham: el mercado ofrece precios según su ánimo.']] },
  s17: { terms: [['Apalancamiento', 'Usar dinero prestado para aumentar una posición; multiplica ganancias y pérdidas.'], ['Margen', 'Préstamo de la casa de bolsa para operar con más dinero del que tienes.']], qa: [['Con $1,000 propios y $9,000 prestados, ¿qué pasa si el mercado baja 10 %?', 'Pierdes $1,000: todo tu capital, más los intereses del préstamo.']] },
  s18: { terms: [['Volatilidad', 'Magnitud y frecuencia de los cambios de precio; mide el riesgo.'], ['VIX', 'Índice de volatilidad de Cboe («índice del miedo»): movimiento esperado del S&P 500 a 30 días.']] },
  s21: { qa: [['¿Cuál es la regla de oro al leer noticias financieras?', 'Verificar la fuente (y la fecha) antes de actuar.']] },
  s23: { terms: [['Vela japonesa', 'Muestra apertura, cierre, máximo y mínimo de un periodo.'], ['Volumen', 'Cantidad negociada en un periodo.']] },
  s25: { terms: [['Bróker / casa de bolsa', 'Intermediario autorizado por la CNBV que lleva tus órdenes al mercado.'], ['Contraparte', 'Quien hace la operación contraria a la tuya (tu compra, su venta).']] },
  s27: { terms: [['SPEI', 'Sistema de Pagos Electrónicos Interbancarios del Banco de México.'], ['CLABE', 'Clave bancaria estandarizada de 18 dígitos para transferencias.'], ['Orden a mercado', 'Compra al mejor precio disponible en ese momento.'], ['Orden limitada', 'Compra sólo si el precio llega al máximo que tú fijas.']] },
};

// Datos para revisar antes de la clase (también salen en el guion)
export const REVIEW = [
  'Claves de los fondos de GBM de la lámina 9 (GBMF2, GBMDIV2, GBMF3, GBMGUBL) y su tipo: verificar en la app de GBM antes de la clase.',
  'Círculo rojo sobre Investing.com (lámina 21): se interpretó como «el portal que más usaremos en clase».',
  'Lámina 13: «se toma riesgo a costa de…» venía cortado; quedó «acepta más riesgo a cambio de buscar más rendimiento».',
  'Lámina 7: «hasta que se te dé la chin*** gana» se suavizó a «hasta que tú decidas».',
  'Solvencia y apalancamiento no tienen lámina en el PDF: se agregaron con los datos del documento. El ejemplo de $1,000 + $9,000 es ilustrativo.',
  'Horarios: BMV y BIVA operan alineadas con Nueva York (9:30–16:00 h de NY). En hora del centro de México suele ser 8:30–15:00 h y 7:30–14:00 h cuando EUA está en horario de verano; verificar en bmv.com.mx.',
  'Seguridad: el IPAB protege depósitos bancarios, no inversiones en casas de bolsa; confirmar con el material de GBM y CNBV vigente.',
  'Comisiones de GBM: no se muestran montos; revisar el tarifario vigente en la app.',
  'Pantallas de la app de GBM y activos «Acción A / ETF B / FIBRA C»: ilustrativos; la app cambia con frecuencia.',
  'Cifras de las gráficas (velas, precio vs. valor, volatilidad 100–140): ilustrativas.',
  'Dinámicas (guía del instructor): $15 MXN = 2 puntos por participación; presupuesto de la clase hasta 12 participaciones ($180). El marcador y la lista de alumnos se guardan en el navegador de esa computadora.',
  'Cuestionario: el ejemplo de la pantalla (pregunta sobre liquidez, podio) es ilustrativo; el PIN es editable. Prepara el Kahoot de los 10 conceptos antes de la clase.',
  'Perfil de inversionista y videos de GBM: comparte los enlaces por el grupo del curso; el activo del ejercicio (IVVPESO) es editable en pantalla y no es una recomendación.',
  'Token de seguridad de la pantalla: código ilustrativo; los nombres y pasos de la app pueden cambiar.',
];

export const REFERENCES = [
  'Banco de México. (s.f.). Certificados de la Tesorería de la Federación (CETES).',
  'Banco de México. (s.f.). Disposiciones sobre requerimientos de liquidez para instituciones de banca múltiple.',
  'Banco de México. (s.f.). Reporte sobre el Sistema Financiero.',
  'Bolsa Mexicana de Valores. (s.f.). Acerca del Grupo BMV.',
  'Buffett, W. (2009). Carta a los accionistas de Berkshire Hathaway (ejercicio 2008).',
  'Cboe Global Markets. (s.f.). What is the Cboe Volatility Index (VIX)?',
  'CFA Institute. (2024). CFA Program curriculum: Level I.',
  'Comisión para el Mercado Financiero de Chile. (s.f.). ¿Cuál es tu perfil de inversionista?',
  'CNBV. (s.f.). Casas de bolsa · (2023). Guía de autorización para casas de bolsa.',
  'CONDUSEF. (s.f.). Tu ABC de inversión · (2023). Guía de inversión para principiantes.',
  'Graham, B. (2003). El inversor inteligente (ed. revisada). HarperCollins.',
  'Internal Revenue Service. (2025). Publication 925: Passive activity and at-risk rules.',
  'S&P Dow Jones Indices. (s.f.). VIX.',
  'Secretaría de Hacienda y Crédito Público. (s.f.). Valores gubernamentales en el mercado local.',
  'Vanguard. (2024). Vanguard’s principles for investing success.',
];
