
const contact=document.querySelector('#contact');
function openContact(subject=''){
 const msg=subject?'Hola Emiliano, vi «'+subject+'» en tu portfolio y me gustaría recibir más información.':'Hola Emiliano, vi tu portfolio y me gustaría consultarte por una solución para mi empresa.';
 document.querySelector('#topic').textContent=subject||'Elegí cómo querés comunicarte conmigo.';
 contact.querySelector('a[href^=mailto]').href='mailto:emilianodelgado.dev@gmail.com?subject='+encodeURIComponent('Consulta sobre '+(subject||'soluciones digitales'))+'&body='+encodeURIComponent(msg);
 const wa=contact.querySelector('a[href*="wa.me"]');if(wa)wa.href='https://wa.me/5492364572198?text='+encodeURIComponent(msg);
 contact.showModal();
}

const baseURL='https://emilianodelgadodev.github.io/';
const local=location.protocol==='file:'||!!document.querySelector('#standalone');
const fallback=JSON.parse(document.querySelector('#fallback').textContent);
async function read(url,defaultValue){
 if(local)return defaultValue;
 try{const r=await fetch(url);if(!r.ok)throw Error();return url.endsWith('.json')?await r.json():await r.text()}catch{return defaultValue}
}
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const arrow='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
const shareIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
const labelsOne={app:'Aplicación',auto:'Automatización',agent:'Agente de IA',integration:'Integración'};
const cases=[];
const root=document.querySelector('.cards'),viewer=document.querySelector('#itView'),backBtn=document.querySelector('#returnDemo');
function add(c,body){
 const card=document.createElement('article');
 card.className='ed';Object.assign(card.dataset,{type:c.tipo,platform:c.plataforma,tech:c.tecnologias.join(' · ')});
 const kind=labelsOne[c.tipo],title=esc(c.titulo);
 card.innerHTML=`<div class="art"><button class="expand" aria-label="Ampliar imagen de ${title}"><img src="${c.portada}" alt="${title}" loading="${cases.length<2?'eager':'lazy'}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6m0-6L4 20m0-6v6h6"/></svg></button></div>
 <div class="copy"><div class="meta"><span class="tag"><img src="${c.icono}" alt="${esc(c.tecnologias[0])}" title="${esc(c.tecnologias[0])}">${kind}</span>${c.ia?'<span class="ai" title="Inteligencia artificial">✦ IA</span>':''}</div>
 <h2>${title}</h2><p>${esc(c.descripcion)}</p><div class="stack">${c.destacadas.map(x=>'<span>'+esc(x)+'</span>').join(' · ')}</div>
 <button aria-haspopup="dialog" aria-controls="${c.id}">Ver solución${arrow}</button></div>
 <dialog class="detail" id="${c.id}" aria-labelledby="title-${c.id}"><header><small>${kind} · ${esc(c.plataforma.replace('Microsoft ',''))}</small><button class="share" title="Compartir solución" aria-label="Compartir solución">${shareIcon}</button><form method="dialog"><button aria-label="Cerrar ficha">×</button></form></header>
 <div class="sharing" hidden><label>Enlace a la ficha<input readonly></label><button class="copyLink">Copiar enlace</button><span role="status"></span></div>
 <section><h2 id="title-${c.id}">${title}</h2>${body.replaceAll('<img ','<img loading="lazy" ')}</section>
 <footer><button class="consult">Consultar por esta solución</button>${c.demo?'<a href="#'+c.demo+'">Abrir demo</a>':''}</footer></dialog>`;
 root.append(card);
 const sheet=card.querySelector('dialog'),hash='#'+c.ruta,box=sheet.querySelector('.sharing'),field=box.querySelector('input'),status=box.querySelector('[role=status]');
 const link=baseURL+hash;
 field.value=link;
 sheet.querySelector('.share').onclick=async()=>{
  if(navigator.share&&matchMedia('(pointer: coarse)').matches){
   try{await navigator.share({title:c.titulo,url:link});return}catch(e){if(e.name==='AbortError')return}
  }
  box.hidden=!box.hidden;if(!box.hidden){field.select();status.textContent=''}
 };
 box.querySelector('button').onclick=async()=>{
  field.select();
  try{await navigator.clipboard.writeText(link);status.textContent='Enlace copiado'}catch{status.textContent=document.execCommand('copy')?'Enlace copiado':'Seleccioná y copiá el enlace'}
 };
 sheet.querySelector('.consult').onclick=()=>openContact(c.titulo);
 card.querySelector('[aria-haspopup]').onclick=()=>location.hash=hash;
 sheet.addEventListener('close',()=>{box.hidden=true;if(location.hash===hash&&!sheet.open)history.replaceState(null,'',location.pathname+location.search)});
 cases.push({sheet,hash,demo:c.demo?'#'+c.demo:null,c});
}
function enlarge(el){
 const img=viewer.querySelector('img');
 img.src=el.src;img.alt=el.alt;viewer.querySelector('b').textContent=el.alt;
 viewer.classList.toggle('portrait',el.naturalHeight>el.naturalWidth);viewer.showModal();viewer.querySelector('div').scrollTo(0,0)
}
let previous='';
function route(){
 if(viewer.open)viewer.close();
 if(contact.open)contact.close();
 const hash=location.hash,active=cases.find(x=>x.demo===hash);
 document.querySelector('main').inert=!!active;
 backBtn.hidden=!active;
 for(const r of cases){
  if(r.sheet.open&&hash!==r.hash)r.sheet.close();
  if(r.frame)r.frame.hidden=r!==active;
 }
 for(const r of cases){
  if(r.hash===hash&&!r.sheet.open){r.sheet.showModal();r.sheet.querySelector('section').scrollTop=0}
  if(active===r){
   if(!r.frame){
    const f=r.frame=document.createElement('iframe');f.title='Demo de '+r.c.titulo;
    const tpl=document.getElementById('demo-'+r.c.id);
    if(tpl)f.srcdoc=tpl.content.textContent;else f.src='soluciones/'+r.c.id+'/demo.html';
    backBtn.after(f);
   }
   backBtn.onclick=()=>{if(previous===r.hash)history.back();else location.replace(r.hash)};
   r.frame.focus();
  }
 }
 previous=hash;
}
async function start(){
 const catalog=await read('catalogo.json',fallback.catalog);
 const bodies=await Promise.all(catalog.map(c=>read('soluciones/'+c.id+'/ficha.html',fallback.bodies[c.id])));
 catalog.forEach((c,i)=>add(c,bodies[i]));
 document.querySelectorAll('.itShot,.expand').forEach(btn=>btn.onclick=()=>enlarge(btn.querySelector('img')));
 document.querySelectorAll('section>img').forEach(img=>{img.tabIndex=0;img.setAttribute('role','button');img.onclick=()=>enlarge(img);img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enlarge(img)}}});
 (()=>{
const get=id=>document.getElementById(id);
const cards=[...document.querySelectorAll('article[data-type]')], sheets=document.querySelector('.sheets'), platform=get('platform'), tech=get('tech'), clear=get('clearFilters'), total=get('total');
const list=(c,key)=>c.dataset[key].split(' · ');
const slug=name=>name==='Microsoft Power Platform'?'power-platform':name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const labels={app:'Aplicaciones',auto:'Automatizaciones',agent:'Agentes de IA',integration:'Integraciones'};
const types=['',...Object.keys(labels).filter(k=>cards.some(c=>c.dataset.type===k))];
const values=(arr,key)=>[...new Set(arr.flatMap(c=>list(c,key)))];
const matches=(arr,key,v)=>v?arr.filter(c=>list(c,key).includes(v)):arr;
function filter(kind,p,t){
 const scope=kind?cards.filter(c=>c.dataset.type===kind):cards;
 const platforms=values(scope,'platform');
 if(!platforms.includes(p)) p='';
 const pool=matches(scope,'platform',p);
 const technologies=values(pool,'tech');
 if(!technologies.includes(t))t='';
 return {kind,p,t,platforms,technologies,visible:matches(pool,'tech',t)};
}
function link({kind,p,t}){
 const u=new URL(location.href); u.hash='';
 for(const [k,v] of [['tipo',labels[kind]],['plataforma',p],['tecnologia',t]]){
  if(v)u.searchParams.set(k,slug(v));else u.searchParams.delete(k);
 }
 return u.href;
}
function choices(el,items,value){
 el.replaceChildren(new Option('Todas',''),...items.map(v=>new Option(v==='Microsoft Power Platform'?'Power Platform':v,v)));
 el.value=value;
}
let current;
function render(state){
 current=state;
 const {kind,p,t,platforms,technologies,visible}=state;
 choices(platform,platforms,p);choices(tech,technologies,t);
 cards.forEach(c=>c.hidden=!visible.includes(c));
 total.textContent=visible.length===1?'1 solución':visible.length+' soluciones';
 clear.hidden=!(kind||p||t);
 for(const a of sheets.children){
  const k=a.dataset.kind;
  a.href=link(filter(k,p,t));
  if(k===kind)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
}
function change(state){
 const href=link(state);
 if(location.href!==href){
  try{history.pushState(null,'',href)}catch(e){if(location.protocol!=='file:')throw e}
 }
 render(state);
}
for(const k of types){
 const a=document.createElement('a');
 a.dataset.kind=k;a.textContent=labels[k]||'Todas';
 a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();change(filter(k,current.p,current.t));
 };
 sheets.append(a);
}
platform.onchange=()=>change(filter(current.kind,platform.value,tech.value));
tech.onchange=()=>change(filter(current.kind,platform.value,tech.value));
clear.onclick=()=>{change(filter('','',''));sheets.firstChild.focus({preventScroll:true})};
function restore(){
 const q=new URLSearchParams(location.search);
 const k=types.find(k=>k&&slug(labels[k])===q.get('tipo'))||'';
 const pick=(key,param)=>values(cards,key).find(v=>slug(v)===q.get(param))||'';
 render(filter(k,pick('platform','plataforma'),pick('tech','tecnologia')));
}
restore();
window.addEventListener('popstate',restore);
window.addEventListener('pageshow',restore);
})();

 window.addEventListener('hashchange',route);route();
}
start();
