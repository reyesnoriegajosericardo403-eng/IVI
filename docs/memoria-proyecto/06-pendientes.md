# Pendientes y decisiones abiertas

Ver también: [[README|Índice]]

## Checklist de pendientes (actualizada 2026-10-05)

Esta lista la lee el **explorador del grafo** (`graphify-out/explorer.html`, pestaña «Pendientes») y
cada punto se liga a sus archivos en el mapa. Formato de cada línea:
`- [ ] **Título** — detalle · requiere: Mac, iPhone · archivos: ruta1, ruta2` (`[x]` = hecho). Al
cerrar un pendiente solo hay que cambiar `[ ]` por `[x]` y regenerar el mapa
(`python3 scripts/graphify-explorer/build.py`). Etiquetas de `requiere` usadas: **Mac**, **iPhone**,
**Android**, **Supabase web** (se hace desde el navegador/iPad), **Tu decisión**, **Claude**.

### Curso de inversión — Módulo 1, presentación cinemática (2026-12-08)

- [ ] **Mejoras guardadas para las presentaciones (por módulo y categoría)** — la lista completa está en `curso-inversion/PENDIENTES-PRESENTACIONES.md` (M1: resueltos el 2026-12-11 — sólo queda confirmar la tasa de CETES el día de la clase · M2: dinámicas integradas el 2026-12-11; quedan verificar datos de GBM, horarios e IPAB, textos interpretados, materiales de las dinámicas (cuestionario, enlaces y activo del ejercicio), réplica de la app con capturas, ensayo · M3: niveles orientativos, cifras y ejemplos con nombre, «seguras por diseño», lámina 3, ensayo). · requiere: Claude · archivos: curso-inversion/PENDIENTES-PRESENTACIONES.md
- [ ] **Revisar a VALU definitivo en las 4 presentaciones (2026-12-12)** — forma y color de la hoja de referencia, piel mate, gira la cabeza, más reacciones y se duerme; clic en VALU → dato, pista o reto de la escena (textos en `tips.js`, dime si quieres cambiar alguno); desde el M2, cuadrito movible de participaciones arriba a la derecha. Si quieres usar el conector lupa.art, conéctalo en claude.ai → Personalizar → Conectores y abre una sesión nueva. · requiere: Tu decisión · archivos: curso-inversion/m1/deck/src/world/valuModel.js, curso-inversion/m1/deck/src/tips.js, curso-inversion/shared/valuTalk.js, curso-inversion/shared/dinamicas.js
- [ ] **Revisar la versión 2 de la presentación (2026-12-10)** — VALU ya sigue la forma de `VALU_blender.py`; títulos en letra redonda y esponjosa; mapas azules con acercamiento y resaltado; viaje de la VOC con puertos, flotas, guerras, piratas y marineros VALU enojados → felices tras la IPO; escena oro → contrato (títulos valor) → acción (título de propiedad); pastel 3D cerrado; Reforma recta y réplica del Centro Bursátil. Dime qué ajustar. · requiere: Tu decisión · archivos: curso-inversion/m1/deck/src/world/valuModel.js, curso-inversion/m1/deck/src/world/vocoffice.js, curso-inversion/m1/deck/src/world/avenue.js, curso-inversion/m1/deck/src/world/globe.js
- [ ] **¿Tienes la fuente Arista Pro Bold con licencia?** — si la pasas (archivo .otf/.woff2), sustituye a la equivalente libre en todos los títulos; si no, se queda Comfortaa 700 engordada (regla en `curso-inversion/ESTILO.md`). · requiere: Tu decisión · archivos: curso-inversion/ESTILO.md, curso-inversion/m1/deck/build.mjs, curso-inversion/m1/deck/style.css
- [ ] **Revisar los datos marcados antes de la clase** — al final del PDF de guion viene la lista (Filadelfia 1790, Van der Burse siglo XIII, «3 meses» de viaje, moneda del certificado de la VOC, montos de participaciones, pantallas actuales de GBM). Dime qué cambiar y lo ajusto. · requiere: Tu decisión · archivos: curso-inversion/m1/deck/src/content.js, curso-inversion/m1/documentos/InValue-M1-Guion-y-estudio.pdf
- [ ] **Ensayar la presentación en el iPad y en el proyector o pantalla de la clase** — abrir el enlace publicado, recorrer las 100 paradas, probar F (pantalla completa) y Q (calidad ligera) si va lenta, y las dinámicas (R ruleta, M marcador, T temporizador). · requiere: iPad · archivos: curso-inversion/m1/documentos/InValue-M1-Introduccion.html
- [x] **Definir las dinámicas de clase** — resuelto 2026-12-11 con la guía del instructor: icebreaker con ruleta, «¿Dónde puedo invertir legalmente?», apertura en vivo, participaciones (marcador) y la pregunta de CETES en la estafa; teclas R / M / T. · requiere: Tu decisión, Claude · archivos: curso-inversion/m1/deck/src/slides/common.js, curso-inversion/m1/deck/src/main.js

### Curso de inversión — Módulo 2, presentación cinemática (2026-12-10)

- [ ] **Revisar la presentación del Módulo 2** — 34 escenas · 111 paradas (incluye 6 escenas de dinámicas en vivo: reflexión, lectura con relevo y ruleta, cuestionario, perfil, plataforma y práctica en casa): los 10 conceptos con escenas 3D propias (oficina de trading vs. café, reloj de arena, vía del tren vs. montaña rusa, podios de perfil, mercado de puestos, puestos de compra-venta para liquidez, torres de precio y valor, palanca, barco en tormenta), portales de noticias, TradingView, el bróker y la app de la casa de bolsa. Dime qué ajustar y lo guardo en `curso-inversion/PENDIENTES-PRESENTACIONES.md`. · requiere: Tu decisión · archivos: curso-inversion/m2/deck/src/slides/b.js, curso-inversion/m2/deck/src/slides/c.js, curso-inversion/m2/deck/src/slides/d.js
- [ ] **Verificar los datos de GBM del Módulo 2** — claves de fondos, comisiones, horarios (BMV/BIVA alineadas con Nueva York) y la nota del IPAB; la lista completa está al final de `InValue-M2-Guion-y-estudio.pdf`. · requiere: Tu decisión · archivos: curso-inversion/m2/deck/src/content.js, curso-inversion/m2/documentos/InValue-M2-Guion-y-estudio.pdf
- [ ] **Ensayar el Módulo 2 en el iPad y el proyector** — abrir el enlace de `curso-inversion/LINKS-PRESENTACIONES.md`, recorrer las 111 paradas, probar F y Q, y la ruleta, el marcador y el temporizador (R / M / T) con la lista real del grupo. · requiere: iPad · archivos: curso-inversion/m2/documentos/InValue-M2-Plataforma-y-conceptos.html

### Curso de inversión — Módulo 3, presentación cinemática (2026-12-11)

