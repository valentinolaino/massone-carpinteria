import React, { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { FichaModal } from '../components/FichaModal';
import { HOME_PRODUCTS, HomeCategory, ProductSpec } from '../data/massoneData';

const CATEGORIES: { key: HomeCategory; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'living', label: 'Living' },
  { key: 'dormitorio', label: 'Dormitorio' },
  { key: 'comedor', label: 'Comedor' },
  { key: 'recepcion', label: 'Recepción' },
];

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<HomeCategory>('todos');
  const [selectedProduct, setSelectedProduct] = useState<ProductSpec | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'todos') return HOME_PRODUCTS;
    return HOME_PRODUCTS.filter((p) => p.cat === activeCategory);
  }, [activeCategory]);

  return (
    <SiteLayout activePage="home">
      {/* Page Header */}
      <section className="border-b border-[#D8D2C2] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#B89322] tabular-nums">
                04 · Massone Home
              </span>
              <span className="h-px flex-1 bg-[#D8D2C2]" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-[#16294E] mb-5">
              Catálogo interactivo para el hogar y estudio
            </h1>
            <p className="text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
              Muebles sueltos sin instalación: rack de TV, vajillero, cajonera, mesa de luz y
              pequeña recepción. Elegí el modelo, configurá sus variantes en la ficha y enviá tu
              consulta directa por WhatsApp o mail.
            </p>
          </div>

          <div className="max-w-3xl bg-[#F2EEE3] border border-[#D8D2C2] rounded p-4 text-sm text-[#4A4A4A] leading-relaxed">
            Fuera del catálogo principal: mesas ratonas, sillas, camas y muebles de madera maciza.
            Los laqueados y lustrados a medida pertenecen a una categoría aparte con cotización
            específica.
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-14 sm:py-20 bg-[#F2EEE3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Segmented Category Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div
              className="inline-flex flex-wrap gap-1.5 p-1.5 bg-white border border-[#D8D2C2] rounded-md"
              role="group"
              aria-label="Filtrar catálogo por ambiente"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveCategory(cat.key)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#16294E] text-white'
                        : 'text-[#4A4A4A] hover:text-[#16294E] hover:bg-[#FAF7F0]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#6E6E6E] tabular-nums">
              Mostrando {filteredProducts.length} de {HOME_PRODUCTS.length} muebles
            </p>
          </div>

          {/* 3-Column Uniform Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#D8D2C2] rounded-md p-12 text-center">
              <p className="text-base text-[#4A4A4A] mb-4">
                No hay productos en esta categoría en este momento.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('todos')}
                className="px-5 py-2.5 rounded bg-[#16294E] text-white text-sm font-semibold"
              >
                Ver todos los muebles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-white border border-[#D8D2C2] rounded-md overflow-hidden flex flex-col transition-all duration-200 hover:border-[#16294E] hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="aspect-[4/3] bg-[#FAF7F0] border-b border-[#D8D2C2] overflow-hidden text-left group"
                    aria-label={`Abrir ficha técnica de ${product.nombre}`}
                  >
                    <img
                      src={product.image}
                      alt={product.nombre}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#6E6E6E] mb-2 tabular-nums">
                      <span className="font-semibold text-[#B89322] uppercase tracking-[0.12em]">
                        {product.catLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {product.medida.map((m) => `${m} cm`).join(' / ')}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl text-[#16294E] mb-2">{product.nombre}</h2>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed mb-6 flex-1">
                      {product.detalle}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-[#16294E] bg-[#FAF7F0] text-[#16294E] text-sm font-semibold hover:bg-[#16294E] hover:text-white transition-colors"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Configurar ficha técnica
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <FichaModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </SiteLayout>
  );
}
