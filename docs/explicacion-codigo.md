# Cómo funciona mi portfolio

La página está hecha con HTML, CSS y JavaScript puro. No necesita instalar paquetes ni compilar.

- `site/index.html` contiene los textos, las fotos, los enlaces y las secciones.
- `site/styles.css` define colores, tamaños, distribución y animaciones.
- `site/script.js` controla los efectos que dependen del scroll, el mouse y los clics.
- `site/assets/` guarda las imágenes.

## HTML: qué hay en la página

El `<head>` contiene la configuración: idioma, título de la pestaña, descripción, vista previa al compartir, fuentes y enlaces al CSS y al JavaScript. `defer` hace que el script se ejecute después de leer el HTML.

Dentro del `<body>` están estas partes, en el orden en que se ven:

| Parte | Para qué sirve |
| --- | --- |
| `loadScreen` | Pantalla de presentación que aparece al cargar. |
| `scrollProgress` | Línea celeste superior que muestra cuánto bajaste. |
| `.grain` | Textura decorativa sobre el fondo. |
| `cursor` | Círculo que sigue al mouse y muestra “VER” sobre las fotos. |
| `siteNav` | Barra superior con el logo y los enlaces a las secciones. |
| `menuToggle` / `mobileMenu` | Botón y menú para celular. |
| `#inicio` / `.hero` | Portada con el nombre y la foto principal. |
| `tickerTrack` | Texto repetido de la franja celeste; las copias permiten que el movimiento continúe sin un salto visible. |
| `#historia` | Presentación personal. |
| `#hielo` y `#rollers` | Presentación de cada modalidad. |
| `#hielo-timeline` y `#rollers-timeline` | Años e hitos de cada recorrido. |
| `#momentos` | Galería de fotografías. |
| `#dualidad` | Comparación entre hielo y rollers. |
| `#final` y `<footer>` | Cierre, firma y enlaces para volver arriba. |

Una `class` sirve para aplicar estilos o encontrar varios elementos. Un `id` identifica un elemento específico. Por ejemplo, `href="#historia"` lleva al elemento con `id="historia"`.

Las etiquetas también describen el contenido: `section` agrupa una sección, `nav` contiene navegación, `figure` agrupa una foto con su epígrafe y `article` representa una entrada, como un hito deportivo.

`alt` describe las imágenes para quien no puede verlas. `aria-label` da un nombre accesible a un control. `aria-hidden` indica que un elemento es decorativo o está oculto. `aria-expanded` comunica si el menú está abierto. `loading="lazy"` permite cargar las fotos más abajo cuando se acercan a la pantalla.

## CSS: cómo se ve

Cada regla tiene un selector y propiedades entre llaves. Por ejemplo:

```css
.hero-subtitle {
  font-size: 16px;
  color: #c0d3dc;
}
```

Eso cambia el tamaño y el color de los elementos con la clase `hero-subtitle`.

### Valores compartidos

En `:root` están las variables. `var(--accent)` usa el celeste, `var(--bg)` el fondo oscuro y `var(--page-gutter)` el margen lateral. `--display`, `--body` y `--detail` guardan las fuentes para títulos, párrafos y detalles.

Hay ajustes al final que tienen prioridad sobre reglas anteriores. Por ejemplo, el segundo `:root` agrega fuentes locales de respaldo. Se conserva ese orden para mantener el diseño actual.

### Distribución y tamaños

- `margin` separa un elemento de los demás; `padding` deja espacio dentro de él.
- `display: flex` acomoda elementos en una fila o columna. `gap` los separa.
- `display: grid` permite definir columnas, como las fotos y las líneas de tiempo.
- `position: fixed` mantiene la barra superior en la pantalla.
- `position: absolute` superpone fotos, sombras y elementos decorativos dentro de su contenedor.
- `position: sticky` mantiene la galería fija mientras recorrés su sección.
- `z-index` define qué elemento queda por delante.
- `object-fit: cover` llena el espacio de una foto, recortándola si hace falta.
- `overflow` controla qué pasa con lo que sobresale. En `main` se usa `clip` para recortar sin romper el comportamiento de la galería fija.
- `clamp(mínimo, ideal, máximo)` permite que un tamaño se adapte sin exceder sus límites.
- `vw` depende del ancho de pantalla, `vh` del alto y `svh` del alto pequeño de la ventana, útil en celulares con barras del navegador.

### Efectos

`transform` mueve o agranda elementos sin reorganizar la página. `transition` suaviza el cambio entre dos estados. `@keyframes` define una animación, como la entrada del nombre o la barra de carga.

Las clases `.reveal`, `.media-reveal` y `.split-inner` preparan textos e imágenes para aparecer. JavaScript agrega `.in-view` cuando corresponde. `.scrolled` cambia la barra de navegación y `.menu-open` abre el menú y bloquea el scroll de fondo.

`@media` aplica reglas según el dispositivo: hay ajustes para pantallas de hasta 1050, 760 y 390 píxeles, y para monitores desde 1700 píxeles. La regla `prefers-reduced-motion` reduce las animaciones si la persona lo pidió en su sistema.

## JavaScript: qué hace cada bloque

El archivo está encerrado en `(() => { ... })()`: una función que se ejecuta al leerla y mantiene sus variables fuera del espacio global. `'use strict'` activa controles más estrictos del lenguaje.

