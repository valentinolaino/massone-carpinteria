/* Componente: Movimiento de entrada (corte, placa, trazo) y el contador de "15 días".
   Sin dependencias, ~2 KB. Se carga en el <head>; marca html.m-on enseguida para que el estado
   inicial oculto exista antes del primer pintado, y motion.css trae un seguro que muestra todo a los 2,4 s
   si este script fallara a mitad de camino. Con prefers-reduced-motion no se activa nada.
   Las animaciones siguen el ritmo de quien lee, sin tocar nunca el scroll:
   - Tempo: al dispararse, cada animación toma la velocidad del scroll en ese momento (leída con un
     oyente pasivo, que no puede frenar nada) y se comprime si se baja rápido, hasta un piso según su peso.
   - Orden: si varias se disparan juntas (scroll rápido, PageDown, Fin), se encadenan en orden de lectura.
   - Revancha: si algo sale de pantalla antes de terminar, vuelve a su estado inicial sin que se note
     y se anima entero cuando reaparece. Lo que se vio completo queda quieto para siempre.
   En Astro: src/scripts/motion.ts, importado una vez en el layout. */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  const root = document.documentElement;
  root.classList.add('m-on');

  const SEL = {
    cut: '.d-mega, .d-1, .d-2',
    ph: 'main .ph:not(.panel):not(.shero):not(.taller__photo)',
    rows: '.steps > li, .specs > div, .facts > div, .ways > li, .scale > li, .ftr__ways > li, .vs2__list > div, .sum__dl > div',
    fade: 'main .lead, .sec-head > p, .ftr__lead, .units h3, .units p, .biz h3, .biz p, .refs figcaption, .card__txt',
  };

  /* Un observador para todo: cada elemento se anima una sola vez, al entrar un poco en pantalla */
  const onEnter = (entries, early) => {
    let batch = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    /* Aviso anticipado de una foto: solo se adelanta si se está bajando rápido. Leyendo con calma,
       pasa al observador normal y se descubre ya a la vista, entera. */
    if (early && speed() < 0.6) {
      batch.forEach((t) => { phIO.unobserve(t); io.observe(t); });
      return;
    }
    if (!batch.length) return;
    /* Orden de lectura: de arriba abajo y de izquierda a derecha */
    batch.sort((a, b) => {
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      return Math.abs(ra.top - rb.top) > 24 ? ra.top - rb.top : ra.left - rb.left;
    });
    const v = speed();
    batch.forEach((target, i) => {
      io.unobserve(target); cmpIO.unobserve(target); phIO.unobserve(target);
      const kids = proxied.get(target) || [target];
      proxied.delete(target);
      kids.forEach((el) => reveal(el, v, i));
      watchExit(target, kids);
    });
  };
  const io = new IntersectionObserver((e) => onEnter(e, false), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  /* El contador de 15 días espera a que la comparación esté a la vista (un tercio) */
  const cmpIO = new IntersectionObserver((e) => onEnter(e, false), { threshold: 0.35 });
  /* Las fotos se descubren de abajo hacia arriba pero entran a la pantalla por arriba: si se baja rápido,
     arrancan un poco antes de asomar, así llegan ya abriéndose en vez de mostrar un hueco */
  const phIO = new IntersectionObserver((e) => onEnter(e, true), { rootMargin: '0px 0px 15% 0px', threshold: 0 });

  /* ---------- Velocidad del scroll (pasiva) ---------- */
  let lastY = scrollY, lastT = performance.now(), vel = 0;
  addEventListener('scroll', () => {
    const t = performance.now(), y = scrollY, dt = t - lastT;
    if (dt > 0) {
      const now = Math.abs(y - lastY) / dt;            // px por ms
      vel = dt > 120 ? now : vel * 0.6 + now * 0.4;     // suavizada; tras una pausa, arranca de cero
    }
    lastY = y; lastT = t;
  }, { passive: true });
  const speed = () => (performance.now() - lastT > 160 ? 0 : vel);

  /* Tempo por peso: 1 = duración completa. A 0,6 px/ms (lectura) no cambia; más rápido se comprime
     hasta el piso. Lo que explica algo (15 días, pasos, títulos) se comprime menos que lo secundario. */
  const FLOOR = { 'm-cut': 0.5, 'm-row': 0.55, 'm-ph': 0.42, 'm-fade': 0.45, 'proc__cmp': 0.5 };
  /* Cuánto dura cada tipo a tempo 1 (para saber si se vio terminado) */
  const LEN = { 'm-cut': 900, 'm-row': 820, 'm-ph': 1100, 'm-fade': 700, 'proc__cmp': 3400 };
  const kind = (el) => Object.keys(FLOOR).find((k) => el.classList.contains(k));
  const tempo = (k, v) => Math.max(FLOOR[k] || 0.5, Math.min(1, 1 - (v - 0.6) * 0.3));

  /* ---------- Revancha: si sale de pantalla antes de terminar, se rearma ---------- */
  const exitIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const w = e.target.__mWatch;
      if (!w || e.isIntersecting) return;
      exitIO.unobserve(e.target); e.target.__mWatch = null;
      if (performance.now() >= w.doneAt - 60) return; // se vio terminada: queda así
      w.kids.forEach(rearm);
      if (w.kids.length === 1 && w.kids[0] === e.target) observerFor(e.target).observe(e.target);
      else { proxied.set(e.target, w.kids); observerFor(w.kids[0]).observe(e.target); }
    });
  }, { threshold: 0 });
  const watchExit = (target, kids) => {
    const doneAt = Math.max(...kids.map((el) => el.__mDoneAt || 0));
    target.__mWatch = { kids, doneAt };
    exitIO.observe(target);
    /* Cuando terminó, ya no hace falta mirarlo */
    setTimeout(() => { if (target.__mWatch) { exitIO.unobserve(target); target.__mWatch = null; } }, doneAt - performance.now() + 80);
  };
  const rearm = (el) => {
    el.classList.remove('is-in', 'is-massone-done');
    if (el.__mRaf) { cancelAnimationFrame(el.__mRaf); el.__mRaf = 0; }
    if (el.classList.contains('proc__cmp')) { const n = document.querySelector('.proc__n[data-count]'); if (n) n.textContent = n.dataset.count; }
  };

  /* Lo que arranca recortado (clip-path) no cuenta como visible para IntersectionObserver:
     se observa el contenedor y, cuando entra, se revelan sus hijos marcados. */
  const proxied = new Map();
  const observerFor = (el) => (el.classList.contains('proc__cmp') ? cmpIO : el.classList.contains('m-ph') ? phIO : io);
  const observeVia = (el) => {
    const host = el.parentElement;
    if (!proxied.has(host)) { proxied.set(host, []); observerFor(el).observe(host); }
    proxied.get(host).push(el);
  };

  const reveal = (el, v = 0, order = 0) => {
    if (el.classList.contains('m-cut')) el.style.setProperty('--m-w', el.querySelector('.m-cut__ink').offsetWidth + 'px');
    const k = kind(el);
    if (k) {
      const t = tempo(k, v);
      const lead = Math.min(260, Math.round(order * 55 * t));
      el.style.setProperty('--m-t', t.toFixed(2));
      el.style.setProperty('--m-lead', lead + 'ms');
      el.__mDoneAt = performance.now() + lead + (LEN[k] + (parseFloat(el.style.getPropertyValue('--m-delay')) || 0)) * t;
      el.__mT = t;
    }
    el.classList.add('is-in');
    if (el.classList.contains('panels')) setTimeout(() => el.classList.add('is-done'), 2200);
    if (el.classList.contains('proc__cmp')) count(el, el.__mT || 1);
  };

  /* Corte: el texto del título va dentro de un span que se recorta; la línea dorada es el ::after */
  const prepCut = (h) => {
    if (h.classList.contains('m-cut') || h.closest('.shero, .panel')) return;
    const ink = document.createElement('span');
    ink.className = 'm-cut__ink';
    while (h.firstChild) ink.appendChild(h.firstChild);
    h.appendChild(ink);
    h.classList.add('m-cut');
    io.observe(h);
  };

  /* Palabras de la presentación de la portada */
  const prepWords = (el) => {
    if (el.classList.contains('m-words')) return;
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType !== 3) return walk(n);
        const frag = document.createDocumentFragment();
        n.textContent.split(/([ \t\n\r]+)/).forEach((part) => {
          if (!part) return;
          if (/^[ \t\n\r]+$/.test(part)) return frag.appendChild(document.createTextNode(part));
          /* &nbsp; une "15 días": se trata como una sola palabra */
          const w = document.createElement('span');
          w.className = 'm-w';
          w.innerHTML = '<span style="--wi:' + i++ + '"></span>';
          w.firstChild.textContent = part;
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      });
    };
    walk(el);
    el.classList.add('m-words');
    io.observe(el);
  };

  /* Escalonado: los hermanos que entran juntos reciben un retraso corto y decreciente (tope 420 ms) */
  const stagger = (els, step) => {
    const groups = new Map();
    els.forEach((el) => {
      const p = el.parentElement;
      if (!groups.has(p)) groups.set(p, []);
      groups.get(p).push(el);
    });
    groups.forEach((list) => list.forEach((el, i) => {
      el.style.setProperty('--m-delay', Math.min(420, Math.round(step * i * (1 - i * 0.04))) + 'ms');
    }));
  };

  const scan = (scope) => {
    scope = scope || document;
    if (document.body.dataset.page === 'index') {
      const intro = document.querySelector('.intro h1');
      if (intro) prepWords(intro);
    }
    scope.querySelectorAll(SEL.cut).forEach(prepCut);

    const phs = [...scope.querySelectorAll(SEL.ph)].filter((el) => !el.classList.contains('m-ph'));
    phs.forEach((el) => { el.classList.add('m-ph'); observeVia(el); });
    stagger(phs, 90);

    const rows = [...scope.querySelectorAll(SEL.rows)].filter((el) => !el.classList.contains('m-row'));
    rows.forEach((el) => { el.classList.add('m-row'); observeVia(el); });
    stagger(rows, 70);

    const fades = [...scope.querySelectorAll(SEL.fade)].filter((el) => !el.classList.contains('m-fade') && !el.closest('.m-row'));
    fades.forEach((el) => { el.classList.add('m-fade'); el.style.setProperty('--m-delay', '160ms'); io.observe(el); });

    const panels = scope.querySelector('.panels:not(.panels--compact):not(.m-panels)');
    if (panels) {
      panels.classList.add('m-panels');
      panels.querySelectorAll('.panels__item').forEach((li, i) => li.style.setProperty('--i', i));
      if (root.classList.contains('m-vt')) panels.classList.add('is-in', 'is-done');
      else io.observe(panels);
    }
    const cmp = scope.querySelector('.proc__cmp:not(.m-cmp)');
    if (cmp) { cmp.classList.add('m-cmp'); cmpIO.observe(cmp); }
  };

  /* 15 días: el número cuenta mientras la barra de Massone se llena; la tradicional sigue sola */
  const count = (cmp, t) => {
    const n = document.querySelector('.proc__n[data-count]');
    const end = n ? +n.dataset.count : 0;
    const t0 = performance.now() + 200 * t, dur = 900 * t;
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      const v = Math.round(end * (1 - Math.pow(1 - p, 4)));
      if (n) n.textContent = String(v).padStart(2, '0');
      if (p < 1) cmp.__mRaf = requestAnimationFrame(tick);
      else { cmp.__mRaf = 0; if (n) n.textContent = String(end); cmp.classList.add('is-massone-done'); }
    };
    cmp.__mRaf = requestAnimationFrame(tick);
  };

  /* Llegada por View Transition (panel → sección o vuelta a la portada): el morph ya es la entrada.
     Lo que está en pantalla se muestra quieto; el resto se anima normalmente al bajar. */
  window.addEventListener('pagereveal', (e) => {
    if (!e.viewTransition) return;
    root.classList.add('m-vt');
    const p = document.querySelector('.panels.m-panels');
    if (p) p.classList.add('is-in', 'is-done');
    document.querySelectorAll('.m-cut, .m-ph, .m-row, .m-fade, .m-words').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) { el.classList.add('is-in', 'm-still'); el.__mDoneAt = 0; }
    });
  });

  const start = () => {
    scan();
    /* El catálogo y la ficha se arman con JS: se revisa lo que se agrega después */
    let pending;
    new MutationObserver((muts) => {
      if (pending || !muts.some((m) => m.addedNodes.length && !m.target.closest?.('.proc__num, .m-words'))) return;
      pending = requestAnimationFrame(() => { pending = 0; scan(); });
    }).observe(document.getElementById('contenido') || document.body, { childList: true, subtree: true });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
