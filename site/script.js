const portfolio = document.getElementById('portfolio');
const viewport = document.getElementById('viewport');
const marquee = document.getElementById('marquee');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scale = 1;
let scheduled = false;
function updateMarquee() {
  marquee.style.transform = reducedMotion.matches ? 'none' : `translateX(${-window.scrollY * 0.3 / scale}px)`;
  scheduled = false;
}
function resizePortfolio() {
  scale = document.documentElement.clientWidth / 1440;
  portfolio.style.transform = `scale(${scale})`;
  viewport.style.height = `${6220 * scale}px`;
  updateMarquee();
}
window.addEventListener('resize', resizePortfolio);
window.addEventListener('scroll', () => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateMarquee);
  }
}, { passive: true });
reducedMotion.addEventListener('change', updateMarquee);
resizePortfolio();
