/* Carrito: guarda lo elegido en Massone Home y en Massone Módulo (en el navegador) y arma el texto
   del pedido para WhatsApp o mail. Se carga en todas las páginas:
   - en la cabecera, el botón «Carrito» lleva a carrito.html y muestra cuántos muebles hay;
   - al agregar un mueble, un aviso breve debajo de la cabecera confirma qué entró y lleva al carrito;
   - en carrito.html (main [data-carrito-pagina]) pinta la página: cada mueble con su cantidad,
     quitar con «Deshacer», vaciar en dos pasos (confirmar y, después, deshacer) y el paso al checkout.
   No hay pagos: el pedido se confirma por WhatsApp o mail desde el checkout. */
(function () {
  'use strict';
  var DATOS = window.MassoneProductos;
  if (!DATOS) return;
  var CLAVE = 'massone-carrito-v2';
  var PAGINA = 'carrito.html';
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
    /* Con el vano cargado (Massone Módulo) se aclara qué es cada medida: la del vano va en la ficha */
    if (/^hasta/.test(item.medida)) return ficha(item).length ? 'a medida, rango de precio ' + item.medida + ' cm' : 'vano ' + item.medida + ' cm';
    return ficha(item).length ? 'módulo de ' + item.medida + ' cm' : item.medida + ' cm';
  }
  function detalle(item) {
    return [medidaTexto(item), item.frente].concat(item.extras || [], [item.color]).filter(Boolean).join(' · ');
  }
  /* Renglones del vano y de las curvas (Massone Módulo): van completos, uno por línea */
  function ficha(item) { return Array.isArray(item.ficha) ? item.ficha : []; }
  function pintarFicha(ul, item) {
    ul.innerHTML = '';
    ul.hidden = ficha(item).length === 0;
    ficha(item).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
  }
  function muebles(n) { return n === 1 ? '1 mueble' : n + ' muebles'; }

  var api = {
    pagina: PAGINA,
    items: function () { return memoria.slice(); },
    cantidad: function () { return memoria.reduce(function (n, i) { return n + i.cantidad; }, 0); },
    total: function () { return memoria.reduce(function (n, i) { return n + subtotal(i); }, 0); },
    tieneLinea: function (linea) { return memoria.some(function (i) { return (producto(i) || {}).linea === linea; }); },
    pesos: pesos,
    detalle: detalle,
    ficha: ficha,
    pintarFicha: pintarFicha,
    unitario: unitario,
    subtotal: subtotal,
    producto: producto,
    agregar: function (nuevo) {
      var items = memoria.slice();
      var extras = nuevo.extras || [];
      var fichaNueva = nuevo.ficha || [];
      var clave = [nuevo.p, nuevo.medida, nuevo.color, nuevo.frente || ''].concat(extras, fichaNueva, [nuevo.detalles || '']).join('|');
      var igual = items.filter(function (i) { return i.id === clave; })[0];
      if (igual) igual.cantidad = Math.min(99, igual.cantidad + (nuevo.cantidad || 1));
      else items.push({ id: clave, p: nuevo.p, medida: nuevo.medida, color: nuevo.color, frente: nuevo.frente || '',
        extras: extras, ficha: fichaNueva, detalles: nuevo.detalles || '', unitario: nuevo.unitario || 0, cantidad: nuevo.cantidad || 1 });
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
    /* Vuelve a un estado anterior: es lo que hace «Deshacer» */
    restaurar: function (items) { guardar(items.slice()); },
    suscribir: function (fn) { avisos.push(fn); },
    /* Texto del pedido para WhatsApp o mail */
    texto: function () {
      var lineas = memoria.map(function (i) {
        var p = producto(i);
        return '• [' + DATOS.lineas[p.linea].nombre + '] ' + p.nombre + ' · ' + detalle(i) +
          ' · ' + i.cantidad + ' u. · ' + pesos(subtotal(i)) +
          ficha(i).map(function (t) { return '\n  ' + t; }).join('') + (i.detalles ? '\n  Detalles: ' + i.detalles : '');
      });
      return 'Pedido:\n' + lineas.join('\n') + '\nTotal: ' + pesos(api.total());
    },
    /* Antes había un panel lateral: quien lo pida, va a la página del carrito */
    abrir: function () { location.href = PAGINA; }
  };
  window.MassoneCarrito = api;

  window.addEventListener('storage', function (e) {
    if (e.key === CLAVE) { memoria = leer(); avisos.forEach(function (fn) { fn(memoria); }); }
  });
  function reducido() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* — Vista previa en la cabecera: el número de muebles, y para quien no ve, también el total — */
  function pintarCuenta() {
    var n = api.cantidad();
    document.querySelectorAll('[data-cuenta-carrito]').forEach(function (el) {
      el.textContent = n;
      el.hidden = n === 0;
    });
    document.querySelectorAll('[data-cuenta-leer]').forEach(function (el) {
      el.textContent = n === 0 ? ', vacío' : ', ' + muebles(n) + ', total ' + pesos(api.total());
    });
  }
  function latir() {
    document.querySelectorAll('[data-cuenta-carrito]').forEach(function (el) {
      el.classList.remove('late');
      void el.offsetWidth;
      el.classList.add('late');
    });
  }

  /* — Aviso al agregar: baja desde la cabecera, dice qué entró y lleva al carrito. Se va solo a los
     6 segundos (no mientras el puntero o el foco están en él) o con Escape / la cruz — */
  var tostada = null, relojTostada = 0, quieta = false;
  function armarTostada() {
    tostada = document.createElement('div');
    tostada.className = 'aviso-carrito';
    tostada.setAttribute('role', 'status');
    tostada.setAttribute('aria-live', 'polite');
    tostada.innerHTML =
      '<div class="aviso-carrito__caja" data-caja hidden>' +
        '<img class="aviso-carrito__foto" alt="" width="72" height="54">' +
        '<div class="aviso-carrito__texto"><p class="aviso-carrito__titulo"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Agregado al carrito</p>' +
          '<p class="aviso-carrito__nombre" data-nombre></p></div>' +
        '<a class="boton boton--chico aviso-carrito__ir" href="' + PAGINA + '" data-ir></a>' +
        '<button class="aviso-carrito__cerrar" type="button" aria-label="Cerrar el aviso"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
      '</div>';
    document.body.appendChild(tostada);
    tostada.querySelector('.aviso-carrito__cerrar').addEventListener('click', function () { ocultarTostada(true); });
    tostada.addEventListener('keydown', function (e) { if (e.key === 'Escape') ocultarTostada(true); });
    ['pointerenter', 'focusin'].forEach(function (t) { tostada.addEventListener(t, function () { quieta = true; window.clearTimeout(relojTostada); }); });
    ['pointerleave', 'focusout'].forEach(function (t) {
      tostada.addEventListener(t, function () {
        if (t === 'focusout' && tostada.contains(document.activeElement)) return;
        quieta = false; programar();
      });
    });
  }
  function programar() { window.clearTimeout(relojTostada); relojTostada = window.setTimeout(function () { if (!quieta) ocultarTostada(false); }, 6000); }
  function mostrarTostada(p) {
    if (!tostada) armarTostada();
    var caja = tostada.querySelector('[data-caja]');
    var foto = tostada.querySelector('.aviso-carrito__foto');
    if (p) { foto.src = 'assets/img/fotos/' + p.foto + '-720.jpg'; foto.hidden = false; } else foto.hidden = true;
    tostada.querySelector('[data-nombre]').textContent = p ? p.nombre : 'Tu mueble';
    tostada.querySelector('[data-ir]').textContent = 'Ver carrito (' + api.cantidad() + ')';
    caja.removeAttribute('data-saliendo');
    caja.hidden = false;
    programar();
  }
  function ocultarTostada(devolverFoco) {
    if (!tostada) return;
    var caja = tostada.querySelector('[data-caja]');
    if (caja.hidden) return;
    window.clearTimeout(relojTostada);
    quieta = false;
    var teniaFoco = tostada.contains(document.activeElement);
    caja.setAttribute('data-saliendo', '');
    window.setTimeout(function () { if (caja.hasAttribute('data-saliendo')) { caja.hidden = true; caja.removeAttribute('data-saliendo'); } }, reducido() ? 100 : 160);
    if (teniaFoco || devolverFoco) {
      var b = document.querySelector('.pdp__agregar') || document.querySelector('.cab__carrito');
      if (b && teniaFoco) b.focus({ preventScroll: true });
    }
  }

  var anterior = api.agregar;
  api.agregar = function (nuevo) {
    var r = anterior(nuevo);
    latir();
    mostrarTostada(DATOS.productos[nuevo.p]);
    return r;
  };

  /* — Página del carrito — */
  var pag = null;
  var pintado = {}; /* cantidad de cada ítem la última vez, para mover solo el que cambió */
  var guardado = null; /* lo que había antes de quitar o vaciar, para «Deshacer» */

  function fila(i) {
    var p = producto(i);
    var li = document.createElement('li');
    li.className = 'linea-carrito';
    li.dataset.id = i.id;
    li.innerHTML =
      '<img class="linea-carrito__foto" src="assets/img/fotos/' + p.foto + '-720.jpg" alt="" width="168" height="126" loading="lazy">' +
      '<div class="linea-carrito__info">' +
        '<span class="etiqueta-linea etiqueta-linea--' + p.linea + '"></span>' +
        '<h3 class="linea-carrito__nombre"></h3>' +
        '<p class="linea-carrito__detalle"></p>' +
        '<ul class="ficha-pedido" hidden></ul>' +
        '<p class="linea-carrito__nota" hidden></p>' +
        '<button type="button" class="linea-carrito__quitar" data-quitar>Quitar</button>' +
      '</div>' +
      '<div class="linea-carrito__fila">' +
        '<div class="cantidad" role="group">' +
          '<button type="button" data-menos aria-label="Uno menos">−</button>' +
          '<span class="cantidad__n" aria-live="polite"></span>' +
          '<button type="button" data-mas aria-label="Uno más">+</button>' +
        '</div>' +
        '<p class="linea-carrito__precio"><strong></strong><span class="linea-carrito__unidad"></span></p>' +
      '</div>';
    li.querySelector('.etiqueta-linea').textContent = DATOS.lineas[p.linea].nombre;
    li.querySelector('.linea-carrito__nombre').textContent = p.nombre;
    li.querySelector('.linea-carrito__detalle').textContent = detalle(i);
    pintarFicha(li.querySelector('.ficha-pedido'), i);
    if (i.detalles) { var nota = li.querySelector('.linea-carrito__nota'); nota.hidden = false; nota.textContent = 'Detalles: ' + i.detalles; }
    li.querySelector('.cantidad').setAttribute('aria-label', 'Cantidad de ' + p.nombre);
    li.querySelector('.cantidad__n').textContent = i.cantidad;
    li.querySelector('.linea-carrito__precio strong').textContent = pesos(subtotal(i));
    li.querySelector('.linea-carrito__unidad').textContent = i.cantidad > 1 ? pesos(unitario(i)) + ' cada uno' : '';
    li.querySelector('[data-quitar]').setAttribute('aria-label', 'Quitar ' + p.nombre + ' del carrito');
    li.querySelector('[data-menos]').disabled = i.cantidad <= 1;
    /* Cambiar una cantidad cierra el «Deshacer» anterior: ya no hay vuelta atrás que tenga sentido */
    li.querySelector('[data-menos]').addEventListener('click', function () { olvidar(); api.cambiar(i.id, i.cantidad - 1); });
    li.querySelector('[data-mas]').addEventListener('click', function () { olvidar(); api.cambiar(i.id, i.cantidad + 1); });
    li.querySelector('[data-quitar]').addEventListener('click', function () {
      guardado = api.items();
      sacar(li, function () {
        delete pintado[i.id];
        api.quitar(i.id);
        if (api.items().length) avisar('Quitaste ' + p.nombre + '.');
        else { pag.vacioTexto.textContent = 'Quitaste ' + p.nombre + '. El carrito quedó vacío.'; pag.vacioDeshacer.focus({ preventScroll: true }); }
      });
    });
    return li;
  }

  /* Aviso de la página con «Deshacer», para lo que se quitó o se vació */
  function avisar(texto) {
    pag.aviso.innerHTML = '';
    var t = document.createElement('span'); t.textContent = texto + ' ';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'enlace-boton'; b.textContent = 'Deshacer';
    b.addEventListener('click', deshacer);
    pag.aviso.append(t, b);
    pag.aviso.hidden = false;
    b.focus({ preventScroll: true });
  }
  function olvidar() { guardado = null; pag.aviso.hidden = true; pag.aviso.innerHTML = ''; }
  function deshacer() {
    if (!guardado) return;
    var antes = guardado; guardado = null;
    pag.aviso.hidden = true; pag.aviso.innerHTML = '';
    api.restaurar(antes);
    pag.titulo.focus({ preventScroll: true });
  }

  function pintarPagina() {
    var items = api.items().filter(function (i) { return producto(i); });
    var foco = document.activeElement && pag.lista.contains(document.activeElement) ? document.activeElement : null;
    var volver = foco && foco.closest('.linea-carrito') ? [foco.closest('.linea-carrito').dataset.id, foco.hasAttribute('data-menos') ? '[data-menos]' : '[data-mas]'] : null;
    var cambiados = [];
    pag.lista.innerHTML = '';
    items.forEach(function (i) {
      var li = fila(i);
      if (pintado[i.id] && pintado[i.id] !== i.cantidad) cambiados.push([li, i.cantidad > pintado[i.id]]);
      pintado[i.id] = i.cantidad;
      pag.lista.appendChild(li);
    });
    var vacio = items.length === 0;
    var n = api.cantidad();
    pag.grilla.hidden = vacio;
    pag.vacio.hidden = !vacio;
    if (vacio) pag.aviso.hidden = true;
    if (vacio && !guardado) pag.vacioTexto.textContent = 'Todavía no elegiste nada.';
    pag.vacioDeshacer.hidden = !(vacio && guardado);
    if (vacio) cancelarVaciar(false);
    pag.n.textContent = vacio ? '' : '(' + n + ')';
    pag.cuenta.forEach(function (el) { el.textContent = muebles(n); });
    var mov = window.MassoneMovimiento;
    cambiados.forEach(function (c) {
      mov.entra(c[0].querySelector('.cantidad__n'), c[1]);
      mov.entra(c[0].querySelector('.linea-carrito__precio strong'), c[1]);
    });
    if (cambiados.length) mov.dato(pag.total, pesos(api.total()), cambiados[0][1]);
    else pag.total.textContent = pesos(api.total());
    /* La lista se vuelve a armar: el foco sigue en el mismo botón */
    if (volver) {
      var otra = Array.prototype.filter.call(pag.lista.children, function (li) { return li.dataset.id === volver[0]; })[0];
      var b = otra && otra.querySelector(volver[1]);
      if (b && b.disabled) b = otra.querySelector('[data-mas]');
      if (b) b.focus({ preventScroll: true });
    }
  }
  /* Quitar: la línea se corre hacia el borde y las de abajo suben a ocupar el lugar */
  function sacar(li, listo) {
    if (li.dataset.saliendo) return;
    li.dataset.saliendo = '1';
    if (reducido() || !li.animate) { listo(); return; }
    var alto = li.offsetHeight;
    var curva = { duration: 220, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' };
    li.style.pointerEvents = 'none';
    li.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(24px)' }], curva);
    for (var s = li.nextElementSibling; s; s = s.nextElementSibling) {
      s.animate([{ transform: 'none' }, { transform: 'translateY(-' + alto + 'px)' }], curva);
    }
    window.setTimeout(listo, 220);
  }

  /* Vaciar en dos pasos: el botón se convierte en una pregunta; «Cancelar» queda con el foco */
  function pedirVaciar() {
    var n = api.cantidad();
    pag.pregunta.textContent = '¿Quitar ' + (n === 1 ? 'el mueble' : 'los ' + n + ' muebles') + ' del carrito?';
    pag.vaciar.hidden = true;
    pag.confirmar.hidden = false;
    pag.confirmar.querySelector('[data-cancelar]').focus();
  }
  function cancelarVaciar(devolver) {
    if (pag.confirmar.hidden) return;
    pag.confirmar.hidden = true;
    pag.vaciar.hidden = false;
    if (devolver) pag.vaciar.focus();
  }
  function vaciar() {
    guardado = api.items();
    pag.confirmar.hidden = true;
    pag.vaciar.hidden = false;
    pag.aviso.hidden = true;
    api.vaciar();
    pag.vacioTexto.textContent = 'Vaciaste el carrito.';
    pag.vacioDeshacer.hidden = false;
    pag.vacioDeshacer.focus({ preventScroll: true });
  }

  function iniciarPagina(raiz) {
    pag = {
      lista: raiz.querySelector('[data-carrito-lista]'),
      grilla: raiz.querySelector('[data-carrito-grilla]'),
      vacio: raiz.querySelector('[data-carrito-vacio]'),
      vacioTexto: raiz.querySelector('[data-vacio-texto]'),
      vacioDeshacer: raiz.querySelector('[data-vacio-deshacer]'),
      titulo: raiz.querySelector('h1'),
      n: raiz.querySelector('[data-carrito-n]'),
      cuenta: Array.prototype.slice.call(raiz.querySelectorAll('[data-carrito-cuenta]')),
      total: raiz.querySelector('[data-carrito-total]'),
      aviso: raiz.querySelector('[data-carrito-aviso]'),
      vaciar: raiz.querySelector('[data-vaciar]'),
      confirmar: raiz.querySelector('[data-confirmar]'),
      pregunta: raiz.querySelector('[data-pregunta]')
    };
    pag.titulo.setAttribute('tabindex', '-1');
    pag.vaciar.addEventListener('click', pedirVaciar);
    pag.confirmar.querySelector('[data-si]').addEventListener('click', vaciar);
    pag.confirmar.querySelector('[data-cancelar]').addEventListener('click', function () { cancelarVaciar(true); });
    pag.confirmar.addEventListener('keydown', function (e) { if (e.key === 'Escape') cancelarVaciar(true); });
    pag.vacioDeshacer.addEventListener('click', deshacer);
    api.suscribir(pintarPagina);
    pintarPagina();
  }

  function iniciar() {
    pintarCuenta();
    api.suscribir(pintarCuenta);
    var raiz = document.querySelector('[data-carrito-pagina]');
    if (raiz) {
      iniciarPagina(raiz);
      document.querySelectorAll('.cab__carrito').forEach(function (a) { a.setAttribute('aria-current', 'page'); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
