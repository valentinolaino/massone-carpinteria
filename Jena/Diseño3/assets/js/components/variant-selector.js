/* Componente: Ficha de producto + selector de variantes (estilo Mercado Libre, RF-07/08/09/10/11).
   En Astro: src/pages/producto/[id].astro + VariantSelector.tsx (isla React). La selección vive en la URL (se puede compartir).
   Reglas:
   - Medidas 60/90/120/180 cm. Las que el mueble no tiene se muestran deshabilitadas con el motivo.
   - Cajón interno solo con frente de puertas.
   - Terminación curva no disponible con colores de veta (y viceversa): deshabilitado + explicación visible. */
MS.renderProduct = function (mount) {
  const q = new URLSearchParams(location.search);
  const D = MASSONE;
  const p = D.productos.find((x) => x.id === (q.get('p') || 'rack'));
  const secName = { home: 'Massone Home', modulares: 'Modulares y placares' };
  const secHref = { home: 'home.html', modulares: 'modulares.html' };

  if (!p) { // Estado de error: producto inexistente
    mount.innerHTML = '<section class="wrap section notfound-prod"><h1 class="d-1">No encontramos ese mueble.</h1><p class="lead">Puede que el enlace esté incompleto o que el mueble ya no esté en el catálogo.</p><div class="row-btns"><a class="btn btn--primary" href="home.html">Ver Massone Home</a><a class="btn" href="modulares.html">Ver Modulares y placares</a></div></section>';
    document.title = 'Mueble no encontrado · Carpintería Massone';
    return;
  }
  document.title = p.nombre + ' · ' + secName[p.seccion] + ' · Carpintería Massone';
  const o = p.opciones;
  const MAX_WORDS = 30;
  const st = {
    medida: +q.get('m') || p.medidas[p.medidas.length - 1],
    frente: o.frenteFijo || q.get('f') || 'puertas',
    cajon: q.get('ci') || 'sin',
    manija: q.get('mn') || 'oculta',
    term: q.get('t') || 'recta',
    color: q.get('c') || 'grafito',
    vano: { a: '', h: '', pr: '' }
  };
  if (!p.medidas.includes(st.medida)) st.medida = p.medidas[p.medidas.length - 1];

  const radio = (group, value, label, opts = {}) =>
    '<label class="opt' + (opts.cls ? ' ' + opts.cls : '') + '">' +
      '<input type="radio" name="' + group + '" value="' + value + '"' + (opts.dis ? ' disabled aria-describedby="' + opts.dis + '"' : '') + '>' +
      '<span class="opt__face">' + (opts.icon || '') + '<span class="opt__t">' + label + '</span>' + (opts.sub ? '<span class="opt__s">' + opts.sub + '</span>' : '') + '</span>' +
    '</label>';
  const ico = {
    vista: '<svg class="opt__ico" viewBox="0 0 40 28" aria-hidden="true"><rect x="2" y="2" width="36" height="24" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="15" y="7" width="10" height="2.4" rx="1.2" fill="currentColor"/></svg>',
    oculta: '<svg class="opt__ico" viewBox="0 0 40 28" aria-hidden="true"><rect x="2" y="2" width="36" height="24" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M14 2.8c0 3 12 3 12 0" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    gola: '<svg class="opt__ico" viewBox="0 0 40 28" aria-hidden="true"><path d="M2 2h36" stroke="currentColor" stroke-width="1.5"/><path d="M2 6h36" stroke="currentColor" stroke-width="3"/><rect x="2" y="9" width="36" height="17" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    recta: '<svg class="opt__ico" viewBox="0 0 40 28" aria-hidden="true"><path d="M4 26V4h32" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    curva: '<svg class="opt__ico" viewBox="0 0 40 28" aria-hidden="true"><path d="M4 26V18A14 14 0 0 1 18 4h18" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };

  const isPlacar = !!p.medidaLibre;
  mount.innerHTML =
    '<nav class="crumbs wrap" aria-label="Estás en"><ol role="list"><li><a href="index.html">Inicio</a></li><li><a href="' + secHref[p.seccion] + '">' + secName[p.seccion] + '</a></li><li><span aria-current="page">' + p.nombre + '</span></li></ol></nav>' +
    '<div class="pd wrap">' +
      '<div class="pd__media">' +
        '<div class="pd__stage">' +
          MS.photo(p.foto, p.tono, 'pd__photo tip', 'role="img" aria-label="' + MS.esc(p.foto) + '" data-main') +
        '</div>' +
        '<ul class="pd__thumbs" role="list">' +
          [[p.foto, p.tono, 'Ambiente'], ['[Foto: detalle de la terminación curva en el canto]', 'placa', 'Punta curva'], ['[Foto: frente con manija gola]', 'grafito', 'Manija']].map((t, i) =>
            '<li><button type="button" class="pd__thumb' + (i === 0 ? ' is-on' : '') + '" aria-pressed="' + (i === 0) + '" data-label="' + MS.esc(t[0]) + '" data-tono="' + t[1] + '"><span class="ph tip-s" data-tono="' + t[1] + '"></span><span>' + t[2] + '</span></button></li>').join('') +
        '</ul>' +
        '<figure class="pd__preview">' +
          '<div class="pd__svg" aria-hidden="true"></div>' +
          '<figcaption class="small muted">Vista esquemática de tu elección. Proporciones aproximadas.</figcaption>' +
        '</figure>' +
      '</div>' +

      '<div class="pd__cfg">' +
        '<h1 class="d-1 pd__title">' + p.nombre + '</h1>' +
        '<p class="pd__bajada">' + p.bajada + '</p>' +
        '<p class="pd__price">Precio por consulta ' + MS.tbd('[mostrar precio: a confirmar]') + '</p>' +

        '<form class="vs" novalidate>' +
          (isPlacar
            ? '<fieldset class="vs__g"><legend>Medida del vano</legend><p class="vs__help">El placar se fabrica a la medida de tu vano y llega desarmado. Si no la tenés exacta, poné una aproximada.</p>' +
                '<div class="vano">' +
                  ['a|Ancho', 'h|Alto', 'pr|Profundidad'].map((x) => { const [k, l] = x.split('|'); return '<div class="field"><label for="vano-' + k + '">' + l + '</label><div class="unit"><input id="vano-' + k + '" name="vano-' + k + '" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" placeholder="0"><span>cm</span></div></div>'; }).join('') +
                '</div></fieldset>'
            : '<fieldset class="vs__g"><legend>Medida <span class="vs__val" data-val="medida"></span></legend><div class="opts opts--4">' +
                [60, 90, 120, 180].map((m) => radio('medida', m, m + ' cm', { dis: p.medidas.includes(m) ? '' : 'why-medida' })).join('') +
                '</div>' + (p.medidas.length < 4 ? '<p class="vs__why" id="why-medida">' + p.nombre + ' se fabrica en ' + MS.listMedidas(p.medidas) + '. Las medidas salen de la placa de 183 × 260 cm.</p>' : '') + '</fieldset>') +

          (o.frente
            ? '<fieldset class="vs__g"><legend>Frente <span class="vs__val" data-val="frente"></span></legend><div class="opts opts--2">' + radio('frente', 'puertas', 'Puertas') + radio('frente', 'cajones', 'Cajones') + '</div></fieldset>'
            : '<div class="vs__g vs__fixed"><span class="vs__lg">Frente</span><span>' + (o.frenteFijo === 'cajones' ? 'Cajones' : 'Puertas') + ' <span class="muted">(única opción para este mueble)</span></span></div>') +

          (o.cajonInterno
            ? '<fieldset class="vs__g"><legend>Cajón interno <span class="vs__val" data-val="cajon"></span></legend><div class="opts opts--2">' + radio('cajon', 'sin', 'Sin cajón interno') + radio('cajon', 'con', 'Con cajón interno') + '</div><p class="vs__why" id="why-cajon" hidden>El cajón interno va detrás de las puertas. Con frente de cajones no aplica.</p></fieldset>'
            : '') +

          '<fieldset class="vs__g"><legend>Manija <span class="vs__val" data-val="manija"></span></legend><div class="opts opts--3">' +
            radio('manija', 'vista', 'Vista', { icon: ico.vista, sub: 'Tirador a la vista' }) +
            radio('manija', 'oculta', 'Oculta', { icon: ico.oculta, sub: 'Calado en el canto' }) +
            radio('manija', 'gola', 'Gola', { icon: ico.gola, sub: 'Perfil corrido, frente liso' }) +
          '</div></fieldset>' +

          '<fieldset class="vs__g"><legend>Terminación <span class="vs__val" data-val="term"></span></legend><div class="opts opts--2">' +
            radio('term', 'recta', 'Recta', { icon: ico.recta, sub: 'Puntas a 90°' }) +
            radio('term', 'curva', 'Curva', { icon: ico.curva, sub: 'La punta redondeada de Massone' }) +
          '</div><p class="vs__why" id="why-term" hidden></p></fieldset>' +

          '<fieldset class="vs__g"><legend>Color <span class="vs__val" data-val="color"></span></legend>' +
            '<div class="sw">' + D.colores.map((c) =>
              '<label class="sw__i"><input type="radio" name="color" value="' + c.id + '">' +
              '<span class="sw__chip' + (c.veta ? ' sw__chip--veta' : '') + '" style="--c:' + c.hex + '"></span><span class="sw__n">' + c.nombre + '</span>' +
              (c.curva ? '' : '<span class="sw__tag">Sin curva</span>') + '</label>').join('') +
            '</div><p class="vs__why" id="why-color" hidden></p>' +
            '<p class="vs__help">' + MS.tbd('[Colores reales de placa a confirmar con Massone]') + '</p>' +
          '</fieldset>' +

          '<div class="vs__g field">' +
            '<label for="det">Detalles del pedido <span class="field__opt">(opcional)</span></label>' +
            '<p class="field__hint" id="det-hint">Algo puntual de este mueble, en pocas palabras. Para proyectos a medida usá el <a class="link" href="empresarial.html#cotizar">formulario de cotización</a>.</p>' +
            '<textarea id="det" name="detalles" rows="3" aria-describedby="det-hint det-count det-err" placeholder="Por ejemplo: lo necesito para un living de 3&nbsp;metros…"></textarea>' +
            '<div class="field__row"><p class="field__err" id="det-err" aria-live="polite"></p><p class="field__count" id="det-count"><span>0</span> de ' + MAX_WORDS + ' palabras</p></div>' +
          '</div>' +

          '<section class="sum tip-s" aria-labelledby="sum-t" data-hide-wa>' +
            '<h2 class="sum__t" id="sum-t">Tu elección</h2>' +
            '<dl class="sum__dl" aria-live="polite"></dl>' +
            '<div class="field sum__name"><label for="quien">Tu nombre</label><input id="quien" name="quien" autocomplete="name" aria-describedby="quien-err"><p class="field__err" id="quien-err" aria-live="polite"></p></div>' +
            '<a class="btn btn--wa btn--block sum__wa" href="#" target="_blank" rel="noopener">' + MS.icon('wa') + 'Consultar por WhatsApp</a>' +
            '<a class="sum__mail link" href="#">' + 'Prefiero consultar por mail' + '</a>' +
            '<p class="sum__ok" role="status" hidden>' + MS.icon('check') + '<span>Abrimos WhatsApp con tu consulta armada. Si no se abrió, <button type="button" class="link sum__copy">copiá el mensaje</button>.</span></p>' +
            '<p class="small muted sum__note">' + MS.icon('lock') + 'El sitio no cobra. Confirmamos precio y plazo con vos por WhatsApp o mail.</p>' +
          '</section>' +
        '</form>' +
      '</div>' +
    '</div>' +
    /* Barra fija del celular: precio/elección corta + botón */
    '<div class="pd-bar" aria-hidden="true"><span class="pd-bar__t"></span><a class="btn btn--wa" href="#sum-t" tabindex="-1">' + MS.icon('wa') + 'Consultar</a></div>';

  const form = mount.querySelector('.vs');
  const set = (name, v) => { const el = form.querySelector('input[name="' + name + '"][value="' + v + '"]'); if (el) el.checked = true; };
  set('medida', st.medida); set('frente', st.frente); set('cajon', st.cajon); set('manija', st.manija); set('term', st.term); set('color', st.color);

  const color = () => D.colores.find((c) => c.id === st.color);
  const words = () => { const t = form.elements.detalles.value.trim(); return t ? t.split(/\s+/).length : 0; };
  const L = {
    frente: { puertas: 'Puertas', cajones: 'Cajones' },
    cajon: { con: 'Con cajón interno', sin: 'Sin cajón interno' },
    manija: { vista: 'Manija vista', oculta: 'Manija oculta', gola: 'Gola' },
    term: { recta: 'Recta', curva: 'Curva' }
  };
  const medidaTxt = () => isPlacar
    ? (st.vano.a || st.vano.h || st.vano.pr ? (st.vano.a || '?') + ' × ' + (st.vano.h || '?') + ' × ' + (st.vano.pr || '?') + ' cm (ancho × alto × prof.)' : 'Falta la medida del vano')
    : st.medida + ' cm';
  const rows = () => [
    ['Mueble', p.nombre],
    ['Medida', medidaTxt()],
    ['Frente', L.frente[st.frente]],
    o.cajonInterno && st.frente === 'puertas' ? ['Cajón interno', st.cajon === 'con' ? 'Sí' : 'No'] : null,
    ['Manija', L.manija[st.manija]],
    ['Terminación', L.term[st.term]],
    ['Color', color().nombre]
  ].filter(Boolean);
  const message = () => {
    const who = form.elements.quien.value.trim();
    const det = form.elements.detalles.value.trim();
    return 'Hola, soy ' + (who || '[tu nombre]') + '. Quiero consultar por este mueble de ' + secName[p.seccion] + ':\n' +
      rows().map((r) => '• ' + r[0] + ': ' + r[1]).join('\n') +
      (det ? '\n• Detalles: ' + det : '') +
      '\n\nLo vi en: ' + location.href.split('#')[0];
  };

  const apply = () => {
    /* Reglas de compatibilidad */
    const c = color();
    const curva = form.querySelector('input[name="term"][value="curva"]');
    const whyTerm = form.querySelector('#why-term');
    const whyColor = form.querySelector('#why-color');
    curva.disabled = !c.curva;
    c.curva ? curva.removeAttribute('aria-describedby') : curva.setAttribute('aria-describedby', 'why-term');
    whyTerm.hidden = c.curva;
    whyTerm.innerHTML = c.curva ? '' : MS.icon('alert') + '<span><strong>' + c.nombre + ' no admite terminación curva.</strong> ' + MS.tbd(D.motivoSinCurva) + '</span>';
    form.querySelectorAll('input[name="color"]').forEach((el) => {
      const cc = D.colores.find((x) => x.id === el.value);
      const off = st.term === 'curva' && !cc.curva;
      el.disabled = off;
      off ? el.setAttribute('aria-describedby', 'why-color') : el.removeAttribute('aria-describedby');
    });
    whyColor.hidden = st.term !== 'curva';
    whyColor.innerHTML = st.term === 'curva' ? MS.icon('alert') + '<span>Con terminación curva no están disponibles los colores con veta (Roble y Nogal). Para usarlos, elegí terminación recta.</span>' : '';

    const cajonBox = form.querySelector('input[name="cajon"]');
    if (cajonBox) {
      const off = st.frente === 'cajones';
      form.querySelectorAll('input[name="cajon"]').forEach((el) => { el.disabled = off; off ? el.setAttribute('aria-describedby', 'why-cajon') : el.removeAttribute('aria-describedby'); });
      form.querySelector('#why-cajon').hidden = !off;
    }

    /* Valores visibles en cada legend */
    const vals = { medida: isPlacar ? '' : st.medida + ' cm', frente: L.frente[st.frente], cajon: st.frente === 'cajones' ? 'No aplica' : (st.cajon === 'con' ? 'Con' : 'Sin'), manija: L.manija[st.manija], term: L.term[st.term], color: c.nombre };
    form.querySelectorAll('[data-val]').forEach((el) => { el.textContent = vals[el.dataset.val] || ''; });

    /* Resumen + enlaces */
    form.querySelector('.sum__dl').innerHTML = rows().map((r) => '<div><dt>' + r[0] + '</dt><dd>' + MS.esc(r[1]) + '</dd></div>').join('');
    const wa = form.querySelector('.sum__wa');
    wa.href = MS.waLink(message());
    form.querySelector('.sum__mail').href = MS.mailLink('Consulta: ' + p.nombre + ' (' + medidaTxt() + ')', message());
    const over = words() > MAX_WORDS;
    wa.setAttribute('aria-disabled', over ? 'true' : 'false');
    mount.querySelector('.pd-bar__t').textContent = p.nombre + ', ' + (isPlacar ? 'a medida' : st.medida + ' cm') + ', ' + c.nombre;

    drawPreview();
    /* La elección queda en la URL para compartirla */
    const u = new URL(location.href);
    u.searchParams.set('p', p.id);
    if (!isPlacar) u.searchParams.set('m', st.medida);
    ['f:frente', 'ci:cajon', 'mn:manija', 't:term', 'c:color'].forEach((x) => { const [k, s] = x.split(':'); u.searchParams.set(k, st[s]); });
    u.searchParams.delete('estado');
    history.replaceState(null, '', u);
  };

  /* Vista esquemática (SVG): ancho proporcional a la medida, frente, manija, punta y color */
  function drawPreview() {
    const c = color();
    const W = isPlacar ? 150 : { 60: 70, 90: 100, 120: 130, 180: 190 }[st.medida];
    const tall = p.id === 'vajillero' || p.id === 'modulo-columna' || isPlacar;
    const H = tall ? 170 : p.id === 'mesa-de-luz' ? 60 : 80;
    const x = (240 - W) / 2, y = 190 - H;
    const r = st.term === 'curva' ? 12 : 1.5;
    const n = Math.max(1, Math.round(W / 50));
    const dark = ['grafito', 'nogal'].includes(c.id);
    const line = dark ? 'rgba(255,255,255,.55)' : 'rgba(30,49,82,.55)';
    let fronts = '';
    if (st.frente === 'cajones') {
      const k = tall ? 5 : p.id === 'mesa-de-luz' ? 2 : 3;
      for (let i = 1; i < k; i++) fronts += '<line x1="' + (x + 3) + '" x2="' + (x + W - 3) + '" y1="' + (y + (H * i) / k) + '" y2="' + (y + (H * i) / k) + '" stroke="' + line + '" stroke-width="1.2"/>';
    } else {
      for (let i = 1; i < n; i++) fronts += '<line y1="' + (y + 3) + '" y2="' + (y + H - 3) + '" x1="' + (x + (W * i) / n) + '" x2="' + (x + (W * i) / n) + '" stroke="' + line + '" stroke-width="1.2"/>';
    }
    let handles = '';
    if (st.manija === 'gola') handles = '<rect x="' + x + '" y="' + (y + 5) + '" width="' + W + '" height="3" fill="' + line + '"/>';
    else if (st.manija === 'vista') {
      const cols = st.frente === 'cajones' ? 1 : n;
      for (let i = 0; i < cols; i++) handles += '<rect x="' + (x + (W / cols) * i + W / cols / 2 - 7) + '" y="' + (y + 12) + '" width="14" height="2.6" rx="1.3" fill="' + line + '"/>';
    } else handles = '<path d="M' + (x + W / 2 - 9) + ' ' + (y + 1) + ' q9 5 18 0" fill="none" stroke="' + line + '" stroke-width="1.4"/>';
    const legs = tall ? '' : '<rect x="' + (x + 6) + '" y="190" width="' + (W - 12) + '" height="6" fill="#C9CBC6"/>';
    mount.querySelector('.pd__svg').innerHTML =
      '<svg viewBox="0 0 240 210" role="presentation"><line x1="10" x2="230" y1="196.5" y2="196.5" stroke="#D8DAD5"/>' + legs +
      '<path d="' + roundTop(x, y, W, H, r) + '" fill="' + c.hex + '" stroke="rgba(30,49,82,.35)"/>' + fronts + handles +
      (isPlacar ? '' : '<text x="120" y="' + (y - 10) + '" text-anchor="middle" font-family="Geist, sans-serif" font-size="10" fill="#4A5570">' + st.medida + ' cm</text>') + '</svg>';
  }
  /* Punta curva = esquinas superiores redondeadas (rasgo Massone) */
  function roundTop(x, y, w, h, r) { return 'M' + x + ' ' + (y + h) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h) + 'Z'; }

  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'medida') st.medida = +t.value;
    if (['frente', 'cajon', 'manija', 'term', 'color'].includes(t.name)) st[t.name] = t.value;
    apply();
  });
  form.querySelectorAll('.vano input').forEach((el) => el.addEventListener('input', () => {
    el.value = el.value.replace(/\D/g, '').slice(0, 3);
    st.vano[el.name.split('-')[1]] = el.value; apply();
  }));
  const det = form.elements.detalles;
  det.addEventListener('input', () => {
    const n = words();
    const cnt = form.querySelector('#det-count');
    cnt.querySelector('span').textContent = n;
    cnt.classList.toggle('is-near', n >= MAX_WORDS - 4);
    const field = det.closest('.field');
    const over = n > MAX_WORDS;
    field.classList.toggle('has-err', over);
    det.setAttribute('aria-invalid', over);
    form.querySelector('#det-err').innerHTML = over ? MS.icon('alert') + '<span>Son ' + n + ' palabras. Dejá hasta ' + MAX_WORDS + ' o usá el formulario de cotización.</span>' : '';
    apply();
  });
  form.elements.quien.addEventListener('input', () => { form.elements.quien.closest('.field').classList.remove('has-err'); apply(); });

  const wa = form.querySelector('.sum__wa');
  const guard = (e) => {
    const name = form.elements.quien;
    if (words() > MAX_WORDS) { e.preventDefault(); det.focus(); return false; }
    if (!name.value.trim()) {
      e.preventDefault();
      name.closest('.field').classList.add('has-err'); name.setAttribute('aria-invalid', 'true');
      form.querySelector('#quien-err').innerHTML = MS.icon('alert') + '<span>Escribí tu nombre para que sepamos quién consulta.</span>';
      name.focus(); return false;
    }
    name.setAttribute('aria-invalid', 'false');
    return true;
  };
  wa.addEventListener('click', (e) => { if (guard(e)) form.querySelector('.sum__ok').hidden = false; });
  form.querySelector('.sum__mail').addEventListener('click', guard);
  form.querySelector('.sum__copy').addEventListener('click', () => {
    navigator.clipboard && navigator.clipboard.writeText(message()).then(() => { form.querySelector('.sum__copy').textContent = 'mensaje copiado'; });
  });

  /* Miniaturas de la galería */
  mount.querySelectorAll('.pd__thumb').forEach((b) => b.addEventListener('click', () => {
    mount.querySelectorAll('.pd__thumb').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    const main = mount.querySelector('[data-main]');
    main.dataset.tono = b.dataset.tono; main.setAttribute('aria-label', b.dataset.label);
    main.querySelector('.ph__label').textContent = b.dataset.label;
  }));

  /* Demo de estados para revisión: ?estado=sin-curva */
  if (q.get('estado') === 'sin-curva') { st.color = 'nogal'; st.term = 'recta'; set('color', 'nogal'); set('term', 'recta'); }
  if (q.get('estado') === 'curva') { st.color = 'grafito'; st.term = 'curva'; set('color', 'grafito'); set('term', 'curva'); }
  /* La barra fija del celular se esconde cuando el resumen está en pantalla */
  const bar = mount.querySelector('.pd-bar');
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => bar.classList.toggle('is-hidden', e.isIntersecting)).observe(form.querySelector('.sum'));
  bar.querySelector('a').addEventListener('click', (e) => { e.preventDefault(); form.querySelector('.sum').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });

  if (st.term === 'curva' && !color().curva) { st.term = 'recta'; set('term', 'recta'); }
  apply();
};
