/* Lo que se mueve con el scroll: las fotos que asoman, la regla del plazo y el
   proceso (el paso que estás leyendo se marca y el visor muestra su foto).
   Solo observa: no intercepta ni suaviza el desplazamiento. */
(function () {
  'use strict';
  var fotos = document.querySelectorAll('[data-aparece], .plazo');
  var proceso = document.querySelector('.proceso');
  var pasos = proceso ? proceso.querySelectorAll('.paso') : [];
  var visor = proceso ? proceso.querySelectorAll('.visor__foto') : [];

  function marcarPaso(paso) {
    var n = paso.getAttribute('data-paso');
    proceso.setAttribute('data-activo', n);
    pasos.forEach(function (p) {
      var num = Number(p.getAttribute('data-paso'));
      p.classList.toggle('actual', p === paso);
      p.classList.toggle('activo', num <= Number(n));
    });
    visor.forEach(function (f) { f.classList.toggle('actual', f.getAttribute('data-paso') === n); });
  }

  if (!('IntersectionObserver' in window)) {
    fotos.forEach(function (el) { el.classList.add('visible'); });
    pasos.forEach(function (el) { el.classList.add('activo'); });
    return;
  }

  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducido) {
    fotos.forEach(function (el) { el.classList.add('visible'); });
  } else {
    // Las fotos empiezan a abrirse apenas asoman, para que nunca se lean «cortadas».
    var obsFotos = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visible');
        obsFotos.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    fotos.forEach(function (el) { obsFotos.observe(el); });
  }

  // El paso actual es el que cruza una banda en el medio de la pantalla.
  // También con movimiento reducido: es un cambio de estado, no un efecto.
  if (pasos.length) {
    var obsPasos = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) marcarPaso(e.target); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    pasos.forEach(function (el) { obsPasos.observe(el); });
  }
})();
