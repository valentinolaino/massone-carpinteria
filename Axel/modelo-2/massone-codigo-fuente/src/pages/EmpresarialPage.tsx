import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { MASSONE_ASSETS, buildMailtoUrl } from '../data/massoneData';

const CORPORATE_SOLUTIONS = [
  {
    index: '01',
    title: 'Recepciones corporativas',
    detail:
      'Mostradores principales a medida en melamina sobre placa de 18 mm, con pasacables ocultos, frente en contraste marino o nogal y espacio operativo.',
  },
  {
    index: '02',
    title: 'Estaciones de trabajo y coffee point',
    detail:
      'Islas colaborativas, gabinetes de archivo, lockers de personal y muebles bajos o columnas para coffee point corporativo.',
  },
  {
    index: '03',
    title: 'Phone booth para llamadas privadas',
    detail:
      'Cabinas modulares de placa diseñadas para concentrar videollamadas y reuniones breves sin interferencias dentro de plantas abiertas.',
  },
];

export function EmpresarialPage() {
  return (
    <SiteLayout activePage="empresarial">
      {/* Page Intro */}
      <section className="border-b border-[#D8D2C2] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#B89322] tabular-nums">
                02 · Empresarial
              </span>
              <span className="h-px flex-1 bg-[#D8D2C2]" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-[#16294E] mb-5">
              Oficinas, recepciones y equipamiento corporativo
            </h1>
            <p className="text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
              Proyectos a medida con instalación para estudios profesionales, oficinas comerciales y
              sedes corporativas que necesitan plazos reales y terminación prolija.
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial Split */}
      <section className="py-16 sm:py-20 border-b border-[#D8D2C2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89322] mb-3">
              Proyectos a medida
            </p>
            <h2 className="font-display text-3xl text-[#16294E] mb-5">
              Desde la recepción hasta el coffee point
            </h2>
            <p className="text-base text-[#4A4A4A] leading-relaxed mb-4">
              Fabricamos recepciones, estaciones de trabajo, phone booth para llamadas privadas y
              coffee point a medida. Cada proyecto se releva, se dibuja técnicamente y se produce en
              máquina a partir de placas estándar.
            </p>
            <p className="text-base text-[#4A4A4A] leading-relaxed mb-8">
              Si ya contás con planos, renders o medidas aproximadas de tu oficina, podés adjuntarlos
              directamente en nuestra página dedicada de cotización.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="cotizacion.html?tipo=empresarial"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#16294E] text-white text-sm font-semibold hover:bg-[#0E1B36] transition-colors"
              >
                Pedir cotización empresarial
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={buildMailtoUrl(
                  'Cotización - Empresarial',
                  'Hola Massone, quisiera solicitar una cotización para un proyecto empresarial. ¿Podrían contactarme?'
                )}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded border border-[#16294E] bg-white text-[#16294E] text-sm font-semibold hover:bg-[#F2EEE3] transition-colors"
              >
                <Mail className="w-4 h-4" />
                Consulta por mail
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F2EEE3] border border-[#D8D2C2] rounded-md overflow-hidden min-h-[340px] order-1 lg:order-2">
            <img
              src={MASSONE_ASSETS.empresarial}
              alt="Recepción corporativa, coffee point y phone booth en melamina nogal y azul marino"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-16 sm:py-20 bg-[#F2EEE3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORPORATE_SOLUTIONS.map((item) => (
              <div
                key={item.index}
                className="bg-white border border-[#D8D2C2] rounded-md p-7 flex flex-col"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89322] mb-3 tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-2xl text-[#16294E] mb-3">{item.title}</h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
