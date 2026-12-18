# Diseño 1 · Carpintería Massone

Prototipo navegable en **HTML, CSS y JavaScript nativo** (sin frameworks, sin build y sin dependencias externas salvo Google Fonts), listo para abrir haciendo doble clic en `index.html` o ejecutando `python3 -m http.server` dentro de esta carpeta.

## Cómo verlo

- **Doble clic:** abrí `index.html` directamente en tu navegador.
- **Servidor local:**
  ```bash
  cd "Diseños Nuevos/Diseño 1"
  python3 -m http.server 5500
  ```
  Y visitá `http://localhost:5500`.

## Páginas incluidas

- `index.html`: Inicio con barra horizontal traslúcida sobre la foto, mosaico híbrido expandible con las 4 líneas (`Edificios`, `Empresarial`, `Modulares y placares`, `Massone Home`), 5ª entrada discreta (`Cotización personalizada`), presentación del taller mecánico CNC y plazo promedio debajo, proceso de 7 pasos animado con scroll y preguntas frecuentes.
- `edificios.html`: Obras grandes, medianas y chicas (ícono + foto de fondo, sin plazos fijos), «¿Qué entregamos en cada unidad?», obras de referencia (solo edificios, sin constructoras) y formulario con plano PDF obligatorio.
- `empresarial.html`: Filtro por clic y mosaico de opciones (recepción corporativa, estaciones de trabajo, coffee point, phone booth, lockers y trabajos a requerimiento) + formulario con plano PDF obligatorio.
- `modulares.html`: Diferencia modular vs. placar en primera plana, 3 opciones con filtro por clic, catálogo compacto con precios con IVA discriminado (`[dato a confirmar]`), nota sobre laqueados/lustrados aparte y fuera de catálogo, y formulario corto con plano opcional.
- `home.html`: Filtro superior con foto por mueble (Rack de TV, Vajillero, Cajonera, Mesa de luz y Otros), precios visibles sin formulario de presupuesto, y tarjeta «¿Buscás otro mueble?».
- `producto.html`: Configurador unificado para Modulares y Massone Home con medidas `60 / 90 / 120 / 180 cm`, Alto × Ancho × Profundidad destacados, dibujo técnico SVG dinámico, módulo curvo en Modulares (ancho, profundidad, radio mín. 20 cm, izq/der, semicírculo/isla), terminación recta/curva en Home (con restricción de colores), fotos de detalle constructivo, múltiples módulos (`Módulo 1, Módulo 2...`), resumen fijo «Tu elección» y lista general combinada («Pedido general») sin pagos.
- `personalizada.html`: Línea aparte para trabajos fuera de estándar, advirtiendo su costo superior y exigiendo plano en PDF obligatorio.
- `cotizacion.html`: Selector central de cotización desde el botón «Realizar cotización» del menú.

## Créditos de imágenes

Todas las fotos utilizadas son de ejemplo con licencia libre (ver [`CREDITOS.md`](CREDITOS.md)) y llevan el atributo `data-foto` indicando la foto real de Massone que debe reemplazarla.
