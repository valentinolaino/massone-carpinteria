/* Plano del vano en perspectiva axonométrica, con el mismo lenguaje que los edificios de la
   sección Edificios: caras planas en tonos de la misma familia (tapa clara, frente medio, costado
   oscuro), una losa de base y el dorado para lo que importa (cotas, manijas, esquinas curvas).
   Se ve el rincón del vano: la pared del fondo y la de la izquierda, cortadas como en una maqueta
   (el corte rayado), con su zócalo; la de la derecha queda baja para no tapar el mueble. El piso es
   de tablas, el mueble apoya sobre su zócalo y hace sombra en el piso y en la pared.
   El mueble se dibuja con el color elegido (con veta si es madera), sus puertas o cajones con la luz
   entre hojas, la manija elegida y cada esquina curva con su radio.
   Por dentro tiene lo que corresponde a cada módulo: estantes con vajilla en la cocina, barral con
   ropa y estantes en el placar, cajas en el de guardado. Las puertas giran sobre sus bisagras y los
   cajones se deslizan: con el botón «Ver por dentro» (todas, en cadena) o tocando cada una.
   Al pasar el puntero, la puerta se entreabre apenas. Con movimiento reducido, cambia sin animar.
   Mide en centímetros y dibuja en píxeles reales (el viewBox es el tamaño del recuadro).
   Uso: MassonePlano.dibujar(svg, { ancho, alto, mini,
     modulo: { ancho, prof, alto, elev, color, frente, manija, interior, puerta, tipo },
     vano: { ancho, prof, alto } (0 si no está cargado), esquinas: { FI, FD, TI, TD } (radio en cm), error })
   Devuelve la posición en píxeles de cada esquina de la tapa, para ubicar los botones encima, y
   «abrible» (si hay puertas o cajones para abrir).
   MassonePlano.abrir(svg, true|false) abre o cierra todo; el svg avisa con el evento «plano:estado»
   ({ abierto }) cuando cambia porque se tocó una puerta. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  /* Ejes en pantalla: el ancho casi horizontal (el frente se lee de lleno) y la profundidad en
     diagonal, acortada. Es la misma familia que el isométrico de los edificios, más de frente. */
  var GRA = Math.PI / 180;
  var EX = [Math.cos(14 * GRA), Math.sin(14 * GRA)];
  var EY = [-0.62 * Math.cos(40 * GRA), 0.62 * Math.sin(40 * GRA)];
  /* Una cara se ve si su normal mira hacia el que dibuja: pesos de x y de y de la dirección de la vista */
  var VX = -EY[0], VY = EX[0];
  var MURO = 10;          /* espesor de las paredes, en cm */
  var T = 1.8;            /* espesor de los tableros */
  var DT = 1.8;           /* espesor de puertas y frentes de cajón */
  var JUNTA = 0.4;        /* luz entre hojas */
  var ZOC = 8;            /* alto del zócalo del mueble */
  var AZUL_900 = [18, 29, 49];
  /* Ropa y cajas de adentro: tonos apagados de la paleta (azules, arena, dorado) */
  var TELAS = ['#2F3B52', '#C9B48A', '#8C9AAB', '#E8E3D6', '#55657E', '#B08A55', '#D5DBE4', '#3E4F6C'];
  /* Curvas de movimiento: la de cajón (sale rápido y se asienta suave) y la de respuesta */
  var CURVA_ABRE = bezier(0.32, 0.72, 0, 1);
  var CURVA_RESP = bezier(0.23, 1, 0.32, 1);

  function el(nombre, attrs, padre, texto) {
    var n = document.createElementNS(NS, nombre);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (texto != null) n.textContent = texto;
    if (padre) padre.appendChild(n);
    return n;
  }
  function cm(v) { return String(Math.round(v * 10) / 10).replace('.', ','); }
  function rgb(hex) {
    var h = (hex || '#F4F3EF').replace('#', '');
    return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); });
  }
  /* El color elegido, oscurecido hacia el azul del sitio: así las sombras son de la misma familia */
  function tono(c, t) {
    t = Math.max(-0.2, Math.min(0.85, t));
    var meta = t < 0 ? [255, 255, 255] : AZUL_900, f = Math.abs(t);
    return 'rgb(' + c.map(function (v, i) { return Math.round(v + (meta[i] - v) * f); }).join(' ') + ')';
  }
  /* Cuánto se oscurece una cara según hacia dónde mira (luz de arriba a la izquierda) */
  function sombraDe(nx, ny) {
    var fi = Math.atan2(ny, nx) / GRA;      /* 0 = costado, 90 = frente */
    return fi <= 90 ? 0.28 - fi / 90 * 0.2 : 0.08 - (fi - 90) / 90 * 0.04;
  }
  function esMadera(c) { return c[0] - c[2] > 40 && c[0] > 90; }
  function reducido() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function bezier(x1, y1, x2, y2) {
    function f(a, b, t) { return 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t; }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 24; i++) { var fx = f(x1, x2, t); if (Math.abs(fx - x) < 1e-4) break; if (fx < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      return f(y1, y2, t);
    };
  }

  /* Contorno en planta con un radio por esquina, como lista de puntos. y crece hacia el frente.
     Cada punto sabe si es parte de una curva (para pintar adentro de la curva) */
  function contorno(x0, w, p, r) {
    var pts = [];
    function arco(k, cx, cy, a0) {
      var rr = r[k];
      if (!rr) { pts.push({ x: cx, y: cy, k: null }); return; }
      var n = Math.max(6, Math.ceil(rr / 2.5));
      for (var i = 0; i <= n; i++) {
        var a = (a0 + 90 * i / n) * Math.PI / 180;
        pts.push({ x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a), k: k, borde: i === 0 || i === n });
      }
    }
    arco('TI', x0 + r.TI, r.TI, 180);
    arco('TD', x0 + w - r.TD, r.TD, 270);
    arco('FD', x0 + w - r.FD, p - r.FD, 0);
    arco('FI', x0 + r.FI, p - r.FI, 90);
    return pts;
  }

  /* Estado de cada plano dibujado: cuánto está abierta cada hoja y qué animaciones corren */
  var ESTADOS = typeof WeakMap === 'function' ? new WeakMap() : null;
  function estadoDe(svg) {
    var e = ESTADOS ? ESTADOS.get(svg) : svg._plano;
    if (!e) {
      e = { abierto: false, vals: [], obj: [], anims: {}, items: [], raf: 0, oyentes: false };
      if (ESTADOS) ESTADOS.set(svg, e); else svg._plano = e;
    }
    return e;
  }

  function dibujar(svg, d) {
    var W = d.ancho, H = d.alto, mini = !!d.mini;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var m = d.modulo, v = d.vano || {};
    var hayVano = v.ancho > 0;
    var SX = hayVano ? v.ancho : m.ancho + 50;
    var mx = hayVano ? (SX - m.ancho) / 2 : 25;
    var VP = v.prof > 0 ? v.prof : m.prof + 12;
    var elev = m.elev || 0, tope = elev + m.alto;
    var WH = v.alto > 0 ? Math.min(v.alto, tope + 18) : tope + 14;
    var cortada = v.alto > WH + 0.5;
    var FY = Math.max(VP, m.prof) + 16;           /* frente de la losa */
    var yMueble = FY + 8, yVano = FY + 26, xProf = SX + MURO + 14;

    /* — Encuadre: se proyecta todo con escala 1 y se ajusta al recuadro — */
    var pts = [];
    [-MURO, SX + MURO].forEach(function (x) { [-MURO, FY].forEach(function (y) { pts.push([x, y, -5], [x, y, 0]); }); });
    pts.push([-MURO, -MURO, WH], [SX + MURO, -MURO, WH], [-MURO, VP, WH]);
    if (!mini) pts.push([0, yVano + 10, 0], [SX, yVano + 10, 0], [xProf + 10, 0, 0], [xProf + 10, VP, 0], [-MURO - 22, VP, 0], [-MURO - 22, VP, WH + (cortada ? 16 : 0)]);
    if (mx < 0) pts.push([mx, m.prof, 0]);
    if (mx + m.ancho > SX) pts.push([mx + m.ancho, 0, tope]);
    var b = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity };
    pts.forEach(function (q) {
      var sx = q[0] * EX[0] + q[1] * EY[0], sy = q[0] * EX[1] + q[1] * EY[1] - q[2];
      b.x0 = Math.min(b.x0, sx); b.x1 = Math.max(b.x1, sx); b.y0 = Math.min(b.y0, sy); b.y1 = Math.max(b.y1, sy);
    });
    var padX = mini ? 6 : 30, padY = mini ? 6 : 30;
    var k = Math.min((W - 2 * padX) / (b.x1 - b.x0), (H - 2 * padY) / (b.y1 - b.y0), mini ? 9 : 7.5);
    var ox = W / 2 - (b.x0 + b.x1) / 2 * k, oy = H / 2 - (b.y0 + b.y1) / 2 * k;
    function P(x, y, z) { return [ox + (x * EX[0] + y * EY[0]) * k, oy + (x * EX[1] + y * EY[1] - z) * k]; }
    function camino(lista, cerrar) {
      return lista.map(function (q, i) { var s = P(q[0], q[1], q[2]); return (i ? 'L' : 'M') + s[0].toFixed(1) + ' ' + s[1].toFixed(1); }).join('') + (cerrar ? 'Z' : '');
    }
    function cara(lista, clase, padre, estilo) { return el('path', { d: camino(lista, true), class: clase, style: estilo }, padre); }
    /* Caja: se ven el frente (+y), el costado derecho (+x) y la tapa */
    function caja(x0, x1, y0, y1, z0, z1, pre, padre) {
      cara([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], pre + '-frente', padre);
      cara([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], pre + '-lado', padre);
      cara([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], pre + '-tapa', padre);
    }
    /* Caja pintada con un color: tres caras sombreadas y un filo */
    function bloque(x0, x1, y0, y1, z0, z1, c, padre, filo) {
      var g = el('g', { class: 'pl-bloque' }, padre);
      [[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], 0.08], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], 0.28],
        [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], -0.04]].forEach(function (q) {
        var f = tono(c, q[4]);
        cara(q.slice(0, 4), 'pl-cara', g, 'fill:' + f + ';stroke:' + (filo ? tono(c, q[4] + 0.18) : f));
      });
      return g;
    }
    /* Cilindro parado (platos, frascos): costado y tapa */
    function cilindro(cx, cy, rr, z0, z1, c, padre, tapa) {
      var n = 20, ab = [], ar = [];
      for (var i = 0; i < n; i++) {
        var a = i / n * 2 * Math.PI;
        ab.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a), z0]); ar.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a), z1]);
      }
      /* La mitad que mira al frente: del extremo izquierdo al derecho en pantalla */
      var sx = ab.map(function (q) { return P(q[0], q[1], q[2])[0]; });
      var iL = sx.indexOf(Math.min.apply(null, sx)), iR = sx.indexOf(Math.max.apply(null, sx));
      var frente = [], j = iL;
      var sy = function (q) { return P(q[0], q[1], q[2])[1]; };
      var paso = sy(ab[(iL + 1) % n]) > sy(ab[(iL - 1 + n) % n]) ? 1 : -1;
      while (true) { frente.push(j); if (j === iR) break; j = (j + paso + n) % n; }
      var lado = frente.map(function (i) { return ab[i]; }).concat(frente.slice().reverse().map(function (i) { return ar[i]; }));
      var g = el('g', { class: 'pl-bloque' }, padre);
      cara(lado, 'pl-cara', g, 'fill:' + tono(c, 0.16) + ';stroke:' + tono(c, 0.34));
      cara(ar, 'pl-cara', g, 'fill:' + (tapa || tono(c, -0.06)) + ';stroke:' + tono(c, 0.3));
      return g;
    }

    var uid = mini ? 'm' : 'g';
    var url = function (n) { return 'url(#pl-' + n + '-' + uid + ')'; };
    var defs = el('defs', {}, svg);
    var trama = el('pattern', { id: 'pl-corte-' + uid, width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    el('rect', { width: 5, height: 5, class: 'pl-corte-fondo' }, trama);
    el('line', { x1: 0, y1: 0, x2: 0, y2: 5, class: 'pl-corte-raya' }, trama);
    var corte = 'fill:' + url('corte');
    var difuso = el('filter', { id: 'pl-difuso-' + uid, x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
    el('feGaussianBlur', { stdDeviation: (mini ? 0.8 : Math.max(1.6, k * 0.9)).toFixed(1) }, difuso);
    function gradiente(id, paradas, vertical, radial) {
      var g = el(radial ? 'radialGradient' : 'linearGradient', radial ? { id: 'pl-' + id + '-' + uid, cx: '28%', cy: '30%', r: '75%' }
        : { id: 'pl-' + id + '-' + uid, x1: 0, y1: 0, x2: vertical ? 0 : 1, y2: vertical ? 1 : 0 }, defs);
      paradas.forEach(function (p) { el('stop', { offset: p[0], style: 'stop-color:' + p[1] + ';stop-opacity:' + p[2] }, g); });
    }
    /* Luz sobre las caras: más clara arriba, apenas más oscura abajo */
    gradiente('luz', [[0, '#fff', 0.22], [0.42, '#fff', 0], [1, 'rgb(18 29 49)', 0.1]], true);
    /* Adentro del mueble: más oscuro arriba y en el fondo, como bajo un techo */
    gradiente('hondo', [[0, 'rgb(18 29 49)', 0.34], [0.6, 'rgb(18 29 49)', 0.06], [1, 'rgb(18 29 49)', 0]], true);
    /* La luz de una ventana sobre la pared del fondo, cálida */
    gradiente('ventana', [[0, 'var(--dorado-100)', 0.95], [0.55, 'var(--dorado-100)', 0.25], [1, 'var(--dorado-100)', 0]], false, true);
    var col = rgb(m.color);
    var madera = !mini && esMadera(col);
    if (madera) {
      var veta = el('pattern', { id: 'pl-veta-' + uid, width: 9, height: 60, patternUnits: 'userSpaceOnUse' }, defs);
      [['M1.5 0C2.6 15 0.8 30 1.9 45S2.4 58 1.6 60', 0.16], ['M5 0C4.2 18 6.1 33 5.2 46S4.6 56 5.3 60', 0.1], ['M7.6 0C8.2 12 7.1 26 7.9 60', 0.07]]
        .forEach(function (q) { el('path', { d: q[0], style: 'fill:none;stroke:rgb(18 29 49);stroke-width:0.7;stroke-opacity:' + q[1] }, veta); });
    }
    /* Capa de luz (y veta) sobre una cara ya pintada, con la misma forma */
    function vestir(pathD, padre, conVeta) {
      var g = [el('path', { d: pathD, class: 'pl-velo', style: 'fill:' + url('luz') }, padre)];
      if (conVeta && madera) g.push(el('path', { d: pathD, class: 'pl-velo', style: 'fill:' + url('veta') }, padre));
      return g;
    }

    /* — Losa: el piso de tablas — */
    caja(-MURO, SX + MURO, -MURO, FY, -5, 0, 'pl-losa', svg);
    if (!mini) {
      var tablas = el('g', { class: 'pl-tablas' }, svg), fila = 0, ANCHO_TABLA = 12;
      for (var yy = -MURO; yy < FY - 0.5; yy += ANCHO_TABLA, fila++) {
        var y2 = Math.min(FY, yy + ANCHO_TABLA);
        if (y2 < FY - 0.5) el('path', { d: camino([[-MURO, y2, 0], [SX + MURO, y2, 0]]) }, tablas);
        for (var xx = -MURO + 14 + (fila * 53) % 90; xx < SX + MURO - 6; xx += 96 + (fila % 3) * 14) {
          el('path', { d: camino([[xx, yy, 0], [xx, y2, 0]]) }, tablas);
        }
      }
    }

    /* — Paredes, con su zócalo y la luz de la ventana — */
    var paredes = el('g', { class: 'pl-paredes' + (hayVano ? '' : ' es-fantasma') + (d.error ? ' es-error' : '') }, svg);
    if (hayVano) {
      caja(-MURO, SX + MURO, -MURO, 0, 0, WH, 'pl-pared', paredes);
      var fondo = paredes.lastChild.previousSibling.previousSibling;
      caja(-MURO, 0, 0, VP, 0, WH, 'pl-pared', paredes);
      paredes.querySelectorAll('.pl-pared-tapa').forEach(function (t) { t.setAttribute('style', corte); });
      if (!mini) {
        el('path', { d: fondo.getAttribute('d'), class: 'pl-velo', style: 'fill:' + url('ventana') }, paredes);
        var rodapie = el('g', { class: 'pl-rodapie' }, svg);
        caja(0, SX, 0, 1.2, 0, 7, 'pl-rodapie', rodapie);
        caja(0, 1.2, 1.2, VP, 0, 7, 'pl-rodapie', rodapie);
      }
    } else {
      caja(0, SX, -MURO, 0, 0, WH, 'pl-pared', paredes);
    }

    /* — El mueble — */
    var r = {};
    ['FI', 'FD', 'TI', 'TD'].forEach(function (q) { r[q] = Math.min(d.esquinas[q] || 0, m.prof, m.ancho); });
    var c = contorno(mx, m.ancho, m.prof, r);
    var n = c.length, estantes = m.interior === 'estantes';
    var piso = elev === 0;
    var zb = piso ? ZOC : elev;                 /* donde empieza el cuerpo */
    var xa = mx + r.FI, xb = mx + m.ancho - r.FD, fy = m.prof;
    var hayFrente = xb - xa > 8;
    var gola = m.manija === 'gola';
    var zHueco = gola ? tope - 5 : tope - T;    /* techo del hueco, bajo la gola si la hay */
    var cajones = m.frente === 'Cajones';
    var corredizas = m.puerta === 'corredizas';

    /* Sombras: en el piso, alrededor de la base, y en la pared, a la derecha (y abajo si cuelga) */
    if (!mini) {
      var sombras = el('g', { class: 'pl-sombras', filter: url('difuso') }, svg);
      if (piso) cara(c.map(function (p) { return [p.x + 2.2, p.y + 2.8, 0]; }), 'pl-sombra', sombras);
      var x1 = mx + m.ancho - r.TD;
      if (hayVano ? x1 < SX - 1 : true) {
        cara([[x1 - 1, 0.6, elev + 2], [x1 - 1, 0.6, tope - 2], [x1 + 8, 0.6, tope - 10], [x1 + 8, 0.6, elev + 2]], 'pl-sombra', sombras);
      }
      if (!piso) cara([[mx + r.TI + 2, 0.6, elev], [x1, 0.6, elev], [x1 + 7, 0.6, elev - 8], [mx + r.TI + 8, 0.6, elev - 8]], 'pl-sombra', sombras);
    }

    var mueble = el('g', { class: 'pl-mueble' + (d.error ? ' es-error' : '') }, svg);

    /* Caras laterales de un contorno entre dos alturas. El frente recto puede llevar el hueco */
    function lados(cc, z0, z1, ajuste, padre, hueco) {
      var nn = cc.length, vis = [];
      for (var i = 0; i < nn; i++) {
        var a = cc[i], z = cc[(i + 1) % nn];
        var dx = z.x - a.x, dy = z.y - a.y, largo = Math.hypot(dx, dy);
        if (largo < 0.01) { vis.push(false); continue; }
        var nx = dy / largo, ny = -dx / largo;
        var ve = nx * VX + ny * VY > 0.001;
        vis.push(ve);
        if (!ve) continue;
        var curva = a.k && z.k === a.k && r[a.k];
        var t = curva && estantes && ajuste === 0 ? 0.52 : sombraDe(nx, ny) + ajuste;
        var relleno = tono(col, t);
        var dd = camino([[a.x, a.y, z0], [z.x, z.y, z0], [z.x, z.y, z1], [a.x, a.y, z1]], true);
        var esFrente = hueco && Math.abs(a.y - hueco.y) < 0.01 && Math.abs(z.y - hueco.y) < 0.01 && Math.abs(dx) > 8;
        if (esFrente) dd += camino([[hueco.x0, hueco.y, hueco.z0], [hueco.x1, hueco.y, hueco.z0], [hueco.x1, hueco.y, hueco.z1], [hueco.x0, hueco.y, hueco.z1]], true);
        el('path', { d: dd, class: 'pl-cara', 'fill-rule': 'evenodd', style: 'fill:' + relleno + ';stroke:' + relleno }, padre);
        if (!mini && ajuste === 0 && !curva) vestir(dd, padre, true).forEach(function (q) { q.setAttribute('fill-rule', 'evenodd'); });
      }
      return vis;
    }

    /* Zócalo, retirado del frente */
    if (piso) {
      var rz = {};
      ['FI', 'FD', 'TI', 'TD'].forEach(function (q) { rz[q] = Math.max(0, r[q] - 4); });
      lados(contorno(mx + (r.FI ? 0 : 0.6), m.ancho - (r.FI ? 0 : 0.6) - (r.FD ? 0 : 0.6), m.prof - 4, rz), 0, zb, 0.4, mueble);
    }

    /* Por dentro: fondo, costado, piso y lo que guarda cada módulo. Va antes de las caras: el frente
       tiene el hueco y lo de adentro se ve solo por ahí, cuando las puertas se abren */
    var X0 = xa + T, X1 = xb - T, Z0 = zb + T, Z1 = zHueco;
    if (hayFrente && !mini) {
      var adentro = el('g', { class: 'pl-adentro' }, mueble);
      var fondoIn = cara([[X0, T, Z0], [X1, T, Z0], [X1, T, Z1], [X0, T, Z1]], 'pl-cara', adentro, 'fill:' + tono(col, 0.36) + ';stroke:none');
      el('path', { d: fondoIn.getAttribute('d'), class: 'pl-velo', style: 'fill:' + url('hondo') }, adentro);
      var costadoIn = cara([[X0, T, Z0], [X0, fy, Z0], [X0, fy, Z1], [X0, T, Z1]], 'pl-cara', adentro, 'fill:' + tono(col, 0.5) + ';stroke:none');
      el('path', { d: costadoIn.getAttribute('d'), class: 'pl-velo', style: 'fill:' + url('hondo') }, adentro);
      cara([[X0, T, Z0], [X1, T, Z0], [X1, fy, Z0], [X0, fy, Z0]], 'pl-cara', adentro, 'fill:' + tono(col, 0.14) + ';stroke:none');
      if (!cajones) llenar(adentro);
    }

    /* Estante: el canto al frente y la tapa */
    function estante(x0, x1, z, padre) {
      var g = el('g', { class: 'pl-bloque' }, padre);
      cara([[x0, fy - 1.5, z - T], [x1, fy - 1.5, z - T], [x1, fy - 1.5, z], [x0, fy - 1.5, z]], 'pl-cara', g, 'fill:' + tono(col, 0.06) + ';stroke:' + tono(col, 0.3));
      cara([[x0, T, z], [x1, T, z], [x1, fy - 1.5, z], [x0, fy - 1.5, z]], 'pl-cara', g, 'fill:' + tono(col, -0.02) + ';stroke:' + tono(col, 0.22));
    }
    /* Vajilla y frascos sobre un estante, si entran */
    function cocina(x0, x1, z, alto, padre, i) {
      var yc = fy * 0.48, cosas = [];
      if (alto > 14 && x1 - x0 > 30) cosas.push(['platos', x0 + 13]);
      if (alto > 18 && x1 - x0 > 56) cosas.push(['frasco', x0 + 34], ['frasco', x0 + 44]);
      if (alto > 14 && x1 - x0 > 80) cosas.push([i % 2 ? 'platos' : 'taza', x1 - 14]);
      cosas.forEach(function (q) {
        if (q[0] === 'platos') {
          var hp = Math.min(10, alto * 0.4);
          for (var s = 0; s < 4; s++) cilindro(q[1], yc, 10.5, z + s * hp / 4, z + (s + 1) * hp / 4 - 0.4, [244, 242, 236], padre);
        } else if (q[0] === 'frasco') {
          var hf = Math.min(15, alto - 5);
          cilindro(q[1], yc + 4, 3.8, z, z + hf, [196, 207, 224], padre);
          cilindro(q[1], yc + 4, 3.9, z + hf, z + hf + 2, [176, 138, 85], padre);
        } else {
          cilindro(q[1], yc, 5.5, z, z + Math.min(8, alto * 0.4), [232, 227, 214], padre, tono([47, 59, 82], 0.1));
        }
      });
    }
    /* Ropa colgada, de perfil: cada prenda en un plano de costado */
    function ropa(x0, x1, zr, padre) {
      var yr = fy / 2;
      el('path', { d: camino([[x0, yr, zr], [x1, yr, zr]]), class: 'pl-barral' }, padre);
      var i = 0;
      for (var x = x0 + 5; x < x1 - 3; x += 6.5 + (i % 3) * 1.6, i++) {
        var largo = Math.min(zr - Z0 - 6, [72, 96, 64, 108, 80][i % 5]);
        var tela = rgb(TELAS[(i * 5) % TELAS.length]);
        var ancho = Math.min(17, yr - T - 1);
        el('path', { d: camino([[x, yr, zr + 1.8], [x, yr, zr - 2.4]]), class: 'pl-percha' }, padre);
        cara([[x, yr - 3.5, zr - 2.4], [x, yr + 3.5, zr - 2.4], [x, yr + ancho, zr - 7], [x, yr + ancho, zr - largo], [x, yr - ancho, zr - largo], [x, yr - ancho, zr - 7]],
          'pl-cara', padre, 'fill:' + tono(tela, 0.16) + ';stroke:' + tono(tela, 0.4));
      }
    }
    /* Ropa doblada o cajas en un estante */
    function pilas(x0, x1, z, alto, padre, cajas) {
      var paso = cajas ? 30 : 24, i = 0;
      for (var x = x0 + 3; x + paso - 4 < x1; x += paso + 3, i++) {
        var tela = cajas ? [196, 160, 112] : rgb(TELAS[(i * 3 + 1) % TELAS.length]);
        var h = Math.min(alto - 4, cajas ? 18 + (i % 2) * 6 : 12 + (i % 3) * 4);
        if (h < 6) continue;
        bloque(x, x + paso - 4, T + 4, fy - 6, z, z + h, tela, padre, true);
        if (!cajas) el('path', { d: camino([[x, fy - 6, z + h * 0.5], [x + paso - 4, fy - 6, z + h * 0.5]]), class: 'pl-pliegue' }, padre);
      }
    }
    function llenar(padre) {
      var tipo = m.tipo || '';
      var placar = /placar/.test(tipo), guardado = /guardado/.test(tipo);
      if (placar) {
        var dividir = X1 - X0 > 110, xd = dividir ? X0 + (X1 - X0) * 0.62 : X1;
        var zs = Z1 - 30;
        estante(X0, dividir ? xd - T / 2 : X1, zs, padre);
        pilas(X0, dividir ? xd - T / 2 : X1, zs, Z1 - zs, padre, true);
        ropa(X0, dividir ? xd - T / 2 : X1, zs - 8, padre);
        if (dividir) {
          var g = el('g', {}, padre);
          cara([[xd + T / 2, T, Z0], [xd + T / 2, fy, Z0], [xd + T / 2, fy, Z1], [xd + T / 2, T, Z1]], 'pl-cara', g, 'fill:' + tono(col, 0.42) + ';stroke:' + tono(col, 0.5));
          cara([[xd - T / 2, fy, Z0], [xd + T / 2, fy, Z0], [xd + T / 2, fy, Z1], [xd - T / 2, fy, Z1]], 'pl-cara', g, 'fill:' + tono(col, 0.08) + ';stroke:' + tono(col, 0.3));
          var niveles = Math.max(2, Math.round((Z1 - Z0) / 34));
          for (var s = 0; s < niveles; s++) {
            var z = Z0 + (Z1 - Z0) * s / niveles;
            if (s) estante(xd + T / 2, X1, z, padre);
            pilas(xd + T / 2, X1, z, (Z1 - Z0) / niveles, padre, false);
          }
        }
        return;
      }
      var huecos = Math.max(2, Math.round((Z1 - Z0) / 40));
      for (var j = 0; j < huecos; j++) {
        var zj = Z0 + (Z1 - Z0) * j / huecos, alto = (Z1 - Z0) / huecos - (j < huecos - 1 ? T : 0);
        if (j) estante(X0, X1, zj, padre);
        if (guardado) pilas(X0, X1, zj, alto, padre, j % 2 === 0);
        else cocina(X0, X1, zj, alto, padre, j);
      }
    }

    var hueco = hayFrente ? { y: fy, x0: X0, x1: X1, z0: Z0, z1: Z1 } : null;
    var visible = lados(c, zb, tope, 0, mueble, hueco);
    /* Estantes abiertos: los cantos de cada estante siguen la curva */
    if (estantes) {
      ['FI', 'FD', 'TI', 'TD'].forEach(function (q) {
        if (!r[q]) return;
        var arco = c.filter(function (p, j) { return p.k === q && (visible[j] || visible[(j - 1 + n) % n]); });
        if (arco.length < 2) return;
        var niveles = Math.max(2, Math.round(m.alto / 32));
        for (var s = 1; s < niveles; s++) {
          var zz = zb + (tope - zb) * s / niveles;
          el('path', { d: camino(arco.map(function (p) { return [p.x, p.y, zz]; })), class: 'pl-estante', style: 'stroke:' + tono(col, 0.02) }, mueble);
        }
      });
    }
    var tapa = cara(c.map(function (p) { return [p.x, p.y, tope]; }), 'pl-tapa', mueble, 'fill:' + tono(col, 0));
    if (madera) el('path', { d: tapa.getAttribute('d'), class: 'pl-velo', style: 'fill:' + url('veta') + ';opacity:0.6' }, mueble);
    if (!mini && hayFrente) el('path', { d: camino([[xa + 1, fy - 0.9, tope], [xb - 1, fy - 0.9, tope]]), class: 'pl-brillo' }, mueble);
    if (gola && hayFrente) {
      cara([[xa, fy, tope - 5], [xb, fy, tope - 5], [xb, fy, tope - 1.4], [xa, fy, tope - 1.4]], 'pl-gola', mueble);
      if (!mini) el('path', { d: camino([[xa, fy, tope - 1.4], [xb, fy, tope - 1.4]]), class: 'pl-brillo' }, mueble);
    }

    /* Contornos: la tapa, la base visible y las aristas verticales donde cambia la cara */
    el('path', { d: camino(c.map(function (p) { return [p.x, p.y, tope]; }), true), class: 'pl-arista' }, mueble);
    for (var i = 0; i < n; i++) {
      var prev = visible[(i - 1 + n) % n], este = visible[i];
      if (este) el('path', { d: camino([[c[i].x, c[i].y, zb], [c[(i + 1) % n].x, c[(i + 1) % n].y, zb]]), class: 'pl-arista' }, mueble);
      var quiebre = prev !== este || (este && prev && !c[i].k) || (estantes && c[i].borde && r[c[i].k] && (este || prev));
      if (quiebre) el('path', { d: camino([[c[i].x, c[i].y, zb], [c[i].x, c[i].y, tope]]), class: 'pl-arista' }, mueble);
    }

    /* — Frente: puertas o cajones, cada uno con su forma de abrir — */
    var items = [];
    var capa = el('g', { class: 'pl-frente' }, mueble);
    var hondoDispo = yVano + 8 - fy - DT;      /* lo que hay delante del mueble dentro del encuadre */
    var verManija = m.manija === 'vista';
    var zTope = gola ? tope - 5 - JUNTA : tope - JUNTA;
    function rellenoHoja(t) { return tono(col, t); }
    function nuevaHoja(clase, partes) {
      var g = el('g', { class: 'pl-hoja ' + clase, 'data-i': items.length }, capa);
      var o = { g: g };
      partes.forEach(function (p) { o[p] = el('path', { class: p === 'manija' ? 'pl-manija' : (p === 'luz' || p === 'veta' ? 'pl-velo' : 'pl-cara') }, g); });
      if (o.luz) o.luz.setAttribute('style', 'fill:' + url('luz'));
      if (o.veta) o.veta.setAttribute('style', 'fill:' + url('veta'));
      return o;
    }
    function poner(path, lista, t) {
      if (!lista) { path.setAttribute('d', ''); return; }
      path.setAttribute('d', camino(lista, true));
      if (t != null) { var f = rellenoHoja(t); path.style.fill = f; path.style.stroke = rellenoHoja(t + 0.22); }
    }
    if (hayFrente) {
      if (cajones) {
        var cant = 3, alturas = [0.3, 0.33, 0.37];      /* el de abajo, más hondo */
        var zz0 = zb, salida = Math.min(fy * 0.6, hondoDispo);
        alturas.forEach(function (fr, j) {
          var za = zz0 + JUNTA / 2, zt = zz0 + (zTope - zb) * fr - JUNTA / 2;
          zz0 += (zTope - zb) * fr;
          if (j === cant - 1) zt = zTope;
          var f = nuevaHoja('es-cajon', ['piso', 'trasera', 'izq', 'der', 'canto', 'frente', 'luz', 'veta', 'tapa', 'manija']);
          var bx0 = X0 + 1.2, bx1 = X1 - 1.2, bz0 = za + 2, bz1 = Math.max(bz0 + 6, zt - 4.5), by0 = 3;
          var sale = salida * [0.5, 0.74, 1][j];     /* abiertos en escalera: se ve adentro de cada uno */
          f.pintar = function (val) {
            var s = val * sale, y0 = by0 + s, yf = fy + s, abierto = s > 0.3;
            poner(f.piso, abierto ? [[bx0 + 1.2, y0 + 1.2, bz0 + 1.2], [bx1 - 1.2, y0 + 1.2, bz0 + 1.2], [bx1 - 1.2, yf, bz0 + 1.2], [bx0 + 1.2, yf, bz0 + 1.2]] : null, 0.3);
            poner(f.trasera, abierto ? [[bx0 + 1.2, y0 + 1.2, bz0 + 1.2], [bx1 - 1.2, y0 + 1.2, bz0 + 1.2], [bx1 - 1.2, y0 + 1.2, bz1], [bx0 + 1.2, y0 + 1.2, bz1]] : null, 0.24);
            poner(f.izq, abierto ? [[bx0 + 1.2, y0 + 1.2, bz0 + 1.2], [bx0 + 1.2, yf, bz0 + 1.2], [bx0 + 1.2, yf, bz1], [bx0 + 1.2, y0 + 1.2, bz1]] : null, 0.42);
            poner(f.der, abierto ? [[bx1, y0, bz0], [bx1, yf, bz0], [bx1, yf, bz1], [bx1, y0, bz1]] : null, 0.3);
            poner(f.canto, [[xb - JUNTA / 2, yf, za], [xb - JUNTA / 2, yf + DT, za], [xb - JUNTA / 2, yf + DT, zt], [xb - JUNTA / 2, yf, zt]], 0.28);
            var fr2 = [[xa + JUNTA / 2, yf + DT, za], [xb - JUNTA / 2, yf + DT, za], [xb - JUNTA / 2, yf + DT, zt], [xa + JUNTA / 2, yf + DT, zt]];
            poner(f.frente, fr2, 0.08);
            poner(f.luz, fr2); if (f.veta) poner(f.veta, madera ? fr2 : null);
            poner(f.tapa, [[xa + JUNTA / 2, yf, zt], [xb - JUNTA / 2, yf, zt], [xb - JUNTA / 2, yf + DT, zt], [xa + JUNTA / 2, yf + DT, zt]], -0.04);
            if (verManija && !mini) {
              var cx = (xa + xb) / 2, zm = zt - Math.min(6, (zt - za) * 0.3), yy0 = yf + DT, yy1 = yy0 + 2.4;
              f.manija.setAttribute('d', camino([[cx - 8, yy0, zm], [cx - 8, yy1, zm]]) + camino([[cx + 8, yy0, zm], [cx + 8, yy1, zm]]) + camino([[cx - 9, yy1, zm], [cx + 9, yy1, zm]]));
            }
          };
          f.orden = function () { return j; };
          f.peek = 0.14;
          items.push(f);
        });
      } else {
        var cantP = Math.max(1, Math.round((xb - xa) / (m.alto > 150 ? 55 : 48)));
        var pasoP = (xb - xa) / cantP;
        var deslizan = corredizas && cantP > 1;
        for (var jj = 0; jj < cantP; jj++) (function (j) {
          var x0 = xa + pasoP * j + JUNTA / 2, x1 = xa + pasoP * (j + 1) - JUNTA / 2;
          var z0 = zb + JUNTA, z1 = zTope, w = x1 - x0;
          var zm0 = elev > 0 ? z0 + 6 : z1 - 22, zm1 = elev > 0 ? z0 + 16 : z1 - 10;
          if (m.alto > 150) { zm0 = elev + m.alto * 0.45; zm1 = zm0 + 16; }
          var f = nuevaHoja(deslizan ? 'es-corrediza' : 'es-puerta', ['canto', 'bisagra', 'cara', 'luz', 'veta', 'tapa', 'manija']);
          if (deslizan) {
            /* Corredizas: dos rieles; las del riel de adelante pasan por delante de las de atrás */
            var adelante = j % 2 === 1, yb = fy + (adelante ? DT + 0.6 : 0);
            var dir = adelante ? -1 : (j < cantP - 1 ? 1 : -1), corre = pasoP - 2;
            f.pintar = function (val) {
              var dx = val * corre * dir, a0 = x0 + dx, a1 = x1 + dx;
              poner(f.canto, [[a1, yb, z0], [a1, yb + DT, z0], [a1, yb + DT, z1], [a1, yb, z1]], 0.28);
              var fr = [[a0, yb + DT, z0], [a1, yb + DT, z0], [a1, yb + DT, z1], [a0, yb + DT, z1]];
              poner(f.cara, fr, 0.08); poner(f.luz, fr); poner(f.veta, madera ? fr : null);
              poner(f.tapa, [[a0, yb, z1], [a1, yb, z1], [a1, yb + DT, z1], [a0, yb + DT, z1]], -0.04);
              poner(f.bisagra, null);
              var xm = adelante ? a0 + 5 : a1 - 5;
              if (verManija && !mini) f.manija.setAttribute('d', camino([[xm, yb + DT, zm0], [xm, yb + DT + 2.4, zm0]]) + camino([[xm, yb + DT, zm1], [xm, yb + DT + 2.4, zm1]]) + camino([[xm, yb + DT + 2.4, zm0 - 1], [xm, yb + DT + 2.4, zm1 + 1]]));
              else f.manija.setAttribute('d', camino([[xm, yb + DT + 0.05, zm0], [xm, yb + DT + 0.05, zm1]]));
            };
            f.orden = function () { return (adelante ? 100 : 0) + j; };
            f.peek = 6 / corre;
          } else {
            /* Batiente: gira sobre la bisagra del lado contrario a la manija */
            var izq = cantP === 1 || j % 2 === 0;       /* bisagra a la izquierda */
            var s = izq ? 1 : -1, xh = izq ? x0 : x1;
            var amax = Math.min(80, Math.asin(Math.min(1, hondoDispo / w)) / GRA) * GRA;
            var centro = [xh, fy];
            f.pintar = function (val) {
              var th = val * amax, u = [s * Math.cos(th), Math.sin(th)], nn = izq ? [-Math.sin(th), Math.cos(th)] : [Math.sin(th), Math.cos(th)];
              var A = [xh, fy], B = [xh + w * u[0], fy + w * u[1]];
              var A2 = [A[0] + DT * nn[0], A[1] + DT * nn[1]], B2 = [B[0] + DT * nn[0], B[1] + DT * nn[1]];
              var afuera = nn[0] * VX + nn[1] * VY > 0;
              /* el canto libre, el de la bisagra (si se ve) */
              var libreVe = u[0] * VX + u[1] * VY > 0;
              poner(f.canto, libreVe ? [[B[0], B[1], z0], [B2[0], B2[1], z0], [B2[0], B2[1], z1], [B[0], B[1], z1]] : null, sombraDe(u[0], u[1]));
              poner(f.bisagra, !libreVe ? [[A[0], A[1], z0], [A2[0], A2[1], z0], [A2[0], A2[1], z1], [A[0], A[1], z1]] : null, sombraDe(-u[0], -u[1]));
              var fr = afuera ? [[A2[0], A2[1], z0], [B2[0], B2[1], z0], [B2[0], B2[1], z1], [A2[0], A2[1], z1]]
                : [[A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], [A[0], A[1], z1]];
              poner(f.cara, fr, afuera ? sombraDe(nn[0], nn[1]) : sombraDe(-nn[0], -nn[1]) + 0.04);
              poner(f.luz, fr); poner(f.veta, madera ? fr : null);
              poner(f.tapa, [[A[0], A[1], z1], [B[0], B[1], z1], [B2[0], B2[1], z1], [A2[0], A2[1], z1]], -0.04);
              centro = [(A[0] + B2[0]) / 2, (A[1] + B2[1]) / 2];
              if (!mini && afuera && verManija) {
                var Q = [xh + (w - 5) * u[0] + DT * nn[0], fy + (w - 5) * u[1] + DT * nn[1]], Q2 = [Q[0] + 2.4 * nn[0], Q[1] + 2.4 * nn[1]];
                f.manija.setAttribute('d', camino([[Q[0], Q[1], zm0], [Q2[0], Q2[1], zm0]]) + camino([[Q[0], Q[1], zm1], [Q2[0], Q2[1], zm1]]) + camino([[Q2[0], Q2[1], zm0 - 1], [Q2[0], Q2[1], zm1 + 1]]));
              } else f.manija.setAttribute('d', '');
            };
            f.orden = function () { return centro[0] * VX + centro[1] * VY; };
            f.peek = 13 * GRA / amax;
          }
          items.push(f);
        })(jj);
      }
    }
    if (m.manija === 'push' && hayFrente && !mini) items.forEach(function (f) { f.manija.setAttribute('class', 'pl-sin-manija'); });

    var est = estadoDe(svg);
    if (!mini) {
      if (est.items.length !== items.length) {
        est.vals = items.map(function () { return est.abierto ? 1 : 0; });
        est.obj = est.vals.slice();
        est.anims = {};
      }
      est.items = items; est.capa = capa; est.svg = svg;
      items.forEach(function (f, i) { f.pintar(est.vals[i] || 0); });
      ordenar(est);
      escuchar(svg, est);
    } else items.forEach(function (f) { f.pintar(0); });

    /* Pared derecha, baja: está delante del costado del mueble */
    if (hayVano) {
      var baja = el('g', { class: 'pl-paredes' + (d.error ? ' es-error' : '') }, svg);
      caja(SX, SX + MURO, 0, VP, 0, 8, 'pl-pared', baja);
      baja.querySelector('.pl-pared-tapa').setAttribute('style', corte);
    }

    var esquinas = {
      FI: P(mx, m.prof, tope), FD: P(mx + m.ancho, m.prof, tope), TI: P(mx, 0, tope), TD: P(mx + m.ancho, 0, tope)
    };
    Object.defineProperty(esquinas, 'abrible', { value: !mini && items.length > 0 });
    if (mini) return esquinas;
    marcar(est);

    /* Radio: una sola vez, en la tapa, junto a la primera curva que se ve */
    var curvaVista = ['FD', 'FI', 'TD', 'TI'].filter(function (q) { return r[q]; })[0];
    if (curvaVista) {
      var rr = r[curvaVista], izq = curvaVista.charAt(1) === 'I', fr = curvaVista.charAt(0) === 'F';
      var ccx = izq ? mx + rr : mx + m.ancho - rr, ccy = fr ? m.prof - rr : rr;
      var ang = (izq ? (fr ? 135 : 225) : (fr ? 45 : 315)) * Math.PI / 180;
      var g = el('g', { class: 'pl-radio' }, svg);
      var p0 = P(ccx, ccy, tope), p1 = P(ccx + rr * Math.cos(ang), ccy + rr * Math.sin(ang), tope);
      el('line', { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1] }, g);
      el('circle', { cx: p0[0], cy: p0[1], r: 2 }, g);
      el('text', { x: p0[0], y: p0[1] - 7, 'text-anchor': 'middle' }, g, 'R ' + cm(d.esquinas[curvaVista]));
    }

    /* — Cotas doradas: el mueble, el vano, la profundidad y el alto — */
    var cotas = el('g', { class: 'pl-cotas' }, svg);
    /* El número va a lo largo de la línea, derecho, del lado de afuera (lado: 1 o -1) */
    function cota(a3, b3, texto, lado, clase, ext) {
      var g = el('g', { class: 'pl-cota' + (clase ? ' ' + clase : '') }, cotas);
      var a = P(a3[0], a3[1], a3[2]), z = P(b3[0], b3[1], b3[2]);
      (ext || []).forEach(function (e) { el('path', { d: camino(e), class: 'pl-guia' }, g); });
      el('line', { x1: a[0], y1: a[1], x2: z[0], y2: z[1] }, g);
      var ux = z[0] - a[0], uy = z[1] - a[1], l = Math.hypot(ux, uy) || 1;
      ux /= l; uy /= l;
      var tx = (ux - uy) * 4, ty = (uy + ux) * 4;
      [a, z].forEach(function (q) { el('line', { x1: q[0] - tx, y1: q[1] - ty, x2: q[0] + tx, y2: q[1] + ty, class: 'pl-tic' }, g); });
      var ang = Math.atan2(uy, ux) / GRA;
      if (ang > 90) ang -= 180; else if (ang < -90) ang += 180;
      var nx = -Math.sin(ang * GRA) * lado * 10, ny = Math.cos(ang * GRA) * lado * 10;
      var cx = (a[0] + z[0]) / 2 + nx, cy = (a[1] + z[1]) / 2 + ny;
      el('text', { x: cx, y: cy, 'text-anchor': 'middle', 'dominant-baseline': 'central',
        transform: 'rotate(' + ang.toFixed(1) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')' }, g, texto);
      return g;
    }
    var igual = hayVano && Math.abs(SX - m.ancho) < 0.5;
    /* Sin vano no hay medida que mostrar: el mueble se ve, pero su ancho sale del vano */
    if (hayVano && !igual) {
      cota([mx, yMueble, 0], [mx + m.ancho, yMueble, 0], 'Mueble ' + cm(m.ancho) + ' cm', -1, d.error ? 'es-error' : '',
        [[[mx, m.prof, elev], [mx, yMueble + 3, 0]], [[mx + m.ancho, m.prof, elev], [mx + m.ancho, yMueble + 3, 0]]]);
    }
    if (hayVano) {
      cota([0, yVano, 0], [SX, yVano, 0], (igual ? 'Vano y mueble ' : 'Vano ') + cm(SX) + ' cm', 1, d.error ? 'es-error' : '',
        [[[0, VP, 0], [0, yVano + 3, 0]], [[SX, VP, 0], [SX, yVano + 3, 0]]]);
    }
    if (v.prof > 0) {
      cota([xProf, 0, 0], [xProf, VP, 0], 'Prof. ' + cm(VP) + ' cm', 1, '',
        [[[SX + MURO, 0, 0], [xProf + 3, 0, 0]], [[SX + MURO, VP, 0], [xProf + 3, VP, 0]]]);
    }
    if (v.alto > 0) {
      var ga = cota([-MURO - 12, VP, 0], [-MURO - 12, VP, WH], 'Alto ' + cm(v.alto) + ' cm', -1, '',
        [[[-MURO, VP, 0], [-MURO - 15, VP, 0]], [[-MURO, VP, WH], [-MURO - 15, VP, WH]]]);
      if (cortada) {
        var q0 = P(-MURO - 12, VP, WH), q1 = P(-MURO - 12, VP, WH + Math.min(30, v.alto - WH));
        el('line', { x1: q0[0], y1: q0[1], x2: q1[0], y2: q1[1], class: 'pl-sigue' }, ga);
      }
    }
    return esquinas;
  }

  /* — Movimiento de las hojas — */
  /* Las que están más cerca del que mira se dibujan últimas (cambia mientras giran) */
  function ordenar(est) {
    var lista = est.items.slice().sort(function (a, b) { return a.orden() - b.orden(); });
    var actual = Array.prototype.slice.call(est.capa.children);
    if (lista.some(function (f, i) { return actual[i] !== f.g; })) lista.forEach(function (f) { est.capa.appendChild(f.g); });
  }
  function marcar(est) {
    var algo = est.vals.some(function (x) { return x > 0.2; });
    est.svg.classList.toggle('es-abierto', algo);
  }
  function cuadro(ahora) {
    var est = this, sigue = false;
    Object.keys(est.anims).forEach(function (i) {
      var a = est.anims[i], f = est.items[i];
      if (!f) { delete est.anims[i]; return; }
      var p = (ahora - a.t0) / a.dur;
      if (p < 0) { sigue = true; return; }
      var val = p >= 1 ? a.hasta : a.desde + (a.hasta - a.desde) * a.curva(p);
      est.vals[i] = val; f.pintar(val);
      if (p >= 1) delete est.anims[i]; else sigue = true;
    });
    ordenar(est); marcar(est);
    est.raf = sigue ? requestAnimationFrame(cuadro.bind(est)) : 0;
  }
  function mover(est, i, hasta, dur, demora, curva) {
    var desde = est.vals[i] || 0;
    if (reducido() || Math.abs(hasta - desde) < 0.001) {
      delete est.anims[i]; est.vals[i] = hasta; est.items[i].pintar(hasta);
      return;
    }
    /* Si estaba en movimiento, sigue desde donde está: no salta ni vuelve a empezar */
    est.anims[i] = { desde: desde, hasta: hasta, dur: dur * Math.max(0.35, Math.abs(hasta - desde)), t0: performance.now() + demora, curva: curva };
    if (!est.raf) est.raf = requestAnimationFrame(cuadro.bind(est));
  }
  function terminar(est) { ordenar(est); marcar(est); }
  /* Abrir: una tras otra, con pausas que se acortan (una ola, no una fila). Cerrar: todas juntas, más corto */
  function abrir(svg, abierto) {
    var est = estadoDe(svg);
    est.abierto = !!abierto;
    var orden = est.items.map(function (f, i) { return i; });
    if (est.items[0] && /es-cajon/.test(est.items[0].g.getAttribute('class'))) orden.reverse();   /* cajones: de arriba hacia abajo */
    var demora = 0;
    orden.forEach(function (i, n) {
      est.obj[i] = abierto ? 1 : 0;
      if (abierto) { mover(est, i, 1, 620, demora, CURVA_ABRE); demora += Math.max(22, 70 - n * 16); }
      else mover(est, i, 0, 380, 0, CURVA_RESP);
    });
    if (reducido()) terminar(est);
  }
  function avisar(svg, est) {
    var todas = est.obj.length > 0 && est.obj.every(function (o) { return o === 1; });
    est.abierto = todas;
    svg.dispatchEvent(new CustomEvent('plano:estado', { detail: { abierto: todas } }));
  }
  function escuchar(svg, est) {
    if (est.oyentes) return;
    est.oyentes = true;
    var fino = window.matchMedia ? matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };
    function hoja(e) { var h = e.target.closest && e.target.closest('.pl-hoja'); return h ? Number(h.getAttribute('data-i')) : -1; }
    svg.addEventListener('click', function (e) {
      var i = hoja(e);
      if (i < 0 || !est.items[i]) return;
      var abrirla = est.obj[i] !== 1;
      est.obj[i] = abrirla ? 1 : 0;
      mover(est, i, est.obj[i], abrirla ? 620 : 380, 0, abrirla ? CURVA_ABRE : CURVA_RESP);
      if (reducido()) terminar(est);
      avisar(svg, est);
    });
    /* Al señalar una hoja cerrada, se entreabre apenas: invita a tocarla */
    svg.addEventListener('pointerover', function (e) {
      if (!fino.matches || reducido()) return;
      var i = hoja(e);
      if (i < 0 || est.obj[i] !== 0 || !est.items[i]) return;
      mover(est, i, est.items[i].peek, 260, 0, CURVA_RESP);
    });
    svg.addEventListener('pointerout', function (e) {
      var i = hoja(e);
      if (i < 0 || est.obj[i] !== 0 || !est.items[i]) return;
      var destino = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.pl-hoja');
      if (destino && Number(destino.getAttribute('data-i')) === i) return;
      mover(est, i, 0, 220, 0, CURVA_RESP);
    });
  }

  window.MassonePlano = { dibujar: dibujar, abrir: abrir };
})();
