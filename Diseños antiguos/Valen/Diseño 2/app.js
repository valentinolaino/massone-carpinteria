const MASSONE_WA = "5491121598536";

const PORTADA_BLOQUES = [
  {
    num: "01",
    key: "Edificios",
    title: "Edificios (nombre a definir)",
    image: "assets/images/obras.jpg",
    badge: "Prioridad alta · Colocación definitiva en obra",
    desc: "Muebles para edificios grandes, medianos y chicos con colocación definitiva en obra y fotos reales de departamentos (nombre del edificio o dirección; sin constructora sin autorización).",
    audience: "Constructoras · Contacto: Formulario de cotización",
    href: "#cotizacion-b2b",
    cta: "Ir al cotizador de obra"
  },
  {
    num: "02",
    key: "Empresarial",
    title: "Empresarial",
    image: "assets/images/empresarial.jpg",
    badge: "Oficinas corporativas y estudios",
    desc: "Carta de presentación para oficinas corporativas, estudios, recepciones, coffee points, phone booths y proyectos a medida con instalación.",
    audience: "Empresas · Contacto: Formulario de cotización",
    href: "#cotizacion-b2b",
    cta: "Consultar equipamiento empresarial"
  },
  {
    num: "03",
    key: "Modulares y placares",
    title: "Modulares y placares",
    image: "assets/images/modulares.jpg",
    badge: "Desarmados · Armado con destornillador",
    desc: "Módulos estándar con ventaja por volumen para mayoristas (al no requerir colocación) y placares fabricados a medida de un vano enviados desarmados.",
    audience: "Mayoristas y particulares · Contacto: WhatsApp o mail",
    href: "#configurador-ficha",
    cta: "Abrir ficha de modulares y placares"
  },
  {
    num: "04",
    key: "Massone Home",
    title: "Massone Home",
    image: "assets/images/home.jpg",
    badge: "Muebles sueltos sin instalación",
    desc: "Rack de TV, vajillero, cajonera, mesa de luz y pequeña recepción sin instalación, fabricados a pedido desde placa de 183 × 260 cm.",
    audience: "Particulares · Contacto: WhatsApp o mail",
    href: "#configurador-ficha",
    cta: "Ver muebles Massone Home"
  }
];

