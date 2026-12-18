# Diseño 3 · «Catálogo técnico» · después del feedback

Esta es la versión que sigue evolucionando. La anterior está en [`../antes-del-feedback`](../antes-del-feedback/README.md).

> **El inicio todavía se está probando.** La opción actual es un carrusel de una línea por vez. La maqueta sigue aparte, en [`../propuesta-maqueta`](../propuesta-maqueta/README.md), como referencia.

Prototipo navegable del sitio de Carpintería Massone para la reunión del jueves 17 de diciembre. Sigue la dirección de [`../../DISEÑO.md`](../../DISEÑO.md) y el contexto de [`../../CONTEXTO.md`](../../CONTEXTO.md).

## Cómo verlo

- Abrí `index.html` con doble clic, o
- desde esta carpeta: `python3 -m http.server 8000` y entrá a <http://localhost:8000>.

Cada CSS y JS se enlaza con `?v=<huella>`, que cambia con cada versión: así Safari no muestra estilos viejos guardados en caché.

Es HTML, CSS y JavaScript nativo, sin build ni dependencias. Lo único externo son las fuentes de Google Fonts.

## Concepto

**Identidad «Catálogo técnico».** El sitio se lee como un catálogo de muebles y herrajes bien impreso:
- **blanco dominante**: páginas blancas, con una hoja apenas tintada (`#F5F6F9`) para alternar secciones; el azul del logo queda para títulos, el botón principal y pocos bloques (el taller en el inicio, «Cómo trabajamos» en Empresarial y «¿Buscás otro mueble?» en Massone Home);
- **la foto del mueble es la protagonista**: a escuadra, con el texto **debajo** sobre blanco y un epígrafe sobre un filete fino (nunca texto encima de una foto con velo oscuro);
- **medidas y precios con cifras tabulares**; en las tiendas, la medida se elige en pastillas (60 · 90 · 120 · 180) y el color en muestras, a la vista en cada mueble;
- **una pestaña de color por línea**, como el índice al canto de un catálogo: Edificios azul, Empresarial azul medio, Massone Módulo dorado y Home dorado claro. Se ve en el canto derecho de cada página y en la etiqueta de línea de cada ítem del carrito;
- el dorado del logo marca y mide (reglas, cotas, filetes), y solo es texto en su versión oscura `#765B1A`.

**Inicio = un carrusel, una línea por vez.** Una foto grande a todo el ancho y, debajo, una sola franja de texto: nombre, qué es y cómo entrar.

- **El texto nunca va sobre la foto.** La foto se ve limpia y el texto se lee en azul sobre blanco, siempre en el mismo lugar.
- **Cuatro botones con el nombre de cada línea**, siempre a la vista. El activo va en negrita y lleva arriba el canto del color de su línea.
- **El canto marca el tiempo.** Se completa de izquierda a derecha en lo que dura la lámina, y es el reloj real: la foto cambia cuando termina. Debajo se ve el mismo color más claro, que es lo que falta.
- **La pausa está en el mismo botón activo**, con un ícono chico junto al nombre. Pausa donde está y sigue desde ahí.
- **Pasa solo cada 7 segundos.** El canto se detiene si el mouse o el teclado están sobre el texto, si la pestaña está oculta o si el carrusel salió de pantalla. Al elegir una línea, el canto arranca de cero y el carrusel sigue como estaba: en marcha o en pausa. Solo el botón activo cambia eso.
- **El pase es el de una página:** la foto nueva se descubre de costado sobre la anterior, sin transparencias, y el texto cambia en su lugar. Avanza desde la derecha y vuelve desde la izquierda, igual que con el dedo.
- **Teclado y dedo:** flechas, Inicio y Fin en los botones; en celular la foto sigue al dedo. Con movimiento reducido arranca quieto y, si se lo pone en marcha, el canto avanza de a un segundo. Sin JavaScript, las cuatro láminas se ven una debajo de la otra.
- **Tipografía propia:** Source Serif 4, solo dentro del carrusel.
- **Fotos:** dos por línea, cambian al recargar. Son las únicas con versión de 2400 px.

