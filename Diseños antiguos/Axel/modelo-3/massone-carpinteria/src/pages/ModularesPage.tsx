import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ArchitecturalArt } from '../components/ArchitecturalArt';
import { ProductModal } from '../components/ProductModal';
import { Shell } from '../components/Shell';
import { buildWhatsAppUrl, ProductSpec, SPECIAL_SPECS } from '../data/massone';

export const ModularesPage: React.FC = () => {
  const [selectedSpec, setSelectedSpec] = useState<ProductSpec | null>(null);
  const [activeModuleSize, setActiveModuleSize] = useState<number>(120);

  const mayoristaWa = buildWhatsAppUrl(
    'Hola Massone, quiero consultar precios de volumen para mayorista (modulares y placares).'
  );

  return (
    <Shell activePage="modulares">
      <section className="border-b border-hairline bg-canvas py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs font-medium text-brass tracking-widest uppercase">
              04 · Modulares y placares
            </span>
            <span className="h-px flex-1 bg-hairline" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.06]">
                  La diferencia entre modular y placar
                </h1>
                <div className="mt-6 space-y-4 text-base text-ink-soft leading-relaxed">
                  <p>
                    <strong className="text-navy font-semibold">Placar:</strong> se fabrica a la
                    medida exacta de un vano — ancho × alto × profundidad — y se envía desarmado
                    para armar en destino.
                  </p>
                  <p>
                    <strong className="text-navy font-semibold">Modular:</strong> se arma con
                    módulos de medidas estándar (60, 90, 120 y 180 cm) que optimizan la placa de
                    183 × 260 cm. Quien compra en volumen accede a mejor precio porque no requiere
                    colocación.
                  </p>
                </div>

                <div className="mt-7 p-5 bg-stone/70 border border-hairline text-sm text-ink-soft">
                  <strong className="text-navy font-semibold block mb-1">
                    Comparativa rápida de entrega
                  </strong>
                  Edificio: colocación definitiva en obra. Placar o modular: envío desarmado sin
                  colocación, listo para armar con destornillador.
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/catalogo.html"
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-white px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Ver catálogo de módulos
                  <ArrowRight className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                </a>
                <a
                  href={mayoristaWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Volumen para mayoristas
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full border border-hairline bg-surface p-4 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-hairline">
                    <span className="text-xs font-medium text-ink-soft">
                      Simulación de módulo estándar
                    </span>
                    <div className="flex items-center gap-1 bg-canvas p-1 border border-hairline">
                      {[60, 90, 120, 180].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setActiveModuleSize(size)}
                          className={`px-2.5 py-1 text-xs font-mono tabular-nums transition-colors ${
                            activeModuleSize === size
                              ? 'bg-navy text-white'
                              : 'text-ink-soft hover:text-navy'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="aspect-4/3 w-full border border-hairline bg-canvas overflow-hidden">
                    <ArchitecturalArt variant="placar" medida={activeModuleSize} />
                  </div>
                </div>
                <div className="pt-3 flex items-center justify-between text-xs text-muted">
                  <span>Un vano a medida · Armado con destornillador</span>
                  <span className="font-mono text-navy tabular-nums">{activeModuleSize} cm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-stone/50">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-surface border border-hairline p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs pb-4 border-b border-hairline mb-5">
                  <span className="font-mono font-semibold text-brass">OPCIÓN A</span>
                  <span className="text-navy font-medium">Medida libre</span>
                </div>
                <h2 className="font-serif text-2xl text-navy mb-2.5">
                  Placar a la medida del vano
                </h2>
                <p className="text-sm text-ink-soft leading-relaxed">
                  Ancho × alto × profundidad exactos según relevamiento del cliente. Se entrega
                  desarmado con herrajes identificados para armar con destornillador.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSpec(SPECIAL_SPECS.placar)}
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-white px-5 py-2.5 text-sm font-semibold transition-colors"
                >
                  Configurar placar
                </button>
                <a
                  href="/cotizacion.html?tipo=modular"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-navy hover:text-brass transition-colors"
                >
                  Enviar medidas de vano
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-surface border border-hairline p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs pb-4 border-b border-hairline mb-5">
                  <span className="font-mono font-semibold text-brass">OPCIÓN B</span>
                  <span className="text-navy font-medium">Precio por volumen</span>
                </div>
                <h2 className="font-serif text-2xl text-navy mb-2.5">Módulos estándar</h2>
                <p className="text-sm text-ink-soft leading-relaxed">
                  Medidas de 60, 90, 120 y 180 cm diseñadas para aprovechar al máximo la placa de
                  183 × 260 cm. Ideal para pedidos en volumen sin colocación.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSpec(SPECIAL_SPECS.modular)}
                  className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors"
                >
                  Configurar módulo estándar
                </button>
                <a
                  href="/cotizacion.html?tipo=modular"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-ink-soft hover:text-navy transition-colors"
                >
                  Consultar por volumen
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductModal product={selectedSpec} onClose={() => setSelectedSpec(null)} />
    </Shell>
  );
};
