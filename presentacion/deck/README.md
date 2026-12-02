# Deck Tonalli: de Michoacán a San Petersburgo

Presentación web de 18 diapositivas para cinco expositores (13:30 a 14:30 min). Se abre en el navegador con `index.html`; todo va incluido, no necesita internet.

## Controles
- Clic, flecha derecha o espacio: avanza un paso con animación.
- Tocar el borde izquierdo, flecha izquierda o clic derecho: regresa.
- Arrastrar: gira el objeto 3D (frascos, globo, planta, contenedor, buque, aduanas).
- En la planta y en las aduanas, tocar la «i» abre la ficha de cada máquina o documento (sin avanzar la diapositiva).
- `N`: notas del expositor (texto del guion) · `F`: pantalla completa.

## Estructura
- `src/content.js`: guion único (quién habla, segundos, texto por clic). `node tools/guion.mjs` regenera `../guion.md`.
- `src/main.js`: motor de línea de tiempo (GSAP) y navegación.
- `src/world/`: escenas 3D con Three.js. `jars.js` frascos con etiqueta en español y ruso; `globe.js` globo con estados de México, líneas de abasto, ruta y zonas de conflicto; `container.js` caja, tarima y contenedor de 20 pies; `ship.js` puerto, grúa y buque para el Incoterm CIF; `plant.js` planta de producción con 11 máquinas; `customs.js` recorrido de documentos y aduanas; `channels.js` maqueta de San Petersburgo con el importador y los tres canales.
- `src/slides/a.js` … `e.js`: un archivo por expositor.
- `DESIGN.md`: tokens de color, tipografía y movimiento.

## Construir
```
cd presentacion && npm install && node deck/build.mjs
node deck/tools/standalone.mjs   # genera documentos/Presentacion-Tonalli.html, un solo archivo para abrir sin internet
```

Datos geográficos: Natural Earth (dominio público) vía `world-atlas` y `ne_10m_admin_1_states_provinces`. Tipografías Bodoni Moda y Jost (SIL Open Font License). `bodoni-title-*.woff2` es una instancia de Bodoni Moda con tamaño óptico 11, generada con fontTools, para títulos.
