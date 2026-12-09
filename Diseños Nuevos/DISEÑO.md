# Dirección de diseño · Diseños Nuevos

Qué tienen que hacer los diseños nuevos de Carpintería Massone, según lo que el cliente (Ale) eligió y descartó en la reunión del 6 y 7 de diciembre de 2026, más los requerimientos del plan de trabajo. El contexto del negocio y del repo está en [`CONTEXTO.md`](CONTEXTO.md). Las citas textuales completas y su ubicación en el video están en `analisis-reunion-muebleria.md`: es un **archivo local, no está en el repo** (ver `CONTEXTO.md` §4).

> **Convención**
> - ✅ **Lo pidió el cliente** (cita entre comillas cuando la hay).
> - ⚠️ **Incierto:** interpretación o dato no confirmado.
> - 🔎 **Referencia:** dónde verlo en `Diseños antiguos/`.
>
> Las rutas de 🔎 son relativas a `Diseños antiguos/`.

**La idea en una línea:** el inicio de Jena D3 mezclado con el de Valen D3 (4 secciones en fotos grandes, apenas entrás), la barra y el azul con foto de fondo de Axel, el configurador compacto con resumen, y una cotización distinta para cada línea.

Los tres diseños nuevos (`Diseño 1`, `2`, `3`) deben **respetar esta dirección y variar dentro de ella**, por ejemplo en la composición de las 4 fotos, el tratamiento del azul o la tipografía dentro del rango pedido. ✅ El equipo lo planteó así: «hacemos diseños que sean de esas cosas, pero con siempre con distintas variantes», y el cliente respondió «Correcto». Al cierre agregó: «sigan probando, no es que no prueben, pero obviamente con el concepto más o menos de lo que veníamos hablando».

---

## 1. Estructura de la página de inicio

Orden pedido, de arriba hacia abajo:

1. **Barra de menú** (ver §2).
2. ✅ **Las 4 secciones como pestañas grandes con foto, apenas entrás.** Lo pidió en **todos** los diseños: «que la imagen se corte en cuatro… que estén como pestañas grandes en el inicio». Las secciones son **Edificios, Empresarial, Modulares y placares, Massone Home**.
   - Formatos que le gustaron:
     - **Franja de 4 fotos que se expanden al pasar el mouse** (Jena D3): «es lo que yo decía de las pestañas de una», «el inicio es perfecto», «eso está impecable». 🔎 `Jena/Diseño3/index.html`
     - **Mosaico de 4 fotos**, una grande y tres chicas (Valen D3): «está muy bien eso», «es exactamente lo que dije antes». 🔎 `Valen/Diseño 3/index.html`
   - ✅ Pidió **mezclar los dos**: «si se mezclasen los dos estaría perfecto».
   - Ideas que dejó para variar:
     - «jugar con las posiciones de los de los recuadros que sean uno vertical y se hace más grande el otro horizontal»;
     - una **etiqueta** sobre cada foto, del estilo «Para constructoras».
   - ⚠️ En un momento propuso Edificios más grande que las otras tres y enseguida se corrigió: «así está perfecto, no dije nada». Edificios es la prioridad comercial; darle más peso es una variante válida, no un pedido.
3. ✅ **Quinta entrada: «Cotización personalizada»** (o «medición personalizada»). Es una pestaña **sin contenido de catálogo: solo para llenar** un formulario. Tiene que diferenciarse y quedar en segundo plano (ver §8).
4. ✅ **Presentación debajo, nunca arriba:** «la gente muchas veces le chupa un huevo quién sos… Simplemente quieren el trabajo». Contenido y orden que pidió:
   - **Carpintería mecánica, con máquinas CNC / centro de trabajo**, como texto de presentación: «te diría que carpintería mecánica venga antes y después venga plazo de entrega promedio». Lo prefirió a «muebles dibujados y cortados»; sugirió «muebles diseñados y maquinados en un centro de trabajo».
   - Después, **plazo de entrega promedio** (⚠️ cifra no definida; él dijo «20 días ponéle»).
   - Opcional, como dato (no como opción a elegir): sistemas de ensamble (Rafix, Minifix, tarugos).
5. ✅ **Proceso paso a paso**, con **una foto por paso** y animado con el scroll (ver §7). Secuencia que dio en el cierre: **plano → cotización → relevamiento → programado → corte → armado → entrega**.
   - Con constructoras empieza por **planos → cotización → relevamiento**.
   - «Dibujo» → mejor «**programado**»; «colocación» → mejor «**entrega**».
   - 🔎 `Jena/Diseño4/index.html` (pasos con foto y línea roja), `Jena/Diseño3/index.html` (lista numerada).
