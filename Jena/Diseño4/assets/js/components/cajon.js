/* Cajón: todo lo que se despliega.
   Astro: <Cajon titulo resumen? num? abierto? client:visible>contenido</Cajon>
   Marcado esperado:
     <div class="cajon" data-cajon [data-abierto="true"]>
       <h3 class="cajon__titulo-h"><button class="cajon__frente">…</button></h3>
       <div class="cajon__caja"><div><div class="cajon__interior">…</div></div></div>
     </div>
   Estados: reposo · hover · foco · abierto · deshabilitado · error · ok
   En celular también se abre deslizando el frente hacia la derecha (y se cierra hacia la izquierda). */
(function () {
  let n = 0;

  function poner(cajon, abierto) {
    const frente = M.$(".cajon__frente", cajon);
    const caja = M.$(".cajon__caja", cajon);
    cajon.dataset.abierto = abierto ? "true" : "false";
    frente.setAttribute("aria-expanded", abierto ? "true" : "false");
    caja.inert = !abierto;
    const accion = M.$(".cajon__accion-texto", cajon);
    if (accion) accion.textContent = abierto ? (accion.dataset.cerrar || "Cerrar") : (accion.dataset.abrir || "Abrir");
    cajon.dispatchEvent(new CustomEvent("cajon", { bubbles: true, detail: { abierto } }));
  }

  function montarUno(cajon) {
    if (cajon.dataset.montado) return;
    cajon.dataset.montado = "1";
    const frente = M.$(".cajon__frente", cajon);
    const caja = M.$(".cajon__caja", cajon);
    const id = caja.id || "cajon-" + (++n);
    caja.id = id;
    frente.id = frente.id || id + "-frente";
    frente.setAttribute("aria-controls", id);
    caja.setAttribute("role", "region");
    caja.setAttribute("aria-labelledby", frente.id);
    poner(cajon, cajon.dataset.abierto === "true");

    frente.addEventListener("click", (e) => {
      if (frente.getAttribute("aria-disabled") === "true") { e.preventDefault(); return; }
      if (cajon._deslizado) { cajon._deslizado = false; return; }
      const grupo = cajon.closest("[data-cajonera-unica]");
      const abrir = cajon.dataset.abierto !== "true";
      if (grupo && abrir) M.$$("[data-cajon]", grupo).forEach((c) => c !== cajon && c.dataset.abierto === "true" && poner(c, false));
      poner(cajon, abrir);
    });

    // Deslizar con el dedo: un tirón corto alcanza (velocidad), sin umbral largo.
    let x0 = null, t0 = 0, y0 = 0;
    frente.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      x0 = e.clientX; y0 = e.clientY; t0 = performance.now();
    });
    frente.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0, dt = performance.now() - t0;
      x0 = null;
      if (Math.abs(dx) < Math.abs(dy) * 1.4) return;
      const vel = Math.abs(dx) / Math.max(dt, 1);
      if (Math.abs(dx) > 44 || vel > 0.35) {
        const abrir = dx > 0;
        if ((cajon.dataset.abierto === "true") !== abrir) { poner(cajon, abrir); cajon._deslizado = true; setTimeout(() => (cajon._deslizado = false), 350); }
      }
    });
    frente.addEventListener("pointercancel", () => (x0 = null));
  }

  M.cajon = {
    montar(raiz = document) { M.$$("[data-cajon]", raiz).forEach(montarUno); },
    abrir(cajon, v = true) { poner(cajon, v); },
    /* Plantilla para generar cajones desde datos (lo usa la ficha, la cajonera del proceso, etc.) */
    html({ titulo, resumen = "", num = "", abierto = false, contenido = "", nivel = 3, abrirTxt = "Abrir", cerrarTxt = "Cerrar", extraClase = "" }) {
      return `
      <div class="cajon ${extraClase}" data-cajon data-abierto="${abierto}">
        <h${nivel} class="cajon__titulo-h">
          <button type="button" class="cajon__frente" aria-expanded="${abierto}">
            <span class="gola gola--h" aria-hidden="true"></span>
            ${num ? `<span class="cajon__num">${num}</span>` : ""}
            <span class="cajon__nombre">${titulo}${resumen ? `<span class="cajon__resumen">${resumen}</span>` : ""}</span>
            <span class="cajon__accion"><span class="cajon__accion-texto" data-abrir="${abrirTxt}" data-cerrar="${cerrarTxt}">${abierto ? cerrarTxt : abrirTxt}</span>${M.ico.baja}</span>
          </button>
        </h${nivel}>
        <div class="cajon__caja"><div><div class="cajon__interior">${contenido}</div></div></div>
      </div>`;
    },
  };
})();
