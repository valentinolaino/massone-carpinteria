# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Prototipos estáticos en HTML, CSS y JS, sin backend ni build (cada diseño en su carpeta `DiseñoN/`). Se ven con doble clic o con un servidor local. Los formularios simulan el envío; los botones arman enlaces `wa.me` y `mailto`.

## Users

- **Constructoras y desarrolladoras** (prioridad comercial, confirmado): equipan las unidades de un edificio con cocinas, placares, vestidores y vanitorys colocados en obra. Cotizan con planos.
- **Empresas**: recepciones, puestos de trabajo, coffee point, phone booth y lockers, con instalación.
- **Particulares y compradores por volumen (mayoristas)**: módulos estándar y placares a medida que llegan desarmados; muebles sueltos de Massone Home sin instalación.

## Product Purpose

Sitio de presentación y consulta de Carpintería Massone, una carpintería mecánica que dibuja cada mueble y lo corta en CNC a partir de placa. El sitio no vende ni cobra: cada pedido se confirma por WhatsApp o mail. Éxito = consultas con datos completos (quién consulta y qué eligió) y pedidos de cotización de obra con adjuntos.

## Positioning

Fabricación industrial por pedido: medidas estándar de 60, 90, 120 y 180 cm que salen de la placa de 183 × 260 cm, repetibles en volumen, y una terminación propia de punta curva (esquina fresada) que no admite melamina con veta.

## Operating Context

- Secciones: **Massone Obra** (nombre confirmado para Diseño4; el cliente no eligió todavía el definitivo), Empresarial, Modulares y placares, Massone Home.
- Ficha de producto estilo Mercado Libre: todas las variantes en la misma ficha (medida, frente puertas/cajones, cajón interno, manija vista/oculta/gola, terminación recta/curva, color), resumen en vivo, elección en la URL.
- Formulario de cotización para obra y empresas: nombre, apellido, empresa o procedencia, contacto, descripción con límite de caracteres y adjuntos (planos o renders).
- Detalles de la ficha con límite de palabras; WhatsApp con mensaje precargado y alternativa por mail.
- Requisitos RF-01 a RF-16 documentados en las hojas de diseño de Diseño1–3 (por ejemplo, `Diseño3/hoja.html`).

## Capabilities and Constraints

- Sin pagos, carrito ni datos bancarios (RF-14). "El sitio no cobra" visible.
- No se publican nombres de constructoras; las referencias de obra van como nombre del edificio o dirección.
- `noindex, nofollow` en cada página; existe una página de pausa (RF-16) y una 404.
- Diseño4 incluye: portada, las cuatro secciones, ficha de producto, cotización, contacto, 404, pausa y hoja de diseño (confirmado). Sin banco de piezas.
- Datos pendientes del cliente se muestran como `[dato a confirmar]`: teléfono, mail, Instagram, horario, dirección del taller, colores reales de placa, precios, especificaciones técnicas, nombres de obras.

## Brand Commitments

- Nombre: Carpintería Massone. Isotipo existente (`assets/isotipo.png` en cada diseño). Teléfono, mail e Instagram del logo viejo no se usan.
- Al cliente no le gustan los fondos azules dominantes (registrado en Diseño1).
- Tono: profesional y serio, de taller; tuteo rioplatense.

## Evidence on Hand

- Fotos de ejemplo con licencia libre en `DiseñoN/assets/img/ejemplos/`, con fuentes en `CREDITOS.md` y la indicación de la foto propia en `data-foto`. Son placeholders: no son obras de Massone.
- No hay testimonios, clientes nombrados, precios ni cifras de producción confirmadas: no se inventan.

## Product Principles

1. Lo que se muestra es el producto real: fotos, no dibujos tipo plano.
2. Cada consulta llega completa: quién es y qué eligió, sin pasos de pago.
3. La obra va primero, sin dejar de atender a particulares.
4. Las medidas y restricciones de fabricación (placa, curva, veta) se explican donde se eligen.

## Accessibility & Inclusion

Respeto de `prefers-reduced-motion`; contraste AA en texto; formularios con errores propios y anunciados; navegación por teclado completa.
