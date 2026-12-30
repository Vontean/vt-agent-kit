(() => {
const links=[...document.querySelectorAll('.nav-link')];
const sections=[...document.querySelectorAll('main>section')];
const menu=document.getElementById('menu-btn');
const sidebar=document.getElementById('sidebar');
const mobileQuery=matchMedia('(max-width: 900px)');
function syncSidebar(){sidebar.inert=mobileQuery.matches&&!document.body.classList.contains('menu-open');}
function closeMenu(){document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');syncSidebar();}
menu.addEventListener('click',()=>{const open=document.body.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));syncSidebar();if(open)links[0]?.focus();});
document.getElementById('backdrop').addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open')){closeMenu();menu.focus();}});
mobileQuery.addEventListener('change',closeMenu);syncSidebar();
document.querySelectorAll('#sidebar a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{closeMenu();if(mobileQuery.matches){const el=document.querySelector(a.getAttribute('href'));el.setAttribute('tabindex','-1');el.focus({preventScroll:true});}}));
let ticking=false;
function setCurrent(){let current=sections[0];for(const s of sections)if(s.getBoundingClientRect().top<180)current=s;if(!current)return;
if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)current=sections.at(-1);links.forEach(a=>{const active=a.dataset.section===current.id;a.classList.toggle('active',active);a.parentElement.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});ticking=false;}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(setCurrent);ticking=true;}},{passive:true});setCurrent();


})();
