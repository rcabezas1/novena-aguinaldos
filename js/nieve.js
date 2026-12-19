/* Animación de nieve de la página de bienvenida (se desactiva si el usuario reduce el movimiento). */

let cuadroNieve = 0, alAjustar = null;

function nieve() {
  cancelAnimationFrame(cuadroNieve);
  if (alAjustar) window.removeEventListener("resize", alAjustar);
  const c = document.getElementById("nieve");
  const ctx = c.getContext("2d");
  let w, h, copos = [];
  function ajustar() {
    w = c.width = c.offsetWidth;
    h = c.height = c.offsetHeight;
    copos = Array.from({ length: Math.round(w / 14) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + 0.8, v: Math.random() * 0.6 + 0.25
    }));
  }
  function animar() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    copos.forEach(f => {
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      f.y += f.v; f.x += Math.sin(f.y / 30) * 0.3;
      if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
    });
    cuadroNieve = requestAnimationFrame(animar);
  }
  ajustar();
  alAjustar = ajustar;
  window.addEventListener("resize", ajustar);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) animar();
}
