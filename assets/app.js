/* АвтоКоннект — shared front-end behavior (all pages) */
(function(){
  'use strict';

  /* header shadow + scroll progress */
  var header=document.getElementById('header'),progress=document.getElementById('progress');
  function onScroll(){
    var h=document.documentElement;
    if(progress){var sc=h.scrollTop/(h.scrollHeight-h.clientHeight||1);progress.style.width=(sc*100)+'%';}
    if(header)header.classList.toggle('scrolled',h.scrollTop>20);
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* mobile menu */
  var burger=document.getElementById('burger'),mobile=document.getElementById('mobile');
  if(burger&&mobile){
    burger.addEventListener('click',function(){mobile.classList.toggle('open');});
    mobile.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mobile.classList.remove('open');});});
  }

  /* reveal on scroll */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e,i){if(e.isIntersecting){setTimeout(function(){e.target.classList.add('in');},i*55);io.unobserve(e.target);}});
  },{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});

  /* counters */
  function countUp(el){
    var t=parseFloat(el.dataset.count),plain=el.dataset.plain,s=0,step=t/60;
    (function f(){s+=step;if(s>=t){el.textContent=plain?t:Math.round(t).toLocaleString('ru');return;}el.textContent=Math.round(s).toLocaleString('ru');requestAnimationFrame(f);})();
  }
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target);}});},{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});

  /* duplicate marquee track for seamless loop */
  var track=document.getElementById('track');if(track)track.innerHTML+=track.innerHTML;

  /* tabs (catalog) */
  document.querySelectorAll('.tab').forEach(function(t){
    t.addEventListener('click',function(){
      document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active');});
      document.querySelectorAll('.pane').forEach(function(x){x.classList.remove('active');});
      t.classList.add('active');
      var p=document.querySelector('.pane[data-pane="'+t.dataset.tab+'"]');if(p)p.classList.add('active');
    });
  });

  /* cart toast */
  var toastTimer;
  window.cart=function(name){
    var toast=document.getElementById('toast');if(!toast)return;
    document.getElementById('toastText').textContent=name+' — добавлено в заявку';
    toast.classList.add('show');clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){toast.classList.remove('show');},2200);
  };

  /* bento spotlight (optional hover) */
  window.spot=function(e){
    var r=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
    e.currentTarget.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
  };

  /* lead form */
  window.submitLead=function(e){
    e.preventDefault();
    var inner=document.getElementById('formInner'),ok=document.getElementById('formOk');
    if(inner)inner.style.display='none';if(ok)ok.classList.add('show');
    return false;
  };

  /* live telemetry on demo map (runs only where present) */
  var path=document.getElementById('rt'),veh=document.getElementById('veh');
  if(path&&veh){
    var len=path.getTotalLength(),p=0;
    var speedEl=document.getElementById('speed'),fuelEl=document.getElementById('fuel'),
        fuelBar=document.getElementById('fuelbar'),distEl=document.getElementById('dist'),
        coordsEl=document.getElementById('coords');
    var fuel=78,dist=312,baseLat=59.8221,baseLon=30.3915;
    (function frame(){
      p+=0.0016;if(p>1)p=0;
      var pt=path.getPointAtLength(p*len);
      veh.setAttribute('transform','translate('+pt.x+','+pt.y+')');
      var spd=Math.round(48+Math.abs(Math.sin(p*9))*38);
      if(speedEl)speedEl.innerHTML=spd+'<small> км/ч</small>';
      fuel-=0.004;if(fuel<24)fuel=78;
      if(fuelEl)fuelEl.innerHTML=fuel.toFixed(0)+'<small>%</small>';
      if(fuelBar)fuelBar.style.transform='scaleX('+(fuel/100)+')';
      dist+=0.004;if(distEl)distEl.innerHTML=dist.toFixed(0)+'<small> км</small>';
      if(coordsEl)coordsEl.textContent=(baseLat+(pt.y-200)/9000).toFixed(4)+', '+(baseLon+(pt.x-300)/9000).toFixed(4);
      requestAnimationFrame(frame);
    })();
  }
})();
