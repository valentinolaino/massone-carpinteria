# Diseño 3 · «Catálogo técnico» · propuesta: maqueta en el inicio

Propuesta para charlar con el equipo: el inicio es una maqueta con las cuatro líneas. No está decidida. Es una copia completa del sitio, así que funciona sin las otras carpetas.

## Cómo mostrarla

1. Abrí `index.html` con doble clic. Conviene una ventana grande.
2. Dejá que el camión haga su recorrido, unos cuatro segundos. Para repetirlo, recargá la página.
3. Señalá cada nombre o cada lote y hacé clic para entrar a esa línea.
4. Achicá la ventana para ver la versión de celular.

Para mandarla, comprimí la carpeta `propuesta-maqueta` entera. Las fuentes necesitan conexión a internet.

Prototipo navegable del sitio de Carpintería Massone para la reunión del jueves 17 de diciembre. Sigue la dirección de [`../../DISEÑO.md`](../../DISEÑO.md) y el contexto de [`../../CONTEXTO.md`](../../CONTEXTO.md).

## Cómo verlo

- Abrí `index.html` con doble clic, o
- desde esta carpeta: `python3 -m http.server 8000` y entrá a <http://localhost:8000>.

Cada CSS y JS se enlaza con `?v=<huella>`, que cambia con cada versión: así Safari no muestra estilos viejos guardados en caché.

Es HTML, CSS y JavaScript nativo, sin build ni dependencias. Lo único externo son las fuentes de Google Fonts.

## Concepto

**Identidad «Catálogo técnico».** El sitio se lee como un catálogo de muebles y herrajes bien impreso:
- **blanco dominante**: páginas blancas, con una hoja apenas tintada (`#F5F6F9`) para alternar secciones; el azul del logo queda para títulos, el botón principal y pocos bloques (el taller en el inicio, el directorio y «Cómo trabajamos» en Empresarial y «¿Buscás otro mueble?» en Massone Home);
- **la foto del mueble es la protagonista**: a escuadra, con el texto **debajo** sobre blanco y un epígrafe sobre un filete fino (nunca texto encima de una foto con velo oscuro);
- **medidas y precios con cifras tabulares**; en las tiendas, la medida se elige en pastillas (60 · 90 · 120 · 180) y el color en muestras, a la vista en cada mueble;
- **una pestaña de color por línea**, como el índice al canto de un catálogo: Edificios azul, Empresarial azul medio, Massone Módulo dorado y Home dorado claro. Se ve en el canto derecho de cada página, en los lotes de la maqueta del inicio y en la etiqueta de línea de cada ítem del carrito;
- el dorado del logo marca y mide (reglas, cotas, filetes), y solo es texto en su versión oscura `#765B1A`.

**Inicio = la manzana Massone.** Las cuatro líneas son cuatro lotes de una misma maqueta: una torre, una oficina, los módulos con sus medidas y una casa. Cada lote se une con una línea de referencia a su nombre, su foto real y su descripción, como en una lámina de catálogo.

- **De un vistazo:** las cuatro están siempre a la vista. No hay nada que deslizar ni que pasar.
- **Movimiento y recorrido:** al entrar, un camión reparte una vez por las cuatro líneas y se estaciona. Al señalar un nombre o su lote, el lote se levanta, se encienden sus detalles en dorado y el camión va hasta ahí.
- **Profundidad:** la maqueta responde al mouse, y lo que está más cerca se mueve más.
- **En celular:** la maqueta va arriba y las cuatro líneas en una lista debajo. Una ficha de color une cada renglón con su lote.

**Tiendas.** Massone Módulo y Massone Home son tiendas. El listado es simple: cada tarjeta tiene foto, nombre y precio «desde», centrados, y toda la tarjeta lleva a la página del mueble. Massone Módulo filtra por tipo (Cocina, Placares, Guardado); Home tiene una columna de filtros (ambiente y medida). Las dos ordenan por precio.

**Página del mueble** (`producto.html?p=…`). La foto manda (columna ancha con miniaturas). A la derecha: línea, nombre, descripción, precio grande y, debajo del precio, cada elección en un **desplegable propio** (no el `<select>` del sistema, que cambia entre Mac y Windows; se usa con teclado, mouse y dedo). Están las especificaciones del cliente: medida, frente (cajones hasta 120 cm), cajón interno, manija vista, oculta (push) o gola, color, terminación curva en Home (no va con colores con veta), forma, radio (mínimo 20 cm) y lado del módulo curvo, tipo de puerta del placar y detalles de hasta 40 palabras. Abajo, las medidas en grande (alto y profundidad a confirmar).

