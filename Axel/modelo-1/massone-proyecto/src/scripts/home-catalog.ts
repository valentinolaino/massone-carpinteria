import { HOME_PRODUCTS, renderArchitecturalSvg } from './data';
import { abrirFicha } from './common';

function renderCatalog(category = 'todos'): void {
  const grid = document.getElementById('products');
  if (!grid) return;

  const filtered = HOME_PRODUCTS.filter((p) => category === 'todos' || p.cat === category);
  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="small">No hay muebles disponibles en esta categoría.</p>';
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Ver ficha y variantes de ${product.nombre}`);

    const mediaHtml = product.image
      ? `<img src="${product.image}" alt="${product.nombre} — Massone Home" referrerpolicy="no-referrer">`
      : product.svgType
        ? renderArchitecturalSvg(product.svgType)
        : '';

    const medidasResumen = product.medida
      .map((m) => (typeof m === 'number' ? `${m} cm` : m))
      .join(' · ');

    card.innerHTML = `
      <div class="product-thumb">${mediaHtml}</div>
      <div class="product-body">
        <div class="meta-line">
          <span>${product.cat.charAt(0).toUpperCase() + product.cat.slice(1)}</span>
          <span class="sep" aria-hidden="true">·</span>
          <span class="num">${medidasResumen}</span>
        </div>
        <h3>${product.nombre}</h3>
        <p>${product.detalle}</p>
        <div class="product-actions">
          <button type="button" class="btn outline" data-open-id="${product.id}">Elegir variantes</button>
        </div>
      </div>
    `;

    card.addEventListener('click', () => abrirFicha(product.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirFicha(product.id);
      }
    });

    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-tab');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      renderCatalog(btn.dataset.cat || 'todos');
    });
  });

  renderCatalog('todos');
});
