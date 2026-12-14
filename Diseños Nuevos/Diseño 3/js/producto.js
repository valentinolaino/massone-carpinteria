/* Página de producto: producto.html?p=home-rack
   Foto grande con miniaturas, precio que cambia con la medida y la cantidad,
   medida, color y frente a la vista, y «Agregar al carrito». */
(function () {
  'use strict';
  var DATOS = window.MassoneProductos;
  var raiz = document.querySelector('[data-producto-pagina]');
  if (!DATOS || !raiz) return;
  var caja = raiz.querySelector('.envoltura');
  var id = new URLSearchParams(location.search).get('p');
  var p = DATOS.productos[id];
  var FOTOS = 'assets/img/fotos/';

  function pesos(v) { return '$\u00a0' + Math.round(v).toLocaleString('es-AR'); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function imagen(nombre, alt, sizes, clase) {
    return '<img' + (clase ? ' class="' + clase + '"' : '') + ' src="' + FOTOS + nombre + '-1400.jpg" srcset="' +
      FOTOS + nombre + '-720.jpg 720w, ' + FOTOS + nombre + '-1400.jpg 1400w" sizes="' + sizes + '" alt="' + esc(alt) + '">';
  }

  if (!p) {
    caja.innerHTML = '<h1 class="titulo-1">No encontramos ese mueble</h1>' +
      '<p class="bajada">Puede que el enlace esté incompleto. Elegilo desde el catálogo:</p>' +
      '<div class="checkout__vacio-acciones"><a class="boton" href="massone-home.html">Massone Home</a>' +
      '<a class="boton boton--borde" href="modulares.html">Modulares y placares</a></div>';
    return;
  }

  var linea = DATOS.lineas[p.linea];
  document.title = p.nombre + ' · ' + linea.nombre + ' · Carpintería Massone';
  document.body.setAttribute('data-linea', p.linea);
  var medidas = Object.keys(p.medidas);
  var inicial = medidas[Math.min(1, medidas.length - 1)];
  var vano = /^hasta/.test(inicial);

  var miniaturas = p.fotos.map(function (f, i) {
    return '<button type="button" class="galeria__mini" data-foto="' + f + '" aria-pressed="' + (i === 0) + '" aria-label="Ver foto ' + (i + 1) + '">' +
      '<img src="' + FOTOS + f + '-720.jpg" alt="" width="120" height="90"></button>';
  }).join('');
  var chips = medidas.map(function (m) {
    return '<label class="chip chip--grande"><input type="radio" name="medida" value="' + m + '"' + (m === inicial ? ' checked' : '') +
      '><span>' + m + '</span></label>';
  }).join('');
  var colores = DATOS.colores.map(function (c, i) {
    return '<label class="muestra muestra--grande" title="' + c.nombre + '"><input type="radio" name="color" value="' + c.nombre + '"' + (i === 0 ? ' checked' : '') +
      '><span class="muestra__color muestra__color--' + c.id + '"></span><span class="visualmente-oculto">' + c.nombre + '</span></label>';
  }).join('');
  var frentes = p.frentes.length > 1 ? '<fieldset class="elegir__grupo"><legend>Frente</legend><div class="chips">' +
    p.frentes.map(function (f, i) {
      return '<label class="chip chip--grande"><input type="radio" name="frente" value="' + f + '"' + (i === 0 ? ' checked' : '') + '><span>' + f + '</span></label>';
    }).join('') + '</div></fieldset>' : '';
  var entrega = p.linea === 'home'
    ? ['Llega armado, listo para usar', 'Sin instalación', 'Envío a domicilio o retiro en el taller']
    : ['Llega desarmado, listo para armar', 'Colocación opcional: la elegís al finalizar el pedido', 'Envío a domicilio o retiro en el taller'];

  caja.innerHTML =
    '<nav class="ruta" aria-label="Ubicación"><a href="index.html">Inicio</a><span aria-hidden="true">/</span>' +
      '<a href="' + linea.pagina + '">' + linea.nombre + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(p.nombre) + '</span></nav>' +
    '<div class="ficha-prod__grilla">' +
      '<div class="galeria">' +
        '<figure class="foto galeria__grande">' + imagen(p.fotos[0], p.alt + ' (foto de ejemplo)', '(max-width: 900px) 100vw, 55vw', 'galeria__img') +
          '<figcaption class="foto__nota">Foto de ejemplo</figcaption></figure>' +
        '<div class="galeria__minis">' + miniaturas + '</div>' +
      '</div>' +
      '<div class="ficha-prod__info">' +
        '<span class="etiqueta-linea etiqueta-linea--' + p.linea + '">' + linea.nombre + '</span>' +
        '<h1 class="titulo-1 ficha-prod__titulo">' + esc(p.nombre) + '</h1>' +
        '<p class="ficha-prod__resumen">' + esc(p.resumen) + '</p>' +
        '<p class="ficha-prod__precio"><strong data-precio></strong> <span data-por></span></p>' +
        '<form class="elegir elegir--ficha" data-ficha>' +
          '<fieldset class="elegir__grupo"><legend>' + esc(p.etiquetaMedida) + ' (cm)' + '</legend><div class="chips">' + chips + '</div></fieldset>' +
          '<fieldset class="elegir__grupo"><legend>Color: <span data-color-nombre></span></legend><div class="muestras">' + colores + '</div></fieldset>' +
          frentes +
          '<div class="ficha-prod__comprar">' +
            '<div class="cantidad cantidad--grande" role="group" aria-label="Cantidad">' +
              '<button type="button" data-menos aria-label="Uno menos">−</button>' +
              '<span class="cantidad__n" data-cantidad aria-live="polite">1</span>' +
              '<button type="button" data-mas aria-label="Uno más">+</button>' +
            '</div>' +
            '<button class="boton elegir__agregar ficha-prod__agregar" type="submit">' +
              '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 7h12l-1 13H7L6 7zM9 7V6a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' +
              '<span class="boton__texto">Agregar al carrito</span></button>' +
          '</div>' +
        '</form>' +
        '<ul class="lista-ok ficha-prod__entrega">' + entrega.map(function (t) {
          return '<li><svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + t + '</span></li>';
        }).join('') + '</ul>' +
        '<p class="nota-precios">Precio de ejemplo. Sin pagos en la web: confirmás el pedido por WhatsApp o mail.</p>' +
      '</div>' +
    '</div>';

  var form = caja.querySelector('[data-ficha]');
  var cantidad = 1;
  var precio = caja.querySelector('[data-precio]');
  var por = caja.querySelector('[data-por]');
  var nCant = caja.querySelector('[data-cantidad]');
  var menos = caja.querySelector('[data-menos]');

  function actual(nombre) { var i = form.querySelector('input[name="' + nombre + '"]:checked'); return i ? i.value : ''; }
  function pintar() {
    var m = actual('medida');
    precio.textContent = pesos(p.medidas[m] * cantidad);
    por.textContent = (vano ? 'vano ' + m + ' cm' : m + ' cm') + (cantidad > 1 ? ' · ' + cantidad + ' u.' : '');
    caja.querySelector('[data-color-nombre]').textContent = actual('color');
    nCant.textContent = cantidad;
    menos.disabled = cantidad <= 1;
  }
  form.addEventListener('change', pintar);
  menos.addEventListener('click', function () { cantidad = Math.max(1, cantidad - 1); pintar(); });
  caja.querySelector('[data-mas]').addEventListener('click', function () { cantidad = Math.min(99, cantidad + 1); pintar(); });
  pintar();

  var boton = form.querySelector('.elegir__agregar');
  var texto = boton.querySelector('.boton__texto');
  var reloj;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!window.MassoneCarrito) return;
    window.MassoneCarrito.agregar({ p: id, medida: actual('medida'), color: actual('color'), frente: actual('frente'), cantidad: cantidad });
    boton.setAttribute('data-agregado', '');
    texto.textContent = 'Agregado';
    window.clearTimeout(reloj);
    reloj = window.setTimeout(function () { boton.removeAttribute('data-agregado'); texto.textContent = 'Agregar al carrito'; }, 1800);
  });

  /* Galería */
  var grande = caja.querySelector('.galeria__img');
  caja.querySelectorAll('.galeria__mini').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-foto');
      grande.srcset = FOTOS + f + '-720.jpg 720w, ' + FOTOS + f + '-1400.jpg 1400w';
      grande.src = FOTOS + f + '-1400.jpg';
      caja.querySelectorAll('.galeria__mini').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    });
  });
  var cargando = raiz.querySelector('[data-cargando]');
  if (cargando) cargando.remove();
})();
