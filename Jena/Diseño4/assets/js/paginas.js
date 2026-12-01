/* Armado de cada pantalla a partir de los datos y las piezas. */
(function () {
  const P = (M.paginas = {});

  const medidasTexto = (p) => {
    if (p.aMedida) return "A la medida de tu vano. Llega desarmado.";
    const m = p.medidas;
    return m.length === 1 ? `En ${m[0]} cm de ancho.` : `En ${m.slice(0, -1).join(", ")} y ${m[m.length - 1]} cm de ancho.`;
  };

  /* Portada: el frente de cuatro puertas */
  P.frente = () => {
    const lugar = M.$("[data-frente]");
    if (!lugar) return;
    lugar.innerHTML = M.secciones.map((s) => M.puerta.html(s)).join("");
  };

  /* 404: puertas chicas + un hueco sin puerta */
  P.falta = () => {
    const lugar = M.$("[data-falta]");
    if (!lugar) return;
    const [a, b, c, d] = M.secciones;
    lugar.innerHTML = [M.puerta.html(a), M.puerta.html(b),
      `<div class="hueco-vacio"><p>Acá iba<br>esta página.</p></div>`,
      M.puerta.html(c), M.puerta.html(d)].join("");
  };

  /* Catálogo: muebles a la misma escala, sobre el mismo piso */
  const productoHTML = (id, span) => {
    const p = M.productos[id];
    const term = M.terminacion.get() === "curva" && M.colores[p.color].curva ? "curva" : "recta";
    const ancho = p.aMedida ? p.vano.ancho : p.medida;
    const dibujo = M.mueble.html({ ancho, alto: p.alto, frente: p.frente, manija: p.manija, terminacion: term, color: p.color, nombre: p.nombre }, null,
      { etiqueta: `${p.nombre}, dibujo de ${ancho} por ${p.alto} cm` });
    return `
      <a class="producto${span >= 9 ? " catalogo__ancho" : ""}" style="grid-column: span ${span}" href="producto.html?p=${id}">
        <span class="producto__pared">${dibujo}</span>
        <span class="producto__datos">
          <span class="producto__nombre">${p.nombre}</span>
          <span class="producto__medidas">${medidasTexto(p)}</span>
          <span class="producto__accion">Elegir medida y color</span>
        </span>
      </a>`;
  };
  const CATALOGOS = {
    home: [
      [["rack", 6], ["vajillero", 4], ["cajonera", 3], ["mesaluz", 2]],
      [["recepcion", 4], ["nota", 11]],
    ],
    modulares: [[["placar", 6], ["bajo", 3], ["alto", 3], ["nota", 3]]],
  };
  P.catalogo = () => {
    M.$$("[data-catalogo]").forEach((lugar) => {
      const filas = CATALOGOS[lugar.dataset.catalogo];
      const nota = M.$("template", lugar);
      const notaHTML = nota ? nota.innerHTML : "";
      if (nota) lugar._nota = notaHTML;
      lugar.innerHTML = (nota ? nota.outerHTML : "") + filas.map((fila) => `
        <div class="catalogo__fila">
          ${fila.map(([id, span]) => id === "nota"
            ? `<div class="catalogo__nota${span >= 9 ? " catalogo__ancho" : ""}" style="grid-column: span ${span}">${notaHTML}</div>`
            : productoHTML(id, span)).join("")}
        </div>`).join("");
    });
  };
  document.addEventListener("terminacion", () => P.catalogo());

  /* Obra nueva: edificios grandes, medianos y chicos.
     La torre es ilustrativa: la misma cocina repetida en cada unidad. */
  const ESCALAS = {
    chico: { pisos: 4, por: 2, texto: "Edificios de pocas unidades. Mismo proceso: dibujo de la unidad tipo, corte en serie y colocación en obra." },
    mediano: { pisos: 8, por: 3, texto: "La misma cocina y el mismo placar se repiten piso por piso. La CNC corta cada pieza igual a la anterior." },
    grande: { pisos: 13, por: 4, texto: "Fabricamos por tandas, coordinadas con el avance de la obra. [Capacidad por tanda a confirmar]" },
  };
  P.escala = () => {
    const raiz = M.$("[data-escala]");
    if (!raiz) return;
    const torre = M.$(".torre", raiz);
    const texto = M.$("[data-escala-texto]", raiz);
    const poner = (k) => {
      const e = ESCALAS[k];
      M.$$(".escala__op", raiz).forEach((b) => b.setAttribute("aria-pressed", b.dataset.escala === k ? "true" : "false"));
      torre.innerHTML = `<span class="torre__suelo"></span>` + Array.from({ length: e.pisos }, () =>
        `<span class="torre__piso">${'<span class="torre__unidad"></span>'.repeat(e.por)}</span>`).join("");
      texto.innerHTML = e.texto.replace(/\[(.+?)\]/g, '<span class="dato">[$1]</span>');
    };
    raiz.addEventListener("click", (e) => { const b = e.target.closest(".escala__op"); if (b) poner(b.dataset.escala); });
    poner("mediano");
  };

  /* Modulares y placares: el placar llena el vano; el modular suma módulos */
  P.modulares = () => {
    const vano = M.$("[data-vano-demo]");
    if (vano) {
      const r = M.$("input[type=range]", vano);
      const out = M.$("output", vano);
      const esc = M.$(".banco-escena", vano);
      const pintar = () => {
        const w = Number(r.value);
        out.textContent = `${w} cm`;
        const e = Math.min(1.1, 520 / w, 250 / 240);
        esc.innerHTML = `<div class="vano" style="--esc:${e};--w:${w};--h:240">
          <span class="vano__pared" aria-hidden="true"></span>
          ${M.mueble.html({ ancho: w, alto: 240, frente: "puertas", manija: "gola", terminacion: M.terminacion.get(), color: "blanco", nombre: "Placar" }, e,
            { etiqueta: `Placar de ${w} cm que llena el vano` })}
        </div>`;
      };
      r.addEventListener("input", pintar);
      document.addEventListener("terminacion", pintar);
      pintar();
    }
    const sum = M.$("[data-sumador]");
    if (sum) {
      let mods = [90, 60, 120];
      const corrida = M.$(".corrida", sum);
      const total = M.$("[data-total]", sum);
      const pintar = () => {
        const e = Math.min(1.1, 520 / Math.max(240, mods.reduce((a, b) => a + b, 0)));
        corrida.innerHTML = mods.map((m) => M.mueble.html({ ancho: m, alto: 85, frente: m === 60 ? "cajones" : "puertas", manija: "gola", terminacion: M.terminacion.get(), color: "blanco", nombre: "Módulo" }, e,
          { etiqueta: `Módulo de ${m} cm` })).join("");
        const t = mods.reduce((a, b) => a + b, 0);
        total.innerHTML = mods.length ? `${mods.length} ${mods.length === 1 ? "módulo" : "módulos"}: <strong>${mods.join(" + ")} = ${t} cm</strong>` : "Sumá un módulo para empezar.";
        M.$("[data-quitar-mod]", sum).disabled = !mods.length;
        M.$$("[data-sumar]", sum).forEach((b) => (b.disabled = t + Number(b.dataset.sumar) > 450));
      };
      sum.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.sumar) mods.push(Number(b.dataset.sumar));
        if (b.hasAttribute("data-quitar-mod")) mods.pop();
        pintar();
      });
      document.addEventListener("terminacion", pintar);
      pintar();
    }
  };

  /* Contacto: cada vía es un frente. Las que se abren llevan gola; las fijas, gola ciega. */
  P.vias = () => {
    const lugar = M.$("[data-vias]");
    if (!lugar) return;
    const c = M.contacto;
    const vias = [
      { ico: "wa", nombre: "WhatsApp", valor: c.whatsappVisible, href: M.wa("Hola, les escribo desde la web de Carpintería Massone."), accion: "Escribir", externo: true },
      { ico: "mail", nombre: "Mail", valor: c.mailVisible, href: `mailto:${c.mail}`, accion: "Escribir un mail" },
      { ico: "reloj", nombre: "Horario", valor: c.horario },
      { ico: "ig", nombre: "Instagram", valor: c.instagram },
      { ico: "taller", nombre: "Taller", valor: c.taller },
    ];
    lugar.innerHTML = vias.map((v) => {
      const dentro = `<span class="gola gola--h" aria-hidden="true"></span>${M.ico[v.ico]}
        <span><span class="via__nombre">${v.nombre}</span><span class="via__valor"><span class="dato">${v.valor}</span></span></span>
        ${v.href ? `<span class="via__accion">${v.accion}</span>` : ""}`;
      return `<li>${v.href
        ? `<a class="via" href="${v.href}"${v.externo ? ' target="_blank" rel="noopener"' : ""}>${dentro}</a>`
        : `<div class="via via--fija">${dentro}</div>`}</li>`;
    }).join("");
  };

  P.pausa = () => {
    const w = M.$("[data-wa-pausa]"); if (!w) return;
    w.href = M.wa("Hola, vi que el sitio está en pausa. Quiero hacer una consulta.");
    M.$("[data-mail-pausa]").href = `mailto:${M.contacto.mail}`;
  };

  /* Fotos fuera de la primera pantalla: carga diferida (las reales llevan loading="lazy") */
  P.diferidas = () => M.$$("img[data-src]").forEach((i) => { i.loading = "lazy"; i.src = i.dataset.src; });
})();
