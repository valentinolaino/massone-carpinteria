/* Núcleo: terminación global, íconos propios, enlaces de WhatsApp y mail. */
window.M = window.M || {};

M.movimientoReducido = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --- Terminación recta / curva (se guarda entre páginas) ----------------- */
M.terminacion = {
  get() { return document.documentElement.dataset.terminacion || "curva"; },
  set(valor) {
    if (valor !== "recta" && valor !== "curva") return;
    document.documentElement.dataset.terminacion = valor;
    try { localStorage.setItem("massone-terminacion", valor); } catch (e) {}
    document.dispatchEvent(new CustomEvent("terminacion", { detail: valor }));
  },
};

/* --- Íconos: dibujados para este sitio, trazo de 1.75 ------------------- */
M.ico = {
  wa: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5l1.2-3.6A7.8 7.8 0 1 1 8.6 18.6z"/><path d="M9.2 8.6c.2 2.9 2.6 5.3 5.6 5.7l1.1-1.4-1.9-.9-.7.8a4.4 4.4 0 0 1-2.3-2.3l.8-.7-.9-1.9z" fill="currentColor" stroke="none"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
  reloj: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  ig: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r="0.6" fill="currentColor"/></svg>',
  taller: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 20V10l5 3V10l5 3V6h7v14z"/><path d="M3 20h18"/></svg>',
  baja: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>',
  cerrar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  archivo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4"/></svg>',
  plano: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="1"/><path d="M3.5 12h9V5M12.5 12v7"/></svg>',
  ok: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  alerta: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.2v.1"/></svg>',
  subir: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V5M7.5 9.5L12 5l4.5 4.5M5 19h14"/></svg>',
  recta: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 14V3h11"/></svg>',
  curva: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 14V9a6 6 0 0 1 6-6h5"/></svg>',
};

/* --- WhatsApp y mail: el sitio no cobra, solo deriva la consulta -------- */
M.wa = (texto) => `https://wa.me/${M.contacto.whatsapp}?text=${encodeURIComponent(texto)}`;
M.mailto = (asunto, cuerpo) =>
  `mailto:${M.contacto.mail}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

M.$ = (sel, raiz = document) => raiz.querySelector(sel);
M.$$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));
M.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Arranque de componentes cuando el DOM está listo. */
M.alCargar = (fn) => {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
  else fn();
};
