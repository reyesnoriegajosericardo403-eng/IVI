// Guion único (fuente de verdad). steps[0] = al llegar; steps[i] = clic i.
// src = láminas del PDF original que cubre la escena («doc» = tomado del documento del módulo).
// ch = capítulo: 0 portada/mapa · 1–9 los nueve instrumentos (del hielo al fuego) · 10 cierre
export const CHAPTERS = [
  { key: 'mapa', name: 'La galería del riesgo', color: '#0A2B42' },
  { key: 'gub', name: 'Deuda gubernamental', color: '#3FA9F5', lvl: 1 },
  { key: 'corp', name: 'Deuda corporativa', color: '#2F8FD8', lvl: 2 },
  { key: 'idx', name: 'Fondos indexados', color: '#1E9FB0', lvl: 2 },
  { key: 'etf', name: 'ETF', color: '#2E9E7A', lvl: 2 },
  { key: 'fibra', name: 'FIBRAS', color: '#C9A227', lvl: 3 },
  { key: 'acc', name: 'Acciones individuales', color: '#F2A33A', lvl: 4 },
  { key: 'comm', name: 'Commodities', color: '#EE7F35', lvl: 3 },
  { key: 'fx', name: 'Forex', color: '#E8632F', lvl: 3 },
  { key: 'cripto', name: 'Criptomonedas', color: '#E8492F', lvl: 5 },
  { key: 'cierre', name: 'Cierre', color: '#0A2B42' },
];

