/* Datos del prototipo. Solo lo que figura en el plan de trabajo.
   Lo demás va como [dato a confirmar]. En Astro esto pasa a content collections. */
window.M = window.M || {};

M.contacto = {
  // Teléfono, mail e Instagram nuevos: los crea el cliente. NO usar los del logo.
  whatsapp: "5490000000000",           // [WhatsApp a confirmar]
  whatsappVisible: "[WhatsApp a confirmar]",
  mail: "consultas@dominio-a-confirmar.com.ar", // [mail a confirmar]
  mailVisible: "[mail a confirmar]",
  horario: "[horario a confirmar]",
  instagram: "[Instagram a confirmar]",
  taller: "[dirección del taller a confirmar]",
};

/* Las cuatro secciones = las cuatro puertas del frente.
   Ancho en cm = peso comercial. Suman 450 cm = 15 unidades de grilla. */
M.secciones = [
  {
    id: "edificios", nombre: "Obra nueva", href: "edificios.html", ancho: 180, bisagra: "izq",
    texto: "Muebles para las unidades de un edificio, colocados en obra.",
    hueco: ["Cocinas", "Placares", "Vestidores"],
    foto: "[Foto: cocina de departamento terminada, edificio a confirmar]", tono: "tono-cocina",
  },
  {
    id: "modulares", nombre: "Modulares y placares", href: "modulares.html", ancho: 120, bisagra: "der",
    texto: "Módulos estándar y placares a la medida de tu vano. Llegan desarmados.",
    hueco: ["Placar a medida", "Módulos de 60 a 180 cm"],
    foto: "[Foto: placar armado en dormitorio]", tono: "tono-placar",
  },
  {
    id: "home", nombre: "Massone Home", href: "home.html", ancho: 90, bisagra: "izq",
    texto: "Muebles sueltos para tu casa, sin instalación.",
    hueco: ["Rack de TV", "Vajillero", "Cajonera"],
    foto: "[Foto: rack de TV curvo en un living]", tono: "tono-living",
  },
  {
    id: "empresarial", nombre: "Empre­sarial", href: "empresarial.html", ancho: 60, bisagra: "der",
    texto: "Oficinas y recepciones, con instalación.",
    hueco: ["Recepción", "Coffee point"],
    foto: "[Foto: recepción corporativa]", tono: "tono-oficina",
  },
];

/* Colores de melamina. [colores reales a confirmar]
   `curva: false` = no admite terminación curva. */
M.colores = {
  blanco:  { nombre: "Blanco",    hex: "#FAFAF8", canto: "#D3D6D2", curva: true },
  gris:    { nombre: "Gris humo", hex: "#C8CBCB", canto: "#B2B6B6", curva: true },
  grafito: { nombre: "Grafito",   hex: "#4E5257", canto: "#3E4247", curva: true },
  roble:   { nombre: "Roble",     hex: "#C6A273", canto: "#B08C5E", curva: false, veta: true },
};
M.motivoSinCurva = "La melamina con veta no admite la punta curva: al fresar la esquina a 45° la veta se corta y la unión se nota.";

/* Catálogo. Variantes por mueble: el cliente define cuáles aplican (RF-09).
   Alturas y profundidades: [especificaciones técnicas a confirmar]. */
