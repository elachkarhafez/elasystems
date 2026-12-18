(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const d=document,b=d.body;
b.insertAdjacentHTML('afterbegin','<div class="aurora" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div><div class="progress" aria-hidden="true"></div>');
const bar=d.querySelector('.progress');
addEventListener('scroll',()=>{const h=d.documentElement;bar.style.transform=`scaleX(${h.scrollTop/((h.scrollHeight-h.clientHeight)||1)})`},{passive:true});
// split headline into words
d.querySelectorAll('h1').forEach(h=>{h.classList.add('split');const words=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',h.textContent.trim());
h.innerHTML=words.map((w,i)=>`<span class="w" aria-hidden="true"><span style="transition-delay:${i*55}ms">${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span></span>`).join(' ');
requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('in')))});
// reveal on scroll
const sel='header .lead,header .tags,header .btn,header .ghost,header .crumbs,section h2,section .lead,.shots>*,ul.built li,.more li,.card,.svc>div,.steps li,.faq details,form';
const els=[...d.querySelectorAll(sel)];
els.forEach(e=>{e.setAttribute('data-r','')});
d.querySelectorAll('ul.built li').forEach(li=>li.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>'));
const groups=new Map();
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,p=el.parentElement;const n=(groups.get(p)||0);groups.set(p,n+1);
el.style.transitionDelay=Math.min(n,8)*80+'ms';el.classList.add('in');setTimeout(()=>el.style.transitionDelay='',1600);io.unobserve(el);setTimeout(()=>groups.set(p,Math.max(0,(groups.get(p)||1)-1)),700)})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(e=>io.observe(e));
if(reduce)return;
// tilt + glare
const tilt=(el,max)=>{el.insertAdjacentHTML('beforeend','<span class="glare" aria-hidden="true"></span>');
el.addEventListener('pointermove',ev=>{const r=el.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
el.style.transform=`rotateY(${(x-.5)*max}deg) rotateX(${(.5-y)*max}deg) translateZ(0)`;el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%')});
el.addEventListener('pointerleave',()=>{el.style.transform=''})};
d.querySelectorAll('.laptop,.phone').forEach(e=>tilt(e,10));
d.querySelectorAll('.card a,.more a').forEach(e=>tilt(e,8));
// scroll parallax on device frames
const lap=d.querySelector('.laptop'),ph=d.querySelector('.phone');
if(lap&&ph&&matchMedia('(min-width:701px)').matches)addEventListener('scroll',()=>{const r=lap.getBoundingClientRect(),t=(innerHeight-r.top)/(innerHeight+r.height);if(t<0||t>1)return;
ph.parentElement.style.translate=`0 ${(.5-t)*90}px`;lap.parentElement.style.transform=`rotateX(${(.5-t)*10}deg)`},{passive:true});
// magnetic buttons
d.querySelectorAll('.btn').forEach(bt=>{bt.addEventListener('pointermove',ev=>{const r=bt.getBoundingClientRect();bt.style.transform=`translate(${(ev.clientX-r.left-r.width/2)*.25}px,${(ev.clientY-r.top-r.height/2)*.35}px)`});
bt.addEventListener('pointerleave',()=>bt.style.transform='')});
})();
