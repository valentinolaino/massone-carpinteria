import React, { useEffect, useState } from 'react';
import { Check, Mail, MessageCircle, X } from 'lucide-react';
import {
  COLOR_SWATCHES,
  ProductSpec,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/massoneData';

interface FichaModalProps {
  product: ProductSpec | null;
  onClose: () => void;
}

export function FichaModal({ product, onClose }: FichaModalProps) {
  const [medida, setMedida] = useState<string>('');
  const [config, setConfig] = useState<string>('');
  const [cajon, setCajon] = useState<string>('');
  const [manija, setManija] = useState<string>('');
  const [term, setTerm] = useState<string>('');
  const [color, setColor] = useState<string>('');
  const [detalles, setDetalles] = useState<string>('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!product) return;
    setMedida(typeof product.medida[0] === 'number' ? `${product.medida[0]} cm` : String(product.medida[0]));
    setConfig(product.config[0]);
    setCajon(product.cajon[0]);
    setManija(product.manija[0]);
    setTerm(product.term[0]);
    setColor(product.color[0]);
    setDetalles('');
    setImgFailed(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const wordList = detalles.trim() ? detalles.trim().split(/\s+/) : [];
  const wordCount = wordList.length;

  const handleDetallesChange = (value: string) => {
    const words = value.trim() ? value.trim().split(/\s+/) : [];
    if (words.length <= 40) {
      setDetalles(value);
    } else {
      setDetalles(words.slice(0, 40).join(' '));
    }
  };

  const selectedSwatch = COLOR_SWATCHES[color];
  const curvaIncompatible = term === 'Curva' && selectedSwatch && !selectedSwatch.curvaDisponible;

  const summaryLines = [
    `Medida: ${medida}`,
    `Configuración: ${config}`,
    `Cajón interno: ${cajon}`,
    `Manija: ${manija}`,
    `Terminación: ${term}`,
    `Color: ${color}`,
    ...(detalles.trim() ? ['', `Detalles del pedido: ${detalles.trim()}`] : []),
    '',
    product.detalle,
  ].join('\n');

  const waHref = buildWhatsAppUrl(`${product.baseMsg}\n\n${summaryLines}`);
  const mailHref = buildMailtoUrl(
    `Cotización - ${product.nombre}`,
    `Hola Massone,\nquisiera cotizar: ${product.nombre}.\n\n${summaryLines}`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0E1B36]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ficha-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#D8D2C2] rounded-md w-full max-w-5xl max-h-[92vh] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-[44%_56%]">
        {/* Left Media & Technical Kit Column */}
        <div className="bg-[#F2EEE3] border-b lg:border-b-0 lg:border-r border-[#D8D2C2] flex flex-col justify-between">
          <div className="relative h-56 sm:h-72 lg:flex-1 overflow-hidden bg-[#E7E0D0]">
            {!imgFailed ? (
              <img
                src={product.image}
                alt={product.nombre}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F2EEE3] text-[#16294E]">
                <span className="font-display text-xl font-semibold">{product.nombre}</span>
                <span className="text-xs text-[#6E6E6E] mt-1">{product.sub}</span>
              </div>
            )}
          </div>

          <div className="p-5 bg-[#FAF7F0] border-t border-[#D8D2C2]">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B89322] mb-1">
              Ficha técnica de fabricación
            </p>
            <p className="text-xs text-[#4A4A4A] leading-relaxed tabular-nums">
              {product.kitNote ??
                'Placa 183 × 260 cm · Espesor 18 mm · Armado con destornillador · Entrega ~15 días'}
            </p>
          </div>
        </div>

        {/* Right Configurator Column */}
        <div className="flex flex-col max-h-[60vh] lg:max-h-[92vh]">
          {/* Sticky Header */}
          <div className="px-6 py-5 border-b border-[#D8D2C2] flex items-start justify-between gap-4 bg-white sticky top-0 z-10">
            <div>
              {product.catLabel && (
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B89322] mb-1">
                  {product.catLabel}
                </p>
              )}
              <h3 id="ficha-modal-title" className="font-display text-2xl text-[#16294E] leading-tight">
                {product.nombre}
              </h3>
              <p className="text-sm text-[#4A4A4A] mt-0.5">{product.sub}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha técnica"
              className="w-10 h-10 rounded border border-[#D8D2C2] flex items-center justify-center text-[#4A4A4A] hover:text-[#16294E] hover:border-[#16294E] transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Variants */}
          <div className="px-6 py-5 overflow-y-auto space-y-5 flex-1">
            <OptionGroup
              label="Medida"
              options={product.medida.map((m) => (typeof m === 'number' ? `${m} cm` : m))}
              selected={medida}
              onSelect={setMedida}
            />
            <OptionGroup
              label="Configuración"
              options={product.config}
              selected={config}
              onSelect={setConfig}
            />
            <OptionGroup
              label="Cajón interno"
              options={product.cajon}
              selected={cajon}
              onSelect={setCajon}
            />
            <OptionGroup
              label="Manija"
              options={product.manija}
              selected={manija}
              onSelect={setManija}
            />
            <OptionGroup
              label="Terminación"
              options={product.term}
              selected={term}
              onSelect={setTerm}
            />

            {/* Color Swatches */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#16294E]">
                  Color
                </span>
                <span className="text-xs font-medium text-[#4A4A4A]">{color}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.color.map((c) => {
                  const swatch = COLOR_SWATCHES[c] ?? {
                    name: c,
                    hex: '#999999',
                    lightText: true,
                    curvaDisponible: true,
                  };
                  const isActive = color === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      aria-label={`Color ${c}`}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded border text-xs font-medium transition-all ${
                        isActive
                          ? 'border-[#16294E] bg-[#FAF7F0] text-[#16294E] ring-1 ring-[#16294E]'
                          : 'border-[#D8D2C2] bg-white text-[#4A4A4A] hover:border-[#16294E]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-sm border border-black/15 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      >
                        {isActive && (
                          <Check
                            className={`w-3 h-3 ${swatch.lightText ? 'text-white' : 'text-[#16294E]'}`}
                          />
                        )}
                      </span>
                      <span>{c}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order Notes */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="ficha-detalles"
                  className="text-xs font-bold uppercase tracking-[0.14em] text-[#16294E]"
                >
                  Detalles del pedido
                </label>
                <span className="text-xs text-[#6E6E6E] tabular-nums">{wordCount} / 40 palabras</span>
              </div>
              <textarea
                id="ficha-detalles"
                rows={2}
                value={detalles}
                onChange={(e) => handleDetallesChange(e.target.value)}
                placeholder="Medidas del ambiente, preferencias o consultas puntuales..."
                className="w-full rounded border border-[#D8D2C2] bg-[#FAF7F0]/50 px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#16294E]"
              />
            </div>

            {/* Curve Compatibility Notice */}
            <div
              className={`rounded border px-4 py-3 text-xs leading-relaxed ${
                curvaIncompatible
                  ? 'border-[#C9A227] bg-[#F3E9CD]/60 text-[#0E1B36] font-medium'
                  : 'border-[#D8D2C2] bg-[#FAF7F0] text-[#4A4A4A]'
              }`}
            >
              {curvaIncompatible
                ? `Nota: La combinación de color ${color} con terminación Curva está en revisión; te confirmaremos disponibilidad o alternativa en Recta al consultar.`
                : 'Algunas combinaciones de color no están disponibles con terminación curva (en desarrollo); se confirma disponibilidad exacta al consultar.'}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-[#D8D2C2] bg-[#FAF7F0] flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-[#16294E] text-white text-sm font-semibold hover:bg-[#0E1B36] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Consultar por WhatsApp
            </a>
            <a
              href={mailHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-[#16294E] bg-white text-[#16294E] text-sm font-semibold hover:bg-[#F2EEE3] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Consulta por mail
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface OptionGroupProps {
  label: string;
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}

function OptionGroup({ label, options, selected, onSelect }: OptionGroupProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#16294E]">{label}</span>
        <span className="text-xs text-[#6E6E6E] tabular-nums">
          {Math.max(1, options.indexOf(selected) + 1)} de {options.length}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = opt === selected;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onSelect(opt)}
              aria-pressed={active}
              className={`px-3.5 py-2 rounded border text-xs font-semibold tabular-nums transition-colors ${
                active
                  ? 'bg-[#16294E] border-[#16294E] text-white'
                  : 'bg-white border-[#D8D2C2] text-[#1A1A1A] hover:border-[#16294E]'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
