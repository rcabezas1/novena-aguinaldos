/* Modo TV: letra grande y navegación con el control remoto.
   - Se activa solo según la pantalla (ancho >= 1600 px o televisor conocido); ?tv=1 / ?tv=0 para probar.
   - Sin scroll: el texto va en dos columnas y la letra se ajusta para que todo se vea.
   - Pantalla siempre encendida: evita que el televisor entre en reposo mientras la página está abierta.
   - Flechas ← →: página anterior / siguiente. Enter (sin nada seleccionado): siguiente.
   - Con el índice abierto: las flechas mueven la selección, Enter abre, Atrás/Esc cierra. */

/* Evita el reposo de la pantalla con la API Wake Lock.
   No se usa un video oculto en bucle: en televisores Samsung el reproductor se queda con las teclas
   del control remoto y dejan de llegar a la pagina. */
function mantenerPantallaEncendida() {
  let candado = null;

  async function pedirCandado() {
    if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    try {
      candado = await navigator.wakeLock.request("screen");
      candado.addEventListener("release", () => { candado = null; });
    } catch (e) { candado = null; }
  }

  pedirCandado();
  ["keydown", "pointerdown", "click"].forEach(ev => window.addEventListener(ev, () => {
    if (!candado) pedirCandado();
  }, true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") pedirCandado();
  });
  setInterval(() => { if (document.visibilityState === "visible" && !candado) pedirCandado(); }, 15000);
}

/* Verdadero si, en modo TV, el contenido ya no cabe sin scroll (lo usan los botones A+ / A-). */
function desbordaTV() {
  if (!document.documentElement.classList.contains("tv")) return false;
  const main = document.querySelector("main");
  return main.scrollHeight > main.clientHeight + 1;
}

function iniciarTV() {
  mantenerPantallaEncendida();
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

    /* En modo TV no hay scroll: se busca la letra mas grande con la que todo el contenido cabe. */
  function ajustar() {
    html.style.removeProperty("--tvm");
    if (!html.classList.contains("tv")) return;
    const main = document.querySelector("main");
    const cabe = px => {
      html.style.setProperty("--tvm", px + "px");
      return main.scrollHeight <= main.clientHeight + 1 && main.scrollWidth <= main.clientWidth + 1;
    };
    let min = 14, max = Math.max(min, Math.floor(window.innerWidth * 0.035));
    while (min < max) {
      const medio = Math.ceil((min + max) / 2);
      if (cabe(medio)) min = medio; else max = medio - 1;
    }
    html.style.setProperty("--tvm", min + "px");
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

    /* Arriba/abajo recorren los botones y enlaces visibles de la pantalla; izquierda/derecha siguen pasando de pagina. */
    if ((k === "ArrowDown" || k === "ArrowUp") && html.classList.contains("tv")) {
      const lista = Array.from(document.querySelectorAll("#abrir-indice, #pagina a[href], #pagina button, #anterior, #siguiente"))
        .filter(el => !el.disabled && el.offsetParent !== null);
      if (lista.length) {
        const i = lista.indexOf(document.activeElement);
        const j = k === "ArrowDown" ? (i < 0 ? 0 : (i + 1) % lista.length) : (i < 0 ? lista.length - 1 : (i - 1 + lista.length) % lista.length);
        lista[j].focus({ preventScroll: true });
      }
      return parar();
    }

    const actual = indiceDesdeDireccion();
    if (k === "MediaTrackNext" || k === "ChannelUp") { ir(actual + 1); return parar(); }
    if (k === "MediaTrackPrevious" || k === "ChannelDown") { ir(actual - 1); return parar(); }
    if (k === "Enter" && document.activeElement === document.body) { ir(actual + 1); return parar(); }
  }, true);
}
