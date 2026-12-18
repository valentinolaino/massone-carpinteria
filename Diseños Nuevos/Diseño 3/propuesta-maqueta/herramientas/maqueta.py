"""Dibuja la maqueta del inicio («la manzana Massone») y la pega en index.html, entre
<!-- maqueta --> y <!-- /maqueta -->. Solo hace falta para cambiar el dibujo: el sitio no lo usa.
Uso, desde la carpeta del diseño: python3 herramientas/maqueta.py

Medidas en unidades de maqueta. x va hacia abajo a la derecha, y hacia abajo a la izquierda, z sube.
De cada caja se ven tres caras: izquierda (y máximo), derecha (x máximo) y techo."""
import os, re

C, Z = .866, .5
L, G = 62, 16                       # lado de cada lote y ancho de la calle
T = 2 * L + G
O = (0, 0)


def P(x, y, z=0):
    return f'{O[0] + (x - y) * C:.1f} {O[1] + (x + y) * Z - z:.1f}'


def pol(c, *q, e=''):
    return f'<path class="{c}"{e} d="M{"L".join(P(*p) for p in q)}z"/>'


def caja(x, y, z, w, d, h, t=''):
    t = ' ' + t if t else ''
    X, Y, H = x + w, y + d, z + h
    return (pol('v-izq' + t, (x, Y, z), (X, Y, z), (X, Y, H), (x, Y, H))
            + pol('v-der' + t, (X, Y, z), (X, y, z), (X, y, H), (X, Y, H))
            + pol('v-techo' + t, (x, y, H), (X, y, H), (X, Y, H), (x, Y, H)))


def cara_i(c, x, Y, z, w, h):       # rectángulo sobre una cara izquierda
    return pol(c, (x, Y, z), (x + w, Y, z), (x + w, Y, z + h), (x, Y, z + h))


def cara_d(c, X, y, z, d, h):       # rectángulo sobre una cara derecha
    return pol(c, (X, y, z), (X, y + d, z), (X, y + d, z + h), (X, y, z + h))


def luz(p, s):                      # se enciende cuando la línea está señalada
    return f'<g class="piso" style="--p:{p}">{s}</g>'


def arbol(x, y, r=4.4, h=7):
    X, Y = map(float, P(x, y).split())
    return (f'<path class="v-tronco" d="M{X:.1f} {Y:.1f}v-{h}"/><circle class="v-copa" cx="{X:.1f}" cy="{Y - h - r * .6:.1f}" r="{r}"/>'
            f'<path class="v-copa-luz" d="M{X:.1f} {Y - h - r * 1.6:.1f}a{r} {r} 0 0 1 0 {2 * r}z"/>')


def torre(x, y, z, w, d, pisos, hp, ni, nd, k):
    s = caja(x, y, z, w, d, pisos * hp + 1.5)
    for f in range(pisos):
        z0, a = z + f * hp + hp * .28, ''
        for lado, n, largo in (('i', ni, w), ('d', nd, d)):
            paso = largo / n
            for c in range(n):
                u = c * paso + paso * .2
                v = (lambda cl: cara_i(cl, x + u, y + d, z0, paso * .6, hp * .5)) if lado == 'i' else \
                    (lambda cl: cara_d(cl, x + w, y + u, z0, paso * .6, hp * .5))
                if (f * 7 + c * 5 + (3 if lado == 'd' else 0) + k) % 5 in (0, 2):
                    s += v('v-luz-' + lado)
                else:
                    s += v('v-vidrio')
                    a += v('v-luz-' + lado)
        s += luz(f, a)
    return s


def texto(x, y, t):                 # apoyado en el piso, a lo largo de x
    a, b = P(x, y).split()
    return f'<text class="v-cota" transform="matrix({C} {Z} -{C} {Z} {a} {b})">{t}</text>'


def muros(h=19):
    s = caja(3, 3, 0, 56, 2, h, 'v-muro') + caja(3, 5, 0, 2, 54, h, 'v-muro')
    return s


def edificios():
    s = arbol(7, 54) + caja(6, 4, 0, 50, 46, 8)
    s += torre(9, 7, 8, 21, 21, 11, 7.6, 3, 3, 1) + caja(15, 13, 93.1, 8, 8, 5)
    s += torre(33, 24, 8, 19, 22, 7, 7.6, 3, 3, 0) + caja(39, 30, 62.7, 7, 7, 4)
    for q in range(5):
        s += cara_i('v-luz-i', 9 + q * 9.4, 50, 1, 6.6, 5)
    return s + arbol(57, 56) + arbol(28, 57, 3.8, 5), (19, 17, 98)


