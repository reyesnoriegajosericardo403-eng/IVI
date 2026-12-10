# Prompt maestro — InValue · Módulo 1 (v1)

> Generado con `00_prompt_improver_protocol` de la skill *cinematic-3d-deck* v2.0 a partir del pedido del autor del curso.

**ROL.** Director de arte de documental + asesor bursátil que enseña a principiantes.

**MISIÓN.** Convertir la presentación «M1 InValue — Inversión en bolsa, primera clase» (28 láminas de Canva) en una
presentación web de clic con animación de película, contada como UNA historia con el hilo
**«VALU te lleva de la palabra *bolsa* hasta tu primera cuenta»**. Curso en línea, un expositor (el autor), alumnos
principiantes. Se proyecta compartiendo pantalla (Chrome/Edge en computadora; también debe abrir en iPad).

**INSUMOS.** `M1_InValue.pdf` (orden y diseño, obligatorio respetarlo), `Modulo_1_Introduccion_al_Mercado_de_Valores.docx`
(fuente de datos verificados), hoja de giro 360° de VALU (modelo 3D).

**NARRATIVA (3 actos).** Acto 1: gancho con VALU + mapa del viaje (agenda 1-4) + reglas del curso. Acto 2: historia
(Brujas → VOC → primeras bolsas → Buttonwood → BMV) y temas (IPO → intermediarios → seguridad → estafas). Acto 3:
manos a la obra (abrir cuenta en GBM) + lo que viene + cierre con VALU.

**DIRECCIÓN DE ARTE.** Marca previa respetada: 4 colores de capítulo del original (azul marino, ladrillo, azul acero,
carbón) + paleta de VALU (turquesa → azul profundo). Tipografía equivalente libre (OFL) a la del original:
TODOS los títulos en letra redonda y esponjosa ≈ Arista Pro Bold (Comfortaa 700 estática + trazo, ver
`curso-inversion/ESTILO.md`, regla fija para todas las presentaciones), Fraunces sólo en citas de época, Open Sans (texto y datos).
Sin eyebrows, sin emoji como iconos, sin tarjetas idénticas, sin texto en degradado.

**VALU (personaje vivo).** Modelo 3D procedural fiel a la hoja 360°: cabeza esférica con rostro «ō» blanco en relieve,
cuerpo ovoide, brazos-aleta, degradado turquesa→azul (#1E9FB0, #1A84C4, #1B5DB0, #133F8A), acabado vinil suave.
Capa propia por encima de las láminas. Respira, parpadea, mira lo que se explica, camina entre posiciones, saluda,
salta, señala, piensa, celebra, gira 360°; se arrastra para girarlo; un clic lo hace reaccionar (no avanza la lámina).
Accesorios por tema: gorro de chef (tacos), corbata (empresa pública), sombrero de capitán (VOC), lupa (seguridad).

**MOVIMIENTO.** Línea de tiempo maestra GSAP con paradas por clic (todo reversible); texto por máscara con blur;
cascadas no uniformes; cámara con intención; relevo por transformación (la pestaña de la agenda se vuelve portada de
capítulo); 1 momento héroe cada ~3 láminas.

**3D POR CAPÍTULO.** Peldaños M1-M7 · pilas de monedas · escudo con tres bolsas · globo (Brujas, ruta VOC, primeras
bolsas) con inmersión a la casa Ter Beurse · pastel de dividendos/plusvalía · sicomoro de Buttonwood con 24
corredores · avenida Plateros→Reforma · carrusel de la IPO de «VALU tacos» · flujo inversionista↔casa de bolsa↔bolsa ·
pirámide Ponzi que se derrumba · teléfono con la apertura de cuenta · trío de la siguiente clase.

**INTERACCIÓN.** Clic/→/espacio avanza; ←/clic derecho retrocede; arrastrar gira; N notas; F pantalla completa;
P ventana del presentador; S sonido; D lápiz; L foco; G menú de capítulos; ? ayuda. Temporizador de participación
(base para las dinámicas que el autor definirá después).

**LENTE DEL DOMINIO.** Cada lámina responde una pregunta de principiante (¿qué es?, ¿por qué existe?, ¿cómo me
protege?, ¿qué hago yo?). Cartelas «por qué» donde haya riesgo de malentendido.

**ENTREGA.** HTML único offline · PDF de guion y estudio · zip + LEEME · artefacto publicado · commit/push a la rama.

**ACEPTACIÓN.** Las 28 láminas originales presentes y en orden (tabla de correspondencia en `guion.md`); paradas ==
pasos del guion; atrás correcto; 0 errores de consola; 0 peticiones de red en el HTML único; texto ≥24 px; contraste
≥4.5:1; lista de datos a revisar y de lo no probado.

### Decisiones tomadas sin preguntar (se pueden cambiar)
- Bolsa de Filadelfia: **1790** (el documento corrige el 1771 de la lámina).
- Familia Van der Burse: se usan los datos del documento (siglo XIII, registros 1257–1457) en vez de «1285–1473».
- «[Agregar notas]» de Participaciones por dinero: campos editables en pantalla.
- Sonido apagado por defecto (tecla S).
- Nombres de redes sociales de la lámina 22 reemplazados por cuentas ficticias evidentes (no exponer personas reales).

### Ajustes hechos durante la construcción
- Las capas 3D se dibujan por debajo del texto; donde un escenario es muy cargado (casa Ter Beurse, avenida,
  primeras bolsas) se añadieron paneles de fondo para que el texto se lea.
- La tarjeta «Familia Van der Burse» tiene una ventana para que se vea el escudo 3D (que vuela desde la lámina anterior).
- La crisis de 1792 oscurece el fondo a rojo para que el «pánico» se note.
- Algunos textos secundarios (subetiquetas, referencias, descripciones del pergamino) quedaron entre 19 y 23 px,
  por debajo del mínimo de 24 px propuesto; el contraste no se midió con herramienta.
