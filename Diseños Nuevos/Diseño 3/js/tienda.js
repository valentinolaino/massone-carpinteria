/* Tiendas de Modulares y placares y de Massone Home:
   - cada tarjeta deja elegir medida y color a la vista, actualiza el precio y agrega al carrito;
   - filtros (tipo, ambiente, medida) y orden por precio.
   Sin JS, cada tarjeta lleva a la página del producto. */
(function () {
  'use strict';
  var DATOS = window.MassoneProductos;

  function pesos(v) { return '$\u00a0' + Math.round(v).toLocaleString('es-AR'); }

  /* — Tarjetas — */
  document.querySelectorAll('form[data-elegir]').forEach(function (form) {
    var tarjeta = form.closest('.producto');
    var precio = tarjeta.querySelector('[data-precio]');
    var por = tarjeta.querySelector('[data-por]');
    var nombreColor = form.querySelector('[data-color-nombre]');
    var boton = form.querySelector('.elegir__agregar');
    var texto = boton.querySelector('.boton__texto');
    var prod = DATOS && DATOS.productos[form.getAttribute('data-elegir')];

    function actualizar() {
      var m = form.querySelector('input[name="medida"]:checked');
      var c = form.querySelector('input[name="color"]:checked');
      if (m) {
        precio.textContent = pesos(Number(m.getAttribute('data-precio')));
        por.textContent = /^hasta/.test(m.value) ? 'vano ' + m.value + ' cm' : m.value + ' cm';
      }
      if (c) nombreColor.textContent = c.value;
    }
    form.addEventListener('change', actualizar);
    actualizar();

    var reloj;
    form.addEventListener('submit', function (e) {
      if (!window.MassoneCarrito || !prod) return;   // sin carrito: va a la página del producto
      e.preventDefault();
      window.MassoneCarrito.agregar({
        p: form.getAttribute('data-elegir'),
        medida: form.querySelector('input[name="medida"]:checked').value,
        color: form.querySelector('input[name="color"]:checked').value,
        frente: "",
        cantidad: 1
      });
      boton.setAttribute('data-agregado', '');
      texto.textContent = 'Agregado';
      window.clearTimeout(reloj);
      reloj = window.setTimeout(function () {
        boton.removeAttribute('data-agregado');
        texto.textContent = 'Agregar al carrito';
      }, 1800);
    });
  });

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

    function aplicar() {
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

    chips.forEach(function (b) {
      b.addEventListener('click', function () {
        catChip = b.getAttribute('data-filtro-cat');
        chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        aplicar();
      });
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
    if (ordenar) ordenar.addEventListener('change', function () {
      var orden = ordenar.value;
      var lista = original.slice();
      if (orden !== 'destacados') {
        lista.sort(function (a, b) {
          var d = Number(a.getAttribute('data-precio-min')) - Number(b.getAttribute('data-precio-min'));
          return orden === 'menor' ? d : -d;
        });
      }
      lista.forEach(function (t) { grilla.appendChild(t); });
    });
    aplicar();
  });
})();
