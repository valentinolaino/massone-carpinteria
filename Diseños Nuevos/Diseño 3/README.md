# Diseño 3 · «Catálogo técnico»

Prototipo navegable del sitio de Carpintería Massone para la reunión del jueves 17 de diciembre. Sigue la dirección de [`../DISEÑO.md`](../DISEÑO.md) y el contexto de [`../CONTEXTO.md`](../CONTEXTO.md).

## Cómo verlo

- Abrí `index.html` con doble clic, o
- desde esta carpeta: `python3 -m http.server 8000` y entrá a <http://localhost:8000>.

Es HTML, CSS y JavaScript nativo, sin build ni dependencias. Lo único externo son las fuentes de Google Fonts.

## Concepto

**Identidad «Catálogo técnico».** El sitio se lee como un catálogo de muebles y herrajes bien impreso:
- **blanco dominante**: páginas blancas, con una hoja apenas tintada (`#F5F6F9`) para alternar secciones; el azul del logo queda para títulos, el botón principal y dos bloques (el taller en el inicio y «Otros» en Massone Home);
- **la foto del mueble es la protagonista**: a escuadra, con el texto **debajo** sobre blanco y un epígrafe sobre un filete fino (nunca texto encima de una foto con velo oscuro);
- **medidas en tablas** con cifras tabulares; las medidas estándar van en **casillas fijas** (60 · 90 · 120 · 180) y las que un mueble no tiene quedan rayadas, así se comparan de un vistazo;
- **una pestaña de color por línea**, como el índice al canto de un catálogo: Edificios azul, Empresarial azul medio, Modulares dorado y Home dorado claro. Se ve en el canto derecho de cada página y de cada franja del inicio;
- el dorado del logo marca y mide (reglas, cotas, filetes), y solo es texto en su versión oscura `#765B1A`.

**Inicio = cuatro franjas.** Debajo de un título corto, las cuatro líneas van **en franjas horizontales del mismo alto**, separadas por filetes (como el Diseño 3 de Jena en los diseños antiguos). Nombre a la izquierda, sobre blanco; foto a la derecha. La franja que señalás (mouse o teclado) **se agranda** y muestra su descripción; las otras se achican. Las cuatro entran en la primera pantalla, también en celular. La foto de cada franja **cambia al recargar**.

**Sin repeticiones.** Hay una sola barra de navegación: la cabecera. Se quitaron la segunda barra que aparecía al bajar, la fila de pestañas de sección que repetía el menú dentro de cada portada, la tira «Cotización personalizada» del inicio (queda en el cierre, en el pie y en el menú del celular) y la lista de secciones del pie.

**Cabecera.** Una sola barra horizontal, fija arriba desde el principio, de **vidrio claro traslúcido** que deja ver lo que pasa debajo. Menú grande (18 px, 48 px de alto) y «Realizar cotización». La página le reserva su alto, así que nunca tapa contenido. En celular, un botón «Menú» abre una hoja con la lista grande.

**Movimiento: «cierre suave».** Todo arranca rápido y frena al final, sin rebotes; las salidas son más cortas que las entradas.
- Un solo momento armado: al entrar al inicio, las fotos de las franjas se terminan de abrir una tras otra (menos de 1 s), partiendo de una foto ya abierta a más de la mitad.
- Las franjas se agrandan con 60 ms de intención, para que no salten al cruzar la pantalla con el mouse.
- Al bajar, las fotos asoman (se abre la franja de abajo y la imagen se asienta). El texto no se anima.
- La regla del plazo marca los 20 días cuando aparece; en el proceso, el visor fijo cambia a la foto del paso que estás leyendo.
- Las pestañas de Massone Home cambian de mueble con un fundido de 280 ms.
- Botones y pestañas se hunden apenas al apretarlos (`scale(0.97)`).
- Con `prefers-reduced-motion` se quitan desplazamientos, recortes y cambios de tamaño; quedan los cambios de color y opacidad que explican estados.

## Páginas

