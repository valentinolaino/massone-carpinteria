/* Carpintería Massone · Prototipo v3 · "El muestrario" */
(function () {
  "use strict";
  const M = window.MASSONE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const color = (id) => M.colors.find((c) => c.id === id) || M.colors[0];
  const manija = (id) => M.manijas.find((m) => m.id === id);
  const punta = (id) => M.puntas.find((p) => p.id === id);
  const swatchStyle = (c) => `--c:${c.hex}`;
  const vetaCls = (c) => (c.veta ? " veta" : "");

  /* ------------------------------------------------------------------
     1. Juego de muestras guardado (vive solo en la sesión)
     ------------------------------------------------------------------ */
  const KEY = "massone-muestras";
  const tray = {
    get() { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { return []; } },
    set(v) { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch {} renderTray(); },
    has(k, id) { return this.get().some((x) => x.k === k && x.id === id); },
    toggle(k, id) {
      const v = this.get();
      const i = v.findIndex((x) => x.k === k && x.id === id);
      if (i >= 0) v.splice(i, 1); else v.push({ k, id });
      this.set(v);
    }
  };
  const itemName = (x) => (x.k === "color" ? color(x.id).name : x.k === "manija" ? manija(x.id).name : punta(x.id).name);
  const itemKind = (x) => ({ color: "Color de placa", manija: "Manija", punta: "Terminación" }[x.k]);

  /* Íconos dibujados (un solo trazo) */
  const ICON = {
    vista: '<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="6" y="4" width="52" height="36" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="20" y="11" width="24" height="3" rx="1.5" fill="currentColor"/></svg>',
    oculta: '<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M6 4h18q8 7 16 0h18v36H6z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    gola: '<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="6" y="4" width="52" height="36" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="6" y="4" width="52" height="6" fill="currentColor" opacity=".55"/></svg>',
    recta: '<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="8" y="5" width="48" height="34" rx="0.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    curva: '<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="8" y="5" width="48" height="34" rx="11" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    puertas: '<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="6" y="4" width="52" height="36" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M32 4v36" stroke="currentColor" stroke-width="1.4"/></svg>',
    cajones: '<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="6" y="4" width="52" height="36" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 16h52M6 28h52" stroke="currentColor" stroke-width="1.4"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>',
    fan: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="6" width="8" height="14" rx="1"/><path d="M9 5.5l6-2 4 13-6 2"/></g></svg>',
    tray: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="4" width="14" height="16" rx="1.5"/><circle cx="8.5" cy="7.5" r="1"/></g></svg>'
  };

  /* ------------------------------------------------------------------
     2. Encabezado, dock de celular, paneles y pie
     ------------------------------------------------------------------ */
  const NAV = [
    { id: "edificios", name: "Obra nueva", href: "edificios.html", chip: "lino" },
    { id: "empresarial", name: "Empresarial", href: "empresarial.html", chip: "grafito" },
    { id: "modulares", name: "Modulares y placares", href: "modulares.html", chip: "blanco" },
    { id: "home", name: "Massone Home", href: "home.html", chip: "roble" }
  ];
  const page = document.body.dataset.page || "index";
  const cur = (id) => (id === page ? ' aria-current="page"' : "");
  const chip = (id) => { const c = color(id); return `<i class="chipm${vetaCls(c)}" style="background-color:${c.hex}" aria-hidden="true"></i>`; };
  const brand = '<a class="brand" href="index.html"><img src="assets/isotipo.png" alt="" width="250" height="160"><span translate="no">Carpintería<br>Massone</span><span class="sr-only">: portada</span></a>';

  const head = $("#head");
  if (head) {
    head.outerHTML = `<header class="head"><div class="wrap">${brand}
      <nav class="nav" aria-label="Secciones"><ul>${NAV.map((n) => `<li><a href="${n.href}"${cur(n.id)}>${chip(n.chip)}${n.name}</a></li>`).join("")}</ul></nav>
      <div class="head-actions">
        <a class="btn btn--line" href="terminaciones.html"${cur("terminaciones")}>Terminaciones</a>
        <button class="btn btn--line tray-btn" type="button" data-open="tray">Mis muestras <span class="count" data-n="0">0</span></button>
      </div></div></header>
      <nav class="dock" aria-label="Accesos rápidos">
        <button type="button" data-open="menu">${ICON.menu}Secciones</button>
        <a href="terminaciones.html"${cur("terminaciones")}>${ICON.fan}Terminaciones</a>
        <button type="button" data-open="tray" class="tray-btn">${ICON.tray}<span>Mis muestras</span><span class="count" data-n="0">0</span></button>
      </nav>
      <dialog class="panel" id="menu" aria-labelledby="menu-t"><div class="panel-in">
        <div class="panel-head"><h2 id="menu-t">Secciones</h2><button class="btn btn--line" type="button" data-close>Cerrar</button></div>
        <ul class="menu-list">
          <li><a href="index.html"${cur("index")}>Portada</a></li>
          ${NAV.map((n) => `<li><a href="${n.href}"${cur(n.id)}>${chip(n.chip)}${n.name}</a></li>`).join("")}
          <li><a href="terminaciones.html"${cur("terminaciones")}>Explorar terminaciones</a></li>
          <li><a href="contacto.html"${cur("contacto")}>Contacto</a></li>
        </ul>
        <a class="btn" href="edificios.html#cotizar">Pedir cotización</a>
      </div></dialog>
      <dialog class="panel" id="tray" aria-labelledby="tray-t"><div class="panel-in">
        <div class="panel-head"><h2 id="tray-t">Mis muestras</h2><button class="btn btn--line" type="button" data-close>Cerrar</button></div>
        <p class="small muted">Las muestras que guardás quedan acá mientras navegás. No se guardan en ningún lado: se borran al cerrar el navegador.</p>
        <ul class="tray-list" aria-live="polite"></ul>
        <div class="tray-actions" style="display:grid;gap:10px;margin-top:auto">
          <a class="btn" id="tray-wa" target="_blank" rel="noopener">${ICON.wa}Consultar estas muestras</a>
          <a class="btn btn--line" href="edificios.html#cotizar">Sumarlas a un pedido de cotización</a>
        </div>
      </div></dialog>`;

    // Paneles: entran desde el costado (abajo en celular)
    const openPanel = (dlg) => {
      if (!reduce) dlg.classList.add("is-enter");
      dlg.showModal();
      void dlg.offsetHeight;
      dlg.classList.remove("is-enter");
    };
    const closePanel = (dlg) => {
      if (reduce) return dlg.close();
      dlg.classList.add("is-closing");
      setTimeout(() => { dlg.classList.remove("is-closing"); dlg.close(); }, 200);
    };
    $$("[data-open]").forEach((b) => b.addEventListener("click", () => openPanel($("#" + b.dataset.open))));
    $$("dialog.panel").forEach((dlg) => {
      $("[data-close]", dlg).addEventListener("click", () => closePanel(dlg));
      dlg.addEventListener("cancel", (e) => { e.preventDefault(); closePanel(dlg); });
      dlg.addEventListener("click", (e) => { if (e.target === dlg) closePanel(dlg); });
    });
  }

  function trayMiniature(x) {
    if (x.k === "color") { const c = color(x.id); return `<span class="muestra${vetaCls(c)}" style="${swatchStyle(c)}" aria-hidden="true"></span>`; }
    return `<span class="muestra${x.id === "recta" ? " is-recta" : ""}" style="--c:#fff;display:grid;place-items:center" aria-hidden="true">${ICON[x.id].replace('viewBox', 'width="40" height="28" viewBox')}</span>`;
  }
  function renderTray() {
    const v = tray.get();
    $$(".count").forEach((c) => { c.textContent = v.length; c.dataset.n = v.length; });
    $$(".tray-btn").forEach((b) => b.setAttribute("aria-label", `Mis muestras: ${v.length} guardada${v.length === 1 ? "" : "s"}`));
    const list = $(".tray-list");
    if (list) {
      list.innerHTML = v.length
        ? v.map((x, i) => `<li>${trayMiniature(x)}<span><b>${esc(itemName(x))}</b><br><span class="xsmall muted">${itemKind(x)}</span></span><button class="btn-x" type="button" data-rm="${i}">Quitar<span class="sr-only"> ${esc(itemName(x))}</span></button></li>`).join("")
        : '<li class="tray-empty">Todavía no guardaste muestras. En <a href="terminaciones.html">Terminaciones</a> tocá “Guardar muestra”.</li>';
      const wa = $("#tray-wa");
      const msg = ["Hola, me interesan estas muestras:"].concat(v.map((x) => `- ${itemKind(x)}: ${itemName(x)}`)).join("\n");
      wa.href = `https://wa.me/${M.wa}?text=${encodeURIComponent(msg)}`;
      wa.hidden = !v.length;
    }
    $$("[data-save]").forEach((b) => {
      const [k, id] = b.dataset.save.split(":");
      const on = tray.has(k, id);
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? "Guardada" : "Guardar muestra";
    });
    document.dispatchEvent(new CustomEvent("tray-change"));
  }
  document.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-rm]");
    if (rm) { const v = tray.get(); v.splice(+rm.dataset.rm, 1); tray.set(v); }
    const sv = e.target.closest("[data-save]");
    if (sv) { const [k, id] = sv.dataset.save.split(":"); tray.toggle(k, id); }
  });

  const foot = $("#foot");
  if (foot) foot.outerHTML = `<footer class="wrap"><div class="foot">
    <p>Carpintería Massone · carpintería mecánica. Fabricamos por pedido, en unos 15 días. <a href="contacto.html">Contacto</a></p>
    <p>Prototipo v3 “El muestrario” · <a href="hoja.html">Hoja de diseño, nombres y preguntas</a></p></div></footer>`;

  /* ------------------------------------------------------------------
     3. Pintor de muebles (elevación coloreada, sin cotas)
     ------------------------------------------------------------------ */
  let uid = 0;
  function paint(p, o, maxW) {
    const c = color(o.color);
    const W = o.w, H = p.h, z = p.zocalo || 0, bodyH = H - z;
    const MW = maxW || W;
    const pad = 4;
    const vbW = MW + pad * 2, vbH = H + pad * 2 + 2;
    const ox = pad + (MW - W) / 2, oy = pad;
    const curva = o.punta === "curva";
    const rb = curva ? 5 : 0.3, rf = curva ? 3.2 : 0.2;
    const id = "v" + (++uid);
    const fill = c.veta ? `url(#${id})` : c.hex;
    const line = "rgba(30,40,55,0.42)";
    let defs = c.veta ? `<defs><pattern id="${id}" width="9" height="${H}" patternUnits="userSpaceOnUse"><rect width="9" height="${H}" fill="${c.hex}"/><path d="M2 0v${H}M6.5 0v${H}" stroke="rgba(60,35,10,0.18)" stroke-width="0.5"/></pattern></defs>` : "";
    let s = `<g class="fronts" transform="translate(${ox} ${oy})">`;
    // sombra en el piso
    s += `<ellipse cx="${W / 2}" cy="${H + 0.6}" rx="${W * 0.52}" ry="1.6" fill="rgba(70,50,25,0.14)"/>`;
    if (z) s += `<rect x="3" y="${bodyH}" width="${W - 6}" height="${z}" fill="${c.hex}"/><rect x="3" y="${bodyH}" width="${W - 6}" height="${z}" fill="rgba(0,0,0,0.32)"/>`;
    s += `<rect x="0" y="0" width="${W}" height="${bodyH}" rx="${rb}" fill="${fill}" stroke="${line}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    const t = 1.8, g = 0.6, fx = t, fy = t, fw = W - 2 * t, fh = bodyH - 2 * t;
    const handle = (x, y, w, h, vertical, side) => {
      if (p.nomanija) return "";
      if (o.manija === "vista") {
        if (vertical) { const hx = side === "left" ? x + 3 : x + w - 4.4; const hy = p.kind === "wall" ? y + h - 16 : y + Math.min(5, h * 0.12); return `<rect x="${hx}" y="${hy}" width="1.4" height="${Math.min(12, h * 0.4)}" rx="0.7" fill="#5E636B"/>`; }
        return `<rect x="${x + w / 2 - 7}" y="${y + Math.min(3.5, h * 0.2)}" width="14" height="1.4" rx="0.7" fill="#5E636B"/>`;
      }
      if (o.manija === "oculta") {
        const cx = vertical ? (side === "left" ? x + 6 : x + w - 6) : x + w / 2;
        return `<path d="M${cx - 4.5} ${y}Q${cx} ${y + 3.4} ${cx + 4.5} ${y}Z" fill="rgba(0,0,0,0.35)"/>`;
      }
      return "";
    };
    const front = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rf}" fill="${fill}" stroke="${line}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    const gola = o.manija === "gola" && !p.nomanija;
    if (p.kind === "desk") {
      s += `<rect x="-2" y="-0.5" width="${W + 4}" height="3" rx="${Math.min(rb, 1.4)}" fill="${fill}" stroke="${line}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    } else if (o.frente === "cajones") {
      let cols, rows;
      if (fh < 45) { rows = 1; cols = Math.max(1, Math.round(W / 60)); } else { rows = fh < 60 ? 2 : 3; cols = W >= 120 ? 2 : 1; }
      const cw = (fw - g * (cols - 1)) / cols, ch = (fh - g * (rows - 1)) / rows;
      for (let ci = 0; ci < cols; ci++) for (let r = 0; r < rows; r++) {
        const x = fx + ci * (cw + g); let y = fy + r * (ch + g), h = ch;
        if (gola) { s += `<rect x="${x}" y="${y}" width="${cw}" height="3" fill="#43464C"/>`; y += 3.2; h -= 3.2; }
        s += front(x, y, cw, h) + handle(x, y, cw, h, false);
      }
    } else if (o.frente === "puertas") {
      const n = W <= 60 ? 1 : W >= 180 ? 3 : 2;
      const dw = (fw - g * (n - 1)) / n;
      let y = fy, h = fh;
      if (gola) { s += `<rect x="${fx}" y="${fy}" width="${fw}" height="3" fill="#43464C"/>`; y += 3.2; h -= 3.2; }
      for (let i = 0; i < n; i++) {
        const x = fx + i * (dw + g);
        const side = n === 1 ? "right" : i < n / 2 - 0.01 ? "right" : "left";
        s += front(x, y, dw, h) + handle(x, y, dw, h, true, n === 3 && i === 1 ? "right" : side);
      }
    }
    s += "</g>";
    return `<svg viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${esc(`${p.name} de ${W} cm, ${c.name.toLowerCase()}, ${o.frente || "frente liso"}, ${p.nomanija ? "" : manija(o.manija).name.toLowerCase() + ", "}${punta(o.punta).name.toLowerCase()}`)}">${defs}${s}</svg>`;
  }
  // Escenarios simples: data-paint="rack" data-opts='{...}'
  $$("[data-paint]").forEach((el) => {
    const p = M.products[el.dataset.paint];
    const o = Object.assign({ w: p.def, frente: p.frente[0] || "", manija: "vista", punta: "recta", color: "blanco" }, JSON.parse(el.dataset.opts || "{}"));
    el.innerHTML = paint(p, o, el.dataset.fit === "max" ? Math.max(...p.sizes) : o.w);
  });

  /* ------------------------------------------------------------------
     4. Ficha: armar el juego de muestras
     ------------------------------------------------------------------ */
  const ficha = $("#ficha");
  if (ficha) {
    const q = new URLSearchParams(location.search);
    const id = M.products[q.get("p")] ? q.get("p") : "rack";
    const p = M.products[id];
    const sec = M.sections[p.section];
    document.title = `${p.name} · Carpintería Massone`;
    $$(".nav a, .menu-list a").forEach((a) => (a.getAttribute("href") === sec.href ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    $("#crumb-sec").innerHTML = `<a href="${sec.href}">${sec.name}</a>`;
    $("#crumb-cur").textContent = p.name;
    $("#p-name").textContent = p.name;
    $("#p-desc").textContent = p.desc;
    $("#ph-label").textContent = `[Foto: ${p.photo}]`;

    const st = { w: p.def, frente: p.frente[0] || "", interno: false, manija: "vista", punta: "recta", color: "blanco", detalles: "", nombre: "" };
    const MAXW = 40;
    const pick = (name, val, swatch, label, small = "", extra = "", cls = "") =>
      `<label class="pick ${cls}"><input type="radio" name="${name}" value="${val}"${extra}><span class="card"><span class="swatch"${swatch.style ? ` style="${swatch.style}"` : ""}>${swatch.html || ""}</span><span class="lbl"><b>${label}</b>${small ? `<small>${small}</small>` : ""}</span></span></label>`;
    const step = (key, title, body, hint = "") => `<fieldset class="step" aria-labelledby="st-${key}"><div class="step-head"><span class="t" id="st-${key}">${title}</span><span class="v" id="v-${key}" aria-hidden="true"></span></div><div class="picks">${body}</div>${hint ? `<p class="step-hint" id="h-${key}">${hint}</p>` : ""}</fieldset>`;
    let html = "";
    html += step("color", "Color", M.colors.map((c) => pick("color", c.id, { style: swatchStyle(c) + (c.veta ? ";background-image:repeating-linear-gradient(97deg,rgba(60,35,10,.08) 0 1.5px,transparent 1.5px 7px)" : "") }, c.name, c.curva ? "" : "Solo punta recta", ' aria-describedby="h-color"')).join(""),
      `${M.whyNoCurva} <span class="tbd">[colores reales a confirmar]</span>`);
    html += step("punta", "Punta", M.puntas.map((t) => pick("punta", t.id, { html: ICON[t.id] }, t.name.replace("Punta ", "").replace(/^./, (m) => m.toUpperCase()), "", ' aria-describedby="h-punta"', "pick--icon")).join(""),
      `${punta("curva").desc}`);
    if (!p.nomanija) html += step("manija", "Manija", M.manijas.map((m) => pick("manija", m.id, { html: ICON[m.id] }, m.name.replace("Manija ", "").replace(/^./, (x) => x.toUpperCase()), "", "", "pick--icon")).join(""));
    html += step("w", "Medida", M.sizes.map((s) => pick("w", s, { html: String(s) }, `${s} cm`, p.sizes.includes(s) ? "" : "No disponible", p.sizes.includes(s) ? "" : " disabled", "pick--text")).join(""),
      p.sizes.length < 4 ? `${p.name}: se fabrica en ${p.sizes.join(", ")} cm. Otra medida, consultanos.` : "Las medidas salen de la placa: 60, 90, 120 y 180 cm de ancho.");
    if (p.frente.length) html += step("frente", "Frente", ["puertas", "cajones"].map((f) => pick("frente", f, { html: ICON[f] }, f === "puertas" ? "Puertas" : "Cajones", p.frente.includes(f) ? "" : "No disponible", p.frente.includes(f) ? "" : " disabled", "pick--icon")).join(""));
    if (p.interno) html += step("interno", "Cajón interno", pick("interno", "no", { html: "No" }, "Sin cajón interno", "", "", "pick--text") + pick("interno", "si", { html: "Sí" }, "Con cajón interno", "", ' aria-describedby="h-interno"', "pick--text"), "Va detrás de las puertas.");
    $("#opts").innerHTML = html;
    const form = $("#opts");
    const setR = (n, v) => { const r = form.querySelector(`input[name="${n}"][value="${v}"]`); if (r) r.checked = true; };
    Object.entries({ w: st.w, frente: st.frente, interno: "no", manija: st.manija, punta: st.punta, color: st.color }).forEach(([k, v]) => setR(k, v));

    const stage = $("#p-stage");
    // el escenario toma la proporción del mueble: sin aire vacío en muebles bajos
    const fit = () => { const r = (Math.max(...p.sizes) + 30) / (p.h + 40); $("#p-stage-wrap").style.aspectRatio = String(Math.max(0.85, Math.min(window.innerWidth < 700 ? 1.6 : 2, r))); };
    fit(); window.addEventListener("resize", fit);
    const draw = () => { stage.innerHTML = paint(p, st, Math.max(...p.sizes)); $("#p-size").textContent = `${st.w} cm`; };

    function constraints() {
      const c = color(st.color);
      const cv = form.querySelector('input[name="punta"][value="curva"]');
      cv.disabled = !c.curva;
      const cvSmall = cv.closest(".pick").querySelector(".lbl small") || (() => { const s = document.createElement("small"); cv.closest(".pick").querySelector(".lbl").appendChild(s); return s; })();
      cvSmall.textContent = c.curva ? "" : `No va con ${c.name}`;
      $$('input[name="color"]', form).forEach((r) => { const cc = color(r.value); r.disabled = st.punta === "curva" && !cc.curva; });
      $$('input[name="interno"]', form).forEach((r) => (r.disabled = st.frente !== "puertas"));
      const hi = $("#h-interno"); if (hi) hi.textContent = st.frente === "puertas" ? "Va detrás de las puertas." : "Solo con frente de puertas.";
      if (st.frente !== "puertas" && st.interno) { st.interno = false; setR("interno", "no"); }
    }
    function rows() {
      const r = [["Color", color(st.color).name], ["Punta", punta(st.punta).name.replace("Punta ", "")]];
      if (!p.nomanija) r.push(["Manija", manija(st.manija).name]);
      r.push(["Medida", `${st.w} cm`]);
      if (p.frente.length) r.push(["Frente", (st.frente === "puertas" ? "Puertas" : "Cajones") + (st.interno ? ", con cajón interno" : "")]);
      return r;
    }
    function juego() {
      const c = color(st.color);
      const items = [
        `<li><span class="muestra${vetaCls(c)}${st.punta === "recta" ? " is-recta" : ""}" style="${swatchStyle(c)}" aria-hidden="true"></span><span><b>${esc(c.name)}</b>Color</span></li>`,
        `<li><span class="muestra${st.punta === "recta" ? " is-recta" : ""}" style="--c:#fff" aria-hidden="true">${ICON[st.punta]}</span><span><b>${st.punta === "curva" ? "Curva" : "Recta"}</b>Punta</span></li>`
      ];
      if (!p.nomanija) items.push(`<li><span class="muestra" style="--c:#fff" aria-hidden="true">${ICON[st.manija]}</span><span><b>${manija(st.manija).name.replace("Manija ", "").replace(/^./, (x) => x.toUpperCase())}</b>Manija</span></li>`);
      items.push(`<li><span class="muestra" style="--c:var(--mesa)" aria-hidden="true"><b>${st.w}</b></span><span><b>${st.w} cm</b>Medida</span></li>`);
      if (p.frente.length) items.push(`<li><span class="muestra" style="--c:#fff" aria-hidden="true">${ICON[st.frente]}</span><span><b>${st.frente === "puertas" ? "Puertas" : "Cajones"}</b>${st.interno ? "Con cajón interno" : "Frente"}</span></li>`);
      $("#juego-row").innerHTML = items.join("");
    }
    function message() {
      const l = [`Hola, quiero consultar esta combinación: ${p.name}`];
      rows().forEach(([k, v]) => l.push(`- ${k}: ${v}`));
      if (st.detalles.trim()) l.push(`Detalles: ${st.detalles.trim()}`);
      if (st.nombre.trim()) l.push(`Consulta: ${st.nombre.trim()}`);
      return l.join("\n");
    }
    function update() {
      constraints();
      const r = rows();
      const set = (k, v) => { const e = $("#v-" + k); if (e) e.textContent = v; };
      set("color", color(st.color).name); set("punta", st.punta === "curva" ? "Curva" : "Recta"); set("manija", manija(st.manija).name);
      set("w", `${st.w} cm`); set("frente", st.frente === "puertas" ? "Puertas" : "Cajones"); set("interno", st.interno ? "Sí" : "No");
      $("#juego-sr").textContent = "Combinación: " + r.map(([k, v]) => `${k} ${v}`).join(", ");
      $("#mb-sum").innerHTML = `<strong>${esc(p.name)}</strong>${esc(r.map((x) => x[1]).join(" · "))}`;
      juego(); draw();
    }
    form.addEventListener("change", (e) => {
      const t = e.target;
      if (t.name === "w") st.w = +t.value;
      else if (t.name === "interno") st.interno = t.value === "si";
      else st[t.name] = t.value;
      update();
    });
    const det = $("#detalles"), cnt = $("#det-count"), detErr = $("#det-err");
    const words = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
    det.addEventListener("input", () => {
      st.detalles = det.value;
      const n = words(det.value), over = n > MAXW;
      cnt.textContent = `${n} de ${MAXW} palabras`; cnt.classList.toggle("is-over", over);
      det.setAttribute("aria-invalid", String(over)); detErr.hidden = !over;
    });
    $("#nombre").addEventListener("input", (e) => (st.nombre = e.target.value));
    const guard = (e) => { if (words(det.value) > MAXW) { e.preventDefault(); det.focus(); detErr.hidden = false; return false; } return true; };
    $$("[data-wa]").forEach((a) => a.addEventListener("click", (e) => { if (guard(e)) a.href = `https://wa.me/${M.wa}?text=${encodeURIComponent(message())}`; }));
    $$("[data-mail]").forEach((a) => a.addEventListener("click", (e) => { if (guard(e)) a.href = `mailto:${M.mail}?subject=${encodeURIComponent("Consulta: " + p.name)}&body=${encodeURIComponent(message())}`; }));
    // Mueble / foto
    $$(".preview-toggle button").forEach((b) => b.addEventListener("click", () => {
      $$(".preview-toggle button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      $("#p-stage-wrap").hidden = b.dataset.view !== "mueble";
      $("#p-photo").hidden = b.dataset.view !== "foto";
    }));
    $("#techs").innerHTML = `
      <tr><th scope="row">Alto</th><td>${p.h} cm <span class="tbd">[a confirmar]</span></td></tr>
      <tr><th scope="row">Profundidad</th><td>${p.d} cm <span class="tbd">[a confirmar]</span></td></tr>
      <tr><th scope="row">Material</th><td>Placa cortada en CNC <span class="tbd">[tipo y espesor a confirmar]</span></td></tr>
      <tr><th scope="row">Fabricación</th><td>Por pedido, sin stock. Unos 15 días.</td></tr>
      <tr><th scope="row">Entrega</th><td>${p.section === "modulares" ? "Desarmado, para armar con destornillador." : "Sin instalación."} <span class="tbd">[envío y zona a confirmar]</span></td></tr>`;
    document.body.classList.add("has-mobilebar");
    update();
  }

  /* ------------------------------------------------------------------
     5. Explorar terminaciones: pestañas, catálogo y comparación
     ------------------------------------------------------------------ */
  const tablist = $('[role="tablist"]');
  if (tablist) {
    const tabs = $$('[role="tab"]', tablist);
    const select = (t, focus) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
      if (focus) t.focus();
      history.replaceState(null, "", "#" + t.dataset.hash);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
        if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
        if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      });
    });
    const fromHash = tabs.find((t) => "#" + t.dataset.hash === location.hash);
    select(fromHash || tabs[0]);

    $("#cat-colores").innerHTML = M.colors.map((c) => `<li class="mcard"><span class="muestra${vetaCls(c)}" style="${swatchStyle(c)}" aria-hidden="true"></span><div class="body"><h3>${c.name}</h3><p>${c.curva ? "Admite punta recta y curva." : "Solo punta recta."} <span class="tbd">[código a confirmar]</span></p><button class="btn btn--line" type="button" data-save="color:${c.id}" aria-pressed="false">Guardar muestra</button></div></li>`).join("");
    $("#cat-manijas").innerHTML = M.manijas.map((m) => `<li class="mcard"><span class="muestra is-icon" aria-hidden="true">${ICON[m.id]}</span><div class="body"><h3>${m.name}</h3><p>${m.desc}</p><button class="btn btn--line" type="button" data-save="manija:${m.id}" aria-pressed="false">Guardar muestra</button></div></li>`).join("");
    $("#cat-puntas").innerHTML = M.puntas.map((t) => `<li class="mcard"><span class="muestra is-icon${t.id === "recta" ? " is-recta" : ""}" aria-hidden="true">${ICON[t.id]}</span><div class="body"><h3>${t.name}</h3><p>${t.desc}</p><button class="btn btn--line" type="button" data-save="punta:${t.id}" aria-pressed="false">Guardar muestra</button></div></li>`).join("");

    // Comparación
    const cmp = { attr: "punta", a: "recta", b: "curva" };
    const base = { w: 90, frente: "cajones", manija: "vista", punta: "recta", color: "lino" };
    const opts = { color: M.colors, manija: M.manijas, punta: M.puntas };
    const selA = $("#cmp-a"), selB = $("#cmp-b"), selAttr = $("#cmp-attr");
    const fillSel = () => {
      const list = opts[cmp.attr];
      [selA, selB].forEach((s, i) => { s.innerHTML = list.map((x) => `<option value="${x.id}">${x.name}</option>`).join(""); s.value = i ? cmp.b : cmp.a; });
    };
    const paintSide = (side) => {
      const o = Object.assign({}, base, { [cmp.attr]: cmp[side] });
      let note = "";
      if (cmp.attr === "color") o.punta = "recta";
      const name = opts[cmp.attr].find((x) => x.id === cmp[side]).name;
      $(`#vs-${side} .preview`).innerHTML = paint(M.products.cajonera, o, 90);
      $(`#vs-${side} figcaption b`).textContent = name;
      const c = color(o.color);
      if (cmp.attr === "punta" && cmp[side] === "curva") note = punta("curva").desc;
      else if (cmp.attr === "color") note = c.curva ? "Admite punta curva." : "Solo punta recta.";
      else if (cmp.attr === "manija") note = manija(cmp[side]).desc;
      $(`#vs-${side} .note`).textContent = note;
      $(`#vs-${side} .save`).dataset.save = `${cmp.attr}:${cmp[side]}`;
      $(`#vs-${side} .save`).hidden = false;
    };
    const refresh = () => { paintSide("a"); paintSide("b"); renderTray(); $$(".compare-presets button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.p === `${cmp.attr}:${cmp.a}:${cmp.b}`))); };
    selAttr.addEventListener("change", () => { cmp.attr = selAttr.value; cmp.a = opts[cmp.attr][0].id; cmp.b = opts[cmp.attr][Math.min(1, opts[cmp.attr].length - 1)].id; if (cmp.attr === "color") cmp.b = "grafito"; fillSel(); refresh(); });
    selA.addEventListener("change", () => { cmp.a = selA.value; refresh(); });
    selB.addEventListener("change", () => { cmp.b = selB.value; refresh(); });
    $$(".compare-presets button").forEach((b) => b.addEventListener("click", () => {
      const [attr, a, bb] = b.dataset.p.split(":");
      Object.assign(cmp, { attr, a, b: bb }); selAttr.value = attr; fillSel(); refresh();
    }));
    $$(".vs-switch button").forEach((b) => b.addEventListener("click", () => {
      $(".vs").dataset.show = b.dataset.side;
      $$(".vs-switch button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    }));
    fillSel(); refresh();
  }

  /* ------------------------------------------------------------------
     6. Formulario de cotización (con muestras)
     ------------------------------------------------------------------ */
  $$("form.quote-form").forEach((form) => {
    const box = form.closest(".quote-box");
    const sent = $(".sent", box), summary = $(".summary", form);
    const desc = form.elements.descripcion, dcount = $(".dcount", form), max = +desc.getAttribute("maxlength");
    const updCount = () => { dcount.textContent = `${desc.value.length} de ${max} caracteres`; dcount.classList.toggle("is-over", desc.value.length >= max); };
    desc.addEventListener("input", updCount); updCount();

    // Muestras para sumar al pedido: colores, manijas y puntas; las guardadas vienen marcadas
    const msel = $(".msel .picks", form);
    const all = M.colors.map((c) => ({ k: "color", id: c.id, name: c.name, sw: `style="${swatchStyle(c)}${c.veta ? ";background-image:repeating-linear-gradient(97deg,rgba(60,35,10,.08) 0 1.5px,transparent 1.5px 7px)" : ""}"` }))
      .concat(M.manijas.map((m) => ({ k: "manija", id: m.id, name: m.name, icon: ICON[m.id] })))
      .concat(M.puntas.map((t) => ({ k: "punta", id: t.id, name: t.name, icon: ICON[t.id] })));
    msel.innerHTML = all.map((x) => `<label class="pick${x.icon ? " pick--icon" : ""}"><input type="checkbox" name="muestras" value="${x.k}:${x.id}"><span class="card"><span class="swatch" ${x.sw || ""}>${x.icon || ""}</span><span class="lbl"><b>${x.name}</b></span></span></label>`).join("");
    const syncFromTray = () => tray.get().forEach((t) => { const cb = form.querySelector(`input[name=muestras][value="${t.k}:${t.id}"]`); if (cb) cb.checked = true; });
    syncFromTray();

    const input = $("input[type=file]", form), list = $(".files", form), drop = $(".drop", form), fErr = $(".file-err", form);
    let files = [];
    const size = (b) => (b > 1048576 ? (b / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
    const addFiles = (fl) => {
      const bad = [];
      Array.from(fl).forEach((f) => {
        if (files.length >= 5) return bad.push(`${f.name}: ya hay 5 archivos`);
        if (f.size > 10485760) return bad.push(`${f.name}: pesa más de 10 MB`);
        if (!/\.(pdf|dwg|dxf|jpe?g|png|skp)$/i.test(f.name)) return bad.push(`${f.name}: formato no admitido`);
        files.push(f);
      });
      fErr.hidden = !bad.length; fErr.textContent = bad.join(". "); renderFiles();
    };
    const renderFiles = () => {
      list.innerHTML = files.map((f, i) => `<li><span class="fname">${esc(f.name)}<span class="fsize">${size(f.size)}</span></span><button class="btn-x" type="button" data-i="${i}">Quitar<span class="sr-only"> ${esc(f.name)}</span></button></li>`).join("");
    };
    list.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (!b) return; files.splice(+b.dataset.i, 1); renderFiles(); input.focus(); });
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
    const check = (n, show) => {
      const f = form.elements[n], msg = rules[n](f.value), err = $(`#${f.id}-err`);
      if (show || f.getAttribute("aria-invalid") === "true") { f.setAttribute("aria-invalid", String(!!msg)); err.hidden = !msg; err.textContent = msg; }
      return msg;
    };
    Object.keys(rules).forEach((n) => { const f = form.elements[n]; f.addEventListener("blur", () => { if (f.value) check(n, true); }); f.addEventListener("input", () => check(n, false)); });
    const showErrors = () => {
      const errs = Object.keys(rules).map((n) => [n, check(n, true)]).filter((x) => x[1]);
      if (!errs.length) { summary.hidden = true; return false; }
      summary.hidden = false;
      $("ul", summary).innerHTML = errs.map(([n, m]) => `<li><a href="#${form.elements[n].id}">${m}</a></li>`).join("");
      $("h3", summary).textContent = errs.length === 1 ? "Falta 1 dato para enviar el pedido" : `Faltan ${errs.length} datos para enviar el pedido`;
      summary.focus();
      return true;
    };
    const showSent = () => {
      const v = (n) => esc(form.elements[n].value.trim() || "—");
      const ms = $$("input[name=muestras]:checked", form).map((c) => all.find((x) => `${x.k}:${x.id}` === c.value).name);
      $("dl", sent).innerHTML = `<dt>Nombre</dt><dd>${v("nombre")} ${v("apellido")}</dd><dt>Empresa u obra</dt><dd>${v("empresa")}</dd><dt>Contacto</dt><dd>${v("contacto")}</dd><dt>Muestras</dt><dd>${ms.length ? esc(ms.join(", ")) : "Ninguna"}</dd><dt>Adjuntos</dt><dd>${files.length ? files.map((f) => esc(f.name)).join(", ") : "Sin archivos"}</dd>`;
      form.hidden = true; sent.hidden = false; $("h3", sent).focus();
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (showErrors()) return;
      const btn = $("button[type=submit]", form);
      btn.disabled = true; btn.textContent = "Enviando pedido…";
      setTimeout(() => { btn.disabled = false; btn.textContent = "Pedir cotización"; showSent(); }, 700);
    });
    const reset = () => {
      form.reset(); files = []; renderFiles(); updCount(); syncFromTray();
      Object.keys(rules).forEach((n) => { form.elements[n].removeAttribute("aria-invalid"); $(`#${form.elements[n].id}-err`).hidden = true; });
      summary.hidden = true; sent.hidden = true; form.hidden = false;
    };
    $(".again", sent).addEventListener("click", () => { reset(); form.elements.nombre.focus(); });
    $$(".state-switch button", box).forEach((b) => b.addEventListener("click", () => {
      const s = b.dataset.state;
      reset();
      if (s === "error") { form.elements.nombre.value = "Ale"; form.elements.contacto.value = "ale@"; showErrors(); }
      if (s === "enviado") {
        form.elements.nombre.value = "Nombre"; form.elements.apellido.value = "Apellido"; form.elements.empresa.value = "[empresa u obra]"; form.elements.contacto.value = "nombre@empresa.com";
        const cb = form.querySelector('input[name=muestras][value="color:roble"]'); if (cb) cb.checked = true;
        showSent();
      }
    }));
  });

  /* Placar a medida → WhatsApp */
  const vano = $("#vano-form");
  if (vano) vano.addEventListener("submit", (e) => {
    e.preventDefault();
    const [w, h, d] = ["w", "h", "d"].map((k) => vano.elements[k].value.trim());
    const err = $("#vano-err");
    if (!w || !h || !d) { err.hidden = false; err.textContent = "Completá ancho, alto y profundidad del vano, en centímetros."; vano.elements[!w ? "w" : !h ? "h" : "d"].focus(); return; }
    err.hidden = true;
    const c = vano.elements.color ? color(vano.elements.color.value) : null;
    const msg = `Hola, quiero consultar por un placar a medida.\n- Vano: ${w} × ${h} × ${d} cm (ancho × alto × profundidad)${c ? `\n- Color: ${c.name}` : ""}`;
    window.open(`https://wa.me/${M.wa}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  $$("[data-wa-text]").forEach((a) => { a.href = `https://wa.me/${M.wa}?text=${encodeURIComponent(a.dataset.waText)}`; });
  $$("[data-mail-subject]").forEach((a) => { a.href = `mailto:${M.mail}?subject=${encodeURIComponent(a.dataset.mailSubject)}`; });
  $$("[data-wa-label]").forEach((e) => (e.textContent = M.waLabel));
  $$("[data-mail-label]").forEach((e) => (e.textContent = M.mailLabel));
  renderTray();
})();
