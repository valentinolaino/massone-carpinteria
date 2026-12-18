/* Microanimaciones interactivas: ondas en botones, destello de cambios,
   vuelo de la foto hacia "Mis muebles". Todo se apaga con "reducir movimiento". */
(function (w, d) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  function quieto() { return w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function fino() { return w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches; }
  var puede = function (el) { return el && el.animate && !quieto(); };

  M.anim = {
    /* Entrada suave de un elemento que cambió (foto, dibujo, tarjetas). */
    entrar: function (el, retraso) {
      if (!puede(el)) return;
      el.animate([{ opacity: 0, transform: 'translateY(8px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: retraso || 0, easing: 'cubic-bezier(.22,.7,.2,1)', fill: 'backwards' });
    },
    /* Resalta un elemento cuyo valor cambió. */
    destello: function (el) {
      if (!puede(el)) return;
      el.animate([{ backgroundColor: 'rgba(201,162,39,.45)' }, { backgroundColor: 'rgba(201,162,39,0)' }], { duration: 900, easing: 'ease-out' });
    },
    /* Una copia de la foto vuela hasta el ícono de Mis muebles. */
    volar: function (origen, destino) {
      if (!puede(origen) || !destino) return;
      var a = origen.getBoundingClientRect(), b = destino.getBoundingClientRect();
      if (!a.width || !b.width) return;
      var c = origen.cloneNode(true);
      c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); c.alt = '';
      c.className = 'volador';
      c.style.cssText = 'position:fixed;z-index:200;pointer-events:none;border-radius:12px;object-fit:cover;left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;';
      d.body.appendChild(c);
      var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
      var an = c.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + dx * 0.6 + 'px,' + (dy * 0.6 - 60) + 'px) scale(.4)', opacity: .95, offset: .6 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.05)', opacity: .2 }], { duration: 750, easing: 'cubic-bezier(.5,0,.4,1)' });
      an.onfinish = function () { c.remove(); };
    }
  };

  /* Onda al hacer clic en cualquier botón */
  d.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn');
    if (!b || b.disabled || quieto()) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 1.6;
    var o = d.createElement('span');
    o.className = 'onda';
    o.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px;';
    b.appendChild(o);
    o.addEventListener('animationend', function () { o.remove(); });
  });
})(window, document);
