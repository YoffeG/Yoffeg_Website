(() => {
 const scene = document.querySelector('.ocean-scene');
 const player = scene.querySelector('video');
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
 const root = document.documentElement;
 let travel = 0, range = 0;
 function place() {
   if (range > 0) scene.style.setProperty('--offset', -travel * Math.min(1,Math.max(0,window.scrollY / range)) + 'px');
 }
 function play() {
   if (reduced.matches || !scene.classList.contains('track')) {
     player.pause();
     scene.classList.remove('playing','fallback');
     return;
   }
   if (!player.src) player.src = player.dataset.src;
   player.muted = true;
   player.play().catch(() => {
     if (!reduced.matches && player.paused) scene.classList.add('fallback');
   });
 }
 player.addEventListener('playing', () => {
   if (!reduced.matches) {
     scene.classList.remove('fallback');
     scene.classList.add('playing');
   }
 });
 reduced.addEventListener('change',play);
 function measure() {
   range = document.body.offsetHeight - innerHeight;
   travel = root.clientWidth * 1962 / 801 - innerHeight;
   scene.classList.toggle('track', range > 0 && travel > 0);
   place();
   play();
 }
 window.addEventListener('scroll',place,{passive:true});
 window.addEventListener('resize',measure);
 window.addEventListener('load',measure);
 new ResizeObserver(measure).observe(document.body);
 measure();
})();
