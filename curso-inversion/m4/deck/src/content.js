// Guion único (fuente de verdad) del Módulo 4. steps[0] = al llegar; steps[i] = clic i.
// src = sección del documento «Módulo 4 · Finanzas para Inversores (ampliado)» o «dinámica» (guía del instructor).
// ch = capítulo: 0 apertura · 1 mis finanzas · 2 la película (ER) · 3 la foto (BG) · 4 la cámara de la caja (FE)
//      5 todo conectado · 6 tu turno (taquería) · 7 cierre
export const CHAPTERS = [
  { key: 'apertura', name: 'Apertura', color: '#0A2B42' },
  { key: 'yo', name: 'Mis finanzas como empresa', color: '#2E9E7A' },
  { key: 'pelicula', name: 'La película · Estado de Resultados', color: '#D9434F' },
  { key: 'foto', name: 'La foto · Balance General', color: '#1A84C4' },
  { key: 'caja', name: 'La cámara de la caja · Flujo de efectivo', color: '#20B486' },
  { key: 'todo', name: 'Todo está conectado', color: '#C9A227' },
  { key: 'turno', name: 'Tu turno · Taquería El Buen Sazón', color: '#EE7F35' },
  { key: 'cierre', name: 'Cierre', color: '#0A2B42' },
];

