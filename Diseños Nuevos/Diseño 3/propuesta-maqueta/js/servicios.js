/* Directorio de Empresarial: los cinco trabajos en una lista, uno abierto.
   - Escritorio: siempre hay uno abierto; al elegir otro, su foto entra en el lado izquierdo desde
     donde está en la lista (de abajo si baja, de arriba si sube).
   - Celular: cada uno se abre y se cierra por su cuenta, con la foto adentro. Así, al abrir uno
     no se cierra el de arriba ni salta la página.
   #servicio-lockers en la dirección abre ese trabajo. */
(function () {
  'use strict';
  var sec = document.querySelector('[data-servicios]');
  if (!sec) return;
  var visor = sec.querySelector('.servicios-visor');
  var trabajos = Array.prototype.slice.call(sec.querySelectorAll('.servicio'));
  var ancho = window.matchMedia('(min-width: 900px)');
  var actual = -1;
  var capa = 1;

  var fotos = trabajos.map(function (t) {
    var img = t.querySelector('.servicio__foto img').cloneNode();
    img.alt = '';
    img.sizes = '50vw';
    visor.appendChild(img);
    return img;
  });
  visor.hidden = false;

  function marcar(t, abierto) {
    t.toggleAttribute('data-abierto', abierto);
    t.querySelector('.servicio__boton').setAttribute('aria-expanded', String(abierto));
  }
  function mostrar(i) {
    if (i === actual) return;
    var img = fotos[i];
    var baja = i > actual;
    var primera = actual < 0;
    actual = i;
    img.setAttribute('data-visto', '');
    img.style.zIndex = ++capa;
    if (primera || !img.animate) return;
    if (window.MassoneMovimiento.reducido()) {
      img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease' });
      return;
    }
    img.animate([
      { clipPath: baja ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)', transform: 'scale(1.06)' },
      { clipPath: 'inset(0 0 0 0)', transform: 'none' }
    ], { duration: 620, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' });
  }
  function elegir(i) {
    if (ancho.matches) {
      trabajos.forEach(function (t, j) { marcar(t, j === i); });
      mostrar(i);
    } else {
      marcar(trabajos[i], true);
      actual = i;
      fotos[i].setAttribute('data-visto', '');
      fotos[i].style.zIndex = ++capa;
    }
  }

  trabajos.forEach(function (t, i) {
    t.querySelector('.servicio__boton').addEventListener('click', function () {
      if (!ancho.matches && t.hasAttribute('data-abierto')) marcar(t, false);
      else elegir(i);
    });
  });

  function porDireccion() {
    var i = trabajos.map(function (t) { return '#' + t.id; }).indexOf(location.hash);
    if (i >= 0) elegir(i);
    return i >= 0;
  }
  window.addEventListener('hashchange', porDireccion);
  function acomodar() { if (ancho.matches) elegir(Math.max(0, actual)); }
  if (ancho.addEventListener) ancho.addEventListener('change', acomodar);

  trabajos.forEach(function (t) { marcar(t, false); });
  if (!porDireccion()) elegir(0);
})();
