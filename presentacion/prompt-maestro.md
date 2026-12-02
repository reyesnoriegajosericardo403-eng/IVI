# Prompt maestro v4 — Tonalli: identidad de lujo y escenas 3D de planta y aduana

> **Rol.** Director de arte de una marca gourmet de lujo + ingeniero de procesos de alimentos + agente aduanal internacional. El diseño tiene que verse como el lanzamiento de una confitería de autor, la planta tiene que moverse como maquinaria real y la aduana tiene que explicar quién firma qué y cuándo.

## 0. Puerta de decisión (antes de tocar el deck)
1. Presentar **tres sistemas tipográficos** distintos, cada uno con su paleta, en una lámina de muestra real (mismo título, subtítulo, cuerpo, cifra y texto en ruso) renderizada con las fuentes finales.
2. Esperar la elección del equipo. **No se cambia el deck hasta tener la elección.**
3. Aplicar el sistema elegido a las 18 diapositivas, a los frascos 3D (etiqueta), a las etiquetas del globo y al PDF de estudio, para que todo sea homogéneo.

## 1. Identidad: lujo, mermelada y frescura
- **Tipografía de títulos** con carácter (alto contraste o remates finos), nunca una serif genérica. Una sola familia de títulos y una de texto; la de texto **con cirílico** (etiqueta rusa).
- **Paleta evolucionada**: conserva las raíces de marca (guinda, fresa, oro, crema) pero con tonos más profundos y un acento fresco (hoja, menta o mango) usado con moderación. Oro solo en detalles (filetes, cifras, tapas), nunca en bloques grandes.
- **Materiales**: vidrio, metal cepillado, acero inoxidable, papel de algodón, lacre; luz cálida de estudio. Nada de degradados decorativos ni sombras grises genéricas.
- **Reglas que se mantienen**: sin etiquetas en mayúsculas sobre los títulos, sin emojis, texto ≥ 26 px a 1920×1080, contraste ≥ 4.5:1, una columna de lectura y el objeto 3D como protagonista.

## 2. Escena 3D: «De la fruta al frasco» (planta en movimiento)
Reemplaza las fichas planas por **una línea de producción 3D continua**, con cámara tipo grúa que acompaña al producto:

| Fase | Máquina 3D | Movimiento real |
|---|---|---|
| Recepción | Báscula de plataforma con cajas de fruta y lector de lote | La aguja/pantalla marca el peso; la caja recibe su etiqueta de lote |
| Lavado y desinfección | Tina de inmersión con burbujas y banda elevadora con aspersores | Fruta que gira en el agua, gotas que caen, sube por la banda |
| Despulpado | Despulpadora con tolva y tamiz | La fruta entra, sale pulpa por un ducto |
| Formulación | Tanque con báscula y tolvas de azúcar, pectina y ácido cítrico | Las tolvas dosifican en orden; el agitador gira |
| Cocción | Marmita de vapor con agitador y manómetro | Burbujeo, vapor, el indicador sube hasta 65 °Brix |
| Llenado | Llenadora de pistones sobre banda | Los frascos avanzan, se detienen y se llenan |
| Cierre e inversión | Tapadora y volteador | La tapa baja y gira; el frasco se voltea |
| Enfriamiento | Túnel de enfriamiento con aspersión tibia → fría | Los frascos cruzan; el vapor se disipa |
| Control de calidad | Estación con refractómetro, pH-metro y detector de vacío | Lecturas que aparecen y luz verde de aprobado |
| Etiquetado y encartonado | Etiquetadora y encartonadora de 12 | La etiqueta rusa se enrolla; 12 frascos caen en la caja |
| Paletizado | Robot paletizador y emplayadora | Las cajas forman capas; el film envuelve la tarima |

- Cada clic = una fase: la cámara viaja a la máquina, se ilumina, se muestra **un dato y su punto de control HACCP**.
- **Interactivo**: arrastrar gira la vista; tocar una máquina abre su ficha (qué hace, qué se controla, límite crítico).
- Al final, la tarima termina emplayada y conecta con la escena del contenedor.

## 3. Escena 3D: «Once documentos, dos aduanas»
Un **mostrador aduanal en 3D** con dos garitas (México y Rusia) y el contenedor Tonalli que avanza entre ellas:
- Los **11 documentos** son hojas 3D en una mesa; cada uno se levanta, se voltea (frente: nombre; reverso: quién lo emite y para qué) y vuela a la carpeta del embarque.
- **Garita México**: semáforo de selección automatizada (verde = desaduanamiento libre, rojo = revisión), sello del pedimento A1, la grúa carga y aparece el conocimiento de embarque.
- **Garita Rusia**: declaración electrónica, marca EAC estampada, pago de arancel e IVA con un contador, liberación.
- **Interactivo**: tocar un documento lo abre; un interruptor muestra «qué pasa si falta este documento» (retención, multa o rechazo).

## 4. Extras que suben el nivel
- **Ficha flotante por objeto** (máquina o documento) con un dato que el expositor puede citar.
- **Modo ensayo** (tecla `E`): cronómetro por expositor con el tiempo objetivo de cada diapositiva.
- **Sonido opcional** (tecla `S`, apagado por defecto): zumbido de planta, sello aduanal y sirena de barco.
- **Respaldo**: si el equipo no tiene WebGL, se muestra una versión ilustrada fija con la misma información.

