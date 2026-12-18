/* Carrusel del inicio: una línea por vez.
   - Todo cambio de lámina (solo, botón, flechas o dedo) pasa por ir(): muestra la lámina y arranca
     el canto de cero. Elegir una línea no toca la marcha: si andaba, sigue; si estaba en pausa, espera.
   - El canto del botón activo es el reloj: dice cuánto va de la lámina y, al completarse, pasa a la otra.
     Se detiene, sin perder lo andado, mientras se lee el texto (mouse o teclado encima), si la pestaña
     está oculta o si el carrusel no está en pantalla.
   - El botón de la línea activa pausa y reanuda. Es lo único que cambia la marcha.
   - La foto que entra se descubre de costado, como una página, y casi no se desplaza.
   - Con movimiento reducido arranca en pausa y las fotos cambian con un fundido corto.
   Sin JavaScript, las cuatro láminas se ven una debajo de la otra. */
(function () {
  'use strict';
  var raiz = document.querySelector('[data-carrusel]');
  if (!raiz) return;
  var ESPERA = 7000;
  var PASE = { solo: 1100, elegido: 700, dedo: 380 };          /* ms */
  var CURVA = 'cubic-bezier(0.6, 0, 0.1, 1)';                  /* sale y llega suave */
  var CURVA_DEDO = 'cubic-bezier(0.32, 0.72, 0, 1)';           /* sigue el envión del dedo */
  var CORRE_FOTO = 10;                                         /* % que se desplaza la foto dentro de su marco */

  var zona = raiz.querySelector('.carrusel__laminas');
  var laminas = Array.prototype.slice.call(raiz.querySelectorAll('.lamina'));
  var fotos = laminas.map(function (l) { return l.querySelector('.lamina__foto'); });
  var indice = raiz.querySelector('.carrusel__indice');
  var botones = Array.prototype.slice.call(raiz.querySelectorAll('.carrusel__ir'));
  var aviso = raiz.querySelector('[data-aviso]');
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  var total = laminas.length;
  var actual = 0;
  var anda = !reducido.matches;
  var mouseEnTexto = false;
  var tecladoEncima = false;
  var enPantalla = true;
  var dedo = null;
  var barra = null;      /* la animación del canto activo: el único reloj */
  var espera = 0;

  function vuelta(i) { return (i + total) % total; }
  function imagen(i) { return fotos[i].querySelector('img'); }

  /* — Qué lámina está activa — */
  function marcar(i) {
    actual = i;
    laminas.forEach(function (l, n) { l.classList.toggle('activa', n === i); });
    botones.forEach(function (b, n) {
      if (n === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    rotular();
  }
  /* Lo que lee un lector de pantalla: «Edificios, pausar el paso automático» */
  function rotular() {
    botones.forEach(function (b, n) {
      b.querySelector('[data-accion]').textContent = n !== actual ? '' : anda ? ', pausar el paso automático' : ', reanudar el paso automático';
    });
  }

  /* — El pase: la foto que entra se descubre desde un lado, encima de la anterior.
       avance va de 0 (afuera) a 1 (en su lugar); lado es 1 si entra por la derecha y -1 por la izquierda.
       El marco y la foto se corren en sentidos opuestos: se ve un borde que avanza, no una foto que viaja. — */
  var usadas = [];
  var capa = 1;
  var limpieza = 0;

  function ubicar(i, entra, avance, lado, ms, curva) {
    var marco = fotos[i].style;
    var foto = imagen(i).style;
    var falta = 1 - avance;
    var t = ms ? 'transform ' + ms + 'ms ' + curva : 'none';
    if (usadas.indexOf(i) < 0) usadas.push(i);
    marco.visibility = 'visible';
    marco.transition = foto.transition = t;
    if (entra) {
      marco.transform = 'translate3d(' + (falta * 100 * lado) + '%, 0, 0)';
      foto.transform = 'translate3d(' + (-falta * (100 - CORRE_FOTO) * lado) + '%, 0, 0)';
    } else {
      foto.transform = 'translate3d(' + (-avance * CORRE_FOTO * lado) + '%, 0, 0)';
    }
  }
  function limpiar(i) { fotos[i].removeAttribute('style'); imagen(i).removeAttribute('style'); }
  function asentar() {
    clearTimeout(limpieza);
    usadas.forEach(limpiar);
    usadas = [];
    capa = 1;
  }
  function pasar(de, a, lado, ms) {
    if (reducido.matches) {
      asentar();
      usadas = [de, a];
      fotos[de].style.visibility = 'visible';
      fotos[a].style.zIndex = '2';
      fotos[a].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease' });
      limpieza = setTimeout(asentar, 270);
      return;
    }
    /* Si llega otro pedido a mitad de camino, la nueva entra encima y lo anterior sigue debajo */
    if (usadas.indexOf(a) >= 0) asentar();
    var enCamino = usadas.indexOf(de) >= 0;
    ubicar(a, true, 0, lado, 0);
    fotos[a].style.zIndex = String(++capa);
    if (!enCamino) ubicar(de, false, 0, lado, 0);
    void fotos[a].offsetWidth;
    ubicar(a, true, 1, lado, ms, CURVA);
    if (!enCamino) ubicar(de, false, 1, lado, ms, CURVA);
    clearTimeout(limpieza);
    limpieza = setTimeout(asentar, ms + 40);
  }

  /* — El único camino para cambiar de lámina — */
  function ir(i, lado, modo) {
    var de = actual;
    i = vuelta(i);
    if (i !== de) {
      raiz.style.setProperty('--pase', (reducido.matches ? 250 : PASE[modo]) + 'ms');
      if (modo !== 'dedo') pasar(de, i, lado, PASE[modo]);
      marcar(i);
    }
    empezarBarra();
  }

  /* — Paso automático: cuando el canto se completa, pasa la lámina — */
  function corre() {
    return anda && !mouseEnTexto && !tecladoEncima && enPantalla && !document.hidden && !dedo;
  }
  function empezarBarra() {
    clearTimeout(espera);
    if (barra) { barra.onfinish = null; barra.cancel(); }
    barra = botones[actual].querySelector('.carrusel__avance').animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      /* con movimiento reducido avanza de a un segundo, sin deslizarse */
      { duration: ESPERA, fill: 'both', easing: reducido.matches ? 'steps(' + ESPERA / 1000 + ', end)' : 'linear' });
    barra.onfinish = avanzar;
    seguir();
    /* La foto que viene queda lista, para que el pase no se trabe */
    var proxima = imagen(vuelta(actual + 1));
    if (proxima.decode) proxima.decode().catch(function () {});
  }
  function seguir() {
    if (!barra || barra.playState === 'finished') return;
    if (corre()) barra.play(); else barra.pause();
  }
  function avanzar() {
    if (!corre() || !imagen(vuelta(actual + 1)).complete) { espera = setTimeout(avanzar, 200); return; }
    var conFoco = document.activeElement === botones[actual];
    ir(actual + 1, 1, 'solo');
    if (conFoco) enfocar();
  }
  function marcha(si) {
    anda = si;
    raiz.toggleAttribute('data-quieto', !si);
    rotular();
    seguir();
  }
  /* El foco acompaña a la línea activa: la pausa queda siempre a mano del teclado, sin frenar el reloj */
  function enfocar() {
    botones[actual].focus({ preventScroll: true });
    tecladoEncima = false;
    seguir();
  }

  reducido.addEventListener('change', function () { if (reducido.matches) { asentar(); marcha(false); } });
  document.addEventListener('visibilitychange', seguir);
  /* Al volver con «Atrás», el mouse o el dedo ya no están donde quedaron */
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    mouseEnTexto = tecladoEncima = false;
    dedo = null;
    asentar();
    seguir();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { enPantalla = e[e.length - 1].isIntersecting; seguir(); }, { threshold: 0.35 }).observe(raiz);
  }

  /* Mientras se lee o se usa el texto, no se lo saca de abajo de los ojos */
  laminas.forEach(function (l) {
    var t = l.querySelector('.lamina__texto');
    t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { mouseEnTexto = true; seguir(); } });
    t.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { mouseEnTexto = false; seguir(); } });
  });
  raiz.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { tecladoEncima = true; seguir(); } });
  raiz.addEventListener('focusout', function () { tecladoEncima = false; seguir(); });

  /* — Botones: clic, flechas, Inicio y Fin — */
  botones.forEach(function (b, i) {
    b.addEventListener('click', function () {
      tecladoEncima = false;
      if (i !== actual) { ir(i, i > actual ? 1 : -1, 'elegido'); return; }
      marcha(!anda);
      aviso.textContent = anda ? 'Paso automático en marcha' : 'Paso automático en pausa';
    });
  });
  indice.addEventListener('keydown', function (e) {
    var a = { ArrowRight: actual + 1, ArrowLeft: actual - 1, Home: 0, End: total - 1 }[e.key];
    if (a === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    if (a !== actual) ir(a, a > actual ? 1 : -1, 'elegido');
    enfocar();
  });

  /* — Dedo: el mismo pase, con el borde siguiendo al dedo 1 a 1 — */
  var corrido = false;

  zona.addEventListener('pointerdown', function (e) {
    corrido = false;
    if (e.pointerType === 'mouse' || dedo) return;
    dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, sigue: false };
    seguir();
  });
  zona.addEventListener('pointermove', function (e) {
    if (!dedo || e.pointerId !== dedo.id) return;
    var dx = e.clientX - dedo.x;
    if (!dedo.sigue) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - dedo.y)) return;
      asentar();
      dedo.sigue = corrido = true;
      dedo.x = e.clientX;
      dx = 0;
      try { zona.setPointerCapture(e.pointerId); } catch (err) { /* el puntero ya se soltó */ }
    }
    var lado = dx < 0 ? 1 : -1;
    var otra = vuelta(actual + lado);
    usadas = usadas.filter(function (i) {
      if (i === actual || i === otra) return true;
      limpiar(i);
      return false;
    });
    dedo.dx = dx;
    var avance = Math.min(1, Math.abs(dx) / zona.clientWidth);
    ubicar(actual, false, avance, lado, 0);
    ubicar(otra, true, avance, lado, 0);
    fotos[otra].style.zIndex = '2';
  });
  function soltar(e) {
    if (!dedo || e.pointerId !== dedo.id) return;
    var d = dedo;
    dedo = null;
    if (!d.sigue) { seguir(); return; }
    var largo = Math.abs(d.dx);
    var pasa = e.type === 'pointerup' && largo > 0 &&
      (largo > zona.clientWidth * 0.35 || (largo > 24 && largo / Math.max(1, e.timeStamp - d.t) > 0.3));
    var lado = d.dx < 0 ? 1 : -1;
    var otra = vuelta(actual + lado);
    var ms = reducido.matches ? 0 : PASE.dedo;
    ubicar(actual, false, pasa ? 1 : 0, lado, ms, CURVA_DEDO);
    ubicar(otra, true, pasa ? 1 : 0, lado, ms, CURVA_DEDO);
    limpieza = setTimeout(asentar, ms + 40);
    if (pasa) ir(otra, lado, 'dedo'); else seguir();
  }
  zona.addEventListener('pointerup', soltar);
  zona.addEventListener('pointercancel', soltar);
  /* Arrastrar desde el enlace no lo abre */
  zona.addEventListener('click', function (e) { if (corrido) { e.preventDefault(); corrido = false; } }, true);

  marcar(0);
  marcha(anda);
  empezarBarra();
})();
