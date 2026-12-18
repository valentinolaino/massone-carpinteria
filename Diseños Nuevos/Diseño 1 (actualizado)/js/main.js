/**
 * CARPINTERÍA MASSONE · DISEÑO 1
 * Script Principal: Navegación, Foto al Recargar, Pestañas por Clic, FAQ y Scroll
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initHeroReloadPhoto();
  initClickTabs();
  initFaqAccordions();
  initScrollAnimations();
  updateHeaderCartBadge();
});

/**
 * Transición del header traslúcido al hacer scroll
 */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 36);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * Menú móvil accesible con control por teclado
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  const setOpen = (shouldOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(shouldOpen));
    toggleBtn.setAttribute('aria-label', shouldOpen ? 'Cerrar menú' : 'Abrir menú');
    mobileMenu.classList.toggle('open', shouldOpen);
    document.body.classList.toggle('menu-open', shouldOpen);

    if (shouldOpen) {
      const firstLink = mobileMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    } else {
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

/**
 * Rotación de la foto de fondo del inicio al recargar la página (Jena D1)
 */
function initHeroReloadPhoto() {
  const heroBg = document.querySelector('[data-reload-photos]');
  if (!heroBg) return;

  const listAttr = heroBg.getAttribute('data-reload-photos');
  if (!listAttr) return;

  const photos = listAttr.split(',').map((s) => s.trim()).filter(Boolean);
  if (photos.length < 2) return;

  let index = 0;
  try {
    const prev = parseInt(sessionStorage.getItem('massone_hero_idx') || '-1', 10);
    index = Number.isNaN(prev) ? 0 : (prev + 1) % photos.length;
    sessionStorage.setItem('massone_hero_idx', String(index));
  } catch (err) {
    index = Math.floor(Math.random() * photos.length);
  }

  heroBg.setAttribute('src', photos[index]);
}

/**
 * Filtros y pestañas del catálogo: cambian SOLO con clic, nunca al hacer scroll
 */
function initClickTabs() {
  const tabGroups = document.querySelectorAll('[data-tab-group]');
  tabGroups.forEach((group) => {
    const targetSelector = group.getAttribute('data-tab-target');
    const items = targetSelector ? document.querySelectorAll(targetSelector) : [];
    const buttons = group.querySelectorAll('[data-filter]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';

        buttons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle('active', isCurrent);
          b.setAttribute('aria-pressed', String(isCurrent));
        });

        items.forEach((item) => {
          const cat = item.getAttribute('data-category') || '';
          const visible = filter === 'all' || cat.split(' ').includes(filter);
          item.classList.toggle('is-hidden', !visible);
        });
      });
    });
  });
}

/**
 * Acordeones accesibles para Preguntas Frecuentes
 */
function initFaqAccordions() {
  const faqButtons = document.querySelectorAll('.faq-button');

  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;

      document.querySelectorAll('.faq-item').forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-button');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      btn.setAttribute('aria-expanded', String(nextState));
      item.classList.toggle('active', nextState);
    });
  });
}

/**
 * Animaciones progresivas con el scroll (IntersectionObserver)
 * Respeta `prefers-reduced-motion`
 */
function initScrollAnimations() {
  const animatedItems = document.querySelectorAll('.process-step-card, [data-animate="fade-up"]');
  if (!animatedItems.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    animatedItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  animatedItems.forEach((el) => observer.observe(el));
}

/**
 * Sincroniza el contador de ítems en el pedido general del header
 */
function updateHeaderCartBadge() {
  const badge = document.getElementById('header-cart-count');
  if (!badge) return;

  try {
    const raw = localStorage.getItem('massone_general_order_v1');
    const items = raw ? JSON.parse(raw) : [];
    const count = Array.isArray(items) ? items.length : 0;
    badge.textContent = String(count);
  } catch (err) {
    badge.textContent = '0';
  }
}

window.MassoneUI = {
  updateHeaderCartBadge
};

/* Volver arriba real (footer): el ancla apunta al header position:fixed,
   por lo que el fragmento #top no mueve la página. Scroll directo al tope. */
document.addEventListener('DOMContentLoaded', () => {
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }
});
