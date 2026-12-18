/**
 * CARPINTERÍA MASSONE · DISEÑO 1
 * Configurador Técnico Interactivo, Dibujo Dinámico, Módulo Curvo y Pedido General
 */

(function () {
  const STORAGE_KEY = 'massone_general_order_v1';

  const CATALOG_PRESETS = {
    // Línea Modulares y placares
    'bajo-mesada': {
      line: 'modular',
      label: 'Módulo bajo mesada',
      height: 75,
      depth: 60,
      width: 90,
      img: 'assets/img/modulos-bajos.jpg',
      alt: 'Módulos bajos combinados en línea con puertas y cajones (foto de ejemplo)',
    },
    alacena: {
      line: 'modular',
      label: 'Módulo alacena',
      height: 70,
      depth: 35,
      width: 90,
      img: 'assets/img/cocina-unidad-tipo.jpg',
      alt: 'Alacenas y bajo mesada de unidad tipo (foto de ejemplo)',
    },
    columna: {
      line: 'modular',
      label: 'Módulo columna / despensero',
      height: 210,
      depth: 60,
      width: 60,
      img: 'assets/img/placar-abierto.jpg',
      alt: 'Módulo columna alto con estantes y guardado (foto de ejemplo)',
    },
    'placar-vano': {
      line: 'modular',
      label: 'Placar a medida de un vano',
      height: 240,
      depth: 60,
      width: 180,
      img: 'assets/img/placar-dormitorio.jpg',
      alt: 'Placar empotrado de piso a techo a medida de un vano (foto de ejemplo)',
    },
    'modulo-curvo': {
      line: 'modular',
      label: 'Módulo curvo',
      height: 75,
      depth: 60,
      width: 90,
      isCurvedModule: true,
      img: 'assets/img/canto-curvo.jpg',
      alt: 'Detalle de terminación curva en mueble de madera (foto de ejemplo)',
    },
    // Línea Massone Home
    'rack-tv': {
      line: 'home',
      label: 'Rack de TV',
      height: 55,
      depth: 42,
      width: 180,
      img: 'assets/img/rack-tv.jpg',
      alt: 'Rack de TV bajo con puertas lisas en living luminoso (foto de ejemplo)',
    },
    vajillero: {
      line: 'home',
      label: 'Vajillero',
      height: 85,
      depth: 45,
      width: 120,
      img: 'assets/img/vajillero.jpg',
      alt: 'Vajillero de madera con puertas en comedor (foto de ejemplo)',
    },
    cajonera: {
      line: 'home',
      label: 'Cajonera',
      height: 85,
      depth: 45,
      width: 90,
      img: 'assets/img/cajonera.jpg',
      alt: 'Cajonera baja de frente liso en dormitorio (foto de ejemplo)',
    },
    'mesa-de-luz': {
      line: 'home',
      label: 'Mesa de luz',
      height: 55,
      depth: 40,
      width: 60,
      img: 'assets/img/mesa-de-luz.jpg',
      alt: 'Mesa de luz de madera con cajón junto a cama (foto de ejemplo)',
    },
    'otros-home': {
      line: 'home',
      label: 'Pequeña recepción / Otros',
      height: 105,
      depth: 50,
      width: 120,
      img: 'assets/img/recepcion-mostrador.jpg',
      alt: 'Mostrador chico con frente acanalado (foto de ejemplo)',
    },
  };

  const COLORS = [
    { name: 'Roble Natural', className: 'swatch-roble', curveAllowed: true },
    { name: 'Blanco Mate', className: 'swatch-blanco', curveAllowed: true },
    { name: 'Gris Hormigón', className: 'swatch-gris', curveAllowed: false },
    { name: 'Grafito', className: 'swatch-grafito', curveAllowed: true },
    { name: 'Azul Massone', className: 'swatch-azul', curveAllowed: false },
  ];

  const state = {
    line: 'modular', // 'modular' | 'home'
    clientType: 'particular', // 'particular' | 'profesional'
    clientName: '',
    activeModuleId: 1,
    nextId: 2,
    orderNotes: '',
    modules: [],
    generalOrder: [],
  };

  function createModule(presetKey, numLabel) {
    const key = CATALOG_PRESETS[presetKey]
      ? presetKey
      : state.line === 'home'
        ? 'rack-tv'
        : 'bajo-mesada';
    const preset = CATALOG_PRESETS[key];
    return {
      id: state.nextId++,
      name: `Módulo ${numLabel}`,
      type: key,
      typeName: preset.label,
      width: preset.width,
      height: preset.height,
      depth: preset.depth,
      isCurvedModule: Boolean(preset.isCurvedModule),
      curveShape: 'esquinero', // 'esquinero' | 'semicirculo' | 'isla'
      curveRadius: 20, // mínimo 20 cm
      curveSide: 'derecho', // 'izquierdo' | 'derecho'
      front: 'puertas-cajon',
      frontName: 'Puertas y cajones',
      internalDrawer: 'no',
      handle: 'gola',
      handleName: 'Perfil Gola',
      surface: 'melamina', // 'melamina' | 'laqueado'
      surfaceName: 'Melamina 18 mm',
      homeFinish: 'recta', // Solo Massone Home: 'recta' | 'curva'
      color: 'Roble Natural',
      colorClass: 'swatch-roble',
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    const configForm = document.getElementById('config-form');
    const standaloneOrderList = document.getElementById('general-order-list');

    loadGeneralOrder();

    if (!configForm && standaloneOrderList) {
      initStandaloneOrderPage();
      renderGeneralOrder();
      return;
    }

    if (!configForm) return;

    const params = new URLSearchParams(window.location.search);
    const paramLine = params.get('linea');
    const paramModel = params.get('modelo');

    if (paramModel && CATALOG_PRESETS[paramModel]) {
      state.line = CATALOG_PRESETS[paramModel].line;
    } else if (
      paramLine === 'home' ||
      paramLine === 'modulares' ||
      paramLine === 'modular'
    ) {
      state.line = paramLine === 'home' ? 'home' : 'modular';
    } else if (document.body.getAttribute('data-config-mode') === 'home') {
      state.line = 'home';
    }

    const initialKey =
      paramModel && CATALOG_PRESETS[paramModel]
        ? paramModel
        : state.line === 'home'
          ? 'rack-tv'
          : 'bajo-mesada';

    const firstMod = createModule(initialKey, 1);
    state.modules = [firstMod];
    state.activeModuleId = firstMod.id;

    initControls();
    updateLineUI();
    renderTabs();
    syncFormToActiveModule();
    updateLiveSummary();
    renderGeneralOrder();
  });

  function getActiveModule() {
    return (
      state.modules.find((m) => m.id === state.activeModuleId) ||
      state.modules[0]
    );
  }

  function getPriceCriterionLabel(line) {
    return line === 'home'
      ? 'Precio visible [dato a confirmar]'
      : 'Neto + IVA 21% [dato a confirmar]';
  }

  function initControls() {
    document.querySelectorAll('[data-switch-line]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLine = btn.getAttribute('data-switch-line');
        if (nextLine === state.line) return;
        state.line = nextLine;
        const defaultKey = nextLine === 'home' ? 'rack-tv' : 'bajo-mesada';
        const resetMod = createModule(defaultKey, 1);
        state.modules = [resetMod];
        state.activeModuleId = resetMod.id;
        updateLineUI();
        renderTabs();
        syncFormToActiveModule();
        updateLiveSummary();
      });
    });

    const modelSelect = document.getElementById('config-model');
    if (modelSelect) {
      modelSelect.addEventListener('change', (e) => {
        const key = e.target.value;
        const preset = CATALOG_PRESETS[key];
        if (!preset) return;
        const m = getActiveModule();
        m.type = key;
        m.typeName = preset.label;
        m.height = preset.height;
        m.depth = preset.depth;
        m.width = preset.width;
        m.isCurvedModule = Boolean(preset.isCurvedModule);
        syncFormToActiveModule();
        updateLiveSummary();
      });
    }

    document.querySelectorAll('input[name="client-type"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        state.clientType = e.target.value;
        updateLiveSummary();
      });
    });

    const clientNameInput = document.getElementById('summary-client-name');
    if (clientNameInput) {
      clientNameInput.addEventListener('input', (e) => {
        state.clientName = e.target.value;
        updateLinks();
      });
    }

    document.querySelectorAll('input[name="config-width"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.width = parseInt(e.target.value, 10);
        updateDrawerWarning();
        updateDimensionsVisual();
        updateLiveSummary();
      });
    });

    const curveShapeEl = document.getElementById('curve-shape');
    if (curveShapeEl) {
      curveShapeEl.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.curveShape = e.target.value;
        updateDimensionsVisual();
        updateLiveSummary();
      });
    }

    const curveDepthEl = document.getElementById('curve-depth');
    if (curveDepthEl) {
      curveDepthEl.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.depth = parseInt(e.target.value, 10);
        updateDimensionsVisual();
        updateLiveSummary();
      });
    }

    const curveRadiusEl = document.getElementById('curve-radius');
    if (curveRadiusEl) {
      curveRadiusEl.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.curveRadius = Math.max(20, parseInt(e.target.value, 10));
        updateDimensionsVisual();
        updateLiveSummary();
      });
    }

    const curveSideEl = document.getElementById('curve-side');
    if (curveSideEl) {
      curveSideEl.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.curveSide = e.target.value;
        updateDimensionsVisual();
        updateLiveSummary();
      });
    }

    document.querySelectorAll('input[name="home-finish"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.homeFinish = e.target.value;
        applyHomeCurveColorRules();
        updateHardwareDetails();
        updateDimensionsVisual();
        updateLiveSummary();
      });
    });

    const frontSelect = document.getElementById('config-front');
    if (frontSelect) {
      frontSelect.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.front = e.target.value;
        m.frontName = e.target.options[e.target.selectedIndex].text;
        updateDrawerWarning();
        updateHardwareDetails();
        updateLiveSummary();
      });
    }

    const internalSelect = document.getElementById('config-internal-drawer');
    if (internalSelect) {
      internalSelect.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.internalDrawer = e.target.value;
        updateHardwareDetails();
        updateLiveSummary();
      });
    }

    const handleSelect = document.getElementById('config-handle');
    if (handleSelect) {
      handleSelect.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.handle = e.target.value;
        m.handleName = e.target.options[e.target.selectedIndex].text;
        updateHardwareDetails();
        updateLiveSummary();
      });
    }

    const surfaceSelect = document.getElementById('config-surface');
    if (surfaceSelect) {
      surfaceSelect.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.surface = e.target.value;
        m.surfaceName = e.target.options[e.target.selectedIndex].text;
        updateLiveSummary();
      });
    }

    document.querySelectorAll('input[name="config-color"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        const m = getActiveModule();
        m.color = e.target.value;
        const found = COLORS.find((c) => c.name === m.color);
        m.colorClass = found ? found.className : 'swatch-roble';
        updateViewerColorChip();
        updateLiveSummary();
      });
    });

    const addModuleBtn = document.getElementById('btn-add-module');
    if (addModuleBtn) {
      addModuleBtn.addEventListener('click', () => {
        const defaultKey = state.line === 'home' ? 'rack-tv' : 'bajo-mesada';
        const newMod = createModule(defaultKey, state.modules.length + 1);
        state.modules.push(newMod);
        state.activeModuleId = newMod.id;
        renderTabs();
        syncFormToActiveModule();
        updateLiveSummary();
      });
    }

    const addGeneralBtn = document.getElementById('btn-add-general-order');
    if (addGeneralBtn) {
      addGeneralBtn.addEventListener('click', () => {
        addCurrentModulesToGeneralOrder();
      });
    }

    const clearGeneralBtn = document.getElementById('btn-clear-general-order');
    if (clearGeneralBtn) {
      clearGeneralBtn.addEventListener('click', () => {
        state.generalOrder = [];
        saveGeneralOrder();
        renderGeneralOrder();
      });
    }

    const notesTextarea = document.getElementById('order-notes-input');
    const wordCountDisplay = document.getElementById('notes-word-count');
    if (notesTextarea && wordCountDisplay) {
      notesTextarea.addEventListener('input', (e) => {
        const text = e.target.value.trim();
        const words = text ? text.split(/\s+/).length : 0;
        const maxWords = 80;
        state.orderNotes = e.target.value;

        wordCountDisplay.classList.toggle('is-over', words > maxWords);
        wordCountDisplay.textContent =
          words > maxWords
            ? `${words} / ${maxWords} palabras (límite superado)`
            : `${words} / ${maxWords} palabras`;
        updateLinks();
      });
    }
  }

  function updateLineUI() {
    document.querySelectorAll('[data-switch-line]').forEach((btn) => {
      const isActive = btn.getAttribute('data-switch-line') === state.line;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const modelSelect = document.getElementById('config-model');
    if (modelSelect) {
      modelSelect.innerHTML = '';
      Object.entries(CATALOG_PRESETS).forEach(([key, item]) => {
        if (item.line === state.line) {
          const opt = document.createElement('option');
          opt.value = key;
          opt.textContent = item.label;
          modelSelect.appendChild(opt);
        }
      });
    }

    const homeFinishGroup = document.getElementById('home-finish-group');
    if (homeFinishGroup) {
      homeFinishGroup.classList.toggle('is-hidden', state.line !== 'home');
    }

    const vatRow = document.getElementById('summary-vat-row');
    const subtotalRow = document.getElementById('summary-subtotal-row');
    const priceNotice = document.getElementById('summary-line-notice');
    if (vatRow) vatRow.classList.toggle('is-hidden', state.line === 'home');
    if (subtotalRow)
      subtotalRow.classList.toggle('is-hidden', state.line === 'home');
    if (priceNotice) {
      priceNotice.textContent =
        state.line === 'home'
          ? 'Precio visible de referencia sujeto a cotización [dato a confirmar]. Consulta directa por WhatsApp o mail; moneda a definir.'
          : 'Precio de referencia sujeto a cotización [dato a confirmar]. Criterio: Neto + IVA (21%) discriminado; moneda a definir.';
    }
  }

  function renderTabs() {
    const tabsContainer = document.getElementById('module-tabs-list');
    if (!tabsContainer) return;

    tabsContainer.innerHTML = '';

    state.modules.forEach((mod) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `module-tab-btn ${mod.id === state.activeModuleId ? 'active' : ''}`;
      btn.innerHTML = `
        <span>${mod.name}</span>
        ${state.modules.length > 1 ? `<span class="tab-remove-icon" data-id="${mod.id}" title="Eliminar este módulo" aria-label="Eliminar ${mod.name}">×</span>` : ''}
      `;

      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-remove-icon')) {
          e.stopPropagation();
          removeModule(mod.id);
          return;
        }
        state.activeModuleId = mod.id;
        renderTabs();
        syncFormToActiveModule();
        updateLiveSummary();
      });

      tabsContainer.appendChild(btn);
    });
  }

  function removeModule(id) {
    if (state.modules.length <= 1) return;
    state.modules = state.modules.filter((m) => m.id !== id);
    if (state.activeModuleId === id) {
      state.activeModuleId = state.modules[0].id;
    }
    renderTabs();
    syncFormToActiveModule();
    updateLiveSummary();
  }

  function syncFormToActiveModule() {
    const m = getActiveModule();

    const modelSelect = document.getElementById('config-model');
    if (modelSelect) modelSelect.value = m.type;

    const widthRadio = document.querySelector(
      `input[name="config-width"][value="${m.width}"]`,
    );
    if (widthRadio) widthRadio.checked = true;

    const curvedPanel = document.getElementById('curved-module-panel');
    if (curvedPanel) {
      curvedPanel.classList.toggle('is-hidden', !m.isCurvedModule);
    }

    const curveShapeEl = document.getElementById('curve-shape');
    if (curveShapeEl) curveShapeEl.value = m.curveShape;

    const curveDepthEl = document.getElementById('curve-depth');
    if (curveDepthEl) curveDepthEl.value = String(m.depth);

    const curveRadiusEl = document.getElementById('curve-radius');
    if (curveRadiusEl) curveRadiusEl.value = String(m.curveRadius);

    const curveSideEl = document.getElementById('curve-side');
    if (curveSideEl) curveSideEl.value = m.curveSide;

    const homeFinishRadio = document.querySelector(
      `input[name="home-finish"][value="${m.homeFinish}"]`,
    );
    if (homeFinishRadio) homeFinishRadio.checked = true;

    const frontSelect = document.getElementById('config-front');
    if (frontSelect) frontSelect.value = m.front;

    const internalSelect = document.getElementById('config-internal-drawer');
    if (internalSelect) internalSelect.value = m.internalDrawer;

    const handleSelect = document.getElementById('config-handle');
    if (handleSelect) handleSelect.value = m.handle;

    const surfaceSelect = document.getElementById('config-surface');
    if (surfaceSelect) surfaceSelect.value = m.surface;

    applyHomeCurveColorRules();

    const colorRadio = document.querySelector(
      `input[name="config-color"][value="${m.color}"]`,
    );
    if (colorRadio) colorRadio.checked = true;

    updateViewerPhoto();
    updateViewerColorChip();
    updateDrawerWarning();
    updateHardwareDetails();
    updateDimensionsVisual();
  }

  function applyHomeCurveColorRules() {
    const m = getActiveModule();
    const limitColors = state.line === 'home' && m.homeFinish === 'curva';
    const hint = document.getElementById('home-curve-color-hint');
    if (hint) {
      hint.classList.toggle('is-hidden', !limitColors);
    }

    document.querySelectorAll('input[name="config-color"]').forEach((radio) => {
      const colorInfo = COLORS.find((c) => c.name === radio.value);
      const labelEl = radio.closest('.color-swatch-option');
      const allowed = !limitColors || (colorInfo && colorInfo.curveAllowed);

      radio.disabled = !allowed;
      if (labelEl) labelEl.classList.toggle('is-disabled', !allowed);

      if (!allowed && m.color === radio.value) {
        m.color = 'Roble Natural';
        m.colorClass = 'swatch-roble';
        const fallback = document.querySelector(
          'input[name="config-color"][value="Roble Natural"]',
        );
        if (fallback) fallback.checked = true;
      }
    });
  }

  function updateViewerPhoto() {
    const m = getActiveModule();
    const preset = CATALOG_PRESETS[m.type];
    const imgEl = document.getElementById('viewer-main-img');
    if (imgEl && preset) {
      imgEl.src = preset.img;
      imgEl.alt = preset.alt;
    }
  }

  function updateViewerColorChip() {
    const m = getActiveModule();
    const colorNameEl = document.getElementById('current-color-name');
    const chipNameEl = document.getElementById('viewer-color-name');
    const chipDotEl = document.getElementById('viewer-color-dot');
    if (colorNameEl) colorNameEl.textContent = m.color;
    if (chipNameEl) chipNameEl.textContent = m.color;
    if (chipDotEl) {
      chipDotEl.className = `viewer-color-dot ${m.colorClass}`;
    }
  }

  function updateDrawerWarning() {
    const m = getActiveModule();
    const drawerHint = document.getElementById('drawer-width-hint');
    if (!drawerHint) return;

    const hasDrawer = m.front.includes('cajon');
    const showWarning = m.width > 90 && hasDrawer;
    drawerHint.classList.toggle('is-visible', showWarning);
    if (showWarning) {
      drawerHint.textContent =
        m.width >= 180
          ? 'Aviso de taller: en 180 cm se dividen los frentes porque el ancho máximo de cajón es 120 cm (ideal 90 cm).'
          : 'Aviso de taller: para un cajón el ancho ideal es 90 cm (120 cm es el máximo posible).';
    }
  }

  function updateDimensionsVisual() {
    const m = getActiveModule();
    const kpiH = document.getElementById('kpi-height');
    const kpiW = document.getElementById('kpi-width');
    const kpiD = document.getElementById('kpi-depth');
    const svgBox = document.getElementById('config-svg-render');
    const svgCaption = document.getElementById('config-svg-caption');

    if (kpiH) kpiH.textContent = `${m.height} cm`;
    if (kpiW) kpiW.textContent = `${m.width} cm`;
    if (kpiD) kpiD.textContent = `${m.depth} cm`;

    if (svgBox) {
      const wScale = Math.round((m.width / 180) * 180) + 40;
      const hScale = m.height > 150 ? 110 : 72;
      const yTop = 135 - hScale;
      const xStart = Math.round((260 - wScale) / 2);
      const isCurved =
        m.isCurvedModule || (state.line === 'home' && m.homeFinish === 'curva');
      const rx = isCurved
        ? m.isCurvedModule
          ? Math.min(28, Math.round(m.curveRadius * 0.7))
          : 16
        : 2;

      let innerLines = '';
      if (m.front === 'puertas') {
        const cols = m.width >= 120 ? 3 : 2;
        for (let i = 1; i < cols; i++) {
          const lx = xStart + Math.round((wScale / cols) * i);
          innerLines += `<line x1="${lx}" y1="${yTop}" x2="${lx}" y2="135" stroke="#16294E" stroke-width="1.5"/>`;
        }
      } else if (m.front === 'cajones') {
        const rows = 3;
        for (let i = 1; i < rows; i++) {
          const ly = yTop + Math.round((hScale / rows) * i);
          innerLines += `<line x1="${xStart}" y1="${ly}" x2="${xStart + wScale}" y2="${ly}" stroke="#16294E" stroke-width="1.5"/>`;
        }
      } else {
        const midX = xStart + Math.round(wScale * 0.5);
        const midY = yTop + Math.round(hScale * 0.5);
        innerLines = `<line x1="${midX}" y1="${yTop}" x2="${midX}" y2="135" stroke="#16294E" stroke-width="1.5"/>
                      <line x1="${midX}" y1="${midY}" x2="${xStart + wScale}" y2="${midY}" stroke="#16294E" stroke-width="1.5"/>`;
      }

      svgBox.innerHTML = `
        <svg viewBox="0 0 260 165" role="img" aria-label="Esquema técnico de ${m.typeName} de ${m.height} por ${m.width} por ${m.depth} centímetros">
          <rect x="${xStart}" y="${yTop}" width="${wScale}" height="${hScale}" rx="${rx}" fill="#FAF7F0" stroke="#16294E" stroke-width="2.5"/>
          ${innerLines}
          <line x1="${xStart}" y1="148" x2="${xStart + wScale}" y2="148" stroke="#856515" stroke-width="1.8"/>
          <text x="130" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#16294E">ANCHO: ${m.width} cm</text>
          <text x="130" y="${Math.max(14, yTop - 8)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#525C6E">ALTO ${m.height} cm · PROF ${m.depth} cm</text>
        </svg>
      `;
    }

    if (svgCaption) {
      if (m.isCurvedModule) {
        svgCaption.textContent = `Módulo curvo (${m.curveShape}), radio ${m.curveRadius} cm, lado ${m.curveSide}. Placa base 183 × 260 cm (espesor 18 mm [dato a confirmar]).`;
      } else if (state.line === 'home') {
        svgCaption.textContent = `Terminación ${m.homeFinish} · ${m.surfaceName}. Placa base 183 × 260 cm.`;
      } else {
        svgCaption.textContent = `Medidas estándar de placa 183 × 260 cm. ${m.surfaceName}.`;
      }
    }
  }

  function updateHardwareDetails() {
    const m = getActiveModule();
    const golaThumb = document.getElementById('thumb-gola');
    const drawerThumb = document.getElementById('thumb-cajon');
    const softThumb = document.getElementById('thumb-cierre');
    const curveThumb = document.getElementById('thumb-curva');

    if (golaThumb)
      golaThumb.classList.toggle(
        'is-active',
        m.handle === 'gola' || m.handle === 'oculta',
      );
    if (drawerThumb)
      drawerThumb.classList.toggle(
        'is-active',
        m.front.includes('cajon') || m.internalDrawer === 'si',
      );
    if (softThumb)
      softThumb.classList.toggle('is-active', m.front !== 'sin-frente');
    if (curveThumb)
      curveThumb.classList.toggle(
        'is-active',
        m.isCurvedModule || (state.line === 'home' && m.homeFinish === 'curva'),
      );
  }

  function updateLiveSummary() {
    const listEl = document.getElementById('summary-items-container');
    const subtotalEl = document.getElementById('summary-subtotal-val');
    const vatEl = document.getElementById('summary-vat-val');
    const totalEl = document.getElementById('summary-total-val');
    const countEl = document.getElementById('summary-count-badge');

    if (!listEl) return;

    listEl.innerHTML = '';

    state.modules.forEach((mod) => {
      const extraDesc = mod.isCurvedModule
        ? ` · Curvo (${mod.curveShape}, R${mod.curveRadius} cm, ${mod.curveSide})`
        : state.line === 'home'
          ? ` · Term. ${mod.homeFinish}`
          : '';

      const card = document.createElement('div');
      card.className = 'summary-item-card';
      card.innerHTML = `
        <div class="summary-item-info">
          <span class="summary-item-name">${mod.name}: ${mod.typeName}</span>
          <span class="summary-item-specs">${mod.height}×${mod.width}×${mod.depth} cm · ${mod.frontName} · ${mod.handleName} · ${mod.surfaceName} · ${mod.color}${extraDesc}</span>
        </div>
        <span class="summary-item-price">${getPriceCriterionLabel(state.line)}</span>
      `;
      listEl.appendChild(card);
    });

    if (countEl)
      countEl.textContent = `${state.modules.length} ${state.modules.length === 1 ? 'módulo' : 'módulos'}`;
    if (subtotalEl) subtotalEl.textContent = '[dato a confirmar]';
    if (vatEl) vatEl.textContent = '[21% a confirmar]';
    if (totalEl) totalEl.textContent = '[sujeto a cotización]';

    updateLinks();
  }

  function buildOrderMessage(items, isGeneral) {
    const clientLabel =
      state.clientType === 'profesional'
        ? 'Profesional (Arquitecto / Estudio / Carpintero)'
        : 'Particular';
    const who = state.clientName.trim()
      ? `${state.clientName.trim()} (${clientLabel})`
      : clientLabel;

    let msg = isGeneral
      ? `Hola Carpintería Massone. Te paso mi pedido general armado en el configurador:\n\n`
      : `Hola Carpintería Massone. Quiero consultar por esta configuración:\n\n`;

    msg += `*Quién consulta:* ${who}\n`;
    msg += `*Cantidad de ítems:* ${items.length}\n\n`;

    let hasModular = false;
    let hasHome = false;

    items.forEach((m, idx) => {
      const itemLine = m.line || state.line;
      if (itemLine === 'home') hasHome = true;
      else hasModular = true;

      msg += `*${idx + 1}. ${m.typeName}* (${itemLine === 'home' ? 'Massone Home' : 'Modulares y placares'})\n`;
      msg += `• Medidas: ${m.height} × ${m.width} × ${m.depth} cm\n`;
      if (m.isCurvedModule) {
        msg += `• Módulo curvo: ${m.curveShape}, radio ${m.curveRadius} cm, lado ${m.curveSide}\n`;
      } else if (itemLine === 'home') {
        msg += `• Terminación: ${m.homeFinish}\n`;
      }
      msg += `• Frente: ${m.frontName} | Cajón interno: ${m.internalDrawer === 'si' ? 'Sí' : 'No'}\n`;
      msg += `• Manija: ${m.handleName} | Acabado: ${m.surfaceName}\n`;
      msg += `• Color: ${m.color}\n`;
      msg += `• Precio: [dato a confirmar — sujeto a cotización] (${itemLine === 'home' ? 'precio visible de referencia' : 'Neto + IVA 21% discriminado'})\n\n`;
    });

    msg += `--------------------------\n`;
    if (hasModular && hasHome) {
      msg += `*Criterio de precio:* Modulares con IVA (21%) discriminado + Massone Home con precio visible\n`;
    } else if (hasModular) {
      msg += `*Criterio de precio:* Neto + IVA (21%) discriminado\n`;
    } else {
      msg += `*Criterio de precio:* Precio visible de referencia\n`;
    }
    msg += `*Precio total:* [dato a confirmar — sujeto a cotización y moneda a definir]\n`;

    if (state.orderNotes.trim()) {
      msg += `\n*Detalles del pedido:* ${state.orderNotes.trim()}\n`;
    }
    msg += `\n¿Me confirmás el precio final, la disponibilidad y la entrega (colocado o sin colocar)?`;

    return msg;
  }

  function updateLinks() {
    const waBtn = document.getElementById('btn-summary-whatsapp');
    const mailBtn = document.getElementById('btn-summary-email');
    if (!waBtn) return;

    const msg = buildOrderMessage(state.modules, false);
    waBtn.href = `https://wa.me/5491100000000?text=${encodeURIComponent(msg)}`;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';

    if (mailBtn) {
      const subject = encodeURIComponent(
        `Consulta Massone · ${state.modules.length} ítem(s)`,
      );
      mailBtn.href = `mailto:presupuestos@carpinteriamassone.com?subject=${subject}&body=${encodeURIComponent(msg)}`;
    }
  }

  function loadGeneralOrder() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      state.generalOrder = Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      state.generalOrder = [];
    }
  }

  function saveGeneralOrder() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.generalOrder));
    } catch (err) {
      // Ignorar si el almacenamiento local está bloqueado
    }
    if (
      window.MassoneUI &&
      typeof window.MassoneUI.updateHeaderCartBadge === 'function'
    ) {
      window.MassoneUI.updateHeaderCartBadge();
    }
  }

  function addCurrentModulesToGeneralOrder() {
    const addGeneralBtn = document.getElementById('btn-add-general-order');
    state.modules.forEach((m) => {
      state.generalOrder.push({
        ...m,
        line: state.line,
      });
    });
    saveGeneralOrder();
    renderGeneralOrder();

    if (addGeneralBtn) {
      const prevText = addGeneralBtn.textContent;
      addGeneralBtn.textContent = '✓ Sumado a Mi pedido';
      setTimeout(() => {
        addGeneralBtn.textContent = prevText;
      }, 1500);
    }
  }

  function renderGeneralOrder() {
    const container = document.getElementById('general-order-list');
    const waAllBtn = document.getElementById('btn-general-whatsapp');
    const mailAllBtn = document.getElementById('btn-general-email');
    const totalBadge = document.getElementById('general-order-total');
    if (!container) return;

    container.innerHTML = '';

    if (state.generalOrder.length === 0) {
      container.innerHTML = `<p class="product-card-desc">Todavía no sumaste muebles al pedido general. Configurá uno arriba y tocá «Sumar al pedido general» para combinar Modulares y Massone Home en una sola consulta.</p>`;
      if (totalBadge)
        totalBadge.innerHTML = `<span class="tbd">Sin ítems · [dato a confirmar]</span>`;
      if (waAllBtn) waAllBtn.href = '#pedido-general';
      if (mailAllBtn) mailAllBtn.href = '#pedido-general';
      return;
    }

    state.generalOrder.forEach((item, idx) => {
      const itemLine = item.line || 'modular';
      const el = document.createElement('div');
      el.className = 'general-order-item';
      el.innerHTML = `
        <img
          src="${item.img || 'assets/img/modulos-bajos.jpg'}"
          alt="${item.typeName}"
          class="general-order-item-img"
          loading="lazy"
          width="64"
          height="64"
        />
        <div>
          <strong>${item.typeName}</strong> (${itemLine === 'home' ? 'Home' : 'Modulares'})<br>
          <span>${item.height}×${item.width}×${item.depth} cm · ${item.color}</span><br>
          <span>${getPriceCriterionLabel(itemLine)}</span>
        </div>
        <button type="button" class="file-item-remove" data-remove-idx="${idx}" aria-label="Quitar ${item.typeName}">×</button>
      `;

      el.querySelector('[data-remove-idx]').addEventListener('click', () => {
        state.generalOrder.splice(idx, 1);
        saveGeneralOrder();
        renderGeneralOrder();
      });

      container.appendChild(el);
    });

    if (totalBadge) {
      const count = state.generalOrder.length;
      totalBadge.innerHTML = `${count} ${count === 1 ? 'ítem' : 'ítems'} · <span class="tbd">[precio a confirmar]</span>`;
    }

    const msg = buildOrderMessage(state.generalOrder, true);
    if (waAllBtn) {
      waAllBtn.href = `https://wa.me/5491100000000?text=${encodeURIComponent(msg)}`;
      waAllBtn.target = '_blank';
      waAllBtn.rel = 'noopener noreferrer';
    }
    if (mailAllBtn) {
      mailAllBtn.href = `mailto:presupuestos@carpinteriamassone.com?subject=${encodeURIComponent('Pedido general Massone')}&body=${encodeURIComponent(msg)}`;
    }
  }

  function initStandaloneOrderPage() {
    const clearBtn = document.getElementById('btn-clear-general-order');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.generalOrder = [];
        saveGeneralOrder();
        renderGeneralOrder();
      });
    }

    const nameInput = document.getElementById('order-page-client-name');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        state.clientName = e.target.value;
        renderGeneralOrder();
      });
    }

    const notesInput = document.getElementById('order-page-notes');
    if (notesInput) {
      notesInput.addEventListener('input', (e) => {
        state.orderNotes = e.target.value;
        renderGeneralOrder();
      });
    }
  }
})();