const CATALOGO_DATA = [
  {
    id: "rack-tv-editorial",
    name: "Rack de TV Massone Home",
    section: "Massone Home",
    image: "assets/images/home.jpg",
    desc: "Mueble suelto sin instalación · Fabricación por pedido desde placa.",
    specs: "Placa 183 × 260 cm · Sin instalación.",
    measures: ["90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas", "Cajones", "Puertas y cajones"],
    handles: ["Gola", "Manija oculta", "Manija vista"],
    finishes: ["Recta", "Curva"],
    colors: ["Blanco", "Roble Claro", "Azul Marino", "Gris Pizarra"],
    blockedCurve: ["Azul Marino"]
  },
  {
    id: "vajillero-editorial",
    name: "Vajillero / Cajonera Home",
    section: "Massone Home",
    image: "assets/images/home.jpg",
    desc: "Línea residencial sin instalación · Entregas estimadas en ~15 días.",
    specs: "Medidas estándar desde placa · Sin colocación.",
    measures: ["60 cm", "90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas y cajones", "Puertas", "Cajones"],
    handles: ["Manija oculta", "Gola", "Manija vista"],
    finishes: ["Recta", "Curva"],
    colors: ["Blanco", "Roble Claro", "Gris Pizarra", "Azul Marino"],
    blockedCurve: ["Azul Marino"]
  },
  {
    id: "modular-serie-mayorista",
    name: "Modular Estándar (60 / 90 / 120 / 180)",
    section: "Modulares y placares",
    image: "assets/images/modulares.jpg",
    desc: "Envío desarmado para armar con destornillador · Escala mayorista por volumen.",
    specs: "Sin colocación · Mejor precio por volumen mayorista.",
    measures: ["60 cm", "90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas", "Cajones", "Puertas y cajones"],
    handles: ["Manija vista", "Manija oculta", "Gola"],
    finishes: ["Recta", "Curva"],
    colors: ["Blanco", "Gris Pizarra", "Roble Claro", "Azul Marino"],
    blockedCurve: ["Azul Marino"]
  },
  {
    id: "placar-vano-desarmado",
    name: "Placar a Medida de un Vano",
    section: "Modulares y placares",
    image: "assets/images/vanitory.jpg",
    desc: "Ancho × alto × profundidad del vano · Enviado desarmado.",
    specs: "Para armar con destornillador · Sin colocación en obra.",
    measures: ["120 cm", "180 cm"],
    layouts: ["Puertas", "Puertas y cajones"],
    handles: ["Gola", "Manija oculta", "Manija vista"],
    finishes: ["Recta"],
    colors: ["Blanco", "Roble Claro", "Gris Pizarra"],
    blockedCurve: []
  },
  {
    id: "coffee-point-oficina",
    name: "Coffee Point / Recepción Corporativa",
    section: "Empresarial",
    image: "assets/images/coffee-point.jpg",
    desc: "Equipamiento para oficinas y estudios con instalación.",
    specs: "Línea empresarial · También phone booths y proyectos a medida.",
    measures: ["120 cm", "180 cm"],
    layouts: ["Puertas y cajones", "Puertas"],
    handles: ["Gola", "Manija oculta"],
    finishes: ["Recta"],
    colors: ["Blanco", "Azul Marino", "Gris Pizarra"],
    blockedCurve: []
  },
  {
    id: "unidad-edificio-obra",
    name: "Módulo Residencial para Edificios",
    section: "Edificios",
    image: "assets/images/obras.jpg",
    desc: "Colocación definitiva en obra · Prioridad comercial alta.",
    specs: "Articulado con constructoras · Colocación definitiva en obra.",
    measures: ["60 cm", "90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas", "Puertas y cajones", "Cajones"],
    handles: ["Gola", "Manija oculta", "Manija vista"],
    finishes: ["Recta"],
    colors: ["Blanco", "Roble Claro", "Gris Pizarra"],
    blockedCurve: []
  }
];

const state = {
  filter: "todos",
  selectedId: CATALOGO_DATA[0].id,
  measure: "120 cm",
  layout: CATALOGO_DATA[0].layouts[0],
  innerDrawer: false,
  handle: CATALOGO_DATA[0].handles[0],
  finish: CATALOGO_DATA[0].finishes[0],
  color: CATALOGO_DATA[0].colors[0],
  notes: ""
};

function getItem() {
  return CATALOGO_DATA.find((x) => x.id === state.selectedId) || CATALOGO_DATA[0];
}

function renderPortadaBlocks() {
  const wrap = document.getElementById("editorialFour");
  if (!wrap) return;

  wrap.innerHTML = PORTADA_BLOQUES.map(
    (b, idx) => `
      <article class="ed-card ${idx === 0 ? "ed-card--priority" : ""}">
        <div class="ed-card-visual">
          <img
            src="${b.image}"
            alt="Ambiente ${b.title}"
            class="ed-card-image"
            loading="lazy"
            width="1920"
            height="1080"
          />
          <span class="ed-card-index" aria-hidden="true">${b.num}</span>
        </div>
        <div class="ed-card-body">
          <span class="ed-card-badge">${b.badge}</span>
          <h3>${b.title}</h3>
          <p>${b.desc}</p>
          <p class="ed-card-audience">${b.audience}</p>
          <a href="${b.href}" class="ed-card-link" data-jump="${b.key}">${b.cta}</a>
        </div>
      </article>
    `
  ).join("");
}

/* Enlaces que preseleccionan filtro / línea de interés (también fuera de las tarjetas) */
function initJumpLinks() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-jump]");
    if (!link) return;
    const k = link.getAttribute("data-jump");
    if (k === "Modulares y placares" || k === "Massone Home") {
      applyFilter(k);
      const m = CATALOGO_DATA.find((item) => item.section === k);
      if (m) selectModel(m.id);
    } else {
      const sel = document.getElementById("fSeccion");
      if (sel) sel.value = k;
    }
  });
}

