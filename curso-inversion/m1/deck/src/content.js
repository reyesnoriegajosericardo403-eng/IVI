// Guion único (fuente de verdad). steps[0] = al llegar; steps[i] = clic i.
// src = láminas del PDF original que cubre la escena (para la tabla de correspondencia).
// ch = capítulo: 0 portada/mapa · 1 Introducción · 2 Historia y datos · 3 Inicio de temas · 4 Apertura GBM · 5 cierre
export const CHAPTERS = [
  { key: 'mapa', name: 'Mapa del viaje', color: '#0A2B42' },
  { key: 'intro', name: 'Introducción', color: '#0A2B42' },
  { key: 'historia', name: 'Historia y datos', color: '#8E3F3F' },
  { key: 'temas', name: 'Inicio de temas', color: '#3889B6' },
  { key: 'gbm', name: 'Apertura de cuenta en GBM', color: '#3A3833' },
  { key: 'cierre', name: 'Cierre', color: '#0A2B42' },
];

export const SLIDES = [
  {
    id: 's01', ch: 0, src: [1], title: 'Inversión en bolsa · Primera clase',
    steps: [
      'Bienvenida. Esta es la primera clase del curso de InValue: aprender a invertir en bolsa desde cero. No necesitas saber nada de finanzas; vamos paso a paso.',
      'Les presento a VALU: es nuestra mascota y nos va a acompañar en todo el curso. Cuando VALU señale algo, es porque ahí está la idea importante.',
    ],
  },
  {
    id: 'd01', ch: 0, src: [], title: 'Dinámica · Foto: mi gasto más culposo',
    steps: [
      'Antes de empezar, una dinámica para romper el hielo: «mi gasto más culposo». Todos suben al grupo de WhatsApp del curso la foto de un gasto gracioso, impulsivo, innecesario o del que se arrepientan… o uno del que no se arrepientan.',
      'La ruleta elige a tres personas. Cada una cuenta en un minuto qué hay en su foto, por qué hizo ese gasto y si se arrepiente o no. Sin juicios: a todos nos ha pasado.',
      'Cada foto es una decisión de dinero, y de eso trata este curso: decidir mejor qué hacer con lo que ganamos. En este primer módulo no hay recompensa por participar; el sistema empieza en la segunda clase.',
    ],
  },
  {
    id: 's02', ch: 0, src: [2, 3, 4, 5], title: 'Mapa de la clase',
    steps: [
      'Hoy la clase tiene cuatro partes. Primero, la introducción: de qué trata el curso y cómo funcionan las participaciones.',
      'Segundo: historia y datos. De dónde viene la palabra «bolsa» y cómo nacieron los mercados.',
      'Tercero: inicio de temas. Cómo llega una empresa a la bolsa, dónde se compran las acciones y cómo protegerte de estafas.',
      'Y cuarto: abrir tu cuenta en GBM, para que salgas de esta clase listo para empezar.',
    ],
  },
  {
    id: 's03', ch: 1, src: [6], title: 'Introducción',
    steps: ['Empezamos con la introducción.'],
  },
  {
    id: 's04', ch: 1, src: [7], title: '¿Qué vamos a aprender a lo largo del curso?',
    steps: [
      'Pregunta clave: ¿qué vamos a aprender a lo largo del curso?',
      'Son siete módulos, de abajo hacia arriba como una escalera: M1 Introducción al mercado de valores, M2 Plataforma y conceptos fundamentales, M3 Instrumentos de inversión, M4 Finanzas para inversores, M5 Análisis de inversiones, M6 Portafolio de inversión y M7 Uso de IA para invertir.',
      'Hoy estamos en el primer escalón: M1. Cada módulo se apoya en el anterior; por eso no conviene saltarse ninguno. Arriba del todo, usaremos inteligencia artificial para invertir.',
    ],
  },
  {
    id: 's05', ch: 1, src: [8], title: 'Participaciones por dinero',
    steps: [
      'Una dinámica del curso: participar en clase vale dinero. Participación por dinero: VALU por pesos.',
      'Las participaciones comienzan en la segunda clase.',
      'Los montos varían por clase: van de 10 hasta 30 pesos. En pantalla dejé un espacio por clase para que anotes las reglas de cada una.',
      'Ojo: también hay participaciones negativas. Si la respuesta no aporta o rompe las reglas, se resta. Igual que en la bolsa: hay ganancias y también pérdidas.',
    ],
  },
  {
    id: 's06', ch: 2, src: [9], title: 'Historia y datos',
    steps: ['Segunda parte: historia y datos. Para entender la bolsa de hoy, hay que saber de dónde viene.'],
  },
  {
    id: 's07', ch: 2, src: [10], title: '¿Qué tiene que ver una bolsa con el dinero?',
    steps: [
      'Pregunta para el grupo: ¿qué tiene que ver una «bolsa» con el dinero? Den sus ideas en el chat. Si quieres, inicia el temporizador de participación.',
      'Pista: este escudo. Fíjense en lo que tiene dibujado: tres bolsas de dinero. Ahí está la respuesta.',
    ],
  },
  {
    id: 's08', ch: 2, src: [11], title: 'Familia Van der Burse',
    steps: [
      'La historia empieza en el siglo XIII, en Flandes, con una familia: los Van der Burse.',
      'Vivían en Brujas, en lo que hoy es Bélgica. Brujas era una de las plazas comerciales más importantes de Europa: llegaban mercaderes venecianos, genoveses y florentinos.',
      'No había un lugar oficial para hacer tratos, así que los comerciantes se reunían en la hospedería de esta familia, un edificio conocido como Ter Beurse. Sobre la puerta tenía su escudo… con tres bolsas de dinero.',
    ],
  },
  {
    id: 's09', ch: 2, src: [12], title: 'De Burse a Bolsa',
    steps: [
      'La casa era tan popular para hacer negocios que gente de toda Europa iba ahí a cerrar sus tratos.',
      'El apellido Burse y el escudo con bolsas se mezclaron: los franceses lo dijeron «Bourse».',
      'Y en español quedó «Bolsa». El nombre se quedó como referencia para el sitio donde se hacían negocios en Europa.',
      'Por eso hasta hoy decimos «vamos a la bolsa»: originalmente era «vamos a la casa de los Burse».',
    ],
  },
  {
    id: 's10', ch: 2, src: [13], title: 'VOC · El viaje',
    steps: [
      'Ahora, la empresa que le dio origen a la bolsa moderna: la VOC, Vereenigde Oostindische Compagnie, la Compañía Neerlandesa de las Indias Orientales, fundada el 20 de marzo de 1602.',
      'Su negocio: salir de Europa en barco hacia las islas asiáticas por especias: pimienta, clavo, nuez moscada y canela. En la lámina original lo marcamos como tres meses de viaje. Allá cargaban costales y barriles de especias en el puerto.',
      'Y regresar a Europa con el barco cargado, a venderlas muy caras en Ámsterdam: en Europa las especias valían como oro. Ese dinero se repartía entre los que participaban en el viaje.',
      'El problema: todo esto costaba muchísimo. Puertos que construir y defender, flotas enteras de barcos, guerras con otras potencias, piratas, expediciones… y también colonización y masacres, como la de Banda en 1621.',
      'Y la tripulación quería su paga: sin dinero por adelantado, nadie se subía al barco. Necesitaban dinero antes de zarpar: necesitaban liquidez.',
    ],
  },
  {
    id: 's11', ch: 2, src: [13], title: 'VOC · La idea: acciones',
    steps: [
      'La solución fue genial: pedirle dinero a cualquier ciudadano. Miren: un comerciante de la época le entrega su oro a la VOC…',
      '…firman un contrato que deja el trato por escrito: eso es un título valor. Firma el inversionista, firma la VOC y se sella.',
      '…y la VOC le entrega su título de propiedad: un papel que dice que una parte de la compañía le pertenece. Eso es una acción: un pedazo de la empresa.',
      'En agosto de 1602 hicieron la primera oferta pública de acciones de la historia: 1,143 inversionistas aportaron 6.4 millones de florines.',
      '¿Y los marineros enojados de hace rato? Con ese dinero la VOC pudo pagar barcos, puertos y tripulaciones antes de zarpar. Ahora sí: todos con su paga, y la flota en marcha.',
      'Primera forma de ganar: dividendos. Cuando el viaje salía bien, la ganancia se repartía entre los socios según cuántos pedazos tenían.',
      'Segunda forma: plusvalía. Si la empresa pasa de valer 100 millones a valer 500, tu pedazo es el mismo porcentaje… pero vale mucho más. Los pedazos se hacen más grandes.',
    ],
  },
  {
    id: 's12', ch: 2, src: [14], title: 'Primera bolsa',
    steps: [
      'Todo esto fue para financiar los viajes de la compañía. Y por la gran demanda y la necesidad de controlar la compraventa de estos títulos, se tuvo que crear la primera institución que regulara toda esta actividad.',
      '1531, Bolsa de Amberes: el primer edificio construido para un mercado financiero.',
      '1602, Bolsa de Ámsterdam: la primera bolsa de VALORES del mundo, creada para dar liquidez a los títulos de la VOC.',
      '1771, Bolsa de Viena: creada para regular fondos públicos y estatales. En 1818 cotizó su primera acción, y Beethoven compró ocho de esas acciones.',
      '1790, Bolsa de Filadelfia: la pionera en el continente americano, dos años antes que la de Nueva York.',
    ],
  },
  {
    id: 's13', ch: 2, src: [15], title: 'Mercados globales: el pánico, el sicomoro y el pacto',
    steps: [
      'Saltamos a Nueva York. Esta historia tiene tres personajes: un pánico, un árbol y un pacto.',
      'El pánico: en 1792 hubo especulación desmedida con bonos y acciones del Banco de los Estados Unidos. Especuladores como William Duer pidieron prestado para acaparar el mercado, y en marzo vino el crac.',
      'El árbol y el pacto: el 17 de mayo de 1792, 24 corredores firmaron el Acuerdo de Buttonwood frente al 68 de Wall Street, bajo un sicomoro.',
      'Las dos reglas: uno, comerciar solo entre ellos, sacando a los intermediarios sin licencia. Dos, una comisión mínima fija de 0.25 por ciento.',
      'De ahí viene el «asiento»: en 1793 se mudaron al Tontine Coffee House, y en 1817 formalizaron la bolsa; pujaban a viva voz desde asientos fijos. Tener un asiento era ser miembro.',
    ],
  },
  {
    id: 's14', ch: 2, src: [16], title: 'La Bolsa Mexicana: de la calle Plateros a Paseo de la Reforma',
    steps: [
      'Y México. En 1894 Manuel Algara y Camilo Arriaga fundan la Bolsa Nacional en la calle de Plateros número 9, hoy Madero. En 1895 se fusiona con la Bolsa de México de Francisco A. Llerena.',
      '1933: la Ley Reglamentaria de Bolsas; la bolsa queda supervisada por la Comisión Nacional de Valores.',
      '1975: la Ley del Mercado de Valores une a las bolsas de Monterrey y Guadalajara en una sola: la Bolsa Mexicana de Valores.',
      '1990: se inaugura el Centro Bursátil en Paseo de la Reforma 255, con pantallas electrónicas que van sustituyendo los gritos de viva voz.',
      '2005: las Siefores, que administran el ahorro para el retiro, entran al mercado. Y en 2008 la propia BMV sale a bolsa: su IPO la compran más de 13,700 inversionistas locales.',
    ],
  },
  {
    id: 's15', ch: 3, src: [17], title: 'Inicio de temas',
    steps: ['Tercera parte: inicio de temas. Ya sabemos de dónde viene la bolsa; ahora, cómo funciona hoy.'],
  },
  {
    id: 's16', ch: 3, src: [18], title: '¿Cómo llega una empresa a la bolsa?',
    steps: [
      '¿Cómo llega una empresa a la bolsa? Vamos con un ejemplo: VALU pone un puesto de tacos.',
      'Le va tan bien que abre taquerías en Puebla y en la Ciudad de México.',
      'Y luego por todo el país: VALU tacos ya es una cadena nacional.',
      'Para crecer más necesita dinero. Puede pedir un crédito y pagar intereses cada mes… o hacerse empresa pública: salir a bolsa. Así consigue dinero sin endeudarse, porque en lugar de deuda, suma socios.',
      'Pero primero tiene que prepararse: un banco de inversión que coloque las acciones, auditorías de sus estados financieros y asesores legales.',
      'Después, autorización: la Comisión Nacional Bancaria y de Valores y la Bolsa Mexicana de Valores revisan y aprueban.',
      'Y llega el gran día: la IPO, la Oferta Pública Inicial. Se fija un precio inicial, un símbolo, una fecha y una hora.',
      'Ahora VALU tacos es de miles de socios: cualquiera puede comprar un pedazo. Los datos de VALU tacos son un ejemplo para aprender, no una empresa real.',
      'Y se cierra el círculo: con el dinero de sus socios, VALU tacos abre taquerías por todo el país. Cada pin rojo es una sucursal nueva… y cada socio es dueño de un pedacito de todas.',
    ],
  },
  {
    id: 's17', ch: 3, src: [19], title: '¿Dónde compro las acciones?',
    steps: [
      'Y… ¿dónde compro las acciones de las empresas que están en la bolsa?',
      'Tú no puedes entrar directo a la bolsa. Necesitas una casa de bolsa: un intermediario. En este curso usaremos GBM, una empresa regulada por la CNBV y la SHCP.',
      'La casa de bolsa lleva tu orden a la bolsa. En México hay dos: la BMV y la BIVA.',
      'Y dentro de la BMV está el SIC, el Sistema Internacional de Cotizaciones: ahí compras acciones extranjeras, como Apple o Amazon, en pesos y sin abrir cuenta en otro país.',
      'El recorrido completo de una orden: tú → casa de bolsa → bolsa → se liquida y se resguarda en Indeval → aparece en tu portafolio. La casa de bolsa cobra una comisión.',
    ],
  },
  {
    id: 's18', ch: 3, src: [20], title: '¿Cómo sé que una casa de bolsa es segura?',
    steps: [
      '¿Cómo sé que una casa de bolsa es segura? Cuatro revisiones.',
      'Opiniones: consulta reseñas y experiencias de otros usuarios. Página oficial: que tenga sitio web y datos de contacto reales.',
      'Regulada: que esté registrada en la CNBV o la autoridad de su país. Transparente: que explique claramente comisiones y riesgos.',
      'Cómo verificarlo tú mismo: busca en internet «CNBV casas de bolsa autorizadas», da clic en Portafolio de Información, que es página de gobierno, selecciona Casa de bolsa y descarga la información del último periodo.',
    ],
  },
  {
    id: 'd02', ch: 3, src: [], title: 'Dinámica · ¿Dónde puedo invertir legalmente?',
    steps: [
      'Dinámica en vivo: ¿dónde puedo invertir legalmente? Comparto pantalla y lo buscamos juntos en los sitios oficiales de la CNBV y de la Secretaría de Hacienda, la SHCP.',
      'Si la casa de bolsa no aparece en la lista oficial de entidades autorizadas, no le confíen su dinero. Guarden ese enlace para consultarlo cada vez que alguien les ofrezca invertir.',
    ],
  },
  {
    id: 's19', ch: 3, src: [21], title: '¿Cómo identifico una estafa?',
    steps: [
      '¿Cómo identifico una estafa? Una estafa se construye como pirámide, capa por capa.',
      'La base: falta de transparencia. Te invitan a un modelo de negocio confuso o que no se entiende.',
      'Antes de la siguiente capa, una pregunta para el grupo: ¿cuánto es una ganancia alta? ¿Diez por ciento al año? ¿Treinta? ¿Diez por ciento al mes? Escuchemos dos o tres respuestas.',
      'Luego: te prometen ganancias o rendimientos muy altos, y se presentan con ganancias «garantizadas». ¿Altas comparadas con qué? Con la tasa de referencia: CETES, que hoy paga alrededor de seis por ciento al año. Si te prometen mucho más que CETES, y además «garantizado», sospecha.',
      'Después: no están regulados. No aparecen en registros oficiales como la CNBV ni tienen permisos claros.',
      'Y en la punta, el anzuelo: el enfoque es reclutar o atraer dinero nuevo. Te presionan a invitar gente (piramidal) o pagan a los primeros con el dinero de los nuevos (Ponzi).',
      'Por eso se caen: en cuanto deja de entrar dinero nuevo, la pirámide se derrumba y los últimos en entrar lo pierden todo.',
    ],
  },
  {
    id: 's20', ch: 3, src: [22], title: 'También se ve así',
    steps: [
      'Y también se ve así: comentarios en Instagram, Twitter, YouTube, Facebook… Los nombres que ven aquí son inventados, pero el patrón es real.',
      'Las señales rojas: ganancias enormes en muy poco tiempo, «sin riesgo», «100% garantizado», «no necesitas experiencia» y «escríbele por WhatsApp».',
      'Regla de oro de VALU: ninguna casa de bolsa o banco regulado opera así. Si te prometen ganancia garantizada, es estafa.',
    ],
  },
  {
    id: 's21', ch: 4, src: [23], title: 'Apertura de cuenta de GBM',
    steps: ['Cuarta parte: manos a la obra. Vamos a abrir la cuenta en GBM.'],
  },
  {
    id: 's22', ch: 4, src: [24, 25, 26], title: 'Abre tu cuenta de GBM',
    steps: [
      'Son tres pasos y se hace 100% en línea.',
      'Uno: descarga la app de GBM en tu tienda de aplicaciones. O, si prefieres, abre en tu navegador la página de GBM.',
      'Dos: selecciona «Abrir tu cuenta». Accede con un correo electrónico, confírmalo y elige una contraseña segura.',
      'Tres: completa los tres campos de información. Datos personales: nombre, sexo, número, CURP, fecha de nacimiento y RFC. Domicilio. Y confirmación: se genera tu contrato y confirmas términos y condiciones. Ten a la mano tu INE: la app valida tu identidad.',
    ],
  },
  {
    id: 'd03', ch: 4, src: [], title: 'Dinámica · Apertura en vivo de una cuenta',
    steps: [
      'Ahora lo hacemos en vivo: comparto pantalla y recorremos la apertura de una cuenta en GBM paso a paso, de preferencia con una cuenta de prueba.',
      'Fíjense en tres cosas: identidad, seguridad y datos bancarios. No necesitan abrir su cuenta hoy; solo entender qué información van a tener que tener a la mano.',
    ],
  },
  {
    id: 's23', ch: 5, src: [27], title: '¿Qué veremos la siguiente clase?',
    steps: [
      '¿Qué veremos la siguiente clase?',
      'Conceptos clave: el vocabulario básico para entender la bolsa.',
      'Todas las herramientas: la plataforma por dentro.',
      'Y los diferentes tipos de activos financieros que puedes comprar.',
    ],
  },
  {
    id: 'd04', ch: 5, src: [], title: 'Dinámica · Así funcionan las participaciones',
    steps: [
      'Antes de despedirnos: así van a funcionar las participaciones. A partir de la segunda clase, las participaciones seleccionadas dan puntos y una recompensa en dinero; el valor de referencia es de quince pesos, salvo que esa clase indique otro monto.',
      'Este es el marcador: aquí se lleva la cuenta de cada quien. Lleguen a la siguiente clase listos para participar.',
    ],
  },
  {
    id: 's24', ch: 5, src: [28], title: 'Referencias · Fin',
    steps: [
      'Estas son las referencias de la clase, por si quieren profundizar.',
      'Fin de la primera clase. ¡Nos vemos en la siguiente, con VALU!',
    ],
  },
];

