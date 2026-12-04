/*
 * Gran formato · datos del prototipo.
 * En Astro esto pasa a /src/content (colecciones tipadas): secciones, productos, obras.
 * Todo lo marcado [a confirmar] lo define Massone. Los contactos son marcadores, NO los del logo.
 */
window.MASSONE = {
  contacto: {
    wa: "5490000000000",            // [WhatsApp del sitio a confirmar]
    waLabel: "[WhatsApp a confirmar]",
    mail: "consultas@dominio-a-confirmar.com.ar",
    mailLabel: "[mail a confirmar]",
    ig: "[Instagram a confirmar]",
    horario: "[horario de atención a confirmar]",
    zona: "[localidad del taller a confirmar]"
  },

  /* Las cuatro secciones. El orden es el de la portada: Desarrollos primero (prioridad comercial). */
  secciones: [
    {
      id: "desarrollos", href: "edificios.html", nombre: "Desarrollos",
      publico: "Para constructoras",
      bajada: "Cocinas, placares y vestidores para todas las unidades de un edificio, colocados en obra.",
      cta: "Ver la oferta para obra",
      foto: "[Foto: cocina de departamento terminada, luz natural, plano general]",
      tono: "depto", destacada: true,
      img: "cocina-departamento", imgAlt: "Cocina de departamento terminada, con muebles blancos en L y ventana con luz natural (foto de ejemplo)"
    },
    {
      id: "empresarial", href: "empresarial.html", nombre: "Empresarial",
      publico: "Para empresas y estudios",
      bajada: "Recepciones, puestos de trabajo, coffee point y phone booth, con instalación.",
      cta: "Ver Empresarial",
      foto: "[Foto: recepción corporativa con mostrador, plano frontal]",
      tono: "oficina",
      img: "recepcion-corporativa", imgAlt: "Recepción corporativa con mostrador de madera visto de frente (foto de ejemplo)"
    },
    {
      id: "modulares", href: "modulares.html", nombre: "Modulares y placares",
      publico: "Para particulares y mayoristas",
      bajada: "Módulos de medida estándar y placares a la medida de tu vano. Llegan desarmados.",
      cta: "Ver Modulares y placares",
      foto: "[Foto: placar armado en dormitorio, puertas abiertas]",
      tono: "placar",
      img: "placar-abierto", imgAlt: "Placar armado con un sector abierto que muestra barral con ropa y estantes (foto de ejemplo)"
    },
    {
      id: "home", href: "home.html", nombre: "Massone Home",
      publico: "Para tu casa",
      bajada: "Rack de TV, vajillero, cajonera, mesa de luz y pequeña recepción. Sin instalación.",
      cta: "Ver Massone Home",
      foto: "[Foto: rack de TV de 180 cm en un living]",
      tono: "living",
      img: "rack-tv", imgAlt: "Rack de TV bajo y blanco con puertas lisas en un living luminoso (foto de ejemplo)"
    }
  ],

  /* Paleta de producto: colores de placa de ejemplo [colores reales a confirmar].
     curva:false = no admite terminación curva [motivo técnico a confirmar con Massone]. */
  colores: [
    { id: "blanco",  nombre: "Blanco",    hex: "#F2F1EC", curva: true },
    { id: "lino",    nombre: "Lino",      hex: "#E0D6C3", curva: true },
    { id: "gris",    nombre: "Gris piedra", hex: "#9A968E", curva: true },
    { id: "grafito", nombre: "Grafito",   hex: "#3A3C41", curva: true },
    { id: "roble",   nombre: "Roble",     hex: "#C29A6B", curva: false, veta: true },
    { id: "nogal",   nombre: "Nogal",     hex: "#6B4A33", curva: false, veta: true }
  ],
  motivoSinCurva: "Los colores con veta no admiten terminación curva: el canto no puede seguir la curva sin cortar el dibujo de la veta. [motivo a confirmar con Massone]",

  /* Catálogo. "opciones" = qué variantes aplica cada mueble (las define el cliente, RF-09). */
  productos: [
    { id: "rack", seccion: "home", nombre: "Rack de TV", bajada: "Mueble bajo para living, con frente de puertas o cajones.",
      medidas: [120, 180], alto: "[alto a confirmar]", prof: "[profundidad a confirmar]",
      opciones: { frente: true, cajonInterno: true, manija: true, terminacion: true },
      foto: "[Foto: rack de TV de 180 cm en living, nogal]", tono: "living",
      img: "rack-tv", imgAlt: "Rack de TV bajo y blanco con puertas lisas en un living luminoso (foto de ejemplo)" },
    { id: "vajillero", seccion: "home", nombre: "Vajillero", bajada: "Mueble alto para comedor, con puertas y estantes.",
      medidas: [90, 120], alto: "[alto a confirmar]", prof: "[profundidad a confirmar]",
      opciones: { frente: true, cajonInterno: true, manija: true, terminacion: true },
      foto: "[Foto: vajillero de 120 cm en comedor]", tono: "comedor",
      img: "vajillero", imgAlt: "Vajillero de madera con puertas, en un comedor (foto de ejemplo)" },
    { id: "cajonera", seccion: "home", nombre: "Cajonera", bajada: "Cajones de guardado para dormitorio o vestidor.",
      medidas: [60, 90, 120], alto: "[alto a confirmar]", prof: "[profundidad a confirmar]",
      opciones: { frente: false, frenteFijo: "cajones", cajonInterno: false, manija: true, terminacion: true },
      foto: "[Foto: cajonera de 90 cm, frente liso]", tono: "dormitorio",
      img: "cajonera", imgAlt: "Cajonera baja de frente liso gris en un dormitorio (foto de ejemplo)" },
    { id: "mesa-de-luz", seccion: "home", nombre: "Mesa de luz", bajada: "Mesa de luz con cajón o puerta.",
      medidas: [60], alto: "[alto a confirmar]", prof: "[profundidad a confirmar]",
      opciones: { frente: true, cajonInterno: false, manija: true, terminacion: true },
      foto: "[Foto: par de mesas de luz junto a una cama, luz cálida]", tono: "dormitorio",
      img: "mesa-de-luz", imgAlt: "Mesa de luz de madera con cajón junto a una cama, con luz cálida (foto de ejemplo)" },
    { id: "recepcion", seccion: "home", nombre: "Pequeña recepción", bajada: "Mostrador chico para consultorio, estudio o local.",
      medidas: [120, 180], alto: "[alto a confirmar]", prof: "[profundidad a confirmar]",
      opciones: { frente: true, cajonInterno: true, manija: true, terminacion: true },
      foto: "[Foto: mostrador de recepción de 120 cm con punta curva]", tono: "oficina",
      img: "recepcion-mostrador", imgAlt: "Mostrador de recepción chico con frente de madera acanalada (foto de ejemplo)" },

    { id: "modulo-bajo", seccion: "modulares", tipo: "modular", nombre: "Módulo bajo", bajada: "Módulo estándar para combinar en línea.",
      medidas: [60, 90, 120], alto: "[alto a confirmar]", prof: "[profundidad a confirmar]",
      opciones: { frente: true, cajonInterno: true, manija: true, terminacion: true },
      foto: "[Foto: tres módulos bajos combinados]", tono: "placar",
      img: "modulos-bajos", imgAlt: "Módulos bajos combinados en línea, con puertas, cajones y mesada de madera (foto de ejemplo)" },
    { id: "modulo-columna", seccion: "modulares", tipo: "modular", nombre: "Módulo columna", bajada: "Módulo alto para guardado de piso a techo.",
      medidas: [60, 90], alto: "[alto a confirmar]", prof: "[profundidad a confirmar]",
      opciones: { frente: false, frenteFijo: "puertas", cajonInterno: true, manija: true, terminacion: true },
      foto: "[Foto: módulo columna con puertas, grafito]", tono: "grafito",
      img: "modulo-columna", imgAlt: "Módulos columna altos en grafito y madera, de piso a techo (foto de ejemplo)" },
    { id: "placar", seccion: "modulares", tipo: "placar", nombre: "Placar a medida", bajada: "Se fabrica para tu vano. Indicás ancho, alto y profundidad.",
      medidas: [90, 120, 180], medidaLibre: true, alto: "a medida del vano", prof: "a medida del vano",
      opciones: { frente: false, frenteFijo: "puertas", cajonInterno: true, manija: true, terminacion: true },
      foto: "[Foto: placar a medida en dormitorio, puertas abiertas]", tono: "placar",
      img: "placar-abierto", imgAlt: "Placar armado con un sector abierto que muestra barral con ropa y estantes (foto de ejemplo)" }
  ],

  /* Fotos de referencia para Desarrollos. NUNCA nombre de constructora: solo edificio o dirección. */
  obras: [
    { titulo: "[Nombre del edificio a confirmar]", lugar: "[dirección a confirmar]", escala: "Grande", detalle: "Cocinas y placares en todas las unidades. [cantidad a confirmar]", foto: "[Foto: cocina de unidad tipo, plano general]", tono: "depto", img: "cocina-colocada", imgAlt: "Cocina en U recién colocada en un departamento, con bajo mesada gris oscuro y estantes (foto de ejemplo)" },
    { titulo: "[Nombre del edificio a confirmar]", lugar: "[dirección a confirmar]", escala: "Mediano", detalle: "Placares y vestidores. [detalle a confirmar]", foto: "[Foto: vestidor de dormitorio principal]", tono: "placar", img: "modulos-dormitorio", imgAlt: "Módulos altos de guardado en gris claro en un dormitorio, con banco tapizado (foto de ejemplo)" },
    { titulo: "[Nombre del edificio a confirmar]", lugar: "[dirección a confirmar]", escala: "Chico", detalle: "Cocinas y bajo mesadas. [detalle a confirmar]", foto: "[Foto: cocina básica de monoambiente]", tono: "cocina", img: "cocina-basica", imgAlt: "Cocina básica de departamento con bajo mesada en madera clara y mesada blanca (foto de ejemplo)" }
  ]
};
