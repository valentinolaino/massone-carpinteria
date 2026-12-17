/* La foto de cada recuadro del inicio cambia al recargar la página.
   Cada <img data-rotar="foto1.jpg|foto2.jpg" data-alts="alt1|alt2"> elige una al azar. */
(function (d) {
  'use strict';
  d.querySelectorAll('img[data-rotar]').forEach(function (img) {
    var fotos = img.getAttribute('data-rotar').split('|');
    var alts = (img.getAttribute('data-alts') || '').split('|');
    var i = Math.floor(Math.random() * fotos.length);
    if (fotos[i] && img.getAttribute('src') !== fotos[i]) {
      img.src = fotos[i];
      if (alts[i]) img.alt = alts[i];
    }
  });
})(document);
