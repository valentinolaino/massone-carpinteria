# Notas para la reunión · Diseño 1 (Carpintería Massone)

Guía rápida para revisar el prototipo de **`Diseños Nuevos/Diseño 1/`** junto a Ale y su padre, con las decisiones provisorias tomadas, los datos pendientes de confirmación y las preguntas clave por sección.

---

## 1. Decisiones tomadas sobre «SIN DEFINIR»

Estas cinco definiciones quedaron abiertas tras la revisión del 6 y 7 de diciembre. En el diseño figuran como **propuestas visibles** para validar en la reunión, no como decisiones cerradas:

| Punto | Propuesta en Diseño 1 | Qué validar en la reunión |
| --- | --- | --- |
| **Tipografía** | **Manrope** (pesos 500–800, títulos con palabra destacada en dorado) + **DM Sans** (cuerpo) + **JetBrains Mono** (cotas y etiquetas técnicas). | Confirmar con Ale si Manrope coincide con la fuente que prefirió frente a Jost (Jena D4) o si quiere probar otra variante sin serifas ni trazos finos. |
| **Nombre de Edificios** | **«Massone Edificios»** (marcado como `[nombre tentativo]` en el breadcrumb de `edificios.html` y el footer de `index.html`). | Definir si queda «Massone Edificios», «Edificios» a secas o «Massone Obra». |
| **Plazo promedio** | **`~20 días [dato a confirmar]`** en la presentación del taller (`index.html`), aclarando que en **Edificios no hay plazos fijos** (depende de escala y etapas). | Confirmar si se deja `~20 días`, `~15 días` u otra redacción (por ejemplo, rango orientativo). |
| **Moneda de los precios** | **Pesos argentinos (`$`)** con formato `es-AR` y aviso explícito `[precios de referencia a confirmar]`. | Definir si los valores publicados de **Modulares y placares** y **Massone Home** van en **pesos** o en **dólares**. |
| **Agrupación de varios módulos / pedido sin cobro** | Doble mecanismo en `producto.html`:<br>1) Pestañas **«Módulo 1, Módulo 2…»** dentro de la ficha para armar y editar varias piezas en el mismo pedido.<br>2) Bloque **«Tu pedido general»** (persistido en `localStorage`, accesible desde «Mi pedido» en el header) para enviar todo junto por WhatsApp o mail sin pagos ni cobro online. | **Aclaración clave:** el pedido/carrito general agrupa **únicamente** ítems de **Modulares y placares** y **Massone Home** (las líneas **Edificios**, **Empresarial** y **Cotización personalizada** se consultan aparte por formulario con plano PDF obligatorio). Validar si esta separación resulta clara o si prefieren unificar algo más. |

---

## 2. Lista completa de `[dato a confirmar]`

### Identidad visual y contacto
- **Paleta oficial del logo (Pantone pendiente):** en `css/tokens.css` se usan valores referenciales (`#16294E` / `#0E1B36` azul marino, `#C9A227` dorado, `#FAF7F0` marfil).
- **WhatsApp oficial:** figura `+54 9 11 0000-0000` (y enlace `wa.me/5491100000000` en `forms.js`, `configurator.js` y HTML).
- **Correo electrónico oficial:** figura `presupuestos@carpinteriamassone.com`.
- **Instagram y ubicación del taller:** figura `@carpinteriamassone` y `Zona [dato a confirmar]` en el footer de `index.html`.

### Producción, medidas y especificaciones técnicas
- **Plazo promedio de entrega:** `~20 días [dato a confirmar]` en `index.html`.
- **Placa y espesor:** se muestra placa `183 × 260 cm` con `[espesor y marcas a confirmar]` (en `producto.html` se usa `18 mm` como referencia).
- **Empresarial (`empresarial.html`):** especificaciones acústicas y alcance constructivo de **Phone booth** (`[especificaciones acústicas a confirmar]`).
- **Muestrario de colores y terminación curva:** paleta de melaminas (`Roble Natural`, `Blanco Mate`, `Gris Hormigón`, `Grafito`, `Azul Massone`) y disponibilidad exacta de colores para terminación curva en Massone Home y módulo curvo.
- **Imágenes reales del taller y obras:** todas las fotos actuales son placeholders con licencia libre documentados en `CREDITOS.md` (con atributo `data-foto` indicando qué foto propia de Massone debe reemplazar cada una).

### Edificios y obras de referencia (`edificios.html`)
- **Rango de unidades para obras grandes:** `[rango unidades a confirmar]` en la tarjeta «Obras grandes».
- **Obras de referencia (solo edificios, sin nombres de constructoras):**
  - Obra grande: nombre del edificio, zona/ubicación (`Capital Federal [zona a confirmar]`) y `[cantidad de unidades a confirmar]`.
  - Obra mediana: nombre del edificio, `[ubicación a confirmar]` y `[detalle a confirmar]`.
  - Obra chica: nombre del edificio, `[ubicación a confirmar]` y `[detalle a confirmar]`.

