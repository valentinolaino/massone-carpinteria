/* Imágenes y bloques que aparecen al bajar, y el proceso que se completa con el scroll.
   Solo observa: no intercepta ni suaviza el desplazamiento. */
(function () {
  'use strict';
  var objetivos = document.querySelectorAll('[data-aparece], .paso, .plazo');
  if (!objetivos.length) return;

  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducido || !('IntersectionObserver' in window)) {
    objetivos.forEach(function (el) { el.classList.add('visible', 'activo'); });
    return;
  }

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      var el = entrada.target;
      el.classList.add(el.classList.contains('paso') ? 'activo' : 'visible');
      observador.unobserve(el);
    });
  }, { rootMargin: '0px 0px -18% 0px', threshold: 0.12 });

  objetivos.forEach(function (el) { observador.observe(el); });
})();
