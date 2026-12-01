/* Componente: Pie con contacto + botón flotante de WhatsApp. En Astro: src/components/Footer.astro + WhatsAppButton.astro */
MS.renderFooter = function (mount) {
  const c = MASSONE.contacto;
  const hi = 'Hola, les escribo desde el sitio de Carpintería Massone.';
  mount.outerHTML =
    '<footer class="ftr" id="contacto-pie">' +
      '<div class="wrap">' +
        '<div class="ftr__top">' +
          '<h2 class="d-1 ftr__title">Consultanos.</h2>' +
          '<p class="ftr__lead">Respondemos por WhatsApp y por mail. El sitio no cobra: cada pedido se confirma con nosotros.</p>' +
        '</div>' +
        '<ul class="ftr__ways" role="list">' +
          '<li><a href="' + MS.waLink(hi) + '" target="_blank" rel="noopener">' + MS.icon('wa') + '<span><strong>WhatsApp</strong><span>' + MS.tbd(c.waLabel) + '</span></span></a></li>' +
          '<li><a href="' + MS.mailLink('Consulta desde el sitio', '') + '">' + MS.icon('mail') + '<span><strong>Mail</strong><span>' + MS.tbd(c.mailLabel) + '</span></span></a></li>' +
          '<li><div>' + MS.icon('clock') + '<span><strong>Horario</strong><span>' + MS.tbd(c.horario) + '</span></span></div></li>' +
          '<li><div>' + MS.icon('ig') + '<span><strong>Instagram</strong><span>' + MS.tbd(c.ig) + '</span></span></div></li>' +
        '</ul>' +
        '<div class="ftr__bottom">' +
          '<nav aria-label="Secciones del pie"><ul role="list">' +
            MASSONE.secciones.map((s) => '<li><a href="' + s.href + '">' + s.nombre + '</a></li>').join('') +
            '<li><a href="contacto.html">Contacto</a></li>' +
          '</ul></nav>' +
          '<p class="small muted">Carpintería Massone. Taller propio, ' + MS.tbd(c.zona) + '. Fabricamos por pedido.</p>' +
          '<p class="small muted">Prototipo, propuesta 3 «Gran formato». <a class="link" href="hoja.html">Hoja de diseño y cobertura</a></p>' +
        '</div>' +
      '</div>' +
    '</footer>';
};
