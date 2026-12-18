/* Carga de planos en PDF (puede haber varios): valida el tipo, muestra la lista y permite quitar archivos. */
(function (w, d) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  var zona = d.querySelector('[data-planos]');
  if (!zona) return;
  var input = zona.querySelector('input[type=file]');
  var lista = d.getElementById(zona.getAttribute('data-lista'));
  var error = d.getElementById(zona.getAttribute('data-error'));

  function esPdf(f) { return f.type === 'application/pdf' || /\.pdf$/i.test(f.name); }
  function tam(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }

  function pintar() {
    lista.textContent = '';
    Array.prototype.forEach.call(input.files, function (f, i) {
      var li = d.createElement('li');
      var s = d.createElement('span'); s.textContent = f.name;
      var t = d.createElement('small'); t.textContent = tam(f.size);
      var b = d.createElement('button'); b.type = 'button'; b.textContent = 'Quitar';
      b.setAttribute('aria-label', 'Quitar ' + f.name);
      b.addEventListener('click', function () { quitar(i); });
      li.appendChild(s); li.appendChild(t); li.appendChild(b);
      lista.appendChild(li);
    });
    input.dispatchEvent(new CustomEvent('planos:cambio', { bubbles: true }));
  }
  function quitar(i) {
    var dt = new DataTransfer();
    Array.prototype.forEach.call(input.files, function (f, j) { if (j !== i) dt.items.add(f); });
    input.files = dt.files;
    pintar();
  }
  /* Cada selección se suma a la anterior (no la reemplaza). */
  var previos = new DataTransfer();
  input.addEventListener('change', function (e) {
    if (e.isTrusted === false && !input.files.length) return;
    var malos = [];
    Array.prototype.forEach.call(input.files, function (f) {
      if (!esPdf(f)) { malos.push(f.name); return; }
      var repetido = Array.prototype.some.call(previos.files, function (p) { return p.name === f.name && p.size === f.size; });
      if (!repetido) previos.items.add(f);
    });
    input.files = previos.files;
    error.textContent = malos.length ? 'Solo aceptamos PDF. No se agregó: ' + malos.join(', ') + '.' : '';
    pintar();
  });
  /* Al quitar un archivo, la lista "previos" se vuelve a armar desde el input. */
  input.addEventListener('planos:cambio', function () {
    previos = new DataTransfer();
    Array.prototype.forEach.call(input.files, function (f) { previos.items.add(f); });
  });
  M.planos = { nombres: function () { return Array.prototype.map.call(input.files, function (f) { return f.name; }); } };
})(window, document);