### Precios referenciales (`modulares.html`, `home.html`, `producto.html`)
- **Modulares y placares:** precios base desde `$ 98.000` hasta `$ 240.000` + IVA (21%), más adicionales por perfil Gola, cajón interno, laqueado y módulo curvo (`[precios de referencia a confirmar]`).
- **Massone Home:** precios visibles de referencia (`Rack de TV $ 310.000`, `Vajillero $ 265.000`, `Cajonera $ 195.000`, `Mesa de luz $ 95.000`, `Pequeña recepción / Otros $ 285.000`), más adicional por terminación curva y laqueado (`[dato a confirmar]`).

---

## 3. Dudas y puntos a revisar con Ale y su padre

### Estructura general e Inicio (`index.html`)
- **Composición del inicio (mosaico híbrido + expansión):** validar si les cierra la mezcla propuesta —**Edificios** vertical y más grande a la izquierda, **Empresarial** horizontal arriba a la derecha, y **Modulares / Home** expandibles abajo— junto con las etiquetas de público (`Para constructoras`, `Para empresas y estudios`, etc.).
- **Menú superior traslúcido:** confirmar si el tamaño de letra y el contraste sobre las fotos les resulta cómodo y legible para compradores de constructoras (edad del padre de Ale).
- **Quinta entrada («Cotización personalizada»):** revisar si queda lo suficientemente visible para quien la busca, pero claramente en segundo plano respecto de las 4 líneas principales.
- **Presentación debajo (taller CNC + 7 pasos):** validar el texto de presentación («muebles diseñados y maquinados en un centro de trabajo»), los sistemas de ensamble mencionados (Rafix, Minifix, tarugos) y la secuencia exacta de 7 pasos (`plano → cotización → relevamiento → programado → corte → armado → entrega`).

### Revisión por sección
- **Edificios (`edificios.html`):**
  - Confirmar si la distinción visual entre **obras grandes, medianas y chicas** (foto + ícono) y la posibilidad de dividir obras grandes en etapas comunica bien la propuesta de valor.
  - Revisar el bloque **«¿Qué entregamos en cada unidad?»** (Cocina, Placares, Vestidores — definir si también suman vanitorys o lavaderos) y la opción explícita de **colocados en obra o sin colocar**.
  - Pedir fotos reales y nombres/direcciones autorizadas de **3 edificios de referencia** (sin mencionar constructoras).
- **Empresarial (`empresarial.html`):**
  - Confirmar si las 5 categorías mostradas (**Recepción corporativa**, **Estaciones de trabajo y coffee point**, **Phone booth**, **Lockers**, **Trabajos específicos a requerimiento**) cubren todo lo que fabrican hoy o si hay que sacar/sumar alguna (por ejemplo, confirmar si fabrican cabinas *phone booth* completas).
- **Modulares y placares (`modulares.html`):**
  - Validar la explicación en primera plana de la **diferencia entre modular y placar** y las 3 opciones grandes (`Muebles modulares`, `A medida de un vano`, `Muebles estándar`).
  - Confirmar cómo quieren mostrar el **IVA discriminado** y si los precios van con o sin colocación por defecto.
  - Revisar la lista final de variantes de **Módulo curvo** (esquinero, semicírculo, isla; radios estándar desde 20 cm; lado izquierdo/derecho) y si falta alguna medida estándar fuera de `60 / 90 / 120 / 180 cm`.
- **Massone Home (`home.html`):**
  - **Flujo de consulta en Massone Home:** hoy al hacer clic en cualquier mueble se entra al configurador (`producto.html?linea=home`), donde se elige medida, terminación recta o curva, color y perfil (**Particular / Profesional**) y se dispara directo el mensaje de WhatsApp o mail con **lo elegido y el precio visible**, sin formulario de presupuesto. Confirmar con Ale si prefieren mantener este paso por configurador o sumar además un botón de WhatsApp directo desde cada tarjeta de `home.html`.
  - Confirmar la **lista definitiva de muebles por ambiente** (living, comedor, dormitorio, recepción) que Ale comentó que iba a enviar, y qué entra en **«Otros»**.
- **Configurador (`producto.html`):**
  - Validar el tamaño de los **desplegables compactos**, la visibilidad de **Alto × Ancho × Profundidad** en grande y el panel fijo **«Tu elección»** a la derecha.
  - Confirmar las reglas técnicas incluidas: aviso de taller en cajones mayores a 90 cm (máx. 120 cm), restricción de colores cuando se elige terminación curva en Home, y forma de elegir **Laqueado / lustrado a medida** dentro del mismo configurador.
  - Definir la lista real de **colores/melaminas** disponibles y los **precios reales** (o si algún ítem debe decir «Precio a consultar» hasta confirmar).
- **Cotización personalizada (`personalizada.html`):**
  - Confirmar si el tono del aviso de mayor costo disuade lo suficiente a consultas chicas fuera de estándar sin espantar pedidos especiales rentables.
