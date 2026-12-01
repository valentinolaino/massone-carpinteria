/* Mueble: dibuja un mueble de frente, compuesto por sus módulos, a escala.
   Lo usan la ficha (armado en vivo), los catálogos (todos a la misma escala,
   apoyados en el mismo piso) y la página 404.
   Astro: <Mueble config={...} escala={1.6} /> (sin JS: es solo marcado + CSS)
   config: { ancho, alto, frente: "puertas"|"cajones", manija: "vista"|"oculta"|"gola",
             terminacion: "recta"|"curva", color: id de M.colores, cajonInterno?: boolean,
             nombre?: string, vano?: {ancho, alto} } */
(function () {
  function cantidadPuertas(ancho) {
    if (ancho <= 60) return 1;
    return Math.max(2, Math.round(ancho / 60));
  }
  function grillaCajones(ancho, alto) {
    const filas = alto <= 60 ? 1 : alto <= 95 ? 3 : 4;
    const cols = filas === 1 ? cantidadPuertas(ancho) : ancho >= 150 ? 2 : 1;
    return { filas, cols };
  }

  function frentesHTML(c) {
    const manija = c.manija;
    const alto = c.alto;
    let html = "";
    if (c.frente === "cajones") {
      const { filas, cols } = grillaCajones(c.ancho, alto);
      for (let f = 0; f < filas; f++) {
        for (let k = 0; k < cols; k++) {
          html += `<span class="mueble__frente mueble__frente--cajon" style="grid-row:${f + 1};grid-column:${k + 1}">
            ${manija === "gola" ? '<span class="mueble__gola mueble__gola--h"></span>' : ""}
            ${manija === "vista" ? '<span class="mueble__manija mueble__manija--h"></span>' : ""}
          </span>`;
        }
      }
      return { html, cols, filas };
    }
    const n = cantidadPuertas(c.ancho);
    const alta = alto > 120;
    for (let k = 0; k < n; k++) {
      // las puertas abren en pares: la bisagra queda afuera y la gola o manija del lado que se encuentran
      const lado = n === 1 ? "der" : k % 2 === 0 ? "der" : "izq";
      html += `<span class="mueble__frente mueble__frente--puerta" style="grid-row:1;grid-column:${k + 1}">
        ${manija === "gola" ? `<span class="mueble__gola ${alta ? `mueble__gola--v mueble__gola--${lado}` : "mueble__gola--h"}"></span>` : ""}
        ${manija === "vista" ? `<span class="mueble__manija mueble__manija--v mueble__manija--${lado}"></span>` : ""}
        ${c.cajonInterno ? '<span class="mueble__interno" title="Cajón interno"></span>' : ""}
      </span>`;
    }
    return { html, cols: n, filas: 1 };
  }

  M.mueble = {
    cantidadPuertas,
    html(c, escala = 1.6, { etiqueta = "" } = {}) {
      const col = M.colores[c.color] || M.colores.blanco;
      const { html, cols, filas } = frentesHTML(c);
      const veta = col.veta ? " mueble--veta" : "";
      return `
      <figure class="mueble mueble--${c.terminacion}${veta}" role="img"
        aria-label="${M.esc(etiqueta || `${c.nombre || "Mueble"} de ${c.ancho} cm, ${c.frente}, manija ${c.manija}, terminación ${c.terminacion}, color ${col.nombre}`)}"
        style="${escala != null ? `--esc:${escala};` : ""}--w:${c.ancho};--h:${c.alto};--frente:${col.hex};--frente-canto:${col.canto};--cols:${cols};--filas:${filas}">
        <span class="mueble__casco"><span class="mueble__frentes">${html}</span></span>
        <span class="mueble__zocalo"></span>
      </figure>`;
    },
  };
})();
