# Liam Lutteral - Hockey

Portfolio basado en el diseño final de Figma.

## Abrir la página
Descargá el repositorio y abrí `site/index.html` en el navegador.

## Dónde está la animación
Abrí `site/script.js` y buscá:

```js
// # ANIMACION HIELO X ROLLERS - ESTA ES LA FUNCION
function moverFranja() {
  const desplazamiento = -window.scrollY * 0.3 / escala;
  franja.style.transform = `translateX(${desplazamiento}px)`;
}
```

- `window.scrollY`: cuánto bajaste por la página.
- El signo `-`: mueve la franja a la izquierda.
- `0.3`: controla la velocidad.
- `/ escala`: compensa el tamaño del diseño.
- `translateX`: aplica el desplazamiento horizontal.

Al final del archivo, `addEventListener('scroll', moverFranja)` hace que se ejecute al bajar o subir.

## Archivos
- `site/index.html`: textos, fotos y secciones.
- `site/styles.css`: fuentes y estilos compartidos.
- `site/script.js`: animación de la franja y ajuste del tamaño.
- `site/assets/`: fotos y fuentes.

Las clases `titulo`, `texto` y `elemento` agrupan estilos que antes estaban repetidos en el HTML. La función `ajustarPagina()` mantiene las proporciones del diseño al cambiar el ancho de la ventana.

La única animación es la franja. Si el sistema tiene activado el movimiento reducido, se queda quieta.

