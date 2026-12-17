/* Página de pedido: 4 pasos (resumen, datos, envío, listo). El sitio NO cobra: el pedido se envía
   a Massone por WhatsApp o mail y ahí se coordinan el pago y la entrega. Prototipo: no se envía nada. */
(function (w, d) {
  'use strict';
  var M = w.Massone, K = M.carrito, T = M.texto, C = M.catalogo;
  var cuerpo = d.getElementById('pedido-cuerpo');
  if (!cuerpo) return;
  var el = function (id) { return d.getElementById(id); };
  var KEY = 'massone.pedido', PEND = '<span class="pend">[dato a confirmar]</span>';
  var quieto = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mem = null;

  var NOM = ['Resumen', 'Tus datos', 'Enviar', 'Listo'], FIN = 4;
  var MEDIOS = { wa: 'WhatsApp', mail: 'mail' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function leer() {
    try { var v = JSON.parse(w.localStorage.getItem(KEY)); if (v) return v; } catch (e) { if (mem) return mem; }
    return mem || { paso: 1, datos: {}, medio: '', numero: '', items: [] };
  }
  function guardar() { mem = S; try { w.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* queda en memoria */ } }
  var S = leer();

  function itemsActuales() { return S.paso === FIN ? S.items : K.items(); }

  /* ---------- navegación entre pasos ---------- */
  function ir(n, foco) { S.paso = n; guardar(); mostrar(foco !== false); }
  function mostrar(enfocar) {
    var hay = S.paso === FIN || K.items().length > 0;
    el('pedido-vacio').hidden = hay; cuerpo.hidden = !hay;
    if (!hay) return;
    for (var i = 1; i <= FIN; i++) el('paso-' + i).hidden = i !== S.paso;
    pintarPasos();
    if (S.paso === 1) pintarResumen();
    if (S.paso === 2) cargarDatos();
    if (S.paso === 3) pintarEnvio();
    if (S.paso === 4) pintarListo();
    if (enfocar) { var h = el('paso-' + S.paso).querySelector('h2'); h.focus(); h.scrollIntoView({ block: 'center', behavior: 'auto' }); }
    if (M.anim) M.anim.entrar(el('paso-' + S.paso));
  }
  function pintarPasos() {
    var ol = el('pasos'); ol.textContent = '';
    NOM.forEach(function (n, i) {
      var k = i + 1, li = d.createElement('li');
      li.className = k < S.paso ? 'hecho' : k === S.paso ? 'actual' : '';
      if (k === S.paso) li.setAttribute('aria-current', 'step');
      var inner = '<span class="pasos__n">' + (k < S.paso ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.500l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>' : k) + '</span><span class="pasos__t">' + n + '</span>';
      if (k < S.paso && S.paso < FIN) { var b = d.createElement('button'); b.type = 'button'; b.innerHTML = inner; b.setAttribute('aria-label', 'Volver al paso ' + k + ': ' + n); b.addEventListener('click', function () { ir(k); }); li.appendChild(b); }
      else li.innerHTML = '<span class="pasos__in">' + inner + '</span>';
      ol.appendChild(li);
    });
    ol.style.setProperty('--n', String(NOM.length));
    ol.style.setProperty('--paso', String((S.paso - 1) / (NOM.length - 1)));
  }

  /* ---------- paso 1: resumen ---------- */
  function resumenHTML(items) {
    return items.map(function (i) {
      return '<li class="ped-item"><img src="' + esc(i.foto) + '" alt="" width="72" height="54" loading="lazy"><div><strong>' + esc(i.nombre) + '</strong> <span class="chip-n">x' + i.cantidad + '</span><small>' +
        esc(i.lineas.map(function (l) { return l[1]; }).join(' · ')) + '</small></div><span class="ped-item__p">' + T.dinero(i.precio) + '</span></li>';
    }).join('');
  }
  function totalesHTML(items) {
    var t = K.totales(items), mod = items.some(function (i) { return i.linea === 'modulares'; });
    return (mod ? '<div><span>Precio sin IVA</span><span>' + T.dinero(t.neto) + '</span></div><div><span>IVA</span><span>' + T.dinero(t.iva) + '</span></div><div class="total"><span>Total con IVA</span><span>' + T.dinero(t.total) + '</span></div>'
      : '<div class="total"><span>Total</span><span>' + T.dinero(t.neto) + '</span></div>');
  }
  function pintarResumen() {
    var it = K.items();
    el('p1-lista').innerHTML = resumenHTML(it); el('p1-precios').innerHTML = totalesHTML(it);
  }

  /* ---------- paso 2: datos ---------- */
  var F = ['nombre', 'apellido', 'mail', 'whatsapp', 'direccion'];
  function cargarDatos() {
    var f = el('form-datos').elements, D = S.datos;
    F.forEach(function (n) { if (D[n] != null) f[n].value = D[n]; });
    if (D.cliente) f.cliente.value = D.cliente; if (D.entrega) f.entrega.value = D.entrega;
    dirVisible();
  }
  function dirVisible() { var f = el('form-datos').elements; el('campo-direccion').hidden = f.entrega.value !== 'envio'; }
  function leerDatos() {
    var f = el('form-datos').elements, D = {};
    F.forEach(function (n) { D[n] = f[n].value.trim(); }); D.cliente = f.cliente.value; D.entrega = f.entrega.value;
    return D;
  }
  function errorDato(n, D) {
    if (n === 'nombre' && !D.nombre) return 'Escribí tu nombre.';
    if (n === 'apellido' && !D.apellido) return 'Escribí tu apellido.';
    if (n === 'mail' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(D.mail)) return 'Revisá el mail (ejemplo: nombre@correo.com).';
    if (n === 'whatsapp' && D.whatsapp.replace(/\D/g, '').length < 8) return 'Escribí el número completo, con código de área.';
    if (n === 'cliente' && !D.cliente) return 'Elegí una opción.';
    if (n === 'entrega' && !D.entrega) return 'Elegí cómo recibís tu pedido.';
    if (n === 'direccion' && D.entrega === 'envio' && !D.direccion) return 'Escribí la dirección de entrega.';
    return '';
  }
  function validarDatos(todos) {
    var D = leerDatos(), primero = null, lista = [];
    F.concat(['cliente', 'entrega']).forEach(function (n) {
      var m = errorDato(n, D), s = el('e-d-' + n); if (!s) return;
      if (todos || s.textContent) s.textContent = m;
      var c = s.closest('.campo'); if (c) c.classList.toggle('campo--error', !!s.textContent);
      if (m) { lista.push(m); if (!primero) primero = n; }
    });
    return { D: D, primero: primero, lista: lista };
  }
  el('form-datos').addEventListener('input', function (e) { if (e.target.name === 'entrega') dirVisible(); validarDatos(false); });
  el('form-datos').addEventListener('submit', function (e) {
    e.preventDefault();
    var r = validarDatos(true);
    var caja = el('p2-errores');
    if (r.lista.length) {
      caja.hidden = false; caja.innerHTML = '<strong>Revisá estos datos:</strong><ul>' + r.lista.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; caja.focus();
      return;
    }
    caja.hidden = true; S.datos = r.D;
    ir(3);
  });

  /* ---------- paso 3: enviar a Massone ---------- */
  function numero() { if (!S.numero) S.numero = 'MM-' + Date.now().toString(36).slice(-5).toUpperCase(); return S.numero; }
  function quien() { return { nombre: S.datos.nombre + ' ' + S.datos.apellido, tipo: S.datos.cliente === 'profesional' ? 'Profesional' : 'Particular' }; }
  function textoPedido(items) {
    var D = S.datos;
    return T.pedido(items, quien(), ['', 'Pedido N° ' + numero(),
      'Entrega: ' + (D.entrega === 'envio' ? 'envío a ' + D.direccion : 'retiro por el taller'),
      'Contacto: ' + D.mail + ' · ' + D.whatsapp, '',
      'El pago y la entrega los coordinamos por acá.']);
  }
  function pintarEnvio() {
    var txt = textoPedido(K.items());
    el('p3-texto').textContent = txt;
    el('p3-wa').href = M.contacto.wa(txt);
    el('p3-mail').href = M.contacto.mailto('Pedido N° ' + numero(), txt);
    el('p3-listo').hidden = !S.medio; el('p3-estado').textContent = '';
  }
  function envioHecho(medio) {
    S.medio = medio; guardar();
    el('p3-estado').textContent = 'Se abrió ' + (medio === 'wa' ? 'WhatsApp' : 'tu mail') + ' con el pedido. Mandalo desde ahí.';
    el('p3-listo').hidden = false;
  }
  el('p3-wa').addEventListener('click', function () { envioHecho('wa'); });
  el('p3-mail').addEventListener('click', function () { envioHecho('mail'); });
  el('p3-confirmar').addEventListener('click', function () {
    S.items = K.items(); S.confirmado = Date.now(); K.vaciar(); ir(4);
  });

  /* ---------- paso 4: listo ---------- */
  function pintarListo() {
    var D = S.datos;
    el('p4-numero').textContent = S.numero;
    el('p4-medio').textContent = MEDIOS[S.medio] || 'WhatsApp o mail';
    el('p4-resumen').innerHTML = resumenHTML(S.items); el('p4-precios').innerHTML = totalesHTML(S.items);
    el('p4-datos').innerHTML = '<dt>Nombre</dt><dd>' + esc(D.nombre + ' ' + D.apellido) + '</dd><dt>Contacto</dt><dd>' + esc(D.mail) + ' · ' + esc(D.whatsapp) + '</dd><dt>Entrega</dt><dd>' + (D.entrega === 'envio' ? 'Envío a ' + esc(D.direccion) : 'Retiro por el taller') + ' <span class="pend">costos y zonas a confirmar</span></dd>';
    el('p4-wa').href = M.contacto.wa(textoPedido(S.items));
  }
  el('p4-nuevo').addEventListener('click', function () {
    S = { paso: 1, datos: S.datos, medio: '', numero: '', items: [] }; guardar();
    w.location.href = 'index.html';
  });

  /* ---------- botones simples ---------- */
  d.querySelectorAll('[data-ir]').forEach(function (b) { b.addEventListener('click', function () { ir(parseInt(b.getAttribute('data-ir'), 10)); }); });
  K.alCambiar(function () { if (S.paso < FIN) { var hay = K.items().length > 0; el('pedido-vacio').hidden = hay; cuerpo.hidden = !hay; if (hay && S.paso === 1) pintarResumen(); } });

  if (S.paso === FIN && (!(S.items && S.items.length) || K.items().length)) { S = { paso: 1, datos: S.datos || {}, medio: '', numero: '', items: [] }; guardar(); }
  if (S.paso < FIN && S.paso > 1 && !K.items().length) S.paso = 1;
  mostrar(false);
})(window, document);
