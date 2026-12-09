import {
  CatalogItem,
  HOME_PRODUCTS,
  SPECIAL_ITEMS,
  renderArchitecturalSvg,
} from './data';

let toastTimer: number | undefined;

export function showToast(message: string): void {
  let toast = document.getElementById('massoneToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'massoneToast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast?.classList.remove('visible');
  }, 4200);
}

export function initNavigation(): void {
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Highlight active link matching current HTML page
  const rawPath = window.location.pathname.split('/').pop() || 'index.html';
  const currentPage = rawPath === '' ? 'index.html' : rawPath;
  document.querySelectorAll<HTMLAnchorElement>('.nav-links a, .btn-header').forEach((anchor) => {
    const href = anchor.getAttribute('href') || '';
    const cleanHref = href.replace(/^\.\//, '').replace(/^\//, '');
    if (cleanHref === currentPage) {
      anchor.classList.add('active');
      anchor.setAttribute('aria-current', 'page');
    }
  });

  // Demo footer/contact links feedback
  document.querySelectorAll<HTMLAnchorElement>('.demo-contact').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Maqueta visual: para solicitar un presupuesto real usa la página Pedir cotización.');
    });
  });

  // Project ZIP download feedback
  document.querySelectorAll<HTMLAnchorElement>('.download-zip').forEach((link) => {
    link.addEventListener('click', () => {
      showToast('Iniciando descarga de massone-proyecto.zip en tu equipo.');
    });
  });
}

function colorHex(name: string): string {
  const map: Record<string, string> = {
    Blanco: '#f5f2e8',
    Nogal: '#8b5e3c',
    Roble: '#c9a87a',
    Wengué: '#4a3728',
    'Navy Massone': '#172b50',
  };
  return map[name] || '#999999';
}

function colorContrast(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? '#1a1a1a' : '#ffffff';
}

function wordCount(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

let activeItem: CatalogItem | null = null;
let lastFocusedElement: HTMLElement | null = null;

function renderOptionGroup(
  containerId: string,
  values: (string | number)[],
  format: (v: string | number) => string,
  isColor = false
): void {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.innerHTML = '';

  values.forEach((val, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `opt${isColor ? ' color' : ''}${index === 0 ? ' active' : ''}`;
    if (isColor) {
      const hex = colorHex(String(val));
      btn.style.background = hex;
      btn.style.color = colorContrast(hex);
      btn.textContent = String(val);
      btn.setAttribute('aria-label', `Color ${val}`);
    } else {
      btn.textContent = format(val);
    }

    btn.addEventListener('click', () => {
      box.querySelectorAll('.opt').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      syncModalQuoteLink();
    });

    box.appendChild(btn);
  });
}

function getActiveSelectionSummary(): string {
  const pick = (id: string) =>
    document.getElementById(id)?.querySelector('.opt.active')?.textContent?.trim() || '';

  const parts = [
    pick('optMedida') ? `Medida: ${pick('optMedida')}` : '',
    pick('optConfig') ? `Configuración: ${pick('optConfig')}` : '',
    pick('optCajon') ? `Cajón: ${pick('optCajon')}` : '',
    pick('optManija') ? `Manija: ${pick('optManija')}` : '',
    pick('optTerm') ? `Terminación: ${pick('optTerm')}` : '',
    pick('optColor') ? `Color: ${pick('optColor')}` : '',
  ].filter(Boolean);

  return parts.join(' · ');
}

function syncModalQuoteLink(): void {
  if (!activeItem) return;
  const quoteBtn = document.getElementById('btnIrCotizacion') as HTMLAnchorElement | null;
  const detInput = document.getElementById('optDetalles') as HTMLTextAreaElement | null;
  if (!quoteBtn) return;

  const params = new URLSearchParams();
  params.set('tipo', activeItem.quoteTipo);
  params.set('producto', activeItem.nombre);
  params.set('variantes', getActiveSelectionSummary());
  if (detInput && detInput.value.trim()) {
    params.set('nota', detInput.value.trim());
  }
  quoteBtn.href = `/cotizacion.html?${params.toString()}`;
}

export function abrirFicha(id: string): void {
  const modal = document.getElementById('modal');
  if (!modal) return;

  const item = SPECIAL_ITEMS[id] || HOME_PRODUCTS.find((p) => p.id === id);
  if (!item) return;

  activeItem = item;
  lastFocusedElement = document.activeElement as HTMLElement | null;

  const titleEl = document.getElementById('fichaTitulo');
  const subEl = document.getElementById('fichaSub');
  const noteEl = document.getElementById('fichaNota');
  const mediaEl = document.getElementById('fichaMedia');
  const detEl = document.getElementById('optDetalles') as HTMLTextAreaElement | null;
  const detCountEl = document.getElementById('detalleCount');

  if (titleEl) titleEl.textContent = item.nombre;
  if (subEl) subEl.textContent = item.sub;
  if (noteEl) {
    noteEl.textContent =
      `${item.detalle} La terminación curva se encuentra en prueba y ciertos colores no aplican a curva.`;
  }

  if (mediaEl) {
    if (item.image) {
      mediaEl.innerHTML = `<img src="${item.image}" alt="${item.nombre}" referrerpolicy="no-referrer">`;
    } else if (item.svgType) {
      mediaEl.innerHTML = renderArchitecturalSvg(item.svgType);
    }
  }

  if (detEl) detEl.value = '';
  if (detCountEl) detCountEl.textContent = '0 / 40 palabras';

  renderOptionGroup('optMedida', item.medida, (m) =>
    typeof m === 'number' ? `${m} cm` : String(m)
  );
  renderOptionGroup('optConfig', item.config, (c) => String(c));
  renderOptionGroup('optCajon', item.cajon, (c) => String(c));
  renderOptionGroup('optManija', item.manija, (m) => String(m));
  renderOptionGroup('optTerm', item.term, (t) => String(t));
  renderOptionGroup('optColor', item.color, (c) => String(c), true);

  syncModalQuoteLink();

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('cerrarFicha');
  window.requestAnimationFrame(() => closeBtn?.focus());
}

export function cerrarFicha(): void {
  const modal = document.getElementById('modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeItem = null;
  lastFocusedElement?.focus();
  lastFocusedElement = null;
}

export function initModal(): void {
  const modal = document.getElementById('modal');
  if (!modal) return;

  const closeBtn = document.getElementById('cerrarFicha');
  closeBtn?.addEventListener('click', cerrarFicha);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) cerrarFicha();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      cerrarFicha();
    }
  });

  const detEl = document.getElementById('optDetalles') as HTMLTextAreaElement | null;
  const detCountEl = document.getElementById('detalleCount');
  if (detEl && detCountEl) {
    detEl.addEventListener('input', () => {
      const words = wordCount(detEl.value);
      if (words > 40) {
        detEl.value = detEl.value.trim().split(/\s+/).slice(0, 40).join(' ');
      }
      detCountEl.textContent = `${wordCount(detEl.value)} / 40 palabras`;
      syncModalQuoteLink();
    });
  }

  document.querySelectorAll<HTMLElement>('[data-ficha]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.ficha;
      if (id) abrirFicha(id);
    });
  });

  const waBtn = document.getElementById('btnWaDemo');
  waBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (!activeItem) return;
    showToast(`Selección lista (${activeItem.nombre}): ${getActiveSelectionSummary()}`);
  });
}

// Auto-init shared navigation & modal on pages that include common.ts
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initModal();
});
