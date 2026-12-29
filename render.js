/* What every page says and shows. build.js uses it to write the pages, and the browser uses it to move between them.
   Text comes from data.js. */
const SITE=window.SITE_DATA.site;
const WORK=window.SITE_DATA.items.filter(i=>!i.hidden&&i.section!=='prints')
  .sort((a,b)=>a.date!==b.date?(a.date<b.date?1:-1):(b.slug==='tool-shelf')-(a.slug==='tool-shelf'));
const find=s=>WORK.find(i=>i.slug===s);
const still=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
/* On ericmosheim.com every project has its own address, like /ark.
   Opened any other way (a file on your computer, a preview) the same page uses #ark instead. */
const PATHS=typeof location==='undefined'||/(^|\.)ericmosheim\.com$|\.github\.io$|^localhost$|^127\./.test(location.hostname);
const to=s=>PATHS?s||'./':'#'+s;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* [words](link) in data.js becomes a link */
const rich=s=>esc(s).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|[\w\/.-]+\.pdf|#[\w-]+)\)/g,(m,t,u)=>u[0]==='#'?`<a href="${to(u.slice(1))}">${t}</a>`:`<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
const paras=a=>a.map(p=>`<p>${rich(p)}</p>`).join('');

/* width / height of every photo, so rows can be laid out before anything loads.
   build.js measures them into sizes.js. A photo missing from there still works: its shape is read when it loads. */
const RATIO=window.SIZES||{};

/* what each photo shows, for screen readers */
const ALT={
'img/horse-altar-1.jpg':'Closed cabinet with carved horse portrait and scalloped frame','img/horse-altar-2.jpg':'Hammered brass knob and carved halftone detail','img/horse-altar-3.jpg':'Open cabinet with horseshoe, CDs and collected objects','img/horse-altar-4.jpg':'Horse Altar installed at Joint NYC',
'img/tool-shelf-1.jpg':'Tool Shelf with books suspended under the shelves','img/tool-shelf-2.jpg':'A hand reaching toward a hanging book','img/tool-shelf-3.jpg':'Grasping a book beneath the shelf','img/tool-shelf-4.jpg':'Lifting the book from its hook',
'img/coral-fossil-light-1.jpg':'Backlit coral casting a halo on the wall','img/coral-fossil-light-2.jpg':'Unlit coral on its square mount','img/coral-fossil-light-3.jpg':'The illuminated coral seen from an angle','img/coral-fossil-light-4.jpg':'Side view of the mounting arms, unlit',
'img/ash-light-1.jpg':'Illuminated shade of narrow ash strips','img/ash-light-2.jpg':'Light between the lower ends of the strips','img/ash-light-3.jpg':'Points of light through insect holes','img/ash-light-4.jpg':'Unlit ash shade and base',
'img/rocking-stool-1.jpg':'Side view of the curved oak rockers and seat','img/rocking-stool-2.jpg':'Bent oak members meeting beneath the seat','img/rocking-stool-3.jpg':'A seated person balancing on the rockers','img/rocking-stool-4.jpg':'The stool tilting under a shift in weight','img/rocking-stool-5.mp4':'The stool rocking',
'img/birch-table-1.jpg':'Maple tabletop above three birch logs','img/birch-table-2.jpg':'Steel bracing between the birch legs','img/birch-table-3.jpg':'A person lifting the table',
'img/vessel-chair-1.jpg':'Chair with a drinking tube above the back','img/vessel-chair-2.jpg':'Seated figure reaching for the tube','img/vessel-chair-3.jpg':'Side view of a person sitting in the chair',
'img/burst-1.jpg':'Bent poplar strips casting shafts of light','img/burst-2.jpg':'Light radiating across two walls','img/burst-4.jpg':'Cardboard shade prototype','img/burst-5.jpg':'Still from Burst City',
'img/ark-1.jpg':'The ark covered by the vestment','img/ark-2.jpg':'The three objects laid out together','img/ark-3.jpg':'Looking through the dream cap','img/ark-4.jpg':'Pear wood talisman','img/ark-5.jpg':'Screen-printed vestment','img/ark-pdf.jpg':'Cover of Design as Unspoken Dialogue',
'img/thesis-acetate.jpg':'Hands arranging transparent colored shapes on a light table','img/eric-portrait.jpg':'Eric Mosheim in the workshop','img/exquisite-corpse-5.jpg':'Eric Mosheim’s leg lit up while someone sits on the stool',
'img/ec/h00.webp':'The assembled stools','img/ec/h01.webp':'The stools viewed from above','img/ec/h02.webp':'Low view between the stools','img/ec/h03.webp':'Close view of a sculpted leg',
'img/ec/O00.webp':'Visitors gathered around the stools','img/ec/O01.webp':'Looking through the gallery windows','img/ec/O02.webp':'Visitors at the opening','img/ec/O03.webp':'Crowd outside the gallery','img/ec/O04.webp':'Exquisite Corpse lettering on the gallery window'};