**Ninguna sección del inicio es más alta que la pantalla**, en escritorio ni en celular: el aire y los títulos se ajustan al alto de la ventana. Las preguntas se abren de a una para que también entren al leerlas. Los siete pasos muestran uno por pantalla mientras se baja. Con el celular acostado no alcanza el alto y algunas secciones se pasan.

Otras formas de presentarlo que se armaron y compararon en pantalla, para charlar con el equipo:

| Forma | A favor | Por qué no |
|---|---|---|
| Panel blanco apoyado en la esquina de la foto | La foto gana alto | Tapa parte de la foto y recuerda a la hoja blanca de la «cruz» |
| Texto blanco sobre la foto oscurecida | La más habitual | Apaga las fotos y la lectura depende de cada imagen |
| Nombre gigante arriba y foto abajo | Mucha presencia del nombre | En una notebook la foto queda como una franja baja |

Ya descartados en rondas anteriores: el «alzado» (cuatro fotos sobre un piso), la «cruz» (hoja blanca sobre cuatro fotos), el «damero» (fotos y textos alternados) y la «doble página» (foto y lista de cuatro renglones).

**Edificios: una ficha por obra.** Foto arriba y, unido a ella, un panel claro con el texto y el edificio a la derecha. El dibujo no pisa la foto ni el texto. Los tres comparten escala y base. En tablet la ficha se acuesta, con la foto a la izquierda. Se probó también sin panel, con el edificio sobre el blanco y un filete abajo: quedaba suelto y no se leía unido a su foto.

**Tiendas.** Massone Módulo y Massone Home son tiendas. El listado es simple: cada tarjeta tiene foto, nombre y precio «desde», centrados, y toda la tarjeta lleva a la página del mueble. Massone Módulo filtra por tipo (Cocina, Placares, Guardado); Home tiene una columna de filtros (ambiente y medida). Las dos ordenan por precio.

**Página del mueble** (`producto.html?p=…`). Arriba, la flecha **«Volver a Massone Módulo»** (o Home): un recuadro de 44 px con la flecha de una cota que se corre a la izquierda al señalarla, se hunde al tocarla y lleva al catálogo de origen con el filtro que tenía (si se abrió el mueble desde «Placares», vuelve a «Placares»: el catálogo guarda el filtro en la dirección, `?tipo=`). La foto manda: se ve **entera, con su forma** (vertical u horizontal, sin recorte), lo más grande que entra en la columna y en la pantalla; el marco toma la proporción de cada foto (guardada en `proporciones`, al final de `js/productos.js`) y cambia al tocar otra miniatura. Si la foto es vertical, en pantallas anchas las miniaturas pasan al costado. A la derecha: línea, nombre, descripción, precio grande y, debajo del precio, cada elección en un **desplegable propio** (mismo alto de 52 px, borde de 1,5 px, radio y anillo de foco que los campos de texto y las fichas: tokens `--control-*`) (no el `<select>` del sistema, que cambia entre Mac y Windows; se usa con teclado, mouse y dedo). Están las especificaciones del cliente: medida, frente (cajones hasta 120 cm), cajón interno, manija vista, oculta (push) o gola, color, terminación curva en Home (no va con colores con veta), forma, radio (mínimo 20 cm) y lado del módulo curvo, tipo de puerta del placar y detalles de hasta 40 palabras. Abajo, las medidas en grande (alto y profundidad a confirmar).