6. Opcional: **preguntas frecuentes** («me gusta las preguntas frecuentes»). 🔎 `Jena/Diseño4` (acordeón).

### Páginas de cada sección
- ✅ Al entrar a una sección, **primero sus opciones con foto**, con el mismo formato de pestañas que el inicio: «lo mismo que haríamos en el inicio… y así lo haría con todas las pestañas». Por ejemplo:
  - **Empresarial:** recepción corporativa, estaciones de trabajo y coffee point, phone booth, lockers, y una más de «trabajos específicos a requerimiento». Cada una con **foto del trabajo y breve descripción**. Le gustó «en mosaico» (🔎 `Jena/Diseño1/empresarial.html`) y las tarjetas descriptivas de Axel (🔎 `Axel/modelo-2`).
  - **Edificios:** obras **grandes / medianas / chicas** («me gusta que haya una de un diferencial»), cada una con presupuesto individual y la posibilidad de dividir un trabajo grande. Para estas tarjetas sugirió **ícono o gráfico + foto de fondo** («combinar render con imagen»). 🔎 `Jena/Diseño3/edificios.html`, `Jena/Diseño4/edificios.html`. Sumar «**¿Qué entregamos en cada unidad?**» (cocina, placares, vestidores) y obras de referencia (solo edificios).
  - **Modulares y placares:** primero, **la diferencia entre modular y placar «en primera plana»** (le gustó en Valen D1, 🔎 `Valen/Diseño 1/index.html`). Las 3 opciones **bien grandes**: muebles modulares / muebles a medida (de un vano) / muebles estándar.
  - **Massone Home:** pestañas con foto por mueble (Rack de TV, Vajillero, Cajonera, Mesa de luz… y **«Otros»**). Al final, una tarjeta tipo «¿Buscás otro mueble?» («está piola»; 🔎 `Jena/Diseño4/home.html`). Más adelante, organización por ambiente (recepción, cuarto, living): el cliente va a mandar la lista.
- ✅ El catálogo **solo cambia de pestaña con clic**. No debe pasar de una sección a otra al scrollear: «se mezcla mucho» (crítica a Valen D3).
- ✅ Las tarjetas de catálogo **no tienen que ocupar toda la pantalla**: «nunca terminás de entrar a la pestaña» (crítica a Valen D1). Hay que poder entrar al mueble con un clic.

## 2. Menú

- ✅ **Arriba, horizontal. Nunca lateral.** Rechazó los tres menús laterales (Axel D3, Valen D2, Jena D2): «banco el el tipo el dial a la izquierda me gusta… Pero sí es verdad que te roba bastante lugar». Cuando le preguntaron si prefería las secciones «en el header… en el encabezado», respondió: «Sí, me gusta mucho más».
- ✅ **Traslúcido sobre la foto**, no una barra cerrada: «que no sea una barra cerrada sino como que se trasluce en la imagen», «que las letras de arriba no tengan... tipo tengan transparencia, tipo que se vea de fondo». Un poco **más grande** que en los diseños anteriores.
- ✅ Le gustó la barra de Axel D1 («de lo que más me quedo, la barra arriba») y el «atajo arriba» de Valen. ⚠️ No queda claro si este último era la barra superior de Valen D3 o un atajo de Valen D2.
- ✅ Botón de acción: **«Realizar cotización»** mejor que «Pedir cotización». Sin dejar el pedido «tan a disposición»: «la gente por pedir pide mucho». Que primero entre a la sección y llene los datos.
- 🔎 Barra de referencia: `Axel/modelo-1` y `modelo-2`; WhatsApp como botón propio en la barra en `Jena/Diseño3` (pill verde).

## 3. Textos

- ✅ Concretos y orientados a lo que el visitante hace. Ejemplos que dio o aprobó:
  - «Realizar cotización»; «Cotización personalizada»;
  - «Muebles en serie, carpintería industrial»;
  - «¿Qué entregamos en cada unidad?»;
  - «Massone Edificios» (⚠️ nombre tentativo, ver `CONTEXTO.md`);
  - «Módulo bajo mesada», «módulo alacena».
- ✅ Rechazó: «cortados de la misma placa» («está como el orto»); «colocados en obra» como única opción (también se vende sin colocar).
- Términos en inglés donde el público los usa (*coffee point*, *phone booth*). *(Plan RNF-05)*

## 4. Paleta

