/* Pedido sin pago («carrito» general): junta lo elegido en Modulares y en Massone Home,
   lo guarda en el navegador y arma el mensaje de WhatsApp o mail con lo elegido y el precio.
   PROPUESTA a confirmar: un solo pedido para las dos líneas. No hay cobro en la web. */
(function () {
  'use strict';
  var C = window.MassoneCatalogo;
  var CLAVE = 'massone-d3-pedido';

  function leerTodo() {
    try {
      var datos = JSON.parse(window.localStorage.getItem(CLAVE) || '{}');
      return (datos && typeof datos === 'object') ? datos : {};
    } catch (e) {
      return {};
    }
  }

  function guardarTodo(datos) {
    try { window.localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { /* sin almacenamiento: sigue en memoria */ }
  }

  /* Solo se aceptan ítems de tipos que existen en el catálogo */
  function leer(linea) {
    var datos = leerTodo()[linea] || {};
    var tipos = C.LINEAS[linea].tipos;
    var items = Array.isArray(datos.items) ? datos.items.filter(function (i) { return i && tipos[i.tipo]; }) : [];
    return { items: items, detalles: typeof datos.detalles === 'string' ? datos.detalles : '' };
  }

  function guardar(linea, items, detalles) {
    var datos = leerTodo();
    datos[linea] = { items: items, detalles: detalles || '' };
    guardarTodo(datos);
  }

  function totales(linea, items) {
    var conf = C.LINEAS[linea];
    var suma = 0;
    var completo = items.length > 0;
    items.forEach(function (i) {
      var p = C.precio(linea, i);
      if (p == null) completo = false; else suma += p;
    });
    if (!completo) return { neto: null, iva: null, total: null };
    if (conf.iva) return { neto: suma, iva: suma * conf.tasaIva, total: suma * (1 + conf.tasaIva) };
    return { neto: null, iva: null, total: suma };
  }

  function bloqueLinea(linea, datos) {
    var conf = C.LINEAS[linea];
    if (!datos.items.length) return '';
    var t = totales(linea, datos.items);
    var lineas = [conf.nombre.toUpperCase()];
    datos.items.forEach(function (item, n) {
      var def = conf.tipos[item.tipo];
      lineas.push('• ' + conf.unidad + ' ' + (n + 1) + ' — ' + def.nombre + ' (×' + item.cantidad + '): ' +
        C.describir(linea, item) + '. Precio: ' + C.formatear(C.precio(linea, item)) + (conf.iva ? ' + IVA' : ''));
    });
    if (conf.iva) {
      lineas.push('Neto: ' + C.formatear(t.neto) + ' · IVA 21 %: ' + C.formatear(t.iva) + ' · Total con IVA: ' + C.formatear(t.total));
    } else {
      lineas.push('Total: ' + C.formatear(t.total));
    }
    if (datos.detalles) lineas.push('Detalles: ' + datos.detalles);
    return lineas.join('\n');
  }

  /* Mensaje completo: quién consulta + lo elegido en las dos líneas + precio */
  function mensaje(quien) {
    var bloques = ['modulares', 'home'].map(function (l) { return bloqueLinea(l, leer(l)); }).filter(Boolean);
    var saludo = 'Hola Massone, soy ' + (quien.nombre || '[nombre]') + ' (' + (quien.tipo || 'particular o profesional') + ').';
    var texto = saludo + '\nTe consulto por este pedido armado en la web (sin pago):\n\n' + bloques.join('\n\n');
    if (quien.plano) texto += '\n\nPlano: ' + quien.plano + ' (lo adjunto en este chat o mail).';
    texto += '\n\nPrecios en pesos (ARS), moneda a confirmar.';
    return texto;
  }

  window.MassonePedido = {
    leer: leer,
    guardar: guardar,
    totales: totales,
    mensaje: mensaje
  };
})();
