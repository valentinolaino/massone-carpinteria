export const MASSONE_CONTACT = {
  whatsappNumber: '5493442601023',
  whatsappDisplay: '+54 9 3442 601023',
  email: 'consultas@massone.com.ar',
  instagramUrl: 'https://instagram.com/carpinteriamassone',
  instagramHandle: '@carpinteriamassone',
  logoUrl: '/assets/aistudio/logo_massone_12d722da.png',
} as const;

export const MASSONE_ASSETS = {
  hero: '/src/assets/images/hero_carpentry_workshop_1796262688329.jpg',
  edificios: '/src/assets/images/edificios_apartment_millwork_1796262687946.jpg',
  empresarial: '/src/assets/images/empresarial_office_reception_1796262688327.jpg',
  modulares: '/src/assets/images/modulares_placares_system_1796262688995.jpg',
  rackTv: '/src/assets/images/home_rack_tv_living_1796262688567.jpg',
  vajillero: '/src/assets/images/home_vajillero_cajonera_1796262689985.jpg',
} as const;

export interface ColorSwatch {
  name: string;
  hex: string;
  lightText: boolean;
  curvaDisponible: boolean;
}

export const COLOR_SWATCHES: Record<string, ColorSwatch> = {
  Blanco: { name: 'Blanco', hex: '#F5F2E8', lightText: false, curvaDisponible: true },
  Nogal: { name: 'Nogal', hex: '#8B5E3C', lightText: true, curvaDisponible: true },
  Roble: { name: 'Roble', hex: '#C9A87A', lightText: false, curvaDisponible: true },
  Wengué: { name: 'Wengué', hex: '#4A3728', lightText: true, curvaDisponible: false },
  'Navy Massone': { name: 'Navy Massone', hex: '#16294E', lightText: true, curvaDisponible: false },
};

export type HomeCategory = 'todos' | 'living' | 'dormitorio' | 'comedor' | 'recepcion';

export interface ProductSpec {
  id: string;
  cat?: Exclude<HomeCategory, 'todos'>;
  catLabel?: string;
  nombre: string;
  sub: string;
  detalle: string;
  image: string;
  medida: (number | string)[];
  config: string[];
  cajon: string[];
  manija: string[];
  term: string[];
  color: string[];
  baseMsg: string;
  kitNote?: string;
}

export const HOME_PRODUCTS: ProductSpec[] = [
  {
    id: 'rack-tv',
    cat: 'living',
    catLabel: 'Living',
    nombre: 'Rack de TV',
    sub: 'Medidas estándar de placa 183 × 260 cm',
    detalle: 'Bajo de living para TV y equipo de audio, entregado desarmado para armar con destornillador.',
    image: MASSONE_ASSETS.rackTv,
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Hola Massone, me interesa el Rack de TV de Massone Home.',
  },
  {
    id: 'vajillero',
    cat: 'comedor',
    catLabel: 'Comedor',
    nombre: 'Vajillero',
    sub: 'Vitrina y guardado para comedor',
    detalle: 'Vajillero modular con puertas de guardado amplio y cajones inferiores.',
    image: MASSONE_ASSETS.vajillero,
    medida: [90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Hola Massone, me interesa el Vajillero de Massone Home.',
  },
  {
    id: 'cajonera',
    cat: 'dormitorio',
    catLabel: 'Dormitorio',
    nombre: 'Cajonera',
    sub: 'Cajones amplios para dormitorio',
    detalle: 'Cajonera de módulos estándar en placa de 18 mm, entrega desarmada lista para armar.',
    image: MASSONE_ASSETS.vajillero,
    medida: [60, 90, 120],
    config: ['Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Hola Massone, me interesa la Cajonera de Massone Home.',
  },
  {
    id: 'mesa-luz',
    cat: 'dormitorio',
    catLabel: 'Dormitorio',
    nombre: 'Mesa de luz',
    sub: 'Mesita de noche de dos cajones',
    detalle: 'Mesa de luz compacta de dos cajones, optimizada para aprovechamiento de placa.',
    image: MASSONE_ASSETS.modulares,
    medida: [60],
    config: ['Cajones'],
    cajon: ['Con cajón interno'],
    manija: ['Vista', 'Oculta'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa la Mesa de luz de Massone Home.',
  },
  {
    id: 'recepcion',
    cat: 'recepcion',
    catLabel: 'Recepción',
    nombre: 'Pequeña recepción',
    sub: 'Módulo de recepción para oficina o estudio',
    detalle: 'Mostrador compacto de recepción para estudio u oficina profesional, sin instalación compleja.',
    image: MASSONE_ASSETS.empresarial,
    medida: [120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Navy Massone', 'Nogal'],
    baseMsg: 'Hola Massone, me interesa la Pequeña recepción de Massone Home.',
  },
];

export const SPECIAL_FICHAS: Record<string, ProductSpec> = {
  'edificio-grande': {
    id: 'edificio-grande',
    catLabel: 'Edificios',
    nombre: 'Placares y cocinas por vano',
    sub: 'Colocación definitiva en obra',
    detalle: 'Fabricación en volumen para edificios grandes, medidos al vano exacto y colocados en obra en ~15 días.',
    image: MASSONE_ASSETS.edificios,
    medida: ['A la medida del vano'],
    config: ['Placar', 'Modular'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa una cotización para placares y cocinas en edificio grande.',
    kitNote: 'Placa 183 × 260 cm · Espesor 18 mm · Colocación en obra · Producción ~15 días',
  },
  'edificio-medio': {
    id: 'edificio-medio',
    catLabel: 'Edificios',
    nombre: 'Módulos estándar para edificio',
    sub: 'Sin instalación · armado con destornillador',
    detalle: 'Módulos estándar (rack de TV, vajilleros y cajoneras) optimizados para edificios medianos y chicos.',
    image: MASSONE_ASSETS.rackTv,
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa una cotización de módulos estándar para edificio medio o chico.',
    kitNote: 'Placa 183 × 260 cm · Espesor 18 mm · Envío desarmado · Producción ~15 días',
  },
  placar: {
    id: 'placar',
    catLabel: 'Modulares y placares',
    nombre: 'Placar a medida del vano',
    sub: 'Ancho × alto × profundidad exactos',
    detalle: 'Placar fabricado a la medida exacta del vano. Se entrega desarmado para armar en destino con destornillador.',
    image: MASSONE_ASSETS.modulares,
    medida: ['A la medida del vano'],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa un placar a medida del vano.',
    kitNote: 'Placa 183 × 260 cm · Espesor 18 mm · Envío desarmado · Producción ~15 días',
  },
  modular: {
    id: 'modular',
    catLabel: 'Modulares y placares',
    nombre: 'Módulos estándar (Mayoristas)',
    sub: 'Módulos de 60, 90, 120 y 180 cm',
    detalle: 'Módulos de placa estándar ideales para compra por volumen con mejor precio al no requerir colocación.',
    image: MASSONE_ASSETS.vajillero,
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué'],
    baseMsg: 'Hola Massone, me interesan muebles modulares estándar por volumen.',
    kitNote: 'Placa 183 × 260 cm · Espesor 18 mm · Descuento por volumen · Producción ~15 días',
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${MASSONE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${MASSONE_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
