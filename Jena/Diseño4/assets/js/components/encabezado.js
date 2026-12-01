/* Encabezado (la tapa del mueble) + menú del celular (un cajón que sale de la tapa).
   Astro: <Encabezado seccionActual="edificios" /> con el menú como isla <MenuCajon client:media="(max-width: 1179px)" />
   La navegación queda siempre visible: cuatro secciones + Contacto + WhatsApp. */
(function () {
  const items = () => [
    ...M.secciones.map((s) => ({ id: s.id, nombre: s.nombre.replace("­", ""), href: s.href })),
    { id: "contacto", nombre: "Contacto", href: "contacto.html" },
  ];

  function html(actual) {
    const nav = items().map((i) => `
      <li><a href="${i.href}" class="tapa__enlace" ${i.id === actual ? 'aria-current="page"' : ""}>${i.nombre}</a></li>`).join("");
    const menu = items().map((i) => `
      <li>
        <a href="${i.href}" class="menu-cajon__frente" ${i.id === actual ? 'aria-current="page"' : ""}>
          <span class="gola gola--h" aria-hidden="true"></span>
          <span class="menu-cajon__nombre">${i.nombre}</span>
        </a>
      </li>`).join("");
    const waTexto = "Hola, les escribo desde la web de Carpintería Massone.";
    return `
    <a class="saltar" href="#contenido">Saltar al contenido</a>
    <header class="tapa">
      <div class="pared tapa__fila">
        <a class="marca" href="index.html" aria-label="Carpintería Massone, portada">
          <img src="assets/img/isotipo.png" alt="" width="62" height="40">
          <span class="marca__nombre" aria-hidden="true" translate="no">Carpintería<br>Massone</span>
        </a>
        <nav class="tapa__nav" aria-label="Secciones"><ul role="list">${nav}</ul></nav>
        <div class="tapa__acciones">
          <div class="tapa__interruptor">${M.interruptor.html()}</div>
          <a class="boton boton--wa tapa__wa" href="${M.wa(waTexto)}" target="_blank" rel="noopener">
            ${M.ico.wa}<span class="tapa__wa-texto">WhatsApp</span>
          </a>
          <button type="button" class="boton boton--canto tapa__menu" aria-expanded="false" aria-controls="menu-cajon">
            <span class="tapa__menu-gola" aria-hidden="true"></span>Menú
          </button>
        </div>
      </div>
    </header>
    <div class="menu-cajon" id="menu-cajon" role="dialog" aria-modal="true" aria-label="Menú" data-abierto="false" inert>
      <div class="menu-cajon__fondo" data-cerrar-menu></div>
      <div class="menu-cajon__caja">
        <nav aria-label="Secciones"><ul role="list" class="menu-cajon__lista">${menu}</ul></nav>
        <div class="menu-cajon__pie">
          ${M.interruptor.html()}
          <a class="boton boton--wa" href="${M.wa(waTexto)}" target="_blank" rel="noopener">${M.ico.wa}Consultar por WhatsApp</a>
          <button type="button" class="boton boton--canto" data-cerrar-menu>${M.ico.cerrar}Cerrar menú</button>
        </div>
        <div class="menu-cajon__tirador" aria-hidden="true"><span class="gola gola--h"></span></div>
      </div>
    </div>`;
  }

  function montarMenu() {
    const boton = M.$(".tapa__menu");
    const menu = M.$("#menu-cajon");
    if (!boton || !menu) return;
    const caja = M.$(".menu-cajon__caja", menu);

    const abrir = (v) => {
      menu.dataset.abierto = v ? "true" : "false";
      menu.inert = !v;
      boton.setAttribute("aria-expanded", v ? "true" : "false");
      document.documentElement.classList.toggle("menu-abierto", v);
      if (v) setTimeout(() => M.$(".menu-cajon__frente", menu)?.focus({ focusVisible: false }), 60);
      else boton.focus();
    };
    boton.addEventListener("click", () => abrir(menu.dataset.abierto !== "true"));
    M.$$("[data-cerrar-menu]", menu).forEach((b) => b.addEventListener("click", () => abrir(false)));
    document.addEventListener("keydown", (e) => {
      if (menu.dataset.abierto !== "true") return;
      if (e.key === "Escape") abrir(false);
      if (e.key === "Tab") { // el foco queda adentro del cajón
        const f = M.$$("a, button, input", caja).filter((el) => !el.disabled);
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    // Deslizar hacia arriba lo cierra: el cajón sigue al dedo y vuelve a su guía.
    let y0 = null, t0 = 0, dy = 0;
    caja.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") { y0 = e.clientY; t0 = performance.now(); dy = 0; } });
    caja.addEventListener("pointermove", (e) => {
      if (y0 === null) return;
      dy = Math.min(0, e.clientY - y0);
      if (dy < -6) { caja.style.transition = "none"; caja.style.transform = `translateY(${dy}px)`; }
    });
    const soltar = () => {
      if (y0 === null) return;
      const vel = Math.abs(dy) / Math.max(performance.now() - t0, 1);
      y0 = null; caja.style.transition = ""; caja.style.transform = "";
      if (dy < -80 || (dy < -20 && vel > 0.4)) abrir(false);
    };
    caja.addEventListener("pointerup", soltar);
    caja.addEventListener("pointercancel", soltar);
    window.matchMedia("(min-width: 1180px)").addEventListener("change", (m) => m.matches && menu.dataset.abierto === "true" && abrir(false));
  }

  M.encabezado = {
    montar() {
      const lugar = M.$("[data-encabezado]");
      if (!lugar) return;
      lugar.outerHTML = html(document.body.dataset.seccion || "");
      M.interruptor.montar();
      montarMenu();
    },
  };
})();
