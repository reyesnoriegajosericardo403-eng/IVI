// Guion único (fuente de verdad) del Módulo 5 · Parte 2 «Análisis fundamental». steps[0] = al llegar; steps[i] = clic i.
// src = parte del documento «Módulo 5 · Sección 2 · Análisis fundamental (edición extendida)».
// ch = capítulo: 0 apertura · 1 negocio · 2 ★ Porter · 3 razones · 4 ★ gobierno · 5 DCF · 6 ★ múltiplos · 7 decisión · 8 cierre
// opt = tema complementario (se prende o se apaga en el selector de temas y en el Índice; apagado se salta solo).
// Todas las cifras de La Espiga se recalcularon (ver REVIEW al final).
export const CHAPTERS = [
  { key: 'apertura', name: 'Apertura', color: '#0A2B42' },
  { key: 'negocio', name: 'Entender el negocio', color: '#D9A441' },
  { key: 'porter', name: 'Las cinco fuerzas de Porter', color: '#E8632F' },
  { key: 'razones', name: 'La calidad en números', color: '#20B486' },
  { key: 'gobierno', name: 'Gobierno corporativo', color: '#7B5BD6' },
  { key: 'dcf', name: 'Valuación por DCF', color: '#3FA9F5' },
  { key: 'multiplos', name: 'Valuación por múltiplos', color: '#5B6EE1' },
  { key: 'decision', name: 'La decisión', color: '#F2A33A' },
  { key: 'cierre', name: 'Cierre', color: '#0A2B42' },
];

// Temas complementarios (botones del selector). on = encendido por defecto.
export const OPTS = [
  { k: 'canvas', name: 'Business Model Canvas', sub: 'Los nueve bloques de Osterwalder', ch: 1, ic: 'grid', on: false },
  { k: 'fuentes', name: 'Dónde investigar un negocio', sub: 'Reporte anual, 10-K y factores de riesgo', ch: 1, ic: 'doc', on: false },
  { k: 'porter', name: 'Las cinco fuerzas de Porter', sub: 'La rentabilidad de toda una industria', ch: 2, ic: 'shield', on: false },
  { k: 'nicho', name: 'Métricas por sector', sub: 'LTV, ICAP, ocupación, NRR y mismas tiendas', ch: 3, ic: 'tag', on: false },
  { k: 'gobierno', name: 'Gobierno corporativo', sub: 'Quién dirige, señales de alerta y Enron', ch: 4, ic: 'users', on: false },
  { k: 'capm', name: 'CAPM y WACC', sub: 'De dónde sale el 10 % de descuento', ch: 5, ic: 'percent', on: false },
  { k: 'donde', name: 'Valuaciones publicadas', sub: 'Fair value y reportes de analistas', ch: 5, ic: 'search', on: false },
  { k: 'multiplos', name: 'Valuación por múltiplos', sub: 'P/E, EV/EBITDA, P/B, PEG y CAPE', ch: 6, ic: 'chart', on: false },
];
export const DOMS = [];