export const SLIDES = [
  // ---------------- Portada y galería ----------------
  {
    id: 's01', ch: 0, src: [1], title: 'Instrumentos de inversión',
    steps: [
      'Bienvenidos a la tercera clase de InValue. Ya tenemos el vocabulario del inversionista; hoy respondemos la pregunta que todos se hacen: ¿qué puedo comprar?',
      'VALU se quita los audífonos y nos lleva a un lugar muy especial: la galería del riesgo, donde cada instrumento tiene su propia vitrina.',
    ],
  },
  {
    id: 's02', ch: 0, src: [2, 3], title: '¿Qué puedo comprar?',
    steps: [
      'Hay distintas formas de invertir y de exponerte a un activo. Imagínalas como vitrinas en una galería que va del hielo al fuego: de lo más tranquilo a lo más arriesgado.',
      'Del lado del hielo: la deuda del gobierno, la deuda de empresas, los fondos indexados y los ETF. Ojo: en fondos y ETF el riesgo depende de lo que contienen.',
      'En medio se empieza a calentar: las FIBRAS, las acciones individuales y los commodities, o materias primas.',
      'Y del lado del fuego: las divisas, el mercado Forex, y los criptoactivos, el instrumento de mayor riesgo de la clase.',
      'Los cubos de hielo y las flamas son un riesgo orientativo: cambia según el instrumento y el momento. Y en cada vitrina respondemos las mismas cinco preguntas: qué es, cómo funciona, de dónde viene, qué me da y qué arriesgo, y ejemplos.',
    ],
  },
  // ---------------- 1 · Deuda gubernamental ----------------
  {
    id: 'd01', ch: 0, src: ['dinámica'], title: 'Dinámica · Preguntas de campeón',
    steps: [
      'Antes de entrar a la galería, calentamos: preguntas de campeón sobre la clase pasada. Tres fáciles de diez pesos y tres difíciles de veinte. Gana quien responda bien primero; pueden ser voluntarios o la ruleta.',
      'Fácil uno, diez pesos: ¿cuál es la diferencia principal entre trading e inversión?',
      'Fácil dos, diez pesos: ¿qué es la liquidez?',
      'Fácil tres, diez pesos: denme un ejemplo de renta fija y uno de renta variable.',
      'Difícil uno, veinte pesos: una tiendita vale cien pesos y el señor Mercado te la ofrece en setenta. ¿Qué te dice eso y qué harías?',
      'Difícil dos, veinte pesos: tienes mil pesos tuyos y nueve mil prestados, diez veces. El precio baja diez por ciento. ¿Qué le pasa a tu dinero?',
      'Difícil tres, veinte pesos: mil pesos al diez por ciento anual durante dos años. ¿Cuánto tienes con interés compuesto y cuánto con interés simple?',
    ],
  },
  {
    id: 's03', ch: 1, src: [4], title: 'Deuda gubernamental',
    steps: ['Primera vitrina, la más fría de la galería: la deuda gubernamental. Riesgo orientativo: uno de cinco.'],
  },
  {
    id: 's04', ch: 1, src: [5], title: 'Prestas al gobierno',
    steps: [
      '¿Qué es? Le prestas tu dinero al gobierno y a cambio recibes un compromiso de pago.',
      'Hoy entregas tu dinero. El gobierno lo usa para financiar necesidades públicas, y tú recibes un título de deuda que te da derecho de cobro.',
      'Al vencimiento, el gobierno te devuelve tu dinero con rendimiento: tu capital más los intereses.',
      'El rendimiento puede pagarse en partes, periódicamente, o todo junto al vencimiento. En México estos títulos los coloca el Banco de México en subastas semanales, por cuenta del Gobierno Federal.',
    ],
  },
  {
    id: 's05', ch: 1, src: [6], title: 'Historia de la deuda gubernamental',
    steps: [
      '¿De dónde viene? Los gobiernos llevan siglos pidiendo prestado. Tres momentos lo explican.',
      '1694, Inglaterra: para financiar la guerra contra Francia, la Corona recibe un préstamo de 1.2 millones de libras de un grupo de suscriptores, que fundan el Banco de Inglaterra. Financiar al Estado.',
      '1790, Estados Unidos: Alexander Hamilton, el primer secretario del Tesoro, reorganiza y consolida la deuda pública. Organizar la deuda.',
      '1978, México: nacen los CETES, colocados mediante subasta. Desarrollar el mercado. Una misma lógica en los tres: obtener recursos hoy y comprometer pagos futuros.',
    ],
  },
  {
    id: 's06', ch: 1, src: [7], title: 'Qué te ofrece y qué debes evaluar',
    steps: [
      '¿Qué me da y qué arriesgo? En el centro, un título del Gobierno de México: su rendimiento suele ser moderado.',
      'A favor: riesgo de crédito relativamente bajo, porque el gobierno cobra impuestos; puedes entrar con montos pequeños, y en Cetesdirecto sin comisión; y hay plazos para todos los gustos.',
      'A vigilar: la inflación, que se come tu poder de compra; las tasas al alza, que bajan el precio de los bonos a tasa fija; y el riesgo soberano, la capacidad de pago del propio gobierno.',
      'La regla: compara plazo, rendimiento y riesgos antes de elegir. Y recuerda que los intereses pagan impuesto: lo que cuenta es tu rendimiento neto.',
    ],
  },
  {
    id: 's07', ch: 1, src: [8], title: 'Ejemplos: ¿cómo recibes el rendimiento?',
    steps: [
      'Ejemplos. Tres instrumentos del gobierno mexicano, tres formas de pagarte.',
      'CETES, a descuento. Compras el título por menos de su valor de diez pesos, por ejemplo en $9.92. Al vencimiento, de 28 días a un año, recibes los diez pesos: la diferencia de ocho centavos es tu rendimiento.',
      'Bonos M, a tasa fija: te pagan intereses cada seis meses, cada 182 días, y al final te devuelven tu capital. Plazos de tres hasta treinta años.',
      'UDIBONOS, protegidos contra la inflación: tu dinero se mide en UDIS, que suben con los precios, así que los intereses y el capital llegan ajustados por inflación.',
      'En Estados Unidos, el equivalente son los Treasury Bills, Notes y Bonds, del Departamento del Tesoro.',
    ],
  },
  // ---------------- 2 · Deuda corporativa ----------------
  {
    id: 's08', ch: 2, src: [9], title: 'Deuda corporativa',
    steps: ['Segunda vitrina: la deuda corporativa. Ahora quien pide prestado es una empresa. Riesgo orientativo: dos de cinco.'],
  },
  {
    id: 's09', ch: 2, src: [10], title: 'Un préstamo a una empresa',
    steps: [
      '¿Qué es? Un préstamo a una empresa, con condiciones de pago. Igual que con el gobierno, pero el deudor es un negocio.',
      'Todo bono responde tres preguntas: quién debe pagar, la empresa emisora; cuánto se debe, el principal o capital prestado; y cuándo se paga, los intereses y el vencimiento.',
      '¿Con qué te paga? Con los ingresos de su negocio. De ellos depende su capacidad de pago.',
      'Y algo clave: eres acreedor, no accionista. No eres dueño de la empresa: eres alguien a quien la empresa le debe dinero.',
    ],
  },
  {
    id: 's10', ch: 2, src: [11], title: 'Historia de la deuda corporativa',
    steps: [
      '¿De dónde viene? En el siglo XX, crecer exigía nuevas fuentes de capital.',
      'Los proyectos de gran escala, como ferrocarriles, fábricas o plantas, requerían más capital del que una empresa tenía disponible.',
      'La solución: las empresas emiten bonos y muchos inversionistas aportan, cada uno, una parte del capital.',
      'Pero no todos los emisores tienen el mismo riesgo. Las agencias calificadoras comparan su capacidad de pago con letras como A, BBB o C. El mercado amplió el acceso al capital y exigió evaluar el crédito.',
    ],
  },
  {
    id: 's11', ch: 2, src: [12], title: 'La tasa no cuenta toda la historia',
    steps: [
      '¿Qué me da y qué arriesgo? Una tasa alta se ve atractiva, pero no cuenta toda la historia.',
      'La cadena: si la salud financiera de la empresa es débil, sube el riesgo de impago; más riesgo exige mayor compensación, y por eso el rendimiento exigido es una tasa más alta. Tasa alta suele ser señal de riesgo alto.',
      'Además, la liquidez: con pocos compradores es más difícil vender sin perder valor. Y diversificar entre varios emisores reduce la concentración.',
      'A tu favor: si la empresa quiebra, los acreedores cobran antes que los accionistas. Y como en toda deuda, también existe riesgo de tasas.',
    ],
  },
  {
    id: 's12', ch: 2, src: [13], title: 'Ejemplos de deuda corporativa',
    steps: [
      'Ejemplos. ¿Qué cambia en cada instrumento? El riesgo, la estructura y el plazo.',
      'Por riesgo: los bonos de grado de inversión tienen mayor calidad crediticia y menor riesgo relativo; los de alto rendimiento tienen mayor riesgo de impago, y por eso ofrecen más rendimiento.',
      'Por estructura y plazo: el bono convertible trae el derecho de convertirse en acciones según sus condiciones; y el papel comercial es deuda de corto plazo para necesidades de liquidez. Estas características se pueden combinar.',
    ],
  },
  // ---------------- 3 · Fondos indexados ----------------
  {
    id: 's13', ch: 3, src: [14], title: 'Fondos indexados',
    steps: ['Tercera vitrina: los fondos indexados. Para entenderlos necesitamos dos piezas: qué es un fondo de inversión y qué es un índice. Riesgo orientativo: dos de cinco, según su contenido.'],
  },
  {
    id: 's14', ch: 3, src: [15], title: '¿Qué es un fondo de inversión?',
    steps: [
      'Primera pieza: el fondo de inversión. Muchas personas reúnen su capital para invertir bajo una misma estrategia.',
      'Los inversionistas aportan su dinero y todo se junta en el fondo: una gran pecera de capital reunido.',
      'Con ese capital se arma una cartera de bonos, acciones y deuda, elegidos según el objetivo del fondo. La administradora, con su equipo, analiza, invierte y da seguimiento.',
      'A cambio, cada inversionista recibe acciones o participaciones: tienes una parte del fondo y su valor puede subir o bajar. La administradora cobra comisiones por su gestión.',
    ],
  },
  {
    id: 's15', ch: 3, src: [16], title: 'Un índice, muchos movimientos',
    steps: [
      'Segunda pieza: el índice. Su resultado combina lo que pasa con sus componentes, una muestra seleccionada de acciones.',
      'Cada acción puede moverse distinto: la A sube, la B baja, la C sube.',
      'No es una votación: no basta contar cuántas suben o bajan. Importa el efecto combinado: el peso de cada una y qué tanto se movió.',
      'Por eso el índice puede subir aunque algunas acciones bajen, y bajar aunque la mayoría suba.',
    ],
  },
  {
    id: 's16', ch: 3, src: [17], title: 'Mismo país, distintas muestras',
    steps: [
      'Cada índice observa un grupo distinto de empresas. Recuerda el índice por el grupo que observa.',
      'En Estados Unidos: el S&P 500 sigue a 500 grandes empresas; el Dow Jones, a 30 grandes referentes; el Russell 2000, a empresas más pequeñas; y el Nasdaq Composite, a las que cotizan en el mercado Nasdaq, de varios sectores y países.',
      'En Alemania, el DAX: 40 grandes empresas de la bolsa de Fráncfort. Y en México, el S&P/BMV IPC: las acciones más grandes y líquidas de la Bolsa Mexicana.',
      'Cambiar de índice cambia la muestra que estás midiendo.',
    ],
  },
  {
    id: 's17', ch: 3, src: [18], title: 'Ahora sí: fondos indexados',
    steps: ['Ya tenemos las dos piezas: un fondo y un índice. Si las juntamos… ahora sí: los fondos indexados.'],
  },
  {
    id: 's18', ch: 3, src: [19], title: 'El índice marca las reglas',
    steps: [
      '¿Qué es un fondo indexado? El índice marca las reglas y el fondo construye la cartera.',
      'El índice define qué activos y con qué peso: A, B y C. El fondo invierte para replicarlo, con los mismos pesos.',
      'Tú entregas tu capital y recibes participaciones del fondo.',
      'Es propiedad colectiva: el fondo reúne el capital de muchos inversionistas para mantener la misma cartera del índice. Tu resultado depende de los activos, los costos y qué tan bien sigue al índice.',
    ],
  },
  {
    id: 's19', ch: 3, src: [20], title: 'Historia de los fondos indexados',
    steps: [
      '¿De dónde viene? De una pregunta incómoda.',
      'La pregunta: ¿vale la pena pagar más comisiones por intentar superar al mercado, si la mayoría de los administradores no lo logra de forma constante?',
      'La propuesta: en lugar de elegir ganadores, seguir un índice con menores costos.',
      '1976: John Bogle, fundador de Vanguard, abre esa estrategia a inversionistas individuales con el Vanguard 500 Index Fund, que busca seguir al S&P 500. Una idea: capturar el mercado en lugar de elegir ganadores.',
    ],
  },
  {
    id: 's20', ch: 3, src: [21], title: 'Ventajas y desventajas: el motivo',
    steps: [
      '¿Qué me da y qué arriesgo? Cada ventaja y cada desventaja tienen un motivo.',
      'Menos selección activa: sigue un índice con reglas predefinidas y pocos cambios. Por eso sus costos son generalmente menores. A cambio, no buscará superar al índice.',
      'Exposición a varios activos a la vez: menor dependencia de una sola empresa.',
      'Pero sigue al índice en las buenas y en las malas: también participa en sus caídas. Diversificar no elimina el riesgo de mercado.',
    ],
  },
  {
    id: 's21', ch: 3, src: [22], title: 'Ejemplos de fondos indexados',
    steps: [
      'Ejemplos: cambia el índice, cambia la exposición y el riesgo.',
      'El Vanguard 500 Index Fund sigue al S&P 500: grandes empresas de Estados Unidos. Un indexado de bonos sigue un índice de renta fija: una cartera de bonos.',
      'Un indexado internacional sigue mercados del exterior: exposición fuera de Estados Unidos. Y un indexado en México sigue al S&P/BMV IPC: acciones mexicanas.',
    ],
  },
  // ---------------- 4 · ETF ----------------
  {
    id: 's22', ch: 4, src: [23], title: 'ETF',
    steps: ['Cuarta vitrina: los ETF, fondos que cotizan en bolsa. Su riesgo depende de lo que llevan dentro: puede ir de bajo a alto.'],
  },
  {
    id: 's23', ch: 4, src: [24], title: 'ETF: una cartera que cotiza',
    steps: [
      '¿Qué es? Compras una participación de un fondo, pero en la bolsa, como si fuera una acción.',
      'El fondo tiene una cartera: acciones A, B y C. Una participación del ETF te da exposición a toda esa cartera.',
      'Esa participación se negocia en la bolsa durante el horario bursátil: un comprador y un vendedor se encuentran, igual que con cualquier acción.',
      'Ojo: el valor de la cartera y el precio en bolsa pueden diferir un poco en cada momento.',
    ],
  },
  {
    id: 's24', ch: 4, src: [25], title: 'La idea que dio origen a SPY',
    steps: [
      '¿De dónde viene? De una idea: una cartera amplia, negociada como un solo valor.',
      'El reto, después de la caída de 1987: representar todo un conjunto de acciones en un solo valor negociable.',
      'La respuesta: tomar la cartera del S&P 500 y ponerla a negociar en la bolsa.',
      'Enero de 1993: nace SPY, el primer ETF listado en Estados Unidos. Con una sola operación tienes exposición a muchas empresas.',
    ],
  },
  {
    id: 's25', ch: 4, src: [26], title: 'ETF: ventajas y límites',
    steps: [
      '¿Qué me da y qué arriesgo? La estructura facilita invertir; el riesgo depende de lo que contiene.',
      'Una cartera en una operación: facilita el acceso a varios activos. Pero revisa: la diversificación depende de la cartera.',
      'Cotiza durante el día: flexibilidad para comprar y vender. Pero la liquidez y el spread varían de un ETF a otro.',
      'Muchos ofrecen costos bajos, pero existe la comisión del fondo y posibles costos de corretaje. Y diversificar no elimina las caídas del mercado.',
    ],
  },
  {
    id: 's26', ch: 4, src: [27], title: 'Mismo formato, exposiciones distintas',
    steps: [
      'Ejemplos. El ETF es el vehículo; la cartera define lo que estás comprando.',
      'SPY y VOO llevan el S&P 500: grandes empresas estadounidenses. Los sectoriales llevan empresas de una misma industria.',
      'Los de bonos llevan renta fija, sensible a tasas y crédito. Los de materias primas dan exposición mediante activos físicos o contratos, según el producto.',
      'Revisa la cartera y los costos, no solo el nombre.',
    ],
  },
  {
    id: 's27', ch: 4, src: [28], title: '¿Cómo distinguirlos al comprar?',
    steps: [
      'ETF y fondo tradicional comparten la idea de invertir en una cartera, y en ambos el riesgo depende de la cartera y la estrategia. La diferencia está en cómo compras.',
      'Fondo tradicional: solicitas la compra o el rescate, se procesa con el fondo, y el precio es el valor calculado al cierre del día.',
      'ETF: envías una orden a tu bróker, se ejecuta en bolsa si encuentra contraparte, y pagas el precio de mercado durante el día.',
      'En una frase: un ETF es un fondo que cotiza en bolsa. Los horarios y condiciones dependen de cada fondo.',
    ],
  },
  // ---------------- 5 · FIBRAS ----------------
  {
    id: 's28', ch: 5, src: [29], title: 'FIBRAS',
    steps: ['Quinta vitrina, ya más tibia: las FIBRAS, para invertir en bienes raíces desde la bolsa. Riesgo orientativo: tres de cinco.'],
  },
  {
    id: 's29', ch: 5, src: [30], title: 'Del inmueble al certificado',
    steps: [
      '¿Qué es una FIBRA? Un fideicomiso que separa la operación del inmueble de tu participación.',
      'Lo que posee: naves industriales, edificios de oficinas y locales comerciales.',
      'Lo que hace: los arrienda, los opera y mantiene, y gestiona su financiamiento. Las rentas entran al fideicomiso.',
      'Lo que tú compras: un CBFI, un certificado de participación en el fideicomiso, que se negocia en bolsa.',
      'Ganas de dos formas: con distribuciones, los ingresos que reparte el fideicomiso, por ley al menos el 95 % de su resultado fiscal; y con el cambio de precio del certificado al venderlo. Ambos pueden variar.',
    ],
  },
  {
    id: 's30', ch: 5, src: [31], title: 'El problema que buscaban resolver',
    steps: [
      '¿De dónde viene? De un problema: participar en bienes raíces sin comprar un inmueble completo.',
      'Antes: inversión directa. Necesitabas capital para todo el inmueble, y encargarte tú del arrendamiento y el mantenimiento.',
      'Con el vehículo bursátil: la administración se concentra en el fideicomiso y la participación se divide en certificados.',
      'En Estados Unidos nacieron los REITs en 1960; en México, la primera FIBRA, FUNO, llegó en 2011. El inmueble sigue siendo real: cambia la forma de participar.',
    ],
  },
  {
    id: 's31', ch: 5, src: [32], title: 'FIBRAS: acceso con riesgos',
    steps: [
      '¿Qué me da y qué arriesgo? La facilidad de participar no elimina los riesgos del negocio.',
      'Lo que facilitan: entrar con menos capital que un inmueble completo, administración profesional, posibles distribuciones y venta en bolsa.',
      'Riesgo del inmueble: locales vacíos, inquilinos que no pagan y gastos de operación. Riesgo financiero: la deuda y las tasas, y el precio y la liquidez del certificado.',
      'Ojo: puedes recibir distribuciones y aun así perder por una caída del precio.',
    ],
  },
  {
    id: 's32', ch: 5, src: [33], title: '¿Qué negocio hay detrás?',
    steps: [
      'Ejemplos. El nombre del instrumento no basta: revisa su portafolio de inmuebles.',
      'FUNO es diversificada: inmuebles de distintos segmentos. Fibra Prologis es industrial y logística: espacios para logística y manufactura.',
      'FibraHotel: hoteles, con operación o arrendamiento hotelero.',
      'Y los REITs de Estados Unidos: la figura en la que se inspiraron las FIBRAS mexicanas. El sector cambia los motores de ingreso y los riesgos.',
    ],
  },
  // ---------------- 6 · Acciones ----------------
  {
    id: 's33', ch: 6, src: [34], title: 'Acciones individuales',
    steps: ['Sexta vitrina, ya caliente: las acciones individuales. Riesgo orientativo: cuatro de cinco.'],
  },
  {
    id: 's34', ch: 6, src: [35], title: 'Una acción: una parte de la empresa',
    steps: [
      '¿Qué es? Una acción representa una fracción del capital social de una empresa.',
      'La empresa es su negocio, sus activos y deudas, y sus resultados. Si la partimos como un pastel, cada rebanada es una acción.',
      'Tu rebanada te da derechos económicos, posibles dividendos y el cambio de valor; y derechos corporativos, como el voto, según el tipo de acción.',
      'Y algo que se olvida: comprar en bolsa normalmente significa comprarle a otro inversionista, no a la empresa.',
    ],
  },
  {
    id: 's35', ch: 6, src: [36], title: 'VOC: de los viajes a las acciones',
    steps: [
      '¿De dónde viene? Ya lo vimos en la primera clase: la Compañía Neerlandesa de las Indias Orientales, la VOC, en 1602.',
      'La oportunidad: comerciar especias entre Asia y Europa. La necesidad: viajes largos y costosos que exigían mucho capital.',
      '1602: varias compañías se unen, con respaldo del Estado, y nace la VOC. Se financia una compañía, no solo un viaje.',
      'El público aporta capital y puede vender su participación: la primera compañía en ofrecer acciones negociables a un público amplio.',
    ],
  },
  {
    id: 's36', ch: 6, src: [37], title: 'Cada ventaja tiene una contraparte',
    steps: [
      '¿Qué me da y qué arriesgo? En acciones individuales, compara lo que controlas con lo que arriesgas.',
      'Selección: eliges negocios que entiendes; pero exige analizar deuda, resultados y precio.',
      'Concentración: un acierto puede pesar más; pero un error también, y puede haber pérdida total.',
      'Costos: no pagas la comisión de gestión de un fondo; pero operar genera comisiones, diferencial e impuestos. Liquidez: compras o vendes en la sesión; pero sin compradores suficientes, salir puede costarte más.',
      'Dos frases para llevar: buena empresa no es buena compra a cualquier precio. Y los dividendos pueden reducirse o suspenderse.',
    ],
  },
  // ---------------- 7 · Commodities ----------------
  {
    id: 's37', ch: 7, src: [38], title: 'Commodities',
    steps: ['Séptima vitrina: los commodities, o materias primas: oro, plata, petróleo, maíz, trigo, café y cobre. Riesgo orientativo: tres de cinco, moderado.'],
  },
  {
    id: 's38', ch: 7, src: [39], title: 'La lógica de una materia prima',
    steps: [
      '¿Qué es? Bienes básicos que se negocian con estándares de calidad y cantidad.',
      'Trigo de Argentina y trigo de Estados Unidos: si cumplen el mismo estándar de calidad, cantidad y entrega, se pueden intercambiar.',
      'Su precio sale de la oferta, cosechas, extracción y existencias, contra la demanda: consumo, industria e inversión.',
      'Dos ideas clave: el bien físico no genera dividendos ni intereses por sí mismo. Y la materia prima no es lo mismo que la acción de una empresa productora.',
    ],
  },
  {
    id: 's39', ch: 7, src: [40], title: 'De la cosecha al contrato',
    steps: [
      '¿De dónde viene? El mercado moderno nació para organizar el comercio y gestionar la incertidumbre.',
      'El productor se pregunta: ¿a qué precio venderé mi cosecha? Y el comprador: ¿cuánto pagaré por mi materia prima?',
      'La solución: pactar hoy las condiciones: precio, cantidad, calidad y fecha.',
      '1848, Chicago: se funda el CBOT como mercado de granos; en 1865 se formalizan los futuros. Una cobertura reduce la incertidumbre, pero también limita el beneficio si el precio se mueve a tu favor.',
    ],
  },
  {
    id: 's40', ch: 7, src: [41], title: 'Lo que aportan… y lo que no garantizan',
    steps: [
      '¿Qué me da y qué arriesgo? El papel de un commodity depende del activo, del entorno y del vehículo.',
      'Diversificación: responden a una oferta y demanda distintas a las de las empresas; pero la correlación cambia y pueden caer junto con otros activos. Inflación: algunas suben cuando escasean los insumos; pero no protegen siempre ni por igual.',
      'Refugio: el oro puede atraer demanda en la incertidumbre; pero también cae, y el petróleo o el maíz no cumplen esa función. Cobertura: un productor o comprador puede pactar precios con futuros; pero sacrifica parte de una evolución favorable.',
      'Recuerda: el bien físico no paga intereses ni dividendos; el vehículo con el que inviertes y sus costos también afectan tu resultado.',
    ],
  },
  {
    id: 's41', ch: 7, src: [42], title: 'Tres familias, distintos motores',
    steps: [
      'Ejemplos. No todos los commodities reaccionan a las mismas noticias.',
      'Metales: oro, plata y cobre. Se mueven por inversión, industria y disponibilidad.',
      'Energéticos: petróleo WTI y Brent, y gas natural. Se mueven por producción, inventarios, consumo y geopolítica.',
      'Agrícolas: trigo, maíz, café y azúcar. Se mueven por clima, cosechas, existencias y demanda. El oro no se comporta igual que el petróleo: estudia el mercado específico.',
    ],
  },
  // ---------------- 8 · Forex ----------------
  {
    id: 's42', ch: 8, src: [43], title: 'Forex',
    steps: ['Octava vitrina: Forex, el mercado de divisas. Riesgo orientativo: tres de cinco, de moderado a alto.'],
  },
  {
    id: 's43', ch: 8, src: [44], title: 'Forex: una moneda por otra',
    steps: [
      '¿Qué es? El intercambio de una moneda por otra. Siempre se cotiza en pares, como EUR/USD.',
      'La primera es la moneda base: el euro.',
      'La segunda es la moneda cotizada: el dólar.',
      'El precio muestra cuántos dólares necesitas para comprar un euro. Si EUR/USD está en 1.08, un euro cuesta un dólar con ocho centavos.',
    ],
  },
  {
    id: 's44', ch: 8, src: [45], title: 'Historia del Forex',
    steps: [
      '¿De dónde viene? De tipos de cambio fijos a un mercado global.',
      '1944, Bretton Woods: las monedas se fijan al dólar y el dólar al oro. Paridades fijas.',
      '1971: fin del dólar-oro: se rompe la convertibilidad.',
      '1973: tipos de cambio flotantes. El mercado se vuelve más flexible.',
      'Hoy: un mercado global que opera de forma continua. El Forex moderno surge cuando las monedas dejan de estar fijas al dólar y al oro.',
    ],
  },
  {
    id: 's45', ch: 8, src: [46], title: 'Ventajas y riesgos del Forex',
    steps: [
      '¿Qué me da y qué arriesgo? Qué te ofrece y qué debes vigilar.',
      'Ventajas: liquidez muy alta, un mercado que opera las 24 horas entre semana, y que sirve para cubrirse del tipo de cambio.',
      'Riesgos: volatilidad; apalancamiento, que multiplica ganancias y pérdidas, como vimos en la clase pasada; y costos y spreads. Puede ser útil, pero exige entender el riesgo antes de operar.',
    ],
  },
  {
    id: 's46', ch: 8, src: [47], title: 'Forex en la práctica',
    steps: [
      'Ejemplo: una importación desde México.',
      'Una empresa en México compra mercancía en el extranjero y debe pagar en dólares.',
      'Necesita dólares: convierte sus pesos a dólares.',
      'Para no llevarse sorpresas, fija o cubre el tipo de cambio: reduce la incertidumbre.',
      'Y paga a su proveedor: cumple su compromiso y la mercancía zarpa. El Forex también sirve para pagos y planeación internacional, no solo para trading.',
    ],
  },
  // ---------------- 9 · Criptomonedas ----------------
  {
    id: 's47', ch: 9, src: [48], title: 'Criptomonedas',
    steps: ['Última vitrina, la más caliente: las criptomonedas. Riesgo orientativo: muy alto, cinco de cinco.'],
  },
  {
    id: 's48', ch: 9, src: [49], title: '¿Qué son las criptomonedas?',
    steps: [
      '¿Qué son? Activos digitales que usan la tecnología blockchain para registrar y validar transacciones.',
      'Cada transacción entra a un bloque, y cada bloque se encadena con el anterior. Cambiar uno rompería toda la cadena.',
      'Y no hay un intermediario central, como un banco: muchas computadoras de la red validan juntas.',
      'Por diseño buscan ser seguras, descentralizadas y transparentes.',
    ],
  },
  {
    id: 's49', ch: 9, src: [50], title: 'Historia y evolución',
    steps: [
      '¿De dónde vienen? De cuarenta años de ideas.',
      'De 1980 al 2000: los primeros conceptos de dinero digital y pagos electrónicos, y antecedentes como e-cash y b-money.',
      '2008: se publica el documento técnico de Bitcoin, un sistema de dinero electrónico entre pares.',
      'De 2009 a 2013: se lanza la red de Bitcoin y se consolida la blockchain.',
      'De 2014 a 2019: diversificación: otras monedas o altcoins, contratos inteligentes, finanzas descentralizadas y tokens.',
      'De 2020 a hoy: expansión de los activos digitales: adopción institucional, ETF de criptomonedas, pagos, NFT y stablecoins.',
    ],
  },
  {
    id: 's50', ch: 9, src: [51], title: 'Criptomonedas: ventajas y desventajas',
    steps: [
      '¿Qué me da y qué arriesgo?',
      'Ventajas: descentralización, sin un intermediario central; accesibilidad, con una conexión a internet; y transferencias globales en minutos.',
      'Desventajas: volatilidad extrema; riesgos de seguridad como hackeos, fraudes o pérdida de claves; y una regulación incierta, que cambia de un país a otro.',
    ],
  },
  {
    id: 's51', ch: 9, src: [52], title: 'Ejemplos de uso',
    steps: [
      'Ejemplos de uso, todos sobre la blockchain.',
      'Pagos digitales internacionales: enviar y recibir dinero en cualquier parte del mundo.',
      'Inversión y almacenamiento de valor: comprar y mantener como activo digital.',
      'Contratos inteligentes y aplicaciones descentralizadas: programas que se ejecutan solos en la blockchain para préstamos, intercambios o seguros.',
    ],
  },
  // ---------------- Cierre ----------------
  {
    id: 's52', ch: 10, src: ['doc'], title: 'La galería completa',
    steps: [
      'Recorrimos toda la galería, del hielo al fuego. Veamos el mapa completo: riesgo, cómo te pagan y qué tan fácil es vender.',
      'Del lado frío: deuda gubernamental, deuda corporativa, fondos indexados y ETF. Te pagan con intereses o con la subida de su cartera.',
      'En medio: FIBRAS, acciones y commodities. Rentas, dividendos y apreciación, con más movimiento.',
      'Del lado del fuego: Forex y criptomonedas. Ganas solo si el precio se mueve a tu favor.',
      'No hay un instrumento «mejor»: cada uno cumple una función, y la mezcla depende de tu perfil y tu horizonte. En la siguiente clase lo juntamos todo: tu portafolio.',
    ],
  },
  {
    id: 'd02', ch: 10, src: ['dinámica'], title: 'Dinámica · Asesor por un día',
    steps: [
      'Ahora ustedes son los asesores. En parejas, cada equipo recibe a una persona ficticia: dos minutos para descubrir su perfil y cinco para elegir dos o tres instrumentos que sí le recomendarían y dos o tres que definitivamente no, con sus razones.',
      'La ruleta reparte los casos: hay tres conservadores, tres moderados y tres de mayor tolerancia al riesgo. Lean la tarjeta con calma: edad, objetivo, plazo y cómo reacciona si su inversión baja.',
      'Presentan los equipos que elija la ruleta: uno de cada perfil. Quince pesos por persona que presenta. Recuerden la idea central: ningún instrumento es bueno o malo por sí mismo; depende de la persona.',
    ],
  },
  {
    id: 'd03', ch: 10, src: ['dinámica'], title: 'Tarea · Mi radiografía financiera',
    steps: [
      'Tarea para la siguiente clase: tu radiografía financiera. No es contabilidad pesada: es mirarte por dentro, como en una radiografía.',
      'Dos hojas. Uno: tu presupuesto semanal, lo que te entra y en qué se te va. Dos: tu balance personal, lo que tienes y lo que debes. En el módulo cuatro lo vamos a leer como si fueras una empresa.',
    ],
  },
  {
    id: 's53', ch: 10, src: [53], title: 'Fin',
    steps: [
      'Estas son las fuentes del módulo: bancos centrales, reguladores, bolsas y gestoras reconocidas.',
      'Y con esto terminamos la tercera clase. ¡Nos vemos en la siguiente!',
    ],
  },
];

