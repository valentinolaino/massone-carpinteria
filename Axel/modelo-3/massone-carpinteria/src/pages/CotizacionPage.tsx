import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Mail, MessageCircle, Trash2, Upload } from 'lucide-react';
import { Shell } from '../components/Shell';
import { buildMailtoUrl, buildWhatsAppUrl, MASSONE_CONTACT } from '../data/massone';

type ProjectType = 'Edificio / Constructora' | 'Empresarial / Oficina' | 'Placar o Modular' | 'Massone Home / Especial';

const PROJECT_TYPES: ProjectType[] = [
  'Edificio / Constructora',
  'Empresarial / Oficina',
  'Placar o Modular',
  'Massone Home / Especial',
];

export const CotizacionPage: React.FC = () => {
  const [tipo, setTipo] = useState<ProjectType>('Edificio / Constructora');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [archivos, setArchivos] = useState<File[]>([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedLinks, setSubmittedLinks] = useState<{
    waUrl: string;
    mailUrl: string;
    resumen: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tipoParam = params.get('tipo');
    const prodParam = params.get('producto');

    if (tipoParam === 'edificio') setTipo('Edificio / Constructora');
    else if (tipoParam === 'empresarial') setTipo('Empresarial / Oficina');
    else if (tipoParam === 'modular') setTipo('Placar o Modular');

    if (prodParam) {
      setTipo('Massone Home / Especial');
      setDescripcion(`Consulta sobre: ${prodParam}`.slice(0, 400));
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    if (list.length > 0) {
      setArchivos((prev) => [...prev, ...list]);
    }
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setArchivos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setErrorMsg('Ingresá un correo electrónico válido para poder responder tu presupuesto.');
      return;
    }
    if (telefono.trim().length < 6) {
      setErrorMsg('Ingresá un teléfono de contacto válido.');
      return;
    }

    const fileNames = archivos.map((f) => f.name).join(', ') || 'Ninguno';
    const messageBody = [
      'Hola Massone, quiero solicitar una cotización:',
      '',
      `Tipo de proyecto: ${tipo}`,
      `Nombre: ${nombre.trim()} ${apellido.trim()}`,
      `Empresa / Procedencia: ${empresa.trim()}`,
      `Email: ${email.trim()}`,
      `Teléfono: ${telefono.trim()}`,
      '',
      'Descripción del pedido:',
      descripcion.trim(),
      '',
      `Adjuntos declarados: ${fileNames}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(messageBody);
    const mailUrl = buildMailtoUrl(
      `Cotización ${tipo} - ${nombre.trim()} ${apellido.trim()}`,
      messageBody
    );

    setSubmittedLinks({
      waUrl,
      mailUrl,
      resumen: `${nombre.trim()} ${apellido.trim()} · ${tipo}`,
    });
  };

  return (
    <Shell activePage="cotizacion">
      <section className="border-b border-hairline bg-canvas py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs font-medium text-brass tracking-widest uppercase">
              06 · Solicitar cotización
            </span>
            <span className="h-px flex-1 bg-hairline" />
          </div>

          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.06]">
              Pedir presupuesto a medida
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed">
              Completá los datos del proyecto y adjuntá planos o renders si ya contás con ellos. Al
              confirmar, generamos el mensaje estructurado listo para enviar por WhatsApp o correo
              electrónico.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-stone/45">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Quote Form */}
            <div className="lg:col-span-8 bg-surface border border-hairline p-6 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Project Category Tabs */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2.5">
                    Tipo de proyecto
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PROJECT_TYPES.map((item) => {
                      const active = tipo === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTipo(item)}
                          className={`px-4 py-3 text-left text-sm font-medium border transition-colors ${
                            active
                              ? 'bg-navy text-white border-navy'
                              : 'bg-canvas text-ink border-hairline hover:border-navy'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="cot-nombre"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                    >
                      Nombre
                    </label>
                    <input
                      id="cot-nombre"
                      type="text"
                      required
                      autoComplete="given-name"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Alejo"
                      className="w-full border border-hairline bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cot-apellido"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                    >
                      Apellido
                    </label>
                    <input
                      id="cot-apellido"
                      type="text"
                      required
                      autoComplete="family-name"
                      value={apellido}
                      onChange={(e) => setApellido(e.target.value)}
                      placeholder="Massone"
                      className="w-full border border-hairline bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cot-empresa"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                  >
                    Empresa / Procedencia
                  </label>
                  <input
                    id="cot-empresa"
                    type="text"
                    required
                    autoComplete="organization"
                    value={empresa}
                    onChange={(e) => setEmpresa(e.target.value)}
                    placeholder="Constructora / Estudio / Particular"
                    className="w-full border border-hairline bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:border-navy"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="cot-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="cot-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="consulta@empresa.com"
                      className="w-full border border-hairline bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cot-tel"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                    >
                      Teléfono (para WhatsApp)
                    </label>
                    <input
                      id="cot-tel"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      placeholder="+54 9 3442 000000"
                      className="w-full border border-hairline bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="cot-desc"
                      className="text-xs font-semibold uppercase tracking-wider text-navy"
                    >
                      Descripción del pedido
                    </label>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {descripcion.length} / 400
                    </span>
                  </div>
                  <textarea
                    id="cot-desc"
                    required
                    rows={5}
                    maxLength={400}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value.slice(0, 400))}
                    placeholder="Contanos qué necesitás, medidas aproximadas del vano o módulo, ambiente, localidad y plazo estimado..."
                    className="w-full border border-hairline bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:border-navy resize-y"
                  />
                </div>

                {/* File Attachments */}
                <div>
                  <label
                    htmlFor="cot-adjuntos"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                  >
                    Adjuntar planos o renders (opcional)
                  </label>
                  <label
                    htmlFor="cot-adjuntos"
                    className="flex items-center justify-center gap-3 border border-dashed border-hairline bg-canvas hover:border-navy px-5 py-6 cursor-pointer transition-colors"
                  >
                    <Upload className="w-5 h-5 text-brass" aria-hidden="true" />
                    <span className="text-sm text-ink-soft">
                      Seleccionar archivos <span className="text-muted">(.pdf, .jpg, .png, .dwg)</span>
                    </span>
                    <input
                      id="cot-adjuntos"
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.dwg"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {archivos.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {archivos.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between gap-3 px-3.5 py-2 bg-canvas border border-hairline text-xs"
                        >
                          <span className="inline-flex items-center gap-2 text-ink truncate">
                            <FileText className="w-4 h-4 text-navy shrink-0" aria-hidden="true" />
                            <span className="truncate">{file.name}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`Quitar ${file.name}`}
                            className="text-muted hover:text-navy p-1"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 px-4 py-3">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={!nombre.trim() || !apellido.trim() || !empresa.trim() || !descripcion.trim()}
                    className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-deep disabled:opacity-45 disabled:pointer-events-none text-white px-7 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    Preparar envío de cotización
                  </button>
                  <a
                    href={buildWhatsAppUrl('Hola Massone, quiero enviar una cotización por WhatsApp.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Ir directo a WhatsApp
                  </a>
                </div>
              </form>

              {/* Verified Submission Output */}
              {submittedLinks && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 p-6 bg-canvas border border-brass/50 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-serif text-2xl text-navy">
                        Solicitud lista para enviar
                      </h2>
                      <p className="text-sm text-ink-soft mt-1">
                        Resumen preparado para <strong className="text-navy">{submittedLinks.resumen}</strong>. Elegí el canal de envío directo:
                      </p>
                      {archivos.length > 0 && (
                        <p className="text-xs text-muted mt-1.5">
                          Recordá adjuntar manualmente tus archivos ({archivos.map((f) => f.name).join(', ')}) en la conversación de WhatsApp o correo.
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submittedLinks.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-white px-5 py-3 text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-brass-bright" aria-hidden="true" />
                      Enviar por WhatsApp
                    </a>
                    <a
                      href={submittedLinks.mailUrl}
                      className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-3 text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Enviar por mail
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Right Information Column */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-surface border border-hairline p-6">
                <h2 className="font-serif text-2xl text-navy mb-3">
                  Qué incluir para agilizar tu presupuesto
                </h2>
                <ul className="space-y-3 text-sm text-ink-soft">
                  <li className="pb-3 border-b border-hairline">
                    <strong className="text-navy block">1. Medidas aproximadas</strong>
                    Ancho × alto × profundidad del vano o el módulo estándar elegido (60, 90, 120 o
                    180 cm).
                  </li>
                  <li className="pb-3 border-b border-hairline">
                    <strong className="text-navy block">2. Modalidad de entrega</strong>
                    Colocación definitiva en obra (edificios/empresas) o envío desarmado listo para
                    armar.
                  </li>
                  <li>
                    <strong className="text-navy block">3. Color y terminación</strong>
                    Blanco, Nogal, Roble, Wengué o Navy Massone, con manija vista, oculta o gola.
                  </li>
                </ul>
              </div>

              <div className="bg-navy text-white p-6 space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-brass-bright">
                  Canales directos
                </p>
                <div className="space-y-2 text-sm text-white/80">
                  <p>
                    <span className="text-white/55 block text-xs">WhatsApp</span>
                    {MASSONE_CONTACT.whatsappDisplay}
                  </p>
                  <p>
                    <span className="text-white/55 block text-xs">Correo</span>
                    {MASSONE_CONTACT.email}
                  </p>
                  <p>
                    <span className="text-white/55 block text-xs">Producción estimada</span>
                    ~15 días desde confirmación
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </Shell>
  );
};
