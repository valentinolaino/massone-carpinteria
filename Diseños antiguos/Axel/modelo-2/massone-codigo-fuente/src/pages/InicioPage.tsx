import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { MASSONE_ASSETS, buildWhatsAppUrl } from '../data/massoneData';

const PRODUCTION_LINES = [
  {
    index: '01',
    title: 'Edificios',
    href: 'edificios.html',
    image: MASSONE_ASSETS.edificios,
    tag: 'Constructoras · Colocación en obra',
    description:
      'Placares, cocinas por vano y módulos estándar para desarrollos grandes, medianos y chicos. Producción en ~15 días frente a los 2 o 3 meses tradicionales.',
    cta: 'Ver línea Edificios',
  },
  {
    index: '02',
    title: 'Empresarial',
    href: 'empresarial.html',
    image: MASSONE_ASSETS.empresarial,
    tag: 'Oficinas · Proyectos a medida',
    description:
      'Recepciones corporativas, estaciones de trabajo, phone booth acústicos y coffee point diseñados y producidos en máquina con instalación incluida.',
    cta: 'Ver línea Empresarial',
  },
  {
    index: '03',
    title: 'Modulares y placares',
    href: 'modulares.html',
    image: MASSONE_ASSETS.modulares,
    tag: 'Sin colocación · Desarmados',
    description:
      'Placares fabricados al milímetro del vano o módulos estándar de 60, 90, 120 y 180 cm con precios especiales por volumen para mayoristas.',
    cta: 'Ver Modulares y placares',
  },
  {
    index: '04',
    title: 'Massone Home',
    href: 'home.html',
    image: MASSONE_ASSETS.rackTv,
    tag: 'Catálogo interactivo · Hogar',
    description:
      'Racks de TV, vajilleros, cajoneras, mesas de luz y pequeñas recepciones configurables por medida, manija, terminación y color.',
    cta: 'Explorar Massone Home',
  },
];

export function InicioPage() {
  return (
    <SiteLayout activePage="inicio">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#D8D2C2] bg-[#0E1B36]">
        <div className="absolute inset-0">
          <img
            src={MASSONE_ASSETS.hero}
            alt="Taller y showroom de Carpintería Massone con muebles de placa en roble y azul marino"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1B36]/95 via-[#0E1B36]/80 to-[#0E1B36]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C9A227] mb-5">
              Carpintería mecánica · Taller propio
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6">
              Muebles de placa,{' '}
              <span className="text-[#C9A227]">entregados en ~15 días.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#E6EDF8] leading-relaxed mb-9 max-w-xl">
              Diseñados y cortados en máquina a partir de placas de 183 × 260 cm. Fabricamos
              exclusivamente por pedido, sin stock inmovilizado, derivando cada consulta directo por
              WhatsApp o correo.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="cotizacion.html"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#C9A227] text-[#0E1B36] text-sm font-bold hover:bg-[#D9B43B] transition-colors"
              >
                Pedir cotización
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="home.html"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-white/35 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                Ver Massone Home
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hola Massone, quiero hacer una consulta desde el sitio. ¿Pueden atenderme?'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#E6EDF8] hover:text-[#C9A227] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp directo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Specification Strip */}
      <section className="bg-white border-b border-[#D8D2C2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D8D2C2]">
          <div className="py-6 pr-4 lg:px-6 lg:first:pl-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E6E]">
              Placa base
            </p>
            <p className="font-display text-2xl text-[#16294E] mt-1 tabular-nums">183 × 260 cm</p>
          </div>
          <div className="py-6 pl-4 lg:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E6E]">
              Espesor estándar
            </p>
            <p className="font-display text-2xl text-[#16294E] mt-1 tabular-nums">18 mm</p>
          </div>
          <div className="py-6 pr-4 lg:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E6E]">
              Plazo de taller
            </p>
            <p className="font-display text-2xl text-[#16294E] mt-1 tabular-nums">~15 días</p>
          </div>
          <div className="py-6 pl-4 lg:px-6 lg:last:pr-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E6E]">
              Producción
            </p>
            <p className="font-display text-2xl text-[#16294E] mt-1">100% por pedido</p>
          </div>
        </div>
      </section>

      {/* Four Production Lines Directory */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89322] mb-2">
              Nuestras líneas de trabajo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#16294E] mb-4">
              Un sistema mecánico adaptado a cada escala
            </h2>
            <p className="text-base text-[#4A4A4A] leading-relaxed">
              Explorá cada unidad de negocio en su página dedicada o pasá directo al formulario de
              presupuesto para obras, empresas y pedidos mayoristas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCTION_LINES.map((line) => (
              <a
                key={line.index}
                href={line.href}
                className="group bg-white border border-[#D8D2C2] rounded-md overflow-hidden flex flex-col transition-all duration-200 hover:border-[#16294E] hover:shadow-lg"
              >
                <div className="aspect-[16/10] bg-[#F2EEE3] overflow-hidden border-b border-[#D8D2C2]">
                  <img
                    src={line.image}
                    alt={line.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#6E6E6E] mb-2 tabular-nums">
                    <span className="text-[#B89322] font-bold">{line.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{line.tag}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#16294E] mb-3 group-hover:text-[#0E1B36]">
                    {line.title}
                  </h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed mb-6 flex-1">
                    {line.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#16294E] group-hover:text-[#B89322] transition-colors">
                    {line.cta}
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Quote Callout */}
      <section className="bg-[#F2EEE3] border-t border-[#D8D2C2] py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89322] mb-2">
              Presupuestos a medida
            </p>
            <h2 className="font-display text-3xl text-[#16294E] mb-3">
              ¿Tenés planos, medidas o una obra en marcha?
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
              Contanos qué necesitás desde la página de cotización y recibí respuesta directa por
              WhatsApp o correo electrónico.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="cotizacion.html"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#16294E] text-white text-sm font-semibold hover:bg-[#0E1B36] transition-colors"
            >
              Ir a pedir cotización
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
