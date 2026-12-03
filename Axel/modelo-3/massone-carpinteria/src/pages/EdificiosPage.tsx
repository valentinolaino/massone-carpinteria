import React, { useState } from 'react';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { ArchitecturalArt } from '../components/ArchitecturalArt';
import { ProductModal } from '../components/ProductModal';
import { Shell } from '../components/Shell';
import { buildMailtoUrl, ProductSpec, SPECIAL_SPECS } from '../data/massone';

export const EdificiosPage: React.FC = () => {
  const [selectedSpec, setSelectedSpec] = useState<ProductSpec | null>(null);

  const mailUrl = buildMailtoUrl(
    'Cotización - Edificio',
    'Hola Massone, quisiera solicitar una cotización para un edificio. ¿Podrían contactarme?'
  );

  return (
    <Shell activePage="edificios">
      {/* Page Intro */}
      <section className="border-b border-hairline bg-canvas py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs font-medium text-brass tracking-widest uppercase">
              02 · Edificios y constructoras
            </span>
            <span className="h-px flex-1 bg-hairline" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.06]">
                  Oferta para constructoras y obras en curso
                </h1>
                <p className="mt-5 text-base sm:text-lg text-ink-soft leading-relaxed">
                  Fabricamos en volumen y rápido: unos 15 días desde el relevamiento, contra los 2 o
                  3 meses de una mueblería tradicional. El cuello de botella no es la producción,
                  sino la colocación, que realizamos definitiva en obra.
                </p>

                <div className="mt-7 p-5 bg-stone/70 border border-hairline text-sm text-ink-soft">
                  <strong className="text-navy font-semibold block mb-1">
                    Confidencialidad de referencias
                  </strong>
                  Se muestran referencias de departamentos, nombre del edificio o dirección; nunca se
                  expone el nombre de la constructora sin autorización expresa.
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/cotizacion.html?tipo=edificio"
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-white px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Solicitar cotización para edificio
                  <ArrowRight className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                </a>
                <a
                  href={mailUrl}
                  className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Consulta por mail
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full border border-hairline bg-surface p-3.5 flex flex-col justify-between">
                <div className="aspect-4/3 w-full border border-hairline bg-canvas overflow-hidden">
                  <ArchitecturalArt variant="edificio" />
                </div>
                <div className="pt-3 flex items-center justify-between text-xs text-muted">
                  <span>Colocación definitiva en obra · Referencia técnica</span>
                  <span className="font-mono text-navy">~15 días</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Operational Models */}
      <section className="py-16 sm:py-20 bg-stone/50">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl text-navy">Modalidades según escala de obra</h2>
            <p className="mt-2 text-sm sm:text-base text-ink-soft">
              Abrí cualquiera de las dos fichas para preconfigurar una consulta con medidas,
              terminaciones y envío directo por WhatsApp o correo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-surface border border-hairline p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs pb-4 border-b border-hairline mb-5">
                  <span className="font-mono font-semibold text-brass">MODALIDAD A</span>
                  <span className="text-navy font-medium">Con instalación en obra</span>
                </div>
                <h3 className="font-serif text-2xl text-navy mb-2.5">
                  Placares y cocinas por vano
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  Pensado para edificios grandes. Fabricamos exactamente a la medida del vano
                  (ancho × alto × profundidad), enviamos desarmado y realizamos la colocación
                  definitiva en obra.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSpec(SPECIAL_SPECS['edificio-grande'])}
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-white px-5 py-2.5 text-sm font-semibold transition-colors"
                >
                  Configurar ficha técnica
                </button>
                <a
                  href="/cotizacion.html?tipo=edificio"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-navy hover:text-brass transition-colors"
                >
                  Ir a cotización
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-surface border border-hairline p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs pb-4 border-b border-hairline mb-5">
                  <span className="font-mono font-semibold text-brass">MODALIDAD B</span>
                  <span className="text-navy font-medium">Sin instalación</span>
                </div>
                <h3 className="font-serif text-2xl text-navy mb-2.5">Módulos estándar</h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  Orientado a edificios medianos y chicos. Racks de TV, vajilleros y cajoneras de
                  medidas estándar (60, 90, 120 y 180 cm), listos para armar en obra con
                  destornillador.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSpec(SPECIAL_SPECS['edificio-medio'])}
                  className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors"
                >
                  Configurar ficha técnica
                </button>
                <a
                  href="/catalogo.html"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-ink-soft hover:text-navy transition-colors"
                >
                  Ver módulos Home
                  <MessageCircle className="w-4 h-4 text-brass" aria-hidden="true" />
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