M.productos = {
  rack: {
    nombre: "Rack de TV", seccion: "home", alto: 50, prof: 40,
    medidas: [120, 180], medida: 180,
    frentes: ["puertas", "cajones"], frente: "cajones",
    manijas: ["vista", "oculta", "gola"], manija: "gola",
    colores: ["blanco", "gris", "grafito", "roble"], color: "gris",
    cajonInterno: false,
    texto: "Mueble bajo para el living. Va apoyado, sin instalación.",
    foto: "[Foto: rack de TV de 180 cm, frente gris, terminación curva]",
  },
  vajillero: {
    nombre: "Vajillero", seccion: "home", alto: 180, prof: 40,
    medidas: [90, 120], medida: 120,
    frentes: ["puertas"], frente: "puertas", sinFrente: { cajones: "El vajillero lleva puertas: los estantes de adentro son para vajilla alta." },
    manijas: ["vista", "oculta", "gola"], manija: "gola",
    colores: ["blanco", "gris", "grafito", "roble"], color: "blanco",
    cajonInterno: true,
    texto: "Mueble alto con estantes. Va apoyado, sin instalación.",
    foto: "[Foto: vajillero curvo, frente gris]",
  },
  cajonera: {
    nombre: "Cajonera", seccion: "home", alto: 80, prof: 45,
    medidas: [60, 90], medida: 90,
    frentes: ["cajones"], frente: "cajones", sinFrente: { puertas: "La cajonera es solo de cajones." },
    manijas: ["vista", "oculta", "gola"], manija: "gola",
    colores: ["blanco", "gris", "grafito", "roble"], color: "grafito",
    cajonInterno: false,
    texto: "Cajones con corredera de cierre suave [herrajes a confirmar].",
    foto: "[Foto: cajonera de 90 cm, frente grafito]",
  },
  mesaluz: {
    nombre: "Mesa de luz", seccion: "home", alto: 55, prof: 40,
    medidas: [60], medida: 60,
    frentes: ["puertas", "cajones"], frente: "cajones",
    manijas: ["vista", "oculta", "gola"], manija: "oculta",
    colores: ["blanco", "gris", "grafito", "roble"], color: "blanco",
    cajonInterno: true,
    texto: "Mesa de luz de 60 cm con cajones o puerta.",
    foto: "[Foto: mesa de luz junto a la cama, frente blanco]",
  },
  recepcion: {
    nombre: "Pequeña recepción", seccion: "home", alto: 110, prof: 60,
    medidas: [120, 180], medida: 120,
    frentes: ["puertas", "cajones"], frente: "puertas",
    manijas: ["oculta", "gola"], manija: "oculta",
    colores: ["blanco", "gris", "grafito", "roble"], color: "blanco",
    cajonInterno: true,
    texto: "Mostrador chico para consultorios, estudios y locales. Va apoyado.",
    foto: "[Foto: pequeña recepción con frente curvo]",
  },
  bajo: {
    nombre: "Módulo bajo", seccion: "modulares", alto: 85, prof: 55,
    medidas: [60, 90, 120], medida: 90,
    frentes: ["puertas", "cajones"], frente: "puertas",
    manijas: ["vista", "oculta", "gola"], manija: "gola",
    colores: ["blanco", "gris", "grafito", "roble"], color: "blanco",
    cajonInterno: true,
    texto: "Módulo estándar bajo. Se combina con otros módulos y llega desarmado.",
    foto: "[Foto: módulos bajos combinados en una pared]",
  },
  alto: {
    nombre: "Módulo alto", seccion: "modulares", alto: 200, prof: 55,
    medidas: [60, 90], medida: 90,
    frentes: ["puertas"], frente: "puertas", sinFrente: { cajones: "El módulo alto lleva puertas. Para cajones, sumá un módulo bajo con cajones." },
    manijas: ["vista", "oculta", "gola"], manija: "gola",
    colores: ["blanco", "gris", "grafito", "roble"], color: "gris",
    cajonInterno: true,
    texto: "Módulo estándar alto con estantes y barral. Llega desarmado.",
    foto: "[Foto: módulos altos en dormitorio]",
  },
  placar: {
    nombre: "Placar a medida", seccion: "modulares", alto: 240, prof: 60,
    aMedida: true, vano: { ancho: 210, alto: 240, prof: 60 },
    limites: { ancho: [60, 400], alto: [180, 280], prof: [40, 70] }, // [a confirmar]
    frentes: ["puertas"], frente: "puertas",
    manijas: ["vista", "oculta", "gola"], manija: "gola",
    colores: ["blanco", "gris", "grafito", "roble"], color: "blanco",
    cajonInterno: true,
    texto: "Se fabrica a la medida de tu vano y llega desarmado, para armar con destornillador.",
    foto: "[Foto: placar a medida dentro de un vano, puertas cerradas]",
  },
};

M.limitePalabras = 40;   // campo de detalles en la ficha (RF-10)
M.limiteCaracteres = 1200; // descripción del formulario (RF-05)
