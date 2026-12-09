const CONTACT_DATA = {
  whatsappNumber: "5491121598536",
  instagramHandle: "@carpinteriamassone"
};

const PORTADA_SECCIONES = [
  {
    id: "edificios",
    filterKey: "Edificios",
    title: "Edificios (nombre a definir)",
    image: "assets/images/obras.jpg",
    priority: "Prioridad alta · Colocación definitiva en obra",
    description:
      "Equipamiento integral de mobiliario para edificios grandes, medianos y chicos con colocación definitiva en obra y fotos de referencia de departamentos (identificando edificio o dirección, sin exponer la constructora sin autorización).",
    audience: "Público: Constructoras · Contacto: Formulario de cotización",
    ctaLabel: "Ir al formulario de cotización",
    ctaHref: "#cotizacion-b2b"
  },
  {
    id: "empresarial",
    filterKey: "Empresarial",
    title: "Empresarial",
    image: "assets/images/empresarial.jpg",
    priority: "Oficinas corporativas y estudios",
    description:
      "Carta de presentación para oficinas corporativas, estudios, recepciones, coffee points, phone booths y proyectos a medida con instalación.",
    audience: "Público: Empresas y oficinas · Contacto: Formulario de cotización",
    ctaLabel: "Ver línea y cotizar",
    ctaHref: "#cotizacion-b2b"
  },
  {
    id: "modulares",
    filterKey: "Modulares y placares",
    title: "Modulares y placares",
    image: "assets/images/modulares.jpg",
    priority: "Envío desarmado · Armado con destornillador",
    description:
      "Muebles de módulos estándar (con ventaja por volumen para mayoristas al no requerir colocación) y placares a medida de un vano enviados desarmados.",
    audience: "Público: Mayoristas y particulares · Contacto: WhatsApp o mail",
    ctaLabel: "Configurar en catálogo",
    ctaHref: "#catalogo-configurador"
  },
  {
    id: "home",
    filterKey: "Massone Home",
    title: "Massone Home",
    image: "assets/images/home.jpg",
    priority: "Muebles sueltos sin instalación",
    description:
      "Rack de TV, vajillero, cajonera, mesa de luz y pequeña recepción sin instalación, fabricados a pedido sobre placa con entrega ágil.",
    audience: "Público: Particulares · Contacto: WhatsApp o mail",
    ctaLabel: "Explorar Massone Home",
    ctaHref: "#catalogo-configurador"
  }
];

