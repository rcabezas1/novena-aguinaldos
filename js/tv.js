/* Modo TV: letra grande y navegación con el control remoto.
   - Se activa solo según la pantalla (ancho >= 1600 px o televisor conocido); ?tv=1 / ?tv=0 para probar.
   - Sin scroll: el texto va en dos columnas y la letra se ajusta para que todo se vea.
   - Flechas ← →: página anterior / siguiente. Enter (sin nada seleccionado): siguiente.
   - Con el índice abierto: las flechas mueven la selección, Enter abre, Atrás/Esc cierra. */

function iniciarTV() {
  const html = document.documentElement;
  const indice = document.getElementById("indice");
  const pagina = document.getElementById("pagina");
  const params = new URLSearchParams(location.search);
  const esTelevisor = /Tizen|Web0S|WebOS|SMART-TV|SmartTV|AppleTV|Android TV|BRAVIA|HbbTV|CrKey|Roku|AFT[A-Z]/i.test(navigator.userAgent);

  /* El modo TV depende solo de la pantalla: ancho de 1600 px o más, o un televisor conocido.
     ?tv=1 y ?tv=0 sirven para probar. */
  function debeSerTV() {
    if (params.get("tv") === "1") return true;
    if (params.get("tv") === "0") return false;
    return esTelevisor || window.innerWidth >= 1600;
  }

  /* En modo TV no hay scroll: se reduce la letra hasta que todo el contenido quepa. */
  function ajustar() {
    html.style.removeProperty("--tvfs");
    if (!html.classList.contains("tv")) return;
    const main = document.querySelector("main");
    let px = parseFloat(getComputedStyle(html).fontSize);
    while (main.scrollHeight > main.clientHeight + 1 && px > 14) {
      px -= 1;
      html.style.setProperty("--tvfs", px + "px");
    }
  }

  function aplicar() {
    const tv = debeSerTV();
    if (tv !== html.classList.contains("tv")) html.classList.toggle("tv", tv);
    ajustar();
  }
  aplicar();
  window.addEventListener("resize", aplicar);
  new MutationObserver(ajustar).observe(pagina, { childList: true, subtree: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustar);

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