**Tu vano y las esquinas** (solo Massone Módulo, `js/plano.js` y el bloque del vano de `producto.js`). El formulario arranca por **Tu vano**: ancho, alto y profundidad, de pared a pared, obligatorios para agregar al carrito. **El ancho se escribe una sola vez, en el vano**: no hay un segundo campo de ancho. Debajo de los campos, una línea dice el resultado: «Va el **módulo de 120 cm**, el más ancho que entra» (con cajones, hasta 120 cm), o en el placar «Precio del rango **hasta 200 cm**: lo fabricamos a la medida de tu vano». Antes de cargar el vano el precio dice «Desde» y la línea explica los anchos posibles. Al final, **Esquinas**: **Rectas** o **Curvas**; con curvas se marcan cuáles (ubicadas como en el plano: el fondo arriba, el frente abajo; en el bajo mesada también las del fondo, porque puede quedar suelto), el radio y qué va adentro de la curva (panel curvo cerrado o estantes abiertos). El plano va **debajo de las fotos**: una lámina en perspectiva axonométrica, con el lenguaje de los edificios de Edificios (caras planas en azules, losa de base, paredes cortadas con rayado), el mueble en su color con puertas o cajones, la manija, cada curva con su radio y, si van estantes, los estantes en la curva; cotas doradas del mueble, el vano, la profundidad y el alto, y debajo el rótulo con la frase que lo resume. El dibujo tiene el detalle de los edificios: piso de tablas, zócalo en las paredes, luz de ventana, sombras del mueble en el piso y en la pared, zócalo del mueble, luz entre puertas, manijas con su separación, veta en roble y nogal, gola hundida. **«Ver por dentro»** (botón arriba a la derecha del plano) abre las puertas en cadena sobre sus bisagras, saca los cajones en escalera o corre las corredizas, y muestra lo de adentro: estantes con vajilla en la cocina, barral con ropa, estantes y cajas en el placar, cajas en el de guardado; las cotas se apartan mientras está abierto. También se abre cada puerta o cajón tocándolo, y con el mouse se entreabre al señalarlo. Con teclado se usa el botón; con movimiento reducido cambia sin animar. En escritorio la foto pasa con el scroll y el plano queda fijo mientras se eligen las opciones; en el celular, cuando el plano queda arriba, lo acompaña una miniatura que lleva de vuelta a él. Sobre la tapa del mueble también se tocan las esquinas. El Módulo curvo usa el mismo plano y los mismos radios: su forma (esquina, semicírculo o isla) define qué esquinas se curvan, y el semicírculo toma de radio la mitad de la profundidad. Con curvas no van los colores con veta, igual que la terminación curva de Home. Todo llega al carrito, al resumen del checkout y al mensaje de WhatsApp o mail: la medida dice «módulo de 90 cm» o «a medida, rango de precio hasta 200 cm», y en renglones propios «Vano: …» y «Esquinas curvas: …» o «Forma: …».

**Carrito y checkout.** Un solo carrito para las dos líneas, con **página propia** (`carrito.html`, paso 1 de la compra). Desde cualquier página, el botón «Carrito» de la cabecera muestra cuántos muebles hay (y el total, para lectores de pantalla) y lleva a esa página; al agregar un mueble aparece un aviso bajo la cabecera con la foto, el nombre y «Ver carrito (N)», que se va solo a los 6 s (se queda mientras el puntero o el foco estén encima; Escape lo cierra). En la página, cada ítem lleva la etiqueta de su línea, medida · opciones, vano y esquinas, detalles, cantidad, precio unitario y total; a la derecha el resumen fijo con «Finalizar pedido». **Quitar** deja un «Deshacer»; **Vaciar carrito** pide confirmar en el lugar («¿Quitar los N muebles?», con el foco en Cancelar) y también se puede deshacer. «Finalizar pedido» lleva al checkout, que tiene «Editar carrito» para volver: nombre, apellido, empresa (opcional), mail, WhatsApp, particular o profesional, envío o retiro (la dirección se pide solo para envío), colocación (solo si hay Massone Módulo) y comentarios. **No se paga en la web**: el pedido sale armado por WhatsApp o mail.

**Precios de ejemplo.** Los pidió el equipo para ver el sitio con precios; están todos en `js/productos.js` y se avisan como «precios de ejemplo». No aparece «+ IVA» en ningún lado.

**Sin repeticiones.** Hay una sola barra de navegación: la cabecera. Se quitaron la segunda barra que aparecía al bajar, la fila de pestañas de sección que repetía el menú dentro de cada portada, la tira «Cotización personalizada» del inicio (queda en el cierre, en el pie y en el menú del celular) y la lista de secciones del pie.

**Cabecera.** Una sola barra horizontal, fija arriba desde el principio, de **vidrio claro traslúcido** que deja ver lo que pasa debajo. Menú grande (18 px, 48 px de alto) y «Realizar cotización». La página le reserva su alto, así que nunca tapa contenido. En celular, un botón «Menú» abre una hoja con la lista grande.

