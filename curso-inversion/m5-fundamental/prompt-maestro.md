# Prompt maestro — InValue · Módulo 5 · Parte 2 «Análisis fundamental» (v1)

> Versión mejorada del pedido del autor (2026-12-13): «Sigamos con la parte dos. Todavía no tengo pensada la
> dinámica; mientras, crea la presentación como hemos venido haciendo las anteriores, vigilando que sea correcto y
> evitando errores en todos los aspectos. Crea una escena cinematográfica explicativa de esta segunda parte del
> módulo 5. En cuanto tenga la dinámica te la digo para que la integres».
> Reglas fijas heredadas: `curso-inversion/ESTILO.md` (títulos, Liquid Glass, día/noche, simuladores, Índice).
> Todo lo que funciona en M1–M4 y en la Parte 1 se conserva.

**ROL.** Director de fotografía y animación + analista fundamental (CFA) que explica a principiantes con un caso
conocido + diseñador de experiencias de clase.

**INSUMOS.** `Modulo_5_Parte_2_Analisis_Fundamental_Extenso.docx` (7 partes: entender el negocio, razones
financieras, DCF, decisión/tesis, ★ cinco fuerzas de Porter, ★ gobierno corporativo, ★ múltiplos; fuentes Buffett,
Graham, Osterwalder, Morningstar, Damodaran, Sharpe, Porter, OCDE, Shiller, Lynch) · motor de la Parte 1
(`curso-inversion/m5-macro/deck`: simuladores, selector de temas, Índice) · sets del M4 (panadería La Espiga,
balanza, caja) · kit compartido (`shared/`).

---

## Aprendizajes (obligatorio repasarlos antes de escribir una línea)

**Se repite**
- Guion único en `content.js` (una idea por clic) → notas, guion PDF y estudio salen de ahí.
- Primero la escena o la historia, **después** los números; cada número con su contador.
- Cada herramienta cuantitativa tiene su **simulador** («Cómo impacta»): palancas grandes, resultados animados,
  cada clic mueve las palancas como película y el instructor las mueve a mano entre clics.
- Selector de temas al inicio (complementarios apagados se saltan) + botón **Índice** (G · I) en todas las escenas.
- Capítulos con ambientes distintos (día / noche, color propio), portadas con cinemascope y número gigante.
- HTML único sin red · paradas == pasos · 0 errores · QA con capturas de cada parada y prueba de interacción.

**No se repite (errores que ya pasaron)**
- Números del documento sin recalcular. En la Parte 1 el documento decía 55 % y era 57.7 %. **Aquí ya se
  detectaron** (ver «Verificación»): escenarios del DCF que no salen con sus propios supuestos y redondeos.
- Paneles de vidrio translúcido sobre la escena 3D que dejan ver manchas: paneles de datos con vidrio casi sólido.
- Tarjetas o globos de VALU encima de textos; elementos fijos nuevos sin su regla `#stage > .clase`.
- Clases CSS que chocan entre escenas (`.sim`, `.tg`, `.opt`): prefijos propios.
- `.why` con texto antes del primer `<b>` (el primer `<b>` es el encabezado).
- Simuladores que al llegar saltando muestran el estado inicial: usar el escenario acumulado del paso.

---

## Hilo · «La Espiga bajo la lupa»

VALU, ahora **analista con lupa y corbata**, abre el **expediente** de La Espiga (la panadería del M4, mismas
cifras) y lo llena pregunta por pregunta hasta la decisión final. De la ciudad de la economía (Parte 1) bajamos a
una sola empresa: *bottom-up*.

| Cap. | Ambiente | Contenido (temario = siempre · ★ = complementario, apagado de inicio) |
|---|---|---|
| 0 Apertura | navy | Portada (La Espiga de noche) · Del clima a la empresa (top-down vs bottom-up) · **Selector de temas** · ¿Cuánto vale y cuánto cuesta? (el expediente, SPIVA) |
| 1 Entender el negocio | día · panadería | Portada · Precio vs. valor (Mr. Market) · **Sim. margen de seguridad** · ¿Cómo gana dinero? (cascada) · **Sim. la cascada en vivo** · ★ Canvas · El foso (5 moats) · **Sim. foso y ROIC** · ★ Dónde investigar (10-K, reporte anual) |
| 2 ★ Cinco fuerzas de Porter | atardecer · castillo | Portada · Las cinco fuerzas · **Sim. las cinco fuerzas** · La Espiga frente a las fuerzas |
| 3 Calidad: razones | noche turquesa · balanza | Portada · La Espiga en números · Liquidez · Endeudamiento · Eficiencia · Rentabilidad · **Sim. tablero de salud** · DuPont · **Sim. tres caminos al mismo ROE** · ★ Métricas por sector |
| 4 ★ Gobierno corporativo | lila | Portada · Qué es (OCDE) · **Sim. tarjeta de gobierno** · Señales de alerta y Enron · El inversionista también vota (proxy, activismo, sostenibilidad, código CCE) |
| 5 Valuación DCF | día hielo · río del tiempo | Portada · Un peso de mañana vale menos hoy · Qué necesita y por qué se usa · 6 pasos · ★ **Sim. CAPM y WACC** · La Espiga paso a paso · **Sim. DCF en vivo** · Sensibilidad y escenarios · Cómo usarlo · ★ Dónde encontrarlo |
| 6 ★ Múltiplos | noche índigo | Portada · P/E, EV/EBITDA, P/B · **Sim. comparables** · PEG y CAPE · Sectores y DCF vs. múltiplos |
| 7 La decisión | noche ámbar · panadería | Portada · Seis preguntas · La tesis de La Espiga · **Sim. ¿compro, mantengo o vendo?** |
| 8 Cierre | navy | Caja de herramientas · Fórmulas · Lo que sigue + fuentes · FIN |

