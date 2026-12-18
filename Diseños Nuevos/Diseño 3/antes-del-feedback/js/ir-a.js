/* «Cotizar», «Pedir cotización» y similares: bajan con una animación suave hasta el
   formulario de cotización (#cotizar) de la misma página y marcan lo elegido.
   - Curva ease-in-out fuerte, porque es un movimiento en pantalla; dura según la distancia.
   - Si la persona mueve la rueda, toca la pantalla o usa el teclado, la animación se corta.
   - Con movimiento reducido salta directo.
   En las páginas sin formulario, «Realizar cotización» lleva a cotizacion.html. */
(function () {
  'use strict';
  var destino = document.getElementById('cotizar');
  if (!destino) return;

  /* En esta página, el botón de la cabecera también baja al formulario */
  document.querySelectorAll('[data-cotizar-cab]').forEach(function (a) {
    a.setAttribute('href', '#cotizar');
    a.setAttribute('data-cotizar', '');
  });

  /* cubic-bezier(0.77, 0, 0.175, 1): resuelve t para x con Newton-Raphson */
  function bezier(x1, y1, x2, y2) {
    function a(p1, p2) { return 1 - 3 * p2 + 3 * p1; }
    function b(p1, p2) { return 3 * p2 - 6 * p1; }
    function c(p1) { return 3 * p1; }
    function curva(t, p1, p2) { return ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t; }
    function pendiente(t, p1, p2) { return 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1); }
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var t = x;
      for (var i = 0; i < 8; i++) {
        var d = pendiente(t, x1, x2);
        if (Math.abs(d) < 1e-6) break;
        t -= (curva(t, x1, x2) - x) / d;
      }
      return curva(Math.min(1, Math.max(0, t)), y1, y2);
    };
  }
  var facil = bezier(0.77, 0, 0.175, 1);

  function altoCabecera() {
    var cab = document.querySelector('.cab');
    return cab ? cab.getBoundingClientRect().height : 0;
  }

  var corriendo = null;
  function cortar() { if (corriendo) { cancelAnimationFrame(corriendo); corriendo = null; } }
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, cortar, { passive: true });
  });

  function llegar() {
    var titulo = destino.querySelector('.form__cabeza h2, form h2') || destino.querySelector('h2');
    if (!titulo) return;
    titulo.setAttribute('tabindex', '-1');
    titulo.focus({ preventScroll: true });
  }

  function bajar() {
    cortar();
    var desde = window.scrollY;
    var hasta = Math.max(0, destino.getBoundingClientRect().top + desde - altoCabecera() - 8);
    var distancia = hasta - desde;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(distancia) < 4) {
      window.scrollTo(0, hasta);
      llegar();
      return;
    }
    var dura = Math.min(950, Math.max(450, 300 + Math.abs(distancia) * 0.18));
    var inicio = null;
    function paso(ahora) {
      if (inicio === null) inicio = ahora;
      var x = Math.min(1, (ahora - inicio) / dura);
      window.scrollTo(0, desde + distancia * facil(x));
      if (x < 1) corriendo = requestAnimationFrame(paso);
      else { corriendo = null; llegar(); }
    }
    corriendo = requestAnimationFrame(paso);
  }

  /* Marca en el formulario lo que traía el botón: ?obra=grande, ?tipo=lockers */
  function marcar(href) {
    var url;
    try { url = new URL(href, location.href); } catch (e) { return; }
    url.searchParams.forEach(function (valor, clave) {
      destino.querySelectorAll('input[name="' + clave + '"]').forEach(function (i) {
        if (i.getAttribute('data-clave') === valor && !i.checked) {
          i.checked = true;
          i.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-cotizar], a[href="#cotizar"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    marcar(a.getAttribute('href'));
    if (history.replaceState) history.replaceState(null, '', location.pathname + '#cotizar');
    bajar();
  });
})();
