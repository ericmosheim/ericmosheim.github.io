/* What every page says and shows. build.js uses it to write the pages, the browser uses it to move between them,
   and the editor uses it for its live preview. All the words, photos, colors and fonts come from data.js. */
let SITE,WORK,ALT,CAPTION;
function use(data){
  SITE=data.site;
  WORK=data.items.filter(i=>!i.hidden).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);
  ALT={[SITE.about.portrait]:SITE.about.portraitAlt};CAPTION={};
  for(const i of WORK)for(const p of [...i.images,...(i.event?i.event.images:[]),...(i.lit?[i.lit]:[])]){ALT[p.src]=p.alt||'';if(p.caption)CAPTION[p.src]=p.caption}
}
if(window.SITE_DATA)use(window.SITE_DATA);
const find=s=>WORK.find(i=>i.slug===s);
const still=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
/* On ericmosheim.com every project has its own address, like /ark.
   Opened any other way (a file on your computer, a preview) the same page uses #ark instead. */
const PATHS=typeof location==='undefined'||/(^|\.)ericmosheim\.com$|\.github\.io$|^localhost$|^127\./.test(location.hostname);
const to=s=>PATHS?s||'./':'#'+s;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// The cutout stays with a study even when its heading changes.
const studyId=s=>s.cut.match(/thesis-cut-([a-z-]+)\.webp$/)?.[1]||s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-');
/* [words](link) becomes a link */
const rich=s=>esc(s).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|[\w\/.-]+\.pdf|#[\w-]+(?:#[\w-]+)?)\)/g,(m,t,u)=>u[0]==='#'?`<a href="${to(u.slice(1))}">${t}</a>`:`<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
const paras=a=>a.map(p=>`<p>${rich(p)}</p>`).join('');

/* ---------- colors and fonts ---------- */
/* name: [file, kind of file, weights, has italics, fallback, how tightly big titles / reading text are spaced (1 = as designed)] */
const FONTS={
'Space Grotesk':['space-grotesk','wght','300 700',0,'Arial,sans-serif',1,.5],
'Inter Tight':['inter-tight','wght','100 900',1,'Arial,sans-serif',.62,.3],
'DM Sans':['dm-sans','wght','100 1000',1,'Arial,sans-serif',.75,.5],
'Archivo':['archivo','wght','100 900',1,'Arial,sans-serif',.6,.4],
'Work Sans':['work-sans','wght','100 900',1,'Arial,sans-serif',.85,.6],
'Instrument Sans':['instrument-sans','wght','400 700',1,'Arial,sans-serif',.8,.6],
'Bricolage Grotesque':['bricolage-grotesque','wght','200 800',0,'Arial,sans-serif',.7,.5],
'Syne':['syne','wght','400 800',0,'Arial,sans-serif',.5,.2],
'Fraunces':['fraunces','opsz','100 900',1,'Georgia,serif',.6,1],
'Newsreader':['newsreader','wght','200 800',1,'Georgia,serif',.5,.7],
'Source Serif 4':['source-serif-4','wght','200 900',1,'Georgia,serif',.6,.8],
'EB Garamond':['eb-garamond','wght','400 800',1,'Georgia,serif',.4,.5],
'Instrument Serif':['instrument-serif','400','400',1,'Georgia,serif',.4,.5],
'Courier Prime':['courier-prime','400','400',1,'Courier New,monospace',.9,.9]
};
const THEME={paper:'#f4f2e9',main:'#263ea1',ink:'#23231f',headings:'Space Grotesk',reading:'Fraunces'};
const EXTRA='U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF';
const own=(t,n)=>(t.fonts||[]).find(f=>f.name===n);
const fontFile=(n,t=SITE.theme)=>own(t,n)?own(t,n).file:`fonts/${(FONTS[n]||FONTS['Space Grotesk']).slice(0,2).join('-latin-')}-normal.woff2`;
function face(n,t=SITE.theme){
  const one=(f,w,st,range)=>`@font-face{font-family:'${n}';font-style:${st};font-weight:${w};font-display:swap;src:url(${f})${/^data:|^blob:/.test(f)?'':" format('woff2')"}${range?`;unicode-range:${range}`:''}}`;
  if(own(t,n))return one(own(t,n).file,'100 900','normal').replace(" format('woff2')",'');
  if(!FONTS[n])return '';
  const [f,a,w,it]=FONTS[n],u=(ext,st,ax=a)=>`fonts/${f}-latin${ext}-${ax}-${st}.woff2`;
  return one(u('','normal'),w,'normal')+one(u('-ext','normal'),w,'normal',EXTRA)+(it?one(u('','italic'),w,'italic'):'')+(f==='courier-prime'?one(u('','normal','700'),700,'normal'):'');
}
/* what goes in the page: the two fonts, the three colors, and the spacing that suits those fonts */
function themeCss(t=SITE.theme){
  t={...THEME,...t};const col=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#000000',h=FONTS[t.headings]||[,,,,'Arial,sans-serif',.6],b=FONTS[t.reading]||[,,,,'Georgia,serif',,.6];
  return [...new Set([t.headings,t.reading])].map(n=>face(n,t)).join('')+`:root{--paper:${col(t.paper)};--blue:${col(t.main)};--ink:${col(t.ink)};--sans:'${t.headings}',${h[4]};--serif:'${t.reading}',${b[4]};--ht:${h[5]};--rt:${b[6]}}`;
}