export const SLIDES = [
  // ---------------- 0 · Apertura ----------------
  {
    id: 's01', ch: 0, src: ['portada'], title: 'Finanzas para inversores',
    steps: [
      'Bienvenidos a la cuarta clase de InValue. Hoy vamos a aprender el idioma en el que hablan todas las empresas: sus estados financieros.',
      'Pero no lo vamos a ver como contabilidad: lo vamos a ver como una película. VALU se pone el mandil y nos lleva a una panadería.',
    ],
  },
  {
    id: 'd01', ch: 0, src: ['dinámica'], title: 'Dinámica · Mi peor error financiero',
    steps: [
      'Antes de empezar, una dinámica para romper el hielo: mi peor error financiero. La ruleta elige a cuatro personas; cada participación vale diez pesos.',
      'Dos preguntas: ¿cuál ha sido uno de tus peores errores financieros? Y ¿qué crees que te habría ayudado a evitarlo o a reducir su impacto?',
      'Guarden esas historias: al final de la clase verán que casi todos esos errores se entienden con las tres cámaras que vamos a conocer.',
    ],
  },
  {
    id: 's02', ch: 0, src: ['Introducción'], title: '¿Por qué un inversionista lee finanzas?',
    steps: [
      'Antes de decidir si una acción está cara o barata, que veremos en el Módulo 5, o de armar un portafolio, en el Módulo 6, necesitamos leer tres documentos.',
      'Toda empresa que cotiza en bolsa está obligada a publicarlos periódicamente: el Estado de Resultados, el Balance General y el Estado de Flujo de Efectivo.',
      'Para que se puedan comparar, se preparan con reglas: en México, las Normas de Información Financiera, NIF, del CINIF; en el mundo, las normas IFRS del IASB.',
    ],
  },
  {
    id: 's03', ch: 0, src: ['Introducción'], title: 'Conoce La Espiga',
    steps: [
      'Les presento a La Espiga, una panadería artesanal. Es ficticia, pero sus números son realistas y cuadran entre sí.',
      'Aquí trabajan los VALUs: unos hornean, otros venden en el mostrador, uno reparte en la camioneta y otro lleva las cuentas. Vamos a seguir dos años de su vida: el Año 1 y el Año 2.',
    ],
  },
  {
    id: 's04', ch: 0, src: ['Introducción', 2, 3, 4], title: 'Tres cámaras graban la panadería',
    steps: [
      'Para entender un negocio no basta una sola toma. Imaginen que tres cámaras graban la misma panadería.',
      'La primera es una película: el Estado de Resultados. Cuenta lo que pasó durante el año: cómo las ventas se convierten en utilidad.',
      'La segunda es una foto: el Balance General. Muestra, en una fecha, lo que la panadería tiene, lo que debe y lo que es de sus dueños.',
      'La tercera es la cámara de seguridad de la caja: el Flujo de Efectivo. Solo registra el dinero que de verdad entró y salió.',
    ],
  },
  {
    id: 's05', ch: 0, src: [1], title: 'El reparto: seis palabras clave',
    steps: [
      'Toda película tiene su reparto. El nuestro son seis palabras clave: capital contable, margen de utilidad, liquidez, análisis vertical y horizontal, EBITDA y capital de trabajo.',
      'No hay que memorizarlas ahora: cada una aparece en su escena, justo cuando la necesitamos.',
    ],
  },
  // ---------------- 1 · Mis finanzas como empresa ----------------
  {
    id: 's06', ch: 1, src: ['dinámica'], title: 'Tú también eres una empresa',
    steps: [
      'Capítulo uno: antes de ver la panadería, nos vemos a nosotros. La actividad principal de hoy es leer nuestras finanzas como si fuéramos una empresa.',
      'Si ya hicieron su presupuesto y su balance en la clase pasada, los revisamos rápido y los usamos. Si no, los hacemos aquí mismo, juntos.',
    ],
  },
  {
    id: 's07', ch: 1, src: ['dinámica', 2], title: 'Tu semana es una película',
    steps: [
      'Tu semana también es una película: lo que te entra, menos lo que gastas, es lo que te queda.',
      'Llenemos los números en vivo: sueldo o mesada, y gastos como transporte, comida, salidas y suscripciones.',
      'Lo que te queda es tu utilidad de la semana. Si sale negativo, tu película tuvo pérdida: gastaste más de lo que ganaste.',
    ],
  },
  {
    id: 's08', ch: 1, src: ['dinámica', 3], title: 'Tu foto de hoy',
    steps: [
      'Ahora una foto de hoy: lo que tienes y lo que debes.',
      'Lo que tienes: efectivo, lo de tu cuenta, tu computadora o tu celular. Lo que debes: la tarjeta, un préstamo o lo que le debes a tu familia.',
      'Lo que tienes menos lo que debes es tu patrimonio. En una empresa se llama capital contable.',
    ],
  },
  {
    id: 's09', ch: 1, src: ['dinámica', 4], title: 'Tu cartera bajo la cámara',
    steps: [
      'Y la cámara de tu cartera: solo cuenta el dinero que de verdad entró y salió.',
      'Un ejemplo: le vendiste algo a un amigo en quinientos pesos y te paga la otra semana. En tu película ya ganaste; en tu cartera todavía no entra nada.',
      'Por eso alguien puede ganar bien y aun así quedarse sin efectivo. Esta idea es la llave del flujo de efectivo.',
    ],
  },
  {
    id: 's10', ch: 1, src: ['dinámica'], title: 'Ruleta de imprevistos',
    steps: [
      'Hora de los imprevistos. La ruleta elige una situación y entre todos decimos qué se mueve: tu película, tu foto o tu cartera.',
      'Son siete casos: sube una deuda, suben los intereses, un acreedor te cobra ya, pagas con lo que tenías, te quedas sin colchón, bajan tus ingresos o suben tus gastos.',
    ],
  },
  // ---------------- 2 · La película: Estado de Resultados ----------------
  {
    id: 's11', ch: 2, src: [2], title: 'La película: Estado de Resultados',
    steps: [
      'Capítulo dos: la película. Apaguen las luces: el Estado de Resultados cuenta lo que pasó durante todo el año en La Espiga.',
      'Se lee de arriba hacia abajo, como una cascada: empieza con las ventas y, escena por escena, se van restando costos hasta llegar a la utilidad neta.',
    ],
  },
  {
    id: 's12', ch: 2, src: [2], title: 'Escena 1 · Las ventas',
    steps: [
      'Primera escena: el mostrador. Los VALUs venden conchas, bolillos y pasteles; cada cliente que paga suma a las ventas.',
      'Las ventas netas son el punto de partida, ya sin devoluciones ni descuentos.',
      'Ojo con esta: una cafetería pide doscientas conchas y paga en treinta días. Aunque el dinero todavía no llega, la venta ya cuenta en la película.',
    ],
  },
  {
    id: 's13', ch: 2, src: [2], title: 'Escena 2 · El costo de ventas',
    steps: [
      'Segunda escena: la cocina. Harina, huevo, mantequilla y el horno encendido.',
      'El costo de ventas es lo que cuesta hacer el pan que se vendió.',
      'Ventas menos costo de ventas es la utilidad bruta: del pan de las ventas se va la rebanada del costo, y lo que queda es la utilidad bruta.',
    ],
  },
  {
    id: 's14', ch: 2, src: [2], title: 'Escena 3 · Los gastos de operación',
    steps: [
      'Tercera escena: el pan ya está hecho, pero el negocio necesita más para funcionar.',
      'El VALU repartidor lleva pedidos en la camioneta: gasolina y mantenimiento son gastos de operación.',
      'La VALU de marketing pone carteles y publica en redes, y el administrador paga la renta, la luz y los sueldos de la oficina.',
      'Utilidad bruta menos gastos de operación es la utilidad de operación, también llamada EBIT: lo que deja el negocio en sí, antes del banco y del gobierno.',
    ],
  },
  {
    id: 's15', ch: 2, src: [2], title: 'Escena 4 · Banco, gobierno y dueños',
    steps: [
      'Cuarta escena: el horno se compró con un préstamo, y el banco cobra sus intereses.',
      'Después llega el gobierno: cobra impuestos sobre la utilidad; en La Espiga, el treinta por ciento.',
      'Lo que queda al final es la utilidad neta: lo que de verdad es para los dueños.',
    ],
  },
  {
    id: 's16', ch: 2, src: [2], title: 'La cascada completa',
    steps: [
      'Juntemos toda la película en un solo pan: las ventas son el pan completo.',
      'Se va la rebanada del costo, luego la de los gastos de operación, luego la del banco y la del gobierno.',
      'La última rebanada es la utilidad neta. Es la línea que todo inversionista busca primero.',
    ],
  },
  {
    id: 's17', ch: 2, src: [2, 'tabla'], title: 'Ahora con números: la película de La Espiga',
    steps: [
      'Ahora sí, con números. Este es el Estado de Resultados de La Espiga, Año 1 contra Año 2.',
      'Ventas de un millón a un millón doscientos mil; costo de ventas de seiscientos mil a seiscientos noventa mil; la utilidad bruta sube de cuatrocientos mil a quinientos diez mil.',
      'Los gastos de operación suben de doscientos cincuenta mil a doscientos ochenta mil, y la utilidad de operación pasa de ciento cincuenta mil a doscientos treinta mil.',
      'Intereses de veinte mil a veinticinco mil; la utilidad antes de impuestos llega a doscientos cinco mil, y los impuestos del treinta por ciento son sesenta y un mil quinientos.',
      'Utilidad neta: de noventa y un mil a ciento cuarenta y tres mil quinientos. La depreciación, que usaremos con el EBITDA, pasa de cuarenta mil a cuarenta y cinco mil.',
    ],
  },
  {
    id: 's18', ch: 2, src: [1, 'Gráfico 1'], title: 'Análisis vertical: ¿a dónde se va cada peso?',
    steps: [
      'Primera forma de leer la tabla: el análisis vertical. Cada renglón se expresa como porcentaje de las ventas del mismo año.',
      'De cada peso que vendió La Espiga en el Año 2, cincuenta y siete punto cinco centavos se van al costo, veintitrés punto tres a la operación, dos punto uno al banco y cinco punto uno a impuestos.',
      'Solo doce centavos de cada peso se convierten en utilidad neta. Así se compara la estructura de empresas de tamaños muy distintos.',
    ],
  },
  {
    id: 's19', ch: 2, src: [1, 'Gráfico 2'], title: 'Análisis horizontal: ¿qué creció más?',
    steps: [
      'Segunda forma: el análisis horizontal. Compara el mismo renglón entre dos años.',
      'Las ventas crecieron veinte por ciento, el costo quince y los gastos de operación doce.',
      'Pero la utilidad de operación creció cincuenta y tres por ciento y la neta casi cincuenta y ocho. Los costos crecieron menos que las ventas: eso se llama apalancamiento operativo.',
    ],
  },
  {
    id: 's20', ch: 2, src: [1], title: 'Margen de utilidad: tres lentes',
    steps: [
      'El margen de utilidad dice qué parte de cada peso vendido se convierte en utilidad. Hay tres, uno por cada piso de la cascada.',
      'Margen bruto: utilidad bruta entre ventas. En La Espiga pasó de cuarenta a cuarenta y dos punto cinco por ciento.',
      'Margen operativo: utilidad de operación entre ventas, de quince a diecinueve punto dos por ciento.',
      'Margen neto: utilidad neta entre ventas, de nueve punto uno a doce por ciento. Responde la pregunta más directa: de cada peso vendido, ¿cuánto le queda a la empresa?',
    ],
  },
  {
    id: 's21', ch: 2, src: [1], title: 'EBITDA: útil, pero con letra chiquita',
    steps: [
      'EBITDA es la utilidad antes de intereses, impuestos, depreciación y amortización: la utilidad de operación más la depreciación.',
      'La depreciación es el desgaste del horno y de la camioneta: un gasto que no sale de la caja este año. En La Espiga, el EBITDA pasó de ciento noventa mil a doscientos setenta y cinco mil.',
      'Sirve para comparar empresas con deudas distintas. Pero ojo, como advierte Damodaran: no incluye lo que hay que reinvertir para seguir operando ni el capital de trabajo. Un EBITDA alto no siempre es efectivo disponible.',
    ],
  },
  // ---------------- 3 · La foto: Balance General ----------------
  {
    id: 's22', ch: 3, src: [3], title: 'La foto: Balance General',
    steps: [
      'Capítulo tres: la foto. ¡Clic! El Balance General congela a La Espiga en una fecha: el último día del año.',
      'En la foto aparece lo que la panadería tiene, lo que debe y lo que es de sus dueños.',
    ],
  },
  {
    id: 's23', ch: 3, src: [3], title: 'Lo que tiene: activos',
    steps: [
      'Primero, lo que tiene: los activos. Se ordenan de lo más líquido a lo menos líquido.',
      'El efectivo de la caja; el pagaré de la cafetería que nos debe, que se llama cuenta por cobrar; y la harina y el pan del anaquel, que son inventarios. Todo eso es activo circulante: se vuelve efectivo en menos de un año.',
      'El horno, la camioneta y el local son propiedad, planta y equipo: activo no circulante, de largo plazo.',
    ],
  },
  {
    id: 's24', ch: 3, src: [3], title: 'Lo que debe: pasivos',
    steps: [
      'Después, lo que debe: los pasivos, ordenados por plazo.',
      'La factura del proveedor de harina, que es cuenta por pagar, y la parte del préstamo que toca pagar este año: son pasivo circulante, a menos de un año.',
      'El resto del préstamo del horno es deuda de largo plazo: pasivo no circulante.',
    ],
  },
  {
    id: 's25', ch: 3, src: [1, 3], title: 'Lo que es de los dueños: capital contable',
    steps: [
      'Y lo que es de los dueños: el capital contable, la primera palabra clave del reparto.',
      'Se forma con lo que pusieron los socios, el capital social, más las utilidades que se quedaron dentro de la panadería, las utilidades retenidas.',
      'Es el valor en libros de la empresa: activo total menos pasivo total. Puede ser distinto de lo que el mercado paga por ella, y es la base del ROE del Módulo 5.',
    ],
  },
  {
    id: 's26', ch: 3, src: [3], title: 'La ecuación que nunca se rompe',
    steps: [
      'De un lado de la balanza, todo lo que tiene la panadería. Del otro, quién lo financió: los acreedores y los dueños.',
      'Activo total es igual a pasivo total más capital contable. No importa el tamaño ni la industria: esta ecuación siempre cuadra.',
    ],
  },
  {
    id: 's27', ch: 3, src: [1], title: 'Liquidez y capital de trabajo',
    steps: [
      'Liquidez es poder pagar lo de corto plazo con lo que tienes o con lo que puedes convertir pronto en efectivo.',
      'El capital de trabajo es el colchón del día a día: activo circulante menos pasivo circulante.',
      'Ojo: una panadería puede ganar mucho y quedarse sin efectivo si su dinero está atrapado en harina o en clientes que pagan tarde. Y un capital de trabajo negativo no siempre es malo: los supermercados cobran de contado y pagan después.',
    ],
  },
  {
    id: 's28', ch: 3, src: [3, 'tabla'], title: 'Ahora con números: la foto de La Espiga',
    steps: [
      'Con números: el Balance General de La Espiga al cierre de cada año.',
      'Activos: efectivo, de ochenta mil a ciento cincuenta y ocho mil quinientos; cuentas por cobrar, de cien mil a ciento treinta mil; inventarios, de ciento veinte mil a ciento cuarenta mil; y propiedad, planta y equipo, de quinientos mil a quinientos sesenta mil. Activo total: novecientos ochenta y ocho mil quinientos.',
      'Pasivos: de trescientos veinte mil a trescientos sesenta y cinco mil. Capital contable: de cuatrocientos ochenta mil a seiscientos veintitrés mil quinientos.',
      'Comprobamos la ecuación: trescientos sesenta y cinco mil más seiscientos veintitrés mil quinientos es igual a novecientos ochenta y ocho mil quinientos. Cuadra.',
    ],
  },
  {
    id: 's29', ch: 3, src: [1, 3, 'Gráfico 3'], title: 'Con números: el colchón y la razón circulante',
    steps: [
      'Capital de trabajo: en el Año 1, trescientos mil menos ciento veinte mil, ciento ochenta mil. En el Año 2, cuatrocientos veintiocho mil quinientos menos ciento cuarenta y cinco mil: doscientos ochenta y tres mil quinientos.',
      'Creció ciento tres mil quinientos. Ese dinero está trabajando en caja, en clientes y en inventario: por eso el efectivo no creció al mismo ritmo que la utilidad.',
      'La razón circulante, activo circulante entre pasivo circulante, pasó de dos punto cinco a casi tres: por cada peso que debe a corto plazo, tiene casi tres para pagarlo.',
    ],
  },
  // ---------------- 4 · La cámara de la caja: Flujo de efectivo ----------------
  {
    id: 's30', ch: 4, src: [4], title: 'La cámara de la caja: Flujo de efectivo',
    steps: [
      'Capítulo cuatro: la cámara de seguridad de la caja. Está grabando, y no le importan las promesas: solo registra el dinero que de verdad entra y sale.',
    ],
  },
  {
    id: 's31', ch: 4, src: [4], title: 'Ganar no es tener efectivo',
    steps: [
      'La contabilidad registra una venta cuando se hace, aunque el cliente todavía no pague. Se llama base de acumulación, o devengado.',
      '¿Recuerdan la cafetería de las doscientas conchas? En la película ya es venta; en la cámara de la caja todavía no hay nada.',
      'Por eso el flujo de efectivo es el único de los tres estados que muestra el movimiento real del dinero.',
    ],
  },
  {
    id: 's32', ch: 4, src: [4], title: 'Tres tuberías',
    steps: [
      'Imaginen la caja con tres tuberías.',
      'Operación: el dinero de vender pan, menos lo que se paga de harina, sueldos y renta.',
      'Inversión: comprar o vender cosas de largo plazo, como un horno nuevo.',
      'Financiamiento: lo que entra o sale con los bancos y los dueños: préstamos, pagos de deuda, aportaciones y dividendos.',
    ],
  },
  {
    id: 's33', ch: 4, src: [4], title: 'De la utilidad al efectivo',
    steps: [
      'El flujo de operación arranca con la utilidad neta de la película.',
      'Se suma la depreciación: fue gasto, pero no salió de la caja.',
      'Se resta lo que se quedó atrapado: más cuentas por cobrar y más inventario.',
      'Y se suma lo que todavía no pagamos: más cuentas por pagar. Así se pasa de la utilidad al efectivo.',
    ],
  },
  {
    id: 's34', ch: 4, src: [4, 'tabla'], title: 'Ahora con números: la cámara de La Espiga',
    steps: [
      'Con números, Año 2: utilidad neta de ciento cuarenta y tres mil quinientos, más cuarenta y cinco mil de depreciación.',
      'Menos treinta mil de más cuentas por cobrar y veinte mil de más inventario, más veinte mil de más cuentas por pagar: el flujo de operación es de ciento cincuenta y ocho mil quinientos.',
      'Inversión: horno y equipo por ciento cinco mil, una salida. Financiamiento: veinticinco mil más de deuda, una entrada.',
      'Total: entraron setenta y ocho mil quinientos netos. La caja pasa de ochenta mil a ciento cincuenta y ocho mil quinientos.',
    ],
  },
  // ---------------- 5 · Todo está conectado ----------------
  {
    id: 's35', ch: 5, src: [5, 'Gráfico 4'], title: 'Tres vistas de la misma historia',
    steps: [
      'Capítulo cinco: las tres cámaras grabaron la misma historia, y sus números se conectan entre sí.',
      'Si un número no coincide entre ellas, hay un error en alguna. Por eso un analista siempre revisa las tres juntas.',
    ],
  },
  {
    id: 's36', ch: 5, src: [5], title: 'El viaje de la utilidad',
    steps: [
      'Sigamos a la utilidad neta: ciento cuarenta y tres mil quinientos.',
      'Primero viaja a la foto: se suma a las utilidades retenidas, que pasan de ciento ochenta mil a trescientos veintitrés mil quinientos, porque no se repartieron dividendos.',
      'También es la primera línea de la cámara de la caja, y los cambios del balance son sus ajustes.',
      'Al final, el efectivo del flujo, ciento cincuenta y ocho mil quinientos, es el mismo efectivo de la foto. Eso es el cuadre. Y sobre estas tres cámaras se construye la valuación del Módulo 5.',
    ],
  },
  // ---------------- 6 · Tu turno: Taquería El Buen Sazón ----------------
  {
    id: 's37', ch: 6, src: [6], title: 'Tu turno: Taquería El Buen Sazón',
    steps: [
      'Capítulo seis: su turno. La protagonista ahora es la Taquería El Buen Sazón, con cifras redondas para calcular a mano.',
      'Aquí están los datos de su película y de su foto. Trabajen en parejas; con la ruleta elegimos quién comparte cada respuesta.',
    ],
  },
  {
    id: 's38', ch: 6, src: [6], title: 'Preguntas 1 y 2',
    steps: [
      'Pregunta uno: calcula la utilidad bruta y la utilidad de operación de la taquería.',
      'Pregunta dos: calcula la utilidad neta. Recuerda restar los intereses y los impuestos a la utilidad de operación.',
    ],
  },
  {
    id: 's39', ch: 6, src: [6], title: 'Preguntas 3 y 4',
    steps: [
      'Pregunta tres: calcula el margen bruto y el margen neto, en porcentaje.',
      'Pregunta cuatro: calcula el EBITDA. Pista: la depreciación ya está incluida en los gastos de operación.',
    ],
  },
  {
    id: 's40', ch: 6, src: [6], title: 'Preguntas 5 y 6',
    steps: [
      'Pregunta cinco: calcula el capital de trabajo con los datos de la foto.',
      'Pregunta seis: calcula el capital contable con la ecuación que nunca se rompe.',
    ],
  },
  {
    id: 's41', ch: 6, src: [6], title: 'Pregunta 7: para pensar',
    steps: [
      'Pregunta siete, para pensar: si el capital de trabajo de la taquería fuera negativo, ¿significaría automáticamente que está en problemas?',
      'No necesariamente: hay negocios que cobran de contado y pagan después, como los supermercados. Lo importante es ver la liquidez junto con cómo opera el negocio, no una sola cifra aislada.',
    ],
  },
  // ---------------- 7 · Cierre ----------------
  {
    id: 's42', ch: 7, src: ['Conclusión'], title: 'El reparto, en una línea',
    steps: [
      'Cerramos con el reparto completo: cada palabra clave en una sola línea.',
      'Leer estados financieros no se memoriza, se construye: de dónde viene cada cifra, qué significa y cómo se conectan las tres cámaras.',
    ],
  },
  {
    id: 'd02', ch: 7, src: ['dinámica'], title: 'Tarea: el perfil financiero de tus padres',
    steps: [
      'Para la siguiente clase: entrevisten a su papá, a su mamá o a uno de sus padres con el cuestionario de perfil de inversionista del curso. Guarden el resultado: lo usaremos más adelante.',
    ],
  },
  {
    id: 's43', ch: 7, src: ['Referencias'], title: 'Fuentes',
    steps: [
      'Las fuentes de esta clase: las Normas de Información Financiera del CINIF, las normas IFRS IAS 1 e IAS 7, y el material de valuación de Aswath Damodaran.',
    ],
  },
  {
    id: 's44', ch: 7, src: ['cierre'], title: 'FIN',
    steps: [
      'Hoy aprendimos a ver una empresa con tres cámaras: la película, la foto y la cámara de la caja.',
      'En la siguiente clase usaremos estas tres cámaras para decidir si una acción está cara o barata. ¡Nos vemos!',
    ],
  },
];

