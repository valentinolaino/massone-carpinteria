# Contexto del proyecto · Carpintería Massone

Este archivo es para cualquier persona o IA que vaya a trabajar en los **diseños nuevos** del sitio de Carpintería Massone. Junta lo que hay que saber sin depender de conversaciones anteriores. Lo visual y de experiencia está en [`DISEÑO.md`](DISEÑO.md).

**Fuentes:**
- El plan de trabajo (requerimientos de las reuniones 1 y 2). **No está en el repo** porque tiene datos personales: pedíselo al equipo (ver §4).
- `analisis-reunion-muebleria.md` (**archivo local, no está en el repo**; ver §4): análisis y transcripción de la reunión 3, del 6 y 7 de diciembre de 2026, en la que el cliente revisó 10 diseños.
- `Diseños antiguos/Jena/PRODUCT.md`.
- Los README, briefs y código de `Diseños antiguos/`.

Cuando dos fuentes chocan, **vale la más reciente: la reunión del 6 y 7 de diciembre**. Esos casos están marcados.

> **Convención de este archivo**
> - ✅ **Decidido:** lo dijo el cliente o figura como acordado.
> - ⚠️ **Incierto:** no está confirmado; no lo tomes como un hecho.
> - 📌 **Pendiente:** falta un dato o una decisión.

---

## 1. El cliente y el negocio

- **Cliente:** Alejo («Ale») Massone, socio de **Carpintería Massone** junto con su padre. Es una pyme familiar con taller propio. *(Plan de trabajo)*
- **Qué es:** una **carpintería mecánica semiindustrial**. Dibujan cada mueble y lo cortan en máquina (CNC / centro de trabajo) a partir de **placas de 183 × 260 cm**. Fabrican **por pedido, sin stock**.
- **Diferencial que comunica:** rapidez y volumen. El plan y los diseños usan «unos 15 días desde el relevamiento, contra 2 o 3 meses de una mueblería tradicional».
  - ⚠️ En la reunión 3 Ale matizó el plazo: en obras depende del tamaño («se hacen en 20 días barra 30 si es muy más grande y después la colocación va por otro lado»). Propuso mostrar un **«plazo de entrega promedio, no sé, 20 días ponéle»**. La cifra final no está definida.
- **Clientes actuales:** empresas, oficinas corporativas, constructoras y edificios completos. *(Plan)*
- **Cuello de botella:** la mano de obra de colocación, no la producción. Por eso quiere vender muebles que no requieran instalación. *(Plan)*
- **Prioridad comercial:** ✅ **Edificios**. En la reunión 3 dijo: «Edificios es la clave… ponemos el ojo en edificios». Prefiere trabajar a través de constructoras, no con desarrolladores. *(Plan + reunión 3)*
- **Lo personalizado:** ✅ hoy hace todo «recontra personalizado» y quiere **despegarse de eso**. Debe seguir existiendo, pero «que haya que ir a buscarla» y que se note que es más caro: «de hecho no quiero que la elijan». *(Reunión 3)*
- **Público:** los compradores de edificios son gente de la edad de su padre. Por eso pide un **menú bien grande y claro** («no lo va a estar comprando un pibe»). Le va a mostrar los diseños a su padre. *(Reunión 3)*
- **Tono:** profesional, de taller; tuteo rioplatense. Al público le gustan los términos en inglés (*coffee point*, *phone booth*) y Ale invita a usarlos. *(Plan, PRODUCT.md)*
- **Cómo trabaja con el equipo:** quiere opiniones honestas y prioriza que las cosas funcionen antes que la perfección. *(Plan)* En la reunión 3 pidió además: «ustedes prueben, eh, sin miedo» y «sigan probando, no es que no prueben, pero obviamente con el concepto más o menos de lo que veníamos hablando».

## 2. Qué es el sitio

**Un sitio de presentación y consulta. No vende ni cobra.** Cada consulta o pedido se deriva al **WhatsApp** (mensaje precargado) o al **mail** de Massone. *(Plan RF-11, RF-12, RF-14; PRODUCT.md)*

### Las cuatro secciones (líneas de negocio)

| Sección | Qué muestra | Público | Contacto |
|---|---|---|---|
| **Edificios** (nombre a definir) | Cocinas, placares, vestidores para todas las unidades de un edificio, con colocación en obra. | Constructoras | Formulario de cotización con planos |
| **Empresarial** | Recepciones, puestos de trabajo, coffee point, phone booth, lockers; proyectos a medida con instalación. | Empresas, oficinas, estudios | Formulario de cotización |
| **Modulares y placares** | Módulos estándar y placares a medida de un vano, que se envían desarmados. | Particulares y mayoristas (por volumen) | Catálogo → WhatsApp o mail |
| **Massone Home** | Muebles sueltos sin instalación: rack de TV, vajillero, cajonera, mesa de luz, pequeña recepción. | Particulares | Catálogo → WhatsApp o mail |

