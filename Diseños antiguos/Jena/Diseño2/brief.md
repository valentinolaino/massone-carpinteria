# Prompt · Diseño alternativo del sitio de Carpintería Massone ("Del plano al mueble")

## Contexto

Vas a diseñar una **segunda propuesta**, alternativa, para el sitio web de **Carpintería Massone**, una carpintería mecánica semiindustrial argentina. Es una pyme familiar con taller propio. Su diferencial es el proceso: **dibujan cada mueble, lo cortan en máquina CNC a partir de placas de 183 × 260 cm y lo entregan en unos 15 días**, contra los 2 o 3 meses de una mueblería tradicional. Los diseños se le van a mostrar al cliente, Alejo ("Ale"), y a su padre, que es socio, para que elijan entre esta propuesta y otra que ya existe.

En esta carpeta tenés:

- **El logo** del cliente. Es la fuente de la paleta.
- **Un `.md` con el plan de trabajo.** Ahí están los requerimientos, el alcance, la estructura y los pendientes. **Leelo completo antes de diseñar.** Si algo de este prompt contradice al `.md`, vale el `.md`.
- Puede haber un **prototipo anterior**. Si está, miralo solo para **no repetirlo**: esta propuesta tiene que ser claramente distinta en concepto, layout, tipografía y forma de navegar.

## El concepto: "Del plano al mueble"

Toda la identidad del sitio sale del **dibujo técnico de carpintería**: el plano, las cotas, las líneas de medida, las vistas frontal y lateral, el despiece de una placa. El sitio se tiene que sentir como el tablero de trabajo de un taller que diseña con precisión, no como un catálogo de mueblería.

Cómo bajarlo a diseño:

- **Retícula basada en la placa:** usá la proporción 183 × 260 como módulo de layout para grillas, imágenes y bloques.
- **Cotas como recurso gráfico y funcional:** las medidas de cada mueble (60, 90, 120 y 180 cm) se muestran con líneas de cota reales, no como texto suelto. Al cambiar la medida en la ficha, la cota se actualiza.
- **Plano y foto:** cada mueble se presenta como dibujo de línea y como foto. Pasar de uno a otro es el momento de movimiento principal del sitio: el plano se "construye" y se convierte en el mueble real.
- **Proceso visible:** relevamiento → dibujo → corte CNC → armado → entrega, con los 15 días como dato central. Es la historia que diferencia a Massone. Este proceso sí es una secuencia, así que puede numerarse.
- **Rótulo de plano:** el cajetín de un plano técnico (título, escala, fecha, número de lámina) puede funcionar como encabezado de cada sección o de cada ficha. Usalo con criterio, no como decoración repetida.

Cuidá que el concepto no se vuelva un disfraz: si un recurso de plano no ayuda a entender el producto o a consultar, sacalo.

## Skills a usar, en este orden

1. **Frontend Design:** bajá el concepto a un plan de tokens (color, tipografía, layout y principios). Revisalo contra el brief y contra el prototipo anterior antes de escribir código.
2. **UI UX Pro Max:** usalo para la arquitectura de información, los flujos (catálogo → variante → consulta, y formulario de cotización), los componentes y sus estados.
3. **Emil Kowalski:** diseñá el movimiento. El momento principal es la transición del plano a la foto. Lo demás debe ser rápido y discreto. Respetá `prefers-reduced-motion`.
4. **Impeccable:** criticá y pulí. Buscá lo genérico y lo que sea "efecto por el efecto".
5. **Web Design Guidelines:** auditá accesibilidad, contraste, foco, semántica y responsive, y corregí lo que falle.

Antes de cada etapa, decí en una línea qué skill estás aplicando y qué decidiste con ella.

## Qué entregar

Un **prototipo navegable en HTML/CSS/JS**, en un solo proyecto y sin backend, con todas las pantallas enlazadas. Tiene que estar diseñado para **desktop (1440 px)** y **celular (390 px)**.

Pantallas:

1. **Portada.** Las cuatro secciones tienen que verse con una imagen grande cada una, como pidió el cliente. Acá cada bloque puede ser una "lámina" con su rótulo, y la foto acompañada de su plano. Mostrá también el proceso de 15 días.
2. **Empresarial.** Es una carta de presentación ante empresas (oficinas, recepciones, proyectos a medida con instalación), con formulario de cotización. Usá términos en inglés del rubro: coffee point, phone booth.
3. **Edificios.** Es la **prioridad comercial**. Presenta la oferta para constructoras: muebles para edificios grandes, medianos y chicos, con colocación definitiva en obra. Usa fotos de referencia de departamentos y lleva formulario de cotización. Mostrá el nombre del edificio o la dirección, **nunca el nombre de una constructora**.
4. **Modulares y placares.** Explicá con dibujos la diferencia entre los dos productos: el placar se hace a medida de un vano (ancho × alto × profundidad) y va desarmado; el modular se arma con módulos estándar.
5. **Massone Home.** Es el catálogo de muebles sueltos sin instalación: rack de TV, vajillero, cajonera, mesa de luz y pequeña recepción.
6. **Ficha de producto con variantes:**
   - Medida: 60, 90, 120 o 180 cm, con la cota que se actualiza.
   - Puertas o cajones, y cajón interno.
   - Manija vista, oculta o gola.
   - Terminación recta o curva.
   - Color. Algunos colores no admiten terminación curva: mostrá ese estado deshabilitado.
   - Un campo breve de detalles, con límite de palabras.
   - El plano del mueble refleja las opciones elegidas siempre que sea viable.
