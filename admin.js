/* The site editor at ericmosheim.com/admin.
   It changes a copy of data.js in this browser, shows it live, and saves it to GitHub when you press Publish.
   render.js supplies the templates, so the editor always follows the real layouts. */
const REPO='ericmosheim/ericmosheim.github.io',BRANCH='main';
const FIRST='2026-12-29T23:06:39Z'; /* when data.js took the shape this editor reads */
const REAL=/(^|\.)ericmosheim\.com$|\.github\.io$|^localhost$/.test(location.hostname);
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const clone=x=>JSON.parse(JSON.stringify(x)),e=esc;
const panel=$('#panel'),see=$('#see'),ask=$('#ask');
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const TAKEN=['about','admin','index','404','img','fonts','new-project'];
let data,base='',sha='',header='',pending={},screen={name:'projects'},sel=null,size=innerWidth<=900?'phone':'computer',live=false;

/* ---------- small helpers ---------- */
const get=p=>p.split('.').reduce((o,k)=>o==null?o:o[k],data);
const put=(p,v)=>{const k=p.split('.'),l=k.pop();k.reduce((o,x)=>o[x],data)[l]=v};
const slugify=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const url=s=>pending[s]?pending[s].url:s;
const isNew=i=>!JSON.parse(base).items.some(x=>x.slug===i.slug);
const item=()=>data.items.find(i=>i.slug===screen.slug);
const seasonOf=d=>{const [y,m]=d.split('-');return ['Winter','Spring','Summer','Fall'][Math.floor(m%12/3)]+' '+y};
const video=s=>/\.mp4$/.test(s);
const refresh=()=>use(shown());
/* the project being edited is always visible in the preview, even when it's hidden from the site */
const shown=()=>({...data,items:data.items.map(i=>i.slug===screen.slug&&screen.name==='project'?{...i,hidden:false,title:i.title||'Untitled'}:i)});

/* ---------- drafts stay in this browser until they're published ---------- */
const store=(mode,fn)=>new Promise((ok,no)=>{const o=indexedDB.open('site-editor',1);o.onupgradeneeded=()=>o.result.createObjectStore('s');o.onerror=()=>no(o.error);o.onsuccess=()=>{const t=o.result.transaction('s',mode),q=fn(t.objectStore('s'));t.oncomplete=()=>ok(q.result);t.onerror=()=>no(t.error)}});
let saving=0,unsaved=false;
addEventListener('beforeunload',x=>{if(unsaved)x.preventDefault()});
function keep(){unsaved=true;clearTimeout(saving);saving=setTimeout(()=>{
  const files={};for(const k in pending)files[k]={blob:pending[k].blob,ratio:pending[k].ratio};
  (dirty()?store('readwrite',s=>s.put({data,base,sha,header,files},'draft')):store('readwrite',s=>s.delete('draft'))).catch(()=>{}).then(()=>{unsaved=false});
},120)}
const dirty=()=>JSON.stringify(data)!==base;

/* ---------- GitHub ---------- */
const box=k=>{try{return localStorage.getItem(k)||sessionStorage.getItem(k)||''}catch(x){return ''}};
let key=box('site-key');
class Trouble extends Error{}
async function api(path,body,method){
  let r;
  try{r=await fetch(`https://api.github.com/repos/${REPO}/${path}`,{method:method||(body?'POST':'GET'),cache:'no-store',headers:{Accept:'application/vnd.github+json',...(key?{Authorization:'Bearer '+key}:{})},body:body&&JSON.stringify(body)})}
  catch(x){throw new Trouble('GitHub can’t be reached. Check your connection and try again. Your changes are safe in this browser.')}
  if(r.ok)return r.json();
  if(r.status===401)throw Object.assign(new Trouble('Your key has expired or was deleted. Make a new one to keep publishing.'),{key:1});
  if(r.status===403||r.status===404)throw Object.assign(new Trouble(body?'This key isn’t allowed to change the site. Make a new one, and check that it covers ericmosheim.github.io.':'GitHub turned the request down. Try again in a few minutes.'),{key:!!body});
  throw Object.assign(new Trouble('GitHub couldn’t save that. Try again in a minute. Your changes are safe in this browser.'),{status:r.status});
}
const text64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const to64=b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]);f.onerror=no;f.readAsDataURL(b)});
function read(text){
  const at=text.indexOf('window.SITE_DATA');
  try{const d=JSON.parse(text.slice(text.indexOf('{',at)).trim().replace(/;$/,''));if(!d.site.theme||!d.items)throw 0;return {data:d,header:text.slice(0,at)}}
  catch(x){throw new Trouble('data.js has a typing mistake in it, usually a missing comma or quotation mark, so the editor can’t open it. The last change made outside the editor is the likely cause.')}
}
async function latest(){
  if(REAL)try{const f=await api(`contents/data.js?ref=${BRANCH}`);return {...read(text64(f.content)),sha:f.sha}}catch(x){if(!(x instanceof Trouble)||/typing mistake/.test(x.message))throw x;if(x.key){key='';return latest()}}
  return {...read(await (await fetch(REAL?'data.js?t='+Date.now():'data.js')).text()),sha:''};
}

/* ---------- live preview ---------- */
const pageOf=()=>({project:screen.slug,home:'',about:'about'})[screen.name];
let ready=false,sending=0,next;
function show(go){
  if(typeof go==='string')next=go;
  if(!ready)return;clearTimeout(sending);
  sending=setTimeout(()=>{
    const photos={},sizes={};for(const k in pending){photos[k]=pending[k].url;if(pending[k].ratio)sizes[k]=pending[k].ratio}
    go=next;next=undefined;
    see.contentWindow.postMessage({data:shown(),photos,sizes,go},location.origin==='null'?'*':location.origin);
  },typeof go==='string'?0:120);
}
addEventListener('message',x=>{
  if(x.source!==see.contentWindow||!x.data)return;
  if(x.data.ready){ready=true;return show(pageOf()||'')}
  /* clicking around in the preview opens the matching page here */
  const at=x.data.at;if(typeof at!=='string'||at===pageOf()||next!==undefined)return;
  if(screen.name==='look')return;
  if(at==='')open_('home',null,true);else if(at==='about')open_('about',null,true);else if(data.items.some(i=>i.slug===at))open_('project',at,true);
});
function fit(){
  const f=$('#frame'),w=f.clientWidth,h=f.clientHeight;if(!w)return;
  if(size==='phone'){const s=Math.min(1,(h-14)/844,(w-20)/390);see.style.cssText=`width:390px;height:${Math.min(844,(h-14)/s)}px;transform:scale(${s});left:${(w-390*s)/2}px`}
  else{const s=Math.min(1,w/1320),W=w/s;see.style.cssText=`width:${W}px;height:${h/s}px;transform:scale(${s});left:0;box-shadow:none`}
}
new ResizeObserver(fit).observe($('#frame'));

