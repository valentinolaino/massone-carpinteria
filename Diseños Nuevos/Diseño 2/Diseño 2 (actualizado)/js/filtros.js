/* Filtros de catálogo (Home y Modulares). Sin JS se ven todas las tarjetas.
   Controles: [data-filtro="nombre"] (radio o select, valor "todos" = sin filtrar). Tarjetas: data-f-nombre="valor1 valor2". */
(function (w, d) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  d.querySelectorAll('[data-filtros]').forEach(function (caja) {
    var grilla = d.querySelector(caja.getAttribute('data-filtros'));
    if (!grilla) return;
    var cartas = Array.prototype.slice.call(grilla.children);
    var cuenta = caja.querySelector('[data-cuenta]'), vacio = d.querySelector(caja.getAttribute('data-vacio'));
    var controles = Array.prototype.slice.call(caja.querySelectorAll('[data-filtro]'));

    function valor(nombre) {
      var c = controles.filter(function (x) { return x.getAttribute('data-filtro') === nombre; });
      if (c[0] && c[0].tagName === 'SELECT') return c[0].value;
      var marcado = c.filter(function (x) { return x.checked; })[0];
      return marcado ? marcado.value : 'todos';
    }
    function aplicar(animar) {
      var nombres = [], visibles = 0, total = 0;
      controles.forEach(function (c) { var n = c.getAttribute('data-filtro'); if (nombres.indexOf(n) < 0) nombres.push(n); });
      cartas.forEach(function (c) {
        if (c.hasAttribute('data-fijo')) return;
        total++;
        var ok = nombres.every(function (n) {
          var v = valor(n); if (v === 'todos') return true;
          return (c.getAttribute('data-f-' + n) || '').split(/\s+/).indexOf(v) > -1;
        });
        var estaba = !c.hidden;
        c.hidden = !ok;
        if (ok) { if (animar && !estaba) M.anim.entrar(c, visibles * 50); visibles++; }
      });
      cartas.forEach(function (c) { if (c.hasAttribute('data-fijo')) c.hidden = false; });
      if (cuenta) cuenta.textContent = 'Mostrando ' + visibles + ' de ' + total;
      if (vacio) vacio.hidden = visibles > 0;
      caja.classList.toggle('hay-filtro', nombres.some(function (n) { return valor(n) !== 'todos'; }));
    }
    function limpiar() {
      controles.forEach(function (c) { if (c.tagName === 'SELECT') c.value = 'todos'; else c.checked = c.value === 'todos'; });
      aplicar(true);
    }
    caja.addEventListener('change', function () { aplicar(true); });
    d.querySelectorAll('[data-limpiar]').forEach(function (b) { b.addEventListener('click', limpiar); });
    aplicar(false);
  });
})(window, document);
