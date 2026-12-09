/* Configurador de la ficha (Modulares y Massone Home).
   Desplegables compactos → foto, muestra de color, medidas grandes, dibujo que acompaña la medida,
   fotos de detalle y resumen «Tu elección» en vivo. Varios módulos en un mismo pedido
   (pestañas «Módulo 1, Módulo 2…»). Envía por WhatsApp o mail: sin pagos. */
(function () {
  'use strict';
  var C = window.MassoneCatalogo;
  var P = window.MassonePedido;
  var K = window.MassoneContacto;
  var config = document.getElementById('config');
  if (!config || !C || !P || !K) return;

  var LINEA = config.getAttribute('data-linea');
  var CONF = C.LINEAS[LINEA];
  var FOTOS = 'assets/img/fotos/';
  var MAX_PALABRAS = 40;
  var NS = 'http://www.w3.org/2000/svg';

  var $ = function (id) { return document.getElementById(id); };
  var ui = {
    titulo: $('ficha-titulo'), bajada: $('ficha-bajada'), grupo: $('ficha-grupo'),
    foto: $('foto-principal'), muestra: $('muestra'), muestraNombre: $('muestra-nombre'),
    medAlto: $('med-alto'), medAncho: $('med-ancho'), medProf: $('med-prof'),
    dibujo: $('dibujo'), dibujoPie: $('dibujo-pie'), detalles: $('detalles-foto'),
    tabs: $('modulos'), agregar: $('agregar-modulo'),
    lista: $('eleccion-lista'), cuenta: $('eleccion-cuenta'), otras: $('eleccion-otras'),
    neto: $('total-neto'), iva: $('total-iva'), total: $('total-final'),
    precioItem: $('precio-item'),
    textoDetalles: $('o-detalles'), contadorDetalles: $('contador-detalles'),
    contacto: $('contacto-pedido'), wa: $('enviar-wa'), mail: $('enviar-mail'),
    errores: $('errores-pedido'), enviado: $('pedido-enviado'),
    barraTexto: $('barra-texto'), barraTotal: $('barra-total'),
    avisoCajones: $('aviso-cajones'), avisoVeta: $('aviso-veta'),
    vivo: $('anuncio-vivo')
  };

  /* ---------- Estado ---------- */
  var guardado = P.leer(LINEA);
  var items = guardado.items;
  var actual = 0;
  if (ui.textoDetalles) ui.textoDetalles.value = guardado.detalles;

  function itemNuevo(tipo) {
    var def = CONF.tipos[tipo];
    return {
      tipo: tipo,
      ancho: def.anchos ? (def.anchos.indexOf(90) >= 0 ? 90 : def.anchos[0]) : null,
      forma: 'esquina', prof: '', radio: 20, lado: 'der',
      vanoAncho: '', vanoAlto: '', vanoProf: '',
      frente: def.frentes[0], cajonInterno: 'no', manija: 'vista',
      terminacion: 'recta', color: 'blanco',
      colocacion: LINEA === 'modulares' ? 'sin' : '',
      cantidad: 1
    };
  }

  /* Llegada desde el catálogo: ?tipo=… abre ese mueble (o lo agrega al pedido) */
  var params = new URLSearchParams(location.search);
  var pedido = params.get('tipo');
  if (pedido && CONF.tipos[pedido]) {
    var existente = items.findIndex(function (i) { return i.tipo === pedido; });
    if (existente >= 0) actual = existente;
    else { items.push(itemNuevo(pedido)); actual = items.length - 1; }
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.hash);
  }
  if (!items.length) items.push(itemNuevo(config.elements.tipo.value));

  /* ---------- Formulario ↔ ítem ---------- */
  var CAMPOS = ['tipo', 'ancho', 'forma', 'prof', 'radio', 'lado', 'vanoAncho', 'vanoAlto', 'vanoProf',
    'frente', 'cajonInterno', 'manija', 'terminacion', 'color', 'colocacion', 'cantidad'];
  var NUMERICOS = { ancho: 1, radio: 1, cantidad: 1 };

  function leerForm() {
    var item = {};
    CAMPOS.forEach(function (c) {
      var el = config.elements[c];
      if (!el) { item[c] = items[actual][c]; return; }
      item[c] = NUMERICOS[c] ? Number(el.value) : el.value;
    });
    item.cantidad = Math.min(50, Math.max(1, item.cantidad || 1));
    return item;
  }

  function escribirForm(item) {
    CAMPOS.forEach(function (c) {
      var el = config.elements[c];
      if (el && item[c] != null) el.value = String(item[c]);
    });
  }

  /* Reglas de fabricación. Devuelve avisos para mostrar. */
  function normalizar(item, cambio) {
    var def = CONF.tipos[item.tipo];
    var avisos = { cajones: '', veta: '' };
    if (def.frentes.indexOf(item.frente) < 0) item.frente = def.frentes[0];
    if (def.anchos && def.anchos.indexOf(item.ancho) < 0) {
      item.ancho = def.anchos.indexOf(90) >= 0 ? 90 : def.anchos[def.anchos.length - 1];
    }
    if (item.frente === 'cajones' && item.ancho > C.ANCHO_MAX_CAJONES) {
      item.ancho = C.ANCHO_MAX_CAJONES;
      if (cambio === 'frente' || cambio === 'ancho' || cambio === 'tipo') {
        avisos.cajones = 'Pasamos el ancho a 120 cm: es el máximo para un cajón (lo ideal es 90 cm).';
      }
    }
    if (item.frente !== 'puertas') item.cajonInterno = 'no';
    var conCurva = def.curvo || item.terminacion === 'curva';
    if (conCurva && C.COLORES[item.color] && C.COLORES[item.color].veta) {
      item.color = 'blanco';
      avisos.veta = 'La terminación curva no admite placas con veta: cambiamos el color a Blanco.';
    }
    if (item.radio < 20) item.radio = 20;
    return avisos;
  }

  /* ---------- Validación de medidas y del contacto ---------- */
  var RANGOS = {
    vanoAncho: [30, 600, 'Ancho del vano entre 30 y 600 cm.'],
    vanoAlto: [30, 300, 'Alto del vano entre 30 y 300 cm.'],
    vanoProf: [30, 90, 'Profundidad entre 30 y 90 cm.'],
    prof: [30, 120, 'Profundidad entre 30 y 120 cm.']
  };

  function erroresItem(item) {
    var def = CONF.tipos[item.tipo];
    var lista = [];
    var revisar = def.vano ? ['vanoAncho', 'vanoAlto', 'vanoProf'] : (def.curvo && item.forma !== 'semicirculo' ? ['prof'] : []);
    revisar.forEach(function (c) {
      var v = Number(item[c]);
      var r = RANGOS[c];
      if (!item[c] || isNaN(v) || v < r[0] || v > r[1]) lista.push({ campo: c, msg: r[2] });
    });
    return lista;
  }

  function contarPalabras(texto) {
    var t = (texto || '').trim();
    return t ? t.split(/\s+/).length : 0;
  }

  /* ---------- Render ---------- */
  function mostrarSolo() {
    var item = items[actual];
    var def = CONF.tipos[item.tipo];
    config.querySelectorAll('[data-solo]').forEach(function (fila) {
      var cond = fila.getAttribute('data-solo');
      var ver = true;
      if (cond === 'medida') ver = !!def.anchos && !def.vano;
      if (cond === 'curvo') ver = !!def.curvo;
      if (cond === 'curvo-prof') ver = !!def.curvo && item.forma !== 'semicirculo';
      if (cond === 'curvo-lado') ver = !!def.curvo && item.forma === 'esquina';
      if (cond === 'vano') ver = !!def.vano;
      if (cond === 'puertas') ver = item.frente === 'puertas';
      fila.hidden = !ver;
    });
    /* Opciones disponibles según el mueble */
    Array.prototype.forEach.call(config.elements.ancho ? config.elements.ancho.options : [], function (o) {
      var n = Number(o.value);
      var permitido = def.anchos && def.anchos.indexOf(n) >= 0;
      var porCajones = item.frente === 'cajones' && n > C.ANCHO_MAX_CAJONES;
      o.disabled = !permitido || porCajones;
    });
    Array.prototype.forEach.call(config.elements.frente.options, function (o) {
      o.disabled = def.frentes.indexOf(o.value) < 0;
    });
    var conCurva = def.curvo || item.terminacion === 'curva';
    Array.prototype.forEach.call(config.elements.color.options, function (o) {
      o.disabled = conCurva && C.COLORES[o.value].veta;
    });
  }

  function cambiarFoto(def) {
    var nueva = FOTOS + def.foto + '-1400.jpg';
    if (ui.foto.getAttribute('data-actual') === def.foto) return;
    ui.foto.setAttribute('data-cambiando', '');
    var pre = new Image();
    pre.onload = pre.onerror = function () {
      ui.foto.srcset = FOTOS + def.foto + '-720.jpg 720w, ' + nueva + ' 1400w';
      ui.foto.src = nueva;
      ui.foto.alt = def.nombre + ' (foto de ejemplo, no es una obra de Massone)';
      ui.foto.setAttribute('data-actual', def.foto);
      ui.foto.removeAttribute('data-cambiando');
    };
    pre.src = nueva;
  }

  function valorMedida(v) {
    return v ? String(v) : '—';
  }

  function pintarMedida(nodo, valor) {
    nodo.textContent = valorMedida(valor);
    if (valor) {
      var s = document.createElement('small');
      s.textContent = 'cm';
      nodo.appendChild(s);
    }
    var pend = nodo.parentNode.querySelector('.medidas__pend');
    if (pend) pend.hidden = !!valor;
  }

  function renderMedidas(def, item) {
    if (!ui.medAncho) return;
    var alto = def.vano ? item.vanoAlto : def.alto;
    var ancho = def.vano ? item.vanoAncho : item.ancho;
    var prof = def.vano ? item.vanoProf : (def.curvo ? (item.forma === 'semicirculo' ? item.ancho / 2 : item.prof) : def.prof);
    pintarMedida(ui.medAlto, alto);
    pintarMedida(ui.medAncho, ancho);
    pintarMedida(ui.medProf, prof);
  }

  /* — Dibujo SVG — */
  function svg(tag, attrs, padre) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (padre) padre.appendChild(n);
    return n;
  }
  function texto(x, y, t, clase, padre, ancla) {
    var n = svg('text', { x: x, y: y, 'class': clase || 'dib-texto', 'text-anchor': ancla || 'middle' }, padre);
    n.textContent = t;
    return n;
  }
  function cotaH(x1, x2, y, etiqueta, g) {
    svg('line', { x1: x1, y1: y, x2: x2, y2: y, 'class': 'dib-cota' }, g);
    svg('line', { x1: x1, y1: y - 7, x2: x1, y2: y + 7, 'class': 'dib-cota' }, g);
    svg('line', { x1: x2, y1: y - 7, x2: x2, y2: y + 7, 'class': 'dib-cota' }, g);
    texto((x1 + x2) / 2, y - 10, etiqueta, 'dib-texto', g);
  }
  function cotaV(x, y1, y2, etiqueta, g, lado) {
    svg('line', { x1: x, y1: y1, x2: x, y2: y2, 'class': 'dib-cota' }, g);
    svg('line', { x1: x - 7, y1: y1, x2: x + 7, y2: y1, 'class': 'dib-cota' }, g);
    svg('line', { x1: x - 7, y1: y2, x2: x + 7, y2: y2, 'class': 'dib-cota' }, g);
    texto(x + (lado === 'izq' ? -10 : 10), (y1 + y2) / 2 + 6, etiqueta, 'dib-texto', g, lado === 'izq' ? 'end' : 'start');
  }

  var ALTOS = { bajo: 140, alacena: 100, columna: 220, 'bajo-alto': 170, rack: 80, vajillero: 170, cajonera: 140, mesa: 92 };

  function manija(x, y, w, h, tipo, esPuerta, ladoDer, g) {
    if (tipo === 'gola') {
      svg('rect', { x: x, y: y, width: w, height: 7, 'class': 'dib-gola' }, g);
    } else if (tipo === 'oculta') {
      svg('circle', { cx: esPuerta ? (ladoDer ? x + w - 12 : x + 12) : x + w / 2, cy: y + 14, r: 5, 'class': 'dib-push' }, g);
    } else if (esPuerta) {
      var mx = ladoDer ? x + w - 12 : x + 8;
      svg('rect', { x: mx, y: y + Math.min(24, h * 0.18), width: 4, height: Math.min(34, h * 0.3), rx: 2, 'class': 'dib-manija' }, g);
    } else {
      svg('rect', { x: x + w / 2 - 18, y: y + Math.min(14, h * 0.25), width: 36, height: 4, rx: 2, 'class': 'dib-manija' }, g);
    }
  }

  function dibujarFrente(def, item, g) {
    var W = 560, PISO = 250;
    var h = ALTOS[def.dibujo] || 140;
    var w = item.ancho * 2.2;
    var x0 = (W - w) / 2;
    var base = def.dibujo === 'alacena' ? 150 : PISO;
    var y0 = base - h;
    var curva = item.terminacion === 'curva';
    svg('line', { x1: 40, y1: PISO, x2: W - 40, y2: PISO, 'class': 'dib-piso' }, g);
    if (curva) {
      var r = 18;
      svg('path', { d: 'M' + x0 + ',' + base + ' V' + (y0 + r) + ' Q' + x0 + ',' + y0 + ' ' + (x0 + r) + ',' + y0 +
        ' H' + (x0 + w - r) + ' Q' + (x0 + w) + ',' + y0 + ' ' + (x0 + w) + ',' + (y0 + r) + ' V' + base + ' Z', 'class': 'dib-cuerpo' }, g);
    } else {
      svg('rect', { x: x0, y: y0, width: w, height: h, 'class': 'dib-cuerpo' }, g);
    }
    var pad = 6, gap = 4;
    var ix = x0 + pad, iy = y0 + pad + (curva ? 6 : 0), iw = w - pad * 2, ih = h - pad * 2 - (curva ? 6 : 0);
    if (def.dibujo === 'mesa' || def.dibujo === 'rack') ih -= 10; /* zócalo */
    if (item.frente === 'cajones') {
      var n = Math.max(1, Math.round(ih / 46));
      var fh = (ih - gap * (n - 1)) / n;
      for (var i = 0; i < n; i++) {
        var fy = iy + i * (fh + gap);
        svg('rect', { x: ix, y: fy, width: iw, height: fh, 'class': 'dib-linea' }, g);
        manija(ix, fy, iw, fh, item.manija, false, false, g);
      }
    } else {
      var p = item.ancho <= 60 ? 1 : (item.ancho <= 120 ? 2 : 4);
      var pw = (iw - gap * (p - 1)) / p;
      for (var j = 0; j < p; j++) {
        var px = ix + j * (pw + gap);
        svg('rect', { x: px, y: iy, width: pw, height: ih, 'class': 'dib-linea' }, g);
        var der = p === 1 ? true : (j % 2 === 0);
        manija(px, iy, pw, ih, item.manija, true, der, g);
      }
      if (item.cajonInterno === 'si') {
        svg('rect', { x: ix + 10, y: iy + ih * 0.62, width: iw - 20, height: ih * 0.22, 'class': 'dib-push' }, g);
        texto(x0 + w / 2, iy + ih * 0.62 + ih * 0.11 + 5, 'cajón interno', 'dib-texto dib-texto--chico', g);
      }
    }
    cotaH(x0, x0 + w, y0 - 18, item.ancho + ' cm', g);
    texto(x0 + w + 14, y0 + h / 2, 'alto', 'dib-texto dib-texto--chico', g, 'start');
    texto(x0 + w + 14, y0 + h / 2 + 16, '[a confirmar]', 'dib-texto dib-texto--chico', g, 'start');
    return 'Vista de frente. El ancho acompaña la medida elegida; el alto estándar está a confirmar.';
  }

  function dibujarCurvo(item, g) {
    var W = 560;
    var esc = 1.9;
    var w = item.ancho * esc;
    var prof = item.forma === 'semicirculo' ? item.ancho / 2 : (Number(item.prof) || 60);
    var d = Math.min(prof * esc, 190);
    var x0 = (W - w) / 2, y0 = 40, yb = y0 + d;
    var r = Math.min(item.radio * esc, d, w / 2);
    var path;
    if (item.forma === 'semicirculo') {
      var rr = w / 2;
      path = 'M' + x0 + ',' + y0 + ' H' + (x0 + w) + ' A' + rr + ',' + rr + ' 0 0 1 ' + x0 + ',' + y0 + ' Z';
      yb = y0 + rr;
    } else if (item.forma === 'isla') {
      var ri = d / 2;
      path = 'M' + (x0 + ri) + ',' + y0 + ' H' + (x0 + w - ri) + ' A' + ri + ',' + ri + ' 0 0 1 ' + (x0 + w - ri) + ',' + yb +
        ' H' + (x0 + ri) + ' A' + ri + ',' + ri + ' 0 0 1 ' + (x0 + ri) + ',' + y0 + ' Z';
    } else if (item.lado === 'izq') {
      path = 'M' + x0 + ',' + y0 + ' H' + (x0 + w) + ' V' + yb + ' H' + (x0 + r) + ' A' + r + ',' + r + ' 0 0 1 ' + x0 + ',' + (yb - r) + ' Z';
    } else {
      path = 'M' + x0 + ',' + y0 + ' H' + (x0 + w) + ' V' + (yb - r) + ' A' + r + ',' + r + ' 0 0 1 ' + (x0 + w - r) + ',' + yb + ' H' + x0 + ' Z';
    }
    svg('path', { d: path, 'class': 'dib-cuerpo' }, g);
    texto(40, 26, 'Vista en planta', 'dib-texto dib-texto--chico', g, 'start');
    texto(W - 40, 26, 'pared', 'dib-texto dib-texto--chico', g, 'end');
    svg('line', { x1: x0 - 20, y1: y0 - 2, x2: x0 + w + 20, y2: y0 - 2, 'class': 'dib-piso' }, g);
    cotaH(x0, x0 + w, Math.min(yb + 34, 268), item.ancho + ' cm', g);
    if (item.forma !== 'semicirculo') cotaV(x0 - 18, y0, yb, (Number(item.prof) || '?') + ' cm', g, 'izq');
    var rx = item.forma === 'esquina' ? (item.lado === 'izq' ? x0 + r * 0.6 : x0 + w - r * 0.6) : x0 + w / 2;
    var ry = item.forma === 'semicirculo' ? y0 + (w / 2) * 0.55 : (yb - (item.forma === 'esquina' ? r * 0.6 : d / 2) + 6);
    texto(rx, ry, (item.forma === 'semicirculo' ? 'R ' + item.ancho / 2 : (item.forma === 'isla' ? 'R ' + Math.round(prof / 2) : 'R ' + item.radio)) + ' cm', 'dib-texto dib-texto--chico', g);
    return 'Vista en planta del módulo curvo: ancho, profundidad, radio' + (item.forma === 'esquina' ? ' y lado' : '') + '.';
  }

  function dibujarVano(item, g) {
    var W = 560;
    var a = Number(item.vanoAncho) || 180;
    var h = Number(item.vanoAlto) || 240;
    var s = Math.min(330 / a, 200 / h);
    var w = a * s, hh = h * s;
    var x0 = (W - w) / 2 + 20, y0 = 30;
    svg('rect', { x: x0 - 6, y: y0 - 6, width: w + 12, height: hh + 6, 'class': 'dib-vano' }, g);
    svg('rect', { x: x0, y: y0, width: w, height: hh, 'class': 'dib-cuerpo' }, g);
    var p = Math.min(6, Math.max(1, Math.round(a / 60)));
    var gap = 3, iw = w - 8, pw = (iw - gap * (p - 1)) / p;
    for (var j = 0; j < p; j++) {
      var px = x0 + 4 + j * (pw + gap);
      svg('rect', { x: px, y: y0 + 4, width: pw, height: hh - 8, 'class': 'dib-linea' }, g);
      manija(px, y0 + 4 + hh * 0.3, pw, hh * 0.4, item.manija, true, j % 2 === 0, g);
    }
    if (item.cajonInterno === 'si') {
      svg('rect', { x: x0 + 10, y: y0 + hh * 0.7, width: w - 20, height: hh * 0.14, 'class': 'dib-push' }, g);
    }
    svg('line', { x1: 40, y1: y0 + hh, x2: W - 40, y2: y0 + hh, 'class': 'dib-piso' }, g);
    cotaH(x0, x0 + w, y0 + hh + 26, (item.vanoAncho || '?') + ' cm', g);
    cotaV(x0 - 22, y0, y0 + hh, (item.vanoAlto || '?') + ' cm', g, 'izq');
    texto(x0 + w + 16, y0 + hh / 2, 'prof. ' + (item.vanoProf || '?') + ' cm', 'dib-texto dib-texto--chico', g, 'start');
    return 'Frente del placar dentro de tu vano, a escala con las medidas que cargaste.';
  }

  function renderDibujo(def, item) {
    if (!ui.dibujo) return;
    while (ui.dibujo.firstChild) ui.dibujo.removeChild(ui.dibujo.firstChild);
    var titulo = svg('title', {}, ui.dibujo);
    var g = svg('g', {}, ui.dibujo);
    var pie = def.vano ? dibujarVano(item, g) : (def.curvo ? dibujarCurvo(item, g) : dibujarFrente(def, item, g));
    titulo.textContent = 'Dibujo de ' + def.nombre + ': ' + C.describir(LINEA, item);
    ui.dibujoPie.textContent = pie;
  }

  /* — Fotos de detalle según lo elegido — */
  function renderDetalles(def, item) {
    if (!ui.detalles) return;
    var lista = [];
    if (item.frente === 'cajones' || item.cajonInterno === 'si') {
      lista.push(['corredera-telescopica', 'Corredera telescópica', 'El cajón sale entero']);
    }
    lista.push(['cierre-suave', 'Cierre suave', item.frente === 'cajones' ? 'En cada cajón' : 'En bisagras y cajones']);
    if (item.manija === 'vista') lista.push(['manija-vista', 'Manija vista', 'Modelo a confirmar']);
    if (item.manija === 'gola') lista.push(['frente-gola', 'Gola', 'Perfil para abrir sin manija']);
    if (item.manija === 'oculta') {
      lista.push(['manija-oculta', 'Manija oculta', 'Frente liso']);
      lista.push(['sistema-push', 'Sistema push', 'Se abre presionando']);
    }
    if (item.terminacion === 'curva' || def.curvo) lista.push(['canto-curvo', 'Terminación curva', 'Esquina fresada']);
    ui.detalles.innerHTML = '';
    lista.forEach(function (d) {
      var fig = document.createElement('figure');
      fig.className = 'detalle';
      var img = document.createElement('img');
      img.src = FOTOS + d[0] + '-720.jpg';
      img.alt = d[1] + ' (foto de ejemplo)';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 720;
      img.height = 540;
      var cap = document.createElement('figcaption');
      cap.textContent = d[1];
      var sub = document.createElement('small');
      sub.textContent = d[2] + ' · herraje a confirmar';
      cap.appendChild(sub);
      fig.appendChild(img);
      fig.appendChild(cap);
      ui.detalles.appendChild(fig);
    });
  }

  function renderTabs() {
    ui.tabs.innerHTML = '';
    items.forEach(function (item, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'modulos__tab';
      b.setAttribute('role', 'tab');
      b.id = 'tab-modulo-' + i;
      b.setAttribute('aria-selected', String(i === actual));
      b.setAttribute('aria-controls', 'config');
      b.tabIndex = i === actual ? 0 : -1;
      b.textContent = CONF.unidad + ' ' + (i + 1);
      b.addEventListener('click', function () { seleccionar(i); ui.tabs.children[i].focus(); });
      b.addEventListener('keydown', function (e) {
        var dest = null;
        if (e.key === 'ArrowRight') dest = (i + 1) % items.length;
        if (e.key === 'ArrowLeft') dest = (i - 1 + items.length) % items.length;
        if (dest !== null) { e.preventDefault(); seleccionar(dest); ui.tabs.children[dest].focus(); }
      });
      ui.tabs.appendChild(b);
    });
    config.setAttribute('aria-labelledby', 'tab-modulo-' + actual);
  }

  function renderResumen() {
    ui.lista.innerHTML = '';
    items.forEach(function (item, i) {
      var def = CONF.tipos[item.tipo];
      var li = document.createElement('li');
      li.className = 'eleccion__item';
      if (i === actual) li.setAttribute('aria-current', 'true');
      var ir = document.createElement('button');
      ir.type = 'button';
      ir.className = 'eleccion__ir';
      ir.textContent = CONF.unidad + ' ' + (i + 1) + ' · ' + def.nombre + (item.cantidad > 1 ? ' (×' + item.cantidad + ')' : '');
      ir.addEventListener('click', function () { seleccionar(i); config.elements.tipo.focus(); });
      var desc = document.createElement('span');
      desc.className = 'eleccion__desc';
      desc.textContent = C.describir(LINEA, item);
      var pr = document.createElement('span');
      pr.className = 'eleccion__precio';
      pr.textContent = 'Precio: ' + C.formatear(C.precio(LINEA, item)) + (CONF.iva ? ' + IVA' : '');
      var quitar = document.createElement('button');
      quitar.type = 'button';
      quitar.className = 'eleccion__quitar';
      quitar.setAttribute('aria-label', 'Quitar ' + CONF.unidad.toLowerCase() + ' ' + (i + 1) + ' del pedido');
      quitar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
      quitar.addEventListener('click', function () { quitarItem(i); });
      li.appendChild(ir);
      li.appendChild(quitar);
      li.appendChild(desc);
      li.appendChild(pr);
      ui.lista.appendChild(li);
    });
    var n = items.reduce(function (s, i) { return s + (i.cantidad || 1); }, 0);
    var unidad = CONF.unidad.toLowerCase();
    ui.cuenta.textContent = n + ' ' + (n === 1 ? unidad : unidad + 's');

    var t = P.totales(LINEA, items);
    if (ui.neto) ui.neto.textContent = C.formatear(t.neto);
    if (ui.iva) ui.iva.textContent = C.formatear(t.iva);
    ui.total.textContent = C.formatear(t.total);

    /* Lo elegido en la otra línea va en el mismo pedido */
    var otra = LINEA === 'modulares' ? 'home' : 'modulares';
    var otros = P.leer(otra).items;
    if (ui.otras) {
      ui.otras.hidden = !otros.length;
      var cant = otros.length;
      var nombreOtra = C.LINEAS[otra].nombre;
      ui.otras.querySelector('[data-otras-texto]').textContent =
        'También tenés ' + cant + ' ' + (cant === 1 ? C.LINEAS[otra].unidad.toLowerCase() : C.LINEAS[otra].unidad.toLowerCase() + 's') +
        ' de ' + nombreOtra + ' en tu pedido. Van en el mismo mensaje.';
    }

    if (ui.barraTexto) {
      ui.barraTexto.textContent = n + ' ' + (n === 1 ? unidad : unidad + 's') + ' · ' + CONF.tipos[items[actual].tipo].nombre;
      ui.barraTotal.textContent = (CONF.iva ? 'Total con IVA: ' : 'Total: ') + C.formatear(t.total);
    }
    if (ui.precioItem) ui.precioItem.textContent = C.formatear(C.precio(LINEA, items[actual]));
  }

  function datosQuien() {
    var f = ui.contacto;
    var quien = f.querySelector('input[name="quien"]:checked');
    var plano = f.querySelector('input[type="file"]');
    return {
      nombre: f.elements.nombre.value.trim(),
      tipo: quien ? quien.value : '',
      plano: plano && plano.files && plano.files.length
        ? Array.prototype.map.call(plano.files, function (x) { return x.name; }).join(', ') : ''
    };
  }

  function actualizarEnlaces() {
    var texto = P.mensaje(datosQuien());
    var asunto = 'Pedido desde la web · ' + CONF.nombre;
    ui.wa.href = K.whatsapp(texto);
    ui.mail.href = K.mail(asunto, texto);
    return texto;
  }

  function guardar() {
    P.guardar(LINEA, items, ui.textoDetalles ? ui.textoDetalles.value.trim() : '');
  }

  function render(avisos) {
    var item = items[actual];
    var def = CONF.tipos[item.tipo];
    escribirForm(item);
    mostrarSolo();
    (config.closest('.ficha__grilla') || config).setAttribute('data-color', item.color);
    ui.muestra.setAttribute('data-color', item.color);
    ui.muestraNombre.textContent = C.COLORES[item.color].nombre;
    ui.titulo.textContent = def.nombre;
    ui.bajada.textContent = def.bajada;
    if (ui.grupo) ui.grupo.textContent = def.grupo;
    document.title = def.nombre + ' · ' + CONF.nombre + ' · Carpintería Massone';
    cambiarFoto(def);
    renderMedidas(def, item);
    renderDibujo(def, item);
    renderDetalles(def, item);
    renderTabs();
    renderResumen();
    if (avisos) {
      if (ui.avisoCajones) { ui.avisoCajones.textContent = avisos.cajones; ui.avisoCajones.hidden = !avisos.cajones; }
      if (ui.avisoVeta) { ui.avisoVeta.textContent = avisos.veta; ui.avisoVeta.hidden = !avisos.veta; }
    }
    guardar();
    actualizarEnlaces();
  }

  function seleccionar(i) {
    actual = i;
    limpiarErroresMedidas();
    render({ cajones: '', veta: '' });
  }

  function quitarItem(i) {
    if (items.length === 1) {
      items[0] = itemNuevo(items[0].tipo);
      actual = 0;
      anunciar('Se reinició el ' + CONF.unidad.toLowerCase() + ' 1.');
    } else {
      items.splice(i, 1);
      if (actual >= items.length) actual = items.length - 1;
      else if (i < actual) actual--;
      anunciar(CONF.unidad + ' quitado del pedido. Quedan ' + items.length + '.');
    }
    render({ cajones: '', veta: '' });
  }

  function anunciar(t) {
    if (!ui.vivo) return;
    ui.vivo.textContent = '';
    window.setTimeout(function () { ui.vivo.textContent = t; }, 30);
  }

  /* ---------- Eventos ---------- */
  config.addEventListener('change', function (e) {
    var item = leerForm();
    if (e.target.name === 'tipo') {
      var previo = items[actual];
      item = itemNuevo(item.tipo);
      ['frente', 'manija', 'color', 'cajonInterno', 'terminacion', 'colocacion', 'cantidad'].forEach(function (k) { item[k] = previo[k]; });
      if (CONF.tipos[item.tipo].anchos && CONF.tipos[item.tipo].anchos.indexOf(previo.ancho) >= 0) item.ancho = previo.ancho;
    }
    var avisos = normalizar(item, e.target.name);
    items[actual] = item;
    render(avisos);
    revisarMedida(e.target);
  });
  /* Las medidas numéricas se dibujan mientras se escriben */
  config.addEventListener('input', function (e) {
    if (e.target.type !== 'number') return;
    var item = leerForm();
    normalizar(item, e.target.name);
    items[actual] = item;
    var def = CONF.tipos[item.tipo];
    renderMedidas(def, item);
    renderDibujo(def, item);
    renderResumen();
    guardar();
    actualizarEnlaces();
  });
  config.addEventListener('submit', function (e) { e.preventDefault(); });

  ui.agregar.addEventListener('click', function () {
    var base = items[actual];
    var nuevo = itemNuevo(base.tipo);
    ['frente', 'manija', 'color', 'terminacion', 'colocacion'].forEach(function (k) { nuevo[k] = base[k]; });
    normalizar(nuevo);
    items.push(nuevo);
    actual = items.length - 1;
    render({ cajones: '', veta: '' });
    anunciar(CONF.unidad + ' ' + items.length + ' agregado. Ya podés elegirlo.');
    config.elements.tipo.focus();
  });

  /* Contador de palabras de los detalles */
  function actualizarContador() {
    if (!ui.textoDetalles) return 0;
    var n = contarPalabras(ui.textoDetalles.value);
    ui.contadorDetalles.textContent = n + ' / ' + MAX_PALABRAS + ' palabras';
    if (n > MAX_PALABRAS) ui.contadorDetalles.setAttribute('data-limite', '');
    else ui.contadorDetalles.removeAttribute('data-limite');
    return n;
  }
  if (ui.textoDetalles) {
    ui.textoDetalles.addEventListener('input', function () {
      actualizarContador();
      guardar();
      actualizarEnlaces();
    });
  }

  /* ---------- Validación antes de enviar ---------- */
  function limpiarErroresMedidas() {
    config.querySelectorAll('.opcion--error').forEach(function (f) {
      f.classList.remove('opcion--error');
      var inp = f.querySelector('[aria-invalid]');
      if (inp) inp.removeAttribute('aria-invalid');
    });
  }

  function revisarMedida(el) {
    if (!el || el.type !== 'number' || el.name === 'cantidad') return;
    var fila = el.closest('.opcion');
    var errs = erroresItem(items[actual]).filter(function (x) { return x.campo === el.name; });
    fila.classList.toggle('opcion--error', errs.length > 0);
    if (errs.length) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }

  function marcar(campo, msg) {
    var c = campo.closest('.campo');
    c.setAttribute('data-error', '');
    c.querySelector('.campo__error').textContent = msg;
    campo.setAttribute('aria-invalid', 'true');
  }

  function validarPedido() {
    var mensajes = [];
    var foco = null;
    ui.contacto.querySelectorAll('.campo').forEach(function (c) {
      c.removeAttribute('data-error');
      c.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    });
    limpiarErroresMedidas();

    items.forEach(function (item, i) {
      var errs = erroresItem(item);
      if (errs.length) {
        mensajes.push('Completá las medidas del ' + CONF.unidad.toLowerCase() + ' ' + (i + 1) + ' (' + errs.map(function (x) { return x.msg.split(' entre')[0].toLowerCase(); }).join(', ') + ').');
        if (foco === null) {
          if (i !== actual) seleccionar(i);
          errs.forEach(function (x) {
            var inp = config.elements[x.campo];
            inp.closest('.opcion').classList.add('opcion--error');
            inp.setAttribute('aria-invalid', 'true');
          });
          foco = config.elements[errs[0].campo];
        }
      }
    });
    if (actualizarContador() > MAX_PALABRAS) {
      mensajes.push('Los detalles superan las ' + MAX_PALABRAS + ' palabras.');
      if (!foco) foco = ui.textoDetalles;
    }
    var nombre = ui.contacto.elements.nombre;
    if (!nombre.value.trim()) {
      marcar(nombre, 'Escribí tu nombre para saber quién consulta.');
      mensajes.push('Falta tu nombre.');
      if (!foco) foco = nombre;
    }
    var quien = ui.contacto.querySelector('input[name="quien"]:checked');
    if (!quien) {
      var primero = ui.contacto.querySelector('input[name="quien"]');
      marcar(primero, 'Elegí si consultás como particular o profesional.');
      mensajes.push('Falta elegir particular o profesional.');
      if (!foco) foco = primero;
    }
    var plano = ui.contacto.querySelector('input[type="file"]');
    if (plano && plano.files && plano.files.length) {
      var malos = Array.prototype.filter.call(plano.files, function (f) { return !/\.(pdf|jpe?g|png)$/i.test(f.name); });
      if (malos.length) {
        marcar(plano, 'El plano tiene que ser PDF, JPG o PNG.');
        mensajes.push('Revisá el archivo del plano.');
        if (!foco) foco = plano;
      }
    }
    ui.errores.textContent = mensajes.join(' ');
    if (foco) foco.focus();
    return mensajes.length === 0;
  }

  [ui.wa, ui.mail].forEach(function (enlace) {
    enlace.addEventListener('click', function (e) {
      actualizarEnlaces();
      if (!validarPedido()) e.preventDefault();
    });
  });

  ui.contacto.addEventListener('input', function (e) {
    var c = e.target.closest('.campo');
    if (c && c.hasAttribute('data-error')) {
      c.removeAttribute('data-error');
      c.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    }
    actualizarEnlaces();
  });
  ui.contacto.addEventListener('change', function (e) {
    var c = e.target.closest('.campo');
    if (c && c.hasAttribute('data-error')) c.removeAttribute('data-error');
    var lista = $('plano-lista');
    var archivo = ui.contacto.querySelector('input[type="file"]');
    if (lista && archivo && e.target === archivo) {
      lista.innerHTML = '';
      Array.prototype.forEach.call(archivo.files, function (f) {
        var li = document.createElement('li');
        var s = document.createElement('span');
        s.className = 'archivos__nombre';
        s.textContent = f.name;
        li.appendChild(s);
        lista.appendChild(li);
      });
    }
    actualizarEnlaces();
  });

  /* Envío simulado del pedido (Modulares: «Realizar cotización») */
  ui.contacto.addEventListener('submit', function (e) {
    e.preventDefault();
    if (ui.contacto.getAttribute('data-estado') === 'enviando') return;
    if (!validarPedido()) { ui.contacto.setAttribute('data-estado', 'error'); return; }
    var boton = ui.contacto.querySelector('button[type="submit"]');
    if (!boton) return;
    var etiqueta = boton.querySelector('.boton__texto');
    var original = etiqueta.textContent;
    ui.contacto.setAttribute('data-estado', 'enviando');
    etiqueta.textContent = 'Enviando…';
    boton.setAttribute('aria-disabled', 'true');
    var texto = actualizarEnlaces();
    window.setTimeout(function () {
      ui.contacto.setAttribute('data-estado', 'enviado');
      etiqueta.textContent = original;
      boton.removeAttribute('aria-disabled');
      ui.contacto.hidden = true;
      ui.enviado.querySelector('[data-enviado-wa]').href = K.whatsapp(texto);
      ui.enviado.querySelector('[data-enviado-mail]').href = K.mail('Pedido desde la web · ' + CONF.nombre, texto);
      ui.enviado.querySelector('.enviado__detalle').textContent = texto;
      ui.enviado.hidden = false;
      ui.enviado.focus();
    }, 1200);
  });
  if (ui.enviado) {
    var volver = ui.enviado.querySelector('[data-otro-pedido]');
    if (volver) volver.addEventListener('click', function () {
      ui.enviado.hidden = true;
      ui.contacto.hidden = false;
      ui.contacto.removeAttribute('data-estado');
      ui.contacto.elements.nombre.focus();
    });
  }

  /* ---------- Inicio ---------- */
  items.forEach(function (it) { normalizar(it); });
  actualizarContador();
  render({ cajones: '', veta: '' });
})();