/* ---------- after any change ---------- */
function changed(repaint){refresh();show();keep();status();if(repaint)paint()}
function status(t){
  const d=dirty();$('#publish').disabled=!d||live==='busy';
  $('#status').textContent=t||(d?'Not published yet':live||'Everything is published');
}
function open_(name,slug,quiet){
  screen={name,slug};sel=null;refresh();paint(true);
  if(!quiet)show(pageOf());
}
function paint(top){
  const y=top?0:panel.scrollTop,f=document.activeElement,k=f&&panel.contains(f)&&(f.dataset.p?`[data-p="${f.dataset.p}"]`:f.dataset.id?`[data-id="${CSS.escape(f.dataset.id)}"]`:'');
  $$('nav [data-open]').forEach(b=>b.dataset.open===screen.name||(b.dataset.open==='projects'&&screen.name==='project')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  panel.innerHTML=SCREENS[screen.name]();panel.scrollTop=y;
  $$('textarea',panel).forEach(grow);if(k){const n=$(k,panel);n&&n.focus({preventScroll:true})}
}
const grow=t=>{if(!CSS.supports('field-sizing','content')){t.style.height='auto';t.style.height=t.scrollHeight+4+'px'}};

/* ---------- form pieces ---------- p is where the value lives in data.js */
const field=(label,p,o={})=>`<label>${label}${o.hint?`<span class="hint">${o.hint}</span>`:''}<input data-p="${p}" value="${e(get(p)||'')}"${o.max?` maxlength="${o.max}"`:''}${o.place?` placeholder="${e(o.place)}"`:''} autocomplete="off"></label>`;
const words=(label,p,o={})=>{const v=get(p);return `<label>${label}${o.hint?`<span class="hint">${o.hint}</span>`:''}<textarea data-p="${p}"${Array.isArray(v)?' data-as="paras"':''} class="${o.tall?'tall':''}">${e(Array.isArray(v)?v.join('\n\n'):v||'')}</textarea></label>${o.link===false?'':`<button type="button" class="small" data-do="link" data-for="${p}">Add a link to selected words</button>`}`};
const specs=p=>`<div class="rows">${get(p).map((s,k)=>`<div class="pairrow"><input data-p="${p}.${k}.0" value="${e(s[0])}" aria-label="Name" placeholder="Materials"><input data-p="${p}.${k}.1" value="${e(s[1])}" aria-label="Detail" placeholder="Walnut, Steel"><button type="button" class="x" data-do="unrow" data-path="${p}" data-k="${k}" aria-label="Remove ${e(s[0]||'line')}">×</button></div>`).join('')}</div><button type="button" class="small" data-do="row" data-path="${p}">Add a line</button>`;
const part=(t,h,body)=>`<section class="part"><h2>${t}</h2>${h?`<p class="hint">${h}</p>`:''}${body}</section>`;
const upload=(what,label,more='')=>`<div class="drop" data-drop="${what}"><label class="line">${label}<input type="file" data-files="${what}" ${more}></label><span class="hint">or drop ${/multiple/.test(more)?'them':'it'} here</span></div>`;

/* ---------- photos arranged as they sit on the page ---------- */
const pic=s=>video(s)?`<video src="${url(s)}#t=0.1" muted preload="metadata"></video>`:`<img src="${url(s)}" alt="" loading="lazy">`;
const tile=(kind,id,src,r,label,o='')=>`<button type="button" class="t${sel&&sel.kind===kind&&sel.id===id?' on':''}" draggable="true" data-kind="${kind}" data-id="${e(id)}" style="--r:${r}" aria-label="${e(label||ALT[src]||'Photo')}"${o}>${pic(src)}${label?`<em>${e(label)}</em>`:''}</button>`;
function board(kind,rows,one){
  const wide=x=>Array.isArray(x)?1/x.reduce((t,y)=>t+1/one(y).r,0):one(x).r,t=x=>{const o=one(x);return tile(kind,x,o.src,o.r,o.label)};
  const gap=n=>`<div class="gap" data-gap="${n}" data-kind="${kind}"></div>`;
  return `<div class="board">${gap(0)}${rows.map((r,n)=>`<div class="brow">${r.map(x=>`<div class="bcol" style="--r:${wide(x)}">${[].concat(x).map(t).join('')}</div>`).join('')}</div>${gap(n+1)}`).join('')}</div>`;
}
const spot=(rows,id)=>{for(let r=0;r<rows.length;r++)for(let c=0;c<rows[r].length;c++){const x=rows[r][c];if(x===id)return [r,c,-1];if(Array.isArray(x)&&x.includes(id))return [r,c,x.indexOf(id)]}};
const take=(rows,id)=>{const a=spot(rows,id);if(!a)return;const [r,c,k]=a;if(k<0)rows[r].splice(c,1);else rows[r][c].splice(k,1)};
const tidy=rows=>rows.map(r=>r.map(x=>Array.isArray(x)&&x.length===1?x[0]:x).filter(x=>!Array.isArray(x)||x.length)).filter(r=>r.length);
function shift(rows,id,op){
  const [r,c,k]=spot(rows,id),row=rows[r];
  if(op==='left'){if(k>=0){take(rows,id);row.splice(c,0,id)}else if(c)[row[c-1],row[c]]=[row[c],row[c-1]];else if(r){take(rows,id);rows[r-1].push(id)}}
  if(op==='right'){if(k>=0){take(rows,id);row.splice(c+1,0,id)}else if(c<row.length-1)[row[c+1],row[c]]=[row[c],row[c+1]];else if(rows[r+1]){take(rows,id);rows[r+1].unshift(id)}}
  if(op==='up'){if(k>0)[row[c][k-1],row[c][k]]=[row[c][k],row[c][k-1]];else{take(rows,id);if(r&&rows[r-1].length<4)rows[r-1].push(id);else rows.unshift([id])}}
  if(op==='down'){if(k>=0&&k<row[c].length-1)[row[c][k+1],row[c][k]]=[row[c][k],row[c][k+1]];else{take(rows,id);if(rows[r+1]&&rows[r+1].length<4)rows[r+1].unshift(id);else rows.push([id])}}
  if(op==='alone'){take(rows,id);rows.splice(r+1,0,[id])}
  if(op==='stack'&&k<0&&c){const p=row[c-1];row.splice(c,1);row[c-1]=[].concat(p,id)}
}
const moves=(rows,id)=>{const [r,c,k]=spot(rows,id);return `<div class="acts">${[['left','Left'],['right','Right'],['up','Up'],['down','Down'],['alone','Own row']].map(([a,b])=>`<button type="button" class="small" data-do="move" data-op="${a}">${b}</button>`).join('')}${k>=0?'<button type="button" class="small" data-do="move" data-op="right">Unstack</button>':`<button type="button" class="small" data-do="move" data-op="stack"${c?'':' disabled'}>Stack under the one before</button>`}</div>`};
/* writes the current automatic layout down before changing it */
function plan(i,fn){
  const l=clone(layout(i)),p={lead:l.lead,side:l.side,rows:l.rows};for(const k of ['lit','aside','beside'])if(l[k])p[k]=l[k];
  fn(p);p.rows=tidy(p.rows);i.plan=p;
}

/* ---------- screens ---------- */
const SCREENS={
projects(){
  const all=[...data.items].sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);
  return `<div class="top"><h1>Projects</h1><button type="button" class="go" data-do="new">New project</button></div>
  <ul class="list">${all.map(i=>{const s=(i.card||{}).src||cover(i);return `<li><button type="button" data-project="${e(i.slug)}">${s&&!video(s)?`<img src="${url(s)}" alt="">`:'<span class="none"></span>'}<b>${e(i.title||'Untitled')}</b><span>${i.hidden?'Hidden':i.date.slice(0,4)}</span></button></li>`}).join('')}</ul>`;
},
project(){
  const i=item(),n=data.items.indexOf(i),p=`items.${n}`,[y,m]=i.date.split('-'),now=new Date().getFullYear(),years=[];for(let k=now+1;k>=2015;k--)years.push(k);
  return `<div class="top"><h1>${e(i.title||'New project')}</h1><button type="button" class="small" data-open="projects">All projects</button></div>
  ${field('Title',p+'.title',{place:'What is it called?'})}<p class="hint">Address: ericmosheim.com/${e(i.slug)}</p>
  <div class="two"><label>Month<select data-date="m">${MONTHS.map((x,k)=>`<option value="${String(k+1).padStart(2,'0')}"${+m===k+1?' selected':''}>${x}</option>`).join('')}</select></label><label>Year<select data-date="y">${years.map(x=>`<option${+y===x?' selected':''}>${x}</option>`).join('')}</select></label></div>
  ${field('Date shown on the page',p+'.season',{place:'Winter 2026'})}<p class="hint">The month and year only set the order.</p>
  ${words('Text',p+'.text',{tall:1,hint:'Leave an empty line between paragraphs.'})}
  <label class="check"><input type="checkbox" data-p="${p}.opening"${i.opening?' checked':''}><span>Make the first paragraph a large opening line</span></label>
  ${part('Details','',specs(p+'.specs'))}
  ${i.page?strips(i,p):photos(i)}
  ${part('On the site','',`<label class="check"><input type="checkbox" data-hide${i.hidden?'':' checked'}><span>Show this project on the site</span></label><button type="button" class="small bad" data-do="delete">Delete this project</button>`)}`;
},
home(){
  const rows=wall(),one=s=>{const i=data.items.find(x=>x.slug===s),c=cardOf(i);return {src:c.src,r:c.shape,label:i.title}},i=sel&&sel.kind==='wall'&&data.items.find(x=>x.slug===sel.id);
  let t='';
  if(i){
    const c=cardOf(i),list=i.images.map(x=>x.src).filter(s=>!video(s)),pick=(what,on,extra='')=>`<div class="pick">${[...new Set([...list,...(extra?[extra]:[])])].map(s=>`<button type="button" data-do="${what}" data-src="${e(s)}" aria-pressed="${s===on}" aria-label="${e(ALT[s]||'Photo')}"><img src="${url(s)}" alt=""></button>`).join('')}</div>`;
    const auto=!(i.card||{}).shape,shape=(i.card||{}).shape,opts=[['','As photographed'],[.8,'Tall'],[1,'Square'],[1.5,'Wide']];if(shape&&!opts.some(o=>o[0]===shape))opts.push([shape,'Custom']);
    t=`<div class="tools"><h2>${e(i.title)}</h2>${moves(rows,i.slug)}<p class="field">Photo here</p>${pick('card',c.src)}<label>Shape<select data-shape>${opts.map(o=>`<option value="${o[0]}"${(auto&&o[0]==='')||o[0]===shape?' selected':''}>${o[1]}</option>`).join('')}</select></label><p class="field">Photo when its name is hovered</p>${pick('hover',i.hover||cover(i),i.hover)}</div>`;
  }
  return `<h1>Home</h1>${words('Statement','site.statement',{link:false})}
  ${part('Photos','Drag to rearrange, or select one to change it.',board('wall',rows,one)+t)}
  ${part('For Google','',words('Description in search results','site.description',{link:false}))}`;
},
about(){
  const a=data.site.about,pro=data.items.filter(i=>!i.hidden);
  return `<h1>About</h1>${words('Opening statement','site.about.statement')}${words('More','site.about.bio')}
  ${part('Portrait','',`<div class="big">${pic(a.portrait)}</div>${upload('portrait','Choose a new photo','accept="image/*"')}`)}
  ${part('Details','',specs('site.about.specs')+field('Email','site.email')+field('Instagram link','site.instagram'))}
  ${part('Exhibitions','Newest first.',`<button type="button" class="line" data-do="exhibition" style="margin-top:12px">Add an exhibition</button><div style="margin-top:14px">${a.exhibitions.map((x,k)=>{const p=`site.about.exhibitions.${k}`;return `<div class="show"><div class="two" style="grid-template-columns:1fr 3fr">${field('Year',p+'.year')}${field('Title',p+'.title')}</div>${field('Where',p+'.place')}${field('Note',p+'.note',{place:'Optional'})}<label>Links to<select data-p="${p}.project"><option value="">Nothing</option>${pro.map(i=>`<option value="${e(i.slug)}"${i.slug===x.project?' selected':''}>${e(i.title)}</option>`).join('')}</select></label><div class="acts"><button type="button" class="small" data-do="exup" data-k="${k}"${k?'':' disabled'}>Move up</button><button type="button" class="small" data-do="exdown" data-k="${k}"${k<a.exhibitions.length-1?'':' disabled'}>Move down</button><button type="button" class="small bad" data-do="unrow" data-path="site.about.exhibitions" data-k="${k}">Remove</button></div></div>`}).join('')}</div>`)}`;
},
look(){
  const t=data.site.theme,color=(k,l)=>`<div class="color"><input type="color" data-color="${k}" value="${t[k]}" aria-label="${l}"><span>${l}</span><input data-hex="${k}" value="${t[k]}" aria-label="${l} code" maxlength="7" spellcheck="false"></div>`;
  const names=[...(t.fonts||[]).map(f=>f.name),...Object.keys(FONTS)],sample=data.site.statement.split(' ').slice(0,8).join(' ');
  const fonts=role=>`<div class="fonts" role="group">${names.map(n=>`<button type="button" data-font="${e(n)}" data-role="${role}" aria-pressed="${t[role]===n}">${role==='headings'?`<b style="font-family:'${n}'">Eric Mosheim</b>`:`<span class="read" style="font-family:'${n}'">${e(sample)}</span><br>`}<small>${e(n)}</small></button>`).join('')}</div>`;
  return `<h1>Colors and fonts</h1>${part('Colors','',color('paper','Background')+color('main','Titles and links')+color('ink','Text')+`<p class="hint bad" id="contrast">${contrast()}</p>`)}
  ${part('Titles and labels','',fonts('headings'))}${part('Reading text and project names','',fonts('reading'))}
  ${part('Your own font','Only upload fonts you have a web license for.',upload('font','Choose a font file','accept=".woff2,.woff,.ttf,.otf"'))}
  <button type="button" class="small" data-do="original" style="margin-top:22px">Go back to the original colors and fonts</button>`;
}
};
function contrast(){
  const l=h=>{const c=[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]},r=(a,b)=>{const [x,y]=[l(a),l(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)},t=data.site.theme;
  return r(t.paper,t.ink)<4.5?'The text is hard to read on this background. Pick a darker or lighter one.':r(t.paper,t.main)<4.5?'Links and small labels are hard to read on this background.':'';
}
function photos(i){
  const l=layout(i),n=data.items.indexOf(i),one=s=>({src:s,r:ratio(norm(s)),label:(i.images.find(p=>p.src===s)||{}).caption});
  const other=[['lit','Light on'],['aside','Beside the text'],['beside','Next to the book']].filter(([k])=>l[k]&&(k!=='beside'||i.book));
  const s=sel&&sel.kind==='photo'&&i.images.findIndex(p=>p.src===sel.id),inRows=sel&&spot(l.rows,sel.id);
  const tools=s>=0&&s!==false&&s!==null?`<div class="tools">${field('Caption',`items.${n}.images.${s}.caption`,{hint:'Shown on the photo. Leave empty for none.'})}${field('Description',`items.${n}.images.${s}.alt`,{hint:'What the photo shows, for Google and people who can’t see it.'})}${inRows?moves(l.rows,sel.id):''}<div class="acts">${sel.id!==l.lead&&!video(sel.id)?'<button type="button" class="small" data-do="lead">Make this the large photo</button>':''}${video(sel.id)?'':`<button type="button" class="small" data-do="card" data-src="${e(sel.id)}"${cardOf(i).src===sel.id?' disabled':''}>Use on the home page</button><button type="button" class="small" data-do="hover" data-src="${e(sel.id)}"${(i.hover||cover(i))===sel.id?' disabled':''}>Show when the name is hovered</button>`}<button type="button" class="small bad" data-do="unphoto">Remove</button></div></div>`:'';
  return part('Photos',i.images.length?'Drag to rearrange, or select one to change it.':'Add a few at once. The first one becomes the large photo.',
    upload('photos','Add photos','accept="image/*,video/mp4" multiple')+(l.lead?`<p class="field">Large photo, beside the text</p><div class="big">${tile('photo',l.lead,l.lead,one(l.lead).r,one(l.lead).label,' data-lead')}</div>
    <div class="acts"><button type="button" class="small" data-do="side">Move it to the ${l.side==='left'?'right':'left'}</button></div>`:'')
    +(l.rows.length?`<p class="field">Below it</p>${board('photo',l.rows,one)}<button type="button" class="small" data-do="arrange">Arrange these for me</button>`:'')
    +(other.length?`<p class="field">Elsewhere on the page</p><div class="brow">${other.map(([k,t])=>`<div class="bcol" style="--r:${one(l[k]).r}">${tile('photo',l[k],l[k],one(l[k]).r,t)}</div>`).join('')}</div>`:'')+tools);
}
/* Exquisite Corpse and History as Mentor have layouts of their own, so their photos are simple lists */
function strip(path,name,add=true){
  const l=get(path),k=sel&&sel.kind==='strip:'+path?+sel.id:-1,x=l[k],o=x&&typeof x!=='string';
  return `<p class="field">${name}</p><div class="brow">${l.map((p,n)=>{const s=p.src||p;return `<div class="bcol" style="--r:${ratio(norm(s))}">${tile('strip:'+path,String(n),s,ratio(norm(s)),'')}</div>`}).join('')}</div>`
  +(x?`<div class="tools">${o?field('Description',`${path}.${k}.alt`,{hint:'What the photo shows, for Google and people who can’t see it.'}):''}<div class="acts"><button type="button" class="small" data-do="slide" data-path="${path}" data-by="-1"${k?'':' disabled'}>Left</button><button type="button" class="small" data-do="slide" data-path="${path}" data-by="1"${k<l.length-1?'':' disabled'}>Right</button>${l.length>1?`<button type="button" class="small bad" data-do="unstrip" data-path="${path}">Remove</button>`:''}</div></div>`:'')
  +(add?upload('strip:'+path,'Add photos','accept="image/*" multiple'):'');
}
function strips(i,p){
  if(i.page==='studies')return part('Method','',field('Heading',p+'.method.title')+words('Text',p+'.method.text',{tall:1}))
    +i.studies.map((s,k)=>part(e(s.title),'',field('Heading',`${p}.studies.${k}.title`)+words('Text',`${p}.studies.${k}.text`,{tall:1})+strip(`${p}.studies.${k}.images`,'Photos'))).join('');
  return part('Photos','',strip(p+'.images','The first is the large one'))
    +part('Opening','',field('Heading',p+'.event.title')+specs(p+'.event.specs')+strip(p+'.event.images','Photos'))
    +part('Your leg','',field('Heading',p+'.making.title')+words('Text',p+'.making.text')+specs(p+'.making.specs'))
    +part('Designers','Three to a stool, in order.',`<div class="rows">${i.legs.map((l,k)=>`<input style="margin:${k%3===0&&k?'10px':'0'} 0 0" data-p="${p}.legs.${k}.name" value="${e(l.name)}" aria-label="Designer ${k+1}">`).join('')}</div>`);
}

/* ---------- typing ---------- */
panel.addEventListener('input',x=>{
  const t=x.target,p=t.dataset.p;
  if(t.matches('textarea'))grow(t);
  if(p){
    put(p,t.type==='checkbox'?t.checked:t.dataset.as==='paras'?t.value.split(/\n\s*\n/).map(s=>s.replace(/\s*\n\s*/g,' ').trim()).filter(Boolean):t.value);
    const i=screen.name==='project'&&item();
    if(i&&p.endsWith('.title')&&/^items\.\d+\.title$/.test(p)){
      const fresh=!JSON.parse(base).items.some(b=>b.slug===i.slug);
      if(fresh){let s=slugify(i.title)||'new-project',k=2;const b=s;while((TAKEN.includes(s)&&s!=='new-project')||data.items.some(o=>o!==i&&o.slug===s))s=b+'-'+k++;i.slug=screen.slug=s;$('.hint',panel).textContent='Address: ericmosheim.com/'+s;refresh();show(s)}
      $('h1',panel).textContent=i.title||'New project';
    }
    return changed();
  }
  if(t.dataset.color||t.dataset.hex){
    const k=t.dataset.color||t.dataset.hex,v=t.value.trim().replace(/^#?/,'#').toLowerCase();if(!/^#[0-9a-f]{6}$/.test(v))return;
    data.site.theme[k]=v;$$(`[data-color="${k}"],[data-hex="${k}"]`,panel).forEach(o=>{if(o!==t)o.value=v});$('#contrast').textContent=contrast();changed();
  }
});
panel.addEventListener('change',x=>{
  const t=x.target;
  if(t.dataset.files){const f=[...t.files];t.value='';return add(t.dataset.files,f)}
  const i=item();
  if(t.dataset.date){const auto=i.season===seasonOf(i.date)||!i.season,[y,m]=i.date.split('-');i.date=t.dataset.date==='y'?t.value+'-'+m:y+'-'+t.value;if(auto){i.season=seasonOf(i.date);$('[data-p$=".season"]',panel).value=i.season}changed()}
  if('hide' in t.dataset){if(t.checked)delete i.hidden;else i.hidden=true;changed()}
  if('shape' in t.dataset){const w=data.items.find(o=>o.slug===sel.id);w.card={...w.card,src:cardOf(w).src};if(t.value)w.card.shape=+t.value;else delete w.card.shape;changed(true)}
});

/* ---------- buttons ---------- */
const edit=(fn)=>{if(sel.kind==='wall'){const r=clone(wall());fn(r);data.site.home=tidy(r)}else plan(item(),p=>fn(p.rows))};
const DO={
  new(){const now=new Date(),d=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;let s='new-project',k=2;while(data.items.some(i=>i.slug===s))s='new-project-'+k++;
    data.items.unshift({slug:s,title:'',date:d,season:seasonOf(d),text:[],specs:[['Materials',''],['Dimensions','']],images:[]});open_('project',s);keep();status();$('input',panel).focus()},
  row(b){get(b.dataset.path).push(['','']);changed(true);const a=$$(`[data-p^="${b.dataset.path}."]`,panel);a[a.length-2].focus()},
  unrow(b){get(b.dataset.path).splice(+b.dataset.k,1);changed(true)},
  exhibition(){data.site.about.exhibitions.unshift({year:String(new Date().getFullYear()),title:'',place:'',note:'',project:''});changed(true);$('[data-p="site.about.exhibitions.0.title"]',panel).focus()},
  exup(b){const l=data.site.about.exhibitions,k=+b.dataset.k;[l[k-1],l[k]]=[l[k],l[k-1]];changed(true)},
  exdown(b){const l=data.site.about.exhibitions,k=+b.dataset.k;[l[k+1],l[k]]=[l[k],l[k+1]];changed(true)},
  move(b){edit(r=>shift(r,sel.id,b.dataset.op));changed(true)},
  side(){plan(item(),p=>{p.side=p.side==='left'?'right':'left'});changed(true)},
  arrange(){const i=item();plan(i,p=>{p.rows=arrange(p.rows.flat(2))});changed(true)},
  lead(){lead(sel.id)},
  card(b){const i=screen.name==='home'?data.items.find(o=>o.slug===sel.id):item();i.card={src:b.dataset.src};changed(true)},
  hover(b){const i=screen.name==='home'?data.items.find(o=>o.slug===sel.id):item();i.hover=b.dataset.src;changed(true)},
  unphoto(){const i=item(),s=sel.id;i.images=i.images.filter(p=>p.src!==s);if(i.card&&i.card.src===s)delete i.card;if(i.hover===s)delete i.hover;sel=null;changed(true)},
  slide(b){const l=get(b.dataset.path),k=+sel.id,n=k+ +b.dataset.by;[l[k],l[n]]=[l[n],l[k]];sel.id=String(n);changed(true)},
  unstrip(b){get(b.dataset.path).splice(+sel.id,1);sel=null;changed(true)},
  original(){const f=data.site.theme.fonts;data.site.theme={...THEME,...(f?{fonts:f}:{})};changed(true)},
  delete(){const i=item();say(`Delete ${e(i.title||'this project')}?`,`<p>Its page comes off the site when you publish. You can bring it back later from earlier versions.</p>`,[['Delete',()=>{
    data=JSON.parse(JSON.stringify(data).replaceAll(new RegExp(`\\[([^\\]\\["]+)\\]\\(#${i.slug}\\)`,'g'),'$1'));data.items=data.items.filter(o=>o.slug!==i.slug);data.site.about.exhibitions.forEach(x=>{if(x.project===i.slug)x.project=''});
    open_('projects');show('');keep();status()}],['Keep it']])},
  link(b){
    const t=$(`[data-p="${b.dataset.for}"]`,panel),[a,z]=[t.selectionStart,t.selectionEnd],w=t.value.slice(a,z).trim();
    if(!w)return say('Select the words first','<p>Highlight the words in the text that should become a link, then press the button again.</p>',[['OK']]);
    say(`Link “${e(w.slice(0,40))}”`,`<label>To a project or study<select id="lp"><option value="">Choose…</option><optgroup label="Projects">${data.items.map(i=>`<option value="#${e(i.slug)}">${e(i.title)}</option>`).join('')}</optgroup>${data.items.filter(i=>i.studies?.length&&!i.hidden).map(i=>`<optgroup label="${e(i.title)} studies">${i.studies.map(s=>`<option value="#${e(i.slug)}#${studyId(s)}">${e(s.title)}</option>`).join('')}</optgroup>`).join('')}</select></label><label>Or to a web address<input id="lu" placeholder="https://"></label>`,[['Add link',()=>{const to=$('#lp').value||$('#lu').value.trim();if(!to)return;const u=/^#|^https?:/.test(to)?to:'https://'+to;const start=t.value.indexOf(w,a);t.setRangeText(`[${w}](${u.replace(/[()\s]/g,c=>'%'+c.charCodeAt(0).toString(16))})`,start,start+w.length,'end');t.dispatchEvent(new Event('input',{bubbles:true}))}],['Cancel']]);
  }
};
function lead(id){plan(item(),p=>{const old=p.lead,a=spot(p.rows,id);if(a){const [r,c,k]=a;if(k<0)p.rows[r][c]=old;else p.rows[r][c][k]=old}for(const k of ['aside','beside','lit'])if(p[k]===id)p[k]=k==='lit'?'':old;p.lead=id});changed(true)}
document.addEventListener('click',x=>{
  const b=x.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.open==='more')return more();
  if(d.open)return open_(d.open);
  if(d.project)return open_('project',d.project);
  if(d.do&&panel.contains(b))return DO[d.do](b);
  if(d.id){sel=sel&&sel.kind===d.kind&&sel.id===d.id?null:{kind:d.kind,id:d.id};paint();const t=$('.tools',panel);if(t)t.scrollIntoView({block:'nearest'});return}
  if(d.font){data.site.theme[d.role]=d.font;const y=$$('.fonts',panel).map(f=>f.scrollTop);changed(true);$$('.fonts',panel).forEach((f,k)=>f.scrollTop=y[k]);return}
  if(d.size){size=d.size;$$('[data-size]').forEach(o=>o.setAttribute('aria-pressed',o===b));return fit()}
  if(b.id==='publish')return publish();
  if(b.id==='flip'){const on=document.body.classList.toggle('seeing');b.textContent=on?'Back to editing':'See preview';if(on)fit()}
});

/* ---------- dragging ---------- */
let drag=null;const clear=()=>$$('.over,.before,.after').forEach(o=>o.classList.remove('over','before','after'));
panel.addEventListener('dragstart',x=>{const t=x.target.closest('.t');if(t){drag={kind:t.dataset.kind,id:t.dataset.id};x.dataTransfer.effectAllowed='move';x.dataTransfer.setData('text/plain','')}});
panel.addEventListener('dragend',()=>{drag=null;clear()});
panel.addEventListener('dragover',x=>{
  clear();
  if(!drag){const d=x.target.closest('.drop');if(d&&[...x.dataTransfer.types].includes('Files')){x.preventDefault();d.classList.add('over')}return}
  const g=x.target.closest('.gap'),t=x.target.closest('.t'),o=g||t;if(!o||o.dataset.kind!==drag.kind||o.dataset.id===drag.id)return;
  x.preventDefault();if(g)g.classList.add('over');else if('lead' in t.dataset)t.classList.add('on');else{const b=t.getBoundingClientRect();t.classList.add(x.clientX<b.left+b.width/2?'before':'after')}
});
panel.addEventListener('drop',x=>{
  if(!drag){const d=x.target.closest('.drop');if(d&&x.dataTransfer.files.length){x.preventDefault();clear();add(d.dataset.drop,[...x.dataTransfer.files])}return}
  const g=x.target.closest('.gap'),t=x.target.closest('.t'),o=g||t;if(!o||o.dataset.kind!==drag.kind)return;x.preventDefault();
  const {kind,id}=drag;drag=null;
  if(kind.startsWith('strip:')){if(!t)return paint();const l=get(kind.slice(6)),b=t.getBoundingClientRect(),[m]=l.splice(+id,1);let n=+t.dataset.id;if(n>+id)n--;l.splice(n+(x.clientX>b.left+b.width/2),0,m);sel=null;return changed(true)}
  if(t&&'lead' in t.dataset)return video(id)?paint():lead(id);
  if(kind==='photo'&&!spot(layout(item()).rows,id))return paint(); /* the large photo is swapped, not dragged out */
  sel={kind,id};
  edit(r=>{
    if(g){take(r,id);r.splice(+g.dataset.gap,0,[id]);return}
    const b=t.getBoundingClientRect(),after=x.clientX>b.left+b.width/2;take(r,id);const [n,c,k]=spot(r,t.dataset.id);
    if(k<0)r[n].splice(c+after,0,id);else r[n][c].splice(k+after,0,id);
  });changed(true);
});
addEventListener('dragover',x=>x.preventDefault());addEventListener('drop',x=>x.preventDefault());

/* ---------- adding photos and fonts ---------- */
const token=()=>'new'+Math.random().toString(36).slice(2,10);
/* photos are made web size and lose their hidden location data */
async function shrink(f){
  if(/^video\//.test(f.type)){
    if(f.type!=='video/mp4'||f.size>25e6)throw new Trouble(`${f.name} can’t be used. Videos need to be .mp4 and under 25 MB.`);
    const v=document.createElement('video');v.src=URL.createObjectURL(f);await new Promise((ok,no)=>{v.onloadedmetadata=ok;v.onerror=()=>no(new Trouble(`${f.name} can’t be read.`))});return {blob:f,ext:'mp4',ratio:v.videoWidth/v.videoHeight};
  }
  let b=await createImageBitmap(f).catch(()=>null);
  if(!b)b=await new Promise(ok=>{const m=new Image();m.onload=()=>ok(m);m.onerror=()=>ok(null);m.src=URL.createObjectURL(f)});
  if(!b)throw new Trouble(/heic|heif/i.test(f.type+f.name)?`This browser can’t open ${f.name}. Use Safari, or save the photo as a JPEG first.`:`${f.name} isn’t a photo this browser can open.`);
  const W=b.width||b.naturalWidth,H=b.height||b.naturalHeight,s=Math.min(1,2200/Math.max(W,H)),c=document.createElement('canvas');c.width=Math.round(W*s);c.height=Math.round(H*s);
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height);
  return {blob:await new Promise(ok=>c.toBlob(ok,'image/jpeg',.87)),ext:'jpg',ratio:c.width/c.height};
}
const hold=(path,o)=>{pending[path]={...o,url:URL.createObjectURL(o.blob)};if(o.ratio)RATIO[path]=+o.ratio.toFixed(4)};
async function add(what,files){
  const wrong=[],i=item();
  if(what==='font'){
    const f=files[0];if(!f)return;const m=f.name.match(/^(.*)\.(woff2?|ttf|otf)$/i);if(!m)return say('That isn’t a font file','<p>Use a .woff2, .woff, .ttf or .otf file.</p>',[['OK']]);
    const name=m[1].replace(/[^\w -]+/g,' ').replace(/[_-]+/g,' ').trim()||'My font',path=`fonts/${token()}.${m[2].toLowerCase()}`;hold(path,{blob:f});
    const t=data.site.theme;t.fonts=[{name,file:path},...(t.fonts||[]).filter(x=>x.name!==name)];faces();return changed(true);
  }
  let n=0;
  for(const f of files){
    status(`Adding ${++n} of ${files.length}…`);
    try{
      const o=await shrink(f),path=`img/${token()}.${o.ext}`;hold(path,o);
      if(what==='portrait')data.site.about.portrait=path;
      else if(what==='photos')i.images.push({src:path,caption:'',alt:''});
      else{const l=get(what.slice(6));l.push(typeof l[0]==='string'?path:{src:path,alt:''})}
    }catch(x){wrong.push(x instanceof Trouble?x.message:`${f.name} couldn’t be added.`)}
  }
  changed(true);if(wrong.length)say('Some files weren’t added',wrong.map(w=>`<p>${e(w)}</p>`).join(''),[['OK']]);
}
function faces(){let s=$('#faces');if(!s){s=document.createElement('style');s.id='faces';document.head.append(s)}const t=data.site.theme;let c=[...(t.fonts||[]).map(f=>f.name),...Object.keys(FONTS)].map(n=>face(n,t)).join('');for(const k in pending)c=c.split(k).join(pending[k].url);s.textContent=c}

/* ---------- small windows ---------- */
function say(title,body,buttons){
  ask.innerHTML=`<h2>${title}</h2>${body}<div class="acts">${buttons.map((b,k)=>`<button type="button" class="${k?'quiet':'go'}" data-b="${k}">${b[0]}</button>`).join('')}</div>`;
  ask.onclick=x=>{const b=x.target.closest('[data-b]');if(!b)return;const fn=buttons[b.dataset.b][1];if(!fn||fn()!==false)ask.close()};
  if(!ask.open)ask.showModal();
}
function changes(){
  const b=JSON.parse(base),out=[],J=JSON.stringify;
  for(const i of data.items){const o=b.items.find(x=>x.slug===i.slug);if(!o)out.push(`${i.title||'Untitled'} (new)`);else if(J(o)!==J(i))out.push(i.title)}
  for(const o of b.items)if(!data.items.some(i=>i.slug===o.slug))out.push(`${o.title} (deleted)`);
  const s=data.site,t=b.site;if(J(s.theme)!==J(t.theme))out.push('Colors and fonts');if(J([s.about,s.email,s.instagram])!==J([t.about,t.email,t.instagram]))out.push('About');if(J([s.statement,s.home,s.description])!==J([t.statement,t.home,t.description]))out.push('Home');
  return out;
}
function more(){
  say('More',`<ul style="list-style:none;padding:0"><li><button type="button" class="small" data-m="old">Earlier versions</button><p class="hint">Bring back the site as it was before.</p></li><li style="margin-top:10px"><button type="button" class="small" data-m="reset"${dirty()?'':' disabled'}>Throw away unpublished changes</button></li><li style="margin-top:10px"><button type="button" class="small" data-m="key">${key?'Change or forget your key':'Connect to GitHub'}</button></li></ul>`,[['Close']]);
  $$('[data-m]',ask).forEach(b=>b.onclick=()=>({old:versions,key:connect,reset(){say('Throw away your changes?','<p>The editor goes back to what’s on the site now.</p>',[['Throw away',()=>{data=JSON.parse(base);pending={};faces();open_('projects');show('');keep();status()}],['Keep them']])}})[b.dataset.m]());
}
async function versions(){
  if(!REAL)return tryout();
  try{
    const l=await api(`commits?path=data.js&sha=${BRANCH}&per_page=30&since=${FIRST}`);
    say('Earlier versions',`<p>Opening one doesn’t change the site until you publish it.</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${l.map((c,k)=>`<li><button type="button" class="small" data-v="${k}">${e(new Date(c.commit.author.date).toLocaleString([],{dateStyle:'medium',timeStyle:'short'}))}</button> <span class="hint">${e(c.commit.message.split('\n')[0].slice(0,70))}</span></li>`).join('')}</ul>`,[['Close']]);
    $$('[data-v]',ask).forEach(b=>b.onclick=async()=>{
      try{const f=await api(`contents/data.js?ref=${l[b.dataset.v].sha}`);data=read(text64(f.content)).data;ask.close();faces();open_('projects');show('');keep();status()}
      catch(x){say('This version is too old','<p>It was made before the editor existed, so it can’t be opened here.</p>',[['Back',()=>{versions();return false}]])}
    });
  }catch(x){trouble(x)}
}
const tryout=()=>say('This is a try-out copy','<p>Everything works here except publishing. That starts once the editor is on your site.</p>',[['OK']]);
const trouble=x=>say('That didn’t work',`<p>${e(x instanceof Trouble?x.message:'Something unexpected went wrong. Your changes are safe in this browser. Try again in a minute.')}</p>`,x.key?[['Make a new key',()=>{connect();return false}],['Close']]:[['OK']]);

/* ---------- the key ---------- */
function connect(then){
  if(!REAL)return tryout();
  const u='https://github.com/settings/personal-access-tokens/new?name=Site+editor&description=Lets+the+editor+at+ericmosheim.com+publish&target_name=ericmosheim&expires_in=365&contents=write';
  say('Connect to GitHub',`<p>Your site lives on GitHub. A key lets this editor publish to it. You do this once.</p><ol><li><a href="${u}" target="_blank" rel="noopener">Open GitHub’s key page</a>. Most of it is filled in.</li><li>Under Repository access, choose Only select repositories, then ericmosheim.github.io.</li><li>Press Generate token and copy it.</li><li>Paste it here.</li></ol><label>Key<input type="password" id="key" autocomplete="off" spellcheck="false" placeholder="github_pat_…"></label><label class="check"><input type="checkbox" id="stay" checked><span>Remember it in this browser. Only do this on your own computer or phone.</span></label><p class="hint bad" id="kerr"></p>`,
    [['Connect',()=>{test(then);return false}],...(key?[['Forget my key',()=>{key='';try{localStorage.removeItem('site-key');sessionStorage.removeItem('site-key')}catch(x){}}]]:[]),['Cancel']]);
}
async function test(then){
  const was=key,v=$('#key').value.trim(),stay=$('#stay').checked;if(!v)return $('#kerr').textContent='Paste the key first.';
  $('#kerr').textContent='Checking…';key=v;
  try{await api('git/blobs',{content:'ok',encoding:'utf-8'})}
  catch(x){key=was;const o=$('#kerr');if(o)o.textContent=x.key?'GitHub doesn’t accept this key. Check that it was copied whole, and that it covers ericmosheim.github.io.':x.message;return}
  try{localStorage.removeItem('site-key');sessionStorage.removeItem('site-key');(stay?localStorage:sessionStorage).setItem('site-key',v)}catch(x){}
  ask.close();if(typeof then==='function')then();
}

/* ---------- publishing ---------- */
function publish(){
  if(!REAL)return tryout();
  const un=data.items.find(i=>!i.title.trim());
  if(un){open_('project',un.slug);return say('One project needs a title','<p>The title also becomes its address.</p>',[['OK',()=>{setTimeout(()=>$('input',panel).focus())}]])}
  if(!key)return connect(publish);
  const c=changes();
  say('Publish these changes?',`<ul>${c.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`,[['Publish',()=>{send(c)}],['Not yet']]);
}
async function send(list,force){
  live='busy';status('Publishing…');
  try{
    const now=await api(`contents/data.js?ref=${BRANCH}`);
    if(!force&&sha&&now.sha!==sha){live=false;status();return say('The site changed somewhere else','<p>Someone, or another device, published after you opened the editor. Publishing yours replaces their changes to text and layout.</p>',[['Publish mine',()=>{send(list,true)}],['Look at theirs first',()=>{say('Open the version on the site?','<p>Your unpublished changes will be thrown away.</p>',[['Open it',()=>{store('readwrite',s=>s.delete('draft')).finally(()=>location.reload())}],['Keep mine']]);return false}],['Cancel']])}
    /* give new files their real names, and leave out empty lines */
    let d=clone(data);for(const i of d.items){i.title=i.title.trim();i.specs=i.specs.filter(s=>s[1].trim())}
    d.site.about.exhibitions=d.site.about.exhibitions.filter(x=>x.title.trim());
    let s=JSON.stringify(d,null,2);const names=new Set([...Object.keys(window.SIZES),...(s.match(/img\/[\w\/-]+\.\w+/g)||[])]),files=[];
    for(const p in pending){
      if(!s.includes(p))continue;
      const own=d.items.find(i=>JSON.stringify(i).includes(p)),ext=p.split('.').pop();let f;
      if(p.startsWith('fonts/'))f=`fonts/own-${slugify(d.site.theme.fonts.find(x=>x.file===p).name)}-${token().slice(3,7)}.${ext}`;
      else{let n=1;const b=own?own.slug:'eric-portrait';while([...names].some(x=>x.startsWith(`img/${b}-${n}.`)))n++;f=`img/${b}-${n}.${ext}`;names.add(f)}
      s=s.split(p).join(f);files.push([p,f]);
    }
    const tree=[];
    for(const [k,[p,f]] of files.entries()){status(`Uploading ${k+1} of ${files.length}…`);tree.push({path:f,mode:'100644',type:'blob',sha:(await api('git/blobs',{content:await to64(pending[p].blob),encoding:'base64'})).sha})}
    status('Publishing…');
    const blob=await api('git/blobs',{content:header+'window.SITE_DATA = '+s+';\n',encoding:'utf-8'});tree.push({path:'data.js',mode:'100644',type:'blob',sha:blob.sha});
    for(let go=0;;go++){
      const head=(await api(`git/ref/heads/${BRANCH}`)).object.sha,old=await api(`git/commits/${head}`);
      const t=await api('git/trees',{base_tree:old.tree.sha,tree}),c=await api('git/commits',{message:'Edit '+list.join(', '),tree:t.sha,parents:[head]});
      try{await api(`git/refs/heads/${BRANCH}`,{sha:c.sha},'PATCH');break}catch(x){if(x.status!==422||go>2)throw x}
    }
    for(const [p,f] of files)RATIO[f]=RATIO[p];
    /* keep showing the uploaded photos from here until the site has them */
    const kept={};for(const [p,f] of files)kept[f]=pending[p];pending=kept;
    data=JSON.parse(s);base=JSON.stringify(data);sha=blob.sha;sel=null;
    live='Published. Your site updates in a minute or two.';refresh();faces();paint();show();store('readwrite',o=>o.delete('draft')).catch(()=>{});status();
    watch(base);
  }catch(x){live=false;status();trouble(x)}
}
async function watch(want){
  for(let k=0;k<30&&base===want;k++){
    await new Promise(r=>setTimeout(r,10000));
    try{if(JSON.stringify(read(await (await fetch('data.js?t='+Date.now(),{cache:'no-store'})).text()).data)===want){if(base===want){live='Live on your site';status()}return}}catch(x){}
  }
}

/* ---------- start ---------- */
$$('[data-size]').forEach(o=>o.setAttribute('aria-pressed',o.dataset.size===size));
(async()=>{
  try{
    const now=await latest(),d=await store('readonly',s=>s.get('draft')).catch(()=>null);
    ({data,sha,header}=now);base=JSON.stringify(data);
    let stale=false;
    if(d&&JSON.stringify(d.data)!==base){for(const k in d.files)hold(k,d.files[k]);data=d.data;stale=d.base!==base}
    faces();open_('projects');status();see.src=document.body.dataset.site;
    if(stale)say('You have changes from last time','<p>The site has changed since you made them. Publishing them would replace those newer changes.</p>',[['Keep my changes'],['Start from the site as it is now',()=>{data=JSON.parse(base);pending={};open_('projects');show('');keep();status()}]]);
  }catch(x){panel.innerHTML=`<h1>The editor couldn’t open</h1><p class="hint">${e(x instanceof Trouble?x.message:'Reload the page to try again.')}</p>`;$('#publish').disabled=true;console.error(x)}
})();
