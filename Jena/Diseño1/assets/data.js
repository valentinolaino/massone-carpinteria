/* Datos del prototipo. Todo lo que dice "ejemplo" lo define Massone (lista de muebles y variantes pendiente). */
window.MASSONE = {
  contacto: {
    whatsapp: "5490000000000",           // [teléfono a confirmar]
    whatsappLabel: "[WhatsApp a confirmar]",
    mail: "consultas@dominio-a-confirmar.com.ar",
    mailLabel: "[mail a confirmar]",
    instagram: "[Instagram a confirmar]"
  },

  // Colores de ejemplo. "curva: false" = no admite terminación curva.
  colores: [
    { id: "blanco", nombre: "Blanco", hex: "#F3F1EC", curva: true },
    { id: "humo", nombre: "Gris humo", hex: "#A9AAA5", curva: true },
    { id: "grafito", nombre: "Grafito", hex: "#3F4247", curva: true },
    { id: "roble", nombre: "Roble claro", hex: "#C8A77A", curva: false },
    { id: "nogal", nombre: "Nogal", hex: "#6E4C35", curva: false }
  ],

  productos: {
    // ---------- Massone Home ----------
    rack: {
      seccion: "home", nombre: "Rack de TV", alto: 50, prof: 40,
      desc: "Mueble bajo para living, con espacio para equipos y guardado al frente.",
      medidas: [60, 90, 120, 180], medidaDefault: 120,
      frente: ["puertas", "cajones"], cajonInterno: true,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    },
    vajillero: {
      seccion: "home", nombre: "Vajillero", alto: 90, prof: 45,
      desc: "Para vajilla y mantelería, con guardado detrás de las puertas.",
      medidas: [90, 120, 180], medidaDefault: 120,
      frente: ["puertas", "cajones"], cajonInterno: true,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    },
    cajonera: {
      seccion: "home", nombre: "Cajonera", alto: 80, prof: 45,
      desc: "Cajones de frente completo para dormitorio o vestidor.",
      medidas: [60, 90], medidaDefault: 60,
      frente: ["cajones"], cajonInterno: false,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    },
    mesaluz: {
      seccion: "home", nombre: "Mesa de luz", alto: 50, prof: 40,
      desc: "Un cajón y un hueco abierto. Se vende por unidad.",
      medidas: [60], medidaDefault: 60,
      frente: ["cajones"], cajonInterno: false, filas: 1, hueco: true,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    },
    recepcion: {
      seccion: "home", nombre: "Pequeña recepción", alto: 105, prof: 60,
      desc: "Mostrador para consultorio, local o estudio. Frente liso con guardado del lado interno.",
      medidas: [120, 180], medidaDefault: 120,
      frente: ["liso"], cajonInterno: true,
      manija: [], terminacion: ["recta", "curva"], colores: "todos"
    },

    // ---------- Modulares y placares ----------
    placar: {
      seccion: "modulares", nombre: "Placar a medida", tipo: "placar", alto: 240, prof: 60,
      desc: "Se fabrica a la medida de tu vano y se envía desarmado, listo para armar con destornillador.",
      vano: { ancho: 180, alto: 240, prof: 60 },
      frente: ["puertas"], cajonInterno: true,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta"], colores: "todos"
    },
    bajo: {
      seccion: "modulares", nombre: "Módulo bajo", alto: 85, prof: 55,
      desc: "Base de cocina, lavadero o guardado. Se combina con otros módulos.",
      medidas: [60, 90, 120, 180], medidaDefault: 90,
      frente: ["puertas", "cajones"], cajonInterno: true,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    },
    alto: {
      seccion: "modulares", nombre: "Módulo alto", alto: 70, prof: 35,
      desc: "Alacena para colgar sobre un módulo bajo.",
      medidas: [60, 90, 120], medidaDefault: 90,
      frente: ["puertas"], cajonInterno: false,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    },
    columna: {
      seccion: "modulares", nombre: "Módulo columna", alto: 210, prof: 55,
      desc: "Torre de guardado o despensa, de piso a altura de alacena.",
      medidas: [60], medidaDefault: 60,
      frente: ["puertas"], cajonInterno: true,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    },
    cajones: {
      seccion: "modulares", nombre: "Módulo de cajones", alto: 85, prof: 55,
      desc: "Cajones de frente completo, a la misma altura que el módulo bajo.",
      medidas: [60, 90], medidaDefault: 60,
      frente: ["cajones"], cajonInterno: false,
      manija: ["vista", "oculta", "gola"], terminacion: ["recta", "curva"], colores: "todos"
    }
  }
};
