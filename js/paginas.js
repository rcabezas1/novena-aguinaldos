/* Lista ordenada de las páginas de la novena.
   Para cambiar el orden o agregar una página, edita solo este archivo.
   - id:      lo que aparece en la dirección (#/maria)
   - archivo: HTML de la carpeta secciones/ que se usa
   - grupo:   opcional, agrupa páginas en el índice (los gozos) */

function construirPaginas(hoy) {
  const paginas = [
    { id: "bienvenida", archivo: "bienvenida", titulo: "Bienvenida" },
    { id: "todos-los-dias", archivo: "todos-los-dias", titulo: "Oración para todos los días" },
    { id: "consideracion", archivo: "consideracion", titulo: `Consideración · Día ${ORDINALES[hoy - 1]}` },
    { id: "maria", archivo: "maria", titulo: "Oración a la Santísima Virgen" },
    { id: "san-jose", archivo: "san-jose", titulo: "Oración a San José" }
  ];
  ASPIRACIONES.forEach((texto, i) => {
    paginas.push({ id: `gozo-${i + 1}`, archivo: "gozo", titulo: `Gozo ${i + 1}`, grupo: "Gozos", n: i + 1 });
  });
  paginas.push(
    { id: "villancicos", archivo: "villancicos", titulo: "Villancicos" },
    { id: "nino-jesus", archivo: "nino-jesus", titulo: "Oración al Niño Jesús" }
  );
  return paginas;
}
