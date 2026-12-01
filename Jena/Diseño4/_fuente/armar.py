#!/usr/bin/env python3
"""Arma las páginas del prototipo diseno4 con la misma cabecera y los mismos scripts.
Uso: python3 _fuente/armar.py   (escribe los .html en diseno4/)
Cada cuerpo lleva su meta arriba, después '---' y el HTML. «@cajon Título :: contenido» genera un cajón."""
import pathlib, sys

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parent
CUERPOS = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI / "cuerpos"

HEAD = """<!doctype html>
<html lang="es-AR" data-terminacion="curva">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#FAFAF8">
<meta name="robots" content="noindex, nofollow"><!-- RF-15: sin publicar hasta que el cliente decida -->
<script>try{{var t=localStorage.getItem("massone-terminacion");if(t==="recta"||t==="curva")document.documentElement.dataset.terminacion=t}}catch(e){{}}</script>
<link rel="icon" href="assets/img/isotipo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600&family=Unbounded:wght@500;600&display=swap">
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/base.css">
<link rel="stylesheet" href="assets/css/piezas.css">
<link rel="stylesheet" href="assets/css/estructura.css">{extra_css}
</head>
<body data-seccion="{seccion}">
<div data-encabezado></div>
<main id="contenido" tabindex="-1">
"""
FOOT = """</main>
<div data-zocalo></div>
<script src="assets/js/datos.js" defer></script>
<script src="assets/js/nucleo.js" defer></script>
<script src="assets/js/components/interruptor.js" defer></script>
<script src="assets/js/components/cajon.js" defer></script>
<script src="assets/js/components/puerta.js" defer></script>
<script src="assets/js/components/mueble.js" defer></script>
<script src="assets/js/components/ficha.js" defer></script>
<script src="assets/js/components/formulario.js" defer></script>
<script src="assets/js/components/encabezado.js" defer></script>
<script src="assets/js/components/zocalo.js" defer></script>
<script src="assets/js/paginas.js" defer></script>{extra_js}
<script src="assets/js/arranque.js" defer></script>
</body>
</html>
"""

import re
FLECHA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>'
def cajon(m):
    titulo, contenido = [x.strip() for x in m.group(1).split("::", 1)]
    return f"""<div class="cajon" data-cajon>
          <h3 class="cajon__titulo-h"><button type="button" class="cajon__frente">
            <span class="gola gola--h" aria-hidden="true"></span>
            <span class="cajon__nombre">{titulo}</span>
            <span class="cajon__accion"><span class="cajon__accion-texto">Abrir</span>{FLECHA}</span>
          </button></h3>
          <div class="cajon__caja"><div><div class="cajon__interior">{contenido}</div></div></div>
        </div>"""

for f in sorted(CUERPOS.glob("*.html")):
    texto = f.read_text()
    meta, cuerpo = texto.split("\n---\n", 1)
    cuerpo = re.sub(r"^\s*@cajon (.+)$", cajon, cuerpo, flags=re.M)
    m = dict(l.split(": ", 1) for l in meta.strip().splitlines())
    extra_css = "".join(f'\n<link rel="stylesheet" href="{c}">' for c in m.get("css", "").split() if c)
    extra_js = "".join(f'\n<script src="{c}" defer></script>' for c in m.get("js", "").split() if c)
    html = HEAD.format(titulo=m["titulo"], desc=m["desc"], seccion=m.get("seccion", ""), extra_css=extra_css) + cuerpo.strip() + "\n" + FOOT.format(extra_js=extra_js)
    (RAIZ / f.name).write_text(html)
    print("armada", f.name)