- [ ] **Revisar la presentación del Módulo 3** — 53 escenas · 195 paradas con el hilo «La galería del riesgo: del hielo al fuego»: 9 vitrinas (deuda gubernamental, corporativa, fondos indexados, ETF, FIBRAS, acciones, commodities, Forex y cripto), cada una con las 5 preguntas (qué es, cómo funciona, de dónde viene, qué me da y qué arriesgo, ejemplos), escenas 3D propias y la síntesis final. Dime qué ajustar y lo guardo en `curso-inversion/PENDIENTES-PRESENTACIONES.md`. · requiere: Tu decisión · archivos: curso-inversion/m3/deck/src/slides/a.js, curso-inversion/m3/deck/src/slides/b.js, curso-inversion/m3/deck/src/slides/c.js, curso-inversion/m3/deck/src/slides/d.js, curso-inversion/m3/deck/src/slides/e.js
- [ ] **Verificar los datos del Módulo 3** — niveles orientativos del termómetro, cifras ilustrativas (CETE $9.92, EUR/USD 1.08, USD/MXN ≈ 18), fechas y ejemplos con nombre; la lista completa está al final de `InValue-M3-Guion-y-estudio.pdf`. · requiere: Tu decisión · archivos: curso-inversion/m3/deck/src/content.js, curso-inversion/m3/documentos/InValue-M3-Guion-y-estudio.pdf
- [ ] **Ensayar el Módulo 3 en el iPad y el proyector** — abrir el enlace de `curso-inversion/LINKS-PRESENTACIONES.md`, recorrer las 195 paradas, probar F y Q. · requiere: iPad · archivos: curso-inversion/m3/documentos/InValue-M3-Instrumentos-de-inversion.html

### Curso de inversión — Módulo 4, presentación cinemática (2026-12-11)

- [ ] **Revisar la presentación del Módulo 4** — 46 escenas · 126 paradas con el hilo «Una película en tres cámaras»: la panadería La Espiga de VALUs grabada por la película (Estado de Resultados), la foto (Balance General, balanza) y la cámara de la caja (Flujo de efectivo, tres tuberías); cada capítulo termina «Ahora con números» (tabla, análisis vertical y horizontal, márgenes, EBITDA, razón circulante, puente de la utilidad al efectivo) y al final la Taquería El Buen Sazón con 7 preguntas. Dime qué ajustar y lo guardo en `curso-inversion/PENDIENTES-PRESENTACIONES.md`. · requiere: Tu decisión · archivos: curso-inversion/m4/deck/src/slides/a.js, curso-inversion/m4/deck/src/slides/b.js, curso-inversion/m4/deck/src/slides/c.js, curso-inversion/m4/deck/src/slides/d.js
- [ ] **Confirmar los datos del Módulo 4** — unidades de La Espiga (el documento dice «en miles de pesos» y la presentación los muestra en pesos), montos de la ruleta de imprevistos y valor de las participaciones de la taquería ($10 sugerido); la lista está al final de `InValue-M4-Guion-y-estudio.pdf`. · requiere: Tu decisión · archivos: curso-inversion/m4/deck/src/content.js, curso-inversion/m4/documentos/InValue-M4-Guion-y-estudio.pdf
- [ ] **Ensayar el Módulo 4 en el iPad y el proyector** — abrir el enlace de `curso-inversion/LINKS-PRESENTACIONES.md`, recorrer las 126 paradas, probar F y Q y las dinámicas (R ruleta, M marcador, T temporizador). · requiere: iPad · archivos: curso-inversion/m4/documentos/InValue-M4-Finanzas-para-inversores.html

### Curso de inversión — Módulo 5 · Parte 1, análisis macroeconómico (2026-12-12)

- [ ] **Revisar la presentación del Módulo 5 · Parte 1 (macro)** — 63 escenas · 178 paradas con todo encendido (≈ 31 min de narración con lo encendido de inicio, ≈ 44 min con todo): la ciudad 3D de la economía, un simulador en cada «cómo impacta» (ciclo, PIB, inflación, tasas, desempleo, petróleo, regulación, recompras, flujos, 2022, las dos preguntas, La Espiga, curva de la Fed y LEI), la dinámica «Efecto dominó» (4 participaciones de $15 en equipos de dos), el selector de temas complementarios al inicio y el botón «Índice» para saltar a cualquier escena. Dime qué ajustar y lo guardo en `curso-inversion/PENDIENTES-PRESENTACIONES.md`. · requiere: Tu decisión · archivos: curso-inversion/m5-macro/deck/src/slides/a.js, curso-inversion/m5-macro/deck/src/slides/b.js, curso-inversion/m5-macro/deck/src/slides/c.js, curso-inversion/m5-macro/deck/src/slides/d.js, curso-inversion/shared/navegador.js
- [ ] **Confirmar los datos del Módulo 5 · Parte 1** — el documento dice 55 % en el modelo de la Fed con −1.15 (su fórmula da 57.7 %), series históricas redondeadas, situaciones del dominó y zonas de cobertura de La Espiga; la lista está al final de `InValue-M5-1-Guion-y-estudio.pdf`. · requiere: Tu decisión · archivos: curso-inversion/m5-macro/deck/src/content.js, curso-inversion/m5-macro/documentos/InValue-M5-1-Guion-y-estudio.pdf
- [ ] **Ensayar el Módulo 5 · Parte 1 en el iPad y el proyector** — abrir el enlace de `curso-inversion/LINKS-PRESENTACIONES.md`, escoger temas al inicio, probar el Índice (G o I), mover palancas de los simuladores entre clics y el dominó (ruleta, 5 min, fichas, +$15). · requiere: iPad · archivos: curso-inversion/m5-macro/documentos/InValue-M5-1-Analisis-macroeconomico.html
- [x] **Sumar el botón «Índice» a M1–M4** — resuelto 2026-12-12: mismo código común (`curso-inversion/shared/navegador.js`), tecla G o I, «Ir al inicio»; las cuatro republicadas. · requiere: Claude · archivos: curso-inversion/shared/navegador.js, curso-inversion/m1/deck/src/main.js, curso-inversion/m2/deck/src/main.js, curso-inversion/m3/deck/src/main.js, curso-inversion/m4/deck/src/main.js
- [x] **Módulo 5 · Parte 3** — análisis técnico: resuelto 2026-12-16, documento recibido y presentación creada (ver su apartado abajo). · requiere: Tu decisión · archivos: curso-inversion/m5-macro/deck/, curso-inversion/m5-fundamental/deck/

### Curso de inversión — Módulo 5 · Parte 2, análisis fundamental (2026-12-13)

