import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Paperclip, X } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import {
  MASSONE_CONTACT,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/massoneData';

type ProjectType = 'edificio' | 'empresarial' | 'mayorista' | 'hogar';

const PROJECT_OPTIONS: { value: ProjectType; label: string }[] = [
  { value: 'edificio', label: 'Edificio / Constructora' },
  { value: 'empresarial', label: 'Empresarial / Oficina' },
  { value: 'mayorista', label: 'Modulares y placares / Mayorista' },
  { value: 'hogar', label: 'Massone Home / Pedido a medida' },
];

interface SubmittedPayload {
  tipoLabel: string;
  nombre: string;
  apellido: string;
  empresa: string;
  email: string;
  telefono: string;
  descripcion: string;
  adjuntos: string[];
}

export function CotizacionPage() {
  const [tipo, setTipo] = useState<ProjectType>('empresarial');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramTipo = params.get('tipo');
    if (
      paramTipo === 'edificio' ||
      paramTipo === 'empresarial' ||
      paramTipo === 'mayorista' ||
      paramTipo === 'hogar'
    ) {
      setTipo(paramTipo);
    }
  }, []);

  const handleDescriptionChange = (value: string) => {
    setDescripcion(value.slice(0, 400));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []).map((f) => f.name);
    setFiles(selected);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tipoLabel =
      PROJECT_OPTIONS.find((opt) => opt.value === tipo)?.label ?? 'Proyecto general';
    setSubmitted({
      tipoLabel,
      nombre: nombre.trim(),
      apellido: apellido.trim(),
      empresa: empresa.trim(),
      email: email.trim(),
      telefono: telefono.trim(),
      descripcion: descripcion.trim(),
      adjuntos: files,
    });
  };

  const resetQuote = () => {
    setSubmitted(null);
    setNombre('');
    setApellido('');
    setEmpresa('');
    setEmail('');
    setTelefono('');
    setDescripcion('');
    setFiles([]);
  };

  const buildPayloadMessages = (data: SubmittedPayload) => {
    const adjText = data.adjuntos.length > 0 ? data.adjuntos.join(', ') : 'Ninguno';
    const waText = [
      'Hola Massone, quiero solicitar una cotización:',
      '',
      `Línea: ${data.tipoLabel}`,
      `Nombre: ${data.nombre} ${data.apellido}`,
      `Empresa / Procedencia: ${data.empresa}`,
      `Email: ${data.email}`,
      `Teléfono: ${data.telefono}`,
      '',
      'Descripción:',
      data.descripcion,
      '',
      `Planos / Renders adjuntos: ${adjText}`,
    ].join('\n');

    const mailSubject = `Cotización (${data.tipoLabel}) - ${data.nombre} ${data.apellido}`;
    const mailBody = [
      'Hola Massone,',
      'Quisiera recibir una cotización con los siguientes datos:',
      '',
      `Línea de proyecto: ${data.tipoLabel}`,
      `Nombre: ${data.nombre} ${data.apellido}`,
      `Empresa / Procedencia: ${data.empresa}`,
      `Email: ${data.email}`,
      `Teléfono: ${data.telefono}`,
      '',
      'Descripción del pedido:',
      data.descripcion,
      '',
      `Planos / Renders adjuntos: ${adjText}`,
    ].join('\n');

    return {
      waHref: buildWhatsAppUrl(waText),
      mailHref: buildMailtoUrl(mailSubject, mailBody),
    };
  };

  return (
    <SiteLayout activePage="cotizacion">
      <section className="border-b border-[#D8D2C2] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B89322] mb-4">
              Presupuestos sin compromiso
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#16294E] mb-5">
              Solicitar cotización
            </h1>
            <p className="text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
              Completá los datos de tu obra, empresa o pedido modular. Generamos el detalle listo
              para enviar directamente por WhatsApp o correo electrónico al taller.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F2EEE3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Context & Direct Channels */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#D8D2C2] rounded-md p-6">
              <h2 className="font-display text-2xl text-[#16294E] mb-3">
                ¿Qué conviene incluir?
              </h2>
              <ul className="space-y-2.5 text-sm text-[#4A4A4A] leading-relaxed">
                <li>
                  <strong className="text-[#16294E]">Medidas aproximadas:</strong> ancho × alto ×
                  profundidad o cantidad de vanos.
                </li>
                <li>
                  <strong className="text-[#16294E]">Tipo de entrega:</strong> colocación en obra
                  (edificios/empresas) o envío desarmado.
                </li>
                <li>
                  <strong className="text-[#16294E]">Plazo estimado:</strong> fecha objetivo de
                  recepción o avance de obra.
                </li>
              </ul>
            </div>

            <div className="bg-[#16294E] text-white rounded-md p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227] mb-2">
                Atención directa
              </p>
              <h3 className="font-display text-xl text-white mb-3">
                ¿Preferís escribir directo?
              </h3>
              <p className="text-sm text-[#D8DEE8] leading-relaxed mb-5">
                Si ya tenés planos en PDF o fotos del espacio, podés iniciar la conversación ahora
                mismo.
              </p>
              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Massone, quiero enviar una cotización por WhatsApp. ¿Cuál es el procedimiento?'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-[#C9A227] text-[#0E1B36] text-sm font-bold hover:bg-[#D9B43B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp · {MASSONE_CONTACT.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${MASSONE_CONTACT.email}?subject=Consulta%20de%20cotizaci%C3%B3n`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {MASSONE_CONTACT.email}
                </a>
              </div>
            </div>
          </aside>

          {/* Right Form Card */}
          <div className="lg:col-span-8 bg-white border border-[#D8D2C2] rounded-md p-6 sm:p-10">
            {submitted ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-4 pb-6 border-b border-[#D8D2C2]">
                  <CheckCircle2 className="w-7 h-7 text-[#16294E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B89322] mb-1">
                      Resumen preparado
                    </p>
                    <h2 className="font-display text-3xl text-[#16294E]">
                      Tu solicitud está lista para enviar
                    </h2>
                    <p className="text-sm text-[#4A4A4A] mt-1">
                      Elegí el canal de envío para abrir el mensaje pre-completado con tus datos.
                    </p>
                  </div>
                </div>

                <div className="bg-[#FAF7F0] border border-[#D8D2C2] rounded p-5 text-sm space-y-2 text-[#1A1A1A]">
                  <p>
                    <strong className="text-[#16294E]">Línea:</strong> {submitted.tipoLabel}
                  </p>
                  <p>
                    <strong className="text-[#16294E]">Contacto:</strong> {submitted.nombre}{' '}
                    {submitted.apellido} · {submitted.empresa}
                  </p>
                  <p className="tabular-nums">
                    <strong className="text-[#16294E]">Vías:</strong> {submitted.email} ·{' '}
                    {submitted.telefono}
                  </p>
                  <p>
                    <strong className="text-[#16294E]">Descripción:</strong> {submitted.descripcion}
                  </p>
                  {submitted.adjuntos.length > 0 && (
                    <p>
                      <strong className="text-[#16294E]">Planos adjuntos:</strong>{' '}
                      {submitted.adjuntos.join(', ')} (recordá adjuntarlos también en el mensaje).
                    </p>
                  )}
                </div>

                {(() => {
                  const { waHref, mailHref } = buildPayloadMessages(submitted);
                  return (
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#16294E] text-white text-sm font-semibold hover:bg-[#0E1B36] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Enviar por WhatsApp
                      </a>
                      <a
                        href={mailHref}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-[#16294E] bg-white text-[#16294E] text-sm font-semibold hover:bg-[#F2EEE3] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        Enviar por mail
                      </a>
                      <button
                        type="button"
                        onClick={resetQuote}
                        className="px-4 py-3 text-sm font-medium text-[#4A4A4A] hover:text-[#16294E] underline"
                      >
                        Armar otra consulta
                      </button>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="tipo-proyecto"
                    className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E] mb-2"
                  >
                    Tipo de proyecto
                  </label>
                  <select
                    id="tipo-proyecto"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value as ProjectType)}
                    className="w-full rounded border border-[#D8D2C2] bg-white px-4 py-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#16294E]"
                  >
                    {PROJECT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E] mb-2"
                    >
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      required
                      autoComplete="given-name"
                      placeholder="Alejo"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      className="w-full rounded border border-[#D8D2C2] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#16294E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apellido"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E] mb-2"
                    >
                      Apellido
                    </label>
                    <input
                      type="text"
                      id="apellido"
                      required
                      autoComplete="family-name"
                      placeholder="Massone"
                      value={apellido}
                      onChange={(e) => setApellido(e.target.value)}
                      className="w-full rounded border border-[#D8D2C2] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#16294E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="empresa"
                    className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E] mb-2"
                  >
                    Empresa / Procedencia
                  </label>
                  <input
                    type="text"
                    id="empresa"
                    required
                    autoComplete="organization"
                    placeholder="Constructora / Oficina / Particular"
                    value={empresa}
                    onChange={(e) => setEmpresa(e.target.value)}
                    className="w-full rounded border border-[#D8D2C2] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#16294E]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E] mb-2"
                    >
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      autoComplete="email"
                      placeholder="consulta@empresa.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded border border-[#D8D2C2] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#16294E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="telefono"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E] mb-2"
                    >
                      Teléfono (WhatsApp)
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="+54 9 3442 000000"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className="w-full rounded border border-[#D8D2C2] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#16294E]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="descripcion"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E]"
                    >
                      Descripción del pedido
                    </label>
                    <span className="text-xs text-[#6E6E6E] tabular-nums">
                      {descripcion.length} / 400
                    </span>
                  </div>
                  <textarea
                    id="descripcion"
                    required
                    rows={4}
                    placeholder="Contanos qué necesitás, medidas aproximadas, ambiente o plazo estimado..."
                    value={descripcion}
                    onChange={(e) => handleDescriptionChange(e.target.value)}
                    className="w-full rounded border border-[#D8D2C2] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#16294E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adjuntos"
                    className="block text-xs font-bold uppercase tracking-[0.14em] text-[#16294E] mb-2"
                  >
                    Adjuntar planos o renders (opcional)
                  </label>
                  <label
                    htmlFor="adjuntos"
                    className="flex items-center justify-between gap-3 rounded border border-dashed border-[#D8D2C2] bg-[#FAF7F0] px-4 py-3 text-sm text-[#4A4A4A] cursor-pointer hover:border-[#16294E] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Paperclip className="w-4 h-4 text-[#16294E]" />
                      {files.length > 0
                        ? `${files.length} archivo(s): ${files.join(', ')}`
                        : 'Seleccionar archivos (.pdf, .jpg, .png, .dwg)'}
                    </span>
                    {files.length > 0 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setFiles([]);
                        }}
                        aria-label="Quitar archivos"
                        className="text-[#6E6E6E] hover:text-[#16294E]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </label>
                  <input
                    type="file"
                    id="adjuntos"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.dwg"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-[#C9A227] text-[#0E1B36] text-sm font-bold hover:bg-[#D9B43B] transition-colors"
                  >
                    Preparar cotización
                  </button>
                  <span className="text-xs text-[#6E6E6E]">
                    Sin pagos en el sitio · Respuesta directa del taller
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
