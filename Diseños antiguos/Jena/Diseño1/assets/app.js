/* Carpintería Massone · Prototipo v1
   Sin backend: los formularios simulan el envío y los botones arman el link de WhatsApp o mail. */
(function () {
  "use strict";
  const D = window.MASSONE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page || "";

  const ICON = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.7 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.4-.3Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h16M4 16h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    alert: '<svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.8 3.5h1.6v5H7.2v-5Zm0 6.2h1.6v1.6H7.2v-1.6Z"/></svg>',
    upload: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>'
  };
  window.MASSONE.ICON = ICON;

  const NAV = [
    { id: "edificios", href: "edificios.html", label: "Edificios" },
    { id: "empresarial", href: "empresarial.html", label: "Empresarial" },
    { id: "modulares", href: "modulares.html", label: "Modulares y placares" },
    { id: "home", href: "home.html", label: "Massone Home" },
    { id: "contacto", href: "contacto.html", label: "Contacto" }
  ];

  const waLink = (text) => `https://wa.me/${D.contacto.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (subject, body) => `mailto:${D.contacto.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.MASSONE.waLink = waLink;

  /* ---------------- Header, drawer, footer ---------------- */
  function chrome() {
    const cur = (id) => (id === page || (page === "producto" && id === document.body.dataset.section) ? ' aria-current="page"' : "");
    const genericWA = waLink("Hola, quiero hacer una consulta sobre los muebles de Massone.");
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="Carpintería Massone, ir a la portada" translate="no">
          <img class="iso" src="assets/isotipo.png" alt="" width="46" height="29">
          <img class="word" src="assets/wordmark.png" alt="" width="168" height="13">
        </a>
        <nav class="nav" aria-label="Principal">
          ${NAV.map((n) => `<a class="nav-link" href="${n.href}"${cur(n.id)}>${n.label}</a>`).join("")}
          <a class="btn" href="edificios.html#cotizar">Pedir cotización</a>
        </nav>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="drawer">${ICON.menu}<span>Menú</span></button>
      </div>`;
    document.body.prepend(header);

    const skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#main"; skip.textContent = "Ir al contenido";
    document.body.prepend(skip);

    const drawer = document.createElement("div");
    drawer.className = "drawer"; drawer.id = "drawer"; drawer.setAttribute("role", "dialog"); drawer.setAttribute("aria-modal", "true"); drawer.setAttribute("aria-label", "Menú");
    drawer.innerHTML = `
      <div class="drawer-top">
        <a class="brand" href="index.html" aria-label="Carpintería Massone, ir a la portada" translate="no"><img class="iso" src="assets/isotipo.png" alt="" width="46" height="29"><img class="word" src="assets/wordmark.png" alt="" width="140" height="11"></a>
        <button class="menu-btn" type="button" data-close>${ICON.close}<span>Cerrar</span></button>
      </div>
      <div>
        <nav aria-label="Principal, celular"><ul>
          ${NAV.map((n) => `<li><a href="${n.href}"${cur(n.id)}>${n.label}</a></li>`).join("")}
        </ul></nav>
        <div class="drawer-cta">
          <a class="btn" href="edificios.html#cotizar">Pedir cotización</a>
          <a class="btn btn-ghost" href="${genericWA}" target="_blank" rel="noopener">${ICON.wa}Consultar por WhatsApp</a>
        </div>
      </div>`;
    document.body.appendChild(drawer);

    const openBtn = $(".menu-btn", header);
    const closeBtn = $("[data-close]", drawer);
    const setOpen = (open) => {
      drawer.dataset.open = open;
      openBtn.setAttribute("aria-expanded", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (open) closeBtn.focus(); else openBtn.focus();
    };
    openBtn.addEventListener("click", () => setOpen(true));
    closeBtn.addEventListener("click", () => setOpen(false));
    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const f = $$("a, button", drawer);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });

    const onScroll = () => { header.dataset.scrolled = window.scrollY > 8; };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="wrap">
        <div class="foot-grid">
          <div class="foot-brand">
            <img src="assets/wordmark.png" alt="Carpintería Massone" width="200" height="15" loading="lazy">
            <p>Carpintería mecánica. Dibujamos cada mueble y lo fabricamos en CNC a partir de placa, por pedido.</p>
          </div>
          <div>
            <h2>Secciones</h2>
            <ul>${NAV.slice(0, 4).map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h2>Contacto</h2>
            <ul>
              <li><a href="${genericWA}" target="_blank" rel="noopener">WhatsApp</a> <span class="tbd">${D.contacto.whatsappLabel}</span></li>
              <li><a href="mailto:${D.contacto.mail}">Mail</a> <span class="tbd">${D.contacto.mailLabel}</span></li>
              <li>Instagram <span class="tbd">${D.contacto.instagram}</span></li>
              <li>Taller <span class="tbd">[dirección a confirmar]</span></li>
            </ul>
          </div>
        </div>
        <div class="foot-legal">
          <span>El sitio no cobra. Cada pedido se confirma por WhatsApp o mail.</span>
          <span>Prototipo v1 · <a href="sistema.html">Hoja de diseño y preguntas</a></span>
        </div>
      </div>`;
    document.body.appendChild(footer);
  }

  /* ---------------- Fotos de cada mueble ----------------
     Foto de ejemplo por mueble (assets/img/ejemplos). Se reemplaza por la foto propia con el mismo nombre de archivo. */
  const FOTOS = {
    rack: { src: "assets/img/ejemplos/rack-tv.jpg", alt: "Rack de TV bajo y blanco con puertas lisas en un living luminoso (foto de ejemplo)" },
    vajillero: { src: "assets/img/ejemplos/vajillero.jpg", alt: "Vajillero de madera con puertas, en un comedor (foto de ejemplo)" },
    cajonera: { src: "assets/img/ejemplos/cajonera.jpg", alt: "Cajonera baja de frente liso gris en un dormitorio (foto de ejemplo)" },
    mesaluz: { src: "assets/img/ejemplos/mesa-de-luz.jpg", alt: "Mesa de luz de madera con cajón junto a una cama, con luz cálida (foto de ejemplo)" },
    recepcion: { src: "assets/img/ejemplos/recepcion-mostrador.jpg", alt: "Mostrador de recepción chico con frente de madera acanalada (foto de ejemplo)" },
    placar: { src: "assets/img/ejemplos/placar-dormitorio.jpg", alt: "Placar empotrado blanco de piso a techo en un dormitorio, con puertas cerradas (foto de ejemplo)" },
    bajo: { src: "assets/img/ejemplos/modulos-bajos.jpg", alt: "Módulos bajos combinados en línea, con puertas, cajones y mesada de madera (foto de ejemplo)" },
    alto: { src: "assets/img/ejemplos/modulos-aereos.jpg", alt: "Módulos aéreos blancos sin manija colgados sobre la mesada de una cocina (foto de ejemplo)" },
    columna: { src: "assets/img/ejemplos/modulo-columna.jpg", alt: "Módulos columna altos en grafito y madera, de piso a techo (foto de ejemplo)" },
    cajones: { src: "assets/img/ejemplos/modulo-cajones.jpg", alt: "Módulo bajo de cocina con frentes de roble claro y un cajón abierto, con divisores para vajilla (foto de ejemplo)" }
  };
  const foto = (id) => FOTOS[id] || FOTOS.rack;

  function defaultCfg(p) {
    return {
      ancho: p.medidaDefault, vano: p.vano ? { ...p.vano } : null,
      frente: p.frente[0], interno: false,
      manija: p.manija[0] || null, term: "recta", color: "blanco"
    };
  }

  /* ---------------- Catálogo ---------------- */
  function catalogs() {
    $$("[data-catalog]").forEach((grid) => {
      const ids = grid.dataset.catalog.split(",");
      grid.innerHTML = ids.map((id) => {
        const p = D.productos[id];
        const medidas = p.tipo === "placar" ? "A medida del vano" : p.medidas.length > 1 ? `${p.medidas.join(", ")} cm` : `${p.medidas[0]} cm`;
        const tag = p.tipo === "placar" ? "Va desarmado" : p.seccion === "modulares" ? "Módulo estándar" : "Sin instalación";
        return `<li><a class="card" href="producto.html?p=${id}">
          <div class="ph card-photo" data-foto="[Foto: ${esc(p.nombre)} en un ambiente]"><img src="${foto(id).src}" alt="${esc(foto(id).alt)}" loading="lazy" decoding="async"><span class="card-tag">${tag}</span></div>
          <div><h3>${p.nombre}</h3></div>
          <p>${p.desc}</p>
          <div class="card-meta"><span>${medidas}</span><span>Ver opciones</span></div>
        </a></li>`;
      }).join("");
    });
  }

  /* ---------------- Ficha de producto ---------------- */
  function product() {
    const root = $("#pdp");
    if (!root) return;
    const params = new URLSearchParams(location.search);
    const id = D.productos[params.get("p")] ? params.get("p") : "rack";
    const p = D.productos[id];
    const cfg = defaultCfg(p);
    // estado desde la URL (link compartible)
    ["ancho", "frente", "manija", "term", "color"].forEach((k) => { if (params.get(k)) cfg[k] = k === "ancho" ? +params.get(k) : params.get(k); });
    if (params.get("interno") === "1") cfg.interno = true;

    const secName = p.seccion === "home" ? "Massone Home" : "Modulares y placares";
    const secHref = p.seccion === "home" ? "home.html" : "modulares.html";
    document.body.dataset.section = p.seccion === "home" ? "home" : "modulares";
    $$(".nav-link, .drawer nav a").forEach((a) => {
      if (a.getAttribute("href") === secHref) a.setAttribute("aria-current", "page");
    });
    document.title = `${p.nombre} · Carpintería Massone`;

    const isPlacar = p.tipo === "placar";
    const colorOK = (cid) => D.colores.find((c) => c.id === cid).curva;

    const chip = (name, value, label, extra = "") =>
      `<label class="chip"><input type="radio" name="${name}" value="${value}" ${extra}><span>${label}</span></label>`;

    const icoManija = {
      vista: '<svg class="ico" viewBox="0 0 30 18" aria-hidden="true"><rect x="1" y="1" width="28" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="5" width="12" height="2.4" rx="1.2" fill="currentColor"/></svg>',
      oculta: '<svg class="ico" viewBox="0 0 30 18" aria-hidden="true"><rect x="1" y="1" width="28" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
      gola: '<svg class="ico" viewBox="0 0 30 18" aria-hidden="true"><rect x="1" y="1" width="28" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="1" y="1" width="28" height="3.4" fill="currentColor"/></svg>'
    };
    const icoTerm = {
      recta: '<svg class="ico" viewBox="0 0 30 18" aria-hidden="true"><rect x="2" y="2" width="26" height="14" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
      curva: '<svg class="ico" viewBox="0 0 30 18" aria-hidden="true"><rect x="2" y="2" width="26" height="14" rx="6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
    };

    let html = `
      <nav class="crumbs" aria-label="Ruta"><ol><li><a href="index.html">Inicio</a></li><li><a href="${secHref}">${secName}</a></li><li aria-current="page">${p.nombre}</li></ol></nav>
      <h1>${p.nombre}</h1>
      <p class="pdp-sub">${p.desc}</p>
      <div class="price"><strong>Precio a consultar</strong><span class="tbd">[precios: definir si se muestran, en pesos o dólares, con o sin IVA]</span></div>
      <form id="opts" novalidate>`;

    if (isPlacar) {
      html += `<fieldset class="opt"><legend>Medidas del vano <span class="sel">en centímetros</span></legend>
        <div class="vano">
          <div class="field"><label for="v-ancho">Ancho</label><input class="input" id="v-ancho" name="v-ancho" inputmode="numeric" type="number" min="40" max="400" value="${cfg.vano.ancho}" autocomplete="off"></div>
          <div class="field"><label for="v-alto">Alto</label><input class="input" id="v-alto" name="v-alto" inputmode="numeric" type="number" min="100" max="300" value="${cfg.vano.alto}" autocomplete="off"></div>
          <div class="field"><label for="v-prof">Profundidad</label><input class="input" id="v-prof" name="v-prof" inputmode="numeric" type="number" min="30" max="80" value="${cfg.vano.prof}" autocomplete="off"></div>
        </div>
        <p class="opt-hint">Medí el vano en tres puntos y anotá la medida más chica. Mínimos y máximos <span class="tbd">[a confirmar]</span></p>
      </fieldset>`;
    } else {
      html += `<fieldset class="opt"><legend>Medida <span class="sel" data-sel="ancho"></span></legend><div class="chips">
        ${[60, 90, 120, 180].map((m) => chip("ancho", m, `${m} cm`, p.medidas.includes(m) ? "" : "disabled")).join("")}
      </div>${p.medidas.length < 4 ? `<p class="opt-hint">Las medidas tachadas no se fabrican para este mueble.</p>` : ""}</fieldset>`;
    }

    if (p.frente.length > 1) {
      html += `<fieldset class="opt"><legend>Frente <span class="sel" data-sel="frente"></span></legend><div class="chips">
        ${p.frente.map((f) => chip("frente", f, f === "puertas" ? "Puertas" : "Cajones")).join("")}</div></fieldset>`;
    }
    if (p.cajonInterno) {
      html += `<fieldset class="opt"><legend>Cajón interno <span class="sel" data-sel="interno"></span></legend><div class="chips">
        ${chip("interno", "0", "Sin cajón interno")}${chip("interno", "1", "Con cajón interno")}</div>
        <p class="opt-hint" id="interno-hint" hidden>El cajón interno va detrás de las puertas. Con frente de cajones no aplica.</p></fieldset>`;
    }
    if (p.manija.length) {
      html += `<fieldset class="opt"><legend>Manija <span class="sel" data-sel="manija"></span></legend><div class="chips">
        ${p.manija.map((m) => chip("manija", m, `${icoManija[m]}${m === "vista" ? "Vista" : m === "oculta" ? "Oculta" : "Gola"}`)).join("")}</div></fieldset>`;
    }
    html += `<fieldset class="opt"><legend>Terminación <span class="sel" data-sel="term"></span></legend><div class="chips">
      ${chip("term", "recta", `${icoTerm.recta}Recta`)}${chip("term", "curva", `${icoTerm.curva}Curva`, p.terminacion.includes("curva") ? "" : "disabled")}</div>
      <p class="opt-hint" id="term-hint">${p.terminacion.includes("curva") ? "La terminación curva es el diseño propio de Massone: puntas redondeadas en el cuerpo y los frentes." : "Este mueble se fabrica solo con terminación recta."}</p></fieldset>`;

    html += `<fieldset class="opt"><legend>Color <span class="sel" data-sel="color"></span></legend><div class="swatches">
      ${D.colores.map((c) => `<label class="swatch"><input type="radio" name="color" value="${c.id}"><span><i style="background:${c.hex}"></i>${c.nombre}${c.curva ? "" : "<small>Solo recta</small>"}</span></label>`).join("")}
      </div><p class="opt-hint">Colores de ejemplo <span class="tbd">[paleta real a confirmar por Massone]</span></p></fieldset>`;

    html += `<div class="field" style="margin-bottom:var(--s-3)">
        <label for="detalles">Detalles del pedido <span class="req">opcional</span></label>
        <textarea class="textarea" id="detalles" name="detalles" rows="3" aria-describedby="detalles-help detalles-count detalles-err" style="min-height:96px"></textarea>
        <div class="field-foot"><p class="help" id="detalles-help">Por ejemplo: cantidad, localidad de entrega o si necesitás otra profundidad. Hasta 40 palabras.</p><span class="counter" id="detalles-count">0 de 40 palabras</span></div>
        <p class="field-error" id="detalles-err">${ICON.alert}<span>Usá hasta 40 palabras. Para pedidos más largos, escribinos por WhatsApp.</span></p>
      </div>
      <div class="field">
        <label for="nombre">Tu nombre</label>
        <input class="input" id="nombre" name="nombre" autocomplete="name" aria-describedby="nombre-err" required>
        <p class="field-error" id="nombre-err">${ICON.alert}<span>Escribí tu nombre para que sepamos quién consulta.</span></p>
      </div>
      ${p.seccion === "modulares" ? `<label class="chip" style="margin-top:14px;display:inline-block"><input type="checkbox" name="volumen" value="1"><span>Compro por volumen (mayorista)</span></label>` : ""}
      <section class="summary" aria-labelledby="sum-h"><h2 id="sum-h">Tu elección</h2><dl id="sum"></dl></section>
      <div class="cta-row">
        <a class="btn" id="cta-wa" href="#" target="_blank" rel="noopener">${ICON.wa}Consultar por WhatsApp</a>
        <a class="btn btn-ghost" id="cta-mail" href="#">${ICON.mail}Enviar consulta por mail</a>
      </div>
      <p class="fine">Se abre WhatsApp con tu elección escrita. El sitio no cobra: el precio, el pago y la entrega se coordinan en la conversación.</p>
      <p class="visually-hidden" id="live" aria-live="polite"></p>
      </form>
      <section class="specs" aria-labelledby="specs-h"><h2 id="specs-h">Ficha técnica</h2><dl>
        <div><dt>Alto</dt><dd>${isPlacar ? "Según vano" : `${p.alto} cm`} <span class="tbd">[a confirmar]</span></dd></div>
        <div><dt>Profundidad</dt><dd>${isPlacar ? "Según vano" : `${p.prof} cm`} <span class="tbd">[a confirmar]</span></dd></div>
        <div><dt>Material</dt><dd><span class="tbd">[tipo de placa y espesor a confirmar]</span></dd></div>
        <div><dt>Fabricación</dt><dd>Por pedido. Plazo <span class="tbd">[a confirmar]</span></dd></div>
        <div><dt>Entrega</dt><dd>${isPlacar ? "Desarmado, para armar con destornillador" : p.seccion === "modulares" ? "Sin colocación" : "Sin instalación"}</dd></div>
      </dl></section>`;
    $("#pdp-info").innerHTML = html;

    const form = $("#opts");
    const setRadio = (name, v) => { const el = form.querySelector(`input[name="${name}"][value="${v}"]`); if (el) el.checked = true; };
    setRadio("ancho", cfg.ancho); setRadio("frente", cfg.frente); setRadio("interno", cfg.interno ? "1" : "0");
    setRadio("manija", cfg.manija); setRadio("term", cfg.term); setRadio("color", cfg.color);

    const live = $("#live");
    const label = {
      frente: (v) => (v === "puertas" ? "Puertas" : v === "cajones" ? "Cajones" : "Frente liso"),
      manija: (v) => ({ vista: "Vista", oculta: "Oculta", gola: "Gola" }[v]),
      term: (v) => (v === "curva" ? "Curva" : "Recta"),
      color: (v) => D.colores.find((c) => c.id === v).nombre
    };

    function words(s) { return s.trim() ? s.trim().split(/\s+/).length : 0; }

    function message() {
      const nombre = $("#nombre").value.trim();
      const lines = [`Hola, soy ${nombre || "[tu nombre]"}. Quiero consultar por este mueble de ${secName}:`, `- ${p.nombre}`];
      if (isPlacar) lines.push(`- Vano: ${cfg.vano.ancho} × ${cfg.vano.alto} × ${cfg.vano.prof} cm (ancho × alto × profundidad)`);
      else lines.push(`- Medida: ${cfg.ancho} cm`);
      if (p.frente.length > 1) lines.push(`- Frente: ${label.frente(cfg.frente).toLowerCase()}`);
      if (p.cajonInterno && cfg.frente !== "cajones") lines.push(`- Cajón interno: ${cfg.interno ? "sí" : "no"}`);
      if (p.manija.length) lines.push(`- Manija: ${label.manija(cfg.manija).toLowerCase()}`);
      lines.push(`- Terminación: ${label.term(cfg.term).toLowerCase()}`);
      lines.push(`- Color: ${label.color(cfg.color)}`);
      if (form.volumen && form.volumen.checked) lines.push(`- Compra por volumen (mayorista)`);
      const det = $("#detalles").value.trim();
      if (det) lines.push(`Detalles: ${det}`);
      return lines.join("\n");
    }

    function render() {
      // reglas: color sin curva, interno solo con puertas
      const curvaInput = form.querySelector('input[name="term"][value="curva"]');
      const hint = $("#term-hint");
      if (p.terminacion.includes("curva")) {
        const ok = colorOK(cfg.color);
        curvaInput.disabled = !ok;
        hint.className = ok ? "opt-hint" : "opt-hint warn";
        hint.textContent = ok
          ? "La terminación curva es el diseño propio de Massone: puntas redondeadas en el cuerpo y los frentes."
          : `${label.color(cfg.color)} no admite terminación curva. Para curva, elegí Blanco, Gris humo o Grafito.`;
      }
      if (p.cajonInterno && p.frente.length > 1) {
        const off = cfg.frente === "cajones";
        $$('input[name="interno"]', form).forEach((i) => { i.disabled = off && i.value === "1"; });
        if (off && cfg.interno) { cfg.interno = false; setRadio("interno", "0"); }
        $("#interno-hint").hidden = !off;
      }

      // valores seleccionados en las leyendas
      const sel = (k, v) => { const el = form.querySelector(`[data-sel="${k}"]`); if (el) el.textContent = v; };
      sel("ancho", `${cfg.ancho} cm`); sel("frente", label.frente(cfg.frente)); sel("interno", cfg.interno ? "Sí" : "No");
      if (cfg.manija) sel("manija", label.manija(cfg.manija)); sel("term", label.term(cfg.term)); sel("color", label.color(cfg.color));

      // resumen
      const rows = [["Mueble", p.nombre]];
      if (isPlacar) rows.push(["Vano", `${cfg.vano.ancho} × ${cfg.vano.alto} × ${cfg.vano.prof} cm`]);
      else rows.push(["Medida", `${cfg.ancho} cm`]);
      if (p.frente.length > 1) rows.push(["Frente", label.frente(cfg.frente)]);
      if (p.cajonInterno && cfg.frente !== "cajones") rows.push(["Cajón interno", cfg.interno ? "Sí" : "No"]);
      if (p.manija.length) rows.push(["Manija", label.manija(cfg.manija)]);
      rows.push(["Terminación", label.term(cfg.term)], ["Color", label.color(cfg.color)]);
      $("#sum").innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join("");

      // links
      const msg = message();
      $("#cta-wa").href = waLink(msg);
      $("#cta-mail").href = mailLink(`Consulta: ${p.nombre}${isPlacar ? "" : ` ${cfg.ancho} cm`}`, msg);

      // URL compartible
      const q = new URLSearchParams({ p: id });
      if (!isPlacar) q.set("ancho", cfg.ancho);
      q.set("frente", cfg.frente); if (cfg.manija) q.set("manija", cfg.manija); q.set("term", cfg.term); q.set("color", cfg.color);
      if (cfg.interno) q.set("interno", "1");
      history.replaceState(null, "", `?${q}`);
    }

    form.addEventListener("change", (e) => {
      const t = e.target;
      if (t.name === "ancho") cfg.ancho = +t.value;
      if (t.name === "frente") cfg.frente = t.value;
      if (t.name === "interno") cfg.interno = t.value === "1";
      if (t.name === "manija") cfg.manija = t.value;
      if (t.name === "term") cfg.term = t.value;
      if (t.name === "color") {
        cfg.color = t.value;
        if (cfg.term === "curva" && !colorOK(cfg.color)) {
          cfg.term = "recta"; setRadio("term", "recta");
          live.textContent = `Cambiamos la terminación a recta: ${label.color(cfg.color)} no admite curva.`;
        }
      }
      if (t.name && t.name.startsWith("v-")) {
        const v = Math.max(+t.min, Math.min(+t.max, +t.value || +t.min));
        cfg.vano[t.name.slice(2)] = v;
      }
      render();
    });
    form.addEventListener("input", (e) => {
      if (e.target.id === "detalles") {
        const n = words(e.target.value);
        const c = $("#detalles-count");
        c.textContent = `${n} de 40 palabras`;
        c.dataset.state = n > 40 ? "over" : n >= 34 ? "near" : "";
        const f = e.target.closest(".field");
        if (n <= 40 && f.dataset.invalid) { f.dataset.invalid = "false"; e.target.removeAttribute("aria-invalid"); }
      }
      if (e.target.id === "nombre" && e.target.value.trim()) {
        const f = e.target.closest(".field"); f.dataset.invalid = "false"; e.target.removeAttribute("aria-invalid");
      }
      const msg = message();
      $("#cta-wa").href = waLink(msg);
      $("#cta-mail").href = mailLink(`Consulta: ${p.nombre}`, msg);
    });

    function guard(e) {
      const nombre = $("#nombre"), det = $("#detalles");
      let first = null;
      if (!nombre.value.trim()) { nombre.closest(".field").dataset.invalid = "true"; nombre.setAttribute("aria-invalid", "true"); first = first || nombre; }
      if (words(det.value) > 40) { det.closest(".field").dataset.invalid = "true"; det.setAttribute("aria-invalid", "true"); first = first || det; }
      if (first) { e.preventDefault(); first.focus(); }
    }
    $("#cta-wa").addEventListener("click", guard);
    $("#cta-mail").addEventListener("click", guard);

    // galería de fotos: Ambiente (el mueble) · Detalle (canto curvo) · Manija (gola). Todas reemplazables.
    const amb = foto(id);
    const photo = $("#stage-photo");
    photo.src = amb.src; photo.alt = amb.alt;
    const tAmb = $("#thumb-ambiente");
    if (tAmb) tAmb.src = amb.src;
    const thumbs = $$(".thumbs button");
    const note = $("#stage-note");
    thumbs.forEach((b) => b.addEventListener("click", () => {
      if (b.getAttribute("aria-pressed") === "true") return;
      thumbs.forEach((x) => x.setAttribute("aria-pressed", x === b));
      note.textContent = b.dataset.note;
      const ti = b.querySelector("img");
      const v = b.dataset.vista === "ambiente" ? amb : { src: ti.dataset.full, alt: ti.dataset.alt };
      photo.closest(".stage").dataset.foto = b.dataset.foto;
      const swap = () => { photo.src = v.src; photo.alt = v.alt; photo.dataset.changing = "false"; };
      if (reduce) return swap();
      photo.dataset.changing = "true";
      setTimeout(swap, 140);
    }));

    render();
  }

  /* ---------------- Formulario de cotización ---------------- */
  function quoteMarkup() {
    $$("[data-quote-slot]").forEach((slot) => {
      const kind = slot.dataset.quoteSlot; // edificios | empresarial
      const obra = kind === "edificios";
      const err = (id) => `<p class="field-error" id="${id}-err">${ICON.alert}<span></span></p>`;
      slot.innerHTML = `
      <div data-quote-wrap>
        <form class="form" data-quote="${kind}" novalidate aria-labelledby="cotizar-h">
          <div class="error-summary" role="alert" tabindex="-1" aria-labelledby="${kind}-sum-h"><h3 id="${kind}-sum-h">Faltan datos</h3><ul></ul></div>
          <div class="row-2">
            <div class="field"><label for="${kind}-nombre">Nombre</label><input class="input" id="${kind}-nombre" name="nombre" autocomplete="given-name" aria-describedby="${kind}-nombre-err">${err(`${kind}-nombre`)}</div>
            <div class="field"><label for="${kind}-apellido">Apellido</label><input class="input" id="${kind}-apellido" name="apellido" autocomplete="family-name" aria-describedby="${kind}-apellido-err">${err(`${kind}-apellido`)}</div>
          </div>
          <div class="field"><label for="${kind}-empresa">${obra ? "Constructora, obra o de dónde nos escribís" : "Empresa o de dónde nos escribís"}</label>
            <input class="input" id="${kind}-empresa" name="empresa" autocomplete="organization" aria-describedby="${kind}-empresa-help ${kind}-empresa-err">
            <p class="help" id="${kind}-empresa-help">${obra ? "La usamos solo para responderte. No publicamos nombres de constructoras." : "Por ejemplo: estudio de arquitectura, oficina, recomendación."}</p>${err(`${kind}-empresa`)}</div>
          <div class="field"><label for="${kind}-contacto">Mail o teléfono</label>
            <input class="input" id="${kind}-contacto" name="contacto" autocomplete="email" spellcheck="false" aria-describedby="${kind}-contacto-err">${err(`${kind}-contacto`)}</div>
          <div class="field"><label for="${kind}-descripcion">${obra ? "Contanos de la obra" : "Contanos del proyecto"}</label>
            <textarea class="textarea" id="${kind}-descripcion" name="descripcion" maxlength="1000" aria-describedby="${kind}-desc-help ${kind}-desc-count ${kind}-descripcion-err"></textarea>
            <div class="field-foot"><p class="help" id="${kind}-desc-help">${obra ? "Cantidad de unidades, qué muebles necesitás (cocinas, placares, vestidores) y etapa de la obra." : "Qué espacios son (recepción, puestos de trabajo, coffee point), metros aproximados y plazos."}</p><span class="counter" id="${kind}-desc-count">0 de 1000 caracteres</span></div>
            ${err(`${kind}-descripcion`)}</div>
          <div class="field" data-field="adjuntos">
            <span class="label" id="${kind}-adj-l">Planos o renders <span class="req">opcional</span></span>
            <div class="drop">
              ${ICON.upload}
              <strong>Arrastrá los archivos o elegilos desde tu equipo</strong>
              <span>PDF, DWG, DXF, SKP, JPG o PNG. Hasta 5 archivos de 15&nbsp;MB <span class="tbd">[límite a confirmar]</span></span>
              <input type="file" id="${kind}-adjuntos" multiple accept=".pdf,.dwg,.dxf,.skp,.jpg,.jpeg,.png" aria-labelledby="${kind}-adj-l" aria-describedby="${kind}-adjuntos-err">
            </div>
            <ul class="files" aria-live="polite"></ul>
            ${err(`${kind}-adjuntos`)}
          </div>
          <div class="form-actions">
            <button class="btn" type="submit">Enviar consulta</button>
            <p>Llega al mail de Massone con los adjuntos. Respondemos por mail o WhatsApp.</p>
          </div>
        </form>
        <div class="sent" aria-live="polite">
          <svg class="sent-mark" viewBox="0 0 64 64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="20" ry="20" fill="none" stroke="#AE8C37" stroke-width="2"/><path d="M19 33l9 9 18-20" fill="none" stroke="#1E3152" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="60"/></svg>
          <h3 tabindex="-1">Consulta enviada</h3>
          <p>La recibimos con estos datos. Te respondemos por mail o WhatsApp en <span class="tbd">[plazo de respuesta a confirmar]</span>.</p>
          <dl></dl>
          <div class="form-actions"><button class="btn btn-ghost" type="button" data-again>Enviar otra consulta</button></div>
        </div>
      </div>`;
    });
  }

  function quoteForms() {
    $$("form[data-quote]").forEach((form) => {
      const wrap = form.closest("[data-quote-wrap]");
      const sent = $(".sent", wrap);
      const summary = $(".error-summary", form);
      const desc = form.querySelector("textarea[name=descripcion]");
      const counter = form.querySelector(".counter");
      const max = +desc.getAttribute("maxlength");
      const fileInput = form.querySelector("input[type=file]");
      const fileList = form.querySelector(".files");
      const drop = form.querySelector(".drop");
      let files = [];
      const MAX_FILES = 5, MAX_MB = 15;
      const mb = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });
      let dirty = false;
      form.addEventListener("input", () => { dirty = true; });
      window.addEventListener("beforeunload", (e) => { if (dirty && !form.hidden) { e.preventDefault(); e.returnValue = ""; } });

      const updateCount = () => {
        const n = desc.value.length;
        counter.textContent = `${n} de ${max} caracteres`;
        counter.dataset.state = n >= max ? "over" : n >= max * 0.9 ? "near" : "";
      };
      desc.addEventListener("input", updateCount); updateCount();

      const renderFiles = () => {
        fileList.innerHTML = files.map((f, i) => `<li><span>${esc(f.name)}<small>${mb.format(f.size / 1048576)}&nbsp;MB</small></span><button type="button" data-rm="${i}" aria-label="Quitar ${esc(f.name)}">Quitar</button></li>`).join("");
      };
      const addFiles = (list) => {
        const fileErr = form.querySelector("[data-field=adjuntos]");
        let msg = "";
        Array.from(list).forEach((f) => {
          const ok = /\.(pdf|dwg|dxf|jpe?g|png|skp)$/i.test(f.name);
          if (!ok) msg = `${f.name} no es un formato aceptado. Subí PDF, DWG, DXF, SKP, JPG o PNG.`;
          else if (f.size > MAX_MB * 1048576) msg = `${f.name} pesa más de ${MAX_MB}\u00a0MB. Comprimilo o mandalo por mail.`;
          else if (files.length >= MAX_FILES) msg = `Podés adjuntar hasta ${MAX_FILES} archivos. Quitá uno para sumar otro.`;
          else files.push(f);
        });
        fileErr.dataset.invalid = msg ? "true" : "false";
        $(".field-error span", fileErr).textContent = msg;
        renderFiles();
      };
      fileInput.addEventListener("change", () => { addFiles(fileInput.files); fileInput.value = ""; });
      fileList.addEventListener("click", (e) => {
        const b = e.target.closest("[data-rm]"); if (!b) return;
        files.splice(+b.dataset.rm, 1); renderFiles(); fileInput.focus();
      });
      ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.dataset.over = "true"; }));
      ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.dataset.over = "false"; }));
      drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));

      const rules = [
        { name: "nombre", test: (v) => v.trim().length > 0, msg: "Escribí tu nombre." },
        { name: "apellido", test: (v) => v.trim().length > 0, msg: "Escribí tu apellido." },
        { name: "empresa", test: (v) => v.trim().length > 1, msg: "Contanos de qué empresa u obra nos escribís." },
        { name: "contacto", test: (v) => /^\S+@\S+\.\S+$/.test(v.trim()) || v.replace(/\D/g, "").length >= 8, msg: "Dejá un mail o un teléfono con código de área." },
        { name: "descripcion", test: (v) => v.trim().length >= 20, msg: "Describí el pedido en al menos 20 caracteres." }
      ];

      const setInvalid = (el, msg) => {
        const f = el.closest(".field");
        f.dataset.invalid = msg ? "true" : "false";
        if (msg) { el.setAttribute("aria-invalid", "true"); $(".field-error span", f).textContent = msg; }
        else el.removeAttribute("aria-invalid");
      };
      // revalida en vivo solo los campos que ya marcaron error
      form.addEventListener("input", (e) => {
        const r = rules.find((x) => x.name === e.target.name);
        if (r && e.target.getAttribute("aria-invalid") === "true" && r.test(e.target.value)) setInvalid(e.target, "");
      });

      function reset() {
        dirty = false;
        form.reset(); files = []; renderFiles(); updateCount();
        rules.forEach((r) => setInvalid(form.elements[r.name], ""));
        form.querySelector("[data-field=adjuntos]").dataset.invalid = "false";
        summary.dataset.show = "false";
        form.hidden = false; sent.dataset.show = "false";
      }

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const errs = [];
        rules.forEach((r) => {
          const el = form.elements[r.name];
          const ok = r.test(el.value);
          setInvalid(el, ok ? "" : r.msg);
          if (!ok) errs.push(r);
        });
        if (errs.length) {
          $("ul", summary).innerHTML = errs.map((r) => `<li><a href="#${form.elements[r.name].id}">${r.msg}</a></li>`).join("");
          $("h3", summary).textContent = errs.length === 1 ? "Falta 1 dato" : `Faltan ${errs.length} datos`;
          summary.dataset.show = "true";
          summary.focus();
          return;
        }
        summary.dataset.show = "false";
        const btn = form.querySelector("[type=submit]");
        const txt = btn.textContent;
        btn.disabled = true; btn.textContent = "Enviando…";
        setTimeout(() => {
          btn.disabled = false; btn.textContent = txt;
          const v = (n) => esc(form.elements[n].value.trim());
          $("dl", sent).innerHTML = `
            <dt>Nombre</dt><dd>${v("nombre")} ${v("apellido")}</dd>
            <dt>Empresa u obra</dt><dd>${v("empresa")}</dd>
            <dt>Contacto</dt><dd>${v("contacto")}</dd>
            <dt>Adjuntos</dt><dd>${files.length ? files.map((f) => esc(f.name)).join(", ") : "Sin adjuntos"}</dd>`;
          form.hidden = true; sent.dataset.show = "true"; dirty = false;
          $("h3", sent).focus();
        }, 700);
      });
      summary.addEventListener("click", (e) => {
        const a = e.target.closest("a"); if (!a) return;
        e.preventDefault(); const el = $(a.getAttribute("href")); el.focus(); el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
      });
      $("[data-again]", sent).addEventListener("click", () => { reset(); form.elements.nombre.focus(); });

      // panel de prototipo: forzar estados
      form._demo = {
        empty: () => { reset(); wrap.scrollIntoView({ block: "start" }); },
        error: () => { reset(); form.elements.nombre.value = "Ale"; wrap.scrollIntoView({ block: "start" }); form.requestSubmit(); },
        sent: () => {
          reset();
          form.elements.nombre.value = "Alejo"; form.elements.apellido.value = "Massone";
          form.elements.empresa.value = "Obra en [dirección a confirmar]"; form.elements.contacto.value = "obra@ejemplo.com";
          desc.value = "Cocinas y placares para 24 departamentos de 2 ambientes. Adjunto planos de planta tipo."; updateCount();
          files = [{ name: "planta-tipo.pdf", size: 2.4 * 1048576 }]; renderFiles();
          wrap.scrollIntoView({ block: "start" }); form.requestSubmit();
        }
      };
    });
  }

  /* ---------------- Panel de prototipo ---------------- */
  function protoPanel() {
    const forms = $$("form[data-quote]");
    const el = document.createElement("details");
    el.className = "proto";
    el.innerHTML = `<summary>Prototipo v1</summary><div class="proto-body">
      <p>Los textos marcados <span class="tbd">[así]</span> son datos que tiene que pasar Massone.</p>
      ${forms.length ? `<p>Ver el formulario en estado:</p><div class="row">
        <button type="button" data-st="empty">Vacío</button><button type="button" data-st="error">Con error</button><button type="button" data-st="sent">Enviado</button></div>` : ""}
      <div class="row"><a href="sistema.html">Hoja de diseño</a><a href="sistema.html#nombres">Nombres para Edificios</a><a href="sistema.html#preguntas">Preguntas</a></div>
    </div>`;
    document.body.appendChild(el);
    $$("[data-st]", el).forEach((b) => b.addEventListener("click", () => forms[0]._demo[b.dataset.st]()));
  }

  /* ---------------- Portada: la foto se abre como un corte de CNC (único momento orquestado) ----------------
     Un barrido de izquierda a derecha, con el filo dorado de la fresa en el borde, mientras la foto se asienta.
     Espera a que la foto cargue. Con "reducir movimiento" la clase corte-on no se agrega y la foto está entera desde el inicio. */
  function corte() {
    const el = $("[data-corte]");
    if (!el || !document.documentElement.classList.contains("corte-on")) return;
    const im = el.querySelector("img");
    let hecho = false;
    const abrir = () => { if (hecho) return; hecho = true; requestAnimationFrame(() => el.classList.add("is-in")); };
    if (!im || (im.complete && im.naturalWidth)) abrir();
    else { im.addEventListener("load", abrir, { once: true }); im.addEventListener("error", abrir, { once: true }); setTimeout(abrir, 1200); }
  }

  chrome();
  $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; if (!a.querySelector("svg")) a.insertAdjacentHTML("afterbegin", ICON.wa); });
  quoteMarkup();
  catalogs();
  product();
  quoteForms();
  protoPanel();
  corte();
})();