- [ ] **Revisar la presentación del Módulo 5 · Parte 2 (fundamental)** — 55 escenas · 172 paradas con todo encendido (≈ 31 min de narración con los temas de inicio, ≈ 48 min con todo), hilo «La Espiga bajo la lupa»: tienda, castillo con foso y cinco fuerzas, báscula de los estados financieros, mesa de consejo, río del tiempo del DCF, ciudad de múltiplos y la decisión final, con 11 simuladores, selector de temas e Índice. Dime qué ajustar y lo guardo en `curso-inversion/PENDIENTES-PRESENTACIONES.md`. · requiere: Tu decisión · archivos: curso-inversion/m5-fundamental/deck/src/slides/a.js, curso-inversion/m5-fundamental/deck/src/slides/b.js, curso-inversion/m5-fundamental/deck/src/slides/c.js, curso-inversion/m5-fundamental/deck/src/slides/d.js
- [ ] **Dinámica del Módulo 5 · Parte 2** — cuando la tengas pensada, dímela y la integro (el cuadrito R/M/T con $15 por participación ya está). · requiere: Tu decisión · archivos: curso-inversion/m5-fundamental/deck/src/content.js
- [ ] **Confirmar los datos del Módulo 5 · Parte 2** — el documento trae errores en los escenarios (754,169 y 1,054,714, no 650,000 y 1,180,000), redondeos del DCF (893,817 y 89.38), DCF a la empresa usado como valor de las acciones (≈ 797,300 en rigor) y otras notas; la lista está al final de `InValue-M5-2-Guion-y-estudio.pdf`. · requiere: Tu decisión · archivos: curso-inversion/m5-fundamental/deck/src/content.js, curso-inversion/m5-fundamental/documentos/InValue-M5-2-Guion-y-estudio.pdf
- [ ] **Ensayar el Módulo 5 · Parte 2 en el iPad y el proyector** — abrir el enlace de `curso-inversion/LINKS-PRESENTACIONES.md`, escoger temas al inicio, probar el Índice (G o I) y mover palancas de los simuladores entre clics. · requiere: iPad · archivos: curso-inversion/m5-fundamental/documentos/InValue-M5-2-Analisis-fundamental.html
- [x] **Reconstruir y republicar M1–M4 (Índice legible)** — resuelto 2026-12-16 (M1 v7, M2 v6, M3 v6, M4 v5). Los números de escena del Índice en capítulos azul marino se aclararon en el código común; M5 Partes 1 y 2 ya lo tienen, M1–M4 lo toman al republicarse. · requiere: Claude · archivos: curso-inversion/shared/navegador.js

### Curso de inversión — Módulo 5 · Parte 3, análisis técnico (2026-12-16)

- [ ] **Revisar la presentación del Módulo 5 · Parte 3 (técnico)** — 63 escenas · 166 paradas con todo encendido; cada herramienta en tres pasos «La idea → La ecuación dibujada → En la plataforma» (gráficas con los colores por defecto de las plataformas, sin logotipos), caso Trigal con seis señales, orden limitada, riesgo/beneficio, regla del 1 %, trailing stop, 6 simuladores y VALU «huevo». Dime qué ajustar y lo guardo en `curso-inversion/PENDIENTES-PRESENTACIONES.md`. · requiere: Tu decisión · archivos: curso-inversion/m5-tecnico/deck/src/slides/a.js, curso-inversion/m5-tecnico/deck/src/slides/d.js
- [ ] **Dinámica del Módulo 5 · Parte 3** — cuando la tengas pensada, dímela y la integro (igual que la de la Parte 2). · requiere: Tu decisión · archivos: curso-inversion/m5-tecnico/deck/src/content.js
- [ ] **Confirmar los datos del Módulo 5 · Parte 3** — RSI de Wilder (promedios entre 14 periodos), fuerza relativa como línea de cociente, gráficos del documento con picos falsos en las orillas y velas mal dibujadas, datos agregados (Wilder 1978, Aspray 1986, 25 % de aciertos con 1:3); la lista está al final de `InValue-M5-3-Guion-y-estudio.pdf`. · requiere: Tu decisión · archivos: curso-inversion/m5-tecnico/deck/src/content.js, curso-inversion/m5-tecnico/documentos/InValue-M5-3-Guion-y-estudio.pdf
- [ ] **Ensayar el Módulo 5 · Parte 3 en el iPad y el proyector** — abrir el enlace de `curso-inversion/LINKS-PRESENTACIONES.md`, escoger temas al inicio, probar el Índice (G o I) y los simuladores. · requiere: iPad · archivos: curso-inversion/m5-tecnico/documentos/InValue-M5-3-Analisis-tecnico.html

### Curso de inversión — Módulo 6, portafolio de inversión (2026-12-16)

- [ ] **Revisar la presentación del Módulo 6 (portafolio)** — 63 escenas · 200 paradas con los temas de inicio y 216 con todo (≈ 58 min de narración con lo encendido de inicio, ≈ 63 min con todo), hilo «La travesía del portafolio»: los 9 temas del documento, en su orden, como puertos de una carta náutica, cada uno en 3 o 4 partes, con Marina (ficticia), VALU capitán, 7 simuladores, selector de temas e Índice. Dime qué ajustar y lo guardo en `curso-inversion/PENDIENTES-PRESENTACIONES.md`. · requiere: Tu decisión · archivos: curso-inversion/m6-portafolio/deck/src/slides/a.js, curso-inversion/m6-portafolio/deck/src/slides/b.js, curso-inversion/m6-portafolio/deck/src/slides/c.js, curso-inversion/m6-portafolio/deck/src/slides/d.js
- [ ] **Referencias de diseño del Módulo 6** — después de ver esta primera versión, pásame tus referencias de diseño y las aplico respetando `curso-inversion/ESTILO.md`. · requiere: Tu decisión · archivos: curso-inversion/m6-portafolio/deck/style.css
- [ ] **Dinámica del Módulo 6** — cuando la tengas pensada, dímela y la integro (el cuadrito R/M/T con $15 por participación ya está). · requiere: Tu decisión · archivos: curso-inversion/m6-portafolio/deck/src/content.js
- [ ] **Confirmar los datos del Módulo 6** — SPIVA (el 65 % del gráfico 2 es de 2024 a un año), Brinson (90 % en el tiempo, no entre fondos), UPIA de 1994, Vanguard ≈ 68 % y 15–22 pb, caso 72/28 no encontrado, Daryanani +0.4 pp sin confirmar y betas por sector ilustrativas; la lista está al final de `InValue-M6-Guion-y-estudio.pdf`. · requiere: Tu decisión · archivos: curso-inversion/m6-portafolio/deck/src/content.js, curso-inversion/m6-portafolio/documentos/InValue-M6-Guion-y-estudio.pdf
- [ ] **Ensayar el Módulo 6 en el iPad y el proyector** — abrir el enlace de `curso-inversion/LINKS-PRESENTACIONES.md`, escoger temas al inicio, probar el Índice (G o I) y mover palancas de los simuladores entre clics. · requiere: iPad · archivos: curso-inversion/m6-portafolio/documentos/InValue-M6-Portafolio-de-inversion.html

