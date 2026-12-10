# DESIGN — tokens y reglas

## Color (marca InValue + VALU)
| Token | Hex | Uso |
|---|---|---|
| navy | `#0A2B42` | Capítulo 1 «Introducción», portada, cierre |
| brick | `#8E3F3F` | Capítulo 2 «Historia y datos» |
| steel | `#3889B6` | Capítulo 3 «Inicio de temas» |
| coal | `#26241F` | Capítulo 4 «Apertura de cuenta en GBM» |
| parchment | `#F4EADB` | Fondo del capítulo de historia |
| mist | `#EEF5F9` | Fondo del capítulo de temas |
| valu-teal / valu-blue / valu-royal / valu-deep | `#1E9FB0` `#1A84C4` `#1B5DB0` `#133F8A` | VALU y acentos |
| gold | `#D9A441` | Dinero, títulos, monedas |
| alert | `#B0185A` | Estafas, participaciones negativas |
| money-green | `#2E8B57` | Ganancia / liquidez |

Significado constante: **dorado = dinero**, **verde = ganancia**, **magenta = peligro**, **azul VALU = tú / el inversionista**.

## Tipografía (equivalentes libres del original)
- **Títulos (TODOS, regla fija para este y los siguientes módulos):** «InValue Titulos» = Comfortaa 700 estática + trazo `.045em` (≈ Arista Pro Bold, redonda y esponjosa). Ver `curso-inversion/ESTILO.md`.
- **Fraunces** (≈ The Seasons): sólo citas y detalles de época del capítulo de historia (ya no títulos).
- **Open Sans**: títulos de capítulos 3-4 (700) y todo el texto/datos (400–600, cifras tabulares).
- Escala: 104 / 88 / 64 / 44 / 34 / 28 px. Cuerpo ≥ 30 px, mínimo absoluto 24 px.

## Layout
Escenario 1920×1080 escalado. Margen seguro 96 px. Columna de lectura izquierda ≤ 760 px; objeto 3D a la derecha.
VALU vive en su propia capa y se mueve entre «marcas» (esquina, centro, junto al objeto).

## Movimiento
Ease `out` = cubic-bezier(.23,1,.32,1); `inout` = (.77,0,.175,1). Texto por máscara con blur 6→0. Nada nace de escala 0.
Una acción protagonista por clic. Ritmo lento-rápido-lento.
