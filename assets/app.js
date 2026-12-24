const pages=[...document.querySelectorAll('.page')];
function navigate(){let id=location.hash.slice(1)||'inicio';if(!pages.some(p=>p.id===id))id='inicio';pages.forEach(p=>p.hidden=p.id!==id);document.querySelectorAll('nav a').forEach(a=>{let active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.title=(id==='inicio'?'Martín Reiris':document.getElementById(id).querySelector('h1').textContent+' · Martín Reiris');window.scrollTo(0,0)}
window.addEventListener('hashchange',navigate);navigate();
const search=document.getElementById('search'),year=document.getElementById('year'),pubs=[...document.querySelectorAll('.publication')];
function filter(){let q=search.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),n=0;pubs.forEach(p=>{p.hidden=!(p.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q)&&(!year.value||year.value===p.dataset.year));if(!p.hidden)n++});document.getElementById('count').textContent=n+(document.documentElement.lang==='en'?' publications':' publicaciones');document.getElementById('empty').hidden=n!==0}
search.addEventListener('input',filter);year.addEventListener('change',filter);filter();
try{document.body.classList.toggle('dark',localStorage.getItem('theme-geist')!=='light')}catch(e){}
document.getElementById('theme').addEventListener('click',()=>{document.body.classList.toggle('dark');try{localStorage.setItem('theme-geist',document.body.classList.contains('dark')?'dark':'light')}catch(e){}});

// Assemble email links in the browser to limit basic address harvesting.
document.querySelectorAll('[data-email]').forEach(link=>{const address=atob(link.dataset.email);link.href='mailto:'+address;if(link.dataset.emailLabel!=='Contacto')link.textContent=address;link.removeAttribute('data-email');link.removeAttribute('data-email-label')});

// Preserve the current section when switching languages.
document.querySelectorAll('[data-language]').forEach(link=>{const selected=link.dataset.language===document.documentElement.lang;if(selected)link.setAttribute('aria-current','true');const update=()=>{link.href=(link.dataset.language==='en'?'en.html':'index.html')+location.hash};update();window.addEventListener('hashchange',update)});
