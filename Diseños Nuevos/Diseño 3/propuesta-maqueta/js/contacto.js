/* Datos de contacto y armado de enlaces de WhatsApp y mail.
   El número, el mail y el Instagram definitivos están [a confirmar]: los del logo no son los finales.
   Con el número vacío, wa.me abre WhatsApp para elegir el chat, con el mensaje ya escrito. */
(function () {
  'use strict';

  var CONTACTO = {
    whatsapp: '',   // [dato a confirmar] formato internacional sin signos, p. ej. 54911XXXXXXXX
    mail: ''        // [dato a confirmar]
  };

  function enlaceWhatsApp(texto) {
    return 'https://wa.me/' + CONTACTO.whatsapp + '?text=' + encodeURIComponent(texto);
  }

  function enlaceMail(asunto, cuerpo) {
    return 'mailto:' + CONTACTO.mail +
      '?subject=' + encodeURIComponent(asunto) +
      '&body=' + encodeURIComponent(cuerpo);
  }

  window.MassoneContacto = {
    datos: CONTACTO,
    whatsapp: enlaceWhatsApp,
    mail: enlaceMail
  };

  /* Enlaces directos declarados en el HTML: <a data-wa="texto"> y <a data-mail="asunto|cuerpo">.
     Sin JS, el href del HTML ya apunta a wa.me / mailto genéricos. */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = enlaceWhatsApp(a.getAttribute('data-wa'));
  });
  document.querySelectorAll('[data-mail]').forEach(function (a) {
    var partes = a.getAttribute('data-mail').split('|');
    a.href = enlaceMail(partes[0], partes[1] || '');
  });
})();
