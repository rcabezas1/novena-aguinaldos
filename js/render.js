/* Rellena el HTML de una página (secciones/*.html) con los textos de js/datos/. */

function esc(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function parrafos(lista) {
  return lista.map(p => `<p>${esc(p)}</p>`).join("");
}

function rellenarOracion(pagina, cont) {
  const o = ORACIONES[pagina.id];
  cont.querySelector("[data-parrafos]").innerHTML = parrafos(o.parrafos);
  cont.querySelector("[data-rezo]").textContent = o.rezo;
}

function rellenarConsideracion(pagina, cont, hoy) {
  cont.querySelector("[data-dia]").textContent = ORDINALES[hoy - 1];
  cont.querySelector("[data-parrafos]").innerHTML = parrafos(CONSIDERACIONES[hoy - 1]);
}

function rellenarGozo(pagina, cont) {
  cont.querySelector("[data-num]").textContent = pagina.n;
  cont.querySelector("[data-texto]").textContent = ASPIRACIONES[pagina.n - 1];
}

function rellenarVillancicos(pagina, cont) {
  cont.querySelector("[data-lista]").innerHTML =
    VILLANCICOS.map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
  cont.querySelector("[data-vacio]").hidden = VILLANCICOS.length > 0;
}

function rellenarBienvenida(pagina, cont) {
  const ahora = new Date();
  const hoy = diaDeLaNovena(ahora);
  cont.querySelector("#hoy").textContent =
    `Hoy es ${DIAS[ahora.getDay()]} ${ahora.getDate()} de ${MESES[ahora.getMonth()]} · Día ${ORDINALES[hoy - 1]} de la novena`;
  nieve();
  const comenzar = cont.querySelector(".comenzar");
  if (comenzar) comenzar.focus({ preventScroll: true });
}

function rellenarPagina(pagina, cont, hoy) {
  if (pagina.archivo === "bienvenida") rellenarBienvenida(pagina, cont);
  else if (pagina.archivo === "consideracion") rellenarConsideracion(pagina, cont, hoy);
  else if (pagina.archivo === "gozo") rellenarGozo(pagina, cont);
  else if (pagina.archivo === "villancicos") rellenarVillancicos(pagina, cont);
  else rellenarOracion(pagina, cont);
}
