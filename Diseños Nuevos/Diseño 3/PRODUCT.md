# Product

<!-- impeccable:product-schema 1 -->

Registro de producto del Diseño 3. Sale de `../CONTEXTO.md` y `../DISEÑO.md` (reunión con el cliente del 6 y 7 de diciembre de 2026) y del pedido de rediseño del equipo. Si algo choca, valen esos dos archivos.

## Platform

web

## Stack

Prototipo estático en HTML, CSS y JavaScript nativo, sin build ni dependencias. Se abre con doble clic. Lo único externo son las fuentes de Google Fonts. Los formularios simulan el envío; los botones arman enlaces `wa.me` y `mailto`.

## Users

- **Constructoras** (prioridad comercial): equipan todas las unidades de un edificio con cocinas, placares, vestidores y vanitorys. Cotizan con planos. Muchos compradores tienen la edad del padre del cliente: piden un menú grande y claro.
- **Empresas, oficinas y estudios**: recepciones, puestos de trabajo, coffee point, phone booth, lockers.
- **Particulares y profesionales (carpinteros, arquitectos, mayoristas)**: módulos estándar, placares a medida de un vano y muebles sueltos de Massone Home.

## Product Purpose

Sitio de presentación y pedidos de Carpintería Massone. Modulares y placares y Massone Home funcionan como una tienda: se elige medida y color en cada mueble, se suma al carrito y se completa un checkout con los datos de contacto y entrega. No cobra: el pedido termina en WhatsApp o mail con quién pide, qué eligió y el precio. Edificios y Empresarial siguen siendo pedidos de cotización con planos. Éxito: pedidos completos y cotizaciones de obra con planos.

## Positioning

Carpintería mecánica semiindustrial con taller propio: cada mueble se programa y se corta en un centro de trabajo CNC a partir de placas de 183 × 260 cm, en medidas estándar de 60, 90, 120 y 180 cm, repetibles en volumen, en plazos cortos. Lo hecho «recontra personalizado» sigue existiendo, pero aparte y más caro.

## Operating Context

- Secciones: Edificios (nombre a confirmar; propuesta «Massone Edificios»), Empresarial, Modulares y placares, Massone Home, y una quinta entrada en segundo plano: Cotización personalizada.
- Tiendas de Modulares y placares y de Massone Home con filtro, orden por precio y medida y color elegibles en cada tarjeta; página de producto con galería y cantidad; carrito único para las dos líneas (cada ítem lleva la etiqueta de su línea) y checkout.
- Formularios distintos por línea: plano obligatorio en Edificios, Empresarial y Personalizada; particular / profesional en Modulares y Home.

## Capabilities and Constraints

- Sin pagos ni datos bancarios. Sin plazos fijos en Edificios.
- No se nombran constructoras ni empresas; obras de referencia solo como edificio o dirección.
- Plazos, teléfonos, mails, obras y especificaciones pendientes se muestran como `[dato a confirmar]`.
- **Precios de ejemplo** en los muebles de las dos tiendas (pedido del equipo, diciembre de 2026, para ver el sitio con precios). Están en `js/productos.js`, se avisan como «precios de ejemplo» y se reemplazan por la lista real. No se muestra «+ IVA» en ningún lado.
- Los botones «Cotizar» bajan con un desplazamiento animado hasta el formulario de la misma página (pedido del equipo; con `prefers-reduced-motion` salta directo). Hover solo con puntero fino; funciona desde 360 px.

## Brand Commitments

- Nombre Carpintería Massone; logo del cliente (`assets/img/logo-massone.png`, recorte de `Recursos/Logo.png`) sin modificar.
- Azul marino y dorado del logo; el azul como bloque o con foto, nunca como fondo de todo el sitio. Color dominante: blanco (pedido del equipo para este rediseño).
- Menú arriba, horizontal, grande, traslúcido sobre la foto; botón «Realizar cotización».
- Tipografía «no tan recta, tampoco tan firulete».
- Tono profesional de taller, tuteo rioplatense; términos en inglés cuando el público los usa.

## Evidence on Hand

- Fotos de ejemplo con licencia libre, marcadas como «foto de ejemplo» y listadas en `CREDITOS.md`. No son obras de Massone. Prohibido usar renders: solo fotos reales.
- No hay testimonios, clientes nombrados ni cifras confirmadas: no se inventan. La única excepción son los precios de ejemplo de las tiendas, pedidos por el equipo y avisados como tales.

## Product Principles

1. Lo que se muestra es el producto real: fotos reales, no renders ni dibujos.
2. La obra va primero, sin dejar de atender a particulares.
3. Cada consulta llega completa: quién es, qué eligió y cuánto cuesta.
4. Las medidas y restricciones de fabricación se explican donde se eligen.

## Accessibility & Inclusion

Contraste AA; textos y controles grandes para un público mayor; `prefers-reduced-motion`; teclado completo; errores de formulario propios y anunciados.
