# DESIGN — sistema visual del deck

## Color — «Confitería de autor»
| Token | Hex | Uso |
|---|---|---|
| noche | #1A060B | fondos oscuros, texto sobre claro |
| burdeos | #5C0F22 | títulos sobre claro, estructura, máquinas |
| fresa | #B2122F | acento, quién paga (Tonalli) |
| oro champaña | #CFAE6B | filetes, cifras, señal activa, riesgo del comprador |
| marfil | #FBF5EC | texto sobre oscuro, papel |
| hoja fresca | #8FB36B | estados aprobados, fase de recepción |
| mango / guayaba | #D8791B / #B84A66 | sabores |

## Tipografía
- Títulos grandes: **BodoniTitle** (Bodoni Moda fijada en tamaño óptico 11: trazo fino firme, letra más ancha) 700, +1.5 % de espaciado. Títulos 70–104 px.
- Subtítulos con voz: **Bodoni Moda** 600 (itálica para sabores y frases).
- Texto, datos y cirílico: **Jost** 400–600, cifras tabulares.

## Composición
- Margen seguro 96 px. Columna de lectura izquierda 96–816 px. Tercio inferior para el nombre del expositor (cintillo documental).
- Progreso: línea inferior segmentada en cinco tramos (uno por expositor) con un frasco que avanza.

## Movimiento
- `--ease-out: cubic-bezier(0.23,1,0.32,1)` entradas · `--ease-in-out: cubic-bezier(0.77,0,0.175,1)` desplazamientos.
- Títulos por máscara con desenfoque 6 px → 0. Cascadas 30–80 ms no uniformes. Una entrada por contenedor.
