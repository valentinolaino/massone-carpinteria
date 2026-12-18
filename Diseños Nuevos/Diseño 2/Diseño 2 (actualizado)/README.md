# Diseño 2 · Carpintería Massone

Prototipo navegable en HTML, CSS y JavaScript nativo. Sin build ni dependencias.

**Cómo verlo:** abrí `index.html` con doble clic, o corré `python3 -m http.server` desde esta carpeta. (Las fuentes Jost y Albert Sans vienen de Google Fonts; sin conexión se usa una sans del sistema.)

## Concepto
Mosaico de 4 fotos que mezcla los dos formatos que le gustaron a Ale: **Edificios** grande y vertical (más peso comercial), **Empresarial** horizontal y dos recuadros chicos; cada uno con etiqueta («Para constructoras»…) y se expanden al pasar el mouse (solo con puntero fino). La foto de cada recuadro cambia al recargar. El menú es horizontal y traslúcido sobre la foto. La presentación (carpintería mecánica → plazo → proceso de 7 pasos animado con el scroll) va debajo, sobre un bloque azul con foto.

## Páginas
`index` · `edificios` · `empresarial` · `modulares` · `home` (ambas con filtros) · `ficha-modular` · `ficha-home` (configurador) · `mis-muebles` (carrito) · `pedido` (4 pasos: resumen, datos, envío a Massone por WhatsApp o mail, listo) · `cotizar-edificios` · `cotizar-empresarial` · `cotizacion-personalizada`

## Estructura
- `css/`: `tokens.css` (color, tipografía, espacios), `base.css`, `layout.css` y un archivo por área.
- `js/`: un archivo por tarea (`menu`, `aparicion`, `inicio`, `catalogo`, `dibujo`, `configurador`, `planos`, `cotizacion`, `contacto`).
- `img/`: fotos de ejemplo (ver `CREDITOS.md`) y logo.

## Decisiones sin definir (marcadas en el pie de cada página)
Tipografía propuesta Jost + Albert Sans · «Massone Edificios» tentativo · plazo «20 días» a confirmar · precios en pesos como propuesta · varios módulos agrupados en un pedido por línea  · paleta con valores de referencia (Pantone pendiente).

Todo dato no confirmado figura como `[dato a confirmar]`: precios, IVA, plazos, teléfono, mail, Instagram, especificaciones de herrajes, alto y profundidad de módulos, radios estándar, obras de referencia.

## Carrito y pedido (agregado después)
Mis muebles junta Modulares y Home y se guarda en el navegador. El sitio NO cobra: la página de pedido arma el resumen, pide los datos y abre WhatsApp o el mail de Massone con el pedido ya escrito; Massone coordina pago y entrega por su cuenta. WhatsApp, mail, plazo de respuesta, costos y zonas de envío son `[dato a confirmar]`. "Tu elección" queda fija al scrollear en las fichas.
