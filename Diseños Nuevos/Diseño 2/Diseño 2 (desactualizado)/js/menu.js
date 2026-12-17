/* Menú: abre/cierra en celular, se refuerza al bajar y cierra el desplegable "Realizar cotización". */
(function (d) {
  'use strict';
  var nav = d.querySelector('[data-nav]');
  if (!nav) return;
  var btn = nav.querySelector('.nav__toggle');
  var menu = nav.querySelector('.nav__menu');
  var cta = nav.querySelector('.cta');

  function abrir(si) {
    menu.classList.toggle('is-open', si);
    btn.setAttribute('aria-expanded', String(si));
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { abrir(!menu.classList.contains('is-open')); });
  }
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (cta && cta.open) { cta.open = false; cta.querySelector('summary').focus(); }
    else if (menu && menu.classList.contains('is-open')) { abrir(false); btn.focus(); }
  });
  d.addEventListener('click', function (e) {
    if (cta && cta.open && !cta.contains(e.target)) cta.open = false;
  });

  var ticking = false;
  function alBajar() {
    nav.classList.toggle('is-scrolled', (window.scrollY || 0) > 40);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(alBajar); }
  }, { passive: true });
  alBajar();
})(document);