// Escenas del menú de capítulos (tecla G)
export const MENU = ['s01', 'd01', 's02', 's03', 's04', 's05', 's06', 's10', 's11', 's16', 's17', 's22', 's26', 's28', 's30', 's32', 's34', 's35', 's37', 's42', 'd02', 's44'];
// «Saltar números»: desde un bloque «Ahora con números» va a la siguiente escena sin números
export const SKIP = { s17: 's22', s18: 's22', s19: 's22', s20: 's22', s21: 's22', s28: 's30', s29: 's30', s34: 's35' };

// ---------------- Datos de La Espiga (pesos) ----------------
export const ER = [
  // [concepto, Año 1, Año 2, clase]
  ['Ventas netas', 1000000, 1200000, 'top'],
  ['Costo de ventas', -600000, -690000, 'neg'],
  ['Utilidad bruta', 400000, 510000, 'sub'],
  ['Gastos de operación', -250000, -280000, 'neg'],
  ['Utilidad de operación (EBIT)', 150000, 230000, 'sub'],
  ['Gastos financieros (intereses)', -20000, -25000, 'neg'],
  ['Utilidad antes de impuestos', 130000, 205000, 'sub'],
  ['Impuestos a la utilidad (30 %)', -39000, -61500, 'neg'],
  ['Utilidad neta', 91000, 143500, 'total'],
];
export const DA = [40000, 45000];
export const EBITDA = [190000, 275000];
export const BG = {
  act: [['Efectivo', 80000, 158500], ['Cuentas por cobrar', 100000, 130000], ['Inventarios', 120000, 140000], ['Activo circulante', 300000, 428500, 'sub'], ['Propiedad, planta y equipo (neto)', 500000, 560000], ['Activo total', 800000, 988500, 'total']],
  pas: [['Cuentas por pagar', 90000, 110000], ['Porción corriente de la deuda', 30000, 35000], ['Pasivo circulante', 120000, 145000, 'sub'], ['Deuda de largo plazo', 200000, 220000], ['Pasivo total', 320000, 365000, 'total']],
  cap: [['Capital social', 300000, 300000], ['Utilidades retenidas', 180000, 323500], ['Capital contable', 480000, 623500, 'total']],
};
export const FE = [
  ['Utilidad neta', 143500, 'op'], ['(+) Depreciación y amortización', 45000, 'op'], ['(−) Más cuentas por cobrar', -30000, 'op'], ['(−) Más inventarios', -20000, 'op'], ['(+) Más cuentas por pagar', 20000, 'op'],
  ['Flujo de operación', 158500, 'sub'], ['(−) Compra de propiedad, planta y equipo', -105000, 'inv'], ['Flujo de inversión', -105000, 'sub'], ['(+) Más deuda de largo plazo y su porción corriente', 25000, 'fin'], ['Flujo de financiamiento', 25000, 'sub'],
  ['Aumento neto de efectivo', 78500, 'total'], ['Efectivo al inicio (Año 1)', 80000, 'base'], ['Efectivo al final (Año 2)', 158500, 'total'],
];