// Material de estudio (glosario y preguntas) para las fichas «i» y el PDF
export const STUDY = {
  s04: { terms: [['Deuda gubernamental', 'Préstamo que haces al gobierno a cambio de un título de deuda y un compromiso de pago.'], ['Título de deuda', 'Documento que te da derecho a cobrar capital e intereses.'], ['Vencimiento', 'Fecha en que el emisor devuelve el capital.']] },
  s06: { terms: [['Riesgo soberano', 'Riesgo de que un gobierno no pueda pagar su deuda.'], ['Cetesdirecto', 'Portal oficial del Gobierno Federal para comprar CETES sin comisión de intermediación.']], qa: [['¿Por qué las tasas al alza afectan a un bono a tasa fija?', 'Porque los bonos nuevos pagan más; el tuyo vale menos si lo vendes antes del vencimiento.']] },
  s07: { terms: [['CETES', 'Certificados de la Tesorería: se compran a descuento (p. ej. $9.92) y pagan $10 al vencimiento (28, 91, 182 o 364 días).'], ['Bonos M', 'Bonos a tasa fija: cupón cada 182 días; plazos de 3 a 30 años.'], ['UDIBONOS', 'Bonos en UDIS: capital e intereses ajustados por inflación.']], qa: [['Compras un CETE en $9.92 y recibes $10. ¿Cuál fue tu rendimiento del periodo?', '$0.08 (≈ 0.81 % en el periodo).']] },
  s09: { terms: [['Deuda corporativa', 'Préstamo a una empresa con condiciones de pago (bono corporativo).'], ['Principal', 'Capital prestado que la empresa debe devolver.'], ['Acreedor', 'A quien se le debe dinero. No es dueño de la empresa.']] },
  s10: { terms: [['Calificación crediticia', 'Letra (A, BBB, C…) que resume la capacidad de pago de un emisor.']] },
  s11: { terms: [['Riesgo de impago', 'Probabilidad de que el emisor no pueda pagar.'], ['Rendimiento exigido', 'Tasa que piden los inversionistas para compensar el riesgo.']], qa: [['Si una empresa paga una tasa mucho más alta que otras, ¿qué puede indicar?', 'Mayor riesgo de impago: más riesgo exige mayor compensación.']] },
  s12: { terms: [['Grado de inversión', 'Emisores con mayor calidad crediticia (p. ej. AAA a BBB-).'], ['Alto rendimiento', 'Emisores con mayor riesgo de impago; ofrecen tasas más altas.'], ['Bono convertible', 'Bono con derecho a convertirse en acciones según sus condiciones.'], ['Papel comercial', 'Deuda corporativa de corto plazo para necesidades de liquidez.']] },
  s14: { terms: [['Fondo de inversión', 'Vehículo que reúne el capital de muchas personas bajo una estrategia común.'], ['Administradora', 'Equipo que analiza, invierte y da seguimiento a la cartera; cobra comisiones.'], ['Participación', 'Tu parte del fondo; su valor puede subir o bajar.']] },
  s15: { terms: [['Índice bursátil', 'Medida que combina el movimiento de una muestra de acciones según sus pesos.'], ['Peso', 'Cuánto influye cada componente en el resultado del índice.']], qa: [['¿Puede subir un índice si la mayoría de sus acciones baja?', 'Sí: si las que suben pesan más o se mueven más.']] },
  s16: { terms: [['S&P 500', '500 grandes empresas de EE. UU.'], ['Dow Jones (DJIA)', '30 grandes empresas de referencia de EE. UU.'], ['Russell 2000', 'Empresas de menor tamaño de EE. UU.'], ['Nasdaq Composite', 'Acciones que cotizan en el mercado Nasdaq.'], ['DAX', '40 grandes empresas de la bolsa de Fráncfort.'], ['S&P/BMV IPC', 'Acciones grandes y líquidas de la Bolsa Mexicana de Valores.']] },
  s18: { terms: [['Fondo indexado', 'Fondo que replica un índice: mismos activos y pesos.'], ['Propiedad colectiva', 'Muchos inversionistas comparten la misma cartera.']] },
  s19: { terms: [['John C. Bogle', 'Fundador de Vanguard; en 1976 lanzó el primer fondo indexado para inversionistas individuales.']] },
  s20: { terms: [['Gestión pasiva', 'Seguir un índice en lugar de elegir activos uno por uno; suele costar menos.']] },
  s23: { terms: [['ETF', 'Exchange Traded Fund: fondo cuyas participaciones cotizan en bolsa durante el día.']] },
  s24: { terms: [['SPY', 'Primer ETF listado en EE. UU. (1993); replica el S&P 500.']] },
  s25: { terms: [['Spread', 'Diferencia entre el precio de compra y el de venta.'], ['Comisión del fondo', 'Costo anual de administración (expense ratio).']] },
  s27: { qa: [['¿A qué precio compras un fondo tradicional y a qué precio un ETF?', 'Fondo tradicional: al valor calculado al cierre. ETF: al precio de mercado durante el día.']] },
  s29: { terms: [['FIBRA', 'Fideicomiso de Infraestructura y Bienes Raíces: dueño de inmuebles que se rentan.'], ['CBFI', 'Certificado Bursátil Fiduciario Inmobiliario: tu participación en la FIBRA, negociable en bolsa.'], ['Distribuciones', 'Ingresos que reparte la FIBRA (al menos 95 % de su resultado fiscal).']] },
  s30: { terms: [['REIT', 'Real Estate Investment Trust: figura de EE. UU. (1960) en la que se inspiraron las FIBRAS.']] },
  s31: { terms: [['Vacancia', 'Inmuebles o locales sin inquilino: no generan renta.']] },
  s34: { terms: [['Acción', 'Fracción del capital social de una empresa.'], ['Dividendo', 'Parte de las utilidades que la empresa reparte a sus accionistas.'], ['Derechos corporativos', 'Derecho a voto, según el tipo de acción.']] },
  s35: { terms: [['VOC', 'Compañía Neerlandesa de las Indias Orientales (1602): primeras acciones negociables para un público amplio.']] },
  s36: { qa: [['¿Una buena empresa siempre es una buena compra?', 'No: depende también del precio que pagas.']] },
  s38: { terms: [['Commodity', 'Materia prima estandarizada (oro, petróleo, trigo…).'], ['Estándar', 'Calidad, cantidad y entrega definidas: permite intercambiar unidades de distintos productores.']] },
  s39: { terms: [['Futuro', 'Contrato para comprar o vender en una fecha futura a un precio pactado hoy.'], ['Cobertura', 'Pactar condiciones para reducir la incertidumbre del precio.'], ['CBOT', 'Chicago Board of Trade (1848), mercado de granos.']] },
  s41: { terms: [['WTI / Brent', 'Dos referencias del precio del petróleo.']] },
  s43: { terms: [['Forex', 'Mercado de divisas: intercambio de una moneda por otra.'], ['Par de divisas', 'Moneda base / moneda cotizada (p. ej. EUR/USD).']], qa: [['Si EUR/USD = 1.08, ¿cuántos dólares cuesta un euro?', '1.08 dólares.']] },
  s44: { terms: [['Bretton Woods (1944)', 'Sistema de paridades fijas al dólar, y el dólar al oro.'], ['Tipo de cambio flotante', 'Lo fija la oferta y la demanda (desde 1973).']] },
  s48: { terms: [['Criptomoneda', 'Activo digital que usa blockchain para registrar y validar transacciones.'], ['Blockchain', 'Cadena de bloques: registro compartido donde cada bloque se enlaza con el anterior.']] },
  s49: { terms: [['Stablecoin', 'Criptoactivo que busca mantener un valor estable (p. ej. ligado al dólar).'], ['DeFi', 'Finanzas descentralizadas: servicios financieros sobre blockchain.']] },
  s51: { terms: [['Contrato inteligente', 'Programa que se ejecuta solo en la blockchain cuando se cumplen sus condiciones.']] },
  s52: { qa: [['¿Cuál es el mejor instrumento?', 'Ninguno en abstracto: depende de tu perfil, horizonte y objetivo.']] },
};