function renderModelStrip() {
  const strip = document.getElementById("modelStrip");
  if (!strip) return;

  const list =
    state.filter === "todos"
      ? CATALOGO_DATA
      : CATALOGO_DATA.filter((x) => x.section === state.filter);

  strip.innerHTML = list
    .map((m) => {
      const active = m.id === state.selectedId;
      return `
        <button
          type="button"
          class="model-tile ${active ? "active" : ""}"
          data-model="${m.id}"
          aria-pressed="${active}"
        >
          <img
            src="${m.image}"
            alt=""
            class="model-image"
            loading="lazy"
            width="1920"
            height="1080"
          />
          <small>${m.section}</small>
          <strong>${m.name}</strong>
        </button>
      `;
    })
    .join("");

  strip.querySelectorAll("[data-model]").forEach((btn) => {
    btn.addEventListener("click", () => selectModel(btn.getAttribute("data-model")));
  });
}

function selectModel(id) {
  const m = CATALOGO_DATA.find((x) => x.id === id);
  if (!m) return;

  state.selectedId = m.id;
  state.measure = m.measures.includes("120 cm") ? "120 cm" : m.measures[0];
  state.layout = m.layouts[0];
  state.innerDrawer = false;
  state.handle = m.handles[0];
  state.finish = m.finishes[0];
  state.color = m.colors[0];

  renderModelStrip();
  renderWorkbench();
}

function renderPills(containerId, items, activeValue, onSelect, isDisabled = () => false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items
    .map((val) => {
      const active = val === activeValue;
      const disabled = isDisabled(val);
      return `
        <button
          type="button"
          class="var-pill ${active ? "active" : ""}"
          data-val="${val}"
          ${disabled ? "disabled" : ""}
          aria-pressed="${active}"
        >
          ${val}
        </button>
      `;
    })
    .join("");

  container.querySelectorAll(".var-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      onSelect(btn.getAttribute("data-val"));
      renderWorkbench();
    });
  });
}

function renderWorkbench() {
  const m = getItem();
  const blocked = (c) => state.finish === "Curva" && m.blockedCurve.includes(c);

  if (blocked(state.color)) {
    const valid = m.colors.find((c) => !blocked(c));
    if (valid) state.color = valid;
  }

  document.getElementById("wbSection").textContent = m.section;
  document.getElementById("wbName").textContent = m.name;
  document.getElementById("wbDesc").textContent = m.desc;
  document.getElementById("wbSpecs").textContent = m.specs;
  const wbImg = document.getElementById("wbImage");
  if (wbImg) {
    wbImg.src = m.image;
    wbImg.alt = `Referencia de ${m.name}`;
  }

  renderPills("wbMeasures", m.measures, state.measure, (v) => {
    state.measure = v;
  });
  renderPills("wbLayouts", m.layouts, state.layout, (v) => {
    state.layout = v;
  });
  renderPills("wbHandles", m.handles, state.handle, (v) => {
    state.handle = v;
  });
  renderPills("wbFinishes", m.finishes, state.finish, (v) => {
    state.finish = v;
  });
  renderPills(
    "wbColors",
    m.colors,
    state.color,
    (v) => {
      state.color = v;
    },
    blocked
  );

  const drawerBox = document.getElementById("wbDrawerCheck");
  if (drawerBox) drawerBox.checked = state.innerDrawer;

  const colorAlert = document.getElementById("wbColorAlert");
  if (colorAlert) {
    if (state.finish === "Curva" && m.blockedCurve.length > 0) {
      colorAlert.textContent = `Colores no disponibles en terminación Curva: ${m.blockedCurve.join(", ")}.`;
    } else if (m.finishes.length === 1) {
      colorAlert.textContent = "Este modelo se fabrica únicamente en terminación Recta.";
    } else {
      colorAlert.textContent = "";
    }
  }

  const bp = document.getElementById("blueprintBox");
  const bpM = document.getElementById("bpMeasure");
  const bpFC = document.getElementById("bpFinishColor");
  const widths = { "60 cm": "42%", "90 cm": "58%", "120 cm": "76%", "180 cm": "94%" };

  if (bp && bpM && bpFC) {
    bp.style.width = widths[state.measure] || "74%";
    bp.style.borderRadius = state.finish === "Curva" ? "20px" : "2px";
    bpM.textContent = state.measure;
    bpFC.textContent = `${state.finish} · ${state.color}`;
  }

  updateWorkbenchOutput(m);
}

