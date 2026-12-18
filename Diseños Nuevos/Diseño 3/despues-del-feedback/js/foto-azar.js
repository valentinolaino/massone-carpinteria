/* La foto de cada lámina del inicio cambia al recargar la página.
   <img data-alternativas="nombre-a nombre-b …"> usa assets/img/fotos/<nombre>-720.jpg y -1400.jpg
   (con data-grande, también -2400.jpg).
   Sin JS queda la foto escrita en el HTML. */
(function () {
  'use strict';
  var RUTA = 'assets/img/fotos/';
  document.querySelectorAll('img[data-alternativas]').forEach(function (img) {
    var opciones = img.getAttribute('data-alternativas').trim().split(/\s+/);
    if (opciones.length < 2) return;
    var elegida = opciones[Math.floor(Math.random() * opciones.length)];
    img.srcset = RUTA + elegida + '-720.jpg 720w, ' + RUTA + elegida + '-1400.jpg 1400w' +
      (img.hasAttribute('data-grande') ? ', ' + RUTA + elegida + '-2400.jpg 2400w' : '');
    img.src = RUTA + elegida + '-1400.jpg';
  });
})();
