/* Filtro con imágenes del catálogo (Modulares): muestra solo un tipo de mueble.
   Cambia con clic; sin JS se ven todos. */
(function () {
  'use strict';
  document.querySelectorAll('[data-filtro]').forEach(function (filtro) {
    var catalogo = document.getElementById(filtro.getAttribute('data-filtro'));
    if (!catalogo) return;
    var botones = filtro.querySelectorAll('button[data-tipo]');
    var items = catalogo.querySelectorAll('[data-tipo]');
    var estado = document.getElementById(filtro.getAttribute('data-filtro') + '-estado');

    filtro.hidden = false;

    botones.forEach(function (boton) {
      boton.addEventListener('click', function () {
        var tipo = boton.getAttribute('data-tipo');
        botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b === boton)); });
        var visibles = 0;
        items.forEach(function (item) {
          var mostrar = tipo === 'todos' || item.getAttribute('data-tipo') === tipo;
          item.hidden = !mostrar;
          if (mostrar) visibles++;
        });
        if (estado) estado.textContent = visibles + (visibles === 1 ? ' mueble' : ' muebles');
      });
    });
  });
})();
