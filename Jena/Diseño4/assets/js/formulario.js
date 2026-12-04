/* Pedido de cotización (obra y empresas).
   Estados: vacío · error (resumen arriba + mensaje en cada campo, lo escrito se conserva)
            · enviando (botón ocupado) · enviado (comprobante) · falla (reintentar o pasar a WhatsApp).
   Para ver cada estado en el prototipo: ?estado=error | enviando | enviado | falla
   Origen preseleccionado: ?origen=edificios | empresarial */
(function () {
  "use strict";
  const { $, $$, esc } = M;
  const MAX_ARCHIVOS = 5, MAX_MB = 20; // [límite a confirmar con el hosting]
  const ACEPTA = ["PDF", "DWG", "DXF", "SKP", "JPG", "JPEG", "PNG", "WEBP"];
  const form = $("#cotizar"), resumen = $("#resumen-error"), falla = $("#falla");
  const desc = $("#c-desc"), cont = $("#c-desc-contador"), input = $("#c-adj"), lista = $("#lista-adj"), zona = $("#adjuntos");
  const boton = $("#enviar"), botonTexto = $("#enviar-texto");
  const params = new URLSearchParams(location.search);
  const PISTAS = {
    edificios: "Por ejemplo: edificio de 24 unidades en etapa de estructura. Cocinas y placares para todas las unidades, colocación en obra.",
    empresarial: "Por ejemplo: recepción de 4 metros y un coffee point para una oficina de 30 personas. Tenemos el render del estudio.",
    otro: "Por ejemplo: un vestidor de 3 metros para un departamento, con colocación.",
  };

  /* Origen */
  const origen = params.get("origen") in PISTAS ? params.get("origen") : "edificios";
  const radio = $(`[data-origen="${origen}"]`, form); radio.checked = true;
  desc.placeholder = PISTAS[origen];
  form.addEventListener("change", (e) => { if (e.target.name === "origen") desc.placeholder = PISTAS[e.target.dataset.origen]; });

  /* Contador de caracteres */
  const contar = () => {
    const n = desc.value.length, L = M.limiteCaracteres;
    cont.textContent = `${n} de ${L}`;
    cont.dataset.estado = n > L ? "pasado" : n > L - 100 ? "cerca" : "";
  };
  desc.addEventListener("input", contar); contar();

  /* Errores por campo */
  const marcar = (campo, msg) => {
    const err = $(`#${campo.id}-error`);
    if (msg) { campo.setAttribute("aria-invalid", "true"); err.textContent = msg; err.hidden = false; }
    else { campo.removeAttribute("aria-invalid"); err.hidden = true; err.textContent = ""; }
  };
  $$(".entrada, .area", form).forEach((c) => c.addEventListener("input", () => { if (c.getAttribute("aria-invalid") === "true" && c.value.trim()) marcar(c, ""); }));

  /* Adjuntos: vista previa, error por archivo y quitar */
  let archivos = [];
  const peso = (b) => (b > 1048576 ? (b / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
  const ext = (n) => (n.split(".").pop() || "").toUpperCase();
  const pintarArchivos = () => {
    lista.innerHTML = archivos.map((a, i) => `<li class="adj${a.error ? " adj--error" : ""}">
      <span class="adj__vista" aria-hidden="true">${a.url ? `<img src="${a.url}" alt="">` : esc(ext(a.file.name))}</span>
      <span class="adj__nombre">${esc(a.file.name)}<span class="adj__nota">${a.error ? esc(a.error) : peso(a.file.size)}</span></span>
      <button type="button" data-quitar="${i}" aria-label="Quitar ${esc(a.file.name)}">Quitar</button></li>`).join("");
    const err = $("#c-adj-error");
    if (!archivos.some((a) => a.error)) { err.hidden = true; }
  };
  const sumar = (files) => {
    for (const f of files) {
      let error = "";
      if (!ACEPTA.includes(ext(f.name))) error = `${ext(f.name) || "Este tipo de archivo"} no se puede adjuntar. Mandalo en PDF, DWG, DXF, SKP, JPG o PNG.`;
      else if (f.size > MAX_MB * 1048576) error = `Pesa ${peso(f.size)}: el máximo es ${MAX_MB} MB. Comprimilo o mandalo por mail.`;
      else if (archivos.filter((a) => !a.error).length >= MAX_ARCHIVOS) error = `Ya hay ${MAX_ARCHIVOS} archivos. Quitá uno para sumar este.`;
      const url = !error && /^image\//.test(f.type) ? URL.createObjectURL(f) : "";
      archivos.push({ file: f, error, url });
    }
    pintarArchivos();
  };
  input.addEventListener("change", () => { sumar(input.files); input.value = ""; });
  lista.addEventListener("click", (e) => {
    const b = e.target.closest("[data-quitar]"); if (!b) return;
    const [a] = archivos.splice(+b.dataset.quitar, 1); if (a.url) URL.revokeObjectURL(a.url);
    pintarArchivos();
    (lista.querySelector("button") || input).focus();
  });
  ["dragenter", "dragover"].forEach((t) => zona.addEventListener(t, (e) => { e.preventDefault(); zona.dataset.arrastre = "true"; }));
  ["dragleave", "drop"].forEach((t) => zona.addEventListener(t, (e) => { e.preventDefault(); zona.dataset.arrastre = "false"; if (t === "drop") sumar(e.dataTransfer.files); }));

  /* Validación al enviar */
  const validar = () => {
    const errores = [];
    const req = (id, msg) => { const c = $(id); if (!c.value.trim()) { marcar(c, msg); errores.push([c, msg]); } else marcar(c, ""); };
    req("#c-nombre", "Escribí tu nombre.");
    req("#c-apellido", "Escribí tu apellido.");
    req("#c-empresa", "Contanos la empresa o de dónde viene la consulta.");
    const mail = $("#c-mail"), v = mail.value.trim();
    const mMail = !v ? "Escribí un mail para responderte." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Ese mail no parece completo. Revisá que tenga @ y un dominio, por ejemplo nombre@empresa.com." : "";
    marcar(mail, mMail); if (mMail) errores.push([mail, mMail]);
    const mDesc = !desc.value.trim() ? "Contanos qué necesitás." : desc.value.length > M.limiteCaracteres ? `Son ${desc.value.length} caracteres. Acortalo a ${M.limiteCaracteres} y mandá el resto en un archivo adjunto.` : "";
    marcar(desc, mDesc); if (mDesc) errores.push([desc, mDesc]);
    if (archivos.some((a) => a.error)) {
      const m = "Hay un archivo que no se puede enviar. Quitalo para seguir.";
      const err = $("#c-adj-error"); err.hidden = false; err.textContent = m; errores.push([input, m]);
    }
    return errores;
  };
  const estado = (s) => { form.dataset.estado = s; };
  const mostrarErrores = (errores) => {
    estado("error");
    $("ul", resumen).innerHTML = errores.map(([c, m]) => `<li><a href="#${c.id}">${esc(m)}</a></li>`).join("");
    resumen.hidden = false; resumen.focus();
  };
  resumen.addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); $(a.getAttribute("href")).focus(); });

  const datos = () => Object.fromEntries(new FormData(form));
  const enviar = (forzarFalla) => {
    estado("enviando"); falla.hidden = true;
    boton.dataset.cargando = "true"; boton.setAttribute("aria-disabled", "true");
    const n = archivos.length;
    botonTexto.textContent = n ? `Enviando ${n === 1 ? "1 archivo" : n + " archivos"}…` : "Enviando…";
    if (params.get("estado") === "enviando") return; // muestra fija del estado
    setTimeout(() => {
      delete boton.dataset.cargando; boton.removeAttribute("aria-disabled");
      botonTexto.textContent = "Enviar pedido de cotización";
      if (forzarFalla) {
        estado("falla");
        const d = datos();
        $("#wa-falla").href = M.wa(`Hola, soy ${d.nombre} ${d.apellido} (${d.empresa}). Pedido de cotización para ${d.origen}:\n\n${d.descripcion}`);
        falla.hidden = false;
        return;
      }
      terminar();
    }, 1400);
  };
  const terminar = () => {
    estado("enviado");
    const d = datos();
    const hecho = document.createElement("div");
    hecho.className = "hecho"; hecho.tabIndex = -1; hecho.setAttribute("role", "status");
    hecho.innerHTML = `<h3>Recibimos tu pedido.</h3>
      <p>Te respondemos a <b>${esc(d.mail || "tu mail")}</b> con el presupuesto o con las preguntas que falten. <span class="marcador">[plazo de respuesta a confirmar]</span></p>
      <dl><dt>Para</dt><dd>${esc(d.origen)}</dd><dt>De</dt><dd>${esc(`${d.nombre} ${d.apellido}`.trim())}, ${esc(d.empresa)}</dd><dt>Archivos</dt><dd>${archivos.length ? archivos.map((a) => esc(a.file.name)).join(", ") : "Ninguno"}</dd></dl>
      <div class="cierre__acciones"><a class="btn btn--claro btn--chico" href="index.html">Volver a la portada</a></div>`;
    [...form.children].forEach((c) => { c.hidden = true; });
    form.appendChild(hecho); hecho.focus();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form.dataset.estado === "enviando") return;
    const errores = validar();
    if (errores.length) return mostrarErrores(errores);
    resumen.hidden = true;
    enviar(params.get("estado") === "falla");
  });
  $("#reintentar").addEventListener("click", () => enviar(false));

  /* Estados de muestra para revisar el diseño */
  const muestra = params.get("estado");
  if (muestra && muestra !== "vacio") {
    const llenar = () => { $("#c-nombre").value = "Lucía"; $("#c-apellido").value = "Gómez"; $("#c-empresa").value = "Constructora de ejemplo"; $("#c-mail").value = "lucia@ejemplo.com"; desc.value = PISTAS.edificios; contar(); };
    if (muestra === "error") { $("#c-nombre").value = "Lucía"; $("#c-mail").value = "lucia@"; mostrarErrores(validar()); }
    if (muestra === "enviando") { llenar(); enviar(false); }
    if (muestra === "enviado") { llenar(); terminar(); }
    if (muestra === "falla") { llenar(); enviar(true); }
  }
})();
