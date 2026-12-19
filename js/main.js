/* Punto de entrada: calcula el día de la novena y arranca la navegación. */

(function iniciar() {
  const hoy = diaDeLaNovena(new Date());
  iniciarTamano();
  iniciarNavegacion(construirPaginas(hoy), hoy);
  iniciarTV();
})();
