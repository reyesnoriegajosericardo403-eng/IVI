# DESIGN — tokens y reglas (M2)

Hereda todo de `curso-inversion/ESTILO.md` y de `curso-inversion/m1/DESIGN.md`. Aquí sólo lo que cambia.

## Color
| Token | Hex | Uso |
|---|---|---|
| navy | `#0A2B42` | Portada, capítulo 1 «Conceptos clave», cierre |
| brick | `#8E3F3F` | Capítulo 2 «¿Qué vamos a usar?» |
| coal | `#3A3833` | Capítulo 3 «Uso de plataforma GBM» |
| paper | `#FFFFFF` / `#EEF5F9` | Fondos claros (blanco, nunca crema) |
| gold | `#D9A441` | Dinero, monedas |
| money-green | `#2E8B57` | Ganancia, renta fija, conservador, precio por debajo del valor |
| alert | `#B0185A` / `#D2463F` | Pérdida, agresivo, precio por encima del valor, volatilidad alta |

Significado constante (igual que M1): **dorado = dinero**, **verde = ganancia / seguro**, **rojo/magenta = riesgo**,
**azul VALU = tú**.

## Tipografía
Igual que M1: TODOS los títulos en «InValue Titulos» (Comfortaa 700 estática + trazo `.045em`); texto y datos en
Open Sans; Fraunces sólo para citas (Buffett, Graham).

## Layout
Columna de lectura a la izquierda (≤ 760 px) o cartelas de cristal; la escena 3D a la derecha con `shift` de cámara.
Cada concepto lleva su contador «Concepto n de 10».

## Movimiento
Ease `out` = cubic-bezier(.23,1,.32,1); `inout` = (.77,0,.175,1). Una acción protagonista por clic.
