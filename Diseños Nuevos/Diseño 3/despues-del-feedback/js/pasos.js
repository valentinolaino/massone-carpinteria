/* Del plano a la entrega: carrusel de siete pasos guiado por el scroll.
   La sección se fija en pantalla y cada tramo de scroll muestra un paso entero.
   El paso cambia con una transición corta; la barra dorada sigue el scroll de forma continua.
   Con movimiento reducido, sin JavaScript o en pantallas muy bajas queda la lista común.
   No intercepta el scroll: solo lo lee (pasivo), así el táctil y la rueda se sienten normales. */
(function () {
  'use strict';
  var seccion = document.querySelector('[data-pasos]');
  if (!seccion) return;
  var pista = seccion.querySelector('.pasos__pista');
  var escena = seccion.querySelector('.pasos__escena');
  var lista = seccion.querySelector('[data-pasos-lista]');
  var pasos = Array.prototype.slice.call(lista.children);
  var nav = seccion.querySelector('.pasos__nav');
  var botones = Array.prototype.slice.call(seccion.querySelectorAll('[data-ir-paso]'));
  var barra = seccion.querySelector('[data-pasos-barra]');
  var total = pasos.length;
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  var guiado = false;
  var actual = -1;
  var pedido = false;

  function corresponde() {
    return !reducido.matches && window.innerHeight >= 460;
  }

  function medidas() {
    var r = pista.getBoundingClientRect();
    var arriba = parseFloat(getComputedStyle(escena).top) || 0;
    var rango = Math.max(1, pista.offsetHeight - escena.offsetHeight);
    return { r: r, arriba: arriba, rango: rango };
  }

  function mostrar(i) {
    if (i === actual) return;
    actual = i;
    pasos.forEach(function (p, n) { p.classList.toggle('actual', n === i); p.classList.toggle('pasado', n < i); });
    botones.forEach(function (b, n) {
      if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('hecho', n < i);
    });
    posicionar();
  }

  function posicionar() {
    if (!guiado || actual < 0) return;
    var dx = pasos[actual].offsetLeft - pasos[0].offsetLeft;
    lista.style.transform = 'translate3d(' + (-dx) + 'px, 0, 0)';
  }

  function leer() {
    pedido = false;
    if (!guiado) return;
    var m = medidas();
    var avance = Math.min(1, Math.max(0, (m.arriba - m.r.top) / m.rango));
    barra.style.transform = 'scaleX(' + avance + ')';
    mostrar(Math.min(total - 1, Math.floor(avance * total)));
  }

  function alScroll() {
    if (!pedido) { pedido = true; window.requestAnimationFrame(leer); }
  }

  function activar() {
    guiado = true;
    seccion.classList.add('pasos--guiado');
    nav.hidden = false;
    /* Las fotos que esperan fuera de la ventana se cargan ya, para que no aparezcan vacías */
    seccion.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; });
    actual = -1;
    leer();
  }

  function desactivar() {
    guiado = false;
    seccion.classList.remove('pasos--guiado');
    nav.hidden = true;
    lista.style.transform = '';
    pasos.forEach(function (p) { p.classList.remove('actual', 'pasado'); });
    actual = -1;
  }

  function evaluar() {
    if (corresponde() && !guiado) activar();
    else if (!corresponde() && guiado) desactivar();
    else if (guiado) { posicionar(); leer(); }
  }

  /* Cada botón lleva al medio del tramo de su paso */
  botones.forEach(function (b) {
    b.addEventListener('click', function () {
      var i = Number(b.getAttribute('data-ir-paso'));
      var m = medidas();
      var destino = window.scrollY + m.r.top - m.arriba + m.rango * (i + 0.5) / total;
      window.scrollTo({ top: destino, behavior: reducido.matches ? 'auto' : 'smooth' });
    });
  });

  window.addEventListener('scroll', alScroll, { passive: true });
  window.addEventListener('resize', evaluar);
  if (reducido.addEventListener) reducido.addEventListener('change', evaluar);
  evaluar();
})();