// Datos para el PDF de estudio (términos y preguntas por escena).
export const STUDY = {
  s04: { terms: [['Módulo', 'Cada bloque del curso; hoy es el M1: Introducción al mercado de valores.']] },
  s07: { qa: [['¿Por qué se llama «bolsa»?', 'Por la familia Van der Burse de Brujas y su escudo con tres bolsas de dinero.']] },
  s09: { terms: [['Bourse', 'Palabra francesa para bolsa de valores; viene del apellido Burse.']] },
  s10: { terms: [['VOC', 'Vereenigde Oostindische Compagnie: Compañía Neerlandesa de las Indias Orientales (1602).'], ['Liquidez', 'Tener dinero disponible cuando se necesita.']] },
  s11: { terms: [['Acción', 'Título que representa un pedazo de la propiedad de una empresa.'], ['Dividendo', 'Parte de las ganancias que la empresa reparte a sus socios.'], ['Plusvalía', 'Ganancia porque el precio de tu acción sube; se cobra al vender.']], qa: [['¿Cuántos inversionistas tuvo la primera oferta pública?', '1,143 inversionistas, con 6.4 millones de florines (agosto de 1602).']] },
  s12: { qa: [['¿Cuál fue la primera bolsa de valores del mundo?', 'La de Ámsterdam (1602), para comerciar las acciones de la VOC.']] },
  s13: { terms: [['Acuerdo de Buttonwood', 'Pacto de 24 corredores (17 de mayo de 1792) que dio origen a la Bolsa de Nueva York.'], ['Asiento', 'Membresía para operar en la bolsa; venía de los asientos fijos desde donde se pujaba.']] },
  s14: { qa: [['¿Desde cuándo existe la BMV con ese nombre?', 'Desde 1975, al unir las bolsas de Ciudad de México, Monterrey y Guadalajara.']] },
  s16: { terms: [['IPO / OPI', 'Oferta Pública Inicial: la primera vez que una empresa vende acciones al público.'], ['Empresa pública', 'Empresa cuyas acciones cualquiera puede comprar en la bolsa.']] },
  s17: { terms: [['Casa de bolsa', 'Intermediario autorizado que lleva tus órdenes a la bolsa.'], ['BMV / BIVA', 'Las dos bolsas de valores de México.'], ['SIC', 'Sistema Internacional de Cotizaciones: acciones extranjeras en pesos dentro de la BMV.'], ['Indeval', 'Depósito central donde se liquidan y resguardan los valores.']] },
  s18: { terms: [['CNBV', 'Comisión Nacional Bancaria y de Valores: autoriza y supervisa a las casas de bolsa.']] },
  s19: { terms: [['Esquema Ponzi', 'Fraude que paga a los primeros con el dinero de los nuevos; colapsa cuando deja de entrar dinero.']] },
  s22: { qa: [['¿Qué necesito para abrir mi cuenta?', 'Correo, contraseña segura, datos personales (CURP, RFC), domicilio e identificación oficial.']] },
};

