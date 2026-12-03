export interface CatalogItem {
  id: string;
  cat: 'living' | 'comedor' | 'dormitorio' | 'recepcion' | 'edificio' | 'modular';
  nombre: string;
  sub: string;
  detalle: string;
  medida: (number | string)[];
  config: string[];
  cajon: string[];
  manija: string[];
  term: string[];
  color: string[];
  baseMsg: string;
  image?: string;
  svgType?: 'cajonera' | 'mesa-luz';
  quoteTipo: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_carpentry_workshop_1796258911782.jpg',
  edificios: '/src/assets/images/edificios_apartment_kitchen_1796258911291.jpg',
  empresarial: '/src/assets/images/empresarial_office_reception_1796258912993.jpg',
  modulares: '/src/assets/images/modulares_wardrobe_system_1796258913179.jpg',
  rackTv: '/src/assets/images/home_tv_rack_credenza_1796258913658.jpg',
  vajillero: '/src/assets/images/home_sideboard_vajillero_1796258913970.jpg',
};

export const HOME_PRODUCTS: CatalogItem[] = [
  {
    id: 'rack-tv',
    cat: 'living',
    nombre: 'Rack de TV',
    sub: 'Medidas estándar de placa 183 × 260 cm',
    detalle: 'Mueble bajo de living para TV y equipo de audio, entregado desarmado para armar con destornillador.',
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Rack de TV (Massone Home)',
    image: IMAGES.rackTv,
    quoteTipo: 'home',
  },
  {
    id: 'vajillero',
    cat: 'comedor',
    nombre: 'Vajillero',
    sub: 'Guardado y módulo de comedor',
    detalle: 'Vajillero en placa de 18 mm con puertas y cajones modulares.',
    medida: [90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Vajillero (Massone Home)',
    image: IMAGES.vajillero,
    quoteTipo: 'home',
  },
  {
    id: 'cajonera',
    cat: 'dormitorio',
    nombre: 'Cajonera',
    sub: 'Módulos estándar para dormitorio',
    detalle: 'Cajonera de módulos estándar, entrega desarmada sin instalación compleja.',
    medida: [60, 90, 120],
    config: ['Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué', 'Navy Massone'],
    baseMsg: 'Cajonera (Massone Home)',
    svgType: 'cajonera',
    quoteTipo: 'home',
  },
  {
    id: 'mesa-luz',
    cat: 'dormitorio',
    nombre: 'Mesa de luz',
    sub: 'Mesita de noche de dos cajones',
    detalle: 'Mesa de luz compacta de dos cajones en placa de 18 mm.',
    medida: [60],
    config: ['Cajones'],
    cajon: ['Con cajón interno'],
    manija: ['Vista', 'Oculta'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Mesa de luz (Massone Home)',
    svgType: 'mesa-luz',
    quoteTipo: 'home',
  },
  {
    id: 'recepcion',
    cat: 'recepcion',
    nombre: 'Pequeña recepción',
    sub: 'Módulo de recepción para oficina o estudio',
    detalle: 'Pequeña recepción para estudio u oficina, lista para armar sin obra compleja.',
    medida: [120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Navy Massone', 'Nogal'],
    baseMsg: 'Pequeña recepción (Massone Home)',
    image: IMAGES.empresarial,
    quoteTipo: 'empresarial',
  },
];

export const SPECIAL_ITEMS: Record<string, CatalogItem> = {
  'edificio-grande': {
    id: 'edificio-grande',
    cat: 'edificio',
    nombre: 'Edificio grande — placares y cocinas por vano',
    sub: 'Colocación definitiva en obra',
    detalle: 'Muebles para edificios grandes fabricados a medida del vano y colocados en obra.',
    medida: ['A la medida del vano'],
    config: ['Placar', 'Cocina por vano'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Edificio grande — placares y cocinas por vano',
    image: IMAGES.edificios,
    quoteTipo: 'edificio',
  },
  'edificio-medio': {
    id: 'edificio-medio',
    cat: 'edificio',
    nombre: 'Edificio medio / chico — módulos estándar',
    sub: 'Sin instalación, armado con destornillador',
    detalle: 'Módulos estándar para departamentos de edificios medianos y chicos.',
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Edificio medio / chico — módulos estándar',
    image: IMAGES.edificios,
    quoteTipo: 'edificio',
  },
  placar: {
    id: 'placar',
    cat: 'modular',
    nombre: 'Placar a medida del vano',
    sub: 'Ancho × alto × profundidad exactos',
    detalle: 'Placar fabricado a la medida exacta del vano, enviado desarmado para armar en destino.',
    medida: ['A la medida del vano'],
    config: ['Puertas corredizas', 'Puertas batientes'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Oculta', 'Gola'],
    term: ['Recta'],
    color: ['Blanco', 'Nogal', 'Roble'],
    baseMsg: 'Placar a medida del vano',
    image: IMAGES.modulares,
    quoteTipo: 'modular',
  },
  modular: {
    id: 'modular',
    cat: 'modular',
    nombre: 'Muebles modulares estándar',
    sub: 'Módulos de 60, 90, 120 y 180 cm',
    detalle: 'Módulos optimizados para placa de 183 × 260 cm. Mejor precio por volumen sin instalación.',
    medida: [60, 90, 120, 180],
    config: ['Puertas', 'Cajones'],
    cajon: ['Sin cajón interno', 'Con cajón interno'],
    manija: ['Vista', 'Oculta', 'Gola'],
    term: ['Recta', 'Curva'],
    color: ['Blanco', 'Nogal', 'Roble', 'Wengué'],
    baseMsg: 'Muebles modulares estándar (volumen / mayorista)',
    image: IMAGES.modulares,
    quoteTipo: 'modular',
  },
};

export function renderArchitecturalSvg(type: 'cajonera' | 'mesa-luz'): string {
  if (type === 'cajonera') {
    return `
      <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano técnico de cajonera modular Massone">
        <rect width="400" height="300" fill="#f2efe7"/>
        <line x1="40" y1="252" x2="360" y2="252" stroke="#c7a34a" stroke-width="1.5"/>
        <rect x="88" y="54" width="224" height="198" fill="#fffefa" stroke="#172b50" stroke-width="2.5"/>
        <rect x="98" y="64" width="204" height="40" fill="#eee4cf" stroke="#172b50" stroke-width="1.5"/>
        <rect x="98" y="110" width="204" height="40" fill="#eee4cf" stroke="#172b50" stroke-width="1.5"/>
        <rect x="98" y="156" width="204" height="40" fill="#eee4cf" stroke="#172b50" stroke-width="1.5"/>
        <rect x="98" y="202" width="204" height="40" fill="#eee4cf" stroke="#172b50" stroke-width="1.5"/>
        <line x1="176" y1="84" x2="224" y2="84" stroke="#172b50" stroke-width="2.5"/>
        <line x1="176" y1="130" x2="224" y2="130" stroke="#172b50" stroke-width="2.5"/>
        <line x1="176" y1="176" x2="224" y2="176" stroke="#172b50" stroke-width="2.5"/>
        <line x1="176" y1="222" x2="224" y2="222" stroke="#172b50" stroke-width="2.5"/>
        <text x="200" y="38" text-anchor="middle" fill="#5c636b" font-family="sans-serif" font-size="11" letter-spacing="1.5">MODULO 60 / 90 / 120 CM · 18 MM</text>
      </svg>`;
  }

  return `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano técnico de mesa de luz Massone">
      <rect width="400" height="300" fill="#f2efe7"/>
      <line x1="60" y1="246" x2="340" y2="246" stroke="#c7a34a" stroke-width="1.5"/>
      <rect x="128" y="88" width="144" height="158" fill="#fffefa" stroke="#172b50" stroke-width="2.5"/>
      <rect x="138" y="98" width="124" height="58" fill="#eee4cf" stroke="#172b50" stroke-width="1.5"/>
      <rect x="138" y="164" width="124" height="58" fill="#eee4cf" stroke="#172b50" stroke-width="1.5"/>
      <line x1="178" y1="127" x2="222" y2="127" stroke="#172b50" stroke-width="2.5"/>
      <line x1="178" y1="193" x2="222" y2="193" stroke="#172b50" stroke-width="2.5"/>
      <text x="200" y="68" text-anchor="middle" fill="#5c636b" font-family="sans-serif" font-size="11" letter-spacing="1.5">MODULO COMPACTO 60 CM · 2 CAJONES</text>
    </svg>`;
}
