/* Botón de pantalla completa: va al lado de "Comenzar" en la portada y, en las demás páginas, en la barra superior.
   Con el control remoto: seleccionarlo y pulsar OK. */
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
    b.textContent = activa() ? "Salir de pantalla completa" : "Pantalla completa";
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

  /* Lo coloca junto a "Comenzar" si la portada está en pantalla; si no, en la barra. */
  function ubicar() {
    const c = document.querySelector(".portada .comenzar");
    if (c) {
      let w = c.parentNode.classList.contains("acciones") ? c.parentNode : null;
      if (!w) {
        w = document.createElement("div");
        w.className = "acciones";
        c.parentNode.insertBefore(w, c);
        w.appendChild(c);
      }
      if (b.parentNode !== w) { b.style.marginLeft = ""; w.appendChild(b); }
    } else if (b.parentNode !== barra) {
      if (getComputedStyle(barra).justifyContent !== "space-between") b.style.marginLeft = "auto";
      const indice = document.getElementById("abrir-indice");
      if (indice && indice.parentNode === barra) indice.after(b); else barra.appendChild(b);
    }
  }
  new MutationObserver(ubicar).observe(document.body, { childList: true, subtree: true });
  pintar();
  ubicar();
})();