function countWords(text) {
  const clean = text.trim();
  return clean ? clean.split(/\s+/).length : 0;
}

function updateWorkbenchOutput(m) {
  const words = countWords(state.notes);
  const wc = document.getElementById("wbWordCounter");
  const ww = document.getElementById("wbWordWarning");
  if (wc) wc.textContent = `${words} / 25 palabras`;
  if (ww) ww.textContent = words > 25 ? "Excede el límite de 25 palabras." : "";

  const cajon = state.innerDrawer ? "con cajón interno" : "sin cajón interno";
  const extra = state.notes.trim() ? ` | Detalles: "${state.notes.trim()}"` : "";
  const summary = `${m.name} (${m.section}) — ${state.measure}, ${state.layout}, ${cajon}, ${state.handle}, terminación ${state.finish}, color ${state.color}${extra}.`;

  const sumEl = document.getElementById("wbSummary");
  if (sumEl) sumEl.textContent = summary;

  const waBtn = document.getElementById("wbWaBtn");
  if (waBtn) {
    const over = words > 25;
    waBtn.setAttribute("aria-disabled", String(over));
    waBtn.tabIndex = over ? -1 : 0;
    waBtn.href = `https://wa.me/${MASSONE_WA}?text=${encodeURIComponent(
      `Hola Carpintería Massone, consulto por: ${summary}`
    )}`;
  }
}