### Agente de IA — activarlo (2026-10-05)

- [ ] **Agregar el secreto `GEMINI_API_KEY` en Supabase** — Dashboard → Edge Functions → Secrets → Add new secret, con la clave de aistudio.google.com/apikey (empieza con `AIza`). Opcional: `AI_ALLOWED_EMAILS` con tu correo si cualquiera puede registrarse en tu app. · requiere: Supabase web · archivos: supabase/functions/_shared/aiAgentHandler.ts, docs/memoria-proyecto/13-agente-ia.md
- [ ] **Correr la migración 0025 (uso de la IA y fechas del presupuesto)** — SQL Editor → New query → pegar `supabase/migrations/0025_ai_usage_and_budget_dates.sql` → Run. Segura de repetir. · requiere: Supabase web · archivos: supabase/migrations/0025_ai_usage_and_budget_dates.sql
- [ ] **Desplegar `ai-agent`** — GitHub → Actions → «Desplegar funciones de Supabase» → Run workflow → `ai-agent` (ya viene escrito por defecto). · requiere: Supabase web · archivos: .github/workflows/desplegar-funciones.yml, supabase/functions/ai-agent/index.ts
- [ ] **Probar la IA en el iPad** — Ajustes → IA → «Probar la IA ahora»; luego en el chat «¿en qué gasté más este mes?» y «gasté 230 en tacos en efectivo». Si guardaste tu clave antes, ahí mismo puedes quitarla para usar la integrada. Es la primera llamada real a Gemini: desde el entorno de Claude no se puede llegar a Google. · requiere: iPhone · archivos: app/ai-settings.tsx, app/(tabs)/ia.tsx
- [ ] **Decidir nivel gratuito o de pago de Gemini** — el gratuito no cuesta, pero Google puede usar el contenido para mejorar sus productos y su cuota diaria la comparten todas las personas de tu app; con facturación activa no lo usa. · requiere: Tu decisión · archivos: docs/memoria-proyecto/13-agente-ia.md
- [ ] **Decidir si los comandos simples van directo al motor local** — hoy todo mensaje pasa primero por la IA (más listo, 2–6 s y 1–3 consultas); se podría resolver al instante con el motor local lo que ya entiende con certeza y dejar la IA para lo demás. · requiere: Tu decisión, Claude · archivos: src/providers/agent/agentActionProvider.ts
- [ ] **Medir el agente con frases reales** — preparar un set sellado de preguntas y órdenes reales y medir aciertos con la IA de verdad (requiere la clave desplegada). · requiere: Claude · archivos: src/ai/agent/agentLoop.ts, scripts/golden/agente-app.cjs
- [ ] **Siguientes capacidades del agente** — respuestas en streaming, un resumen semanal proactivo («esta semana gastaste…») y, si lo quieres, que la memoria viaje con tu cuenta. · requiere: Tu decisión, Claude · archivos: src/ai/agent/memory.ts, src/ai/agent/tools.ts

### Notificaciones push — despliegue en Supabase

- [x] **Migraciones 0020 y 0021 corridas** — SQL Editor, hecho el 2026-10-02. Crea `push_subscriptions`, `notification_settings`, `notification_log` y agrega `product`, `annual_rate`, `term_days`, `maturity_date` a `investments` (además de corregir el check de `asset_class`). · requiere: Supabase web · archivos: supabase/migrations/0020_push_notifications.sql, supabase/migrations/0021_investment_institutions.sql
- [x] **Secretos de Edge Functions puestos** — `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` y `CRON_SECRET` (2026-10-02). Si algún día se cambian las llaves VAPID, cada teléfono tiene que volver a activar los avisos. · requiere: Supabase web · archivos: supabase/functions/push-notify/index.ts, supabase/functions/_shared/webpush.ts
- [x] **Cron horario programado** — `valu-push-hourly` (minuto 5 de cada hora), `select cron.schedule` devolvió `1` el 2026-10-02. El `CRON_SECRET` quedó escrito dentro del cron: si se rota el secreto hay que `cron.unschedule('valu-push-hourly')` y programarlo de nuevo. · requiere: Supabase web · archivos: supabase/README.md
- [x] **Desplegar la función push-notify (se hace con el flujo de GitHub del siguiente punto, sin Mac)** — correr `npx supabase functions deploy push-notify --no-verify-jwt` (antes `npx supabase login` y `npx supabase link --project-ref utgwmwlqepevyzgoaato`). Mientras no se haga: el botón «Activar avisos» de la app no funciona (la app le pide la llave pública a esta función) y el cron de cada hora le pega a una función que aún no existe, así que no se envía nada. · requiere: Mac · archivos: supabase/functions/push-notify/index.ts, supabase/functions/_shared/webpush.ts
- [x] **Alternativa para desplegar sin Mac** — construida el 2026-10-04: workflow «Desplegar funciones de Supabase» (`.github/workflows/desplegar-funciones.yml`, manual desde GitHub → Actions → Run workflow). Falta el paso siguiente (crear el token). · requiere: Claude · archivos: supabase/README.md
- [x] **Crear el token y desplegar `push-notify` desde el iPad** — (1) Supabase → Account → Access Tokens → «Generate new token»; (2) GitHub → repositorio → Settings → Secrets and variables → Actions → New repository secret, nombre `SUPABASE_ACCESS_TOKEN`, pegar el token; (3) GitHub → Actions → «Desplegar funciones de Supabase» → Run workflow (función `push-notify`). Reemplaza al punto «Desplegar la función push-notify» (que pedía Mac). Necesario también para los avisos de P3. · requiere: Supabase web, Tu decisión · archivos: supabase/functions/push-notify/index.ts, supabase/README.md
- [x] **Confirmar si `ai-relay` ya está desplegada** — resuelto el 2026-10-05: nunca se desplegó (el flujo solo desplegó push-notify) y además usaba `gemini-2.0-flash`, retirado por Google el 1 de junio de 2026. Se reemplazó por el agente `ai-agent`. Ver docs/memoria-proyecto/13-agente-ia.md. · requiere: Claude · archivos: supabase/functions/ai-agent/index.ts, src/ai/agent/transport.ts
- [ ] **Probar los avisos en un iPhone real (mañana o pasado)** — push-notify ya está desplegado. iOS 16.4 o superior, VALU en la pantalla de inicio; los avisos se piden solos en el primer toque tras iniciar sesión (o Ajustes → Notificaciones → interruptor «Recibir avisos») y «Enviar prueba» reintenta sola hasta 4 veces. Falta confirmar en hardware que llegan, y también un recordatorio con insistencia y los de tarjeta. · requiere: iPhone · archivos: app/notificaciones.tsx, public/sw.js, src/services/notifications/
- [ ] **Probar los avisos en un Android real** — Chrome, mismo flujo que en iPhone. Depende de desplegar push-notify. · requiere: Android · archivos: app/notificaciones.tsx, public/sw.js
- [ ] **Probar instalación y micrófono en Android real** — el service worker de «red primero» para el manifest y el permiso explícito del micrófono se verificaron solo en Chromium de escritorio. Si falla, anotar el mensaje exacto. · requiere: Android · archivos: public/sw.js, src/ai/

