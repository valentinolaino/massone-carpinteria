# Carpintería Massone — Propuesta 3

**Concepto:** Comercial / Catálogo premium.

Prototipo frontend independiente realizado con HTML5, CSS3 y JavaScript nativo. No utiliza frameworks ni backend.

## Ejecutar localmente

1. Extraer el ZIP.
2. Abrir la carpeta en Visual Studio Code.
3. Ejecutar `index.html` con Live Server.

Alternativamente, desde la carpeta del proyecto:

```bash
python -m http.server 5500
```

Abrir `http://localhost:5500`.

No requiere `npm install` ni dependencias.

## Estructura

- `index.html`: estructura semántica de la tienda.
- `css/styles.css`: estilos, responsive y accesibilidad visual.
- `js/main.js`: navegación, filtros, fichas, selectores y formularios.
- `assets/images/logo-massone.png`: logo proporcionado para la marca.

## Funcionalidades de demostración

- Navegación por las cuatro secciones: Edificios, Empresarial, Modulares y placares, Massone Home.
- Catálogo independiente para Modulares y placares y para Massone Home.
- Filtros por tipo de producto y categoría.
- Fichas de producto con variantes configurables.
- Medidas estándar de 60, 90, 120 y 180 cm para módulos.
- Medidas de ancho, alto y profundidad para placares.
- Preparación de consultas por WhatsApp.
- Formulario de cotización con validación y selección local de adjuntos.
- Adaptación a escritorio, tablet y celular.
- Soporte para `prefers-reduced-motion` y navegación por teclado.

## Alcance y pendientes

- Los productos, variantes e imágenes son demostrativos; deben validarse con Massone.
- Las imágenes remotas son referencias visuales y deben reemplazarse por imágenes propias o con autorización comercial antes de publicar.
- No se muestran precios ni se implementa carrito, checkout o pago.
- El formulario abre WhatsApp con el resumen. Los archivos no se envían automáticamente: deben adjuntarse manualmente.
- No se conecta un backend ni se almacenan datos.
- Los datos definitivos de contacto deben incorporarse cuando el cliente los proporcione.
- Las opciones de terminación/color deben definirse por producto; no se presupone que todas las combinaciones sean compatibles.

## Identidad visual

Colores oficiales:
- Azul marino `#2D3E5B`
- Oro `#BFA255`
- Negro `#000000`
- Blanco `#FFFFFF`
- Gris `#5E6B80`

Tipografías Google Fonts: Manrope y DM Sans.
