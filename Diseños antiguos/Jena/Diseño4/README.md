# Propuesta 4 · «Arte Concreto»

Prototipo estático (HTML, CSS y JS, sin build) de Carpintería Massone.

Planos de color planos sobre una grilla modular de 30 cm, en la línea del arte concreto argentino de los años cuarenta y cincuenta:

- **Colores:** tiza, grafito, minio y ocre.
- **Tipografía:** Jost para títulos y medidas, Albert Sans para el texto.
- **La fresa:** la punta curva es el único gesto redondo. Aparece al pasar el mouse, al elegir una opción y en la muestra de la ficha.

## Cómo verlo

Abrí `index.html` con doble clic o con un servidor local (`python3 -m http.server`). Las páginas de muestra están listadas en [hoja.html](hoja.html).

## Páginas

| Archivo | Qué es |
| --- | --- |
| `index.html` | Portada |
| `edificios.html` | Massone Obra |
| `empresarial.html` | Empresarial |
| `modulares.html` | Modulares y placares |
| `home.html` | Massone Home |
| `producto.html?p=…` | Ficha de producto. Valores de `p`: `rack`, `vajillero`, `cajonera`, `mesaluz`, `recepcion`, `bajo`, `alto`, `placar` |
| `cotizacion.html` | Pedido de cotización. Estados de muestra con `?estado=error`, `enviando`, `enviado` o `falla`. Origen con `?origen=edificios` o `empresarial` |
| `contacto.html` | Contacto |
| `404.html` | Página no encontrada |
| `pausa.html` | Página de pausa |
| `hoja.html` | Hoja de diseño |

## Cómo se edita

- **Textos y estructura** de cada página: `_fuente/paginas/*.html`. Después corré `python3 _fuente/armar.py`, que regenera los HTML de la raíz con el encabezado, el menú y el pie compartidos.
  - `{{img slug}}` inserta una foto de `assets/img/ejemplos/` con su texto alternativo y su tamaño, tomados de `_fuente/fotos.json`.
- **Productos, colores, secciones y contacto:** `assets/js/datos.js`. Los datos pendientes van como `[dato a confirmar]`.
- **Estilos:** `assets/css/sitio.css`. Los tokens están arriba de todo.
- **Comportamiento:**
  - `assets/js/sitio.js`: menú, catálogo, entradas y escenas de scroll.
  - `ficha.js`: configurador.
  - `formulario.js`: pedido de cotización.

## Movimiento

- No hay scroll suave ni nada que intercepte el desplazamiento. Las escenas leen la posición del scroll nativo y escriben un progreso en una variable CSS.
- Con «reducir movimiento» no hay desplazamientos ni escalas: todo aparece en su lugar.

## Fotos

Las fotos son de ejemplo, con licencia libre; las fuentes están en `assets/img/ejemplos/CREDITOS.md`. Cada contenedor indica en `data-foto` qué foto propia va ahí. Para reemplazar una foto, guardá la nueva con el mismo nombre de archivo.