// Datos que el modelo redactó, ajustó o que conviene confirmar antes de exponer.
export const REVIEW = [
  'Bolsa de Filadelfia: la lámina original decía 1771; se usa 1790 como indica el documento de investigación.',
  'Familia Van der Burse: la lámina original decía «1285–1473» y una nota «siglo XVIII»; se usa «siglo XIII» y, en notas, los registros 1257–1457 del documento (Ehrenberg vía Fornero, 2016).',
  '«3 meses» de viaje a Asia viene de la lámina original; históricamente un viaje de la VOC a Batavia solía tardar bastante más (varios meses). Confírmalo o cámbialo por «meses de viaje».',
  'Certificado de acción: la lámina decía «acción con valor de 20 libras»; las acciones de la VOC se suscribían en florines. Se conserva el texto original en el certificado editable; revisa la moneda.',
  'Beethoven: el documento dice que compró ocho acciones del Banco Nacional de Austria en 1819 (primera acción en 1818).',
  'VALU tacos, su precio inicial ($20.00 MXN), símbolo VALU, fecha y hora de la IPO son un ejemplo ilustrativo.',
  'Montos de participaciones ($10 a $30) y las notas por clase: el original dejó «[Agregar notas]»; quedaron como campos editables.',
  'Alturas de las pilas de monedas por clase: decorativas, no representan montos.',
  'Recorrido de una orden (Indeval, comisión) y el SIC ~40% del volumen: tomados del documento de investigación.',
  'Cuentas de redes sociales de la lámina 22: reemplazadas por nombres ficticios.',
  'Pasos de apertura en GBM: tomados de la lámina; la app de GBM cambia con frecuencia, verifica las pantallas actuales antes de la clase.',
  'Tasa de CETES en «¿Cómo identifico una estafa?»: CETES a 28 días ≈ 6.2 % anual en la primera subasta de diciembre de 2026; la cifra en pantalla es editable: actualízala con la subasta más reciente antes de la clase.',
  'Dinámicas del M1 (guía del instructor): sin recompensa económica en este módulo; el sistema de participaciones ($15 de referencia) se explica al cierre. La apertura en vivo va en el capítulo de GBM (la guía la pone «tras el icebreaker»).',
  'Especias del viaje de la VOC: pimienta, clavo, nuez moscada y canela; la canela venía sobre todo de Ceilán (hoy Sri Lanka), no de las islas Banda.',
  'Mapa final de VALU tacos: 50 ciudades ilustrativas para mostrar que la cadena creció por todo el país.',
];

