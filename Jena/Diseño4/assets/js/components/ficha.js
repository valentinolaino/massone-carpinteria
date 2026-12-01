/* Ficha de producto: el mueble se arma en vivo, como en el taller.
   Astro: <Ficha producto={...} client:load /> (isla React con estado local)
   Estados de cada opción: reposo · hover · foco · elegida · deshabilitada (con motivo)
   Estados del envío: listo · error (falta nombre / demasiadas palabras) · enviado a WhatsApp */
(function () {
  const NOMBRE_FRENTE = { puertas: "Puertas", cajones: "Cajones" };
  const NOMBRE_MANIJA = { vista: "Vista", oculta: "Oculta", gola: "Gola" };
  const DESC_MANIJA = {
    vista: "Una manija de aluminio sobre el frente.",
    oculta: "Sin manija: el frente se abre empujando [herraje a confirmar].",
    gola: "Una ranura en el canto para meter los dedos.",
  };
  const SECCION = { home: ["Massone Home", "home.html"], modulares: ["Modulares y placares", "modulares.html"] };

  const contarPalabras = (t) => (t.trim().match(/\S+/g) || []).length;

  function leerEstado(p) {
    const q = new URLSearchParams(location.search);
    const term = q.get("terminacion") || M.terminacion.get();
    const e = {
      medida: Number(q.get("medida")) || p.medida,
      frente: q.get("frente") || p.frente,
      manija: q.get("manija") || p.manija,
      terminacion: term,
      color: q.get("color") || p.color,
      cajonInterno: q.get("interno") === "si",
      vano: { ...(p.vano || {}) },
    };
    if (!p.aMedida && !p.medidas.includes(e.medida)) e.medida = p.medida;
    if (!p.frentes.includes(e.frente)) e.frente = p.frente;
    if (!p.manijas.includes(e.manija)) e.manija = p.manija;
    if (!p.colores.includes(e.color)) e.color = p.color;
    if (e.terminacion === "curva" && !M.colores[e.color].curva) e.terminacion = "recta";
    return e;
  }

  function opcion({ nombre, valor, elegido, deshabilitado, motivoId, contenido, clase = "", estilo = "" }) {
    return `<label class="opcion ${clase}" ${estilo ? `style="${estilo}"` : ""}>
      <input type="radio" name="${nombre}" value="${valor}" ${elegido ? "checked" : ""} ${deshabilitado ? `disabled aria-describedby="${motivoId}"` : ""}>
      <span class="opcion__pieza">${contenido}</span>
    </label>`;
  }

  function opcionesHTML(p, e) {
    const curvaOk = M.colores[e.color].curva;
    const motivos = [];
    let h = "";

    // Medida: cada botón tiene el ancho proporcional de su módulo (2 : 3 : 4 : 6).
    if (p.aMedida) {
      const L = p.limites;
      h += `<fieldset class="ficha__grupo">
        <legend>Medida del vano</legend>
        <p class="ficha__ayuda" id="ayuda-vano">Medí el hueco de pared a pared: ancho, alto y fondo (profundidad). Lo fabricamos a esa medida y llega desarmado.</p>
        <div class="ficha__vano">
          ${["ancho", "alto", "prof"].map((k) => `
          <div class="campo campo--chico">
            <label for="vano-${k}">${{ ancho: "Ancho", alto: "Alto", prof: "Fondo" }[k]} <span class="campo__unidad">(cm)</span></label>
            <input id="vano-${k}" name="vano-${k}" type="number" inputmode="numeric" min="${L[k][0]}" max="${L[k][1]}" step="1" value="${e.vano[k]}" aria-describedby="vano-${k}-error ayuda-vano">
            <p class="campo__error" id="vano-${k}-error" hidden></p>
          </div>`).join("")}
        </div>
        <p class="nota">Medidas posibles: ancho ${L.ancho[0]} a ${L.ancho[1]} cm, alto ${L.alto[0]} a ${L.alto[1]} cm, fondo ${L.prof[0]} a ${L.prof[1]} cm. <span class="dato">[límites a confirmar]</span></p>
      </fieldset>`;
    } else {
      const fuera = [60, 90, 120, 180].filter((m) => !p.medidas.includes(m));
      if (fuera.length) motivos.push(["motivo-medida", `${p.nombre} se fabrica en ${p.medidas.join(" y ")} cm.`]);
      h += `<fieldset class="ficha__grupo">
        <legend>Medida</legend>
        <div class="opciones opciones--medida">
          ${[60, 90, 120, 180].map((m) => opcion({
            nombre: "medida", valor: m, elegido: e.medida === m, deshabilitado: !p.medidas.includes(m), motivoId: "motivo-medida",
            clase: "opcion--medida", estilo: `--u:${m / 30}`, contenido: `<span class="opcion__valor">${m}</span><span class="opcion__unidad">cm</span>`,
          })).join("")}
        </div>
      </fieldset>`;
    }

    // Frente
    const frentes = ["puertas", "cajones"];
    const sin = p.sinFrente || {};
    const motivoFrente = Object.values(sin)[0];
    if (motivoFrente) motivos.push(["motivo-frente", motivoFrente]);
    h += `<fieldset class="ficha__grupo">
      <legend>Frente</legend>
      <div class="opciones">
        ${frentes.map((f) => opcion({
          nombre: "frente", valor: f, elegido: e.frente === f, deshabilitado: !p.frentes.includes(f), motivoId: "motivo-frente",
          contenido: `<span class="opcion__dibujo opcion__dibujo--${f}" aria-hidden="true"></span>${NOMBRE_FRENTE[f]}`,
        })).join("")}
      </div>
    </fieldset>`;

    if (p.cajonInterno && e.frente === "puertas") {
      h += `<fieldset class="ficha__grupo">
        <legend>Cajón interno</legend>
        <div class="opciones">
          ${opcion({ nombre: "interno", valor: "no", elegido: !e.cajonInterno, contenido: "Sin cajón interno" })}
          ${opcion({ nombre: "interno", valor: "si", elegido: e.cajonInterno, contenido: "Con cajón interno" })}
        </div>
      </fieldset>`;
    }

    // Manija
    const sinManija = ["vista", "oculta", "gola"].filter((m) => !p.manijas.includes(m));
    if (sinManija.length) motivos.push(["motivo-manija", `${p.nombre} no se hace con manija ${sinManija.map((m) => NOMBRE_MANIJA[m].toLowerCase()).join(" ni ")}.`]);
    h += `<fieldset class="ficha__grupo">
      <legend>Manija</legend>
      <div class="opciones">
        ${["vista", "oculta", "gola"].map((m) => opcion({
          nombre: "manija", valor: m, elegido: e.manija === m, deshabilitado: !p.manijas.includes(m), motivoId: "motivo-manija",
          contenido: `<span class="opcion__dibujo opcion__dibujo--m-${m}" aria-hidden="true"></span>${NOMBRE_MANIJA[m]}`,
        })).join("")}
      </div>
      <p class="ficha__ayuda">${DESC_MANIJA[e.manija]}</p>
    </fieldset>`;

    // Terminación
    if (!curvaOk) motivos.push(["motivo-curva", `${M.colores[e.color].nombre}: ${M.motivoSinCurva} <span class="dato">[a confirmar]</span>`]);
    h += `<fieldset class="ficha__grupo">
      <legend>Terminación</legend>
      <div class="opciones">
        ${opcion({ nombre: "terminacion", valor: "recta", elegido: e.terminacion === "recta", contenido: `<span class="opcion__esquina">${M.ico.recta}</span>Recta` })}
        ${opcion({ nombre: "terminacion", valor: "curva", elegido: e.terminacion === "curva", deshabilitado: !curvaOk, motivoId: "motivo-curva", contenido: `<span class="opcion__esquina">${M.ico.curva}</span>Curva` })}
      </div>
    </fieldset>`;

    // Color: con curva elegida, los colores que no la admiten quedan deshabilitados (y al revés).
    const bloqueados = e.terminacion === "curva" ? p.colores.filter((c) => !M.colores[c].curva) : [];
    if (bloqueados.length) motivos.push(["motivo-color", `${bloqueados.map((c) => M.colores[c].nombre).join(", ")} no admite terminación curva. Para elegirlo, pasá a recta. ${M.motivoSinCurva} <span class="dato">[a confirmar]</span>`]);
    h += `<fieldset class="ficha__grupo">
      <legend>Color <span class="dato">[colores reales a confirmar]</span></legend>
      <div class="opciones opciones--color">
        ${p.colores.map((c) => opcion({
          nombre: "color", valor: c, elegido: e.color === c, deshabilitado: bloqueados.includes(c), motivoId: "motivo-color",
          clase: "opcion--color",
          contenido: `<span class="opcion__muestra${M.colores[c].veta ? " opcion__muestra--veta" : ""}" style="--c:${M.colores[c].hex};--k:${M.colores[c].canto}" aria-hidden="true"></span>${M.colores[c].nombre}`,
        })).join("")}
      </div>
    </fieldset>`;

    const motivosHTML = motivos.length
      ? `<div class="ficha__motivos">${motivos.map(([id, t]) => `<p id="${id}" class="ficha__motivo">${M.ico.alerta}<span>${t}</span></p>`).join("")}</div>`
      : "";
    return h + motivosHTML;
  }

  function resumen(p, e) {
    const filas = [];
    if (p.aMedida) filas.push(["Vano", `${e.vano.ancho} × ${e.vano.alto} × ${e.vano.prof} cm (ancho × alto × prof.)`]);
    else filas.push(["Medida", `${e.medida} cm de ancho`]);
    filas.push(["Frente", NOMBRE_FRENTE[e.frente]]);
    if (p.cajonInterno && e.frente === "puertas") filas.push(["Cajón interno", e.cajonInterno ? "Sí" : "No"]);
    filas.push(["Manija", NOMBRE_MANIJA[e.manija]]);
    filas.push(["Terminación", e.terminacion === "curva" ? "Curva" : "Recta"]);
    filas.push(["Color", M.colores[e.color].nombre]);
    return filas;
  }

  function mensaje(p, e, nombre, detalles) {
    const lineas = resumen(p, e).map(([k, v]) => `${k}: ${v}`);
    return [
      `Hola, soy ${nombre.trim()}. Quiero consultar por este mueble:`,
      ``,
      `${p.nombre} (${SECCION[p.seccion][0]})`,
      ...lineas,
      detalles.trim() ? `Detalles: ${detalles.trim()}` : null,
      ``,
      `Lo armé en la web: ${location.href}`,
    ].filter((l) => l !== null).join("\n");
  }

  function escena(p, e) {
    if (p.aMedida) {
      const v = e.vano;
      const esc = Math.min(1.45, 420 / v.alto, 640 / v.ancho);
      return `<div class="vano" style="--esc:${esc};--w:${v.ancho};--h:${v.alto}">
        <span class="vano__pared" aria-hidden="true"></span>
        ${M.mueble.html({ ancho: v.ancho, alto: v.alto, frente: "puertas", manija: e.manija, terminacion: e.terminacion, color: e.color, cajonInterno: e.cajonInterno, nombre: p.nombre }, esc,
          { etiqueta: `${p.nombre} dentro de un vano de ${v.ancho} por ${v.alto} cm, manija ${e.manija}, terminación ${e.terminacion}, color ${M.colores[e.color].nombre}` })}
      </div>`;
    }
    // Escala fija por mueble: al cambiar la medida, el mueble cambia de ancho en pantalla.
    const esc = Math.min(3.2, 620 / Math.max(...p.medidas, 120), 400 / p.alto);
    return M.mueble.html({ ancho: e.medida, alto: p.alto, frente: e.frente, manija: e.manija, terminacion: e.terminacion, color: e.color, cajonInterno: e.cajonInterno, nombre: p.nombre }, esc);
  }

  /* Cambia el mueble en pantalla sin saltos: el casco nuevo arranca con el ancho,
     el alto y las puntas del anterior y llega a las suyas con la curva de la corredera. */
  function ponerEscena(escenario, html) {
    const viejo = M.$(".mueble__casco", escenario);
    const antes = viejo && {
      w: viejo.offsetWidth, h: viejo.offsetHeight, r: getComputedStyle(viejo).borderTopLeftRadius,
      fr: M.$$(".mueble__frente", viejo).map((f) => getComputedStyle(f).borderTopLeftRadius),
    };
    escenario.innerHTML = html;
    const nuevo = M.$(".mueble__casco", escenario);
    if (!antes || !nuevo || M.movimientoReducido()) return;
    const opts = { duration: 360, easing: "cubic-bezier(0.16, 1, 0.3, 1)" };
    const cs = getComputedStyle(nuevo);
    nuevo.animate([
      { width: antes.w + "px", height: antes.h + "px", borderRadius: antes.r },
      { width: nuevo.offsetWidth + "px", height: nuevo.offsetHeight + "px", borderRadius: cs.borderTopLeftRadius },
    ], opts);
    M.$$(".mueble__frente", nuevo).forEach((f, i) => {
      const r0 = antes.fr[i] ?? antes.fr[antes.fr.length - 1];
      const r1 = getComputedStyle(f).borderTopLeftRadius;
      if (r0 && r0 !== r1) f.animate([{ borderRadius: r0 }, { borderRadius: r1 }], { duration: 320, easing: "cubic-bezier(0.65, 0, 0.35, 1)" });
    });
  }

  M.ficha = {
    montar() {
      const raiz = M.$("[data-ficha]");
      if (!raiz) return;
      const id = new URLSearchParams(location.search).get("p") || "rack";
      const p = M.productos[id];
      if (!p) {
        document.title = "Mueble no encontrado · Carpintería Massone";
        raiz.innerHTML = `
          <div class="ficha-vacia placa">
            <h1 class="titulo-seccion">Ese mueble no está en el catálogo.</h1>
            <p class="bajada">Puede que lo hayamos sacado o que el enlace esté incompleto. Elegí uno de los catálogos:</p>
            <p class="acciones"><a class="boton boton--azul" href="home.html">Ver Massone Home</a> <a class="boton boton--canto" href="modulares.html">Ver Modulares y placares</a></p>
          </div>`;
        return;
      }
      document.title = `${p.nombre} · Carpintería Massone`;
      document.body.dataset.seccion = p.seccion;
      const e = leerEstado(p);
      const [secNombre, secHref] = SECCION[p.seccion];

      raiz.innerHTML = `
        <nav class="miga" aria-label="Ubicación"><a class="enlace" href="${secHref}">${secNombre}</a><span aria-hidden="true"> / </span><span aria-current="page">${p.nombre}</span></nav>
        <div class="ficha">
          <div class="ficha__banco">
            <div class="ficha__titulo">
              <h1 class="titulo-seccion">${p.nombre}</h1>
              <p class="bajada">${p.texto}</p>
            </div>
            <div class="ficha__escenario" data-escenario aria-live="polite"></div>
            <p class="ficha__medidas nota" data-medidas></p>
            <div class="foto foto--lugar tono-living ficha__foto">
              <span class="foto__etiqueta">${p.foto}</span>
            </div>
          </div>
          <form class="ficha__opciones placa" novalidate data-form-ficha>
            <h2 class="vh">Elegí las variantes</h2>
            <div data-opciones></div>
            <div class="ficha__grupo">
              <div class="campo">
                <label for="ficha-nombre">Tu nombre</label>
                <input id="ficha-nombre" name="nombre" autocomplete="name" aria-describedby="ficha-nombre-error" required>
                <p class="campo__error" id="ficha-nombre-error" hidden></p>
              </div>
              <div class="campo">
                <label for="ficha-detalles">Detalles <span class="campo__opcional">(opcional)</span></label>
                <textarea id="ficha-detalles" name="detalles" rows="3" aria-describedby="ficha-detalles-ayuda ficha-detalles-error"
                  placeholder="Por ejemplo: es para un living de 3 metros…"></textarea>
                <div class="campo__pie">
                  <p class="campo__ayuda" id="ficha-detalles-ayuda">Hasta ${M.limitePalabras} palabras. Para algo fuera del catálogo, consultanos directo.</p>
                  <p class="contador" data-contador aria-live="polite">0 de ${M.limitePalabras} palabras</p>
                </div>
                <p class="campo__error" id="ficha-detalles-error" hidden></p>
              </div>
            </div>
            <div class="ficha__resumen">
              <h2 class="ficha__resumen-titulo">Lo que elegiste</h2>
              <dl data-resumen></dl>
              <p class="nota">Precio por consulta <span class="dato">[cómo se muestran los precios, a definir]</span>. Fabricamos por pedido, sin stock.</p>
            </div>
            <div class="ficha__acciones">
              <a class="boton boton--wa" data-wa href="#" target="_blank" rel="noopener">${M.ico.wa}Consultar por WhatsApp</a>
              <a class="boton boton--canto" data-mail href="#">${M.ico.mail}Consultar por mail</a>
            </div>
            <p class="nota ficha__aviso">Se abre WhatsApp con el mensaje armado. Lo revisás y lo mandás vos. El sitio no cobra.</p>
          </form>
        </div>`;

      const form = M.$("[data-form-ficha]", raiz);
      const opciones = M.$("[data-opciones]", form);
      const escenario = M.$("[data-escenario]", raiz);
      const nombre = M.$("#ficha-nombre", form);
      const detalles = M.$("#ficha-detalles", form);
      const contador = M.$("[data-contador]", form);

      const pintar = (enfocar) => {
        opciones.innerHTML = opcionesHTML(p, e);
        ponerEscena(escenario, escena(p, e));
        M.$("[data-medidas]", raiz).textContent = p.aMedida
          ? `Vano de ${e.vano.ancho} × ${e.vano.alto} × ${e.vano.prof} cm. Llega desarmado.`
          : `${e.medida} × ${p.alto} × ${p.prof} cm (ancho × alto × profundidad). Alto y profundidad a confirmar.`;
        M.$("[data-resumen]", form).innerHTML = resumen(p, e).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
        actualizarEnlaces();
        if (enfocar) M.$(`input[name="${enfocar.name}"][value="${enfocar.value}"]`, opciones)?.focus();
        // URL compartible con la configuración
        const q = new URLSearchParams({ p: id, terminacion: e.terminacion, color: e.color, manija: e.manija, frente: e.frente });
        if (!p.aMedida) q.set("medida", e.medida);
        if (e.cajonInterno) q.set("interno", "si");
        history.replaceState(null, "", "?" + q.toString());
      };

      const actualizarEnlaces = () => {
        const n = nombre.value.trim() || "[tu nombre]";
        const txt = mensaje(p, e, n, detalles.value);
        M.$("[data-wa]", form).href = M.wa(txt);
        M.$("[data-mail]", form).href = M.mailto(`Consulta por ${p.nombre}`, txt);
      };

      // Cambios de opción → el mueble cambia en pantalla
      opciones.addEventListener("change", (ev) => {
        const t = ev.target;
        if (t.name === "medida") e.medida = Number(t.value);
        else if (t.name === "frente") e.frente = t.value;
        else if (t.name === "interno") e.cajonInterno = t.value === "si";
        else if (t.name === "manija") e.manija = t.value;
        else if (t.name === "terminacion") e.terminacion = t.value;
        else if (t.name === "color") e.color = t.value;
        else return;
        pintar({ name: t.name, value: t.value });
      });
      opciones.addEventListener("input", (ev) => {
        const t = ev.target;
        if (!t.name || !t.name.startsWith("vano-")) return;
        const k = t.name.slice(5);
        const [min, max] = p.limites[k];
        const v = Number(t.value);
        const err = M.$(`#vano-${k}-error`, opciones);
        if (!t.value || v < min || v > max) {
          t.setAttribute("aria-invalid", "true");
          err.hidden = false;
          err.textContent = `Tiene que estar entre ${min} y ${max} cm.`;
          return;
        }
        t.removeAttribute("aria-invalid");
        err.hidden = true;
        e.vano[k] = v;
        ponerEscena(escenario, escena(p, e));
        M.$("[data-resumen]", form).innerHTML = resumen(p, e).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
        M.$("[data-medidas]", raiz).textContent = `Vano de ${e.vano.ancho} × ${e.vano.alto} × ${e.vano.prof} cm. Llega desarmado.`;
        actualizarEnlaces();
      });

      // La terminación global también cambia el mueble elegido (si el color la admite).
      document.addEventListener("terminacion", (ev) => {
        if (ev.detail === "curva" && !M.colores[e.color].curva) return;
        e.terminacion = ev.detail;
        pintar();
      });

      const errorCampo = (input, msg) => {
        const err = M.$("#" + input.id + "-error");
        if (msg) { input.setAttribute("aria-invalid", "true"); err.hidden = false; err.textContent = msg; }
        else { input.removeAttribute("aria-invalid"); err.hidden = true; }
      };

      detalles.addEventListener("input", () => {
        const n = contarPalabras(detalles.value);
        contador.textContent = `${n} de ${M.limitePalabras} palabras`;
        contador.classList.toggle("contador--pasado", n > M.limitePalabras);
        if (n <= M.limitePalabras) errorCampo(detalles, "");
        actualizarEnlaces();
      });
      nombre.addEventListener("input", () => { if (nombre.value.trim()) errorCampo(nombre, ""); actualizarEnlaces(); });

      const validar = (ev) => {
        let ok = true;
        if (!nombre.value.trim()) { errorCampo(nombre, "Escribí tu nombre, así sabemos quién consulta."); ok = false; }
        const n = contarPalabras(detalles.value);
        if (n > M.limitePalabras) { errorCampo(detalles, `Son ${n} palabras. Dejalo en ${M.limitePalabras} o menos, o escribinos directo por WhatsApp.`); ok = false; }
        if (M.$("[aria-invalid=true]", opciones)) ok = false;
        if (!ok) { ev.preventDefault(); M.$("[aria-invalid=true]", form)?.focus(); }
      };
      M.$("[data-wa]", form).addEventListener("click", validar);
      M.$("[data-mail]", form).addEventListener("click", validar);
      form.addEventListener("submit", (ev) => ev.preventDefault());

      pintar();
    },
  };
})();