7. **Formulario de cotización** (Empresarial y Edificios):
   - Nombre, apellido y empresa o de dónde viene la consulta.
   - Descripción en texto libre con contador de caracteres.
   - Adjuntar planos o renders: encaja con el concepto, así que dale protagonismo.
   - Estados vacío, con error y enviado.
8. **Contacto.** WhatsApp y mail.

Además:

- **Tres nombres propuestos para la sección Edificios**, más profesionales que "Edificios". No uses "Edifice" ni "Buildings": el cliente los descartó.
- **Una hoja breve** con la paleta, la tipografía, los componentes, el movimiento y las decisiones tomadas, para pasarlo a Figma. Incluí la **duración y la curva (`cubic-bezier`) de cada animación**.

## Reglas del negocio (no negociables)

- **El sitio no cobra.** No hay carrito con pago, QR, alias, CBU ni datos bancarios. El botón de compra o consulta abre WhatsApp (`wa.me`) con un mensaje precargado que incluya el producto y las variantes elegidas, o abre un mail armado.
- No hay registro ni cuentas de usuario.
- No incluyas mesas ratonas, sillas, camas ni muebles de madera maciza.
- No inventes datos del negocio: ni años de trayectoria, ni cantidad de clientes, ni testimonios, ni nombres de constructoras, ni premios. Los únicos datos que podés usar son los del `.md`. Lo demás va como `[dato a confirmar]`.
- Los teléfonos, mails e Instagram son provisorios. Usá marcadores, no los del logo.

## Dirección visual

- **La paleta sale del logo.** Extraé los colores exactos del archivo. El color principal del logo es ideal para el trazo de los planos.
- **Tema claro:** fondo de papel o tablero claro, con el trazo en el color del logo. **No uses fondo azul tipo "blueprint"**: al cliente ya le pareció feo un sitio con fondo azul.
- **Nada extravagante en el color.** La riqueza visual la dan las líneas, las cotas y la fotografía.
- **Las tarjetas no son cuadradas** (lo pidió el cliente). Las puntas curvas son el rasgo propio de Massone: aparecen en los planos como detalle de terminación y pueden aparecer en la forma de las piezas.
- **Tipografía:** buscá una combinación que remita al dibujo técnico y a la rotulación sin caer en lo frío. Evitá las fuentes de la otra propuesta si existe.
- **Fotografía:** usá las imágenes de la carpeta si las hay; si no, placeholders con una etiqueta de qué foto va, por ejemplo `[Foto: CNC cortando placa]`. Los planos podés dibujarlos vos en SVG. No uses fotos de stock con derechos dudosos.
- **Mostrá la máquina,** no a una persona con un cepillo.

## Texto

- En español rioplatense ("consultanos", "elegí"), en tono profesional, preciso y directo, como habla alguien que fabrica.
- Los botones dicen lo que pasa: "Consultar por WhatsApp", "Pedir cotización", "Enviar planos".
- Nada de relleno de marketing ni frases que suenen a IA.

## Calidad mínima

- Responsive real en 390, 768, 1024 y 1440 px, sin desbordes horizontales. En el celular, los planos se simplifican y no se achican hasta volverse ilegibles.
- Contraste AA, foco visible con teclado, etiquetas en todos los campos e imágenes con `alt`. Los SVG decorativos van con `aria-hidden`.
- Con `prefers-reduced-motion`, el plano y la foto se muestran sin animación.

## Proceso

1. Leé el `.md`, el logo y, si existe, el prototipo anterior. Resumí en 5 líneas el negocio y en qué se va a diferenciar esta propuesta.
2. Armá el plan de tokens y un boceto ASCII de la portada y de la ficha de producto. Revisalo contra el brief. Si algo se parece a lo genérico o a la otra propuesta, cambialo y decí qué cambiaste.
3. Construí todas las pantallas.
4. Sacá capturas de desktop y celular de cada pantalla, criticalas con Impeccable y corregí.
5. Auditá con Web Design Guidelines y corregí.
6. Cerrá con:
   - Una **comparación breve con la otra propuesta**: en qué se diferencian y para qué tipo de cliente funciona mejor cada una.
   - Una lista de **preguntas para Ale**, tomando los pendientes del `.md` que afectan al diseño: nombres de secciones, precios visibles o a consulta, moneda, y qué se muestra en Empresarial.
