import './styles/tailwind.css'
import './styles/main.scss'

// All FPS numbers live in public/data.js (window.GPU_DATA), loaded by a classic
// <script> in index.html so it can be edited or replaced without rebuilding.
const BASE=window.GPU_DATA;
if(!BASE){document.body.innerHTML='<p style="padding:40px;font:18px sans-serif;color:#fff">data.js was not found. Keep data.js in the same folder as this page.</p>';throw new Error('no data')}
const RES=['1080p','1440p','4K'],SLOT=['Low','Medium','High','Highest'],DER='isra',MAX=200,TGTS=[30,60,90,120,144];
const KEY='gpufps-data-v1',SKEY='gpufps-ui-v2';
const clone=o=>JSON.parse(JSON.stringify(o));
let D;try{const s=localStorage.getItem(KEY);D=s?JSON.parse(s):clone(BASE)}catch(e){D=clone(BASE)}
if(!D||!Array.isArray(D.games)||!Array.isArray(D.cards))D=clone(BASE);
// Edited data lives in localStorage. Bring in games and cards that were added to data.js
// since then, unless the user deleted them on purpose.
if(D!==BASE){const del=new Set(D.deleted||[]);
  BASE.cards.forEach(c=>{if(!del.has('card:'+c.id)&&!D.cards.some(x=>x.id===c.id)){const n=clone(c);delete n.yours;D.cards.push(n);
    D.games.forEach(g=>{const bg=BASE.games.find(x=>x.id===g.id);g.fps=g.fps||{};g.fps[c.id]=clone(bg?.fps?.[c.id]||{'1080p':[null,null,null,null],'1440p':[null,null,null,null],'4K':[null,null,null,null]})})}});
  BASE.games.forEach(g=>{if(!del.has('game:'+g.id)&&!D.games.some(x=>x.id===g.id)){const n=clone(g);D.cards.forEach(c=>{if(!n.fps[c.id])n.fps[c.id]={'1080p':[null,null,null,null],'1440p':[null,null,null,null],'4K':[null,null,null,null]}});D.games.push(n)}})}
// One-off switch of older saved data to CheckFPS: take the new links, notes and cells from data.js,
// keeping every number you entered yourself (tag u).
if(D.cfMig!==2){
  D.games.forEach(g=>{const b=BASE.games.find(x=>x.id===g.id);if(!b)return;
    ['cf','cfCap','note','notes','sources','sourceNote'].forEach(k=>{if(b[k]!==undefined)g[k]=clone(b[k]);else delete g[k]});
    if(b.cf)Object.keys(g.fps||{}).forEach(cid=>['1080p','1440p','4K'].forEach(r=>{const a=g.fps[cid][r];if(a)g.fps[cid][r]=a.map((cur,p)=>cur&&/u$/.test(cur)?cur:(b.fps?.[cid]?.[r]?.[p]??null))}))});
  D.cards.forEach(c=>{const b=BASE.cards.find(x=>x.id===c.id);if(!b)return;['cf','cfScores','note','sources','full'].forEach(k=>{if(b[k]!==undefined)c[k]=clone(b[k])})});
  D.pc=Object.assign({},D.pc,{cpuSlug:BASE.pc?.cpuSlug,ramGb:BASE.pc?.ramGb});D.tags=Object.assign({},D.tags,BASE.tags);D.cfMig=2}
/* ---------- CheckFPS ---------- */
// checkfps.js holds CheckFPS's calculator inputs; this is their formula, so numbers match the site.
const CFR=window.CHECKFPS||null;
const CF=CFR?{fetched:CFR.fetched,
  gpus:CFR.gpus.map(([slug,name,full,s,vram,laptop])=>({slug,name,full,s,vram,laptop})),
  games:CFR.games.map(([slug,name,app,img,gw,cw,rec,cap,ceil],i)=>({slug,name,app,img,gw,cw,rec,cap,ceil,rank:i})),
  cpus:CFR.cpus.map(([slug,name,sc,mc])=>({slug,name,sc,mc}))}:null;
const cfG=new Map((CF?.games||[]).map(g=>[g.slug,g])),cfC=new Map((CF?.gpus||[]).map(g=>[g.slug,g]));
const CFQ=['low','medium','high','ultra'];
const cfMath=(()=>{const Q={ultra:1,high:1.3,medium:1.7,low:2.2},RAM={32:1,16:.97,8:.85},RS=[1,.88,.68];
  const o=(e,t,r)=>Math.min(Math.max(e,t),r),gi=(sc,mc,x)=>Math.pow(Math.max(sc+21*(x?1:0)+.1*mc,0)/124.2,1.05),l=e=>e*(1+1.08*Math.max(0,e/75-1));
  const a=(e,t)=>{const r=o(e/t,0,3.5);return 1.2*t<=75?r*(1+.9*Math.max(0,r-1.2)):l(o(e,0,3.5*t))/l(t)};
  return(game,s,cpu,ri,q,ram)=>{const $s=s[ri],I=game.rec??50,Dd=.8*cpu.sc+.2*cpu.mc;
    const A=game.ceil>0?game.ceil*gi(cpu.sc,cpu.mc,/x3d/i.test(cpu.name)):null;
    const y=a($s,I),k=o(Dd/70,0,1.5),N=Q[q],S=RAM[ram],_=RS[ri];let z=Math.min(60*(y*game.gw+k*game.cw)*N*S*_,60*y*N*S*_);
    if(A>0)z=1/Math.pow(1/Math.pow(z,5)+1/Math.pow(A,5),.2);return o(Math.round(z),5,game.cap>0?Math.min(game.cap,500):500)}})();
const cpuOf=()=>CF?(CF.cpus.find(x=>x.slug===D.pc?.cpuSlug)||CF.cpus.find(x=>x.slug==='ryzen-7-5800x')||CF.cpus[0]):null;
const ramOf=()=>{const n=+D.pc?.ramGb||parseInt(D.pc?.ram)||16;return n>=32?32:n>=16?16:8};
const scoresOf=c=>c.cfScores||(c.cf&&cfC.get(c.cf)?.s)||null;
const blank=()=>({'1080p':[null,null,null,null],'1440p':[null,null,null,null],'4K':[null,null,null,null]});
// Fill every CheckFPS game × card cell that is empty or came from CheckFPS. Anything you typed stays.
function applyCF(){if(!CF)return;const cpu=cpuOf(),ram=ramOf();
  D.games.forEach(g=>{g.fps=g.fps||{};const gp=g.cf&&cfG.get(g.cf);
    D.cards.forEach(c=>{const s=scoresOf(c);if(!s)return;const o=g.fps[c.id]=g.fps[c.id]||blank();RES.forEach(r=>{o[r]=o[r]||[null,null,null,null]});
      if(gp){RES.forEach((r,ri)=>o[r].forEach((cur,p)=>{if(cur!=null&&!/c$/.test(cur))return;let n=cfMath(gp,s,cpu,ri,CFQ[p],ram),cap=g.cfCap||gp.cap;if(g.cfCap)n=Math.min(n,g.cfCap);
        o[r][p]=n+((cap&&n>=cap)||n>=500?'+':'')+'c'}));return}
      // a game CheckFPS doesn't list: scale from the closest card that has numbers, by CheckFPS score
      RES.forEach((r,ri)=>o[r].forEach((cur,p)=>{if(cur!=null)return;
        let best=null;D.cards.forEach(x=>{if(x===c)return;const xs=scoresOf(x),v=P(g.fps?.[x.id]?.[r]?.[p]);if(!xs||!v)return;const d=Math.abs(Math.log(xs[ri]/s[ri]));if(!best||d<best.d)best={d,v,xs}});
        if(best){let n=Math.round(best.v.v*s[ri]/best.xs[ri]);const capd=/\+/.test(best.v.l);if(capd&&n>=best.v.v)o[r][p]=best.v.l.replace(/[–-].*/,'')+'r';else o[r][p]=n+'r'}}))})})}