### Elementos y preferencias

`document.querySelector()` busca un elemento del HTML. `querySelectorAll()` busca todos los que coinciden. Las constantes del principio guardan esas referencias para usarlas después. `lineasDeTiempo` guarda las dos secciones con hitos.

`window.matchMedia()` consulta una condición de pantalla. `reducirMovimiento` guarda la preferencia al abrir la página. `pantallaChica.matches` indica si el ancho actual es de hasta 760 píxeles.

`const` se usa cuando no se reasigna una variable. `let` se usa para valores que cambian, como las coordenadas del cursor.

### `limitarAvance(valor)`

Devuelve un número entre 0 y 1. Si el cálculo da menos de 0, devuelve 0; si da más de 1, devuelve 1. Así las animaciones no se pasan de su recorrido.

### `actualizarScroll()`

Lee cuánto bajaste con `window.scrollY` y actualiza:

1. El ancho de la barra de progreso superior.
2. El estado de la navegación, que cambia después de 36 píxeles.
3. El texto de la franja celeste. `0.79` controla su velocidad; `%` calcula el resto para volver a una copia del texto.
4. La foto de portada, que se desplaza hasta 115 píxeles y da profundidad.
5. La galería de computadora: calcula el avance dentro de su sección y mueve las fotos hacia la izquierda.
6. Las barras verticales de las líneas de tiempo, tomando como referencia el 67% del alto de pantalla.

`getBoundingClientRect()` devuelve el tamaño y la posición de un elemento respecto de la ventana. `scrollWidth` mide todo el ancho del contenido, incluso lo que queda fuera de vista. `toFixed()` limita los decimales de los desplazamientos.

### `programarScroll()`

Pide al navegador una actualización con `requestAnimationFrame()`. `actualizacionPendiente` evita pedir varias para el mismo cuadro. Los eventos `scroll` y `resize` llaman a esta función. `{ passive: true }` indica que esos listeners no van a cancelar el desplazamiento.

### `observador`

`IntersectionObserver` detecta cuándo un elemento entra en pantalla. Entonces agrega `in-view` y deja de observarlo, para animarlo una sola vez. `threshold` indica la proporción visible necesaria y `rootMargin` ajusta el área de detección.

### Títulos con `data-split`

Busca los títulos marcados con ese atributo, separa sus renglones por `<br>` y los envuelve en `span`. Cada línea tiene un retraso de 105 milisegundos respecto de la anterior. El texto sigue siendo seleccionable y conserva sus palabras resaltadas. Si se pidió reducir movimiento, no hace esa separación.

### `cambiarMenu(abierto)` y `cerrarMenu()`

`cambiarMenu()` recibe `true` o `false`, actualiza la clase del `body` y las etiquetas accesibles del botón y del menú. `cerrarMenu()` llama a esa función con `false`.

Los eventos permiten abrirlo con el botón y cerrarlo al elegir un enlace, apretar Escape o agrandar la ventana hasta salir de la vista de celular.

### `moverCursor()`

Se activa en dispositivos con un puntero preciso que permiten pasar por encima de elementos, siempre que no esté activada la preferencia de reducir movimiento.

`pointermove` guarda la posición del mouse. En cada cuadro, el círculo avanza el 16% de la distancia que le falta. Por eso lo sigue suavemente. Al pasar sobre una foto se agrega `active`, que muestra “VER”. Al salir del documento, el círculo se oculta.

### Scroll táctil de la galería

En celular el navegador permite deslizar las fotos con el dedo. El listener de `scroll` de `fotosGaleria` calcula cuánto avanzaste horizontalmente y actualiza su barra de progreso.

### `iniciarCarga()` y `ocultarCarga()`

Espera el evento `load`, que ocurre cuando terminó de cargar la página y sus recursos. Después inicia la salida del loader a los 750 milisegundos y lo elimina a los 1850. Si se pidió reducir movimiento, lo oculta directamente.

Un temporizador adicional lo retira visualmente después de 3 segundos aunque algún recurso siga cargando. `isConnected` comprueba que todavía esté en el documento.

Las dos llamadas finales inician la carga y calculan el estado del scroll al abrir la página.

## Dónde cambiar cada cosa

| Quiero cambiar… | Busco… |
| --- | --- |
| Textos, años o logros | La sección correspondiente en `index.html`. |
| Una foto | Su atributo `src` en `index.html` o el archivo en `assets/`. |
| Colores o fuentes | Las variables de `:root` en `styles.css`. |
| Tamaños y espacios | La clase de esa sección en `styles.css` y sus reglas `@media`. |
| Velocidad de la franja | El número `0.79` en `actualizarScroll()`. |
| Movimiento de la portada | El número `115` en `actualizarScroll()`. |
| Retraso entre renglones | El número `105` del bloque `data-split`. |
| Suavidad del cursor | El número `0.16` en `moverCursor()`; más alto sigue al mouse más rápido. |
| Duración de la carga | Los temporizadores en `iniciarCarga()` y la transición de `.load-screen` en CSS. |

Para probar los archivos y enlaces básicos ejecutá desde la raíz:

```bash
python3 -m unittest discover -s tests -v
```

Esas pruebas no abren un navegador. Para revisar el aspecto y las interacciones, abrí `site/index.html` y probá el menú, la navegación, el scroll y la galería en computadora y en celular.
