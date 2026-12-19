/* Carga el HTML de cada sección (carpeta secciones/) y lo rellena con los datos de js/datos/. */

function esc(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function parrafos(lista) {
  return lista.map(p => `<p>${esc(p)}</p>`).join("");
}

function seccion(id) {
  return document.querySelector(`[data-seccion="${id}"]`);
}

/* Trae secciones/<id>.html para cada <section data-seccion="<id>"> de index.html. */
async function cargarSecciones() {
  const destinos = [...document.querySelectorAll("[data-seccion]")];
  await Promise.all(destinos.map(async destino => {
    const r = await fetch(`secciones/${destino.dataset.seccion}.html`);
    if (!r.ok) throw new Error(`No se pudo cargar secciones/${destino.dataset.seccion}.html`);
    destino.innerHTML = await r.text();
  }));
}

function rellenarOracion(id) {
  const o = ORACIONES[id];
  const sec = seccion(id);
  sec.querySelector("[data-parrafos]").innerHTML = parrafos(o.parrafos);
  sec.querySelector("[data-rezo]").textContent = o.rezo;
}

function rellenarConsideracion(dia) {
  const sec = seccion("consideracion");
  sec.querySelector("[data-dia]").textContent = ORDINALES[dia - 1];
  sec.querySelector("[data-parrafos]").innerHTML = parrafos(CONSIDERACIONES[dia - 1]);
}

function rellenarGozos() {
  const sec = seccion("gozos");
  const molde = sec.querySelector("[data-molde]");
  const lista = sec.querySelector("[data-lista]");
  ASPIRACIONES.forEach((texto, i) => {
    const gozo = molde.content.cloneNode(true);
    gozo.querySelector(".num").textContent = i + 1;
    gozo.querySelector("p").textContent = texto;
    lista.appendChild(gozo);
  });
}

function rellenarVillancicos() {
  const sec = seccion("villancicos");
  sec.querySelector("[data-lista]").innerHTML =
    VILLANCICOS.map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
  sec.querySelector("[data-vacio]").hidden = VILLANCICOS.length > 0;
}
