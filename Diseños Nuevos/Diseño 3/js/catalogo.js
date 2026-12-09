/* Catálogo de la ficha: qué muebles hay en cada línea, qué opciones admite cada uno
   y cómo se describe lo elegido. Es la única fuente de datos del configurador.

   NO HAY DATOS INVENTADOS: los precios, altos y profundidades estándar están en null
   y se muestran como [a confirmar]. Cuando Massone los pase, se completan acá. */
(function () {
  'use strict';

  var A_CONFIRMAR = '[a confirmar]';

  var COLORES = {
    blanco:  { nombre: 'Blanco', veta: false },
    gris:    { nombre: 'Gris humo', veta: false },
    grafito: { nombre: 'Grafito', veta: false },
    roble:   { nombre: 'Roble claro', veta: true },
    nogal:   { nombre: 'Nogal', veta: true },
    azul:    { nombre: 'Azul marino', veta: false }
  };

  var MANIJAS = { vista: 'Manija vista', oculta: 'Manija oculta (push)', gola: 'Gola' };
  var FRENTES = { puertas: 'Puertas', cajones: 'Cajones' };
  var FORMAS = { esquina: 'Esquina curva', semicirculo: 'Semicírculo', isla: 'Isla' };

  /* Ancho máximo para cajones: «1.20 es el ancho máximo posible… lo ideal serían 90» (Ale) */
  var ANCHO_MAX_CAJONES = 120;

  var LINEAS = {
    modulares: {
      nombre: 'Modulares y placares',
      unidad: 'Módulo',
      iva: true,              // precio con IVA discriminado
      tasaIva: 0.21,
      tipos: {
        'bajo-mesada': {
          nombre: 'Módulo bajo mesada', grupo: 'Muebles modulares', foto: 'modulos-bajos',
          bajada: 'Módulo de piso para cocina, lavadero o baño. Se combina con otros módulos en línea.',
          anchos: [60, 90, 120, 180], frentes: ['puertas', 'cajones'],
          alto: null, prof: null, dibujo: 'bajo', precio: null
        },
        alacena: {
          nombre: 'Módulo alacena', grupo: 'Muebles modulares', foto: 'modulos-aereos',
          bajada: 'Módulo aéreo que se cuelga sobre la mesada. Mismas medidas que el bajo mesada.',
          anchos: [60, 90, 120, 180], frentes: ['puertas'],
          alto: null, prof: null, dibujo: 'alacena', precio: null
        },
        columna: {
          nombre: 'Módulo columna', grupo: 'Muebles modulares', foto: 'modulo-columna',
          bajada: 'Módulo alto de piso a techo para guardado, horno o heladera.',
          anchos: [60, 90], frentes: ['puertas'],
          alto: null, prof: null, dibujo: 'columna', precio: null
        },
        curvo: {
          nombre: 'Módulo curvo', grupo: 'Muebles modulares', foto: 'canto-curvo',
          bajada: 'Remata una línea de módulos con una esquina curva, o se hace en semicírculo o como isla.',
          anchos: [60, 90, 120, 180], frentes: ['puertas', 'cajones'],
          alto: null, prof: null, dibujo: 'curvo', curvo: true, precio: null
        },
        vano: {
          nombre: 'Placar a medida del vano', grupo: 'A medida de un vano', foto: 'placar-pared',
          bajada: 'Lo fabricamos con las medidas de tu vano y te llega desarmado, listo para armar.',
          anchos: null, frentes: ['puertas'],
          alto: null, prof: null, dibujo: 'vano', vano: true, precio: null
        },
        'placar-estandar': {
          nombre: 'Placar estándar', grupo: 'Estándar', foto: 'placar-dormitorio',
          bajada: 'Placar de medida fija, listo para pedir. Sale más rápido que uno a medida.',
          anchos: [60, 90, 120, 180], frentes: ['puertas'],
          alto: null, prof: null, dibujo: 'columna', precio: null
        },
        'guardado-estandar': {
          nombre: 'Módulo de guardado estándar', grupo: 'Estándar', foto: 'modulos-dormitorio',
          bajada: 'Módulo de guardado de medida fija para dormitorio u oficina.',
          anchos: [60, 90, 120], frentes: ['puertas', 'cajones'],
          alto: null, prof: null, dibujo: 'bajo-alto', precio: null
        }
      }
    },
    home: {
      nombre: 'Massone Home',
      unidad: 'Mueble',
      iva: false,             // precio visible, final
      tipos: {
        rack: {
          nombre: 'Rack de TV', grupo: 'Living', foto: 'rack-tv',
          bajada: 'Rack bajo para el living, con puertas o cajones. Se entrega armado, sin instalación.',
          anchos: [60, 90, 120, 180], frentes: ['puertas', 'cajones'],
          alto: null, prof: null, dibujo: 'rack', precio: null
        },
        vajillero: {
          nombre: 'Vajillero', grupo: 'Comedor', foto: 'vajillero',
          bajada: 'Mueble de guardado para el comedor, con puertas y cajón interno opcional.',
          anchos: [60, 90, 120, 180], frentes: ['puertas', 'cajones'],
          alto: null, prof: null, dibujo: 'vajillero', precio: null
        },
        cajonera: {
          nombre: 'Cajonera', grupo: 'Dormitorio', foto: 'cajonera',
          bajada: 'Cajonera de dormitorio. Hasta 120 cm de ancho, que es el máximo para un cajón.',
          anchos: [60, 90, 120], frentes: ['cajones'],
          alto: null, prof: null, dibujo: 'cajonera', precio: null
        },
        'mesa-luz': {
          nombre: 'Mesa de luz', grupo: 'Dormitorio', foto: 'mesa-de-luz',
          bajada: 'Mesa de luz con cajón o puerta. Se pide de a una o de a pares.',
          anchos: [60, 90], frentes: ['cajones', 'puertas'],
          alto: null, prof: null, dibujo: 'mesa', precio: null
        }
      }
    }
  };

  /* Descripción en una línea de lo elegido para un ítem */
  function describir(linea, item) {
    var def = LINEAS[linea].tipos[item.tipo];
    var partes = [];
    if (def.vano) {
      partes.push('Vano ' + (item.vanoAncho || '?') + ' × ' + (item.vanoAlto || '?') + ' × ' + (item.vanoProf || '?') + ' cm (ancho × alto × prof.)');
    } else if (def.curvo) {
      partes.push(FORMAS[item.forma] || '');
      partes.push('ancho ' + item.ancho + ' cm');
      if (item.prof) partes.push('prof. ' + item.prof + ' cm');
      partes.push('radio ' + item.radio + ' cm');
      if (item.forma === 'esquina') partes.push('lado ' + (item.lado === 'izq' ? 'izquierdo' : 'derecho'));
    } else {
      partes.push(item.ancho + ' cm');
    }
    partes.push(FRENTES[item.frente]);
    if (item.frente === 'puertas') partes.push('cajón interno: ' + (item.cajonInterno === 'si' ? 'sí' : 'no'));
    partes.push(MANIJAS[item.manija]);
    if (linea === 'home') partes.push('terminación ' + (item.terminacion === 'curva' ? 'curva' : 'recta'));
    partes.push((COLORES[item.color] || {}).nombre);
    if (item.colocacion) partes.push(item.colocacion === 'con' ? 'con colocación' : 'sin colocar');
    return partes.filter(Boolean).join(' · ');
  }

  /* Precio de un ítem (unitario × cantidad). null mientras no haya lista de precios. */
  function precio(linea, item) {
    var def = LINEAS[linea].tipos[item.tipo];
    if (def.precio == null) return null;
    return def.precio * (item.cantidad || 1);
  }

  /* Formato en pesos argentinos (moneda propuesta, a confirmar) */
  function formatear(valor) {
    if (valor == null) return A_CONFIRMAR;
    return '$ ' + Math.round(valor).toLocaleString('es-AR');
  }

  window.MassoneCatalogo = {
    LINEAS: LINEAS,
    COLORES: COLORES,
    MANIJAS: MANIJAS,
    FRENTES: FRENTES,
    FORMAS: FORMAS,
    ANCHO_MAX_CAJONES: ANCHO_MAX_CAJONES,
    RADIOS: [20, 25, 30, 40, 50],   // radios estándar [a confirmar]; mínimo 20 cm (cliente)
    A_CONFIRMAR: A_CONFIRMAR,
    describir: describir,
    precio: precio,
    formatear: formatear
  };
})();