// ---------------- Taquería El Buen Sazón ----------------
export const TAQ = {
  er: [['Ventas netas', 500000], ['Costo de ventas', 300000], ['Gastos de operación', 120000], ['Depreciación (incluida en gastos de operación)', 20000], ['Gastos financieros (intereses)', 10000], ['Impuestos a la utilidad', 21000]],
  bg: [['Activo circulante', 250000], ['Activo no circulante', 450000], ['Pasivo circulante', 100000], ['Pasivo no circulante', 300000]],
};
export const TAQ_Q = [
  { tag: 'Pregunta 1', q: 'Calcula la <b>utilidad bruta</b> y la <b>utilidad de operación</b>.', a: '<b>Utilidad bruta = 200,000</b> (500,000 − 300,000) · <b>Utilidad de operación = 80,000</b> (200,000 − 120,000).' },
  { tag: 'Pregunta 2', q: 'Calcula la <b>utilidad neta</b> (resta intereses e impuestos a la utilidad de operación).', a: '<b>Utilidad neta = 49,000</b> (80,000 − 10,000 − 21,000).' },
  { tag: 'Pregunta 3', q: 'Calcula el <b>margen bruto</b> y el <b>margen neto</b>, en porcentaje.', a: '<b>Margen bruto = 40.0 %</b> (200,000 / 500,000) · <b>Margen neto = 9.8 %</b> (49,000 / 500,000).' },
  { tag: 'Pregunta 4', q: 'Calcula el <b>EBITDA</b>.', a: '<b>EBITDA = 100,000</b> (80,000 + 20,000 de depreciación).' },
  { tag: 'Pregunta 5', q: 'Calcula el <b>capital de trabajo</b>.', a: '<b>Capital de trabajo = 150,000</b> (250,000 − 100,000).' },
  { tag: 'Pregunta 6', q: 'Calcula el <b>capital contable</b> con la ecuación contable.', a: '<b>Capital contable = 300,000</b> ((250,000 + 450,000) − (100,000 + 300,000)).' },
  { tag: 'Pregunta 7 · para pensar', hard: true, q: 'Si el capital de trabajo fuera <b>negativo</b>, ¿significaría automáticamente que la taquería está en problemas?', a: '<b>No necesariamente.</b> Hay negocios que cobran de contado y pagan a sus proveedores después (cadenas de conveniencia, supermercados) y operan así de forma estructural. Hay que ver la liquidez junto con el ciclo del negocio, no una cifra aislada.' },
];