*(Plan, «Estructura del sitio»)* Más una **quinta entrada, «Cotización personalizada»**, pedida en la reunión 3 (ver `DISEÑO.md`).

- **Placar:** se fabrica a la medida de un vano (ancho × alto × profundidad) y se envía desarmado.
- **Modular:** se arma con módulos de medida estándar (60, 90, 120, 180 cm).
- **Edificio:** implica colocación en obra.
  - ✅ La reunión 3 corrige al plan en esto: la colocación **también se puede pedir sin colocar** («se pueden ambas opciones»); «colocados en obra» no debe presentarse como única opción.

**Fuera del catálogo** *(Plan)*: mesas ratonas, sillas y muebles de madera maciza. Los **laqueados o lustrados a medida** son otro producto, con otro precio, en una pestaña aparte. En la reunión 3 le gustó que Valen los pusiera como línea separada.

### Nombres de las secciones
- ⚠️ **Edificios** no tiene nombre definitivo.
  - El plan descarta «Edifice» y «Buildings».
  - Tus diseños 2 y 4 usaron «Massone Obra». En la reunión 3 Ale sugirió, de paso, **«Massone Edificios»** («poné qué sé yo»).
  - Tomalo como propuesta, no como decisión.
- ✅ «Modulares y placares» y «Massone Home» están confirmados desde la reunión 2. *(Plan)*

### Requerimientos vigentes
Los requerimientos **RF-01 a RF-16** y **RNF-01 a RNF-11** están en el plan de trabajo; leelo completo. Los más relevantes para diseñar:
- Portada con acceso a las 4 secciones, cada una con imagen grande (RF-01).
- Formulario con nombre, apellido, empresa o procedencia, descripción en texto libre con límite y adjuntos (RF-04, RF-05, RF-06).
- Ficha de producto estilo Mercado Libre, con todas las variantes en la misma ficha (RF-07).
- Medidas 60/90/120/180 cm (RF-08); variantes por mueble (RF-09).
- WhatsApp precargado con quién consulta y qué eligió (RF-11).
- Sin pagos (RF-14); se puede dejar sin publicar o pausar (RF-15, RF-16).
- Diseño adaptable a celular y computadora (RNF-01); paleta basada en el logo (RNF-02).
- La imagen pesa tanto como la funcionalidad (RNF-04); imágenes propias o con derechos de uso (RNF-10).

### Decisiones de la reunión 3 que cambian o precisan el plan
- ✅ **Precios:**
  - **Massone Home** muestra **precio** y contacto por WhatsApp, sin presupuesto.
  - En **modulares y placares** también precio, con **IVA discriminado**.
  - ⚠️ Sigue abierto si van en pesos o dólares (pregunta del plan sin respuesta).
- ✅ **Plano obligatorio** al cotizar Edificios, Empresarial y Personalizado. Basta con PDF; un trabajo empresarial puede traer muchos («Me han llegado, no sé, 15 PDF»). En Modulares no es necesario.
- ✅ **Quién consulta:** en Modulares y Home, opciones **particular / profesional** (o particular / arquitecto / estudio). En Edificios y Empresarial, empresa o constructora.
- ✅ **Pedidos de varios módulos:** hay que permitir elegir varios en un mismo pedido y pensar un **carrito general** que mezcle Modulares y Home.
  - ⚠️ `PRODUCT.md` dice «Sin pagos, carrito ni datos bancarios» (y el plan excluye los pagos dentro del sitio). Acá «carrito» se entiende como **lista del pedido que se envía por WhatsApp o mail, sin pago**. Cómo resolverlo quedó abierto: «esa parte la tendríamos que pensar».
- ✅ **Terminación curva:** en Modulares, sacar la opción recta/curva y ofrecer un **«módulo curvo»**.
  - Medidas: ancho, profundidad, **radio** (estándar, **mínimo 20 cm**) y lado (izquierda/derecha); también semicírculo o isla.
  - En Massone Home sí va la terminación curva como opción.
- ✅ **Plazos:** no mostrar plazos fijos en Edificios («depende del edificio, de mí, de los proveedores… eso se habla»).
- ✅ **Obras de referencia:** se pueden mostrar edificios (casi todos en Capital); **empresas no** («me meto en un quilombo»). Coincide con RF-02: no nombrar constructoras sin autorización.
- ✅ **Zonas de trabajo:** todas.

## 3. Estado del proyecto

- **Etapa:** diseño. Ya hubo 3 reuniones.
  - Reunión 1: relevamiento.
  - Reunión 2: cierre de alcance.
  - Reunión 3 (6 y 7 de diciembre de 2026): revisión de **10 propuestas** (Axel 3, Valen 3, Jena 4).
