#!/usr/bin/env python3
"""Arma las páginas de Diseño4 a partir de _fuente/paginas/*.html.

Cada cuerpo empieza con un bloque de datos entre líneas `---`:
    titulo: Massone Obra
    seccion: obra            (marca el enlace actual del menú)
    descripcion: ...
    scripts: ficha           (scripts extra, separados por espacios)
    tope: no                 (opcional: sin menú, p. ej. la página de pausa)

Dentro del cuerpo:
    {{img slug}}    imagen de ejemplo con alt, ancho y alto, carga diferida
    {{img! slug}}   igual pero carga inmediata (lo primero que se ve)

Uso:  python3 _fuente/armar.py
"""
import html, json, pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FUENTE = RAIZ / "_fuente"
FOTOS = json.loads((FUENTE / "fotos.json").read_text(encoding="utf-8"))

NAV = [
    ("obra", "edificios.html", "Massone Obra", "Para constructoras"),
    ("empresarial", "empresarial.html", "Empresarial", "Para empresas"),
    ("modulares", "modulares.html", "Modulares y placares", "Para particulares y mayoristas"),
    ("home", "home.html", "Massone Home", "Para tu casa"),
]


def img(slug, inmediata=False):
    f = FOTOS[slug]
    carga = ' fetchpriority="high"' if inmediata else ' loading="lazy"'
    return (f'<img src="assets/img/ejemplos/{slug}.jpg" alt="{html.escape(f["alt"])}" '
            f'width="{f["w"]}" height="{f["h"]}"{carga} decoding="async">')


def tope():
    links = "".join(f'<li><a href="{h}" data-seccion="{i}">{n}</a></li>' for i, h, n, _ in NAV)
    planos = "".join(
        f'<a class="menu__plano" href="{h}" data-seccion="{i}">{n}<small>{p}</small></a>' for i, h, n, p in NAV)
    return f'''<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="tope">
  <div class="envoltura tope__in">
    <a class="marca" href="index.html"><img src="assets/img/isotipo.png" alt="" width="240" height="154"><span>Carpintería Massone</span></a>
    <nav class="nav" aria-label="Secciones"><ul>{links}</ul></nav>
    <a class="btn btn--grafito btn--chico" href="cotizacion.html">Pedir cotización</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span class="menu-btn__icono" aria-hidden="true"></span><span class="menu-btn__texto">Menú</span></button>
  </div>
</header>
<nav class="menu" id="menu" aria-label="Menú" hidden>
  {planos}
  <div class="menu__pie">
    <a class="btn btn--grafito btn--ancho" href="cotizacion.html">Pedir cotización de obra</a>
    <a href="contacto.html" data-seccion="contacto">Contacto</a>
  </div>
</nav>'''


PIE = '''<footer class="pie">
  <div class="envoltura">
    <div class="pie__modulos" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="pie__grilla">
      <div>
        <p class="pie__marca">Carpintería Massone</p>
        <p>Muebles dibujados a medida y cortados en CNC a partir de placa. Fabricamos por pedido.</p>
      </div>
      <div>
        <h2>Líneas</h2>
        <ul>
          <li><a href="edificios.html">Massone Obra</a></li>
          <li><a href="empresarial.html">Empresarial</a></li>
          <li><a href="modulares.html">Modulares y placares</a></li>
          <li><a href="home.html">Massone Home</a></li>
        </ul>
      </div>
      <div>
        <h2>Contacto</h2>
        <ul>
          <li><a href="#" data-wa><span class="marcador" data-dato="whatsappVisible">[WhatsApp a confirmar]</span></a></li>
          <li><a href="#" data-mail><span class="marcador" data-dato="mailVisible">[mail a confirmar]</span></a></li>
          <li><span class="marcador" data-dato="horario">[horario a confirmar]</span></li>
          <li><a href="cotizacion.html">Pedir cotización</a></li>
          <li><a href="contacto.html">Todos los canales</a></li>
        </ul>
      </div>
    </div>
    <div class="pie__base">
      <span>El sitio no cobra: cada pedido se confirma por WhatsApp o mail.</span>
      <span>Propuesta 4 · fotos de ejemplo · <a href="hoja.html">Hoja de diseño</a></span>
    </div>
  </div>
</footer>'''

HEAD = '''<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{titulo}</title>
<meta name="description" content="{descripcion}">
<meta name="theme-color" content="#F2F1ED">
<link rel="icon" href="assets/img/isotipo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Jost:wght@400;500&display=swap">
<link rel="stylesheet" href="assets/css/sitio.css">
<script>if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.classList.add("mov");</script>
</head>
'''


def armar(src):
    texto = src.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n", texto, re.S)
    meta = dict(l.split(":", 1) for l in m.group(1).splitlines() if ":" in l)
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    cuerpo = texto[m.end():]
    cuerpo = re.sub(r"\{\{img(!?) ([\w-]+)\}\}", lambda x: img(x.group(2), x.group(1) == "!"), cuerpo)
    cuerpo = cuerpo.replace("<!--unidades-->", "".join(f'<span class="unidad" style="--i:{i}"></span>' for i in range(48)))
    titulo = meta["titulo"]
    titulo = titulo if "Massone" in titulo else f"{titulo} · Carpintería Massone"
    scripts = ["datos", "sitio"] + meta.get("scripts", "").split()
    js = "\n".join(f'<script src="assets/js/{s}.js"></script>' for s in scripts)
    con_tope = meta.get("tope", "si") != "no"
    clase = f' class="{meta["clase"]}"' if meta.get("clase") else ""
    pagina = (HEAD.format(titulo=html.escape(titulo), descripcion=html.escape(meta.get("descripcion", "")))
              + f'<body data-seccion="{meta.get("seccion", "")}"{clase}>\n'
              + (tope() + "\n" if con_tope else "")
              + f'<main id="contenido">\n{cuerpo.strip()}\n</main>\n'
              + (PIE + "\n" if con_tope else "")
              + js + "\n</body>\n</html>\n")
    (RAIZ / src.name).write_text(pagina, encoding="utf-8")
    return src.name


if __name__ == "__main__":
    hechas = [armar(p) for p in sorted((FUENTE / "paginas").glob("*.html"))]
    print("Armadas:", ", ".join(hechas))
