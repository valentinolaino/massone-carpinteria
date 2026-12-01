/* Puerta: frente abatible que lleva a una sección.
   Astro: <Puerta seccion={...} client:load /> (enlace real; JS solo agrega el giro)
   Estados: reposo · hover (se entreabre 4°) · foco · abierta · deshabilitada
   Al hacer clic la hoja gira sobre su bisagra (380 ms), deja ver el interior y recién
   entonces navega. Esc durante el giro la vuelve a cerrar y cancela la navegación.
   Con movimiento reducido navega al instante. Ctrl/Cmd+clic abre en otra pestaña, sin giro. */
(function () {
  M.puerta = {
    html(s) {
      return `
      <a class="puerta ${s.bisagra === "der" ? "puerta--der" : ""}" href="${s.href}" data-puerta data-seccion="${s.id}"
         style="--puerta-t:${s.ancho >= 180 ? "var(--t-3xl)" : s.ancho >= 120 ? "var(--t-2xl)" : s.ancho >= 90 ? "var(--t-xl)" : "1.0625rem"}">
        <span class="puerta__hueco" aria-hidden="true">
          <span class="puerta__hueco-titulo">${s.nombre}</span>
          <ul>${s.hueco.map((h) => `<li>${h}</li>`).join("")}</ul>
        </span>
        <span class="puerta__hoja">
          <span class="puerta__cara">
            <span class="foto foto--lugar ${s.tono}" aria-hidden="true">
              <span class="foto__etiqueta">${s.foto}</span>
            </span>
            <span class="puerta__textos">
              <span class="puerta__nombre">${s.nombre}</span>
              <span class="puerta__texto">${s.texto}</span>
            </span>
          </span>
          <span class="puerta__gola-zona" aria-hidden="true"><span class="gola gola--v"></span></span>
        </span>
      </a>`;
    },
    montar(raiz = document) {
      M.$$("[data-puerta]", raiz).forEach((p) => {
        if (p.dataset.montado) return;
        p.dataset.montado = "1";
        p.addEventListener("click", (e) => {
          if (p.getAttribute("aria-disabled") === "true") { e.preventDefault(); return; }
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          if (M.movimientoReducido()) return; // navega directo
          e.preventDefault();
          abrir(p);
        });
      });
    },
  };

  let enCurso = null;

  function abrir(p) {
    if (enCurso) return;
    p.classList.add("esta-abierta");
    // El interior de esta puerta es el que "pasa a ocupar la pantalla" (view transition entre páginas).
    M.$(".puerta__hueco", p).style.viewTransitionName = "interior";
    let cancelado = false;
    const alEsc = (ev) => { if (ev.key === "Escape") { cancelado = true; cerrar(p); } };
    document.addEventListener("keydown", alEsc);
    const dur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bisagra-dur")) || 380;
    enCurso = setTimeout(() => {
      document.removeEventListener("keydown", alEsc);
      enCurso = null;
      if (!cancelado) location.href = p.href;
    }, dur + 40);
  }

  function cerrar(p) {
    clearTimeout(enCurso);
    enCurso = null;
    p.classList.remove("esta-abierta");
    M.$(".puerta__hueco", p).style.viewTransitionName = "";
  }

  // Al volver con "Atrás" (bfcache) la puerta tiene que estar cerrada otra vez.
  window.addEventListener("pageshow", () => {
    M.$$(".puerta.esta-abierta").forEach(cerrar);
  });
})();
