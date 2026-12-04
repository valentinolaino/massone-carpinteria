/* Carpintería Massone · Prototipo v2 · "Del plano al mueble" */
(function () {
  "use strict";
  const M = window.MASSONE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = (n) => (Math.round(n * 10) / 10).toString().replace(".", ",");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ------------------------------------------------------------------
     1. Tablero: índice de láminas, barra de celular y pie
     ------------------------------------------------------------------ */
  const PAGES = [
    { id: "index", no: "01", name: "Portada", href: "index.html" },
    { id: "edificios", no: "02", name: "Massone Obra", href: "edificios.html", tag: "Para constructoras" },
    { id: "empresarial", no: "03", name: "Empresarial", href: "empresarial.html" },
    { id: "modulares", no: "04", name: "Modulares y placares", href: "modulares.html" },
    { id: "home", no: "05", name: "Massone Home", href: "home.html" },
    { id: "contacto", no: "06", name: "Contacto", href: "contacto.html" }
  ];
  const current = document.body.dataset.page || "index";
  const curPage = PAGES.find((p) => p.id === current) || PAGES[0];

  const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z"/></svg>';
  const mailIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3 6h18v12H3z M3 7l9 6 9-6"/></svg>';

  function indexList() {
    return '<ul class="index">' + PAGES.map((p) => {
      const cur = p.id === current ? ' aria-current="page"' : "";
      const tag = p.tag ? `<span class="tag">${p.tag}</span>` : "";
      return `<li><a href="${p.href}"${cur}><span class="sheetno">${p.no}</span><span>${p.name}</span>${tag}</a></li>`;
    }).join("") + "</ul>";
  }
  const brand = '<a class="brand" href="index.html"><img class="iso" src="assets/isotipo.png" alt="" width="250" height="160"><span translate="no">Carpintería<br>Massone</span></a>';
  const railFoot = `<div class="rail-foot">
      <a class="btn" href="edificios.html#cotizar">Pedir cotización</a>
      <a class="btn btn--line" href="https://wa.me/${M.wa}" target="_blank" rel="noopener">${waIcon}Escribir por WhatsApp</a>
      <p class="note">El sitio no cobra. Cada pedido se confirma por WhatsApp o mail.</p>
    </div>`;

  const rail = $("#rail");
  if (rail) {
    rail.innerHTML = `${brand}<nav aria-labelledby="idx-t"><p class="index-title" id="idx-t">Índice de láminas</p>${indexList()}</nav>${railFoot}`;
  }
  const top = $("#topbar");
  if (top) {
    top.outerHTML = `<header class="topbar">${brand}
      <button class="btn btn--line menu-btn" type="button" aria-haspopup="dialog" aria-controls="sheets">
        <span class="cur" aria-hidden="true">${curPage.no}</span> Láminas</button></header>
      <dialog class="sheet-dialog" id="sheets" aria-labelledby="sheets-t">
        <div class="sheet-head"><h2 id="sheets-t">Índice de láminas</h2>
          <button class="btn btn--line" type="button" data-close>Cerrar</button></div>
        <nav aria-label="Láminas">${indexList()}</nav>${railFoot}
      </dialog>`;
    const dlg = $("#sheets");
    const openBtn = $(".menu-btn");
    openBtn.addEventListener("click", () => {
      if (!reduce) dlg.classList.add("is-enter");
      dlg.showModal();
      // entra desde abajo: reflow forzado y se quita la clase para que corra la transición
      void dlg.offsetHeight;
      dlg.classList.remove("is-enter");
    });
    const close = () => {
      if (reduce) return dlg.close();
      dlg.classList.add("is-closing");
      setTimeout(() => { dlg.classList.remove("is-closing"); dlg.close(); }, 200);
    };
    $("[data-close]", dlg).addEventListener("click", close);
    dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  }
  const foot = $("#foot");
  if (foot) {
    foot.outerHTML = `<footer class="foot">
      <p>Carpintería Massone · carpintería mecánica. Fabricamos por pedido, a partir de placas de 183 × 260 cm.</p>
      <p>Prototipo v2 · <a href="hoja.html">Hoja de diseño, nombres y preguntas</a></p>
    </footer>`;
  }

  /* ------------------------------------------------------------------
     2. Fotos: apertura al entrar en pantalla (portada)
     El marco de la foto se abre desde un recorte más chico mientras la
     imagen se asienta (de 1.12 a 1). Solo transform, clip-path y opacity.
     La clase revela-on la pone el <head> (sin reduced-motion), así la foto
     no llega a pintarse antes de revelarse.
     ------------------------------------------------------------------ */
  const revelables = $$("[data-revela]");
  if (document.documentElement.classList.contains("revela-on")) {
    const abrir = (el) => {
      if (el._abierta) return;
      el._abierta = true;
      requestAnimationFrame(() => el.classList.add("is-in"));
    };
    // espera a que la foto esté cargada para no revelar el fondo vacío (con tope de 1,2 s)
    const cuandoCargue = (el) => {
      const im = $("img", el);
      if (!im || (im.complete && im.naturalWidth)) return abrir(el);
      im.addEventListener("load", () => abrir(el), { once: true });
      im.addEventListener("error", () => abrir(el), { once: true });
      setTimeout(() => abrir(el), 1200);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const im = $("img", e.target);
        if (im) im.loading = "eager";
        cuandoCargue(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revelables.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------
     4. Ficha de producto
     ------------------------------------------------------------------ */
  const ficha = $("#ficha");
  if (ficha) {
    const params = new URLSearchParams(location.search);
    const id = M.products[params.get("p")] ? params.get("p") : "rack";
    const p = M.products[id];
    const sec = M.sections[p.section];
    document.body.dataset.page = p.section;
    $$(".index a").forEach((a) => {
      a.toggleAttribute("aria-current", a.getAttribute("href") === sec.href);
      if (a.getAttribute("href") === sec.href) a.setAttribute("aria-current", "page");
    });
    document.title = `${p.name} · Carpintería Massone`;
    const curNo = $(".menu-btn .cur"); if (curNo) curNo.textContent = p.section === "home" ? "05" : "04";
    const st = { w: p.def, frente: p.frente[0] || "", interno: false, manija: p.manija[0] || "", term: "recta", color: "blanco", detalles: "", nombre: "" };
    const MAXW = 40;

    $("#crumb-sec").innerHTML = `<a href="${sec.href}">${sec.name}</a>`;
    $("#crumb-cur").textContent = p.name;
    $("#p-name").textContent = p.name;
    $("#p-desc").textContent = p.desc;
    $("#c-title").textContent = p.name;
    $("#c-sheet").textContent = `${id === "rack" ? "05" : p.section === "home" ? "05" : "04"}.${Object.keys(M.products).indexOf(id) + 1}`;
    // Foto de ejemplo (reemplazable): data-foto guarda qué foto propia va acá
    const fotoBox = $("#p-foto"), fotoImg = $("#p-foto-img");
    fotoBox.dataset.foto = `[Foto: ${p.photo}]`;
    fotoImg.src = `assets/img/ejemplos/${p.img}.jpg`;
    fotoImg.alt = p.imgAlt;

    const chip = (name, val, label, extra = "") => `<label class="chip"><input type="radio" name="${name}" value="${val}"${extra}><span>${label}</span></label>`;
    const icon = {
      vista: '<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="1" width="24" height="16" rx="1"/><path d="M8 5h10"/></svg>',
      oculta: '<svg viewBox="0 0 26 18" aria-hidden="true"><path d="M1 1h9q3 4 6 0h9v16H1z"/></svg>',
      gola: '<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="1" width="24" height="16" rx="1"/><path d="M1 5h24"/></svg>',
      recta: '<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="1" width="24" height="16" rx="0.5"/></svg>',
      curva: '<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="1" width="24" height="16" rx="6"/></svg>'
    };
    let html = "";
    html += `<fieldset class="opt" aria-labelledby="lg-w"><div class="opt-label" id="lg-w">Medida<span class="opt-val" id="v-w"></span></div><div class="opt-choices">
      ${M.sizes.map((s) => chip("w", s, `<span class="num">${s} cm</span>`, p.sizes.includes(s) ? "" : " disabled")).join("")}
      ${p.sizes.length < 4 ? `<p class="opt-hint">${p.name}: se fabrica en ${p.sizes.join(", ")} cm. Otras medidas, consultanos.</p>` : ""}</div></fieldset>`;
    if (p.frente.length) {
      html += `<fieldset class="opt" aria-labelledby="lg-frente"><div class="opt-label" id="lg-frente">Frente<span class="opt-val" id="v-frente"></span></div><div class="opt-choices">
        ${["puertas", "cajones"].map((f) => chip("frente", f, M.labels[f], p.frente.includes(f) ? "" : " disabled")).join("")}</div></fieldset>`;
    }
    if (p.interno) {
      html += `<fieldset class="opt" aria-labelledby="lg-interno"><div class="opt-label" id="lg-interno">Cajón interno<span class="opt-val" id="v-interno"></span></div><div class="opt-choices">
        ${chip("interno", "no", "Sin cajón interno")}${chip("interno", "si", "Con cajón interno")}
        <p class="opt-hint" id="h-interno">Va detrás de las puertas, para ordenar el interior.</p></div></fieldset>`;
    }
    if (p.manija.length) {
      html += `<fieldset class="opt" aria-labelledby="lg-manija"><div class="opt-label" id="lg-manija">Manija<span class="opt-val" id="v-manija"></span></div><div class="opt-choices">
        ${p.manija.map((m) => chip("manija", m, icon[m] + M.labels[m])).join("")}</div></fieldset>`;
    }
    html += `<fieldset class="opt" aria-labelledby="lg-term"><div class="opt-label" id="lg-term">Terminación<span class="opt-val" id="v-term"></span></div><div class="opt-choices">
      ${p.term.map((t) => chip("term", t, icon[t] + M.labels[t])).join("")}
      <p class="opt-hint" id="h-term">La terminación curva redondea las puntas del cuerpo y de los frentes. Es el detalle propio de Massone. <span class="tbd">[muestras en prueba]</span></p></div></fieldset>`;
    html += `<fieldset class="opt" aria-labelledby="lg-color"><div class="opt-label" id="lg-color">Color<span class="opt-val" id="v-color"></span></div><div class="opt-choices">
      ${M.colors.map((c) => `<label class="chip swatch"><input type="radio" name="color" value="${c.id}" aria-describedby="h-color"><span><i style="background:${c.hex}"></i>${c.name}${c.curva ? "" : "<small>Solo recta</small>"}</span></label>`).join("")}
      <p class="opt-hint" id="h-color">Roble y Nogal no admiten terminación curva. <span class="tbd">[paleta real a confirmar]</span></p></div></fieldset>`;
    $("#opts").innerHTML = html;

    const form = $("#opts");
    const setRadio = (name, val) => { const r = form.querySelector(`input[name="${name}"][value="${val}"]`); if (r) r.checked = true; };
    setRadio("w", st.w); setRadio("frente", st.frente); setRadio("interno", "no"); setRadio("manija", st.manija); setRadio("term", st.term); setRadio("color", st.color);

    function constraints() {
      const col = M.colors.find((c) => c.id === st.color);
      const curva = form.querySelector('input[name="term"][value="curva"]');
      if (curva) {
        curva.disabled = !col.curva;
        curva.setAttribute("aria-describedby", "h-term h-color");
      }
      $$('input[name="color"]', form).forEach((r) => {
        const c = M.colors.find((x) => x.id === r.value);
        r.disabled = st.term === "curva" && !c.curva;
      });
      const intern = $$('input[name="interno"]', form);
      intern.forEach((r) => (r.disabled = st.frente !== "puertas"));
      const hi = $("#h-interno");
      if (hi) hi.textContent = st.frente === "puertas" ? "Va detrás de las puertas, para ordenar el interior." : "Solo con frente de puertas.";
      if (st.frente !== "puertas" && st.interno) { st.interno = false; setRadio("interno", "no"); }
    }
    function label() {
      const col = M.colors.find((c) => c.id === st.color);
      const rows = [["Medida", `${st.w} cm`]];
      if (p.frente.length) rows.push(["Frente", M.labels[st.frente] + (st.interno ? ", con cajón interno" : "")]);
      if (p.manija.length) rows.push(["Manija", M.labels[st.manija]]);
      rows.push(["Terminación", M.labels[st.term]], ["Color", col.name]);
      return rows;
    }
    function message() {
      const lines = [`Hola, quiero consultar por: ${p.name}`];
      label().forEach(([k, v]) => lines.push(`- ${k}: ${v}`));
      if (st.detalles.trim()) lines.push(`Detalles: ${st.detalles.trim()}`);
      if (st.nombre.trim()) lines.push(`Consulta: ${st.nombre.trim()}`);
      return lines.join("\n");
    }
    function update() {
      constraints();
      const rows = label();
      $("#order-list").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
      const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
      set("#v-w", `${st.w} cm`); set("#v-frente", M.labels[st.frente] || ""); set("#v-interno", st.interno ? "Con cajón" : "Sin cajón");
      set("#v-manija", M.labels[st.manija] || ""); set("#v-term", M.labels[st.term]); set("#v-color", M.colors.find((c) => c.id === st.color).name);
      $("#c-scale").textContent = `${st.w} × ${p.h} × ${p.d}`;
      $("#mb-sum").innerHTML = `<strong>${esc(p.name)}</strong>${esc(rows.map((r) => r[1]).join(" · "))}`;
    }
    form.addEventListener("change", (e) => {
      const t = e.target;
      if (t.name === "w") st.w = +t.value;
      if (t.name === "frente") st.frente = t.value;
      if (t.name === "interno") st.interno = t.value === "si";
      if (t.name === "manija") st.manija = t.value;
      if (t.name === "term") st.term = t.value;
      if (t.name === "color") st.color = t.value;
      update();
    });

    // Detalles con límite de palabras
    const det = $("#detalles"), cnt = $("#det-count"), detErr = $("#det-err");
    const words = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
    det.addEventListener("input", () => {
      st.detalles = det.value;
      const n = words(det.value);
      cnt.textContent = `${n} de ${MAXW} palabras`;
      const over = n > MAXW;
      cnt.classList.toggle("is-over", over);
      det.setAttribute("aria-invalid", String(over));
      detErr.hidden = !over;
    });
    $("#nombre").addEventListener("input", (e) => (st.nombre = e.target.value));

    function guard(e) {
      if (words(det.value) > MAXW) { e.preventDefault(); det.focus(); detErr.hidden = false; return false; }
      return true;
    }
    function openWA(e) {
      if (!guard(e)) return;
      e.currentTarget.href = `https://wa.me/${M.wa}?text=${encodeURIComponent(message())}`;
    }
    function openMail(e) {
      if (!guard(e)) return;
      e.currentTarget.href = `mailto:${M.mail}?subject=${encodeURIComponent("Consulta: " + p.name)}&body=${encodeURIComponent(message())}`;
    }
    $$("[data-wa]").forEach((a) => a.addEventListener("click", openWA));
    $$("[data-mail]").forEach((a) => a.addEventListener("click", openMail));

    $("#techs").innerHTML = `
      <tr><th scope="row">Alto</th><td><span class="num">${p.h} cm</span> <span class="tbd">[a confirmar]</span></td></tr>
      <tr><th scope="row">Profundidad</th><td><span class="num">${p.d} cm</span> <span class="tbd">[a confirmar]</span></td></tr>
      <tr><th scope="row">Material</th><td>Placa de 183 × 260 cm, cortada en CNC <span class="tbd">[tipo y espesor a confirmar]</span></td></tr>
      <tr><th scope="row">Fabricación</th><td>Por pedido, sin stock. Unos 15 días desde que se confirma.</td></tr>
      <tr><th scope="row">Entrega</th><td>${p.section === "modulares" ? "Desarmado, para armar con destornillador." : "Sin instalación."} <span class="tbd">[envío y zona a confirmar]</span></td></tr>`;
    document.body.classList.add("has-mobilebar");
    update();
  }

  /* ------------------------------------------------------------------
     5. Formulario de cotización
     ------------------------------------------------------------------ */
  $$("form.quote-form").forEach((form) => {
    const wrap = form.closest(".quote-box");
    const sent = $(".sent", wrap);
    const summary = $(".summary", form);
    const desc = $("textarea[name=descripcion]", form);
    const dcount = $(".dcount", form);
    const max = +desc.getAttribute("maxlength");
    const updCount = () => {
      dcount.textContent = `${desc.value.length} de ${max} caracteres`;
      dcount.classList.toggle("is-over", desc.value.length >= max);
    };
    desc.addEventListener("input", updCount); updCount();

    // Adjuntos
    const input = $("input[type=file]", form), list = $(".files", form), drop = $(".drop", form);
    let files = [];
    const MAXF = 5, MAXB = 10 * 1024 * 1024;
    const fErr = $(".file-err", form);
    const size = (b) => (b > 1048576 ? fmt(b / 1048576) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
    function addFiles(fl) {
      const bad = [];
      Array.from(fl).forEach((f) => {
        if (files.length >= MAXF) return bad.push(`${f.name}: ya hay ${MAXF} archivos`);
        if (f.size > MAXB) return bad.push(`${f.name}: pesa más de 10 MB`);
        if (!/\.(pdf|dwg|dxf|jpe?g|png|skp)$/i.test(f.name)) return bad.push(`${f.name}: formato no admitido`);
        files.push(f);
      });
      fErr.hidden = !bad.length;
      fErr.textContent = bad.join(". ");
      renderFiles();
    }
    function renderFiles() {
      list.innerHTML = files.map((f, i) => `<li><span class="fname">${esc(f.name)}<span class="fsize">${size(f.size)}</span></span><button type="button" data-i="${i}">Quitar<span class="sr-only"> ${esc(f.name)}</span></button></li>`).join("");
      $(".fcount", form).textContent = files.length ? `${files.length} de ${MAXF} archivos` : "";
    }
    list.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (!b) return;
      files.splice(+b.dataset.i, 1);
      renderFiles();
      input.focus();
    });
    input.addEventListener("change", () => { addFiles(input.files); input.value = ""; });
    ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("is-over"); }));
    ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("is-over"); }));
    drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));

    const rules = {
      nombre: (v) => (v.trim() ? "" : "Escribí tu nombre."),
      apellido: (v) => (v.trim() ? "" : "Escribí tu apellido."),
      empresa: (v) => (v.trim() ? "" : "Contanos de qué empresa u obra viene la consulta."),
      contacto: (v) => (!v.trim() ? "Dejanos un mail o un teléfono para responderte." : /@/.test(v) ? (/^\S+@\S+\.\S+$/.test(v.trim()) ? "" : "Revisá el mail: falta el dominio, por ejemplo @empresa.com.") : (v.replace(/\D/g, "").length >= 8 ? "" : "Revisá el teléfono: tiene que tener al menos 8 números.")),
      descripcion: (v) => (v.trim().length >= 20 ? "" : "Describí el pedido en al menos 20 caracteres: qué muebles, cantidad o tipo de obra.")
    };
    function check(name, show) {
      const f = form.elements[name];
      const msg = rules[name](f.value);
      const err = $(`#${f.id}-err`);
      if (show || f.getAttribute("aria-invalid") === "true") {
        f.setAttribute("aria-invalid", String(!!msg));
        err.hidden = !msg;
        err.textContent = msg;
      }
      return msg;
    }
    Object.keys(rules).forEach((n) => {
      const f = form.elements[n];
      f.addEventListener("blur", () => { if (f.value) check(n, true); });
      f.addEventListener("input", () => check(n, false));
    });
    function showErrors() {
      const errs = Object.keys(rules).map((n) => [n, check(n, true)]).filter((x) => x[1]);
      if (!errs.length) { summary.hidden = true; return false; }
      summary.hidden = false;
      $("ul", summary).innerHTML = errs.map(([n, m]) => `<li><a href="#${form.elements[n].id}">${m}</a></li>`).join("");
      $("h3", summary).textContent = errs.length === 1 ? "Falta 1 dato para enviar el pedido" : `Faltan ${errs.length} datos para enviar el pedido`;
      summary.focus();
      return true;
    }
    function showSent() {
      const v = (n) => esc(form.elements[n].value.trim() || "—");
      $("dl", sent).innerHTML = `<dt>Nombre</dt><dd>${v("nombre")} ${v("apellido")}</dd><dt>Empresa u obra</dt><dd>${v("empresa")}</dd><dt>Contacto</dt><dd>${v("contacto")}</dd><dt>Adjuntos</dt><dd>${files.length ? files.map((f) => esc(f.name)).join(", ") : "Sin archivos"}</dd>`;
      form.hidden = true;
      sent.hidden = false;
      $("h3", sent).focus();
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (showErrors()) return;
      const btn = $("button[type=submit]", form);
      btn.disabled = true;
      btn.textContent = "Enviando pedido…";
      setTimeout(() => { btn.disabled = false; btn.textContent = "Enviar pedido de cotización"; showSent(); }, 700);
    });
    $(".again", sent).addEventListener("click", () => {
      form.reset(); files = []; renderFiles(); updCount();
      Object.keys(rules).forEach((n) => { form.elements[n].removeAttribute("aria-invalid"); $(`#${form.elements[n].id}-err`).hidden = true; });
      summary.hidden = true; sent.hidden = true; form.hidden = false;
      form.elements.nombre.focus();
    });
    // Selector de estados para mostrar al cliente
    $$(".state-switch button", wrap).forEach((b) => b.addEventListener("click", () => {
      const s = b.dataset.state;
      sent.hidden = true; form.hidden = false;
      if (s === "vacio") { $(".again", sent).click(); }
      if (s === "error") { form.reset(); files = []; renderFiles(); updCount(); form.elements.nombre.value = "Ale"; form.elements.contacto.value = "ale@"; showErrors(); }
      if (s === "enviado") {
        form.elements.nombre.value = form.elements.nombre.value || "Nombre";
        form.elements.apellido.value = form.elements.apellido.value || "Apellido";
        form.elements.empresa.value = form.elements.empresa.value || "[empresa u obra]";
        form.elements.contacto.value = form.elements.contacto.value || "nombre@empresa.com";
        showSent();
      }
    }));
  });

  /* ------------------------------------------------------------------
     6. Placar a medida: medidas del vano → WhatsApp
     ------------------------------------------------------------------ */
  const vano = $("#vano-form");
  if (vano) {
    vano.addEventListener("submit", (e) => {
      e.preventDefault();
      const [w, h, d] = ["w", "h", "d"].map((k) => vano.elements[k].value.trim());
      const errEl = $("#vano-err");
      if (!w || !h || !d) { errEl.hidden = false; errEl.textContent = "Completá ancho, alto y profundidad del vano en centímetros."; vano.elements[!w ? "w" : !h ? "h" : "d"].focus(); return; }
      errEl.hidden = true;
      const msg = `Hola, quiero consultar por un placar a medida.\n- Vano: ${w} cm de ancho × ${h} cm de alto × ${d} cm de profundidad`;
      window.open(`https://wa.me/${M.wa}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }

  // Enlaces simples de WhatsApp y mail con mensaje
  $$("[data-wa-text]").forEach((a) => { a.href = `https://wa.me/${M.wa}?text=${encodeURIComponent(a.dataset.waText)}`; });
  $$("[data-mail-subject]").forEach((a) => { a.href = `mailto:${M.mail}?subject=${encodeURIComponent(a.dataset.mailSubject)}`; });
  $$("[data-wa-label]").forEach((e) => (e.textContent = M.waLabel));
  $$("[data-mail-label]").forEach((e) => (e.textContent = M.mailLabel));
})();
