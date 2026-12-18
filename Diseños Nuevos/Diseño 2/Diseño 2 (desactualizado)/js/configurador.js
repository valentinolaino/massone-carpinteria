/* Configurador de Modulares y Massone Home: varios módulos en un mismo pedido, resumen en vivo,
   dibujo, detalles con foto y enlaces de WhatsApp / mail. Sin pagos: el pedido se envía como mensaje. */
(function (w, d) {
  'use strict';
  var M = w.Massone, C = M.catalogo;
  var raiz = d.querySelector('[data-configurador]');
  if (!raiz) return;
  var linea = raiz.getAttribute('data-linea');
  var L = C.lineas[linea];
  var grupos = C.grupos[linea];
  var form = d.getElementById('f-form');
  var el = function (id) { return d.getElementById(id); };

  var estado = { modulos: [], activo: 0, intento: false };
  var CTL = ['alto', 'anchoLibre', 'prof', 'anchoCurvo', 'profCurvo', 'radio', 'lado', 'forma', 'frente', 'interno', 'manija', 'terminacion', 'color', 'detalle'];
  var KEY = { anchoCurvo: 'anchoLibre', profCurvo: 'prof' };
  function key(n) { return KEY[n] || n; }
  var MAL = { puertas: 'Puertas', cajones: 'Cajones', vista: 'Vista', oculta: 'Oculta (push)', gola: 'Gola', recta: 'Recta', curva: 'Curva' };

  function primerTipo() { return grupos[0].tipos[0]; }
  function tipoValido(t) { return grupos.some(function (g) { return g.tipos.indexOf(t) > -1; }); }
  function color(id) { return C.colores.filter(function (c) { return c.id === id; })[0] || C.colores[0]; }

  function nuevo(tipo, base) {
    var t = C.tipos[tipo];
    return {
      tipo: tipo, ancho: base ? base.ancho : 90, anchoLibre: '', alto: '', prof: '', radio: '20', lado: 'izquierdo', forma: 'curvo',
      frente: t.frente, interno: 'no', manija: base ? base.manija : 'vista', terminacion: 'recta',
      color: base ? base.color : C.colores[0].id, detalle: '', tocado: {}
    };
  }
  function mod() { return estado.modulos[estado.activo]; }
  function tiene(m, campo) { return C.tipos[m.tipo].campos.indexOf(campo) > -1; }
  function num(v) { var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) && x > 0 ? x : null; }
  function palabras(s) { s = s.trim(); return s ? s.split(/\s+/).length : 0; }
  function dinero(v) { return new Intl.NumberFormat('es-AR', { style: 'currency', currency: C.moneda.codigo, maximumFractionDigits: 0 }).format(v); }
  function precioTxt(v) { return v == null ? C.pend : dinero(v); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- validación ---------- */
  function errores(m) {
    var e = {};
    if (tiene(m, 'dims')) {
      if (!num(m.alto)) e.alto = 'Cargá el alto en cm.';
      if (!num(m.anchoLibre)) e.anchoLibre = 'Cargá el ancho en cm.';
      if (!num(m.prof)) e.prof = 'Cargá la profundidad en cm.';
    }
    if (tiene(m, 'curvo')) {
      if (!num(m.anchoLibre)) e.anchoLibre = 'Cargá el ancho en cm.';
      if (!num(m.prof)) e.prof = 'Cargá la profundidad en cm.';
      if (m.forma === 'curvo' && !(num(m.radio) >= C.radioMin)) e.radio = 'El radio mínimo es de ' + C.radioMin + ' cm.';
    }
    if (tiene(m, 'obligaDetalle') && !m.detalle.trim()) e.detalle = 'Contanos qué mueble buscás.';
    if (palabras(m.detalle) > C.palabrasMax) e.detalle = 'Máximo ' + C.palabrasMax + ' palabras (llevás ' + palabras(m.detalle) + ').';
    return e;
  }
  function visible(m, campo, e) { return e[campo] && (estado.intento || m.tocado[campo]); }

  /* ---------- texto del módulo ---------- */
  function lineas(m) {
    var t = C.tipos[m.tipo], r = [['Tipo', t.nombre]];
    if (tiene(m, 'ancho')) r.push(['Ancho', m.ancho + ' cm']);
    if (tiene(m, 'dims')) r.push(['Alto × ancho × prof.', (num(m.alto) || '?') + ' × ' + (num(m.anchoLibre) || '?') + ' × ' + (num(m.prof) || '?') + ' cm']);
    if (tiene(m, 'curvo')) {
      r.push(['Forma', { curvo: 'Módulo curvo', semicirculo: 'Semicírculo', isla: 'Isla' }[m.forma]]);
      r.push(['Ancho × prof.', (num(m.anchoLibre) || '?') + ' × ' + (num(m.prof) || '?') + ' cm']);
      if (m.forma === 'curvo') { r.push(['Radio', (num(m.radio) || '?') + ' cm']); r.push(['Lado', m.lado === 'izquierdo' ? 'Izquierdo' : 'Derecho']); }
    }
    if (tiene(m, 'frente')) r.push(['Frente', MAL[m.frente]]);
    if (tiene(m, 'interno') && m.frente === 'puertas') r.push(['Cajón interno', m.interno === 'si' ? 'Sí' : 'No']);
    if (tiene(m, 'manija')) r.push(['Manija', MAL[m.manija]]);
    if (tiene(m, 'terminacion')) r.push(['Terminación', MAL[m.terminacion]]);
    r.push(['Color', color(m.color).nombre]);
    return r;
  }

  /* ---------- reglas entre opciones ---------- */
  function aplicarReglas(m) {
    if (m.frente === 'cajones') m.interno = 'no';
    if (tiene(m, 'terminacion') && m.terminacion === 'curva' && !color(m.color).curva) {
      m.color = C.colores.filter(function (c) { return c.curva; })[0].id;
    }
  }

  /* ---------- lectura del formulario ---------- */
  function grupoVisible(n) {
    var c = form.elements[n]; if (c && !c.tagName) c = c[0];
    var g = c && c.closest('[data-campo]');
    return !g || !g.hidden;
  }
  function leer() {
    var m = mod(), f = form.elements, anterior = m.tipo;
    if (f.tipo.value !== anterior) {
      estado.modulos[estado.activo] = m = nuevo(f.tipo.value, m);
    } else {
      m.ancho = parseInt(f.ancho.value, 10) || m.ancho;
      CTL.forEach(function (n) { if (f[n] && grupoVisible(n)) m[key(n)] = f[n].value; });
    }
    aplicarReglas(m);
  }

  /* ---------- pintado ---------- */
  function pintarTipo() {
    var s = form.elements.tipo;
    s.textContent = '';
    grupos.forEach(function (g) {
      var og = d.createElement('optgroup'); og.label = g.label;
      g.tipos.forEach(function (id) { var o = d.createElement('option'); o.value = id; o.textContent = C.tipos[id].nombre; og.appendChild(o); });
      s.appendChild(og);
    });
  }
  function pintarColores() {
    var c = el('f-colores'); c.textContent = '';
    C.colores.forEach(function (col) {
      var lb = d.createElement('label'), i = d.createElement('input'), sp = d.createElement('span');
      i.type = 'radio'; i.name = 'color'; i.value = col.id; i.setAttribute('aria-label', col.nombre);
      sp.style.setProperty('--c', col.hex); sp.title = col.nombre;
      lb.appendChild(i); lb.appendChild(sp); c.appendChild(lb);
    });
  }
  function pintarTabs() {
    var t = el('f-tabs'); t.textContent = '';
    estado.modulos.forEach(function (m, i) {
      var b = d.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + i;
      b.setAttribute('aria-selected', String(i === estado.activo)); b.setAttribute('aria-controls', 'f-form');
      b.tabIndex = i === estado.activo ? 0 : -1;
      b.textContent = 'Módulo ' + (i + 1);
      if (estado.intento && Object.keys(errores(m)).length) { b.textContent += ' (falta completar)'; }
      b.addEventListener('click', function () { estado.activo = i; render(true); });
      t.appendChild(b);
    });
    if (estado.modulos.length < C.maxModulos) {
      var mas = d.createElement('button'); mas.type = 'button'; mas.className = 'mas'; mas.textContent = '+ Agregar módulo';
      mas.addEventListener('click', function () { estado.modulos.push(nuevo(primerTipo(), mod())); estado.activo = estado.modulos.length - 1; render(true); el('f-form').focus(); });
      t.appendChild(mas);
    }
    el('f-form').setAttribute('aria-labelledby', 'tab-' + estado.activo);
  }

  function sincronizar() {
    var m = mod(), f = form.elements, t = C.tipos[m.tipo];
    el('f-titulo').textContent = 'Módulo ' + (estado.activo + 1);
    el('f-quitar').hidden = estado.modulos.length < 2;
    f.tipo.value = m.tipo;
    f.ancho.value = String(m.ancho);
    CTL.forEach(function (n) { if (n !== 'detalle' && f[n] && f[n].value !== String(m[key(n)])) f[n].value = m[key(n)]; });
    if (f.detalle.value !== m.detalle) f.detalle.value = m.detalle;
    d.querySelectorAll('[data-campo]').forEach(function (c) { c.hidden = t.campos.indexOf(c.getAttribute('data-campo')) < 0; });
    f.interno.disabled = m.frente === 'cajones';
    el('ay-interno').textContent = m.frente === 'cajones' ? 'Ya lleva cajones.' : '';
    var curva = m.terminacion === 'curva';
    Array.prototype.forEach.call(f.color, function (i) { i.disabled = curva && !color(i.value).curva; });
    el('ay-color').textContent = curva && tiene(m, 'terminacion') ? 'Con terminación curva hay colores no disponibles [dato a confirmar].' : '';
    el('sub-radio').hidden = m.forma !== 'curvo';
    el('sub-lado').hidden = m.forma !== 'curvo';
    var e = errores(m);
    ['alto', 'anchoLibre', 'prof', 'anchoCurvo', 'profCurvo', 'radio', 'detalle'].forEach(function (n) {
      var k = key(n), s = el('e-' + n); if (!s) return;
      var v = visible(m, k, e); s.textContent = v ? e[k] : '';
      var campo = f[n] && f[n].closest('.campo'); if (campo) campo.classList.toggle('campo--error', !!v);
      if (f[n]) f[n].setAttribute('aria-invalid', v ? 'true' : 'false');
    });
    var pal = palabras(m.detalle), cont = el('c-contador');
    cont.textContent = pal + ' / ' + C.palabrasMax + ' palabras';
    cont.classList.toggle('excede', pal > C.palabrasMax);
    el('f-obliga').hidden = !tiene(m, 'obligaDetalle');
  }

  function medidas(m) {
    var A = '—', B = '—', P = '—', u = '<small>cm</small>', sin = ' class="vacio"';
    var alto = '<dd' + sin + '>—<small>dato a confirmar</small></dd>', ancho, prof;
    if (tiene(m, 'ancho')) { ancho = '<dd>' + m.ancho + u + '</dd>'; prof = '<dd' + sin + '>—<small>dato a confirmar</small></dd>'; }
    else if (tiene(m, 'dims')) {
      alto = num(m.alto) ? '<dd>' + num(m.alto) + u + '</dd>' : '<dd' + sin + '>—</dd>';
      ancho = num(m.anchoLibre) ? '<dd>' + num(m.anchoLibre) + u + '</dd>' : '<dd' + sin + '>—</dd>';
      prof = num(m.prof) ? '<dd>' + num(m.prof) + u + '</dd>' : '<dd' + sin + '>—</dd>';
    } else if (tiene(m, 'curvo')) {
      ancho = num(m.anchoLibre) ? '<dd>' + num(m.anchoLibre) + u + '</dd>' : '<dd' + sin + '>—</dd>';
      prof = num(m.prof) ? '<dd>' + num(m.prof) + u + '</dd>' : '<dd' + sin + '>—</dd>';
    } else { ancho = '<dd' + sin + '>—</dd>'; prof = ancho; }
    el('f-medidas').innerHTML = '<div><dt>Alto</dt>' + alto + '</div><div><dt>Ancho</dt>' + ancho + '</div><div><dt>Profundidad</dt>' + prof + '</div>';
  }

  function vista() {
    var m = mod(), t = C.tipos[m.tipo], col = color(m.color), img = el('f-foto');
    var src = 'img/' + t.foto + '.jpg';
    if (img.getAttribute('src') !== src) { img.src = src; }
    img.alt = t.alt + ' (foto de ejemplo)';
    el('f-muestra').style.setProperty('--c', col.hex);
    el('f-muestra-n').textContent = 'Muestra: ' + col.nombre;
    var nom = el('f-color-nombre'); if (nom) nom.innerHTML = 'Color elegido: <b>' + esc(col.nombre) + '</b> <span class="pend">muestras reales a confirmar</span>';
    medidas(m);
    el('f-dibujo').innerHTML = M.dibujo(m, t, col);
  }

  function detalles() {
    var m = mod(), ids = [];
    function add(i) { if (ids.indexOf(i) < 0) ids.push(i); }
    if (tiene(m, 'frente')) {
      if (m.frente === 'cajones' || m.interno === 'si') add('corredera');
      add('cierre');
    }
    if (tiene(m, 'manija')) add(m.manija);
    if (tiene(m, 'terminacion') && m.terminacion === 'curva') add('curva');
    var ul = el('f-detalles'); ul.textContent = '';
    ids.forEach(function (id) {
      var x = C.detalles[id], li = d.createElement('li'); li.className = 'detalle';
      li.innerHTML = '<img src="img/' + x.foto + '.jpg" alt="' + esc(x.alt) + ' (foto de ejemplo)" width="700" height="440" loading="lazy"><div><h3>' + esc(x.titulo) + '</h3><p>' + esc(x.texto) + '</p></div>';
      ul.appendChild(li);
    });
  }

  function totales() {
    var ps = estado.modulos.map(function (m) { return C.precio(m); });
    var completo = ps.every(function (p) { return p != null; });
    var neto = completo ? ps.reduce(function (a, b) { return a + b; }, 0) : null;
    return { neto: neto, iva: neto != null && C.iva != null ? neto * C.iva : null };
  }
  function resumen() {
    var cont = el('f-res-mods'); cont.textContent = '';
    estado.modulos.forEach(function (m, i) {
      var e = errores(m), div = d.createElement('div'); div.className = 'res-mod';
      var h = '<h3><span>Módulo ' + (i + 1) + '</span><span>' + precioTxt(C.precio(m)) + '</span></h3><dl>';
      lineas(m).forEach(function (l) { h += '<dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd>'; });
      h += '</dl>';
      if (m.detalle.trim()) h += '<p class="ayuda">Detalles: ' + esc(m.detalle.trim().slice(0, 90)) + (m.detalle.trim().length > 90 ? '…' : '') + '</p>';
      if (Object.keys(e).length) h += '<p class="mal">Falta completar este módulo.</p>';
      div.innerHTML = h; cont.appendChild(div);
    });
    var t = totales(), p = el('f-precios');
    var mon = '<div class="moneda">Moneda: pesos argentinos <span class="pend">a confirmar (pesos o dólares)</span></div>';
    if (L.iva) {
      p.innerHTML = '<div><span>Precio sin IVA</span><span>' + precioTxt(t.neto) + '</span></div><div><span>IVA' + (C.iva == null ? ' <span class="pend">alícuota a confirmar</span>' : '') + '</span><span>' + precioTxt(t.iva) + '</span></div><div class="total"><span>Total con IVA</span><span>' + precioTxt(t.neto != null && t.iva != null ? t.neto + t.iva : null) + '</span></div>' + mon;
    } else {
      p.innerHTML = '<div class="total"><span>Precio</span><span>' + precioTxt(t.neto) + '</span></div>' + mon;
    }
    var n = estado.modulos.length;
    el('f-barra-n').textContent = n + (n === 1 ? ' módulo' : ' módulos');
    el('f-res-n').textContent = n + (n === 1 ? ' módulo en el pedido' : ' módulos en el pedido');
  }

  /* ---------- mensaje y enlaces ---------- */
  function quien() {
    var c = form.elements.cliente.value;
    return { nombre: form.elements.nombre.value.trim(), tipo: c === 'profesional' ? 'Profesional' : (c === 'particular' ? 'Particular' : '') };
  }
  function mensaje() {
    var q = quien(), t = totales(), s = [];
    s.push('Hola, soy ' + (q.nombre || '[nombre]') + (q.tipo ? ' (' + q.tipo + ')' : '') + '.');
    s.push('Quiero consultar por este pedido de ' + L.nombre + ':', '');
    estado.modulos.forEach(function (m, i) {
      s.push('Módulo ' + (i + 1));
      lineas(m).forEach(function (l) { s.push('- ' + l[0] + ': ' + l[1]); });
      if (m.detalle.trim()) s.push('- Detalles: ' + m.detalle.trim());
      s.push('- Precio' + (L.iva ? ' sin IVA' : '') + ': ' + precioTxt(C.precio(m)), '');
    });
    if (L.iva) s.push('Precio sin IVA: ' + precioTxt(t.neto), 'IVA: ' + precioTxt(t.iva), 'Total con IVA: ' + precioTxt(t.neto != null && t.iva != null ? t.neto + t.iva : null));
    else s.push('Precio total: ' + precioTxt(t.neto));
    s.push('', 'Gracias.');
    return s.join('\n');
  }
  function enlaces() {
    var txt = mensaje();
    el('p-wa').href = M.contacto.wa(txt);
    el('p-mail').href = M.contacto.mailto(L.asunto, txt);
  }
  function erroresPedido() {
    var l = [], q = quien();
    if (!q.nombre) l.push({ campo: 'nombre', msg: 'Escribí tu nombre.' });
    if (!q.tipo) l.push({ campo: 'cliente', msg: 'Elegí si sos particular o profesional.' });
    estado.modulos.forEach(function (m, i) { var e = errores(m); Object.keys(e).forEach(function (k) { l.push({ campo: 'mod' + i, modulo: i, msg: 'Módulo ' + (i + 1) + ': ' + e[k] }); }); });
    return l;
  }
  function pintarErroresPedido() {
    var l = erroresPedido(), caja = el('p-errores'), q = quien();
    el('e-nombre').textContent = estado.intento && !q.nombre ? 'Escribí tu nombre.' : '';
    el('e-cliente').textContent = estado.intento && !q.tipo ? 'Elegí una opción.' : '';
    form.elements.nombre.closest('.campo').classList.toggle('campo--error', estado.intento && !q.nombre);
    if (estado.intento && l.length) {
      caja.hidden = false; caja.innerHTML = '<strong>Para enviar el pedido falta:</strong><ul>' + l.map(function (x) { return '<li>' + esc(x.msg) + '</li>'; }).join('') + '</ul>';
    } else { caja.hidden = true; caja.textContent = ''; }
    return l;
  }
  function alEnviar(e, medio) {
    estado.intento = true;
    var l = pintarErroresPedido();
    render(false);
    if (l.length) {
      e.preventDefault();
      var pri = l.filter(function (x) { return x.modulo != null; })[0];
      if (pri && l[0].modulo != null) { estado.activo = pri.modulo; render(true); }
      el('p-errores').focus();
      el('p-estado').textContent = '';
      return;
    }
    el('p-estado').textContent = medio === 'wa' ? 'Abrimos WhatsApp con tu pedido. Revisá el mensaje y enviálo.' : 'Abrimos tu programa de mail con el pedido armado. Revisalo y enviálo.';
  }

  /* ---------- ciclo ---------- */
  function render() {
    pintarTabs(); sincronizar();
    vista(); detalles(); resumen(); pintarErroresPedido(); enlaces();
  }

  /* ---------- eventos ---------- */
  raiz.addEventListener('input', function (e) {
    if (e.target.name === 'nombre' || e.target.name === 'cliente') { pintarErroresPedido(); enlaces(); return; }
    var m = mod(); if (e.target.name) m.tocado[key(e.target.name)] = m.tocado[key(e.target.name)] || e.target.type === 'radio' || e.target.tagName === 'SELECT';
    leer(); sincronizar(); vista(); detalles(); resumen(); pintarTabs(); pintarErroresPedido(); enlaces();
  });
  raiz.addEventListener('focusout', function (e) {
    var n = e.target.name; if (!n || n === 'nombre') return;
    mod().tocado[key(n)] = true; sincronizar();
  });
  el('f-tabs').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var tabs = Array.prototype.slice.call(el('f-tabs').querySelectorAll('[role=tab]')), i = tabs.indexOf(d.activeElement);
    if (i < 0) return;
    var j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[j].click(); el('f-tabs').querySelectorAll('[role=tab]')[j].focus();
  });
  el('f-quitar').addEventListener('click', function () {
    estado.modulos.splice(estado.activo, 1); estado.activo = Math.max(0, estado.activo - 1); render(true); el('f-tabs').querySelector('[aria-selected=true]').focus();
  });
  el('p-wa').addEventListener('click', function (e) { alEnviar(e, 'wa'); });
  el('p-mail').addEventListener('click', function (e) { alEnviar(e, 'mail'); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  /* ---------- inicio ---------- */
  pintarTipo(); pintarColores();
  var pedido = new URLSearchParams(w.location.search).get('tipo');
  estado.modulos.push(nuevo(tipoValido(pedido) ? pedido : primerTipo()));
  d.documentElement.classList.add('conf-listo');
  render(true);
})(window, document);