| Página | Qué tiene |
|---|---|
| `index.html` | Título corto; las 4 líneas en franjas horizontales; carpintería mecánica (bloque azul con foto y ficha técnica); plazo promedio con regla; proceso de 7 pasos con visor de fotos fijo; preguntas frecuentes; cierre con WhatsApp y «Cotización personalizada» |
| `edificios.html` | Portada con foto; obras grandes, medianas y chicas (gráfico de edificio en la foto); «¿Qué entregamos en cada unidad?»; colocación en tabla; plano → cotización → relevamiento; obras de referencia (solo edificios); formulario con plano obligatorio |
| `empresarial.html` | Portada con foto; cinco fichas (recepción grande, estaciones y coffee point, phone booth, lockers, trabajos a requerimiento); formulario con plano obligatorio |
| `modulares.html` | Portada con la **diferencia modular / placar dibujada** en primera plana; «Tres maneras de pedir» como índice; catálogo **agrupado** (modulares, a medida de un vano, estándar) con medidas en casillas; entrega, colocación y profesionales en tabla; aviso «fuera del catálogo» |
| `massone-home.html` | Portada con «cómo se pide» en 3 pasos; pestañas con foto (Rack de TV, Vajillero, Cajonera, Mesa de luz, Otros); lámina de cada mueble con foto grande, precio, ficha técnica y acciones; «Otros» en bloque azul |
| `ficha-modulares.html` | Configurador de Modulares: módulo curvo, vano a medida, IVA discriminado |
| `ficha-home.html` | Configurador de Home: terminación curva, precio visible, consulta por WhatsApp |
| `cotizacion.html` | «Realizar cotización»: se elige la línea antes de llenar datos |
| `personalizada.html` | Cotización personalizada: formulario abierto, plano obligatorio y aviso de que cuesta más |

Las fichas se abren con `?tipo=`, por ejemplo `ficha-modulares.html?tipo=curvo` o `ficha-home.html?tipo=cajonera`.

## Estructura

