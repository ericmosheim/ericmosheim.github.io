/* How the site moves: hovers, going between pages, the photo viewer, the light switch, the stools, the invitation. */
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const phone=matchMedia('(max-width:900px)');
/* inside the editor, photos that aren't uploaded yet stand in for the real ones */
const framed=parent!==self;let waiting={};
const real=s=>{for(const k in waiting)s=s.split(k).join(waiting[k]);return s};

/* ---------- hovering on the home page ---------- */
function homeReady(){
  const wall=$('.wall'),peek=$('.peek');
  const show=s=>{
    $$('.names a').forEach(a=>a.classList.toggle('lit',a.dataset.slug===s&&!a.matches(':hover')));
    if(phone.matches)return;
    let im=$(`img[data-slug="${s}"]`,peek);
    if(!im){im=new Image();im.alt='';im.dataset.slug=s;im.src=real(find(s).hover||cover(find(s)));peek.append(im);im.getBoundingClientRect()}
    $$('img',peek).forEach(x=>x.classList.toggle('on',x===im));wall.classList.add('peeking');
  };
  const hide=()=>{wall.classList.remove('peeking');$$('img',peek).forEach(x=>x.classList.remove('on'));$$('.lit').forEach(x=>x.classList.remove('lit'))};
  const list=$('.names');
  list.addEventListener('pointerover',e=>{const a=e.target.closest('a');if(a&&e.pointerType!=='touch')show(a.dataset.slug)});
  list.addEventListener('pointerleave',hide);
  list.addEventListener('focusin',e=>{const a=e.target.closest('a');if(a&&a.matches(':focus-visible'))show(a.dataset.slug)});
  list.addEventListener('focusout',hide);
  $('.hang').addEventListener('pointerover',e=>{const a=e.target.closest('.work');$$('.names a').forEach(n=>n.classList.toggle('lit',!!a&&n.dataset.slug===a.dataset.slug))});
  $('.hang').addEventListener('pointerleave',()=>$$('.lit').forEach(x=>x.classList.remove('lit')));
}

/* ---------- the icon: wide e, a peace sign on hover at home, a house everywhere else ----------
   Every frame keeps its right edge where the e's is, so the icon always sits against the name. */
const brand=$('.brand'),svg=$('.brand svg'),path=$('path',svg),word=$('.brand span'),E=window.MARK.e;
const FRAMES={},edge=d=>{path.setAttribute('d',d);return path.getBBox()},eb=edge(E);
for(const k of ['peace','house'])FRAMES[k]=[E,...window.MARK[k]].map(d=>{const b=edge(d);return {d,x:eb.x+eb.width-b.x-b.width}});
const hb=edge(window.MARK.house.at(-1)),side=Math.max(hb.width,hb.height),HOUSE=[eb.x+eb.width-side,hb.y+hb.height/2-side/2,side,side],WIDE=[0,0,1100,500];
let kind='house',at=0,timer=0,armed=true;
const draw1=()=>{const f=FRAMES[kind][at];path.setAttribute('d',f.d);path.setAttribute('transform',`translate(${f.x.toFixed(1)} 0)`)};
function mark(k,end,now){
  clearTimeout(timer);
  if(now||still.matches){kind=k;at=end?FRAMES[k].length-1:0;return draw1()}
  const to=end?FRAMES[k].length-1:0;
  (function tick(){
    if(kind!==k){if(at===0)kind=k;else{at--;draw1();timer=setTimeout(tick,60);return}}
    if(at===to)return;at+=at<to?1:-1;draw1();timer=setTimeout(tick,60);
  })();
}
const hover=on=>{if(route()===''&&armed)mark('peace',on)};
brand.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')hover(1)});
brand.addEventListener('pointerleave',()=>{hover(0);armed=true});
brand.addEventListener('focus',()=>{if(brand.matches(':focus-visible'))hover(1)});
brand.addEventListener('blur',()=>hover(0));
/* between home and a project the name and icon travel and resize as real type, never as a stretched picture */
function place(){const v=svg.viewBox.baseVal,b=svg.getBoundingClientRect(),u=b.height/v.height,w=word.getBoundingClientRect();return {u,x:b.left-v.x*u,y:b.top-v.y*u,w}}
function travel(from){
  const to=place(),v=svg.viewBox.baseVal,b=svg.getBoundingClientRect(),o={duration:460,easing:'cubic-bezier(.3,.7,.2,1)',fill:'backwards'};
  return [svg.animate([{transformOrigin:'0 0',transform:`translate(${from.x+v.x*from.u-b.left}px,${from.y+v.y*from.u-b.top}px) scale(${from.u/to.u})`},{transformOrigin:'0 0',transform:'none'}],o),
    word.animate([{transformOrigin:'0 0',transform:`translate(${from.w.left-to.w.left}px,${from.w.top-to.w.top}px) scale(${from.w.height/to.w.height})`},{transformOrigin:'0 0',transform:'none'}],o)];
}

