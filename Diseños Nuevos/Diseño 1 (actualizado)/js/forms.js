/**
 * CARPINTERÍA MASSONE · DISEÑO 1
 * Validación de Formularios, Planos Obligatorios (PDF) y Enlaces de Contacto
 */

document.addEventListener('DOMContentLoaded', () => {
  initQuoteForm();
});

function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  const fileInput = document.getElementById('file-attachments');
  const fileDropZone = document.getElementById('file-drop-zone');
  const filesListEl = document.getElementById('uploaded-files-list');
  const fileErrorMsg = document.getElementById('file-error-msg');
  const descTextarea = document.getElementById('quote-description');
  const charCounter = document.getElementById('desc-char-counter');
  const feedbackEl = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('form-submit-btn');

  // Obligatorio en: Edificios, Empresarial y Cotización Personalizada
  const isPlanRequired = form.getAttribute('data-require-plan') === 'true';

  let attachedFiles = [];

  // 1. Contador de caracteres en tiempo real
  if (descTextarea && charCounter) {
    const maxChars = descTextarea.getAttribute('maxlength') || 600;
    descTextarea.addEventListener('input', () => {
      const len = descTextarea.value.length;
      charCounter.textContent = `${len} / ${maxChars} caracteres`;
    });
  }

  // 2. Manejo de archivos PDF adjuntos (Drag & Drop y Selector)
  if (fileInput && fileDropZone && filesListEl) {
    fileDropZone.addEventListener('click', (e) => {
      if (e.target !== fileInput) {
        fileInput.click();
      }
    });

    fileDropZone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    });

    ['dragenter', 'dragover'].forEach((eventName) => {
      fileDropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileDropZone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach((eventName) => {
      fileDropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileDropZone.classList.remove('dragover');
      });
    });

    fileDropZone.addEventListener('drop', (e) => {
      const droppedFiles = Array.from(e.dataTransfer.files);
      handleNewFiles(droppedFiles);
    });

    fileInput.addEventListener('change', () => {
      const selectedFiles = Array.from(fileInput.files);
      handleNewFiles(selectedFiles);
    });

    function handleNewFiles(files) {
      if (fileErrorMsg) fileErrorMsg.classList.remove('active');

      files.forEach((file) => {
        const isPdf =
          file.type === 'application/pdf' ||
          file.name.toLowerCase().endsWith('.pdf');
        if (!isPdf) {
          showFileError('Solo se admiten planos en formato PDF.');
          return;
        }

        if (file.size > 25 * 1024 * 1024) {
          showFileError(`El archivo "${file.name}" supera el límite de 25 MB.`);
          return;
        }

        if (!attachedFiles.some((f) => f.name === file.name)) {
          attachedFiles.push(file);
        }
      });

      fileInput.value = '';
      renderFilesList();
    }

    function renderFilesList() {
      filesListEl.innerHTML = '';
      attachedFiles.forEach((f, idx) => {
        const item = document.createElement('div');
        item.className = 'file-item-pill';
        const sizeMb = (f.size / (1024 * 1024)).toFixed(2);
        item.innerHTML = `
          <span>PDF · <strong>${escapeHtml(f.name)}</strong> (${sizeMb}&nbsp;MB)</span>
          <button type="button" class="file-item-remove" data-index="${idx}" aria-label="Eliminar ${escapeHtml(f.name)}">×</button>
        `;

        item
          .querySelector('.file-item-remove')
          .addEventListener('click', (e) => {
            e.stopPropagation();
            attachedFiles.splice(idx, 1);
            fileInput.value = '';
            renderFilesList();
          });

        filesListEl.appendChild(item);
      });
    }

    function showFileError(msg) {
      if (fileErrorMsg) {
        fileErrorMsg.textContent = msg;
        fileErrorMsg.classList.add('active');
      }
    }
  }

  // 3. Envío y validación completa del formulario
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    form
      .querySelectorAll('.field-error-msg')
      .forEach((el) => el.classList.remove('active'));
    form
      .querySelectorAll('.form-input, .form-textarea, .form-select')
      .forEach((el) => el.classList.remove('is-invalid'));
    if (feedbackEl) {
      feedbackEl.className = 'form-submit-feedback';
      feedbackEl.innerHTML = '';
    }

    let hasErrors = false;
    let firstErrorField = null;

    const requiredInputs = form.querySelectorAll('[required]');
    requiredInputs.forEach((input) => {
      const val = input.value.trim();
      const group = input.closest('.form-group');
      const errorMsgEl = group ? group.querySelector('.field-error-msg') : null;

      if (!val) {
        hasErrors = true;
        input.classList.add('is-invalid');
        if (errorMsgEl) errorMsgEl.classList.add('active');
        if (!firstErrorField) firstErrorField = input;
      } else if (input.type === 'email' && !validateEmail(val)) {
        hasErrors = true;
        input.classList.add('is-invalid');
        if (errorMsgEl) {
          errorMsgEl.textContent = 'Ingresá un correo electrónico válido.';
          errorMsgEl.classList.add('active');
        }
        if (!firstErrorField) firstErrorField = input;
      }
    });

    if (isPlanRequired && attachedFiles.length === 0) {
      hasErrors = true;
      if (fileErrorMsg) {
        fileErrorMsg.textContent =
          'El plano en PDF es obligatorio para cotizar esta línea.';
        fileErrorMsg.classList.add('active');
      }
      if (!firstErrorField && fileDropZone) firstErrorField = fileDropZone;
    }

    if (hasErrors) {
      if (feedbackEl) {
        feedbackEl.className = 'form-submit-feedback is-error';
        feedbackEl.innerHTML = `
          <strong>Revisá los campos marcados:</strong> completá los datos obligatorios${isPlanRequired ? ' y adjuntá el plano en PDF' : ''} para preparar el mensaje.
        `;
      }
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ block: 'center' });
        if (typeof firstErrorField.focus === 'function')
          firstErrorField.focus();
      }
      return;
    }

    const formData = new FormData(form);
    const quoteData = {
      linea: form.getAttribute('data-linea-name') || 'Cotización',
      nombre: String(formData.get('nombre') || '').trim(),
      apellido: String(formData.get('apellido') || '').trim(),
      empresa: String(
        formData.get('empresa') || formData.get('origen') || '',
      ).trim(),
      perfil: String(formData.get('perfil') || '').trim(),
      colocacion: String(formData.get('colocacion') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      telefono: String(formData.get('telefono') || '').trim(),
      descripcion: String(formData.get('descripcion') || '').trim(),
      planosCount: attachedFiles.length,
      planosNombres: attachedFiles.map((f) => f.name).join(', '),
    };

    submitBtn.disabled = true;
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.textContent = 'Preparando consulta…';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      let waMsg = `*Solicitud de Cotización · Carpintería Massone*\n`;
      waMsg += `*Línea:* ${quoteData.linea}\n`;
      if (quoteData.perfil) waMsg += `*Perfil:* ${quoteData.perfil}\n`;
      waMsg += `*Nombre:* ${quoteData.nombre}${quoteData.apellido ? ' ' + quoteData.apellido : ''}\n`;
      if (quoteData.empresa)
        waMsg += `*Empresa / Constructora:* ${quoteData.empresa}\n`;
      if (quoteData.colocacion)
        waMsg += `*Modalidad de entrega:* ${quoteData.colocacion}\n`;
      waMsg += `*Email:* ${quoteData.email}\n`;
      waMsg += `*WhatsApp:* ${quoteData.telefono}\n\n`;
      waMsg += `*Descripción del proyecto:*\n${quoteData.descripcion}\n\n`;

      if (quoteData.planosCount > 0) {
        waMsg += `*Planos adjuntos:* ${quoteData.planosCount} archivo(s) PDF (${quoteData.planosNombres})\n_Los envío por este chat a continuación._\n`;
      } else {
        waMsg += `*Planos:* Sin archivo adjunto en este momento.\n`;
      }

      // Teléfono y mail provisorios [dato a confirmar]
      const waUrl = `https://wa.me/5491100000000?text=${encodeURIComponent(waMsg)}`;
      const mailSubject = encodeURIComponent(
        `Cotización ${quoteData.linea} · ${quoteData.empresa || quoteData.nombre}`,
      );
      const mailBody = encodeURIComponent(waMsg);
      const mailUrl = `mailto:presupuestos@carpinteriamassone.com?subject=${mailSubject}&body=${mailBody}`;

      if (feedbackEl) {
        feedbackEl.className = 'form-submit-feedback is-success';
        feedbackEl.innerHTML = `
          <h4 class="feedback-title">✓ Consulta preparada</h4>
          <p class="feedback-desc">Este prototipo no envía datos automáticamente. Elegí WhatsApp o correo para abrir tu mensaje precargado (teléfono y mail marcados como [dato a confirmar]).</p>
          <div class="feedback-actions">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              Abrir en WhatsApp ↗
            </a>
            <a href="${mailUrl}" class="btn btn-outline btn-sm">
              Abrir en Correo ↗
            </a>
          </div>
        `;
        feedbackEl.scrollIntoView({ block: 'nearest' });
      }
    }, 450);
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
