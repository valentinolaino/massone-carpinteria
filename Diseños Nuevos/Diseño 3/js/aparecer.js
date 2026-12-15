/* Lo que se mueve con el scroll: las fotos que asoman y la regla del plazo.
   (Los siete pasos del inicio tienen su propio carrusel: pasos.js.)
   Solo observa: no intercepta ni suaviza el desplazamiento. */
(function () {
  'use strict';
  var fotos = document.querySelectorAll('[data-aparece], .plazo');
  if (!('IntersectionObserver' in window)) {
    fotos.forEach(function (el) { el.classList.add('visible'); });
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

})();
