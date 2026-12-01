/* Carpintería Massone · Prototipo v2 · "Del plano al mueble" */
(function () {
  "use strict";
  const M = window.MASSONE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
     2. Motor de dibujo: planos con cotas a escala
     Unidades del viewBox = cm. Los márgenes y textos se calculan en px
     según el ancho real, así el plano no se achica hasta volverse ilegible.
     ------------------------------------------------------------------ */
  const LN = (cls, d) => `<path class="${cls} ln" pathLength="1" d="${d}"/>`;
  const R = (x, y, w, h, r = 0) => {
    // rectángulo como path, con puntas redondeadas si r > 0
    if (!r) return `M${x} ${y}h${w}v${h}h${-w}Z`;
    r = Math.min(r, w / 2, h / 2);
    return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
  };
  const fmt = (n) => (Math.round(n * 10) / 10).toString().replace(".", ",");

  function cotaH(x1, x2, y, from, k, text, fs) {
    const t = 4 * k;
    return `<g class="cota">
      <path d="M${x1} ${from}V${y + t}M${x2} ${from}V${y + t}"/>
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>
      <path d="M${x1 - t} ${y + t}L${x1 + t} ${y - t}M${x2 - t} ${y + t}L${x2 + t} ${y - t}"/>
      <text x="${(x1 + x2) / 2}" y="${y - 5 * k}" font-size="${fs}" text-anchor="middle">${text}</text></g>`;
  }
  function cotaV(y1, y2, x, from, k, text, fs) {
    const t = 4 * k;
    const cx = x - 6 * k, cy = (y1 + y2) / 2;
    return `<g class="cota">
      <path d="M${from} ${y1}H${x - t}M${from} ${y2}H${x - t}"/>
      <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>
      <path d="M${x - t} ${y1 + t}L${x + t} ${y1 - t}M${x - t} ${y2 + t}L${x + t} ${y2 - t}"/>
      <text x="${cx}" y="${cy}" font-size="${fs}" text-anchor="middle" transform="rotate(-90 ${cx} ${cy})">${text}</text></g>`;
  }

  // Frente de un mueble (vista frontal). Devuelve {lines, fills}
  function fronts(p, o, W, bodyH, k) {
    let lines = "", fills = "";
    const t = 1.8, g = 0.5;
    const rr = o.term === "curva" ? 3.2 : 0.3;
    const col = (M.colors.find((c) => c.id === o.color) || M.colors[0]).hex;
    const fx = t, fy = t, fw = W - 2 * t, fh = bodyH - 2 * t;
    const gola = o.manija === "gola";
    const handleAtBottom = p.kind === "wall";
    const handle = (x, y, w, h, vertical, side) => {
      // side: posición del tirador en el frente
      if (o.manija === "vista") {
        if (vertical) {
          const hx = side === "left" ? x + 3 : x + w - 4.2;
          const hy = handleAtBottom ? y + h - 16 : y + Math.min(6, h * 0.12);
          return `<rect class="handle fill" x="${hx}" y="${hy}" width="1.2" height="${Math.min(12, h * 0.4)}" rx="0.6"/>`;
        }
        return `<rect class="handle fill" x="${x + w / 2 - 6}" y="${y + Math.min(4, h * 0.2)}" width="12" height="1.2" rx="0.6"/>`;
      }
      if (o.manija === "oculta") {
        const cx = vertical ? (side === "left" ? x + 6 : x + w - 6) : x + w / 2;
        const yy = handleAtBottom ? y + h : y;
        const dir = handleAtBottom ? -1 : 1;
        return LN("front", `M${cx - 4} ${yy}Q${cx} ${yy + dir * 3.2} ${cx + 4} ${yy}`);
      }
      return "";
    };
    if (p.kind === "desk") {
      // Recepción: panel frontal, tapa y superficie de trabajo oculta detrás
      fills += `<path class="fill" fill="${col}" fill-opacity="0.38" d="${R(0, 3, W, bodyH - 3, rr * 2)}"/>`;
      lines += LN("front", R(-2, 0, W + 4, 3, Math.min(rr, 1.4)));
      lines += `<path class="hidden ln" pathLength="1" d="M2 ${bodyH - 75}H${W - 2}"/>`;
      lines += `<text class="lbl" x="${W / 2}" y="${bodyH - 75 - 3 * k}" font-size="${11 * k}" text-anchor="middle">superficie de trabajo, detrás</text>`;
      return { lines, fills };
    }
    if (o.frente === "cajones") {
      let cols, rows;
      if (fh < 45) { rows = 1; cols = Math.max(1, Math.round(W / 60)); }
      else { rows = fh < 60 ? 2 : 3; cols = W >= 120 ? 2 : 1; }
      const cw = (fw - g * (cols - 1)) / cols, chh = (fh - g * (rows - 1)) / rows;
      for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
        const x = fx + c * (cw + g);
        let y = fy + r * (chh + g), h = chh;
        if (gola) { lines += LN("thin", `M${x} ${y + 2.6}H${x + cw}`); y += 3.2; h -= 3.2; }
        fills += `<path class="fill" fill="${col}" fill-opacity="0.38" d="${R(x, y, cw, h, rr)}"/>`;
        lines += LN("front", R(x, y, cw, h, rr));
        lines += handle(x, y, cw, h, false);
      }
    } else if (o.frente === "puertas") {
      const n = W <= 60 ? 1 : W >= 180 ? 3 : 2;
      const dw = (fw - g * (n - 1)) / n;
      let y = fy, h = fh;
      if (gola) { lines += LN("thin", `M${fx} ${fy + 2.6}H${fx + fw}`); y += 3.2; h -= 3.2; }
      if (o.interno) {
        const ih = Math.min(16, h * 0.3);
        const iy = y + h - ih - Math.min(8, h * 0.12);
        lines += `<path class="hidden ln" pathLength="1" d="${R(fx + 4, iy, fw - 8, ih, 0)}"/>`;
        if (fw > 50) lines += `<text class="lbl" x="${fx + fw / 2}" y="${iy + ih / 2 + 4 * k}" font-size="${11 * k}" text-anchor="middle">cajón interno</text>`;
      }
      for (let i = 0; i < n; i++) {
        const x = fx + i * (dw + g);
        fills += `<path class="fill" fill="${col}" fill-opacity="0.3" d="${R(x, y, dw, h, rr)}"/>`;
        lines += LN("front", R(x, y, dw, h, rr));
        const side = n === 1 ? "right" : i < n / 2 - 0.01 ? "right" : "left";
        lines += handle(x, y, dw, h, true, n === 3 && i === 1 ? "right" : side);
      }
    }
    return { lines, fills };
  }

  // Plano de un mueble: vista frontal (+ lateral si entra)
  function drawProduct(el) {
    const p = M.products[el.dataset.product];
    if (!p) return;
    const o = Object.assign({ w: p.def, frente: p.frente[0] || "", interno: false, manija: p.manija[0] || "", term: "recta", color: "blanco" }, JSON.parse(el.dataset.opts || "{}"), el._opts || {});
    const box = el.getBoundingClientRect();
    const cw = Math.max(box.width, 200), ch = box.height || cw * 0.6;
    const maxW = el.dataset.fit === "self" ? o.w : Math.max(...p.sizes);
    const wantSide = el.dataset.side !== "no" && cw >= 520;
    const padL = 50, padR = 16, padT = 14, padB = wantSide || el.dataset.views === "yes" ? 74 : 52, gapS = 64;
    const spanCm = maxW + (wantSide ? p.d : 0);
    const fixedPx = padL + padR + (wantSide ? gapS : 0);
    let ppc = (cw - fixedPx) / spanCm;
    if (ch) ppc = Math.min(ppc, (ch - padT - padB) / p.h);
    const k = 1 / ppc; // 1 px en cm
    const W = o.w, H = p.h, z = p.zocalo || 0, bodyH = H - z;
    const rr = o.term === "curva" ? 5 : 0.4;
    const fs = 13 * k;
    const totalW = (cw) * k, totalH = (ch) * k;
    // centrado: la vista frontal se dibuja con la placa máxima como referencia
    const usedW = spanCm + fixedPx * k;
    const x0 = (totalW - usedW) / 2 + padL * k;
    const usedH = H + (padT + padB) * k;
    const y0 = Math.max(padT * k, (totalH - usedH) / 2 + padT * k);
    const ox = x0 + (maxW - W) / 2; // el mueble queda centrado dentro del ancho máximo

    const f = fronts(p, o, W, bodyH, k);
    let s = `<g transform="translate(${ox} ${y0})">`;
    s += f.fills;
    s += LN("body", R(0, 0, W, bodyH, rr));
    if (z) s += LN("body", `M3 ${bodyH}V${H}H${W - 3}V${bodyH}`);
    s += f.lines;
    // cotas
    s += cotaH(0, W, H + 26 * k, H + 4 * k, k, `${W} cm`, fs);
    s += cotaV(0, H, -26 * k, -4 * k, k, `${H} cm`, fs);
    if (o.term === "curva") s += `<text class="lbl" x="${W + 6 * k}" y="${8 * k}" font-size="${11 * k}">R</text>`;
    if (wantSide || el.dataset.views === "yes") s += `<text class="view" x="0" y="${H + 58 * k}" font-size="${12 * k}">Vista frontal</text>`;
    s += "</g>";
    if (wantSide) {
      const sx = x0 + maxW + gapS * k;
      s += `<g transform="translate(${sx} ${y0})">`;
      s += LN("body", R(0, 0, p.d, bodyH, rr));
      if (z) s += LN("body", `M0 ${bodyH}V${H}H${p.d - 4}V${bodyH}`);
      s += LN("thin", `M${p.d - 1.8} 1.8V${bodyH - 1.8}`);
      s += cotaH(0, p.d, H + 26 * k, H + 4 * k, k, `${p.d}`, fs);
      s += `<text class="view" x="0" y="${H + 58 * k}" font-size="${12 * k}">Vista lateral</text></g>`;
    }
    el.innerHTML = `<svg class="dw" viewBox="0 0 ${totalW} ${totalH}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(el.dataset.label || `Plano de ${p.name}: ${W} cm de ancho por ${H} cm de alto`)}">${s}</svg>`;
  }

  // Cocina de obra: módulos bajos + aéreos (lámina de Massone Obra)
  function drawKitchen(el) {
    const box = el.getBoundingClientRect();
    const cw = Math.max(box.width, 200), ch = box.height || cw * 0.7;
    const mods = [60, 90, 60, 60];
    const W = mods.reduce((a, b) => a + b, 0), H = 230;
    const padL = 48, padR = 14, padT = 12, padB = 50;
    const ppc = Math.min((cw - padL - padR) / W, (ch - padT - padB) / H);
    const k = 1 / ppc, fs = 13 * k;
    const tw = cw * k, th = ch * k;
    const x0 = (tw - (W + (padL + padR) * k)) / 2 + padL * k;
    const y0 = (th - (H + (padT + padB) * k)) / 2 + padT * k;
    let s = `<g transform="translate(${x0} ${y0})">`;
    let x = 0;
    mods.forEach((m) => {
      s += LN("body", R(x, 70 + 75, m, 85 - 8, 0.4)); // bajo
      s += LN("front", R(x + 1.8, 147, m - 3.6, 73, 0.3));
      s += LN("body", R(x, 0, m, 70, 0.4)); // aéreo
      s += LN("front", R(x + 1.8, 1.8, m - 3.6, 66.4, 0.3));
      x += m;
    });
    s += LN("body", `M-1 145H${W + 1}V141H-1Z`); // mesada
    s += LN("body", `M3 222V${H}H${W - 3}V222`);
    s += cotaH(0, W, H + 26 * k, H + 4 * k, k, `${W} cm`, fs);
    s += cotaV(0, H, -26 * k, -4 * k, k, `${H} cm`, fs);
    s += "</g>";
    el.innerHTML = `<svg class="dw" viewBox="0 0 ${tw} ${th}" role="img" aria-label="${esc(el.dataset.label || "Plano de cocina: módulos bajos y aéreos")}">${s}</svg>`;
  }

  // Placar dentro de un vano (lámina de Modulares y placares)
  function drawPlacar(el) {
    const box = el.getBoundingClientRect();
    const cw = Math.max(box.width, 200), ch = box.height || cw * 0.8;
    const W = el.dataset.w ? +el.dataset.w : 160, H = el.dataset.h ? +el.dataset.h : 240, D = el.dataset.d ? +el.dataset.d : 60;
    const wall = 14;
    const padL = 50, padR = 14, padT = 12, padB = 66;
    const ppc = Math.min((cw - padL - padR) / (W + 2 * wall), (ch - padT - padB) / (H + wall));
    const k = 1 / ppc, fs = 13 * k;
    const tw = cw * k, th = ch * k;
    const x0 = (tw - (W + 2 * wall + (padL + padR) * k)) / 2 + padL * k + wall;
    const y0 = (th - (H + wall + (padT + padB) * k)) / 2 + padT * k + wall;
    let s = `<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45) scale(${k * 1.4})"><line x1="0" y1="0" x2="0" y2="6" stroke="#9AA0A8" stroke-width="1"/></pattern></defs>`;
    s += `<g transform="translate(${x0} ${y0})">`;
    s += `<path class="wall" d="M${-wall} ${-wall}H${W + wall}V${H}H${W}V0H0V${H}H${-wall}Z"/>`;
    const n = W >= 150 ? 3 : 2, dw = (W - 3.6 - 0.5 * (n - 1)) / n;
    s += LN("body", R(0.4, 0.4, W - 0.8, H - 0.8, 0.4));
    for (let i = 0; i < n; i++) s += LN("front", R(1.8 + i * (dw + 0.5), 1.8, dw, H - 3.6 - 8, 0.3));
    s += LN("thin", `M1.8 ${H - 8}H${W - 1.8}`);
    s += cotaH(0, W, H + 26 * k, H + 4 * k, k, `ancho ${el.dataset.w ? W : "a medida"}`, fs);
    s += cotaV(0, H, -26 * k - wall, -4 * k - wall, k, `alto ${el.dataset.h ? H : "a medida"}`, fs);
    s += `<text class="lbl" x="${W / 2}" y="${H + 50 * k}" font-size="${12 * k}" text-anchor="middle">profundidad ${el.dataset.d ? D + " cm" : "a medida"}</text>`;
    s += "</g>";
    el.innerHTML = `<svg class="dw" viewBox="0 0 ${tw} ${th}" role="img" aria-label="${esc(el.dataset.label || "Plano de placar dentro de un vano, con ancho y alto a medida")}">${s}</svg>`;
  }

  // Módulos estándar en línea (Modulares)
  function drawModules(el) {
    const box = el.getBoundingClientRect();
    const cw = Math.max(box.width, 200), ch = box.height || cw * 0.6;
    const mods = [60, 90, 60];
    const W = mods.reduce((a, b) => a + b, 0) + 2 * 8, H = 85;
    const padL = 48, padR = 14, padT = 12, padB = 56;
    const ppc = Math.min((cw - padL - padR) / W, (ch - padT - padB) / H);
    const k = 1 / ppc, fs = 13 * k;
    const tw = cw * k, th = ch * k;
    const x0 = (tw - (W + (padL + padR) * k)) / 2 + padL * k;
    const y0 = (th - (H + (padT + padB) * k)) / 2 + padT * k;
    let s = `<g transform="translate(${x0} ${y0})">`;
    let x = 0;
    mods.forEach((m, i) => {
      s += LN("body", R(x, 0, m, 77, 0.4));
      s += LN("body", `M${x + 3} 77V85H${x + m - 3}V77`);
      s += LN("front", R(x + 1.8, 1.8, m - 3.6, 73.4, 0.3));
      s += cotaH(x, x + m, H + 22 * k, H + 4 * k, k, `${m}`, fs);
      x += m + (i < mods.length - 1 ? 8 : 0);
    });
    s += `<text class="lbl" x="0" y="${H + 50 * k}" font-size="${12 * k}">módulos estándar: 60 · 90 · 120 cm</text>`;
    s += "</g>";
    el.innerHTML = `<svg class="dw" viewBox="0 0 ${tw} ${th}" role="img" aria-label="${esc(el.dataset.label || "Tres módulos estándar uno al lado del otro: 60, 90 y 60 cm")}">${s}</svg>`;
  }

  // Placar desarmado: las piezas planas, en proporción real
  function drawFlat(el) {
    const box = el.getBoundingClientRect();
    const cw = Math.max(box.width, 200), ch = box.height || cw * 0.4;
    const pcs = [[60, 240], [60, 240], [160, 60], [160, 60], [53, 236], [53, 236], [53, 236]];
    const gap = 10;
    const W = pcs.reduce((a, p) => a + p[0], 0) + gap * (pcs.length - 1), H = 240;
    const ppc = Math.min((cw - 20) / W, (ch - 34) / H);
    const k = 1 / ppc;
    const tw = cw * k, th = ch * k;
    let x = (tw - W) / 2;
    const y0 = (th - H - 26 * k) / 2;
    let s = "";
    pcs.forEach((p) => { s += LN("front", R(x, y0 + H - p[1], p[0], p[1], 0.6)); x += p[0] + gap; });
    s += `<text class="lbl" x="${tw / 2}" y="${y0 + H + 20 * k}" font-size="${12 * k}" text-anchor="middle">va desarmado: laterales, techo, piso y puertas</text>`;
    el.innerHTML = `<svg class="dw" viewBox="0 0 ${tw} ${th}" role="img" aria-label="Placar desarmado en piezas planas: dos laterales, techo, piso y tres puertas">${s}</svg>`;
  }

  // Edificios chicos, medianos y grandes
  function drawBuilding(el) {
    const floors = +el.dataset.floors || 4;
    const box = el.getBoundingClientRect();
    const cw = Math.max(box.width, 160), ch = box.height || 180;
    const W = 60, fh = 6, H = 16 * fh;
    const ppc = Math.min((cw - 20) / W, (ch - 20) / H);
    const k = 1 / ppc;
    const tw = cw * k, th = ch * k;
    const bw = floors > 10 ? 44 : floors > 5 ? 36 : 28, bh = floors * fh;
    const x0 = (tw - bw) / 2, y0 = th - 6 * k - bh;
    let s = LN("thin", `M0 ${th - 6 * k}H${tw}`);
    s += LN("body", R(x0, y0, bw, bh, 0));
    for (let i = 1; i < floors; i++) s += LN("thin", `M${x0} ${y0 + i * fh}H${x0 + bw}`);
    for (let j = 1; j < 4; j++) s += LN("thin", `M${x0 + (bw / 4) * j} ${y0}V${y0 + bh}`);
    el.innerHTML = `<svg class="dw" viewBox="0 0 ${tw} ${th}" aria-hidden="true">${s}</svg>`;
  }

  const DRAW = { product: drawProduct, kitchen: drawKitchen, placar: drawPlacar, modules: drawModules, flat: drawFlat, building: drawBuilding };
  function render(el) { const fn = DRAW[el.dataset.draw]; if (fn) fn(el); }
  const ro = new ResizeObserver((entries) => {
    entries.forEach((e) => {
      const el = e.target;
      const w = Math.round(e.contentRect.width);
      if (el._w === w) return;
      el._w = w;
      render(el);
    });
  });
  $$("[data-draw]").forEach((el) => { render(el); ro.observe(el); });

  /* ------------------------------------------------------------------
     3. Plano → foto
     ------------------------------------------------------------------ */
  function setView(fig, view) {
    fig.dataset.view = view;
    $$(".pf-toggle button", fig).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
  }
  $$(".pf").forEach((fig) => {
    $$(".pf-toggle button", fig).forEach((b) => b.addEventListener("click", () => {
      fig.classList.remove("is-cutting");
      $(".pf-plan", fig).classList.remove("is-drawing");
      setView(fig, b.dataset.view);
    }));
    if (fig.dataset.autoplay === "yes") {
      if (reduce) { setView(fig, "photo"); return; }
      setView(fig, "plan");
      const plan = $(".pf-plan", fig);
      const timers = [];
      // si la persona elige Plano o Foto, la secuencia se detiene y respeta su elección
      $$(".pf-toggle button", fig).forEach((b) => b.addEventListener("click", () => timers.forEach(clearTimeout)));
      // el plano se construye, después la línea de corte destapa la foto
      plan.classList.add("is-drawing");
      timers.push(setTimeout(() => {
        fig.style.setProperty("--stage-w", $(".pf-stage", fig).offsetWidth + "px");
        fig.dataset.view = "photo";
        fig.classList.add("is-cutting");
        $$(".pf-toggle button", fig).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === "photo")));
      }, 1500));
      timers.push(setTimeout(() => { fig.classList.remove("is-cutting"); plan.classList.remove("is-drawing"); }, 2300));
    }
  });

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
    $("#ph-label").textContent = `[Foto: ${p.photo}]`;
    const plan = $("#p-plan");
    plan.dataset.product = id;
    // el escenario se ajusta a la proporción del mueble: sin franjas vacías en muebles bajos
    const fitStage = () => {
      const side = window.innerWidth >= 700;
      const r = ((Math.max(...p.sizes) + (side ? p.d + 40 : 0) + 40) / (p.h + 55));
      $(".ficha .pf-stage").style.aspectRatio = String(Math.max(side ? 1.35 : 1.1, Math.min(side ? 2.8 : 2.2, r)));
    };
    fitStage(); window.addEventListener("resize", fitStage);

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
        <p class="opt-hint" id="h-interno">Va detrás de las puertas. En el plano se dibuja con línea de trazos.</p></div></fieldset>`;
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

    let tween = null;
    function drawWith(w) { plan._opts = Object.assign({}, st, { w }); drawProduct(plan); }
    function animateWidth(from, to) {
      if (reduce || from === to) return drawWith(to);
      cancelAnimationFrame(tween);
      const t0 = performance.now(), dur = 240;
      const ease = (t) => 1 - Math.pow(1 - t, 3);
      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        drawWith(Math.round(from + (to - from) * ease(t)));
        if (t < 1) tween = requestAnimationFrame(step);
      };
      tween = requestAnimationFrame(step);
    }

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
      if (hi) hi.textContent = st.frente === "puertas" ? "Va detrás de las puertas. En el plano se dibuja con línea de trazos." : "Solo con frente de puertas.";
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
    function update(prevW) {
      constraints();
      const rows = label();
      $("#order-list").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
      const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
      set("#v-w", `${st.w} cm`); set("#v-frente", M.labels[st.frente] || ""); set("#v-interno", st.interno ? "Con cajón" : "Sin cajón");
      set("#v-manija", M.labels[st.manija] || ""); set("#v-term", M.labels[st.term]); set("#v-color", M.colors.find((c) => c.id === st.color).name);
      $("#c-scale").textContent = `${st.w} × ${p.h} × ${p.d}`;
      $("#mb-sum").innerHTML = `<strong>${esc(p.name)}</strong>${esc(rows.map((r) => r[1]).join(" · "))}`;
      animateWidth(prevW == null ? st.w : prevW, st.w);
    }
    form.addEventListener("change", (e) => {
      const t = e.target, prevW = st.w;
      if (t.name === "w") st.w = +t.value;
      if (t.name === "frente") st.frente = t.value;
      if (t.name === "interno") st.interno = t.value === "si";
      if (t.name === "manija") st.manija = t.value;
      if (t.name === "term") st.term = t.value;
      if (t.name === "color") st.color = t.value;
      update(prevW);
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
    update(null);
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
     6. Placar a medida: vano → plano → WhatsApp
     ------------------------------------------------------------------ */
  const vano = $("#vano-form");
  if (vano) {
    const pl = $("#vano-plan");
    const upd = () => {
      ["w", "h", "d"].forEach((k) => {
        const v = +vano.elements[k].value;
        if (v >= 30 && v <= 400) pl.dataset[k] = v; else delete pl.dataset[k];
      });
      drawPlacar(pl);
    };
    vano.addEventListener("input", upd);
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
