# LIAM LUTTERAL · Portfolio deportivo

**Dos superficies. Una misma pasión.** Portfolio web de Liam Lutteral: hockey sobre hielo, hockey sobre rollers y la conexión entre las dos disciplinas.

![Foto del portfolio deportivo](site/assets/01_portada_hielo.png)

## Estado del proyecto

Página web responsive de una sola página, con HTML, CSS y JavaScript puro. **No requiere instalar Node, paquetes ni compilar.**

- Portada cinematográfica con tipografía enorme y parallax.
- **Franja celeste entre portada e historia:** el texto se mueve horizontalmente según el desplazamiento del scroll; no es un movimiento en bucle por temporizador.
- Secciones con fotografías reveladas y titulares animados.
- Líneas de tiempo separadas para hielo y rollers, con progreso animado.
- Galería de fotos horizontal al desplazarse en desktop y táctil en celular.
- Menú responsive y compatibilidad con `prefers-reduced-motion`.

## Archivos

```text
site/
  index.html         Página web
  styles.css         Diseño y animaciones CSS
  script.js          Scroll, parallax, galerías y menú
  assets/            Fotografías del portfolio

.github/workflows/pages.yml  Publicación automática en GitHub Pages
tests/test_site.py          Verificación rápida de archivos y enlaces
```

## Probar en tu computadora

1. Descargá este repositorio con **Code → Download ZIP** y descomprimilo.
2. Abrí la carpeta `site`.
3. Abrí `index.html` con el navegador. Para probarlo con un servidor local (recomendado):

```bash
cd site
python3 -m http.server 4173
```

Después visitá `http://localhost:4173`.

## Reemplazar fotografías

Todas las rutas están en `site/assets/`. Podés reemplazar cada foto manteniendo exactamente el nombre del archivo, o cambiar la ruta `src` del elemento `<img>` correspondiente en `site/index.html`.

**Importante:** las fotografías actuales son las del portfolio exportado anteriormente. Las nuevas imágenes de la **página 2 de Figma** todavía no pudieron descargarse por el límite de llamadas del plan Starter. El resto de la web está preparado para reemplazarlas.

## Cambiar las animaciones

- `site/script.js` — función `drawScroll()` controla el desplazamiento de la franja celeste, el parallax de portada, la galería y las líneas de tiempo.
- `site/styles.css` — tiempos de transición, movimientos y diseño responsive.
- Si alguien activa “reducir movimiento” en su dispositivo, el sitio respeta esa preferencia.

## Publicar en GitHub Pages

1. Los archivos ya están subidos a la rama `main` de GitHub.
2. En el repositorio, abrí **Settings → Pages**.
3. En **Build and deployment**, seleccioná **GitHub Actions** como fuente.
4. Ejecutá el flujo **Publicar portfolio en GitHub Pages** desde la pestaña **Actions** o hacé un nuevo push a `main`.
5. GitHub mostrará el enlace del sitio publicado al finalizar correctamente la ejecución.

GitHub Pages requiere que el repositorio y el plan de GitHub permitan publicar sitios. Como la web incluye fotografías personales, verificá la visibilidad del repositorio y del sitio antes de hacerlo público.

## Referencias de diseño

- [Figma del portfolio](https://www.figma.com/design/CiVQpFjG02iovCnNwC55qP)
- [Diseño y fotografías de referencia en Figma](https://www.figma.com/design/CiVQpFjG02iovCnNwC55qP).
- El archivo PowerPoint de referencia no está en este repositorio; la web completa y todas las fotos que utiliza sí.

**Fotografías y contenidos personales:** titularidad de sus autores. No se añade ninguna licencia de reutilización.