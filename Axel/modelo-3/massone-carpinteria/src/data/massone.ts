export type PageId =
  | 'inicio'
  | 'edificios'
  | 'empresarial'
  | 'modulares'
  | 'catalogo'
  | 'cotizacion';

export interface NavItem {
  id: PageId;
  index: string;
  label: string;
  href: string;
  description: string;
}

export const MASSONE_CONTACT = {
  whatsappNumber: '5493442601023',
  whatsappDisplay: '+54 9 3442 601023',
  email: 'consultas@massone.com.ar',
  instagramHandle: '@carpinteriamassone',
  instagramUrl: 'https://instagram.com/carpinteriamassone',
  logoPath: '/assets/aistudio/logo_massone_12d722da.png',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'inicio',
    index: '01',
    label: 'Inicio',
    href: '/index.html',
    description: 'Dossier general y taller propio',
  },
  {
    id: 'edificios',
    index: '02',
    label: 'Edificios',
    href: '/edificios.html',
    description: 'Obras y constructoras',
  },
  {
    id: 'empresarial',
    index: '03',
    label: 'Empresarial',
    href: '/empresarial.html',
    description: 'Oficinas, recepciones y coffee points',
  },
  {
    id: 'modulares',
    index: '04',
    label: 'Modulares y placares',
    href: '/modulares.html',
    description: 'Vanos a medida y módulos estándar',
  },
  {
    id: 'catalogo',
    index: '05',
    label: 'Massone Home',
    href: '/catalogo.html',
    description: 'Catálogo interactivo sin instalación',
  },
  {
    id: 'cotizacion',
    index: '06',
    label: 'Pedir cotización',
    href: '/cotizacion.html',
    description: 'Presupuesto a medida y planos',
  },
];

export type CatalogCategory = 'todos' | 'living' | 'dormitorio' | 'comedor' | 'recepcion';

export type FinishColor = 'Blanco' | 'Nogal' | 'Roble' | 'Wengué' | 'Navy Massone';

export interface ProductSpec {
  id: string;
  cat: Exclude<CatalogCategory, 'todos'> | 'especiales';
  categoryLabel: string;
  nombre: string;
  sub: string;
  detalle: string;
  medida: (number | string)[];
  config: string[];
  cajon: string[];
  manija: string[];
  term: string[];
  color: FinishColor[];
  baseMsg: string;
  artVariant: 'rack' | 'vajillero' | 'cajonera' | 'mesa-luz' | 'recepcion' | 'placar' | 'modular' | 'edificio';
}

export const COLOR_SWATCHES: Record<FinishColor, { hex: string; grain: string; stroke: string; textDark: boolean }> = {
  Blanco: { hex: '#F5F2EA', grain: '#E6E1D5', stroke: '#CFC8B8', textDark: true },
  Nogal: { hex: '#7D5233', grain: '#613E25', stroke: '#4A2E1A', textDark: false },
  Roble: { hex: '#C6A373', grain: '#B28D5C', stroke: '#8E6D43', textDark: true },
  Wengué: { hex: '#3E2E23', grain: '#2C2018', stroke: '#1E1510', textDark: false },
  'Navy Massone': { hex: '#16294E', grain: '#0F1D3A', stroke: '#0A1429', textDark: false },
};

export const HOME_PRODUCTS: ProductSpec[] = [
  {
    id: 'rack-tv',
    cat: 'living',
    categoryLabel: 'Living',
    nombre: 'Rack de TV',
    sub: 'Medidas estándar de placa 183 × 260 cm',
    detalle: 'Bajo de living para TV y equipo de audio.',
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Hola Massone, me interesa el Rack de TV de Massone Home.',
    artVariant: 'rack',
  },
  {
    id: 'vajillero',
    cat: 'comedor',
    categoryLabel: 'Comedor',
    nombre: 'Vajillero',
    sub: 'Vitrina y guardado para comedor',
    detalle: 'Vajillero con vitrina superior y cajones inferiores.',
    medida: [90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Hola Massone, me interesa el Vajillero de Massone Home.',
    artVariant: 'vajillero',
  },
  {
    id: 'cajonera',
    cat: 'dormitorio',
    categoryLabel: 'Dormitorio',
    nombre: 'Cajonera',
    sub: 'Cajones para dormitorio',
    detalle: 'Cajonera de módulos estándar, entrega desarmada.',
    medida: [60, 90, 120],
    config: ['Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Hola Massone, me interesa la Cajonera de Massone Home.',
    artVariant: 'cajonera',
  },
  {
    id: 'mesa-luz',
    cat: 'dormitorio',
    categoryLabel: 'Dormitorio',
    nombre: 'Mesa de luz',
    sub: 'Mesita de noche de dos cajones',
    detalle: 'Mesa de luz compacta de dos cajones.',
    medida: [60],
    config: ['Cajones'],
    cajon: ['Con cajón interno'],
    manija: ['Vista', 'Oculta'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa la Mesa de luz de Massone Home.',
    artVariant: 'mesa-luz',
  },
  {
    id: 'recepcion',
    cat: 'recepcion',
    categoryLabel: 'Recepción',
    nombre: 'Pequeña recepción',
    sub: 'Recepción de oficina o estudio',
    detalle: 'Pequeña recepción para oficina o estudio, sin instalación compleja.',
    medida: [120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Navy Massone', 'Nogal'],
    baseMsg: 'Hola Massone, me interesa la pequeña recepción de Massone Home.',
    artVariant: 'recepcion',
  },
];

export const SPECIAL_SPECS: Record<string, ProductSpec> = {
  'edificio-grande': {
    id: 'edificio-grande',
    cat: 'especiales',
    categoryLabel: 'Edificios · Con instalación',
    nombre: 'Edificio grande — placares y cocinas por vano',
    sub: 'Colocación definitiva en obra',
    detalle: 'Muebles para edificios grandes con colocación definitiva en obra.',
    medida: ['A la medida del vano'],
    config: ['Placar', 'Modular'],
    cajon: ['Sin cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa una cotización para un edificio grande.',
    artVariant: 'edificio',
  },
  'edificio-medio': {
    id: 'edificio-medio',
    cat: 'especiales',
    categoryLabel: 'Edificios · Sin instalación',
    nombre: 'Edificio medio / chico — módulos estándar',
    sub: 'Sin instalación, armado con destornillador',
    detalle: 'Muebles para edificios medianos y chicos, módulos estándar listos para armar.',
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa una cotización para un edificio medio o chico.',
    artVariant: 'modular',
  },
  placar: {
    id: 'placar',
    cat: 'especiales',
    categoryLabel: 'Medida libre',
    nombre: 'Placar a medida del vano',
    sub: 'Ancho × alto × profundidad exactos',
    detalle: 'Placar fabricado a la medida del vano, enviado desarmado para armar en destino.',
    medida: ['A la medida del vano'],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Hola Massone, me interesa un placar a medida.',
    artVariant: 'placar',
  },
  modular: {
    id: 'modular',
    cat: 'especiales',
    categoryLabel: 'Precio por volumen',
    nombre: 'Muebles modulares estándar',
    sub: 'Módulos de 60, 90, 120 y 180 cm',
    detalle: 'Muebles modulares de placa estándar optimizados desde placa de 183 × 260 cm.',
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué'],
    baseMsg: 'Hola Massone, me interesan muebles modulares estándar.',
    artVariant: 'modular',
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${MASSONE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${MASSONE_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
