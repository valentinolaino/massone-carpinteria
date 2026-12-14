/* Formularios de cotización (Edificios, Empresarial, Personalizada): validación con mensajes propios,
   estados reales (error, enviando, enviado) y botones de WhatsApp / mail con el pedido completo.
   El envío se SIMULA: no hay servidor. Con ?simular=error en la dirección se muestra el estado de falla. */
(function (w, d) {
  'use strict';
  var M = w.Massone;
  var form = d.querySelector('form[data-cotizacion]');
  if (!form) return;
  var linea = form.getAttribute('data-linea');
  var LIN = { edificios: 'Massone Edificios', empresarial: 'Empresarial', personalizada: 'Cotización personalizada' }[linea];
  var el = function (id) { return d.getElementById(id); };
  var f = form.elements;
  var CAMPOS = ['nombre', 'apellido', 'empresa', 'mail', 'whatsapp', 'tipo', 'descripcion', 'planos'];
  var intento = false;

  function val(n) { return f[n] ? f[n].value.trim() : ''; }
  function chequear(n) {
    var campo = f[n]; if (!campo) return '';
    var v = val(n), req = campo.hasAttribute('data-req');
    if (n === 'planos') return campo.files.length ? '' : 'Adjuntá al menos un plano en PDF.';
    if (!v) return req ? campo.getAttribute('data-msg') || 'Completá este dato.' : '';
    if (n === 'mail' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Revisá el mail: parece incompleto (ejemplo: nombre@empresa.com).';
    if (n === 'whatsapp' && v.replace(/\D/g, '').length < 8) return 'Escribí el número completo, con código de área.';
    if (n === 'descripcion' && v.length < 15) return 'Contanos un poco más (al menos una frase).';
    return '';
  }
  function pintarError(n, msg) {
    var s = el('e-' + n), c = f[n]; if (!s) return;
    s.textContent = msg;
    var campo = (c.closest ? c.closest('.campo') : null); if (campo) campo.classList.toggle('campo--error', !!msg);
    c.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function validar() {
    var lista = [];
    CAMPOS.forEach(function (n) { if (!f[n]) return; var m = chequear(n); pintarError(n, m); if (m) lista.push({ n: n, m: m }); });
    var caja = el('c-errores');
    if (lista.length) {
      caja.hidden = false;
      caja.innerHTML = '<strong>Revisá estos datos antes de enviar:</strong><ul>' + lista.map(function (x) { return '<li><a href="#' + (x.n === 'planos' ? 'c-planos-zona' : 'c-' + x.n) + '">' + x.m + '</a></li>'; }).join('') + '</ul>';
    } else { caja.hidden = true; caja.textContent = ''; }
    return lista;
  }

  function texto() {
    var s = ['Hola, soy ' + val('nombre') + ' ' + val('apellido') + (val('empresa') ? ' (' + val('empresa') + ')' : '') + '.'];
    s.push('Quiero realizar una cotización: ' + LIN + (f.tipo && val('tipo') ? ' · ' + f.tipo.options[f.tipo.selectedIndex].text : '') + '.');
    if (val('descripcion')) s.push('', val('descripcion'));
    var pl = M.planos ? M.planos.nombres() : [];
    s.push('', pl.length ? 'Planos (PDF): ' + pl.join(', ') + '. Los adjunto en este chat.' : 'Los planos en PDF los adjunto en este chat.');
    if (val('mail')) s.push('Mail: ' + val('mail'));
    if (val('whatsapp')) s.push('WhatsApp: ' + val('whatsapp'));
    return s.join('\n');
  }
  function enlaces() {
    el('c-btn-wa').href = M.contacto.wa(texto());
    el('c-btn-mail').href = M.contacto.mailto('Cotización ' + LIN, texto());
  }

  function contar() {
    var t = f.descripcion, c = el('c-contador'), max = parseInt(t.getAttribute('maxlength'), 10);
    c.textContent = t.value.length + ' / ' + max + ' caracteres';
    c.classList.toggle('excede', t.value.length >= max);
  }

  form.addEventListener('input', function (e) {
    if (e.target.name === 'descripcion') contar();
    if (intento && e.target.name) pintarError(e.target.name, chequear(e.target.name));
    enlaces();
  });
  form.addEventListener('focusout', function (e) { var n = e.target.name; if (n && f[n] && n !== 'planos' && (intento || val(n))) pintarError(n, chequear(n)); });
  form.addEventListener('planos:cambio', function () { if (intento) pintarError('planos', chequear('planos')); enlaces(); });

  /* Encabezado del botón según estado */
  var btn = el('c-enviar'), est = el('c-estado');
  function enviando(si) {
    btn.disabled = si; form.setAttribute('aria-busy', String(si));
    btn.querySelector('span').textContent = si ? 'Enviando…' : 'Enviar cotización';
    est.innerHTML = si ? '<span class="girar" aria-hidden="true"></span> Enviando tu pedido…' : '';
  }
  function exito() {
    var r = el('c-enviado'), dl = r.querySelector('dl');
    dl.innerHTML = '';
    [['Nombre', val('nombre') + ' ' + val('apellido')], ['Empresa', val('empresa') || '—'], ['Mail', val('mail')], ['WhatsApp', val('whatsapp')],
      ['Planos', (M.planos.nombres().join(', ')) || '—']].forEach(function (p) {
      var dt = d.createElement('dt'), dd = d.createElement('dd'); dt.textContent = p[0]; dd.textContent = p[1]; dl.appendChild(dt); dl.appendChild(dd);
    });
    form.hidden = true; r.hidden = false;
    r.querySelector('h2').focus();
    r.scrollIntoView({ block: 'start' });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    intento = true;
    var lista = validar();
    if (lista.length) { el('c-errores').focus(); return; }
    enviando(true);
    w.setTimeout(function () {
      if (/simular=error/.test(w.location.search)) {
        enviando(false);
        est.innerHTML = '<span class="error">No pudimos enviar el formulario. Probá de nuevo o escribinos por WhatsApp.</span>';
        return;
      }
      enviando(false); exito();
    }, 1400);
  });

  /* Preselecciona la opción que vino en la dirección (?obra=medianas, ?trabajo=lockers) */
  var sel = form.querySelector('select[data-param]');
  if (sel) {
    var pedido = new URLSearchParams(w.location.search).get(sel.getAttribute('data-param'));
    if (pedido && Array.prototype.some.call(sel.options, function (o) { return o.value === pedido; })) sel.value = pedido;
  }
  contar(); enlaces();
})(window, document);
