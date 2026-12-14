/* Imágenes y bloques que aparecen al bajar, y línea del proceso que avanza con el scroll.
   No intercepta el desplazamiento: solo escucha. Con "reducir movimiento" todo se muestra de entrada. */
(function (w, d) {
  'use strict';
  var quieto = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = d.querySelectorAll('.reveal');
  var lista = d.querySelector('.proceso__lista');
  var pasos = lista ? lista.querySelectorAll('.paso') : [];

  if (quieto || !('IntersectionObserver' in w)) {
    items.forEach(function (el) { el.classList.add('in'); });
    pasos.forEach(function (p) { p.classList.add('activo'); });
    if (lista) lista.style.setProperty('--p', '1');
    return;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });

  if (!lista) return;
  var pend = false;
  function medir() {
    pend = false;
    var r = lista.getBoundingClientRect();
    var linea = w.innerHeight * 0.6;
    var p = Math.min(1, Math.max(0, (linea - r.top) / r.height));
    lista.style.setProperty('--p', p.toFixed(3));
    pasos.forEach(function (paso) { paso.classList.toggle('activo', paso.getBoundingClientRect().top < linea); });
  }
  w.addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(medir); } }, { passive: true });
  w.addEventListener('resize', medir);
  medir();
})(window, document);
