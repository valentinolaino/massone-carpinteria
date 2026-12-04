/* Carpintería Massone · Propuesta 4 «Arte Concreto». Sin backend: los botones arman enlaces wa.me y mailto. */
(function () {
  "use strict";
  const M = window.M;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mov = document.documentElement.classList.contains("mov");
  Object.assign(M, {
    $, $$, esc, mov,
    wa: (texto) => `https://wa.me/${M.contacto.whatsapp}?text=${encodeURIComponent(texto)}`,
    mail: (asunto, cuerpo) => `mailto:${M.contacto.mail}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`,
    marcador: (s) => `<span class="marcador">${esc(s)}</span>`,
    ico: {
      wa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.7 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.4-.3Z"/></svg>',
      mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>',
    },
  });

  /* ---------- Navegación: sección actual y menú del celular ---------- */
  const seccion = document.body.dataset.seccion;
  $$(".nav a, .menu a").forEach((a) => { if (a.dataset.seccion === seccion) a.setAttribute("aria-current", "page"); });
  const boton = $(".menu-btn"), menu = $("#menu");
  if (boton && menu) {
    const abrir = (si) => {
      boton.setAttribute("aria-expanded", String(si));
      boton.querySelector(".menu-btn__texto").textContent = si ? "Cerrar" : "Menú";
      menu.hidden = !si;
      document.documentElement.style.overflow = si ? "hidden" : "";
      if (si) menu.querySelector("a").focus({ preventScroll: true });
    };
    boton.addEventListener("click", () => abrir(menu.hidden));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { abrir(false); boton.focus(); } });
    matchMedia("(min-width: 1081px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) abrir(false); });
  }

  /* ---------- Catálogo: tarjetas iguales; la silueta de cada una muestra ancho y alto a la misma escala ---------- */
  $$("[data-catalogo]").forEach((raiz) => {
    const ids = Object.keys(M.productos).filter((id) => M.productos[id].seccion === raiz.dataset.catalogo);
    const orden = raiz.dataset.orden ? raiz.dataset.orden.split(",") : ids;
    const ESCALA = 240; // cm que ocupa todo el ancho de la regla
    let html = orden.map((id) => {
      const p = M.productos[id];
      const ancho = p.aMedida ? p.vano.ancho : Math.max(...p.medidas);
      const cm = p.aMedida ? "A medida" : p.medidas.length > 1 ? `${p.medidas.join(" o ")} cm` : `${p.medidas[0]} cm`;
      const medidas = p.aMedida ? "Alto y ancho de tu vano" : `${p.alto} cm de alto`;
      return `<a class="mueble" href="producto.html?p=${id}">
        <div class="foto mueble__foto" data-foto="${esc(p.foto)}"><img src="assets/img/ejemplos/${p.img}.jpg" alt="${esc(p.imgAlt)}" loading="lazy" decoding="async"></div>
        <div class="mueble__info">
          <div class="mueble__cabeza"><h3>${esc(p.nombre)}</h3><span class="mueble__cm">${cm}</span></div>
          <span class="mueble__escala" aria-hidden="true"><i style="width:${(ancho / ESCALA) * 100}%;height:${(p.alto / ESCALA) * 100}%"></i></span>
          <p class="mueble__txt">${medidas}. ${esc(p.texto)}</p>
        </div></a>`;
    }).join("");
    const otro = raiz.querySelector("template");
    if (otro) html += otro.innerHTML;
    raiz.innerHTML = html;
  });

  /* ---------- Enlaces de contacto ---------- */
  $$("[data-wa]").forEach((a) => {
    a.href = M.wa(a.dataset.wa || "Hola, les escribo desde la web de Carpintería Massone.");
    a.target = "_blank"; a.rel = "noopener";
    if (a.hasAttribute("data-ico")) a.insertAdjacentHTML("afterbegin", M.ico.wa);
  });
  $$("[data-mail]").forEach((a) => {
    a.href = M.mail(a.dataset.mail || "Consulta desde la web", "Hola, les escribo desde la web de Carpintería Massone.\n\n");
    if (a.hasAttribute("data-ico")) a.insertAdjacentHTML("afterbegin", M.ico.mail);
  });
  $$("[data-dato]").forEach((el) => { el.textContent = M.contacto[el.dataset.dato]; });

  /* ---------- Fotos que se descubren al entrar en pantalla ---------- */
  const entradas = $$("[data-entra]");
  if (mov && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const img = e.target.querySelector("img");
      const ver = () => requestAnimationFrame(() => e.target.classList.add("es-visible"));
      if (!img || img.complete) ver();
      else { img.loading = "eager"; img.addEventListener("load", ver, { once: true }); img.addEventListener("error", ver, { once: true }); setTimeout(ver, 1200); }
    }), { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    entradas.forEach((el) => io.observe(el));
  } else entradas.forEach((el) => el.classList.add("es-visible"));

  /* ---------- Escenas ligadas al scroll nativo ----------
     No se intercepta ni se suaviza el desplazamiento: se lee la posición y se escribe un progreso (0 a 1) en una variable CSS. */
  const escenas = [];
  const serie = $(".serie");
  if (serie) {
    const fachada = $(".fachada", serie), cuenta = $(".serie__cuenta b", serie);
    escenas.push({
      el: serie,
      calc: (r, vh) => (-r.top) / Math.max(1, r.height - vh),
      pintar: (p) => {
        fachada.style.setProperty("--p", p.toFixed(4));
        const total = matchMedia("(max-width: 900px)").matches ? 36 : 48;
        const n = Math.max(1, Math.min(total, Math.round(p * total)));
        if (cuenta.textContent !== String(n)) cuenta.textContent = n;
      },
    });
  }
  $$("[data-progreso]").forEach((el) => {
    const dest = el.dataset.progreso === "self" ? el : $(el.dataset.progreso, el) || el;
    const nombre = el.dataset.var || "--p";
    escenas.push({ el, calc: (r, vh) => (vh * 0.92 - r.top) / (vh * 0.55), pintar: (p) => dest.style.setProperty(nombre, p.toFixed(4)) });
  });
  if (mov && escenas.length) {
    const activas = new Set();
    let pedido = false;
    const cuadro = () => {
      pedido = false;
      const vh = innerHeight;
      activas.forEach((s) => { const r = s.el.getBoundingClientRect(); s.pintar(Math.min(1, Math.max(0, s.calc(r, vh)))); });
    };
    const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(cuadro); } };
    const io = new IntersectionObserver((es) => { es.forEach((e) => { const s = escenas.find((x) => x.el === e.target); e.isIntersecting ? activas.add(s) : activas.delete(s); }); pedir(); }, { rootMargin: "25% 0px 25% 0px" });
    escenas.forEach((s) => { s.pintar(0); io.observe(s.el); });
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir, { passive: true });
  }

  /* ---------- Pasos: se enciende el que está en el centro de la pantalla ---------- */
  const pasos = $$(".pasos li");
  if (pasos.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("es-actual", e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" });
    pasos.forEach((li) => io.observe(li));
  }

  /* ---------- Placar o modular: el plano elegido crece y muestra su detalle ---------- */
  $$(".compara-bloque").forEach((bloque) => {
    const compara = $(".compara", bloque);
    const botones = $$("[data-elegir]", bloque);
    const elegir = (v) => {
      compara.dataset.elegido = v;
      botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.elegir === v)));
      $$(".opcion", compara).forEach((o) => { const si = o.dataset.opcion === v; $(".opcion__mas", o).inert = !si; });
    };
    botones.forEach((b) => b.addEventListener("click", () => elegir(b.dataset.elegir)));
    $$(".opcion__mas", compara).forEach((m) => { m.inert = true; });
  });

  /* ---------- Sumá módulos: la pared se arma con anchos reales ---------- */
  $$(".sumador").forEach((s) => {
    const pared = $(".sumador__pared", s), total = $(".sumador__total", s), MAX = 600;
    const mods = [];
    const pintar = () => {
      const suma = mods.reduce((a, b) => a + b, 0);
      pared.innerHTML = mods.map((m) => `<span class="sumador__mod" data-m="${m}" style="width:calc(${(m / MAX) * 100}% - 3px)">${m}</span>`).join("");
      total.textContent = mods.length ? `${mods.length} ${mods.length === 1 ? "módulo" : "módulos"}: ${suma} cm de pared` : "Sumá módulos para ver cuánto ocupa la pared.";
      $$("[data-sumar]", s).forEach((b) => { b.disabled = suma + +b.dataset.sumar > MAX; });
      $("[data-quitar]", s).disabled = !mods.length;
    };
    $$("[data-sumar]", s).forEach((b) => b.addEventListener("click", () => { mods.push(+b.dataset.sumar); pintar(); }));
    $("[data-quitar]", s).addEventListener("click", () => { mods.pop(); pintar(); });
    pintar();
  });
})();
