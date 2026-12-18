/* Página del mueble: producto.html?p=home-rack
   Distribución: la foto manda (columna ancha, con miniaturas); a la derecha, nombre, descripción,
   precio grande y, debajo del precio, cada elección en un desplegable propio. Abajo, medidas y entrega.
   Las opciones son las que pidió el cliente: medida, frente (puertas o cajones, cajones hasta 120 cm),
   cajón interno, manija, color, terminación curva (Home; no va con colores con veta), forma, radio
   y lado del módulo curvo, tipo de puerta del placar y detalles de hasta 40 palabras.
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

  caja.innerHTML =
    '<nav class="ruta" aria-label="Ubicación"><a href="index.html">Inicio</a><span aria-hidden="true">/</span>' +
      '<a href="' + linea.pagina + '">' + esc(linea.nombre) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(p.nombre) + '</span></nav>' +
    '<div class="pdp">' +
      '<div class="pdp__galeria">' +
        '<figure class="foto pdp__foto"><img class="pdp__img" src="' + FOTOS + p.fotos[0] + '-1400.jpg" srcset="' + FOTOS + p.fotos[0] + '-720.jpg 720w, ' + FOTOS + p.fotos[0] + '-1400.jpg 1400w" ' +
          'sizes="(max-width: 900px) 100vw, 60vw" alt="' + esc(p.alt) + ' (foto de ejemplo)">' +
          '<figcaption class="foto__nota">Foto de ejemplo</figcaption></figure>' +
        miniaturas +
      '</div>' +
      '<div class="pdp__compra">' +
        '<span class="etiqueta-linea etiqueta-linea--' + p.linea + '">' + esc(linea.nombre) + '</span>' +
        '<h1 class="pdp__titulo">' + esc(p.nombre) + '</h1>' +
        '<p class="pdp__descripcion">' + esc(p.descripcion || p.resumen) + '</p>' +
        '<div class="pdp__precio" aria-live="polite"><strong data-precio></strong><span class="pdp__precio-nota" data-precio-nota></span></div>' +
        '<form class="pdp__form" data-ficha novalidate>' +
          '<div class="pdp__opciones" data-opciones></div>' +
          '<p class="pdp__aviso" data-aviso role="status" aria-live="polite"></p>' +
          '<div class="campo pdp__detalles">' +
            '<label for="detalles">Detalles <span class="campo__opc">(opcional, hasta ' + MAX_PALABRAS + ' palabras)</span></label>' +
            '<textarea class="entrada" id="detalles" name="detalles" rows="2" aria-describedby="detalles-cuenta" placeholder="' +
              (vano ? 'Medidas del vano, si ya las tenés' : 'Algo que tengamos que saber de este mueble') + '"></textarea>' +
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
        ? 'Es a medida de tu vano: el ancho elegido es aproximado y antes de fabricar te pedimos las medidas exactas o vamos a medir.'
        : 'Medidas estándar de 60, 90, 120 y 180 cm, programadas en el centro de trabajo CNC: se repiten igual en cada pedido.') + '</p>' +
    '</section>';

  /* — Desplegables — */
  var cont = caja.querySelector('[data-opciones]');
  var aviso = caja.querySelector('[data-aviso]');
  var sel = {};
  function agregarCampo(clave, cfg, ancha) {
    sel[clave] = D.crear(Object.assign({ id: 'op-' + clave, alCambiar: actualizar }, cfg));
    if (ancha) sel[clave].el.classList.add('desplegable--ancha');
    cont.appendChild(sel[clave].el);
  }

  function opcionesMedida() {
    var cajones = sel.frente && sel.frente.valor() === 'Cajones';
    return medidas.map(function (m) {
      var bloqueada = (cajones || soloCajones) && ancho(m) > MAX_CAJON;
      return { valor: m, texto: vano ? 'Vano ' + m + ' cm' : m + ' cm', nota: pesos(p.medidas[m]), desactivada: bloqueada, motivo: 'Con cajones, hasta 120 cm' };
    });
  }
  function opcionesFrente() {
    var m = sel.medida ? sel.medida.valor() : medidas[0];
    return p.frentes.map(function (f) {
      return { valor: f, texto: f, desactivada: f === 'Cajones' && ancho(m) > MAX_CAJON, motivo: 'Hasta 120 cm de ancho' };
    });
  }
  function opcionesColor() {
    var curva = sel.terminacion && sel.terminacion.valor() === 'curva';
    return DATOS.colores.map(function (c) {
      var veta = c.id === 'roble' || c.id === 'nogal';
      return { valor: c.nombre, texto: c.nombre, muestra: c.id, desactivada: curva && veta, motivo: 'No va con terminación curva' };
    });
  }

  agregarCampo('medida', { rotulo: (p.etiquetaMedida || 'Medida') + (vano ? '' : ' (ancho)'), opciones: opcionesMedida(), valor: medidas[Math.min(1, medidas.length - 1)] });
  if (ops.indexOf('forma') >= 0) agregarCampo('forma', { rotulo: 'Forma', opciones: [
    { valor: 'esquina', texto: 'Esquina curva' }, { valor: 'semicirculo', texto: 'Semicírculo', nota: mas(EXTRA.forma.semicirculo) },
    { valor: 'isla', texto: 'Isla', nota: mas(EXTRA.forma.isla) }] });
  if (ops.indexOf('radio') >= 0) agregarCampo('radio', { rotulo: 'Radio de la curva', opciones: [20, 25, 30, 40, 50].map(function (r) {
    return { valor: String(r), texto: r + ' cm', nota: r === 20 ? 'Mínimo' : '' }; }), valor: '30' });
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
    if (sel.puerta) t += EXTRA.puerta[v('puerta')];
    return t;
  }
  function extras() {
    var e = [];
    if (sel.forma) e.push(sel.forma.opcion().texto + ', radio ' + v('radio') + ' cm' + (sel.lado && v('forma') === 'esquina' ? ', lado ' + v('lado') : ''));
    if (sel.cajon && v('cajon') === 'si' && v('frente') !== 'Cajones') e.push('Con cajón interno');
    if (sel.puerta) e.push('Puertas ' + v('puerta'));
    if (sel.manija) e.push(sel.manija.opcion().texto);
    if (v('terminacion') === 'curva') e.push('Terminación curva');
    return e;
  }

  var ultimo = 0;
  function actualizar() {
    var avisos = [];
    if (sel.frente) sel.frente.opciones(opcionesFrente());
    if (sel.medida && sel.medida.opciones(opcionesMedida())) avisos.push('Con cajones el ancho máximo es 120 cm: pasamos a ' + v('medida') + ' cm.');
    if (sel.color.opciones(opcionesColor())) avisos.push('Con terminación curva no van los colores con veta: pasamos a ' + v('color') + '.');
    /* El cajón interno va solo detrás de puertas; el lado, solo en la esquina curva */
    if (sel.cajon) sel.cajon.el.hidden = v('frente') === 'Cajones';
    if (sel.lado) sel.lado.el.hidden = v('forma') !== 'esquina';
    aviso.textContent = avisos.join(' ');

    var u = unitario();
    var total = u * cantidad;
    window.MassoneMovimiento.dato(caja.querySelector('[data-precio]'), pesos(total), total > ultimo);
    ultimo = total;
    caja.querySelector('[data-precio-nota]').textContent = cantidad > 1
      ? pesos(u) + ' cada uno · ' + cantidad + ' unidades'
      : (vano ? 'Vano ' + v('medida') + ' cm' : v('medida') + ' cm de ancho');
    caja.querySelector('[data-cota-ancho]').textContent = v('medida') + ' cm';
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
    window.MassoneCarrito.agregar({
      p: id, medida: v('medida'), color: v('color'), frente: sel.frente ? v('frente') : '',
      extras: extras(), detalles: detalles.value.trim(), unitario: unitario(), cantidad: cantidad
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
      grande.srcset = FOTOS + f + '-720.jpg 720w, ' + FOTOS + f + '-1400.jpg 1400w';
      grande.src = FOTOS + f + '-1400.jpg';
      if (grande.decode) grande.decode().then(quitar, quitar); else quitar();
      caja.querySelectorAll('.pdp__mini').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    });
  });
  var cargando = raiz.querySelector('[data-cargando]');
  if (cargando) cargando.remove();
})();
