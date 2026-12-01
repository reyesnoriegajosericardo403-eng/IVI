# Deck Tonalli (maqueta: diapositivas 1, 2, 6, 7 y 8)

- Abrir `index.html` (todo va local; no requiere internet).
- Reconstruir: `cd presentacion && npm install && node deck/build.mjs`.
- Probar en local: `cd presentacion/deck && python3 -m http.server 8765` → http://localhost:8765
- Teclas: clic/→/espacio avanza · ←/clic derecho retrocede · N notas · F pantalla completa.
- Código: `src/main.js` (motor de línea de tiempo maestra con GSAP), `src/globe.js` (globo 3D Three.js), `src/bg.js` (Paper Shaders), `src/art.js` (frascos, frutas, sellos), `src/slides/*.js`.
