/* Datos del prototipo v3. Todo lo marcado "a confirmar" lo define Massone. */
window.MASSONE = {
  // Contacto provisorio: NO son los datos del logo.
  wa: "5490000000000",
  waLabel: "[WhatsApp a confirmar]",
  mail: "consultas@ejemplo.com",
  mailLabel: "[mail a confirmar]",

  // Paleta de producto: colores de placa de ejemplo. [colores reales a confirmar]
  // "curva: false" = no admite punta curva [a confirmar con Massone].
  colors: [
    { id: "blanco", name: "Blanco nube", hex: "#F3F2EE", curva: true },
    { id: "lino", name: "Lino", hex: "#E3D8C5", curva: true },
    { id: "arena", name: "Arena", hex: "#CDBFA6", curva: true },
    { id: "topo", name: "Gris topo", hex: "#8E877C", curva: true },
    { id: "grafito", name: "Grafito", hex: "#3B3C40", curva: true },
    { id: "roble", name: "Roble", hex: "#C49A6C", curva: false, veta: true },
    { id: "nogal", name: "Nogal", hex: "#6E4B33", curva: false, veta: true }
  ],
  whyNoCurva: "Las placas con veta no admiten la punta curva: el canto no acompaña la curva sin cortar la veta. [motivo a confirmar con Massone]",

  manijas: [
    { id: "vista", name: "Manija vista", desc: "Tirador a la vista sobre el frente. [modelo y terminación a confirmar]" },
    { id: "oculta", name: "Manija oculta", desc: "Calado en el canto del frente para tomarlo con los dedos." },
    { id: "gola", name: "Gola", desc: "Perfil corrido bajo la tapa: los frentes quedan lisos, sin tirador." }
  ],
  puntas: [
    { id: "recta", name: "Punta recta", desc: "Esquinas a escuadra en cuerpo y frentes." },
    { id: "curva", name: "Punta curva", desc: "Esquinas redondeadas en cuerpo y frentes. Es el detalle propio de Massone. [muestras en prueba]" }
  ],

  sizes: [60, 90, 120, 180],

  // Alto y profundidad: valores de ejemplo, a confirmar con las especificaciones técnicas.
  products: {
    rack: { name: "Rack de TV", section: "home", kind: "low", desc: "Mueble bajo para el living, con guardado al frente.", h: 50, d: 40, sizes: [60, 90, 120, 180], def: 120, zocalo: 8, frente: ["puertas", "cajones"], interno: true, photo: "rack de TV en living" },
    vajillero: { name: "Vajillero", section: "home", kind: "mid", desc: "Mueble de comedor para vajilla y mantelería.", h: 85, d: 45, sizes: [90, 120, 180], def: 120, zocalo: 8, frente: ["puertas", "cajones"], interno: true, photo: "vajillero en comedor" },
    cajonera: { name: "Cajonera", section: "home", kind: "mid", desc: "Cajones de guardado para dormitorio o estudio.", h: 75, d: 45, sizes: [60, 90, 120], def: 90, zocalo: 8, frente: ["cajones"], interno: false, photo: "cajonera en dormitorio" },
    mesaluz: { name: "Mesa de luz", section: "home", kind: "small", desc: "Mesa de luz con cajones o puerta.", h: 55, d: 40, sizes: [60], def: 60, zocalo: 6, frente: ["cajones", "puertas"], interno: true, photo: "mesa de luz junto a la cama" },
    recepcion: { name: "Pequeña recepción", section: "home", kind: "desk", desc: "Mostrador de atención para consultorios, estudios y locales chicos.", h: 110, d: 60, sizes: [120, 180], def: 120, zocalo: 0, frente: [], interno: false, nomanija: true, photo: "recepción en consultorio" },
    modbajo: { name: "Módulo bajo", section: "modulares", kind: "mid", desc: "Módulo estándar de 85 cm de alto. Se combina con otros y va desarmado.", h: 85, d: 55, sizes: [60, 90, 120], def: 90, zocalo: 8, frente: ["puertas", "cajones"], interno: true, photo: "módulos bajos armados en línea" },
    columna: { name: "Módulo columna", section: "modulares", kind: "tall", desc: "Módulo alto de guardado. Se combina con módulos bajos y va desarmado.", h: 200, d: 55, sizes: [60, 90], def: 60, zocalo: 8, frente: ["puertas"], interno: true, photo: "módulo columna en lavadero" },
    aereo: { name: "Módulo aéreo", section: "modulares", kind: "wall", desc: "Módulo para colgar sobre una mesada o un módulo bajo. Va desarmado.", h: 70, d: 35, sizes: [60, 90, 120], def: 90, zocalo: 0, frente: ["puertas"], interno: false, photo: "módulos aéreos en cocina" }
  },
  sections: {
    home: { name: "Massone Home", href: "home.html" },
    modulares: { name: "Modulares y placares", href: "modulares.html" }
  }
};
