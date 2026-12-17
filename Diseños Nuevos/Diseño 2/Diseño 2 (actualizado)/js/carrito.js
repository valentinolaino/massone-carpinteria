/* "Mis muebles": lista de lo elegido en Modulares y Home. Se guarda en el navegador (localStorage, con respaldo en memoria)
   y actualiza el contador del menú. No hay cobro: sigue en la página de pedido (simulada). */
(function (w, d) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  var KEY = 'massone.mis-muebles';
  var memoria = [];
  var oyentes = [];

  function leer() {
    try { var v = JSON.parse(w.localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; }
    catch (e) { return memoria.slice(); }
  }
  function guardar(lista) {
    memoria = lista.slice();
    try { w.localStorage.setItem(KEY, JSON.stringify(lista)); } catch (e) { /* sin almacenamiento: queda en memoria */ }
    avisar();
  }
  function avisar() {
    pintarContador();
    oyentes.forEach(function (f) { f(); });
  }
  function cantidadTotal(lista) { return (lista || leer()).reduce(function (a, i) { return a + (i.cantidad || 1); }, 0); }

  function pintarContador() {
    var n = cantidadTotal();
    d.querySelectorAll('[data-carrito-n]').forEach(function (b) {
      var antes = b.textContent;
      b.textContent = n;
      b.hidden = n === 0;
      if (antes !== String(n) && n > 0) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    });
    d.querySelectorAll('[data-carrito-link]').forEach(function (a) {
      a.setAttribute('aria-label', 'Mis muebles' + (n ? ', ' + n + (n === 1 ? ' mueble' : ' muebles') : ', vacío'));
    });
  }

  M.carrito = {
    items: leer,
    cantidad: cantidadTotal,
    agregar: function (nuevos) {
      var l = leer();
      nuevos.forEach(function (i) { i.id = i.id || 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); i.cantidad = i.cantidad || 1; l.push(i); });
      guardar(l);
    },
    quitar: function (id) { guardar(leer().filter(function (i) { return i.id !== id; })); },
    cantidadDe: function (id, n) {
      var l = leer();
      l.forEach(function (i) { if (i.id === id) i.cantidad = Math.max(1, Math.min(99, n)); });
      guardar(l);
    },
    vaciar: function () { guardar([]); },
    /* Totales: números solo si TODOS los precios existen; si no, null (se muestra [dato a confirmar]). */
    totales: function (lista) {
      lista = lista || leer();
      var C = M.catalogo, completo = lista.length > 0 && lista.every(function (i) { return typeof i.precio === 'number'; });
      if (!completo) return { neto: null, iva: null, total: null };
      var neto = lista.reduce(function (a, i) { return a + i.precio * i.cantidad; }, 0);
      var ivaBase = lista.filter(function (i) { return i.linea === 'modulares'; }).reduce(function (a, i) { return a + i.precio * i.cantidad; }, 0);
      var iva = C && C.iva != null ? ivaBase * C.iva : null;
      return { neto: neto, iva: iva, total: iva != null ? neto + iva : null };
    },
    alCambiar: function (f) { oyentes.push(f); }
  };

  w.addEventListener('storage', function (e) { if (e.key === KEY) avisar(); });
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', pintarContador); else pintarContador();
})(window, document);
