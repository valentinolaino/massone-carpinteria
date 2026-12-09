# Diseño · Propuesta 4 «Arte Concreto»

Alcance: solo `Diseño4/`. Las otras propuestas tienen su propio sistema.

## Idea
Arte concreto argentino (1945–55): planos de color planos sobre una grilla modular. Un plano de 30 cm es una columna; cada mueble ocupa 2, 3, 4 o 6 columnas (60, 90, 120, 180 cm). La **punta curva** (esquina fresada) es el único gesto redondo del sistema.

## Color
| Token | Hex | Uso |
| --- | --- | --- |
| tiza | #F2F1ED | fondo |
| piedra | #E3E1DB | fondo de foto, plano neutro |
| grafito | #1C1D1F | texto (14,9:1 sobre tiza), planos oscuros |
| texto-2 | #55575A | texto secundario (6,0:1) |
| minio | #C23A17 | acción y plano principal (5,4:1 con blanco) |
| ocre | #E2A82B | plano puntual, con texto grafito |
| humo | #8C8F8A | solo planos, nunca texto |

Sin sombras ni degradés. Los datos pendientes van resaltados en ocre: `[dato a confirmar]`.

## Tipografía
- Jost 500: títulos, medidas y botones. Las cifras son tabulares.
- Albert Sans 400–700: texto.
- Escala: `--t-hero`, `--t-1`, `--t-2` y `--t-3` con clamp.
- Sin mayúsculas sostenidas ni etiquetas sobre los títulos.

## Forma
- Esquinas rectas.
- La fresa (`--fresa`, clamp 44–112 px) aparece en tres casos:
  - el plano principal de cada composición;
  - al pasar el mouse o enfocar (botones, líneas, muebles);
  - en lo elegido (opciones del configurador, muestra con punta curva).

## Componentes
- Botones: minio, grafito, en línea y claros. Al presionarlos ceden al 0,97.
- Composición de planos de portada y portal.
- Franja de datos.
- Preguntas: `details` con altura animada.
- Catálogo: tarjetas iguales con foto cuadrada recortada (`object-fit: cover`), sea cual sea la foto original. El tamaño real se lee en una silueta de 72 px dibujada a la misma escala en todas (caja de 240 × 240 cm), apoyada en el mismo piso.
- Comparación placar o modular: el plano elegido crece, y un sumador arma la pared.
- Configurador:
  - lo elegido va lleno de grafito, lo disponible en contorno y lo no disponible punteado, con el motivo;
  - muestra de placa;
  - ticket del pedido;
  - barra fija.
- Formulario con resumen de errores, errores por campo, adjuntos y estados.

## Movimiento
- Curvas: `--ease-salida` (0.16, 1, 0.3, 1), `--ease-ui` (0.23, 1, 0.32, 1) y `--ease-mueve` (0.77, 0, 0.175, 1).
- Sin scroll suave. Las escenas leen el scroll nativo, con `requestAnimationFrame`, y solo cuando están en pantalla.
- Hover únicamente con `(hover: hover) and (pointer: fine)`.
- La clase `.mov` la pone el `<head>` solo si no hay reducir movimiento. Sin ella todo se ve en su lugar.
