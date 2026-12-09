import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, MASSONE_CONTACT, NAV_ITEMS, PageId } from '../data/massone';

interface ShellProps {
  activePage: PageId;
  children: React.ReactNode;
}

export const Shell: React.FC<ShellProps> = ({ activePage, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const defaultWaUrl = buildWhatsAppUrl(
    'Hola Massone, quiero hacer una consulta desde el sitio. ¿Pueden atenderme?'
  );

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col lg:flex-row">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Saltar al contenido
      </a>

      {/* Desktop Left Sidebar Header */}
      <aside
        aria-label="Navegación principal"
        className="hidden lg:flex lg:flex-col lg:justify-between lg:fixed lg:inset-y-0 lg:left-0 lg:w-[272px] bg-surface border-r border-hairline z-40 px-7 py-8"
      >
        <div>
          {/* Brand Lockup */}
          <a
            href="/index.html"
            className="flex items-center gap-3.5 pb-7 border-b border-hairline group focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-4"
          >
            <div className="w-11 h-11 shrink-0 border border-hairline bg-white p-1 flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.02]">
              <img
                src={MASSONE_CONTACT.logoPath}
                alt="Massone Carpintería"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-serif text-[1.65rem] font-semibold tracking-tight text-navy leading-none whitespace-nowrap">
              Massone
            </span>
          </a>

          {/* Navigation Index */}
          <nav className="mt-7" aria-label="Secciones del sitio">
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activePage;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group flex items-baseline gap-3.5 px-3 py-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brass ${
                        isActive
                          ? 'bg-canvas text-navy font-semibold border border-hairline'
                          : 'text-ink-soft hover:text-navy hover:bg-canvas/60 border border-transparent'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive ? 'text-brass font-medium' : 'text-muted group-hover:text-brass'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className="text-sm tracking-tight whitespace-nowrap truncate">
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom Direct Contact Zone */}
        <div className="pt-6 border-t border-hairline space-y-4">
          <a
            href={defaultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-between gap-2 bg-navy hover:bg-navy-deep text-white px-4 py-3 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <MessageCircle className="w-4 h-4 text-brass-bright" aria-hidden="true" />
              WhatsApp directo
            </span>
            <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
          </a>

          <div className="space-y-1.5 text-xs text-muted">
            <a
              href={`mailto:${MASSONE_CONTACT.email}`}
              className="flex items-center gap-2 hover:text-navy transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 shrink-0 text-brass" aria-hidden="true" />
              <span className="truncate">{MASSONE_CONTACT.email}</span>
            </a>
            <a
              href={MASSONE_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block pl-5.5 hover:text-navy transition-colors"
            >
              {MASSONE_CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile Compact Sticky Header (< 1024px) */}
      <header className="lg:hidden sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur-md border-b border-hairline px-4 sm:px-6 flex items-center justify-between gap-4">
        <a href="/index.html" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 border border-hairline bg-white p-1 flex items-center justify-center">
            <img
              src={MASSONE_CONTACT.logoPath}
              alt="Massone Carpintería"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-serif text-xl font-semibold text-navy tracking-tight whitespace-nowrap">
            Massone
          </span>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          {activePage !== 'cotizacion' && (
            <a
              href="/cotizacion.html"
              className="px-3.5 py-2 bg-navy text-white text-xs font-semibold whitespace-nowrap hover:bg-navy-deep transition-colors"
            >
              Cotizar
            </a>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
            className="w-11 h-11 inline-flex items-center justify-center border border-hairline bg-canvas text-navy hover:border-navy transition-colors"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex justify-end bg-navy-deep/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-full max-w-xs bg-surface h-full border-l border-hairline flex flex-col justify-between p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-hairline">
                <span className="font-serif text-2xl font-semibold text-navy">Massone</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="w-11 h-11 inline-flex items-center justify-center border border-hairline text-ink hover:text-navy"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="mt-6" aria-label="Páginas del sitio">
                <ul className="space-y-2">
                  {NAV_ITEMS.map((item) => {
                    const isActive = item.id === activePage;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`block px-3.5 py-3 border transition-colors ${
                            isActive
                              ? 'bg-canvas border-hairline text-navy'
                              : 'bg-surface border-transparent hover:bg-canvas text-ink'
                          }`}
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs text-brass tabular-nums">{item.index}</span>
                            <span className="font-semibold text-sm">{item.label}</span>
                          </div>
                          <p className="text-xs text-muted mt-0.5 pl-7">{item.description}</p>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="pt-6 border-t border-hairline space-y-3">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-navy text-white px-4 py-3 text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                Consultar por WhatsApp
              </a>
              <a
                href={`mailto:${MASSONE_CONTACT.email}`}
                className="w-full inline-flex items-center justify-center gap-2 border border-hairline text-navy px-4 py-2.5 text-sm font-medium"
              >
                <Mail className="w-4 h-4 text-brass" aria-hidden="true" />
                {MASSONE_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 lg:pl-[272px] flex flex-col min-h-screen w-full">
        <main id="contenido-principal" className="flex-1 w-full">
          {children}
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="bg-navy-deep text-white/80 border-t border-navy">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 py-14">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-white p-1 flex items-center justify-center">
                    <img
                      src={MASSONE_CONTACT.logoPath}
                      alt="Logo Massone"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-serif text-xl font-semibold text-white">Massone</span>
                </div>
                <p className="text-sm text-white/65 leading-relaxed">
                  Carpintería mecánica semiindustrial. Muebles de placa a medida y modulares estándar con entrega en ~15 días.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-lg text-white mb-4">Páginas</h2>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li><a href="/index.html" className="hover:text-brass-bright transition-colors">Inicio</a></li>
                  <li><a href="/edificios.html" className="hover:text-brass-bright transition-colors">Edificios y constructoras</a></li>
                  <li><a href="/empresarial.html" className="hover:text-brass-bright transition-colors">Empresarial</a></li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-lg text-white mb-4">Líneas y pedidos</h2>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li><a href="/modulares.html" className="hover:text-brass-bright transition-colors">Modulares y placares</a></li>
                  <li><a href="/catalogo.html" className="hover:text-brass-bright transition-colors">Massone Home</a></li>
                  <li><a href="/cotizacion.html" className="hover:text-brass-bright transition-colors">Solicitar cotización</a></li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-lg text-white mb-4">Contacto directo</h2>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <a
                      href={defaultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brass-bright transition-colors"
                    >
                      WhatsApp · {MASSONE_CONTACT.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${MASSONE_CONTACT.email}`}
                      className="hover:text-brass-bright transition-colors"
                    >
                      {MASSONE_CONTACT.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={MASSONE_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brass-bright transition-colors"
                    >
                      Instagram · {MASSONE_CONTACT.instagramHandle}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/55">
              <p>
                Sitio en modo catálogo sin pasarela de pagos. Toda consulta se atiende por WhatsApp o correo electrónico.
              </p>
              <p className="text-white/75 font-medium shrink-0">Massone Carpintería</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