// Datos para revisar antes de la clase (también salen en el guion)
export const REVIEW = [
  'Niveles del termómetro (cubos y flamas): son orientativos. Donde el PDF los marca se respetaron (commodities 3/5, Forex 3/5, cripto 5/5); en el resto se usó el cuadro de síntesis del documento (deuda gubernamental 1/5, corporativa 2/5, indexados 2/5, ETF 2/5 «depende de su contenido», FIBRAS 3/5, acciones 4/5).',
  'Lámina 3 del PDF: muestra 8 familias; se agregó la deuda corporativa como segunda vitrina para que coincida con el capítulo 2.',
  'CETE de $9.92 → $10: ejemplo del documento (ilustrativo). EUR/USD = 1.08: ilustrativo; revisar el tipo de cambio del día.',
  'Fechas: Banco de Inglaterra 1694 (£1.2 millones), Hamilton 1790, CETES 1978, Vanguard 500 en 1976, SPY en enero de 1993, REITs 1960, FUNO 2011, CBOT 1848, futuros 1865, Bretton Woods 1944, 1971 y 1973. Tomadas del documento y del PDF.',
  'Ejemplos con nombre (Vanguard, SPY, VOO, FUNO, Fibra Prologis, FibraHotel): verificar que sigan vigentes y con ese nombre antes de la clase. Aparecen solo en texto, sin logotipos.',
  'Criptomonedas «seguras»: es el texto del PDF; conviene aclarar que la red puede ser segura, pero las cuentas, claves y plataformas pueden ser hackeadas.',
  'Forex «24 horas»: opera de forma continua entre semana; cierra el fin de semana.',
  'Escena de síntesis (cuadro del documento) agregada antes del FIN; no tiene lámina en el PDF.',
  'Dinámicas (guía del instructor del M3): las 6 preguntas de campeón y las 9 personas de «Asesor por un día» las redactó Claude a partir del M2 y del M3; revisar que se ajusten al grupo (están en content.js: CHAMP y ASESOR).',
  'Puerto de la importación (Forex en la práctica): el tipo de cambio USD/MXN ≈ 18 que se ve en la casa de cambio es ilustrativo. La columna «Facilidad para vender» de la síntesis es orientativa.',
  'Las cifras de las animaciones (pesos del índice, precios, rentas) son ilustrativas.',
];

