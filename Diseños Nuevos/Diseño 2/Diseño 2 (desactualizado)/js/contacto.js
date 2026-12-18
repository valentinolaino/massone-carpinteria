/* Datos de contacto y armado de enlaces wa.me y mailto.
   [dato a confirmar]: el teléfono y el mail definitivos todavía no existen (los del logo no son los definitivos).
   Con el número vacío, wa.me abre WhatsApp para elegir contacto, con el mensaje ya escrito. */
(function (w) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  M.contacto = {
    whatsapp: '',
    mail: '',
    wa: function (texto) {
      return 'https://wa.me/' + this.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(texto);
    },
    mailto: function (asunto, cuerpo) {
      return 'mailto:' + this.mail + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
    }
  };
})(window);