/* ---------- photographs ---------- */
const src=(s,n)=>`img/${s}${n}.jpg`;
/* p: 'path' or {src,tag,r,html}. A row is a list of photos; a nested list is a column inside the row. */
const norm=p=>typeof p==='string'?{src:p}:p;
const ratio=p=>p.r||RATIO[p.src]||(/\.mp4$/.test(p.src)?1.7778:1.5);
function ph(p,o='',eager){
  p=norm(p);const r=ratio(p),alt=esc(p.alt||ALT[p.src]||''),st=`--r:${r}${o?`;--o:${o}`:''}`;
  if(p.html)return `<figure class="ph" style="${st}">${p.html}</figure>`;
  if(/\.mp4$/.test(p.src))return `<figure class="ph" style="${st}"><video src="${p.src}" aria-label="${alt}" muted loop playsinline preload="metadata" ${still.matches?'controls':'autoplay'}></video></figure>`;
  const im=`<img src="${p.src}" alt="${alt}"${eager?' fetchpriority="high"':' loading="lazy"'} decoding="async"${p.pos?` style="object-position:${p.pos}"`:''}>`;
  const tag=p.tag?`<figcaption class="tag">${esc(p.tag)}</figcaption>`:'';
  return `<figure class="ph" style="${st}"><button type="button" data-view="${p.src}" data-cap="${esc(p.tag||'')}" aria-label="Enlarge: ${alt}">${im}</button>${tag}</figure>`;
}
/* Every photo in a row ends up the same height, and a column of photos matches it exactly:
   the widest gap allowance is shared out so nothing needs cropping. */
