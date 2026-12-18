/* La manzana del inicio: las cuatro líneas en una sola maqueta.
   - Señalar un nombre o su lote (mouse, foco o toque) levanta ese lote, enciende sus detalles en
     dorado, atenúa el resto y manda el camión hasta ahí. Un clic entra a la página.
   - Al cargar, el camión hace un recorrido corto por las cuatro y vuelve a su lugar. Pasa una sola
     vez, dura menos de cinco segundos y se corta apenas la persona señala algo.
   - Las líneas de referencia unen cada nombre con su lote y lo siguen cuando se mueve.
   Con movimiento reducido no hay recorrido ni camión en marcha: el lote se marca en el lugar. */
(function () {
  'use strict';
  var raiz = document.querySelector('[data-manzana]');
  if (!raiz) return;
  var dibujo = raiz.querySelector('.manzana__dibujo');
  var guias = raiz.querySelector('.manzana__guias');
  if (!dibujo) return;
  var CLAVES = ['edificios', 'empresarial', 'modulo', 'home'];
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  var angosto = window.matchMedia('(max-width: 900px)');
  var SVG = 'http://www.w3.org/2000/svg';

  var lineas = CLAVES.map(function (c) {
    var g = document.createElementNS(SVG, 'g');
    var trazo = document.createElementNS(SVG, 'path');
    var punto = document.createElementNS(SVG, 'circle');
    punto.setAttribute('r', '4.5');
    g.appendChild(trazo);
    g.appendChild(punto);
    guias.appendChild(g);
    return { clave: c, guia: g, trazo: trazo, punto: punto,
      llamado: raiz.querySelector('.llamado[data-linea="' + c + '"]'),
      lote: raiz.querySelector('.lote[data-linea="' + c + '"]') };
  });
  lineas.forEach(function (l) { l.pin = l.lote.querySelector('.lote__pin'); l.nombre = l.llamado.querySelector('.llamado__nombre'); });

  /* — Líneas de referencia: siguen el filete del nombre y después buscan el lote — */
  function trazar() {
    if (angosto.matches) return;
    var base = raiz.getBoundingClientRect();
    var datos = lineas.map(function (l) { return [l.nombre.getBoundingClientRect(), l.pin.getBoundingClientRect()]; });
    lineas.forEach(function (l, i) {
      var n = datos[i][0];
      var p = datos[i][1];
      var izquierda = i < 2;
      var x0 = (izquierda ? n.right : n.left) - base.left;
      var y0 = n.bottom - base.top - 0.75;
      var x1 = p.left + p.width / 2 - base.left;
      var y1 = p.top + p.height / 2 - base.top;
      var codo = x0 + (izquierda ? 1 : -1) * Math.min(28, Math.abs(x1 - x0) * 0.25);
      l.trazo.setAttribute('d', 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'H' + codo.toFixed(1) + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1));
      l.punto.setAttribute('cx', x1.toFixed(1));
      l.punto.setAttribute('cy', y1.toFixed(1));
    });
  }
  var hasta = 0;
  var siguiendo = null;
  function seguir(ms) { /* mientras un lote sube o baja, la línea va con él */
    hasta = Math.max(hasta, performance.now() + ms);
    if (siguiendo) return;
    (function paso() {
      trazar();
      siguiendo = performance.now() < hasta ? requestAnimationFrame(paso) : null;
    })();
  }

  /* — Camión — */
  var LADO = Number(dibujo.getAttribute('data-lote'));
  var CALLE = Number(dibujo.getAttribute('data-calle'));
  var C = LADO + CALLE / 2;
  var camion = raiz.querySelector('[data-camion]');
  var lado = camion.querySelector('[data-camion-lado]');
  var va = camion.querySelector('[data-camion-va]');
  var vuelve = camion.querySelector('[data-camion-vuelve]');
  var delante = raiz.querySelector('.lote[data-linea="home"]');
  var detras = raiz.querySelector('.lote[data-linea="empresarial"]');
  /* Parada de cada línea, en la calle que le toca. El centro es [C, C] */
  var PARADAS = { edificios: [LADO * 0.42, C], empresarial: [C, C + LADO * 0.62], modulo: [C, LADO * 0.42], home: [C + LADO * 0.62, C] };
  var DESCANSO = [C, C + LADO * 0.86]; /* estacionado adelante, donde nada lo tapa */
  var lugar = DESCANSO.slice();
  var cola = [];
  var marcha = null;
  var antes = 0;
  var llegada = null;

  function ponerCamion(dx, dy) {
    var x = lugar[0];
    var y = lugar[1];
    /* -5: la calle está más abajo que los lotes */
    camion.setAttribute('transform', 'translate(' + ((x - y) * 0.866).toFixed(2) + ' ' + ((x + y) * 0.5 + 5).toFixed(2) + ')');
    if (dx || dy) {
      lado.setAttribute('transform', dy ? 'scale(-1 1)' : '');
      va.style.display = dx + dy > 0 ? '' : 'none';
      vuelve.style.display = dx + dy > 0 ? 'none' : '';
    }
    /* Orden del dibujo: en las calles del fondo lo tapan los lotes del medio; en las de adelante, no */
    var siguiente = x > C + 0.5 || y > C + 0.5 ? delante : detras;
    if (camion.nextSibling !== siguiente) dibujo.insertBefore(camion, siguiente);
  }
  function andar(ahora) {
    var dt = Math.min(40, ahora - antes);
    antes = ahora;
    var queda = dt * velocidad;
    while (queda > 0 && cola.length) {
      var m = cola[0];
      var dx = m[0] - lugar[0];
      var dy = m[1] - lugar[1];
      var d = Math.abs(dx) + Math.abs(dy);
      if (d <= queda) { lugar = m.slice(); queda -= d; cola.shift(); if (d) ponerCamion(dx, dy); }
      else {
        /* frena al llegar, como todo lo demás en el sitio */
        var f = cola.length === 1 ? Math.max(0.16, Math.min(1, d / 26)) : 1;
        lugar = [lugar[0] + Math.sign(dx) * queda * f, lugar[1] + Math.sign(dy) * queda * f];
        queda = 0;
        ponerCamion(dx, dy);
      }
    }
    if (cola.length) marcha = requestAnimationFrame(andar);
    else { marcha = null; var l = llegada; llegada = null; if (l) l(); }
  }
  var velocidad = 0.2; /* unidades de maqueta por milisegundo */
  function ir(destino, alLlegar) {
    llegada = alLlegar || null;
    cola = [];
    var enX = Math.abs(lugar[1] - C) < 0.01;
    var mismaCalle = (enX && destino[1] === C) || (Math.abs(lugar[0] - C) < 0.01 && destino[0] === C);
    if (!mismaCalle) cola.push([C, C]);
    cola.push(destino);
    if (!marcha) { antes = performance.now(); marcha = requestAnimationFrame(andar); }
  }
  ponerCamion(0, 1);

  /* — Señalar una línea — */
  var activa = null;
  function marcar(clave) {
    activa = clave;
    lineas.forEach(function (l) {
      var si = l.clave === clave;
      l.lote.toggleAttribute('data-activa', si);
      l.llamado.toggleAttribute('data-activa', si);
      l.guia.toggleAttribute('data-activa', si);
    });
    seguir(reducido.matches ? 0 : 520);
  }
  var apagar = null;
  function elegir(clave) {
    terminarRecorrido();
    window.clearTimeout(apagar);
    raiz.setAttribute('data-elegida', clave);
    if (clave === activa) return;
    marcar(clave);
    if (!reducido.matches) ir(PARADAS[clave]);
  }
  function soltar() {
    window.clearTimeout(apagar);
    apagar = window.setTimeout(function () { raiz.removeAttribute('data-elegida'); marcar(null); }, 90);
  }
  lineas.forEach(function (l) {
    [l.llamado, l.lote].forEach(function (el) {
      el.addEventListener('pointerenter', function () { elegir(l.clave); });
      el.addEventListener('pointerleave', soltar);
      el.addEventListener('pointercancel', soltar);
    });
    l.llamado.addEventListener('focus', function () { if (l.llamado.matches(':focus-visible')) elegir(l.clave); });
    l.llamado.addEventListener('blur', soltar);
  });

  /* — Recorrido de bienvenida — */
  var recorriendo = false;
  var espera = null;
  function terminarRecorrido() {
    if (!recorriendo) return;
    recorriendo = false;
    window.clearTimeout(espera);
    llegada = null;
  }
  function recorrer(i) {
    if (!recorriendo) return;
    if (i === CLAVES.length) { marcar(null); recorriendo = false; ir(DESCANSO); return; }
    var c = CLAVES[i];
    marcar(c);
    ir(PARADAS[c], function () { espera = window.setTimeout(function () { recorrer(i + 1); }, 260); });
  }
  if (!reducido.matches) {
    seguir(1100);
    recorriendo = true;
    espera = window.setTimeout(function () { if (window.scrollY < 200 && !document.hidden) recorrer(0); else recorriendo = false; }, 900);
  }

  /* — Profundidad: la maqueta responde apenas al puntero, más lo que está más cerca — */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducido.matches) {
    var CERCA = { edificios: 0.35, empresarial: 0.8, modulo: 0.8, home: 1.3 };
    var mira = [0, 0];
    var hoy = [0, 0];
    var mirando = null;
    var entradas = lineas.map(function (l) { return { g: l.lote, f: CERCA[l.clave], t: l.lote.getAttribute('transform') }; });
    var inclinar = function () {
      hoy[0] += (mira[0] - hoy[0]) * 0.09;
      hoy[1] += (mira[1] - hoy[1]) * 0.09;
      entradas.forEach(function (e) {
        e.g.setAttribute('transform', e.t + ' translate(' + (hoy[0] * e.f * 2.6).toFixed(2) + ' ' + (hoy[1] * e.f * 1.6).toFixed(2) + ')');
      });
      if (!siguiendo) trazar();
      mirando = Math.abs(mira[0] - hoy[0]) + Math.abs(mira[1] - hoy[1]) > 0.004 ? requestAnimationFrame(inclinar) : null;
    };
    raiz.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      mira = [(e.clientX / window.innerWidth - 0.5) * -2, (e.clientY / window.innerHeight - 0.5) * -2];
      if (!mirando) mirando = requestAnimationFrame(inclinar);
    });
    raiz.addEventListener('pointerleave', function () { mira = [0, 0]; if (!mirando) mirando = requestAnimationFrame(inclinar); });
  }

  trazar();
  if ('ResizeObserver' in window) new ResizeObserver(trazar).observe(raiz);
  else window.addEventListener('resize', trazar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(trazar);
})();