export const REFERENCES = [
  'Banco de México. (2026). El mercado de valores gubernamentales en México.',
  'Bank for International Settlements. (2022). Triennial survey of foreign exchange and OTC derivatives markets · (2022b). Crypto: a story of risks (BIS Bulletin 111).',
  'Bank of England. (2020). Details of the Bank of England loan to the government in 1694.',
  'BBVA México. (2024). ¿Qué son los CETES y por qué es útil invertir en ellos?',
  'Bolsa Mexicana de Valores. (2024). BMV 130 años · (s.f.). FIBRAS listadas en la BMV; Acerca del Grupo BMV.',
  'CME Group. (s.f.). Gold futures and options · CFTC, FINRA e Investor.gov (material de apoyo de las láminas).',
  'Comisión Nacional Bancaria y de Valores. (s.f.). Casas de bolsa · Fondos de inversión.',
  'Deutsche Börse Group. (s.f.). DAX: Index overview.',
  'Fondo Monetario Internacional. (2018). Bitcoin, blockchain and the history of money · FMI / FSB. (2023). Policies for crypto-assets.',
  'Knowledge at Wharton. (2012). A brief history of debt.',
  'Morningstar. (2013). US first and largest ETF celebrates 20th anniversary · NYSE. (s.f.). History of NYSE.',
  'Secretaría de Hacienda y Crédito Público. (s.f.). Valores gubernamentales en el mercado local · Régimen fiscal de las FIBRAS (LISR, arts. 187-188).',
  'SIFMA. (2026). Research quarterly: Fixed income · S&P Dow Jones Indices. (s.f.). S&P/BMV IPC: Methodology · SPIVA.',
  'State Street Global Advisors. (s.f.). SPY: The original S&P 500 ETF · How SPY reinvented investing.',
  'U.S. Department of the Treasury / TreasuryDirect. (s.f.). History of U.S. Treasury bonds.',
  'Vanguard. (2026). 50 years, 50 facts: Indexing since 1976 · World Gold Council. (2026). Gold the safe haven versus silver the wildcard.',
  'Euronext / Capital Amsterdam, Nationaal Archief y WA Museum (lámina de la VOC) · ICE (energéticos y agrícolas).',
];

