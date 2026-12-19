# Novena de Aguinaldos

Página web estática (solo HTML, CSS y JavaScript) con la novena de aguinaldos del 16 al 24 de diciembre.
Muestra únicamente la consideración del día según la fecha del dispositivo y permite navegar página por página.

Publicada en: https://rcabezas1.github.io/novena/

## Páginas (18)

1. Oración para todos los días
2. Consideración del día (1 al 9, según la fecha)
3. Oración a la Santísima Virgen
4. Oración a San José
5. a 16. Gozos 1 al 12 (una página por cada uno, con su estribillo)
17. Villancicos (próximamente)
18. Oración al Niño Jesús

## Navegación

- Botones **Anterior / Siguiente** fijos abajo, con indicador "N de 18".
- Botón **Índice** con acceso directo a cada página y a cada gozo.
- Teclado: flechas ← → y Esc para cerrar el índice.
- Cada página tiene su dirección, por ejemplo `#/gozo-7`.

## Estructura

```
index.html            Estructura de la página (encabezado, índice, contenido, navegación)
css/estilos.css       Todos los estilos
secciones/            Un HTML por tipo de página
  todos-los-dias.html, consideracion.html, maria.html, san-jose.html,
  gozo.html (plantilla de los 12 gozos), villancicos.html, nino-jesus.html
js/
  datos/              Textos: oraciones.js, consideraciones.js, gozos.js, villancicos.js
  fecha.js            Calcula el día de la novena
  paginas.js          Lista ordenada de las 18 páginas
  render.js           Rellena cada página con sus textos
  navegacion.js       Rutas, índice, anterior/siguiente, teclado
  nieve.js, tamano.js Nieve decorativa y tamaño de letra A−/A+
  main.js             Arranque
```

## Probar en local

Las secciones se cargan con `fetch`, por lo que hace falta un servidor:

```
python -m http.server
```

y abrir http://localhost:8000. En GitHub Pages funciona directamente.

## Editar contenido

- Textos de oraciones, consideraciones y gozos: `js/datos/`.
- Para agregar villancicos: `js/datos/villancicos.js`.
