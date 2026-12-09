/* Datos del prototipo. Todo lo marcado "a confirmar" lo define Massone. */
window.MASSONE = {
  // Contacto provisorio: NO son los datos del logo.
  wa: "5490000000000",            // [WhatsApp a confirmar]
  waLabel: "[WhatsApp a confirmar]",
  mail: "consultas@ejemplo.com",  // [mail a confirmar]
  mailLabel: "[mail a confirmar]",
  ig: "[Instagram a confirmar]",

  // Colores de ejemplo. Paleta real, nombres y compatibilidad con curva: a confirmar.
  colors: [
    { id: "blanco", name: "Blanco", hex: "#F4F3EF", curva: true },
    { id: "lino", name: "Lino", hex: "#E2D9C8", curva: true },
    { id: "topo", name: "Gris topo", hex: "#8E8A82", curva: true },
    { id: "negro", name: "Negro", hex: "#2A2B2E", curva: true },
    { id: "roble", name: "Roble", hex: "#C49A6C", curva: false },
    { id: "nogal", name: "Nogal", hex: "#6E4B33", curva: false }
  ],

  sizes: [60, 90, 120, 180],

  // Alto y profundidad: valores de dibujo, a confirmar con las especificaciones técnicas.
  products: {
    rack: {
      name: "Rack de TV", section: "home", kind: "low",
      desc: "Mueble bajo para el living, con guardado al frente.",
      h: 50, d: 40, sizes: [60, 90, 120, 180], def: 120, zocalo: 8,
      frente: ["puertas", "cajones"], interno: true,
      manija: ["vista", "oculta", "gola"], term: ["recta", "curva"],
      photo: "rack de TV terminado, en living",
      img: "rack-tv", imgAlt: "Rack de TV bajo y blanco con puertas lisas en un living luminoso (foto de ejemplo)"
    },
    vajillero: {
      name: "Vajillero", section: "home", kind: "mid",
      desc: "Mueble de comedor para vajilla y mantelería.",
      h: 85, d: 45, sizes: [90, 120, 180], def: 120, zocalo: 8,
      frente: ["puertas", "cajones"], interno: true,
      manija: ["vista", "oculta", "gola"], term: ["recta", "curva"],
      photo: "vajillero en comedor",
      img: "vajillero", imgAlt: "Vajillero de madera con puertas, en un comedor (foto de ejemplo)"
    },
    cajonera: {
      name: "Cajonera", section: "home", kind: "mid",
      desc: "Cajones de guardado para dormitorio o estudio.",
      h: 75, d: 45, sizes: [60, 90, 120], def: 90, zocalo: 8,
      frente: ["cajones"], interno: false,
      manija: ["vista", "oculta", "gola"], term: ["recta", "curva"],
      photo: "cajonera en dormitorio",
      img: "cajonera", imgAlt: "Cajonera baja de frente liso gris en un dormitorio (foto de ejemplo)"
    },
    mesaluz: {
      name: "Mesa de luz", section: "home", kind: "small",
      desc: "Mesa de luz con cajones o puerta.",
      h: 55, d: 40, sizes: [60], def: 60, zocalo: 6,
      frente: ["cajones", "puertas"], interno: true,
      manija: ["vista", "oculta", "gola"], term: ["recta", "curva"],
      photo: "par de mesas de luz junto a la cama",
      img: "mesa-de-luz", imgAlt: "Mesa de luz de madera con cajón junto a una cama, con luz cálida (foto de ejemplo)"
    },
    recepcion: {
      name: "Pequeña recepción", section: "home", kind: "desk",
      desc: "Mostrador de atención para consultorios, estudios y locales chicos.",
      h: 110, d: 60, sizes: [120, 180], def: 120, zocalo: 0,
      frente: [], interno: false,
      manija: [], term: ["recta", "curva"],
      photo: "recepción en consultorio",
      img: "recepcion-mostrador", imgAlt: "Mostrador de recepción chico con frente de madera acanalada (foto de ejemplo)"
    },
    modbajo: {
      name: "Módulo bajo", section: "modulares", kind: "mid",
      desc: "Módulo estándar de 85 cm de alto. Se combina con otros y va desarmado.",
      h: 85, d: 55, sizes: [60, 90, 120], def: 90, zocalo: 8,
      frente: ["puertas", "cajones"], interno: true,
      manija: ["vista", "oculta", "gola"], term: ["recta", "curva"],
      photo: "módulos bajos armados en línea",
      img: "modulos-bajos", imgAlt: "Módulos bajos combinados en línea, con puertas, cajones y mesada de madera (foto de ejemplo)"
    },
    columna: {
      name: "Módulo columna", section: "modulares", kind: "tall",
      desc: "Módulo alto de guardado. Se combina con módulos bajos y va desarmado.",
      h: 200, d: 55, sizes: [60, 90], def: 60, zocalo: 8,
      frente: ["puertas"], interno: true,
      manija: ["vista", "oculta", "gola"], term: ["recta", "curva"],
      photo: "módulo columna en lavadero",
      img: "modulo-columna", imgAlt: "Módulos columna altos en grafito y madera, de piso a techo (foto de ejemplo)"
    },
    aereo: {
      name: "Módulo aéreo", section: "modulares", kind: "wall",
      desc: "Módulo para colgar sobre una mesada o un módulo bajo. Va desarmado.",
      h: 70, d: 35, sizes: [60, 90, 120], def: 90, zocalo: 0,
      frente: ["puertas"], interno: false,
      manija: ["vista", "oculta", "gola"], term: ["recta", "curva"],
      photo: "módulos aéreos en cocina",
      img: "modulos-aereos", imgAlt: "Módulos aéreos blancos sin manija colgados sobre la mesada de una cocina (foto de ejemplo)"
    }
  },

  sections: {
    home: { name: "Massone Home", href: "home.html" },
    modulares: { name: "Modulares y placares", href: "modulares.html" }
  },

  labels: {
    puertas: "Puertas", cajones: "Cajones",
    vista: "Manija vista", oculta: "Manija oculta", gola: "Gola",
    recta: "Recta", curva: "Curva"
  }
};