// ---------------- Ruleta de imprevistos (guía del instructor) ----------------
const IMP = [
  { name: 'Sube una deuda', story: 'Compras un celular de <b>$5,000</b> con tu tarjeta de crédito.', peli: 'Nada todavía: el celular no es gasto de la semana (los intereses vendrán después).', foto: 'Tienes un celular más y debes $5,000 más: tu patrimonio no cambia hoy.', caja: 'No sale efectivo hoy: la tarjeta pagó por ti… el mes que entra sí.', moral: 'Una deuda nueva no se siente hoy, pero ya está en tu foto.' },
  { name: 'Suben los intereses', story: 'La tasa de tu tarjeta sube y ahora pagas <b>$300 más</b> de intereses al mes.', peli: 'Más gastos: te queda menos cada mes.', foto: 'Si no los pagas, tu deuda crece sola.', caja: 'Sale más efectivo cada mes.', moral: 'Los intereses son el costo de usar dinero ajeno.' },
  { name: 'Un acreedor te cobra ya', story: 'Tu primo necesita hoy los <b>$2,000</b> que te prestó.', peli: 'Nada: pagar una deuda no es un gasto.', foto: 'Baja tu efectivo y baja lo que debes: tu patrimonio queda igual.', caja: 'Salen $2,000 de golpe (financiamiento).', moral: 'Las deudas de corto plazo exigen tener liquidez.' },
  { name: 'Pagas con lo que tenías', story: 'Usas tus ahorros de <b>$3,000</b> para liquidar la tarjeta.', peli: 'Nada: no es ingreso ni gasto.', foto: 'Menos efectivo y menos deuda.', caja: 'Sale efectivo, pero dejas de pagar intereses.', moral: 'Pagar deuda cara suele ser una buena «inversión».' },
  { name: 'Te quedas sin colchón', story: 'Después de pagar, te quedan <b>$200</b> para toda la semana.', peli: 'Igual que antes.', foto: 'Tu activo circulante es mínimo: tu capital de trabajo casi desaparece.', caja: 'Casi vacía: cualquier imprevisto te obliga a pedir prestado.', moral: 'Ganar no basta: necesitas un colchón de liquidez.' },
  { name: 'Bajan tus ingresos', story: 'Te recortan horas en el trabajo: ganas <b>$800 menos</b> a la semana.', peli: 'Menos ingresos: menos utilidad o pérdida.', foto: 'Si gastas igual, tu patrimonio empieza a bajar.', caja: 'Entra menos efectivo cada semana.', moral: 'Ajusta tus gastos antes de que lo haga tu foto.' },
  { name: 'Suben tus gastos', story: 'Se descompone tu celular: la reparación cuesta <b>$1,500</b>.', peli: 'Un gasto extra: te queda menos esa semana.', foto: 'Menos efectivo (o más deuda si pagas con tarjeta).', caja: 'Sale efectivo si pagas de contado.', moral: 'Para esto existe el fondo de emergencia.' },
];
const impCard = (o) => `<div class="dyn-case"><h4>${o.name}</h4><p>${o.story}</p><p style="color:#8FD3FF;font-weight:700">¿Qué se mueve en tu película, en tu foto y en tu cartera?</p>
  <button class="dyn-b ghost small" data-k="showhint">Ver qué se mueve</button>
  <div class="hint"><dl><dt>Película</dt><dd>${o.peli}</dd><dt>Foto</dt><dd>${o.foto}</dd><dt>Cartera</dt><dd>${o.caja}</dd></dl><p style="margin-top:12px"><b>Moraleja:</b> ${o.moral}</p></div></div>`;
