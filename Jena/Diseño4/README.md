# Carpintería Massone · Propuesta 4: «El sitio es un mueble»

Prototipo navegable en HTML, CSS y JS, sin backend. El sitio no muestra muebles: está construido como uno. Las secciones son puertas que giran sobre su bisagra, los desplegables son cajones con corredera, la gola indica qué se abre y el zócalo es el pie de página. Un interruptor **Recta / Curva** cambia la terminación de todo el sitio.

## Cómo verlo

Se puede abrir `index.html` con doble clic. Para ver la transición entre la puerta y la sección (View Transitions), conviene servirlo:

```sh
cd diseno4 && python3 -m http.server 8765
# http://localhost:8765
```

## Pantallas

| Pantalla | Archivo |
| --- | --- |
| Portada: frente de cuatro puertas, cajonera del proceso, taller y zócalo | `index.html` |
| Obra nueva (Edificios), la prioridad comercial | `edificios.html` |
| Empresarial | `empresarial.html` |
| Modulares y placares | `modulares.html` |
| Massone Home | `home.html` |
| Ficha de producto con armado en vivo | `producto.html?p=rack` (también `vajillero`, `cajonera`, `mesaluz`, `recepcion`, `bajo`, `alto`, `placar`) |
| Formulario de cotización (compartido) | `cotizacion.html?origen=edificios` · estados: `&estado=error`, `adjuntos`, `enviando`, `enviado`, `falla` |
| Contacto | `contacto.html` |
| Menú del celular (cajón) | botón «Menú» en 390 px |
| 404 | `404.html` |
| Pausa (RF-16) | `pausa.html` |
| Hoja de diseño: tokens, estados, animaciones, nombres, cobertura, «por qué no es genérico», preguntas para Ale | `hoja.html` |
| Banco de piezas: puerta, cajón, interruptor y mueble sueltos | `piezas.html` |

Las capturas en 1440 y 390 px, más los estados, están en `capturas/`.

## Estructura (pensada para pasar a Astro + React + TypeScript)

```
assets/
  css/tokens.css        color, tipografía, grilla 2:3:4:6, cantos, radios de la curva, movimiento
  css/base.css          reset, grilla modular, botones, fotos
  css/piezas.css        gola · puerta · cajón · interruptor (con todos sus estados)
  css/estructura.css    tapa, menú-cajón, zócalo, interior, mueble dibujado, ficha, formulario, pantallas
  js/datos.js           secciones, productos, variantes, colores y contacto → content collections
  js/nucleo.js          terminación global, íconos propios, enlaces wa.me y mailto
  js/components/        interruptor · cajon · puerta · mueble · ficha · formulario · encabezado · zocalo
  js/paginas.js         arma cada pantalla con las piezas
_fuente/                cuerpos de las páginas + armar.py (regenera los .html con la misma cabecera)
```

En `hoja.html#astro` está la tabla de equivalencias (componente, tipo de isla y props).

## Lo que queda como marcador

Teléfono, mail, Instagram, horario, fotos, nombres y direcciones de obras, colores reales de melamina, radio de la fresa, Pantone, precios y especificaciones técnicas. Todo aparece en el sitio como `[dato a confirmar]`.
