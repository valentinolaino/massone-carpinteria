/* Página "Mis muebles": lista, cantidades, resumen y envío por WhatsApp / mail. */
(function (w, d) {
  'use strict';
  var M = w.Massone, K = M.carrito, T = M.texto;
  var lista = d.getElementById('carro-lista');
  if (!lista) return;
  var vacio = d.getElementById('carro-vacio'), cuerpo = d.getElementById('carro-cuerpo');
  var el = function (id) { return d.getElementById(id); };
  var intento = false, foco = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function tarjeta(i) {
    var a = d.createElement('article'); a.className = 'mueble'; a.setAttribute('data-id', i.id);
    var dl = i.lineas.map(function (l) { return '<dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd>'; }).join('');
    a.innerHTML =
      '<div class="mueble__foto"><img src="' + esc(i.foto) + '" alt="' + esc(i.alt) + ' (foto de ejemplo)" width="320" height="240" loading="lazy"><span class="mueble__color" title="' + esc(i.color.nombre) + '"></span></div>' +
      '<div class="mueble__cuerpo"><h3>' + esc(i.nombre) + '</h3><dl class="mueble__dl">' + dl + '</dl>' +
      (i.detalle ? '<p class="ayuda">Detalles: ' + esc(i.detalle) + '</p>' : '') +
      '<div class="mueble__pie"><div class="cant" role="group" aria-label="Cantidad de ' + esc(i.nombre) + '">' +
      '<button type="button" data-acc="menos" aria-label="Una unidad menos"' + (i.cantidad <= 1 ? ' disabled' : '') + '>−</button><output aria-live="polite">' + i.cantidad + '</output><button type="button" data-acc="mas" aria-label="Una unidad más">+</button></div>' +
      '<p class="mueble__precio">' + (i.linea === 'modulares' ? 'Sin IVA: ' : 'Precio: ') + T.dinero(i.precio) + '</p>' +
      '<button type="button" class="link-quitar" data-acc="quitar">Quitar</button></div></div>';
    a.querySelector('.mueble__color').style.setProperty('--c', i.color.hex);
    return a;
  }

  function quien() {
    var f = el('m-form').elements, c = f.cliente.value;
    return { nombre: f.nombre.value.trim(), tipo: c === 'profesional' ? 'Profesional' : c === 'particular' ? 'Particular' : '' };
  }
  function precios(items) {
    var t = K.totales(items), mod = items.some(function (i) { return i.linea === 'modulares'; });
    var h = mod
      ? '<div><span>Precio sin IVA</span><span>' + T.dinero(t.neto) + '</span></div><div><span>IVA' + (M.catalogo.iva == null ? ' <span class="pend">alícuota a confirmar</span>' : '') + '</span><span>' + T.dinero(t.iva) + '</span></div><div class="total"><span>Total con IVA</span><span>' + T.dinero(t.total) + '</span></div>'
      : '<div class="total"><span>Total</span><span>' + T.dinero(t.neto) + '</span></div>';
    el('m-precios').innerHTML = h + '<div class="moneda">Moneda: pesos argentinos <span class="pend">a confirmar</span></div>';
  }
  function enlaces(items) {
    var txt = T.pedido(items, quien());
    el('m-wa').href = M.contacto.wa(txt);
    el('m-mail').href = M.contacto.mailto('Consulta de pedido · Mis muebles', txt);
  }
  function errores() {
    var q = quien(), l = [];
    if (!q.nombre) l.push('Escribí tu nombre.');
    if (!q.tipo) l.push('Elegí si sos particular o profesional.');
    return l;
  }
  function pintarErrores() {
    var q = quien(), l = errores();
    el('e-m-nombre').textContent = intento && !q.nombre ? 'Escribí tu nombre.' : '';
    el('e-m-cliente').textContent = intento && !q.tipo ? 'Elegí una opción.' : '';
    el('m-nombre').closest('.campo').classList.toggle('campo--error', intento && !q.nombre);
    return l;
  }

  function pintar() {
    var items = K.items();
    vacio.hidden = items.length > 0; cuerpo.hidden = items.length === 0;
    lista.textContent = '';
    [['modulares', 'Modulares y placares'], ['home', 'Massone Home']].forEach(function (g) {
      var of = items.filter(function (i) { return i.linea === g[0]; });
      if (!of.length) return;
      var s = d.createElement('section'); s.className = 'carro__grupo';
      var n = of.reduce(function (a, i) { return a + i.cantidad; }, 0);
      s.innerHTML = '<h2>' + g[1] + ' <span class="chip-n">' + n + '</span></h2>';
      of.forEach(function (i) { s.appendChild(tarjeta(i)); });
      lista.appendChild(s);
    });
    var n = K.cantidad();
    el('m-cuenta').textContent = n + (n === 1 ? ' mueble' : ' muebles');
    precios(items); enlaces(items); pintarErrores();
    if (foco) { var b = lista.querySelector('[data-id="' + foco.id + '"] [data-acc="' + foco.acc + '"]'); if (b && !b.disabled) b.focus(); foco = null; }
  }

  lista.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-acc]'); if (!b) return;
    var art = b.closest('.mueble'), id = art.getAttribute('data-id');
    var item = K.items().filter(function (i) { return i.id === id; })[0]; if (!item) return;
    var acc = b.getAttribute('data-acc');
    if (acc === 'quitar') {
      var fin = function () { K.quitar(id); };
      if (art.animate && !(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        var h = art.offsetHeight;
        art.animate([{ opacity: 1, transform: 'none', maxHeight: h + 'px' }, { opacity: 0, transform: 'translateX(40px)', maxHeight: '0px', marginBottom: '0px' }], { duration: 320, easing: 'ease-in', fill: 'forwards' }).onfinish = fin;
      } else fin();
    } else {
      foco = { id: id, acc: acc };
      K.cantidadDe(id, item.cantidad + (acc === 'mas' ? 1 : -1));
    }
  });
  el('m-form').addEventListener('input', function () { pintarErrores(); enlaces(K.items()); });
  el('m-form').addEventListener('submit', function (e) { e.preventDefault(); });
  ['m-wa', 'm-mail'].forEach(function (id) {
    el(id).addEventListener('click', function (e) {
      intento = true; var l = pintarErrores();
      if (l.length) { e.preventDefault(); el(l[0].indexOf('nombre') > -1 ? 'm-nombre' : 'm-cliente-p').focus(); el('m-estado').textContent = ''; }
      else el('m-estado').textContent = id === 'm-wa' ? 'Abrimos WhatsApp con tu pedido. Revisá el mensaje y enviálo.' : 'Abrimos tu programa de mail con el pedido armado.';
    });
  });
  var vaciar = el('m-vaciar'), tv;
  vaciar.addEventListener('click', function () {
    if (vaciar.getAttribute('data-seguro') === '1') { vaciar.removeAttribute('data-seguro'); vaciar.textContent = 'Vaciar Mis muebles'; K.vaciar(); return; }
    vaciar.setAttribute('data-seguro', '1'); vaciar.textContent = '¿Seguro? Tocá de nuevo para vaciar';
    w.clearTimeout(tv); tv = w.setTimeout(function () { vaciar.removeAttribute('data-seguro'); vaciar.textContent = 'Vaciar Mis muebles'; }, 4000);
  });

  K.alCambiar(pintar);
  pintar();
})(window, document);