def empresarial():
    s = pol('v-piso-azul', (3, 3, 0), (59, 3, 0), (59, 59, 0), (3, 59, 0)) + muros()
    for i in range(4):
        s += cara_i('v-vidrio', 9 + i * 12, 5, 6, 9, 9)
    for i in range(3):
        s += cara_d('v-vidrio', 5, 27 + i * 10.5, 6, 8, 9)
    # cabina para llamadas
    s += caja(7, 8, 0, 10, 10, 17, 'v-madera') + cara_d('v-izq', 17, 9.5, 1, 7, 14) + cara_i('v-vidrio', 8.5, 18, 1, 7, 14)
    p = 0
    for fy in (18, 34):             # dos filas de puestos
        for fx in (24, 37):
            s += caja(fx + 1, fy + 1, 0, 1, 8, 6) + caja(fx + 11, fy + 1, 0, 1, 8, 6)
            s += caja(fx, fy, 6, 13, 10, 1, 'v-claro')
            s += caja(fx + 3, fy + 2.5, 7, 7.5, .8, 5.4) + cara_i('v-vidrio', fx + 3.6, fy + 3.3, 7.8, 6.3, 4)
            s += luz(p * 2, cara_i('v-luz-i', fx + 3.6, fy + 3.3, 7.8, 6.3, 4))
            s += caja(fx + 4.5, fy + 12, 0, 4, 3.4, 4) + caja(fx + 4.5, fy + 15, 4, 4, .8, 4.5)
            p += 1
    # mostrador de recepción
    s += caja(8, 45, 0, 9, 13, 8.4, 'v-madera') + caja(7, 44, 8.4, 11, 15, 1.1, 'v-claro')
    return s, (8, 51, 9.5)


def modulo():
    s = ''
    # placar: cuatro hojas y un cuerpo abierto
    s += caja(7, 6, 0, 46, 11, 34)
    for i in range(4):
        s += cara_i('v-frente', 8 + i * 8.6, 17, 1.6, 7.8, 31)
        s += luz(4 + i, cara_i('v-luz-i', 8 + i * 8.6, 17, 1.6, 7.8, 31))
        s += cara_i('v-tirador', 8 + i * 8.6 + (6.4 if i % 2 == 0 else .7), 17, 14, .7, 6)
    s += cara_i('v-hueco', 42.6, 17, 1.6, 9.4, 31)
    for z in (9, 16, 23):
        s += cara_i('v-frente', 42.6, 17, z, 9.4, .9)
    # los cuatro anchos estándar: 60, 90, 120 y 180
    x = 5
    for i, (cm, w, n) in enumerate(((60, 6.4, 1), (90, 9.6, 1), (120, 12.8, 2), (180, 19.2, 3))):
        s += caja(x, 32, 0, w, 10, 11) + caja(x - .3, 31.7, 11, w + .6, 10.8, 1.1, 'v-madera')
        a = w / n
        for k in range(n):
            s += cara_i('v-frente', x + k * a + .6, 42, 1.4, a - 1.2, 8.6)
            s += luz(i, cara_i('v-luz-i', x + k * a + .6, 42, 1.4, a - 1.2, 8.6))
            s += cara_i('v-tirador', x + k * a + a / 2 - 1.2, 42, 8.2, 2.4, .7)
        s += f'<path class="v-cota-linea" d="M{P(x, 46)}L{P(x + w, 46)}M{P(x, 44.8)}L{P(x, 47.2)}M{P(x + w, 44.8)}L{P(x + w, 47.2)}"/>'
        s += texto(x + w / 2, 52, cm)
        x += w + 1.6
    return s, (51, 10, 34)


def home():
    s = pol('v-piso-madera', (3, 3, 0), (59, 3, 0), (59, 59, 0), (3, 59, 0)) + muros()
    s += cara_d('v-vidrio', 5, 12, 6, 11, 9)
    # rack con televisor
    s += cara_i('v-izq', 21, 5, 8.6, 18, 9) + luz(3, cara_i('v-luz-i', 21.8, 5, 9.4, 16.4, 7.4))
    s += caja(16, 5.4, 1, 28, 7, 5.4, 'v-madera')
    for i in range(3):
        s += cara_i('v-frente', 17 + i * 9, 12.4, 2, 8, 3.4)
    # vajillero
    s += caja(48, 5.4, 0, 9, 7.6, 22)
    s += cara_i('v-vidrio', 49, 13, 10, 3.2, 10.6) + cara_i('v-vidrio', 52.8, 13, 10, 3.2, 10.6)
    s += luz(5, cara_i('v-luz-i', 49, 13, 10, 3.2, 10.6) + cara_i('v-luz-i', 52.8, 13, 10, 3.2, 10.6))
    s += cara_i('v-frente', 49, 13, 1.4, 7, 7)
    # cajonera contra el otro muro, con su lámpara
    s += caja(5.4, 34, 0, 7.6, 14, 10, 'v-claro')
    for i in range(3):
        s += cara_d('v-cajon', 13, 35, 1 + i * 3, 12, 2.4)
    X, Y = map(float, P(9, 45, 10).split())
    s += f'<path class="v-tronco" d="M{X:.1f} {Y:.1f}v-5"/><path class="v-vidrio" d="M{X - 3.4:.1f} {Y - 4:.1f}h6.8l-1.6-5h-3.6z"/>'
    s += luz(1, f'<path class="v-luz-i" d="M{X - 3.4:.1f} {Y - 4:.1f}h6.8l-1.6-5h-3.6z"/>')
    # alfombra, mesa y sillón
    s += pol('v-alfombra', (19, 19, 0), (50, 19, 0), (50, 46, 0), (19, 46, 0))
    s += caja(28, 24, 1.4, 13, 8, 2.4, 'v-madera')
    s += caja(22, 39, 0, 26, 9, 5) + caja(22, 46, 5, 26, 3, 5.4) + caja(22, 39, 5, 3, 7, 2.6) + caja(45, 39, 5, 3, 7, 2.6)
    return s + arbol(55, 56.5, 3.6, 5), (62, 15, -2)


