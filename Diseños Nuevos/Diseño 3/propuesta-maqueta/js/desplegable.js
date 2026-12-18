/* Desplegable propio (no usa <select>, que se ve distinto en Mac y en Windows).
   Sigue el patrón «combobox de solo selección» de WAI-ARIA:
   - el foco queda siempre en el botón; la opción activa se anuncia con aria-activedescendant;
   - cerrado: ↓ ↑ Enter Espacio lo abren; Inicio y Fin abren en la primera o la última; una letra salta a la opción que empieza así;
   - abierto: ↓ ↑ Inicio Fin se mueven, Enter o Espacio eligen, Escape cierra sin cambiar, Tab elige y sigue;
   - con el dedo o el mouse: tocar abre, tocar una opción la elige, tocar afuera cierra.
   Uso: MassoneDesplegable.crear({ id, rotulo, opciones: [{ valor, texto, nota, muestra, desactivada, motivo }], valor, alCambiar }) */
(function () {
  'use strict';

  var CHEVRON = '<svg class="desplegable__flecha" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TILDE = '<svg class="desplegable__tilde" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var abiertoAhora = null;

  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }

  function crear(cfg) {
    var id = cfg.id;
    var opciones = cfg.opciones.slice();
    var valor = cfg.valor != null ? cfg.valor : opciones[0].valor;
    var activa = -1;
    var buscado = '';
    var relojBusqueda;

    var raiz = document.createElement('div');
    raiz.className = 'desplegable';
    raiz.innerHTML =
      '<span class="desplegable__rotulo" id="' + id + '-rotulo">' + esc(cfg.rotulo) + '</span>' +
      '<button type="button" class="desplegable__boton" id="' + id + '" role="combobox" aria-haspopup="listbox" aria-expanded="false" ' +
        'aria-controls="' + id + '-lista" aria-labelledby="' + id + '-rotulo"' + (cfg.describe ? ' aria-describedby="' + cfg.describe + '"' : '') + '>' +
        '<span class="desplegable__valor"></span>' + CHEVRON +
      '</button>' +
      '<ul class="desplegable__lista" id="' + id + '-lista" role="listbox" aria-labelledby="' + id + '-rotulo" tabindex="-1"></ul>';
    var boton = raiz.querySelector('.desplegable__boton');
    var caja = raiz.querySelector('.desplegable__valor');
    var lista = raiz.querySelector('.desplegable__lista');

    function contenido(o) {
      return (o.muestra ? '<span class="desplegable__muestra muestra__color--' + o.muestra + '" aria-hidden="true"></span>' : '') +
        '<span class="desplegable__texto">' + esc(o.texto) + '</span>';
    }
    function indice(v) {
      for (var i = 0; i < opciones.length; i++) if (opciones[i].valor === v) return i;
      return -1;
    }
    function pintarLista() {
      lista.innerHTML = opciones.map(function (o, i) {
        return '<li class="desplegable__opcion" id="' + id + '-op-' + i + '" role="option" data-i="' + i + '"' +
          ' aria-selected="' + (o.valor === valor) + '"' + (o.desactivada ? ' aria-disabled="true"' : '') + '>' +
          contenido(o) +
          (o.desactivada && o.motivo ? '<span class="desplegable__nota">' + esc(o.motivo) + '</span>'
            : (o.nota ? '<span class="desplegable__nota">' + esc(o.nota) + '</span>' : '')) +
          TILDE + '</li>';
      }).join('');
    }
    function pintarValor() {
      var o = opciones[indice(valor)] || opciones[0];
      caja.innerHTML = contenido(o);
    }
    function marcarActiva(i) {
      activa = i;
      lista.querySelectorAll('.desplegable__opcion').forEach(function (li, j) {
        li.classList.toggle('es-activa', j === i);
      });
      if (i >= 0) {
        boton.setAttribute('aria-activedescendant', id + '-op-' + i);
        var li = lista.children[i];
        if (li && li.scrollIntoView) li.scrollIntoView({ block: 'nearest' });
      } else {
        boton.removeAttribute('aria-activedescendant');
      }
    }
    function siguiente(desde, paso) {
      var i = desde;
      for (var n = 0; n < opciones.length; n++) {
        i = Math.max(0, Math.min(opciones.length - 1, i + paso));
        if (!opciones[i].desactivada) return i;
        if (i === 0 || i === opciones.length - 1) break;
      }
      return desde;
    }
    function primeraHabilitada(desdeFin) {
      var orden = opciones.map(function (_, i) { return i; });
      if (desdeFin) orden.reverse();
      for (var k = 0; k < orden.length; k++) if (!opciones[orden[k]].desactivada) return orden[k];
      return -1;
    }

    function abrir(enIndice) {
      if (abiertoAhora && abiertoAhora !== api) abiertoAhora.cerrar();
      pintarLista();
      raiz.setAttribute('data-abierto', '');
      boton.setAttribute('aria-expanded', 'true');
      /* Si abajo no entra, se abre hacia arriba */
      var r = boton.getBoundingClientRect();
      var alto = Math.min(lista.scrollHeight, 320);
      var abajo = window.innerHeight - r.bottom;
      raiz.classList.toggle('desplegable--arriba', abajo < alto + 16 && r.top > abajo);
      marcarActiva(enIndice != null ? enIndice : Math.max(0, indice(valor)));
      abiertoAhora = api;
    }
    function cerrar() {
      raiz.removeAttribute('data-abierto');
      boton.setAttribute('aria-expanded', 'false');
      marcarActiva(-1);
      if (abiertoAhora === api) abiertoAhora = null;
    }
    function elegir(i) {
      var o = opciones[i];
      if (!o || o.desactivada) return;
      var cambio = o.valor !== valor;
      valor = o.valor;
      pintarValor();
      if (cambio && cfg.alCambiar) cfg.alCambiar(valor);
    }
    function buscar(letra) {
      var i = buscarTexto(letra);
      /* Si lo acumulado no coincide con nada, se vuelve a empezar con la última letra */
      if (i < 0 && buscado.length > 1) { buscado = ''; i = buscarTexto(letra); }
      return i;
    }
    function buscarTexto(letra) {
      buscado += letra.toLowerCase();
      window.clearTimeout(relojBusqueda);
      relojBusqueda = window.setTimeout(function () { buscado = ''; }, 600);
      var desde = abierta() ? activa : indice(valor);
      /* Con una sola letra busca desde la siguiente (así repetir la letra recorre); con más, desde la actual */
      var empezar = buscado.length === 1 ? desde + 1 : desde;
      for (var n = 0; n < opciones.length; n++) {
        var i = (empezar + n + opciones.length) % opciones.length;
        var o = opciones[i];
        if (!o.desactivada && o.texto.toLowerCase().indexOf(buscado) === 0) return i;
      }
      return -1;
    }
    function abierta() { return raiz.hasAttribute('data-abierto'); }

    boton.addEventListener('click', function () {
      if (abierta()) cerrar(); else abrir();
    });
    boton.addEventListener('keydown', function (e) {
      var k = e.key;
      if (!abierta()) {
        if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') { e.preventDefault(); abrir(); }
        else if (k === 'Home') { e.preventDefault(); abrir(primeraHabilitada(false)); }
        else if (k === 'End') { e.preventDefault(); abrir(primeraHabilitada(true)); }
        else if (k.length === 1 && /\S/.test(k) && !e.metaKey && !e.ctrlKey && !e.altKey) {
          var j = buscar(k); if (j >= 0) { abrir(j); }
        }
        return;
      }
      if (k === 'ArrowDown') { e.preventDefault(); marcarActiva(e.altKey ? activa : siguiente(activa, 1)); }
      else if (k === 'ArrowUp') {
        e.preventDefault();
        if (e.altKey) { elegir(activa); cerrar(); } else marcarActiva(siguiente(activa, -1));
      }
      else if (k === 'Home') { e.preventDefault(); marcarActiva(primeraHabilitada(false)); }
      else if (k === 'End') { e.preventDefault(); marcarActiva(primeraHabilitada(true)); }
      else if (k === 'PageDown') { e.preventDefault(); marcarActiva(siguiente(Math.min(opciones.length - 1, activa + 4), 1)); }
      else if (k === 'PageUp') { e.preventDefault(); marcarActiva(siguiente(Math.max(0, activa - 4), -1)); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); elegir(activa); cerrar(); }
      else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrar(); }
      else if (k === 'Tab') { elegir(activa); cerrar(); }
      else if (k.length === 1 && /\S/.test(k) && !e.metaKey && !e.ctrlKey) {
        var i = buscar(k); if (i >= 0) marcarActiva(i);
      }
    });
    /* La lista no se lleva el foco: el botón lo conserva */
    lista.addEventListener('mousedown', function (e) { e.preventDefault(); });
    lista.addEventListener('click', function (e) {
      var li = e.target.closest('.desplegable__opcion');
      if (!li) return;
      var i = Number(li.getAttribute('data-i'));
      if (opciones[i].desactivada) return;
      elegir(i); cerrar(); boton.focus();
    });
    lista.addEventListener('pointermove', function (e) {
      var li = e.target.closest('.desplegable__opcion');
      if (li && e.pointerType === 'mouse') marcarActiva(Number(li.getAttribute('data-i')));
    });
    boton.addEventListener('blur', function () {
      window.setTimeout(function () { if (abierta() && document.activeElement !== boton) cerrar(); }, 0);
    });

    var api = {
      el: raiz,
      boton: boton,
      valor: function () { return valor; },
      opcion: function () { return opciones[indice(valor)]; },
      fijar: function (v) { if (indice(v) >= 0) { valor = v; pintarValor(); if (abierta()) pintarLista(); } },
      /* Cambia las opciones (por ejemplo, para desactivar las que no van). Si la elegida queda desactivada, pasa a la primera habilitada. */
      opciones: function (nuevas) {
        opciones = nuevas.slice();
        var i = indice(valor);
        var corrigio = false;
        if (i < 0 || opciones[i].desactivada) {
          var j = primeraHabilitada(false);
          if (j >= 0) { valor = opciones[j].valor; corrigio = true; }
        }
        pintarValor();
        if (abierta()) { pintarLista(); marcarActiva(Math.max(0, indice(valor))); }
        return corrigio;
      },
      cerrar: cerrar
    };
    pintarValor();
    return api;
  }

  document.addEventListener('pointerdown', function (e) {
    if (abiertoAhora && !abiertoAhora.el.contains(e.target)) abiertoAhora.cerrar();
  });

  window.MassoneDesplegable = { crear: crear };
})();