/* ---------- moving between pages ---------- */
const known=s=>{try{s=decodeURIComponent(s)}catch(e){}s=s.replace(/^.*\//,'').replace(/\.html$/,'');return s==='about'||find(s)?s:''};
const route=()=>known(PATHS?location.pathname:location.hash.split('#')[1]||'');
const sectionOf=url=>url.hash.split('#')[PATHS?1:2]||'';
function jumpStudy(){
  const el=document.getElementById(sectionOf(location));
  if(!el?.matches('.study[data-band]'))return false;
  el.scrollIntoView({block:'start',behavior:'instant'});
  el.focus({preventScroll:true});
  return true;
}
if(!PATHS){brand.href='#';$('.links a').href='#about'}
const app=$('#app'),panel=$('#index'),indexButton=$('[data-index]'),kept={};
let here=null,clicked=false;
const bar=$('.bar');
let lastTop=0;
function showBar(){
  lastTop=Math.max(scrollY,0);
  bar.classList.remove('away');
}
addEventListener('scroll',()=>{
  if(!phone.matches||!panel.hidden||$('dialog[open]'))return;
  const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
  if(y<bar.offsetHeight)return showBar();
  if(Math.abs(y-lastTop)<12)return;
  bar.classList.toggle('away',y>lastTop);
  lastTop=y;
},{passive:true});
phone.addEventListener('change',()=>toggle(false));
function toggle(open){
  showBar();
  indexButton.textContent=open&&phone.matches?'Close':'Index';
  app.inert=open&&phone.matches;
  $('.foot').inert=open&&phone.matches;
  if(open)panel.scrollTop=0;
  panel.hidden=!open;indexButton.setAttribute('aria-expanded',open);document.documentElement.classList.toggle('open',open);
  if(open&&!phone.matches)scrollTo(0,0);
}
/* colors and fonts changed since this page was built */
function dress(){const t=$('#theme'),c=real(themeCss());if(t.textContent!==c)t.textContent=c}
function draw(fresh){
  const r=route(),html=real(page(r)),end=real(foot(r));dress();here=r;toggle(false);
  document.body.className=r?'inner':'home';
  /* the page arrives already written. Only redraw it if data.js has changed since */
  if(!fresh||document.documentElement.dataset.page!==sum(html+end)){app.innerHTML=html;$('#foot').innerHTML=end}
  panel.innerHTML=list(r);
  const ab=$('.links a');r==='about'?ab.setAttribute('aria-current','page'):ab.removeAttribute('aria-current');
  document.title=title(r);
  svg.setAttribute('viewBox',(r?HOUSE:WIDE).join(' '));
  if(!r)homeReady();
  $$('.ph img').forEach(im=>{const s=im.getAttribute('src');if(RATIO[s]||im.closest('.work,.book'))return;const fit=()=>im.naturalHeight&&im.closest('.ph').style.setProperty('--r',(im.naturalWidth/im.naturalHeight).toFixed(4));im.complete?fit():im.addEventListener('load',fit)});
}
function go(){
  const r=route();
  if(r===here){
    if(find(r)?.studies){toggle(false);if(!jumpStudy())scrollTo(0,0)}
    clicked=false;return;
  }
  const from=here;if(!clicked)kept[from]=scrollY;const back=!clicked;clicked=false;
  $$('dialog[open]').forEach(d=>d.close());
  const hero=from===''&&r?$(`.work[data-slug="${CSS.escape(r)}"] .pic`):null,b=hero&&hero.getBoundingClientRect(),seen=b&&b.bottom>0&&b.top<innerHeight&&!$('.peeking');
  const resize=(from==='')!==(r===''),was=place();let moves=[];
  const swap=()=>{
    draw();const jumped=jumpStudy(),y=jumped?scrollY:back?kept[r]||0:0;if(!jumped)scrollTo(0,y);
    /* the name only travels when both ends of the trip are on screen */
    if(resize&&!still.matches&&was.w.bottom>0&&y<200){moves=travel(was);moves.forEach(m=>m.pause())}
    if(resize){if(!moves.length)mark('house',!!r,true);else if(r==='')armed=!brand.matches(':hover')}
    if(seen){const l=$('.lead .ph');if(l)l.style.viewTransitionName='photo'}
    if(!back&&!jumped){const h=$('h1',app);if(h&&r)h.focus({preventScroll:true})}
  };
  const start=()=>{moves.forEach(m=>m.play());if(moves.length)mark('house',!!r)};
  if(document.startViewTransition&&!still.matches){
    if(seen)hero.style.viewTransitionName='photo';
    const t=document.startViewTransition(swap);t.ready.then(start,start);
    t.finished.catch(()=>{}).then(()=>{const l=$('.lead .ph');if(l)l.style.viewTransitionName=''});
  }else{swap();start()}
}
addEventListener(PATHS?'popstate':'hashchange',go);
/* old links such as ericmosheim.com/#ark */
if(PATHS)addEventListener('hashchange',()=>{const h=known(location.hash.slice(1));if(h){history.replaceState(null,'',to(h));go()}});
history.scrollRestoration='manual';

/* ---------- photo viewer ---------- */
const view=$('#view'),big=$('img',view);let set=[],n=0,from=null;
function show(k){n=(k+set.length)%set.length;const s=set[n];big.src=s.src;big.alt=s.alt;$('p',view).textContent=`${s.cap?s.cap+'  ':''}${set.length>1?`${n+1} / ${set.length}`:''}`;new Image().src=set[(n+1)%set.length].src}
function enlarge(b){
  from=b;const every=$$('[data-view]',b.closest('[data-set]')||app);set=[];let start=0;
  every.forEach(x=>{
    const all=x.dataset.all;
    const add=(s,c)=>set.push({src:s,cap:c||'',alt:ALT[s]||$('img',x).alt});
    if(x===b)start=set.length+(x.dataset.off&&$('.lamp').classList.contains('off')?1:0);
    if(all){const n=x.dataset.names.split('|');if(x===b)start=set.length+all.split('|').indexOf(x.dataset.view);return all.split('|').forEach((s,k)=>set.push({src:s,cap:n[k],alt:'Stool, leg by '+n[k]+' in front'}))}
    if(!set.some(q=>q.src===x.dataset.view)||x===b){add(x.dataset.view,x.dataset.cap);if(x.dataset.off)add(x.dataset.off)}
  });
  $$('[data-step]',view).forEach(x=>x.hidden=set.length<2);show(start);view.showModal();
}
view.addEventListener('click',e=>{const s=e.target.closest('[data-step]');if(s)show(n+ +s.dataset.step);else if(e.target===big||e.target.closest('[data-close]'))view.close()});
view.addEventListener('keydown',e=>{if(e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight')show(n+1);if(e.key==='ArrowLeft')show(n-1)});
view.addEventListener('close',()=>{big.removeAttribute('src');from&&from.focus({preventScroll:true})});
let tx=null;
view.addEventListener('touchstart',e=>{tx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
view.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>45&&set.length>1&&(!window.visualViewport||visualViewport.scale<1.05)){e.preventDefault();show(n+(d<0?1:-1))}},{passive:false});

/* ---------- turning a stool ---------- */
function spin(n){
  const f=n.closest('.stool'),b=$('[data-all]',f),im=$('img',b),k=+n.dataset.leg,s=b.dataset.all.split('|')[k];
  $$('.who button',f).forEach(x=>x.setAttribute('aria-pressed',x===n));
  if(b.dataset.view===s)return;b.dataset.view=s;
  const next=new Image();
  const thumb=window.PREVIEWS?.[s]?.[0]?.[0];
  next.src=(phone.matches&&thumb)||s;next.decode().catch(()=>{}).then(()=>{if(b.dataset.view===s){const source=$('source',b);if(source)source.srcset=thumb||s;im.src=source?s:next.src;im.alt=`Stool, leg by ${n.textContent} in front`}});
}
app.addEventListener('pointerover',e=>{
  if(e.pointerType==='touch')return;
  const n=e.target.closest('.who button');if(n)return spin(n);
  const f=e.target.closest('.stool');if(f&&!f.dataset.ready){f.dataset.ready=1;$('[data-all]',f).dataset.all.split('|').forEach(s=>{new Image().src=s})}
});

/* ---------- clicks ---------- */
/* which page of this site a link goes to, or nothing if it leaves the site */
function inside(a){
  if(!PATHS)return a.getAttribute('href')[0]==='#'?known(a.getAttribute('href').slice(1).split('#')[0]):null;
  if(a.origin!==location.origin||a.target)return null;
  return a.pathname==='/'?'':known(a.pathname)||null;
}
document.addEventListener('click',e=>{
  const t=e.target,a=t.closest('a[href]'),dest=a&&inside(a);
  if(typeof dest==='string'&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
    kept[here]=scrollY;
    const section=sectionOf(a);
    if(find(dest)?.studies&&(section||dest===here&&sectionOf(location))){
      e.preventDefault();clicked=true;
      history[framed?'replaceState':'pushState'](null,'',to(dest)+(section?'#'+section:''));
      go();return;
    }
    if(dest===here){e.preventDefault();toggle(false);scrollTo({top:0,behavior:still.matches?'auto':'smooth'})}
    else{clicked=true;if(PATHS){e.preventDefault();history[framed?'replaceState':'pushState'](null,'',to(dest));go()}}
    return;
  }
  if(t.closest('[data-index]'))return toggle(panel.hidden);
  if(!panel.hidden&&!t.closest('#index'))toggle(false);
  const v=t.closest('#app [data-view]');if(v)return enlarge(v);
  const w=t.closest('.who button');if(w)return spin(w);
  const s=t.closest('.switch');
  if(s){const on=s.getAttribute('aria-checked')!=='true';s.setAttribute('aria-checked',on);$('.lamp').classList.toggle('off',!on);return}
  if(t.closest('.studies-back')){
    const links=$('.cuts');
    links.scrollIntoView({behavior:still.matches?'auto':'smooth'});
    links.focus({preventScroll:true});return;
  }
  const st=t.closest('[data-study]');
  if(st){const b=$(`[data-band="${st.dataset.study}"]`);b.scrollIntoView({behavior:still.matches?'auto':'smooth'});b.focus({preventScroll:true});return}
  if(t.matches('video')&&!t.controls)return t.paused?t.play():t.pause();
  const tb=t.closest('[data-turn]'),bk=t.closest('.book');
  if(tb)turn(+tb.dataset.turn);else if(bk)turn(e.clientX-bk.getBoundingClientRect().left<bk.offsetWidth*.35?-1:1);
});
function turn(d){
  const p=$$('.book img');if(!p.length)return;
  const c=Math.max(0,Math.min(p.length-1,p.filter(x=>x.classList.contains('t')).length+d));
  p.forEach((x,k)=>{x.loading='eager';x.classList.toggle('t',k<c)});$('.turn span').textContent=`${c+1} / ${p.length}`;
  $('[data-turn="-1"]').disabled=c===0;$('[data-turn="1"]').disabled=c===p.length-1;
}
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!panel.hidden){toggle(false);indexButton.focus()}
  if($('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return;
  const b=$('.book');if(b&&/^Arrow(Left|Right)$/.test(e.key)){const q=b.getBoundingClientRect();if(q.bottom>120&&q.top<innerHeight-120){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}}
});

/* ---------- invitation and flyer ---------- */
(()=>{
const A={front:'img/ec/front.webp',back:'img/ec/back.webp',flyer:'img/ec/flyer.webp',env:'img/ec/env.webp',open:'img/ec/open.webp'};
const d=$('#doc'),pic=$('#sheet'),stage=$('#stage'),hint=$('#hint'),x=$('#dismiss');let timer,last;
function item(k,label,fn){const b=document.createElement('button');b.type='button';const m=new Image();m.alt=label;m.src=A[k];b.append(m);b.onclick=fn;stage.append(b)}
function start(){clearTimeout(timer);stage.className='';stage.replaceChildren();item('env','Open the invitation',play);hint.textContent='Open the invitation'}
function reveal(){if(!d.open)return;stage.replaceChildren();stage.className='pair';for(const k of ['front','back'])item(k,'Enlarge the '+k,()=>sheet(k));hint.textContent='Select a side to enlarge · ';const r=document.createElement('button');r.type='button';r.textContent='Reset';r.onclick=start;hint.append(r);stage.firstChild.focus({preventScroll:true})}
function play(){if(still.matches)return reveal();const a=new Image();a.alt='The invitation unfolds';hint.textContent='';a.onload=()=>{if(d.open&&stage.firstChild===a)timer=setTimeout(reveal,2700)};a.onerror=reveal;a.src=A.open+'?replay='+Date.now();stage.replaceChildren(a)}
function sheet(k){clearTimeout(timer);pic.src=A[k];pic.alt=k==='flyer'?'Exhibition flyer':'Invitation, '+k;d.className='';stage.hidden=hint.hidden=true;pic.hidden=false;if(!d.open)d.showModal();d.scrollTo(0,0);x.textContent=k==='flyer'?'Close':'Back';x.focus({preventScroll:true})}
function back(){if(pic.hidden||pic.alt==='Exhibition flyer')return d.close();d.className='';pic.hidden=true;stage.hidden=hint.hidden=false;x.textContent='Close';stage.firstChild.focus()}
pic.onclick=e=>{const px=e.offsetX/pic.width,py=e.offsetY/pic.height;if(d.classList.toggle('zoom'))d.scrollTo(px*pic.width-innerWidth/2,py*pic.height-innerHeight/2);else d.scrollTo(0,0)};
document.addEventListener('click',e=>{const t=e.target.closest('[data-doc]');if(!t)return;last=t;if(t.dataset.doc==='flyer')return sheet('flyer');start();d.className='';pic.hidden=true;stage.hidden=hint.hidden=false;x.textContent='Close';d.showModal();stage.firstChild.focus()});
x.onclick=back;
d.addEventListener('close',()=>{clearTimeout(timer);d.className='';stage.replaceChildren();last&&last.focus({preventScroll:true})});
d.addEventListener('cancel',e=>{if(!pic.hidden&&pic.alt!=='Exhibition flyer'){e.preventDefault();back()}});
})();

draw(true);mark('house',!!route(),true);jumpStudy();

/* ---------- live preview in the editor (ericmosheim.com/admin) ---------- */
if(framed){
  const tell=()=>parent.postMessage({at:route()},'*');
  addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==location.origin||!e.data||!e.data.data)return;
    const m=e.data,was=here,y=scrollY;
    waiting=m.photos;Object.assign(RATIO,m.sizes);use(m.data);
    if(typeof m.go==='string'&&m.go!==route())history.replaceState(null,'',to(m.go));
    draw();mark('house',!!here,true);scrollTo(0,here===was?y:0);
  });
  const move=go;go=function(){move();tell()};
  addEventListener(PATHS?'popstate':'hashchange',tell);
  parent.postMessage({ready:1,at:route()},'*');
}

