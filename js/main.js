/* Punto de entrada: carga las secciones y las rellena con la fecha de hoy. */

(async function iniciar() {
  const ahora = new Date();
  const hoy = diaDeLaNovena(ahora);

  document.getElementById("hoy").textContent =
    `Hoy es ${DIAS[ahora.getDay()]} ${ahora.getDate()} de ${MESES[ahora.getMonth()]} · Día ${ORDINALES[hoy - 1]} de la novena`;

  nieve();
  iniciarTamano();

  try {
    await cargarSecciones();
  } catch (e) {
    document.querySelector("main").innerHTML =
      `<p class="aviso">No se pudieron cargar las secciones. Si abriste index.html con doble clic, ` +
      `abre la página desde un servidor (por ejemplo GitHub Pages o <code>python -m http.server</code>).</p>`;
    return;
  }

  rellenarOracion("todos-los-dias");
  rellenarConsideracion(hoy);
  rellenarOracion("maria");
  rellenarOracion("san-jose");
  rellenarGozos();
  rellenarVillancicos();
  rellenarOracion("nino-jesus");
})();
