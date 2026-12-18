/* Carrito: guarda lo elegido en Massone Home y en Massone Módulo (en el navegador),
   muestra el panel lateral y arma el texto del pedido para WhatsApp o mail.
   No hay pagos: el pedido se confirma por WhatsApp o mail desde el checkout. */
(function () {
  'use strict';
  var DATOS = window.MassoneProductos;
  if (!DATOS) return;
  var CLAVE = 'massone-carrito-v1';
  var avisos = [];

  function pesos(v) { return '$\u00a0' + Math.round(v).toLocaleString('es-AR'); }
  function leer() {
    var items;
    try { items = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { return []; }
    /* Carritos guardados antes del cambio de nombre de la línea: se pasan a los ids nuevos */
    return items.map(function (i) {
      if (i && typeof i.p === 'string' && i.p.indexOf('modula' + 'res-') === 0) {
        i.p = 'modulo-' + i.p.slice(10);
        if (typeof i.id === 'string') i.id = 'modulo-' + i.id.slice(10);
      }
      return i;
    });
  }
  function guardar(items) {
    try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch (e) { /* sin almacenamiento: dura la visita */ }
    memoria = items;
    avisos.forEach(function (fn) { fn(items); });
  }
  var memoria = leer();

  function producto(item) { return DATOS.productos[item.p]; }
  /* El precio por unidad lo calcula la página del producto con todas las opciones */
  function unitario(item) {
    if (item.unitario) return item.unitario;
    var p = producto(item); return p ? p.medidas[item.medida] : 0;
  }
  function subtotal(item) { return unitario(item) * item.cantidad; }
  function medidaTexto(item) {
    return /^hasta/.test(item.medida) ? 'vano ' + item.medida + ' cm' : item.medida + ' cm';
  }
  function detalle(item) {
    return [medidaTexto(item), item.frente].concat(item.extras || [], [item.color]).filter(Boolean).join(' · ');
  }

  var api = {
    items: function () { return memoria.slice(); },
    cantidad: function () { return memoria.reduce(function (n, i) { return n + i.cantidad; }, 0); },
    total: function () { return memoria.reduce(function (n, i) { return n + subtotal(i); }, 0); },
    tieneLinea: function (linea) { return memoria.some(function (i) { return (producto(i) || {}).linea === linea; }); },
    pesos: pesos,
    detalle: detalle,
    unitario: unitario,
    subtotal: subtotal,
    producto: producto,
    agregar: function (nuevo) {
      var items = memoria.slice();
      var extras = nuevo.extras || [];
      var clave = [nuevo.p, nuevo.medida, nuevo.color, nuevo.frente || ''].concat(extras, [nuevo.detalles || '']).join('|');
      var igual = items.filter(function (i) { return i.id === clave; })[0];
      if (igual) igual.cantidad = Math.min(99, igual.cantidad + (nuevo.cantidad || 1));
      else items.push({ id: clave, p: nuevo.p, medida: nuevo.medida, color: nuevo.color, frente: nuevo.frente || '',
        extras: extras, detalles: nuevo.detalles || '', unitario: nuevo.unitario || 0, cantidad: nuevo.cantidad || 1 });
      guardar(items);
      return clave;
    },
    cambiar: function (id, cantidad) {
      guardar(memoria.map(function (i) {
        return i.id === id ? Object.assign({}, i, { cantidad: Math.max(1, Math.min(99, cantidad)) }) : i;
      }));
    },
    quitar: function (id) { guardar(memoria.filter(function (i) { return i.id !== id; })); },
    vaciar: function () { guardar([]); },
    suscribir: function (fn) { avisos.push(fn); },
    /* Texto del pedido para WhatsApp o mail */
    texto: function () {
      var lineas = memoria.map(function (i) {
        var p = producto(i);
        return '• [' + DATOS.lineas[p.linea].nombre + '] ' + p.nombre + ' · ' + detalle(i) +
          ' · ' + i.cantidad + ' u. · ' + pesos(subtotal(i)) + (i.detalles ? '\n  Detalles: ' + i.detalles : '');
      });
      return 'Pedido:\n' + lineas.join('\n') + '\nTotal: ' + pesos(api.total());
    }
  };
  window.MassoneCarrito = api;

  window.addEventListener('storage', function (e) {
    if (e.key === CLAVE) { memoria = leer(); avisos.forEach(function (fn) { fn(memoria); }); }
  });

  /* — Contador de la cabecera — */
  function pintarCuenta() {
    var n = api.cantidad();
    document.querySelectorAll('[data-cuenta-carrito]').forEach(function (el) {
      el.textContent = n;
      el.hidden = n === 0;
    });
    document.querySelectorAll('[data-cuenta-leer]').forEach(function (el) {
      el.textContent = n === 0 ? ', vacío' : ', ' + n + (n === 1 ? ' producto' : ' productos');
    });
  }
  function latir() {
    document.querySelectorAll('[data-cuenta-carrito]').forEach(function (el) {
      el.classList.remove('late');
      void el.offsetWidth;
      el.classList.add('late');
    });
  }

  /* — Panel lateral — */
  var panel = document.createElement('dialog');
  panel.className = 'carrito';
  panel.setAttribute('aria-labelledby', 'carrito-titulo');
  panel.innerHTML =
    '<div class="carrito__caja">' +
      '<div class="carrito__cabeza">' +
        '<h2 id="carrito-titulo" tabindex="-1" autofocus>Tu carrito <span class="carrito__n" data-carrito-n></span></h2>' +
        '<button class="carrito__cerrar" type="button" data-cerrar-carrito aria-label="Cerrar carrito">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="carrito__aviso" data-carrito-aviso role="status" aria-live="polite"></div>' +
      '<ul class="carrito__lista" data-carrito-lista></ul>' +
      '<div class="carrito__vacio" data-carrito-vacio>' +
        '<p>Todavía no elegiste nada.</p>' +
        '<a class="boton boton--borde boton--ancho" href="massone-home.html">Ver Massone Home</a>' +
        '<a class="boton boton--borde boton--ancho" href="massone-modulo.html">Ver Massone Módulo</a>' +
      '</div>' +
      '<div class="carrito__pie" data-carrito-pie>' +
        '<dl class="carrito__total"><dt>Total</dt><dd data-carrito-total></dd></dl>' +
        '<p class="carrito__nota">Sin pagos en la web. En el próximo paso dejás tus datos y te confirmamos por WhatsApp o mail.</p>' +
        '<a class="boton boton--ancho" href="checkout.html">Finalizar pedido</a>' +
        '<button class="boton boton--borde boton--ancho" type="button" data-cerrar-carrito>Seguir eligiendo</button>' +
      '</div>' +
    '</div>';

  function pintarPanel() {
    var lista = panel.querySelector('[data-carrito-lista]');
    var items = api.items();
    lista.innerHTML = '';
    items.forEach(function (i) {
      var p = producto(i);
      if (!p) return;
      var li = document.createElement('li');
      li.className = 'linea-carrito';
      li.innerHTML =
        '<img class="linea-carrito__foto" src="assets/img/fotos/' + p.foto + '-720.jpg" alt="" width="96" height="72" loading="lazy">' +
        '<div class="linea-carrito__info">' +
          '<span class="etiqueta-linea etiqueta-linea--' + p.linea + '"></span>' +
          '<p class="linea-carrito__nombre"></p>' +
          '<p class="linea-carrito__detalle"></p>' +
          '<div class="linea-carrito__fila">' +
            '<div class="cantidad" role="group">' +
              '<button type="button" data-menos aria-label="Uno menos">−</button>' +
              '<span class="cantidad__n" aria-live="polite"></span>' +
              '<button type="button" data-mas aria-label="Uno más">+</button>' +
            '</div>' +
            '<strong class="linea-carrito__precio"></strong>' +
          '</div>' +
          '<button type="button" class="linea-carrito__quitar" data-quitar>Quitar</button>' +
        '</div>';
      li.querySelector('.etiqueta-linea').textContent = DATOS.lineas[p.linea].nombre;
      li.querySelector('.linea-carrito__nombre').textContent = p.nombre;
      li.querySelector('.linea-carrito__detalle').textContent = detalle(i);
      li.querySelector('.cantidad').setAttribute('aria-label', 'Cantidad de ' + p.nombre);
      li.querySelector('.cantidad__n').textContent = i.cantidad;
      li.querySelector('.linea-carrito__precio').textContent = pesos(subtotal(i));
      li.querySelector('[data-quitar]').setAttribute('aria-label', 'Quitar ' + p.nombre + ' del carrito');
      li.querySelector('[data-menos]').disabled = i.cantidad <= 1;
      li.querySelector('[data-menos]').addEventListener('click', function () { api.cambiar(i.id, i.cantidad - 1); });
      li.querySelector('[data-mas]').addEventListener('click', function () { api.cambiar(i.id, i.cantidad + 1); });
      li.querySelector('[data-quitar]').addEventListener('click', function () {
        api.quitar(i.id);
        panel.querySelector('[data-carrito-aviso]').textContent = 'Quitaste ' + p.nombre + '.';
        var cerrar = panel.querySelector('.carrito__cerrar');
        if (cerrar) cerrar.focus();
      });
      lista.appendChild(li);
    });
    var vacio = items.length === 0;
    panel.querySelector('[data-carrito-vacio]').hidden = !vacio;
    panel.querySelector('[data-carrito-pie]').hidden = vacio;
    var n = api.cantidad();
    panel.querySelector('[data-carrito-n]').textContent = n ? '(' + n + ')' : '';
    panel.querySelector('[data-carrito-total]').textContent = pesos(api.total());
  }

  var cerrando = false;
  function abrir(aviso) {
    pintarPanel();
    panel.querySelector('[data-carrito-aviso]').textContent = aviso || '';
    if (!panel.open) {
      panel.removeAttribute('data-cerrando');
      if (panel.showModal) panel.showModal(); else panel.setAttribute('open', '');
      document.documentElement.setAttribute('data-carrito-abierto', '');
    }
  }
  function cerrar() {
    if (!panel.open || cerrando) return;
    var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cerrando = true;
    panel.setAttribute('data-cerrando', '');
    window.setTimeout(function () {
      panel.close ? panel.close() : panel.removeAttribute('open');
      panel.removeAttribute('data-cerrando');
      document.documentElement.removeAttribute('data-carrito-abierto');
      cerrando = false;
    }, reducido ? 120 : 260);
  }
  api.abrir = abrir;
  api.cerrar = cerrar;

  panel.addEventListener('cancel', function (e) { e.preventDefault(); cerrar(); });
  panel.addEventListener('click', function (e) {
    if (e.target === panel || e.target.closest('[data-cerrar-carrito]')) cerrar();
  });

  api.suscribir(function () { pintarCuenta(); if (panel.open) pintarPanel(); });
  var anterior = api.agregar;
  api.agregar = function (nuevo) {
    var r = anterior(nuevo);
    latir();
    var p = DATOS.productos[nuevo.p];
    abrir('Agregaste ' + (p ? p.nombre : 'el mueble') + ' al carrito.');
    return r;
  };

  function iniciar() {
    document.body.appendChild(panel);
    pintarCuenta();
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-abrir-carrito]');
      if (!a) return;
      e.preventDefault();
      abrir();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