**Movimiento: «cierre suave».** Todo arranca rápido y frena al final, sin rebotes; las salidas son más cortas que las entradas.
- El carrusel del inicio descubre la foto nueva de costado: 1,1 segundos cuando pasa solo y 0,7 al elegir una línea. Con movimiento reducido es un fundido corto, sin desplazamiento.
- **Canto:** al señalar el menú, un botón o una tarjeta se le pega un filete dorado, como el tapacanto de una placa. La lista completa de microinteracciones está en `DESIGN.md`.
- «Cotizar», «Pedir cotización» y los botones de cada trabajo **bajan con una animación suave hasta el formulario** de la misma página (450–950 ms según la distancia) y dejan marcado lo que elegiste. Si movés la rueda o tocás la pantalla, se corta.
- Al agregar, el botón dice «Agregado», el número del carrito late una vez y el aviso baja 8 px mientras aparece (240 ms; sale en 160 ms).
- Al bajar, las fotos asoman (se abre la franja de abajo y la imagen se asienta). El texto no se anima.
- La regla del plazo marca los 20 días cuando aparece; los siete pasos son un carrusel guiado por el scroll: la sección queda fija y cada tramo muestra un paso entero, con foto y texto; abajo, los siete pasos como botones y una barra de avance. Con movimiento reducido o sin JavaScript se ven en lista.
- Botones y filtros se hunden apenas al apretarlos (`scale(0.97)`).
- Con `prefers-reduced-motion` se quitan desplazamientos, recortes y cambios de tamaño (el «Cotizar» salta directo al formulario); quedan los cambios de color y opacidad que explican estados.

## Páginas

| Página | Qué tiene |
|---|---|
| `index.html` | Carrusel de las 4 líneas, cada una con foto grande, nombre, qué es y enlace; carpintería mecánica (pantalla azul: la foto del taller dibujada como una placa de 183 × 260 cm con sus cotas, título y ficha técnica); plazo promedio en una regla de 30 días, del relevamiento a la entrega; carrusel de los 7 pasos guiado por el scroll con fotos fijo; preguntas frecuentes; cierre con WhatsApp y «Cotización personalizada» |
| `edificios.html` | Portada con foto; obras grandes, medianas y chicas (una ficha por obra: foto, texto y edificio en volumen, los tres a la misma escala); «¿Qué entregamos en cada unidad?»; colocación en tabla; plano → cotización → relevamiento; obras de referencia (solo edificios); formulario con plano obligatorio |
| `empresarial.html` | Portada con «Pedir cotización»; «Lo que hacemos para tu oficina»: muestra de trabajos hechos en tres salas de una pantalla (phone booth, recepción corporativa, estaciones de trabajo, coffee point y lockers), solo foto y epígrafe con el nombre y la empresa; banda «Cómo trabajamos con empresas»; formulario con plano obligatorio |
| `massone-modulo.html` | Tienda: filtro Todos / Cocina / Placares / Guardado, orden por precio y 7 muebles (foto, nombre y precio); aviso «fuera del catálogo» |
| `massone-home.html` | Tienda: filtros laterales por ambiente y medida, orden por precio y 4 muebles (foto, nombre y precio); «¿Buscás otro mueble?» |
| `producto.html` | Página de cada mueble (`?p=home-rack`, `?p=modulo-placar-vano`…): foto grande, descripción, precio y todas las opciones en desplegables, cantidad, «Agregar al carrito» y medidas |
| `checkout.html` | Finalizar pedido: datos de contacto, entrega y por dónde confirmamos (WhatsApp o mail); al enviar quedan solo el aviso verde (con el comprobante por mail) y, al costado, el detalle del pedido |
| `cotizacion.html` | «Realizar cotización»: se elige la línea antes de llenar datos |
| `personalizada.html` | Cotización personalizada: formulario abierto, plano obligatorio y aviso de que cuesta más |

## Estructura

