/* Íconos SVG en línea (sin emoji). En Astro: src/components/Icon.astro */
window.MS = window.MS || {};
MS.icon = function (name) {
  const p = {
    wa: '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/>',
    mail: '<path fill="none" stroke="currentColor" stroke-width="1.7" d="M3.5 6.5h17v11h-17z"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="m4 7 8 6.2L20 7"/>',
    menu: '<path stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 8h16M4 16h16"/>',
    close: '<path stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="m6 6 12 12M18 6 6 18"/>',
    upload: '<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5M4.5 15v4.5h15V15"/>',
    file: '<path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M6 3h8l4 4v14H6z"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M14 3v4h4"/>',
    check: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/>',
    alert: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M12 7.5v5.5M12 16.4v.1"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    clock: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M12 7v5l3 2"/>',
    ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>'
  }[name] || '';
  return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' + p + '</svg>';
};

/* Helpers compartidos */
MS.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Marca los [datos a confirmar] como .tbd para que se vean siempre */
MS.tbd = (s) => MS.esc(s).replace(/\[([^\]]+)\]/g, '<span class="tbd">[$1]</span>');
MS.waLink = (text) => 'https://wa.me/' + MASSONE.contacto.wa + '?text=' + encodeURIComponent(text);
MS.mailLink = (subject, body) => 'mailto:' + MASSONE.contacto.mail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
/* Foto o placeholder: misma API cuando lleguen las fotos reales */
/* Foto: si el dato trae img (foto de ejemplo en assets/img/ejemplos), va la foto; si no, el lugar tonal con la etiqueta.
   data-foto conserva qué foto propia va ahí, para reemplazarla. */
MS.photo = (label, tono, cls = '', extra = '', d = null, eager = false) => d && d.img
  ? '<div class="ph ' + cls + '" data-tono="' + tono + '" data-foto="' + MS.esc(label) + '" ' + extra + '><img src="assets/img/ejemplos/' + d.img + '.jpg" alt="' + MS.esc(d.imgAlt) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async"></div>'
  : '<div class="ph ' + cls + '" data-tono="' + tono + '" ' + extra + '><span class="ph__label" aria-hidden="true">' + MS.esc(label) + '</span></div>';
