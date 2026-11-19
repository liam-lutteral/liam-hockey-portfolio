# Cómo explicar mi portfolio

Es una página estática hecha con HTML, CSS y JavaScript.

## HTML y CSS
`site/index.html` tiene las secciones, los textos y las imágenes. Las posiciones conservan el diseño de Figma.

`site/styles.css` tiene las fuentes y los estilos generales. Para no repetir las mismas propiedades en todas las etiquetas, hay tres clases:
- `titulo`: textos con la fuente Anton.
- `texto`: textos con la fuente Inter.
- `elemento`: formas e imágenes que tienen posición absoluta.

Los enlaces como `href="#hielo"` llevan a la sección con `id="hielo"`.

## # Animación HIELO X ROLLERS
Está en `site/script.js`, dentro de `moverFranja()`. Tiene arriba este comentario:

```js
// # ANIMACION HIELO X ROLLERS - ESTA ES LA FUNCION
```

La función calcula cuánto mover la franja:
```js
const desplazamiento = -window.scrollY * 0.3 / escala;
franja.style.transform = `translateX(${desplazamiento}px)`;
```

`window.scrollY` indica cuánto bajé. El signo negativo mueve el texto hacia la izquierda; `0.3` controla la velocidad; dividir por `escala` compensa el tamaño con el que se muestra la página. `translateX` mueve el elemento horizontalmente.

Por ejemplo: con escala 1 y scroll de 500 píxeles, el desplazamiento es -150 píxeles.

Esta línea llama a la función cuando hago scroll:
```js
window.addEventListener('scroll', moverFranja);
```

Para decirlo al profesor: “Al bajar o subir, tomo el valor del scroll, calculo un desplazamiento y lo aplico a la franja con translateX”.

## Ajuste de tamaño
`ajustarPagina()` divide el ancho de la ventana por 1440 para obtener la escala. Cambia el tamaño visual del contenido y ajusta la altura del contenedor, tomando 6220 como altura original. Se ejecuta al cargar y al cambiar el tamaño de la ventana.

Esto conserva las proporciones del diseño de escritorio. No reorganiza el contenido en columnas distintas para celular.

## Movimiento reducido
En CSS, `@media (prefers-reduced-motion: reduce)` deja quieta la franja cuando el usuario tiene activada esa preferencia en su sistema.

