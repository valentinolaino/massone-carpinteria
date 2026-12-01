/* Banco de piezas y estados documentados de la hoja de diseño. */
M.alCargar(() => {
  const s = M.secciones;

  // Banco: las cuatro puertas reales (navegan) y cajones de prueba.
  const bp = M.$("[data-banco-puertas]");
  if (bp) bp.innerHTML = s.map((x) => M.puerta.html(x)).join("");
  const bc = M.$("[data-banco-cajones]");
  if (bc) bc.innerHTML = [
    M.cajon.html({ titulo: "Cajón con resumen", resumen: "Una línea que dice qué hay adentro.", num: "1", contenido: "<p>Contenido del cajón. Puede llevar texto, fotos o un formulario.</p>" }),
    M.cajon.html({ titulo: "Cajón abierto de entrada", abierto: true, num: "2", contenido: "<p>Arranca abierto. Se cierra con el mismo frente.</p>" }),
    M.cajon.html({ titulo: "Cajón sin número", contenido: "<p>Para preguntas frecuentes.</p>" }),
  ].join("");
  const bm = M.$("[data-banco-muebles]");
  const pintarMuebles = () => {
    if (!bm) return;
    bm.innerHTML = [60, 90, 120, 180].map((w, i) => M.mueble.html({
      ancho: w, alto: 85, frente: i % 2 ? "cajones" : "puertas", manija: ["gola", "vista", "oculta", "gola"][i],
      terminacion: M.terminacion.get(), color: ["blanco", "gris", "grafito", "blanco"][i], nombre: `Módulo de ${w} cm`,
    }, null)).join("");
  };
  pintarMuebles();
  document.addEventListener("terminacion", pintarMuebles);

  // Estados documentados (forzados, no interactivos)
  const puertaEstado = (clase, titulo, nota, extra = "") => `
    <div class="estado ${clase}" inert>
      <b>${titulo}</b>
      <div class="casco__frentes" style="border-radius:var(--r-frente)">${M.puerta.html({ ...s[2], href: "#" }).replace('class="puerta', `class="puerta ${extra}`)}</div>
      <p>${nota}</p>
    </div>`;
  const ep = M.$("[data-estados-puerta]");
  if (ep) ep.innerHTML = [
    puertaEstado("", "Reposo", "Hoja cerrada, gola azul en sombra."),
    puertaEstado("estado--hover", "Hover", "Se entreabre 4° y el labio de la gola toma el dorado. 220 ms."),
    puertaEstado("estado--foco", "Foco (teclado)", "Canto dorado de 3 px por fuera de la hoja."),
    puertaEstado("estado--abierta", "Abierta", "Gira 100° sobre la bisagra y deja ver el interior. 380 ms."),
    `<div class="estado" inert><b>Deshabilitada</b><div class="casco__frentes" style="border-radius:var(--r-frente)">${M.puerta.html({ ...s[3], href: "#" }).replace("<a ", '<a aria-disabled="true" ')}</div><p>Sin gola: no se abre (sección no publicada).</p></div>`,
  ].join("");

  const cajonEstado = (clase, titulo, nota, opts) => `
    <div class="estado ${clase}" inert><b>${titulo}</b><div class="cajonera">${M.cajon.html({ titulo: "Corte CNC", resumen: "La máquina corta la placa.", num: "3", contenido: "<p>Interior del cajón.</p>", ...opts })}</div><p>${nota}</p></div>`;
  const ec = M.$("[data-estados-cajon]");
  if (ec) ec.innerHTML = [
    cajonEstado("", "Reposo", "Frente con gola arriba.", {}),
    cajonEstado("estado--cajon-hover", "Hover", "La gola toma luz (labio dorado).", {}),
    cajonEstado("estado--cajon-foco", "Foco", "Canto dorado alrededor del frente.", {}),
    cajonEstado("", "Abierto", "Sale la caja, más angosta que el frente. 360 ms con freno.", { abierto: true }),
    cajonEstado("", "Deshabilitado", "Gola ciega, texto atenuado.", { extraClase: "estado-deshab" }),
    cajonEstado("", "Error", "Canto rojo: hay un campo inválido adentro.", { extraClase: "estado-error" }),
    cajonEstado("", "Éxito", "Canto verde: lo de adentro se envió bien.", { extraClase: "estado-ok" }),
  ].join("");
  M.$$(".estado-deshab .cajon__frente").forEach((b) => b.setAttribute("aria-disabled", "true"));
  M.$$(".estado-error").forEach((c) => (c.dataset.estado = "error"));
  M.$$(".estado-ok").forEach((c) => (c.dataset.estado = "ok"));

  const ei = M.$("[data-estados-interruptor]");
  if (ei) {
    const base = M.interruptor.html();
    ei.innerHTML = `
      <div class="estado"><b>Interactivo</b>${base}<p>Recta o curva: cambia todo el sitio.</p></div>
      <div class="estado estado--int-foco" inert><b>Foco</b>${M.interruptor.html()}<p>Canto dorado en la opción con foco.</p></div>
      <div class="estado" inert><b>Deshabilitado (ficha)</b>
        <div class="opciones"><label class="opcion"><input type="radio" checked><span class="opcion__pieza"><span class="opcion__esquina">${M.ico.recta}</span>Recta</span></label><label class="opcion"><input type="radio" disabled><span class="opcion__pieza"><span class="opcion__esquina">${M.ico.curva}</span>Curva</span></label></div>
        <p>Con un color que no admite curva. El motivo se explica debajo.</p></div>`;
    M.interruptor.montar(ei);
  }
  M.$$("[data-interruptor-lugar]").forEach((el) => (el.outerHTML = M.interruptor.html()));
  M.interruptor.montar();
  M.puerta.montar();
  M.cajon.montar();
});
