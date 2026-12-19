/* Modo TV: letra grande y navegación con el control remoto.
   - Se activa solo según la pantalla (ancho >= 1600 px o televisor conocido); ?tv=1 / ?tv=0 para probar.
   - Sin scroll: el texto va en dos columnas y la letra se ajusta para que todo se vea.
   - Pantalla siempre encendida: evita que el televisor entre en reposo mientras la página está abierta.
   - Flechas ← →: página anterior / siguiente. Enter (sin nada seleccionado): siguiente.
   - Con el índice abierto: las flechas mueven la selección, Enter abre, Atrás/Esc cierra. */

/* Evita el reposo de la pantalla. Se usa la API Wake Lock y, a la vez, un video
   diminuto, mudo e invisible en bucle (algunos televisores solo lo respetan asi). */
const VIDEO_WEBM = "data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAI/EU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHYTbuMU6uEElTDZ1OsggEeTbuMU6uEHFO7a1OsggIp7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsirXsYMPQkBNgI1MYXZmNjAuMTYuMTAwV0GNTGF2ZjYwLjE2LjEwMESJiECPQAAAAAAAFlSua8GuAQAAAAAAADjXgQFzxYjcli8cvUTqwJyBACK1nIN1bmSIgQCGhVZfVlA4g4EBI+ODhAvrwgDgibCBELqBEJqBAhJUw2f8c3OgY8CAZ8iaRaOHRU5DT0RFUkSHjUxhdmY2MC4xNi4xMDBzc9ZjwItjxYjcli8cvUTqwGfIoUWjh0VOQ09ERVJEh5RMYXZjNjAuMzEuMTAyIGxpYnZweGfIoUWjiERVUkFUSU9ORIeTMDA6MDA6MDEuMDAwMDAwMDAwAB9DtnVAhOeBAKOjgQAAgBACAJ0BKhAAEAAARwiFhYiFhIgCAgAMDWAA/v+rUICjlYEAyACxAQABEBAAGAAYWC/0AAgAAKOVgQGQALEBAAEQEAAYABhYL/QACAAAo5WBAlgAsQEAARAQABgAGFgv9AAIAACjlYEDIACxAQABEBAAGAAYWC/0AAgAABxTu2uRu4+zgQC3iveBAfGCAZ/wgQM=";
const VIDEO_MP4 = "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAANzbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAA+gAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAp10cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPoAAAQAAABAAAAAAIVbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAoAAAAKABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABwG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAYBzdGJsAAAAvHN0c2QAAAAAAAAAAQAAAKxhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAAMmF2Y0MBZAAK/+EAF2dkAAqs2V7ARAAAAwAEAAADACg8SJZYAQAEaO+8sP34+AAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQAAAAAAAAYCAAAGAgAAAAYc3R0cwAAAAAAAAABAAAABQAACAAAAAAUc3RzcwAAAAAAAAABAAAAAQAAADhjdHRzAAAAAAAAAAUAAAABAAAQAAAAAAEAACgAAAAAAQAAEAAAAAABAAAAAAAAAAEAAAgAAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAFAAAAAQAAAChzdHN6AAAAAAAAAAAAAAAFAAAC0QAAAAwAAAAMAAAADAAAAAwAAAAUc3RjbwAAAAAAAAABAAADowAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjAuMTYuMTAwAAAACGZyZWUAAAMJbWRhdAAAArcGBf//s9xF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjQgcjMxMDggMzFlMTlmOSAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjMgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0xIHJlZj0xIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDM6MHgzIG1lPWhleCBzdWJtZT0yIHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTAgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0wIDh4OGRjdD0xIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PTAgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBzdGl0Y2hhYmxlPTEgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTMgYl9weXJhbWlkPTIgYl9hZGFwdD0xIGJfYmlhcz0wIGRpcmVjdD0xIHdlaWdodGI9MSBvcGVuX2dvcD0wIHdlaWdodHA9MSBrZXlpbnQ9MjUwIGtleWludF9taW49NSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTEwIHJjPWNyZiBtYnRyZWU9MSBjcmY9MjMuMCBxY29tcD0wLjYwIHFwbWluPTAgcXBtYXg9NjkgcXBzdGVwPTQgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAABJliIQAFf/k/wXg/vQ7X3ez/4EAAAAIQZokGIJf/uAAAAAIQZ5CQgn/q4EAAAAIAZ5hRBL/s4AAAAAIAZ5jRBL/s4E=";

