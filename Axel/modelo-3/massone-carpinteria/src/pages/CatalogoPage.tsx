import React, { useState } from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { ArchitecturalArt } from '../components/ArchitecturalArt';
import { ProductModal } from '../components/ProductModal';
import { Shell } from '../components/Shell';
import { CatalogCategory, HOME_PRODUCTS, ProductSpec } from '../data/massone';

const CATEGORIES: { id: CatalogCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'living', label: 'Living' },
  { id: 'dormitorio', label: 'Dormitorio' },
  { id: 'comedor', label: 'Comedor' },
  { id: 'recepcion', label: 'Recepción' },
];

export const CatalogoPage: React.FC = () => {
  const [category, setCategory] = useState<CatalogCategory>('todos');
  const [selectedProduct, setSelectedProduct] = useState<ProductSpec | null>(null);

  const filtered = HOME_PRODUCTS.filter((p) => category === 'todos' || p.cat === category);

  return (
    <Shell activePage="catalogo">
      {/* Header & Filter Strip */}
      <section className="border-b border-hairline bg-canvas py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs font-medium text-brass tracking-widest uppercase">
              05 · Massone Home
            </span>
            <span className="h-px flex-1 bg-hairline" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.06]">
                Catálogo interactivo sin instalación
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed">
                Muebles sueltos para armar en casa: racks de TV, vajilleros, cajoneras, mesas de
                luz y pequeñas recepciones. Elegí un modelo para configurar sus variantes y enviar
                tu consulta directo por WhatsApp o correo.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="p-4 sm:p-5 bg-stone/70 border border-hairline text-xs sm:text-sm text-ink-soft leading-relaxed">
                <strong className="text-navy font-semibold block mb-1">
                  Alcance de esta línea
                </strong>
                Fuera del catálogo principal: mesas ratonas, sillas, camas y madera maciza. Los
                laqueados y lustrados a medida cotizan aparte desde{' '}
                <a href="/cotizacion.html" className="text-navy underline underline-offset-4 hover:text-brass">
                  Solicitar cotización
                </a>
                .
              </div>
            </div>
          </div>

          {/* Segmented Category Filter */}
          <div className="mt-10 pt-8 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filtrar catálogo por ambiente"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone border border-hairline self-start"
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-navy text-white'
                        : 'text-ink-soft hover:text-navy'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-muted font-mono tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'modelo disponible' : 'modelos disponibles'}
            </p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-14 sm:py-18 bg-stone/45">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          {filtered.length === 0 ? (
            <div className="bg-surface border border-hairline p-12 text-center">
              <p className="text-sm text-muted">No hay productos en esta categoría.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((product) => (
                <article
                  key={product.id}
                  className="bg-surface border border-hairline flex flex-col justify-between transition-all duration-200 hover:border-brass hover:-translate-y-0.5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-brass"
                    >
                      <div className="aspect-4/3 w-full bg-canvas border-b border-hairline overflow-hidden">
                        <ArchitecturalArt
                          variant={product.artVariant}
                          color={product.color[0]}
                          medida={product.medida[0]}
                        />
                      </div>
                    </button>

                    <div className="p-6">
                      <p className="text-xs text-muted mb-1.5">
                        {product.categoryLabel} · {product.medida.map((m) => `${m} cm`).join(' / ')}
                      </p>
                      <h2 className="font-serif text-2xl text-navy mb-2">{product.nombre}</h2>
                      <p className="text-sm text-ink-soft leading-relaxed">{product.detalle}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-hairline flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-deep text-white px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                      Configurar ficha técnica
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Custom order link */}
          <div className="mt-14 bg-surface border border-hairline p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl text-navy">
                ¿Buscás un mueble con terminación laqueada, lustrada o medida especial?
              </h3>
              <p className="text-sm text-ink-soft mt-1">
                Cargá tu solicitud o plano en nuestra página de cotización para recibir atención
                personalizada.
              </p>
            </div>
            <a
              href="/cotizacion.html"
              className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Ir a pedir cotización
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </Shell>
  );
};
