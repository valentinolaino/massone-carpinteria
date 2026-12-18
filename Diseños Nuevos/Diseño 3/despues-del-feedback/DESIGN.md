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
- **Source Serif 4** (500–700), **solo dentro del carrusel del inicio** (`.carrusel`): nombre de 34 a 64 px, descripción de 17 a 22 px, botones de 15 a 18 px. Se aplica cambiando `--f-titulo` y `--f-texto` en ese bloque; no usarla en otra parte.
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
- **Carrusel del inicio** (`.carrusel`, `.lamina`): foto a todo el ancho y limpia; debajo, sobre blanco, nombre, descripción y botón en una franja; después, cuatro botones con el nombre de cada línea, sobre un filete de 1 px. El activo va en negrita, con un ícono de pausa o reanudar junto al nombre, y su `--canto` crece sobre el mismo color al 28 % mientras dura la lámina. Hasta 900 px el texto va en una columna. El alto sale de la ventana (`svh`), y el encuadre de cada foto se ajusta con `--foco-y`. Sin texto, velos ni flechas sobre la foto.
- **Ficha de obra** (`.obra`, `.obra__panel`, `.obra__grafico`): foto y panel claro (`--panel-obra`) unidos; texto a la izquierda y edificio en axonometría a la derecha, apoyado abajo. Los tres dibujos miden lo mismo de ancho (`--edificio`), así que comparten escala. Cuerpo en azules oscuros. Ventana dorada = unidad equipada; al señalar se encienden las que faltan. La altura de la foto sale de la ventana (`--foto-obra`). De 640 a 1100 px, la ficha va acostada.
- **Botón** (`.boton`): azul lleno; variantes WhatsApp (verde `#1F7A4D`), borde y borde claro. `:active` → `scale(.97)`.
- **Tarjeta de producto** (`.producto`): foto cuadrada (las fotos de muebles son verticales u horizontales; el cuadrado recorta poco a las dos y muestra el mueble grande), nombre y precio «desde», centrados; toda la tarjeta es el enlace. Tres columnas en Massone Módulo en escritorio. La foto nunca pasa del alto disponible: la tarjeta entra entera en pantallas bajas. El mismo marco cuadrado usan las fotos de muebles de Edificios («¿Qué entregamos en cada unidad?» y obras de referencia) y las líneas de Cotización.
- **Foto del mueble** (`.pdp__vista`, página del mueble): entera, con la proporción de la foto (`--ar`), tan grande como permiten la columna y el alto de la pantalla; con foto vertical y pantalla ancha, miniaturas al costado.
- **Página del mueble** (`.pdp`): foto en columna ancha; a la derecha nombre, descripción, precio grande entre filetes y debajo las elecciones; abajo las cotas (`.cotas`) con filete dorado.
- **Taller** (`.taller`): pantalla azul entera. La foto del taller se dibuja como la placa que se corta, 183 × 260 cm, con cotas doradas de 1 px y topes en los extremos (`.cota`). En escritorio la placa va parada y toma todo el alto; en pantallas de proporción 2:1 o más y en celular va acostada. El título arranca a la altura de la foto y los datos terminan a ras de su borde de abajo: 2 × 2, o ficha de un renglón por dato en pantallas altas. Las medidas estándar van en texto, no en casillas.
- **Plazo** (`.plazo`): una pantalla. Regla de 30 días a todo el ancho, del relevamiento (0) a la entrega (20), con el tramo hecho en dorado. «20 días» se para sobre su marca, con un filete dorado que baja hasta la regla; en angosto termina sobre la marca desde la izquierda. Las notas siguen los tercios de la regla.
- **Alto de las secciones del inicio**: nunca más que `--util` (ventana menos cabecera). Cede primero el aire (`--seccion`), después el título y la foto; el texto corrido no baja de 16 px. Preguntas con `name` compartido: una abierta por vez. El pie compacto es solo del inicio.
- **Primera pantalla**: la portada de cada sección, la página del mueble y la confirmación del pedido se miden contra el alto de la ventana (`svh`): entran enteras con aire abajo, también en una notebook de 1288 × 620. El pie deja libre la zona segura del celular.
- **Lámina de unidad** (Edificios, `.unidad__item`): foto arriba y panel azul pegado; el nombre en blanco a 28–36 px y cada componente en su renglón, blanco sobre azul, con tilde dorada.
- **Pedido confirmado** (`.confirmado`): aviso verde a la izquierda (tilde, título, por dónde te escribimos, comprobante enviado al mail, acciones) y el detalle del pedido a la derecha (muebles, entrega y total). En celular, uno debajo del otro.
- **Plano del vano** (`.plano`, Massone Módulo): va debajo de las fotos, como una lámina: hoja blanca con cuadrícula tenue, borde fino y un rótulo («Así queda en tu vano» y la frase que resume) debajo, a todo el ancho. `js/plano.js` dibuja en axonometría (el ancho casi horizontal, la profundidad en diagonal acortada), con el lenguaje de los edificios: losa de base en `--hoja`/`--azul-200`, paredes del fondo y de la izquierda en `--azul-100`/`--azul-200` cortadas con rayado, la de la derecha baja; el mueble con el color elegido en tres tonos (tapa, frente, costado) oscurecidos hacia `--azul-900`, aristas en `--azul`, puertas o cajones en línea tenue, manija en dorado y estantes en la curva si van abiertos. Detalle al nivel de los edificios: piso de tablas en `--linea-fuerte`, zócalo blanco en las paredes, luz de ventana cálida (`--dorado-100`) en la pared del fondo, sombras difusas en `--azul-900` al 20 %, zócalo del mueble retirado, luz entre hojas, velo de luz vertical sobre cada cara (más clara arriba), veta en roble y nogal, gola como canal oscuro. Adentro, los objetos usan tonos apagados de la paleta (azules, arena, dorado). **«Ver por dentro»** (`.plano__abrir`, 44 px, arriba a la derecha; `aria-pressed`; azul cuando está abierto): las puertas giran sobre la bisagra en cadena (620 ms con `--ease-cajon`, pausas de 70 ms que se acortan), los cajones salen en escalera de arriba hacia abajo y las corredizas se corren por su riel; al cerrar, todo junto en 380 ms con desaceleración fuerte, como un cierre suave. El movimiento sigue desde donde está si se interrumpe. Con puntero fino, una hoja cerrada se entreabre 13° al señalarla; tocar una hoja la abre o la cierra sola. Las cotas bajan al 12 % mientras hay algo abierto. Con movimiento reducido, todo cambia sin animar. Cotas doradas con el número a lo largo de la línea. Sobre la tapa, un botón de 44 px por esquina que se ve como un punto de 18 px: vacío es recta, dorado es curva. Si el mueble no entra, sus aristas y la cota pasan a rojo con línea cortada. En escritorio la foto pasa con el scroll y el plano queda fijo debajo de la cabecera, siempre dentro de la pantalla; en el celular aparece `.plano-mini`, una miniatura fija bajo la cabecera que vuelve al plano. En el formulario, las medidas del vano van primero (tres campos con «cm» adentro) y las esquinas al final, en fichas ubicadas como en el plano.
- **Controles de formulario**: campos, desplegables y fichas comparten `--control-alto` (52 px), `--control-borde` (1,5 px), `--r-control` y el anillo de foco `--control-anillo`.
- **Volver** (`.volver`): recuadro de 44 px con la flecha de una cota (punta y tope) y «Volver a **Línea**»; al señalar, la flecha se corre 3 px y el nombre se subraya en dorado; al tocar, el recuadro baja a 0,94.
- **Desplegable** (`.desplegable`): botón de 52 px con rótulo arriba, lista blanca con sombra, opciones de 48 px con tilde en la elegida, diferencia de precio a la derecha y opciones no disponibles tachadas con el motivo. Patrón combobox de WAI-ARIA.
- **Filtros**: pastillas con `aria-pressed` en Massone Módulo; columna lateral con casillas en Home (en celular, filas de pastillas que se deslizan).
- **Carrito** (`carrito.html`, `.carrito-pag`): página propia; lista a la izquierda con la barra «N muebles · Vaciar carrito» sobre un filete azul, resumen en hoja a la derecha, igual al del checkout (fijo al bajar). Cada ítem con foto de 168×126, etiqueta de línea (`.etiqueta-linea`), medida · opciones, vano y esquinas, cantidad y precio. Vaciar confirma en el lugar con un recuadro rojo de error y deja «Deshacer».
- **Aviso al agregar** (`.aviso-carrito`): tarjeta fija bajo el botón «Carrito», canto dorado arriba, foto, «Agregado al carrito», nombre y «Ver carrito (N)».
- **Checkout**: pasos Carrito → Tus datos → Confirmación, formulario a la izquierda y resumen del pedido pegajoso a la derecha.
- **Lo que hacemos para tu oficina** (`.muestra`, `.sala`, `.pieza`): una muestra de obra, como las láminas de trabajos hechos de un catálogo. Solo foto y pie de obra: filete, el nombre del mueble en Funnel Display (22 a 30 px) y debajo la empresa (16 a 18 px); sin descripciones ni botones. Tres salas de una pantalla con ritmo: angosta y ancha con el título arriba de la angosta, una foto entera a todo el ancho, ancha y angosta. En cada sala las fotos terminan a la misma altura y los epígrafes quedan en una línea. En celular, una columna que alterna fotos apaisadas a todo el ancho y verticales más angostas, a un lado y al otro.