### Inversiones por institución

- [ ] **Confirmar datos del catálogo en las fuentes oficiales** — comisiones de Kuspit, tope de Mercado Pago, niveles de Bitso y mínimo por operación de GBM (la investigación solo pudo leer extractos de búsqueda). Las tasas de ahorro cambian cada pocas semanas: revisar `asOf` de cada producto. · requiere: Claude · archivos: src/data/institutions.ts, docs/memoria-proyecto/07-instituciones-inversion.md
- [ ] **Decidir si la Liquidez se vuelve una cuenta real** — hoy comprar/vender mueve el «efectivo disponible» del producto, no una `Account` del usuario (auditoría #54/#55). · requiere: Tu decisión · archivos: src/store/investmentActions.ts, src/utils/investmentModels.ts

### Decisiones y deuda de producto abiertas

- [ ] **Ajuste de saldo de cuenta: ¿asiento o sobrescribir?** — hoy desde Patrimonio se pone `balance` directo y solo se audita (operación #15 de la auditoría). Decidir si se corrige en P2. · requiere: Tu decisión · archivos: src/store/useAppStore.ts
- [ ] **Código muerto detectado** — `unassignPeriod` y `removeBudgetAssignment` no las llama ninguna pantalla; tampoco existe «restaurar cuenta archivada». Conectarlas o borrarlas. · requiere: Tu decisión · archivos: src/store/useAppStore.ts
- [x] **Decidir si el chat registra un gasto suelto («gasté 200 en tacos»)** — resuelto con el agente (2026-10-05): con IA, el chat propone el gasto (la categoría la pone el motor local) y tú confirmas; sin IA, sigue la captura. · requiere: Tu decisión · archivos: src/ai/agent/modelActions.ts
- [x] **Sincronizar la memoria de correcciones (mapeo personal)** — código listo el 2026-10-04 (tabla `category_mappings`, repositorio, cola de sincronización, mezcla por «gana la más reciente», pantalla de Privacidad y exportación de datos al día). Falta correr la migración (siguiente punto). · requiere: Claude · archivos: src/services/sync/SyncEngine.ts, src/services/supabase/repositories.ts, src/store/useAppStore.ts, app/privacidad.tsx
- [x] **Correr la migración 0022 en Supabase (lo aprendido viaja con la cuenta)** — SQL Editor → New query → pegar `supabase/migrations/0022_category_mappings.sql` completo → Run (debe decir «Success»). (Corrida el 2026-10-04: ya existía.) Mientras no se corra, la app funciona igual: lo aprendido se queda en el dispositivo y espera en la cola, sin perderse. · requiere: Supabase web · archivos: supabase/migrations/0022_category_mappings.sql, docs/memoria-proyecto/04-migraciones-supabase.md
- [x] **Columnas en Supabase para `dayOfMonth`, `dayOfWeek` y `oneTimeDate` del presupuesto** — código hecho el 2026-10-05 (migración 0025; la app solo las manda si tienen valor). Falta correr la 0025 (punto de arriba). · requiere: Claude · archivos: supabase/migrations/0025_ai_usage_and_budget_dates.sql, src/services/supabase/mappers.ts
- [ ] **Pérdida de datos al forzar el cierre en iOS (mitigado, no resuelto)** — las 3 defensas reducen la carrera pero ninguna solución solo-JS la cierra al 100%. Si sigue pasando, considerar app nativa. · requiere: iPhone · archivos: src/services/sync/

### Hoja de ruta de Fase 2

- [x] **P1 · Golden set + ampliar catálogo** — hecho el 2026-10-03: 984 casos + frases frescas, catálogo 864→3,123 claves, 94.9% en frases nuevas selladas (ver docs/memoria-proyecto/08-golden-set-resultados.md). · requiere: Claude · archivos: src/ai/localParser.ts, src/data/keywordPacks/base.ts, scripts/golden/
- [x] **P1b · Catálogo de ≈19 mil palabras, 14 categorías / 178 subcategorías** — hecho el 2026-10-03: pareja/roomies, tarjetas y bancos, impuestos y trámites, hogar, comida, transporte, salud, familia, ocio, trabajo, ahorro/inversión. Índice 53× más rápido, construcción en trozos, léxico de conceptos para futuras funciones. 93.4% y 90.2% en frases nuevas selladas (Fresco 4 y 5). · requiere: Claude · archivos: src/data/keywordPacks/index.ts, src/data/categories.ts, src/data/conceptLexicon.ts, src/ai/localParser.ts, src/ai/concepts.ts
- [ ] **Escribir Fresco 6 (próxima medición honesta)** — ≈120 frases nuevas, de preferencia dictadas por personas reales; correrlo una sola vez. Los Frescos 2, 4 y 5 ya se corrigieron mirando sus fallas y no miden nada. · requiere: Claude, Tu decisión · archivos: scripts/golden/fresh3.cjs, scripts/golden/run-golden.cjs
- [ ] **Ordenar por relevancia la búsqueda de categorías de la interfaz** — con ≈19 mil palabras, el buscador manual de categorías puede devolver demasiadas coincidencias; ordenarlas por mejor coincidencia en vez de por orden del catálogo. · requiere: Claude · archivos: src/data/categories.ts, app/capture.tsx
- [ ] **Conectar `detectConcepts` en P2/P3** — las etiquetas de modalidad (pareja, roomies, a plazos, recurrente…) existen pero ninguna pantalla las usa todavía; el planificador multi-acción es el primer consumidor natural. · requiere: Claude · archivos: src/ai/concepts.ts, src/data/conceptLexicon.ts
- [ ] **Medir el arranque del índice en un teléfono real** — en el contenedor son ≈300 ms en trozos (pausa máxima 13 ms); en un iPhone/Android de gama baja puede ser varias veces más. Si molesta, precalcular o comprimir el índice (idea de Fase 3). · requiere: iPhone, Android · archivos: src/ai/localParser.ts, app/_layout.tsx
- [ ] **Revisar las frases protegidas cuando aparezcan fallas** — `protegidas.ts` guarda los desempates que la poda automática nunca borra; cada falla real nueva debe terminar como frase protegida o palabra débil, no como más plantillas. · requiere: Claude · archivos: src/data/keywordPacks/protegidas.ts, scripts/golden/packs.cjs
- [x] **P2 · Planificador multi-acción + ejecutor seguro con confirmación e idempotencia** — hecho el 2026-10-04: hasta 6 acciones por mensaje con un solo «mantén para confirmar», aclaraciones, vista previa de saldos, ejecutor idempotente con auditoría, fechas en español, acciones nuevas (17 tipos), catálogo en segundo plano y lo aprendido en la nube. Fechas sellado 93.8 %, planificador sellado 87.3 % (primera corrida). Ver docs/memoria-proyecto/09-p2-planificador-fechas-y-catalogo-en-segundo-plano.md. · requiere: Claude · archivos: src/ai/planner.ts, src/ai/planExecutor.ts, src/ai/dates.ts, src/store/useAppStore.ts, src/components/ChatPlanCard.tsx
- [x] **Pasos que dependen de lo creado en el mismo mensaje** — hecho el 2026-10-04 con ids virtuales (`virtual:account:<nombre>`): «crea la cuenta X y transfiere a X» es un plan de 2 pasos; probado de punta a punta con el store. · requiere: Claude · archivos: src/ai/virtualIds.ts, src/ai/planner.ts, src/store/useAppStore.ts
- [x] **Acción «pagar deuda» (operación #46)** — hecho el 2026-10-04 (`pay_liability`, `settle_liability`, cobrar lo que te deben, cuotas) en el chat y en Patrimonio. · requiere: Claude · archivos: src/ai/actionCatalogP3.ts, src/utils/debts.ts, src/store/useAppStore.ts
- [ ] **Catálogo remoto con versión (actualizar el vocabulario sin publicar app)** — diseño en el doc 09: bucket público de Supabase Storage + `manifest.json` {versión, versión mínima de la app, paquetes con hash}; `installKeywordPacks` ya es seguro entre versiones. Decidir si se hace ya o con las tiendas (P5). · requiere: Tu decisión, Supabase web · archivos: src/data/catalogLoader.ts, src/data/categories.ts
- [ ] **Cargar cada pantalla solo al abrirla (rutas asíncronas de Expo Router)** — la siguiente palanca de peso: con P3 el paquete inicial pasó de 793 a 835 KB (presupuesto subido a 880 KB). Ojo: pide precalentar la caché para no perder las pantallas sin conexión. Medir con `npm run size` antes y después. · requiere: Claude · archivos: app/_layout.tsx, scripts/size-report.cjs
- [ ] **Exigir la revisión automática antes de unir a la rama principal** — el workflow «Revisión automática» (tipos, `npm test`, `npm run size`) ya corre en cada subida; falta activar la protección de rama en GitHub (Settings → Branches). · requiere: Tu decisión · archivos: package.json, scripts/size-report.cjs
- [ ] **Escribir Fresco 6 y sellados nuevos de fechas y planes con frases de otras personas** — todo lo medido hasta hoy lo escribió Claude; lo ideal son dictados reales de la beta (P5). · requiere: Claude, Tu decisión · archivos: scripts/golden/fechas-sellado.cjs, scripts/golden/planes-sellado.cjs
- [ ] **Probar P2 en un teléfono real** — plan de varios pasos, «mantener para confirmar», aclaraciones, captura con fechas, descarga del trozo del vocabulario en red lenta y sin conexión (el service worker lo guarda en caché, no se probó sin conexión). Solo se probó en Chromium con la app compilada. · requiere: iPhone, Android · archivos: app/(tabs)/ia.tsx, src/components/ChatPlanCard.tsx, public/sw.js
- [x] **P3 · Previsto vs. real, pagos recurrentes, avisos, deudas ampliadas y dividendos** — hecho el 2026-10-04 (código, pruebas y pantallas). Falta correr la migración 0023, desplegar `push-notify` y probar en teléfonos reales (siguientes puntos). Ver docs/memoria-proyecto/10-p3-previsto-recurrentes-avisos-deudas.md. · requiere: Claude · archivos: src/utils/materialize.ts, src/store/useAppStore.ts, app/avisos.tsx, app/recurrentes.tsx, src/ai/actionCatalogP3.ts
- [x] **Correr la migración 0023 en Supabase (previsto, recurrentes, avisos, deudas)** — SQL Editor → New query → pegar `supabase/migrations/0023_p3_forecast_recurring_reminders.sql` completo → Run (debe decir «Success»). Es seguro correrla más de una vez. Mientras no se corra, la app funciona en el dispositivo y lo nuevo espera en la cola de sincronización sin perderse, pero los avisos al teléfono (push) no pueden salir. · requiere: Supabase web · archivos: supabase/migrations/0023_p3_forecast_recurring_reminders.sql, docs/memoria-proyecto/04-migraciones-supabase.md
- [x] **Tarjeta de crédito: corte, pago y avisos** — hecho el 2026-10-04 (código, pruebas y pantalla). Ver docs/memoria-proyecto/11-tarjeta-de-credito.md. · requiere: Claude · archivos: src/utils/creditCard.ts, app/tarjetas.tsx, src/components/p3/CardPanel.tsx, src/store/useAppStore.ts
- [x] **Correr la migración 0024 en Supabase (fechas de tarjeta)** — SQL Editor → New query → pegar `supabase/migrations/0024_credit_card_dates.sql` completo → Run. Hazlo DESPUÉS de la 0023 (la 0023 ahora también trae `auto_settled`; si ya la corriste antes de hoy, vuelve a correrla: es segura). · requiere: Supabase web · archivos: supabase/migrations/0024_credit_card_dates.sql, docs/memoria-proyecto/04-migraciones-supabase.md
- [ ] **Compras a meses sin intereses (MSI) en la tarjeta** — hoy no se modelan: el pago «para no generar intereses» sale de lo registrado. · requiere: Tu decisión, Claude · archivos: src/utils/creditCard.ts, src/utils/debts.ts
- [ ] **Probar P3 en un teléfono real** — crear un pago recurrente, confirmar un previsto, un aviso con «insistir 3 veces» (push al teléfono, silencio nocturno, posponer), descargar el `.ics`, pagar una deuda con cuotas. Incluye el corte y el pago de una tarjeta. Solo se probó con herramientas y en Chromium. · requiere: iPhone, Android · archivos: app/avisos.tsx, app/recurrentes.tsx, app/tarjetas.tsx, supabase/functions/push-notify/index.ts, src/utils/ics.ts
- [ ] **Medir el chat de P3 con dictados reales** — las 75 frases selladas las escribió Claude (88.4 % y 84.4 % en la primera corrida, luego contaminadas al corregir). Falta una medición con frases de personas reales (beta, P5). · requiere: Claude, Tu decisión · archivos: scripts/golden/p3-chat-sellado.cjs, scripts/golden/p3-chat-sellado2.cjs
- [ ] **Transferencias programadas por chat y repeticiones con varios días de la semana** — hoy «transfiere… el lunes» se explica y no se programa; desde las pantallas sí se pueden varios días. · requiere: Claude · archivos: src/ai/chatIntentParser.ts, src/ai/actionCatalogP3.ts
- [ ] **Ajustar saldos de tarjetas de crédito viejas** — los movimientos en tarjeta registrados antes del 2026-10-04 conservan el signo anterior (gastar bajaba la deuda): revisar el saldo de cada tarjeta y corregirlo con +/−. · requiere: Tu decisión · archivos: src/utils/ledger.ts, src/components/AccountForm.tsx
- [x] **P4 · Ayuda contextual + auditoría de privacidad** — hecho el 2026-10-05: 15 temas de ayuda con botón ⓘ y buscador, lista «Qué sale de tu dispositivo», prueba automática de destinos y tablas, y 2 fallas reales corregidas (datos de otra cuenta en dispositivo compartido; avisos tras cerrar sesión). Ver docs/memoria-proyecto/12-p4-ayuda-y-privacidad.md. · requiere: Claude · archivos: src/help/helpTopics.ts, src/help/dataFlows.ts, app/ayuda.tsx, src/components/HelpButton.tsx, src/services/auth/dataOwner.ts, scripts/golden/ayuda.cjs
- [x] **Exigir sesión de usuario en el relevo de IA (`ai-relay`)** — hecho el 2026-10-05: `ai-agent` exige sesión (la llave pública sola no sirve), con cuota diaria por persona y lista opcional de correos autorizados. · requiere: Claude · archivos: supabase/functions/_shared/aiAgentHandler.ts
- [ ] **Decidir si cerrar sesión borra los datos locales** — hoy se conservan hasta que otra cuenta inicie sesión (así no se pierde nada sin sincronizar); borrarlos al salir es más privado en un teléfono compartido. · requiere: Tu decisión · archivos: src/services/auth/dataOwner.ts, src/services/auth/actions.ts
- [ ] **Leer la ayuda en el teléfono y decir qué no se entiende** — los textos de la ayuda los escribí yo y se verificaron contra el código, no con personas. · requiere: iPhone, Tu decisión · archivos: src/help/helpTopics.ts
- [ ] **P5 · Beta en hardware real y decisión de tiendas** · requiere: iPhone, Android

La auditoría (docs/02) cambia así: #54/#55 ya mueven el efectivo por producto (sigue sin ser una
`Account` del usuario, es "efectivo disponible" dentro de la institución, como en las apps de
bolsa); #58 "Crear recordatorio" queda parcialmente cubierto (recordatorios automáticos de deudas y
diario; los recordatorios personalizados y #59-#65 siguen pendientes para P3).

## Abierto (2026-09-28) — Hallazgos concretos de la auditoría de las 65 operaciones de Fase 2

Ver detalle completo y evidencia en [[../02_fase2_auditoria_operaciones|docs/02_fase2_auditoria_operaciones.md]].
Tres hallazgos que valen una decisión de producto antes de tocarlos en P2/P3:

- **Ajuste de saldo de cuenta sobrescribe en vez de generar un asiento** (operación #15): el flujo
  desde Patrimonio pone `balance` directo y solo dispara `logAudit`, nunca una transacción — el
  único camino con asiento trazable real hoy es un `add_transaction` genérico. Contradice la propia
  precondición del inventario ("no sobrescribir saldo"). Decidir si se corrige en P2 o se documenta
  como comportamiento intencional.
- **Compra/venta de inversiones no toca cuentas reales**: el dinero sale/entra de una posición
  sintética "Liquidez" dentro de `investments`, nunca de una `Account` del usuario. Es una decisión
  de diseño previa, no un bug de esta auditoría — pero como el inventario asume "cuenta origen/
  destino" reales, hay que decidir explícitamente si se corrige en P3 o se deja así.
- **Código muerto real encontrado**: `unassignPeriod` y `removeBudgetAssignment`
  (`useAppStore.ts`) están escritas pero ninguna pantalla las invoca. Igual, no existe función para
  restaurar una cuenta archivada (`deletedAt` sin `restore`). Candidatos a cerrar en P2 al conectar
  presupuestos/cuentas al catálogo de chat, o a borrar si de plano no se van a usar.

## Resuelto (2026-09-27) — Motor de intenciones financieras por voz/chat (transferencias, deudas, metas)

Un segundo JSON del usuario (catálogo v9, 2026-09-02) pedía que el
registro por voz entendiera verbos de dirección ("pasé X de A a B",
"le debo X a Y", "le metí X a mi meta de Z") para mover dinero entre
cuentas, crear/abonar deudas y abonar a metas directamente. Se investigó
antes de tocar código y se decidió NO implementarlo esa sesión (ver razones
históricas abajo) — deudas y metas se resolvieron después vía el catálogo
de acciones del **chat de IA** (`actionCatalog.ts`), y el 2026-09-27 se
cerró la pieza que faltaba, **transferencias**:

- Nueva acción `transfer_between_accounts` (`src/ai/actionCatalog.ts`):
  resuelve ambas cuentas por nombre real, exige la misma moneda (sin
  conversión de divisas todavía — se rechaza en vez de adivinar un tipo
  de cambio), valida que no sea la misma cuenta.
- Reconocimiento local por regex (`src/ai/chatIntentParser.ts`) para
  frases como "transfiere 500 de mi efectivo a mi tarjeta nu" — sin
  necesitar ninguna IA conectada. Mismo tipo de acción disponible vía LLM
  conectado.
- Nueva categoría "Transferencias" (`categories.ts` + `iconMap.ts`) para
  que el movimiento se vea bien en Movimientos (`"Efectivo → Tarjeta Nu"`
  vía el campo `merchant`) en vez de caer en Miscelánea — resolviendo así
  la razón #1 original de por qué se había pausado (no había vista para
  transferencias).

**Lo que sigue sin resolver**: esto vive en el chat de IA (`ia.tsx`,
texto o su propio micrófono) — la captura rápida dedicada
(`app/capture.tsx` + `src/ai/localParser.ts`, el atajo directo de
"Grabar por voz" desde Inicio) sigue limitada a un solo movimiento/ajuste
de saldo, sin transferencias/deudas/metas. Conectarla al mismo
`actionCatalog.ts` es la pieza de deuda de producto más barata que queda
de este backlog.

### Razones históricas de por qué se pausó originalmente (2026-09-02)

- El modelo de datos ya soportaba transferencias (`Transaction.type =
  'transfer'` + `toAccountId`, con la matemática de saldos ya correcta
  en `src/utils/ledger.ts`) — pero ninguna pantalla las creaba, y
  Movimientos no tenía una vista especial para ese tipo. Ya resuelto
  arriba con la categoría dedicada.
- Crear/abonar una deuda o abonar a una meta implicaba acoplar DOS
  mutaciones a la vez (el pasivo/la meta + la cuenta de origen) — se
  resolvió después con el mismo patrón de `actionCatalog.ts`
  (`resolveAddLiability`, `resolveContributeToGoal`, etc.).

## Mitigado, no resuelto (2026-09-27) — pérdida de datos al forzar el cierre de la app en iOS

Reporte del usuario: nombre y foto de fondo se revertían al reabrir la
app. Se identificaron y corrigieron DOS causas distintas:

1. **Bug real de reconciliación (resuelto de raíz)**: al reabrir,
   `useProfileReconciliation` podía adoptar el perfil viejo de Supabase
   sin fijarse si el perfil local tenía un cambio sin confirmar todavía
   — corregido con un flag `profileDirty` que bloquea esa adopción.
   Confirmado por el usuario que esto arregló el caso de "solo cerré y
   reabrí la app, sin forzar nada".
2. **Cierre forzado real del proceso (quitar la app de "apps activas" en
   iOS) — mitigado, no cerrado del todo.** Un PWA instalado puede
   terminar el proceso por completo en ese momento, matando una petición
   de red a medio vuelo. Se aplicaron tres defensas (`fetch` con
   `keepalive:true` en vez del cliente supabase-js normal, listeners de
   `visibilitychange`/`pagehide`/`AppState` para disparar la subida en el
   primer instante posible, `getSession()` en vez de `getUser()` para
   ahorrar un viaje de red) que reducen la ventana de la carrera contra
   el sistema operativo, pero **ninguna mitigación solo-JS puede
   garantizar cerrarla al 100%** — si el proceso muere antes de que la
   petición alcance a salir, el cambio se pierde igual. Confirmado que la
   sesión de Supabase SÍ sobrevive el force-quit (no pide iniciar sesión
   de nuevo), lo que descarta un borrado total de `localStorage`: es
   específicamente una carrera de timing, no un borrado de
   almacenamiento. Ver `docs/01_project_blueprint_fase1.md` sección 1.6
   para el detalle técnico completo. **Queda abierto** — si el usuario lo
   sigue viendo fallar, ya no hay mucho más margen por el lado
   solo-cliente; habría que considerar una app nativa real en vez de PWA
   para ese caso específico.

## Sobre Obsidian y la base de datos real de la app

El 2026-09-02 se planteó usar Obsidian como "base de datos... para el
resto de usuarios" de VALU. Vale la pena dejar por escrito la respuesta,
para no repetir la confusión más adelante:

**Obsidian es una app de notas personales** — lee una carpeta de
archivos Markdown en un dispositivo (o sincronizada por iCloud/Google
Drive/Obsidian Sync entre los dispositivos de esa misma persona). No
tiene login de usuarios, no aísla los datos de una persona de los de
otra, no está pensada para recibir escrituras de una app en vivo, ni para
estar prendida 24/7 respondiendo peticiones. Usarla como backend de VALU
para varios usuarios sería un paso atrás real en seguridad — cualquiera
con acceso a esa carpeta vería los datos de todos.

**VALU ya tiene la herramienta correcta para eso: Supabase.** Cada
persona ya tiene sus propias filas protegidas por Row Level Security
(nadie más puede leer o escribir los datos de otra cuenta), con
autenticación real, pensado exactamente para ser el backend de una app
con múltiples usuarios. Ver [[01-arquitectura]] y
[[04-migraciones-supabase]]. Esto no cambia.

**Lo que sí tiene sentido, y es lo que se construyó**, es usar archivos
de texto (Markdown, en esta misma carpeta `docs/memoria-proyecto/`) como
memoria **del proyecto en sí** — decisiones, arquitectura, catálogo,
pendientes — no como memoria de los datos financieros de nadie. Esto:

- Reduce la necesidad de repetir contexto en una conversación de Claude nueva (y por lo tanto el gasto de tokens al re-explicar), porque Claude puede leer estos archivos directamente.
- Es "trazable" de verdad: cada cambio a esta documentación queda en el historial de `git`, con fecha y descripción — una base de datos con historial completo, aunque no sea una base de datos en el sentido de motor SQL.
- Cualquier app de notas que lea una carpeta de Markdown puede mostrarla bonito, con enlaces entre notas — Obsidian incluido, si la persona quiere instalarlo en su teléfono y apuntarlo a esta carpeta (por ejemplo clonando el repositorio, o con un plugin tipo "Obsidian Git" que sincroniza solo). Eso es una comodidad de lectura para el ser humano, no una pieza de la arquitectura de la app.

## Auditoría de Android — pendiente de confirmar en un dispositivo real

(2026-09-02) Se corrigieron dos problemas reportados en Android: el
service worker podía quedarse con una versión vieja de `manifest.json`/
íconos y bloquear la instalación en pantalla de inicio (cambiado a "red
primero" para esos archivos); y el micrófono fallaba en silencio porque
no se pedía permiso explícito ni se mostraba el error real. Ambos ya
están en producción, pero **no se pudieron probar en un teléfono Android
real** desde esta sesión — solo se verificó en Chromium de escritorio.
Falta que la persona vuelva a intentar instalar la app y usar el
micrófono en su teléfono (idealmente después de borrar datos del sitio o
reinstalar el acceso directo, por si quedó un service worker viejo
atorado) y reporte si ya funciona o qué mensaje de error exacto le
aparece.

## Memoria de correcciones — ahora viaja con la cuenta (2026-10-04)

El "mapeo personal" (ver [[03-motor-clasificacion]]) se sincroniza con la cuenta en la tabla `category_mappings`
(migración 0022): solo la palabra y la categoría, protegido por RLS, con la misma cola de sincronización que cuentas y
movimientos. **Falta correr la migración** (punto de la lista de arriba); mientras tanto sigue funcionando en el
dispositivo y los cambios esperan en la cola. Detalle: [[09-p2-planificador-fechas-y-catalogo-en-segundo-plano]].

## Campos de fecha del presupuesto — solo locales

`dayOfMonth`, `dayOfWeek` y `oneTimeDate` (agregados 2026-09-02 al tipo
`Budget`) todavía no tienen columna en Supabase — se guardan y usan bien
dentro de un mismo dispositivo, pero no se sincronizan entre
dispositivos todavía. Pendiente si la persona empieza a usar VALU en más
de un dispositivo/navegador.

## Resuelto — Ropa/Compras/Otros de Miscelánea sin concepto de presupuesto

Antes eran un vacío silencioso (se guardaban en Movimientos pero no
sumaban en ningún concepto, sin ninguna señal de que eso pasaba). El
2026-09-02, con instrucciones explícitas del usuario, se marcaron a
propósito como `excludedFromBudget: true` — el registro manual ahora
precarga el toggle "Excluir del presupuesto" al elegir cualquiera de las
tres. Documentado en [[02-catalogo-categorias]]. No requiere más acción,
salvo que la persona cambie de opinión y quiera meterlas a un concepto.