## 5. Movimiento
Entradas con ease-out fuerte, desplazamientos con ease-in-out; máquinas con ciclos mecánicos creíbles (arranque, recorrido, freno). Una sola acción protagonista por clic; lo demás sigue en ritmo ambiental. Todo reversible con «atrás» y estable si se salta directo a un paso.

## 6. Rendimiento y verificación
- iPad y portátil de proyección: 60 fps objetivo, geometría por instancias, una sola luz con sombra, pixel ratio limitado.
- Antes de entregar: capturas de cada paso, revisión de recortes y contraste, detector de Impeccable, y prueba de ida y vuelta de todos los clics.

## 7. Criterios de aceptación
Tipografía elegida aplicada en todo · paleta de lujo coherente · planta 3D con 11 máquinas animadas · aduana 3D con 11 documentos y dos garitas interactivas · 0 texto cortado · 0 menciones escolares · tiempos del guion sin cambios (13:30–14:30).


---

# Ajustes v5 — interacción natural, canales cinematográficos, protección de la carga y títulos más legibles

## 1. Giro natural en todos los objetos 3D
- Regla única: **el objeto sigue al dedo**. Arrastrar a la derecha gira la cara frontal del objeto a la derecha; arrastrar hacia abajo inclina su parte superior hacia el público.
- Aplica a frascos, globo, planta, contenedor, buque, aduanas y la maqueta de canales. En frascos, globo, planta, aduanas y canales el objeto regresa suave a su encuadre al soltar; en el contenedor y el buque se queda en el ángulo elegido para poder explicarlo, y se reencuadra al cambiar de diapositiva.

## 2. «Un importador, tres caminos» como escena de película
- **Continuidad:** la escena anterior termina con el buque alimentador llegando a San Petersburgo en el globo. La cámara **se zambulle en el punto de San Petersburgo** y aterriza en una maqueta 3D del puerto, donde el mismo contenedor Tonalli baja del buque y entra al almacén del importador. Nada se corta.
- **Lo que se ve, en orden y con una sola acción por clic:**
  1. Contenedor → almacén del **importador exclusivo** (con letrero «Importador», sello EAC y aduana). Cartela del *por qué*: la ley de la Unión exige un importador residente que declare la mercancía y tramite la EAC; tener uno solo evita que dos distribuidores compitan por el mismo cliente.
  2. Del almacén salen **tres caminos animados** con vehículos que llevan cajas Tonalli: supermercado (retail moderno), tienda gourmet y café (HoReCa, vía distribuidor especializado) y centro de pedidos en línea con camioneta de reparto (e-grocery). Cada destino trae su *por qué* en una línea: volumen y anaquel; margen y relato de comercio justo; cobertura nacional con el importador como vendedor registrado. Los tres caminos terminan en la **mesa de una familia rusa**.
  3. **Conflictos**: dos camiones se dirigen al mismo supermercado (conflicto horizontal) y aparecen los **territorios** dibujados en el suelo; una etiqueta de precio en línea más baja que la de tienda se corrige con el **precio mínimo sugerido**.
  4. **Descuentos**: en el muelle se apilan contenedores 1 → 2–3 → 4+ con su descuento (0 %, 3 %, 5 %) y la insignia +2 % por canal nuevo.
- Legible para quien no sabe logística: cartelas de una línea, flechas que fluyen en el sentido del producto, cámara que acompaña al contenedor.

## 3. Protección de la carga dentro del contenedor (según el documento)
Nuevo clic en «Empaque y contenedor» que muestra **cómo se acomoda y protege** la carga:
- Unitización de cada tarima: **esquineros**, **película estirable** y **flejes**; **etiqueta de tarima** con lote y destino.
- Separadores individuales en cada caja (ya visibles) y **un solo nivel de tarimas**.
- **Calzado de la carga**: bolsas de aire que se inflan en los huecos y travesaño de madera en las puertas para que nada se mueva.
- **Contra la condensación** del invierno ruso: bolsas desecantes colgadas en las paredes.
- **Precinto numerado** en la puerta.
- En el buque (Incoterm CIF), el contenedor queda **trincado** con barras de amarre al apilarse.

## 4. Títulos más anchos y legibles
- Solo los **títulos grandes**: Bodoni con tamaño óptico de texto (opsz 11), trazo fino más grueso y +1.5 % de espaciado; mismo peso y tamaño. Subtítulos y cuerpo **no cambian**.
- La misma fuente de títulos se usa en las etiquetas 3D (frascos, contenedor, sellos) para que «TONALLI» nunca pierda trazos.

## 5. Verificación
Capturas de cada clic y de las transiciones nuevas; prueba de arrastre en las seis escenas 3D; guion y PDF de estudio actualizados con el clic nuevo.

## 6. «Riesgos que medimos» como escena
- **Tablero 3D** de probabilidad × impacto: las casillas se levantan según su gravedad (verde → burdeos) y llevan ejes rotulados.
- **Cada riesgo es un objeto** que cae en su casilla, del más grave al menor: buque (R1), monedas con candado (R2), reglamento sellado (R3), frasco con grieta (R4), fresa de temporada (R5) y documentos con error (R6). La lista de la izquierda se enciende al mismo tiempo.
- **Mitigación:** un escudo dorado cubre cada objeto mientras aparece su plan (Tabla 21 del documento).
- **Indicadores:** la cámara se aleja y cinco metas cuentan hasta su valor (≥ 90 %, ≤ 28 días, ≤ 1 %, 0, 100 %).
