(function(){
  var d=document, h=d.querySelector('header');
  d.documentElement.classList.add('js');
  function onScroll(){ if(h) h.classList.toggle('scrolled', window.scrollY>12); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  // scroll reveal
  var els=[].slice.call(d.querySelectorAll('[data-r]'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el,i){el.style.transitionDelay=((i%4)*70)+'ms';io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});
  // card spotlight
  [].forEach.call(d.querySelectorAll('.prod'),function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');});});
  // close mobile menu on link click
  var nv=d.getElementById('nv'); if(nv) nv.addEventListener('click',function(e){if(e.target.tagName==='A') nv.classList.remove('open');});
})();
