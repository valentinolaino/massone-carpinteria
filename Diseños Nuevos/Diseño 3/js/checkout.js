/* Checkout: muestra el pedido del carrito, oculta la dirección si retirás en el taller
   y pregunta por la colocación solo si hay Modulares y placares en el carrito.
   La validación y el envío simulado los hace formulario.js (form[data-carrito]). */
(function () {
  'use strict';
  var C = window.MassoneCarrito;
  var DATOS = window.MassoneProductos;
  var form = document.getElementById('form-checkout');
  if (!C || !DATOS || !form) return;

  var lista = document.querySelector('[data-resumen-lista]');
  var total = document.querySelector('[data-resumen-total]');
  var vacio = document.querySelector('[data-checkout-vacio]');
  var grilla = document.querySelector('[data-checkout-grilla]');
  var direccion = form.querySelector('[data-direccion]');
  var soloMod = form.querySelector('[data-solo-modulares]');
  var enviado = false;

  function requerir(zona, si) {
    zona.querySelectorAll('.campo').forEach(function (campo) {
      var grupo = campo.querySelector('input[type="radio"]');
      if (grupo) {
        if (si) campo.setAttribute('data-requerido', ''); else campo.removeAttribute('data-requerido');
        return;
      }
      var el = campo.querySelector('input, textarea');
      if (el && el.hasAttribute('data-era-requerido')) el.required = si;
    });
  }
  direccion.querySelectorAll('input[required]').forEach(function (i) { i.setAttribute('data-era-requerido', ''); });

  function pintar() {
    var items = C.items();
    if (enviado) return;
    vacio.hidden = items.length > 0;
    grilla.hidden = items.length === 0;
    lista.innerHTML = '';
    items.forEach(function (i) {
      var p = C.producto(i);
      if (!p) return;
      var li = document.createElement('li');
      li.className = 'resumen-item';
      li.innerHTML = '<img src="assets/img/fotos/' + p.foto + '-720.jpg" alt="" width="72" height="54">' +
        '<div><span class="etiqueta-linea etiqueta-linea--' + p.linea + '"></span><p class="resumen-item__nombre"></p>' +
        '<p class="resumen-item__detalle"></p></div><strong class="resumen-item__precio"></strong>';
      li.querySelector('.etiqueta-linea').textContent = DATOS.lineas[p.linea].nombre;
      li.querySelector('.resumen-item__nombre').textContent = p.nombre + (i.cantidad > 1 ? ' × ' + i.cantidad : '');
      li.querySelector('.resumen-item__detalle').textContent = C.detalle(i);
      li.querySelector('.resumen-item__precio').textContent = C.pesos(C.subtotal(i));
      lista.appendChild(li);
    });
    total.textContent = C.pesos(C.total());
    var hayMod = C.tieneLinea('modulares');
    soloMod.hidden = !hayMod;
    requerir(soloMod, hayMod);
  }

  form.addEventListener('change', function (e) {
    if (e.target.name !== 'ck-entrega') return;
    var retiro = e.target.getAttribute('data-clave') === 'retiro';
    direccion.hidden = retiro;
    requerir(direccion, !retiro);
  });

  form.addEventListener('pedido-enviado', function () {
    enviado = true;
    var pasos = document.querySelectorAll('.pasos-compra li');
    pasos.forEach(function (li, i) {
      if (i === 2) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    document.querySelector('.resumen-pedido__cabeza [data-abrir-carrito]').hidden = true;
  });

  C.suscribir(pintar);
  pintar();
})();
