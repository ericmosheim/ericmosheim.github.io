/* Writes a real page for every project, plus home, About, the sitemap and the not-found page.
   Run it with:  node build.js
   GitHub runs it by itself after every change, so you normally don't have to.
   Edit data.js for text, render.js for layouts, site.css for looks, site.js for behaviour. Never the .html files. */
const fs=require('fs'),vm=require('vm'),crypto=require('crypto');
process.chdir(__dirname);
const BASE='https://ericmosheim.com/',MADE='<!-- Made by build.js. Changes here are overwritten: edit data.js, render.js, site.css or site.js. -->';
const read=f=>fs.readFileSync(f,'utf8'),run=s=>vm.runInThisContext(s);
globalThis.window=globalThis;

/* width / height of every photo, read from the files themselves */
function size(f){
  const b=fs.readFileSync(f);
  if(b.toString('latin1',1,4)==='PNG')return [b.readUInt32BE(16),b.readUInt32BE(20)];
  if(b.toString('latin1',8,12)==='WEBP'){
    const k=b.toString('latin1',12,16);
    if(k==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
    if(k==='VP8L'){const n=b.readUInt32LE(21);return [1+(n&16383),1+(n>>14&16383)]}
    return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
  }
  for(let i=2;i<b.length;){
    if(b[i]!==255){i++;continue}
    const m=b[i+1];
    if(m>=192&&m<=207&&![196,200,204].includes(m))return [b.readUInt16BE(i+7),b.readUInt16BE(i+5)];
    i+=m===255?1:m===1||(m>=208&&m<=217)?2:2+b.readUInt16BE(i+2);
  }
}
run(read('data.js'));run(read('mark.js'));
const shown=JSON.stringify(window.SITE_DATA.items.filter(i=>!i.hidden))+JSON.stringify(window.SITE_DATA.site)+read('render.js');
const sizes={};
for(const f of [...new Set([...shown.matchAll(/img\/[\w\/-]+\.(?:jpe?g|png|webp)/g)].map(m=>m[0]).concat(fs.readdirSync('img').map(f=>'img/'+f).filter(f=>/\.(jpe?g|png|webp)$/.test(f))))].sort())
  if(fs.existsSync(f)){const s=size(f);if(s)sizes[f]=+(s[0]/s[1]).toFixed(4)}
const put=(f,s)=>{if(!fs.existsSync(f)||read(f)!==s){fs.writeFileSync(f,s);console.log('wrote',f)}};
/* Responsive copies are generated alongside the static pages. Keep originals for the viewer.
   Only publish variants we actually wrote. A missing converter falls back to the originals. */
const {spawnSync}=require('node:child_process');
const tool=['magick','convert'].find(name=>spawnSync(name,['-version']).status===0);
const variants={};
if(tool){
  const dest='img/responsive';
  fs.mkdirSync(dest,{recursive:true});
  const covers=new Set(window.SITE_DATA.items.filter(i=>!i.hidden).flatMap(i=>[i.card?.src||i.images[0]?.src,i.card?.phone]));
  for(const f of Object.keys(sizes)){
    if(!shown.includes(f)||!/^img\/[\w/-]+\.(jpe?g|webp)$/i.test(f)||f.includes('..')||f.startsWith(dest+'/'))continue;
    const [width]=size(f);
    const key=crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0,16);
    for(const w of covers.has(f)?[540,1000]:[960]){
      if(width<=w*1.1)continue;
      const out=dest+'/'+key+'-'+w+'.webp';
      if(!fs.existsSync(out)){
        const result=spawnSync(tool,[f+'[0]','-auto-orient','-resize',w+'x>','-strip','-quality','83',out]);
        if(result.status!==0||!fs.existsSync(out)||!fs.statSync(out).size){fs.rmSync(out,{force:true});console.warn('No preview for',f);continue}
      }
      if(fs.statSync(out).size<fs.statSync(f).size)(variants[f]??=[]).push([out,w]);
    }
  }
}else console.warn('Install ImageMagick to generate responsive copies');

put('sizes.js','/* Made by build.js: width divided by height of each photo. */\nwindow.SIZES='+JSON.stringify(sizes)+';\nwindow.PREVIEWS='+JSON.stringify(variants)+';\n');
run(read('sizes.js'));run(read('render.js'));
const {WORK,SITE,find,page,foot,title,list,sum,esc,themeCss,fontFile}=run('({WORK,SITE,find,page,foot,title,list,sum,esc,themeCss,fontFile})');

