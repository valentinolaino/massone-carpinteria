# Prompt · Tercera propuesta de diseño para Carpintería Massone ("El muestrario")

## Contexto

Vas a diseñar una **tercera propuesta**, alternativa, para el sitio web de **Carpintería Massone**, una carpintería mecánica semiindustrial argentina. Es una pyme familiar con taller propio: dibujan cada mueble, lo cortan en máquina CNC a partir de placas y lo entregan en unos 15 días. Los diseños se le van a mostrar al cliente, Alejo ("Ale"), y a su padre, que es socio, para que elijan entre tres propuestas.

En esta carpeta tenés:

- **El logo** del cliente. Es la fuente de la paleta de marca.
- **Un `.md` con el plan de trabajo.** Ahí están los requerimientos, el alcance, la estructura y los pendientes. **Leelo completo antes de diseñar.** Si algo de este prompt contradice al `.md`, vale el `.md`.
- Puede haber **prototipos anteriores**: uno de estilo premium y técnico, y otro basado en planos y cotas ("Del plano al mueble"). Si están, miralos solo para **no repetirlos**. Esta propuesta tiene que diferenciarse de los dos en concepto, layout, tipografía y forma de navegar.

## El concepto: "El muestrario"

En una carpintería, el cliente decide tocando: el muestrario de placas, los colores, los cantos, la manija, la diferencia entre una punta recta y una curva. Esta propuesta convierte el sitio en ese **muestrario físico**: el material y la terminación son los protagonistas, y se navega eligiendo, comparando y combinando piezas.

Cómo bajarlo a diseño:

- **Las muestras como unidad visual:** las tarjetas y los bloques se comportan como piezas de muestrario, es decir, recortes de placa con su canto visible, su color y su nombre. Las puntas curvas (el rasgo propio de Massone) aparecen en la forma de las piezas.
- **Lo táctil:** las muestras reaccionan al hover y al toque como algo que se levanta de la mesa (sombra, leve elevación), con movimiento corto y preciso.
- **Combinar antes de consultar:** en la ficha de producto, el cliente arma su mueble eligiendo muestras (color, manija, terminación, medida). La combinación elegida queda visible como un pequeño "juego de muestras" que viaja al mensaje de WhatsApp.
- **Comparar:** ver lado a lado recta contra curva, manija vista contra gola, y un color contra otro. Ayuda a decidir y muestra el nivel de detalle de Massone.
- **Fotografía de detalle:** primeros planos de cantos, uniones a 45°, texturas y herrajes, combinados con fotos de los muebles terminados en su espacio.

Cuidá que el concepto sirva para decidir y consultar. Si una muestra o un efecto no ayuda a eso, sacalo.

## Skills a usar, en este orden

1. **Frontend Design:** bajá el concepto a un plan de tokens (color, tipografía, layout y principios). Separá la **paleta de marca**, que sale del logo, de la **paleta de producto**, que son los colores de placa, marcados como `[colores reales a confirmar]`. Revisá el plan contra el brief y contra las otras propuestas antes de escribir código.
2. **UI UX Pro Max:** usalo para la arquitectura de información, los flujos (catálogo → combinar muestras → consultar, y formulario de cotización), los patrones de selección y comparación, y los estados.
3. **Emil Kowalski:** diseñá lo táctil. Elevación de las muestras, selección, cambio de color en la ficha y comparación. Movimientos cortos e interrumpibles, nada decorativo que se repita. Respetá `prefers-reduced-motion`.
4. **Impeccable:** criticá y pulí. Buscá lo genérico, lo recargado y lo que parezca una tienda online cualquiera.
5. **Web Design Guidelines:** auditá accesibilidad, contraste, foco, semántica y responsive, y corregí lo que falle. Ojo especial con los selectores de color: tienen que ser accesibles por teclado, tener nombre y no depender solo del color.

Antes de cada etapa, decí en una línea qué skill estás aplicando y qué decidiste con ella.

## Qué entregar

Un **prototipo navegable en HTML/CSS/JS**, en un solo proyecto y sin backend, con todas las pantallas enlazadas. Tiene que estar diseñado para **desktop (1440 px)** y **celular (390 px)**.

Pantallas:

1. **Portada.** Las cuatro secciones tienen que verse con una imagen grande cada una, como pidió el cliente. Acá cada bloque puede ser una gran pieza del muestrario, con su foto. Sumá un acceso para "explorar terminaciones" que muestre los materiales y opciones de Massone.
2. **Empresarial.** Es una carta de presentación ante empresas (oficinas, recepciones, proyectos a medida con instalación), con formulario de cotización. Usá términos en inglés del rubro: coffee point, phone booth.
3. **Edificios.** Es la **prioridad comercial**. Presenta la oferta para constructoras: muebles para edificios grandes, medianos y chicos, con colocación definitiva en obra. Usa fotos de referencia de departamentos y lleva formulario de cotización. Mostrá el nombre del edificio o la dirección, **nunca el nombre de una constructora**. Para este público, las terminaciones se pueden presentar como "línea de terminaciones para obra".
4. **Modulares y placares.** Explicá la diferencia entre los dos productos: el placar se hace a medida de un vano (ancho × alto × profundidad) y va desarmado; el modular se arma con módulos estándar.
5. **Massone Home.** Es el catálogo de muebles sueltos sin instalación: rack de TV, vajillero, cajonera, mesa de luz y pequeña recepción.
6. **Ficha de producto con variantes**, como armado de muestras:
   - Medida: 60, 90, 120 o 180 cm.
   - Puertas o cajones, y cajón interno.
   - Manija vista, oculta o gola.
   - Terminación recta o curva.
   - Color. Algunos colores no admiten terminación curva: mostrá ese estado deshabilitado y explicá por qué.
   - Un campo breve de detalles, con límite de palabras.
   - Un resumen visible de la combinación elegida.
