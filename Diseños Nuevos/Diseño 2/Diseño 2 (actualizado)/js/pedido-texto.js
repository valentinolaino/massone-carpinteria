/* Arma el texto del pedido (para WhatsApp y mail) a partir de lo que hay en Mis muebles. */
(function (w) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  var PEND = '[dato a confirmar]';
  var NOMBRE = { modulares: 'Modulares y placares', home: 'Massone Home' };

  function dinero(v) {
    return v == null ? PEND : new Intl.NumberFormat('es-AR', { style: 'currency', currency: (M.catalogo && M.catalogo.moneda.codigo) || 'ARS', maximumFractionDigits: 0 }).format(v);
  }
  M.texto = {
    dinero: dinero,
    NOMBRE: NOMBRE,
    /* quien: { nombre, tipo }  extra: líneas opcionales al final */
    pedido: function (items, quien, extra) {
      var s = ['Hola, soy ' + (quien.nombre || '[nombre]') + (quien.tipo ? ' (' + quien.tipo + ')' : '') + '.', 'Quiero consultar por este pedido:', ''];
      var n = 0;
      items.forEach(function (i) {
        n++;
        s.push(n + '. ' + i.nombre + ' (' + NOMBRE[i.linea] + ') x' + i.cantidad);
        i.lineas.forEach(function (l) { s.push('   - ' + l[0] + ': ' + l[1]); });
        if (i.detalle) s.push('   - Detalles: ' + i.detalle);
        s.push('   - Precio' + (i.linea === 'modulares' ? ' sin IVA' : '') + ': ' + dinero(i.precio) + (i.cantidad > 1 && i.precio != null ? ' c/u' : ''), '');
      });
      var t = M.carrito.totales(items);
      if (items.some(function (i) { return i.linea === 'modulares'; })) s.push('Precio sin IVA: ' + dinero(t.neto), 'IVA: ' + dinero(t.iva), 'Total con IVA: ' + dinero(t.total));
      else s.push('Precio total: ' + dinero(t.neto));
      (extra || []).forEach(function (l) { s.push(l); });
      s.push('', 'Gracias.');
      return s.join('\n');
    }
  };
})(window);