export const SLIDES = [
  // ---------------- 0 · Apertura ----------------
  {
    id: 's01', ch: 0, src: ['portada'], title: 'Análisis fundamental',
    steps: [
      'Bienvenidos a la segunda parte del Módulo 5: el análisis fundamental. En la primera parte vimos el clima de la economía; hoy bajamos a una sola empresa.',
      'VALU se pone la corbata y saca la lupa: hoy abrimos el expediente de La Espiga, la panadería del Módulo 4, para averiguar cuánto vale de verdad.',
    ],
  },
  {
    id: 's02', ch: 0, src: ['Introducción'], title: 'Del clima a la empresa',
    steps: [
      'En la Parte 1 respondimos si el entorno favorece o perjudica a las inversiones. Hoy la pregunta es más específica y, para la mayoría de los inversionistas, más decisiva.',
      'Hay dos direcciones. Top-down: de la economía al sector y a la empresa, como en la Parte 1. Bottom-up: primero entender a fondo una empresa y después contrastarla con el entorno. Hoy trabajamos bottom-up.',
      'Warren Buffett se identifica con el enfoque bottom-up: una empresa excepcional puede dar buenos resultados aun en un entorno mediocre, pero ningún viento de cola rescata a un negocio deficiente.',
    ],
  },
  {
    id: 's03', ch: 0, src: ['guía del instructor'], title: 'Hoy vemos…',
    steps: [
      'Antes de empezar elijo los temas complementarios: Porter, gobierno corporativo, múltiplos y otros. Los apagados se saltan solos; con el botón Índice puedo regresar aquí o brincar a cualquier escena.',
    ],
  },
  {
    id: 's04', ch: 0, src: ['Introducción'], title: '¿Cuánto vale y cuánto cuesta?',
    steps: [
      'La pregunta de hoy: ¿cuánto vale realmente esta empresa, y su precio en bolsa está por debajo, por encima o en línea con ese valor? Eso separa a un inversionista informado de quien compra por moda o por un influencer.',
      'Para responderla abrimos un expediente con seis preguntas: qué hace, sus fortalezas, sus riesgos, sus métricas, si está cara o barata, y la decisión final. Lo vamos a llenar durante toda la clase.',
      'Ojo: no es fácil. El estudio SPIVA muestra que la mayoría de los fondos activos no le gana a un índice simple en plazos largos; lo verás en el Módulo 6. Por eso importan la disciplina, el método y la honestidad.',
    ],
  },

  // ---------------- 1 · Entender el negocio ----------------
  {
    id: 's05', ch: 1, src: ['Parte 1'], title: 'Capítulo 1 · Entender el negocio',
    steps: [
      'Capítulo uno: entender el negocio.',
      'Antes de calcular una sola razón financiera hay que poder explicar qué hace la empresa, cómo gana dinero, contra quién compite y qué la protege. Saltarse este paso es el error más común del principiante.',
    ],
  },
  {
    id: 's06', ch: 1, src: ['Parte 1', 'gráfico 1'], title: 'Precio vs. valor',
    steps: [
      'El precio es lo que se paga en la bolsa en este instante, movido por la oferta y la demanda de corto plazo. El valor es lo que realmente recibes: los flujos que la empresa generará en el futuro.',
      'Buffett lo resumió en su carta de 2008, citando a su maestro Benjamin Graham: «el precio es lo que pagas; el valor es lo que obtienes».',
      'Graham lo explicaba con Mr. Market: un socio que cada día te ofrece comprar o vender según su humor, eufórico o deprimido. El inversionista inteligente no se deja llevar por su ánimo: aprovecha sus ofertas extremas.',
      'Por eso Graham pide un margen de seguridad: no pagar tu estimación exacta, sino exigir un descuento. Margen de seguridad = (valor intrínseco − precio) ÷ valor intrínseco.',
    ],
  },
  {
    id: 's07', ch: 1, src: ['Parte 1', 'margen de seguridad'], title: 'Cómo impacta · Mr. Market y el margen de seguridad',
    steps: [
      'Simulador. Nuestra estimación de valor de La Espiga, que calcularemos con el DCF, es de 893,817 pesos. Mr. Market la ofrece en 700,000: margen de seguridad de 21.7 %. Podríamos equivocarnos casi 22 % y aún no habríamos pagado de más.',
      'Mr. Market amanece eufórico y pide 30 % más que el valor: el margen se vuelve negativo. Pagaríamos más de lo que vale.',
      'Ahora está deprimido y la ofrece con 45 % de descuento: el margen es enorme. Su mal humor es nuestra oportunidad. Muevan su ánimo y el margen exigido: entre más incierto el negocio, más margen.',
    ],
  },
  {
    id: 's08', ch: 1, src: ['Parte 1', 'gráfico 4'], title: '¿Cómo gana dinero La Espiga?',
    steps: [
      'El modelo de negocio es la lógica de cómo una empresa crea, entrega y captura valor: qué vende, a quién, por qué canales, con qué costos y con qué márgenes.',
      'Para el inversionista la pregunta práctica es más simple: ¿de dónde sale cada peso de utilidad? Recorremos La Espiga: hornea en la cocina, vende en el mostrador y reparte a las cafeterías.',
      'La cascada: ventas de 1,200,000; el costo de ventas se lleva 690,000 y queda una utilidad bruta de 510,000; los gastos de operación se llevan 280,000.',
      'Quedan 230,000 de utilidad de operación: unos 19 centavos de cada peso vendido. Si no puedes explicar esto en una o dos oraciones, todavía no puedes proyectar el futuro de la empresa.',
    ],
  },
  {
    id: 's09', ch: 1, src: ['Parte 1', 'gráfico 4'], title: 'Cómo impacta · La cascada en vivo',
    steps: [
      'Simulador de la cascada. Tres palancas: cuánto pan vende, a qué precio y cuánto cuestan la harina y los insumos. Los gastos de operación no cambian con las ventas en este modelo.',
      'La harina y los insumos suben 40 %: la utilidad de operación se desploma de 230,000 a 64,400. Por eso el precio de los insumos es uno de los grandes riesgos de La Espiga.',
      'La Espiga sube sus precios 8 %: recupera buena parte, hasta 160,400. Poder trasladar el costo al cliente es el poder de fijación de precios.',
      'Pero algunos clientes se van y el volumen cae 10 %: la utilidad baja a 116,360. Cada palanca mueve la cascada completa; muévanlas ustedes.',
    ],
  },
  {
    id: 'o01', ch: 1, opt: 'canvas', src: ['Parte 1', 'Business Model Canvas'], title: 'El Business Model Canvas',
    steps: [
      'Un marco para ordenar todo esto es el Business Model Canvas de Alexander Osterwalder: nació en su tesis doctoral en la Universidad de Lausana y se popularizó con su libro de 2010. Descompone cualquier negocio en nueve bloques.',
      'Para La Espiga: familias de la colonia y pedidos corporativos; pan artesanal fresco con recetas propias; venta en el local y pedidos por teléfono; menudeo y contratos con cafeterías; harina, renta y sueldos.',
      'Faltan cuatro bloques: relación con clientes, recursos clave, actividades clave y socios clave. ¿Cómo los llenarían? Fíjense: ingresos y costos del canvas son las mismas partidas del Estado de Resultados.',
    ],
  },
  {
    id: 's10', ch: 1, src: ['Parte 1', 'gráfico 2'], title: 'El foso: ventajas competitivas',
    steps: [
      'Las ventajas competitivas sostenibles se llaman moat, el foso que protegía a los castillos medievales. Son las barreras que defienden la rentabilidad de una empresa frente a la competencia.',
      'Morningstar, la firma que popularizó el término, reconoce cinco fuentes: efecto de red, costos de transición, activos intangibles, ventajas de costos y escala eficiente.',
      'Ejemplos: efecto de red en las grandes plataformas digitales; costos de transición en el software empresarial; marcas globales de bebidas y artículos deportivos; minoristas de descuento; ductos y aeropuertos.',
      '¿Y La Espiga? Costos de transición moderados por la lealtad de sus clientes, y activos intangibles: su marca local y sus recetas. Un foso angosto, pero foso.',
    ],
  },
  {
    id: 's11', ch: 1, src: ['Parte 1', 'moat y ROIC'], title: 'Cómo impacta · El foso y el ROIC',
    steps: [
      'Simulador del foso. La Espiga gana hoy un ROIC de 18.3 % y su costo de capital es de 10 %. La competencia siempre intenta cruzar el foso y empujar el ROIC hacia ese 10 %.',
      'Sin foso: en pocos años los competidores copian todo y el ROIC cae casi hasta el costo de capital. Ya no crea valor extra.',
      'Con las dos fuentes de La Espiga, la rentabilidad extra dura más años.',
      'Con un foso ancho, el ROIC se sostiene muy por encima del costo de capital toda la década. Esa es la condición que justifica un valor terminal alto en el DCF.',
    ],
  },
  {
    id: 'o02', ch: 1, opt: 'fuentes', src: ['Parte 1', 'dónde investigar'], title: 'Dónde investigar un negocio',
    steps: [
      'Nada de esto requiere bases de datos caras. En Estados Unidos, el reporte anual 10-K se presenta ante la SEC y es gratuito en su sistema EDGAR: trae la descripción del negocio y los factores de riesgo.',
      'En México, la CNBV exige a las empresas de la BMV y la BIVA un Reporte Anual con contenido comparable.',
      'Recomendación: antes de escribir cualquier tesis, lee al menos la descripción del negocio y los factores de riesgo del reporte más reciente. Los redacta la administración y responde legalmente por su exactitud.',
    ],
  },

  // ---------------- 2 · ★ Cinco fuerzas de Porter ----------------
  {
    id: 'o03', ch: 2, opt: 'porter', src: ['Parte 5'], title: 'Capítulo 2 · Las cinco fuerzas de Porter',
    steps: [
      'Capítulo dos, complementario: las cinco fuerzas de Porter.',
      'En 1979, un joven profesor de Harvard, Michael Porter, publicó en la Harvard Business Review cómo cinco fuerzas moldean la rentabilidad de cualquier industria. En 2008 lo actualizó en la misma revista.',
    ],
  },
  {
    id: 'o04', ch: 2, opt: 'porter', src: ['Parte 5', 'gráfico 3'], title: 'Las cinco fuerzas',
    steps: [
      'Con datos de 1992 a 2006, Porter mostró que la rentabilidad promedio cambia muchísimo entre industrias: bebidas gaseosas y software empaquetado fueron unas seis veces más rentables que las aerolíneas. La industria importa tanto como la gestión.',
      'Rivalidad entre competidores existentes: guerras de precios, publicidad e innovación. Si es intensa, erosiona los márgenes de todos, incluso de los más eficientes.',
      'Amenaza de nuevos competidores y de productos sustitutos: barreras de entrada bajas y alternativas que cubren la misma necesidad limitan lo que se puede cobrar.',
      'Poder de negociación de los proveedores y de los clientes: unos exigen más por sus insumos; otros, precios más bajos o mejores condiciones.',
    ],
  },
  {
    id: 'o05', ch: 2, opt: 'porter', src: ['Parte 5'], title: 'Cómo impacta · Las cinco fuerzas',
    steps: [
      'Simulador: cada fuerza va de 1, débil, a 10, muy fuerte. Entre más fuertes, menos atractiva es la industria y más presión hay sobre los márgenes. Es un tablero ilustrativo.',
      'Una aerolínea: rivalidad feroz, proveedores poderosos, como los fabricantes de aviones y el combustible, y clientes que comparan precios en segundos. Industria poco atractiva.',
      'Software empaquetado: cambiar de sistema cuesta mucho y hay pocos sustitutos. Industria muy atractiva.',
      'Y el matiz de Porter: si la industria crece rápido llegan clientes… y también competidores. Crecer no vuelve rentable a una industria por sí solo.',
    ],
  },
  {
    id: 'o06', ch: 2, opt: 'porter', src: ['Parte 5', 'aplicación'], title: 'La Espiga frente a las cinco fuerzas',
    steps: [
      'Apliquémoslo a las panaderías artesanales. Rivalidad de moderada a alta: muchas panaderías locales e industriales compiten por el mismo cliente.',
      'Nuevos competidores, amenaza alta: abrir una panadería pequeña cuesta poco. Sustitutos, significativos: supermercados y pan empaquetado.',
      'Proveedores, poder moderado y sujeto a la volatilidad de la harina. Clientes, poder individual bajo, aunque como grupo son sensibles al precio.',
      'Conclusión: en una industria así, el ROIC de 18.3 % de La Espiga depende sobre todo de su marca y de la lealtad de sus clientes, su foso, más que de la industria.',
    ],
  },

  // ---------------- 3 · La calidad en números ----------------
  {
    id: 's12', ch: 3, src: ['Parte 2'], title: 'Capítulo 3 · La calidad en números',
    steps: [
      'Capítulo tres: evaluar la calidad de la empresa con razones financieras.',
      'Cuatro familias: liquidez, endeudamiento, eficiencia y rentabilidad, más una métrica propia de cada industria. Cada razón, primero en términos técnicos y luego con la panadería.',
    ],
  },
  {
    id: 's13', ch: 3, src: ['Parte 2', 'cifras del Año 2'], title: 'La Espiga en números',
    steps: [
      'Estas son las cifras del Año 2 de La Espiga que ya conocen del Módulo 4. La balanza: activo de 988,500 igual a pasivo de 365,000 más capital de 623,500.',
      'Del Estado de Resultados: ventas de 1,200,000, costo de ventas de 690,000, gastos de operación de 280,000 y utilidad de operación de 230,000; luego gastos financieros de 25,000 e impuestos de 61,500 (30 %): utilidad neta de 143,500. Con estas cifras calculamos todo.',
    ],
  },
  {
    id: 's14', ch: 3, src: ['Parte 2', 'liquidez'], title: 'Liquidez',
    steps: [
      'La liquidez mide si la empresa puede cubrir sus obligaciones de corto plazo con su activo circulante: efectivo, cuentas por cobrar e inventarios.',
      'Razón circulante: activo circulante entre pasivo circulante. 428,500 entre 145,000 = 2.96 veces. Si la quincena de La Espiga cuesta 145,000, tiene casi tres veces esa cantidad. La referencia habitual es de 1.5 a 2.0.',
      'Prueba ácida: quitamos los inventarios. 288,500 entre 145,000 = 1.99 veces. Aunque no vendiera un solo pan, cubriría sus deudas inmediatas.',
    ],
  },
  {
    id: 's15', ch: 3, src: ['Parte 2', 'endeudamiento'], title: 'Endeudamiento',
    steps: [
      'El endeudamiento mide qué parte de los activos financian terceros y qué parte los accionistas: la solvencia de largo plazo.',
      'Deuda a capital: pasivo total entre capital contable. 365,000 entre 623,500 = 0.59 veces: por cada peso propio debe 59 centavos. Moderado, dentro del rango de referencia de 0.5 a 1.5.',
      'Cobertura de intereses: utilidad de operación entre gastos financieros. 230,000 entre 25,000 = 9.2 veces. Cómoda, aunque un ciclo de alza de tasas, como vimos en la Parte 1, podría reducirla mucho.',
    ],
  },
  {
    id: 's16', ch: 3, src: ['Parte 2', 'eficiencia'], title: 'Eficiencia',
    steps: [
      'La eficiencia mide qué tan bien aprovecha la empresa sus recursos. Rotación de inventarios: costo de ventas entre inventario promedio.',
      'Inventario del Año 1, 120,000; del Año 2, 140,000; promedio, 130,000. 690,000 entre 130,000 = 5.3 veces al año: renueva su harina y su pan más o menos cada 69 días. Razonable para alimentos perecederos.',
    ],
  },
  {
    id: 's17', ch: 3, src: ['Parte 2', 'rentabilidad'], title: 'Rentabilidad',
    steps: [
      'ROE, rentabilidad sobre el capital: utilidad neta entre capital contable. 143,500 entre 623,500 = 23.0 %. Sólido, arriba de la referencia de 20 %, pero siempre se revisa junto con la deuda: aquí la deuda a capital es 0.59, moderada.',
      'ROIC, rentabilidad sobre el capital invertido. NOPAT es la utilidad de operación después de impuestos: 230,000 × 0.70 = 161,000. Capital invertido: deuda con costo de 255,000 más capital de 623,500 = 878,500.',
      'ROIC = 161,000 entre 878,500 = 18.3 %. Si se mantiene por encima de su costo de capital, es la señal en números de que La Espiga tiene un foso.',
    ],
  },
  {
    id: 's18', ch: 3, src: ['Parte 2', 'gráfico 5'], title: 'Cómo impacta · Tablero de salud',
    steps: [
      'Tablero de salud de La Espiga con semáforos orientativos: hoy casi todo está en verde. Cuatro palancas: un préstamo nuevo, la tasa de la deuda, la utilidad de operación e inventario comprado a crédito.',
      'La Espiga pide un préstamo de 300,000 y lo guarda en la caja: la liquidez sube, pero la deuda a capital pasa a 1.07 y la cobertura cae a 4.2 veces.',
      'Suben las tasas y la deuda cuesta 18 %: los intereses casi se duplican y la cobertura baja a 2.3 veces, zona de vigilancia.',
      'Y si además las ventas flojean y la utilidad de operación cae a 140,000: cobertura de 1.4 veces, zona de peligro, ROE de 4.5 % y un ROIC por debajo del costo de capital. Así se ve una empresa en problemas antes de quebrar.',
      'Otro caso: sin préstamo, compra 150,000 de inventario a crédito. La razón circulante baja a 1.96 y la prueba ácida a 0.98: el dinero quedó atrapado en harina. Muevan las palancas.',
    ],
  },
  {
    id: 's19', ch: 3, src: ['Parte 2', 'DuPont'], title: 'El análisis DuPont',
    steps: [
      'DuPont, la empresa química, desarrolló a principios del siglo XX una forma de descomponer el ROE en tres causas: ROE = margen neto × rotación de activos × multiplicador de capital.',
      'Margen neto: 143,500 entre 1,200,000 = 11.96 %. Rotación de activos: 1,200,000 entre 988,500 = 1.21 veces. Multiplicador de capital: 988,500 entre 623,500 = 1.59 veces.',
      '11.96 % × 1.21 × 1.59 = 23.0 %, el mismo ROE. Y viene de una mezcla balanceada de los tres factores, sin depender demasiado de la deuda.',
    ],
  },
  {
    id: 's20', ch: 3, src: ['Parte 2', 'DuPont'], title: 'Cómo impacta · Tres caminos al mismo ROE',
    steps: [
      'Simulador DuPont: tres empresas pueden tener el mismo ROE de 23 % por caminos muy distintos.',
      'Camino del margen: una marca de lujo gana 25 centavos por peso vendido aunque rote poco. Un margen alto suele indicar poder de fijación de precios: un foso.',
      'Camino de la rotación: un supermercado gana 2.5 centavos por peso, pero vende tres veces sus activos al año.',
      'Camino de la deuda: la misma rentabilidad sostenida con un multiplicador de 5.75, es decir, una deuda a capital de 4.75. Con tasas altas, este ROE es el más frágil.',
    ],
  },
  {
    id: 'o07', ch: 3, opt: 'nicho', src: ['Parte 2', 'métricas por sector'], title: 'Métricas por sector',
    steps: [
      'Además de las cuatro familias, cada industria tiene sus propias métricas. Aplicar sólo las razones universales a un sector especializado puede llevar a conclusiones engañosas.',
      'FIBRAS: el LTV mide la deuda contra el valor de los inmuebles. Bancos: el índice de capitalización, ICAP. Aerolíneas: el factor de ocupación. Software: la retención neta de ingresos. Minoristas: las ventas mismas tiendas.',
      'Un buen analista investiga las dos o tres métricas que usan los especialistas de esa industria antes de opinar.',
    ],
  },

  // ---------------- 4 · ★ Gobierno corporativo ----------------
  {
    id: 'o08', ch: 4, opt: 'gobierno', src: ['Parte 6'], title: 'Capítulo 4 · Gobierno corporativo',
    steps: [
      'Capítulo cuatro, complementario: la calidad de la administración y el gobierno corporativo.',
      'El mejor negocio puede destruir valor si quien lo dirige decide mal o actúa en su propio interés. Hoy aprendemos a revisarlo.',
    ],
  },
  {
    id: 'o09', ch: 4, opt: 'gobierno', src: ['Parte 6'], title: '¿Qué es el gobierno corporativo?',
    steps: [
      'Es el conjunto de reglas y prácticas con que se dirige y controla una empresa: la relación entre la administración, el consejo, los accionistas y otras partes interesadas.',
      'La referencia mundial son los Principios de la OCDE: publicados en 1999 y revisados en 2004; en 2015 el G20 los adoptó como Principios G20/OCDE y en 2023 se actualizaron. Forman parte del currículo del CFA Institute.',
      'Cinco pilares para analizarlo: independencia del consejo, propiedad de los directivos, compensación alineada al largo plazo, transparencia y derechos de los accionistas.',
      'Buffett insiste en que la calidad e integridad de la administración son, junto con la calidad del negocio, los dos factores más importantes de una inversión de largo plazo.',
    ],
  },
  {
    id: 'o10', ch: 4, opt: 'gobierno', src: ['Parte 6', 'gráfico 10'], title: 'Cómo impacta · Tarjeta de gobierno',
    steps: [
      'Tarjeta de gobierno ilustrativa con los cinco pilares. Una empresa con buenas prácticas: consejo independiente, compensación ligada al largo plazo y buena información. La calificación es alta.',
      'Ojo con la propiedad de los directivos: un nivel razonable alinea intereses, pero una concentración excesiva reduce la rendición de cuentas. Si los directivos tienen 70 %, la calificación baja.',
      'Empresa con señales de alerta: consejo poco independiente, control concentrado, acciones de doble clase y operaciones con partes relacionadas. La calificación se desploma y el margen de seguridad que exigiríamos sube.',
    ],
  },
  {
    id: 'o11', ch: 4, opt: 'gobierno', src: ['Parte 6', 'Enron'], title: 'Señales de alerta y el caso Enron',
    steps: [
      'Cuatro señales de alerta: cambios frecuentes o inexplicados de auditor; operaciones con partes relacionadas sin justificación clara; acciones de doble clase que dan a los fundadores un control desproporcionado; y rotación alta de directores de finanzas o consejeros.',
      'El caso más estudiado: Enron. Reportaba utilidades crecientes y era vista como una de las empresas más innovadoras de Estados Unidos, pero ocultaba deuda y pérdidas en entidades fuera de balance, con la aparente complicidad de su auditor.',
      'Quebró en diciembre de 2001: sus acciones y los fondos de retiro de miles de empleados se esfumaron. La respuesta fue la Ley Sarbanes-Oxley de 2002.',
      'La lección: si los números de una empresa son consistentemente difíciles de entender, o la administración se resiste a explicarlos, eso ya es una señal de alerta.',
    ],
  },
  {
    id: 'o12', ch: 4, opt: 'gobierno', src: ['Parte 6'], title: 'El inversionista también vota',
    steps: [
      'Según la OCDE, los inversionistas institucionales deben ejercer sus votos. Se hace con el voto por delegación, proxy voting, en las asambleas: elección de consejeros, compensación y grandes operaciones.',
      'Y existe el inversionista activista: compra una posición importante para presionar cambios en la administración, la estrategia o el uso del capital, con cartas públicas y campañas de voto.',
      'En 2023 se agregó un capítulo de sostenibilidad y resiliencia: riesgos ambientales, sociales y de largo plazo que no aparecen en los estados financieros históricos.',
      'En México: el Código de Principios y Mejores Prácticas de Gobierno Corporativo del Consejo Coordinador Empresarial, desde 1999. Funciona con «cumple o explica», y la CNBV pide revelar su adopción en el Reporte Anual.',
    ],
  },

  // ---------------- 5 · Valuación por DCF ----------------
  {
    id: 's21', ch: 5, src: ['Parte 3'], title: 'Capítulo 5 · Valuación por DCF',
    steps: [
      'Capítulo cinco: el modelo de descuento de flujos de caja, el DCF.',
      'Suena muy difícil, pero la idea cabe en una frase: una empresa vale hoy lo que valen hoy todos los flujos de dinero que generará en el futuro.',
    ],
  },
  {
    id: 's22', ch: 5, src: ['Parte 3', '¿qué es?'], title: 'Un peso de mañana vale menos que uno de hoy',
    steps: [
      'Aswath Damodaran, de la NYU Stern, lo plantea como una convicción: todo activo tiene un valor intrínseco que se estima con sus fundamentales, no con lo que otros están dispuestos a pagar hoy.',
      'Estas pilas son el dinero que La Espiga generará en los próximos cinco años. Pero un peso dentro de cinco años vale menos que un peso hoy: hay que traerlo al presente.',
      'Descontar es encoger cada pila según qué tan lejos está y qué tan riesgosa es. La tasa que las encoge es el costo de capital, el WACC.',
      'Y después del año cinco la empresa sigue viva: esa pila gigante es el valor terminal. Aun encogida, suele ser la mayor parte del valor.',
    ],
  },
  {
    id: 's23', ch: 5, src: ['Parte 3'], title: '¿Por qué se usa y qué necesita?',
    steps: [
      'Es el método preferido en las escuelas de finanzas y en la banca de inversión: no depende de que el mercado esté bien valuado, e incluso puede mostrar que una industria entera está cara o barata.',
      'Y obliga a escribir todos los supuestos de crecimiento, márgenes y riesgo, en vez de esconderlos dentro de un múltiplo.',
      'Necesita cinco insumos: los flujos de caja libre históricos, una proyección de 5 a 10 años, el WACC, una tasa de crecimiento perpetuo g y el número de acciones para llegar a un valor por acción.',
    ],
  },
  {
    id: 's24', ch: 5, src: ['Parte 3', 'procedimiento'], title: 'El DCF en seis pasos',
    steps: [
      'Paso 1: flujo de caja libre histórico = flujo de operación − inversiones de capital. Paso 2: proyectarlo con un crecimiento justificado por el negocio y por la macro.',
      'Paso 3: calcular el WACC, el promedio ponderado del costo de la deuda y del capital. Paso 4: descontar cada flujo a valor presente con el WACC.',
      'Paso 5: el valor terminal, con el modelo de crecimiento perpetuo de Gordon, también descontado. Paso 6: sumar todo para obtener el valor estimado.',
    ],
  },
  {
    id: 'o13', ch: 5, opt: 'capm', src: ['Parte 3', 'CAPM'], title: 'Cómo impacta · CAPM y WACC',
    steps: [
      'Complementario: ¿de dónde sale el 10 %? El costo del capital accionario se estima con el CAPM de William Sharpe, construido sobre la teoría de portafolios de Markowitz: Ke = tasa libre de riesgo + beta × prima de riesgo de mercado.',
      'Con insumos ilustrativos, una tasa libre de riesgo de 8 %, beta de 0.65 y prima de 5 %: Ke = 11.25 %. La deuda de La Espiga cuesta 9.8 %, y con el escudo fiscal de 30 %, 6.86 %.',
      'Ponderando 71 % capital y 29 % deuda: WACC de 9.98 %, prácticamente el 10 % del documento.',
      'Si la empresa fuera más riesgosa, con beta de 1.2, el WACC sube a casi 12 % y el valor de La Espiga cae a unos 700,000. Muevan los insumos.',
    ],
  },
  {
    id: 's25', ch: 5, src: ['Parte 3', 'ejemplo'], title: 'La Espiga paso a paso',
    steps: [
      'Hagamos el DCF de La Espiga. Del Estado de Flujo de Efectivo del Módulo 4: el flujo de operación del Año 2 fue de 158,500 y la inversión en equipo, el CapEx, de 105,000.',
      'Flujo de caja libre base: 158,500 − 105,000 = 53,500. Supuestos: crece 6 % al año durante cinco años, WACC de 10 % y crecimiento perpetuo de 3 %, en línea con el crecimiento nominal de largo plazo de México.',
      'Proyectamos y descontamos año por año: los 56,710 del año uno valen hoy 51,555; los 71,595 del año cinco valen hoy 44,455. Los cinco suman 239,695.',
      'Valor terminal: 71,595 × 1.03 ÷ (0.10 − 0.03) = 1,053,470, que traído a hoy vale 654,122.',
      'Total: 893,817 pesos; el documento lo redondea a 893,900. Muy arriba de su valor en libros de 623,500. Y el valor terminal es el 73 % del total, dentro del 60 a 80 % típico.',
    ],
  },
  {
    id: 's26', ch: 5, src: ['Parte 3', 'gráfico 7'], title: 'Cómo impacta · El DCF en vivo',
    steps: [
      'El DCF en vivo: crecimiento, WACC y crecimiento perpetuo. Las pilas del río del tiempo se ajustan solas. Así está el caso base: 893,817.',
      'Si el WACC sube de 10 a 12 %, el valor cae a unos 692,000: más de 20 % menos con sólo dos puntos.',
      'Si en cambio el crecimiento perpetuo pasa de 3 a 4 %, el valor sube a unos 1,010,000. Por eso el WACC y g son los supuestos más sensibles y más discutidos.',
      'Regresamos al caso base. Una regla: el WACC siempre debe ser mayor que g; si no, la fórmula de Gordon deja de tener sentido. Muevan las palancas.',
    ],
  },
  {
    id: 's27', ch: 5, src: ['Parte 3', 'gráfico 7', 'escenarios'], title: 'Sensibilidad y escenarios',
    steps: [
      'La tabla de sensibilidad con las cifras de La Espiga: con un WACC de 8 a 12 % y una g de 2 a 4 %, el valor va de unos 642,000 a unos 1,520,000. Pequeños cambios, grandes diferencias.',
      'Por eso se trabaja con escenarios. Pesimista: la rivalidad erosiona los márgenes y el flujo crece 2 %. Base: 6 %. Optimista: la marca permite abrir sucursales y crece 10 %.',
      'Con los supuestos del documento, cambiando sólo el crecimiento, salen 754,169, 893,817 y 1,054,714. El documento anota cerca de 650,000 y de 1,180,000: esas cifras requieren supuestos adicionales; aquí usamos las calculadas.',
      'Un analista honesto comunica un rango, no un número, y reserva la compra para cuando incluso el escenario pesimista deje un margen razonable.',
    ],
  },
  {
    id: 's28', ch: 5, src: ['Parte 3'], title: '¿Cómo interpretarlo y usarlo?',
    steps: [
      'El valor DCF se compara siempre con el precio de mercado: si el valor es claramente mayor, la acción podría estar subvaluada; si es menor, sobrevaluada. Y nunca sin margen de seguridad.',
      'El DCF es una segunda opinión rigurosa que se cruza con tres verificaciones: los múltiplos; el negocio y su foso; y la macro de la Parte 1: ¿el WACC y g son coherentes con las tasas de hoy?',
      'Un detalle técnico: al descontar con el WACC se obtiene el valor de toda la empresa. El de las acciones es ese valor menos la deuda neta: en La Espiga, unos 797,300. El documento lo simplifica y aquí respetamos su ejemplo.',
    ],
  },
  {
    id: 'o14', ch: 5, opt: 'donde', src: ['Parte 3', '¿dónde encontrarlo?'], title: '¿Dónde encontrar valuaciones?',
    steps: [
      'No siempre se parte de cero: muchas plataformas publican un valor razonable, fair value, hecho con sus propios modelos, y los reportes de analistas de las casas de bolsa suelen anexar su DCF.',
      'Al leer un reporte revisa tres cosas: que diga sus supuestos de WACC y g; que el horizonte sea razonable, 5 años para negocios maduros y hasta 10 para negocios en crecimiento; y que reconozca los riesgos que podrían invalidarlo.',
    ],
  },

  // ---------------- 6 · ★ Valuación por múltiplos ----------------
  {
    id: 'o15', ch: 6, opt: 'multiplos', src: ['Parte 7'], title: 'Capítulo 6 · Valuación por múltiplos',
    steps: [
      'Capítulo seis, complementario: la valuación por múltiplos, o análisis de comparables.',
      'Ningún analista profesional usa un solo método. En lugar de proyectar flujos, aquí se pregunta: ¿cuánto están pagando hoy los inversionistas por empresas parecidas?',
    ],
  },
  {
    id: 'o16', ch: 6, opt: 'multiplos', src: ['Parte 7'], title: 'Tres múltiplos clásicos',
    steps: [
      'Precio entre utilidad, P/E: precio por acción entre utilidad por acción. Supongamos que La Espiga tuviera 10,000 acciones: su utilidad por acción sería de 14.35.',
      'Si el mercado pagara 89.38 por acción, lo que equivale al valor DCF entre las acciones, el P/E sería de 6.2 veces y el precio entre valor en libros, P/B, de 1.43: 43 % arriba de su valor contable de 62.35 por acción.',
      'Valor de empresa entre EBITDA. El valor de empresa suma al valor de las acciones la deuda neta de 96,500: 990,317. Con el EBITDA del Módulo 4, 275,000, da 3.6 veces. Al excluir intereses, impuestos, depreciación y amortización, compara mejor empresas con distinta deuda.',
    ],
  },
  {
    id: 'o17', ch: 6, opt: 'multiplos', src: ['Parte 7', 'gráfico 8'], title: 'Cómo impacta · Comparables',
    steps: [
      'Simulador de comparables: elijo el múltiplo de empresas parecidas y lo aplico a La Espiga para estimar su precio por acción.',
      'Con panaderías locales de tamaño parecido, ilustrativas, de P/E 7 y EV/EBITDA 3.5: entre unos 87 y 100 pesos por acción, alrededor del valor DCF de 89.38.',
      'Con los múltiplos de las grandes empresas de consumo básico del gráfico 8, P/E 20 y EV/EBITDA 12: entre 287 y 320 pesos. ¿Ganga? No: no son comparables. Tamaño, liquidez y marcas globales justifican otro múltiplo.',
      'Esa es la gran debilidad de los múltiplos: dependen de que existan comparables de verdad, y pueden arrastrar la sobrevaluación de todo un sector.',
    ],
  },
  {
    id: 'o18', ch: 6, opt: 'multiplos', src: ['Parte 7', 'gráfico 9'], title: 'PEG y CAPE',
    steps: [
      'El P/E no distingue a una empresa lenta de una que crece rápido. Peter Lynch, famoso por el Fondo Magellan de Fidelity, popularizó el PEG: el P/E entre el crecimiento esperado de las utilidades, en porcentaje.',
      'Cerca de 1, razonable; muy abajo de 1, posible ganga; muy arriba, pagas caro cada punto de crecimiento. Si las utilidades de La Espiga crecieran 6 % al año, ejemplo ilustrativo: 6.23 entre 6, un PEG de 1.04.',
      'Robert Shiller, de Yale, Premio Nobel de Economía 2013, popularizó el CAPE: el P/E con el promedio de diez años de utilidades ajustadas por inflación, para suavizar el ciclo.',
      'En el S&P 500 su promedio histórico ronda 17; llegó a cerca de 32 en 1929 y a 44 a finales de 1999, justo cuando Shiller publicaba su libro Exuberancia irracional. Un múltiplo sólo dice algo comparado con su historia y con sus pares.',
    ],
  },
  {
    id: 'o19', ch: 6, opt: 'multiplos', src: ['Parte 7', 'gráfico 8'], title: 'Múltiplos por sector y DCF vs. múltiplos',
    steps: [
      'Los múltiplos cambian por sector: en el gráfico 8, los servicios públicos cotizan a un P/E de 16 y la tecnología a 30. Más crecimiento esperado, más múltiplo; y eso conecta con las cinco fuerzas.',
      'Ventajas de los múltiplos: son rápidos, se basan en datos observables de hoy y permiten comparar docenas de empresas.',
      'Desventajas: necesitan comparables de verdad, pueden arrastrar una sobrevaluación general y no capturan lo particular de una empresa. Por eso se usan junto con el DCF, como verificación cruzada.',
    ],
  },

  // ---------------- 7 · La decisión ----------------
  {
    id: 's29', ch: 7, src: ['Parte 4'], title: 'Capítulo 7 · La decisión',
    steps: [
      'Capítulo siete: la decisión.',
      'Una tesis de inversión reúne todo lo anterior en un solo argumento para decidir si compramos, mantenemos o vendemos. Y se escribe, no sólo se piensa: idealmente en una o dos páginas.',
    ],
  },
  {
    id: 's30', ch: 7, src: ['Parte 4', 'gráfico 11'], title: 'Las seis preguntas de la tesis',
    steps: [
      '¿Qué hace la empresa? Su modelo de negocio en palabras simples. ¿Cuáles son sus fortalezas? Su foso, a la luz de su industria y de su administración.',
      '¿Cuáles son sus riesgos? Competitivos, operativos, macroeconómicos o de gobierno. ¿Cuáles son sus métricas? Sus razones frente a sus competidores, con la métrica de su industria.',
      '¿Está cara, barata o razonable? El DCF y los múltiplos. Y la sexta: tu tesis y recomendación, argumentada con el margen de seguridad.',
    ],
  },
  {
    id: 's31', ch: 7, src: ['Parte 4', 'tesis de La Espiga'], title: 'La tesis de La Espiga',
    steps: [
      'Llenamos el expediente. Qué hace: panadería artesanal con clientes recurrentes y contratos con cafeterías. Fortalezas: costos de transición, marca y recetas; ROIC de 18.3 % con deuda moderada.',
      'Riesgos: industria con rivalidad alta y barreras bajas; sensibilidad a los insumos agrícolas y a un ciclo de alza de tasas. Métricas: razón circulante 2.96, deuda a capital 0.59, ROE 23 % y ROIC 18.3 %.',
      '¿Cara o barata? DCF de 893,817 en el caso base, en un rango de 754,000 a 1,055,000, contra un valor en libros de 623,500. Decisión: comprar o mantener, sólo si el precio deja margen de seguridad y el gobierno corporativo no muestra señales de alerta.',
    ],
  },
  {
    id: 's32', ch: 7, src: ['Parte 4', 'margen de seguridad'], title: 'Cómo impacta · ¿Compro, mantengo o vendo?',
    steps: [
      'El simulador final. Valor por acción de La Espiga: pesimista 75.42, base 89.38 y optimista 105.47. Regla escrita: comprar sólo si el precio deja el margen exigido frente al caso base y no supera el pesimista.',
      'Precio de 70 pesos por acción, como los 700,000 del ejemplo: margen de 21.7 % frente al caso base, más que el 20 % exigido. Comprar.',
      'El precio sube a 80: el margen baja a 10.5 %. No compramos más; si ya la tenemos, mantenemos.',
      'Regresa a 70, pero aparece una señal de alerta de gobierno: exigimos 15 puntos más de margen, 35 %. Ya no alcanza: mantener o esperar.',
      'Y si el precio llega a 100, arriba del valor base, el margen desapareció: vender. Muevan el precio y el margen; la decisión cambia sola porque la regla se escribió antes.',
    ],
  },

  // ---------------- 8 · Cierre ----------------
  {
    id: 's33', ch: 8, src: ['Conclusión'], title: 'La caja de herramientas del analista',
    steps: [
      'La caja de herramientas completa: entender el negocio y su foso, las cinco fuerzas, las razones financieras, el gobierno corporativo, el DCF, los múltiplos y la tesis.',
      'Ninguna sustituye a las demás: un gran negocio con mala administración sigue siendo riesgoso, y un DCF impecable sobre una industria poco rentable descansa en supuestos irreales.',
      'El premio: un ROIC muy por encima del costo de capital durante una década, gracias a un foso real y una administración honesta, multiplica el valor de una inversión. Es el interés compuesto del Módulo 2, aplicado a una empresa.',
    ],
  },
  {
    id: 's34', ch: 8, src: ['Anexo de fórmulas'], title: 'Las fórmulas de hoy',
    steps: [
      'Todas las fórmulas de hoy con el resultado de La Espiga: liquidez, endeudamiento, eficiencia y rentabilidad.',
      'Y las de valuación: valor terminal de Gordon, margen de seguridad, CAPM, P/E, EV/EBITDA, P/B y PEG. Todo con una calculadora y tres estados financieros.',
    ],
  },
  {
    id: 's35', ch: 8, src: ['Conclusión', 'referencias'], title: 'Lo que sigue',
    steps: [
      'Ya sabemos qué comprar y por qué. Falta la última pieza del Módulo 5: el análisis técnico, que responde cuándo.',
      'Estas son las fuentes del documento de hoy, en formato APA.',
    ],
  },
  {
    id: 's36', ch: 8, src: ['cierre'], title: 'Fin',
    steps: [
      'Fin de la Parte 2. Convertimos información pública y verificable en una decisión de inversión razonada. Nos vemos en el análisis técnico.',
    ],
  },
];

