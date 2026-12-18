document.documentElement.classList.add('js');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const bar=document.getElementById('bar'),pars=[...document.querySelectorAll('.par')],hb=document.querySelector('.hero .bg');
function onScroll(){const h=document.documentElement;if(bar)bar.style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+'%';
 if(rm)return;if(hb)hb.style.transform=`scale(1.08) translateY(${scrollY*.12}px)`;
 pars.forEach(p=>{const r=p.parentElement.getBoundingClientRect();p.style.transform=`translateY(${r.top*-.08}px)`});}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const nd=document.getElementById('nd');
if(nd){const setNd=a=>nd.style.transform=`rotate(${a}deg)`;
 addEventListener('pointermove',e=>{if(rm)return;const r=nd.ownerSVGElement.getBoundingClientRect();setNd(Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI+90)});
 if(!rm){let t=0;(function s(){if(!matchMedia('(pointer:fine)').matches){t+=.01;setNd(Math.sin(t+scrollY/300)*40)}requestAnimationFrame(s)})()}}
const ticks=document.getElementById('ticks');
if(ticks){let tk='';for(let i=0;i<48;i++){const a=i*7.5,l=i%6?5:12;tk+=`<line x1="150" y1="14" x2="150" y2="${14+l}" stroke="#d9a35b" stroke-width="${i%6?1:2}" transform="rotate(${a} 150 150)"/>`}ticks.innerHTML=tk;
 const frag=document.getElementById('frag'),n2=document.getElementById('needle2'),bs=[...document.querySelectorAll('.b')];
 bs.forEach((b,i)=>b.addEventListener('click',()=>{n2.style.transform=`rotate(${i*90}deg)`;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));
  frag.querySelector('.mono').textContent=b.dataset.title;frag.querySelector('.ft').textContent=b.dataset.text}))}
