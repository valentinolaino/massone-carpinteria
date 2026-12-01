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

  /* ---------------- Dibujo paramétrico del mueble ----------------
     Vista frontal en escala: 1 cm = 2 unidades. Las cotas muestran medidas reales. */
  function drawFurniture(id, cfg, opts = {}) {
    const p = D.productos[id];
    const k = 2;
    const isPlacar = p.tipo === "placar";
    const W = isPlacar ? cfg.vano.ancho : cfg.ancho;
    const H = isPlacar ? cfg.vano.alto : p.alto;
    const maxW = isPlacar ? Math.max(W, 120) : Math.max(...p.medidas);
    const cotas = opts.cotas !== false;
    const padL = cotas ? 56 : 8, padB = cotas ? 52 : 8, padT = isPlacar ? 24 : 12, padR = isPlacar ? 24 : 10;
    const vbW = maxW * k + padL + padR + (isPlacar ? 20 : 0);
    const vbH = H * k + padT + padB + (isPlacar ? 10 : 0);
    const x0 = padL + (maxW - W) * k / 2 + (isPlacar ? 10 : 0);
    const y0 = padT + (isPlacar ? 10 : 0);
    const w = W * k, h = H * k;
    const col = D.colores.find((c) => c.id === cfg.color) || D.colores[0];
    const dark = ["grafito", "nogal"].includes(col.id);
    const inner = dark ? "rgba(247,245,240,.55)" : "rgba(30,49,82,.55)";
    const curva = cfg.term === "curva";
    const r = curva ? Math.min(16 * k, h / 4, w / 4) : 1.5;
    const colgante = id === "alto";
    const plinth = colgante || isPlacar ? 0 : 6 * k;
    const t = 1.8 * k; // canto de placa 18 mm
    let s = "";

    // vano del placar
    if (isPlacar) {
      s += `<rect x="${x0 - 8}" y="${y0 - 8}" width="${w + 16}" height="${h + 8}" fill="none" stroke="#AE8C37" stroke-width="1.4" stroke-dasharray="6 5"/>`;
      s += `<text x="${x0 + w + 4}" y="${y0 - 12}" class="cota-text" text-anchor="end" style="font-size:12px;fill:#6E5720">vano</text>`;
    }

    // cuerpo
    s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h - plinth}" rx="${r}" fill="${col.hex}" stroke="#1E3152" stroke-width="2"/>`;
    if (plinth) s += `<rect x="${x0 + 3 * k}" y="${y0 + h - plinth}" width="${w - 6 * k}" height="${plinth}" fill="#1E3152" opacity=".85"/>`;

    // recepción: tapa superior
    if (p.frente[0] === "liso") {
      s += `<rect x="${x0 - 3 * k}" y="${y0 - 3 * k}" width="${w + 6 * k}" height="${3 * k}" rx="${curva ? 3 * k : 1}" fill="${col.hex}" stroke="#1E3152" stroke-width="2"/>`;
    }

    // área de frentes
    const fx = x0 + t, fy = y0 + t, fw = w - 2 * t;
    let fh = h - plinth - 2 * t;
    let topY = fy;
    if (cfg.manija === "gola" && p.frente[0] !== "liso") {
      s += `<rect x="${fx}" y="${fy}" width="${fw}" height="${3 * k}" fill="#1E3152" opacity=".8"/>`;
      topY = fy + 3 * k; fh -= 3 * k;
    }
    const gap = 0.6;
    const nCols = isPlacar ? Math.max(2, Math.round(W / 50)) : W <= 60 ? 1 : W <= 120 ? 2 : 3;
    const fr = (x, y, ww, hh) => `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="${curva ? 2.5 : 0.5}" fill="none" stroke="${inner}" stroke-width="1.2"/>`;
    const handleV = (x, y) => `<rect x="${x - 1.5}" y="${y}" width="3" height="${Math.min(18 * k, fh * 0.25)}" rx="1.5" fill="#1E3152"/>`;
    const handleH = (cx, y, ww) => `<rect x="${cx - ww / 2}" y="${y}" width="${ww}" height="3" rx="1.5" fill="#1E3152"/>`;

    if (p.frente[0] === "liso") {
      s += fr(fx, topY, fw, fh);
      if (cfg.interno) s += `<rect x="${fx + fw * 0.55}" y="${topY + fh * 0.35}" width="${fw * 0.38}" height="${fh * 0.25}" fill="none" stroke="${inner}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
    } else if (cfg.frente === "cajones") {
      const rows = p.filas || (H <= 55 ? 1 : H <= 80 ? 4 : 3);
      const drawerH = p.hueco ? fh * 0.42 : fh / rows;
      const cw = (fw - gap * (nCols - 1)) / nCols;
      for (let c = 0; c < nCols; c++) {
        for (let rI = 0; rI < (p.hueco ? 1 : rows); rI++) {
          const x = fx + c * (cw + gap), y = topY + rI * drawerH;
          s += fr(x + 0.6, y + 0.6, cw - 1.2, drawerH - 1.2);
          if (cfg.manija === "vista") s += handleH(x + cw / 2, y + Math.min(10 * k, drawerH * 0.28), Math.min(24 * k, cw * 0.4));
        }
      }
      if (p.hueco) {
        s += `<rect x="${fx + 1}" y="${topY + drawerH + 2}" width="${fw - 2}" height="${fh - drawerH - 3}" fill="#1E3152" opacity=".14"/>`;
      }
    } else {
      // puertas
      const cw = (fw - gap * (nCols - 1)) / nCols;
      for (let c = 0; c < nCols; c++) {
        const x = fx + c * (cw + gap);
        s += fr(x + 0.6, topY + 0.6, cw - 1.2, fh - 1.2);
        if (cfg.manija === "vista") {
          const leftSide = nCols > 1 && c % 2 === 1;
          const hx = leftSide ? x + 6 * k : x + cw - 6 * k;
          const hy = colgante ? topY + fh - Math.min(18 * k, fh * 0.25) - 8 * k : topY + Math.min(10 * k, fh * 0.12);
          s += handleV(hx, hy);
        }
      }
      if (cfg.interno) {
        const cw1 = cw - 12 * k;
        s += `<rect x="${fx + 6 * k}" y="${topY + fh * 0.62}" width="${cw1}" height="${Math.min(16 * k, fh * 0.2)}" fill="none" stroke="${inner}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
      }
    }

    // cotas (el texto escala con el dibujo para leerse igual en muebles altos)
    const fs = Math.round(opts.small ? Math.max(16, vbH / 16) : Math.max(13, vbH / 26));
    if (cotas) {
      const cy = y0 + h + 26;
      s += `<g class="cota" stroke="#AE8C37" stroke-width="1.2">
        <line x1="${x0}" y1="${cy}" x2="${x0 + w}" y2="${cy}"/>
        <line x1="${x0}" y1="${cy - 7}" x2="${x0}" y2="${cy + 7}"/><line x1="${x0 + w}" y1="${cy - 7}" x2="${x0 + w}" y2="${cy + 7}"/>
        <line x1="${x0 - 4}" y1="${cy + 4}" x2="${x0 + 4}" y2="${cy - 4}"/><line x1="${x0 + w - 4}" y1="${cy + 4}" x2="${x0 + w + 4}" y2="${cy - 4}"/>
      </g>
      <text x="${x0 + w / 2}" y="${cy + 20}" text-anchor="middle" class="cota-text" style="font-size:${fs}px">${W} cm</text>`;
      const cx = x0 - 24;
      s += `<g class="cota" stroke="#AE8C37" stroke-width="1.2">
        <line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + h}"/>
        <line x1="${cx - 7}" y1="${y0}" x2="${cx + 7}" y2="${y0}"/><line x1="${cx - 7}" y1="${y0 + h}" x2="${cx + 7}" y2="${y0 + h}"/>
      </g>
      <text x="${cx - 8}" y="${y0 + h / 2}" text-anchor="middle" class="cota-text" transform="rotate(-90 ${cx - 8} ${y0 + h / 2})" style="font-size:${fs}px">${H} cm</text>`;
    }

    const label = opts.label || `Dibujo frontal: ${p.nombre}, ${W} cm de ancho por ${H} cm de alto`;
    return `<svg viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  }
  window.MASSONE.draw = drawFurniture;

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
        const cfg = defaultCfg(p);
        const medidas = p.tipo === "placar" ? "A medida del vano" : p.medidas.length > 1 ? `${p.medidas.join(", ")} cm` : `${p.medidas[0]} cm`;
        const tag = p.tipo === "placar" ? "Va desarmado" : p.seccion === "modulares" ? "Módulo estándar" : "Sin instalación";
        return `<li><a class="card" href="producto.html?p=${id}">
          <div class="card-draw"><span class="card-tag">${tag}</span>${drawFurniture(id, cfg, { small: true, label: `Dibujo de ${p.nombre}` })}</div>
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
    const stage = $("#stage-svg");
    if (!isPlacar && p.alto / Math.max(...p.medidas) < 0.6) stage.parentElement.dataset.low = "true";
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

    function render(animate) {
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

      // dibujo
      const draw = () => { stage.innerHTML = drawFurniture(id, cfg); };
      if (animate && !reduce) {
        stage.dataset.changing = "true";
        setTimeout(() => { draw(); stage.dataset.changing = "false"; }, 120);
      } else draw();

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
      render(["ancho", "frente", "interno", "manija", "term", "color", "v-ancho", "v-alto"].includes(t.name));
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

    // miniaturas (galería)
    const thumbs = $$(".thumbs button");
    const note = $("#stage-note");
    thumbs.forEach((b) => b.addEventListener("click", () => {
      thumbs.forEach((x) => x.setAttribute("aria-pressed", x === b));
      note.textContent = b.dataset.note;
    }));

    render(false);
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

  /* ---------------- Portada: la CNC corta la placa (único momento orquestado) ---------------- */
  function placa() {
    const svg = $("#placa");
    if (!svg) return;
    const pieces = $$(".piece", svg);
    const labels = $$(".piece-label, .piece-fill", svg);
    if (reduce) return;
    pieces.forEach((p) => { p.style.strokeDasharray = "1"; p.style.strokeDashoffset = "1"; });
    labels.forEach((l) => { l.style.opacity = "0"; });
    let t = 250;
    pieces.forEach((p, i) => {
      const d = 260 + (i % 2 ? 40 : 0);
      p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: d, delay: t, easing: "cubic-bezier(0.77, 0, 0.175, 1)", fill: "forwards" });
      const lab = $$(`[data-i="${i}"]`, svg);
      lab.forEach((l) => l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: t + d - 60, easing: "ease-out", fill: "forwards" }));
      t += d * 0.62;
    });
  }

  chrome();
  $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; if (!a.querySelector("svg")) a.insertAdjacentHTML("afterbegin", ICON.wa); });
  quoteMarkup();
  catalogs();
  product();
  quoteForms();
  protoPanel();
  placa();
})();
