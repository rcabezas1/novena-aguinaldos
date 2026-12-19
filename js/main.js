/* Punto de entrada: calcula el día de la novena y arranca la navegación. */

(function iniciar() {
  const ahora = new Date();
  const hoy = diaDeLaNovena(ahora);

  document.getElementById("hoy").textContent =
    `Hoy es ${DIAS[ahora.getDay()]} ${ahora.getDate()} de ${MESES[ahora.getMonth()]} · Día ${ORDINALES[hoy - 1]} de la novena`;

  nieve();
  iniciarTamano();
  iniciarNavegacion(construirPaginas(hoy), hoy);
})();
