import React, { useState } from 'react';
import { ArrowRight, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { FichaModal } from '../components/FichaModal';
import {
  MASSONE_ASSETS,
  ProductSpec,
  SPECIAL_FICHAS,
  buildWhatsAppUrl,
} from '../data/massoneData';

export function ModularesPage() {
  const [selectedFicha, setSelectedFicha] = useState<ProductSpec | null>(null);

  return (
    <SiteLayout activePage="modulares">
      {/* Page Intro */}
      <section className="border-b border-[#D8D2C2] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#B89322] tabular-nums">
                03 · Modulares y placares
              </span>
              <span className="h-px flex-1 bg-[#D8D2C2]" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-[#16294E] mb-5">
              Listos para armar con un destornillador
            </h1>
            <p className="text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
              Muebles de placa enviados desarmados con herrajes e instructivo claro. Elegí entre
              placares a la medida exacta de un vano o módulos estándar para aprovechar precio por
              volumen.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="py-16 sm:py-20 border-b border-[#D8D2C2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 bg-[#F2EEE3] border border-[#D8D2C2] rounded-md overflow-hidden min-h-[340px]">
            <img
              src={MASSONE_ASSETS.modulares}
              alt="Placar modular de piso a techo en roble natural y blanco mate"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89322] mb-3">
              Sistema de placa 183 × 260 cm
            </p>
            <h2 className="font-display text-3xl text-[#16294E] mb-5">
              La diferencia entre modular y placar
            </h2>

            <div className="space-y-4 text-base text-[#4A4A4A] leading-relaxed mb-6">
              <p>
                <strong className="text-[#16294E]">Placar:</strong> se fabrica a la medida exacta de
                un vano — ancho × alto × profundidad — y se envía desarmado para armar en destino.
              </p>
              <p>
                <strong className="text-[#16294E]">Modular:</strong> se compone con módulos de
                medidas estándar (60, 90, 120 y 180 cm) optimizados de la placa de 183 × 260 cm.
                Quien compra en volumen accede a mejor precio porque no incluye colocación.
              </p>
            </div>

            <div className="bg-[#F2EEE3] border border-[#D8D2C2] rounded p-4 text-sm text-[#4A4A4A] mb-8 space-y-1">
              <p>
                <strong className="text-[#16294E]">Edificio:</strong> colocación definitiva en obra.
              </p>
              <p>
                <strong className="text-[#16294E]">Placar / modular:</strong> sin colocación, envío
                desarmado.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="home.html"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#16294E] text-white text-sm font-semibold hover:bg-[#0E1B36] transition-colors"
              >
                Ver catálogo de módulos
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="cotizacion.html?tipo=mayorista"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded border border-[#16294E] bg-white text-[#16294E] text-sm font-semibold hover:bg-[#F2EEE3] transition-colors"
              >
                Cotizar por volumen
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hola Massone, quiero consultar precios de volumen para mayorista (modulares y placares).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#16294E] hover:text-[#B89322] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp mayorista
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Two Interactive Options */}
      <section className="py-16 sm:py-20 bg-[#F2EEE3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            type="button"
            onClick={() => setSelectedFicha(SPECIAL_FICHAS['placar'])}
            className="text-left bg-white border border-[#D8D2C2] rounded-md p-7 hover:border-[#16294E] hover:shadow-md transition-all flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] mb-3">
                <span className="text-[#B89322]">Opción A</span>
                <span className="text-[#16294E]">Medida libre</span>
              </div>
              <h3 className="font-display text-2xl text-[#16294E] mb-2">
                Placar a la medida del vano
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                Ancho × alto × profundidad exactos según tu hueco. Se entrega desarmado, listo para
                armar con destornillador.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#16294E]">
              <SlidersHorizontal className="w-4 h-4 text-[#B89322]" />
              Configurar ficha técnica
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedFicha(SPECIAL_FICHAS['modular'])}
            className="text-left bg-white border border-[#D8D2C2] rounded-md p-7 hover:border-[#16294E] hover:shadow-md transition-all flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] mb-3">
                <span className="text-[#B89322]">Opción B</span>
                <span className="text-[#16294E]">Precio por volumen</span>
              </div>
              <h3 className="font-display text-2xl text-[#16294E] mb-2">
                Módulos estándar
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                Medidas de 60, 90, 120 y 180 cm pensadas para aprovechamiento máximo de placa y
                mejor precio sin colocación incluida.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#16294E]">
              <SlidersHorizontal className="w-4 h-4 text-[#B89322]" />
              Configurar ficha técnica
            </span>
          </button>
        </div>
      </section>

      <FichaModal product={selectedFicha} onClose={() => setSelectedFicha(null)} />
    </SiteLayout>
  );
}
