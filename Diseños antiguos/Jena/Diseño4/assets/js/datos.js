/* Datos del prototipo. Lo que no está confirmado va como [dato a confirmar]. */
window.M = window.M || {};

M.contacto = {
  // Teléfono, mail e Instagram nuevos: los crea el cliente. No usar los del logo viejo.
  whatsapp: "5490000000000",
  whatsappVisible: "[WhatsApp a confirmar]",
  mail: "consultas@dominio-a-confirmar.com.ar",
  mailVisible: "[mail a confirmar]",
  horario: "[horario a confirmar]",
  instagram: "[Instagram a confirmar]",
  taller: "[dirección del taller a confirmar]",
};

/* Las cuatro líneas. `modulos` = ancho del plano en la grilla de 30 cm de la portada. */
M.secciones = [
  { id: "obra", nombre: "Massone Obra", href: "edificios.html", para: "Para constructoras",
    texto: "Cocinas, placares y vestidores para todas las unidades de un edificio, colocados en obra.",
    img: "cocina-departamento", foto: "[Foto: cocina de departamento terminada, edificio a confirmar]",
    imgAlt: "Cocina de departamento terminada, con muebles blancos en L y ventana con luz natural (foto de ejemplo)" },
  { id: "empresarial", nombre: "Empresarial", href: "empresarial.html", para: "Para empresas",
    texto: "Recepciones, puestos de trabajo, coffee point y phone booth, con instalación.",
    img: "recepcion-corporativa", foto: "[Foto: recepción corporativa con mostrador]",
    imgAlt: "Recepción corporativa con mostrador de madera visto de frente (foto de ejemplo)" },
  { id: "modulares", nombre: "Modulares y placares", href: "modulares.html", para: "Para particulares y mayoristas",
    texto: "Placares a la medida de tu vano y módulos de 60 a 180 cm. Llegan desarmados.",
    img: "placar-dormitorio", foto: "[Foto: placar armado en dormitorio]",
    imgAlt: "Placar empotrado blanco de piso a techo en un dormitorio, con puertas cerradas (foto de ejemplo)" },
  { id: "home", nombre: "Massone Home", href: "home.html", para: "Para tu casa",
    texto: "Rack de TV, vajillero, cajonera, mesa de luz y pequeña recepción. Sin instalación.",
    img: "rack-tv", foto: "[Foto: rack de TV en un living]",
    imgAlt: "Rack de TV bajo y blanco con puertas lisas en un living luminoso (foto de ejemplo)" },
];

/* Colores de placa. [colores reales a confirmar]. `curva: false` = no admite la punta curva. */
M.colores = {
  blanco:  { nombre: "Blanco",    hex: "#F7F7F4", curva: true },
  gris:    { nombre: "Gris humo", hex: "#BFC2C1", curva: true },
  grafito: { nombre: "Grafito",   hex: "#4A4E53", curva: true },
  roble:   { nombre: "Roble",     hex: "#C29A6A", curva: false, veta: true },
};
M.motivoSinCurva = "La placa con veta no admite la punta curva: al fresar la esquina a 45° la veta se corta y la unión se nota.";

M.frentes = { puertas: "Puertas", cajones: "Cajones" };
M.manijas = {
  vista:  { nombre: "Vista", texto: "Tirador a la vista" },
  oculta: { nombre: "Oculta", texto: "Calado en el canto" },
  gola:   { nombre: "Gola", texto: "Perfil corrido, frente liso" },
};
M.medidasEstandar = [60, 90, 120, 180];

/* Catálogo. Cada mueble define qué variantes aplica. Alturas y profundidades: [a confirmar]. */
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
    img: "rack-tv", imgAlt: "Rack de TV bajo y blanco con puertas lisas en un living luminoso (foto de ejemplo)",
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
    img: "vajillero", imgAlt: "Vajillero de madera con puertas, en un comedor (foto de ejemplo)",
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
    img: "cajonera", imgAlt: "Cajonera baja de frente liso gris en un dormitorio (foto de ejemplo)",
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
    img: "mesa-de-luz", imgAlt: "Mesa de luz de madera con cajón junto a una cama, con luz cálida (foto de ejemplo)",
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
    img: "recepcion-mostrador", imgAlt: "Mostrador de recepción chico con frente de madera acanalada (foto de ejemplo)",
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
    img: "modulos-bajos", imgAlt: "Módulos bajos combinados en línea, con puertas, cajones y mesada de madera (foto de ejemplo)",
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
    img: "modulos-dormitorio", imgAlt: "Módulos altos de guardado en gris claro en un dormitorio, con banco tapizado (foto de ejemplo)",
  },
  placar: {
    nombre: "Placar a medida", seccion: "modulares", alto: 240, prof: 60,
    aMedida: true, vano: { ancho: 210, alto: 240, prof: 60 },
    limites: { ancho: [60, 400], alto: [180, 280], prof: [40, 70] }, // [a confirmar]
    frentes: ["puertas"], frente: "puertas", sinFrente: { cajones: "El placar lleva puertas: los cajones van adentro, como cajón interno." },
    manijas: ["vista", "oculta", "gola"], manija: "gola",
    colores: ["blanco", "gris", "grafito", "roble"], color: "blanco",
    cajonInterno: true,
    texto: "Se fabrica a la medida de tu vano y llega desarmado, para armar con destornillador.",
    foto: "[Foto: placar a medida dentro de un vano, puertas cerradas]",
    img: "placar-dormitorio", imgAlt: "Placar empotrado blanco de piso a techo en un dormitorio, con puertas cerradas (foto de ejemplo)",
  },
};

/* Fotos de detalle de la ficha (comunes a todos los muebles). */
M.detalles = [
  { id: "curva", nombre: "Punta curva", img: "canto-curvo", foto: "[Foto: detalle de la punta curva fresada]",
    imgAlt: "Detalle de la terminación curva en la esquina de un mueble de madera oscura (foto de ejemplo)" },
  { id: "gola", nombre: "Manija gola", img: "frente-gola", foto: "[Foto: frente con manija gola]",
    imgAlt: "Frentes de cocina lisos sin manijas, abiertos con gola (foto de ejemplo)" },
];

M.limitePalabras = 40;     // detalles de la ficha (RF-10)
M.limiteCaracteres = 1200; // descripción del formulario (RF-05)
