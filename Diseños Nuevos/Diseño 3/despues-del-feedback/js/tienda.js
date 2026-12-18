/* Tiendas de Massone Módulo y de Massone Home: filtros (tipo, ambiente, medida)
   y orden por precio. Cada tarjeta es un enlace a la página del mueble, donde se elige todo. */
(function () {
  'use strict';
  /* — Filtros y orden — */
  document.querySelectorAll('[data-tienda]').forEach(function (tienda) {
    var grilla = tienda.querySelector('[data-grilla]');
    if (!grilla) return;
    var tarjetas = Array.prototype.slice.call(grilla.querySelectorAll('.producto'));
    var original = tarjetas.slice();
    var cuenta = tienda.querySelector('[data-cuenta-resultados]');
    var vacio = tienda.querySelector('[data-vacio]');
    var chips = tienda.querySelectorAll('[data-filtro-cat]');
    var cats = tienda.querySelectorAll('[data-filtro-cat-op]');
    var medidas = tienda.querySelectorAll('[data-filtro-medida]');
    var limpiar = tienda.querySelectorAll('[data-limpiar]');
    var ordenar = tienda.querySelector('[data-ordenar]');
    var catChip = '';

    function marcados(lista) {
      return Array.prototype.filter.call(lista, function (i) { return i.checked; }).map(function (i) { return i.value; });
    }

    /* Al filtrar u ordenar, las tarjetas que siguen se corren a su nuevo lugar y las que
       vuelven aparecen: se entiende qué cambió. La grilla responde en el momento; esto solo
       acompaña (transform y opacidad, 280 ms). */
    function acomodar(cambio) {
      if (!listo || window.MassoneMovimiento.reducido() || !grilla.animate) { cambio(); return; }
      var antes = tarjetas.map(function (t) { return t.hidden ? null : t.getBoundingClientRect(); });
      tarjetas.forEach(function (t) { t.getAnimations().forEach(function (a) { a.cancel(); }); });
      cambio();
      var alto = window.innerHeight;
      var curva = { duration: 280, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' };
      tarjetas.map(function (t) { return t.hidden ? null : t.getBoundingClientRect(); }).forEach(function (d, i) {
        if (!d || d.top > alto) return;
        if (!antes[i]) tarjetas[i].animate([{ opacity: 0, transform: 'scale(0.97)' }, { opacity: 1, transform: 'none' }], curva);
        else if (antes[i].left !== d.left || antes[i].top !== d.top) {
          tarjetas[i].animate([{ transform: 'translate(' + (antes[i].left - d.left) + 'px,' + (antes[i].top - d.top) + 'px)' }, { transform: 'none' }], curva);
        }
      });
    }
    var listo = false;

    function aplicar() { acomodar(filtrar); }
    function filtrar() {
      var cs = marcados(cats);
      var ms = marcados(medidas);
      var visibles = 0;
      tarjetas.forEach(function (t) {
        var cat = t.getAttribute('data-cat');
        var suyas = t.getAttribute('data-medidas').split(' ');
        var ok = (!catChip || cat === catChip) &&
          (!cs.length || cs.indexOf(cat) >= 0) &&
          (!ms.length || ms.some(function (m) { return suyas.indexOf(m) >= 0; }));
        t.hidden = !ok;
        if (ok) visibles++;
      });
      if (cuenta) cuenta.textContent = visibles + (visibles === 1 ? ' mueble' : ' muebles');
      if (vacio) vacio.hidden = visibles > 0;
      var hayFiltro = cs.length || ms.length;
      limpiar.forEach(function (b) { if (b.closest('.lateral')) b.hidden = !hayFiltro; });
    }

    function marcarChip(b) {
      catChip = b.getAttribute('data-filtro-cat');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    }
    chips.forEach(function (b) {
      b.addEventListener('click', function () {
        marcarChip(b);
        aplicar();
        /* La dirección guarda el filtro: al volver de un mueble, el catálogo queda como estaba */
        try { history.replaceState(null, '', location.pathname + (catChip ? '?tipo=' + encodeURIComponent(catChip) : '') + location.hash); } catch (e) { /* file:// sin historial: no pasa nada */ }
      });
    });
    var pedido = new URLSearchParams(location.search).get('tipo');
    Array.prototype.forEach.call(chips, function (b) { if (pedido && b.getAttribute('data-filtro-cat') === pedido) marcarChip(b); });
    /* Al abrir un mueble se anota de qué catálogo y con qué filtro: la ficha ofrece volver ahí */
    grilla.addEventListener('click', function (e) {
      if (!e.target.closest('a[href*="producto.html"]')) return;
      try { sessionStorage.setItem('massone-origen', JSON.stringify({ pagina: location.pathname.split('/').pop(), tipo: catChip })); } catch (er) { /* sin almacenamiento */ }
    });
    tienda.addEventListener('change', function (e) {
      if (e.target.matches('[data-filtro-cat-op], [data-filtro-medida]')) aplicar();
    });
    limpiar.forEach(function (b) {
      b.addEventListener('click', function () {
        cats.forEach(function (i) { i.checked = false; });
        medidas.forEach(function (i) { i.checked = false; });
        aplicar();
      });
    });
    function ordenarPor(orden) {
      var lista = original.slice();
      if (orden !== 'destacados') {
        lista.sort(function (a, b) {
          var d = Number(a.getAttribute('data-precio-min')) - Number(b.getAttribute('data-precio-min'));
          return orden === 'menor' ? d : -d;
        });
      }
      acomodar(function () { lista.forEach(function (t) { grilla.appendChild(t); }); });
    }
    if (ordenar && window.MassoneDesplegable) {
      /* El orden usa el mismo desplegable propio que la página del mueble */
      var etiqueta = ordenar.closest('.ordenar');
      var d = window.MassoneDesplegable.crear({
        id: ordenar.id + '-propio',
        rotulo: 'Ordenar',
        opciones: Array.prototype.map.call(ordenar.options, function (o) { return { valor: o.value, texto: o.textContent }; }),
        valor: ordenar.value,
        alCambiar: ordenarPor
      });
      d.el.classList.add('desplegable--linea');
      etiqueta.replaceWith(d.el);
    } else if (ordenar) {
      ordenar.addEventListener('change', function () { ordenarPor(ordenar.value); });
    }
    aplicar();
    listo = true;
  });
})();
