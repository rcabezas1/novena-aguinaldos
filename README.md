# Novena de Aguinaldos

Página hecha solo con HTML, CSS y JavaScript, sin dependencias. Muestra la consideración del día de la novena (16 al 24 de diciembre) según la fecha del sistema.

## Estructura

```
index.html                 Esqueleto: encabezado y la lista de secciones en orden
css/
  estilos.css              Colores, tipografía y diseño
secciones/                 Un HTML por sección
  todos-los-dias.html
  consideracion.html
  maria.html
  san-jose.html
  gozos.html
  villancicos.html
  nino-jesus.html
js/
  datos/                   Los textos
    oraciones.js           Oraciones: todos los días, Virgen, San José, Niño Jesús
    consideraciones.js     Consideración de cada uno de los 9 días
    gozos.js               Gozos (aspiraciones)
    villancicos.js         Villancicos (agregar aquí los textos)
  fecha.js                 Cálculo del día de la novena
  render.js                Carga cada HTML de secciones/ y lo rellena con los textos
  nieve.js                 Animación de nieve
  tamano.js                Botones A− y A+
  main.js                  Arranque
```

## Cómo editar

- Cambiar un texto: edita el archivo de `js/datos/` que corresponda.
- Cambiar títulos o la estructura de una sección: edita su archivo en `secciones/`.
- Agregar villancicos: pon cada párrafo o estrofa dentro de la lista de `js/datos/villancicos.js`.
- Cambiar el orden de las secciones: reordena las líneas `<section data-seccion="...">` de `index.html`.
- Agregar una sección: crea `secciones/<nombre>.html` y añade `<section data-seccion="<nombre>"></section>` en `index.html`.

## Verla en tu computador

Como las secciones se cargan con `fetch`, el doble clic sobre `index.html` no funciona. Desde esta carpeta ejecuta:

```
python -m http.server 8000
```

y abre http://localhost:8000. En GitHub Pages funciona sin hacer nada.