```
css/   tokens · base · cabecera · carrito · inicio · secciones · tienda · formulario · movimiento
js/    activar      marca que hay JS (sin JS no se oculta nada)
       contacto     teléfono / mail [a confirmar] y enlaces wa.me / mailto
       menu         menú del celular
       foto-azar    foto de cada línea del inicio, que cambia al recargar
       aparecer     fotos que asoman al bajar y regla del plazo
       carrusel     carrusel de las cuatro líneas del inicio
       pasos        carrusel de los siete pasos guiado por el scroll
       ir-a         desplazamiento animado de «Cotizar» hasta el formulario
       productos    muebles de las dos tiendas con sus PRECIOS DE EJEMPLO
       carrito      carrito (guardado en el navegador), aviso al agregar, página del carrito y texto del pedido
       tienda       filtros y orden de las tiendas
       desplegable  desplegable propio y accesible (página del mueble y «Ordenar»)
       producto     página de cada mueble
       checkout     resumen del pedido, dirección y colocación según lo elegido
       formulario   validación, estados y envío simulado (cotizaciones y checkout)
assets/img/  logo (recorte de Recursos/Logo.png) y fotos de ejemplo en 720 y 1400 px (las ocho del carrusel, también en 2400)
PRODUCT.md   para quién es el sitio y qué se compromete (registro de diseño)
DESIGN.md    el sistema visual: color, tipografía, componentes y movimiento
CREDITOS.md  fuente y licencia de cada foto
```

## Puntos SIN DEFINIR: qué propone este diseño

Todo esto está marcado en las páginas con un borde punteado dorado («propuesta» o «a confirmar»).

| Punto | Propuesta | Dónde se ve |
|---|---|---|
| Tipografía | **Funnel Display** 600–700 en títulos: grotesca de curvas blandas y terminaciones prolijas, «no tan recta, tampoco firulete». **Funnel Sans** en el texto: la misma familia, abierta y legible en tamaño grande, con cifras tabulares para las medidas. **Source Serif 4** solo en el carrusel del inicio. | Todo el sitio (`css/tokens.css`) y el carrusel (`css/inicio.css`) |
| Nombre de Edificios | **Massone Edificios**, marcado «nombre tentativo». El menú dice solo «Edificios». | Inicio y portada de Edificios |
| Plazo promedio | **20 días**, marcado «cifra tentativa · a confirmar». Va con la aclaración de que en edificios no hay plazo fijo. | Inicio y preguntas frecuentes |
| Moneda | **Pesos (ARS)**. | Tiendas, carrito y mensaje de WhatsApp |
| Carrito | **Un solo carrito sin pago que junta Massone Módulo y Massone Home**, con la etiqueta de línea en cada ítem. Se guarda en el navegador y sale completo en el mismo WhatsApp o mail. | Cabecera, tiendas y checkout |

## Datos a confirmar

Ningún dato del negocio está inventado, salvo los **precios de ejemplo** de las tiendas, pedidos por el equipo. Los que faltan aparecen como `[… a confirmar]`:

- **Contacto:** número de WhatsApp, mail, Instagram, dirección del taller, horario de atención y plazo de respuesta. El número y el mail se cargan en un solo lugar: `js/contacto.js`. Mientras estén vacíos, el botón de WhatsApp abre la app con el mensaje escrito para elegir el chat.
- **Precios reales:** reemplazan a los de ejemplo en `js/productos.js` (campo `medidas`: precio por medida); costo y zona de colocación y de envío; condiciones para profesionales.
- **Especificaciones:** modelo del centro de trabajo CNC; tipo de placa; alto y profundidad estándar de cada módulo; radios de curva que fabrica Massone (se muestran 20, 25, 30, 40 y 50 cm, con mínimo de 20 cm; la consigna anterior hablaba de 20, 25 y 30), profundidad de referencia de cada módulo (58, 33, 45 y 60 cm), qué módulos pueden curvar las esquinas del fondo (hoy solo el bajo mesada), las dos opciones de adentro de la curva, el precio por esquina curva ($ 22.000 de ejemplo) y si con curvas quedan afuera los colores con veta: el alto de referencia de cada módulo con el que se dibuja el plano (bajo mesada y curvo 86, alacena 70 colgada a 150 cm del piso, columna 220, placares 240, guardado 90): todo eso está en la constante `CURVA` al principio de `js/producto.js`; paleta real de colores de placa; marca y modelo de herrajes (corredera, cierre suave, push, manija); peso máximo de los PDF; puertas batientes o corredizas en placares.
- **Plazo:** el plazo de entrega promedio (20 días es tentativo).
- **Obras de referencia:** nombre o dirección, barrio, unidades y equipamiento de cada edificio, más fotos reales. Por ahora son fotos de ejemplo.
- **Rangos:** cantidad de unidades de una obra grande, mediana y chica.
- **Home:** lista de muebles por ambiente (recepción, cuarto, living), que va a mandar el cliente.
- **Laqueados y lustrados a medida:** cómo se consultan. Por ahora se derivan a «Cotización personalizada».
- **Fotos propias** de Massone, en lugar de las de ejemplo.

