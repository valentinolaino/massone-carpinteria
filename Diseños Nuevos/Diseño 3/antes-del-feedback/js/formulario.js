/* Formularios de cotización (Edificios, Empresarial, Personalizada):
   validación con mensajes propios, contador de caracteres, lista de planos adjuntos,
   estados reales (error → enviando → enviado) y armado de WhatsApp / mail con el pedido completo.
   El envío se simula: no hay servidor. */
(function () {
  'use strict';

  var MENSAJES = {
    requerido: 'Completá este dato.',
    mail: 'Revisá el mail: tiene que ser del tipo nombre@empresa.com.',
    whatsapp: 'Escribí un número con código de área, por ejemplo 11 2345 6789.',
    grupo: 'Elegí al menos una opción.',
    radio: 'Elegí una opción.',
    plano: 'Adjuntá al menos un plano en PDF. Es obligatorio para cotizar.',
    pdf: 'Solo se aceptan planos en PDF. Revisá: ',
    largo: 'Superaste el límite de caracteres.'
  };

  function soloDigitos(v) { return (v || '').replace(/\D/g, ''); }
  function tamano(bytes) {
    if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';
  }

  function campoDe(el) { return el.closest('.campo'); }

  function marcarError(campo, mensaje) {
    campo.setAttribute('data-error', '');
    var caja = campo.querySelector('.campo__error');
    if (caja) caja.textContent = mensaje;
    campo.querySelectorAll('input, textarea, select').forEach(function (i) { i.setAttribute('aria-invalid', 'true'); });
  }

  function limpiarError(campo) {
    campo.removeAttribute('data-error');
    var caja = campo.querySelector('.campo__error');
    if (caja) caja.textContent = '';
    campo.querySelectorAll('[aria-invalid]').forEach(function (i) { i.removeAttribute('aria-invalid'); });
  }

  /* Devuelve el mensaje de error de un campo, o '' si está bien */
  function validarCampo(campo) {
    var grupo = campo.querySelectorAll('input[type="checkbox"], input[type="radio"]');
    if (grupo.length && campo.hasAttribute('data-requerido')) {
      var alguno = Array.prototype.some.call(grupo, function (i) { return i.checked; });
      if (!alguno) return grupo[0].type === 'radio' ? MENSAJES.radio : MENSAJES.grupo;
      return '';
    }
    var archivo = campo.querySelector('input[type="file"]');
    if (archivo) {
      var lista = Array.prototype.slice.call(archivo.files || []);
      if (archivo.required && !lista.length) return MENSAJES.plano;
      var noPdf = lista.filter(function (f) { return !/\.pdf$/i.test(f.name) && f.type !== 'application/pdf'; });
      if (noPdf.length) return MENSAJES.pdf + noPdf.map(function (f) { return f.name; }).join(', ') + '.';
      return '';
    }
    var el = campo.querySelector('input, textarea, select');
    if (!el) return '';
    var valor = el.value.trim();
    if (el.required && !valor) return el.getAttribute('data-msg') || MENSAJES.requerido;
    if (!valor) return '';
    if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return MENSAJES.mail;
    if (el.type === 'tel' && soloDigitos(valor).length < 8) return MENSAJES.whatsapp;
    if (el.maxLength > 0 && valor.length > el.maxLength) return MENSAJES.largo;
    return '';
  }

  /* Texto del pedido: una línea por dato, con el rótulo de cada campo */
  function armarTexto(form) {
    var lineas = [];
    form.querySelectorAll('[data-rotulo]').forEach(function (campo) {
      if (campo.closest('[hidden]')) return;
      var rotulo = campo.getAttribute('data-rotulo');
      var valor = '';
      var archivo = campo.querySelector('input[type="file"]');
      var marcados = campo.querySelectorAll('input:checked');
      if (archivo) {
        valor = Array.prototype.map.call(archivo.files || [], function (f) { return f.name; }).join(', ');
        if (valor) valor += ' (los adjunto en este chat o mail)';
      } else if (campo.querySelector('input[type="checkbox"], input[type="radio"]')) {
        valor = Array.prototype.map.call(marcados, function (i) { return i.value; }).join(', ');
      } else {
        var el = campo.querySelector('input, textarea, select');
        valor = el ? el.value.trim() : '';
      }
      if (valor) lineas.push(rotulo + ': ' + valor);
    });
    return lineas.join('\n');
  }

  function iniciar(form) {
    var intentado = false;
    var resumen = form.querySelector('.resumen-errores');
    var enviado = document.getElementById(form.getAttribute('data-enviado'));
    var boton = form.querySelector('button[type="submit"]');
    var textoBoton = boton.querySelector('.boton__texto');
    var linea = form.getAttribute('data-linea') || 'Cotización';

    /* Contador de caracteres */
    form.querySelectorAll('textarea[maxlength]').forEach(function (ta) {
      var contador = document.getElementById(ta.getAttribute('aria-describedby').split(' ').filter(function (id) {
        return id.indexOf('contador') === 0;
      })[0]);
      if (!contador) return;
      function actualizar() {
        var max = ta.maxLength;
        contador.textContent = ta.value.length + ' / ' + max + ' caracteres';
        if (ta.value.length >= max) contador.setAttribute('data-limite', '');
        else contador.removeAttribute('data-limite');
      }
      ta.addEventListener('input', actualizar);
      actualizar();
    });

    /* Planos adjuntos: lista con nombre y peso, y arrastrar y soltar */
    form.querySelectorAll('.adjuntar').forEach(function (zona) {
      var input = zona.querySelector('input[type="file"]');
      var lista = document.getElementById(input.getAttribute('data-lista'));
      function pintar() {
        if (!lista) return;
        lista.innerHTML = '';
        Array.prototype.forEach.call(input.files || [], function (f) {
          var li = document.createElement('li');
          var n = document.createElement('span');
          n.className = 'archivos__nombre';
          n.textContent = f.name;
          var t = document.createElement('span');
          t.textContent = tamano(f.size);
          li.appendChild(n);
          li.appendChild(t);
          lista.appendChild(li);
        });
      }
      input.addEventListener('change', function () {
        pintar();
        if (intentado) revisar(campoDe(input));
      });
      ['dragenter', 'dragover'].forEach(function (ev) {
        zona.addEventListener(ev, function () { zona.setAttribute('data-arrastre', ''); });
      });
      ['dragleave', 'drop'].forEach(function (ev) {
        zona.addEventListener(ev, function () { zona.removeAttribute('data-arrastre'); });
      });
    });

    function revisar(campo) {
      var msg = validarCampo(campo);
      if (msg) marcarError(campo, msg); else limpiarError(campo);
      return !msg;
    }

    /* Validación en vivo después del primer intento */
    form.addEventListener('input', function (e) {
      if (!intentado) return;
      var campo = campoDe(e.target);
      if (campo) revisar(campo);
    });
    form.addEventListener('change', function (e) {
      if (!intentado) return;
      var campo = campoDe(e.target);
      if (campo) revisar(campo);
    });

    /* Precarga desde la URL: ?obra=grande o ?tipo=lockers */
    var params = new URLSearchParams(location.search);
    params.forEach(function (valor, clave) {
      form.querySelectorAll('input[name="' + clave + '"]').forEach(function (i) {
        if ((i.type === 'radio' || i.type === 'checkbox') && i.getAttribute('data-clave') === valor) i.checked = true;
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.getAttribute('data-estado') === 'enviando') return;
      intentado = true;
      var malos = [];
      form.querySelectorAll('.campo').forEach(function (campo) {
        if (campo.closest('[hidden]')) { limpiarError(campo); return; }
        if (!revisar(campo)) malos.push(campo);
      });
      if (malos.length) {
        form.setAttribute('data-estado', 'error');
        resumen.textContent = malos.length === 1
          ? 'Falta corregir 1 dato. Lo marcamos en rojo.'
          : 'Faltan corregir ' + malos.length + ' datos. Los marcamos en rojo.';
        var primero = malos[0].querySelector('input, textarea, select');
        if (primero) primero.focus();
        return;
      }
      resumen.textContent = '';
      form.setAttribute('data-estado', 'enviando');
      textoBoton.textContent = 'Enviando…';
      boton.setAttribute('aria-disabled', 'true');

      var carrito = form.hasAttribute('data-carrito') && window.MassoneCarrito;
      var texto = carrito
        ? 'Hola Massone, quiero hacer este pedido.\n\n' + window.MassoneCarrito.texto() + '\n\nMis datos:\n' + armarTexto(form) +
          '\n\nEnviado desde la web. No se pagó nada: espero la confirmación.'
        : 'Hola Massone, quiero pedir una cotización (' + linea + ').\n\n' + armarTexto(form) +
          '\n\nEnviado desde la web. No se pagó nada: espero la cotización.';

      /* Envío simulado */
      window.setTimeout(function () {
        form.setAttribute('data-estado', 'enviado');
        form.hidden = true;
        if (enviado) {
          var wa = enviado.querySelector('[data-enviado-wa]');
          var mail = enviado.querySelector('[data-enviado-mail]');
          var detalle = enviado.querySelector('.enviado__detalle');
          if (wa) wa.href = window.MassoneContacto.whatsapp(texto);
          if (mail) mail.href = window.MassoneContacto.mail('Pedido de cotización · ' + linea, texto);
          if (detalle) detalle.textContent = texto;
          enviado.hidden = false;
          enviado.focus();
        }
        if (carrito) {
          form.dispatchEvent(new CustomEvent('pedido-enviado', { detail: { texto: texto } }));
          window.MassoneCarrito.vaciar();
        }
      }, 1200);
    });

    /* «Hacer otro pedido» vuelve al formulario vacío */
    if (enviado) {
      var otro = enviado.querySelector('[data-otro-pedido]');
      if (otro) otro.addEventListener('click', function () {
        form.reset();
        form.querySelectorAll('.archivos').forEach(function (l) { l.innerHTML = ''; });
        form.querySelectorAll('textarea[maxlength]').forEach(function (ta) { ta.dispatchEvent(new Event('input')); });
        form.removeAttribute('data-estado');
        textoBoton.textContent = textoBoton.getAttribute('data-original');
        boton.removeAttribute('aria-disabled');
        intentado = false;
        enviado.hidden = true;
        form.hidden = false;
        form.querySelector('input').focus();
      });
    }
    textoBoton.setAttribute('data-original', textoBoton.textContent);
  }

  document.querySelectorAll('form[data-cotizacion]').forEach(iniciar);
})();