```
css/   tokens · base · cabecera · inicio · secciones · formulario · ficha · movimiento
js/    activar      marca que hay JS (sin JS no se oculta nada)
       contacto     teléfono / mail [a confirmar] y enlaces wa.me / mailto
       menu         menú del celular
       foto-azar    foto de cada franja del inicio, que cambia al recargar
       aparecer     fotos que asoman al bajar, regla del plazo y paso actual del proceso
       pestanas     pestañas con foto de Massone Home
       formulario   validación, estados y envío simulado (Edificios, Empresarial, Personalizada)
       catalogo     datos de cada mueble y sus opciones (precios en null)
       pedido       pedido sin pago y armado del mensaje con lo elegido y el precio
       configurador la ficha: opciones, dibujo, fotos de detalle y «Tu elección»
assets/img/  logo (recorte de Recursos/Logo.png) y fotos de ejemplo en 720 y 1400 px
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
| Moneda | **Pesos (ARS)**, marcado «moneda a confirmar». | Fichas, Home y mensaje de WhatsApp |
| Varios módulos / carrito | **Un solo pedido sin pago que junta Modulares y Massone Home.** En la ficha, pestañas «Módulo 1, Módulo 2…» (o «Mueble 1…»). «Tu elección» muestra la otra línea y todo sale en el mismo WhatsApp o mail. Se guarda en el navegador. | Fichas |

## Datos a confirmar

Ningún dato del negocio está inventado. Los que faltan aparecen como `[… a confirmar]`:

- **Contacto:** número de WhatsApp, mail, Instagram, dirección del taller, horario de atención y plazo de respuesta. El número y el mail se cargan en un solo lugar: `js/contacto.js`. Mientras estén vacíos, el botón de WhatsApp abre la app con el mensaje escrito para elegir el chat.
- **Precios:** todos los muebles de Modulares y Home (`js/catalogo.js`, campo `precio`); moneda; costo y zona de colocación; condiciones para profesionales.
- **Especificaciones:** modelo del centro de trabajo CNC; tipo de placa; alto y profundidad estándar de cada módulo; radios estándar del módulo curvo (se muestran 20, 25, 30, 40 y 50 cm, con mínimo de 20 cm); paleta real de colores de placa; marca y modelo de herrajes (corredera, cierre suave, push, manija); peso máximo de los PDF; puertas batientes o corredizas en placares.
- **Plazo:** el plazo de entrega promedio (20 días es tentativo).
- **Obras de referencia:** nombre o dirección, barrio, unidades y equipamiento de cada edificio, más fotos reales. Por ahora son fotos de ejemplo.
- **Rangos:** cantidad de unidades de una obra grande, mediana y chica.
- **Home:** lista de muebles por ambiente (recepción, cuarto, living), que va a mandar el cliente.
- **Laqueados y lustrados a medida:** cómo se consultan. Por ahora se derivan a «Cotización personalizada».
- **Fotos propias** de Massone, en lugar de las de ejemplo.

## Cómo se cumplen los requisitos

- **Menú:** horizontal y arriba; grande (18 px, 48 px de alto por ítem); una sola barra de vidrio claro traslúcido, fija, que no tapa contenido; botón «Realizar cotización». En celular abre una hoja con una lista grande.
- **Inicio:** las 4 líneas en franjas horizontales del mismo alto entran en la primera pantalla, también a 360 × 740 (pedido de esta revisión, en lugar del tablero que había pedido el cliente). «Cotización personalizada» va en el cierre, más discreta. Después: carpintería mecánica, el plazo y el proceso de 7 pasos (plano, cotización, relevamiento, programado, corte, armado y entrega), cada paso con su foto.
- **Catálogo:** se cambia de sección y de mueble solo con clic, mediante enlaces o pestañas. En Modulares el catálogo está agrupado y las «tres maneras» llevan a cada grupo. Las tarjetas son chicas y llevan a la ficha con un clic.
- **Ficha:**
  - medidas de 60, 90, 120 y 180 cm;
  - puertas o cajones, cajón interno, manija vista, oculta o gola, y color;
  - resumen en vivo, varios módulos y detalles con límite de 40 palabras.
  - En Modulares no hay opción recta o curva: hay un «módulo curvo» con ancho, profundidad, radio (mínimo 20 cm) y lado, o en forma de semicírculo o isla. Alto × ancho × profundidad se ven en grande.
  - En Home, la terminación curva es una opción y deshabilita los colores con veta.
  - Los cajones tienen un ancho máximo de 120 cm.
- **Cotización por línea:**
  - Edificios y Empresarial: formulario completo, plano PDF obligatorio (pueden ser varios) y sin plazos fijos.
  - Modulares: precio con IVA discriminado, pocos datos, particular o profesional, y plano opcional.
  - Home: precio visible y consulta por WhatsApp o mail.
  - Personalizada: formulario abierto, plano obligatorio y aviso de que es más caro.
- **WhatsApp y mail:** llevan quién consulta, lo elegido y el precio. No hay pagos, ni carrito con cobro, ni datos bancarios.
- **Colocación:** siempre se ofrece «con» y «sin» colocar.
- **Fuera del catálogo:** mesas ratonas, sillas y madera maciza. Los laqueados y lustrados se tratan como una línea aparte.
- **Accesibilidad:**
  - contraste AA (texto `#151F35` 16.5:1, texto suave `#4D5874` 7.1:1, dorado de texto chico `#765B1A` 6.3:1, dorado sobre azul `#D9B656` 8.8:1, botón principal azul con texto blanco);
  - foco visible y navegación con teclado (pestañas con flechas);
  - HTML semántico y textos alternativos;
  - respeta `prefers-reduced-motion`;
  - hover solo con puntero fino;
  - sin scroll suave.
- **Formularios:** mensajes propios, estados de error, «enviando» y «enviado», con envío simulado y enlaces `wa.me` y `mailto` con el pedido completo.

## Qué queda sin cumplir o a medias

- **Sin JavaScript** el sitio se navega completo, pero el configurador de la ficha no funciona y lo avisa. Los formularios se pueden llenar, pero el envío simulado y la validación propia necesitan JS.
- **WhatsApp no recibe archivos desde un enlace.** El mensaje avisa que los planos se adjuntan en el chat o en el mail. Un envío real con archivos necesita un servidor, que queda fuera de este prototipo.
- **Detalles de herrajes:** las fotos son de ejemplo y no muestran los herrajes reales de Massone. «Cierre suave» usa la misma foto para puertas y cajones.
- **Fotos:** son todas fotografías reales de Unsplash (ninguna es render). Muestran muebles parecidos, no los de Massone; se reemplazan cuando el cliente mande las suyas.
- **La «terminación curva»** de Home se dibuja como esquinas superiores redondeadas. Es una aproximación hasta tener las muestras reales.
