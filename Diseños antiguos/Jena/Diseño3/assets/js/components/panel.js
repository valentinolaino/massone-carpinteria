/* Componente: Paneles de la portada (el momento principal).
   En Astro: src/components/Panels.astro (HTML estático) + un script de ~1 KB para la intención de hover y los nombres de transición.
   La transición panel → encabezado de sección usa View Transitions entre documentos (@view-transition { navigation: auto }).
   En Astro con <ClientRouter />, lo mismo se logra con transition:name={`sec-${id}`} en el panel y en el encabezado. */
MS.renderPanels = function (mount) {
  const compact = mount.dataset.variant === 'compact';
  const html = MASSONE.secciones.map((s, i) => {
    const lead = s.destacada ? ' panel--lead' : '';
    return '<li class="panels__item' + lead + '">' +
      '<a class="panel ph scrim on-photo" data-tono="' + s.tono + '" data-sec="' + s.id + '" href="' + s.href + '"' +
        ' aria-labelledby="pt-' + s.id + '" aria-describedby="pd-' + s.id + '" data-foto="' + MS.esc(s.foto) + '">' +
        (s.img ? '<img src="assets/img/ejemplos/' + s.img + '.jpg" alt="' + MS.esc(s.imgAlt) + '"' + (compact ? ' loading="lazy"' : i === 0 ? ' fetchpriority="high"' : '') + ' decoding="async">' : '<span class="ph__label" aria-hidden="true">' + MS.esc(s.foto) + '</span>') +
        (s.destacada && !compact ? '<span class="panel__flag">Para constructoras</span>' : '') +
        '<span class="panel__body">' +
          (s.destacada && !compact ? '' : '<span class="panel__pub">' + s.publico + '</span>') +
          '<span class="panel__title" id="pt-' + s.id + '">' + s.nombre + '</span>' +
          '<span class="panel__more"><span class="panel__more-in">' +
            '<span class="panel__desc" id="pd-' + s.id + '">' + s.bajada + '</span>' +
            '<span class="panel__cta" aria-hidden="true">' + s.cta + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          '</span></span>' +
        '</span>' +
      '</a></li>';
  }).join('');
  if (!compact) mount.setAttribute('data-hide-wa', '');
  mount.innerHTML = '<ul class="panels' + (compact ? ' panels--compact' : '') + '" role="list">' + html + '</ul>';
  if (compact) return;

  const list = mount.querySelector('.panels');
  const panels = [...list.querySelectorAll('.panel')];
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1081px)');
  let t;
  const open = (p) => {
    panels.forEach((x) => x.parentElement.classList.toggle('is-open', x === p));
    list.classList.toggle('has-open', !!p);
  };
  /* Intención de hover: 70 ms antes de abrir, para que barrer con el mouse no haga parpadear los paneles.
     Es una transición CSS (flex-grow), así que se puede interrumpir y redirigir en cualquier momento. */
  panels.forEach((p) => {
    p.addEventListener('pointerenter', () => { if (!fine.matches) return; clearTimeout(t); t = setTimeout(() => open(p), 70); });
    p.addEventListener('focus', () => { if (fine.matches || innerWidth > 1080) open(p); });
  });
  list.addEventListener('pointerleave', () => { clearTimeout(t); t = setTimeout(() => open(null), 120); });
  list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) open(null); });
};

/* Nombres de View Transition: solo el panel que se toca recibe el nombre, así el resto no compite.
   pageswap: al salir de la portada. pagereveal: al volver desde una sección (morph inverso). */
(function () {
  const secFromUrl = (url) => {
    const s = MASSONE.secciones.find((x) => url && new URL(url).pathname.endsWith('/' + x.href));
    return s && s.id;
  };
  const name = (el, id) => {
    if (!el) return;
    el.style.viewTransitionName = 'sec-' + id;
    const title = el.querySelector('.panel__title');
    if (title) title.style.viewTransitionName = 'sec-title-' + id;
  };
  window.addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !document.querySelector('.panels:not(.panels--compact)')) return;
    const id = secFromUrl(e.activation && e.activation.entry && e.activation.entry.url);
    if (!id) return;
    name(document.querySelector('.panel[data-sec="' + id + '"]'), id);
  });
  window.addEventListener('pagereveal', (e) => {
    if (!e.viewTransition || !navigation || !navigation.activation || !navigation.activation.from) return;
    const id = secFromUrl(navigation.activation.from.url);
    const run = () => {
      const p = document.querySelector('.panels:not(.panels--compact) .panel[data-sec="' + id + '"]');
      if (!p) return;
      name(p, id);
      e.viewTransition.finished.finally(() => { p.style.viewTransitionName = ''; p.querySelector('.panel__title').style.viewTransitionName = ''; });
    };
    id && (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run());
  });
})();
