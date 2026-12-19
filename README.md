# Novena de Aguinaldos

Página web estática (solo HTML, CSS y JavaScript) con la novena de aguinaldos del 16 al 24 de diciembre.
Muestra únicamente la consideración del día según la fecha del dispositivo y permite navegar página por página.

Publicada en: https://rcabezas1.github.io/novena-aguinaldos/

## Páginas (19)

1. Bienvenida (título "Novena de Aguinaldos" y fecha de hoy)
2. Oración para todos los días
3. Consideración del día (1 al 9, según la fecha)
4. Oración a la Santísima Virgen
5. Oración a San José
6. a 17. Gozos 1 al 12 (una página por cada uno, con su estribillo)
18. Oración al Niño Jesús
19. Villancicos (próximamente)

## Navegación

- Botones **Anterior / Siguiente** fijos abajo, con indicador "N de 19".
- Botón **Índice** con acceso directo a cada página y a cada gozo.
- Teclado: flechas ← → y Esc para cerrar el índice.
- Cada página tiene su dirección, por ejemplo `#/gozo-7`.

## Estructura

```
index.html            Estructura de la página (encabezado, índice, contenido, navegación)
css/estilos.css       Todos los estilos
secciones/            Un HTML por tipo de página
  bienvenida.html, todos-los-dias.html, consideracion.html, maria.html, san-jose.html,
  gozo.html (plantilla de los 12 gozos), villancicos.html, nino-jesus.html
js/
  datos/              Textos: oraciones.js, consideraciones.js, gozos.js, villancicos.js
  fecha.js            Calcula el día de la novena
  paginas.js          Lista ordenada de las 19 páginas
  render.js           Rellena cada página con sus textos
  navegacion.js       Rutas, índice, anterior/siguiente, teclado
  nieve.js, tamano.js Nieve decorativa y tamaño de letra A−/A+
  tv.js               Modo TV (letra grande, control remoto)
  main.js             Arranque
img/qr.svg            Código QR con la URL de la novena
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

## Modo TV y QR

- El modo TV se activa solo, según la pantalla: ancho de 1600 px o más, o un televisor conocido (Samsung, LG, Android TV, etc.). No hay botón; al cambiar el tamaño de la ventana se ajusta solo. Para probar: `?tv=1` (forzar) o `?tv=0` (apagar).
- Sin scroll: el texto se reparte en dos columnas y la letra se reduce lo necesario para que todo se vea.
- En los gozos el número queda a la derecha y el texto a la izquierda (solo en modo TV).
- Navegación con el control remoto: flechas, OK/Enter (siguiente), Atrás (cierra el índice), canal +/− y teclas multimedia.
- La página de bienvenida muestra un QR con la dirección de la app.