const CATALOG_ITEMS = [
  {
    id: "rack-tv-180",
    name: "Rack de TV Modular",
    section: "Massone Home",
    image: "assets/images/home.jpg",
    subtitle: "Mueble suelto sin instalación · Ideal living y sala",
    description:
      "Diseñado para equipos audiovisuales y guardado cotidiano sin requerir colocación en muro.",
    specs: "Base de cálculo en placa 183 × 260 cm · Sin instalación.",
    measures: ["60 cm", "90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas", "Cajones", "Puertas y cajones"],
    handles: ["Manija vista", "Manija oculta", "Gola"],
    finishes: ["Recta", "Curva"],
    colors: ["Blanco", "Azul Marino", "Gris Pizarra", "Roble Claro"],
    curveBlockedColors: ["Azul Marino"]
  },
  {
    id: "vajillero-linea",
    name: "Vajillero de Comedor",
    section: "Massone Home",
    image: "assets/images/home.jpg",
    subtitle: "Guardado de vajilla y mantelería sin instalación",
    description:
      "Organización interior adaptable con estantes y frentes configurables dentro de la misma ficha.",
    specs: "Medidas estándar desde placa 183 × 260 cm · Fabricación por pedido.",
    measures: ["90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas", "Puertas y cajones"],
    handles: ["Manija vista", "Manija oculta", "Gola"],
    finishes: ["Recta", "Curva"],
    colors: ["Blanco", "Gris Pizarra", "Roble Claro", "Grafito"],
    curveBlockedColors: ["Grafito"]
  },
  {
    id: "modular-estandar",
    name: "Módulo Estándar de Guardado",
    section: "Modulares y placares",
    image: "assets/images/modulares.jpg",
    subtitle: "Módulos estándar · Desarmado para armar con destornillador",
    description:
      "Permite escalar por cantidad sin instalación; orientativo para compras por volumen o particulares.",
    specs: "Módulos de 60, 90, 120 y 180 cm · Sin colocación.",
    measures: ["60 cm", "90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas", "Cajones", "Puertas y cajones"],
    handles: ["Manija vista", "Manija oculta", "Gola"],
    finishes: ["Recta", "Curva"],
    colors: ["Blanco", "Azul Marino", "Roble Claro", "Grafito"],
    curveBlockedColors: ["Azul Marino", "Grafito"]
  },
  {
    id: "placar-vano",
    name: "Placar a Medida de Vano",
    section: "Modulares y placares",
    image: "assets/images/vanitory.jpg",
    subtitle: "Ancho × alto × profundidad del vano · Envío desarmado",
    description:
      "Adaptado al vano disponible y entregado desarmado para armar con destornillador.",
    specs: "Definición por vano y medidas de referencia · Armado con destornillador.",
    measures: ["120 cm", "180 cm"],
    layouts: ["Puertas", "Puertas y cajones"],
    handles: ["Manija vista", "Manija oculta", "Gola"],
    finishes: ["Recta"],
    colors: ["Blanco", "Roble Claro", "Gris Pizarra"],
    curveBlockedColors: []
  },
  {
    id: "coffee-point-corp",
    name: "Estación Coffee Point",
    section: "Empresarial",
    image: "assets/images/coffee-point.jpg",
    subtitle: "Espacio de café y break para oficinas corporativas",
    description:
      "Solución funcional para áreas comunes de trabajo, estudios y recepciones corporativas.",
    specs: "Proyecto empresarial · Coordinación con instalación según alcance.",
    measures: ["90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas y cajones", "Puertas"],
    handles: ["Gola", "Manija oculta", "Manija vista"],
    finishes: ["Recta", "Curva"],
    colors: ["Blanco", "Azul Marino", "Roble Claro"],
    curveBlockedColors: ["Azul Marino"]
  },
  {
    id: "unidad-edificio",
    name: "Mueble de Unidad / Departamento",
    section: "Edificios",
    image: "assets/images/obras.jpg",
    subtitle: "Colocación definitiva en obra para constructoras",
    description:
      "Configuración base para repetitividad en edificios grandes, medianos o chicos junto a la constructora.",
    specs: "Prioridad alta · Colocación definitiva en obra.",
    measures: ["60 cm", "90 cm", "120 cm", "180 cm"],
    layouts: ["Puertas", "Cajones", "Puertas y cajones"],
    handles: ["Gola", "Manija oculta", "Manija vista"],
    finishes: ["Recta"],
    colors: ["Blanco", "Roble Claro", "Gris Pizarra"],
    curveBlockedColors: []
  }
];

const state = {
  activeFilter: "todos",
  selectedProductId: CATALOG_ITEMS[0].id,
  measure: CATALOG_ITEMS[0].measures[2] || CATALOG_ITEMS[0].measures[0],
  layout: CATALOG_ITEMS[0].layouts[0],
  internalDrawer: false,
  handle: CATALOG_ITEMS[0].handles[0],
  finish: CATALOG_ITEMS[0].finishes[0],
  color: CATALOG_ITEMS[0].colors[0],
  notes: ""
};

function getSelectedProduct() {
  return CATALOG_ITEMS.find((item) => item.id === state.selectedProductId) || CATALOG_ITEMS[0];
}

function renderPortadaSecciones() {
  const container = document.getElementById("fourSectionsGrid");
  if (!container) return;

  container.innerHTML = PORTADA_SECCIONES.map((sec, idx) => {
    const isPriority = idx === 0;
    return `
      <article class="section-feature-card">
        <div class="section-feature-media ${isPriority ? "section-feature-media--priority" : ""}">
          <img
            src="${sec.image}"
            alt="Ambiente ${sec.title}"
            class="section-image"
            loading="lazy"
            width="1920"
            height="1080"
          />
          <span class="priority-pill">${sec.priority}</span>
        </div>
        <div class="section-feature-body">
          <h3>${sec.title}</h3>
          <p>${sec.description}</p>
          <p class="section-audience">${sec.audience}</p>
          <a href="${sec.ctaHref}" class="text-link" data-filter-jump="${sec.filterKey}">${sec.ctaLabel}</a>
        </div>
      </article>
    `;
  }).join("");

  container.querySelectorAll("[data-filter-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      const key = link.getAttribute("data-filter-jump");
      if (key === "Modulares y placares" || key === "Massone Home") {
        setFilter(key);
        const firstMatch = CATALOG_ITEMS.find((item) => item.section === key);
        if (firstMatch) selectProduct(firstMatch.id);
      } else if (key === "Edificios" || key === "Empresarial") {
        const selectEl = document.getElementById("projectLine");
        if (selectEl) {
          selectEl.value = key === "Edificios" ? "Edificios" : "Empresarial";
        }
      }
    });
  });
}

