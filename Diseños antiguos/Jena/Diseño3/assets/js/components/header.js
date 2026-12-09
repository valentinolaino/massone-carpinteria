/* Componente: Encabezado + menú del celular. En Astro: src/components/Header.astro (+ MobileMenu.tsx como isla). */
MS.renderHeader = function (mount) {
  const current = document.body.dataset.page || '';
  const links = MASSONE.secciones.map((s) => ({ id: s.id, href: s.href, label: s.nombre }));
  links.push({ id: 'contacto', href: 'contacto.html', label: 'Contacto' });
  const item = (l) => '<li><a href="' + l.href + '"' + (l.id === current ? ' aria-current="page"' : '') + '>' + l.label + '</a></li>';
  const c = MASSONE.contacto;

  mount.outerHTML =
    '<a class="skip" href="#contenido">Saltar al contenido</a>' +
    '<header class="hdr" id="hdr">' +
      '<div class="hdr__in">' +
        '<a class="brand" href="index.html" aria-label="Carpintería Massone, ir a la portada">' +
          '<img src="assets/img/isotipo.png" width="34" height="27" alt="">' +
          '<span class="brand__name" translate="no"><span class="brand__pre">Carpintería </span>Massone</span>' +
        '</a>' +
        '<nav class="hdr__nav" aria-label="Principal"><ul role="list">' + links.map(item).join('') + '</ul></nav>' +
        /* WhatsApp vive en el encabezado fijo: siempre a mano y nunca tapa contenido */
        '<a class="hdr__wa" href="' + MS.waLink('Hola, les escribo desde el sitio de Carpintería Massone.') + '" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">' + MS.icon('wa') + '<span>WhatsApp</span></a>' +
        '<button class="hdr__menu" type="button" aria-haspopup="dialog" aria-controls="menu" aria-expanded="false">' +
          '<span>Menú</span>' + MS.icon('menu') +
        '</button>' +
      '</div>' +
    '</header>' +
    /* Menú del celular: hoja inferior al alcance del pulgar (dialog nativo = foco atrapado y Esc) */
    '<dialog class="sheet" id="menu" aria-label="Menú">' +
      '<div class="sheet__grab" aria-hidden="true"></div>' +
      '<nav aria-label="Secciones"><ol class="sheet__list" role="list">' +
        links.map((l) => {
          const s = MASSONE.secciones.find((x) => x.id === l.id);
          return '<li><a href="' + l.href + '"' + (l.id === current ? ' aria-current="page"' : '') + '>' +
            '<span class="sheet__t">' + l.label + '</span>' +
            '<span class="sheet__s">' + (s ? s.publico : 'WhatsApp, mail y horario') + '</span></a></li>';
        }).join('') +
      '</ol></nav>' +
      '<div class="sheet__foot">' +
        '<a class="btn btn--wa btn--block" href="' + MS.waLink('Hola, les escribo desde el sitio de Carpintería Massone.') + '" target="_blank" rel="noopener">' + MS.icon('wa') + 'Escribir por WhatsApp</a>' +
        '<button class="btn btn--block" type="button" data-close>' + MS.icon('close') + 'Cerrar menú</button>' +
      '</div>' +
    '</dialog>';

  const btn = document.querySelector('.hdr__menu');
  const sheet = document.getElementById('menu');
  const close = () => {
    if (!sheet.open) return;
    sheet.classList.add('is-closing');
    const done = () => { sheet.classList.remove('is-closing'); sheet.close(); };
    matchMedia('(prefers-reduced-motion: reduce)').matches ? done() : setTimeout(done, 220);
  };
  btn.addEventListener('click', () => { sheet.showModal(); btn.setAttribute('aria-expanded', 'true'); });
  sheet.addEventListener('close', () => { btn.setAttribute('aria-expanded', 'false'); btn.focus(); });
  sheet.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  sheet.querySelector('[data-close]').addEventListener('click', close);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) close(); }); // toque en el fondo
};
