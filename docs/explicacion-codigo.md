# Cómo funciona mi portfolio

La página está hecha con HTML, CSS y JavaScript. No necesita instalar paquetes ni compilar. Para verla, abro `site/index.html` en el navegador.

## HTML

`site/index.html` contiene las secciones, los textos, las fotos y la distribución del diseño final de Figma. La composición base mide 1440 × 6220 píxeles y sus posiciones y tamaños están definidos en los estilos de cada elemento.

`#viewport` es el contenedor visible y `#portfolio` contiene la composición completa. Los enlaces del menú usan anclas para ir a las secciones. `#marquee` identifica la franja que se mueve al bajar por la página.

## CSS

`site/styles.css` carga las fuentes Anton e Inter desde `site/assets/`. También define el fondo, los estilos generales, el efecto al pasar por un enlace y el foco visible para navegar con el teclado.

La preferencia `prefers-reduced-motion` desactiva el scroll suave y las transiciones de los enlaces.

## JavaScript

`site/script.js` calcula la escala dividiendo el ancho disponible por 1440. Aplica esa escala a `#portfolio` y ajusta la altura de `#viewport` para que se pueda recorrer toda la página.

Al hacer scroll, mueve `#marquee` horizontalmente según cuánto se haya bajado. Usa `requestAnimationFrame` para agrupar las actualizaciones. Si está activada la preferencia de movimiento reducido, la franja queda quieta.

La escala se recalcula al cambiar el tamaño de la ventana. Así se mantienen las proporciones de escritorio del Figma.

## Recursos y publicación

`site/assets/` guarda las siete fotos PNG, un vector SVG y cuatro archivos de fuentes. Las rutas son relativas y funcionan abriendo el HTML directamente.

`.github/workflows/pages.yml` publica la carpeta `site/` en GitHub Pages cuando se suben cambios a `main`.
