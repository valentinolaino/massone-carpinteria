(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Mobile navigation
  const menuToggle = $('.menu-toggle');
  const nav = $('#main-nav');
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('#main-nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  // Cerrar menú con Escape o al tocar fuera
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !event.target.closest('.header')) {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Resalta en el menú la sección que se está leyendo
  const navLinks = $$('#main-nav a');
  const spySections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
  let spyTicking = false;
  function updateSpy() {
    spyTicking = false;
    const line = window.innerHeight * 0.4;
    let current = null;
    spySections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line) current = section;
    });
    navLinks.forEach(link => {
      const on = current && link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('is-active', Boolean(on));
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (!spyTicking) { spyTicking = true; requestAnimationFrame(updateSpy); }
  }, { passive: true });
  window.addEventListener('resize', updateSpy);
  updateSpy();

  // Current year
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Product filtering: modular/wardrobe catalog
  const modularButtons = $$('.filter-btn');
  const modularCards = $$('.modular-catalog .product-card');
  modularButtons.forEach(button => button.addEventListener('click', () => {
    modularButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    const filter = button.dataset.filter;
    modularCards.forEach(card => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  }));

  // Product filtering: Massone Home
  const homeButtons = $$('.home-filter');
  const homeCards = $$('.home-catalog .product-card');
  homeButtons.forEach(button => button.addEventListener('click', () => {
    homeButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    const filter = button.dataset.filter;
    homeCards.forEach(card => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.homeCategory !== filter);
    });
  }));

  // Product detail dialog and configuration
  const dialog = $('#product-dialog');
  const productForm = $('#product-form');
  let selectedProduct = '';
  let selectedType = '';
  let selectedImage = '';
  const standardField = $('#standard-field');
  const customField = $('#custom-field');

  function openProduct(card) {
    if (!dialog || !productForm) return;
    selectedProduct = card.dataset.product || 'Producto';
    selectedType = card.dataset.type || 'home';
    selectedImage = $('img', card)?.src || '';
    $('#dialog-title').textContent = selectedProduct;
    $('#dialog-image').src = selectedImage;
    $('#dialog-image').alt = `Imagen ilustrativa de ${selectedProduct}`;
    $('#dialog-kicker').textContent = selectedType === 'home' ? 'MASSONE HOME / PRODUCTO' : 'MODULARES Y PLACARES / PRODUCTO';
    standardField.hidden = selectedType !== 'standard';
    customField.hidden = selectedType !== 'custom';
    productForm.reset();
    updateWordCount();
    dialog.showModal();
  }
  function updateWordCount() {
    const detail = $('textarea[name="detalle"]', productForm);
    const words = detail.value.trim() ? detail.value.trim().split(/\s+/).length : 0;
    $('#detail-count').textContent = `${words} / 30 palabras`;
    if (words > 30) detail.setCustomValidity('El detalle no puede superar las 30 palabras.');
    else detail.setCustomValidity('');
  }
  $$('.product-card').forEach(card => {
    $('.product-photo', card)?.addEventListener('click', () => openProduct(card));
    $('.configure-btn', card)?.addEventListener('click', () => openProduct(card));
  });
  $('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  $('textarea[name="detalle"]', productForm)?.addEventListener('input', updateWordCount);

  function buildWhatsAppMessage(product, type, values) {
    const lines = [
      'Hola, quisiera consultar por este producto de Carpintería Massone.',
      `Producto: ${product}`,
      `Línea: ${type === 'home' ? 'Massone Home' : 'Modulares y placares'}`
    ];
    Object.entries(values).forEach(([key, value]) => {
      if (value) lines.push(`${key}: ${value}`);
    });
    lines.push('¿Podrían brindarme más información?');
    return lines.join('\n');
  }
  function getProductValues() {
    const data = new FormData(productForm);
    const labels = { medida: 'Medida', ancho: 'Ancho del vano', alto: 'Alto del vano', profundidad: 'Profundidad del vano', configuracion: 'Configuración', cajonInterno: 'Cajón interno', manija: 'Manija', terminacion: 'Terminación', color: 'Color', detalle: 'Detalles' };
    const values = {};
    for (const [key, value] of data.entries()) if (String(value).trim()) values[labels[key] || key] = String(value).trim();
    return values;
  }
  function openProductEmail() {
    if (!productForm.reportValidity()) return;
    const values = getProductValues();
    const body = buildWhatsAppMessage(selectedProduct, selectedType, values);
    const subject = `Consulta por ${selectedProduct} - Carpintería Massone`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  $('#email-product')?.addEventListener('click', openProductEmail);

  productForm?.addEventListener('submit', event => {
    event.preventDefault();
    updateWordCount();
    if (!productForm.reportValidity()) return;
    const values = getProductValues();
    const message = buildWhatsAppMessage(selectedProduct, selectedType, values);
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    dialog.close();
  });

  // Inquiry CTA preselects the origin in the quote form
  $$('[data-inquiry]').forEach(link => link.addEventListener('click', () => {
    const origin = $('input[name="origen"]');
    if (origin) origin.value = link.dataset.inquiry;
  }));

  // Quote form validation, attachment checks and WhatsApp handoff
  const quoteForm = $('#quote-form');
  const description = $('textarea[name="descripcion"]', quoteForm);
  const charCount = $('#char-count');
  description?.addEventListener('input', () => {
    charCount.textContent = description.value.length;
  });
  const attachmentInput = $('#attachments');
  attachmentInput?.addEventListener('change', () => {
    const files = [...attachmentInput.files];
    const list = $('#file-list');
    const invalid = files.filter(file => file.size > 10 * 1024 * 1024);
    if (invalid.length) {
      list.textContent = `Archivos superiores a 10 MB: ${invalid.map(file => file.name).join(', ')}`;
      attachmentInput.setCustomValidity('Cada archivo debe pesar como máximo 10 MB.');
    } else {
      attachmentInput.setCustomValidity('');
      list.textContent = files.length ? files.map(file => `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)`).join(' · ') : '';
    }
  });
  function buildQuoteMessage() {
    const data = new FormData(quoteForm);
    const files = [...(attachmentInput?.files || [])].map(file => file.name);
    return [
      'Hola, quisiera realizar una consulta a Carpintería Massone.',
      `Nombre: ${data.get('nombre')} ${data.get('apellido')}`,
      `Empresa / procedencia: ${data.get('origen')}`,
      `Descripción: ${data.get('descripcion')}`,
      files.length ? `Archivos seleccionados: ${files.join(', ')} (deberán adjuntarse manualmente)` : ''
    ].filter(Boolean).join('\n');
  }
  $('#email-quote')?.addEventListener('click', () => {
    if (!quoteForm.reportValidity()) return;
    const subject = 'Solicitud de cotización - Carpintería Massone';
    const body = buildQuoteMessage();
    $('#form-feedback').textContent = 'Se abrirá tu aplicación de correo. Los archivos seleccionados deberán adjuntarse manualmente.';
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  quoteForm?.addEventListener('submit', event => {
    event.preventDefault();
    const feedback = $('#form-feedback');
    if (!quoteForm.reportValidity()) {
      feedback.textContent = 'Revisá los campos obligatorios antes de continuar.';
      return;
    }
    const message = buildQuoteMessage();
    feedback.textContent = 'Se abrirá WhatsApp con el resumen. Los archivos seleccionados deberán adjuntarse manualmente.';
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });

  // Keep inquiry form honest: files are selected locally and are not uploaded.
})();