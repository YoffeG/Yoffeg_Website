(() => {
 const scene = document.querySelector('.ocean-scene');
 const root = document.documentElement;
 let travel = 0, range = 0;
 function place() {
   if (range > 0) scene.style.setProperty('--offset', -travel * Math.min(1,Math.max(0,window.scrollY / range)) + 'px');
 }
 function measure() {
   range = root.scrollHeight - innerHeight;
   travel = root.clientWidth * 1962 / 801 - innerHeight;
   scene.classList.toggle('track', range > 0 && travel > 0);
   place();
 }
 window.addEventListener('scroll',place,{passive:true});
 window.addEventListener('resize',measure);
 window.addEventListener('load',measure);
 new ResizeObserver(measure).observe(document.body);
 measure();
})();
