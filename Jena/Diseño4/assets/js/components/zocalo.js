/* Zócalo: el pie de página. Va retirado y en sombra, como el zócalo real de un mueble.
   Astro: <Zocalo /> (estático, sin JS en producción) */
(function () {
  M.zocalo = {
    montar() {
      const lugar = M.$("[data-zocalo]");
      if (!lugar) return;
      const c = M.contacto;
      lugar.outerHTML = `
      <footer class="zocalo">
        <div class="pared">
          <div class="zocalo__placa">
            <div class="zocalo__col zocalo__col--marca">
              <p class="zocalo__frase">Carpintería mecánica con taller propio. Fabricamos por pedido, a partir de placa. El sitio no cobra: cada pedido se confirma por WhatsApp o mail.</p>
            </div>
            <div class="zocalo__col">
              <h2 class="zocalo__titulo">Contacto</h2>
              <ul role="list" class="zocalo__lista">
                <li>${M.ico.wa}<a class="enlace" href="${M.wa("Hola, les escribo desde la web de Carpintería Massone.")}" target="_blank" rel="noopener">WhatsApp</a> <span class="dato">${c.whatsappVisible}</span></li>
                <li>${M.ico.mail}<a class="enlace" href="mailto:${c.mail}">Mail</a> <span class="dato">${c.mailVisible}</span></li>
                <li>${M.ico.reloj}<span>Horario</span> <span class="dato">${c.horario}</span></li>
                <li>${M.ico.ig}<span>Instagram</span> <span class="dato">${c.instagram}</span></li>
              </ul>
            </div>
            <div class="zocalo__col">
              <h2 class="zocalo__titulo">Secciones</h2>
              <ul role="list" class="zocalo__lista zocalo__lista--simple">
                ${M.secciones.map((s) => `<li><a class="enlace" href="${s.href}">${s.nombre.replace("­", "")}</a></li>`).join("")}
                <li><a class="enlace" href="cotizacion.html">Pedir cotización</a></li>
                <li><a class="enlace" href="contacto.html">Contacto</a></li>
              </ul>
            </div>
          </div>
          <p class="zocalo__nota">Prototipo, propuesta 4: «El sitio es un mueble». <a class="enlace" href="hoja.html">Hoja de diseño y cobertura</a> · <a class="enlace" href="piezas.html">Banco de piezas</a></p>
        </div>
      </footer>`;
    },
  };
})();