// ---------------- Dinámicas en vivo (guía del instructor del M3) ----------------
export const CHAMP = [
  { tag: 'Fácil 1 · $10', value: 10, q: '¿Cuál es la diferencia principal entre <b>trading</b> e <b>inversión</b>?', a: '<b>El plazo y el enfoque.</b> El trading busca ganancias de corto plazo (días o semanas) apoyado en gráficas; la inversión mantiene activos de calidad a largo plazo (más de un año) apoyada en el análisis del negocio.' },
  { tag: 'Fácil 2 · $10', value: 10, q: '¿Qué es la <b>liquidez</b>?', a: 'Qué tan rápido conviertes algo en <b>efectivo sin perder valor</b>. El efectivo es lo más líquido; una casa, de lo menos líquido (tarda meses y quizá la malbarates).' },
  { tag: 'Fácil 3 · $10', value: 10, q: 'Dame un ejemplo de <b>renta fija</b> y uno de <b>renta variable</b>.', a: '<b>Renta fija:</b> CETES (sabes cuánto y cuándo recibes). <b>Renta variable:</b> acciones, ETF, commodities o criptomonedas (el monto depende del mercado).' },
  { tag: 'Difícil 1 · $20', value: 20, hard: 1, q: 'Una tiendita <b>vale $100</b> y el señor Mercado te la ofrece en <b>$70</b>. ¿Qué te dice eso y qué harías?', a: '<b>Precio no es valor.</b> El precio está por debajo del valor: si tu análisis es correcto, es momento de <b>comprar</b>. El ánimo del señor Mercado no decide por ti: a $140 le vendes, a $100 lo ignoras.' },
  { tag: 'Difícil 2 · $20', value: 20, hard: 1, q: 'Tienes <b>$1,000 tuyos</b> y <b>$9,000 prestados</b> (10×). El precio <b>baja 10 %</b>. ¿Qué le pasa a tu dinero?', a: 'La posición de $10,000 pierde $1,000: <b>pierdes todo tu capital (−100 %)</b>. El apalancamiento multiplica las ganancias… y las pérdidas, por igual.' },
  { tag: 'Difícil 3 · $20', value: 20, hard: 1, q: '<b>$1,000</b> al <b>10 % anual</b> durante <b>2 años</b>: ¿cuánto tienes con interés <b>compuesto</b> y cuánto con interés <b>simple</b>?', a: '<b>Compuesto:</b> $1,000 × 1.10 × 1.10 = <b>$1,210</b> (la curva). <b>Simple:</b> $1,000 + 2 × $100 = <b>$1,200</b> (la recta). La diferencia crece cada año.' },
];
const card = (o) => `<div class="dyn-case"><h4>${o.name}</h4><div class="who">${o.who}</div><p>${o.story}</p><dl><dt>Objetivo</dt><dd>${o.goal}</dd><dt>Plazo</dt><dd>${o.term}</dd><dt>Si baja 20 %…</dt><dd>${o.drop}</dd><dt>Liquidez</dt><dd>${o.liq}</dd></dl>
  <div class="dyn-row"><button class="dyn-b ghost small" data-k="showhint">Ver sugerencia del instructor</button></div>
  <div class="hint"><b>Perfil ${o.profile}.</b><br><b>Sí:</b> ${o.yes}<br><b>No:</b> ${o.no}</div></div>`;
