const R=document.documentElement;
if('IntersectionObserver'in window){R.classList.add('js');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 document.querySelectorAll('.you,h2,figure').forEach(e=>io.observe(e))}
const links=[...document.querySelectorAll('nav a')],secs=links.map(a=>document.querySelector(a.hash)),sun=document.getElementById('sun');let at=-1;
function mark(){if(!links.length)return;let i=0;secs.forEach((s,k)=>{if(s.getBoundingClientRect().top<innerHeight*.4)i=k});if(i===at)return;at=i;
 links.forEach((a,k)=>{a.classList.toggle('on',k===i);k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
 const a=links[i];sun.style.transform=`translateY(${a.parentNode.offsetTop+a.offsetHeight/2-10}px)`}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',()=>{at=-1;mark()});document.fonts.ready.then(()=>{at=-1;mark()});
const all=document.getElementById('all');if(all)all.onclick=()=>{const o=all.getAttribute('aria-pressed')!=='true';all.setAttribute('aria-pressed',o);all.textContent=o?'Close all the code':'Open all the code';document.querySelectorAll('details').forEach(d=>d.open=o)};
const big=document.getElementById('big');if(big){document.querySelectorAll('.pic').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||!big.showModal)return;e.preventDefault();const i=big.querySelector('img');i.src=a.href;i.alt=a.firstChild.alt;big.showModal()});
big.onclick=()=>big.close()}
