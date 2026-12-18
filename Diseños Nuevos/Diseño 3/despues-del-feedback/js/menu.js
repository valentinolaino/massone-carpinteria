/* Menú en celular: abre y cierra la lista grande de secciones. */
(function () {
  'use strict';
  var cab = document.querySelector('.cab');
  if (!cab) return;
  var boton = cab.querySelector('.cab__abrir');
  var nav = cab.querySelector('.cab__nav');
  if (!boton || !nav) return;

  boton.hidden = false;

  function abrir(estado) {
    boton.setAttribute('aria-expanded', String(estado));
    boton.querySelector('.cab__abrir-texto').textContent = estado ? 'Cerrar' : 'Menú';
    if (estado) cab.setAttribute('data-abierto', '');
    else cab.removeAttribute('data-abierto');
  }

  boton.addEventListener('click', function () {
    abrir(boton.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && cab.hasAttribute('data-abierto')) {
      abrir(false);
      boton.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (cab.hasAttribute('data-abierto') && !cab.contains(e.target)) abrir(false);
  });

  var escritorio = window.matchMedia('(min-width: 1021px)');
  function alCambiar() { if (escritorio.matches) abrir(false); }
  if (escritorio.addEventListener) escritorio.addEventListener('change', alCambiar);
})();
