# DESIGN — sistema visual del deck

## Color (marca, cerrada)
| Token | Hex | Uso |
|---|---|---|
| guinda | #7E0C20 | títulos sobre claro, base de escenas oscuras |
| fresa | #B2122F | acento principal, alerta (con rayado) |
| ambar | #D8791B | mango, líneas de ruta terrestre |
| dorado | #D6A430 | tapas, ruta marítima |
| ambar-claro | #F2A33A | señal activa, progreso |
| guayaba | #B84A66 | tercer sabor |
| hoja | #4C7A34 | estados «listo», México en exportación |
| cafe | #7A5A4D | empaque, comprador |
| cafe-oscuro | #3A1F1A | océanos, fondos nocturnos |
| crema | #FFF7EC | texto sobre oscuro, papel |

## Tipografía
- Voz: **Alegreya** 500–800 (+ itálica para citas). Títulos 76–112 px, interlínea 1.02, tracking −0.01em, `text-wrap: balance`.
- Datos: **Golos Text** 400–700, `font-variant-numeric: tabular-nums`. Etiquetas 26–30 px en minúscula de oración.
- Escala: 112 / 88 / 64 / 40 / 32 / 28.

## Composición
- Margen seguro 96 px. Columna de lectura izquierda 96–816 px. Tercio inferior para el nombre del expositor (cintillo documental).
- Progreso: línea inferior segmentada en cinco tramos (uno por expositor) con un frasco que avanza.

## Movimiento
- `--ease-out: cubic-bezier(0.23,1,0.32,1)` entradas · `--ease-in-out: cubic-bezier(0.77,0,0.175,1)` desplazamientos.
- Títulos por máscara con desenfoque 6 px → 0. Cascadas 30–80 ms no uniformes. Una entrada por contenedor.
