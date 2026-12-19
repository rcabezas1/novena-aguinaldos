/* Botón de pantalla completa: se añade a la barra superior. Con el control remoto: seleccionarlo y pulsar OK. */
(function () {
  const barra = document.querySelector(".barra");
  const raiz = document.documentElement;
  const pedir = raiz.requestFullscreen || raiz.webkitRequestFullscreen;
  if (!barra || !pedir) return; // el navegador no la permite (p. ej. iPhone)
  const salir = document.exitFullscreen || document.webkitExitFullscreen;
  const activa = () => !!(document.fullscreenElement || document.webkitFullscreenElement);

  const b = document.createElement("button");
  b.type = "button";
  b.id = "pantalla-completa";
  b.className = "boton";
  if (getComputedStyle(barra).justifyContent !== "space-between") b.style.marginLeft = "auto";

  function pintar() {
    b.textContent = activa() ? "\u2715 Salir de pantalla completa" : "\u26F6 Pantalla completa";
    b.setAttribute("aria-pressed", String(activa()));
  }
  b.addEventListener("click", () => {
    try {
      const p = activa() ? salir.call(document) : pedir.call(raiz);
      if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  });
  document.addEventListener("fullscreenchange", pintar);
  document.addEventListener("webkitfullscreenchange", pintar);

  const indice = document.getElementById("abrir-indice");
  if (indice && indice.parentNode === barra) indice.after(b); else barra.appendChild(b);
  pintar();
})();