export const ASESOR = [
  { name: 'Doña Carmen', who: '68 años · jubilada', story: 'Vive de su pensión y tiene $300,000 ahorrados. Quiere que su dinero no pierda contra la inflación y sacar una parte cada mes.', goal: 'Cuidar su ahorro y tener un ingreso extra', term: '1 a 3 años', drop: 'Se angustia y no duerme; vendería todo', liq: 'Alta: necesita sacar dinero cada mes', profile: 'conservador', yes: 'CETES y UDIBONOS (protegen contra la inflación); una parte pequeña en deuda corporativa de alta calificación.', no: 'Criptomonedas (volatilidad extrema), Forex (movimientos rápidos y apalancamiento) y acciones individuales (pueden caer justo cuando necesite el dinero).' },
  { name: 'Luis', who: '34 años · empleado', story: 'Está juntando el enganche de su casa para dentro de 18 meses. Ya tiene $150,000 y no puede arriesgar esa meta.', goal: 'Enganche de una casa', term: '18 meses', drop: 'Sería un problema: perdería el enganche', liq: 'Media: lo usará en una fecha fija', profile: 'conservador (por su meta y su plazo corto)', yes: 'CETES a plazos que coincidan con su fecha, Bonos M o UDIBONOS de corto plazo y fondos de deuda gubernamental.', no: 'Acciones, commodities y criptomonedas: en 18 meses una caída puede no recuperarse.' },
  { name: 'Sofía', who: '22 años · estudiante', story: 'Tiene su primer trabajo de medio tiempo y un fondo de emergencia de $12,000. Es su único ahorro y nunca ha invertido.', goal: 'Tener su colchón disponible', term: 'Cualquier día puede necesitarlo', drop: 'No lo soportaría: es su emergencia', liq: 'Muy alta', profile: 'conservador (es su fondo de emergencia)', yes: 'CETES de corto plazo y un fondo de deuda con liquidez diaria.', no: 'Criptomonedas, Forex y FIBRAS: el precio puede bajar justo cuando necesite el dinero.' },
  { name: 'Andrés', who: '40 años · contador', story: 'Tiene ingresos estables y quiere complementar su retiro dentro de 15 años. Acepta bajas temporales si a largo plazo crece.', goal: 'Complementar su retiro', term: '15 años', drop: 'Le incomoda, pero espera', liq: 'Baja', profile: 'moderado', yes: 'Fondos indexados o ETF amplios (S&P 500, IPC) como base, deuda gubernamental para equilibrar y una parte en FIBRAS.', no: 'Criptomonedas como base, Forex apalancado y concentrarse en una sola acción.' },
  { name: 'Mariana', who: '31 años · diseñadora independiente', story: 'Sus ingresos cambian cada mes. Quiere hacer crecer $80,000 en 5 a 7 años para abrir su estudio y prefiere no ver caídas de más de 10 a 15 %.', goal: 'Abrir su propio estudio', term: '5 a 7 años', drop: 'Se preocupa; aguanta bajas moderadas', liq: 'Media: sus ingresos son variables', profile: 'moderado', yes: 'Un colchón en CETES (por sus ingresos variables), ETF diversificados y deuda corporativa de buena calificación.', no: 'Criptomonedas, commodities especulativos (como el petróleo) y Forex.' },
  { name: 'Don Roberto', who: '55 años · dueño de una ferretería', story: 'Quiere un ingreso extra periódico sin tener que vender sus inversiones. Piensa en un horizonte de 10 años.', goal: 'Recibir rentas o cupones', term: '10 años', drop: 'Lo tolera si sigue recibiendo su ingreso', liq: 'Media', profile: 'moderado', yes: 'FIBRAS (reparten la mayor parte de su resultado), Bonos M con cupón y ETF de dividendos.', no: 'Criptomonedas, Forex y acciones de alto crecimiento sin dividendos como base.' },
  { name: 'Diego', who: '26 años · ingeniero de software', story: 'No tiene deudas y ya completó su fondo de emergencia. Invierte pensando en 20 años o más y no le quita el sueño ver su portafolio caer 30 % en un año.', goal: 'Hacer crecer su patrimonio', term: '20 años o más', drop: 'Lo ve como oportunidad para comprar más', liq: 'Baja', profile: 'de mayor tolerancia al riesgo', yes: 'ETF y fondos indexados de acciones como base, acciones individuales que entienda y una parte pequeña en criptomonedas.', no: 'Forex o futuros apalancados sin experiencia, poner todo en una sola criptomoneda y dejar todo en CETES (no aprovecha su horizonte).' },
  { name: 'Valeria', who: '29 años · emprendedora', story: 'Tiene ingresos altos, estudia los mercados por gusto y le apasiona la tecnología. Su fondo de emergencia está aparte.', goal: 'Crecimiento alto', term: '10 años o más', drop: 'Mantiene la calma y revisa su análisis', liq: 'Baja', profile: 'de mayor tolerancia al riesgo', yes: 'Acciones individuales (diversificadas, no solo tecnología), ETF sectoriales y una porción pequeña de criptomonedas.', no: 'Concentrar todo en un solo activo; Forex o futuros apalancados si no los domina; usar dinero que necesitará pronto.' },
  { name: 'Ernesto', who: '45 años · empresario', story: 'Tiene un patrimonio de $5,000,000, la mayor parte en bienes raíces. Busca una parte de alto crecimiento con dinero que no necesitará en 10 años.', goal: 'Una parte de su dinero en alto crecimiento', term: '10 años o más', drop: 'Lo acepta con esa parte', liq: 'Baja', profile: 'de mayor tolerancia al riesgo (solo con esa parte)', yes: 'Acciones individuales, commodities como el oro (cobertura) y una porción de criptomonedas.', no: 'Apalancarse con su patrimonio principal (Forex, futuros) y más FIBRAS: ya está concentrado en bienes raíces.' },
];
export const DYN_SETS = {
  asesor: { title: 'Ruleta de casos · Asesor por un día', items: ASESOR.map((o) => ({ label: o.name, html: card(o) })) },
};
