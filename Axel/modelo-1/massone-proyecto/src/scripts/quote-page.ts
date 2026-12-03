import './common';
import { showToast } from './common';

const TIPO_LABELS: Record<string, string> = {
  edificio: 'Edificio / Constructora',
  empresarial: 'Empresarial / Oficina',
  modular: 'Modulares y placares',
  home: 'Massone Home',
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quoteForm') as HTMLFormElement | null;
  const tipoSelect = document.getElementById('tipoProyecto') as HTMLSelectElement | null;
  const descInput = document.getElementById('descripcion') as HTMLTextAreaElement | null;
  const charCount = document.getElementById('charCount');
  const fileInput = document.getElementById('adjuntos') as HTMLInputElement | null;
  const filePreview = document.getElementById('filePreview');
  const selectionBanner = document.getElementById('selectionBanner');
  const formMsg = document.getElementById('formMsg');

  if (!form || !descInput || !charCount) return;

  // Read URL params from any referral page (edificios, empresarial, modulares, home)
  const params = new URLSearchParams(window.location.search);
  const tipo = params.get('tipo');
  const producto = params.get('producto');
  const variantes = params.get('variantes');
  const nota = params.get('nota');

  if (tipo && tipoSelect && TIPO_LABELS[tipo]) {
    tipoSelect.value = tipo;
  }

  if (producto && selectionBanner) {
    const details = [producto, variantes, nota].filter(Boolean).join(' — ');
    selectionBanner.classList.remove('hidden');
    selectionBanner.innerHTML = `<strong>Selección adjunta al pedido:</strong> ${details}`;
    if (!descInput.value.trim()) {
      const starter = `Consulta por ${producto}${variantes ? ` (${variantes})` : ''}${nota ? `. Nota: ${nota}` : ''}.`;
      descInput.value = starter.slice(0, 400);
    }
  }

  const updateCounter = () => {
    if (descInput.value.length > 400) {
      descInput.value = descInput.value.slice(0, 400);
    }
    charCount.textContent = `${descInput.value.length} / 400`;
  };

  descInput.addEventListener('input', updateCounter);
  updateCounter();

  if (fileInput && filePreview) {
    fileInput.addEventListener('change', () => {
      const files = Array.from(fileInput.files || []);
      if (files.length === 0) {
        filePreview.textContent = 'Sin archivos seleccionados.';
        return;
      }
      const names = files.map((f) => `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`);
      filePreview.textContent = `Archivos listos para vista previa: ${names.join(', ')}`;
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!formMsg) return;

    const nombre = (document.getElementById('nombre') as HTMLInputElement).value.trim();
    const apellido = (document.getElementById('apellido') as HTMLInputElement).value.trim();
    const empresa = (document.getElementById('empresa') as HTMLInputElement).value.trim();
    const email = (document.getElementById('email') as HTMLInputElement).value.trim();
    const telefono = (document.getElementById('telefono') as HTMLInputElement).value.trim();
    const tipoLabel = tipoSelect ? TIPO_LABELS[tipoSelect.value] || tipoSelect.value : 'General';
    const desc = descInput.value.trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneDigits = telefono.replace(/\D/g, '');

    if (!nombre || !apellido || !empresa || !emailValid || phoneDigits.length < 7 || !desc) {
      formMsg.innerHTML = `
        <div class="form-error">
          Revisá los campos obligatorios: nombre, apellido, empresa o procedencia, un correo válido, un teléfono de contacto y la descripción del proyecto.
        </div>`;
      return;
    }

    const fileCount = fileInput?.files?.length || 0;
    formMsg.innerHTML = `
      <div class="form-confirmation">
        <h4>Vista previa de solicitud registrada</h4>
        <p><strong>Solicitante:</strong> ${nombre} ${apellido} (${empresa})</p>
        <p><strong>Línea:</strong> ${tipoLabel} · <strong>Contacto:</strong> ${email} · ${telefono}</p>
        <p><strong>Detalle:</strong> ${desc}${fileCount > 0 ? ` · ${fileCount} archivo(s) adjunto(s)` : ''}</p>
        <p style="margin-top:8px;">Esta es una maqueta visual interactiva: los datos no se envían ni almacenan todavía. El envío real se conectará en la etapa funcional.</p>
      </div>`;
    showToast('Vista previa de cotización generada.');
  });
});