- ✅ **Azul marino + dorado/mostaza sobre fondo claro.** Es la base de todos los diseños que le gustaron. Sobre Axel D1 dijo: «Y los colores me gustan». ⚠️ La frase que sigue («la línea se te pone en amarillo como en el color del coso, el texto se te pone en azul, tenés el loguito arriba») la transcripción la atribuye a Axel\*, aunque por el contenido parece del cliente.
- ✅ **Azul marino con foto de fondo** en el hero o en bloques de presentación: «de Axel me gusta esa parte de arriba de todo, que haya una parte así con un azulito y de fondo una imagen está muy piola. Queda muy bien», y agregó: «con la parte de cuando presentás el taller abajo». También sugirió «un fondo azulito» en una sección de Valen D3. 🔎 `Axel/modelo-2` (hero), `Valen/Diseño 3` (Empresarial y formulario en azul).
- ⚠️ **Tensión a resolver:** `Jena/PRODUCT.md` registra, de una etapa anterior, que «al cliente no le gustan los fondos azules dominantes». Lo compatible con ambas cosas: **azul como bloque o hero con foto**, no como fondo de todo el sitio. Si hay duda, preguntar.
- **Valores concretos de referencia** (sacados del código; ⚠️ **ninguno es el oficial**: el **Pantone del logo sigue pendiente**, RNF-02). La fuente es `Recursos/Logo.png`.

  | Diseño | Azul | Dorado | Fondo |
  |---|---|---|---|
  | Axel modelo-2 | `#16294E` (oscuro `#0E1B36`) | `#C9A227` | `#FAF7F0` |
  | Valen D1 y D3 (el README de D3 los llama «Colores oficiales») | `#2D3E5B` | `#BFA255` | blanco / claros |
  | Jena D1 y D3 (comentario en el CSS de D1: «sale del logo (Logo.png). Pantone a confirmar») | `#1E3152` | `#AE8C37` (solo trazos y gráfica; para texto chico `#6E5720`/`#75601F`) | `#F7F5F0` / `#FFFFFF` |

- WhatsApp: Jena D3 usa un verde propio (`#1F7A4D`) para el botón. ⚠️ No hubo comentario del cliente sobre ese color.
- ⚠️ **Rojo y ocre de Jena D4** («Arte Concreto»): el cliente **no opinó** sobre esos colores. No los tomes como aprobados.
- ✅ Grises dominantes: no (lo dijo Jena sobre su D2, «ya sé que no va»).

## 5. Tipografía

- ✅ Lo que pidió, cuando le preguntaron si tenía alguna tipografía preferida: **«No tan recta capaz… Tampoco tan firulete»**.
- Mientras miraban fuentes en pantalla (1:38–1:40 del video):
  - Ante una: «Esa capaz es muy recta». Ante otra: «Esa no está mal tampoco», y después «entre esta y esta».
  - El **equipo** comentó de la elegida: «es prolijita… no tiene nada de firulete». El cliente agregó: «Y en la tarjeta chica me gusta cómo queda también».
  - Ante una «más cuadradita» (lo dijo el equipo), respondió: «No, la anterior».
  - De otra: «el texto de arriba… está muy finito el texto», «no te llama la atención».
  - Cerró con: **«Me gusta más la anterior igual, eh. Me gustan más las primeras dos que vimos»**.
- ⚠️ **No está confirmado cuáles eran.** La elección se hizo mirando la pantalla, y la transcripción no nombra las fuentes. Por el orden en pantalla (1:37–1:40 del video), lo **más probable** es:

  | Reacción | Diseño en pantalla | Fuente (según el código) |
  |---|---|---|
  | Le gustaron («las primeras dos») | Jena D4 | **Jost** (títulos) + Albert Sans (texto) |
  | | Valen D3 | **Manrope** (títulos) + DM Sans (texto) |
  | «Más cuadradita» → no | Jena D2 | IBM Plex Sans Condensed / Plex Sans / Plex Mono |
  | «Muy finito» → no | Valen D1 | Cormorant Garamond (títulos) + Plus Jakarta Sans |

  **Confirmarlo con el cliente en la próxima reunión** antes de cerrar la tipografía.
- Otras fuentes usadas antes, sin veredicto explícito:
  - Axel: **Playfair Display** (m1), **Fraunces** (m2), **Cormorant Garamond** (m3), todas con Plus Jakarta Sans.
  - Jena D1: **Archivo**.
  - Jena D3: **Bricolage Grotesque** + Schibsted Grotesk.
  - ⚠️ «Tampoco tan firulete» podría apuntar a las serif decorativas, pero no lo dijo de ninguna en particular.
- Dirección razonable mientras tanto: **sans geométrica o grotesca de peso medio a bold para títulos, con una palabra clave destacada en dorado** (como Valen D3: «para **vivir** y **trabajar**»), y una sans legible para el texto. ⚠️ Es una inferencia, no un pedido literal.

