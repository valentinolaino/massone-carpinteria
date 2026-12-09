/* Cabecera: arriba de todo queda en su lugar; recién cuando se pasa la portada
   (o el tablero del inicio) vuelve como barra traslúcida fija, y se va al subir
   otra vez hasta la portada. Solo lee la posición del scroll: no lo intercepta. */
(function () {
  'use strict';
  var cab = document.querySelector('.cab');
  if (!cab) return;

  var portada = document.querySelector('main > .portada, main > .tablero');
  var umbral = 0;
  var flotante = false;
  var pendiente = false;
  var salida = null;

  function medir() {
    var alto = cab.offsetHeight;
    umbral = portada
      ? portada.offsetTop + portada.offsetHeight - alto
      : alto + 320;
  }

  function mostrar() {
    if (salida) { clearTimeout(salida); salida = null; }
    if (flotante) { cab.removeAttribute('data-oculta'); return; }
    flotante = true;
    cab.setAttribute('data-oculta', '');
    cab.setAttribute('data-estado', 'flotante');
    // Se fuerza un cuadro con la barra arriba, fuera de vista, para que entre deslizando.
    void cab.offsetHeight;
    cab.removeAttribute('data-oculta');
  }

  function ocultar() {
    if (!flotante || salida) return;
    if (cab.hasAttribute('data-abierto')) return;
    cab.setAttribute('data-oculta', '');
    salida = setTimeout(function () {
      salida = null;
      flotante = false;
      cab.removeAttribute('data-estado');
      cab.removeAttribute('data-oculta');
    }, 220);
  }

  function revisar() {
    pendiente = false;
    if (window.scrollY > umbral) mostrar();
    else ocultar();
  }

  window.addEventListener('scroll', function () {
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(revisar);
  }, { passive: true });

  window.addEventListener('resize', function () { medir(); revisar(); });
  window.addEventListener('load', function () { medir(); revisar(); });

  // Si alguien llega con el teclado a la barra mientras se está yendo, vuelve.
  cab.addEventListener('focusin', function () {
    if (salida) { clearTimeout(salida); salida = null; cab.removeAttribute('data-oculta'); }
  });

  medir();
  revisar();
})();