**Carrito y checkout.** Un solo carrito para las dos líneas, siempre en la cabecera. Cada ítem lleva la etiqueta de su línea (Massone Home o Massone Módulo), medida · color, cantidad y precio. «Finalizar pedido» lleva al checkout: nombre, apellido, empresa (opcional), mail, WhatsApp, particular o profesional, envío o retiro (la dirección se pide solo para envío), colocación (solo si hay Massone Módulo) y comentarios. **No se paga en la web**: el pedido sale armado por WhatsApp o mail.

**Precios de ejemplo.** Los pidió el equipo para ver el sitio con precios; están todos en `js/productos.js` y se avisan como «precios de ejemplo». No aparece «+ IVA» en ningún lado.

**Sin repeticiones.** Hay una sola barra de navegación: la cabecera. Se quitaron la segunda barra que aparecía al bajar, la fila de pestañas de sección que repetía el menú dentro de cada portada, la tira «Cotización personalizada» del inicio (queda en el cierre, en el pie y en el menú del celular) y la lista de secciones del pie.

**Cabecera.** Una sola barra horizontal, fija arriba desde el principio, de **vidrio claro traslúcido** que deja ver lo que pasa debajo. Menú grande (18 px, 48 px de alto) y «Realizar cotización». La página le reserva su alto, así que nunca tapa contenido. En celular, un botón «Menú» abre una hoja con la lista grande.

**Movimiento: «cierre suave».** Todo arranca rápido y frena al final, sin rebotes; las salidas son más cortas que las entradas.
- Un solo momento armado: al entrar al inicio, los lotes se apoyan en la mesa y el camión hace un recorrido de unos cuatro segundos. Se corta apenas señalás algo.
- **Canto:** al señalar el menú, un botón o una tarjeta se le pega un filete dorado, como el tapacanto de una placa. La lista completa de microinteracciones está en `DESIGN.md`.
- «Cotizar», «Pedir cotización» y los botones de cada trabajo **bajan con una animación suave hasta el formulario** de la misma página (450–950 ms según la distancia) y dejan marcado lo que elegiste. Si movés la rueda o tocás la pantalla, se corta.
- El carrito entra desde la derecha como un cajón (400 ms) y sale más rápido (260 ms); al agregar, el botón dice «Agregado» y el número del carrito late una vez.
- Al bajar, las fotos asoman (se abre la franja de abajo y la imagen se asienta). El texto no se anima.
- La regla del plazo marca los 20 días cuando aparece; los siete pasos son un carrusel guiado por el scroll: la sección queda fija y cada tramo muestra un paso entero, con foto y texto; abajo, los siete pasos como botones y una barra de avance. Con movimiento reducido o sin JavaScript se ven en lista.
- Botones y filtros se hunden apenas al apretarlos (`scale(0.97)`).
- Con `prefers-reduced-motion` se quitan desplazamientos, recortes y cambios de tamaño (el «Cotizar» salta directo al formulario); quedan los cambios de color y opacidad que explican estados.

## Páginas

| Página | Qué tiene |
|---|---|
| `index.html` | Título corto; maqueta con las 4 líneas a la vista y un llamado por línea, con su foto; carpintería mecánica (bloque azul con foto y ficha técnica); plazo promedio con regla; carrusel de los 7 pasos guiado por el scroll con fotos fijo; preguntas frecuentes; cierre con WhatsApp y «Cotización personalizada» |
| `edificios.html` | Portada con foto; obras grandes, medianas y chicas (edificio en volumen sobre una placa azul, a la misma escala, y su foto al lado); «¿Qué entregamos en cada unidad?»; colocación en tabla; plano → cotización → relevamiento; obras de referencia (solo edificios); formulario con plano obligatorio |
| `empresarial.html` | Portada con «Pedir cotización»; directorio sobre azul con los cinco trabajos (recepción, estaciones y coffee point, phone booth, lockers, a requerimiento): se elige uno y se ve su foto, qué incluye y su botón «Cotizar…»; banda «Cómo trabajamos con empresas»; formulario con plano obligatorio |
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
       manzana      maqueta del inicio: lotes, líneas de referencia y camión
       aparecer     fotos que asoman al bajar y regla del plazo
       pasos        carrusel de los siete pasos guiado por el scroll
       ir-a         desplazamiento animado de «Cotizar» hasta el formulario
       productos    muebles de las dos tiendas con sus PRECIOS DE EJEMPLO
       carrito      carrito (guardado en el navegador), panel lateral y texto del pedido
       tienda       filtros y orden de las tiendas
       desplegable  desplegable propio y accesible (página del mueble y «Ordenar»)
       producto     página de cada mueble
       checkout     resumen del pedido, dirección y colocación según lo elegido
       formulario   validación, estados y envío simulado (cotizaciones y checkout)
