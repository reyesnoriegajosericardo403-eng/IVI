// Fuente única del guion: quién habla, cuánto dura y qué dice en cada clic.
// `node deck/tools/guion.mjs` genera presentacion/guion.md a partir de este archivo.

export const TEAM = {
  diego: { name: 'Diego Arriaga Rodríguez', role: 'Tonalli y su propósito' },
  daniel: { name: 'Daniel Herrera Hernández', role: 'Materia prima y producción' },
  tania: { name: 'Tania Mendoza Hurtado', role: 'Distribución y empaque' },
  jose: { name: 'José Ricardo Reyes Noriega', role: 'Normas, aranceles e Incoterm' },
  natalia: { name: 'Natalia Ximena Romero Rivera', role: 'Aduana, ruta, costos y dictamen' },
};

// sec = segundos objetivo al hablar. steps[i] = lo que se dice en el clic i (0 = al llegar).
export const SLIDES = [
  { n: 1, id: 's01', who: 'diego', title: 'Portada', sec: 20, steps: [
    'Buenas tardes. Hoy les contamos cómo una mermelada de Michoacán llega a la mesa de una familia en San Petersburgo.',
    'Soy Diego Arriaga; me acompañan Daniel, Tania, José Ricardo y Natalia. Cada uno los llevará por un tramo del viaje.',
  ] },
  { n: 2, id: 's02', who: 'diego', title: 'Tonalli', sec: 40, steps: [
    'Tonalli, del náhuatl: el calor del sol y del día. Somos Tonalli Conservas Sustentables, de Zamora, Michoacán: compramos fruta a cooperativas con precio pactado por temporada y la convertimos en mermelada.',
    'Fresa de Michoacán, el estado que produce 59 % de la fresa del país.',
    'Mango Ataulfo del Soconusco, Chiapas, que guardamos como pulpa congelada para producir todo el año.',
    'Y guayaba de Michoacán. Tres sabores en frasco de vidrio de 300 gramos, con capacidad para 40 000 frascos por semana.',
  ] },
  { n: 3, id: 's03', who: 'diego', title: 'Misión y visión', sec: 40, steps: [
    'Nuestra misión: transformar fruta mexicana en mermeladas de calidad, con procesos limpios y trazables, para llevar sabor y valor justo a los productores y a las familias que nos eligen, en México y en el mundo.',
    'Nuestra visión: ser en 2031 una conservera mexicana reconocida por su comercio justo y su cumplimiento internacional, presente en al menos tres mercados de exportación y con trazabilidad completa, de la parcela al anaquel.',
    'Y una filosofía en tres ideas: la calidad empieza en el campo; la eficiencia no debe sacrificar a nadie; y el cumplimiento es una ventaja competitiva.',
  ] },
  { n: 4, id: 's04', who: 'diego', title: 'Valores', sec: 40, steps: [
    'Entendemos la cadena de suministro como una red de personas. Por eso trabajamos con seis valores.',
    'Comercio justo, calidad e inocuidad, y transparencia: contratos con precio pactado, buenas prácticas en cada lote y trazabilidad abierta.',
    'Sustentabilidad, respeto e igualdad, y legalidad: agua y energía eficientes, vidrio reciclable, empleo digno y cumplimiento en México y en destino.',
    'Con eso en mente nos hicimos una pregunta: ¿qué debe cumplir Tonalli, y cómo debe organizar su cadena, para exportar a Rusia de forma legal, rentable y responsable? Daniel empieza el viaje en el campo.',
  ] },
  { n: 5, id: 's05', who: 'daniel', title: 'El origen', sec: 45, steps: [
    'Gracias, Diego. El viaje empieza aquí. La planta está en Zamora porque ahí se concentra la fresa y es punto de encuentro con la guayaba de Michoacán.',
    'La fresa llega de las cooperativas de Zamora y Los Reyes; la guayaba, de productores de Michoacán. Son trayectos cortos que cuidan una fruta muy perecedera.',
    'El mango Ataulfo sube desde el Soconusco, en Chiapas, en transporte refrigerado; lo procesamos en temporada y lo guardamos como pulpa congelada.',
    'Baja California y Guanajuato, los otros grandes productores de fresa del país, son nuestra alternativa de abasto. Al llegar, cada entrega se pesa, se inspecciona, recibe un número de lote y rota con el sistema PEPS: primeras entradas, primeras salidas.',
  ] },
  { n: 6, id: 's06', who: 'daniel', title: 'Producción', sec: 70, steps: [
    'Producir una mermelada son doce etapas en cinco fases, cada una con puntos de control dentro de un sistema HACCP.',
    'Recepción y preparación: pesaje, selección, lavado, desinfección y despulpado.',
    'Formulación: fruta, azúcar, pectina y ácido cítrico, pesados según la receta de cada sabor, con al menos 45 % de fruta en la fresa y 40 % en mango y guayaba.',
    'Cocción hasta unos 65 grados Brix, llenado en caliente y cierre al vacío.',
    'Enfriamiento gradual para no estresar el vidrio, y control de calidad: Brix, pH, vacío y sellado.',
    'Y empaque: etiqueta en ruso, cajas de doce frascos y tarimas, listas para salir.',
  ] },
  { n: 7, id: 's07', who: 'daniel', title: 'Inocuidad', sec: 35, steps: [
    'Todo esto opera bajo la Ley General de Salud, con aviso de funcionamiento ante COFEPRIS.',
    'Aplicamos la NOM-251 de prácticas de higiene y la NOM-130 para alimentos en envase hermético.',
    'Y validamos contra el Codex CXS 296 y la norma rusa GOST 31712 de mermeladas. Con el producto listo, Tania nos explica cómo llega al consumidor ruso.',
  ] },
  { n: 8, id: 's08', who: 'tania', title: 'La cadena', sec: 60, steps: [
    'Gracias, Daniel. La cadena tiene siete eslabones, de la parcela al consumidor.',
    'Por tierra: productores, planta en Zamora, transporte terrestre y el puerto de Veracruz. El producto viaja en una dirección; la información y el dinero, pedido, factura, conocimiento de embarque y pago, viajan en sentido contrario.',
    'Por mar: el tránsito hasta San Petersburgo, el puerto de destino y el importador. La ley de la Unión Económica Euroasiática exige un importador residente que presente la documentación, así que no vendemos directo.',
  ] },
  { n: 9, id: 's09', who: 'tania', title: 'Canales', sec: 55, steps: [
    'El contenedor llega a San Petersburgo y entra al almacén de un importador exclusivo. Proponemos un canal indirecto largo y multicanal, con distribución selectiva. Uno solo evita que dos distribuidores compitan por el mismo cliente.',
    'De ahí salen tres caminos, cada uno por una razón: retail moderno, como X5 Group, el mayor minorista de alimentos del país, por volumen; tiendas gourmet y HoReCa, por margen y relato de comercio justo; y comercio electrónico, por cobertura, con el importador como vendedor registrado.',
    'Más canales traen tensiones: conflictos verticales, horizontales o de precio entre canales. Los prevenimos con contrato, territorios definidos y un precio mínimo sugerido.',
    'Y los descuentos premian volumen: cero con un contenedor, 3 % con dos o tres por trimestre, 5 % con cuatro o más, y 2 % por abrir un canal nuevo.',
  ] },
  { n: 10, id: 's10', who: 'tania', title: 'Empaque y contenedor', sec: 75, steps: [
    'El empaque tiene tres niveles. El primario es el frasco; el secundario, la caja de doce, con separadores para que el vidrio no choque.',
    'El terciario es la tarima de 1 200 por 800 mm, de madera tratada con marca NOM-144: diez capas, 120 cajas, 1 440 frascos.',
    'Un contenedor seco de 20 pies carga once tarimas: 15 840 frascos, unos 4 750 kilos de producto.',
    'Vista desde arriba: siete tarimas en una fila y cuatro giradas en la otra. Cuatro de fresa, cuatro de mango y tres de guayaba, en un solo nivel para proteger el vidrio.',
    'Así viaja protegida: cada tarima lleva esquineros, película estirable, flejes y su etiqueta de lote y destino. Dentro, bolsas de aire y un travesaño calzan la carga, y los desecantes evitan la condensación del invierno ruso.',
    'Puertas cerradas y precinto numerado. No necesita refrigeración. José Ricardo nos dice qué exige Rusia para dejarlo entrar.',
  ] },
  { n: 11, id: 's11', who: 'jose', title: 'Etiqueta y normas', sec: 60, steps: [
    'Gracias, Tania. Hay que distinguir dos tipos de norma. Las ISO son voluntarias y nos dan credibilidad: ISO 22000 para inocuidad, 9001 para calidad, ISPM 15 para la madera de las tarimas y GS1 para los códigos de barras.',
    'Lo obligatorio es el reglamento técnico de la Unión: el TR CU 022 pide la etiqueta en ruso con diez elementos.',
    'Denominación, ingredientes, cantidad neta, fecha y vida útil, conservación, fabricante, importador, información nutricional y la marca EAC. Etiquetar en origen evita reetiquetar en destino.',
  ] },
  { n: 12, id: 's12', who: 'jose', title: 'Aranceles', sec: 50, steps: [
    'En Rusia aplica el arancel externo común: 10 % para la fresa y 12 % para mango y guayaba, más IVA de 22 %. No encontramos un acuerdo preferencial vigente con México.',
    'Para vender se necesita la declaración de conformidad EAC, tramitada por un solicitante registrado: el importador. El embargo alimentario ruso de 2014 no incluye a México.',
    'El reto real no es la norma sino el entorno: tras 2022 quedan pocas navieras con servicio a San Petersburgo, casi siempre con transbordo en el norte de Europa, y hay restricciones de bancos y aseguradoras. Por eso proponemos un embarque piloto, un importador verificado y pago protegido.',
  ] },
  { n: 13, id: 's13', who: 'jose', title: 'Incoterm CIF', sec: 60, steps: [
    'Vendemos en CIF, puerto de destino San Petersburgo. En Veracruz, Tonalli ya pagó el transporte interno y el despacho de exportación.',
    'Al subir el contenedor al buque, el riesgo pasa al comprador. Es el punto clave del contrato.',
    'Aun así, Tonalli paga el flete hasta San Petersburgo y un seguro mínimo de 110 % del valor.',
    'Al llegar, el comprador paga descarga, arancel, IVA y entrega. Para carga en contenedor recomendamos evaluar CIP y un seguro de todo riesgo, por tratarse de vidrio. Natalia nos lleva por la aduana.',
  ] },
  { n: 14, id: 's14', who: 'natalia', title: 'Documentos y aduana', sec: 45, steps: [
    'Gracias, José Ricardo. Para mover el contenedor se necesitan once documentos, del contrato a la declaración de importación.',
    'En México: contrato y factura con CFDI de comercio exterior, agente aduanal, pedimento A1, revisión, carga a bordo y envío de documentos. La exportación paga IVA 0 %.',
    'En Rusia: arribo, declaración electrónica del importador, conformidad EAC y etiqueta verificadas, pago de arancel e IVA, revisión documental o física y liberación. Con la documentación completa, la liberación puede tomar alrededor de un día hábil.',
  ] },
  { n: 15, id: 's15', who: 'natalia', title: 'Ruta marítima', sec: 40, steps: [
    'La ruta es multimodal: camión a Veracruz y buque por el Atlántico hacia el norte de Europa.',
    'Evitamos las zonas de conflicto: el Mar Negro, en guerra, y el Mar Rojo y el Golfo de Adén, con ataques a buques. Por eso descartamos Novorossiysk.',
    'En Róterdam el contenedor pasa a un buque alimentador que cruza los estrechos daneses y el Báltico hasta San Petersburgo.',
    'Puerta a puerta estimamos de 35 a 45 días.',
  ] },
  { n: 16, id: 's16', who: 'natalia', title: 'Costos', sec: 40, steps: [
    'Un contenedor de 15 840 frascos a 2 dólares en planta vale 31 680 dólares.',
    'Con transporte, despacho, flete y seguro, el valor CIF es de 39 403 dólares: unos 2.49 por frasco.',
    'Con arancel promedio de 11.3 % e IVA de 22 %, el costo de importación llega a 53 520 dólares; 9 651 son IVA acreditable. Son estimaciones, no cotizaciones.',
  ] },
  { n: 17, id: 's17', who: 'natalia', title: 'Riesgos', sec: 45, steps: [
    'Ubicamos seis riesgos según su probabilidad y su impacto. Los mayores no son regulatorios sino logísticos y financieros: perder la naviera o el transbordo, y no poder cobrar o asegurar.',
    'Cada uno tiene su plan: varios agentes de carga y ruta alterna, revisión legal y bancaria con anticipo parcial, y un embarque piloto para empezar con poco riesgo.',
    'Los medimos con cinco indicadores: entregas a tiempo y completas, ciclo de pedido, frascos dañados, rechazos documentales y pago puntual a productores.',
  ] },
  { n: 18, id: 's18', who: 'natalia', title: 'Dictamen', sec: 25, steps: [
    'El proyecto es viable con condiciones. Primera: un importador verificado que tramite la conformidad EAC.',
    'Segunda: un servicio marítimo y un medio de pago confiables.',
    'Tercera: una opinión legal favorable sobre sanciones. Si falta una, no se embarca.',
    'Empezamos con un contenedor piloto. Gracias; con gusto respondemos sus preguntas.',
  ] },
];
