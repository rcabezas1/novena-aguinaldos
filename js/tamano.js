/* Botones A− y A+ para cambiar el tamaño de letra (se recuerda en el navegador). */

function iniciarTamano() {
  let tam = 1;
  try { tam = parseFloat(localStorage.getItem("tam")) || 1; } catch (e) {}
  function aplicar() {
    tam = Math.min(1.6, Math.max(0.85, tam));
    document.body.style.setProperty("--tam", tam + "rem");
    try { localStorage.setItem("tam", tam); } catch (e) {}
  }
  document.getElementById("menos").addEventListener("click", () => { tam -= 0.1; aplicar(); });
  document.getElementById("mas").addEventListener("click", () => { tam += 0.1; aplicar(); });
  aplicar();
}