- **Resultado de la reunión 3:**
  - El cliente eligió qué se «roba» de cada propuesta.
  - Esta ronda («Diseños Nuevos») tiene que **converger en esa dirección**: «hacemos diseños que sean de esas cosas, pero con siempre con distintas variantes» (lo dijo el equipo; el cliente respondió «Correcto»).
  - Las conclusiones de diseño están en `DISEÑO.md`.
- **Próxima reunión acordada:** ✅ **jueves 17 de diciembre** (se salteó el jueves 10). Objetivo, en palabras del cliente: «el 17 hacemos algo más que quede la estructura un poco más definida». Después se trabajan los textos. *(Reunión 3)*
- **Reunión semanal:** los jueves. ⚠️ El horario («a las 11») está sin confirmar en el plan.
- **Material que falta del cliente** *(Plan + reunión 3)*:
  - 📌 Fotos reales (Instagram, cocinas, vestidores, departamentos, maquinaria).
  - 📌 Lista de muebles y variantes. En la reunión 3 dijo que el catálogo «recién lo estoy formando» y que va a mandar ideas por ambiente: cuarto, living, recepción.
  - 📌 Especificaciones técnicas.
  - 📌 Código **Pantone** del logo.
  - 📌 Muestras de terminación curva.
  - 📌 Teléfono, mail e Instagram nuevos.
- **Datos que no hay que inventar:** precios, plazos exactos, nombres de obras, testimonios, especificaciones. Usar el marcador **`[dato a confirmar]`**, la convención de los diseños de Jena. *(PRODUCT.md)*

## 4. Estructura del repo

Repo git `massone-carpinteria` (GitHub `valentinolaino/massone-carpinteria`, **público**). Rama única: `main`.

```
massone-carpinteria/
├── Diseños Nuevos/                ← ACÁ se trabaja ahora
│   ├── CONTEXTO.md                (este archivo)
│   ├── DISEÑO.md                  (dirección visual y de experiencia)
│   ├── (analisis-reunion-muebleria.md: solo copia local; git lo ignora)
│   ├── Diseño 1/  Diseño 2/  Diseño 3/   (cada una con un README.md; acá van las propuestas)
├── Diseños antiguos/              ← propuestas de la reunión 3 (referencia)
│   ├── Axel/    modelo-1, modelo-2, modelo-3
│   ├── Valen/   Diseño 1, Diseño 2, Diseño 3
│   └── Jena/    Diseño1 … Diseño4, PRODUCT.md
├── Recursos/
│   ├── Logo.png                   (logo del cliente: fuente de la paleta)
│   └── (Plan de trabajo: solo en copias locales; git lo ignora, ver abajo)
├── .claude/ .agents/ skills-lock.json   (skill «web-design-guidelines» para agentes)
├── .impeccable/config.json        (reglas de la herramienta impeccable)
├── README.md  LICENSE  .gitignore
```

### Qué es cada propuesta antigua y cómo verla

| Carpeta | Qué es | Tecnología | Cómo verla |
|---|---|---|---|
| `Axel/modelo-1` (`massone-proyecto`) | Diseño 1 de Axel | React + Vite + Tailwind + `motion` (TypeScript) | `npm install` (o `bun install`) y `npm run dev` → puerto 3000 |
| `Axel/modelo-2` (`massone-codigo-fuente`) | Diseño 2 de Axel (el que eligió el cliente de Axel) | Igual | Igual |
| `Axel/modelo-3` (`massone-carpinteria`) | Diseño 3 de Axel (menú lateral) | Igual | Igual |
| `Valen/Diseño 1` | «Editorial Arquitectónico» | HTML + CSS + JS, sin build | Abrir `index.html` |
| `Valen/Diseño 2` | «Estudio Arquitectónico & Catálogo Editorial» (menú lateral) | Igual | Abrir `index.html` |
| `Valen/Diseño 3` | «Catálogo premium» | Igual | `python -m http.server 5500` (ver su `README.md`) |
| `Jena/Diseño1` | Dirección «Cota» | HTML + CSS + JS, sin build | Abrir `index.html` |
| `Jena/Diseño2` | «Del plano al mueble» (menú lateral, estilo plano técnico) | Igual; brief en `brief.md` | Abrir `index.html` |
| `Jena/Diseño3` | Franja de 4 fotos expandibles, «15 días» | Igual; versión previa en `_anterior-el-muestrario/` | Abrir `index.html` |
| `Jena/Diseño4` | «Arte Concreto» (rojo y ocre) | Igual; páginas generadas con `python3 _fuente/armar.py` | Ver su `README.md` y `DESIGN.md` |

`node_modules/` de Axel están instalados localmente pero ignorados por git. La autoría de cada carpeta se confirma por la ruta y por el orden de presentación en la reunión.

