/* Marca que hay JavaScript, antes de pintar. Sin JS, el sitio se ve completo
   (nada queda oculto esperando una animación). */
document.documentElement.classList.add('js');

/* Microinteracciones que comparten varias páginas (precio, cantidad, filtros, fotos).
   Con movimiento reducido no se mueve nada: el dato cambia en el lugar. */
window.MassoneMovimiento = {
  reducido: function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; },
  /* Cambia el texto de un dato; el nuevo entra desde abajo si subió y desde arriba si bajó */
  dato: function (el, texto, sube) {
    texto = String(texto);
    if (el.textContent === texto) return;
    var estaba = el.textContent !== '';
    el.textContent = texto;
    if (estaba) this.entra(el, sube);
  },
  entra: function (el, sube) {
    if (!el || !el.animate || this.reducido()) return;
    el.animate([{ opacity: 0, transform: 'translateY(' + (sube ? '' : '-') + '0.35em)' }, { opacity: 1, transform: 'none' }],
      { duration: 200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }
};
