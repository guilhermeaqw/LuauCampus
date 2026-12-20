
const $=id=>document.getElementById(id),root=document.documentElement
let dark=false,font=18
function apply(){root.classList.toggle('dark',dark);root.style.setProperty('--size',font+'px');$('theme').setAttribute('aria-pressed',dark)}
function size(n){font=Math.max(16,Math.min(26,font+n));apply()}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const mods=[...document.querySelectorAll('.mod')]
function route(){const id=location.hash.slice(1),d=$(id);if(!d)return;if(d.matches('details')){d.open=true;d.scrollIntoView()}document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(d.closest('article')||d).id))}
addEventListener('hashchange',route);route()
$('q').oninput=()=>{
const s=norm($('q').value.trim()),out=$('hits');out.replaceChildren();if(!s)return
const match=t=>s.length<=2?norm(t).split(/[^a-z0-9]/).includes(s):norm(t).includes(s)
for(const m of mods){let l=[...m.querySelectorAll('li')].filter(o=>match(o.textContent))
if(!l.length&&!match(m.textContent))continue
let a=document.createElement('a');a.href='#'+m.id;a.textContent=m.querySelector('summary').innerText+(l.length?' · '+l.map(o=>o.textContent).join(' • '):'')
a.onclick=()=>{m.open=true;setTimeout(()=>m.scrollIntoView(),0)};out.append(a)}
if(!out.children.length)out.textContent='Nenhum módulo encontrado. Tente um termo mais curto.'
}
let opened;onbeforeprint=()=>{opened=mods.filter(m=>m.open);mods.forEach(m=>m.open=true)};onafterprint=()=>mods.forEach(m=>m.open=opened.includes(m))

// Delegação para os controles das páginas renderizadas dinamicamente.
function campusAction(event) {
 const control=event.target.closest('[data-'+event.type+']')
 if(!control)return
 switch(control.dataset[event.type]){
  case 'size0': size(-2); break
  case 'size1': size(2); break
  case 'dark2': dark=!dark;apply(); break
 }
}
for(const type of ['click','change','input'])document.addEventListener(type,campusAction)
