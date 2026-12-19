/* Pasa la píldora roja de cada página (p. ej. "Para todos los días") a la cabecera verde.
   La etiqueta original queda oculta en el contenido y la de la cabecera se actualiza en cada página. */
(function () {
  const barra = document.querySelector(".barra");
  const pagina = document.getElementById("pagina");
  if (!barra || !pagina) return;

  const pildora = document.createElement("span");
  pildora.className = "etiqueta";
  pildora.id = "etiqueta-barra";
  pildora.style.cssText = "display:none;margin:0;font-size:.85rem";
  barra.insertBefore(pildora, document.getElementById("pantalla-completa") || barra.querySelector(".tam"));

  function mover() {
    const et = pagina.querySelector(".etiqueta");
    if (et) {
      const nueva = et.textContent;
      et.style.display = "none";
      if (pildora.textContent !== nueva || pildora.style.display === "none") {
        pildora.textContent = nueva;
        pildora.style.display = "";
        requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
      }
    } else if (pildora.style.display !== "none") {
      pildora.style.display = "none";
    }
  }
  new MutationObserver(mover).observe(pagina, { childList: true });
  mover();
})();
