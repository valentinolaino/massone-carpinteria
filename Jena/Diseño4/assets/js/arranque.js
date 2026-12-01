/* Arranque: arma el encabezado, el zócalo y monta cada pieza de la página. */
M.alCargar(() => {
  M.encabezado.montar();
  M.zocalo.montar();
  M.$$("[data-interruptor-lugar]").forEach((el) => (el.outerHTML = M.interruptor.html()));
  M.paginas.frente();
  M.paginas.falta();
  M.paginas.catalogo();
  M.paginas.escala();
  M.paginas.modulares();
  M.paginas.vias();
  M.paginas.pausa();
  M.formulario.colocar();
  M.ficha.montar();
  M.interruptor.montar();
  M.puerta.montar();
  M.cajon.montar();
  M.paginas.diferidas();
});
