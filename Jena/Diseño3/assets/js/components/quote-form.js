/* Componente: Formulario de cotización (compartido por Desarrollos y Empresarial).
   En Astro: src/components/QuoteForm.tsx (isla React) → POST a una función serverless que arma el mail con formato
   personalizado y los adjuntos (RF-12). Sin base de datos (RNF-09).
   Estados: vacío · con error (validación) · enviando · enviado · falla de envío.
   Demo de estados por URL: ?estado=error | enviando | enviado | fallo */
MS.renderQuoteForm = function (mount) {
  const ctx = mount.dataset.contexto; // "desarrollos" | "empresarial"
  const isObra = ctx === 'desarrollos';
  const MAX_CH = 800, MAX_FILES = 5, MAX_MB = 10;
  const OK_EXT = ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'dwg', 'dxf'];
  const uid = 'qf-' + ctx;
  const f = (id, label, opts = {}) =>
    '<div class="field' + (opts.full ? ' field--full' : '') + '">' +
      '<label for="' + uid + '-' + id + '">' + label + (opts.optional ? ' <span class="field__opt">(opcional)</span>' : '') + '</label>' +
      (opts.hint ? '<p class="field__hint" id="' + uid + '-' + id + '-hint">' + opts.hint + '</p>' : '') +
      '<input id="' + uid + '-' + id + '" name="' + id + '" type="' + (opts.type || 'text') + '" autocomplete="' + (opts.ac || 'off') + '"' +
        (opts.optional ? '' : ' required aria-required="true"') + (id === 'contacto' ? ' spellcheck="false" autocapitalize="off"' : '') +
        ' aria-describedby="' + (opts.hint ? uid + '-' + id + '-hint ' : '') + uid + '-' + id + '-err">' +
      '<p class="field__err" id="' + uid + '-' + id + '-err" aria-live="polite"></p>' +
    '</div>';

  mount.innerHTML =
    '<div class="qf" data-hide-wa>' +
      '<div class="qf__intro">' +
        '<h2 class="d-1" id="' + uid + '-t">' + (isObra ? 'Pedí cotización para tu obra.' : 'Pedí cotización para tu empresa.') + '</h2>' +
        '<p class="lead">' + (isObra
          ? 'Contanos la obra y adjuntá los planos de las unidades tipo. Con eso preparamos la cotización.'
          : 'Contanos el espacio y qué necesitás. Si tenés planos o renders, adjuntalos.') + '</p>' +
        '<ul class="qf__list" role="list">' +
          (isObra
            ? '<li>Cantidad de unidades y tipologías</li><li>Qué muebles lleva cada unidad</li><li>Etapa de la obra y fecha estimada de colocación</li>'
            : '<li>Tipo de espacio: recepción, oficina, coffee point</li><li>Medidas aproximadas o planos</li><li>Si necesitás instalación y para cuándo</li>') +
        '</ul>' +
        '<p class="small muted">¿Preferís hablar primero? <a class="link" href="' + MS.waLink('Hola, quiero pedir una cotización' + (isObra ? ' para una obra.' : ' para mi empresa.')) + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a>.</p>' +
      '</div>' +

      '<div class="qf__box tip">' +
        '<form class="qf__form" novalidate aria-labelledby="' + uid + '-t">' +
          '<div class="qf__summary" role="alert" tabindex="-1" hidden></div>' +
          '<div class="qf__grid">' +
            f('nombre', 'Nombre', { ac: 'given-name' }) +
            f('apellido', 'Apellido', { ac: 'family-name' }) +
            f('empresa', isObra ? 'Constructora o de dónde nos escribís' : 'Empresa o de dónde nos escribís', { full: true, ac: 'organization', hint: isObra ? 'No publicamos el nombre de la constructora.' : '' }) +
            f('contacto', 'Mail o WhatsApp para responderte', { full: true, ac: 'email', hint: 'Por ejemplo, nombre@empresa.com o 11 2345 6789' }) +
            (isObra ? f('obra', 'Obra: nombre del edificio o dirección', { full: true, optional: true }) : '') +
            '<div class="field field--full">' +
              '<label for="' + uid + '-desc">' + (isObra ? 'Describí la obra y el pedido' : 'Describí lo que necesitás') + '</label>' +
              '<textarea id="' + uid + '-desc" name="descripcion" rows="6" maxlength="' + MAX_CH + '" required aria-required="true" aria-describedby="' + uid + '-desc-count ' + uid + '-desc-err"></textarea>' +
              '<div class="field__row"><p class="field__err" id="' + uid + '-desc-err" aria-live="polite"></p><p class="field__count" id="' + uid + '-desc-count"><span>0</span> de ' + MAX_CH + ' caracteres</p></div>' +
            '</div>' +
            '<div class="field field--full">' +
              '<span class="field__label" id="' + uid + '-files-l">Planos o renders <span class="field__opt">(opcional)</span></span>' +
              '<div class="drop" data-drop>' +
                '<input class="drop__input sr-only" id="' + uid + '-files" name="adjuntos" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg,.dxf" aria-labelledby="' + uid + '-files-l ' + uid + '-files-btn" aria-describedby="' + uid + '-files-hint">' +
                '<span class="drop__icon">' + MS.icon('upload') + '</span>' +
                '<span class="drop__txt"><label class="btn drop__btn" id="' + uid + '-files-btn" for="' + uid + '-files">Adjuntar planos o renders</label>' +
                '<span class="drop__or">o arrastralos acá</span></span>' +
                '<p class="field__hint" id="' + uid + '-files-hint">PDF, JPG, PNG, DWG o DXF. Hasta ' + MAX_FILES + ' archivos de ' + MAX_MB + '&nbsp;MB cada uno.</p>' +
              '</div>' +
              '<ul class="files" role="list" aria-live="polite"></ul>' +
            '</div>' +
          '</div>' +
          '<div class="qf__send">' +
            '<button class="btn btn--primary qf__submit" type="submit"><span class="qf__submit-t">Pedir cotización</span></button>' +
            '<p class="small muted">Te llega una copia por mail. No compartimos tus datos.</p>' +
          '</div>' +
          '<div class="qf__fail" role="alert" hidden>' + MS.icon('alert') + '<div><strong>No se pudo enviar el pedido.</strong><p>Revisá la conexión y probá de nuevo. Tus datos y archivos siguen cargados. Si vuelve a fallar, <a class="link" href="' + MS.waLink('Hola, quise pedir una cotización desde el sitio y no se envió el formulario.') + '" target="_blank" rel="noopener">escribinos por WhatsApp</a>.</p></div></div>' +
        '</form>' +
        '<div class="qf__done" hidden tabindex="-1">' +
          '<span class="qf__done-icon">' + MS.icon('check') + '</span>' +
          '<h3 class="d-2">Pedido enviado.</h3>' +
          '<p class="lead">Recibimos tu pedido de cotización<span data-done-name></span>. Te respondemos por el medio que nos dejaste en ' + MS.tbd('[plazo de respuesta a confirmar]') + '.</p>' +
          '<dl class="qf__recap"></dl>' +
          '<button class="btn" type="button" data-again>Enviar otro pedido</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  const form = mount.querySelector('form');
  const box = mount.querySelector('.qf__box');
  const summary = mount.querySelector('.qf__summary');
  const fail = mount.querySelector('.qf__fail');
  const done = mount.querySelector('.qf__done');
  const submit = mount.querySelector('.qf__submit');
  const desc = form.querySelector('textarea');
  const count = mount.querySelector('.field__count');
  const fileInput = form.querySelector('input[type=file]');
  const drop = form.querySelector('[data-drop]');
  const list = form.querySelector('.files');
  let files = [];
  let failNext = new URLSearchParams(location.search).get('estado') === 'fallo';

  /* Contador de caracteres */
  const updateCount = () => {
    const n = desc.value.length;
    count.querySelector('span').textContent = n;
    count.classList.toggle('is-near', n >= MAX_CH * 0.9);
  };
  desc.addEventListener('input', updateCount);

  /* Validación */
  const rules = {
    nombre: (v) => v.trim() ? '' : 'Escribí tu nombre.',
    apellido: (v) => v.trim() ? '' : 'Escribí tu apellido.',
    empresa: (v) => v.trim().length >= 2 ? '' : 'Contanos la empresa o de dónde nos escribís. Nos ayuda a priorizar la respuesta.',
    contacto: (v) => {
      const t = v.trim();
      if (!t) return 'Dejanos un mail o un WhatsApp para responderte.';
      if (/@/.test(t)) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? '' : 'Revisá el mail: falta algo después de la @.';
      return t.replace(/\D/g, '').length >= 8 ? '' : 'Revisá el número: tiene que tener al menos 8 dígitos.';
    },
    descripcion: (v) => v.trim().length >= 20 ? '' : 'Describí el pedido en al menos 20 caracteres.'
  };
  const setErr = (el, msg) => {
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    el.closest('.field').classList.toggle('has-err', !!msg);
    const err = document.getElementById(el.id + '-err');
    if (err) err.innerHTML = msg ? MS.icon('alert') + '<span>' + msg + '</span>' : '';
  };
  const check = (el) => { const r = rules[el.name]; if (!r) return ''; const m = r(el.value); setErr(el, m); return m; };
  form.querySelectorAll('input:not([type=file]), textarea').forEach((el) => {
    el.addEventListener('blur', () => { if (el.dataset.touched || el.value) { el.dataset.touched = 1; check(el); } });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
  });

  /* Adjuntos con vista previa */
  const fmt = (b) => b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  const renderFiles = () => {
    list.innerHTML = files.map((x, i) =>
      '<li class="file' + (x.err ? ' file--err' : '') + (x.loading ? ' file--loading' : '') + '">' +
        '<span class="file__thumb">' + (x.url ? '<img src="' + x.url + '" alt="" width="56" height="56">' : MS.icon(x.err ? 'alert' : 'file')) + '</span>' +
        '<span class="file__txt"><span class="file__name">' + MS.esc(x.file.name) + '</span>' +
        '<span class="file__meta">' + (x.err ? x.err : x.loading ? 'Preparando vista previa…' : fmt(x.file.size) + ', listo para enviar') + '</span></span>' +
        '<button type="button" class="file__rm" data-i="' + i + '" aria-label="Quitar ' + MS.esc(x.file.name) + '">' + MS.icon('close') + '</button>' +
      '</li>').join('');
    drop.classList.toggle('is-full', files.filter((x) => !x.err).length >= MAX_FILES);
  };
  const addFiles = (incoming) => {
    [...incoming].forEach((file) => {
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const okCount = files.filter((x) => !x.err).length;
      let err = '';
      if (!OK_EXT.includes(ext)) err = 'Formato no admitido. Subilo como PDF, JPG, PNG, DWG o DXF.';
      else if (file.size > MAX_MB * 1048576) err = 'Pesa ' + fmt(file.size) + '. El máximo es ' + MAX_MB + ' MB: comprimilo o mandalo por WhatsApp.';
      else if (okCount >= MAX_FILES) err = 'Ya hay ' + MAX_FILES + ' archivos. Quitá uno para sumar este.';
      const item = { file, err };
      if (!err && /^image\//.test(file.type)) {
        item.loading = true;
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = img.onerror = () => { item.loading = false; item.url = url; renderFiles(); };
        img.src = url;
      }
      files.push(item);
    });
    renderFiles();
  };
  fileInput.addEventListener('change', () => { addFiles(fileInput.files); fileInput.value = ''; });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.file__rm'); if (!b) return;
    const i = +b.dataset.i; const x = files[i]; if (x.url) URL.revokeObjectURL(x.url);
    files.splice(i, 1); renderFiles();
    (list.querySelector('.file__rm') || form.querySelector('.drop__btn')).focus();
  });
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', (e) => addFiles(e.dataTransfer.files));

  /* Envío (simulado: en producción, fetch a /api/cotizacion con FormData) */
  const fieldsToCheck = () => [...form.querySelectorAll('input:not([type=file]), textarea')].filter((el) => rules[el.name]);
  const showErrors = () => {
    const bad = fieldsToCheck().map((el) => ({ el, m: check(el) })).filter((x) => x.m);
    if (!bad.length) { summary.hidden = true; return false; }
    summary.innerHTML = MS.icon('alert') + '<div><strong>' + (bad.length === 1 ? 'Falta completar 1 campo.' : 'Faltan completar ' + bad.length + ' campos.') + '</strong><ul role="list">' +
      bad.map((x) => '<li><a href="#' + x.el.id + '">' + form.querySelector('label[for="' + x.el.id + '"]').textContent.replace(' (opcional)', '') + '</a></li>').join('') + '</ul></div>';
    summary.hidden = false; summary.focus();
    return true;
  };
  summary.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); document.querySelector(a.getAttribute('href')).focus(); });

  const setSending = (on) => {
    submit.disabled = on; form.setAttribute('aria-busy', on);
    submit.querySelector('.qf__submit-t').textContent = on ? 'Enviando pedido…' : 'Pedir cotización';
    submit.classList.toggle('is-loading', on);
    form.querySelectorAll('input, textarea, .file__rm').forEach((el) => { el.disabled = on; });
  };
  const showDone = () => {
    const v = (n) => (form.elements[n] && form.elements[n].value.trim()) || '';
    done.querySelector('[data-done-name]').textContent = v('nombre') ? ', ' + v('nombre') : '';
    const okFiles = files.filter((x) => !x.err);
    done.querySelector('.qf__recap').innerHTML =
      '<div><dt>De</dt><dd>' + MS.esc((v('nombre') + ' ' + v('apellido')).trim() || 'Ana Pérez') + ', ' + MS.esc(v('empresa') || 'Estudio de ejemplo') + '</dd></div>' +
      '<div><dt>Respuesta a</dt><dd>' + MS.esc(v('contacto') || 'ana@ejemplo.com') + '</dd></div>' +
      '<div><dt>Adjuntos</dt><dd>' + (okFiles.length ? okFiles.length + (okFiles.length === 1 ? ' archivo' : ' archivos') : 'Sin adjuntos') + '</dd></div>';
    form.hidden = true; done.hidden = false; box.classList.add('is-done'); done.focus();
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault(); fail.hidden = true;
    if (showErrors()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      if (failNext) { failNext = false; fail.hidden = false; fail.scrollIntoView({ block: 'nearest' }); return; }
      showDone();
    }, 1400);
  });
  done.querySelector('[data-again]').addEventListener('click', () => {
    form.reset(); files.forEach((x) => x.url && URL.revokeObjectURL(x.url)); files = []; renderFiles(); updateCount();
    form.querySelectorAll('[aria-invalid]').forEach((el) => setErr(el, ''));
    form.hidden = false; done.hidden = true; box.classList.remove('is-done'); form.elements.nombre.focus();
  });

  /* Aviso antes de salir si hay datos cargados sin enviar */
  window.addEventListener('beforeunload', (e) => {
    const dirty = !form.hidden && ([...form.querySelectorAll('input:not([type=file]), textarea')].some((el) => el.value.trim()) || files.length);
    if (dirty && !new URLSearchParams(location.search).get('estado')) { e.preventDefault(); e.returnValue = ''; }
  });

  /* Demo de estados para revisión y capturas */
  const demo = new URLSearchParams(location.search).get('estado');
  const fill = () => {
    form.elements.nombre.value = 'Ana'; form.elements.apellido.value = 'Pérez';
    form.elements.empresa.value = isObra ? 'Constructora (no se publica)' : 'Estudio de ejemplo';
    form.elements.contacto.value = 'ana@ejemplo.com';
    desc.value = isObra ? 'Edificio de 24 unidades en 3 tipologías. Cocina, placar de dormitorio y vestidor en cada unidad. Colocación prevista para [fecha].' : 'Recepción para 2 personas con mostrador curvo, coffee point y dos phone booth. Tenemos planos.';
    updateCount();
    files = [{ file: new File([new Uint8Array(2400000)], 'planta-tipo-A.pdf', { type: 'application/pdf' }) }, { file: new File([new Uint8Array(900000)], 'render-cocina.jpg', { type: 'image/jpeg' }), url: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D3CCBF"/><stop offset="1" stop-color="#827868"/></linearGradient></defs><rect width="56" height="56" fill="url(#g)"/></svg>') }, { file: new File([new Uint8Array(10)], 'presupuesto.xlsx'), err: 'Formato no admitido. Subilo como PDF, JPG, PNG, DWG o DXF.' }];
    renderFiles();
  };
  if (demo === 'error') { form.elements.nombre.value = 'Ana'; form.elements.contacto.value = 'ana@'; desc.value = 'Cocinas'; updateCount(); showErrors(); }
  if (demo === 'enviando') { fill(); setSending(true); }
  if (demo === 'enviado') { fill(); showDone(); }
  if (demo === 'adjuntos') { fill(); }
};