/* ---------- photographs ---------- */
/* width / height of every photo, so rows can be laid out before anything loads.
   build.js measures them into sizes.js. A photo missing from there still works: its shape is read when it loads. */
const RATIO=window.SIZES||(window.SIZES={});
/* p: 'path' or {src,tag,r,html}. A row is a list of photos; a nested list is a column inside the row. */
const norm=p=>typeof p==='string'?{src:p,tag:CAPTION[p]}:p;
const ratio=p=>p.r||RATIO[p.src]||(/\.mp4$/.test(p.src)?1.7778:1.5);
// Mobile art direction only. Desktop and enlarged views use the original file.
function mobilePhoto(src,img,slot='100vw',override=''){
  const copies=window.PREVIEWS?.[override||src];
  if(!copies&&!override)return img;
  const set=copies?copies.map(([path,width])=>path+' '+width+'w').join(', '):override;
  return `<picture><source media="(max-width:900px)" sizes="${slot}" srcset="${set}">${img}</picture>`;
}
function ph(p,o='',eager){
  p=norm(p);const r=ratio(p),alt=esc(p.alt||ALT[p.src]||''),st=`--r:${r}${o?`;--o:${o}`:''}`;
  if(p.html)return `<figure class="ph" style="${st}">${p.html}</figure>`;
  if(/\.mp4$/.test(p.src))return `<figure class="ph" style="${st}"><video src="${p.src}" aria-label="${alt}" muted loop playsinline preload="metadata" ${still.matches?'controls':'autoplay'}></video></figure>`;
  const im=`<img src="${p.src}" alt="${alt}"${eager?' fetchpriority="high"':' loading="lazy"'} decoding="async"${p.pos?` style="object-position:${p.pos}"`:''}>`;
  const tag=p.tag?`<figcaption class="tag">${esc(p.tag)}</figcaption>`:'';
  return `<figure class="ph" style="${st}"><button type="button" data-view="${p.src}" data-cap="${esc(p.tag||'')}" aria-label="Enlarge: ${alt}">${mobilePhoto(p.src,im)}</button>${tag}</figure>`;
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

/* sorts loose photos into rows of one to three that end up a similar height */
function arrange(list,want=2.35){
  const best=[[0,[]]];
  for(let i=1;i<=list.length;i++){
    best[i]=[Infinity];
    for(let n=1;n<=3&&n<=i;n++){
      const r=list.slice(i-n,i),s=r.reduce((t,p)=>t+ratio(norm(p)),0),c=best[i-n][0]+(s<want?1.6:1)*(s-want)**2;
      if(c<best[i][0])best[i]=[c,[...best[i-n][1],r]];
    }
  }
  return best[list.length][1];
}

/* ---------- home ---------- */
const cover=i=>(i.images[0]||{}).src||'';
const cardOf=i=>{const c=i.card||{},src=c.src||cover(i);return {...c,src,shape:c.shape||Math.min(1.5,Math.max(.66,ratio(norm(src))))}};
/* the rows of photos on the home page. A project that isn't in site.home yet goes at the top */
function wall(){
  const seen=[],rows=(SITE.home||[]).map(r=>r.map(x=>Array.isArray(x)?x.filter(find):x).filter(x=>Array.isArray(x)?x.length:find(x)).map(x=>Array.isArray(x)&&x.length===1?x[0]:x)).filter(r=>r.length);
  rows.flat(2).forEach(s=>seen.push(s));
  for(const i of WORK.filter(i=>!seen.includes(i.slug)).reverse()){
    if(!rows.length)rows.push([i.slug]);
    else if(rows[0].length<3)rows[0].unshift(i.slug);
    else rows.unshift([i.slug,rows[0].shift()]);
  }
  /* a tall photo alone in a row would be enormous, so it joins the next one */
  const wide=x=>Array.isArray(x)?1/x.reduce((t,s)=>t+1/cardOf(find(s)).shape,0):cardOf(find(x)).shape;
  for(let k=0;k<rows.length;k++)if(rows.length>1&&rows[k].reduce((t,x)=>t+wide(x),0)<1.2){const [r]=rows.splice(k,1);(rows[k]||rows[k-1]).push(...r);k=-1}
  return rows;
}
function card(p,o=''){
  const i=find(p.slug),c=cardOf(i),img=`<img src="${c.src}"${p.first?' fetchpriority="high"':p.lazy?' loading="lazy"':''} alt="${esc(ALT[c.src]||i.title)}" decoding="async"${c.position?` style="object-position:${c.position}"`:''}>`;
  return `<a class="ph work${p.first?' work-first':''}" href="${to(i.slug)}" data-slug="${i.slug}" style="--r:${p.r}${o?`;--o:${o}`:''}"><span class="pic">${mobilePhoto(c.src,img,i.slug==='exquisite-corpse'?'100vw':'(max-width: 600px) 50vw, 60vw',c.phone)}</span><b>${esc(i.title)}</b></a>`;
}
function home(){
  let year='',first=true,position=0;
  const one=s=>{const f=first;first=false;return {slug:s,src:cardOf(find(s)).src,r:cardOf(find(s)).shape,first:f,lazy:position++>=3}};
  const rows=wall().map(r=>r.map(x=>Array.isArray(x)?x.map(one):one(x)));
  return `<div class="desk"><div class="side"><nav aria-label="All work"><ul class="names">${WORK.map(i=>{
    const y=i.date.slice(0,4),n=y!==year;year=y;
    return `<li${n?' class="yr"':''}><a href="${to(i.slug)}" data-slug="${i.slug}"><small>${n?y:''}</small><span>${esc(i.title)}</span></a></li>`}).join('')}</ul></nav>
  <p class="note">${esc(SITE.statement)}</p></div>
  <div class="wall"><h1 class="sr">Eric Mosheim, selected work</h1><div class="hang">${rows.map(r=>row(r,'',card,'(var(--g) + 28px)')).join('')}</div><div class="peek" aria-hidden="true"></div></div></div>`;
}

/* ---------- projects ---------- */
/* the light switch: knob up and filled in for on, knob down and outlined for off */
const TOGGLE='<button type="button" class="switch" role="switch" aria-checked="true" aria-label="Light"><i aria-hidden="true"><b></b></i></button>';
function first(i,{lead,flip,say=''}){
  const specs=(i.specs||[]).filter(s=>s[1]);
  return `<section class="first${flip?' flip':''}"><div class="head"><h1 tabindex="-1">${esc(i.title)}</h1><p>${esc(i.season||i.date.slice(0,4))}</p></div>
  ${lead?`<div class="lead" style="--r:${ratio(norm(lead))}">${lead.html||ph(lead,'',1)}</div>`:''}
  <div class="say${i.text.join('').length>800?' long':''}">${paras(i.text).replace('<p>',i.opening?'<p class="big">':'<p>')}${facts(specs)}${say}</div></section>`;
}
function book(b,beside){
  const n=b.pages.length,r=RATIO[b.pages[0]]||.7732,name=b.label.replace(/ \(PDF\)$/,'');
  return `<section class="reader">${row([norm(beside),{src:'',r,html:`<div class="book" style="--r:${r}">${b.pages.map((s,k)=>`<img src="${s}" alt="Page ${k+1} of ${esc(name)}" loading="lazy" style="z-index:${n-k}">`).join('')}</div>`}])}
  <div class="turn"><a class="txtlink" href="${esc(b.file)}" target="_blank" rel="noopener">${esc(b.label)}</a><button type="button" data-turn="-1" aria-label="Previous page" disabled>←</button><span aria-live="polite">1 / ${n}</span><button type="button" data-turn="1" aria-label="Next page">→</button></div></section>`;
}
/* where each photo goes. Follows the plan, leaves out photos that were taken away, and finds a place for new ones */
function layout(i){
  const all=i.images.map(p=>p.src),p=i.plan||{},has=s=>all.includes(s);
  const lead=has(p.lead)?p.lead:all[0]||'';
  const rows=(p.rows||[]).map(r=>r.map(x=>Array.isArray(x)?x.filter(s=>has(s)&&s!==lead):x).filter(x=>Array.isArray(x)?x.length:has(x)&&x!==lead).map(x=>Array.isArray(x)&&x.length===1?x[0]:x)).filter(r=>r.length);
  const used=[lead,p.lit,p.aside,i.book&&p.beside,...rows.flat(2)];
  return {...p,lead,side:p.side||(WORK.indexOf(i)%2?'left':'right'),aside:has(p.aside)?p.aside:'',rows:[...rows,...arrange(all.filter(s=>!used.includes(s)))]};
}
function project(i){
  if(i.page==='stools')return stools(i);
  if(i.page==='studies')return studies(i);
  const p=layout(i);let lead=p.lead&&norm(p.lead);
  if(lead&&p.lit)
    lead={...lead,html:`<figure class="ph lamp" style="--r:${ratio(lead)}"><button type="button" data-view="${p.lit}" data-off="${p.lead}" aria-label="Enlarge: ${esc(ALT[p.lit]||'')}"><img src="${p.lead}" alt="${esc(ALT[p.lead]||'')}"><img class="glow" src="${p.lit}" alt="${esc(ALT[p.lit]||'')}" fetchpriority="high"></button>${TOGGLE}</figure>`};
  return first(i,{lead,flip:p.side==='left',say:p.aside?`<div class="aside">${ph(p.aside)}</div>`:''})+p.rows.map(r=>row(r)).join('')+(i.book&&p.beside?book(i.book,p.beside):'');
}

/* ---------- Exquisite Corpse ---------- */
function stools(i){
  /* one photo per stool. Each name turns the stool until that person's leg is in front */
  const stool=g=>`<figure class="ph stool" style="--r:${ratio(g[0])}"><button type="button" data-view="${g[0].src}" data-all="${g.map(l=>l.src).join('|')}" data-names="${esc(g.map(l=>l.name).join('|'))}" aria-label="Enlarge: stool with legs by ${esc(g.map(l=>l.name).join(', '))}">${mobilePhoto(g[0].src,`<img src="${g[0].src}" alt="Stool, leg by ${esc(g[0].name)} in front" loading="lazy" decoding="async">`,'50vw')}</button><figcaption class="who">${g.map((l,k)=>`<button type="button" data-leg="${k}" aria-pressed="${!k}">${esc(l.name)}</button>`).join('')}</figcaption></figure>`;
  const groups=[],fours=[],im=i.event.images.map(p=>p.src),[lead,...more]=i.images.map(p=>p.src);
  for(let k=0;k<i.legs.length;k+=3)groups.push(i.legs.slice(k,k+3));
  for(let k=1;k<groups.length;k+=4)fours.push(groups.slice(k,k+4));
  /* data-set: enlarged photos only step through their own set */
  return '<div data-set>'+first(i,{lead,say:`<div class="paper"><button type="button" data-doc="invitation"><img src="img/ec/envelope.webp" alt="">Open the invitation</button><button type="button" data-doc="flyer"><img src="img/ec/flyer.webp" alt="">View the flyer</button></div>`})
  +row(more)+'</div><div data-set>'
  +`<section class="sec split low"><div class="cell"><h2>${esc(i.event.title)}</h2>${facts(i.event.specs)}</div><div>${row([im[0]])}</div></section>`+row(im.slice(1),'pairs')+'</div><div data-set>'
  +`<section class="sec split mine"><div class="cell"><h2>${esc(i.making.title)}</h2><div class="read">${paras(i.making.text)}</div>${facts(i.making.specs)}</div>
  <p class="leg-help">Tap a name to see that designer’s leg.</p><div class="row pair">${ph(i.lit.src)}${stool(groups[0])}</div></section>
  <section class="stools" aria-label="Stools">${fours.map(f=>`<div class="row">${f.map(stool).join('')}</div>`).join('')}</section></div>`;
}

/* ---------- History as Mentor ---------- */
function studies(i){
  const quote=p=>/^“.*— /.test(p)?`<p class="quote">${rich(p)}</p>`:`<p>${rich(p)}</p>`;
  return first(i,{flip:1,lead:cover(i),say:`<div class="cuts" tabindex="-1">${i.studies.map((s,k)=>`<button type="button" data-study="${k}"><img src="${s.cut}" alt="">${esc(s.title)}</button>`).join('')}</div>`})
  +`<section class="sec split method"><div class="cell"><h2>${esc(i.method.title)}</h2></div><div class="read">${paras(i.method.text)}</div></section>`
  +i.studies.map((s,k)=>`<section class="sec split study${k%2?' rev':''}" id="${studyId(s)}" data-band="${k}" tabindex="-1"><div class="cell"><img class="cut" src="${s.cut}" alt="" loading="lazy"><h2>${esc(s.title)}</h2><div class="read">${s.text.map(quote).join('')}</div></div><div>${row(s.images.map((x,n)=>({src:x,alt:`${s.title} study${s.images.length>1?`, photo ${n+1}`:''}`})))}</div><button class="studies-back" type="button">↑ Back to studies</button></section>`).join('');
}

/* ---------- About ---------- */
function about(){
  const a=SITE.about,handle='@'+SITE.instagram.replace(/\/+$/,'').split('/').pop();let year='';
  return `<div class="about"><h1 class="state" tabindex="-1">${rich(a.statement)}</h1>
  <p class="bio">${rich(a.bio)}</p>
  <div class="who-is">${ph(a.portrait,'',1)}
  <dl class="facts">${a.specs.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}<dt>Email</dt><dd><a class="txtlink" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></dd><dt>Instagram</dt><dd><a class="txtlink" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${esc(handle)}</a></dd></dl></div>
  <section class="exhibits"><h2>Selected Exhibitions</h2><ul class="shows">${a.exhibitions.map(x=>{const y=x.year===year?'':x.year;year=x.year;return `<li><time>${esc(y)}</time>${x.project&&find(x.project)?`<a href="${to(x.project)}"><b>${esc(x.title)}</b></a>`:`<b>${esc(x.title)}</b>`}<span>${esc(x.place)}${x.note?`<small>${esc(x.note)}</small>`:''}</span></li>`}).join('')}</ul></section></div>`;
}

/* ---------- foot ---------- */
function foot(r){
  const i=find(r);
  const k=i?WORK.indexOf(i):-1,next=i&&WORK[(k+1)%WORK.length],prev=k>0&&WORK[k-1];
  return `${next?`<a class="next" href="${to(next.slug)}">${mobilePhoto(cover(next),`<img src="${cover(next)}" alt="" loading="lazy">`,'28vw')}<span><em>Next project</em><b>${esc(next.title)}</b></span></a>`:''}
  <div class="ends">${prev?`<a href="${to(prev.slug)}">Previous: ${esc(prev.title)}</a>`:''}${r?`<a href="${to('')}">All work</a>`:''}<a class="push" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a><a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a></div>`;
}

/* ---------- a whole page ---------- r is '' for home, 'about', or a project */
const page=r=>r==='about'?about():find(r)?project(find(r)):home();
const title=r=>(r==='about'?'About – ':find(r)?find(r).title+' – ':'')+'Eric Mosheim';
const list=r=>`<ul>${WORK.map((w,k)=>`<li><a href="${to(w.slug)}"${w.slug===r?' aria-current="page"':''}><small>${WORK[k-1]?.date.slice(0,4)===w.date.slice(0,4)?'':esc(w.date.slice(0,4))}</small>${esc(w.title)}</a></li>`).join('')}</ul>`;
/* a short fingerprint of a page, so the browser can tell when the saved page is already up to date */
const sum=s=>{let h=5381;for(let k=0;k<s.length;k++)h=(h*33^s.charCodeAt(k))>>>0;return h.toString(36)};