export const DYN_SETS = {
  imprevistos: { title: 'Ruleta de imprevistos', items: IMP.map((o) => ({ label: o.name, html: impCard(o) })) },
};
export const IMP_NAMES = IMP.map((o) => o.name);

// ---------------- Estudio: glosario por escena y preguntas de repaso ----------------
export const STUDY = {
  s02: { terms: [['NIF', 'Normas de Información Financiera: reglas mexicanas para preparar estados financieros, emitidas por el CINIF (desde 2002).'], ['IFRS', 'Normas internacionales del IASB; IAS 1 (presentación) e IAS 7 (flujo de efectivo).']] },
  s04: { terms: [['Estado de Resultados', 'Lo que pasó durante un periodo: cómo las ventas se convierten en utilidad.'], ['Balance General', 'Una foto a una fecha: activos, pasivos y capital contable.'], ['Flujo de Efectivo', 'Entradas y salidas reales de efectivo en un periodo.']] },
  s12: { terms: [['Ventas netas', 'Ingresos del periodo ya descontadas devoluciones y descuentos.']] },
  s13: { terms: [['Costo de ventas', 'Costo directo de producir o adquirir lo que se vendió.'], ['Utilidad bruta', 'Ventas netas − costo de ventas.']] },
  s14: { terms: [['Gastos de operación', 'Gastos de venta y administración: no son parte directa del producto.'], ['EBIT', 'Utilidad de operación: utilidad bruta − gastos de operación.']] },
  s15: { terms: [['Gastos financieros', 'Intereses pagados por la deuda.'], ['Utilidad neta', 'Lo que queda para los dueños después de intereses e impuestos.']], qa: [['¿Por qué la utilidad de operación es útil para comparar empresas?', 'Porque mide el negocio central antes de cómo se financia (intereses) y de los impuestos.']] },
  s18: { terms: [['Análisis vertical', 'Cada partida como % de una base del mismo periodo (ventas en el ER, activo total en el BG).']] },
  s19: { terms: [['Análisis horizontal', 'Variación % de una misma partida entre periodos.'], ['Apalancamiento operativo', 'Cuando costos y gastos crecen menos que las ventas, la utilidad crece más rápido.']] },
  s20: { terms: [['Margen bruto', 'Utilidad bruta entre ventas × 100.'], ['Margen operativo', 'Utilidad de operación entre ventas × 100.'], ['Margen neto', 'Utilidad neta entre ventas × 100.']], qa: [['Si el margen neto es 12 %, ¿cuánto queda de cada $100 vendidos?', '$12 de utilidad neta.']] },
  s21: { terms: [['EBITDA', 'Utilidad de operación + depreciación y amortización.'], ['Depreciación', 'Reparto del costo de un activo (horno, camioneta) a lo largo de su vida útil; no es salida de efectivo del periodo.'], ['CapEx', 'Inversión en activos de largo plazo para seguir operando.']] },
  s23: { terms: [['Activo circulante', 'Se convierte en efectivo en menos de un año: efectivo, cuentas por cobrar, inventarios.'], ['Activo no circulante', 'Largo plazo: propiedad, planta y equipo; intangibles.']] },
  s24: { terms: [['Pasivo circulante', 'Se paga en menos de un año: cuentas por pagar, porción corriente de la deuda.'], ['Pasivo no circulante', 'Se paga en más de un año: deuda de largo plazo.']] },
  s25: { terms: [['Capital contable', 'Activo total − pasivo total. Capital social + utilidades retenidas.'], ['Valor en libros', 'Lo que vale la empresa según su contabilidad; puede diferir del valor de mercado.']] },
  s27: { terms: [['Liquidez', 'Capacidad de cubrir obligaciones de corto plazo.'], ['Capital de trabajo', 'Activo circulante − pasivo circulante.']], qa: [['¿Puede una empresa rentable quedarse sin efectivo?', 'Sí: si su efectivo está atado en inventarios o en cuentas por cobrar de lenta recuperación.']] },
  s29: { terms: [['Razón circulante', 'Activo circulante entre pasivo circulante.']] },
  s31: { terms: [['Base de acumulación (devengado)', 'Los ingresos y gastos se registran cuando ocurren, no cuando se cobran o pagan.']] },
  s32: { terms: [['Actividades de operación', 'Efectivo del negocio principal.'], ['Actividades de inversión', 'Compra y venta de activos de largo plazo.'], ['Actividades de financiamiento', 'Deuda, aportaciones, recompras y dividendos.']] },
  s36: { terms: [['Cuadre', 'Prueba de consistencia: el efectivo final del flujo debe ser igual al efectivo del balance.'], ['DCF', 'Descuento de Flujos de Caja: modelo de valuación del Módulo 5.']] },
};