function applyFilter(sec) {
  state.filter = sec;
  document.querySelectorAll(".strip-btn").forEach((b) => {
    const active = b.getAttribute("data-sec") === sec;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  renderModelStrip();
}

function initListeners() {
  const toggle = document.getElementById("railToggle");
  const nav = document.getElementById("railNav");
  if (toggle && nav) {
    const label = toggle.querySelector(".rail-toggle-text");
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (label) label.textContent = open ? "Cerrar" : "Menú";
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !e.target.closest(".rail")) setOpen(false);
    });
  }

  document.querySelectorAll(".strip-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.getAttribute("data-sec")));
  });

  const drawerCheck = document.getElementById("wbDrawerCheck");
  if (drawerCheck) {
    drawerCheck.addEventListener("change", (e) => {
      state.innerDrawer = e.target.checked;
      renderWorkbench();
    });
  }

  const detailsInput = document.getElementById("wbDetails");
  if (detailsInput) {
    detailsInput.addEventListener("input", (e) => {
      state.notes = e.target.value;
      updateWorkbenchOutput(getItem());
    });
  }

  const waLink = document.getElementById("wbWaBtn");
  if (waLink) {
    waLink.addEventListener("click", (e) => {
      if (waLink.getAttribute("aria-disabled") === "true") e.preventDefault();
    });
  }

  const mailBtn = document.getElementById("wbMailBtn");
  const mailBox = document.getElementById("wbMailBox");
  if (mailBtn && mailBox) {
    mailBtn.addEventListener("click", () => {
      const m = getItem();
      mailBox.hidden = false;
      mailBox.textContent = [
        "Asunto: Consulta de mobiliario — Carpintería Massone",
        `Modelo: ${m.name} (${m.section})`,
        `Configuración: ${state.measure} | ${state.layout} | ${
          state.innerDrawer ? "Con cajón interno" : "Sin cajón interno"
        } | ${state.handle} | Terminación ${state.finish} | Color ${state.color}`,
        state.notes.trim() ? `Detalles: ${state.notes.trim()}` : ""
      ]
        .filter(Boolean)
        .join("\n");
    });
  }

  const desc = document.getElementById("fDescripcion");
  const charCount = document.getElementById("fCharCount");
  if (desc && charCount) {
    desc.addEventListener("input", () => {
      charCount.textContent = `${desc.value.length} / 600 caracteres`;
    });
  }

  const fileInput = document.getElementById("fPlanos");
  const fileList = document.getElementById("fFileList");
  if (fileInput && fileList) {
    fileInput.addEventListener("change", () => {
      const files = Array.from(fileInput.files || []);
      fileList.innerHTML = files.length
        ? files.map((f) => `<li>${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)</li>`).join("")
        : "";
    });
  }

  const b2bForm = document.getElementById("b2bForm");
  const fError = document.getElementById("fError");
  const fResult = document.getElementById("fResult");
  if (b2bForm && fError && fResult) {
    b2bForm.addEventListener("submit", (e) => {
      e.preventDefault();
      fError.textContent = "";
      fResult.hidden = true;

      const nombre = document.getElementById("fNombre").value.trim();
      const apellido = document.getElementById("fApellido").value.trim();
      const empresa = document.getElementById("fEmpresa").value.trim();
      const seccion = document.getElementById("fSeccion").value;
      const descripcion = document.getElementById("fDescripcion").value.trim();
      const archivos = Array.from((document.getElementById("fPlanos").files) || []).map((f) => f.name);

      const required = [
        ["fNombre", nombre],
        ["fApellido", apellido],
        ["fEmpresa", empresa],
        ["fDescripcion", descripcion]
      ];
      let firstInvalid = null;
      required.forEach(([id, value]) => {
        const el = document.getElementById(id);
        const invalid = !value;
        el.setAttribute("aria-invalid", String(invalid));
        if (invalid && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        fError.textContent =
          "Completá nombre, apellido, empresa/procedencia y descripción del pedido.";
        firstInvalid.focus();
        return;
      }

      // Se arma con textContent para no interpretar HTML escrito por el usuario
      fResult.hidden = false;
      fResult.replaceChildren();
      const title = document.createElement("strong");
      title.textContent = "Simulación de envío por correo con adjuntos:";
      fResult.append(title);
      [
        ["Contacto", `${nombre} ${apellido} (${empresa})`],
        ["Línea", seccion],
        ["Descripción", descripcion],
        ["Planos / renders", archivos.length ? archivos.join(", ") : "Sin adjuntos"]
      ].forEach(([k, v]) => {
        const p = document.createElement("p");
        const b = document.createElement("strong");
        b.textContent = `${k}: `;
        p.append(b, document.createTextNode(v));
        fResult.append(p);
      });
      fResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Quita el estado de error apenas el usuario corrige el campo
    ["fNombre", "fApellido", "fEmpresa", "fDescripcion"].forEach((id) => {
      document.getElementById(id).addEventListener("input", (ev) => {
        if (ev.target.value.trim()) ev.target.setAttribute("aria-invalid", "false");
      });
    });
  }
}

/* Lateral: resalta la sección visible y muestra el avance de lectura */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".rail-link"));
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = Array.from(byId.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.getAttribute("href") === `#${id}`;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };

  const bar = document.getElementById("railProgress");
  let ticking = false;
  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (bar) bar.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);

    // Sección activa: la última cuyo borde superior ya pasó el 35 % de la pantalla
    const line = window.innerHeight * 0.35;
    let current = sections[0];
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= line) current = sec;
    });
    // Al llegar al final de la página se marca la última sección
    if (max > 0 && window.scrollY >= max - 4) current = sections[sections.length - 1];
    if (current) setActive(current.id);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", update);
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortadaBlocks();
  renderModelStrip();
  renderWorkbench();
  initListeners();
  initJumpLinks();
  initScrollSpy();
});
