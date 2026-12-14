/* Pestañas con foto (Massone Home): se cambian solo con clic o teclado, nunca con el scroll.
   Sin JS son enlaces a cada bloque, que se ven todos uno debajo del otro. */
(function () {
  'use strict';
  document.querySelectorAll('[data-pestanas]').forEach(function (grupo) {
    var lista = grupo.querySelector('[data-pestanas-lista]');
    var tabs = Array.prototype.slice.call(lista.querySelectorAll('a'));
    var paneles = tabs.map(function (t) { return document.getElementById(t.hash.slice(1)); });

    lista.setAttribute('role', 'tablist');
    tabs.forEach(function (tab, i) {
      tab.setAttribute('role', 'tab');
      tab.id = 'tab-' + paneles[i].id;
      paneles[i].setAttribute('role', 'tabpanel');
      paneles[i].setAttribute('aria-labelledby', tab.id);
      paneles[i].tabIndex = 0;
    });

    function activar(indice, enfocar, inicial) {
      tabs.forEach(function (tab, i) {
        var activa = i === indice;
        tab.setAttribute('aria-selected', String(activa));
        tab.tabIndex = activa ? 0 : -1;
        paneles[i].hidden = !activa;
      });
      if (enfocar) tabs[indice].focus();
      if (!inicial && history.replaceState) history.replaceState(null, '', '#' + paneles[indice].id);
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function (e) { e.preventDefault(); activar(i, false); });
      tab.addEventListener('keydown', function (e) {
        var destino = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') destino = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') destino = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') destino = 0;
        if (e.key === 'End') destino = tabs.length - 1;
        if (destino !== null) { e.preventDefault(); activar(destino, true); }
      });
    });

    var inicial = paneles.findIndex(function (p) { return '#' + p.id === location.hash; });
    activar(inicial >= 0 ? inicial : 0, false, true);
  });
})();