assets/img/  logo (recorte de Recursos/Logo.png) y fotos de ejemplo en 720 y 1400 px
herramientas/maqueta.py  dibuja la maqueta del inicio (el sitio no lo necesita para andar)
PRODUCT.md   para quién es el sitio y qué se compromete (registro de diseño)
DESIGN.md    el sistema visual: color, tipografía, componentes y movimiento
CREDITOS.md  fuente y licencia de cada foto
```

## Puntos SIN DEFINIR: qué propone este diseño

Todo esto está marcado en las páginas con un borde punteado dorado («propuesta» o «a confirmar»).

| Punto | Propuesta | Dónde se ve |
|---|---|---|
| Tipografía | **Funnel Display** 600–700 en títulos: grotesca de curvas blandas y terminaciones prolijas, «no tan recta, tampoco firulete». **Funnel Sans** en el texto: la misma familia, abierta y legible en tamaño grande, con cifras tabulares para las medidas. | Todo el sitio (`css/tokens.css`) |
| Nombre de Edificios | **Massone Edificios**, marcado «nombre tentativo». El menú dice solo «Edificios». | Inicio y portada de Edificios |
| Plazo promedio | **20 días**, marcado «cifra tentativa · a confirmar». Va con la aclaración de que en edificios no hay plazo fijo. | Inicio y preguntas frecuentes |
| Moneda | **Pesos (ARS)**. | Tiendas, carrito y mensaje de WhatsApp |
| Carrito | **Un solo carrito sin pago que junta Massone Módulo y Massone Home**, con la etiqueta de línea en cada ítem. Se guarda en el navegador y sale completo en el mismo WhatsApp o mail. | Cabecera, tiendas y checkout |

## Datos a confirmar

Ningún dato del negocio está inventado, salvo los **precios de ejemplo** de las tiendas, pedidos por el equipo. Los que faltan aparecen como `[… a confirmar]`:

- **Contacto:** número de WhatsApp, mail, Instagram, dirección del taller, horario de atención y plazo de respuesta. El número y el mail se cargan en un solo lugar: `js/contacto.js`. Mientras estén vacíos, el botón de WhatsApp abre la app con el mensaje escrito para elegir el chat.
- **Precios reales:** reemplazan a los de ejemplo en `js/productos.js` (campo `medidas`: precio por medida); costo y zona de colocación y de envío; condiciones para profesionales.
- **Especificaciones:** modelo del centro de trabajo CNC; tipo de placa; alto y profundidad estándar de cada módulo; radios estándar del módulo curvo (se muestran 20, 25, 30, 40 y 50 cm, con mínimo de 20 cm); paleta real de colores de placa; marca y modelo de herrajes (corredera, cierre suave, push, manija); peso máximo de los PDF; puertas batientes o corredizas en placares.
- **Plazo:** el plazo de entrega promedio (20 días es tentativo).
- **Obras de referencia:** nombre o dirección, barrio, unidades y equipamiento de cada edificio, más fotos reales. Por ahora son fotos de ejemplo.
- **Rangos:** cantidad de unidades de una obra grande, mediana y chica.
- **Home:** lista de muebles por ambiente (recepción, cuarto, living), que va a mandar el cliente.
- **Laqueados y lustrados a medida:** cómo se consultan. Por ahora se derivan a «Cotización personalizada».
- **Fotos propias** de Massone, en lugar de las de ejemplo.

## Cómo se cumplen los requisitos

- **Menú:** horizontal y arriba; grande (18 px, 48 px de alto por ítem); una sola barra de vidrio claro traslúcido, fija, que no tapa contenido; botón «Realizar cotización». En celular abre una hoja con una lista grande.
- **Inicio:** las 4 líneas entran juntas en la primera pantalla, también a 360 × 740 (pedido de esta revisión). «Cotización personalizada» va en el cierre, más discreta. Después: carpintería mecánica, el plazo y el proceso de 7 pasos, cada paso con su foto.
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
  - foco visible y navegación con teclado; el carrito es un `dialog` que se cierra con Escape;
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
