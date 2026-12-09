# Diseño 3 · «Plano de corte»

Prototipo navegable del sitio de Carpintería Massone para la reunión del jueves 17 de diciembre. Sigue la dirección de [`../DISEÑO.md`](../DISEÑO.md) y el contexto de [`../CONTEXTO.md`](../CONTEXTO.md).

## Cómo verlo

- Abrí `index.html` con doble clic, o
- desde esta carpeta: `python3 -m http.server 8000` y entrá a <http://localhost:8000>.

Es HTML, CSS y JavaScript nativo, sin build ni dependencias. Lo único externo son las fuentes de Google Fonts.

## Concepto

**Inicio = un tablero de muestras.** Mezcla los dos formatos que eligió Ale: el **mosaico** (una foto grande y tres chicas) y la **franja de fotos que se expanden** al pasar el mouse.

- **Edificios** es el panel **vertical grande** a la izquierda, porque es la prioridad comercial.
- Empresarial, Modulares y placares, y Massone Home son **franjas horizontales** a la derecha. Cada una se agranda al pasar el mouse o con el foco del teclado, y Edificios también. Es la idea de Ale de «uno vertical y se hace más grande el otro horizontal».
- Cada foto lleva una etiqueta del tipo «Para constructoras» y **cambia al recargar** la página.
- Las cuatro fotos son **piezas de una placa**: entre ellas queda solo la línea fina del corte de sierra.

**Identidad «Plano de corte».** El sitio se lee como el plano de corte de un taller CNC:
- fondo blanco como una placa de melamina; el azul del logo en bloques con foto (portadas, presentación, «Tu elección»), nunca como fondo de todo el sitio;
- el dorado del logo solo para **medir** (cotas, la regla del plazo, la línea del proceso) y para la **acción principal** («Realizar cotización» es dorado en todo el sitio);
- esquinas casi rectas (3–6 px), como una pieza recién cortada; etiquetas blancas sobre las fotos, como las etiquetas que llevan las piezas;
- la marca va en una **chapa blanca**, como la chapa del fabricante en un mueble: el logo se ve con sus colores sobre fondo oscuro y claro, sin modificarlo;
- títulos sin rótulos encima ni palabras sueltas en otro color: el título se sostiene solo;
- un **dibujo técnico vivo** en la ficha, que acompaña medida, frente, manija, color y curva.

**Cabecera.** Arriba de todo, el menú va en su lugar, con letras claras directo sobre la franja azul con foto (no es una barra cerrada) y la página le reserva el espacio: no tapa ninguna opción. Recién cuando se baja más allá de la portada (o del tablero del inicio) vuelve como una **barra de vidrio claro traslúcido**, más baja, que deja ver lo que pasa debajo. Al subir otra vez hasta la portada, se va. En las fichas, que no tienen portada, la cabecera va sobre blanco.

**Movimiento: «cierre suave».** Todo entra como un cajón con cierre suave: arranca rápido y frena al final, sin rebotes; las salidas son más cortas que las entradas.
- Un solo momento armado: al entrar al inicio, las cuatro piezas se terminan de abrir una tras otra, en menos de un segundo, partiendo de una pieza ya visible.
- Al bajar, las fotos asoman (se abre la franja de abajo y la imagen se asienta). El texto no se anima.
- La línea dorada del proceso avanza **con el scroll**, atada a la posición de lectura (en Chrome, Edge y Safari recientes; en los demás se completa paso a paso).
- Las piezas del inicio se agrandan al pasar el mouse con 60 ms de intención, para que no salten al cruzar la pantalla.
- Con `prefers-reduced-motion` se quitan desplazamientos, recortes y cambios de tamaño; quedan los cambios de color y opacidad que explican estados.

## Páginas

| Página | Qué tiene |
|---|---|
| `index.html` | Menú; tablero de 4 secciones; entrada «Cotización personalizada» en segundo plano; carpintería mecánica (bloque azul con foto); plazo promedio; proceso de 7 pasos con foto, animado con el scroll; preguntas frecuentes |
| `edificios.html` | Obras grandes, medianas y chicas (gráfico de edificio sobre foto); «¿Qué entregamos en cada unidad?»; con o sin colocación; obras de referencia (solo edificios); formulario con plano obligatorio |
| `empresarial.html` | Mosaico con recepción corporativa, estaciones de trabajo y coffee point, phone booth, lockers y trabajos a requerimiento; formulario con plano obligatorio |
| `modulares.html` | Tres opciones grandes (modulares, a medida de un vano, estándar); diferencia modular / placar; catálogo con filtro de imágenes |
| `massone-home.html` | Pestaña con foto por mueble (Rack de TV, Vajillero, Cajonera, Mesa de luz, Otros); precio visible; tarjeta «¿Buscás otro mueble?» |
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
       cabecera     la barra traslúcida que aparece después de la portada
       menu         menú del celular
       foto-azar    foto del inicio que cambia al recargar
       aparecer     fotos que asoman al bajar, pasos del proceso y regla del plazo
       pestanas     pestañas con foto de Massone Home
       filtro       filtro con imágenes del catálogo de Modulares
       formulario   validación, estados y envío simulado (Edificios, Empresarial, Personalizada)
       catalogo     datos de cada mueble y sus opciones (precios en null)
       pedido       pedido sin pago y armado del mensaje con lo elegido y el precio
       configurador la ficha: opciones, dibujo, fotos de detalle y «Tu elección»
assets/img/  logo (recorte de Recursos/Logo.png) y fotos de ejemplo en 720 y 1400 px
CREDITOS.md  fuente y licencia de cada foto
```

## Puntos SIN DEFINIR: qué propone este diseño

Todo esto está marcado en las páginas con un borde punteado dorado («propuesta» o «a confirmar»).

| Punto | Propuesta | Dónde se ve |
|---|---|---|
| Tipografía | **Red Hat Display** 600–800 en títulos: geométrica pero con curvas blandas, prolija, «no tan recta, tampoco firulete». **Red Hat Text** en el texto: el mismo dibujo, pensado para leer en tamaño grande. Una sola familia. | Todo el sitio (`css/tokens.css`) |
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

- **Menú:** horizontal y arriba; grande (18 px, 48 px de alto por ítem); letras sobre la foto arriba de todo y vidrio traslúcido al bajar, sin tapar contenido; botón «Realizar cotización». En celular abre una hoja con una lista grande.
- **Inicio:** las 4 pestañas con foto entran en la primera pantalla, también a 360 × 740. La quinta entrada va debajo, más discreta. La presentación va después: carpintería mecánica, luego el plazo y luego el proceso de 7 pasos (plano, cotización, relevamiento, programado, corte, armado y entrega), cada paso con su foto.
- **Catálogo:** se cambia de sección y de mueble solo con clic, mediante enlaces, pestañas o filtro. Las tarjetas son chicas y llevan a la ficha con un clic.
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
  - contraste AA (dorado de texto chico `#7A5F1C`, dorado sobre azul y botón de acción `#D9B656` con texto azul (8.8:1));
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
- **La «terminación curva»** de Home se dibuja como esquinas superiores redondeadas. Es una aproximación hasta tener las muestras reales.
