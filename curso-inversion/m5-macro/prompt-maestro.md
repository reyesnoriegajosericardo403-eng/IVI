# Prompt maestro — InValue · Módulo 5 · Parte 1 «Análisis macroeconómico» (v1)

> Versión mejorada del pedido del autor (2026-12-12): «Vamos con el módulo 5. Son 3 presentaciones: macro, después
> fundamental y al último técnico. Dinámica “Efecto dominó”: equipos de dos, la ruleta elige 4 equipos (4
> participaciones; las 2 primeras en ciclos económicos); en 5 minutos arman un escenario con nodos: la situación y al
> menos 4 nodos (sociedad, empresas, tu portafolio y tus finanzas personales). Va entre el “qué es” y el “cómo impacta”
> de cada tema principal. Cada “cómo impacta” debe ser dinámico: que yo pueda mover variables y se vea, casi como
> película y con números, cómo les afecta más o menos a empresas, acciones y bonos. Todo con explicaciones gráficas.
> Al inicio, botones para escoger los temas complementarios; un botón para regresar al inicio y saltar a la escena
> que quiera. Crea una obra de cinematografía explicativa».
> Reglas fijas heredadas: `curso-inversion/ESTILO.md`. Todo lo que ya funciona en M1–M4 se conserva.

**ROL.** Director de fotografía y animación + economista que explica macro a principiantes con simuladores en vivo +
diseñador de experiencias de clase.

**INSUMOS.** `Modulo_5_Parte_1_Analisis_Macroeconomico_Extenso.docx` (6 partes: ciclos, indicadores, eventos,
macro → empresa, curva de rendimientos, indicadores líderes; fuentes Fed, NY Fed, Banxico, INEGI, CFA, Conference
Board, S&P DJI, ICI, Fidelity AART, NBER, BLS) · motor del M4 (`curso-inversion/m4/deck`) · kit compartido
(`shared/dinamicas.js`, `shared/valuTalk.js`).

---

## Aprendizajes de M1–M4 (obligatorio repasarlos)

**Lo que salió bien y se repite**
- Guion único en `content.js`: `steps[i]` = una parada = una idea por clic; notas del presentador, guion PDF y
  estudio (glosario, preguntas de repaso, «datos para revisar»).
- Títulos Comfortaa 700 **estática** con trazo; cartelas Liquid Glass; nada opaco encima de una escena.
- Ritmo de cine: capítulos alternos **día / noche**, portadas con cinemascope, número gigante, barrido de luz,
  partículas por capítulo y cámara que siempre empuja.
- Primero la escena o la historia, **después los números** (M4).
- Dinámicas **dentro** de la presentación con botones que no avanzan; R / M / T; cuadrito de participaciones;
  clic en VALU → dato o pista de la escena.
- HTML único sin red; QA con capturas de cada parada; paradas == pasos; 0 errores de consola.

**Lo que salió mal y no se repite**
- M3 monótono (mismo fondo y cámara): cada capítulo debe sentirse distinto sin leer.
- Fondos crema, pines o detalles chiquitos que no se ven en proyector: blanco limpio, piezas grandes con contorno.
- Comfortaa variable (picos en las letras).
- Atajos R / M / T que se disparaban al escribir en una calculadora (M4): **todo campo editable o deslizador
  bloquea los atajos y el avance**.
- VALU «plástico chafa» y VALUs del set deslavados de día (ya resuelto: no tocar el modelo).
- El cuadrito de participaciones tapaba el botón «i»: ningún control flotante nuevo se encima con otro.
- Datos del documento tomados sin verificar: **cada número se recalcula**; lo dudoso va a «Datos para revisar».
  Ejemplo ya detectado: el documento dice que Φ(0.20) ≈ 55 %, pero Φ(0.195) = 57.7 % → la presentación dice ≈ 58 %.
- Texto encimado con el título o con VALU; texto menor a 22 px.

---

## Estructura · «La ciudad de la economía»

Hilo visual: una **ciudad en miniatura** (3D) donde vive la economía: nueve torres de sectores (consumo
discrecional, tecnología, industriales, financieras, energía, materiales, consumo básico, salud y servicios
públicos), el banco central, una fábrica, un puerto y una casa (tus finanzas). Las torres crecen o se encogen con el
precio de sus acciones; las ventanas se encienden con la actividad. En cada escena «Cómo impacta» la ciudad reacciona
y un **tablero de cristal** muestra los números.