const TAGS=()=>Object.assign({c:'CheckFPS',m:'Measured',e:'Estimate',i:'Interpolated',s:'Pixel-scaled',r:'Ratio-scaled',a:'Assumed',u:'Your measurement'},D.tags||{});
const TAGDESC={c:'The CheckFPS calculator (checkfps.io), worked out for the CPU and RAM on the Your PC tab.',m:'Gameplay recording or published review.',e:'FPS-calculator site or comparison table (CheckFPS, dropreference, pc-builds).',i:'Halfway between the neighbouring presets.',s:'Scaled from 1080p by pixel count; usually a bit pessimistic.',r:'Scaled from another preset or another card using a typical gap.',a:'Assumed equal to a closely related case (GTA V Legacy ≈ Enhanced).',u:'A number you entered yourself.'};
const TABS=['table','overview','compare','games','add','pc','edit','notes'];
let st={res:'1080p',pre:2,hide:false,off:{},tres:'all',tpre:2,tab:'table',game:null,q:'',sort:null,A:null,B:null,tgt:60};
try{Object.assign(st,JSON.parse(localStorage.getItem(SKEY)||'{}'))}catch(e){}
const saveUI=()=>{try{const{q,...k}=st;localStorage.setItem(SKEY,JSON.stringify(k))}catch(e){}};
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){};document.getElementById('edited').classList.toggle('on',true)};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cssv=s=>String(s||'').replace(/[<>"';{}]/g,'');
const art=(id,f)=>`https://cdn.cloudflare.steamstatic.com/steam/apps/${encodeURIComponent(id)}/${f}`;
const slug=s=>String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'x';
const uid=(s,list)=>{let b=slug(s),i=b,n=2;while(list.some(x=>x.id===i))i=b+'-'+n++;return i};
const P=c=>{if(c==null||c==='')return null;c=String(c);const k=/[a-z]$/.test(c)?c.slice(-1):'u',l=/[a-z]$/.test(c)?c.slice(0,-1):c;const ns=l.replace(/\+/g,'').split(/[–-]/).map(parseFloat).filter(x=>!isNaN(x));if(!ns.length)return null;return{l,v:ns.reduce((a,b)=>a+b,0)/ns.length,k,der:DER.includes(k)}};
const vis=c=>c&&!(st.hide&&c.der)?c:null;
const val=(g,cid,r,p)=>vis(P(g.fps?.[cid]?.[r]?.[p]));
const zone=v=>v<30?'z0':v<60?'z1':v<120?'z2':'z3';
const rl=r=>r==='1440p'?'1440p (2K)':r;
const pct=v=>Math.min(100,v/MAX*100);
const pre=c=>c.k==='m'||c.k==='u'?'':'~';
// number with a quiet "~" for estimates, so the figure itself stays the loudest thing
const fmt=v=>`${pre(v)?'<span class="t">~</span>':''}${esc(v.l)}`;
const PTITLE=['Lowest preset','Medium preset','High preset','Very High in GTA V, Maximum in Elden Ring, Epic in Fortnite, Ultra elsewhere'];
const yours=()=>D.cards.find(c=>c.yours)||D.cards[0];
const shown=()=>D.cards.filter(c=>c.yours||!st.off[c.id]);
const games=()=>{const q=st.q.trim().toLowerCase();return q?D.games.filter(g=>g.name.toLowerCase().includes(q)):D.games};
const gm=(a,b)=>{const r=[];D.games.forEach(g=>{const x=val(g,a,st.res,st.pre),y=val(g,b,st.res,st.pre);if(x&&y)r.push(y.v/x.v)});return r.length?Math.exp(r.reduce((s,v)=>s+Math.log(v),0)/r.length):null};
// poster:false in data.js = Steam has no portrait art for this game; use posterCss instead
// g.img = artwork for games not on Steam (from CheckFPS). Steam portrait art falls back to the wide header.
const hasPoster=g=>(g.steamApp&&g.poster!==false)||!!(g.img&&!g.posterCss);
const safeUrl=u=>/^https:\/\/[^\s"'<>()]+$/.test(u||'')?u:'';
const posterSrc=g=>g.steamApp&&g.poster!==false?art(g.steamApp,'library_600x900.jpg'):safeUrl(g.img);
const fallback=g=>g.steamApp?`this.onerror=function(){this.remove()};this.src='${art(g.steamApp,'header.jpg')}'`:'this.remove()';
const poster=(g,cls='')=>hasPoster(g)?`<div class="poster ${cls}"><span class="ph">${esc(g.name)}</span><img loading="lazy" src="${esc(posterSrc(g))}" alt="${esc(g.name)} cover art" onerror="${fallback(g)}"></div>`:`<div class="poster drawn ${cls}" style="background:${cssv(g.posterCss)||'linear-gradient(150deg,#3a3a48,#15151b)'}"><span class="ph">${esc(g.name.toUpperCase())}</span></div>`;
const thumb=(g,cls='th-img')=>hasPoster(g)?`<img class="${cls}" loading="lazy" src="${esc(posterSrc(g))}" alt="" onerror="${g.steamApp?fallback(g).replace("function(){this.remove()}","function(){this.style.visibility='hidden'}"):"this.style.visibility='hidden'"}">`:`<span class="${cls} tp" style="display:inline-block;background:${cssv(g.posterCss)||'#3a3a48'}"></span>`;
const bannerCss=g=>g.steamApp?`background-image:url('${art(g.steamApp,'library_hero.jpg')}')`:safeUrl(g.img)?`background-image:url('${safeUrl(g.img)}')`:`background:${cssv(g.bannerCss)||'linear-gradient(120deg,#1b1b24,#3a1520)'}`;
const tipOf=(g,c,r,p,v)=>`${c.name} · ${g.name} · ${rl(r)} ${g.presets[p]||SLOT[p]} — ${v?`${pre(v)}${v.l} FPS · ${TAGS()[v.k]||v.k}`:'no figure'}`;
// count-up animation
const countUp=(el,to,fmt,dur=900)=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!isFinite(to)){el.textContent=fmt(to);return}const t0=performance.now(),from=0;const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const growBars=root=>requestAnimationFrame(()=>requestAnimationFrame(()=>root.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%')));

/* ---------- hero ---------- */
function drawHero(){
  const y=yours(),others=shown().filter(c=>c!==y);
  const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
  $('h1').innerHTML=`<span class="you" style="color:${cssv(y.color)}">Your ${esc(y.name)}</span><span class="vs">vs ${others.length<=10?words[others.length]:others.length} upgrade${others.length===1?'':'s'}</span>`;
  $('cardChips').innerHTML=others.map(c=>`<span class="cchip" style="--c:${cssv(c.color)}"><i></i>${esc(c.name)}<small>${esc(c.vram||'')}</small></span>`).join('');
  $('heroP').textContent=`${D.games.length} games at 1080p, 1440p (2K) and 4K, every preset, native resolution with ray tracing and upscaling off. Compare, sort and edit everything below.`;
  const fg=D.games.filter(g=>g.steamApp&&g.poster!==false).slice(0,12),n=fg.length;
  $('fan').innerHTML=fg.map((g,i)=>{const m=(n-1)/2,rot=(i-m)*(30/Math.max(n,1)),x=n>1?i*(70/(n-1)):35,yy=Math.abs(i-m)*(60/Math.max(n,1));const t=`rotate(${rot}deg) translateY(${yy}px)`;return `<img src="${esc(posterSrc(g))}" alt="" style="left:${x}%;--t:${t};transform:${t};z-index:${20-Math.round(Math.abs(i-m)*2)}" onerror="this.remove()">`}).join('');
  const N=D.games.length;
  const at60=D.games.filter(g=>{const v=val(g,y.id,'1080p',2);return v&&v.v>=60}).length;
  const fast=others.map(c=>({c,m:(()=>{const r=[];D.games.forEach(g=>{const a=P(g.fps?.[y.id]?.['1080p']?.[2]),b=P(g.fps?.[c.id]?.['1080p']?.[2]);if(a&&b)r.push(b.v/a.v)});return r.length?Math.exp(r.reduce((s,v)=>s+Math.log(v),0)/r.length):0})()})).sort((a,b)=>b.m-a.m)[0];
  let meas=0,tot=0;D.games.forEach(g=>Object.values(g.fps||{}).forEach(o=>RES.forEach(r=>(o[r]||[]).forEach(c=>{if(c!=null){tot++;const p=P(c);if(p&&p.k==='c')meas++}}))));
  const at4k=D.games.filter(g=>{const v=val(g,y.id,'4K',0);return v&&v.v>=30}).length;
  $('stats').innerHTML=`<div class="stat"><b id="s1" style="color:${cssv(y.color)}">0</b><span>games your ${esc(y.name)} runs at 60+ FPS (1080p High)</span></div>
  <div class="stat"><b id="s2" style="color:${cssv(fast?.c.color||'#fff')}">0</b><span>${fast?`average speed-up of the ${esc(fast.c.name)} over your card (1080p High)`:'add a card to compare'}</span></div>
  <div class="stat"><b id="s3">0</b><span>games your card holds 30+ FPS at native 4K, even on Low</span></div>
  <div class="stat"><b id="s4">0</b><span>of ${tot} figures come from the CheckFPS calculator, for your ${esc(cpuOf()?.name.replace(/^(AMD|Intel) /,'')||'CPU')} and ${ramOf()} GB RAM</span></div>`;
  countUp($('s1'),at60,v=>`${Math.round(v)}/${N}`);countUp($('s2'),fast?fast.m:0,v=>v.toFixed(1)+'×');countUp($('s3'),at4k,v=>`${Math.round(v)}/${N}`);countUp($('s4'),meas,v=>String(Math.round(v)));
  $('edited').classList.toggle('on',(()=>{try{return !!localStorage.getItem(KEY)}catch(e){return false}})());
}

/* ---------- bar controls ---------- */
function drawBar(){
  $('resSeg').innerHTML=RES.map(r=>`<button type="button" aria-pressed="${r===st.res}" data-r="${r}">${rl(r)}</button>`).join('');
  $('preSeg').innerHTML=SLOT.map((p,i)=>`<button type="button" aria-pressed="${i===st.pre}" data-p="${i}" title="${esc(PTITLE[i])}">${p}</button>`).join('');
  $('hide').checked=st.hide;
  const opt=D.cards.filter(c=>!c.yours);
  $('cardToggles').innerHTML=`<span class="mini" role="group" aria-label="Show cards"><button type="button" data-all="1">All</button><button type="button" data-all="0">None</button></span>`+opt.map(c=>`<label class="chk"><input type="checkbox" data-c="${esc(c.id)}" ${st.off[c.id]?'':'checked'}><i style="background:${cssv(c.color)}"></i>${esc(c.name)}</label>`).join('')+`<button type="button" class="addchip sm" data-go="add">+ Add a card</button>`;
  const on=opt.filter(c=>!st.off[c.id]).length;
  $('fsum').textContent=`${on} of ${opt.length} cards${st.hide?' · sourced only':''}${st.q?` · “${st.q}”`:''}${document.body.classList.contains('t-overview')||document.body.classList.contains('t-compare')?` · ${st.res} ${SLOT[st.pre]}`:''}`;
}

/* ---------- table ---------- */
function drawTable(){
  const rs=st.tres==='all'?RES:[st.tres],ps=st.tpre==='all'?[0,1,2,3]:[st.tpre],n=rs.length*ps.length;
  const showR=rs.length>1,showP=ps.length>1,lead=1+(showR?1:0)+(showP?1:0);
  $('tResSeg').innerHTML=['all',...RES].map(r=>`<button type="button" aria-pressed="${r===st.tres}" data-r="${r}">${r==='all'?'All resolutions':rl(r)}</button>`).join('');
  $('tPreSeg').innerHTML=['all',0,1,2,3].map(p=>`<button type="button" aria-pressed="${p===st.tpre}" data-p="${p}">${p==='all'?'All presets':SLOT[p]}</button>`).join('');
  $('tblTitle').textContent=`Everything · ${st.tres==='all'?'all resolutions':rl(st.tres)} · ${st.tpre==='all'?'all presets':SLOT[st.tpre]}`;
  const cols=shown(),y=yours();
  let gs=games().slice();
  if(st.sort){const{col,dir}=st.sort;const score=g=>{if(col==='name')return g.name.toLowerCase();let s=0,k=0;rs.forEach(r=>ps.forEach(p=>{const v=val(g,col,r,p);if(v){s+=v.v;k++}}));return k?s/k:-1};
    gs.sort((a,b)=>{const x=score(a),z=score(b);return (x<z?-1:x>z?1:0)*dir})}
  const at60=cols.map(()=>0);let total=0;
  const body=gs.map(g=>{let rows='',first=true;
    rs.forEach(r=>ps.forEach((p,pi)=>{total++;
      const cells=cols.map((c,ci)=>{const v=val(g,c.id,r,p);if(v&&v.v>=60)at60[ci]++;
        const cls=!v?'c-x':`${zone(v.v)}${v.der?' c-d':''}${v.k==='u'?' c-u':''}`;
        return `<td class="v ${cls}" data-g="${esc(g.id)}" data-c="${esc(c.id)}" data-r="${r}" data-p="${p}" data-tip="${esc(tipOf(g,c,r,p,v))}">${v?fmt(v):'—'}</td>`}).join('');
      rows+=`<tr>${first?`<td class="gn" rowspan="${n}"><a href="#${esc(g.id)}">${thumb(g)}<span><span>${esc(g.name)}</span><small>${esc(showP?(g.sub||'').split(' · ')[0]:(g.presets[ps[0]]||SLOT[ps[0]]))}</small></span></a></td>`:''}${showR?`<td class="rs${pi===0?' r1':''}">${pi===0?rl(r):''}</td>`:''}${showP?`<td class="rs">${esc(g.presets[p]||SLOT[p])}</td>`:''}${cells}</tr>`;first=false}));
    return `<tr class="sep"><td colspan="${cols.length+lead}"></td></tr>${rows}`}).join('');
  const arr=k=>st.sort&&st.sort.col===k?`<span class="arr">${st.sort.dir>0?'▲':'▼'}</span>`:'';
  $('mt').innerHTML=`<thead><tr><th class="sort" data-sort="name">Game${arr('name')}</th>${showR?'<th>Resolution</th>':''}${showP?'<th>Setting</th>':''}${cols.map(c=>`<th class="sort" data-sort="${esc(c.id)}" data-tip="Sort by ${esc(c.name)}">${esc(c.name)}${arr(c.id)}<br><span style="font-weight:500;color:var(--mute)">${c.yours?'yours':esc(c.vram||'')}</span><i class="sw" style="background:${cssv(c.color)}"></i></th>`).join('')}</tr></thead>
  <tbody>${body||`<tr><td colspan="${cols.length+3}" class="rs" style="text-align:left;padding:16px">No games match "${esc(st.q)}".</td></tr>`}</tbody>
  <tfoot><tr><td colspan="${lead}" style="text-align:left">Rows at 60+ FPS</td>${at60.map(k=>`<td>${k} of ${total}</td>`).join('')}</tr></tfoot>`;
}

/* ---------- overview ---------- */
function drawOverview(){
  $('ovTitle').textContent=`${rl(st.res)} · ${SLOT[st.pre]}`;
  const y=yours(),cols=shown();
  const br=(c,v)=>`<div class="br"><span class="lab">${esc(c.name.replace(/^(GTX|RTX|RX) /,''))}</span><div class="trk"><div class="fill${v&&v.der?' d':''}" data-w="${v?pct(v.v):0}" style="background:${cssv(c.color)}"></div><span class="mk" style="left:${60/MAX*100}%"></span></div><span class="v num${v?'':' na'}">${v?fmt(v):'—'}</span></div>`;
  $('cards').innerHTML=games().map(g=>`<a class="card" href="#${esc(g.id)}">${poster(g)}<div><h4>${esc(g.name)}</h4><p class="ps">${esc(g.presets[st.pre]||SLOT[st.pre])}</p>${cols.map(c=>br(c,val(g,c.id,st.res,st.pre))).join('')}</div></a>`).join('')||`<p class="mute">No games match "${esc(st.q)}".</p>`;
  growBars($('cards'));
}

/* ---------- compare ---------- */
function drawCompare(){
  const opts=D.cards.map(c=>`<option value="${esc(c.id)}">${esc(c.name)} ${esc(c.vram||'')}${c.yours?' (yours)':''}</option>`).join('');
  if(!D.cards.some(c=>c.id===st.A))st.A=yours().id;
  if(!D.cards.some(c=>c.id===st.B))st.B=(D.cards.find(c=>c.id==='rx9060xt')||D.cards.find(c=>c.id!==st.A)||D.cards[0]).id;
  $('cA').innerHTML=opts;$('cB').innerHTML=opts;$('cA').value=st.A;$('cB').value=st.B;
  $('tgtSeg').innerHTML=TGTS.map(t=>`<button type="button" aria-pressed="${t===st.tgt}" data-t="${t}">${t}</button>`).join('');
  const A=D.cards.find(c=>c.id===st.A),B=D.cards.find(c=>c.id===st.B);
  const m=gm(A.id,B.id);
  $('cmpBig').style.color=cssv(B.color);
  countUp($('cmpBig'),m||0,v=>m?v.toFixed(2)+'×':'–',800);
  $('cmpLine').innerHTML=m?`The <b style="color:${cssv(B.color)}">${esc(B.name)}</b> averages <b>${m>=1?'+':''}${Math.round((m-1)*100)}%</b> ${m>=1?'more':'fewer'} frames than the <b style="color:${cssv(A.color)}">${esc(A.name)}</b> at ${rl(st.res)} ${SLOT[st.pre]}, across the games where both have a figure (geometric mean).`:'These two cards have no games with figures for both at this resolution and preset.';
  const rows=games().map(g=>({g,a:val(g,A.id,st.res,st.pre),b:val(g,B.id,st.res,st.pre)})).sort((x,z)=>((z.a&&z.b?z.b.v/z.a.v:0)-(x.a&&x.b?x.b.v/x.a.v:0)));
  const mx=Math.max(120,...rows.flatMap(r=>[r.a?.v||0,r.b?.v||0]))*1.08;
  const L=v=>Math.min(100,v/mx*100);
  $('dumb').innerHTML=`<div class="legend" style="margin:0 0 6px"><span><i style="background:${cssv(A.color)};border-radius:50%"></i>${esc(A.name)}</span><span><i style="background:${cssv(B.color)};border-radius:50%"></i>${esc(B.name)}</span><span>dashed line: ${st.tgt} FPS target</span></div>`+rows.map(({g,a,b})=>{
    const lo=Math.min(a?.v??0,b?.v??0),hi=Math.max(a?.v??0,b?.v??0);const gain=a&&b?b.v/a.v:null;
    return `<div class="db"><div class="nm">${thumb(g)}<span>${esc(g.name)}<small>${esc(g.presets[st.pre]||'')}</small></span></div>
    <div class="dtrack"><span class="ax"></span><span class="tg" style="left:${L(st.tgt)}%"></span>${a&&b?`<span class="seg2" style="left:${L(lo)}%;width:${L(hi)-L(lo)}%;background:linear-gradient(90deg,${cssv(A.color)},${cssv(B.color)})"></span>`:''}
    ${a?`<span class="dot" style="left:${L(a.v)}%;background:${cssv(A.color)}" data-tip="${esc(tipOf(g,A,st.res,st.pre,a))}"></span>`:''}${b?`<span class="dot" style="left:${L(b.v)}%;background:${cssv(B.color)}" data-tip="${esc(tipOf(g,B,st.res,st.pre,b))}"></span>`:''}</div>
    <span class="gain" style="color:${gain==null?'var(--mute)':gain>=1?cssv(B.color):cssv(A.color)}">${gain==null?'no data':(gain>=1?'+':'')+Math.round((gain-1)*100)+'%'}</span></div>`}).join('');
  // target hits for all shown cards
  const N=games().length;
  $('hitsTitle').textContent=`Games at ${st.tgt}+ FPS · ${rl(st.res)} ${SLOT[st.pre]}`;
  $('hits').innerHTML=shown().map(c=>{const k=games().filter(g=>{const v=val(g,c.id,st.res,st.pre);return v&&v.v>=st.tgt}).length;
    return `<div class="hit"><span style="font-weight:600">${esc(c.name)}${c.yours?' <span class="mute">(yours)</span>':''}</span><div class="trk"><div class="fill" data-w="${N?k/N*100:0}" style="background:${cssv(c.color)}"></div></div><b>${k}/${N}</b></div>`}).join('');
  growBars($('hits'));
  // best preset that holds target
  $('bestTitle').textContent=`Best setting for ${st.tgt}+ FPS at ${rl(st.res)}`;
  const bestP=(g,c)=>{for(let p=3;p>=0;p--){const v=val(g,c.id,st.res,p);if(v&&v.v>=st.tgt)return{p,v}}return null};
  const bc=(g,c)=>{const b=bestP(g,c);if(b)return `<td class="${zone(b.v.v)}${b.v.der?' c-d':''}" data-tip="${esc(tipOf(g,c,st.res,b.p,b.v))}">${esc(g.presets[b.p]||SLOT[b.p])} · ${esc(pre(b.v)+b.v.l)}</td>`;const lo=val(g,c.id,st.res,0);return `<td class="c-x">${lo?`Not even Low (${esc(pre(lo)+lo.l)})`:'no data'}</td>`};
  $('best').innerHTML=`<thead><tr><th>Game</th><th>${esc(A.name)}<i class="sw" style="background:${cssv(A.color)}"></i></th><th>${esc(B.name)}<i class="sw" style="background:${cssv(B.color)}"></i></th></tr></thead><tbody>${games().map(g=>`<tr><td class="gn">${esc(g.name)}</td>${bc(g,A)}${bc(g,B)}</tr>`).join('')}</tbody>`;
}

/* ---------- games ---------- */
function drawGames(){
  if(!D.games.some(g=>g.id===st.game))st.game=D.games[0]?.id;
  $('gchips').innerHTML=games().map(g=>`<button type="button" data-g="${esc(g.id)}" aria-pressed="${g.id===st.game}">${thumb(g,'')}${esc(g.name)}</button>`).join('')+`<button type="button" class="addchip" data-go="add">+ Add a game</button>`;
  const g=D.games.find(x=>x.id===st.game);if(!g){$('gameView').innerHTML='';return}
  const y=yours(),cols=shown(),a0=val(g,y.id,'1080p',2);
  const mults=cols.filter(c=>c!==y).map(c=>{const v=val(g,c.id,'1080p',2);return{c,m:a0&&v?v.v/a0.v:null}}).filter(x=>x.m);
  const best=mults.sort((p,q)=>q.m-p.m)[0];
  const heat=c=>{let h=`<div class="hm"><span></span>${g.presets.map(p=>`<span class="h">${esc(p)}</span>`).join('')}`;
    RES.forEach(r=>{h+=`<span class="rl">${r==='1440p'?'2K':r==='1080p'?'1080':'4K'}</span>`;[0,1,2,3].forEach(p=>{const v=val(g,c.id,r,p),a=c===y?null:val(g,y.id,r,p);
      h+=v?`<div class="hc ${zone(v.v)}${v.der?' c-d':''}${v.k==='u'?' c-u':''}" data-tip="${esc(tipOf(g,c,r,p,v))}"><b class="num">${fmt(v)}</b>${a?`<small>${(v.v/a.v).toFixed(1)}×</small>`:''}</div>`:`<div class="hc c-x"><b>—</b></div>`})});return h+'</div>'};
  $('gameView').innerHTML=`<section class="game">
  <div class="banner pad" style="${bannerCss(g)}"><div class="wrap">${poster(g)}<div><h2 class="disp">${esc(g.name)}</h2><p class="sub">${esc(g.sub||'')}</p></div>
  <div class="big">${best?`<b style="color:${cssv(best.c.color)}">${best.m.toFixed(1)}×</b><span>${esc(best.c.name)} vs your ${esc(y.name)} · 1080p High</span>`:''}${mults.slice(1).map(x=>`<span style="color:${cssv(x.c.color)}">${esc(x.c.name)}: ${x.m.toFixed(1)}×</span>`).join('')}</div></div></div>
  <div class="gbody pad"><div class="wrap">
    ${g.note?`<p class="note">${esc(g.note)}</p>`:''}
    <div class="grids">${cols.map(c=>`<div class="box gpanel"><h5><i class="chkdot" style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${cssv(c.color)}"></i>${esc(c.name)} ${esc(c.vram||'')}${c===y?'<small>yours</small>':'<small>× = vs yours</small>'}</h5>${heat(c)}</div>`).join('')}</div>
    <div class="legend"><span><i class="z0"></i>under 30 FPS</span><span><i class="z1"></i>30–59</span><span><i class="z2"></i>60–119</span><span><i class="z3"></i>120+</span><span><i class="c-d" style="background:#333"></i>derived</span><span>hover a cell for its source</span></div>
    ${(g.notes||[]).length?`<ul class="notes">${g.notes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
    ${cfSrc(g)}<p class="src">${g.sourceNote?esc(g.sourceNote):(g.sources||[]).length?'Sources: '+g.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · '):''}</p>
  </div></div></section>`;
}

/* ---------- pc + notes + footer ---------- */
function drawPC(){drawCpuSel();
  const pc=D.pc||{},lab={cpu:'CPU',gpu:'GPU',ram:'RAM',board:'Motherboard',storage:'Storage',monitor:'Monitor',os:'OS'};
  $('specs').innerHTML=Object.keys(lab).filter(k=>pc[k]).map(k=>`<div class="${k==='gpu'?'hl':''}"><dt>${lab[k]}</dt><dd>${esc(pc[k])}</dd></div>`).join('');
  const y=yours(),N=D.games.length,c60=D.games.filter(g=>{const v=val(g,y.id,'1080p',2);return v&&v.v>=60}).length;
  const b=D.cards.find(c=>c.id==='rx9060xt');const m=b?(()=>{const r=[];D.games.forEach(g=>{const a=P(g.fps?.[y.id]?.['1080p']?.[2]),z=P(g.fps?.[b.id]?.['1080p']?.[2]);if(a&&z)r.push(z.v/a.v)});return r.length?Math.exp(r.reduce((s,v)=>s+Math.log(v),0)/r.length):null})():null;
  $('verd').innerHTML=`<div><b style="color:var(--acc)">Native 4K is out of reach</b><p>At 4K, your ${esc(y.name)} can't come close to your monitor's 144 Hz in any of these games, and most fall below 30 FPS even on Low.</p></div>
  <div><b>Play at 1080p on this screen</b><p>1080p divides evenly into 4K (each pixel becomes a 2×2 block), so it looks cleaner on your monitor than 1440p. At 1080p High your card holds 60+ FPS in ${c60} of ${N} games.</p></div>
  <div><b>The numbers are worked out for your CPU</b><p>Every CheckFPS figure uses CheckFPS's own formula with your ${esc(cpuOf()?.name||'processor')} and ${ramOf()} GB of RAM. In CPU-heavy games such as PoE, Dota 2, Minecraft and Valorant, the processor sets the ceiling for the fastest cards. Change either one above and the whole page updates.</p></div>
  <div><b>Upgrade the GPU first</b><p>Keep the 5800X, 32 GB RAM and B550 board and replace the graphics card.${b&&m?` The ${esc(b.full||b.name)} averages about ${m.toFixed(1)}× your card at 1080p High across these games, with 16 GB of video memory. It runs at PCIe 4.0 on your B550 board, which costs very little.`:''} Check your power supply's wattage and connectors before buying; it isn't in your spec list.</p></div>`;
  const T=TAGS();
  $('tagdl').innerHTML=Object.keys(T).map(k=>`<dt>${esc(T[k])} <span class="mute">(${k})</span></dt><dd>${esc(TAGDESC[k]||'')}</dd>`).join('');
  $('cardnotes').innerHTML=D.cards.map(c=>`<div class="box"><h5><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${cssv(c.color)}"></i>${esc(c.name)} ${esc(c.vram||'')}</h5><p>${esc(c.note||'No notes.')}</p>${(c.sources||[]).length?`<p class="src">${c.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`:''}</div>`).join('');
  $('foot').textContent=`Game artwork from the Steam store, used for identification; games not on Steam get a drawn poster. Data last compiled ${D.updated||''}.`;
}

/* ---------- edit ---------- */
function drawEdit(){
  if(CF&&$('agLike').options.length<2){$('agLike').innerHTML='<option value="">None, I’ll type the numbers</option>'+CF.games.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(g=>`<option value="${esc(g.slug)}">${esc(g.name)}</option>`).join('');
    $('acLike').innerHTML='<option value="">None, I’ll type the numbers</option>'+CF.gpus.slice().sort((a,b)=>b.s[0]-a.s[0]).map(g=>`<option value="${esc(g.slug)}">${esc(g.name)}</option>`).join('')}
  const gsel=$('eGame'),csel=$('eCard'),pg=gsel.value,pc=csel.value;
  gsel.innerHTML=D.games.map(g=>`<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('');
  csel.innerHTML=D.cards.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  if(D.games.some(g=>g.id===pg))gsel.value=pg;if(D.cards.some(c=>c.id===pc))csel.value=pc;
  drawEGrid();
  $('clist').innerHTML=D.cards.map(c=>`<div class="citem"><input type="radio" name="yours" value="${esc(c.id)}" ${c.yours?'checked':''} aria-label="Mark ${esc(c.name)} as your card"><input class="inp" type="text" value="${esc(c.name)}" data-cn="${esc(c.id)}" aria-label="Card name"><input class="inp" type="text" value="${esc(c.vram||'')}" data-cv="${esc(c.id)}" aria-label="Video memory"><input class="inp" type="color" value="${esc(/^#[0-9a-f]{6}$/i.test(c.color)?c.color:'#888888')}" data-cc="${esc(c.id)}" aria-label="Colour"><button class="btn warnb" type="button" data-delc="${esc(c.id)}">Delete</button></div>`).join('');
  $('glist').innerHTML=D.games.map(g=>`<div class="citem" style="grid-template-columns:auto 1fr auto">${thumb(g)}<input class="inp" type="text" value="${esc(g.name)}" data-gn="${esc(g.id)}" aria-label="Game name"><button class="btn warnb" type="button" data-delg="${esc(g.id)}">Delete</button></div>`).join('');
}
const SHORT={m:'Measured',e:'Estimate',i:'Interp.',s:'Pixel',r:'Ratio',a:'Assumed',u:'Mine'};
const tagOpts=(sel,short)=>Object.entries(TAGS()).map(([k,v])=>`<option value="${k}" ${k===sel?'selected':''} title="${esc(v)}">${esc(short?(SHORT[k]||v):v)}</option>`).join('');
function drawEGrid(){
  const g=D.games.find(x=>x.id===$('eGame').value),c=D.cards.find(x=>x.id===$('eCard').value);if(!g||!c){$('eGrid').innerHTML='';return}
  let h=`<span></span>${[0,1,2,3].map(p=>`<span class="h">${esc(g.presets[p]||SLOT[p])}</span>`).join('')}`;
  RES.forEach(r=>{h+=`<span class="rl">${r==='1440p'?'2K':r==='1080p'?'1080':'4K'}</span>`;[0,1,2,3].forEach(p=>{const raw=g.fps?.[c.id]?.[r]?.[p];const v=P(raw);
    h+=`<div class="ecell"><input data-r="${r}" data-p="${p}" value="${v?esc(v.l):''}" aria-label="${esc(rl(r)+' '+(g.presets[p]||SLOT[p]))} FPS"><select data-r="${r}" data-p="${p}" aria-label="Source">${tagOpts(v?v.k:'u',true)}</select></div>`})});
  $('eGrid').innerHTML=h;
}
const clean=s=>String(s||'').trim().replace(/\s+/g,'').replace(/-/g,'–').replace(/[^0-9.+–]/g,'');
const setCell=(g,cid,r,p,v,k)=>{g.fps=g.fps||{};g.fps[cid]=g.fps[cid]||{};RES.forEach(x=>{g.fps[cid][x]=g.fps[cid][x]||[null,null,null,null]});const c=clean(v);g.fps[cid][r][p]=c&&P(c+k)?c+k:null};
const flash=(id,t)=>{const e=$(id);e.textContent=t;clearTimeout(e._t);e._t=setTimeout(()=>e.textContent='',3500)};
function serialize(){let j=JSON.stringify(D,null,1);j=j.replace(/\[\n\s+("[^"\n]*"|null),\n\s+("[^"\n]*"|null),\n\s+("[^"\n]*"|null),\n\s+("[^"\n]*"|null)\n\s+\]/g,'[$1, $2, $3, $4]');return j}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

/* ---------- add from CheckFPS ---------- */
const PALETTE=['#ff7ac8','#4ee0c1','#ffd24d','#7aa2ff','#ff8a3d','#c2f04e','#e07aff','#4dd0ff','#ff5c7a','#9dff9d','#ffb3b3','#b8a6ff'];
const nextColor=()=>PALETTE.find(c=>!D.cards.some(x=>(x.color||'').toLowerCase()===c))||`hsl(${Math.round(Math.random()*360)} 85% 65%)`;
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const match=(q,...xs)=>{const h=norm(xs.join(' ')),hc=h.replace(/ /g,'');return norm(q).split(' ').filter(Boolean).every(w=>h.includes(w)||hc.includes(w))};
const brand=n=>/^(RTX|GTX|TITAN)/i.test(n)?'#76b900':/^RX/i.test(n)?'#ed1c24':/^ARC/i.test(n)?'#0071c5':'#888';
const cfUrl=(g,c)=>`https://checkfps.io/en/fps-calculator/${encodeURIComponent(g)}${c?'/'+encodeURIComponent(c):''}`;
// average speed-up over your card (1080p High), across your CheckFPS games
function speedVs(s){const ys=scoresOf(yours());if(!ys||!CF)return null;const cpu=cpuOf(),ram=ramOf();
  let gs=D.games.map(g=>g.cf&&cfG.get(g.cf)).filter(Boolean);if(!gs.length)gs=CF.games.slice(0,20);
  const r=gs.map(gp=>cfMath(gp,s,cpu,0,'high',ram)/cfMath(gp,ys,cpu,0,'high',ram));return Math.exp(r.reduce((a,b)=>a+Math.log(b),0)/r.length)}
const cfSrc=g=>{const gp=g.cf&&cfG.get(g.cf);if(!gp)return '';const cs=shown().filter(c=>c.cf);
  return `<p class="src">CheckFPS figures for ${esc(gp.name)}, worked out for your ${esc(cpuOf().name)} and ${ramOf()} GB RAM${gp.cap?` (the game is capped at ${gp.cap} FPS)`:''}. The site itself defaults to a Core i5-13400 and 16 GB, so pick your processor there to match. ${cs.length?'Open on CheckFPS: '+cs.map(c=>`<a href="${cfUrl(gp.slug,c.cf)}" target="_blank" rel="noopener">${esc(c.name)}</a>`).join(' · '):''}</p>`};

function drawAdd(){
  if(!CF){$('cfGres').innerHTML='<p class="mute more">checkfps.js was not found next to this page, so the CheckFPS list is unavailable.</p>';$('cfCres').innerHTML='';return}
  $('addCpu').textContent=`${cpuOf().name} with ${ramOf()} GB RAM`;drawAddGames();drawAddCards()}
function drawAddGames(){if(!CF)return;const q=$('cfGq').value.trim(),y=yours(),ys=scoresOf(y),cpu=cpuOf(),ram=ramOf();
  let list=CF.games.filter(g=>!q||match(q,g.name,g.slug));if(q){const nq=norm(q),sw=g=>norm(g.name).startsWith(nq)||norm(g.name).replace(/ /g,'').startsWith(nq.replace(/ /g,''))?1:0;list.sort((x,y)=>sw(y)-sw(x)||x.name.length-y.name.length)}const n=list.length;list=list.slice(0,q?60:36);
  $('gCount').textContent=`· ${CF.games.length} on CheckFPS`;
  const h=list.map(gp=>{const own=D.games.find(x=>x.cf===gp.slug&&x.name===gp.name)||D.games.find(x=>x.cf===gp.slug);
    const f=ys?cfMath(gp,ys,cpu,0,'high',ram):null;
    return `<div class="cfi${own?' in':''}" role="listitem">${thumb({name:gp.name,steamApp:gp.app,img:gp.img})}<span class="nm">${own?`<a href="#${esc(own.id)}">${esc(gp.name)}</a>`:esc(gp.name)}<small>${f!=null?`Your ${esc(y.name)}: <b class="${zone(f)}-t">${f} FPS</b> at 1080p High`:''}</small></span>${own?`<button type="button" class="btn warnb sm" data-rmg="${esc(own.id)}">Remove</button>`:`<button type="button" class="btn sm" data-addg="${esc(gp.slug)}">+ Add</button>`}</div>`}).join('');
  $('cfGres').innerHTML=h?h+(n>list.length?`<p class="mute more">${n-list.length} more. Keep typing to narrow it down.</p>`:''):`<p class="mute more">No CheckFPS game matches “${esc(q)}”.</p>`}
function drawAddCards(){if(!CF)return;const q=$('cfCq').value.trim(),lap=$('cfLap').checked||/lap|mobile/i.test(q);
  let list=CF.gpus.filter(g=>(lap||!g.laptop)&&(!q||match(q,g.name,g.full,g.slug))).sort((a,b)=>b.s[0]+b.s[1]-a.s[0]-a.s[1]);
  const n=list.length;list=list.slice(0,q?60:40);
  $('cCount').textContent=`· ${CF.gpus.length} on CheckFPS`;
  const h=list.map(gp=>{const own=D.cards.find(x=>x.cf===gp.slug),m=speedVs(gp.s);
    return `<div class="cfi${own?' in':''}" role="listitem"><i class="bd" style="background:${own?cssv(own.color):brand(gp.name)}"></i><span class="nm">${esc(gp.name)}<small>${gp.vram?gp.vram+' GB · ':''}${m?`<b>${m.toFixed(1)}×</b> your ${esc(yours().name)}`:''}${own?.yours?' · yours':''}</small></span>${own?(own.yours?'<span class="mute sm">yours</span>':`<button type="button" class="btn warnb sm" data-rmc="${esc(own.id)}">Remove</button>`):`<button type="button" class="btn sm" data-addc="${esc(gp.slug)}">+ Add</button>`}</div>`}).join('');
  $('cfCres').innerHTML=h?h+(n>list.length?`<p class="mute more">${n-list.length} more. Keep typing to narrow it down.</p>`:''):`<p class="mute more">No CheckFPS card matches “${esc(q)}”.</p>`}
function addCFGame(slug){const gp=cfG.get(slug);if(!gp)return;const id=uid(slug,D.games);D.deleted=(D.deleted||[]).filter(x=>x!=='game:'+id);
  D.games.push({id,name:gp.name,steamApp:gp.app,...(!gp.app&&gp.img?{img:gp.img}:{}),cf:slug,sub:'Added from CheckFPS',presets:['Low','Medium','High','Ultra'],note:'',notes:[],sources:[['CheckFPS: '+gp.name,cfUrl(slug)]],fps:{}});
  applyCF();persist();drawAll();flash('cfMsg',`Added ${gp.name}. It's in every tab now.`)}
function addCFCard(slug){const gp=cfC.get(slug);if(!gp)return;const id=uid(slug,D.cards);D.deleted=(D.deleted||[]).filter(x=>x!=='card:'+id);
  D.cards.push({id,name:gp.name,vram:gp.vram?gp.vram+' GB':'',color:nextColor(),full:gp.full,cf:slug,note:'All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.',sources:[['CheckFPS: '+gp.name,cfUrl('marvel-rivals',slug)]]});
  D.games.forEach(g=>{g.fps=g.fps||{};g.fps[id]=blank()});delete st.off[id];saveUI();applyCF();persist();drawAll();flash('cfMsg',`Added the ${gp.name}. It has its own colour and toggle.`)}
function removeGame(id){if(D.games.length<2){flash('cfMsg','Keep at least one game.');return}const g=D.games.find(x=>x.id===id);
  D.games=D.games.filter(x=>x.id!==id);(D.deleted=D.deleted||[]).push('game:'+id);persist();drawAll();flash('cfMsg',`Removed ${g?.name||'the game'}.`)}
function removeCard(id){const c=D.cards.find(x=>x.id===id);if(!c||c.yours||D.cards.length<2)return;
  D.cards=D.cards.filter(x=>x.id!==id);(D.deleted=D.deleted||[]).push('card:'+id);D.games.forEach(g=>{if(g.fps)delete g.fps[id]});persist();drawAll();flash('cfMsg',`Removed the ${c.name}.`)}
function drawCpuSel(){if(!CF){$('cpuSel').innerHTML='<option>checkfps.js is missing</option>';return}const cur=cpuOf();
  $('cpuSel').innerHTML=CF.cpus.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<option value="${esc(c.slug)}" ${c===cur?'selected':''}>${esc(c.name)}</option>`).join('');$('ramSel').value=String(ramOf())}

/* ---------- tabs + routing ---------- */
function setTab(t,noHash){if(!TABS.includes(t))t='table';st.tab=t;saveUI();
  document.querySelectorAll('.tabp').forEach(p=>p.classList.toggle('on',p.dataset.tab===t));
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));
  TABS.forEach(x=>document.body.classList.toggle('t-'+x,x===t));
  document.querySelectorAll('#tabs button').forEach(b=>b.tabIndex=b.dataset.t===t?0:-1);
  const ab=document.querySelector(`#tabs button[data-t="${t}"]`);if(ab&&ab.scrollIntoView)ab.scrollIntoView({block:'nearest',inline:'center'});
  drawBar();
  if(t==='overview')growBars($('cards'));if(t==='compare')drawCompare();
  if(!noHash){try{history.replaceState(null,'','#'+(t==='games'&&st.game?st.game:t))}catch(e){}}}
function route(){const h=decodeURIComponent((location.hash||'').slice(1));
  if(D.games.some(g=>g.id===h)){st.game=h;drawGames();setTab('games',true);scrollToBar()}else if(TABS.includes(h))setTab(h,true)}
const scrollToBar=()=>{const b=document.querySelector('.bar');const top=b.getBoundingClientRect().top+window.scrollY;if(window.scrollY>top)window.scrollTo({top})};

function drawAll(){applyCF();drawHero();drawBar();drawTable();drawOverview();drawCompare();drawGames();drawPC();drawEdit();drawAdd()}

/* ---------- events ---------- */
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setTab(b.dataset.t);scrollToBar()});
$('tabs').addEventListener('keydown',e=>{const i=TABS.indexOf(st.tab);let j=null;
  if(e.key==='ArrowRight')j=(i+1)%TABS.length;else if(e.key==='ArrowLeft')j=(i-1+TABS.length)%TABS.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=TABS.length-1;
  if(j==null)return;e.preventDefault();setTab(TABS[j]);document.querySelector(`#tabs button[data-t="${TABS[j]}"]`).focus()});
$('ftoggle').addEventListener('click',()=>{const o=document.body.classList.toggle('fopen');$('ftoggle').setAttribute('aria-expanded',o)});
$('cardToggles').addEventListener('click',e=>{const b=e.target.closest('[data-all]');if(!b)return;
  D.cards.filter(c=>!c.yours).forEach(c=>{if(b.dataset.all==='1')delete st.off[c.id];else st.off[c.id]=true});saveUI();drawBar();drawHero();drawTable();drawOverview();drawCompare();drawGames()});
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){setTab(g.dataset.go);scrollToBar()}});
$('resSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.res=b.dataset.r;saveUI();drawBar();drawOverview();drawCompare()});
$('preSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.pre=+b.dataset.p;saveUI();drawBar();drawOverview();drawCompare()});
$('hide').addEventListener('change',e=>{st.hide=e.target.checked;saveUI();drawAll()});
$('cardToggles').addEventListener('change',e=>{const c=e.target.dataset.c;if(!c)return;if(e.target.checked)delete st.off[c];else st.off[c]=true;saveUI();drawBar();drawHero();drawTable();drawOverview();drawCompare();drawGames()});
$('q').addEventListener('input',e=>{st.q=e.target.value;drawBar();drawTable();drawOverview();drawCompare();drawGames()});
$('tResSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.tres=b.dataset.r;saveUI();drawTable()});
$('tPreSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.tpre=b.dataset.p==='all'?'all':+b.dataset.p;saveUI();drawTable()});
$('editMode').addEventListener('change',e=>document.body.classList.toggle('editing',e.target.checked));
$('mt').addEventListener('click',e=>{const th=e.target.closest('th.sort');if(th){const k=th.dataset.sort;st.sort=st.sort&&st.sort.col===k?(st.sort.dir===-1?{col:k,dir:1}:null):{col:k,dir:k==='name'?1:-1};saveUI();drawTable();return}
  const td=e.target.closest('td.v');if(td&&document.body.classList.contains('editing'))openDlg(td.dataset.g,td.dataset.c,td.dataset.r,+td.dataset.p)});
$('gchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.g)return;st.game=b.dataset.g;saveUI();drawGames();try{history.replaceState(null,'','#'+st.game)}catch(x){}});
$('cA').addEventListener('change',e=>{st.A=e.target.value;saveUI();drawCompare()});
$('cB').addEventListener('change',e=>{st.B=e.target.value;saveUI();drawCompare()});
$('tgtSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.tgt=+b.dataset.t;saveUI();drawCompare()});
window.addEventListener('hashchange',route);
// dialog cell editor
let dlgCtx=null;
function openDlg(gid,cid,r,p){const g=D.games.find(x=>x.id===gid),c=D.cards.find(x=>x.id===cid);if(!g||!c)return;dlgCtx={g,c,r,p};const v=P(g.fps?.[cid]?.[r]?.[p]);
  $('dlgT').textContent=`${c.name} · ${g.name}`;$('dlgS').textContent=`${rl(r)} · ${g.presets[p]||SLOT[p]}`;$('dlgV').value=v?v.l:'';$('dlgK').innerHTML=tagOpts(v?v.k:'u');
  if($('dlg').showModal)$('dlg').showModal();setTimeout(()=>$('dlgV').select(),30)}
$('dlg').addEventListener('close',()=>{const rv=$('dlg').returnValue;if(!dlgCtx)return;const{g,c,r,p}=dlgCtx;dlgCtx=null;
  if(rv==='save'){setCell(g,c.id,r,p,$('dlgV').value,$('dlgK').value);persist();drawAll()}else if(rv==='clear'){setCell(g,c.id,r,p,'','u');persist();drawAll()}});
$('dlgClear').addEventListener('click',()=>{$('dlg').returnValue='clear'});
// edit tab
$('eGame').addEventListener('change',drawEGrid);$('eCard').addEventListener('change',drawEGrid);
$('eSave').addEventListener('click',()=>{const g=D.games.find(x=>x.id===$('eGame').value),c=D.cards.find(x=>x.id===$('eCard').value);if(!g||!c)return;
  $('eGrid').querySelectorAll('input').forEach(i=>{const s=$('eGrid').querySelector(`select[data-r="${i.dataset.r}"][data-p="${i.dataset.p}"]`);setCell(g,c.id,i.dataset.r,+i.dataset.p,i.value,s.value)});
  persist();drawAll();flash('eMsg',`Saved ${c.name} in ${g.name}.`)});
$('addGame').addEventListener('submit',e=>{e.preventDefault();const name=$('agName').value.trim();if(!name)return;const id=uid(name,D.games);
  const like=$('agLike').value;
  const g={id,name,steamApp:($('agApp').value||'').replace(/\D/g,'')||null,sub:$('agSub').value.trim(),presets:[0,1,2,3].map(i=>$('agP'+i).value.trim()||SLOT[i]),note:$('agNote').value.trim()||(like?`Numbers borrowed from ${cfG.get(like)?.name} on CheckFPS.`:''),notes:[],sources:[],fps:{}};
  if(like)g.cf=like;
  D.cards.forEach(c=>{g.fps[c.id]=blank()});D.games.push(g);applyCF();persist();e.target.reset();['Low','Medium','High','Ultra'].forEach((v,i)=>$('agP'+i).value=v);
  drawAll();$('eGame').value=id;drawEGrid();flash('agMsg',like?`Added ${name} with numbers for every card.`:`Added ${name}. Fill in its numbers on the left.`)});
$('addCard').addEventListener('submit',e=>{e.preventDefault();const name=$('acName').value.trim();if(!name)return;const id=uid(name,D.cards);
  const like=cfC.get($('acLike').value);
  D.cards.push({id,name,vram:$('acVram').value.trim(),color:$('acColor').value,note:like?`Uses the CheckFPS scores of the ${like.name}.`:'Added by you.',sources:[],...(like?{cfScores:like.s.slice()}:{})});
  D.games.forEach(g=>{g.fps=g.fps||{};g.fps[id]=blank()});applyCF();persist();e.target.reset();
  drawAll();$('eCard').value=id;drawEGrid();flash('acMsg',like?`Added ${name} with numbers for every game.`:`Added ${name}. Fill in its numbers on the left, or click cells in the table with Edit numbers on.`)});
$('clist').addEventListener('change',e=>{const t=e.target;
  if(t.name==='yours'){D.cards.forEach(c=>{delete c.yours;if(c.id===t.value)c.yours=true});delete st.off[t.value]}
  else if(t.dataset.cn){const c=D.cards.find(x=>x.id===t.dataset.cn);if(c&&t.value.trim())c.name=t.value.trim()}
  else if(t.dataset.cv){const c=D.cards.find(x=>x.id===t.dataset.cv);if(c)c.vram=t.value.trim()}
  else if(t.dataset.cc){const c=D.cards.find(x=>x.id===t.dataset.cc);if(c)c.color=t.value}
  else return;persist();drawAll()});
$('glist').addEventListener('change',e=>{const t=e.target;if(!t.dataset.gn)return;const g=D.games.find(x=>x.id===t.dataset.gn);if(g&&t.value.trim()){g.name=t.value.trim();persist();drawAll()}});
const confirmBtn=(b,go,ask='Click again to delete')=>{if(b.dataset.armed){go();return}b.dataset.armed=1;const t=b.textContent;b.textContent=ask;setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t}},3000)};
$('clist').addEventListener('click',e=>{const b=e.target.closest('[data-delc]');if(!b)return;if(D.cards.length<2){flash('lMsg','Keep at least one card.');return}
  confirmBtn(b,()=>{const id=b.dataset.delc,wasY=D.cards.find(c=>c.id===id)?.yours;D.cards=D.cards.filter(c=>c.id!==id);(D.deleted=D.deleted||[]).push('card:'+id);D.games.forEach(g=>{if(g.fps)delete g.fps[id]});if(wasY)D.cards[0].yours=true;persist();drawAll();flash('lMsg','Card deleted.')})});
$('glist').addEventListener('click',e=>{const b=e.target.closest('[data-delg]');if(!b)return;if(D.games.length<2){flash('lMsg','Keep at least one game.');return}
  confirmBtn(b,()=>{D.games=D.games.filter(g=>g.id!==b.dataset.delg);(D.deleted=D.deleted||[]).push('game:'+b.dataset.delg);persist();drawAll();flash('lMsg','Game deleted.')})});
$('dlJs').addEventListener('click',()=>{D.updated=new Date().toISOString().slice(0,10);download('data.js','// GPU FPS data. Cells: number + tag (m Measured, e Estimate, i Interpolated, s Pixel-scaled, r Ratio-scaled, a Assumed, u Your measurement). Arrays are [Low, Medium, High, Highest].\nwindow.GPU_DATA = '+serialize()+';\n','text/javascript');flash('fileMsg','Downloaded data.js. Replace the data.js next to this page with it to make your edits permanent.')});
$('dlJson').addEventListener('click',()=>{download('gpu-fps-data.json',serialize()+'\n','application/json');flash('fileMsg','Exported gpu-fps-data.json.')});
$('imp').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{let t=String(rd.result).replace(/^\s*\/\/.*$/gm,'').trim();t=t.replace(/^window\.GPU_DATA\s*=\s*/,'').replace(/;\s*$/,'');const o=JSON.parse(t);if(!Array.isArray(o.games)||!Array.isArray(o.cards))throw 0;D=o;persist();drawAll();flash('fileMsg',`Imported ${o.games.length} games and ${o.cards.length} cards.`)}catch(x){flash('fileMsg','That file could not be read. Use a file exported from this page.')}e.target.value=''};rd.readAsText(f)});
$('reset').addEventListener('click',e=>confirmBtn(e.target,()=>{try{localStorage.removeItem(KEY)}catch(x){}D=clone(BASE);drawAll();$('edited').classList.remove('on');flash('fileMsg','Reset to the numbers in data.js.');e.target.textContent='Reset to data.js';delete e.target.dataset.armed}));
// add tab + CPU/RAM
$('cfGq').addEventListener('input',drawAddGames);$('cfCq').addEventListener('input',drawAddCards);$('cfLap').addEventListener('change',drawAddCards);
$('cfGres').addEventListener('click',e=>{const a=e.target.closest('[data-addg]');if(a){addCFGame(a.dataset.addg);return}const r=e.target.closest('[data-rmg]');if(r)confirmBtn(r,()=>removeGame(r.dataset.rmg),'Sure?')});
$('cfCres').addEventListener('click',e=>{const a=e.target.closest('[data-addc]');if(a){addCFCard(a.dataset.addc);return}const r=e.target.closest('[data-rmc]');if(r)confirmBtn(r,()=>removeCard(r.dataset.rmc),'Sure?')});
$('cpuSel').addEventListener('change',e=>{const c=CF?.cpus.find(x=>x.slug===e.target.value);if(!c)return;D.pc=D.pc||{};D.pc.cpuSlug=c.slug;D.pc.cpu=c.name;persist();drawAll();flash('cpuMsg',`Recalculated every CheckFPS number for the ${c.name}.`)});
$('ramSel').addEventListener('change',e=>{D.pc=D.pc||{};const v=+e.target.value;if(parseInt(D.pc.ram)!==v)D.pc.ram=v+' GB';D.pc.ramGb=v;persist();drawAll();flash('cpuMsg',`Recalculated every CheckFPS number for ${v} GB of RAM.`)});
// tooltip
const tip=$('tip');
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-tip]');if(!t){tip.classList.remove('on');return}tip.textContent=t.dataset.tip;tip.classList.add('on')});
// touch screens have no hover: tap a number to see its source for a few seconds
const touch=matchMedia('(hover: none)');
document.addEventListener('click',e=>{if(!touch.matches||document.body.classList.contains('editing'))return;const t=e.target.closest('td.v,.hc,.dot,.best td[data-tip]');if(!t||!t.dataset.tip)return;
  tip.textContent=t.dataset.tip;tip.classList.add('on');const r=t.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';tip.style.top=(r.top-h-8<8?r.bottom+8:r.top-h-8)+'px';
  clearTimeout(tip._t);tip._t=setTimeout(()=>tip.classList.remove('on'),2600)});
document.addEventListener('mousemove',e=>{if(!tip.classList.contains('on'))return;const w=tip.offsetWidth,h=tip.offsetHeight;let x=e.clientX+14,y=e.clientY+16;if(x+w>innerWidth-8)x=e.clientX-w-14;if(y+h>innerHeight-8)y=e.clientY-h-12;tip.style.left=x+'px';tip.style.top=y+'px'});
document.addEventListener('scroll',()=>tip.classList.remove('on'),{passive:true});

drawAll();setTab(st.tab,true);route();
