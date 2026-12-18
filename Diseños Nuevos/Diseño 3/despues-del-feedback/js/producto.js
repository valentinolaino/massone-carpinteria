/* Página del mueble: producto.html?p=home-rack
   Distribución: la foto manda (columna ancha, con miniaturas); a la derecha, nombre, descripción,
   precio grande y, debajo del precio, cada elección en un desplegable propio. Abajo, medidas y entrega.
   Las opciones son las que pidió el cliente: medida, frente (puertas o cajones, cajones hasta 120 cm),
   cajón interno, manija, color, terminación curva (Home; no va con colores con veta), forma, radio
   y lado del módulo curvo, tipo de puerta del placar y detalles de hasta 40 palabras.
   En Massone Módulo, además, el bloque «Tu vano y las esquinas»: las tres medidas del vano y un plano
   en planta (plano.js) donde se tocan las esquinas que van curvas.
   PRECIOS DE EJEMPLO. */
(function () {
  'use strict';
  var DATOS = window.MassoneProductos;
  var D = window.MassoneDesplegable;
  var raiz = document.querySelector('[data-producto-pagina]');
  if (!DATOS || !D || !raiz) return;
  var caja = raiz.querySelector('.envoltura');
  var id = new URLSearchParams(location.search).get('p');
  var p = DATOS.productos[id];
  var FOTOS = 'assets/img/fotos/';
  function forma(f) { return (DATOS.proporciones[f] || 1.5) < 1 ? 'vertical' : 'horizontal'; }
  var MAX_CAJON = 120;
  var MAX_PALABRAS = 40;

  function pesos(v) { return '$ ' + Math.round(v).toLocaleString('es-AR'); }
  function mas(v) { return v ? '+ ' + pesos(v) : ''; }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  var ICONO_OK = '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICONO_BOLSA = '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 7h12l-1 13H7L6 7zM9 7V6a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';

  if (!p) {
    caja.innerHTML = '<h1 class="titulo-1">No encontramos ese mueble</h1>' +
      '<p class="bajada">Puede que el enlace esté incompleto. Elegilo desde el catálogo:</p>' +
      '<div class="checkout__vacio-acciones"><a class="boton" href="massone-home.html">Massone Home</a>' +
      '<a class="boton boton--borde" href="massone-modulo.html">Massone Módulo</a></div>';
    return;
  }

  /* — Opciones — */
  var EXTRA = {
    cajon: 24000,
    manija: { vista: 0, push: 9000, gola: 14000 },
    terminacion: 22000,
    forma: { esquina: 0, semicirculo: 38000, isla: 64000 },
    puerta: { batientes: 0, corredizas: 45000 }
  };
  /* Curvas y vano de Massone Módulo. DATOS A CONFIRMAR CON MASSONE: se cambian solo acá. */
  var CURVA = {
    radios: [20, 25, 30, 40, 50],   /* radios que fabrica Massone, en cm; el primero es el mínimo */
    porEsquina: 22000,              /* precio de ejemplo por cada esquina curva */
    /* Profundidad de cada módulo, de referencia: sirve para el plano y para ver si el radio entra */
    profundidad: {
      'modulo-bajo-mesada': 58, 'modulo-alacena': 33, 'modulo-columna': 58, 'modulo-curvo': 58,
      'modulo-placar-estandar': 60, 'modulo-placar-vano': 60, 'modulo-guardado': 45
    },
    /* Alto de cada módulo, de referencia, solo para dibujarlo (el placar a medida toma el alto del vano) */
    alto: {
      'modulo-bajo-mesada': 86, 'modulo-alacena': 70, 'modulo-columna': 220, 'modulo-curvo': 86,
      'modulo-placar-estandar': 240, 'modulo-placar-vano': 240, 'modulo-guardado': 90
    },
    /* A qué altura del piso se cuelga (solo la alacena) */
    elevacion: { 'modulo-alacena': 150 },
    /* Los que pueden quedar sueltos (isla, península) y curvar también las esquinas del fondo.
       Los demás van contra la pared: solo se curvan las del frente. */
    conFondo: ['modulo-bajo-mesada'],
    interior: [
      { valor: 'cerrada', texto: 'Panel curvo cerrado' },
      { valor: 'estantes', texto: 'Estantes abiertos' }
    ]
  };
  var VANO = { min: 10, max: 600 };   /* medidas aceptadas del vano, en cm */
  var linea = DATOS.lineas[p.linea];
  var ops = p.opciones || [];
  var medidas = Object.keys(p.medidas);
  var vano = /^hasta/.test(medidas[0]);
  var ancho = function (m) { return vano ? Number(m.replace(/\D/g, '')) : Number(m); };
  var tieneCajones = p.frentes.indexOf('Cajones') >= 0;
  var soloCajones = p.frentes.length === 1 && p.frentes[0] === 'Cajones';

  document.title = p.nombre + ' · ' + linea.nombre + ' · Carpintería Massone';
  document.body.setAttribute('data-linea', p.linea);

  var miniaturas = p.fotos.length > 1 ? '<div class="pdp__minis" role="group" aria-label="Fotos del mueble">' + p.fotos.map(function (f, i) {
    return '<button type="button" class="pdp__mini" data-foto="' + f + '" aria-pressed="' + (i === 0) + '" aria-label="Foto ' + (i + 1) + ' de ' + p.fotos.length + '">' +
      '<img src="' + FOTOS + f + '-720.jpg" alt="" width="120" height="90"></button>';
  }).join('') + '</div>' : '';
  var entrega = p.linea === 'home'
    ? ['Llega armado, listo para usar', 'Sin instalación', 'Envío a domicilio o retiro en el taller']
    : ['Llega desarmado, listo para armar', 'Colocación opcional: la elegís al finalizar el pedido', 'Envío a domicilio o retiro en el taller'];

  var conPlano = p.linea === 'modulo';
  /* Volver al catálogo de origen, con el filtro que tenía (tienda.js lo guarda al abrir un mueble) */
  var origen = null;
  try { origen = JSON.parse(sessionStorage.getItem('massone-origen')); } catch (e) { origen = null; }
  var conFiltro = origen && origen.pagina === linea.pagina && origen.tipo;
  var ICONO_VOLVER = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="volver__punta" d="M17 12H5.5M10 7l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  caja.innerHTML =
    '<a class="volver" href="' + linea.pagina + (conFiltro ? '?tipo=' + encodeURIComponent(origen.tipo) : '') + '">' +
      '<span class="volver__flecha">' + ICONO_VOLVER + '</span>' +
      '<span class="volver__texto">Volver a <strong>' + esc(linea.nombre) + '</strong>' + (conFiltro ? '<span class="volver__filtro">, ' + esc(origen.tipo) + '</span>' : '') + '</span></a>' +
    '<div class="pdp' + (conPlano ? ' pdp--plano' : '') + '">' +
      '<div class="pdp__galeria">' +
        '<div class="pdp__vista" data-forma="' + forma(p.fotos[0]) + '" style="--ar:' + (DATOS.proporciones[p.fotos[0]] || 1.5) + '">' +
        '<figure class="foto pdp__foto"><img class="pdp__img" src="' + FOTOS + p.fotos[0] + '-1400.jpg" srcset="' + FOTOS + p.fotos[0] + '-720.jpg 720w, ' + FOTOS + p.fotos[0] + '-1400.jpg 1400w" ' +
          'sizes="(max-width: 900px) 100vw, 60vw" alt="' + esc(p.alt) + ' (foto de ejemplo)">' +
          '<figcaption class="foto__nota">Foto de ejemplo</figcaption></figure>' +
        miniaturas + '</div>' +
        (conPlano ? '<div data-plano-figura></div>' : '') +
      '</div>' +
      '<div class="pdp__compra">' +
        '<span class="etiqueta-linea etiqueta-linea--' + p.linea + '">' + esc(linea.nombre) + '</span>' +
        '<h1 class="pdp__titulo">' + esc(p.nombre) + '</h1>' +
        '<p class="pdp__descripcion">' + esc(p.descripcion || p.resumen) + '</p>' +
        '<div class="pdp__precio" aria-live="polite"><strong data-precio></strong><span class="pdp__precio-nota" data-precio-nota></span></div>' +
        '<form class="pdp__form" data-ficha novalidate>' +
          (conPlano ? '<div data-vano></div>' : '') +
          '<div class="pdp__opciones" data-opciones></div>' +
          '<p class="pdp__aviso" data-aviso role="status" aria-live="polite"></p>' +
          (conPlano ? '<div data-esquinas></div>' : '') +
          '<div class="campo pdp__detalles">' +
            '<label for="detalles">Detalles <span class="campo__opc">(opcional, hasta ' + MAX_PALABRAS + ' palabras)</span></label>' +
            '<textarea class="entrada" id="detalles" name="detalles" rows="2" aria-describedby="detalles-cuenta" placeholder="' +
              (p.linea === 'modulo' ? 'Algo más que tengamos que saber: una columna, un enchufe, el zócalo' : 'Algo que tengamos que saber de este mueble') + '"></textarea>' +
            '<span class="contador" id="detalles-cuenta" aria-live="polite">0 de ' + MAX_PALABRAS + ' palabras</span>' +
          '</div>' +
          '<div class="pdp__comprar">' +
            '<div class="cantidad cantidad--grande" role="group" aria-label="Cantidad">' +
              '<button type="button" data-menos aria-label="Uno menos">−</button>' +
              '<span class="cantidad__n" data-cantidad aria-live="polite">1</span>' +
              '<button type="button" data-mas aria-label="Uno más">+</button>' +
            '</div>' +
            '<button class="boton pdp__agregar" type="submit">' + ICONO_BOLSA + '<span class="boton__texto">Agregar al carrito</span></button>' +
          '</div>' +
        '</form>' +
        '<ul class="lista-ok pdp__entrega">' + entrega.map(function (t) { return '<li>' + ICONO_OK + '<span>' + t + '</span></li>'; }).join('') + '</ul>' +
        '<p class="nota-precios">Precios de ejemplo. Sin pagos en la web: confirmás el pedido por WhatsApp o mail.</p>' +
      '</div>' +
    '</div>' +
    '<section class="pdp__medidas" aria-labelledby="t-medidas">' +
      '<h2 id="t-medidas" class="titulo-2">Medidas</h2>' +
      '<dl class="cotas">' +
        '<div><dt>Ancho</dt><dd data-cota-ancho></dd></div>' +
        '<div><dt>Alto</dt><dd><span class="a-confirmar">[a confirmar]</span></dd></div>' +
        '<div><dt>Profundidad</dt><dd><span class="a-confirmar">[a confirmar]</span></dd></div>' +
      '</dl>' +
      '<p class="pdp__medidas-nota">' + (vano
        ? 'Es a medida de tu vano: lo fabricamos con las medidas de tu vano y, antes de cortar, las confirmamos con vos o vamos a medir.'
        : 'Medidas estándar de 60, 90, 120 y 180 cm, programadas en el centro de trabajo CNC: se repiten igual en cada pedido.') + '</p>' +
    '</section>';

  /* — Desplegables — */
  var cont = caja.querySelector('[data-opciones]');
  var aviso = caja.querySelector('[data-aviso]');
  var sel = {};
  function agregarCampo(clave, cfg, ancha, destino) {
    sel[clave] = D.crear(Object.assign({ id: 'op-' + clave, alCambiar: actualizar }, cfg));
    if (ancha) sel[clave].el.classList.add('desplegable--ancha');
    (destino || cont).appendChild(sel[clave].el);
  }

  function opcionesMedida() {
    var cajones = sel.frente && sel.frente.valor() === 'Cajones';
    var va = plano ? medidaVano('ancho') : null;
    var conVano = vanoValido(va);
    /* Con el vano cargado: el placar a medida toma el rango que le corresponde; los demás, solo los anchos que entran */
    var rango = conVano && vano ? medidas.filter(function (m) { return ancho(m) >= va; })[0] : null;
    var minimo = ancho(medidas[0]);
    return medidas.map(function (m) {
      var porCajon = (cajones || soloCajones) && ancho(m) > MAX_CAJON;
      var porVano = conVano && (vano ? m !== rango : (va >= minimo && ancho(m) > va));
      return { valor: m, texto: vano ? 'Vano ' + m + ' cm' : m + ' cm', nota: pesos(p.medidas[m]), desactivada: porCajon || porVano,
        motivo: porCajon ? 'Con cajones, hasta 120 cm' : (vano ? 'Tu vano va en otro rango' : 'No entra en tu vano') };
    });
  }
  function opcionesFrente() {
    var m = sel.medida ? sel.medida.valor() : medidas[0];
    return p.frentes.map(function (f) {
      /* Con el vano, el ancho se acomoda a los cajones (hasta 120 cm): no hace falta bloquearlos */
      return { valor: f, texto: f, desactivada: !conPlano && f === 'Cajones' && ancho(m) > MAX_CAJON, motivo: 'Hasta 120 cm de ancho' };
    });
  }
  function opcionesColor() {
    var curva = (sel.terminacion && sel.terminacion.valor() === 'curva') || (plano && listaEsquinas().length > 0);
    return DATOS.colores.map(function (c) {
      var veta = c.id === 'roble' || c.id === 'nogal';
      return { valor: c.nombre, texto: c.nombre, muestra: c.id, desactivada: curva && veta, motivo: sel.terminacion ? 'No va con terminación curva' : 'No va con curvas' };
    });
  }

  var plano = null;   /* el bloque del vano y las esquinas; se arma más abajo, solo en Massone Módulo */
  var prof = CURVA.profundidad[id] || 58;
  /* En Massone Módulo el ancho se escribe una sola vez: el del vano. El ancho del módulo no se pide:
     sale del vano (el más ancho que entra, o el rango de precio del placar a medida) y se muestra como
     resultado debajo de las medidas. El desplegable queda oculto y solo guarda ese valor */
  agregarCampo('medida', { rotulo: (p.etiquetaMedida || 'Medida') + ' (ancho)', opciones: opcionesMedida(),
    valor: medidas[conPlano ? 0 : Math.min(1, medidas.length - 1)] });
  if (conPlano) sel.medida.el.hidden = true;
  if (ops.indexOf('forma') >= 0) agregarCampo('forma', { rotulo: 'Forma', opciones: [
    { valor: 'esquina', texto: 'Esquina curva' }, { valor: 'semicirculo', texto: 'Semicírculo', nota: mas(EXTRA.forma.semicirculo) },
    { valor: 'isla', texto: 'Isla', nota: mas(EXTRA.forma.isla) }] });
  if (ops.indexOf('radio') >= 0) agregarCampo('radio', { rotulo: 'Radio de la curva', opciones: opcionesRadio(), valor: String(CURVA.radios[Math.min(2, CURVA.radios.length - 1)]) });
  if (ops.indexOf('lado') >= 0) agregarCampo('lado', { rotulo: 'Lado de la curva', opciones: [{ valor: 'izquierdo', texto: 'Izquierdo' }, { valor: 'derecho', texto: 'Derecho' }] });
  if (ops.indexOf('frente') >= 0 && p.frentes.length > 1) agregarCampo('frente', { rotulo: 'Frente', opciones: opcionesFrente(), valor: p.frentes[0] });
  if (ops.indexOf('cajon') >= 0) agregarCampo('cajon', { rotulo: 'Cajón interno', opciones: [{ valor: 'no', texto: 'Sin cajón interno' }, { valor: 'si', texto: 'Con cajón interno', nota: mas(EXTRA.cajon) }] });
  if (ops.indexOf('puerta') >= 0) agregarCampo('puerta', { rotulo: 'Puertas', describe: 'nota-puerta', opciones: [
    { valor: 'batientes', texto: 'Batientes' }, { valor: 'corredizas', texto: 'Corredizas', nota: mas(EXTRA.puerta.corredizas) }] });
  if (ops.indexOf('manija') >= 0) agregarCampo('manija', { rotulo: 'Manija', opciones: [
    { valor: 'vista', texto: 'Manija vista' }, { valor: 'push', texto: 'Oculta (push)', nota: mas(EXTRA.manija.push) },
    { valor: 'gola', texto: 'Gola', nota: mas(EXTRA.manija.gola) }] });
  if (ops.indexOf('terminacion') >= 0) agregarCampo('terminacion', { rotulo: 'Terminación', opciones: [
    { valor: 'recta', texto: 'Recta' }, { valor: 'curva', texto: 'Curva', nota: mas(EXTRA.terminacion) }] });
  agregarCampo('color', { rotulo: 'Color', opciones: opcionesColor(), valor: DATOS.colores[0].nombre }, true);

  /* — Tu vano y las esquinas (Massone Módulo) —
     El formulario pide primero las tres medidas del vano, una sola vez: con el ancho del vano se elige
     solo el ancho del módulo (o el rango del placar a medida). Al final, las esquinas: rectas o curvas,
     cuáles, el radio y qué va adentro. El plano isométrico (plano.js) vive debajo de las fotos y se
     redibuja con cada cambio; en el celular, cuando queda fuera de la pantalla, lo acompaña una
     miniatura. El Módulo curvo trae la curva en su forma: mismo plano y mismos radios, sin elegir esquinas. */
  var esCurvo = !!sel.forma;
  var NOMBRES = { FI: 'frente izquierda', FD: 'frente derecha', TI: 'fondo izquierda', TD: 'fondo derecha' };
  var LEER = { FI: 'Esquina del frente, a la izquierda', FD: 'Esquina del frente, a la derecha', TI: 'Esquina del fondo, a la izquierda', TD: 'Esquina del fondo, a la derecha' };
  var ESQUINAS = CURVA.conFondo.indexOf(id) >= 0 ? ['FI', 'FD', 'TI', 'TD'] : ['FI', 'FD'];
  var estado = { curvas: false, esquinas: { FI: false, FD: true, TI: false, TD: false }, revisar: false };

  function cmTexto(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
  function enLista(l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1]; }
  function medidaVano(k) {
    var t = plano.medidas[k].value.trim().replace(',', '.');
    if (!t) return null;
    var n = Number(t);
    return isFinite(n) ? n : NaN;
  }
  function vanoValido(n) { return n != null && !isNaN(n) && n >= VANO.min && n <= VANO.max; }
  function vanoOk(k) { var n = plano ? medidaVano(k) : null; return vanoValido(n) ? n : 0; }
  function anchoModulo() {
    var va = vanoOk('ancho');
    return vano && va && va <= ancho(medidas[medidas.length - 1]) ? va : ancho(v('medida'));
  }
  function altoModulo() { return vano && vanoOk('alto') ? vanoOk('alto') : (CURVA.alto[id] || 86); }
  function listaEsquinas() {
    if (esCurvo) {
      var l = v('lado') === 'izquierdo' ? 'I' : 'D';
      return v('forma') === 'isla' ? ['FI', 'FD'] : v('forma') === 'semicirculo' ? ['F' + l, 'T' + l] : ['F' + l];
    }
    return estado.curvas ? ['FI', 'FD', 'TI', 'TD'].filter(function (k) { return ESQUINAS.indexOf(k) >= 0 && estado.esquinas[k]; }) : [];
  }
  function radioCurva() { return esCurvo && v('forma') === 'semicirculo' ? prof / 2 : Number(v('radio')); }
  /* Un radio entra si dos curvas del mismo lado no se pisan: la profundidad y el ancho alcanzan */
  function entraRadio(r, lista, w) {
    function n(a, b) { return (lista.indexOf(a) >= 0) + (lista.indexOf(b) >= 0); }
    var ok = true;
    [['FI', 'TI', prof], ['FD', 'TD', prof], ['FI', 'FD', w], ['TI', 'TD', w]].forEach(function (par) {
      var k = n(par[0], par[1]);
      if ((k === 2 && r > par[2] / 2) || (k === 1 && r > par[2])) ok = false;
    });
    return ok;
  }
  function opcionesRadio() {
    var lista = sel.forma ? ['FD'] : [];
    if (plano) lista = esCurvo && v('forma') === 'semicirculo' ? [] : listaEsquinas();
    var w = sel.medida ? anchoModulo() : ancho(medidas[0]);
    return CURVA.radios.map(function (r, i) {
      return { valor: String(r), texto: r + ' cm', nota: i === 0 ? 'Mínimo' : '', desactivada: !entraRadio(r, lista, w), motivo: 'No entra en esta medida' };
    });
  }
  function noEntra() {
    var va = vanoOk('ancho');
    if (!va) return '';
    if (vano && va > ancho(medidas[medidas.length - 1])) return 'Tu vano mide ' + cmTexto(va) + ' cm y el placar a medida llega a ' + ancho(medidas[medidas.length - 1]) + ' cm. Para más ancho, pedí una cotización personalizada.';
    if (!vano && va < ancho(medidas[0])) return 'Tu vano mide ' + cmTexto(va) + ' cm y el ' + p.nombre.toLowerCase() + ' más angosto es de ' + medidas[0] + ' cm: no entra.';
    return '';
  }

  if (conPlano) {
    plano = { vano: caja.querySelector('[data-vano]'), fig: caja.querySelector('[data-plano-figura]'), esq: caja.querySelector('[data-esquinas]'), medidas: {} };
    plano.vano.outerHTML =
      '<fieldset class="plano__grupo plano__vano">' +
        '<legend class="plano__titulo">Tu vano</legend>' +
        '<p class="plano__ayuda" id="vano-ayuda">El lugar donde va el mueble, medido de pared a pared, en centímetros.</p>' +
        '<div class="plano__medidas">' +
          [['ancho', 'Ancho', 'Ej. 95'], ['alto', 'Alto', 'Ej. 240'], ['prof', 'Profundidad', 'Ej. 60']].map(function (m) {
            return '<div class="campo plano__campo"><label for="vano-' + m[0] + '">' + m[1] + '</label>' +
              '<div class="plano__entrada"><input class="entrada" id="vano-' + m[0] + '" name="vano-' + m[0] + '" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next" required ' +
              'placeholder="' + m[2] + '" aria-describedby="vano-ayuda vano-error"><span aria-hidden="true">cm</span></div></div>';
          }).join('') +
        '</div>' +
        '<p class="plano__error" id="vano-error" role="alert"></p>' +
        '<output class="plano__resultado" id="vano-resultado" for="vano-ancho" aria-live="polite"></output>' +
      '</fieldset>';
    plano.fig.outerHTML =
      '<figure class="plano" data-plano-figura>' +
        '<div class="plano__dibujo" data-dibujo>' +
          '<svg class="plano__svg" role="img" aria-labelledby="plano-resumen" focusable="false"></svg>' +
          '<button type="button" class="plano__abrir" data-abrir aria-pressed="false" hidden>' +
            '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path class="plano__abrir-marco" d="M3 3.5h9v13H3z"/><path class="plano__abrir-hoja" d="M12 3.5l5 2v13l-5-2z"/><circle cx="13.6" cy="10.5" r="0.9"/></svg>' +
            '<span>Ver por dentro</span></button>' +
          ESQUINAS.map(function (k) {
            return '<button type="button" class="plano__esquina" data-esquina="' + k + '" aria-pressed="false" hidden><span class="visualmente-oculto">' + LEER[k] + ' curva</span></button>';
          }).join('') +
        '</div>' +
        '<figcaption class="plano__rotulo"><strong class="plano__nombre">Así queda en tu vano</strong>' +
          '<span class="plano__resumen" id="plano-resumen" aria-live="polite"></span></figcaption>' +
      '</figure>';
    if (esCurvo) plano.esq.remove();
    else plano.esq.outerHTML =
      '<fieldset class="plano__grupo plano__esquinas">' +
        '<legend class="plano__titulo">Esquinas</legend>' +
        '<div class="fichas plano__fichas">' +
          '<label class="ficha-op"><input type="radio" name="esquinas" value="rectas" checked><span>Rectas</span></label>' +
          '<label class="ficha-op"><input type="radio" name="esquinas" value="curvas"><span>Curvas</span></label>' +
        '</div>' +
        '<div class="plano__curvas" data-curvas hidden>' +
          '<fieldset class="plano__cuales"><legend class="plano__sub">Cuáles van curvas</legend>' +
            '<div class="fichas plano__fichas">' + ESQUINAS.slice().sort(function (a, b) { return (a.charAt(0) === 'T' ? 0 : 1) - (b.charAt(0) === 'T' ? 0 : 1); }).map(function (k) {
              return '<label class="ficha-op"><input type="checkbox" name="esquina" value="' + k + '" aria-describedby="nota-curvas"><span>' + NOMBRES[k].charAt(0).toUpperCase() + NOMBRES[k].slice(1) + '</span></label>';
            }).join('') + '</div>' +
          '</fieldset>' +
          '<p class="pdp__nota-campo" id="nota-curvas">Cada una suma ' + pesos(CURVA.porEsquina) + '. También podés tocarlas en el plano.' +
            (ESQUINAS.length > 2 ? ' Las del fondo, si el mueble queda suelto.' : '') + '</p>' +
          '<div class="pdp__opciones" data-curvas-opciones></div>' +
        '</div>' +
      '</fieldset>';
    ['ancho', 'alto', 'prof'].forEach(function (k) { plano.medidas[k] = caja.querySelector('#vano-' + k); });
    plano.fig = caja.querySelector('[data-plano-figura]');
    plano.svg = plano.fig.querySelector('svg');
    plano.dibujo = plano.fig.querySelector('[data-dibujo]');
    plano.resumen = plano.fig.querySelector('#plano-resumen');
    plano.error = caja.querySelector('#vano-error');
    plano.resultado = caja.querySelector('#vano-resultado');
    plano.botones = Array.prototype.slice.call(plano.fig.querySelectorAll('[data-esquina]'));
    /* «Ver por dentro»: abre puertas y cajones en el plano. Tocar una puerta la abre sola */
    plano.abrir = plano.fig.querySelector('[data-abrir]');
    plano.abrir.addEventListener('click', function () {
      var abrir = plano.abrir.getAttribute('aria-pressed') !== 'true';
      plano.abrir.setAttribute('aria-pressed', String(abrir));
      window.MassonePlano.abrir(plano.svg, abrir);
    });
    plano.svg.addEventListener('plano:estado', function (e) { plano.abrir.setAttribute('aria-pressed', String(e.detail.abierto)); });
    plano.marcas = Array.prototype.slice.call(caja.querySelectorAll('input[name="esquina"]'));
    if (!esCurvo) {
      var destino = caja.querySelector('[data-curvas-opciones]');
      agregarCampo('radio', { rotulo: 'Radio de la curva', opciones: opcionesRadio(), valor: String(CURVA.radios[0]) }, false, destino);
      agregarCampo('interior', { rotulo: 'Adentro de la curva', opciones: CURVA.interior }, false, destino);
      caja.querySelectorAll('input[name="esquinas"]').forEach(function (r) {
        r.addEventListener('change', function () {
          estado.curvas = r.value === 'curvas' && r.checked;
          caja.querySelector('[data-curvas]').hidden = !estado.curvas;
          actualizar();
        });
      });
      plano.marcas.forEach(function (m) {
        m.addEventListener('change', function () { estado.esquinas[m.value] = m.checked; actualizar(); });
      });
    }
    plano.botones.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-esquina');
        estado.esquinas[k] = !estado.esquinas[k];
        actualizar();
      });
    });
    /* Mientras se escribe, el plano y el módulo que entra siguen al número cuando se asienta */
    var espera;
    ['ancho', 'alto', 'prof'].forEach(function (k) {
      plano.medidas[k].addEventListener('input', function () {
        window.clearTimeout(espera);
        espera = window.setTimeout(actualizar, 320);
      });
      plano.medidas[k].addEventListener('change', function () {
        window.clearTimeout(espera);
        actualizar();
      });
      plano.medidas[k].addEventListener('blur', function () { marcarVano(false); });
    });
    if (window.ResizeObserver) new ResizeObserver(function () { pintarPlano(); }).observe(plano.dibujo);

    /* Celular: miniatura del plano mientras se completan las opciones y el plano quedó arriba */
    if (window.IntersectionObserver) {
      plano.mini = document.createElement('button');
      plano.mini.type = 'button';
      plano.mini.className = 'plano-mini';
      plano.mini.hidden = true;
      plano.mini.innerHTML = '<svg class="plano-mini__svg" aria-hidden="true" focusable="false"></svg><span>Ver plano<span class="visualmente-oculto"> de tu vano</span></span>';
      document.body.appendChild(plano.mini);
      var vis = { fig: true, form: false };
      var angosto = matchMedia('(max-width: 959px)');
      var mostrarMini = function () {
        var ver = angosto.matches && !vis.fig && vis.form;
        if (ver === !plano.mini.hidden) return;
        plano.mini.hidden = !ver;
        if (ver) pintarMini();
      };
      new IntersectionObserver(function (e) { e.forEach(function (x) { vis[x.target === plano.fig ? 'fig' : 'form'] = x.isIntersecting; }); mostrarMini(); })
        .observe(plano.fig);
      new IntersectionObserver(function (e) { vis.form = e[0].isIntersecting; mostrarMini(); }, { rootMargin: '-30% 0px -10% 0px' })
        .observe(caja.querySelector('.pdp__form'));
      if (angosto.addEventListener) angosto.addEventListener('change', mostrarMini);
      plano.mini.addEventListener('click', function () {
        plano.fig.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      });
    }
  }

  /* Marca los campos del vano mal cargados. Al agregar al carrito (todos) o al salir de un campo (solo los escritos) */
  function marcarVano(todos) {
    if (!plano) return null;
    var primero = null, falta = false, malo = false;
    ['ancho', 'alto', 'prof'].forEach(function (k) {
      var n = medidaVano(k);
      var bien = vanoValido(n);
      var mostrar = !bien && (todos || estado.revisar || n !== null);
      plano.medidas[k].closest('.campo').toggleAttribute('data-error', mostrar);
      plano.medidas[k].setAttribute('aria-invalid', String(mostrar));
      if (mostrar) { if (n === null) falta = true; else malo = true; if (!primero) primero = plano.medidas[k]; }
    });
    var msj = falta ? 'Completá las tres medidas del vano, en centímetros.' : '';
    if (malo) msj = (msj ? msj + ' ' : '') + 'Cada medida va entre ' + VANO.min + ' y ' + VANO.max + ' cm.';
    var choca = noEntra();
    if (choca) { msj = (msj ? msj + ' ' : '') + choca; if (!primero) primero = plano.medidas.ancho; }
    plano.error.textContent = msj;
    var sinMarcar = estado.revisar && estado.curvas && listaEsquinas().length === 0;
    var cuales = caja.querySelector('.plano__cuales');
    if (cuales) cuales.toggleAttribute('data-error', sinMarcar);
    var nota = caja.querySelector('#nota-curvas');
    if (nota) nota.classList.toggle('plano__error', sinMarcar);
    if (nota) nota.textContent = sinMarcar ? 'Marcá qué esquinas van curvas, o elegí «Rectas».'
      : 'Cada una suma ' + pesos(CURVA.porEsquina) + '. También podés tocarlas en el plano.' + (ESQUINAS.length > 2 ? ' Las del fondo, si el mueble queda suelto.' : '');
    if (sinMarcar && !primero) primero = plano.marcas[0];
    return primero;
  }

  function datosPlano(w, h, mini) {
    var lista = listaEsquinas(), r = radioCurva(), esq = {};
    lista.forEach(function (k) { esq[k] = r; });
    var color = DATOS.colores.filter(function (c) { return c.nombre === v('color'); })[0];
    return {
      ancho: w, alto: h, mini: mini,
      modulo: { ancho: anchoModulo(), prof: prof, alto: altoModulo(), elev: CURVA.elevacion[id] || 0, color: color ? color.hex : '#F4F3EF',
        frente: sel.frente ? v('frente') : p.frentes[0], manija: v('manija'), interior: esCurvo ? 'cerrada' : v('interior'),
        puerta: sel.puerta ? v('puerta') : 'batientes', tipo: id },
      vano: { ancho: vanoOk('ancho'), prof: vanoOk('prof'), alto: vanoOk('alto') },
      esquinas: esq, error: !!noEntra()
    };
  }
  function pintarPlano() {
    if (!plano) return;
    var w = plano.dibujo.clientWidth, h = plano.dibujo.clientHeight;
    if (w && h) {
      var pos = window.MassonePlano.dibujar(plano.svg, datosPlano(w, h, false));
      plano.abrir.hidden = !pos.abrible;
      plano.botones.forEach(function (b) {
        var k = b.getAttribute('data-esquina');
        b.style.left = pos[k][0] + 'px';
        b.style.top = pos[k][1] + 'px';
        b.hidden = esCurvo || !estado.curvas;
        b.setAttribute('aria-pressed', String(!!estado.esquinas[k]));
      });
    }
    plano.marcas.forEach(function (m) { m.checked = !!estado.esquinas[m.value]; });
    pintarMini();
  }
  function pintarMini() {
    if (!plano || !plano.mini || plano.mini.hidden) return;
    var s = plano.mini.querySelector('svg');
    window.MassonePlano.dibujar(s, datosPlano(s.clientWidth || 96, s.clientHeight || 64, true));
  }

  function resumenPlano() {
    var va = vanoOk('ancho'), vp = vanoOk('prof'), w = anchoModulo();
    var lista = listaEsquinas(), t = [];
    var choca = noEntra();
    if (choca) t.push(choca);
    else if (va) {
      var luz = va - w;
      t.push(vano ? 'Placar de ' + cmTexto(w) + ' cm, a la medida de tu vano.'
        : luz > 0.05 ? 'Módulo de ' + cmTexto(w) + ' cm en tu vano de ' + cmTexto(va) + ': quedan ' + cmTexto(luz) + ' cm libres.'
        : 'Módulo de ' + cmTexto(w) + ' cm: ocupa tu vano justo.');
    } else t.push('Cargá las medidas de tu vano y lo ves acá, a escala.');
    if (lista.length) {
      var adentro = esCurvo ? '' : ', con ' + sel.interior.opcion().texto.toLowerCase() + ' adentro';
      t.push('Curva' + (lista.length > 1 ? 's' : '') + ' en ' + enLista(lista.map(function (k) { return NOMBRES[k]; })) + ', radio ' + cmTexto(radioCurva()) + ' cm' + adentro + '.');
    } else t.push(estado.curvas ? 'Marcá qué esquinas van curvas.' : 'Esquinas rectas.');
    if (vp && vp < prof) t.push('El módulo tiene unos ' + prof + ' cm de profundidad y tu vano ' + cmTexto(vp) + ': lo revisamos con vos.');
    return t.join(' ');
  }

  /* Lo que viaja al carrito, renglón por renglón */
  function fichaPlano() {
    if (!plano) return [];
    var f = ['Vano: ' + cmTexto(medidaVano('ancho')) + ' cm de ancho, ' + cmTexto(medidaVano('alto')) + ' de alto y ' + cmTexto(medidaVano('prof')) + ' de profundidad'];
    var lista = listaEsquinas().map(function (k) { return NOMBRES[k]; });
    if (esCurvo) {
      f.push('Forma: ' + sel.forma.opcion().texto.toLowerCase() + (v('forma') === 'isla' ? '' : ', del lado ' + v('lado')) +
        '; curva' + (lista.length > 1 ? 's' : '') + ' en ' + enLista(lista) + ', radio ' + cmTexto(radioCurva()) + ' cm' + (v('forma') === 'semicirculo' ? ' (la mitad de la profundidad)' : ''));
    } else {
      f.push(lista.length ? 'Esquinas curvas: ' + enLista(lista) + ', radio ' + v('radio') + ' cm; adentro de la curva, ' + sel.interior.opcion().texto.toLowerCase() : 'Esquinas: rectas');
    }
    return f;
  }
  if (sel.puerta) {
    var np = document.createElement('p');
    np.className = 'pdp__nota-campo'; np.id = 'nota-puerta';
    np.innerHTML = 'Batientes o corredizas: <span class="a-confirmar">[a confirmar con Massone]</span>';
    sel.puerta.el.appendChild(np);
  }

  /* — Precio y reglas entre opciones — */
  var cantidad = 1;
  var nCant = caja.querySelector('[data-cantidad]');
  var menos = caja.querySelector('[data-menos]');
  function v(clave) { return sel[clave] ? sel[clave].valor() : ''; }

  function unitario() {
    var t = p.medidas[v('medida')];
    if (v('cajon') === 'si' && v('frente') !== 'Cajones') t += EXTRA.cajon;
    if (sel.manija) t += EXTRA.manija[v('manija')];
    if (v('terminacion') === 'curva') t += EXTRA.terminacion;
    if (sel.forma) t += EXTRA.forma[v('forma')];
    if (plano && !esCurvo) t += CURVA.porEsquina * listaEsquinas().length;
    if (sel.puerta) t += EXTRA.puerta[v('puerta')];
    return t;
  }
  function extras() {
    var e = [];
    if (sel.forma && !plano) e.push(sel.forma.opcion().texto + ', radio ' + v('radio') + ' cm' + (sel.lado && v('forma') !== 'isla' ? ', lado ' + v('lado') : ''));
    if (sel.cajon && v('cajon') === 'si' && v('frente') !== 'Cajones') e.push('Con cajón interno');
    if (sel.puerta) e.push('Puertas ' + v('puerta'));
    if (sel.manija) e.push(sel.manija.opcion().texto);
    if (v('terminacion') === 'curva') e.push('Terminación curva');
    return e;
  }

  /* Lo que resulta del ancho del vano, en una línea: qué módulo va (o qué rango de precio toma) */
  function resultadoVano(va, conCajones) {
    var lista = enLista(medidas.map(function (m) { return ancho(m); }));
    if (va && noEntra()) return '';
    if (vano) return va ? 'Precio del rango <strong>hasta ' + ancho(v('medida')) + ' cm</strong>: lo fabricamos a la medida de tu vano.'
      : 'Lo fabricamos a la medida de tu vano. El precio va por rangos de ancho: hasta ' + lista + ' cm.';
    if (!va) return 'El módulo se hace en ' + lista + ' cm de ancho: con tu vano elegimos el más ancho que entra.';
    var mayor = medidas.filter(function (m) { return ancho(m) <= va; }).pop();
    return 'Va el <strong>módulo de ' + v('medida') + ' cm</strong>, el más ancho que entra' +
      (conCajones && mayor !== v('medida') ? ' con cajones (hasta ' + MAX_CAJON + ' cm).' : '.');
  }

  var ultimo = 0;
  function actualizar() {
    var avisos = [];
    if (sel.frente) sel.frente.opciones(opcionesFrente());
    var movida = sel.medida && sel.medida.opciones(opcionesMedida());
    var va = plano ? vanoOk('ancho') : 0;
    if (plano) {
      /* El ancho del módulo sale del vano: el placar a medida toma su rango de precio; los demás, el
         módulo más ancho que entra (con cajones, hasta 120 cm). Sin vano, el precio es «desde» */
      var conCajones = (sel.frente && v('frente') === 'Cajones') || soloCajones;
      var entran = medidas.filter(function (m) { return ancho(m) <= va && !(conCajones && ancho(m) > MAX_CAJON); });
      var elegido = !va || noEntra() ? medidas[0] : vano ? v('medida') : entran[entran.length - 1] || medidas[0];
      sel.medida.fijar(elegido);
      plano.resultado.innerHTML = resultadoVano(va, conCajones);
    } else if (movida) {
      avisos.push('Con cajones el ancho máximo es 120 cm: pasamos a ' + v('medida') + ' cm.');
    }
    if (sel.radio && sel.radio.opciones(opcionesRadio())) avisos.push('Con esas curvas no entra un radio mayor: pasamos a ' + v('radio') + ' cm.');
    if (sel.color.opciones(opcionesColor())) avisos.push((sel.terminacion ? 'Con terminación curva' : 'Con curvas') + ' no van los colores con veta: pasamos a ' + v('color') + '.');
    /* El cajón interno va solo detrás de puertas; el lado no va en la isla; el radio del semicírculo sale de la profundidad */
    if (sel.cajon) sel.cajon.el.hidden = v('frente') === 'Cajones';
    if (sel.lado) sel.lado.el.hidden = v('forma') === 'isla';
    if (sel.radio && esCurvo) sel.radio.el.hidden = v('forma') === 'semicirculo';
    aviso.textContent = avisos.join(' ');
    if (plano) {
      pintarPlano();
      plano.resumen.textContent = resumenPlano();
      if (plano.error.textContent || estado.revisar) marcarVano(false);
    }

    var u = unitario();
    var total = u * cantidad;
    var desde = plano && (!vanoOk('ancho') || !!noEntra());
    window.MassoneMovimiento.dato(caja.querySelector('[data-precio]'), (desde ? 'Desde ' : '') + pesos(total), total > ultimo);
    ultimo = total;
    caja.querySelector('[data-precio-nota]').textContent = cantidad > 1
      ? pesos(u) + ' cada uno · ' + cantidad + ' unidades'
      : desde ? 'Cargá el ancho de tu vano para ver el precio exacto'
      : vano ? 'Placar para vanos de hasta ' + ancho(v('medida')) + ' cm'
      : (conPlano ? 'Módulo de ' + v('medida') + ' cm de ancho' : v('medida') + ' cm de ancho');
    caja.querySelector('[data-cota-ancho]').textContent = desde
      ? (vano ? 'hasta ' + ancho(medidas[medidas.length - 1]) : medidas[0] + ' a ' + medidas[medidas.length - 1]) + ' cm'
      : (plano ? cmTexto(anchoModulo()) : v('medida')) + ' cm';
    window.MassoneMovimiento.dato(nCant, cantidad, cantidad > Number(nCant.textContent));
    menos.disabled = cantidad <= 1;
  }
  menos.addEventListener('click', function () { cantidad = Math.max(1, cantidad - 1); actualizar(); });
  caja.querySelector('[data-mas]').addEventListener('click', function () { cantidad = Math.min(99, cantidad + 1); actualizar(); });

  /* Detalles: hasta 40 palabras */
  var detalles = caja.querySelector('#detalles');
  var cuenta = caja.querySelector('#detalles-cuenta');
  function palabras(t) { return t.trim() ? t.trim().split(/\s+/) : []; }
  detalles.addEventListener('input', function () {
    var w = palabras(detalles.value);
    if (w.length > MAX_PALABRAS) {
      detalles.value = w.slice(0, MAX_PALABRAS).join(' ');
      w = w.slice(0, MAX_PALABRAS);
    }
    cuenta.textContent = w.length + ' de ' + MAX_PALABRAS + ' palabras';
  });
  actualizar();

  /* — Agregar al carrito — */
  var form = caja.querySelector('[data-ficha]');
  var boton = form.querySelector('.pdp__agregar');
  var texto = boton.querySelector('.boton__texto');
  var reloj;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!window.MassoneCarrito) return;
    if (plano) {
      estado.revisar = true;
      var mal = marcarVano(true);
      if (mal) { mal.focus(); mal.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
    }
    window.MassoneCarrito.agregar({
      p: id, medida: v('medida'), color: v('color'), frente: sel.frente ? v('frente') : '',
      extras: extras(), ficha: fichaPlano(), detalles: detalles.value.trim(), unitario: unitario(), cantidad: cantidad
    });
    boton.setAttribute('data-agregado', '');
    texto.textContent = 'Agregado';
    window.clearTimeout(reloj);
    reloj = window.setTimeout(function () { boton.removeAttribute('data-agregado'); texto.textContent = 'Agregar al carrito'; }, 1800);
  });

  /* — Galería — */
  var grande = caja.querySelector('.pdp__img');
  caja.querySelectorAll('.pdp__mini').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-foto');
      if (b.getAttribute('aria-pressed') === 'true') return;
      /* La foto anterior queda debajo mientras la nueva se funde: no hay destello en blanco */
      var previa = grande.cloneNode();
      previa.removeAttribute('class');
      previa.alt = '';
      previa.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none';
      grande.parentElement.appendChild(previa);
      var quitar = function () {
        if (!previa.animate) { previa.remove(); return; }
        previa.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease', fill: 'forwards' }).onfinish = function () { previa.remove(); };
      };
      /* El marco toma la forma de la foto nueva: se ve entera, sin recorte */
      var vista = grande.closest('.pdp__vista');
      vista.style.setProperty('--ar', DATOS.proporciones[f] || 1.5);
      vista.dataset.forma = forma(f);
      grande.srcset = FOTOS + f + '-720.jpg 720w, ' + FOTOS + f + '-1400.jpg 1400w';
      grande.src = FOTOS + f + '-1400.jpg';
      if (grande.decode) grande.decode().then(quitar, quitar); else quitar();
      caja.querySelectorAll('.pdp__mini').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    });
  });
  var cargando = raiz.querySelector('[data-cargando]');
  if (cargando) cargando.remove();
})();
