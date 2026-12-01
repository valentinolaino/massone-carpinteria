/* Formulario de cotización: compartido por Obra nueva (Edificios) y Empresarial.
   Astro: <FormularioCotizacion origen="edificios" client:visible />
   Estados: vacío · error (resumen arriba + mensaje en cada campo, se conserva lo escrito)
            · enviando (botón ocupado, nada se borra) · enviado (el cajón se cierra y queda el comprobante)
            · error de envío (sin conexión): se puede reintentar o pasar a WhatsApp.
   Para ver cada estado en el prototipo: ?estado=error | enviando | enviado | falla */
(function () {
  const MAX_ARCHIVOS = 5;
  const MAX_MB = 20; // [límite a confirmar con el hosting]
  const ACEPTA = ".pdf,.dwg,.dxf,.skp,.jpg,.jpeg,.png,.webp";

  const ORIGENES = {
    edificios: { nombre: "Obra nueva", pista: "Por ejemplo: edificio de 24 unidades en etapa de estructura. Cocinas y placares para todas las unidades, colocación en obra. Entrega estimada en marzo…" },
    empresarial: { nombre: "Empresarial", pista: "Por ejemplo: recepción de 4 metros y un coffee point para una oficina de 30 personas. Tenemos el render del estudio…" },
    general: { nombre: "Cotización", pista: "Por ejemplo: un vestidor de 3 metros para un departamento, con colocación…" },
  };

  const pesoTexto = (b) => (b > 1048576 ? (b / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
  const ext = (n) => (n.split(".").pop() || "").toUpperCase();

  function html(origen) {
    const o = ORIGENES[origen] || ORIGENES.general;
    return `
    <div class="cotiza" data-cotiza data-origen="${origen}">
      <div class="cotiza__frente">
        <span class="gola gola--h" aria-hidden="true"></span>
        <div class="cotiza__cabeza">
          <h2 class="titulo-bloque" id="cotiza-titulo-${origen}">Pedir cotización</h2>
          <p class="nota">Respondemos por mail con el presupuesto o con las preguntas que falten. <span class="dato">[plazo de respuesta a confirmar]</span></p>
        </div>
      </div>
      <div class="cotiza__caja">
        <form class="cotiza__form" novalidate aria-labelledby="cotiza-titulo-${origen}" data-estado="vacio">
          <div class="cotiza__resumen-error" role="alert" tabindex="-1" hidden>
            <h3>${M.ico.alerta}Revisá estos campos</h3>
            <ul></ul>
          </div>
          <input type="hidden" name="origen" value="${o.nombre}">
          <div class="cotiza__grilla">
            <div class="campo">
              <label for="c-nombre-${origen}">Nombre</label>
              <input id="c-nombre-${origen}" name="nombre" autocomplete="given-name" required aria-describedby="c-nombre-${origen}-error">
              <p class="campo__error" id="c-nombre-${origen}-error" hidden></p>
            </div>
            <div class="campo">
              <label for="c-apellido-${origen}">Apellido</label>
              <input id="c-apellido-${origen}" name="apellido" autocomplete="family-name" required aria-describedby="c-apellido-${origen}-error">
              <p class="campo__error" id="c-apellido-${origen}-error" hidden></p>
            </div>
            <div class="campo campo--ancho">
              <label for="c-empresa-${origen}">Empresa, o de dónde viene la consulta</label>
              <input id="c-empresa-${origen}" name="empresa" autocomplete="organization" required aria-describedby="c-empresa-${origen}-ayuda c-empresa-${origen}-error">
              <p class="campo__ayuda" id="c-empresa-${origen}-ayuda">La constructora, el estudio o la empresa. Si es particular, contanos cómo nos conociste.</p>
              <p class="campo__error" id="c-empresa-${origen}-error" hidden></p>
            </div>
            <div class="campo">
              <label for="c-mail-${origen}">Mail</label>
              <input id="c-mail-${origen}" name="mail" type="email" autocomplete="email" inputmode="email" spellcheck="false" required aria-describedby="c-mail-${origen}-error">
              <p class="campo__error" id="c-mail-${origen}-error" hidden></p>
            </div>
            <div class="campo">
              <label for="c-tel-${origen}">Teléfono <span class="campo__opcional">(opcional)</span></label>
              <input id="c-tel-${origen}" name="telefono" type="tel" autocomplete="tel" inputmode="tel">
            </div>
            <div class="campo campo--ancho">
              <label for="c-desc-${origen}">Qué necesitás</label>
              <textarea id="c-desc-${origen}" name="descripcion" rows="6" maxlength="${M.limiteCaracteres + 200}" required
                aria-describedby="c-desc-${origen}-ayuda c-desc-${origen}-error" placeholder="${M.esc(o.pista)}"></textarea>
              <div class="campo__pie">
                <p class="campo__ayuda" id="c-desc-${origen}-ayuda">Con tus palabras: qué muebles, cuántas unidades, dónde y para cuándo.</p>
                <p class="contador" data-contador aria-live="polite">0 de ${M.limiteCaracteres}</p>
              </div>
              <p class="campo__error" id="c-desc-${origen}-error" hidden></p>
            </div>
            <div class="campo campo--ancho">
              <span class="campo__etiqueta" id="c-adj-${origen}-etq">Planos o renders <span class="campo__opcional">(opcional)</span></span>
              <label class="adjuntos" data-adjuntos>
                <input type="file" class="adjuntos__input" name="adjuntos" multiple accept="${ACEPTA}" aria-describedby="c-adj-${origen}-ayuda c-adj-${origen}-error" aria-labelledby="c-adj-${origen}-etq c-adj-${origen}-boton">
                <span class="adjuntos__bandeja" aria-hidden="true">${M.ico.plano}</span>
                <span class="adjuntos__texto">
                  <span class="boton boton--canto adjuntos__boton" id="c-adj-${origen}-boton">${M.ico.subir}Enviar planos</span>
                  <span class="nota">o arrastralos acá</span>
                </span>
              </label>
              <p class="campo__ayuda" id="c-adj-${origen}-ayuda">PDF, DWG, DXF, SKP, JPG o PNG. Hasta ${MAX_ARCHIVOS} archivos de ${MAX_MB} MB cada uno. <span class="dato">[límite a confirmar]</span></p>
              <ul class="adjuntos__lista" role="list" data-lista aria-live="polite"></ul>
              <p class="campo__error" id="c-adj-${origen}-error" hidden></p>
            </div>
          </div>
          <div class="cotiza__envio">
            <button type="submit" class="boton boton--azul cotiza__enviar">
              <span class="cotiza__enviar-texto">Enviar pedido de cotización</span>
            </button>
            <p class="nota">Va al mail de Massone con los archivos adjuntos. El sitio no cobra ni guarda tus datos. <span class="dato">[aviso legal a confirmar]</span></p>
          </div>
          <div class="cotiza__falla" role="alert" hidden>
            <p>${M.ico.alerta}<span>No se pudo enviar: parece que no hay conexión. Lo que escribiste sigue acá. Probá de nuevo o mandanos el pedido por WhatsApp.</span></p>
            <a class="boton boton--wa" data-wa-falla href="#" target="_blank" rel="noopener">${M.ico.wa}Mandar por WhatsApp</a>
          </div>
        </form>
        <div class="cotiza__enviado" tabindex="-1" hidden>
          <span class="cotiza__sello" aria-hidden="true">${M.ico.ok}</span>
          <h3 class="titulo-bloque">Recibimos tu pedido.</h3>
          <p>Te respondemos a <strong data-eco-mail></strong>. Si hace falta, te pedimos los planos que falten o coordinamos una visita para medir.</p>
          <dl class="cotiza__comprobante" data-comprobante></dl>
          <p class="acciones">
            <button type="button" class="boton boton--canto" data-otro>Enviar otro pedido</button>
            <a class="boton boton--wa" href="${M.wa("Hola, acabo de mandar un pedido de cotización desde la web.")}" target="_blank" rel="noopener">${M.ico.wa}Seguir por WhatsApp</a>
          </p>
        </div>
      </div>
    </div>`;
  }

  function montarUno(raiz) {
    if (raiz.dataset.montado) return;
    raiz.dataset.montado = "1";
    const form = M.$("form", raiz);
    const enviado = M.$(".cotiza__enviado", raiz);
    const resumenErr = M.$(".cotiza__resumen-error", form);
    const lista = M.$("[data-lista]", form);
    const input = M.$(".adjuntos__input", form);
    const zona = M.$("[data-adjuntos]", form);
    const desc = M.$("textarea[name=descripcion]", form);
    const contador = M.$("[data-contador]", form);
    const boton = M.$(".cotiza__enviar", form);
    const falla = M.$(".cotiza__falla", form);
    let archivos = [];

    const errorDe = (campo) => M.$("#" + campo.id + "-error", form);
    const marcar = (campo, msg) => {
      const err = errorDe(campo);
      if (msg) { campo.setAttribute("aria-invalid", "true"); err.textContent = msg; err.hidden = false; }
      else { campo.removeAttribute("aria-invalid"); err.hidden = true; err.textContent = ""; }
    };

    // Contador de caracteres
    const contar = () => {
      const n = desc.value.length;
      contador.textContent = `${n} de ${M.limiteCaracteres}`;
      contador.classList.toggle("contador--pasado", n > M.limiteCaracteres);
    };
    desc.addEventListener("input", contar);

    // Adjuntos con vista previa
    const pintarArchivos = () => {
      lista.innerHTML = archivos.map((a, i) => `
        <li class="adjunto${a.error ? " adjunto--error" : ""}">
          ${a.vista ? `<img class="adjunto__vista" src="${a.vista}" alt="Vista previa de ${M.esc(a.file.name)}" width="56" height="56">`
                    : `<span class="adjunto__vista adjunto__vista--doc" aria-hidden="true">${M.ico.archivo}<b>${M.esc(ext(a.file.name))}</b></span>`}
          <span class="adjunto__datos"><span class="adjunto__nombre">${M.esc(a.file.name)}</span>
            <span class="nota">${a.error ? a.error : pesoTexto(a.file.size)}</span></span>
          <button type="button" class="adjunto__quitar" data-quitar="${i}" aria-label="Quitar ${M.esc(a.file.name)}">${M.ico.cerrar}</button>
        </li>`).join("");
      // Si la imagen no se puede leer, queda la ficha del archivo en lugar de un ícono roto.
      M.$$("img.adjunto__vista", lista).forEach((img) => {
        img.addEventListener("error", () => {
          img.outerHTML = `<span class="adjunto__vista adjunto__vista--doc" aria-hidden="true">${M.ico.archivo}<b>IMG</b></span>`;
        }, { once: true });
      });
    };
    const sumar = (files) => {
      const err = M.$("#" + input.id + "-error", form);
      for (const f of files) {
        if (archivos.length >= MAX_ARCHIVOS) { err.hidden = false; err.textContent = `Podés adjuntar hasta ${MAX_ARCHIVOS} archivos. Si son más, mandalos en un .zip o por WhatsApp.`; break; }
        const okExt = ACEPTA.split(",").includes("." + ext(f.name).toLowerCase());
        const a = { file: f, vista: f.type.startsWith("image/") ? URL.createObjectURL(f) : null, error: "" };
        if (!okExt) a.error = "Este tipo de archivo no se puede adjuntar.";
        else if (f.size > MAX_MB * 1048576) a.error = `Pesa ${pesoTexto(f.size)}: el máximo es ${MAX_MB} MB.`;
        archivos.push(a);
      }
      pintarArchivos();
    };
    input.id = input.id || "c-adj-" + raiz.dataset.origen;
    M.$(`[id="c-adj-${raiz.dataset.origen}-error"]`, form).id = input.id + "-error";
    input.addEventListener("change", () => { sumar(input.files); input.value = ""; });
    ["dragenter", "dragover"].forEach((t) => zona.addEventListener(t, (e) => { e.preventDefault(); zona.classList.add("adjuntos--encima"); }));
    ["dragleave", "drop"].forEach((t) => zona.addEventListener(t, (e) => { e.preventDefault(); zona.classList.remove("adjuntos--encima"); }));
    zona.addEventListener("drop", (e) => sumar(e.dataTransfer.files));
    lista.addEventListener("click", (e) => {
      const b = e.target.closest("[data-quitar]");
      if (!b) return;
      const i = Number(b.dataset.quitar);
      if (archivos[i].vista) URL.revokeObjectURL(archivos[i].vista);
      archivos.splice(i, 1);
      pintarArchivos();
      (M.$("[data-quitar]", lista) || input).focus();
      M.$("#" + input.id + "-error", form).hidden = true;
    });

    // Aviso antes de salir con datos sin enviar.
    const sucio = () => form.dataset.estado !== "enviado" && (desc.value.trim() || archivos.length || M.$("[name=nombre]", form).value.trim());
    window.addEventListener("beforeunload", (e) => { if (sucio()) { e.preventDefault(); e.returnValue = ""; } });

    // Validación: al enviar, nunca antes. Lo escrito se conserva.
    const validar = () => {
      const errores = [];
      const req = (name, msg) => {
        const c = M.$(`[name=${name}]`, form);
        const v = c.value.trim();
        if (!v) { marcar(c, msg); errores.push([c, msg]); } else marcar(c, "");
        return c;
      };
      req("nombre", "Escribí tu nombre.");
      req("apellido", "Escribí tu apellido.");
      req("empresa", "Contanos la empresa o de dónde viene la consulta.");
      const mail = M.$("[name=mail]", form);
      if (!mail.value.trim()) { marcar(mail, "Escribí un mail para responderte."); errores.push([mail, "Escribí un mail para responderte."]); }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim())) { const m = "Ese mail no parece completo. Revisá que tenga @ y un dominio, por ejemplo nombre@empresa.com."; marcar(mail, m); errores.push([mail, m]); }
      else marcar(mail, "");
      if (!desc.value.trim()) { marcar(desc, "Contanos qué necesitás."); errores.push([desc, "Contanos qué necesitás."]); }
      else if (desc.value.length > M.limiteCaracteres) { const m = `Son ${desc.value.length} caracteres. Acortalo a ${M.limiteCaracteres} y mandá el resto en un archivo adjunto.`; marcar(desc, m); errores.push([desc, m]); }
      else marcar(desc, "");
      if (archivos.some((a) => a.error)) {
        const m = "Hay un archivo que no se puede enviar. Quitalo para seguir.";
        const err = M.$("#" + input.id + "-error", form); err.hidden = false; err.textContent = m;
        errores.push([input, m]);
      }
      return errores;
    };

    const estado = (s) => { form.dataset.estado = s; raiz.dataset.estado = s; };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (form.dataset.estado === "enviando") return;
      falla.hidden = true;
      const errores = validar();
      if (errores.length) {
        estado("error");
        M.$("ul", resumenErr).innerHTML = errores.map(([c, m]) => `<li><a href="#${c.id}">${m}</a></li>`).join("");
        resumenErr.hidden = false;
        resumenErr.focus();
        return;
      }
      resumenErr.hidden = true;
      enviar();
    });
    resumenErr.addEventListener("click", (e) => {
      const a = e.target.closest("a"); if (!a) return;
      e.preventDefault(); M.$(a.getAttribute("href"), form)?.focus();
    });

    const enviar = (forzarFalla = false) => {
      estado("enviando");
      boton.disabled = true;
      M.$(".cotiza__enviar-texto", boton).textContent = archivos.length ? `Enviando ${archivos.length === 1 ? "1 archivo" : archivos.length + " archivos"}…` : "Enviando…";
      setTimeout(() => {
        boton.disabled = false;
        M.$(".cotiza__enviar-texto", boton).textContent = "Enviar pedido de cotización";
        if (forzarFalla || new URLSearchParams(location.search).get("estado") === "falla") {
          estado("falla");
          const d = new FormData(form);
          M.$("[data-wa-falla]", form).href = M.wa(`Hola, soy ${d.get("nombre")} ${d.get("apellido")} (${d.get("empresa")}). Pedido de cotización para ${d.get("origen")}:\n\n${d.get("descripcion")}`);
          falla.hidden = false;
          return;
        }
        terminar();
      }, 1400);
    };

    const terminar = () => {
      const d = new FormData(form);
      estado("enviado");
      M.$("[data-eco-mail]", enviado).textContent = d.get("mail") || "tu mail";
      M.$("[data-comprobante]", enviado).innerHTML = [
        ["Sección", d.get("origen")],
        ["De", `${d.get("nombre") || ""} ${d.get("apellido") || ""}`.trim() + (d.get("empresa") ? `, ${d.get("empresa")}` : "")],
        ["Adjuntos", archivos.length ? archivos.map((a) => M.esc(a.file.name)).join(", ") : "Sin archivos"],
      ].map(([k, v]) => `<div><dt>${k}</dt><dd>${M.esc(v)}</dd></div>`).join("");
      form.hidden = true;
      enviado.hidden = false;
      enviado.focus();
    };

    M.$("[data-otro]", enviado).addEventListener("click", () => {
      form.reset(); archivos = []; pintarArchivos(); contar();
      enviado.hidden = true; form.hidden = false; estado("vacio");
      M.$("[name=nombre]", form).focus();
    });

    // Estados de demostración para revisar el diseño
    const demo = new URLSearchParams(location.search).get("estado");
    if (demo && raiz === M.$("[data-cotiza]")) {
      const llenar = () => {
        M.$("[name=nombre]", form).value = "Laura";
        M.$("[name=apellido]", form).value = "Pérez";
        M.$("[name=empresa]", form).value = "Estudio de arquitectura [ejemplo]";
        M.$("[name=mail]", form).value = "laura@estudio-ejemplo.com";
        desc.value = "Cocinas y placares para un edificio de 18 unidades, colocación en obra. Adjunto planta tipo y render de cocina.";
        contar();
      };
      if (demo === "error") { M.$("[name=nombre]", form).value = "Laura"; M.$("[name=mail]", form).value = "laura@"; form.requestSubmit(); }
      if (demo === "enviando") { llenar(); enviar(); }
      if (demo === "enviado") { llenar(); terminar(); }
      if (demo === "falla") { llenar(); enviar(true); }
      if (demo === "adjuntos") {
        llenar();
        const f1 = new File([new Uint8Array(2_400_000)], "planta-tipo-piso-3.pdf", { type: "application/pdf" });
        const f2 = new File([new Uint8Array(31_000_000)], "render-cocina-alta.png", { type: "image/png" });
        sumar([f1, f2]);
      }
      requestAnimationFrame(() => raiz.scrollIntoView({ block: "start" }));
    }
  }

  M.formulario = {
    html,
    montar(raiz = document) { M.$$("[data-cotiza]", raiz).forEach(montarUno); },
    colocar() {
      M.$$("[data-formulario]").forEach((lugar) => {
        let origen = lugar.dataset.formulario;
        if (lugar.hasAttribute("data-desde-url")) origen = new URLSearchParams(location.search).get("origen") || origen;
        lugar.outerHTML = html(ORIGENES[origen] ? origen : "general");
      });
      M.formulario.montar();
    },
  };
})();
