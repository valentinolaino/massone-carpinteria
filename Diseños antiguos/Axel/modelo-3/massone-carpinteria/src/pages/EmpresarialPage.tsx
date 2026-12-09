import React from 'react';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { ArchitecturalArt } from '../components/ArchitecturalArt';
import { Shell } from '../components/Shell';
import { buildMailtoUrl, buildWhatsAppUrl } from '../data/massone';

const CORPORATE_MODULES = [
  {
    code: '01',
    title: 'Recepciones corporativas',
    desc: 'Mostradores de acceso en melamina arquitectónica con terminaciones limpias y pases ocultos de cableado.',
    spec: 'Con instalación en oficina',
  },
  {
    code: '02',
    title: 'Estaciones de trabajo',
    desc: 'Mesas corridas, puestos operativos y archivos laterales mecanizados en placa de 18 mm.',
    spec: 'Múltiplos a medida',
  },
  {
    code: '03',
    title: 'Phone booths',
    desc: 'Cabinas individuales para llamadas privadas y videollamadas en plantas abiertas.',
    spec: 'Diseño compacto',
  },
  {
    code: '04',
    title: 'Coffee points',
    desc: 'Muebles de apoyo para cafetería interna, guardado de insumos y mesadas integradas.',
    spec: 'Producción ~15 días',
  },
];

export const EmpresarialPage: React.FC = () => {
  const mailUrl = buildMailtoUrl(
    'Cotización - Empresarial',
    'Hola Massone, quisiera solicitar una cotización para un proyecto empresarial. ¿Podrían contactarme?'
  );
  const waUrl = buildWhatsAppUrl(
    'Hola Massone, necesito cotizar equipamiento empresarial (oficina / recepción / coffee point).'
  );

  return (
    <Shell activePage="empresarial">
      <section className="border-b border-hairline bg-canvas py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs font-medium text-brass tracking-widest uppercase">
              03 · Empresarial y oficinas
            </span>
            <span className="h-px flex-1 bg-hairline" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.06]">
                  Desde la recepción hasta el coffee point
                </h1>
                <p className="mt-5 text-base sm:text-lg text-ink-soft leading-relaxed">
                  Espacios corporativos, estudios profesionales y recepciones pensados para el ritmo
                  de trabajo actual. Cada proyecto se dibuja y se produce en máquina a partir de
                  placas con instalación en destino.
                </p>

                <div className="mt-7 p-5 bg-stone/70 border border-hairline text-sm text-ink-soft">
                  <strong className="text-navy font-semibold block mb-1">
                    Carta de presentación corporativa
                  </strong>
                  Podés enviarnos planos de arquitectura, renders o medidas preliminares directamente
                  desde la página de cotización para evaluar factibilidad y plazos.
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/cotizacion.html?tipo=empresarial"
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-white px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Pedir cotización empresarial
                  <ArrowRight className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                </a>
                <a
                  href={mailUrl}
                  className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Consulta por mail
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-ink-soft hover:text-navy transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-brass" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full border border-hairline bg-surface p-3.5 flex flex-col justify-between">
                <div className="aspect-4/3 w-full border border-hairline bg-canvas overflow-hidden">
                  <ArchitecturalArt variant="empresarial" />
                </div>
                <div className="pt-3 flex items-center justify-between text-xs text-muted">
                  <span>Proyectos a medida · Recepción, phone booth y coffee point</span>
                  <span className="font-mono text-navy">18 mm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-stone/50">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl text-navy">Tipologías corporativas</h2>
              <p className="mt-2 text-sm sm:text-base text-ink-soft">
                Equipamiento integral para estudios, oficinas administrativas y locales comerciales.
              </p>
            </div>
            <a
              href="/cotizacion.html?tipo=empresarial"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brass transition-colors shrink-0"
            >
              Adjuntar planos en Cotización
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_MODULES.map((item) => (
              <div
                key={item.code}
                className="bg-surface border border-hairline p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs pb-3 border-b border-hairline mb-4">
                    <span className="font-mono text-brass font-medium tabular-nums">
                      {item.code}
                    </span>
                    <span className="text-muted">{item.spec}</span>
                  </div>
                  <h3 className="font-serif text-xl text-navy mb-2">{item.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
};