export const MENU = ['s01', 's03', 's04', 's05', 's06', 's08', 's10', 'o03', 's12', 's14', 's17', 's19', 'o08', 's21', 's22', 's25', 's26', 's27', 'o15', 'o16', 's29', 's31', 's32', 's33', 's34'];
export const SKIP = {};
export const DOM_NODES = [];
export const DYN_SETS = {};

// ---------------- Estudio: glosario por escena y preguntas de repaso ----------------
export const STUDY = {
  s02: { terms: [['Análisis fundamental', 'Estima el valor real de una empresa a partir de su negocio, sus números, su industria y su administración.'], ['Top-down / bottom-up', 'De la economía a la empresa / de la empresa al entorno.']] },
  s04: { terms: [['SPIVA', 'Estudio de S&P Dow Jones Indices que compara fondos activos contra su índice de referencia (se ve en el Módulo 6).']] },
  s06: { terms: [['Valor intrínseco', 'Lo que vale un negocio por los flujos que generará en el futuro.'], ['Mr. Market', 'Metáfora de Graham: el mercado ofrece precios según su ánimo del día.'], ['Margen de seguridad', '(Valor intrínseco − precio) ÷ valor intrínseco.']], qa: [['Valor 893,817 y precio 700,000: ¿margen de seguridad?', '(893,817 − 700,000) ÷ 893,817 = 21.7 %.']] },
  s08: { terms: [['Modelo de negocio', 'Cómo una empresa crea, entrega y captura valor.'], ['Utilidad de operación (EBIT)', 'Ventas − costo de ventas − gastos de operación.']], qa: [['¿Cuántos centavos de cada peso vendido le quedan a La Espiga como utilidad de operación?', '230,000 ÷ 1,200,000 ≈ 19 centavos.']] },
  o01: { terms: [['Business Model Canvas', 'Nueve bloques: clientes, propuesta de valor, canales, relación, ingresos, recursos, actividades, socios y costos (Osterwalder y Pigneur, 2010).']] },
  s10: { terms: [['Moat (foso económico)', 'Ventaja competitiva sostenible que protege la rentabilidad de largo plazo.'], ['Cinco fuentes (Morningstar)', 'Efecto de red, costos de transición, activos intangibles, ventajas de costos y escala eficiente.']] },
  s11: { terms: [['ROIC', 'NOPAT ÷ capital invertido.'], ['WACC', 'Costo promedio ponderado de capital: lo que cuesta financiar a la empresa.']] },
  o02: { terms: [['10-K', 'Reporte anual que las empresas de EE. UU. presentan ante la SEC (gratis en EDGAR).'], ['Reporte Anual (CNBV)', 'Documento anual que la CNBV exige a las emisoras de la BMV y la BIVA.']] },
  o04: { terms: [['Cinco fuerzas', 'Rivalidad, nuevos competidores, sustitutos, poder de proveedores y poder de clientes (Porter, 1979 y 2008).'], ['Barreras de entrada', 'Lo que dificulta que llegue un competidor nuevo: escala, capital, regulación.']] },
  s14: { terms: [['Razón circulante', 'Activo circulante ÷ pasivo circulante.'], ['Prueba ácida', '(Activo circulante − inventarios) ÷ pasivo circulante.']], qa: [['¿Por qué la prueba ácida quita los inventarios?', 'Porque son lo más difícil de convertir rápido en efectivo.']] },
  s15: { terms: [['Deuda a capital', 'Pasivo total ÷ capital contable.'], ['Cobertura de intereses', 'Utilidad de operación ÷ gastos financieros.']] },
  s16: { terms: [['Rotación de inventarios', 'Costo de ventas ÷ inventario promedio.'], ['Días de inventario', '365 ÷ rotación (La Espiga ≈ 69 días).']] },
  s17: { terms: [['ROE', 'Utilidad neta ÷ capital contable.'], ['NOPAT', 'Utilidad de operación × (1 − tasa de impuestos).'], ['Capital invertido', 'Deuda con costo + capital contable.']], qa: [['¿Por qué un ROE alto se revisa junto con la deuda?', 'Porque puede venir de mucho apalancamiento, que eleva el riesgo.']] },
  s19: { terms: [['DuPont', 'ROE = margen neto × rotación de activos × multiplicador de capital.'], ['Multiplicador de capital', 'Activo total ÷ capital contable (= 1 + deuda a capital).']] },
  o07: { terms: [['LTV (FIBRAS)', 'Loan to Value: deuda ÷ valor de los inmuebles.'], ['ICAP', 'Índice de capitalización de los bancos.'], ['NRR', 'Net Revenue Retention: ingresos recurrentes retenidos de clientes existentes.']] },
  o09: { terms: [['Gobierno corporativo', 'Reglas y prácticas con que se dirige y controla una empresa.'], ['Principios G20/OCDE', 'Estándar mundial de gobierno corporativo (1999, 2004, 2015, 2023).']] },
  o11: { terms: [['Partes relacionadas', 'Personas o empresas ligadas a la administración o a los principales accionistas.'], ['Acciones de doble clase', 'Series con distinto derecho de voto: más control que participación económica.'], ['Sarbanes-Oxley', 'Ley de EE. UU. de 2002 que endureció auditoría y responsabilidad de los ejecutivos.']] },
  o12: { terms: [['Proxy voting', 'Voto por delegación en las asambleas de accionistas.'], ['Activismo accionarial', 'Fondos que compran una posición para impulsar cambios.'], ['Cumple o explica', 'La empresa informa si sigue cada práctica o explica por qué no.']] },
  s22: { terms: [['DCF', 'Descuento de flujos de caja: valor = valor presente de los flujos futuros.'], ['Valor presente', 'Flujo futuro ÷ (1 + tasa)^años.']] },
  s23: { terms: [['Flujo de caja libre (FCF)', 'Flujo de operación − inversiones de capital (CapEx).'], ['g', 'Crecimiento perpetuo de largo plazo.']] },
  s24: { terms: [['Modelo de Gordon', 'Valor terminal = FCFn × (1 + g) ÷ (WACC − g).']] },
  o13: { terms: [['CAPM', 'Ke = Rf + β × (Rm − Rf) (Sharpe, 1964).'], ['Beta', 'Sensibilidad de la acción frente al mercado.'], ['Escudo fiscal', 'Los intereses reducen impuestos: costo de deuda × (1 − tasa).']], qa: [['Rf 8 %, β 0.65, prima 5 %: ¿Ke?', '8 + 0.65 × 5 = 11.25 %.']] },
  s25: { qa: [['Flujo de operación 158,500 y CapEx 105,000: ¿FCF?', '53,500.'], ['¿Qué porcentaje del valor de La Espiga es valor terminal?', '654,122 ÷ 893,817 ≈ 73 %.']] },
  s27: { terms: [['Análisis de sensibilidad', 'Cómo cambia el valor si cambian los supuestos (WACC, g).'], ['Escenarios', 'Pesimista, base y optimista según el negocio.']] },
  s28: { terms: [['Valor de empresa (EV)', 'Valor de las acciones + deuda neta.'], ['Deuda neta', 'Deuda con costo − efectivo (La Espiga: 255,000 − 158,500 = 96,500).']] },
  o16: { terms: [['P/E', 'Precio por acción ÷ utilidad por acción.'], ['EV/EBITDA', 'Valor de empresa ÷ EBITDA.'], ['P/B', 'Precio por acción ÷ valor en libros por acción.']], qa: [['Precio 89.38 y utilidad por acción 14.35: ¿P/E?', '6.2 veces.']] },
  o18: { terms: [['PEG', 'P/E ÷ crecimiento esperado de utilidades (%).'], ['CAPE (Shiller P/E)', 'Precio ÷ promedio de 10 años de utilidades ajustadas por inflación.']] },
  s30: { terms: [['Tesis de inversión', 'Documento breve que responde seis preguntas y termina en comprar, mantener o vender.']] },
};