## Movimiento

Curvas: `--ease-salida` `cubic-bezier(.23,1,.32,1)` para respuestas y `--ease-cajon` `cubic-bezier(.32,.72,0,1)` para lo que se abre. UI en 120–280 ms; las apariciones de fotos, 680 ms.

1. Carrusel del inicio: es lo único que se mueve solo. Cada 7 s la foto nueva se descubre de costado sobre la anterior: el marco avanza y la foto casi no se corre (10 %), solo con `transform`. 1100 ms cuando pasa solo y 700 ms al elegir, `cubic-bezier(0.6, 0, 0.1, 1)`; con el dedo, el borde lo sigue y termina en 380 ms (`--ease-cajon`). El texto no se desplaza: sale y después entra, por `opacity`. El canto del botón activo crece en línea recta de tiempo (`scaleX`, 7 s, `linear`) y es el reloj del carrusel. Todo cambio de lámina lo arranca de cero. Con movimiento reducido arranca en pausa, las fotos cambian con un fundido de 250 ms y, en marcha, el canto avanza de a un segundo.
2. Fotos que asoman al bajar con un recorte de 14 % que se abre (`clip-path`).
3. Regla del plazo que marca 20/30 al aparecer.
4. Siete pasos: la sección se fija y el scroll hace girar un carrusel horizontal, un paso por tramo (440 ms, `--ease-cajon`); la barra dorada sigue el scroll. Con movimiento reducido es una lista.
5. Carrito: el aviso al agregar baja 8 px y aparece en 240 ms (sale en 160 ms; con movimiento reducido, solo opacidad); el número de la cabecera late una vez al agregar; el botón confirma «Agregado» en verde durante 1,8 s.
6. «Cotizar»: desplazamiento hasta el formulario con `cubic-bezier(.77,0,.175,1)`, de 450 a 950 ms según la distancia; se corta si la persona usa la rueda, el dedo o el teclado.
7. **Canto**: al señalar algo que se toca (menú, botones, tarjeta de producto) se le pega un filete dorado de 3 px de izquierda a derecha en 280 ms, como el tapacanto en el borde de una placa. Es la respuesta común del sitio: no sumar otras.
8. **Presión**: todo control cede al tocarlo (`scale` .97; .94 en botones redondos, .88 en los más chicos), 120 ms.
9. **Datos que cambian**: precio y cantidad entran desde el lado hacia el que cambiaron (200 ms); al filtrar u ordenar, las tarjetas se corren a su lugar (280 ms); al quitar del carrito, la línea sale y las de abajo suben (220 ms); la foto del mueble se funde con la siguiente (260 ms); preguntas, errores y tilde de «enviado» tienen su entrada corta.
10. Empresarial: la foto nueva entra desde abajo si bajás en la lista y desde arriba si subís (620 ms, `--ease-cajon`).

Hover solo con `(hover: hover) and (pointer: fine)`. Con `prefers-reduced-motion: reduce` se quitan movimiento, recortes y escalas; quedan color y opacidad.