## 6. Fotos e imágenes

- ✅ **Fotos reales, grandes y referenciales.** «Me gusta… con imágenes grandes»; «me gustó mucho que Valen ponga las imágenes así sueltas». Le gusta «que tenga la imagen referencial grande».
- ✅ En Edificios, **ícono o gráfico + foto de fondo**. Fotos reales mejor que renders o ilustraciones para mostrar obra. *(PRODUCT.md: «fotos, no dibujos tipo plano».)* ⚠️ No opinó sobre las ilustraciones técnicas de Axel D3.
- ✅ Que **aparezcan imágenes al bajar** («me gusta mucho este, eh, que te vayan apareciendo así imágenes», en Desarrollos de Jena D3). Una galería de «unidad tipo» (cocina, living, rack) «no está mal» (Jena D4).
- ✅ Le gustó que la **foto del inicio cambie al recargar** (Jena D1).
- Las fotos de los diseños anteriores son **de ejemplo, con licencia libre**. Las reales las aporta Massone (📌 pendientes). No presentar fotos de ejemplo como obras propias (RNF-10). En la reunión 3 el equipo pidió fotos reales al cliente.

## 7. Movimiento

- ✅ **Fotos que se expanden al pasar el mouse** (Jena D3): «que despliegue imágenes que se vean más grandes está piola también cuando te parás encima. Eso... eso está impecable».
- ✅ **Elementos que se animan o aparecen con el scroll** (Jena D4: el «15 días» y el proceso): «me gustaba que a medida que bajabas se iba moviendo la animación».
- Buenas prácticas ya usadas en los diseños de Jena:
  - respetar `prefers-reduced-motion`;
  - hover solo con puntero fino;
  - sin scroll suave que intercepte el desplazamiento.
  🔎 `Jena/Diseño4/DESIGN.md` («Movimiento»), `Jena/PRODUCT.md` («Accessibility»).

## 8. Configurador (ficha de producto)

Base del plan: ficha estilo Mercado Libre con todas las variantes en la misma página (RF-07). Medidas 60/90/120/180 cm, de la placa 183 × 260 (RF-08). Opciones: puertas o cajones, cajón interno, manija vista/oculta/gola, terminación recta/curva, color (RF-09). Detalles con límite de palabras (RF-10).

- ✅ **Opciones como desplegables compactos** (Valen D3): «ocupa menos lugar, no es tan invasivo… queda más profesional». En el cierre los volvió a elegir y pidió **achicarlos un poco más**. 🔎 `Valen/Diseño 3`
- ✅ **Resumen en vivo «Tu elección»** de lo elegido: «tu elección, eso me copa». Fijo a la derecha, actualizándose: «me gusta mucho que se quede clavado ahí a la derecha y se te va cambiando según lo que elegís». 🔎 `Jena/Diseño2/producto.html` (panel «Tu pedido»), `Jena/Diseño1/producto.html`.
- ✅ **Detalle con fotos debajo de la imagen principal**, según lo que se elige (cajón metálico, corredera telescópica, cierre suave, sistema push, tipo de manija). 🔎 `Jena/Diseño1/producto.html`, `Jena/Diseño3/producto.html`.
- ✅ Detalles que valoró:
  - que cambie el «cuadradito» con la medida elegida (Valen D2: «detallito ese vale»);
  - que la terminación curva limite los colores disponibles (Valen D2);
  - que el **dibujo cambie** con la medida (Jena D2).
- ✅ Al elegir un color, que **cambie la imagen o aparezca la muestra** de la melamina.
- ✅ **Varios módulos en un mismo pedido:** pestañas «módulo 1, módulo 2, módulo 3…» para entrar a cada uno y editarlo. Además, un **carrito general** que junte Modulares y Home. ⚠️ Cómo resolverlo quedó abierto; sin pagos (RF-14), se envía por WhatsApp o mail.
- ✅ **Modulares:**
  - sin opción recta/curva; en su lugar, **«módulo curvo»** con ancho, profundidad, **radio** (radios estándar, **mínimo 20 cm**) y lado (izquierda/derecha); también semicírculo o isla;
  - mostrar **alto × ancho × profundidad** grandes, «para que no le pifien»;
  - nombres «módulo bajo mesada», «módulo alacena», columna.
  - Cajones: «1.20 es el ancho máximo posible y para un cajón ya es mucho. Para un cajón lo ideal serían 90 centímetros ponéle».