export const REVIEW = [
  'Valor DCF del caso base: recalculado exactamente da 893,817 (suma de valores presentes 239,695 + valor presente del valor terminal 654,122; valor terminal 1,053,470). El documento usa 893,900 (239,700 + 654,200) por redondeos intermedios; la presentación muestra 893,817 y menciona que el documento redondea. El margen de seguridad a 700,000 (21.7 %), el precio por acción (89.38; el documento dice 89.39) y el P/B (1.43) no cambian.',
  'Tabla de flujos del documento: pequeñas diferencias de redondeo (año 3: 63,720 → 63,719; año 5: 71,596 → 71,595; valor presente del año 5: 44,458 → 44,455). La presentación usa los valores exactos.',
  'ESCENARIOS (error del documento): con sus propios supuestos (WACC 10 %, g 3 %, cinco años, sólo cambia el crecimiento), el pesimista (2 %) da 754,169 y el optimista (10 %) 1,054,714, no ≈ 650,000 y ≈ 1,180,000. No hay un supuesto único que reproduzca ambas cifras (con g = 1.5 % el pesimista daría ≈ 652,000; con g = 4 % el optimista ≈ 1,195,000). La presentación usa los calculados y lo explica en clase (escena «Sensibilidad y escenarios»).',
  'La tabla de sensibilidad (gráfico 7) sí coincide: WACC 8-12 % × g 2-4 % → de 642,000 a 1,520,000 (en miles: g 2 %: 1,081 · 924 · 806 · 715 · 642; g 3 %: 1,257 · 1,045 · 894 · 780 · 692; g 4 %: 1,520 · 1,214 · 1,010 · 865 · 756).',
  'Simplificación del documento: descuenta flujos a la empresa con el WACC (valor de la empresa) y trata el resultado como valor de las acciones (P/B, precio por acción). En rigor, valor de las acciones = 893,817 − deuda neta 96,500 ≈ 797,300. La presentación respeta el ejemplo del documento y lo aclara en «¿Cómo interpretarlo y usarlo?».',
  'CAPM: el documento no da los insumos. La presentación propone insumos ilustrativos que reproducen su WACC de 10 %: Rf 8 %, β 0.65, prima 5 % → Ke 11.25 %; costo de la deuda 25,000 ÷ 255,000 = 9.80 % → 6.86 % después de impuestos; pesos contables 623,500 y 255,000 de 878,500 → WACC 9.98 %. En la práctica se usan pesos de mercado, el bono gubernamental de largo plazo del día y la beta del sector (Damodaran).',
  'Múltiplos de La Espiga (10,000 acciones hipotéticas del documento): utilidad por acción 14.35; precio 89.38 → P/E 6.2; EBITDA 275,000 (utilidad de operación 230,000 + depreciación 45,000, Módulo 4); deuda neta 96,500 → EV 990,317 → EV/EBITDA 3.6; PEG con crecimiento de 6 % ≈ 1.04. Los múltiplos de «panaderías locales comparables» (P/E 7, EV/EBITDA 3.5) son ilustrativos; los de sectores vienen del gráfico 8 del documento.',
  'El documento menciona como «ya estudiados en el Módulo 6» el estudio SPIVA, el índice de Sharpe y la beta por sector. Como el Módulo 6 viene después, la presentación dice «lo verás en el Módulo 6».',
  'Gráfico 5 del documento: pinta en ámbar la deuda a capital de 0.59 y el ROE de 23 %, aunque el texto dice que están dentro o por encima de los rangos saludables. El tablero de la presentación usa semáforos orientativos coherentes con el texto: razón circulante ≥ 1.5 verde; prueba ácida ≥ 1.0 verde (referencia habitual); deuda a capital ≤ 1.5 verde; cobertura ≥ 5 holgada, 3-5 justa, 1.5-3 vigilancia, < 1.5 peligro (los mismos de la Parte 1); rotación ≥ 3 verde; ROE ≥ 10 % verde; ROIC contra el WACC de 10 %.',
  'OCDE: el documento dice 1999, 2004 y 2023; se agregó la revisión de 2015 (primera como Principios G20/OCDE). Los «cinco pilares» son un marco de análisis basado en los Principios; la OCDE organiza sus capítulos de otra forma (marco, derechos de accionistas, inversionistas institucionales, revelación, consejo y, desde 2023, sostenibilidad).',
  'Buffett, carta de 2008: la frase «el precio es lo que pagas; el valor es lo que obtienes» la atribuye a Benjamin Graham.',
  'Porter (2008), datos de 1992 a 2006: rentabilidad promedio (ROIC) de bebidas gaseosas y de software empaquetado ≈ 37.6 % contra ≈ 5.9 % de las aerolíneas, unas 6.4 veces. El documento dice «casi seis veces»; la presentación dice «unas seis veces» (≈ 6×).',
  'CAPE (gráfico 9, ilustrativo): promedio histórico ≈ 17; septiembre de 1929 ≈ 32; diciembre de 1999 ≈ 44; fines de 2021 ≈ 38 (datos públicos de Shiller, redondeados).',
  'Simuladores con supuestos explícitos: cascada (la harina e insumos son 60 % del costo de ventas; los gastos de operación son fijos); foso (el ROIC converge al WACC más rápido entre menos fuentes de ventaja; ilustrativo); tablero de salud (el préstamo nuevo se queda en caja a la tasa elegida, el inventario se compra a crédito, impuestos de 30 %); cinco fuerzas, tarjeta de gobierno y comparables (ilustrativos); decisión (comprar si el precio ≤ mínimo entre valor base × (1 − margen exigido) y el valor pesimista; mantener hasta el valor base; vender arriba del valor base; una señal de alerta de gobierno suma 15 puntos al margen exigido).',
  'Temas complementarios apagados por defecto (canvas, dónde investigar, Porter, métricas por sector, gobierno corporativo, CAPM, valuaciones publicadas y múltiplos): se prenden en el selector del inicio o en el Índice; la elección se guarda en el navegador.',
  'Dinámica de la clase: pendiente de que el autor la defina. El cuadrito de participaciones (R ruleta, M marcador, T temporizador; $15 por participación) ya está disponible.',
];