const v=f=>f+'?v='+crypto.createHash('md5').update(read(f)).digest('hex').slice(0,8);
/* the house, placed exactly where site.js puts it, so nothing jumps when the page wakes up */
function box(d){let x=0,y=0,c='',X=[],Y=[];const t=d.match(/[a-zA-Z]|-?[\d.]+/g);for(let i=0;i<t.length;){if(/[a-zA-Z]/.test(t[i])){c=t[i++];if(/z/i.test(c))continue}const a=+t[i++],b=+t[i++];if(c==='M'||c==='L'){x=a;y=b}else{x+=a;y+=b}if(c==='M')c='L';if(c==='m')c='l';X.push(x);Y.push(y)}return {l:Math.min(...X),r:Math.max(...X),t:Math.min(...Y),b:Math.max(...Y)}}
const house=window.MARK.house.at(-1),e=box(window.MARK.e),h=box(house),side=Math.max(h.r-h.l,h.b-h.t);
const icon=r=>r?`<svg viewBox="${[e.r-side,(h.t+h.b)/2-side/2,side,side].join(' ')}" aria-hidden="true"><path d="${house}" transform="translate(${(e.r-h.r).toFixed(1)} 0)"/></svg>`:`<svg viewBox="0 0 1100 500" aria-hidden="true"><path d="${window.MARK.e}"/></svg>`;
const plain=s=>s.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
const short=s=>s.length<=170?s:s.slice(0,170).replace(/\s+\S*$/,'').replace(/[,;:.]$/,'')+'…';
const says=r=>r==='about'?plain(SITE.about.statement):r?short(plain(find(r).text.join(' '))):SITE.description;
const photo=r=>BASE+(r==='about'?SITE.about.portrait:r?find(r).share||(find(r).images[0]||{src:'img/share.jpg'}).src:'img/share.jpg');
const me={'@type':'Person',name:'Eric Mosheim',url:BASE,jobTitle:'Designer and fabricator',sameAs:[SITE.instagram]};
const facts=r=>{const i=find(r),m=i&&(i.specs.find(s=>s[0]==='Materials')||[])[1];return JSON.stringify({'@context':'https://schema.org',...(i?{'@type':'CreativeWork',name:i.title,creator:me,dateCreated:i.date.slice(0,4),...(m?{material:m}:{}),description:plain(i.text.join(' ')),image:photo(r),url:BASE+r}:{...me,description:says(r)})}).replace(/</g,'\\u003c')};