- ✅ **Massone Home:** sí va terminación curva. Laqueados: integrar las opciones (terminación, mesada laqueada, melamina) **dentro del mismo configurador** cuando apliquen, no en desplegables aparte.
- ✅ Filtro del catálogo: **arriba**, o un filtro lateral **con imágenes** de cada tipo de mueble (Axel D2 Home + fotos como el inicio de Jena D3).

## 9. Cotización y contacto por línea

| Línea | Qué va | Formulario |
|---|---|---|
| **Edificios** | Cotización a medida | Completo: nombre, apellido, **empresa / constructora o procedencia**, mail, WhatsApp, descripción con límite, **plano obligatorio** (PDF alcanza; puede haber muchos archivos). **Sin plazos fijos.** |
| **Empresarial** | Cotización a medida | Igual que Edificios, con plano obligatorio. |
| **Modulares y placares** | **Precio** (con IVA discriminado), por consulta | Menos datos: «no tanto dato en modulares es más es más para que me consuma un carpintero que empieza o un carpintero que… quiere instalar». **Particular / profesional.** Plano no obligatorio. |
| **Massone Home** | **Precio visible** | Sin presupuesto: un «realizar tu consulta por WhatsApp o algo así» (y mail) con lo elegido precargado. «Massone Home lo mismo, precio y y al WhatsApp y listo». Particular / profesional. |
| **Cotización personalizada** | Trabajos fuera del esquema (lo que hoy hace a medida) | Pestaña aparte, «que haya que ir a buscarla», que se entienda que es más cara. Formulario abierto tipo «Contanos qué necesitás fabricar» (le gustó en Valen D3), con plano obligatorio. |

*(Reunión 3; formulario base: Plan RF-04 a RF-06, RF-11, RF-12)*

- ✅ El formulario de **Axel D2** es la referencia para Edificios, Empresarial y Personalizado: «le pegaste», «exactamente así». Tiene campos claros y un **recuadro azul a la izquierda «¿Preferís escribir directo?»** con botón de WhatsApp: «me gusta, está bueno». En el cierre lo volvió a elegir. 🔎 `Axel/modelo-2`
- ✅ El **mensaje de WhatsApp** tiene que llevar **lo elegido y el precio**: «que cuando mande el mensaje que a mí me aparezca el precio porque si no no sé qué verga compró». ⚠️ La transcripción atribuye esta frase a «Equipo», pero por el contenido es del cliente.
- ✅ Cotización **distinta y reconocible para cada sección**: «está muy bien que se distinga» (Jena D1).
- Textos de los botones: «realizar cotización» (pedido del cliente). Para la personalizada, el análisis sugiere «Pedir cotización personalizada / a medida»: ⚠️ es una propuesta, no lo dijo el cliente.
- ⚠️ Moneda de los precios (pesos o dólares): sin definir.

## 10. Qué evitar (resumen)

- Menú lateral; barra de menú cerrada y opaca.
- Hero que sea solo presentación institucional.
- Fondo azul dominante en todo el sitio (ver §4); grises dominantes.
- Catálogo que cambia de pestaña al scrollear; tarjetas de catálogo que ocupan toda la pantalla.
- «Opcional» en el plano para Edificios, Empresarial y Personalizado.
- Plazos fijos en Edificios.
- Recta/curva como opción en modulares.
- Frases como «cortados de la misma placa» y «colocados en obra» como única opción.
- Inventar precios, plazos, obras o testimonios: usar `[dato a confirmar]`.

## 11. Mapa rápido: qué mirar de cada diseño antiguo

| Para… | Mirá |
|---|---|
| Inicio con 4 fotos expandibles | `Jena/Diseño3/index.html` |
| Inicio en mosaico + títulos sans con palabra dorada + desplegables | `Valen/Diseño 3/` |
| Barra superior, paleta azul/dorado, hero azul con foto, formulario de cotización | `Axel/modelo-2` (y `modelo-1`) |
| Diferencia modular/placar en primera plana | `Valen/Diseño 1/index.html` |
| Panel «Tu pedido» fijo y dibujo que cambia con la medida | `Jena/Diseño2/producto.html` |
| Resumen «Tu elección» + fotos de detalle | `Jena/Diseño1/producto.html`, `Jena/Diseño3/producto.html` |
| Proceso con foto por paso, animaciones con scroll, preguntas frecuentes | `Jena/Diseño4/` |
| Obras grandes / medianas / chicas | `Jena/Diseño3/edificios.html`, `Jena/Diseño4/edificios.html` |
| Opiniones textuales del cliente sobre cada uno | `analisis-reunion-muebleria.md`, §2 (copia local, fuera del repo) |
