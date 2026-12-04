/* Componente: Tarjeta de producto (no cuadrada: 4:5, punta curva arriba a la izquierda).
   En Astro: src/components/ProductCard.astro. Props: producto, tamaño ("normal" | "ancha"). */
MS.listMedidas = (arr) => arr.length === 1 ? arr[0] + ' cm' : arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1] + ' cm';

MS.productCard = function (p, size) {
  return '<li class="card' + (size === 'ancha' ? ' card--wide' : '') + '">' +
    '<a class="card__link" href="producto.html?p=' + p.id + '">' +
      MS.photo(p.foto, p.tono, 'card__photo tip', p.img ? '' : 'role="img" aria-label="' + MS.esc(p.foto) + '"', p) +
      '<span class="card__txt">' +
        '<span class="card__name">' + p.nombre + '</span>' +
        '<span class="card__desc">' + p.bajada + '</span>' +
        '<span class="card__meta">' + (p.medidaLibre ? 'A la medida de tu vano' : 'Medidas: ' + MS.listMedidas(p.medidas)) + '</span>' +
      '</span>' +
    '</a></li>';
};

/* Catálogo con estados: cargando (esqueleto), vacío y con productos */
MS.renderCatalog = function (mount) {
  const sec = mount.dataset.seccion;
  const state = new URLSearchParams(location.search).get('estado');
  if (state === 'cargando') {
    mount.innerHTML = '<ul class="cards" role="list" aria-busy="true">' + Array.from({ length: 3 }, () => '<li class="card card--skeleton" aria-hidden="true"><span class="card__photo tip"></span><span class="sk sk--t"></span><span class="sk"></span></li>').join('') + '</ul><p class="sr-only" role="status">Cargando el catálogo</p>';
    return;
  }
  const items = state === 'vacio' ? [] : MASSONE.productos.filter((p) => p.seccion === sec && (!mount.dataset.tipo || p.tipo === mount.dataset.tipo));
  if (!items.length) {
    mount.innerHTML = '<div class="empty tip"><p class="d-3">Todavía no hay muebles cargados en esta sección.</p><p class="muted">Contanos qué necesitás y te respondemos con opciones y medidas.</p><a class="btn" href="' + MS.waLink('Hola, quiero consultar por muebles de ' + (sec === 'home' ? 'Massone Home' : 'Modulares y placares') + '.') + '" target="_blank" rel="noopener">' + MS.icon('wa') + 'Consultar por WhatsApp</a></div>';
    return;
  }
  mount.innerHTML = '<ul class="cards cards--' + sec + '" role="list">' + items.map((p, i) => MS.productCard(p, sec === 'home' && i === 0 ? 'ancha' : '')).join('') + '</ul>';
};
