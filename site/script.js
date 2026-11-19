(() => {
  'use strict';

  // Busco una sola vez los elementos que voy a usar durante el scroll.
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pantallaChica = window.matchMedia('(max-width: 760px)');
  const barraNavegacion = document.querySelector('#siteNav');
  const pantallaCarga = document.querySelector('#loadScreen');
  const progresoPagina = document.querySelector('#scrollProgress');
  const textoFranja = document.querySelector('#tickerTrack');
  const botonMenu = document.querySelector('#menuToggle');
  const menu = document.querySelector('#mobileMenu');
  const galeria = document.querySelector('.gallery-scroll');
  const fotosGaleria = document.querySelector('#galleryTrack');
  const progresoGaleria = document.querySelector('#galleryProgress');
  const cursor = document.querySelector('#cursor');
  const fotoPortada = document.querySelector('.hero-photo');
  const lineasDeTiempo = document.querySelectorAll('.timeline-block');

  let actualizacionPendiente = false;

  // Los avances van de 0 a 1: 0 es el principio y 1 es el final.
  function limitarAvance(valor) {
    return Math.min(1, Math.max(0, valor));
  }

  function actualizarScroll() {
    const scrollY = window.scrollY;
    const recorridoPagina = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    progresoPagina.style.width = `${scrollY / recorridoPagina * 100}%`;
    barraNavegacion.classList.toggle('scrolled', scrollY > 36);

    // El resto (%) vuelve al inicio de una copia del texto, sin un salto visible.
    // La franja se mueve al bajar la página, no con un temporizador.
    if (textoFranja && !reducirMovimiento) {
      const anchoTexto = textoFranja.firstElementChild?.getBoundingClientRect().width || 800;
      const desplazamiento = (scrollY * 0.79) % anchoTexto;
      textoFranja.style.transform = `translate3d(${-desplazamiento.toFixed(2)}px, 0, 0)`;
    }

    if (!reducirMovimiento && fotoPortada && !pantallaChica.matches) {
      const avance = limitarAvance(scrollY / Math.max(1, window.innerHeight));
      fotoPortada.style.transform = `translate3d(0, ${(avance * 115).toFixed(1)}px, 0)`;
    }

    // En computadora, el scroll vertical hace avanzar las fotos hacia la izquierda.
    if (!reducirMovimiento && galeria && fotosGaleria && !pantallaChica.matches) {
      const recorrido = galeria.offsetHeight - window.innerHeight;
      const avance = limitarAvance((scrollY - galeria.offsetTop) / Math.max(recorrido, 1));
      const espacioDerecho = parseFloat(getComputedStyle(fotosGaleria).paddingRight || 0);
      const recorridoFotos = Math.max(0, fotosGaleria.scrollWidth - window.innerWidth + espacioDerecho);
      const desplazamiento = -recorridoFotos * avance;

      fotosGaleria.style.transform = `translate3d(${desplazamiento.toFixed(1)}px, 0, 0)`;
      progresoGaleria.style.width = `${(avance * 100).toFixed(1)}%`;
    }

    lineasDeTiempo.forEach(bloque => {
      const barra = bloque.querySelector('.timeline-rail-progress');
      const contenido = bloque.querySelector('.timeline-wrap');
      if (!barra || !contenido) return;

      const posicion = contenido.getBoundingClientRect();
      const avance = limitarAvance((window.innerHeight * 0.67 - posicion.top) / (posicion.height || 1));
      barra.style.height = `${(avance * 100).toFixed(1)}%`;
    });

    actualizacionPendiente = false;
  }

  // Agrupo los eventos de scroll en una actualización por cuadro del navegador.
  function programarScroll() {
    if (actualizacionPendiente) return;
    requestAnimationFrame(actualizarScroll);
    actualizacionPendiente = true;
  }

  window.addEventListener('scroll', programarScroll, { passive: true });
  window.addEventListener('resize', programarScroll, { passive: true });

  // Cada elemento aparece una vez, cuando entra en la pantalla.
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('in-view');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.085, rootMargin: '0px 0px -4% 0px' });

  document.querySelectorAll('.reveal, .media-reveal').forEach(elemento => {
    observador.observe(elemento);
  });

  // Separo los títulos por sus <br> para que cada renglón entre con un pequeño retraso.
  document.querySelectorAll('[data-split]').forEach(titulo => {
    if (reducirMovimiento) {
      titulo.classList.add('in-view');
      return;
    }

    const renglones = titulo.innerHTML.split(/<br\s*\/?\s*>/i);
    titulo.innerHTML = renglones.map((renglon, indice) => {
      return `<span class="split-wrap"><span class="split-inner" style="transition-delay:${indice * 105}ms">${renglon}</span></span>`;
    }).join('<br>');
    titulo.classList.add('split-ready');
    observador.observe(titulo);
  });

  // Mantengo el estado visual y las etiquetas para lectores de pantalla juntos.
  function cambiarMenu(abierto) {
    document.body.classList.toggle('menu-open', abierto);
    menu.setAttribute('aria-hidden', String(!abierto));
    botonMenu.setAttribute('aria-expanded', String(abierto));
    botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  }

  function cerrarMenu() {
    cambiarMenu(false);
  }

  botonMenu?.addEventListener('click', () => {
    cambiarMenu(!document.body.classList.contains('menu-open'));
  });
  menu?.querySelectorAll('a').forEach(enlace => {
    enlace.addEventListener('click', cerrarMenu);
  });
  document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape') cerrarMenu();
  });
  window.addEventListener('resize', () => {
    if (!pantallaChica.matches) cerrarMenu();
  });

  // El círculo sigue al mouse con suavidad. No lo activo en pantallas táctiles.
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reducirMovimiento) {
    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;

    document.addEventListener('pointermove', evento => {
      mouseX = evento.clientX;
      mouseY = evento.clientY;
      cursor.style.opacity = '1';
    }, { passive: true });

    document.querySelectorAll('.hover-photo, .gallery-card').forEach(foto => {
      foto.addEventListener('pointerenter', () => cursor.classList.add('active'));
      foto.addEventListener('pointerleave', () => cursor.classList.remove('active'));
    });
    document.addEventListener('pointerleave', () => {
      cursor.style.opacity = '0';
    });

    function moverCursor() {
      // En cada cuadro recorre el 16% de la distancia que le falta hasta el mouse.
      cursorX += (mouseX - cursorX) * 0.16;
      cursorY += (mouseY - cursorY) * 0.16;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      requestAnimationFrame(moverCursor);
    }
    requestAnimationFrame(moverCursor);
  }

  // En celular las fotos se deslizan con el dedo; la barra acompaña ese movimiento.
  fotosGaleria?.addEventListener('scroll', () => {
    if (pantallaChica.matches && progresoGaleria) {
      const recorrido = fotosGaleria.scrollWidth - fotosGaleria.clientWidth;
      const avance = recorrido > 0 ? fotosGaleria.scrollLeft / recorrido : 0;
      progresoGaleria.style.width = `${avance * 100}%`;
    }
  }, { passive: true });

  function iniciarCarga() {
    function ocultarCarga() {
      if (reducirMovimiento) {
        pantallaCarga.style.display = 'none';
      } else {
        setTimeout(() => pantallaCarga.classList.add('done'), 750);
        setTimeout(() => pantallaCarga.remove(), 1850);
      }
    }

    if (document.readyState === 'complete') {
      ocultarCarga();
    } else {
      window.addEventListener('load', ocultarCarga, { once: true });
    }

    // Si alguna imagen tarda demasiado, dejo ver la página después de 3 segundos.
    setTimeout(() => {
      if (pantallaCarga?.isConnected) pantallaCarga.classList.add('done');
    }, 3000);
  }

  iniciarCarga();
  actualizarScroll();
})();
