/* Datos del catálogo de ejemplo. Todo lo que no está confirmado queda en null y se muestra como [dato a confirmar]. */
(function (w) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  var PEND = '[dato a confirmar]';

  var detalles = {
    corredera: { foto: 'modulo-cajones', alt: 'Cajón de cocina abierto con divisores', titulo: 'Corredera telescópica', texto: 'Apertura completa del cajón. Marca y capacidad de carga: ' + PEND },
    cierre: { foto: 'cajonera', alt: 'Cajonera baja de frente liso', titulo: 'Cierre suave', texto: 'Puertas y cajones que cierran sin golpe. Herrajes: ' + PEND },
    vista: { foto: 'modulos-bajos', alt: 'Módulos bajos con manijas a la vista', titulo: 'Manija vista', texto: 'Tirador exterior sobre el frente. Modelo: ' + PEND },
    oculta: { foto: 'modulos-dormitorio', alt: 'Módulos altos sin manijas', titulo: 'Sistema push (manija oculta)', texto: 'Se abre con un toque, sin tirador. Sistema: ' + PEND },
    gola: { foto: 'frente-gola', alt: 'Frentes de cocina con gola', titulo: 'Gola', texto: 'Perfil continuo en el canto del frente para abrir sin manija. Perfil: ' + PEND },
    curva: { foto: 'canto-curvo', alt: 'Terminación curva en un mueble de madera oscura', titulo: 'Terminación curva', texto: 'Canto curvo en el mueble. Radio y colores disponibles: ' + PEND }
  };

  var CAMPOS_STD = ['ancho', 'frente', 'interno', 'manija', 'color'];

  var tipos = {
    'bajo-mesada': { nombre: 'Módulo bajo mesada', foto: 'modulos-bajos', alt: 'Módulos bajos combinados con puertas, cajones y mesada de madera', campos: CAMPOS_STD, frente: 'puertas', dib: 'bajo' },
    'alacena': { nombre: 'Módulo alacena', foto: 'modulos-aereos', alt: 'Módulos aéreos blancos sin manija sobre una mesada', campos: CAMPOS_STD, frente: 'puertas', dib: 'alacena' },
    'columna': { nombre: 'Módulo columna', foto: 'modulo-columna', alt: 'Módulos columna altos en grafito y madera', campos: CAMPOS_STD, frente: 'puertas', dib: 'columna' },
    'curvo': { nombre: 'Módulo curvo', foto: 'canto-curvo', alt: 'Detalle de una terminación curva en un mueble de madera oscura', campos: ['curvo', 'frente', 'manija', 'color'], frente: 'puertas', dib: 'curvo' },
    'vano': { nombre: 'Mueble a medida de un vano (placar)', foto: 'placar-pared', alt: 'Placar de pared a pared con puertas y cajones', campos: ['dims', 'frente', 'manija', 'color'], frente: 'puertas', dib: 'vano' },
    'estandar': { nombre: 'Mueble estándar', foto: 'modulos-dormitorio', alt: 'Módulos altos de guardado en un dormitorio', campos: CAMPOS_STD, frente: 'puertas', dib: 'columna' },

    'rack-tv': { nombre: 'Rack de TV', foto: 'rack-tv', alt: 'Rack de TV bajo y blanco en un living', campos: CAMPOS_STD.concat('terminacion'), frente: 'puertas', dib: 'bajo' },
    'vajillero': { nombre: 'Vajillero', foto: 'vajillero', alt: 'Vajillero de madera con puertas', campos: CAMPOS_STD.concat('terminacion'), frente: 'puertas', dib: 'bajo' },
    'cajonera': { nombre: 'Cajonera', foto: 'cajonera', alt: 'Cajonera baja de frente liso gris', campos: CAMPOS_STD.concat('terminacion'), frente: 'cajones', dib: 'bajo' },
    'mesa-de-luz': { nombre: 'Mesa de luz', foto: 'mesa-de-luz', alt: 'Mesa de luz de madera con cajón junto a una cama', campos: CAMPOS_STD.concat('terminacion'), frente: 'cajones', dib: 'bajo' },
    'otros': { nombre: 'Otros (contanos qué mueble buscás)', foto: 'vestidor', alt: 'Vestidor con módulos de guardado', campos: ['ancho', 'color', 'obligaDetalle'], frente: 'puertas', dib: 'columna' }
  };

  M.catalogo = {
    pend: PEND,
    medidas: [60, 90, 120, 180],
    radioMin: 20,
    palabrasMax: 60,
    maxModulos: 8,
    /* Moneda: se propone pesos argentinos; está sin definir (pesos o dólares). */
    moneda: { codigo: 'ARS', confirmada: false },
    iva: null,                 /* alícuota de IVA a confirmar */
    precios: {},               /* { 'bajo-mesada': { 60: n, 90: n, ... } } cuando existan los precios reales */
    colores: [
      { id: 'blanco', nombre: 'Blanco', hex: '#F2F0EB', curva: true },
      { id: 'roble', nombre: 'Roble claro', hex: '#C8A57A', curva: true },
      { id: 'grafito', nombre: 'Grafito', hex: '#4A4D52', curva: true },
      { id: 'nogal', nombre: 'Nogal', hex: '#6B4A33', curva: false }
    ],
    detalles: detalles,
    tipos: tipos,
    grupos: {
      modulares: [
        { label: 'Muebles modulares', tipos: ['bajo-mesada', 'alacena', 'columna', 'curvo'] },
        { label: 'A medida de un vano', tipos: ['vano'] },
        { label: 'Estándar', tipos: ['estandar'] }
      ],
      home: [{ label: 'Massone Home', tipos: ['rack-tv', 'vajillero', 'cajonera', 'mesa-de-luz', 'otros'] }]
    },
    lineas: {
      modulares: { nombre: 'Modulares y placares', iva: true, asunto: 'Pedido de Modulares y placares' },
      home: { nombre: 'Massone Home', iva: false, asunto: 'Consulta de Massone Home' }
    },
    /* Devuelve un número o null (precio sin definir). */
    precio: function (cfg) {
      var t = this.precios[cfg.tipo];
      var n = t && t[cfg.ancho];
      return typeof n === 'number' ? n : null;
    }
  };
})(window);
