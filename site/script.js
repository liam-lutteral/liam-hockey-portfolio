(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileQuery = window.matchMedia('(max-width: 760px)');
  const clamp = (x, a=0, b=1) => Math.min(b, Math.max(a, x));
  const lerp = (a,b,k) => a+(b-a)*k;
  const nav = $('#siteNav');
  const loader = $('#loadScreen');
  const progress = $('#scrollProgress');
  const ticker = $('#ticker');
  const tickerTrack = $('#tickerTrack');
  const menuToggle = $('#menuToggle');
  const menu = $('#mobileMenu');
  const gallery = $('.gallery-scroll');
  const galleryTrack = $('#galleryTrack');
  const galleryProgress = $('#galleryProgress');
  const cursor = $('#cursor');
  let targetScroll = 0, tickerX = 0, galleryX = 0, currentPointerX = -100, currentPointerY = -100, px=-100, py=-100;
  let ticking=false, heroPhoto = $('.hero-photo');

  // The cyan band is NOT auto-played: its horizontal translation follows scroll distance.
  function drawScroll(){
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.width = `${scrollY/maxScroll*100}%`;
    nav.classList.toggle('scrolled', scrollY>36);
    if(tickerTrack && !reduceMotion){
      const segment = tickerTrack.firstElementChild?.getBoundingClientRect().width || 800;
      const t = (scrollY*0.79) % segment;
      tickerX = -t;
      tickerTrack.style.transform = `translate3d(${tickerX.toFixed(2)}px,0,0)`;
    }
    if(!reduceMotion && heroPhoto && !mobileQuery.matches){
      const offset = clamp(scrollY / Math.max(1, window.innerHeight), 0, 1);
      heroPhoto.style.transform = `translate3d(0,${(offset*115).toFixed(1)}px,0)`;
    }
    if(!reduceMotion && gallery && galleryTrack && !mobileQuery.matches){
      const top=gallery.offsetTop, range=gallery.offsetHeight-window.innerHeight;
      const p=clamp((scrollY-top)/Math.max(range,1));
      const maxX=Math.max(0,galleryTrack.scrollWidth-window.innerWidth+parseFloat(getComputedStyle(galleryTrack).paddingRight||0));
      galleryX=-maxX*p;
      galleryTrack.style.transform=`translate3d(${galleryX.toFixed(1)}px,0,0)`;
      galleryProgress.style.width=`${(p*100).toFixed(1)}%`;
    }
    for(const block of $$('.timeline-block')){
      const rail = block.querySelector('.timeline-rail-progress');
      const wrap=block.querySelector('.timeline-wrap');
      if(!rail||!wrap)continue;
      const rect=wrap.getBoundingClientRect();
      const prog=clamp((window.innerHeight*.67-rect.top) / (rect.height || 1));
      rail.style.height=`${(prog*100).toFixed(1)}%`;
    }
    ticking=false;
  }
  function scheduleScroll(){if(!ticking){requestAnimationFrame(drawScroll);ticking=true;}}
  window.addEventListener('scroll',scheduleScroll,{passive:true});
  window.addEventListener('resize',scheduleScroll,{passive:true});

  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting){target.classList.add('in-view');observer.unobserve(target)}
    });
  },{threshold:.085,rootMargin:'0px 0px -4% 0px'});
  $$('.reveal,.media-reveal').forEach(node=>observer.observe(node));

  // Segment large type by explicit line breaks, keeping real editable/accessibility text.
  $$('[data-split]').forEach(el=>{
    // Do not split spans into individual letters; preserving all content as selectable HTML.
    if(reduceMotion){el.classList.add('in-view');return}
    const content=el.innerHTML;
    const lines=content.split(/<br\s*\/?\s*>/i);
    el.innerHTML=lines.map((line,i)=>`<span class="split-wrap"><span class="split-inner" style="transition-delay:${i*105}ms">${line}</span></span>`).join('<br>');
    el.classList.add('split-ready');
    observer.observe(el);
  });

  function closeMenu(){document.body.classList.remove('menu-open');menu.setAttribute('aria-hidden','true');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Abrir menú');}
  menuToggle?.addEventListener('click',()=>{
    const isOpen=document.body.classList.toggle('menu-open');menuToggle.setAttribute('aria-expanded',String(isOpen));menuToggle.setAttribute('aria-label',isOpen?'Cerrar menú':'Abrir menú');menu.setAttribute('aria-hidden',String(!isOpen));
  });
  menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown', e=>{if(e.key==='Escape')closeMenu()});
  window.addEventListener('resize',()=>{if(!mobileQuery.matches)closeMenu()});

  if(window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduceMotion){
    document.addEventListener('pointermove',e=>{currentPointerX=e.clientX;currentPointerY=e.clientY;cursor.style.opacity='1'},{passive:true});
    document.querySelectorAll('.hover-photo,.gallery-card').forEach(el=>{
      el.addEventListener('pointerenter',()=>cursor.classList.add('active'));
      el.addEventListener('pointerleave',()=>cursor.classList.remove('active'));
    });
    document.addEventListener('pointerleave',()=>cursor.style.opacity='0');
    function pointerLoop(){px=lerp(px,currentPointerX,.16);py=lerp(py,currentPointerY,.16);cursor.style.left=`${px}px`;cursor.style.top=`${py}px`;requestAnimationFrame(pointerLoop)}
    requestAnimationFrame(pointerLoop);
  }

  // Allow swiping through the photo gallery on mobile. Desktop uses a vertical-to-horizontal narrative.
  galleryTrack?.addEventListener('scroll',()=>{
    if(mobileQuery.matches && galleryProgress){
      const max = galleryTrack.scrollWidth - galleryTrack.clientWidth;
      galleryProgress.style.width=`${max > 0 ? 100*galleryTrack.scrollLeft/max : 0}%`;
    }
  },{passive:true});
  // Keep script usable with JS disabled: HTML and all imagery remain visible.
  function start(){
    const ready=()=>{if(reduceMotion){loader.style.display='none'}else{setTimeout(()=>loader.classList.add('done'),750);setTimeout(()=>loader.remove(),1850)}};
    if(document.readyState==='complete')ready();else window.addEventListener('load',ready,{once:true});
    setTimeout(()=>{if(loader?.isConnected)loader.classList.add('done')},3000);
  }
  start();drawScroll();
})();
