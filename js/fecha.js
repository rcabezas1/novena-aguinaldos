/* Fechas: nombres de meses y días, y cálculo del día de la novena. */

const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];

/* Día de la novena según la fecha de hoy: 16 dic = día 1 ... 24 dic = día 9.
   Antes del 16 muestra el día 1 y después del 24 muestra el día 9. */
function diaDeLaNovena(fecha) {
  if (fecha.getMonth() !== 11) {
    return fecha.getMonth() < 11 ? 1 : 9; // otro mes: antes (ene–nov) o nunca (no aplica)
  }
  const d = fecha.getDate();
  if (d < 16) return 1;
  if (d > 24) return 9;
  return d - 15;
}