def camion(atras):
    """Va a lo largo de x. atras=True: se aleja (la cabina queda del otro lado)."""
    ruedas = ''.join(f'<circle class="v-rueda" cx="{P(u, 3.4).split()[0]}" cy="{float(P(u, 3.4).split()[1]) - .6:.1f}" r="1.5"/>' for u in (-4, 4))
    if atras:
        s = caja(-7.4, -3.2, 1, 4, 6.4, 5) + caja(-3, -3.4, 1, 10.4, 6.8, 8, 'v-camion')
    else:
        s = caja(-7, -3.4, 1, 10.4, 6.8, 8, 'v-camion') + caja(3.8, -3.2, 1, 4, 6.4, 5) + cara_d('v-vidrio', 7.8, -2.4, 3.4, 4.8, 2)
    return s + cara_i('v-luz-i', -6.4 if not atras else -2.4, 3.4, 3, 9.2, 1.2) + ruedas


def lote(clave, href, x0, y0, dibujo):
    global O
    s, pin = dibujo
    X, Y = (x0 - y0) * C, (x0 + y0) * Z
    a, b = P(*pin).split()
    base = pol('v-sombra', (1, 1, -4), (L + 1, 1, -4), (L + 1, L + 1, -4), (1, L + 1, -4)) if 0 else ''
    return (f'<a class="lote" href="{href}" data-linea="{clave}" tabindex="-1" transform="translate({X:.1f} {Y:.1f})">'
            f'<g class="lote__entra"><g class="lote__alza">{base}{caja(0, 0, -5, L, L, 5, "v-lote")}{s}'
            f'<circle class="lote__pin" cx="{a}" cy="{b}" r="1.2"/></g></g></a>')


def maqueta():
    c = L + G / 2
    s = caja(-6, -6, -10, T + 12, T + 12, 5, 'v-mesa')
    s += f'<path class="v-calle" d="M{P(-4, c, -5)}L{P(T + 4, c, -5)}M{P(c, -4, -5)}L{P(c, T + 4, -5)}"/>'
    s = f'<g class="manzana__mesa">{s}</g>'
    q = L + G
    s += lote('edificios', 'edificios.html', 0, 0, edificios())
    s += lote('empresarial', 'empresarial.html', 0, q, empresarial())
    s += lote('modulo', 'massone-modulo.html', q, 0, modulo())
    # el camión, estacionado adelante: así se ve también sin JavaScript
    d = c + L * .86
    s += (f'<g class="camion" data-camion transform="translate({(c - d) * C:.1f} {(c + d) * Z + 5:.1f})"><g data-camion-lado transform="scale(-1 1)">'
          f'<g data-camion-va>{camion(False)}</g><g data-camion-vuelve style="display:none">{camion(True)}</g></g></g>')
    s += lote('home', 'massone-home.html', q, q, home())
    x0, y0 = -(T + 8) * C, -82
    w, h = 2 * (T + 8) * C, T + 6 + 10 + 82 + 2
    return (f'<svg class="manzana__dibujo" viewBox="{x0:.0f} {y0} {w:.0f} {h}" aria-hidden="true" focusable="false" '
            f'data-lote="{L}" data-calle="{G}">{s}</svg>')


if __name__ == '__main__':
    ruta = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
    t = open(ruta, encoding='utf8').read()
    t, n = re.subn(r'(<!-- maqueta -->).*?(<!-- /maqueta -->)', lambda m: m[1] + maqueta() + m[2], t, flags=re.S)
    assert n == 1, 'No encontré <!-- maqueta --> en index.html'
    open(ruta, 'w', encoding='utf8').write(t)
    print('Maqueta actualizada')
