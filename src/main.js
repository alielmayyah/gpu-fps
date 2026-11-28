import { initPrices, drawPrices, pricesShown } from './prices.js'
import { ic, fillIcons, brandMark } from './icons.js'
import { resolveBuyCards } from './buyCards'
import { baseData as BASE, DATA_KEY as KEY, importData, loadSavedData, PRESETS as SLOT, RESOLUTIONS as RES, TABS, useApp } from './state'
import { applyCheckFps, blankFps as blank, calculateFps as cfMath, checkFps as CF, checkFpsCards as cfC, checkFpsGames as cfG, supportsCard, scoresOf, selectedCpu, selectedRam } from './checkfps'
import { compareCardNames as byName, fpsZone as zone, parseFps as P, resolutionLabel as rl, SOURCE_TAGS } from './results'

/** @type {ReturnType<typeof createController> | undefined} */
export let appActions;

export function initializeApp() {
  appActions ??= createController();
}

function createController() {
  const clone=o=>JSON.parse(JSON.stringify(o));
  let D=loadSavedData()||clone(BASE);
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
  // CheckFPS settings always follow data.js, so a saved copy can't keep an old cap or game link
  D.games.forEach(g=>{const b=BASE.games.find(x=>x.id===g.id);if(!b)return;if(b.cf)g.cf=b.cf;if(b.cfCap!=null)g.cfCap=b.cfCap;else delete g.cfCap;
    if(b.cf){g.note=b.note;g.sources=clone(b.sources||[])}});
  // Apply the same card support rules to previously saved data and the CheckFPS catalogue.
  {const gone=D.cards.filter(c=>!supportsCard(c.name,c.full,c.cf));
    if(gone.length&&gone.length<D.cards.length){const ids=new Set(gone.map(c=>c.id));const hadY=gone.some(c=>c.yours);
      D.cards=D.cards.filter(c=>!ids.has(c.id));D.games.forEach(g=>{if(g.fps)ids.forEach(id=>delete g.fps[id])});
      if(hadY||!D.cards.some(c=>c.yours))D.cards[0].yours=true}}
  const cpuOf=()=>selectedCpu(D.pc);
  const ramOf=()=>selectedRam(D.pc);
  const applyCF=()=>applyCheckFps(D);
  const TAGS=()=>Object.assign({},SOURCE_TAGS,D.tags||{});
  const TAGDESC={c:'The CheckFPS calculator (checkfps.io), worked out for the CPU and RAM on the Your PC tab.',m:'Gameplay recording or published review.',e:'FPS-calculator site or comparison table (CheckFPS, dropreference, pc-builds).',i:'Halfway between the neighbouring presets.',s:'Scaled from 1080p by pixel count; usually a bit pessimistic.',r:'Scaled from another preset or another card using a typical gap.',a:'Assumed equal to a closely related case (GTA V Legacy ≈ Enhanced).',u:'A number you entered yourself.'};
  const st=structuredClone(useApp.getState().ui);
  if(st.tab==='prices')st.tab='buy';
  useApp.subscribe((state,previous)=>{
    if(state.ui===previous.ui)return;
    Object.assign(st,state.ui,{off:{...state.ui.off}});
    if(state.ui.buying!==previous.ui.buying||state.ui.selling!==previous.ui.selling)drawPrices();
    if(state.ui.res!==previous.ui.res||state.ui.pre!==previous.ui.pre)drawBar();
  });
  const saveUI=()=>useApp.getState().updateUi({...st,off:{...st.off}});
  // a card you're only looking at as an upgrade target (temp) is never saved with your data
  const saveable=()=>{const t=new Set(D.cards.filter(c=>c.temp).map(c=>c.id));if(!t.size)return D;
    return{...D,cards:D.cards.filter(c=>!c.temp),games:D.games.map(g=>{if(!g.fps)return g;const f={};for(const k in g.fps)if(!t.has(k))f[k]=g.fps[k];return{...g,fps:f}})}};
  const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(saveable()))}catch(e){};document.getElementById('edited').classList.toggle('on',true)};
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cssv=s=>String(s||'').replace(/[<>"';{}]/g,'');
  const art=(id,f)=>`https://cdn.cloudflare.steamstatic.com/steam/apps/${encodeURIComponent(id)}/${f}`;
  const slug=s=>String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'x';
  const uid=(s,list)=>{let b=slug(s),i=b,n=2;while(list.some(x=>x.id===i))i=b+'-'+n++;return i};
  const vis=c=>c&&!(st.hide&&c.der)?c:null;
  const val=(g,cid,r,p)=>vis(P(g.fps?.[cid]?.[r]?.[p]));
  const yours=()=>D.cards.find(c=>c.yours)||D.cards[0];
  // default card to compare against yours: RTX 5060 Ti, else RTX 5070, else the first other card
  const pickDefault=y=>['rtx5060ti','rtx5070','rtx4060ti'].map(id=>D.cards.find(c=>c.id===id&&c!==y)).find(Boolean)||D.cards.find(c=>c!==y&&!c.temp)||D.cards.find(c=>c!==y)||null;
  // full maker name ("NVIDIA GeForce RTX 3070 Ti") where a card is shown on its own; short names stay in dense tables
  const fullOf=c=>c?(c.full||(c.cf&&cfC.get(c.cf)?.full)||c.name):'';
  const vramOf=c=>c.vram&&!/\d\s?GB/i.test(fullOf(c))?c.vram:'';
  // card photos from public/card-images.js (window.CARD_IMAGES, keyed by CheckFPS slug or card id); optional
  const photo=(...keys)=>{const M=window.CARD_IMAGES||{};for(const k of keys){const x=k&&M[k];if(x&&/^https:\/\//i.test(x.img||''))return x}return null};
  const cardPh=c=>c?photo(c.cf,c.id):null;
  // card picture: the photo when there is one, else the maker badge; the chart colour shows as a dot
  const mark=(n,color,cls='',ph=null)=>`<span class="mkw ${cls}${ph?' has':''}"${color?` style="--c:${cssv(color)}"`:''}>${ph?`<img class="cph" src="${esc(ph.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.remove('has');this.remove()">`:''}${brandMark(n)||`<span class="bm bm-x">${ic('gpu')}</span>`}${color?'<i></i>':''}</span>`;
  // Cards are listed by name everywhere: GT < GTX < RTX < TITAN, then model number, then Ti < Super < Ti Super
  const sortCards=l=>l.slice().sort(byName);
  // your card first, then the rest by name
  const shown=()=>{const y=yours();return[y,...sortCards(D.cards.filter(c=>c!==y&&!st.off[c.id]))]};
  // poster:false in data.js = Steam has no portrait art for this game; use posterCss instead
  // g.img = artwork for games not on Steam (from CheckFPS). Steam portrait art falls back to the wide header.
  const hasPoster=g=>(g.steamApp&&g.poster!==false)||!!(g.img&&!g.posterCss);
  const safeUrl=u=>/^https:\/\/[^\s"'<>()]+$/.test(u||'')?u:'';
  const posterSrc=g=>g.steamApp&&g.poster!==false?art(g.steamApp,'library_600x900.jpg'):safeUrl(g.img);
  const fallback=g=>g.steamApp?`this.onerror=function(){this.remove()};this.src='${art(g.steamApp,'header.jpg')}'`:'this.remove()';
  const thumb=(g,cls='th-img')=>hasPoster(g)?`<img class="${cls}" loading="lazy" src="${esc(posterSrc(g))}" alt="" onerror="${g.steamApp?fallback(g).replace("function(){this.remove()}","function(){this.style.visibility='hidden'}"):"this.style.visibility='hidden'"}">`:`<span class="${cls} tp" style="display:inline-block;background:${cssv(g.posterCss)||'#3a3a48'}"></span>`;
  // count-up animation
  const countUp=(el,to,fmt,dur=900)=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!isFinite(to)){el.textContent=fmt(to);return}const t0=performance.now(),from=0;const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};

  /* ---------- hero ---------- */
  function drawHero(){
    const y=yours(),others=shown().filter(c=>c!==y);
    const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
    $('h1').innerHTML=`<span class="you" style="color:${cssv(y.color)}">Your ${esc(y.name)}</span><span class="vs">vs ${others.length<=10?words[others.length]:others.length} upgrade${others.length===1?'':'s'}</span>`;
    $('heroP').textContent=`${D.games.length} games at 1080p, 1440p (2K) and 4K, every preset, native resolution with ray tracing and upscaling off. Pick a card to see how much faster it is, then where to buy it.`;
    const N=D.games.length;
    const at60=D.games.filter(g=>{const v=val(g,y.id,'1080p',2);return v&&v.v>=60}).length;
    const fast=others.map(c=>({c,m:(()=>{const r=[];D.games.forEach(g=>{const a=P(g.fps?.[y.id]?.['1080p']?.[2]),b=P(g.fps?.[c.id]?.['1080p']?.[2]);if(a&&b)r.push(b.v/a.v)});return r.length?Math.exp(r.reduce((s,v)=>s+Math.log(v),0)/r.length):0})()})).sort((a,b)=>b.m-a.m)[0];
    let meas=0,tot=0;D.games.forEach(g=>Object.values(g.fps||{}).forEach(o=>RES.forEach(r=>(o[r]||[]).forEach(c=>{if(c!=null){tot++;const p=P(c);if(p&&p.k==='c')meas++}}))));
    const at4k=D.games.filter(g=>{const v=val(g,y.id,'4K',0);return v&&v.v>=30}).length;
    $('stats').innerHTML=`<div class="stat"><b id="s1" style="color:${cssv(y.color)}">0</b><span>${ic('target')}games at 60+ FPS on your ${esc(y.name)}, 1080p High</span></div>
    <div class="stat"><b id="s2" style="color:${cssv(fast?.c.color||'#fff')}">0</b><span>${ic('upgrade')}${fast?`${esc(fast.c.name)}, the fastest on your list, vs yours`:'add a card to compare'}</span></div>
    <div class="stat"><b id="s3">0</b><span>${ic('pc')}games at 30+ FPS in native 4K, Low</span></div>
    <div class="stat"><b id="s4">0</b><span>${ic('db')}of ${tot} figures from CheckFPS, for your ${esc(cpuOf()?.name.replace(/^(AMD|Intel) /,'')||'CPU')} + ${ramOf()} GB</span></div>`;
    countUp($('s1'),at60,v=>`${Math.round(v)}/${N}`);countUp($('s2'),fast?fast.m:0,v=>v.toFixed(1)+'×');countUp($('s3'),at4k,v=>`${Math.round(v)}/${N}`);countUp($('s4'),meas,v=>String(Math.round(v)));
    $('edited').classList.toggle('on',(()=>{try{return !!localStorage.getItem(KEY)}catch(e){return false}})());
  }

  /* ---------- bar controls ---------- */
  function drawBar(){
    $('hide').checked=st.hide;
    const opt=sortCards(D.cards.filter(c=>!c.yours));
    $('cardToggles').innerHTML=`<span class="mini" role="group" aria-label="Show cards"><button type="button" data-all="1">All</button><button type="button" data-all="0">None</button></span>`+opt.map(c=>`<label class="chk"><input type="checkbox" data-c="${esc(c.id)}" ${st.off[c.id]?'':'checked'}><i style="background:${cssv(c.color)}"></i>${esc(c.name)}</label>`).join('')+`<button type="button" class="addchip sm" data-go="add">+ Add a card</button>`;
    const on=opt.filter(c=>!st.off[c.id]).length;
    $('csum').textContent=`Cards ${on}/${opt.length}`;
    $('fsum').textContent=`${st.tab==='five-card-comparison'?'Games':`${on} of ${opt.length} cards`}${st.hide?' · sourced only':''}${st.q?` · “${st.q}”`:''}${document.body.classList.contains('t-overview')||document.body.classList.contains('t-compare')?` · ${st.res} ${SLOT[st.pre]}`:''}`;
  }

  function prepareCompare(){
    if(!D.cards.some(c=>c.id===st.A))st.A=yours().id;
    if(!D.cards.some(c=>c.id===st.B))st.B=(pickDefault(D.cards.find(c=>c.id===st.A))||D.cards[0]).id;
  }

  /* ---------- pc + notes + footer ---------- */
  function drawPC(){drawCpuSel();
    const pc=D.pc||{},lab={cpu:'CPU',gpu:'GPU',ram:'RAM',board:'Motherboard',storage:'Storage',monitor:'Monitor',os:'OS'};
    $('specs').innerHTML=Object.keys(lab).filter(k=>pc[k]).map(k=>`<div class="${k==='gpu'?'hl':''}"><dt>${lab[k]}</dt><dd>${esc(pc[k])}</dd></div>`).join('');
    const y=yours(),N=D.games.length,c60=D.games.filter(g=>{const v=val(g,y.id,'1080p',2);return v&&v.v>=60}).length;
    const b=pickDefault(y);const m=b?(()=>{const r=[];D.games.forEach(g=>{const a=P(g.fps?.[y.id]?.['1080p']?.[2]),z=P(g.fps?.[b.id]?.['1080p']?.[2]);if(a&&z)r.push(z.v/a.v)});return r.length?Math.exp(r.reduce((s,v)=>s+Math.log(v),0)/r.length):null})():null;
    $('verd').innerHTML=`<div><b style="color:var(--acc)">Native 4K is out of reach</b><p>At 4K, your ${esc(y.name)} can't come close to your monitor's 144 Hz in any of these games, and most fall below 30 FPS even on Low.</p></div>
    <div><b>Play at 1080p on this screen</b><p>1080p divides evenly into 4K (each pixel becomes a 2×2 block), so it looks cleaner on your monitor than 1440p. At 1080p High your card holds 60+ FPS in ${c60} of ${N} games.</p></div>
    <div><b>The numbers are worked out for your CPU</b><p>Every CheckFPS figure uses CheckFPS's own formula with your ${esc(cpuOf()?.name||'processor')} and ${ramOf()} GB of RAM. In CPU-heavy games such as PoE, Dota 2, Minecraft and Valorant, the processor sets the ceiling for the fastest cards. Change either one above and the whole page updates.</p></div>
    <div><b>Upgrade the GPU first</b><p>Keep the 5800X, 32 GB RAM and B550 board and replace the graphics card.${b&&m?` The ${esc(b.full||b.name)} averages about ${m.toFixed(1)}× your card at 1080p High across these games${b.vram?`, with ${esc(b.vram)} of video memory`:''}. It runs at PCIe 4.0 on your B550 board, which costs very little.`:''} Check your power supply's wattage and connectors before buying; it isn't in your spec list.</p></div>`;
    const T=TAGS();
    $('tagdl').innerHTML=Object.keys(T).map(k=>`<dt>${esc(T[k])} <span class="mute">(${k})</span></dt><dd>${esc(TAGDESC[k]||'')}</dd>`).join('');
    $('cardnotes').innerHTML=sortCards(D.cards).map(c=>`<div class="box"><h5>${mark(fullOf(c),c.color,'',cardPh(c))}<span class="h5n">${esc(fullOf(c))}${vramOf(c)?' '+esc(c.vram):''}</span></h5><p>${esc(c.note||'No notes.')}</p>${(c.sources||[]).length?`<p class="src">${c.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`:''}</div>`).join('');
    $('foot').textContent=`Game artwork from the Steam store, used for identification; games not on Steam get a drawn poster. Data last compiled ${D.updated||''}.`;
  }

  /* ---------- edit ---------- */
  function drawEdit(){
    if(CF&&$('agLike').options.length<2){$('agLike').innerHTML='<option value="">None, I’ll type the numbers</option>'+CF.games.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(g=>`<option value="${esc(g.slug)}">${esc(g.name)}</option>`).join('');
      $('acLike').innerHTML='<option value="">None, I’ll type the numbers</option>'+CF.gpus.slice().sort((a,b)=>b.s[0]-a.s[0]).map(g=>`<option value="${esc(g.slug)}">${esc(g.name)}</option>`).join('')}
    const gsel=$('eGame'),csel=$('eCard'),pg=gsel.value,pc=csel.value;
    gsel.innerHTML=D.games.map(g=>`<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('');
    csel.innerHTML=sortCards(D.cards).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
    if(D.games.some(g=>g.id===pg))gsel.value=pg;if(D.cards.some(c=>c.id===pc))csel.value=pc;
    drawEGrid();
    $('clist').innerHTML=sortCards(D.cards).map(c=>`<div class="citem"><input type="radio" name="yours" value="${esc(c.id)}" ${c.yours?'checked':''} aria-label="Mark ${esc(c.name)} as your card"><input class="inp" type="text" value="${esc(c.name)}" data-cn="${esc(c.id)}" aria-label="Card name"><input class="inp" type="text" value="${esc(c.vram||'')}" data-cv="${esc(c.id)}" aria-label="Video memory"><input class="inp" type="color" value="${esc(/^#[0-9a-f]{6}$/i.test(c.color)?c.color:'#888888')}" data-cc="${esc(c.id)}" aria-label="Colour"><button class="btn warnb" type="button" data-delc="${esc(c.id)}">Delete</button></div>`).join('');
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
  function serialize(){let j=JSON.stringify(saveable(),null,1);j=j.replace(/\[\n\s+("[^"\n]*"|null),\n\s+("[^"\n]*"|null),\n\s+("[^"\n]*"|null),\n\s+("[^"\n]*"|null)\n\s+\]/g,'[$1, $2, $3, $4]');return j}
  function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

  /* ---------- add from CheckFPS ---------- */
  const PALETTE=['#ff7ac8','#4ee0c1','#ffd24d','#7aa2ff','#ff8a3d','#c2f04e','#e07aff','#4dd0ff','#ff5c7a','#9dff9d','#ffb3b3','#b8a6ff'];
  const nextColor=()=>PALETTE.find(c=>!D.cards.some(x=>(x.color||'').toLowerCase()===c))||`hsl(${Math.round(Math.random()*360)} 85% 65%)`;
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const match=(q,...xs)=>{const h=norm(xs.join(' ')),hc=h.replace(/ /g,'');return norm(q).split(' ').filter(Boolean).every(w=>h.includes(w)||hc.includes(w))};
  const cfUrl=(g,c)=>`https://checkfps.io/en/fps-calculator/${encodeURIComponent(g)}${c?'/'+encodeURIComponent(c):''}`;
  // average speed-up over your card (1080p High), across your CheckFPS games
  function speedVs(s){const ys=scoresOf(yours());if(!ys||!CF)return null;const cpu=cpuOf(),ram=ramOf();
    let gs=D.games.map(g=>g.cf&&cfG.get(g.cf)).filter(Boolean);if(!gs.length)gs=CF.games.slice(0,20);
    const r=gs.map(gp=>cfMath(gp,s,cpu,0,'high',ram)/cfMath(gp,ys,cpu,0,'high',ram));return Math.exp(r.reduce((a,b)=>a+Math.log(b),0)/r.length)}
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
    const h=list.map(gp=>{const own=D.cards.find(x=>x.cf===gp.slug&&!x.temp),m=speedVs(gp.s);
      return `<div class="cfi${own?' in':''}" role="listitem">${mark(gp.full||gp.name,own?own.color:'','',photo(gp.slug,own?.id))}<span class="nm">${esc(gp.full||gp.name)}<small>${gp.vram?gp.vram+' GB · ':''}${m?`<b>${m.toFixed(1)}×</b> your ${esc(yours().name)}`:''}${own?.yours?' · yours':''}</small></span>${own?(own.yours?'<span class="mute sm">yours</span>':`<button type="button" class="btn warnb sm" data-rmc="${esc(own.id)}">Remove</button>`):`<button type="button" class="btn sm" data-addc="${esc(gp.slug)}">+ Add</button>`}</div>`}).join('');
    $('cfCres').innerHTML=h?h+(n>list.length?`<p class="mute more">${n-list.length} more. Keep typing to narrow it down.</p>`:''):`<p class="mute more">No CheckFPS card matches “${esc(q)}”.</p>`}
  function addCFGame(slug){const gp=cfG.get(slug);if(!gp)return;const id=uid(slug,D.games);D.deleted=(D.deleted||[]).filter(x=>x!=='game:'+id);
    D.games.push({id,name:gp.name,steamApp:gp.app,...(!gp.app&&gp.img?{img:gp.img}:{}),cf:slug,sub:'Added from CheckFPS',presets:['Low','Medium','High','Ultra'],note:'',notes:[],sources:[['CheckFPS: '+gp.name,cfUrl(slug)]],fps:{}});
    applyCF();persist();drawAll();flash('cfMsg',`Added ${gp.name}. It's in every tab now.`)}
  // puts a CheckFPS card into D.cards (no redraw) and returns its id
  function mkCFCard(slug,temp){const gp=cfC.get(slug);if(!gp)return null;const id=uid(slug,D.cards);D.deleted=(D.deleted||[]).filter(x=>x!=='card:'+id);
    D.cards.push({id,name:gp.name,vram:gp.vram?gp.vram+' GB':'',color:nextColor(),full:gp.full,cf:slug,...(temp?{temp:true}:{}),note:'All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.',sources:[['CheckFPS: '+gp.name,cfUrl('marvel-rivals',slug)]]});
    D.games.forEach(g=>{g.fps=g.fps||{};g.fps[id]=blank()});delete st.off[id];return id}
  function addCFCard(slug){const gp=cfC.get(slug);const tmp=D.cards.find(x=>x.cf===slug&&x.temp);if(tmp){delete tmp.temp;st.upCf=null;saveUI();persist();drawAll();flash('cfMsg',`Added the ${gp?.name||tmp.name} to your cards.`);return}if(!mkCFCard(slug))return;saveUI();applyCF();persist();drawAll();flash('cfMsg',`Added the ${gp.name}. It has its own colour and toggle.`)}

  /* ---------- upgrade ---------- */
  // Step 1 picks your card, step 2 the one you want; step 3 compares them everywhere; step 4 (prices.js) finds it.
  const upT=()=>{const y=yours();return D.cards.find(c=>c.id===st.up&&c!==y)||null};
  // drop temp target cards that are no longer the target
  const dropTemp=()=>{const gone=D.cards.filter(c=>c.temp&&c.id!==st.up);if(!gone.length)return;const ids=new Set(gone.map(c=>c.id));
    D.cards=D.cards.filter(c=>!ids.has(c.id));D.games.forEach(g=>{if(g.fps)ids.forEach(id=>delete g.fps[id])})};
  // after a reload, bring back the temp target from its CheckFPS slug
  const restoreTemp=()=>{if(st.upCf&&!D.cards.some(c=>c.id===st.up)&&cfC.get(st.upCf)){const own=D.cards.find(c=>c.cf===st.upCf);st.up=own?own.id:mkCFCard(st.upCf,true)}};
  function upPick(w,k){const prev=yours().id;let id=k.slice(2);if(k[0]==='c'){const own=D.cards.find(x=>x.cf===id);id=own?own.id:mkCFCard(id,w==='t')}if(!id||!D.cards.some(c=>c.id===id))return;
    const card=D.cards.find(c=>c.id===id);
    if(w==='y'){D.cards.forEach(c=>{delete c.yours;if(c.id===id)c.yours=true});delete card.temp;delete st.off[id];if(st.up===id)st.up=prev!==id?prev:null}else{st.up=id;delete st.off[id]}
    dropTemp();st.upCf=upT()?.temp?upT().cf:null;
    // only picking your own card changes your saved data; the target is just a view
    saveUI();applyCF();if(w==='y')persist();drawAll()}
  function prepareUpgrade(){
    if(!upT())st.up=pickDefault(yours())?.id||null;
  }
  function removeGame(id){if(D.games.length<2){flash('cfMsg','Keep at least one game.');return}const g=D.games.find(x=>x.id===id);
    D.games=D.games.filter(x=>x.id!==id);(D.deleted=D.deleted||[]).push('game:'+id);persist();drawAll();flash('cfMsg',`Removed ${g?.name||'the game'}.`)}
  function removeCard(id){const c=D.cards.find(x=>x.id===id);if(!c||c.yours||D.cards.length<2)return;
    D.cards=D.cards.filter(x=>x.id!==id);(D.deleted=D.deleted||[]).push('card:'+id);D.games.forEach(g=>{if(g.fps)delete g.fps[id]});persist();drawAll();flash('cfMsg',`Removed the ${c.name}.`)}
  function drawCpuSel(){if(!CF){$('cpuSel').innerHTML='<option>checkfps.js is missing</option>';return}const cur=cpuOf();
    $('cpuSel').innerHTML=CF.cpus.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<option value="${esc(c.slug)}" ${c===cur?'selected':''}>${esc(c.name)}</option>`).join('');$('ramSel').value=String(ramOf())}

  /* ---------- tabs + routing ---------- */
  function setTab(t,noHash){if(t==='prices')t='buy';if(!TABS.includes(t))t='upgrade';st.tab=t;saveUI();
    document.querySelectorAll('.tabp').forEach(p=>p.classList.toggle('on',p.dataset.tab===t));
    document.querySelectorAll('#tabs [data-t]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));
    const mb=document.querySelector(`#moreMenu [data-t="${t}"]`);$('more').classList.toggle('on',!!mb);$('moreLab').textContent=mb?mb.textContent:'More';
    TABS.forEach(x=>document.body.classList.toggle('t-'+x,x===t));
    document.querySelectorAll('#tabs [data-t]').forEach(b=>b.tabIndex=b.dataset.t===t?0:-1);
    const ab=mb?$('moreBtn'):document.querySelector(`#tabs button[data-t="${t}"]`);if(ab&&ab.scrollIntoView&&ab.offsetParent)ab.scrollIntoView({block:'nearest',inline:'center'});
    drawBar();
    if(t==='buy')pricesShown();
    if(!noHash){try{history.replaceState(null,'','#'+(t==='games'&&st.game?st.game:t))}catch(e){}}}
  function route(){const h=decodeURIComponent((location.hash||'').slice(1));
    if(D.games.some(g=>g.id===h)){st.game=h;setTab('games',true);scrollToBar()}else if(TABS.includes(h)||h==='prices')setTab(h,true)}
  const scrollToBar=()=>{const b=document.querySelector('.bar');const top=b.getBoundingClientRect().top+window.scrollY;if(window.scrollY>top)window.scrollTo({top})};

  function drawAll(){applyCF();drawHero();drawBar();prepareCompare();drawPC();drawEdit();drawAdd();prepareUpgrade();drawPrices();
    if(!D.games.some(g=>g.id===st.game))st.game=D.games[0]?.id;
    const store=useApp.getState();
    store.updateUi({...st,off:{...st.off}},false);
    store.publishData(D);
  }

  /* ---------- events ---------- */
  $('tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;moreClose();setTab(b.dataset.t);scrollToBar()});
  const moreClose=()=>{$('more').classList.remove('open');$('moreBtn').setAttribute('aria-expanded','false')};
  $('moreBtn').addEventListener('click',()=>{const o=$('more').classList.toggle('open');$('moreBtn').setAttribute('aria-expanded',o);if(o)($('moreMenu').querySelector('[aria-selected=true]')||$('moreMenu').querySelector('button')).focus()});
  document.addEventListener('click',e=>{if(!e.target.closest('#more'))moreClose()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('more').classList.contains('open')){moreClose();$('moreBtn').focus()}});
  $('tabs').addEventListener('keydown',e=>{const i=TABS.indexOf(st.tab);let j=null;
    if(e.key==='ArrowRight')j=(i+1)%TABS.length;else if(e.key==='ArrowLeft')j=(i-1+TABS.length)%TABS.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=TABS.length-1;
    if(j==null)return;e.preventDefault();setTab(TABS[j]);const nb=document.querySelector(`#tabs button[data-t="${TABS[j]}"]`);(nb.offsetParent?nb:$('moreBtn')).focus()});
  $('ftoggle').addEventListener('click',()=>{const o=document.body.classList.toggle('fopen');$('ftoggle').setAttribute('aria-expanded',o)});
  $('ctoggle').addEventListener('click',()=>{const o=document.body.classList.toggle('copen');$('ctoggle').setAttribute('aria-expanded',o)});
  $('cardToggles').addEventListener('click',e=>{const b=e.target.closest('[data-all]');if(!b)return;
    D.cards.filter(c=>!c.yours).forEach(c=>{if(b.dataset.all==='1')delete st.off[c.id];else st.off[c.id]=true});saveUI();drawBar();drawHero()});
  document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){
    if(g.hasAttribute('data-use-upgrade'))useApp.getState().updateUi({buying:null,selling:null});
    setTab(g.dataset.go);scrollToBar()
  }});
  $('hide').addEventListener('change',e=>{st.hide=e.target.checked;saveUI();drawAll()});
  $('cardToggles').addEventListener('change',e=>{const c=e.target.dataset.c;if(!c)return;if(e.target.checked)delete st.off[c];else st.off[c]=true;saveUI();drawBar();drawHero()});
  $('q').addEventListener('input',e=>{st.q=e.target.value;useApp.getState().updateUi({q:st.q},false);drawBar()});
  window.addEventListener('hashchange',route);
  function keepUpgradeCard(){
    const target=upT();
    if(!target?.temp)return;
    delete target.temp;
    st.upCf=null;
    saveUI();
    persist();
    drawAll();
  }
  function compareUpgrade(){
    const target=upT();
    if(!target)return;
    st.A=yours().id;
    st.B=target.id;
    setTab('compare');
    scrollToBar();
  }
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
  $('imp').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const o=importData(String(rd.result));D=o;persist();drawAll();flash('fileMsg',`Imported ${o.games.length} games and ${o.cards.length} cards.`)}catch(x){flash('fileMsg','That file could not be read. Use a file exported from this page.')}e.target.value=''};rd.readAsText(f)});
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

  fillIcons();restoreTemp();applyCF();
  initPrices({target:()=>resolveBuyCards(D,st).buying,current:()=>resolveBuyCards(D,st).selling,onPrices:()=>useApp.getState().pricesChanged()});
  drawAll();setTab(st.tab,true);route();
  return { openDlg, upPick, keepUpgradeCard, compareUpgrade };
}
