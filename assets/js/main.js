(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var F=0,C=0;var FILL=[['Pork and cabbage',[['Minced pork',.55],['Napa cabbage',.3],['Spring onion',.06],['Ginger',.03],['Soy and sesame oil',.06]]],['Chicken and ginger',[['Minced chicken',.6],['Spring onion',.15],['Ginger',.06],['Mushrooms',.13],['Soy and sesame oil',.06]]],['Mushroom and tofu',[['Firm tofu',.4],['Mushrooms',.35],['Carrot',.12],['Spring onion',.07],['Soy and sesame oil',.06]]],['Prawn and chive',[['Chopped prawns',.6],['Garlic chives',.28],['Ginger',.04],['Water chestnut',.04],['Soy and sesame oil',.04]]]];
var CK=[['Pan fry','Fry 2 minutes until golden, add a splash of water, cover and steam 6 minutes'],['Steam','Steam in a lined basket over boiling water for 10 minutes'],['Boil','Boil until they float, then 1 to 2 minutes more']];
function dp(){var g=+$('dp-g').value,n=+$('dp-n').value;$('dp-gv').textContent=g;$('dp-nv').textContent=n;var t=g*n,fl=Math.round(t*6.5),w=Math.round(t*3.5),fi=Math.round(t*12);$('dp-t').textContent=t;$('dp-fl').textContent=fl>=1000?(fl/1000).toFixed(2)+' kg':fl+' g';$('dp-w').textContent=w+' ml';$('dp-fi').textContent=fi>=1000?(fi/1000).toFixed(2)+' kg':fi+' g';
 var show=Math.min(t,60);$('dp-tray').innerHTML=Array(show+1).join('0').split('').map(function(_,i){return '<i'+(i%n===0?' class="x"':'')+' style="animation-delay:'+(i*12)+'ms"></i>';}).join('');
 $('dp-l').innerHTML=FILL[F][1].map(function(x){return '<li><span>'+x[0]+'</span><b>'+Math.round(fi*x[1])+' g</b></li>';}).join('')+'<li><span>'+CK[C][0]+'</span><b>'+CK[C][1]+'</b></li><li><span>Batches</span><b>'+Math.ceil(t/(C===1?20:C===0?15:25))+' rounds</b></li>';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('dp-g')){$('dp-g').addEventListener('input',dp);$('dp-n').addEventListener('input',dp);grp('dp-f',function(v){F=+v;},dp);grp('dp-c',function(v){C=+v;},dp);dp();}
var B=0;var BR=[{n:['Chicken shoyu','Chicken paitan','Rich chicken paitan'],t:[60,150,300],col:['#E8B964','#E9C98E','#EFD9AE'],ing:[['Chicken wings and backs',350],['Onion',60],['Ginger',15],['Garlic',10],['Kombu',5]],top:'Soft egg, spring onion, nori'},
 {n:['Light pork broth','Pork bone broth','Creamy tonkotsu'],t:[180,480,720],col:['#E6D2AC','#EEE0C6','#F6EEDF'],ing:[['Pork bones',500],['Onion',60],['Garlic',15],['Ginger',15],['Spring onion',20]],top:'Chashu pork, bamboo shoots, black garlic oil'},
 {n:['Light miso','Miso','Spicy rich miso'],t:[30,45,60],col:['#C98E4A','#B5763A','#A35A2E'],ing:[['Vegetable or chicken stock',400],['Miso paste',35],['Sesame paste',10],['Garlic',8],['Chilli bean paste',6]],top:'Sweetcorn, butter, bean sprouts'},
 {n:['Clear vegetable','Roasted vegetable','Rich mushroom'],t:[40,75,120],col:['#D9B26A','#C99A50','#8E6A3A'],ing:[['Onion',80],['Carrot',80],['Dried shiitake',15],['Kombu',5],['Celery',40]],top:'Tofu, greens, sesame seeds'}];
function br(){var r=+$('br-r').value,s=+$('br-s').value,b=BR[B];$('br-rv').textContent=['Light','Medium','Rich'][r-1];$('br-sv').textContent=s;$('br-n').textContent=b.n[r-1];var t=b.t[r-1];$('br-t').textContent='Simmer '+(t>=60?Math.floor(t/60)+' hour'+(t>=120?'s':'')+(t%60?' '+t%60+' minutes':''):t+' minutes');$('br-soup').setAttribute('fill',b.col[r-1]);
 var m=1+(r-2)*.25;$('br-l').innerHTML=b.ing.map(function(x){var q=Math.round(x[1]*s*m);return '<li><span>'+x[0]+'</span><b>'+(q>=1000?(q/1000).toFixed(2)+' kg':q+' g')+'</b></li>';}).join('')+'<li><span>Water</span><b>'+(0.5*s*(r===3?1.4:1)).toFixed(1)+' litres</b></li><li><span>Toppings</span><b>'+b.top+'</b></li>';
 $('br-top').innerHTML=[[70,70,'#FFF4E0'],[90,74,'#F2B134'],[150,72,'#2F8F6F'],[170,80,'#2F8F6F'],[120,86,'#3A2A27']].map(function(c,i){return '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+(i<2?10:6)+'" fill="'+c[2]+'"/>';}).join('');}
if($('br-r')){$('br-r').addEventListener('input',br);$('br-s').addEventListener('input',br);grp('br-b',function(v){B=+v;},br);br();}
})();