### Sets 3D
Panadería La Espiga (M4) · balanza del Balance General (M4) · caja con tuberías (M4) · ciudad (Parte 1) · **castillo
con foso** (nuevo: el ancho del foso crece con cada ventaja; cinco arietes = cinco fuerzas) · **río del tiempo**
(nuevo: pilas de monedas de los años 1–5 y el valor terminal que se encogen al traerlas a hoy).

### Simuladores (modelos explícitos; los ilustrativos se rotulan así)
- Margen de seguridad = (valor − precio) ÷ valor; precio = valor × (1 + ánimo de Mr. Market).
- Cascada: ventas = 1,200,000 × (1 + vol) × (1 + precio); costo = 690,000 × (1 + vol) × (1 + 0.6 × harina);
  gastos 280,000 → utilidad de operación (base 230,000).
- Foso: ROIC(t) = WACC + (18.3 % − WACC) · e^(−λt), λ baja con cada fuente de ventaja (ilustrativo).
- Razones: préstamo nuevo, tasa de la deuda, inventario a crédito y utilidad de operación mueven RC, PA, D/C, CI,
  rotación, ROE y ROIC con semáforos de los rangos del documento.
- DuPont: margen × rotación × multiplicador = ROE (La Espiga 11.96 % × 1.21 × 1.59 = 23.0 %).
- DCF: FCF₀ 53,500, crecimiento, WACC y g → valor presente año por año + valor terminal de Gordon.
- CAPM/WACC: Ke = Rf + β (Rm − Rf); WACC con escudo fiscal (insumos propuestos que dan ≈ 10 %).
- Porter, gobierno y múltiplos: tableros ilustrativos con presets del documento.
- Decisión: regla explícita de margen de seguridad frente al caso base y al pesimista.

### Verificación de cifras (hecha antes de construir)
- Razones: RC 2.96 · PA 1.99 · D/C 0.59 · CI 9.2 · rotación 5.3 · ROE 23.0 % · ROIC 18.3 % · DuPont 23.0 % ✔.
- DCF base: suma VP 239,695 · VT 1,053,470 · VP del VT 654,122 · **total 893,817** (el documento redondea a
  893,900; diferencia de redondeo) · VT ≈ 73 % del total ✔ · margen de seguridad a 700,000 = 21.7 % ✔.
- Sensibilidad (WACC 8–12 %, g 2–4 %) coincide con el gráfico 7 del documento ✔.
- **Escenarios: el documento dice pesimista ≈ 650,000 y optimista ≈ 1,180,000; con sus supuestos (sólo cambia el
  crecimiento: 2 % y 10 %) dan ≈ 754,200 y ≈ 1,054,700.** La presentación usa los valores calculados y lo avisa.
- El documento trata el valor DCF como valor de las acciones (P/B 1.43); en rigor, con WACC sale el valor de la
  empresa y habría que restar la deuda neta (96,500). Se respeta la simplificación y se anota.
- Referencias del documento al «Módulo 6» (SPIVA, Sharpe, beta): ese módulo aún no se da → «lo verás en el Módulo 6».

### Dinámica
Pendiente de que el autor la defina. Quedan listos el cuadrito de participaciones ($15), R / M / T y espacio en el
guion para insertarla.

**Aceptación.** HTML único sin red · paradas == pasos · atrás correcto · 0 errores · texto ≥ 22 px · nada encimado ·
cada simulador responde a mano y con los clics · cada número recalculado · temas apagados se saltan.

## Entrega
HTML único, guion PDF, zip + LEEME, artefacto nuevo, `LINKS-PRESENTACIONES.md`, `PENDIENTES-PRESENTACIONES.md`
(sección M5 · Parte 2), `06-pendientes.md`, explorador, commit y push.