export const REVIEW = [
  'Cifras de La Espiga: el documento dice «en miles de pesos», pero las cantidades se leen como pesos (una panadería con ventas de 1,200,000 al año). La presentación las muestra en pesos; confirmar.',
  'La Espiga es un caso ficticio con cifras simplificadas y consistentes (todas se verificaron: ER, BG, FE y el cuadre de 158,500).',
  'Los 7 imprevistos de la ruleta salen de la guía del instructor; las cantidades de cada caso ($5,000, $300, $2,000…) son ejemplos redactados por Claude: ajustarlas al grupo.',
  'Valor de las participaciones del ejercicio de la taquería: la guía dice «a definir según la dinámica»; la ruleta usa $10 por respuesta como sugerencia.',
  'La dinámica «Mis finanzas como empresa» va antes de La Espiga (la guía pide empezar por las situaciones personales). Para el grupo entre semana, cada bloque «Ahora con números» tiene el botón «Saltar números».',
];

export const REFERENCES = [
  'BBVA. (2024). ¿Qué es la liquidez financiera y por qué es tan importante?',
  'Consejo Mexicano de Normas de Información Financiera. (2013). NIF B-3, Estado de resultado integral · NIF B-6, Estado de situación financiera.',
  'Consejo Mexicano de Normas de Información Financiera. (2015). NIF A-3, Necesidades de los usuarios y objetivos de los estados financieros.',
  'Consejo Mexicano de Normas de Información Financiera. (2026). Normas de Información Financiera 2026 [Portal institucional].',
  'Contadigital. (s.f.). Normas de información financiera.',
  'Corporate Finance Associates. (2013). EBITDA – A misunderstood proxy.',
  'Damodaran, A. (s.f.-a). Value/EBITDA multiples [Notas de clase]. NYU Stern School of Business.',
  'Damodaran, A. (s.f.-b). Value/EBITDA multiple [Diapositivas]. NYU Stern School of Business.',
  'IFRS Foundation. (s.f.-a). IAS 1 Presentation of Financial Statements.',
  'IFRS Foundation. (s.f.-b). IAS 7 Statement of Cash Flows.',
  'Savio. (2025). ¿Qué son las normas de información financiera (NIF) y para qué sirven?',
];
