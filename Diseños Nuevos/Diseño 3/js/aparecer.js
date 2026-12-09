/* Lo que se mueve con el scroll: las fotos que asoman, los pasos del proceso que
   se activan al llegar a la mitad de la pantalla y la regla del plazo.
   Solo observa: no intercepta ni suaviza el desplazamiento. */
(function () {
  'use strict';
  var fotos = document.querySelectorAll('[data-aparece], .plazo');
  var pasos = document.querySelectorAll('.paso');
  if (!fotos.length && !pasos.length) return;

  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducido || !('IntersectionObserver' in window)) {
    fotos.forEach(function (el) { el.classList.add('visible'); });
    pasos.forEach(function (el) { el.classList.add('activo'); });
    return;
  }

  function observar(elementos, clase, opciones) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add(clase);
        obs.unobserve(entrada.target);
      });
    }, opciones);
    elementos.forEach(function (el) { obs.observe(el); });
  }

  // Las fotos empiezan a abrirse apenas asoman, para que nunca se lean «cortadas».
  observar(fotos, 'visible', { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  // Un paso se activa cuando su número cruza la mitad de la pantalla.
  observar(pasos, 'activo', { rootMargin: '0px 0px -50% 0px', threshold: 0 });
})();