## Cómo se cumplen los requisitos

- **Menú:** horizontal y arriba; grande (18 px, 48 px de alto por ítem); una sola barra de vidrio claro traslúcido, fija, que no tapa contenido; botón «Realizar cotización». En celular abre una hoja con una lista grande.
- **Inicio:** las 4 líneas van en un carrusel, una por vez, con sus cuatro botones siempre a la vista en la primera pantalla, también a 360 × 740. «Cotización personalizada» va en el cierre, más discreta. Después: carpintería mecánica, el plazo y el proceso de 7 pasos, cada paso con su foto.
- **Tiendas:** elegir un mueble es ver la tarjeta, tocar la medida, tocar el color y «Agregar al carrito», sin entrar a otra página. Sin dibujos tipo plano ni separación modular / placar. Lo que no ayuda a decidir se sacó.
- **Carrito y checkout:** todo lo elegido en las dos tiendas va al mismo carrito; cada ítem dice de qué línea viene, con medida, color y precio. Del carrito se pasa al checkout con los datos de contacto y entrega.
- **Cotización por línea:**
  - Edificios y Empresarial: formulario completo, plano PDF obligatorio (pueden ser varios) y sin plazos fijos.
  - Massone Módulo y Home: tienda con carrito y checkout (particular o profesional, envío o retiro, colocación opcional).
  - Personalizada: formulario abierto, plano obligatorio y aviso de que es más caro.
- **WhatsApp y mail:** llevan quién pide, cada mueble con su línea, medida, color y precio, y el total. No hay pagos ni datos bancarios.
- **Colocación:** siempre se ofrece «con» y «sin» colocar.
- **Fuera del catálogo:** mesas ratonas, sillas y madera maciza. Los laqueados y lustrados se tratan como una línea aparte.
- **Accesibilidad:**
  - contraste AA (texto `#151F35` 16.5:1, texto suave `#4D5874` 7.1:1, dorado de texto chico `#765B1A` 6.3:1, dorado sobre azul `#D9B656` 8.8:1, botón principal azul con texto blanco);
  - foco visible y navegación con teclado; el aviso del carrito se cierra con Escape y la confirmación de vaciar se cancela con Escape;
  - HTML semántico y textos alternativos;
  - respeta `prefers-reduced-motion`;
  - hover solo con puntero fino;
  - el desplazamiento animado a la cotización se corta con cualquier gesto y se desactiva con movimiento reducido.
- **Formularios:** mensajes propios, estados de error, «enviando» y «enviado», con envío simulado y enlaces `wa.me` y `mailto` con el pedido completo.

## Qué queda sin cumplir o a medias

- **Sin JavaScript** el sitio se navega completo, pero el carrito, los filtros y la página de producto no funcionan (la página de producto lo avisa). Los formularios se pueden llenar, pero el envío simulado y la validación propia necesitan JS.
- **WhatsApp no recibe archivos desde un enlace.** El mensaje avisa que los planos se adjuntan en el chat o en el mail. Un envío real con archivos necesita un servidor, que queda fuera de este prototipo.
- **Detalles de herrajes:** las fotos son de ejemplo y no muestran los herrajes reales de Massone. «Cierre suave» usa la misma foto para puertas y cajones.
- **Fotos:** son todas fotografías reales de Unsplash (ninguna es render). Muestran muebles parecidos, no los de Massone; se reemplazan cuando el cliente mande las suyas.
- **Los colores** de placa (Blanco, Gris humo, Grafito, Roble claro, Nogal) son una paleta de ejemplo hasta tener la real.
- **El carrito vive en el navegador**: si se borra el historial, se pierde. Un carrito compartido entre dispositivos necesita un servidor.
