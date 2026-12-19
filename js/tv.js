/* Modo TV: letra grande y navegación con el control remoto.
   - Se activa solo en televisores (o con ?tv=1) y se puede cambiar con el botón "Modo TV".
   - Flechas ← →: página anterior / siguiente. Enter (sin nada seleccionado): siguiente.
   - Con el índice abierto: las flechas mueven la selección, Enter abre, Atrás/Esc cierra. */

function iniciarTV() {
  const html = document.documentElement;
  const boton = document.getElementById("tv");
  const indice = document.getElementById("indice");
  const params = new URLSearchParams(location.search);

  let guardado = null;
  try { guardado = localStorage.getItem("tv"); } catch (e) {}
  const esTelevisor = /Tizen|Web0S|WebOS|SMART-TV|SmartTV|AppleTV|Android TV|BRAVIA|HbbTV|CrKey|Roku|AFT[A-Z]/i.test(navigator.userAgent);
  let activo;
  if (params.get("tv") === "1") activo = true;
  else if (params.get("tv") === "0") activo = false;
  else if (guardado !== null) activo = guardado === "1";
  else activo = esTelevisor || window.innerWidth >= 2400;

  function aplicar() {
    html.classList.toggle("tv", activo);
    boton.setAttribute("aria-pressed", String(activo));
    boton.textContent = activo ? "📺 Modo normal" : "📺 Modo TV";
  }
  boton.addEventListener("click", () => {
    activo = !activo;
    try { localStorage.setItem("tv", activo ? "1" : "0"); } catch (e) {}
    aplicar();
  });
  aplicar();

  /* Al abrir el índice, la selección pasa al elemento actual para poder usar el control remoto. */
  document.getElementById("abrir-indice").addEventListener("click", () => {
    if (indice.hidden) return;
    const actual = indice.querySelector("a[aria-current]") || indice.querySelector("a");
    if (actual) actual.focus();
  });

  /* Se registra en la fase de captura para ir antes que las flechas de navegacion.js. */
  window.addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key, c = e.keyCode;
    const atras = k === "Escape" || k === "Backspace" || c === 10009 || c === 461; // Tizen y webOS
    const parar = () => { e.preventDefault(); e.stopPropagation(); };

    if (!indice.hidden) {
      if (atras) {
        abrirIndice(false);
        document.getElementById("abrir-indice").focus();
        return parar();
      }
      const enlaces = Array.from(indice.querySelectorAll("a"));
      const i = enlaces.indexOf(document.activeElement);
      let j = null;
      if (k === "ArrowDown" || k === "ArrowRight") j = i < 0 ? 0 : Math.min(enlaces.length - 1, i + 1);
      if (k === "ArrowUp" || k === "ArrowLeft") j = i < 0 ? 0 : Math.max(0, i - 1);
      if (j !== null) { enlaces[j].focus(); parar(); }
      return;
    }

    const actual = indiceDesdeDireccion();
    if (k === "MediaTrackNext" || k === "ChannelUp") { ir(actual + 1); return parar(); }
    if (k === "MediaTrackPrevious" || k === "ChannelDown") { ir(actual - 1); return parar(); }
    if (k === "Enter" && document.activeElement === document.body) { ir(actual + 1); return parar(); }
  }, true);
}
