/* Checkout: resumen del carrito, dirección solo para envío, colocación solo si hay
   Massone Módulo, y el canal de confirmación (WhatsApp o mail) dentro del formulario.
   La validación y el envío simulado los hace formulario.js (form[data-carrito]).
   Al confirmar, el aviso verde reemplaza al formulario arriba de todo. */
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
  var soloMod = form.querySelector('[data-solo-modulo]');
  var textoEnviar = form.querySelector('[data-texto-enviar]');
  var enviado = false;

  function requerir(zona, si) {
    zona.querySelectorAll('.campo').forEach(function (campo) {
      if (campo.querySelector('input[type="radio"]')) {
        if (si) campo.setAttribute('data-requerido', ''); else campo.removeAttribute('data-requerido');
        return;
      }
      var el = campo.querySelector('input, textarea');
      if (el && el.hasAttribute('data-era-requerido')) el.required = si;
    });
  }
  direccion.querySelectorAll('input[required]').forEach(function (i) { i.setAttribute('data-era-requerido', ''); });

  function itemHTML(i, destino) {
    var p = C.producto(i);
    if (!p) return;
    var li = document.createElement('li');
    li.className = 'resumen-item';
    li.innerHTML = '<img src="assets/img/fotos/' + p.foto + '-720.jpg" alt="" width="72" height="54">' +
      '<div><span class="etiqueta-linea etiqueta-linea--' + p.linea + '"></span><p class="resumen-item__nombre"></p>' +
      '<p class="resumen-item__detalle"></p><ul class="ficha-pedido" hidden></ul></div><strong class="resumen-item__precio"></strong>';
    li.querySelector('.etiqueta-linea').textContent = DATOS.lineas[p.linea].nombre;
    li.querySelector('.resumen-item__nombre').textContent = p.nombre + (i.cantidad > 1 ? ' × ' + i.cantidad : '');
    li.querySelector('.resumen-item__detalle').textContent = C.detalle(i);
    C.pintarFicha(li.querySelector('.ficha-pedido'), i);
    li.querySelector('.resumen-item__precio').textContent = C.pesos(C.subtotal(i));
    destino.appendChild(li);
  }

  function pintar() {
    if (enviado) return;
    var items = C.items();
    vacio.hidden = items.length > 0;
    grilla.hidden = items.length === 0;
    lista.innerHTML = '';
    items.forEach(function (i) { itemHTML(i, lista); });
    total.textContent = C.pesos(C.total());
    var hayMod = C.tieneLinea('modulo');
    soloMod.hidden = !hayMod;
    requerir(soloMod, hayMod);
  }

  function canal() {
    var r = form.querySelector('input[name="ck-canal"]:checked');
    return r ? r.getAttribute('data-clave') : '';
  }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'ck-entrega') {
      var retiro = e.target.getAttribute('data-clave') === 'retiro';
      direccion.hidden = retiro;
      requerir(direccion, !retiro);
    }
    if (e.target.name === 'ck-canal') {
      textoEnviar.textContent = canal() === 'mail' ? 'Enviar pedido por mail' : 'Enviar pedido por WhatsApp';
    }
  });

  form.addEventListener('pedido-enviado', function (e) {
    enviado = true;
    var texto = (e.detail && e.detail.texto) || '';
    var aviso = document.getElementById('enviado-checkout');

    /* Lo que se pidió, antes de que se vacíe el carrito */
    var listaFinal = aviso.querySelector('[data-enviado-lista]');
    listaFinal.innerHTML = '';
    C.items().forEach(function (i) { itemHTML(i, listaFinal); });
    aviso.querySelector('[data-enviado-total]').textContent = C.pesos(C.total());
    var unidades = C.items().reduce(function (n, i) { return n + i.cantidad; }, 0);
    aviso.querySelector('[data-enviado-cuenta]').textContent = unidades === 1 ? '1 mueble' : unidades + ' muebles';

    /* Cómo lo recibe */
    var entrega = form.querySelector('input[name="ck-entrega"]:checked');
    var entregaTexto = entrega ? entrega.value : '';
    if (entrega && entrega.getAttribute('data-clave') === 'envio') {
      var dir = [form.querySelector('#ck-direccion').value.trim(), form.querySelector('#ck-localidad').value.trim()].filter(Boolean).join(', ');
      if (dir) entregaTexto += ': ' + dir;
    }
    aviso.querySelector('[data-enviado-entrega]').textContent = entregaTexto;

    /* El comprobante siempre va al mail que dejó */
    var mail = form.querySelector('#ck-mail').value.trim();
    var comp = aviso.querySelector('[data-enviado-comprobante]');
    comp.textContent = '';
    comp.append('Te enviamos un comprobante del pedido a ');
    var fuerte = document.createElement('strong'); fuerte.textContent = mail; comp.append(fuerte);
    comp.append('. Si no lo ves, revisá el correo no deseado.');

    /* Por dónde respondemos, según lo que eligió en el formulario */
    var porMail = canal() === 'mail';
    var dato = form.querySelector(porMail ? '#ck-mail' : '#ck-whatsapp').value.trim();
    aviso.querySelector('[data-enviado-canal]').textContent =
      'Te escribimos por ' + (porMail ? 'mail a ' : 'WhatsApp al ') + dato +
      ' para confirmar disponibilidad, entrega y forma de pago.';
    var abrir = aviso.querySelector('[data-enviado-abrir]');
    if (porMail) {
      abrir.href = window.MassoneContacto.mail('Pedido desde la web', texto);
      abrir.removeAttribute('target');
    } else {
      abrir.href = window.MassoneContacto.whatsapp(texto);
    }

    grilla.hidden = true;
    document.querySelectorAll('.pasos-compra li').forEach(function (li, i) {
      if (i === 2) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    document.querySelector('.checkout').classList.add('checkout--enviado');
    var titulo = document.getElementById('t-checkout');
    if (titulo) { titulo.textContent = 'Pedido enviado'; titulo.classList.add('visualmente-oculto'); }
    window.scrollTo({ top: 0, behavior: 'auto' });
    aviso.focus({ preventScroll: true });
  });

  C.suscribir(pintar);
  pintar();
})();
