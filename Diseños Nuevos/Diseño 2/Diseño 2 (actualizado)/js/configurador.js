/* Configurador de Modulares y Massone Home: varios módulos en un mismo pedido, resumen en vivo,
   dibujo, detalles con foto y botón "Agregar a Mis muebles". Sin pagos acá: el pedido se confirma en la página de pedido. */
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
    if (img.getAttribute('src') !== src) { img.src = src; M.anim.entrar(img); }
    img.alt = t.alt + ' (foto de ejemplo)';
    el('f-muestra').style.setProperty('--c', col.hex);
    el('f-muestra-n').textContent = 'Muestra: ' + col.nombre;
    var nom = el('f-color-nombre'); if (nom) nom.innerHTML = 'Color elegido: <b>' + esc(col.nombre) + '</b> <span class="pend">muestras reales a confirmar</span>';
    medidas(m);
    var svg = M.dibujo(m, t, col), dib = el('f-dibujo');
    if (dib.getAttribute('data-svg') !== svg) { dib.innerHTML = svg; dib.setAttribute('data-svg', svg); M.anim.entrar(dib); }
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
  function corto(m) {
    var l = lineas(m).filter(function (x) { return x[0] !== 'Tipo'; })[0];
    return (l ? l[1] + ' · ' : '') + color(m.color).nombre;
  }
  var anterior = {};
  function resumen() {
    var cont = el('f-res-mods'); cont.textContent = '';
    estado.modulos.forEach(function (m, i) {
      var e = errores(m), act = i === estado.activo;
      var fila = d.createElement('div'); fila.className = 'res-fila' + (act ? ' activa' : '');
      var b = d.createElement('button'); b.type = 'button'; b.className = 'res-fila__b';
      b.setAttribute('aria-pressed', String(act)); b.setAttribute('aria-label', 'Editar módulo ' + (i + 1));
      b.innerHTML = '<span class="res-fila__n">' + (i + 1) + '</span><span class="res-fila__t"><strong>' + esc(C.tipos[m.tipo].nombre) + '</strong><small>' + esc(corto(m)) + '</small></span><span class="res-fila__p">' + precioTxt(C.precio(m)) + '</span>';
      b.addEventListener('click', function () { estado.activo = i; render(); });
      fila.appendChild(b);
      if (act) {
        var dl = d.createElement('dl'); dl.className = 'res-dl';
        lineas(m).forEach(function (l) {
          var dt = d.createElement('dt'), dd = d.createElement('dd'), k = i + '|' + l[0];
          dt.textContent = l[0]; dd.textContent = l[1]; dl.appendChild(dt); dl.appendChild(dd);
          if (anterior[k] !== undefined && anterior[k] !== l[1]) M.anim.destello(dd);
          anterior[k] = l[1];
        });
        fila.appendChild(dl);
        if (m.detalle.trim()) { var p = d.createElement('p'); p.className = 'ayuda'; p.textContent = 'Detalles: ' + m.detalle.trim().slice(0, 70) + (m.detalle.trim().length > 70 ? '…' : ''); fila.appendChild(p); }
      }
      if (Object.keys(e).length) { var mal = d.createElement('p'); mal.className = 'mal'; mal.textContent = 'Falta completar este módulo.'; fila.appendChild(mal); }
      cont.appendChild(fila);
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
    el('f-res-n').textContent = n + (n === 1 ? ' módulo cargado' : ' módulos cargados');
  }

  /* ---------- Mis muebles ---------- */
  function itemDe(m) {
    var t = C.tipos[m.tipo], col = color(m.color);
    return { linea: linea, tipo: m.tipo, nombre: t.nombre, foto: 'img/' + t.foto + '.jpg', alt: t.alt, color: { nombre: col.nombre, hex: col.hex },
      lineas: lineas(m).filter(function (l) { return l[0] !== 'Tipo'; }), detalle: m.detalle.trim(), cantidad: 1, precio: C.precio(m) };
  }
  function erroresPedido() {
    var l = [];
    estado.modulos.forEach(function (m, i) { var e = errores(m); Object.keys(e).forEach(function (k) { l.push({ modulo: i, msg: 'Módulo ' + (i + 1) + ': ' + e[k] }); }); });
    return l;
  }
  function pintarErroresPedido() {
    var l = erroresPedido(), caja = el('p-errores');
    if (estado.intento && l.length) {
      caja.hidden = false; caja.innerHTML = '<strong>Para agregarlo falta:</strong><ul>' + l.map(function (x) { return '<li>' + esc(x.msg) + '</li>'; }).join('') + '</ul>';
    } else { caja.hidden = true; caja.textContent = ''; }
    return l;
  }
  var tToast;
  function aviso(n) {
    var t = el('f-toast');
    t.innerHTML = '<span>' + (n === 1 ? 'Agregaste 1 mueble' : 'Agregaste ' + n + ' muebles') + ' a Mis muebles.</span> <a href="mis-muebles.html">Ver mis muebles</a>';
    t.classList.add('visible');
    w.clearTimeout(tToast); tToast = w.setTimeout(function () { t.classList.remove('visible'); }, 6000);
  }
  function alAgregar() {
    estado.intento = true;
    var l = pintarErroresPedido();
    if (l.length) {
      estado.activo = l[0].modulo; render(); el('p-errores').focus();
      return;
    }
    var items = estado.modulos.map(itemDe);
    M.anim.volar(el('f-foto'), d.querySelector('[data-carrito-link]'));
    M.carrito.agregar(items);
    aviso(items.length);
    estado.modulos = [nuevo(mod().tipo)]; estado.activo = 0; estado.intento = false; anterior = {};
    render();
  }

  /* ---------- ciclo ---------- */
  function render() {
    pintarTabs(); sincronizar();
    vista(); detalles(); resumen(); pintarErroresPedido();
  }

  /* ---------- eventos ---------- */
  raiz.addEventListener('input', function (e) {
    var m = mod(); if (e.target.name) m.tocado[key(e.target.name)] = m.tocado[key(e.target.name)] || e.target.type === 'radio' || e.target.tagName === 'SELECT';
    leer(); sincronizar(); vista(); detalles(); resumen(); pintarTabs(); pintarErroresPedido();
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
  el('f-agregar').addEventListener('click', alAgregar);
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  w.addEventListener('resize', function () { resumen(); });

  /* ---------- inicio ---------- */
  pintarTipo(); pintarColores();
  var pedido = new URLSearchParams(w.location.search).get('tipo');
  estado.modulos.push(nuevo(tipoValido(pedido) ? pedido : primerTipo()));
  d.documentElement.classList.add('conf-listo');
  render(true);
})(window, document);