export const REFERENCES = [
  'Buffett, W. (2008). Carta a los accionistas de Berkshire Hathaway Inc. [carta del ejercicio 2008, publicada en febrero de 2009]. Berkshire Hathaway Inc.',
  'Buffett, W. (varios años). Cartas a los accionistas de Berkshire Hathaway Inc. Berkshire Hathaway Inc.',
  'BBVA México. (s.f.). ¿Cómo las razones financieras optimizan la gestión empresarial?',
  'Cofide. (s.f.). Razones financieras: qué son y cómo mejoran tu contabilidad.',
  'Comisión Nacional Bancaria y de Valores. (s.f.). Reporte anual [requisitos de divulgación para emisoras].',
  'Consejo Coordinador Empresarial. (s.f.). Código de principios y mejores prácticas de gobierno corporativo.',
  'Damodaran, A. (s.f.-a). Discounted cash flow valuation [notas de clase]. NYU Stern School of Business.',
  'Damodaran, A. (s.f.-b). Value/EBITDA multiples [notas de clase]. NYU Stern School of Business.',
  'Graham, B. (2003). El inversor inteligente (ed. revisada; original de 1949). HarperCollins.',
  'Instituto Escadia. (s.f.). ¿Qué nos dicen las razones financieras?',
  'Lynch, P., y Rothchild, J. (1989). One up on Wall Street. Simon & Schuster.',
  'Morningstar. (s.f.). Economic moat rating methodology.',
  'Nacional Financiera. (2004). Liquidez, endeudamiento y rentabilidad.',
  'Organización para la Cooperación y el Desarrollo Económicos. (2023). G20/OECD Principles of Corporate Governance 2023.',
  'Osterwalder, A., y Pigneur, Y. (2010). Business model generation. John Wiley & Sons.',
  'Plutus Education. (2025). OECD principles of corporate governance: Framework & guidelines.',
  'Porter, M. E. (1979). How competitive forces shape strategy. Harvard Business Review, 57(2), 137-145.',
  'Porter, M. E. (2008). The five competitive forces that shape strategy. Harvard Business Review, 86(1), 78-93.',
  'Sharpe, W. F. (1964). Capital asset prices: A theory of market equilibrium under conditions of risk. The Journal of Finance, 19(3), 425-442.',
  'Shiller, R. J. (s.f.). Online data. Yale University.',
  'U.S. Congress. (2002). Sarbanes-Oxley Act of 2002. Public Law 107-204.',
  'U.S. Securities and Exchange Commission. (s.f.). EDGAR: Company filings.',
  'Wall Street Prep. (s.f.). Shiller PE (CAPE ratio): Formula + calculator.',
];
