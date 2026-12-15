/* Dibujo esquemático del mueble: acompaña a la medida, el frente, la manija y el color elegidos. No está a escala. */
(function (w) {
  'use strict';
  var M = (w.Massone = w.Massone || {});
  var AZUL = '#1E3152', ORO = '#AE8C37';

  function n(v) { var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) && x > 0 ? x : null; }
  function txt(x, y, s, extra) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="13" font-weight="600" fill="' + AZUL + '" font-family="Albert Sans, sans-serif" ' + (extra || '') + '>' + s + '</text>'; }

  function frentes(x, y, w, h, cfg, fill) {
    var s = '', i, g = 3;
    if (cfg.frente === 'cajones') {
      var filas = Math.max(2, Math.min(4, Math.round(h / 48)));
      var fh = (h - g * (filas + 1)) / filas;
      for (i = 0; i < filas; i++) {
        var fy = y + g + i * (fh + g);
        s += '<rect x="' + (x + g) + '" y="' + fy + '" width="' + (w - 2 * g) + '" height="' + fh + '" rx="2" fill="' + fill + '" stroke="' + AZUL + '" stroke-width="1.5"/>';
        s += manija(x + w / 2, fy, w - 2 * g, fh, cfg.manija, 'h');
      }
    } else {
      var pts = Math.max(1, Math.ceil((w / 2) / 60));
      var pw = (w - g * (pts + 1)) / pts;
      for (i = 0; i < pts; i++) {
        var px = x + g + i * (pw + g);
        s += '<rect x="' + px + '" y="' + (y + g) + '" width="' + pw + '" height="' + (h - 2 * g) + '" rx="2" fill="' + fill + '" stroke="' + AZUL + '" stroke-width="1.5"/>';
        var lado = (i % 2 === 0 && pts > 1) || pts === 1 ? 'der' : 'izq';
        s += manija(px + (lado === 'der' ? pw : 0), y + g, pw, h - 2 * g, cfg.manija, 'v', lado);
      }
      if (cfg.interno === 'si') {
        var ih = Math.min(34, (h - 2 * g) * 0.3);
        s += '<rect x="' + (x + g + 6) + '" y="' + (y + h - g - ih - 6) + '" width="' + (w - 2 * g - 12) + '" height="' + ih + '" rx="2" fill="none" stroke="' + ORO + '" stroke-width="2" stroke-dasharray="5 4"/>';
      }
    }
    return s;
  }
  function manija(cx, y, ancho, alto, tipo, orient, lado) {
    if (tipo === 'vista') {
      return orient === 'h'
        ? '<rect x="' + (cx - 14) + '" y="' + (y + alto / 2 - 2) + '" width="28" height="4" rx="2" fill="' + AZUL + '"/>'
        : '<rect x="' + (cx + (lado === 'der' ? -11 : 7)) + '" y="' + (y + alto * 0.35) + '" width="4" height="' + Math.min(34, alto * 0.3) + '" rx="2" fill="' + AZUL + '"/>';
    }
    if (tipo === 'gola') {
      return orient === 'h'
        ? '<rect x="' + (cx - ancho / 2 + 2) + '" y="' + (y + 1) + '" width="' + (ancho - 4) + '" height="5" fill="' + AZUL + '" opacity=".85"/>'
        : '';
    }
    if (tipo === 'oculta') {
      return orient === 'h'
        ? '<circle cx="' + cx + '" cy="' + (y + alto / 2) + '" r="3" fill="none" stroke="' + AZUL + '" stroke-width="1.5"/>'
        : '<circle cx="' + (cx + (lado === 'der' ? -12 : 12)) + '" cy="' + (y + alto * 0.45) + '" r="3" fill="none" stroke="' + AZUL + '" stroke-width="1.5"/>';
    }
    return '';
  }
  function cota(x1, y1, x2, y2, etiqueta, vertical) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + ORO + '" stroke-width="2" marker-start="url(#pt)" marker-end="url(#pt)"/>' +
      (vertical ? '<text transform="translate(' + (mx - 8) + ' ' + my + ') rotate(-90)" text-anchor="middle" font-size="13" font-weight="600" fill="' + AZUL + '" font-family="Albert Sans, sans-serif">' + etiqueta + '</text>' : txt(mx, my + 17, etiqueta));
  }
  var DEFS = '<defs><marker id="pt" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6"><circle cx="3" cy="3" r="2.5" fill="' + ORO + '"/></marker></defs>';

  M.dibujo = function (cfg, tipo, color) {
    var W = 440, H = 308, fill = color.hex, s = '', x, y, w, h, aria;
    var d = tipo.dib;
    var ancho = cfg.ancho;
    if (d === 'curvo') {
      var a = n(cfg.anchoLibre) || 120, p = n(cfg.prof) || 60, r = Math.max(M.catalogo.radioMin, n(cfg.radio) || M.catalogo.radioMin);
      var k = Math.min(300 / a, 170 / p);
      w = a * k; h = p * k; x = (W - w) / 2; y = 34;
      var rr = Math.min(r * k, w, h), path;
      if (cfg.forma === 'semicirculo') path = 'M' + x + ',' + y + ' H' + (x + w) + ' A' + (w / 2) + ',' + h + ' 0 0 1 ' + x + ',' + y + ' Z';
      else if (cfg.forma === 'isla') { rr = Math.min(h / 2, w / 2); path = 'M' + (x + rr) + ',' + y + ' H' + (x + w - rr) + ' A' + rr + ',' + rr + ' 0 0 1 ' + (x + w - rr) + ',' + (y + h) + ' H' + (x + rr) + ' A' + rr + ',' + rr + ' 0 0 1 ' + (x + rr) + ',' + y + ' Z'; }
      else if (cfg.lado === 'derecho') path = 'M' + x + ',' + y + ' H' + (x + w) + ' V' + (y + h - rr) + ' A' + rr + ',' + rr + ' 0 0 1 ' + (x + w - rr) + ',' + (y + h) + ' H' + x + ' Z';
      else path = 'M' + x + ',' + y + ' H' + (x + w) + ' V' + (y + h) + ' H' + (x + rr) + ' A' + rr + ',' + rr + ' 0 0 1 ' + x + ',' + (y + h - rr) + ' Z';
      s = DEFS + '<line x1="' + (x - 14) + '" y1="' + (y - 5) + '" x2="' + (x + w + 14) + '" y2="' + (y - 5) + '" stroke="#8A93A5" stroke-width="3"/>' +
        '<path class="dib-lado" d="' + path + '" fill="' + fill + '" stroke="' + AZUL + '" stroke-width="2"/>' +
        cota(x, y + h + 22, x + w, y + h + 22, (n(cfg.anchoLibre) ? a + ' cm' : 'ancho')) + cota(x + w + 22, y, x + w + 22, y + h, (n(cfg.prof) ? p + ' cm' : 'prof.'), true);
      if (cfg.forma === 'curvo') s += txt(x + (cfg.lado === 'derecho' ? w - rr * 0.55 : rr * 0.55), y + h - rr * 0.35, 'R ' + r, 'fill="#fff" paint-order="stroke" stroke="' + AZUL + '" stroke-width="3"');
      aria = 'Vista desde arriba de un módulo curvo';
    } else {
      var alturas = { bajo: 150, alacena: 110, columna: 230 };
      if (d === 'vano') {
        var A = n(cfg.alto) || 240, B = n(cfg.anchoLibre) || 150;
        var kk = Math.min(330 / B, 215 / A); w = B * kk; h = A * kk;
      } else { w = ancho * 2; h = alturas[d]; }
      x = (W - w) / 2; y = d === 'alacena' ? 30 : H - 36 - h;
      s = DEFS + '<line x1="20" y1="' + (H - 36) + '" x2="' + (W - 20) + '" y2="' + (H - 36) + '" stroke="#8A93A5" stroke-width="3"/>' +
        '<rect class="dib-lado" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + AZUL + '" opacity=".1"/>' +
        frentes(x, y, w, h, cfg, fill) +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="none" stroke="' + AZUL + '" stroke-width="2.5"/>' +
        cota(x, H - 20, x + w, H - 20, (d === 'vano' ? (n(cfg.anchoLibre) ? cfg.anchoLibre + ' cm' : 'ancho') : ancho + ' cm'));
      if (d === 'vano') s += cota(x - 14, y, x - 14, y + h, n(cfg.alto) ? cfg.alto + ' cm' : 'alto', true);
      aria = 'Dibujo esquemático de ' + tipo.nombre.toLowerCase() + (d === 'vano' ? '' : ' de ' + ancho + ' cm de ancho');
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + aria + '">' + s + '</svg>';
  };
})(window);
