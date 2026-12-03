import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MASSONE_CONTACT, buildWhatsAppUrl } from '../data/massoneData';

export type PageKey = 'inicio' | 'edificios' | 'empresarial' | 'modulares' | 'home' | 'cotizacion';

interface SiteLayoutProps {
  activePage: PageKey;
  children: React.ReactNode;
}

const NAV_ITEMS: { key: PageKey; label: string; href: string }[] = [
  { key: 'inicio', label: 'Inicio', href: 'index.html' },
  { key: 'edificios', label: 'Edificios', href: 'edificios.html' },
  { key: 'empresarial', label: 'Empresarial', href: 'empresarial.html' },
  { key: 'modulares', label: 'Modulares', href: 'modulares.html' },
  { key: 'home', label: 'Massone Home', href: 'home.html' },
];

export function SiteLayout({ activePage, children }: SiteLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#1A1A1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#C9A227] focus:text-[#0E1B36] focus:px-4 focus:py-2 focus:font-semibold"
      >
        Saltar al contenido
      </a>

      {/* Top Bar: 3-Zone Contract (Brand | 5 Nav Links | 1 Primary CTA) */}
      <header className="sticky top-0 z-40 bg-[#FAF7F0]/92 backdrop-blur-md border-b border-[#D8D2C2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="index.html"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
            aria-label="Massone Inicio"
          >
            <span className="w-9 h-9 bg-[#FFFFFF] border border-[#D8D2C2] rounded flex items-center justify-center overflow-hidden shrink-0">
              {!logoError ? (
                <img
                  src={MASSONE_CONTACT.logoUrl}
                  alt="Logo Carpintería Massone"
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain p-0.5"
                />
              ) : (
                <svg viewBox="0 0 100 100" className="w-7 h-7" aria-hidden="true">
                  <path
                    d="M22 20 L22 80 M38 20 L38 80 M50 80 L50 20 M62 20 L62 80 M78 20 L78 80"
                    stroke="#16294E"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 56 Q50 56 88 56"
                    stroke="#C9A227"
                    strokeWidth="6"
                    fill="none"
                  />
                </svg>
              )}
            </span>
            <span className="font-display text-xl font-semibold text-[#16294E] tracking-tight">
              Massone
            </span>
          </a>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] ${
                    isActive
                      ? 'text-[#16294E] font-semibold'
                      : 'text-[#4A4A4A] hover:text-[#16294E]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 transition-transform duration-200 origin-left ${
                      isActive ? 'bg-[#C9A227] scale-x-100' : 'bg-[#C9A227] scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="cotizacion.html"
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] ${
                activePage === 'cotizacion'
                  ? 'bg-[#C9A227] text-[#0E1B36]'
                  : 'bg-[#16294E] text-white hover:bg-[#0E1B36]'
              }`}
            >
              Pedir cotización
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded border border-[#D8D2C2] bg-white text-[#16294E] hover:border-[#16294E] transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#D8D2C2] bg-[#FAF7F0] px-5 py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#16294E] text-white'
                      : 'text-[#1A1A1A] hover:bg-[#F2EEE3]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 border-t border-[#D8D2C2] flex flex-col gap-2">
              <a
                href="cotizacion.html"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center px-4 py-3 rounded bg-[#C9A227] text-[#0E1B36] text-sm font-bold"
              >
                Pedir cotización
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0E1B36] text-[#D8DEE8] border-t border-[#16294E]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-4">Massone</h4>
              <ul className="space-y-2 text-sm text-[#B8C2D4]">
                <li>Carpintería mecánica semiindustrial</li>
                <li>Muebles de placa 183 × 260 cm · 18 mm</li>
                <li>Entrega aproximada en ~15 días</li>
                <li>Sin pagos ni carrito en el sitio</li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-4">Contacto directo</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      'Hola Massone, quiero hacer una consulta desde el sitio. ¿Pueden atenderme?'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors"
                  >
                    WhatsApp · {MASSONE_CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${MASSONE_CONTACT.email}`}
                    className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors"
                  >
                    {MASSONE_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={MASSONE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors"
                  >
                    Instagram · {MASSONE_CONTACT.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-4">Páginas del sitio</h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <li>
                  <a href="index.html" className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="edificios.html" className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors">
                    Edificios
                  </a>
                </li>
                <li>
                  <a href="empresarial.html" className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors">
                    Empresarial
                  </a>
                </li>
                <li>
                  <a href="modulares.html" className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors">
                    Modulares y placares
                  </a>
                </li>
                <li>
                  <a href="home.html" className="text-[#E6EDF8] hover:text-[#C9A227] transition-colors">
                    Massone Home
                  </a>
                </li>
                <li>
                  <a href="cotizacion.html" className="text-[#C9A227] font-semibold hover:underline">
                    Pedir cotización
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p className="pt-8 text-xs text-[#9AA6BA] text-center max-w-3xl mx-auto leading-relaxed">
            Sitio en modo catálogo. Toda consulta o pedido se deriva directamente por WhatsApp o correo
            electrónico. No procesamos pagos en línea ni almacenamos datos personales en el sitio.{' '}
            <strong className="text-white font-semibold">Carpintería Massone</strong>.
          </p>
        </div>
      </footer>
    </div>
  );
}
