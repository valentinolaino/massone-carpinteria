# DESIGN · Diseño 3 «Catálogo técnico»

Sistema visual del Diseño 3 de Carpintería Massone. La fuente de verdad de los valores es `css/tokens.css`; este documento explica las decisiones.

## Tesis

Un catálogo técnico de muebles bien impreso, al estilo de los catálogos de herrajes premium: páginas blancas, la foto del mueble como protagonista, medidas en tablas y una pestaña de color por línea en el canto. Transmite carpintería industrial precisa y confiable, no decoración.

## Color

| Rol | Token | Valor | Uso |
| --- | --- | --- | --- |
| Página | `--fondo` | `#FFFFFF` | Color dominante de todo el sitio |
| Hoja | `--hoja` | `#F5F6F9` | Secciones alternas, caja de precio, pie |
| Azul del logo | `--azul` | `#1E3152` | Títulos, botón principal, foco |
| Azul bloque | `--azul-900` | `#121D31` | Solo dos bloques: el taller (inicio) y «Otros» (Home) |
| Dorado del logo | `--dorado` | `#B08D38` | Reglas, cotas, filetes, pestaña de Modulares; nunca texto chico |
| Dorado texto | `--dorado-texto` | `#765B1A` | Marcas «a confirmar» y «propuesta» (6.3:1) |
| Texto | `--texto` | `#151F35` | 16.5:1 sobre blanco |
| Texto suave | `--texto-suave` | `#4D5874` | 7.1:1 sobre blanco |
| Filete | `--linea` / `--linea-fuerte` | `#DFE3EA` / `#B6BFCD` | Separadores y bordes de control |

Pestañas de línea: Edificios `--azul`, Empresarial `#4A6390`, Modulares `--dorado`, Home `#CDAE63`.

## Tipografía

- **Funnel Display** (600–700) en títulos: curvas blandas y terminaciones prolijas, «no tan recta, tampoco firulete». Tracking entre −0.015 y −0.032 em según el tamaño.
- **Funnel Sans** (400–650) en el texto, 18 px de base para un público mayor; cifras tabulares en medidas y precios.
- Escala: mega 44→80, 1 36→56, 2 28→38, 3 22→26, 4 20, lead 18→20, chico 16, mini 14.
- Sin rótulos encima de los títulos, sin mayúsculas sostenidas, sin palabras sueltas en otro color.

## Forma y composición

- Fotos a escuadra (2 px), controles con esquina de 6 px, paneles de 4–8 px.
- La foto va arriba y el texto debajo, sobre blanco, con un epígrafe sobre un filete (`.epigrafe`): nunca texto encima de una foto con velo.
- Medidas estándar en **casillas fijas** (`.celdas`): siempre 60 · 90 · 120 · 180; la que falta queda rayada.
- Fichas técnicas como tabla rótulo / valor (`.datos`).
- Portada de sección = apertura de capítulo: ruta, título grande y bajada a la izquierda; a la derecha una lámina de foto con epígrafe, o un bloque propio (la diferencia modular / placar en Modulares, los 3 pasos en Home).
- Los números solo aparecen donde hay una secuencia: el proceso de 7 pasos, plano → cotización → relevamiento y cómo se pide en Home.

## Componentes clave

- **Cabecera** (`.cab`): una sola barra fija de vidrio claro (`rgb(255 255 255 / .78)` + desenfoque), marca, 4 secciones, «Realizar cotización». En celular, botón «Menú» y hoja con la lista grande, más «Cotización personalizada».
- **Franjas del inicio** (`.franja`): cuatro del mismo alto; la señalada pasa a `flex-grow: 2` y muestra su descripción (container query por alto).
- **Botón** (`.boton`): azul lleno; variantes WhatsApp (verde `#1F7A4D`), borde y borde claro. `:active` → `scale(.97)`.
- **Pestañas con foto** (`.pestana`): índice de miniaturas; la activa en azul claro con borde azul.
- **Lámina de mueble** (`.mueble`): foto 4:3 con epígrafe y ficha pegajosa con precio, datos y acciones.

## Movimiento

Curvas: `--ease-salida` `cubic-bezier(.23,1,.32,1)` para respuestas y `--ease-cajon` `cubic-bezier(.32,.72,0,1)` para lo que se abre. UI en 120–280 ms; las apariciones de fotos, 680 ms.

1. Un solo momento armado: la entrada del inicio (las fotos de las franjas se abren de izquierda a derecha, escalonadas 0/70/120/160 ms, desde un 55 % ya visible).
2. Fotos que asoman al bajar con un recorte de 14 % que se abre (`clip-path`).
3. Regla del plazo que marca 20/30 al aparecer.
4. Proceso: el visor fijo cambia por fundido a la foto del paso actual.
5. Pestañas de Home: fundido de 280 ms con 6 px de desplazamiento.

Hover solo con `(hover: hover) and (pointer: fine)`. Con `prefers-reduced-motion: reduce` se quitan movimiento, recortes y escalas; quedan color y opacidad.
