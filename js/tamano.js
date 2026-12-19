/* Botones A- y A+ para cambiar el tamaño de letra (se recuerda en el navegador).
   En modo TV, A+ solo sube hasta donde el texto todavía cabe sin scroll. */

function iniciarTamano() {
  let tam = 1;
  try { tam = parseFloat(localStorage.getItem("tam")) || 1; } catch (e) {}
  const mas = document.getElementById("mas");
  function aplicar() {
    tam = Math.min(1.6, Math.max(0.85, tam));
    document.body.style.setProperty("--tam", tam + "rem");
    try { localStorage.setItem("tam", tam); } catch (e) {}
  }
  function marcarLimite(limite) {
    if (limite) mas.setAttribute("aria-disabled", "true"); else mas.removeAttribute("aria-disabled");
    mas.style.opacity = limite ? ".4" : "";
  }
  document.getElementById("menos").addEventListener("click", () => { tam -= 0.1; aplicar(); marcarLimite(false); });
  mas.addEventListener("click", () => {
    const antes = tam;
    tam += 0.1;
    aplicar();
    if (typeof desbordaTV === "function" && desbordaTV()) {
      tam = antes;
      aplicar();
      marcarLimite(true);
    }
  });
  aplicar();
}
