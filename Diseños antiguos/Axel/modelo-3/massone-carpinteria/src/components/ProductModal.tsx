import React, { useEffect, useState } from 'react';
import { ArrowRight, Mail, MessageCircle, X } from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  COLOR_SWATCHES,
  FinishColor,
  ProductSpec,
} from '../data/massone';
import { ArchitecturalArt } from './ArchitecturalArt';

interface ProductModalProps {
  product: ProductSpec | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [medida, setMedida] = useState<string | number>('');
  const [config, setConfig] = useState<string>('');
  const [cajon, setCajon] = useState<string>('');
  const [manija, setManija] = useState<string>('');
  const [term, setTerm] = useState<string>('');
  const [color, setColor] = useState<FinishColor>('Roble');
  const [detalles, setDetalles] = useState<string>('');

  useEffect(() => {
    if (product) {
      setMedida(product.medida[0]);
      setConfig(product.config[0]);
      setCajon(product.cajon[0]);
      setManija(product.manija[0]);
      setTerm(product.term[0]);
      setColor(product.color[0]);
      setDetalles('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const wordCount = detalles.trim() ? detalles.trim().split(/\s+/).length : 0;

  const handleDetallesChange = (value: string) => {
    const words = value.trim() ? value.trim().split(/\s+/) : [];
    if (words.length <= 40) {
      setDetalles(value);
    } else {
      setDetalles(words.slice(0, 40).join(' '));
    }
  };

  const medidaTxt = typeof medida === 'number' ? `${medida} cm` : String(medida);
  const fullMessage = [
    product.baseMsg,
    '',
    `Medida: ${medidaTxt}`,
    `Configuración: ${config}`,
    `Cajón interno: ${cajon}`,
    `Manija: ${manija}`,
    `Terminación: ${term}`,
    `Color: ${color}`,
    detalles.trim() ? `Detalles del pedido: ${detalles.trim()}` : '',
    '',
    product.detalle,
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  const waHref = buildWhatsAppUrl(fullMessage);
  const mailHref = buildMailtoUrl(`Cotización - ${product.nombre}`, fullMessage);
  const quotePageHref = `/cotizacion.html?producto=${encodeURIComponent(
    `${product.nombre} (${medidaTxt}, ${config}, ${cajon}, manija ${manija}, terminación ${term}, color ${color})`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-deep/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="bg-surface border border-hairline w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-hairline flex items-start justify-between gap-4 bg-canvas">
          <div>
            <p className="text-xs font-medium text-muted mb-1">
              {product.categoryLabel} · Ficha técnica interactiva
            </p>
            <h3 id="modal-product-title" className="font-serif text-2xl sm:text-3xl text-navy leading-tight">
              {product.nombre}
            </h3>
            <p className="text-sm text-ink-soft mt-1">{product.sub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha de producto"
            className="w-11 h-11 shrink-0 inline-flex items-center justify-center border border-hairline bg-surface text-ink hover:text-navy hover:border-navy transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Split Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Preview Elevation */}
          <div className="lg:col-span-5 bg-stone/60 border-b lg:border-b-0 lg:border-r border-hairline p-6 flex flex-col justify-between">
            <div className="aspect-4/3 w-full border border-hairline bg-canvas overflow-hidden">
              <ArchitecturalArt
                variant={product.artVariant}
                color={color}
                term={term}
                config={config}
                manija={manija}
                medida={medida}
              />
            </div>

            <div className="mt-5 pt-4 border-t border-hairline space-y-2">
              <p className="text-xs text-ink-soft leading-relaxed">{product.detalle}</p>
              <p className="font-mono text-[11px] text-muted tabular-nums">
                Placa 183 × 260 cm · Espesor 18 mm · Entrega ~15 días
              </p>
              <p className="text-[11px] text-muted">
                Esquema técnico dinámico — reemplazar por fotografía real de {product.nombre} de @carpinteriamassone.
              </p>
            </div>
          </div>

          {/* Right Configurator Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            {/* Medida */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Medida</span>
                <span className="font-mono text-xs text-muted tabular-nums">{medidaTxt}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.medida.map((m) => {
                  const active = m === medida;
                  const label = typeof m === 'number' ? `${m} cm` : m;
                  return (
                    <button
                      key={String(m)}
                      type="button"
                      onClick={() => setMedida(m)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-navy text-white border-navy'
                          : 'bg-surface text-ink border-hairline hover:border-navy'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Configuración & Cajón */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink-soft mb-2">
                  Configuración
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.config.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setConfig(c)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                        config === c
                          ? 'bg-navy text-white border-navy'
                          : 'bg-surface text-ink border-hairline hover:border-navy'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink-soft mb-2">
                  Cajón interno
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.cajon.map((cj) => (
                    <button
                      key={cj}
                      type="button"
                      onClick={() => setCajon(cj)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                        cajon === cj
                          ? 'bg-navy text-white border-navy'
                          : 'bg-surface text-ink border-hairline hover:border-navy'
                      }`}
                    >
                      {cj}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Manija & Terminación */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink-soft mb-2">
                  Manija
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.manija.map((man) => (
                    <button
                      key={man}
                      type="button"
                      onClick={() => setManija(man)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                        manija === man
                          ? 'bg-navy text-white border-navy'
                          : 'bg-surface text-ink border-hairline hover:border-navy'
                      }`}
                    >
                      {man}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink-soft mb-2">
                  Terminación
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.term.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTerm(t)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                        term === t
                          ? 'bg-navy text-white border-navy'
                          : 'bg-surface text-ink border-hairline hover:border-navy'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Color Swatches */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Color</span>
                <span className="text-xs font-medium text-navy">{color}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.color.map((col) => {
                  const swatch = COLOR_SWATCHES[col];
                  const active = color === col;
                  return (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setColor(col)}
                      className={`inline-flex items-center gap-2 px-3 py-2 border text-xs font-medium transition-colors ${
                        active ? 'border-navy bg-canvas text-navy' : 'border-hairline bg-surface text-ink-soft hover:border-navy'
                      }`}
                    >
                      <span
                        className="w-4 h-4 border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{col}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {term === 'Curva' && (
              <p className="text-xs text-ink-soft bg-brass-tint border border-brass/30 px-3.5 py-2.5">
                Nota de producción: la terminación curva está en etapa de prueba y ciertos colores pueden no aplicar a curva.
              </p>
            )}

            {/* Notes */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="modal-detalles" className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                  Detalles del pedido
                </label>
                <span className="font-mono text-xs text-muted tabular-nums">{wordCount} / 40 palabras</span>
              </div>
              <textarea
                id="modal-detalles"
                rows={2}
                value={detalles}
                onChange={(e) => handleDetallesChange(e.target.value)}
                placeholder="Notas breves sobre medidas, acceso o entrega..."
                className="w-full border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-navy"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-2 border-t border-hairline flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-deep text-white px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                Consultar por WhatsApp
              </a>
              <a
                href={mailHref}
                className="inline-flex items-center justify-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Consulta por mail
              </a>
              <a
                href={quotePageHref}
                className="inline-flex items-center justify-center gap-2 border border-hairline text-ink-soft hover:border-navy hover:text-navy px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap"
              >
                Adjuntar plano en Cotización
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