7. **Explorar terminaciones.** Es una página o panel con los colores, las manijas y las terminaciones, y una comparación lado a lado.
8. **Formulario de cotización** (Empresarial y Edificios):
   - Nombre, apellido y empresa o de dónde viene la consulta.
   - Descripción en texto libre con contador de caracteres.
   - Adjuntar planos o renders.
   - Opción de sumar las muestras que le interesan.
   - Estados vacío, con error y enviado.
9. **Contacto.** WhatsApp y mail.

Además:

- **Tres nombres propuestos para la sección Edificios**, más profesionales que "Edificios". No uses "Edifice" ni "Buildings": el cliente los descartó.
- **Una hoja breve** con la paleta de marca, la paleta de producto, la tipografía, los componentes, el movimiento (con la duración y la curva `cubic-bezier` de cada animación) y las decisiones tomadas, para pasarlo a Figma.

## Reglas del negocio (no negociables)

- **El sitio no cobra.** No hay carrito con pago, QR, alias, CBU ni datos bancarios. El botón de consulta abre WhatsApp (`wa.me`) con un mensaje precargado que incluya el producto y la combinación elegida, o abre un mail armado.
- No hay registro ni cuentas de usuario. Si hay una lista de "muestras guardadas", vive solo en la sesión.
- No incluyas mesas ratonas, sillas, camas ni muebles de madera maciza.
- No inventes datos del negocio: ni años de trayectoria, ni cantidad de clientes, ni testimonios, ni nombres de constructoras, ni marcas de placas, ni premios. Usá solo los datos del `.md`. Lo demás va como `[dato a confirmar]`.
- Los teléfonos, mails e Instagram son provisorios. Usá marcadores, no los del logo.

## Dirección visual

- **Marca:** los colores exactos del logo, para la tipografía, los acentos y la interfaz.
- **Producto:** los colores de placa son contenido, no decoración. Dejalos claramente marcados como provisorios.
- **Tema claro:** fondo claro y cálido, como la mesa donde se apoyan las muestras. **No uses el azul como fondo dominante**: al cliente ya le pareció feo un sitio con fondo azul.
- **Nada extravagante en el color de la interfaz.** El color lo ponen las muestras y las fotos.
- **Las tarjetas no son cuadradas** (lo pidió el cliente). Las puntas curvas de Massone aparecen en la forma de las piezas.
- **Tipografía:** cálida y legible, con carácter de catálogo de materiales. Evitá las combinaciones de las otras propuestas si existen.
- **Fotografía:** usá las imágenes de la carpeta si las hay; si no, placeholders con una etiqueta de qué foto va, por ejemplo `[Foto: detalle canto curvo]`. Las muestras de color podés generarlas en CSS. No uses fotos de stock con derechos dudosos.
- **Mostrá la máquina y el detalle de fabricación,** no a una persona con un cepillo.

## Texto

- En español rioplatense ("elegí", "combiná", "consultanos"), en tono cercano pero profesional.
- Los botones dicen lo que pasa: "Consultar esta combinación", "Pedir cotización", "Comparar terminaciones".
- Nada de relleno de marketing ni frases que suenen a IA.

## Calidad mínima

- Responsive real en 390, 768, 1024 y 1440 px, sin desbordes horizontales. En el celular, la comparación lado a lado pasa a un formato que se pueda usar con el pulgar.
- Contraste AA, foco visible con teclado, etiquetas en todos los campos e imágenes con `alt`. Cada muestra de color tiene su nombre escrito.
- Con `prefers-reduced-motion`, sin elevaciones ni transiciones de color animadas.

## Proceso

1. Leé el `.md`, el logo y, si existen, los prototipos anteriores. Resumí en 5 líneas el negocio y en qué se va a diferenciar esta propuesta de las otras dos.
2. Armá el plan de tokens y un boceto ASCII de la portada, la ficha de producto y "Explorar terminaciones". Revisalo contra el brief. Si algo se parece a lo genérico o a las otras propuestas, cambialo y decí qué cambiaste.
3. Construí todas las pantallas.
4. Sacá capturas de desktop y celular de cada pantalla, criticalas con Impeccable y corregí.
5. Auditá con Web Design Guidelines y corregí.
6. Cerrá con:
   - Una **comparación breve entre las tres propuestas**: en qué se diferencia cada una y qué le conviene a Massone según su prioridad, que es Edificios.
   - Una lista de **preguntas para Ale**, tomando los pendientes del `.md` que afectan al diseño, más los colores de placa reales y las manijas que ofrece.
