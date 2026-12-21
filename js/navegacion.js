/* Navegación entre páginas: botones Anterior/Siguiente, índice, flechas del teclado
   y dirección (#/maria) para poder compartir o volver atrás con el navegador. */

/* Subir este número al cambiar archivos, para que los navegadores no usen copias viejas. */
const VERSION = "11";
const htmlEnCache = {};
let PAGINAS = [];
let HOY = 1;
let ultimaSolicitud = 0;

async function traerHtml(archivo) {
  if (!htmlEnCache[archivo]) {
    const r = await fetch(`secciones/${archivo}.html?v=${VERSION}`);
    if (!r.ok) throw new Error(`No se pudo cargar secciones/${archivo}.html`);
    htmlEnCache[archivo] = await r.text();
  }
  return htmlEnCache[archivo];
}

function indiceDesdeDireccion() {
  const id = location.hash.replace(/^#\/?/, "");
  const i = PAGINAS.findIndex(p => p.id === id);
  return i >= 0 ? i : 0;
}

function ir(i) {
  if (i < 0 || i >= PAGINAS.length) return;
  location.hash = `#/${PAGINAS[i].id}`;
}

function abrirIndice(abrir) {
  document.getElementById("indice").hidden = !abrir;
  document.getElementById("abrir-indice").setAttribute("aria-expanded", String(abrir));
}

function pintarIndice() {
  const lista = document.getElementById("lista-indice");
  lista.innerHTML = "";
  let grupoActual = null;
  PAGINAS.forEach(p => {
    const enlace = document.createElement("a");
    enlace.href = `#/${p.id}`;
    enlace.dataset.id = p.id;
    if (p.grupo) {
      if (!grupoActual) {
        const li = document.createElement("li");
        li.innerHTML = `<span class="grupo-titulo">${esc(p.grupo)}</span><div class="grupo-enlaces"></div>`;
        lista.appendChild(li);
        grupoActual = li.querySelector(".grupo-enlaces");
      }
      enlace.textContent = p.n;
      enlace.setAttribute("aria-label", p.titulo);
      grupoActual.appendChild(enlace);
    } else {
      grupoActual = null;
      enlace.textContent = p.titulo;
      const li = document.createElement("li");
      li.appendChild(enlace);
      lista.appendChild(li);
    }
  });
}

async function mostrar(i) {
  const solicitud = ++ultimaSolicitud;
  const pagina = PAGINAS[i];
  const cont = document.getElementById("pagina");
  let html;
  try {
    html = await traerHtml(pagina.archivo);
  } catch (e) {
    cont.innerHTML =
      `<p class="aviso">No se pudo cargar la página. Si abriste index.html con doble clic, ` +
      `ábrela desde un servidor (por ejemplo GitHub Pages o <code>python -m http.server</code>).</p>`;
    return;
  }
  if (solicitud !== ultimaSolicitud) return; // el usuario ya pasó a otra página
  cont.innerHTML = html;
  rellenarPagina(pagina, cont, HOY);

  const anterior = PAGINAS[i - 1], siguiente = PAGINAS[i + 1];
  document.getElementById("progreso").textContent = `${i + 1} de ${PAGINAS.length}`;
  const bAnt = document.getElementById("anterior"), bSig = document.getElementById("siguiente");
  bAnt.disabled = !anterior;
  bSig.disabled = !siguiente;
  bAnt.querySelector(".destino").textContent = anterior ? anterior.titulo : "";
  bSig.querySelector(".destino").textContent = siguiente ? siguiente.titulo : "";

  document.querySelectorAll("#lista-indice a").forEach(a => {
    if (a.dataset.id === pagina.id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  /* La bienvenida se llama solo "Novena de Aguinaldos" para que al guardarla en favoritos quede con ese nombre. */
  document.title = pagina.id === "bienvenida" ? "Novena de Aguinaldos" : `${pagina.titulo} · Novena de Aguinaldos`;
  abrirIndice(false);
  window.scrollTo(0, 0);
}

function iniciarNavegacion(paginas, hoy) {
  PAGINAS = paginas;
  HOY = hoy;
  pintarIndice();

  document.getElementById("anterior").addEventListener("click", () => ir(indiceDesdeDireccion() - 1));
  document.getElementById("siguiente").addEventListener("click", () => ir(indiceDesdeDireccion() + 1));
  document.getElementById("abrir-indice").addEventListener("click", () => {
    abrirIndice(document.getElementById("indice").hidden);
  });
  document.addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") ir(indiceDesdeDireccion() - 1);
    if (e.key === "ArrowRight") ir(indiceDesdeDireccion() + 1);
    if (e.key === "Escape") abrirIndice(false);
  });
  window.addEventListener("hashchange", () => mostrar(indiceDesdeDireccion()));
  mostrar(indiceDesdeDireccion());
}