export const REFERENCES = [
  'BBVA. (s.f.). ¿Qué es y cómo funciona la inversión en dividendos de acciones?',
  'Bolsa Mexicana de Valores. (s.f.). Acerca del Grupo BMV · Mercado global (SIC).',
  'Bourse at Antwerp. (s.f.). En Wikipedia.',
  'CNBV. (s.f.). Casas de bolsa · Portafolio de Información · Padrón de Entidades Supervisadas.',
  'CONDUSEF. (s.f.). Alertas de fraude financiero.',
  'Estrategias de Inversión. (s.f.). ¿Qué son las plusvalías en bolsa?',
  'Fornero, R. A. (2016). Cronología ilustrada de las finanzas. Parte I.',
  'GBM+. (s.f.). Abre tu cuenta.',
  'Grupo BMV. (2024, 2025). Historia · La BMV va por los inversionistas retail.',
  'Howe & Rusling. (s.f.). The birth of the U.S. stock market: from Buttonwood Tree to Wall Street.',
  'IForex México. (s.f.). ¿Qué es un broker y cómo funciona?',
  'New York Stock Exchange. (s.f.). History of NYSE.',
  'Philadelphia Stock Exchange · Buttonwood Agreement. (s.f.). En Wikipedia.',
  'Quantdemy. (s.f.). Historia de la bolsa de valores.',
  'Rankia. (s.f.). Sistema Internacional de Cotizaciones (SIC).',
  'Tipalti · Mural Pay. (s.f.). The IPO process: a step-by-step guide.',
  'UAEMEX · Universidad Intercontinental · URBE. (s.f.). Origen del término «Bolsa» · Conociendo la BMV.',
  'VOC Documental. (s.f.). Vereenigde Oostindische Compagnie: estructura y financiamiento.',
  'Wiener Börse. (s.f.). 250 años: la historia de la Bolsa de Viena.',
  'Wilde, R. (2023). Compañía Neerlandesa de las Indias Orientales. World History Encyclopedia.',
];