function mantenerPantallaEncendida() {
  let candado = null;
  let video = null;

  /* 1) API Wake Lock (navegadores modernos). */
  async function pedirCandado() {
    if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    try {
      candado = await navigator.wakeLock.request("screen");
      candado.addEventListener("release", () => { candado = null; });
    } catch (e) { candado = null; }
  }

  /* 2) Video diminuto en bucle: muchos televisores no apagan la pantalla mientras reproducen video.
     Se usa siempre, junto con el Wake Lock, y se reanuda si el televisor lo pausa. */
  function crearVideo() {
    video = document.createElement("video");
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    ["muted", "playsinline", "autoplay", "loop"].forEach(a => video.setAttribute(a, ""));
    video.setAttribute("aria-hidden", "true");
    video.tabIndex = -1;
    video.style.cssText = "position:fixed;right:0;bottom:0;width:8px;height:8px;opacity:.03;pointer-events:none;z-index:-1";
    [["video/webm", VIDEO_WEBM], ["video/mp4", VIDEO_MP4]].forEach(([tipo, src]) => {
      const s = document.createElement("source");
      s.type = tipo; s.src = src;
      video.appendChild(s);
    });
    video.addEventListener("pause", () => { if (document.visibilityState === "visible") reproducir(); });
    document.body.appendChild(video);
  }

  function reproducir() {
    if (!video) crearVideo();
    if (!video.paused) return;
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  }

  function activar() {
    pedirCandado();
    reproducir();
  }

  activar();
  /* Si el navegador exige una interaccion antes de reproducir, cualquier tecla o toque lo activa. */
  ["keydown", "pointerdown", "click"].forEach(ev => window.addEventListener(ev, () => {
    if (!candado) pedirCandado();
    reproducir();
  }, true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") activar();
  });
  /* Revision periodica por si el televisor detiene el video o libera el candado. */
  setInterval(() => { if (document.visibilityState === "visible") { if (!candado) pedirCandado(); reproducir(); } }, 15000);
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
/* Modo TV: letra grande y navegación con el control remoto.
   - Se activa solo según la pantalla (ancho >= 1600 px o televisor conocido); ?tv=1 / ?tv=0 para probar.
   - Sin scroll: el texto va en dos columnas y la letra se ajusta para que todo se vea.
   - Pantalla siempre encendida: evita que el televisor entre en reposo mientras la página está abierta.
   - Flechas ← →: página anterior / siguiente. Enter (sin nada seleccionado): siguiente.
   - Con el índice abierto: las flechas mueven la selección, Enter abre, Atrás/Esc cierra. */

/* Evita el reposo de la pantalla. Se usa la API Wake Lock y, a la vez, un video
   diminuto, mudo e invisible en bucle (algunos televisores solo lo respetan asi). */
const VIDEO_WEBM = "data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAI/EU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHYTbuMU6uEElTDZ1OsggEeTbuMU6uEHFO7a1OsggIp7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsirXsYMPQkBNgI1MYXZmNjAuMTYuMTAwV0GNTGF2ZjYwLjE2LjEwMESJiECPQAAAAAAAFlSua8GuAQAAAAAAADjXgQFzxYjcli8cvUTqwJyBACK1nIN1bmSIgQCGhVZfVlA4g4EBI+ODhAvrwgDgibCBELqBEJqBAhJUw2f8c3OgY8CAZ8iaRaOHRU5DT0RFUkSHjUxhdmY2MC4xNi4xMDBzc9ZjwItjxYjcli8cvUTqwGfIoUWjh0VOQ09ERVJEh5RMYXZjNjAuMzEuMTAyIGxpYnZweGfIoUWjiERVUkFUSU9ORIeTMDA6MDA6MDEuMDAwMDAwMDAwAB9DtnVAhOeBAKOjgQAAgBACAJ0BKhAAEAAARwiFhYiFhIgCAgAMDWAA/v+rUICjlYEAyACxAQABEBAAGAAYWC/0AAgAAKOVgQGQALEBAAEQEAAYABhYL/QACAAAo5WBAlgAsQEAARAQABgAGFgv9AAIAACjlYEDIACxAQABEBAAGAAYWC/0AAgAABxTu2uRu4+zgQC3iveBAfGCAZ/wgQM=";
const VIDEO_MP4 = "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAANzbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAA+gAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAp10cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPoAAAQAAABAAAAAAIVbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAoAAAAKABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABwG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAYBzdGJsAAAAvHN0c2QAAAAAAAAAAQAAAKxhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAAMmF2Y0MBZAAK/+EAF2dkAAqs2V7ARAAAAwAEAAADACg8SJZYAQAEaO+8sP34+AAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQAAAAAAAAYCAAAGAgAAAAYc3R0cwAAAAAAAAABAAAABQAACAAAAAAUc3RzcwAAAAAAAAABAAAAAQAAADhjdHRzAAAAAAAAAAUAAAABAAAQAAAAAAEAACgAAAAAAQAAEAAAAAABAAAAAAAAAAEAAAgAAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAFAAAAAQAAAChzdHN6AAAAAAAAAAAAAAAFAAAC0QAAAAwAAAAMAAAADAAAAAwAAAAUc3RjbwAAAAAAAAABAAADowAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjAuMTYuMTAwAAAACGZyZWUAAAMJbWRhdAAAArcGBf//s9xF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjQgcjMxMDggMzFlMTlmOSAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjMgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0xIHJlZj0xIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDM6MHgzIG1lPWhleCBzdWJtZT0yIHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTAgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0wIDh4OGRjdD0xIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PTAgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBzdGl0Y2hhYmxlPTEgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTMgYl9weXJhbWlkPTIgYl9hZGFwdD0xIGJfYmlhcz0wIGRpcmVjdD0xIHdlaWdodGI9MSBvcGVuX2dvcD0wIHdlaWdodHA9MSBrZXlpbnQ9MjUwIGtleWludF9taW49NSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTEwIHJjPWNyZiBtYnRyZWU9MSBjcmY9MjMuMCBxY29tcD0wLjYwIHFwbWluPTAgcXBtYXg9NjkgcXBzdGVwPTQgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAABJliIQAFf/k/wXg/vQ7X3ez/4EAAAAIQZokGIJf/uAAAAAIQZ5CQgn/q4EAAAAIAZ5hRBL/s4AAAAAIAZ5jRBL/s4E=";

function mantenerPantallaEncendida() {
  let candado = null;
  let video = null;

  /* 1) API Wake Lock (navegadores modernos). */
  async function pedirCandado() {
    if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    try {
      candado = await navigator.wakeLock.request("screen");
      candado.addEventListener("release", () => { candado = null; });
    } catch (e) { candado = null; }
  }

  /* 2) Video diminuto en bucle: muchos televisores no apagan la pantalla mientras reproducen video.
     Se usa siempre, junto con el Wake Lock, y se reanuda si el televisor lo pausa. */
  function crearVideo() {
    video = document.createElement("video");
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    ["muted", "playsinline", "autoplay", "loop"].forEach(a => video.setAttribute(a, ""));
    video.setAttribute("aria-hidden", "true");
    video.tabIndex = -1;
    video.style.cssText = "position:fixed;right:0;bottom:0;width:8px;height:8px;opacity:.03;pointer-events:none;z-index:-1";
    [["video/webm", VIDEO_WEBM], ["video/mp4", VIDEO_MP4]].forEach(([tipo, src]) => {
      const s = document.createElement("source");
      s.type = tipo; s.src = src;
      video.appendChild(s);
    });
    video.addEventListener("pause", () => { if (document.visibilityState === "visible") reproducir(); });
    document.body.appendChild(video);
  }

  function reproducir() {
    if (!video) crearVideo();
    if (!video.paused) return;
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  }

  function activar() {
    pedirCandado();
    reproducir();
  }

  activar();
  /* Si el navegador exige una interaccion antes de reproducir, cualquier tecla o toque lo activa. */
  ["keydown", "pointerdown", "click"].forEach(ev => window.addEventListener(ev, () => {
    if (!candado) pedirCandado();
    reproducir();
  }, true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") activar();
  });
  /* Revision periodica por si el televisor detiene el video o libera el candado. */
  setInterval(() => { if (document.visibilityState === "visible") { if (!candado) pedirCandado(); reproducir(); } }, 15000);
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

    const actual = indiceDesdeDireccion();
    if (k === "MediaTrackNext" || k === "ChannelUp") { ir(actual + 1); return parar(); }
    if (k === "MediaTrackPrevious" || k === "ChannelDown") { ir(actual - 1); return parar(); }
    if (k === "Enter" && document.activeElement === document.body) { ir(actual + 1); return parar(); }
  }, true);
}
