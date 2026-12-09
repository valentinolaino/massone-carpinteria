/* Ficha de producto: todas las variantes en una página, resumen en vivo y elección guardada en la URL.
   Las restricciones de fabricación se explican al lado de la opción que bloquean. */
(function () {
  "use strict";
  const { $, $$, esc } = M;
  const params = new URLSearchParams(location.search);
  const id = params.get("p") in M.productos ? params.get("p") : "rack";
  const p = M.productos[id];
  const sec = M.secciones.find((s) => s.id === p.seccion);
  const lista = (xs) => xs.length < 2 ? String(xs[0]) : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`;

  /* ---------- Estado inicial: URL o valores por defecto del mueble ---------- */
  const e = {
    medida: +params.get("medida") || p.medida,
    frente: params.get("frente") || p.frente,
    cajon: params.get("cajon") || "no",
    manija: params.get("manija") || p.manija,
    term: params.get("term") || "recta",
    color: params.get("color") || p.color,
    ancho: +params.get("ancho") || (p.vano && p.vano.ancho),
    alto: +params.get("alto") || (p.vano && p.vano.alto),
    prof: +params.get("prof") || (p.vano && p.vano.prof),
  };
  if (!p.aMedida && !p.medidas.includes(e.medida)) e.medida = p.medida;
  if (!p.frentes.includes(e.frente)) e.frente = p.frente;
  if (!p.manijas.includes(e.manija)) e.manija = p.manija;
  if (!(e.color in M.colores)) e.color = p.color;
  if (!["recta", "curva"].includes(e.term)) e.term = "recta";
  if (!M.colores[e.color].curva) e.term = "recta";
  if (!p.cajonInterno || e.frente === "cajones") e.cajon = "no";

  /* ---------- Cabecera, migas y galería ---------- */
  document.title = `${p.nombre} · Carpintería Massone`;
  $("#nombre").textContent = p.nombre;
  $("#texto").textContent = p.texto;
  $("#miga-producto").textContent = p.nombre;
  const miga = $("#miga-seccion"); miga.textContent = sec.nombre; miga.href = sec.href;
  $$(".nav a, .menu a").forEach((a) => { if (a.dataset.seccion === sec.id) a.setAttribute("aria-current", "page"); });

  const fotos = [{ img: p.img, alt: p.imgAlt, foto: p.foto, nombre: p.nombre }].concat(
    M.detalles.map((d) => ({ img: d.img, alt: d.imgAlt, foto: d.foto, nombre: d.nombre })));
  const principal = $("#foto-principal");
  principal.innerHTML = `<img src="assets/img/ejemplos/${p.img}.jpg" alt="${esc(p.imgAlt)}" fetchpriority="high" decoding="async">`;
  principal.dataset.foto = p.foto;
  $("#vistas").innerHTML = fotos.map((f, i) => `<li><button class="vista" type="button" aria-pressed="${i === 0}" data-i="${i}" aria-label="Ver ${esc(f.nombre)}">
    <img src="assets/img/ejemplos/${f.img}.jpg" alt="" loading="lazy" decoding="async"><span>${esc(f.nombre)}</span></button></li>`).join("");
  $$("#vistas .vista").forEach((b) => b.addEventListener("click", () => {
    const f = fotos[+b.dataset.i];
    $$("#vistas .vista").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const img = principal.querySelector("img");
    if (img.getAttribute("src").endsWith(`${f.img}.jpg`)) return;
    const cambiar = () => { img.src = `assets/img/ejemplos/${f.img}.jpg`; img.alt = f.alt; principal.dataset.foto = f.foto; };
    if (!M.mov) return cambiar();
    principal.dataset.cambia = "true";
    setTimeout(() => { cambiar(); const listo = () => (principal.dataset.cambia = "false"); img.complete ? requestAnimationFrame(listo) : img.addEventListener("load", listo, { once: true }); }, 180);
  }));

  /* ---------- Configurador ---------- */
  const form = $("#armado");
  const grupo = (clave, titulo, opciones, nota = "") => `
    <fieldset class="grupo" data-grupo="${clave}">
      <legend class="sr">${titulo}</legend>
      <div class="grupo__cabeza" aria-hidden="true"><span class="grupo__titulo">${titulo}</span><span class="grupo__valor" data-valor="${clave}"></span></div>
      <div class="grupo__opciones">${opciones}</div>
      <p class="grupo__nota" data-nota="${clave}" ${nota ? "" : "hidden"}>${nota}</p>
    </fieldset>`;
  const op = (clave, valor, cara, extra = "", clase = "") =>
    `<label class="op ${clase}"><input type="radio" name="${clave}" value="${valor}" ${extra}><span class="op__cara">${cara}</span></label>`;

  let html = "";
  if (p.aMedida) {
    const L = p.limites;
    const campo = (k, nombre) => `<div class="campo"><label for="vano-${k}">${nombre}</label>
      <div class="unidad-cm"><input class="entrada" id="vano-${k}" name="${k}" type="number" inputmode="numeric" min="${L[k][0]}" max="${L[k][1]}" step="1" value="${e[k]}" aria-describedby="vano-${k}-ayuda vano-${k}-error"><span>cm</span></div>
      <span class="campo__ayuda" id="vano-${k}-ayuda">Entre ${L[k][0]} y ${L[k][1]} cm</span>
      <p class="campo__error" id="vano-${k}-error" hidden></p></div>`;
    html += `<fieldset class="grupo" data-grupo="vano"><legend class="sr">Medidas del vano</legend>
      <div class="grupo__cabeza" aria-hidden="true"><span class="grupo__titulo">Tu vano</span><span class="grupo__valor" data-valor="vano"></span></div>
      <div class="vano">${campo("ancho", "Ancho")}${campo("alto", "Alto")}${campo("prof", "Profundidad")}</div>
      <p class="grupo__nota">Medí de pared a pared, en el punto más angosto. Si preferís, vamos a medir nosotros. <span class="marcador">[límites a confirmar]</span></p></fieldset>`;
  } else {
    const fuera = M.medidasEstandar.filter((m) => !p.medidas.includes(m));
    html += grupo("medida", "Ancho", M.medidasEstandar.map((m) => op("medida", m, `${m} cm`, p.medidas.includes(m) ? "" : "disabled", "op--medida")).join(""),
      fuera.length ? `${lista(fuera)} cm no se ofrecen para ${p.nombre.toLowerCase()}: de la placa de 183 × 260 cm salen enteras las medidas de ${lista(p.medidas)} cm para este mueble.` : "");
  }
  const sinF = p.sinFrente || {};
  html += grupo("frente", "Frente", Object.keys(M.frentes).map((f) => op("frente", f, M.frentes[f], p.frentes.includes(f) ? "" : "disabled")).join(""),
    Object.values(sinF).join(" "));
  html += grupo("cajon", "Cajón interno", op("cajon", "no", "Sin cajón interno") + op("cajon", "si", "Con cajón interno"));
  html += grupo("manija", "Manija", Object.keys(M.manijas).map((k) => op("manija", k, `${M.manijas[k].nombre}<small>${M.manijas[k].texto}</small>`, p.manijas.includes(k) ? "" : "disabled")).join(""),
    p.manijas.length < 3 ? `${p.nombre} va con manija ${lista(p.manijas.map((k) => M.manijas[k].nombre.toLowerCase()))}, para que el frente quede liso.` : "");
  html += grupo("term", "Terminación", op("term", "recta", "Recta<small>Esquina viva</small>") + op("term", "curva", "Punta curva<small>Esquina fresada</small>"));
  html += grupo("color", "Color de placa", Object.keys(M.colores).map((k) => op("color", k, `<i style="--c:${M.colores[k].hex}"></i>${M.colores[k].nombre}<small>${M.colores[k].veta ? "Con veta" : "Liso"}</small>`, "", "op--color")).join(""),
    "Colores de ejemplo. <span class=\"marcador\">[colores reales de placa a confirmar]</span>");
  form.insertAdjacentHTML("beforeend", html);

  /* ---------- Pintar el estado ---------- */
  const nota = (clave, texto, aviso) => { const n = $(`[data-nota="${clave}"]`, form); if (!n) return; n.hidden = !texto; n.innerHTML = texto; aviso ? n.dataset.tipo = "aviso" : delete n.dataset.tipo; };
  const notaBase = {};
  $$("[data-nota]", form).forEach((n) => { notaBase[n.dataset.nota] = n.innerHTML; });
  let avisoCurva = "";

  const filas = () => {
    const f = [];
    if (p.aMedida) f.push(["Vano", `${e.ancho} × ${e.alto} × ${e.prof} cm`]);
    else f.push(["Ancho", `${e.medida} cm`]);
    f.push(["Frente", M.frentes[e.frente]], ["Cajón interno", e.cajon === "si" ? "Sí" : "No"], ["Manija", M.manijas[e.manija].nombre],
      ["Terminación", e.term === "curva" ? "Punta curva" : "Recta"], ["Color", M.colores[e.color].nombre]);
    return f;
  };
  let previas = {};
  const pintar = (cambio) => {
    // Restricciones dependientes
    const curvaOk = M.colores[e.color].curva;
    const cajonOk = p.cajonInterno && e.frente !== "cajones";
    $$('input[name="term"][value="curva"]', form).forEach((i) => { i.disabled = !curvaOk; });
    $$('input[name="cajon"][value="si"]', form).forEach((i) => { i.disabled = !cajonOk; });
    nota("term", curvaOk ? "" : (avisoCurva || M.motivoSinCurva), !!avisoCurva);
    nota("cajon", !p.cajonInterno ? `${p.nombre} no lleva cajón interno.` : e.frente === "cajones" ? "Con frente de cajones no lleva cajón interno: el mueble ya es todo cajones." : "");
    for (const k of ["medida", "frente", "cajon", "manija", "term", "color"]) {
      $$(`input[name="${k}"]`, form).forEach((i) => { i.checked = String(e[k]) === i.value; });
    }
    const valores = { medida: `${e.medida} cm`, frente: M.frentes[e.frente], cajon: e.cajon === "si" ? "Con cajón" : "Sin cajón", manija: M.manijas[e.manija].nombre,
      term: e.term === "curva" ? "Punta curva" : "Recta", color: M.colores[e.color].nombre, vano: `${e.ancho} × ${e.alto} × ${e.prof} cm` };
    $$("[data-valor]", form).forEach((v) => { v.textContent = valores[v.dataset.valor]; });

    // Muestra de placa
    const muestra = $("#muestra");
    muestra.querySelector(".muestra__chip").style.setProperty("--c", M.colores[e.color].hex);
    muestra.dataset.term = e.term; muestra.dataset.veta = String(!!M.colores[e.color].veta);
    $("#muestra-titulo").textContent = `${M.colores[e.color].nombre}, ${e.term === "curva" ? "punta curva" : "esquina recta"}`;
    $("#muestra-sub").textContent = p.aMedida ? `Vano de ${e.ancho} × ${e.alto} × ${e.prof} cm` : `${e.medida} × ${p.alto} × ${p.prof} cm (ancho × alto × prof.)`;

    // Ticket: el renglón que cambió se marca
    const f = filas();
    $("#ticket").innerHTML = f.map(([k, v]) => `<div><dt>${k}</dt><dd${cambio && previas[k] !== undefined && previas[k] !== v ? ' class="tic"' : ""}>${esc(v)}</dd></div>`).join("");
    previas = Object.fromEntries(f);
    $("#barra-texto").innerHTML = `<b>${esc(p.nombre)}</b> · ${esc(f.map(([, v]) => v).join(", "))}`;

    // URL
    const q = new URLSearchParams({ p: id });
    if (p.aMedida) { q.set("ancho", e.ancho); q.set("alto", e.alto); q.set("prof", e.prof); } else q.set("medida", e.medida);
    q.set("frente", e.frente); q.set("cajon", e.cajon); q.set("manija", e.manija); q.set("term", e.term); q.set("color", e.color);
    history.replaceState(null, "", `?${q}`);
    enlaces();
  };

  form.addEventListener("change", (ev) => {
    const i = ev.target;
    if (i.type !== "radio") return;
    avisoCurva = "";
    e[i.name] = i.name === "medida" ? +i.value : i.value;
    if (i.name === "color" && !M.colores[e.color].curva && e.term === "curva") {
      e.term = "recta";
      avisoCurva = `Cambiamos la terminación a recta. ${M.motivoSinCurva}`;
    }
    if (i.name === "frente" && e.frente === "cajones") e.cajon = "no";
    pintar(true);
  });

  /* Vano del placar: se valida al salir del campo y antes de consultar */
  const validarVano = (k, mostrar) => {
    const inp = $(`#vano-${k}`), err = $(`#vano-${k}-error`), [min, max] = p.limites[k];
    const v = Number(inp.value);
    const msg = inp.value === "" ? "Escribí la medida en centímetros." : !Number.isFinite(v) || v < min || v > max ? `Tiene que estar entre ${min} y ${max} cm. Si tu vano es más grande, escribinos.` : "";
    if (mostrar) { err.hidden = !msg; err.textContent = msg; inp.setAttribute("aria-invalid", String(!!msg)); }
    if (!msg) e[k] = Math.round(v);
    return !msg;
  };
  if (p.aMedida) ["ancho", "alto", "prof"].forEach((k) => {
    const inp = $(`#vano-${k}`);
    inp.addEventListener("input", () => { if (validarVano(k, inp.getAttribute("aria-invalid") === "true")) pintar(true); });
    inp.addEventListener("blur", () => validarVano(k, true));
  });

  /* ---------- Consulta: nombre obligatorio, detalles hasta 40 palabras ---------- */
  const nombre = $("#nombre-cliente"), det = $("#detalles"), cont = $("#detalles-contador");
  const palabras = () => (det.value.trim().match(/\S+/g) || []).length;
  const contar = () => {
    const n = palabras(), L = M.limitePalabras;
    cont.textContent = `${n} de ${L} palabras`;
    cont.dataset.estado = n > L ? "pasado" : n >= L - 5 ? "cerca" : "";
    const err = $("#detalles-error");
    if (n <= L && !err.hidden) { err.hidden = true; det.removeAttribute("aria-invalid"); }
  };
  det.addEventListener("input", () => { contar(); enlaces(); });
  nombre.addEventListener("input", () => { if (nombre.value.trim()) { $("#nombre-error").hidden = true; nombre.removeAttribute("aria-invalid"); } enlaces(); });

  const mensaje = () => {
    const quien = nombre.value.trim();
    const lineas = [`Hola, soy ${quien || "[tu nombre]"}. Quiero consultar por: ${p.nombre}.`].concat(filas().map(([k, v]) => `- ${k}: ${v}`));
    if (det.value.trim()) lineas.push(`Detalles: ${det.value.trim()}`);
    lineas.push(`Link: ${location.href}`);
    return lineas.join("\n");
  };
  const wa = $("#enviar-wa"), mail = $("#enviar-mail");
  wa.insertAdjacentHTML("afterbegin", M.ico.wa);
  function enlaces() { wa.href = M.wa(mensaje()); mail.href = M.mail(`Consulta: ${p.nombre}`, mensaje()); }

  const listo = () => {
    let ok = true, foco = null;
    if (!nombre.value.trim()) {
      $("#nombre-error").hidden = false; $("#nombre-error").textContent = "Escribí tu nombre para que sepamos quién consulta.";
      nombre.setAttribute("aria-invalid", "true"); ok = false; foco = foco || nombre;
    }
    if (palabras() > M.limitePalabras) {
      const err = $("#detalles-error"); err.hidden = false;
      err.textContent = `Los detalles tienen ${palabras()} palabras. Dejalos en ${M.limitePalabras} o menos, o contanos el resto por el chat.`;
      det.setAttribute("aria-invalid", "true"); ok = false; foco = foco || det;
    }
    if (p.aMedida) ["ancho", "alto", "prof"].forEach((k) => { if (!validarVano(k, true)) { ok = false; foco = foco || $(`#vano-${k}`); } });
    if (foco) foco.focus();
    return ok;
  };
  [wa, mail].forEach((a) => a.addEventListener("click", (ev) => { if (!listo()) ev.preventDefault(); else enlaces(); }));

  /* ---------- Barra fija: aparece cuando no se ven ni el resumen ni el pedido ---------- */
  const barra = $("#barra-pedido");
  const vistos = new Set();
  const io = new IntersectionObserver((es) => { es.forEach((x) => x.isIntersecting ? vistos.add(x.target) : vistos.delete(x.target)); barra.dataset.oculta = String(vistos.size > 0); barra.inert = vistos.size > 0; });
  io.observe($("#resumen")); io.observe($("#pedido")); io.observe($(".pie"));

  contar();
  pintar(false);
})();