/* the browser tab icon: the same wide e as the home page, in the site's main color, lighter on dark tabs */
put('icon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="25 -265 1030 1030"><style>path{fill:${SITE.theme.main}}@media(prefers-color-scheme:dark){path{fill:#a9b8f5}}</style><path d="${window.MARK.e}"/></svg>\n`);
const pv=f=>f+'?v='+crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const icons=`<link rel="icon" type="image/png" sizes="96x96" href="${pv('icon.png')}">
<link rel="icon" type="image/svg+xml" href="${pv('icon.svg')}">
<link rel="apple-touch-icon" href="${pv('apple-touch-icon.png')}">`;

const html=r=>{
  const main=page(r),end=foot(r),t=esc(title(r)),d=esc(says(r));
  return `<!DOCTYPE html>
<html lang="en" data-page="${sum(main+end)}">
<head>
${MADE}
<meta charset="utf-8">
<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${BASE+r}">
${r?'':`<script>/* old links such as /#ark go to /ark */(function(h){if(/(ericmosheim\\.com|\\.github\\.io|^localhost)$/.test(location.hostname)&&${JSON.stringify(['about',...WORK.map(i=>i.slug)])}.indexOf(h)>-1)location.replace(h)})(location.hash.slice(1))</script>\n`}${icons}
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:type" content="website">
<meta property="og:url" content="${BASE+r}">
<meta property="og:image" content="${photo(r)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
${[...new Set([SITE.theme.headings,SITE.theme.reading])].map(n=>`<link rel="preload" href="${fontFile(n)}" as="font" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${v('site.css')}">
<style id="theme">${themeCss()}</style>
<script type="application/ld+json">${facts(r)}</script>
</head>
<body class="${r?'inner':'home'}">
<header class="bar">
<a class="brand" href="./" aria-label="Eric Mosheim, all work">${icon(r)}<span>Eric Mosheim</span></a>
<nav class="links" aria-label="Site"><button type="button" data-index aria-expanded="false" aria-controls="index">Index</button><a href="about"${r==='about'?' aria-current="page"':''}>About</a></nav>
</header>
<nav id="index" aria-label="All work" hidden>${list(r)}</nav>
<main id="app">${main}</main>
<footer class="foot"><svg viewBox="0 0 1440 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16L0 4.8 6 6.6 12 7.8 18 6.7 25 5.5 31 5.2 37 5.8 44 4.1 50 3.1 56 2.8 62 3.2 69 4.6 75 5.6 81 5.9 88 4.8 94 5.3 100 4.1 106 5.4 113 4.1 119 5.1 125 5.0 132 3.8 138 6.3 144 6.7 150 6.1 157 7.4 163 7.4 169 5.2 176 7.2 182 6.8 188 6.5 194 5.6 201 6.3 207 6.5 213 7.8 220 7.4 226 7.2 232 8.7 238 7.9 245 8.1 251 6.7 257 8.6 264 7.9 270 7.9 276 8.1 282 8.1 289 8.5 295 8.3 301 8.1 308 7.7 314 8.0 320 6.6 326 5.7 333 5.2 339 5.6 345 8.0 352 7.7 358 7.3 364 6.3 371 4.8 377 5.0 383 5.8 389 5.7 396 6.8 402 7.7 408 8.0 415 6.4 421 7.1 427 6.7 433 8.1 440 6.9 446 7.6 452 7.9 459 6.2 465 5.6 471 6.1 477 6.4 484 6.5 490 8.3 496 9.8 503 8.1 509 8.0 515 7.3 521 8.2 528 6.7 534 6.1 540 6.7 547 4.0 553 4.6 559 4.7 565 4.6 572 6.4 578 8.7 584 7.6 591 7.1 597 6.2 603 6.9 609 8.1 616 8.1 622 6.8 628 6.7 635 6.7 641 6.8 647 6.0 653 6.1 660 6.2 666 6.1 672 6.8 679 7.4 685 7.3 691 7.2 697 7.1 704 5.2 710 4.3 716 2.9 723 4.7 729 3.5 735 4.3 742 6.2 748 6.7 754 6.5 760 5.6 767 6.7 773 7.0 779 8.5 786 9.8 792 8.0 798 6.5 804 5.7 811 6.5 817 6.5 823 5.7 830 6.1 836 4.6 842 6.3 848 6.9 855 7.8 861 7.4 867 8.1 874 7.0 880 6.1 886 5.7 892 5.0 899 4.9 905 6.1 911 5.2 918 5.7 924 6.7 930 5.1 936 6.1 943 7.0 949 7.1 955 6.4 962 6.9 968 5.5 974 4.2 980 4.8 987 6.6 993 6.8 999 5.4 1006 7.5 1012 6.7 1018 6.8 1024 5.3 1031 5.3 1037 5.1 1043 8.3 1050 6.9 1056 8.1 1062 6.2 1068 6.7 1075 5.4 1081 6.4 1087 7.7 1094 6.6 1100 8.7 1106 8.6 1113 7.5 1119 7.1 1125 6.4 1131 6.7 1138 6.9 1144 7.4 1150 8.3 1157 8.1 1163 8.0 1169 9.0 1175 9.4 1182 7.3 1188 7.9 1194 7.4 1201 7.6 1207 9.8 1213 9.6 1219 10.8 1226 8.0 1232 7.3 1238 5.7 1245 5.1 1251 6.5 1257 6.0 1263 5.8 1270 4.8 1276 3.9 1282 5.1 1289 6.0 1295 6.9 1301 5.1 1307 5.0 1314 3.3 1320 4.7 1326 3.7 1333 3.9 1339 5.8 1345 7.1 1351 5.2 1358 4.8 1364 4.4 1370 4.0 1377 5.4 1383 5.2 1389 6.1 1395 8.0 1402 7.6 1408 8.6 1414 7.3 1421 6.5 1427 5.3 1433 7.3 1440 5.6 1440 16z"/></svg><div id="foot">${end}</div></footer>
<dialog id="view" aria-label="Enlarged photograph"><img alt=""><div><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button><p aria-live="polite"></p><button type="button" data-close>Close</button></div></dialog>
<dialog id="doc" aria-label="Exquisite Corpse"><div id="stage" hidden></div><div id="hint" aria-live="polite" hidden></div><img id="sheet" hidden alt=""><button id="dismiss" type="button">Close</button></dialog>
<script src="${v('mark.js')}"></script>
<!-- data.js is fetched fresh on every visit, so new text shows up right away -->
<script>document.write('<script src="data.js?t='+Date.now()+'"><\\/script>')</script>
<script src="${v('sizes.js')}"></script>
<script src="${v('render.js')}"></script>
<script src="${v('site.js')}"></script>
</body>
</html>
`};
const routes=['','about',...WORK.map(i=>i.slug)];
for(const r of routes)put((r||'index')+'.html',html(r));

put('404.html',`<!DOCTYPE html>
<html lang="en">
<head>
${MADE}
<meta charset="utf-8">
<title>Page not found – Eric Mosheim</title>
<meta name="robots" content="noindex">
<link rel="icon" type="image/svg+xml" href="/${pv('icon.svg')}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>/* /ark/ or /Ark still find /ark */(function(p){if(${JSON.stringify(routes.slice(1))}.indexOf(p)>-1&&location.pathname!=='/'+p)location.replace('/'+p)})(location.pathname.toLowerCase().replace(/^\\/+|\\/+$/g,'').replace(/\\.html$/,''))</script>
<link rel="stylesheet" href="/${v('site.css')}">
<style>${themeCss().replace(/url\(fonts/g,'url(/fonts')}</style>
</head>
<body class="inner">
<header class="bar"><a class="brand" href="/">${icon('404')}<span>Eric Mosheim</span></a><nav class="links"><a href="/about">About</a></nav></header>
<main><div class="head"><h1>Page not found</h1><p><a class="txtlink" href="/">All work</a></p></div></main>
</body>
</html>
`);
put('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r=>`<url><loc>${BASE+r}</loc></url>`).join('\n')}\n</urlset>\n`);
put('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
/* pages of projects that were removed or hidden */
for(const f of fs.readdirSync('.'))if(/\.html$/.test(f)&&f!=='404.html'&&!routes.includes(f==='index.html'?'':f.slice(0,-5))&&read(f).includes(MADE)){fs.unlinkSync(f);console.log('removed',f)}