### Qué está fuera de git y por qué
- **El plan de trabajo nunca se versiona.** Tiene **mails y teléfonos personales** del equipo y condiciones de pago, y el repo es público. El `.gitignore` ignora cualquier archivo cuyo nombre empiece por `Plan de trabajo`, en cualquier carpeta y versión. Cada integrante guarda su copia local (por ejemplo, en `Recursos/`). No lo fuerces con `git add -f` ni lo subas con otro nombre.
- **Cachés de impeccable** (`hook.cache*.json`, `hook.pending.json`, `config.local.json`): ignorados por el `.gitignore`; se regeneran solos. `.impeccable/config.json` sí se versiona.
- **`analisis-reunion-muebleria.md` tampoco se versiona.** Reproduce una conversación privada con el cliente, con opiniones y fechas de pago. El `.gitignore` ignora `analisis-reunion-*.md` en cualquier carpeta. Se comparte por fuera del repo, y quien lo tenga lo deja en `Diseños Nuevos/`. Las citas de `DISEÑO.md` alcanzan para trabajar sin él.

## 5. Cómo trabajar en el repo

1. **Leé** este archivo, `DISEÑO.md` y, para detalles o citas textuales, `analisis-reunion-muebleria.md` si tenés la copia local (no está en el repo). El plan de trabajo no está en el repo: pedíselo al equipo.
2. **Cada diseño nuevo va en su carpeta:** `Diseños Nuevos/Diseño 1`, `Diseño 2`, `Diseño 3`. Las tres siguen la misma dirección de `DISEÑO.md` y **varían dentro de ella**: no son tres conceptos opuestos.
3. **`Diseños antiguos/` es referencia: no se modifica.** Si querés reutilizar algo (un componente, el configurador, un formulario), **copialo** a la carpeta nueva y adaptalo.
4. **Tecnología:** ⚠️ no hay una decisión para esta ronda.
   - Las propuestas anteriores usaron HTML/CSS/JS estático (Valen, Jena) o React + Vite (Axel).
   - El plan menciona un prototipo navegable en Figma antes del desarrollo en código.
   - Consultá con el equipo antes de elegir. Si no hay indicación, un prototipo estático que se abra con doble clic es lo más simple de mostrar.
5. **Fotos:** usá fotos con licencia libre como *placeholder*, anotando la fuente. Los diseños de Jena dejan `CREDITOS.md` y `data-foto` con la foto propia que va. No las presentes como obras de Massone (RNF-10).
6. **Datos pendientes:** `[dato a confirmar]`; no inventes precios, plazos, obras ni testimonios.
7. **Logo:** `Recursos/Logo.png`. Los diseños antiguos tienen copias recortadas (por ejemplo `Jena/Diseño1/assets/isotipo.png`, `Valen/Diseño 3/assets/images/logo-massone.png`). El teléfono y el Instagram que aparecen en el logo **no son los definitivos**. *(Plan)*
8. **Git:**
   - Mové archivos con `git mv` para conservar el historial.
   - No subas el plan de trabajo (ver arriba).
   - El repo es compartido con Axel y Valen: coordiná antes de hacer *push* a `main`.

## 6. Incertidumbres que hay que tener presentes

- ⚠️ **Quién dijo qué en la transcripción:** la transcripción automática **no distingue bien las voces de Axel, Valen y Jena**. Al cliente sí lo identifica bien. Los nombres con `*` se atribuyeron por contexto (quién presentaba) y pueden estar mal. Las **opiniones del cliente** son confiables; la autoría exacta de las frases del equipo no.
- ⚠️ **Horarios de la transcripción:** corregidos contra la pantalla, con margen de ±30 s.
- ⚠️ **Final sin transcribir:** los últimos ~4 minutos del video, después de que se va el cliente, no se transcribieron.
- ⚠️ **Errores de transcripción conocidos:** en un momento se lee «el inicio de Axel» cuando en pantalla estaba el Diseño 3 de Jena; y «Maxi» casi seguro es «Axel».
- ⚠️ **Frases mal atribuidas:** algunas frases que por el contenido son del cliente aparecen atribuidas a «Equipo» o a «Axel\*» (por ejemplo, la del precio en el mensaje de WhatsApp, o la de los colores de Axel D1). Están marcadas en `DISEÑO.md`.
- ⚠️ **Tipografía exacta elegida:** ver `DISEÑO.md` §5.
- ⚠️ **Fondos azules:** `Jena/PRODUCT.md` registra (de una etapa anterior) «al cliente no le gustan los fondos azules dominantes». En la reunión 3, sin embargo, **elogió** el hero azul marino con foto de fondo de Axel y sugirió fondo azul en una sección de Valen. Ver `DISEÑO.md` §4.
- ⚠️ **Nombre de Edificios, cifra de plazo promedio, moneda de los precios y forma del «carrito»:** sin definir.