function renderProductList() {
  const listEl = document.getElementById("productList");
  if (!listEl) return;

  const filtered =
    state.activeFilter === "todos"
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.section === state.activeFilter);

  if (filtered.length === 0) {
    listEl.innerHTML = "<p>No hay muebles en este filtro.</p>";
    return;
  }

  listEl.innerHTML = filtered
    .map((item) => {
      const selected = item.id === state.selectedProductId;
      return `
        <button
          type="button"
          class="product-item ${selected ? "is-selected" : ""}"
          data-product-id="${item.id}"
          aria-pressed="${selected}"
        >
          <img
            src="${item.image}"
            alt=""
            class="product-image"
            loading="lazy"
            width="1920"
            height="1080"
          />
          <div class="product-item-top">
            <span class="product-item-cat">${item.section}</span>
          </div>
          <h3 class="product-item-name">${item.name}</h3>
          <p class="product-item-sub">${item.subtitle}</p>
        </button>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-product-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectProduct(btn.getAttribute("data-product-id"), { reveal: true });
    });
  });
}

function selectProduct(productId, { reveal = false } = {}) {
  const product = CATALOG_ITEMS.find((item) => item.id === productId);
  if (!product) return;

  state.selectedProductId = product.id;
  state.measure = product.measures.includes("120 cm") ? "120 cm" : product.measures[0];
  state.layout = product.layouts[0];
  state.internalDrawer = false;
  state.handle = product.handles[0];
  state.finish = product.finishes[0];
  state.color = product.colors[0];

  renderProductList();
  renderConfigurator();

  // Si la ficha quedó fuera de la vista, la traemos para que el cambio sea visible
  if (reveal) {
    const panel = document.getElementById("configuratorPanel");
    if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.6) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

function renderChipGroup(containerId, options, currentValue, onSelect, isDisabledFn = () => false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = options
    .map((opt) => {
      const active = opt === currentValue;
      const disabled = isDisabledFn(opt);
      return `
        <button
          type="button"
          class="choice-chip ${active ? "is-selected" : ""}"
          data-value="${opt}"
          ${disabled ? "disabled" : ""}
          aria-pressed="${active}"
        >
          ${opt}
        </button>
      `;
    })
    .join("");

  container.querySelectorAll(".choice-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      onSelect(btn.getAttribute("data-value"));
      renderConfigurator();
    });
  });
}

function renderConfigurator() {
  const product = getSelectedProduct();
  const warningEl = document.getElementById("compatWarning");

  const isBlockedColor = (color) =>
    state.finish === "Curva" && product.curveBlockedColors.includes(color);

  if (isBlockedColor(state.color)) {
    const fallback = product.colors.find((c) => !isBlockedColor(c));
    if (fallback) state.color = fallback;
  }

  document.getElementById("configSectionTag").textContent = product.section;
  document.getElementById("configTitle").textContent = product.name;
  document.getElementById("configDesc").textContent = product.description;
  document.getElementById("configSpecs").textContent = product.specs;
  const configImg = document.getElementById("configImage");
  if (configImg) {
    configImg.src = product.image;
    configImg.alt = `Referencia de ${product.name}`;
  }

  renderChipGroup("measureOptions", product.measures, state.measure, (val) => {
    state.measure = val;
  });

  renderChipGroup("layoutOptions", product.layouts, state.layout, (val) => {
    state.layout = val;
  });

  const drawerCheck = document.getElementById("internalDrawerCheck");
  if (drawerCheck) drawerCheck.checked = state.internalDrawer;

  renderChipGroup("handleOptions", product.handles, state.handle, (val) => {
    state.handle = val;
  });

  renderChipGroup("finishOptions", product.finishes, state.finish, (val) => {
    state.finish = val;
  });

  renderChipGroup(
    "colorOptions",
    product.colors,
    state.color,
    (val) => {
      state.color = val;
    },
    isBlockedColor
  );

  if (warningEl) {
    if (state.finish === "Curva" && product.curveBlockedColors.length > 0) {
      warningEl.textContent = `Nota: en terminación Curva no aplican ${product.curveBlockedColors.join(", ")}.`;
    } else if (product.finishes.length === 1 && product.finishes[0] === "Recta") {
      warningEl.textContent = "Este mueble admite únicamente terminación Recta.";
    } else {
      warningEl.textContent = "";
    }
  }

  updateVisualPreview();
  updateOrderSummaryAndLinks(product);
}

function updateVisualPreview() {
  const cabinet = document.getElementById("visualCabinet");
  const measureLbl = document.getElementById("visualMeasureLabel");
  const finishLbl = document.getElementById("visualFinishLabel");
  if (!cabinet || !measureLbl || !finishLbl) return;

  const widthMap = {
    "60 cm": "38%",
    "90 cm": "54%",
    "120 cm": "72%",
    "180 cm": "92%"
  };

  cabinet.style.width = widthMap[state.measure] || "70%";
  cabinet.style.borderRadius = state.finish === "Curva" ? "26px" : "4px";
  const palette = {
    "Blanco": ["#FFFFFF", "#1D293D"],
    "Azul Marino": ["#2D3E5B", "#FFFFFF"],
    "Gris Pizarra": ["#5E6B80", "#FFFFFF"],
    "Roble Claro": ["#D2AE7C", "#1D293D"],
    "Grafito": ["#3A3F47", "#FFFFFF"]
  };
  const [bg, fg] = palette[state.color] || palette["Azul Marino"];
  cabinet.style.backgroundColor = bg;
  cabinet.style.color = fg;

  measureLbl.textContent = state.measure;
  finishLbl.textContent = `Terminación ${state.finish.toLowerCase()} · ${state.color}`;
}

function countWords(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function updateOrderSummaryAndLinks(product) {
  const words = countWords(state.notes);
  const wordCounterEl = document.getElementById("wordCounter");
  const wordAlertEl = document.getElementById("wordLimitAlert");
  if (wordCounterEl) wordCounterEl.textContent = `${words} / 25 palabras`;
  if (wordAlertEl) {
    wordAlertEl.textContent = words > 25 ? "Superaste el límite de 25 palabras." : "";
  }

  const drawerText = state.internalDrawer ? "con cajón interno" : "sin cajón interno";
  const notePart = state.notes.trim() ? ` | Detalle: "${state.notes.trim()}"` : "";
  const summary = `${product.name} (${product.section}) — Medida: ${state.measure}, ${state.layout}, ${drawerText}, ${state.handle}, Terminación ${state.finish}, Color ${state.color}${notePart}.`;

  const summaryEl = document.getElementById("summaryPreview");
  if (summaryEl) summaryEl.textContent = summary;

  const waBtn = document.getElementById("whatsappOrderBtn");
  if (waBtn) {
    const message = `Hola Carpintería Massone, quiero consultar por: ${summary}`;
    const over = words > 25;
    waBtn.setAttribute("aria-disabled", String(over));
    waBtn.tabIndex = over ? -1 : 0;
    waBtn.href = `https://wa.me/${CONTACT_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }
}

function setFilter(filterKey) {
  state.activeFilter = filterKey;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const isMatch = btn.getAttribute("data-filter") === filterKey;
    btn.classList.toggle("is-active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });
  renderProductList();
}

function setupEvents() {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    const setOpen = (open) => {
      mainNav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    };
    navToggle.addEventListener("click", () => setOpen(!mainNav.classList.contains("is-open")));
    mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
        setOpen(false);
        navToggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (mainNav.classList.contains("is-open") && !e.target.closest(".site-header")) setOpen(false);
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setFilter(btn.getAttribute("data-filter"));
    });
  });

  const drawerCheck = document.getElementById("internalDrawerCheck");
  if (drawerCheck) {
    drawerCheck.addEventListener("change", (e) => {
      state.internalDrawer = e.target.checked;
      renderConfigurator();
    });
  }

  const notesInput = document.getElementById("orderNotes");
  if (notesInput) {
    notesInput.addEventListener("input", (e) => {
      state.notes = e.target.value;
      updateOrderSummaryAndLinks(getSelectedProduct());
    });
  }

  const copyMailBtn = document.getElementById("copyMailOrderBtn");
  const feedbackEl = document.getElementById("configFeedback");
  if (copyMailBtn && feedbackEl) {
    copyMailBtn.addEventListener("click", () => {
      const product = getSelectedProduct();
      const drawerText = state.internalDrawer ? "con cajón interno" : "sin cajón interno";
      const body = [
        "Consulta de catálogo — Carpintería Massone",
        `Producto: ${product.name} (${product.section})`,
        `Medida: ${state.measure}`,
        `Distribución: ${state.layout} (${drawerText})`,
        `Manija: ${state.handle}`,
        `Terminación: ${state.finish}`,
        `Color: ${state.color}`,
        state.notes.trim() ? `Detalles: ${state.notes.trim()}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      feedbackEl.textContent = `Consulta preparada para envío por correo:\n${body}`;
    });
  }

  // Pestañas de acabados a medida (con flechas de teclado)
  const tabs = [
    [document.getElementById("tabLaqueado"), document.getElementById("panelLaqueado")],
    [document.getElementById("tabLustrado"), document.getElementById("panelLustrado")]
  ];
  if (tabs.every(([t, p]) => t && p)) {
    const activate = (index, focus = false) => {
      tabs.forEach(([tab, panel], i) => {
        const on = i === index;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        panel.hidden = !on;
      });
      if (focus) tabs[index][0].focus();
    };
    tabs.forEach(([tab], i) => {
      tab.addEventListener("click", () => activate(i));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          activate((i + 1) % tabs.length, true);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          activate((i - 1 + tabs.length) % tabs.length, true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activate(0, true);
        } else if (e.key === "End") {
          e.preventDefault();
          activate(tabs.length - 1, true);
        }
      });
    });
  }

  // Formulario B2B Edificios / Empresarial
  const descInput = document.getElementById("projectDesc");
  const charCounter = document.getElementById("charCounter");
  if (descInput && charCounter) {
    descInput.addEventListener("input", () => {
      charCounter.textContent = `${descInput.value.length} / 600 caracteres`;
    });
  }

  const fileInput = document.getElementById("planFiles");
  const fileList = document.getElementById("fileList");
  if (fileInput && fileList) {
    fileInput.addEventListener("change", () => {
      const files = Array.from(fileInput.files || []);
      fileList.replaceChildren(
        ...files.map((f) => {
          const li = document.createElement("li");
          li.textContent = `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`;
          return li;
        })
      );
    });
  }

  const quoteForm = document.getElementById("quoteForm");
  const quoteError = document.getElementById("quoteError");
  const quoteResult = document.getElementById("quoteResult");

  if (quoteForm && quoteError && quoteResult) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      quoteError.textContent = "";
      quoteResult.hidden = true;

      const firstName = document.getElementById("firstName").value.trim();
      const lastName = document.getElementById("lastName").value.trim();
      const companyOrigin = document.getElementById("companyOrigin").value.trim();
      const projectLine = document.getElementById("projectLine").value;
      const projectDesc = document.getElementById("projectDesc").value.trim();
      const files = Array.from((document.getElementById("planFiles").files) || []).map((f) => f.name);

      const checks = [
        ["firstName", firstName],
        ["lastName", lastName],
        ["companyOrigin", companyOrigin],
        ["projectDesc", projectDesc]
      ];
      let firstInvalid = null;
      checks.forEach(([id, value]) => {
        const el = document.getElementById(id);
        el.setAttribute("aria-invalid", String(!value));
        if (!value && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        quoteError.textContent =
          "Completá nombre, apellido, empresa/procedencia y descripción del pedido.";
        firstInvalid.focus();
        return;
      }

      // Se arma con textContent para no interpretar HTML escrito por el usuario
      quoteResult.hidden = false;
      quoteResult.replaceChildren();
      const title = document.createElement("strong");
      title.textContent = "Vista previa de envío por correo (simulación de prototipo):";
      quoteResult.append(title);
      [
        ["Solicitante", `${firstName} ${lastName} — ${companyOrigin}`],
        ["Línea", projectLine],
        ["Descripción", projectDesc],
        ["Adjuntos", files.length ? files.join(", ") : "Sin archivos adjuntos"]
      ].forEach(([k, v]) => {
        const p = document.createElement("p");
        const b = document.createElement("strong");
        b.textContent = `${k}: `;
        p.append(b, document.createTextNode(v));
        quoteResult.append(p);
      });
      quoteResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    ["firstName", "lastName", "companyOrigin", "projectDesc"].forEach((id) => {
      document.getElementById(id).addEventListener("input", (ev) => {
        if (ev.target.value.trim()) ev.target.setAttribute("aria-invalid", "false");
      });
    });
  }
}

/* Resalta en el menú la sección que se está leyendo */
function setupScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-list a"));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  let ticking = false;

  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.4;
    let current = null;
    sections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) current = sec;
    });
    links.forEach((a) => {
      const on = current && a.getAttribute("href") === `#${current.id}`;
      a.classList.toggle("is-active", Boolean(on));
      if (on) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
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
  renderPortadaSecciones();
  renderProductList();
  renderConfigurator();
  setupEvents();
  setupScrollSpy();
});