| Cap. | Ambiente | Contenido (temario original = siempre · ★ = complementario, se activa en el selector) |
|---|---|---|
| 0 Apertura | navy | Portada · Mapa del Módulo 5 (macro → fundamental → técnico) · **Selector de temas** · ¿Por qué macro? (la empresa no vive en el vacío) |
| 1 Ciclos económicos | día | Qué es · Las 4 fases · **Dominó equipos 1 y 2** · **Simulador del ciclo** · Reloj y rotación sectorial · 2008 · Recuperación · Advertencia |
| 2 Indicadores | noche | Portada · ★ Sorpresa vs. consenso · PIB (qué es · ★ real y brecha · dominó · simulador) · Inflación (qué es · dominó · simulador · ★ política fiscal) · Tasas (qué es · tasa real · dominó · simulador · ★ Era Volcker) · Desempleo (qué es · dominó · simulador) · ★ Cinco crisis · ★ Efecto Tequila |
| 3 Eventos | día | Portada · Geopolítica (qué es · dominó · simulador del petróleo) · Regulación · Recompras (simulador de UPA) · Flujos de fondos (simulador) · 2022: todo junto |
| 4 Macro → empresa | noche | Portada · Cadena de transmisión · Cíclicos, defensivos y sensibles · Dos preguntas (simulador pricing power / apalancamiento) · La Espiga frente al alza de tasas · ¿Viento de cola o de frente? |
| 5 ★ Curva de rendimientos | día | Qué es · Normal e invertida · Simulador Estrella–Mishkin · Historial y falsos positivos · Qué hacer |
| 6 ★ Indicadores líderes | noche | Qué son · Los 10 del LEI · Simulador de tiempos · Recesiones del NBER |
| 7 Cierre | navy | Tablero del analista (tabla maestra) · Tres preguntas · Lo que sigue · Referencias · FIN |

### Simuladores («Cómo impacta»): reglas
1. Controles grandes (deslizadores y botones de escenario) a la izquierda; ciudad 3D y tablero con resultados.
2. **Modelos explícitos y verificables** (marcados como ilustrativos):
   - Bonos: precio exacto por flujos descontados (CETE 28 d, Bono M 3 y 10 años, bono 30 años).
   - Acciones: valuación P = F / (r − g) con r = tasa libre + prima; crecimiento y prima por sector (tecnología,
     larga duración, sufre más con tasas altas), más un canal de utilidades por sensibilidad al ciclo.
   - PIB: ventas por sector con elasticidades (cíclicos > 1, defensivos < 1); desempleo con la ley de Okun.
   - Inflación: poder de compra, tasa real (Fisher), márgenes con y sin poder de fijación de precios, reacción del
     banco central (meta 3 % ± 1).
   - Tasas: cobertura de intereses de La Espiga (230,000 ÷ intereses), pago mensual de una hipoteca, rendimiento de
     CETES.
   - Curva: P(recesión) = Φ(−0.5333 − 0.6330 × spread), umbral 30 %.
3. Cada clic de la narración mueve el simulador a un escenario (para contar la película) y el instructor puede
   moverlo a mano en cualquier momento; «Restablecer» vuelve al escenario base.
4. Todo cambio se anima (contadores, torres, curvas), nunca salta.

### Dinámica «Efecto dominó»
- Equipos de dos; la ruleta elige **4 equipos** en toda la clase (4 participaciones; **las 2 primeras en ciclos**).
- Va **entre el «qué es» y el «cómo impacta»** de cada tema principal (ciclos ×2, PIB, inflación, tasas, desempleo,
  geopolítica); el instructor decide en cuáles usa las otras dos.
- Escena: ficha de situación, 5 minutos, ruleta y tablero de fichas de dominó editable: la situación cae y empuja
  4 fichas obligatorias (sociedad · empresas · tu portafolio · tus finanzas) + fichas extra; contador «Participación
  n de 4»; premio al equipo. Después viene el simulador: ahí se ve qué pasa «en realidad».

### Selector de temas e índice
- Al inicio: los temas del temario fijos y 8 temas complementarios como botones (apagados por defecto). Los
  apagados se saltan solos al avanzar; se guardan en el navegador.
- Botón **«Índice»** siempre visible: regresa al selector, prende o apaga temas y salta a cualquier escena.

**Aceptación.** HTML único sin red · paradas == pasos · atrás correcto · 0 errores · texto ≥ 22 px · nada encimado ·
cada simulador responde a mano y con los clics · los números de los simuladores coinciden con las fórmulas ·
saltar temas apagados funciona hacia adelante y hacia atrás.

## Entrega
HTML único, guion PDF, zip + LEEME, artefacto nuevo, `LINKS-PRESENTACIONES.md`, `PENDIENTES-PRESENTACIONES.md`
(sección M5), `ESTILO.md` (simuladores, dominó, índice), `06-pendientes.md`, explorador, commit y push.

### Decisiones tomadas sin preguntar (se pueden cambiar)
- Valor de cada participación del dominó: **$15 por equipo** (como desde el M2); presupuesto de la clase $60.
- La ruleta elige a un alumno y **pasa su equipo** (no hace falta capturar parejas).
- Temas complementarios: sorpresa vs. consenso, PIB real y brecha, política fiscal, Era Volcker, cinco crisis,
  Efecto Tequila, curva de rendimientos e indicadores líderes. Todo lo demás es temario fijo.
- Situaciones del dominó propuestas por Claude (editables en `content.js`).
