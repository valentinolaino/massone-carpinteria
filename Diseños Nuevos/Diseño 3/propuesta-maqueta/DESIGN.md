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
| Dorado del logo | `--dorado` | `#B08D38` | Reglas, cotas, filetes, pestaña de Massone Módulo; nunca texto chico |
| Dorado texto | `--dorado-texto` | `#765B1A` | Marcas «a confirmar» y «propuesta» (6.3:1) |
| Texto | `--texto` | `#151F35` | 16.5:1 sobre blanco |
| Texto suave | `--texto-suave` | `#4D5874` | 7.1:1 sobre blanco |
| Filete | `--linea` / `--linea-fuerte` | `#DFE3EA` / `#B6BFCD` | Separadores y bordes de control |

Pestañas de línea: Edificios `--azul`, Empresarial `#4A6390`, Massone Módulo `--dorado`, Home `#CDAE63`.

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
- Portada de sección = apertura de capítulo: ruta, título grande y bajada a la izquierda; a la derecha una lámina de foto con epígrafe, o un bloque propio (la diferencia modular / placar en Massone Módulo, los 3 pasos en Home).
- Los números solo aparecen donde hay una secuencia: el proceso de 7 pasos, plano → cotización → relevamiento y cómo se pide en Home.

## Componentes clave

- **Cabecera** (`.cab`): una sola barra fija de vidrio claro (`rgb(255 255 255 / .78)` + desenfoque), marca, 4 secciones, «Realizar cotización». En celular, botón «Menú» y hoja con la lista grande, más «Cotización personalizada».
- **Maqueta del inicio** (`.manzana`, `js/manzana.js`, dibujo en `herramientas/maqueta.py`): cuatro lotes en axonometría sobre una mesa, con los mismos colores de cara que los íconos de obra (izquierda `--azul-700`, derecha `--azul-900`, techo `--azul-200`; madera en dorados). El canto del lote lleva el color de su línea. Cada llamado (`.llamado`) tiene nombre, filete, foto real y texto, y su filete sigue hasta el lote. El lote y el llamado son el mismo enlace; con teclado se recorren los llamados. Hasta 900 px la maqueta va arriba y los llamados en lista. Sin JS se ven la maqueta y los cuatro enlaces, sin líneas de referencia.
- **Ícono de obra** (`.obra__grafico`): edificio en axonometría sobre una placa `--azul-900` pegada a la izquierda de la foto, nunca encima. Las tres placas miden lo mismo y los tres edificios comparten escala y piso. Caras `#7089B4` y `--azul-500`, techo blanco. Ventana dorada = unidad equipada; al señalar se encienden las que faltan, piso por piso. La altura del marco sale del alto de la ventana (`--foto-obra`): título, foto, texto y enlace entran juntos.
- **Botón** (`.boton`): azul lleno; variantes WhatsApp (verde `#1F7A4D`), borde y borde claro. `:active` → `scale(.97)`.
- **Tarjeta de producto** (`.producto`): foto 4:3, nombre y precio «desde», centrados; toda la tarjeta es el enlace.
- **Página del mueble** (`.pdp`): foto en columna ancha; a la derecha nombre, descripción, precio grande entre filetes y debajo las elecciones; abajo las cotas (`.cotas`) con filete dorado.
- **Primera pantalla**: la portada de cada sección, la página del mueble y la confirmación del pedido se miden contra el alto de la ventana (`svh`): entran enteras con aire abajo, también en una notebook de 1288 × 620. El pie deja libre la zona segura del celular.
- **Lámina de unidad** (Edificios, `.unidad__item`): foto arriba y panel azul pegado; el nombre en blanco a 28–36 px y cada componente en su renglón, blanco sobre azul, con tilde dorada.
- **Pedido confirmado** (`.confirmado`): aviso verde a la izquierda (tilde, título, por dónde te escribimos, comprobante enviado al mail, acciones) y el detalle del pedido a la derecha (muebles, entrega y total). En celular, uno debajo del otro.
- **Desplegable** (`.desplegable`): botón de 52 px con rótulo arriba, lista blanca con sombra, opciones de 48 px con tilde en la elegida, diferencia de precio a la derecha y opciones no disponibles tachadas con el motivo. Patrón combobox de WAI-ARIA.
- **Filtros**: pastillas con `aria-pressed` en Massone Módulo; columna lateral con casillas en Home (en celular, filas de pastillas que se deslizan).
- **Carrito** (`dialog.carrito`): panel lateral derecho; cada ítem con foto, etiqueta de línea (`.etiqueta-linea`, con el canto de color de la línea), medida · color, cantidad y precio.
- **Checkout**: pasos Carrito → Tus datos → Confirmación, formulario a la izquierda y resumen del pedido pegajoso a la derecha.
- **Directorio de Empresarial** (`.servicio`, `js/servicios.js`): como el cartel del hall de un edificio de oficinas. Bloque azul a sangre; a la izquierda la foto del trabajo elegido hasta el borde de la ventana, a la derecha los cinco trabajos en grande, uno abierto. A 1288 × 620 entra entero. En celular cada uno se abre por su cuenta con la foto adentro.

## Movimiento

Curvas: `--ease-salida` `cubic-bezier(.23,1,.32,1)` para respuestas y `--ease-cajon` `cubic-bezier(.32,.72,0,1)` para lo que se abre. UI en 120–280 ms; las apariciones de fotos, 680 ms.

1. Un solo momento armado: al entrar al inicio, los cuatro lotes bajan a la mesa (620 ms, `--ease-cajon`) y el camión pasa una vez por las cuatro líneas. Al señalar, el lote sube 9 unidades en 440 ms, el resto baja a 42 % de opacidad y el camión cambia de destino desde donde esté.
2. Fotos que asoman al bajar con un recorte de 14 % que se abre (`clip-path`).
3. Regla del plazo que marca 20/30 al aparecer.
4. Siete pasos: la sección se fija y el scroll hace girar un carrusel horizontal, un paso por tramo (440 ms, `--ease-cajon`); la barra dorada sigue el scroll. Con movimiento reducido es una lista.
5. Carrito: entra desde la derecha en 400 ms con `--ease-cajon` y sale en 260 ms; el número de la cabecera late una vez al agregar; el botón confirma «Agregado» en verde durante 1,8 s.
6. «Cotizar»: desplazamiento hasta el formulario con `cubic-bezier(.77,0,.175,1)`, de 450 a 950 ms según la distancia; se corta si la persona usa la rueda, el dedo o el teclado.
7. **Canto**: al señalar algo que se toca (menú, botones, tarjeta de producto) se le pega un filete dorado de 3 px de izquierda a derecha en 280 ms, como el tapacanto en el borde de una placa. Es la respuesta común del sitio: no sumar otras.
8. **Presión**: todo control cede al tocarlo (`scale` .97; .94 en botones redondos, .88 en los más chicos), 120 ms.
9. **Datos que cambian**: precio y cantidad entran desde el lado hacia el que cambiaron (200 ms); al filtrar u ordenar, las tarjetas se corren a su lugar (280 ms); al quitar del carrito, la línea sale y las de abajo suben (220 ms); la foto del mueble se funde con la siguiente (260 ms); preguntas, errores y tilde de «enviado» tienen su entrada corta.
10. Empresarial: la foto nueva entra desde abajo si bajás en la lista y desde arriba si subís (620 ms, `--ease-cajon`).

Hover solo con `(hover: hover) and (pointer: fine)`. Con `prefers-reduced-motion: reduce` se quitan movimiento, recortes y escalas; quedan color y opacidad.
