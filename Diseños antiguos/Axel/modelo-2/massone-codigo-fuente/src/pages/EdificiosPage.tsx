import React, { useState } from 'react';
import { ArrowRight, Mail, SlidersHorizontal } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { FichaModal } from '../components/FichaModal';
import {
  MASSONE_ASSETS,
  ProductSpec,
  SPECIAL_FICHAS,
  buildMailtoUrl,
} from '../data/massoneData';

export function EdificiosPage() {
  const [selectedFicha, setSelectedFicha] = useState<ProductSpec | null>(null);

  return (
    <SiteLayout activePage="edificios">
      {/* Page Intro */}
      <section className="border-b border-[#D8D2C2] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#B89322] tabular-nums">
                01 · Edificios
              </span>
              <span className="h-px flex-1 bg-[#D8D2C2]" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-[#16294E] mb-5">
              Mobiliario en volumen para obras y edificios
            </h1>
            <p className="text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
              Muebles para edificios grandes, medianos y chicos, con colocación definitiva en obra.
              Trabajamos junto a la constructora mostrando referencias de departamentos sin exponer
              nombres de empresas sin autorización.
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial Split */}
      <section className="py-16 sm:py-20 border-b border-[#D8D2C2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 bg-[#F2EEE3] border border-[#D8D2C2] rounded-md overflow-hidden min-h-[340px]">
            <img
              src={MASSONE_ASSETS.edificios}
              alt="Cocina y placar modular instalado en departamento de edificio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89322] mb-3">
              Colocación en obra · ~15 días
            </p>
            <h2 className="font-display text-3xl text-[#16294E] mb-5">
              Oferta pensada para constructoras
            </h2>
            <p className="text-base text-[#4A4A4A] leading-relaxed mb-4">
              Fabricamos en volumen y con velocidad industrial: unos 15 días desde el relevamiento,
              frente a los 2 o 3 meses de una mueblería tradicional. El punto crítico de la obra no es
              nuestra producción sino el montaje, por eso coordinamos la colocación definitiva en
              cada unidad.
            </p>

            <div className="bg-[#F2EEE3] border border-[#D8D2C2] rounded p-4 text-sm text-[#4A4A4A] mb-8">
              Podemos exhibir el nombre del edificio o dirección como referencia técnica; nunca el
              nombre de la constructora sin autorización expresa.
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="cotizacion.html?tipo=edificio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#16294E] text-white text-sm font-semibold hover:bg-[#0E1B36] transition-colors"
              >
                Solicitar cotización para edificio
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={buildMailtoUrl(
                  'Cotización - Edificio',
                  'Hola Massone, quisiera solicitar una cotización para un edificio. ¿Podrían contactarme?'
                )}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded border border-[#16294E] bg-white text-[#16294E] text-sm font-semibold hover:bg-[#F2EEE3] transition-colors"
              >
                <Mail className="w-4 h-4" />
                Consulta por mail
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Two Configurable Variants */}
      <section className="py-16 sm:py-20 bg-[#F2EEE3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl text-[#16294E] mb-2">
              Modalidades disponibles por escala de obra
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A]">
              Abrí cualquiera de las fichas para configurar especificaciones preliminares y enviar tu
              consulta directa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() => setSelectedFicha(SPECIAL_FICHAS['edificio-grande'])}
              className="text-left bg-white border border-[#D8D2C2] rounded-md p-7 hover:border-[#16294E] hover:shadow-md transition-all flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] mb-3">
                  <span className="text-[#B89322]">Opción A</span>
                  <span className="text-[#16294E]">Con instalación en obra</span>
                </div>
                <h3 className="font-display text-2xl text-[#16294E] mb-2">
                  Placares y cocinas por vano
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  Medidas exactas al vano (ancho × alto × profundidad), enviados desarmados por piso
                  y colocados en obra por nuestro equipo.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#16294E]">
                <SlidersHorizontal className="w-4 h-4 text-[#B89322]" />
                Abrir ficha técnica
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedFicha(SPECIAL_FICHAS['edificio-medio'])}
              className="text-left bg-white border border-[#D8D2C2] rounded-md p-7 hover:border-[#16294E] hover:shadow-md transition-all flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] mb-3">
                  <span className="text-[#B89322]">Opción B</span>
                  <span className="text-[#16294E]">Sin instalación</span>
                </div>
                <h3 className="font-display text-2xl text-[#16294E] mb-2">
                  Módulos estándar para edificio
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  Rack de TV, vajilleros y cajoneras de medidas estándar optimizadas en placa, sin
                  instalación, listos para armar con destornillador.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#16294E]">
                <SlidersHorizontal className="w-4 h-4 text-[#B89322]" />
                Abrir ficha técnica
              </span>
            </button>
          </div>
        </div>
      </section>

      <FichaModal product={selectedFicha} onClose={() => setSelectedFicha(null)} />
    </SiteLayout>
  );
}
