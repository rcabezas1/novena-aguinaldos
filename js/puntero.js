/* Televisores con "bola azul" (modo puntero del navegador): las flechas mueven un cursor y OK hace clic.
   Para no exigir punteria, en modo TV un clic en cualquier zona libre de la pantalla pasa de pagina:
   el 30 % izquierdo retrocede y el resto avanza. Tambien se agrandan los botones de la barra. */
(function () {
  const raiz = document.documentElement;
  const estilo = document.createElement("style");
  estilo.textContent =
    "html.tv .barra button{font-size:1.15rem !important;min-height:2.8rem !important;padding:0 1.3rem !important}" +
    "html.tv .pie-nav button{font-size:1.2rem !important;min-height:2.8rem !important}";
  document.head.appendChild(estilo);

  document.addEventListener("click", e => {
    if (!raiz.classList.contains("tv")) return;
    if (e.target.closest && e.target.closest("a,button,input,select,textarea,summary,label,#indice")) return;
    const indice = document.getElementById("indice");
    if (indice && !indice.hidden) return;
    if (typeof ir !== "function" || typeof indiceDesdeDireccion !== "function") return;
    const izquierda = e.clientX < window.innerWidth * 0.3;
    ir(indiceDesdeDireccion() + (izquierda ? -1 : 1));
  });
})();
