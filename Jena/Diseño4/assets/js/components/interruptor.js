/* Interruptor Recta / Curva.
   Astro: <Interruptor client:load /> · Props: { nombre?: string; compacto?: boolean }
   Estados: reposo · hover · foco · elegido · deshabilitado (en ficha) */
(function () {
  let n = 0;
  M.interruptor = {
    html({ compacto = false } = {}) {
      const id = "term-" + (++n);
      const actual = M.terminacion.get();
      return `
      <fieldset class="interruptor${compacto ? " interruptor--compacto" : ""}" data-interruptor>
        <legend>Terminación</legend>
        <div class="interruptor__riel">
          <span class="interruptor__taco" aria-hidden="true"></span>
          <label class="interruptor__op">
            <input type="radio" name="${id}" value="recta" ${actual === "recta" ? "checked" : ""}>
            <span>${M.ico.recta}Recta</span>
          </label>
          <label class="interruptor__op">
            <input type="radio" name="${id}" value="curva" ${actual === "curva" ? "checked" : ""}>
            <span>${M.ico.curva}Curva</span>
          </label>
        </div>
      </fieldset>`;
    },
    montar(raiz = document) {
      M.$$("[data-interruptor]", raiz).forEach((f) => {
        if (f.dataset.montado) return;
        f.dataset.montado = "1";
        f.addEventListener("change", (e) => {
          if (e.target.matches("input[type=radio]")) M.terminacion.set(e.target.value);
        });
      });
    },
  };

  // Todos los interruptores de la página (encabezado, menú del celular, hoja) quedan sincronizados.
  document.addEventListener("terminacion", (e) => {
    M.$$("[data-interruptor] input[type=radio]").forEach((i) => { i.checked = i.value === e.detail; });
  });
})();