function row(list,cls='',item=ph,extra='var(--g)'){
  const most=Math.max(...list.map(x=>Array.isArray(x)?x.length-1:0));
  return `<div class="row ${cls}">${list.map(x=>{
    const col=Array.isArray(x),r=col?1/x.reduce((t,p)=>t+1/ratio(norm(p)),0):ratio(norm(x)),k=most-(col?x.length-1:0);
    const o=k?`calc(${(r*k).toFixed(4)}*${extra})`:'';
    return col?`<div class="stack" style="--r:${r.toFixed(4)}${o?`;--o:${o}`:''}">${x.map(p=>item(p)).join('')}</div>`:item(x,o);
  }).join('')}</div>`;
}
const facts=l=>l.length?`<dl class="facts">${l.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:'';

/* ---------- home ---------- */
const HOME=()=>{
  const c=(s,o={})=>({slug:s,...o});
  return [
    [c('horse-altar',{src:src('horse-altar-',1),r:.8,first:1,alt:src('horse-altar-',2),altPos:'42% 50%'}),[c('fossil-mount',{src:src('coral-fossil-light-',1),r:1.5}),c('exquisite-corpse',{src:'img/ec/h00.webp',r:1.12,pos:'50% 62%'})]],
    [c('tool-shelf',{src:src('tool-shelf-',1),r:.7147}),c('history-as-mentor',{src:'img/thesis-acetate.jpg',r:.86}),c('ash-light',{src:src('ash-light-',1),r:.75,pos:'50% 0'})],
    [c('ark',{src:src('ark-',2),r:1.3333,small:'img/ark-pdf.jpg',alt:'img/ark-pdf.jpg',whole:1}),c('rocking-stool',{src:src('rocking-stool-',1),r:.8})],
    [c('birch-table',{src:src('birch-table-',1),r:.8}),c('vessel-chair',{src:src('vessel-chair-',1),r:1.25}),c('burst',{src:src('burst-',2),r:.6663})]
  ];
};
/* the large photo shown while a name is hovered, set against the right margin and always whole on screen */
const PEEK={'fossil-mount':src('coral-fossil-light-',1),'exquisite-corpse':'img/ec/h00.webp','burst':src('burst-',1),'ark':'img/ark-pdf.jpg','birch-table':src('birch-table-',3),'vessel-chair':src('vessel-chair-',2),'horse-altar':src('horse-altar-',2)};
const cover=i=>i.slug==='exquisite-corpse'?'img/ec/h00.webp':(i.images[0]||{}).src;
function card(p,o=''){
  const i=find(p.slug);if(!i)return '';
  const img=`<img src="${p.src}" alt="${esc(ALT[p.src]||i.title)}" decoding="async"${p.pos?` style="object-position:${p.pos}"`:''}>`;
  /* alt: a second photo that shows while the first is hovered */
  const over=p.alt?`<img class="alt${p.whole?' whole':''}" src="${p.alt}" alt="" decoding="async"${p.altPos?` style="object-position:${p.altPos}"`:''}>`:'';
  return `<a class="ph work${p.first?' work-first':''}" href="${to(i.slug)}" data-slug="${i.slug}" style="--r:${p.r}${o?`;--o:${o}`:''}"><span class="pic">${p.small?`<picture><source media="(max-width:900px)" srcset="${p.small}">${img}</picture>`:img}${over}</span><b>${esc(i.title)}</b></a>`;
}
function home(){
  let year='';
  const rows=HOME(),shown=rows.flat(2).map(p=>p.slug),rest=WORK.filter(i=>!shown.includes(i.slug)).map(i=>({slug:i.slug,src:cover(i),r:RATIO[cover(i)]||1}));
  for(let k=0;k<rest.length;k+=3)rows.unshift(rest.slice(k,k+3)); /* anything new added to data.js goes on top */
  return `<div class="desk"><div class="side"><nav aria-label="All work"><ul class="names">${WORK.map(i=>{
    const y=i.date.slice(0,4),n=y!==year;year=y;
    return `<li${n?' class="yr"':''}><a href="${to(i.slug)}" data-slug="${i.slug}"><small>${n?y:''}</small><span>${esc(i.title)}</span></a></li>`}).join('')}</ul></nav>
  <p class="note">${esc(SITE.about.replace("'",'’'))}</p></div>
  <div class="wall"><h1 class="sr">Eric Mosheim, selected work</h1><div class="hang">${rows.map(r=>row(r,'',card,'(var(--g) + 28px)')).join('')}</div><div class="peek" aria-hidden="true"></div></div></div>`;
}
/* ---------- projects ----------
   lead: the large photo beside the text. rows: everything after it. flip: photo on the left.
   Photos in data.js that aren't mentioned here are added to the end on their own. */
const PLAN={
'horse-altar':{lead:src('horse-altar-',1),rows:[[src('horse-altar-',3),[src('horse-altar-',2),{src:src('horse-altar-',4),tag:'The altar in Joint NYC.'}]]]},
'fossil-mount':{flip:1,lamp:1,lead:src('coral-fossil-light-',2),rows:[[src('coral-fossil-light-',4),src('coral-fossil-light-',3)]],used:[src('coral-fossil-light-',1)]},
'tool-shelf':{lead:src('tool-shelf-',1),rows:[[2,3,4].map(n=>src('tool-shelf-',n))]},
'ash-light':{flip:1,lead:src('ash-light-',1),rows:[[2,3,4].map(n=>src('ash-light-',n))]},
'ark':{lead:src('ark-',1),rows:[[{src:src('ark-',3),tag:'Dream cap'},{src:src('ark-',4),tag:'Talisman'},{src:src('ark-',5),tag:'Vestment'}]],book:src('ark-',2)},
'rocking-stool':{flip:1,lead:src('rocking-stool-',1),rows:[[src('rocking-stool-',3),src('rocking-stool-',4)],['img/rocking-stool-5.mp4',src('rocking-stool-',2)]]},
'birch-table':{lead:src('birch-table-',1),rows:[[src('birch-table-',2),src('birch-table-',3)]]},
'vessel-chair':{flip:1,lead:src('vessel-chair-',1),rows:[[src('vessel-chair-',3),src('vessel-chair-',2)]]},
'burst':{lead:src('burst-',2),aside:{src:src('burst-',5),tag:'Burst City'},rows:[[src('burst-',1),{src:src('burst-',4),tag:'Cardboard prototype'}]]}
};
/* the light switch: knob up and filled in for on, knob down and outlined for off */
const TOGGLE='<button type="button" class="switch" role="switch" aria-checked="true" aria-label="Light"><i></i></button>';
const flat=i=>i.images.flatMap(x=>x.row||(x.src?[x]:[]));
function first(i,{lead,flip,say='',text=i.text,after=''}){
  const long=i.specs.filter(s=>String(s[1]).length<200),open=i.slug==='horse-altar';
  return `<section class="first${flip?' flip':''}"><div class="head"><h1 tabindex="-1">${esc(i.title)}</h1><p>${esc(i.season||i.date.slice(0,4))}</p></div>
  <div class="lead" style="--r:${ratio(norm(lead))}">${lead.html||ph(lead,'',1)}</div>
  <div class="say${text.join('').length>800?' long':''}">${paras(text).replace('<p>',open?'<p class="big">':'<p>')}${facts(long)}${say}</div></section>${after}`;
}
function book(e,beside){
  const n=e.pages.length,r=RATIO[e.pages[0]]||.7732;
  return `<section class="reader">${row([{src:beside,tag:'Dream cap, talisman and vestment'},{src:'',r,html:`<div class="book" style="--r:${r}">${e.pages.map((s,k)=>`<img src="${s}" alt="Page ${k+1} of Design as Unspoken Dialogue" loading="lazy" style="z-index:${n-k}">`).join('')}</div>`}])}
  <div class="turn"><a class="txtlink" href="${esc(e.src)}" target="_blank" rel="noopener">${esc(e.label)}</a><button type="button" data-turn="-1" aria-label="Previous page" disabled>←</button><span aria-live="polite">1 / ${n}</span><button type="button" data-turn="1" aria-label="Next page">→</button></div></section>`;
}
function project(i){
  if(i.slug==='exquisite-corpse')return corpse(i);
  if(i.slug==='history-as-mentor')return mentor(i);
  const all=flat(i).map(x=>x.src),p=PLAN[i.slug]||{lead:all[0]},rows=[...(p.rows||[])];
  const used=[p.lead,p.book,...(p.used||[]),...(p.aside?[p.aside.src]:[]),...rows.flat(2).map(x=>norm(x).src)];
  /* follow data.js: drop photos that were taken out, add ones that were put in */
  const has=x=>all.includes(norm(x).src);
  const kept=rows.map(r=>r.map(x=>Array.isArray(x)?x.filter(has):x).filter(x=>Array.isArray(x)?x.length:has(x))).filter(r=>r.length);
  const caps=Object.fromEntries(flat(i).filter(x=>x.cap).map(x=>[x.src,x.cap]));
  const extra=all.filter(s=>!used.includes(s)).map(s=>({src:s,tag:caps[s]}));
  for(let k=0;k<extra.length;k+=3)kept.push(extra.slice(k,k+3));
  let lead=norm(p.lead&&has(p.lead)?p.lead:all[0]),say='';
  if(p.lamp){
    const off=lead.src,on=src('coral-fossil-light-',1);
    lead={...lead,html:`<figure class="ph lamp" style="--r:${ratio(lead)}"><button type="button" data-view="${on}" data-off="${off}" aria-label="Enlarge: ${ALT[on]}"><img src="${off}" alt="${ALT[off]}"><img class="glow" src="${on}" alt="${ALT[on]}" fetchpriority="high"></button>${TOGGLE}</figure>`};
  }
  if(p.aside&&has(p.aside))say+=`<div class="aside">${ph(p.aside)}</div>`;
  return first(i,{lead,flip:p.flip,say})+kept.map(r=>row(r)).join('')+(p.book&&i.heroEmbed?book(i.heroEmbed,p.book):'');
}

/* ---------- Exquisite Corpse ---------- */
function corpse(i){
  const f=i.flow,open=f.find(x=>x.doc==='flyer'),mine=f.find(x=>x.label==='Individual legs'),legs=i.legs;
  /* one photo per stool. Each name turns the stool until that person's leg is in front */
  const stool=g=>`<figure class="ph stool" style="--r:${ratio(g[0])}"><button type="button" data-view="${g[0].src}" data-all="${g.map(l=>l.src).join('|')}" data-names="${esc(g.map(l=>l.name).join('|'))}" aria-label="Enlarge: stool with legs by ${esc(g.map(l=>l.name).join(', '))}"><img src="${g[0].src}" alt="Stool, leg by ${esc(g[0].name)} in front" loading="lazy" decoding="async"></button><figcaption class="who">${g.map((l,k)=>`<button type="button" data-leg="${k}" aria-pressed="${!k}">${esc(l.name)}</button>`).join('')}</figcaption></figure>`;
  const groups=[];
  for(let k=0;k<legs.length;k+=3)groups.push(legs.slice(k,k+3));
  const fours=[];for(let k=1;k<groups.length;k+=4)fours.push(groups.slice(k,k+4));
  const im=open.stage.images.map(x=>x.src);
  return first({...i,specs:[]},{lead:'img/ec/h00.webp',say:`<div class="paper"><button type="button" data-doc="invitation"><img src="img/ec/envelope.webp" alt="">Open the invitation</button><button type="button" data-doc="flyer"><img src="img/ec/flyer.webp" alt="">View the flyer</button></div>`})
  +row([1,2,3].map(n=>`img/ec/h0${n}.webp`))
  +`<section class="sec split low"><div class="cell"><h2>${esc(open.label)}</h2>${facts(open.rows)}</div><div>${row([im[0]])}</div></section>`+row(im.slice(1),'pairs')
+`<section class="sec split mine"><div class="cell"><h2>${esc(mine.label)}</h2><div class="read">${paras(mine.paras)}</div>${facts(mine.rows)}</div>
  <div class="row pair">${ph({src:i.lit})}${stool(groups[0])}</div></section>
  <section class="stools" aria-label="Stools">${fours.map(f=>`<div class="row">${f.map(stool).join('')}</div>`).join('')}</section>`;
}

/* ---------- History as Mentor ---------- */
function mentor(i){
  const f=i.flow,method=f.find(x=>x.head==='Method'),studies=f.filter(x=>x.cut);
  const quote=p=>/^“.*— /.test(p)?`<p class="quote">${rich(p)}</p>`:`<p>${rich(p)}</p>`;
  return first(i,{flip:1,lead:'img/thesis-acetate.jpg',say:`<div class="cuts">${studies.map((s,k)=>`<button type="button" data-study="${k}"><img src="${s.cut}" alt="">${esc(s.head)}</button>`).join('')}</div>`})
  +`<section class="sec split method"><div class="cell"><h2>${esc(method.head)}</h2></div><div class="read">${paras(method.paras)}</div></section>`
  +studies.map((s,k)=>`<section class="sec split study${k%2?' rev':''}" data-band="${k}" tabindex="-1"><div class="cell"><img class="cut" src="${s.cut}" alt="" loading="lazy"><h2>${esc(s.head)}</h2><div class="read">${s.paras.map(quote).join('')}</div></div><div>${row(s.stage.images.map((x,n)=>({src:x.src,alt:`${s.head} study${s.stage.images.length>1?`, photo ${n+1}`:''}`})))}</div></section>`).join('');
}

/* ---------- About ---------- */
const SHOWS=[
['2026','Horse Show','Joint NYC, New York','','horse-altar'],
['','4th Annual Garage Sale of Upscale Garbage','Brooklyn'],
['','Apparatus','Morto Vivo, Portugal'],
['','For the Time Being','Royal Beef Gallery, Brooklyn'],
['2025','Exquisite Corpse','Fredericks & Mae, New York','Co-curator and participant','exquisite-corpse'],
['2024','Continuum','Parsons School of Design, New York','Class of 2024 Capstone Exhibition'],
['','The New Antique Sale','Hal Bromm, New York','','birch-table']];
function about(){
  return `<div class="about"><section class="first"><div class="head"><h1 class="state" tabindex="-1">Eric Mosheim is a designer and fabricator whose work explores the relationships between people, objects, and the worlds they inhabit.</h1></div>
  <div class="lead" style="--r:${ratio({src:SITE.portrait})}">${ph(SITE.portrait,'',1)}</div>
  <div class="say"><p>He thinks of an object as the tip of an iceberg. Beneath it lie the circumstances of its making, its conception, and the life of its maker. He approaches making as a means of learning and design as a form of unspoken dialogue.</p>
  <dl class="facts"><dt>Practice</dt><dd>Designer and fabricator, New York City</dd><dt>Education</dt><dd>BFA Product Design, 2024, Parsons School of Design</dd><dt>Email</dt><dd><a class="txtlink" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></dd><dt>Instagram</dt><dd><a class="txtlink" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">@ericmosh</a></dd></dl></div></section>
  <section class="sec"><h2>Selected Exhibitions</h2><ul class="shows">${SHOWS.map(([y,t,w,n,s])=>`<li><time>${y}</time>${s&&find(s)?`<a href="${to(s)}"><b>${esc(t)}</b></a>`:`<b>${esc(t)}</b>`}<span>${esc(w)}${n?`<small>${esc(n)}</small>`:''}</span></li>`).join('')}</ul></section></div>`;
}

/* ---------- foot ---------- */
function foot(r){
  const i=find(r);
  const k=i?WORK.indexOf(i):-1,next=i&&WORK[(k+1)%WORK.length],prev=k>0&&WORK[k-1];
  return `${next?`<a class="next" href="${to(next.slug)}"><img src="${cover(next)}" alt="" loading="lazy"><span><em>Next project</em><b>${esc(next.title)}</b></span></a>`:''}
  <div class="ends">${prev?`<a href="${to(prev.slug)}">Previous: ${esc(prev.title)}</a>`:''}${r?`<a href="${to('')}">All work</a>`:''}<a class="push" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a><a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a></div>`;
}

/* ---------- a whole page ---------- r is '' for home, 'about', or a project */
const page=r=>r==='about'?about():find(r)?project(find(r)):home();
const title=r=>(r==='about'?'About – ':find(r)?find(r).title+' – ':'')+'Eric Mosheim';
const list=r=>`<ul>${WORK.map(w=>`<li><a href="${to(w.slug)}"${w.slug===r?' aria-current="page"':''}>${esc(w.title)}</a></li>`).join('')}</ul>`;
/* a short fingerprint of a page, so the browser can tell when the saved page is already up to date */
const sum=s=>{let h=5381;for(let k=0;k<s.length;k++)h=(h*33^s.charCodeAt(k))>>>0;return h.toString(36)};
