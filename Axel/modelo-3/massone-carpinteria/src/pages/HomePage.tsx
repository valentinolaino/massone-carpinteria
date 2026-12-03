import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ArchitecturalArt } from '../components/ArchitecturalArt';
import { Shell } from '../components/Shell';
import { buildWhatsAppUrl } from '../data/massone';

const DIVISIONS = [
  {
    index: '01',
    title: 'Edificios y constructoras',
    summary:
      'Placares y cocinas a medida por vano con colocación definitiva en obra, o módulos estándar listos para armar en proyectos medianos y chicos.',
    meta: 'Colocación en obra · Referencias confidenciales',
    href: '/edificios.html',
    cta: 'Explorar Edificios',
    art: 'edificio' as const,
  },
  {
    index: '02',
    title: 'Empresarial y oficinas',
    summary:
      'Recepciones corporativas, estaciones de trabajo, phone booths acústicos y coffee points diseñados y mecanizados a medida.',
    meta: 'Proyectos a medida · Entrega ~15 días',
    href: '/empresarial.html',
    cta: 'Explorar Empresarial',
    art: 'empresarial' as const,
  },
  {
    index: '03',
    title: 'Modulares y placares',
    summary:
      'Placares exactos de un vano o módulos de 60, 90, 120 y 180 cm optimizados de placa 183 × 260 cm. Precio por volumen sin colocación.',
    meta: 'Envío desarmado · Armado simple',
    href: '/modulares.html',
    cta: 'Ver Modulares y Placares',
    art: 'placar' as const,
  },
  {
    index: '04',
    title: 'Massone Home',
    summary:
      'Muebles sueltos para el hogar sin instalación: racks de TV, vajilleros, cajoneras, mesas de luz y pequeñas recepciones.',
    meta: 'Catálogo interactivo · Sin pagos en línea',
    href: '/catalogo.html',
    cta: 'Abrir Catálogo Home',
    art: 'rack' as const,
  },
];

export const HomePage: React.FC = () => {
  const waHref = buildWhatsAppUrl(
    'Hola Massone, quiero hacer una consulta sobre muebles de placa y plazos de entrega.'
  );

  return (
    <Shell activePage="inicio">
      {/* Hero Section */}
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Editorial Copy */}
            <div className="xl:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-brass mb-5">
                  Carpintería mecánica · Taller propio
                </p>
                <h1 className="font-serif text-[2.6rem] sm:text-[3.5rem] lg:text-[4.1rem] leading-[1.03] text-navy font-normal">
                  Muebles de placa,{' '}
                  <span className="italic text-brass font-normal">entregados en ~15 días.</span>
                </h1>
                <p className="mt-6 text-base sm:text-lg text-ink-soft leading-relaxed max-w-xl">
                  Diseñados y mecanizados a partir de placas de 183 × 260 cm en 18 mm. Sin stock
                  inmovilizado: fabricamos cada pedido a medida y atendemos cada presupuesto de forma
                  directa por WhatsApp, correo o ficha técnica.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href="/cotizacion.html"
                  className="inline-flex items-center gap-2.5 bg-navy hover:bg-navy-deep text-white px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Solicitar cotización
                  <ArrowRight className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                </a>
                <a
                  href="/catalogo.html"
                  className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Ver Massone Home
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-ink-soft hover:text-navy transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-brass" aria-hidden="true" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>

            {/* Architectural Elevation Visual */}
            <div className="xl:col-span-6 flex flex-col">
              <div className="flex-1 border border-hairline bg-surface p-3 sm:p-4 flex flex-col justify-between">
                <div className="aspect-4/3 w-full overflow-hidden border border-hairline bg-canvas">
                  <ArchitecturalArt variant="hero" />
                </div>
                <div className="pt-3.5 flex items-center justify-between gap-4 text-xs text-muted">
                  <span>Visual de referencia técnica · Reemplazar por foto de taller</span>
                  <span className="font-mono tabular-nums text-navy shrink-0">183 × 260 cm</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Technical Specification Strip */}
          <div className="mt-14 pt-10 border-t border-hairline grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="font-mono text-xs text-brass uppercase tracking-widest mb-1.5">Plazo</p>
              <p className="font-serif text-3xl text-navy tabular-nums">~15 días</p>
              <p className="text-sm text-ink-soft mt-1.5">
                Desde el relevamiento o pedido, frente a los 2 o 3 meses de una mueblería tradicional.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-brass uppercase tracking-widest mb-1.5">Materia prima</p>
              <p className="font-serif text-3xl text-navy tabular-nums">183 × 260 cm</p>
              <p className="text-sm text-ink-soft mt-1.5">
                Optimización mecánica sobre placa de 18 mm para vanos exactos o módulos de 60 a 180 cm.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-brass uppercase tracking-widest mb-1.5">Atención directa</p>
              <p className="font-serif text-3xl text-navy">Sin pasarela</p>
              <p className="text-sm text-ink-soft mt-1.5">
                Sitio en modo catálogo. Cada proyecto y consulta se define directo por WhatsApp o mail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Directory of Divisions (Each links to its own .html) */}
      <section className="py-16 sm:py-22 bg-stone/55 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass mb-3">
              Arquitectura del catálogo
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              Cuatro líneas de producción en páginas independientes
            </h2>
            <p className="mt-3 text-base text-ink-soft">
              Cada unidad cuenta con su propio espacio técnico para consultar especificaciones,
              variantes y solicitar presupuesto sin distracciones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {DIVISIONS.map((div) => (
              <article
                key={div.index}
                className="bg-surface border border-hairline flex flex-col justify-between transition-all duration-200 hover:border-brass hover:-translate-y-0.5"
              >
                <div className="p-6 sm:p-8 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-hairline mb-5">
                      <span className="font-mono text-xs text-brass font-medium tabular-nums">
                        {div.index}
                      </span>
                      <span className="text-xs text-muted">{div.meta}</span>
                    </div>

                    <div className="aspect-16/10 w-full border border-hairline bg-canvas overflow-hidden mb-6">
                      <ArchitecturalArt variant={div.art} />
                    </div>

                    <h3 className="font-serif text-2xl text-navy mb-2.5">{div.title}</h3>
                    <p className="text-sm text-ink-soft leading-relaxed">{div.summary}</p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-hairline">
                    <a
                      href={div.href}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-navy hover:text-brass transition-colors"
                    >
                      <span>{div.cta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="py-16 sm:py-20 bg-canvas">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="bg-navy text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass-bright mb-3">
                Presupuestos y planos
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-white leading-tight">
                ¿Tenés un vano, plano o proyecto en marcha?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                Cargá tus medidas, empresa o planos en la página de cotización y generá el envío
                directo a nuestro WhatsApp o correo.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/cotizacion.html"
                className="inline-flex items-center gap-2 bg-brass-bright hover:bg-brass text-navy-deep px-6 py-3.5 text-sm font-bold transition-colors whitespace-nowrap"
              >
                Ir a pedir cotización
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
};
