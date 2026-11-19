const pagina = document.getElementById('portfolio');
const contenedor = document.getElementById('viewport');
const franja = document.getElementById('marquee');
let escala = 1;

// # ANIMACION HIELO X ROLLERS - ESTA ES LA FUNCION
function moverFranja() {
  const desplazamiento = -window.scrollY * 0.3 / escala;
  franja.style.transform = `translateX(${desplazamiento}px)`;
}

// Ajusta el tamaño del diseño a la ventana.
function ajustarPagina() {
  escala = document.documentElement.clientWidth / 1440;
  pagina.style.transform = `scale(${escala})`;
  contenedor.style.height = `${6220 * escala}px`;
  moverFranja();
}

window.addEventListener('scroll', moverFranja);
window.addEventListener('resize', ajustarPagina);
ajustarPagina();

