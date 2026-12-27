// Copyright (C) 2026 aonedott
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software, with no warranty. See LICENSE.
// ---------- full names beside abbreviations. Display only, so saved progress and marking keep the short names
const FULL={LDPE:'low density polyethylene',HDPE:'high density polyethylene',PP:'polypropylene',HIPS:'high impact polystyrene',ABS:'acrylonitrile butadiene styrene',PMMA:'polymethyl methacrylate',PVC:'polyvinyl chloride',PET:'polyethylene terephthalate',PS:'polystyrene',EPS:'expanded polystyrene',PC:'polycarbonate',PU:'polyurethane',UF:'urea formaldehyde',MF:'melamine formaldehyde',ASA:'acrylonitrile styrene acrylate',TPE:'thermoplastic elastomer',PLA:'polylactide',PHA:'polyhydroxyalkanoate',PHB:'polyhydroxybutyrate',PVOH:'polyvinyl alcohol',PVA:'polyvinyl acetate',CFRP:'carbon fibre reinforced plastic',GRP:'glass reinforced plastic',PMC:'precious metal clay',MDF:'medium density fibreboard',HSS:'high speed steel',PSE:'planed square edge',PAR:'planed all round',SMA:'shape memory alloy',
MIG:'metal inert gas',TIG:'tungsten inert gas',PVD:'physical vapour deposition',VOC:'volatile organic compound',KD:'knock down',CMYK:'cyan, magenta, yellow and key',RGB:'red, green and blue',
CAD:'computer aided design',CAM:'computer aided manufacture',CNC:'computer numerical control',FEA:'finite element analysis',CFD:'computational fluid dynamics',FDM:'fused deposition modelling',SLA:'stereolithography',SLS:'selective laser sintering',SLM:'selective laser melting',EBM:'electron beam melting',CMM:'coordinate measuring machine',VR:'virtual reality',
JIT:'just in time',CIM:'computer integrated manufacture',CAQC:'computer aided quality control',QRM:'quick response manufacturing',FMS:'flexible manufacturing system',EPOS:'electronic point of sale',EDI:'electronic data interchange',PPC:'production, planning and control',MPS:'master production schedule',AGV:'automated guided vehicle',RFID:'radio frequency identification',UPS:'unit production system',NDT:'non-destructive testing',QA:'quality assurance',QC:'quality control',TQM:'total quality management',CPA:'critical path analysis',PERT:'program evaluation and review technique',SWOT:'strengths, weaknesses, opportunities and threats',DMAIC:'define, measure, analyse, improve, control',LCA:'life cycle assessment',PDS:'product design specification',CSR:'corporate social responsibility',
HASAWA:'Health and Safety at Work etc. Act',HSWA:'Health and Safety at Work etc. Act',COSHH:'Control of Substances Hazardous to Health',RIDDOR:'Reporting of Injuries, Diseases and Dangerous Occurrences Regulations',PAT:'portable appliance testing',PPE:'personal protective equipment',RPE:'respiratory protective equipment',RSI:'repetitive strain injury',HSE:'Health and Safety Executive',
RoHS:'Restriction of Hazardous Substances',WEEE:'Waste Electrical and Electronic Equipment',PFAS:'per- and polyfluoroalkyl substances',FSC:'Forest Stewardship Council',PEFC:'Programme for the Endorsement of Forest Certification',BSI:'British Standards Institution',ISO:'International Organization for Standardization',UKCA:'UK Conformity Assessed',CE:'Conformité Européenne',UKAS:'United Kingdom Accreditation Service',BTHA:'British Toy and Hobby Association',IPO:'Intellectual Property Office'};
const FULLRE=new RegExp('(?<![\\w-])('+Object.keys(FULL).join('|')+')(s?)( \\d(?= \\())?(?![\\w-])','g'),low=t=>t.toLowerCase().replace(/\*\*/g,'');
// said: text already read, so nothing in it needs explaining again. near: text shown alongside, which may hold the full name
const full=(t,said='',near='')=>{if(!t)return t;const seen=new Set(),all=low(t+' '+said+' '+near),was=said.replace(/\*\*/g,'');return t.replace(FULLRE,(m,k,s,d,i)=>{
 const f=FULL[k];if(seen.has(k)||all.includes(low(f))||new RegExp('(?<![\\w-])'+k+'s?(?![\\w-])').test(was)||/^(ISO|CE)$/.test(k)&&/^ \d/.test(t.slice(i+m.length)))return m;seen.add(k);
 const n=f+s,b=t.slice(0,i),r=t.slice(i+m.length);return (b.match(/\(/g)||[]).length>(b.match(/\)/g)||[]).length?m+': '+n:/^ \(/.test(r)?m+' ('+n+',\u0001':m+' ('+n+')'}).replace(/\u0001 \(/g,' ')};
// would the full name give the answer away? True when one of its words (or n of them) is in the text beside it
const gives=(t,by,n=1)=>{const b=low(by);return [...(t||'').matchAll(FULLRE)].some(m=>low(FULL[m[1]]).split(/[^a-z]+/).filter(w=>w.length>4&&!/^(impact|plastic|thermoplastic|elastomer|substances)$/.test(w)&&new RegExp('(?<![a-z])'+(w.length>6?w.slice(0,-2):w)).test(b)).length>=n)};
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],main=$('#main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// ---------- saved progress. S.done and S.miss count results, S.text holds written answers, S.ans the answers given to each question,
// S.mt how many times each maths method was answered right, S.run and S.prun a practice set in progress, S.mk the Make jobs, S.paper a mock paper in progress, S.mocks finished papers, S.fc and S.ln the flashcards
const KEY='aqa7552',BLANK=()=>({done:{},miss:{},text:{},ans:{},dive:{best:{},miss:{},daily:{}},fc:{},ln:{},mocks:[]});
// MOVED lists questions whose mark points changed: keep what was written, clear the old ticks. S.mv says it's been done
const move=s=>{if(s.mv)return s;s.mv=1;const to=x=>MOVED[x]||x,P=[s.paper,...s.mocks].filter(Boolean);
 for(const [a,b] of Object.entries(MOVED)){[s.ans,s.run?.a,...P.map(p=>p.t)].forEach(o=>{if(o)delete o[a]});if(a!==b)[s.text,s.done,s.miss,...P.map(p=>p.a)].forEach(o=>{if(o&&a in o){o[b]??=o[a];delete o[a]}})}
 P.forEach(p=>{if(p.p)p.p=p.p.map(to)});if(s.run?.q)s.run.q=s.run.q.map(to);if(s.ex)s.ex=to(s.ex);return s};
const fill=v=>{const b=BLANK();return move(v&&typeof v==='object'&&!Array.isArray(v)?{...b,...v,dive:{...b.dive,...v.dive}}:b)};
let S=fill(),kept=true;
try{S=fill(JSON.parse(localStorage.getItem(KEY)))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));if(!kept){kept=true;state()}}catch{kept=false;state()}};
const state=()=>{const e=$('#kept');if(e)e.textContent=kept?'Progress saves in this browser.':'This browser isn’t letting the site save. Use Back up before you close it.'};
// another tab saved something: use it, so neither tab overwrites the other
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue)try{S=fill(JSON.parse(e.newValue))}catch{}});
const tasksBy=()=>new Map(ALL.map(k=>[k.id,k]));
// table cells can hold text that isn't from the notes: "+ all of it" or "from the notes [+] added". The markers come out here, and ADDED keeps where the added part starts
const ADDED=new Map();L.forEach(l=>l.b.forEach(b=>b.h.forEach(h=>h.T?.slice(1).forEach(r=>r.forEach((c,i)=>{const a=c[0]==='+'?['',c.slice(1).trim()]:c.split(/\s*\[\+\]\s*/);if(a.length<2)return;if(a[0]&&/^[^a-z]/.test(a[1])&&!/[.?!:]$/.test(a[0]))a[0]+='.';r[i]=a.filter(Boolean).join(' ');if(!ADDED.has(r))ADDED.set(r,{});ADDED.get(r)[i]=a[0].length})))));
const ALL=L.flatMap(l=>l.k.map((k,i)=>(k.id=l.id+':'+hash(k.q+(k.d?.[0]||'')),k.l=l,k.n=i,k)));
const G1=['Materials','Processes','Finishes','Industry','Designing'],G2=['Design history','Technology and society','Design process','Making and quality','Environment','Standards'],GROUPS=[...G1,...G2],GP=n=>n===2?G2:G1;
const count=l=>l.k.filter(k=>S.done[k.id]).length;
const prog=()=>{};
const finish=(k,ok)=>{if(ok){S.done[k.id]=1;delete S.miss[k.id]}else S.miss[k.id]=(S.miss[k.id]||0)+1;save();prog()};

// ---------- pixel art: each letter is a colour, each row a line of pixels
const PAL={y:'#ffd23f',d:'#d99e0b',r:'#e5484d',b:'#0b3a5e',c:'#4de1ff',w:'#ffffff',g:'#8fb3cc',o:'#ff8a4c',k:'#04111f',p:'#ff6f91',v:'#8d76d6'};
const px=(s,c='')=>{const R=s.trim().split('\n').map(x=>x.trim());return `<svg class="${c}" viewBox="0 0 ${R[0].length} ${R.length}" shape-rendering="crispEdges" aria-hidden="true">${R.flatMap((l,y)=>[...l.matchAll(/([a-z])\1*/g)].map(m=>`<path fill="${PAL[m[1]]}" d="M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z"/>`)).join('')}</svg>`};
const FISH=`
...oooo...
o.oooooo..
oooowoooko
oooowooooo
o.oooooo..
...oooo...`,JELLY=`
..cccc..
.cccccc.
cccccccc
cwcccwcc
.c.c.c.c
c.c.c.c.
.c...c..
c...c...`;
// ---------- dropdowns: the real select keeps the value, this draws its list
let dd=null;
const shutList=back=>{if(!dd)return;const d=dd;dd=null;d.box.remove();d.s.classList.remove('open');d.s.removeAttribute('aria-activedescendant');if(back)d.s.focus({preventScroll:true})};
const openList=s=>{shutList();const box=document.createElement('div'),os=[...s.options];box.className='dd';box.id='ddl';box.setAttribute('role','listbox');box.setAttribute('aria-label',s.getAttribute('aria-label')||s.closest('label')?.querySelector('span')?.textContent||'Choose');
 let g=null;os.forEach((o,i)=>{const p=o.parentElement.tagName==='OPTGROUP'?o.parentElement:null;if(p&&p!==g){const h=document.createElement('div');h.className='gh';h.textContent=p.label;box.append(h)}g=p;const d=document.createElement('div');d.id='dd'+i;d.dataset.i=i;d.setAttribute('role','option');d.setAttribute('aria-selected',i===s.selectedIndex);if(p)d.className='gi';d.textContent=o.textContent||' ';box.append(d)});
 document.body.append(box);const r=s.getBoundingClientRect(),below=innerHeight-r.bottom-12,above=r.top-12,h=Math.min(box.scrollHeight+2,440),up=below<Math.min(h,200)&&above>below;
 box.style.width=Math.min(Math.max(r.width,220),innerWidth-16)+'px';box.style.left=Math.max(8,Math.min(r.left,innerWidth-Math.max(r.width,220)-8))+'px';box.style.maxHeight=Math.min(440,up?above:below)+'px';up?box.style.bottom=innerHeight-r.top+4+'px':box.style.top=r.bottom+4+'px';
 dd={s,box,at:-1,find:'',t:0};s.classList.add('open');point(Math.max(0,s.selectedIndex),true);
 box.onmousedown=e=>e.preventDefault();box.onmousemove=e=>{const d=e.target.closest('[data-i]');if(d)point(+d.dataset.i,false)};box.onclick=e=>{const d=e.target.closest('[data-i]');if(d)take(+d.dataset.i)}};
const point=(i,see)=>{const n=dd.s.options.length;i=Math.max(0,Math.min(n-1,i));$('.at',dd.box)?.classList.remove('at');const d=$('#dd'+i,dd.box);d.classList.add('at');dd.at=i;dd.s.setAttribute('aria-activedescendant',d.id);if(see){const b=dd.box;if(d.offsetTop<b.scrollTop+34)b.scrollTop=d.offsetTop-34;else if(d.offsetTop+d.offsetHeight>b.scrollTop+b.clientHeight-6)b.scrollTop=d.offsetTop+d.offsetHeight-b.clientHeight+6}};
const take=i=>{const s=dd.s,id=s.id,was=s.selectedIndex;shutList(true);if(i===was)return;s.selectedIndex=i;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}));if(!s.isConnected&&id)document.getElementById(id)?.focus({preventScroll:true})};
document.addEventListener('mousedown',e=>{const s=e.target.closest?.('select');if(!s)return dd&&!dd.box.contains(e.target)&&shutList();if(e.button||s.disabled)return;e.preventDefault();if(dd?.s===s)return shutList(true);s.focus({preventScroll:true});openList(s)},true);
document.addEventListener('keydown',e=>{const s=e.target;if(s.tagName!=='SELECT'||e.ctrlKey||e.metaKey)return;const k=e.key;
 if(!dd){if([' ','Enter','ArrowDown','ArrowUp','F4'].includes(k)){e.preventDefault();openList(s)}return}
 const go={ArrowDown:1,ArrowUp:-1,PageDown:8,PageUp:-8,Home:-1e4,End:1e4}[k];
 if(k==='Tab')return shutList();e.preventDefault();e.stopPropagation();
 if(go)point(dd.at+go,true);else if(k==='Enter'||k===' '&&!dd.find)take(dd.at);else if(k==='Escape'||k==='F4')shutList(true);
 else if(k.length===1){clearTimeout(dd.t);dd.find+=k.toLowerCase();dd.t=setTimeout(()=>{if(dd)dd.find=''},700);const a=[...s.options].map(o=>o.textContent.toLowerCase()),n=dd.find.length>1?0:1,i=a.map((_,j)=>(dd.at+n+j)%a.length).find(j=>a[j].startsWith(dd.find));if(i!=null)point(i,true)}},true);
document.addEventListener('focusout',e=>{if(dd&&e.target===dd.s)shutList()});addEventListener('scroll',e=>{if(dd&&e.target!==dd.box)shutList()},true);addEventListener('resize',()=>shutList());
// ---------- KaTeX, loaded only when a calculation needs it
let kp;const katexReady=()=>window.katex?Promise.resolve(true):kp??=new Promise(r=>{const c=document.createElement('link');c.rel='stylesheet';c.href='katex/katex.min.css';document.head.append(c);const s=document.createElement('script');s.src='katex/katex.min.js';s.onload=()=>r(true);s.onerror=()=>r(false);document.head.append(s)});
MATHS.use(katexReady);
const plain=t=>t.replace(/\\text\{(.*?)\}/g,'$1').replace(/\\d?frac\{(.*?)\}\{(.*?)\}/g,'($1) ÷ ($2)').replace(/\\times/g,'×').replace(/\\pi/g,'π').replace(/\\approx/g,'≈').replace(/\\Rightarrow/g,'→').replace(/\\[,;% ]?/g,'').replace(/\^2/g,'²').replace(/\^3/g,'³');
const showMath=async(el,steps)=>{el.innerHTML=steps.map(s=>`<div>${esc(plain(s))}</div>`).join('');if(await katexReady())[...el.children].forEach((d,i)=>{try{katex.render(steps[i].replace(/(\d)%/g,'$1\\%'),d,{displayMode:false,throwOnError:true})}catch{}})};

// ---------- meanings of unfamiliar words
const WORDS=Object.entries(GLOSS).map(([k,d])=>{const v=k.split('|').sort((a,b)=>b.length-a.length);return {n:k.split('|')[0],d,re:new RegExp('(?<![\\w-])(?:'+v.map(s=>s.replace(/[.*+?^$()[\]\\/]/g,'\\$&')).join('|')+')s?(?![\\w-])',/^[A-Z]{2,5}s?(\||$)/.test(k)?'g':'gi'),len:v[0].length}}).sort((a,b)=>b.len-a.len);
const wordsIn=(t,not=[])=>{let s=t.replace(/\*\*/g,''),o=[];for(const w of WORDS){const i=s.search(w.re);if(i>=0){s=s.replace(w.re,m=>'~'.repeat(m.length));if(!not.includes(w))o.push([i,w])}}return o.sort((a,b)=>a[0]-b[0]).map(x=>x[1])};
const wordList=a=>a.length?`<dl class="wd">${a.map(w=>`<div><dt>${esc(w.n)}</dt><dd>${esc(w.d)}</dd></div>`).join('')}</dl>`:'';
// words in the question show straight away, unless the question asks what they are. The rest wait until it has been answered
const asks=(k,w)=>/^(Describe how|What (is|are|does|do)|Which|Name|Match)/.test(k.q)&&k.m<4;
const early=k=>wordsIn(k.q).filter(w=>!asks(k,w)),later=k=>wordsIn([k.q,...(k.d||[]).flat(),...(k.o||[]),k.y==='c'?'':k.e||''].join(' . '),early(k)).filter(w=>w.n!=='Extraction'||k.l.id!=='waste-lca').slice(0,8);
// notes: only words the lesson uses without explaining, once each
const PLAIN=new Set(['Mass production','Batch production','One-off','Prototype','CAD','CNC','Bespoke','Unit cost','Specification','Brittle','Pigment','ABS','PET','Third party','Destructive testing']);
const lessonWords=l=>{const flat=l.b.map(b=>b.t+' . '+b.h.map(h=>h.T?h.T.flat().join(' . '):h).join(' . ')),all=flat.join(' . '),first=l.b.flatMap(b=>[b.t,...b.h.flatMap(h=>h.T?h.T.map(r=>r[0]):[])]).join(' . '),seen=[];const told=w=>{if(PLAIN.has(w.n)||w.n==='Extraction'&&['energy','sustainability','waste-lca'].includes(l.id))return true;const r=w.re.source;return new RegExp(r,'i').test(first)||new RegExp('\\*\\*[^*]*'+r+'[^*]*\\*\\*\\s*(:|\\(|means|is |are |was )','i').test(all)||new RegExp(r+'\\s*(\\(|means|is a |are )','i').test(all)};
 return flat.map(t=>{const a=wordsIn(t,seen).filter(w=>!told(w));seen.push(...a);return a})};
// ---------- tasks
const norm=s=>s.toLowerCase().trim().replace(/[.,!'’]/g,'').replace(/[-–\s]+/g,' ').replace(/aluminum/g,'aluminium').replace(/molding/g,'moulding').replace(/molded/g,'moulded').replace(/fiber/g,'fibre').replace(/iz(ing|ation|ed|e)\b/g,'is$1').replace(/vapor\b/g,'vapour').replace(/\bcolor/g,'colour').replace(/gray/g,'grey').replace(/^(a|an|the) /,'');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const near=(a,b)=>a===b?0:(b.length>=9?2:b.length>=5?1:0)>=lev(a,b)?lev(a,b):9;
const say=k=>{const a=k.a[0];return a.length<5&&!['ash','isos'].includes(a)&&a!=='cam'&&!/^\d/.test(a)?full(a.toUpperCase(),'',k.q):a};
function task(k,host,next,mem=()=>S.ans){
 const A=mem()[k.id]||{},keep=o=>{const m=mem();m[k.id]={...m[k.id],...o};save()};
 host.innerHTML=`<div class="task">${k.y==='w'?figure(k):''}<p class="q">${qtext(k.q)}${k.y==='w'?` <span class="mk">[${k.m} marks]</span>`:''}</p>${k.y==='w'?chips(k):''}<div class="wds">${k.y==='w'?wordList(early(k)):''}</div><div class="body"></div><div class="bar"></div><div class="msg" aria-live="polite"></div></div>`;
 const body=$('.body',host),bar=$('.bar',host),msg=$('.msg',host),teach=k.y==='w'&&location.hash==='#exam';if(teach)refer($('.q',host),$('.wds',host));
 const btn=(t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=f;bar.append(b);return b};
 const end=(ok,html,shown,old)=>{msg.innerHTML=`<p class="${ok?'good':'bad'}">${html}</p>${(ok||shown)&&k.e&&k.y!=='w'?`<p>${md(k.e)}</p>`:''}`;if(!old){if(!shown)finish(k,ok);keep({r:ok?1:shown?2:0})}if((ok||shown)&&!$('.rt',bar)&&mem()===S.ans)btn('Try again',()=>{delete S.ans[k.id];save();task(k,host,next,mem)},'rt');if((ok||shown)&&k.y!=='w'&&!$('.wd',msg))msg.insertAdjacentHTML('beforeend',wordList(later(k)));if(ok&&next&&!$('.nx',bar))btn('Next',next,'go nx')};
 if(k.y==='p'){
  body.innerHTML='<div class="opts">'+shuffle(k.o).map(o=>`<button data-o="${k.o.indexOf(o)}">${md(full(o,k.q))}</button>`).join('')+'</div>';
  const bs=$$('button',body),pick=(b,old)=>{const i=+b.dataset.o,ok=i===0;b.classList.add(ok?'right':'wrong');if(ok)bs.forEach(x=>x.disabled=true);else b.disabled=true;if(!old)keep({v:[...(mem()[k.id]?.v||[]),k.o[i]]});end(ok,ok?'Correct.':'Not that one. Try another.',0,old)};
  bs.forEach(b=>b.onclick=()=>pick(b));(A.v||[]).forEach(v=>{const b=bs.find(x=>k.o[x.dataset.o]===v);if(b)pick(b,1)});
 }
 if(k.y==='m'){
  const opts=[...new Set(k.d.map(d=>d[1]))],rows=shuffle(k.d),tell=k.d.some(d=>gives(d[0],d[1])||gives(d[1],d[0])),o=opts.length<k.d.length?opts.sort():shuffle(opts);
  body.innerHTML='<div class="mt">'+rows.map((r,i)=>`<label><span>${md(tell?r[0]:full(r[0],k.q))}</span><select id="m${i}"><option value="">Choose…</option>${o.map(x=>`<option value="${esc(x)}">${esc(tell?x:full(x,k.q))}</option>`).join('')}</select></label>`).join('')+'</div>';
  const sel=$$('select',body),told=()=>{if(tell)$$('label',body).forEach((l,i)=>{$('span',l).innerHTML=md(full(rows[i][0],k.q));[...sel[i].options].forEach(x=>{if(x.value)x.textContent=full(x.value,k.q)})})};const put=()=>keep({v:Object.fromEntries(rows.map((r,i)=>[r[0],sel[i].value]).filter(x=>x[1])),r:null});sel.forEach((s,i)=>{const v=A.v?.[rows[i][0]];if(v&&o.includes(v))s.value=v;s.onchange=()=>{s.classList.remove('right','wrong');put()}});
  const mark=old=>{if(sel.some(s=>!s.value))return msg.innerHTML='<p>Choose an answer for every row first.</p>';let n=0;sel.forEach((s,i)=>{const ok=s.value===rows[i][1];n+=ok;s.classList.toggle('right',ok);s.classList.toggle('wrong',!ok)});if(n===rows.length)told();end(n===rows.length,n===rows.length?'All correct.':`${n} of ${rows.length} right. Change the red ones.`,0,old)};btn('Check',()=>mark(),'go');
  const show=old=>{sel.forEach((s,i)=>{s.value=rows[i][1];s.classList.remove('wrong');s.classList.add('right')});told();if(!old)put();end(false,'Answers shown.',1,old)};btn('Show answers',()=>show());if(sel.some(s=>!s.value))delete A.r;if(A.r===2)show(1);else if(A.r!=null)mark(1);
 }
 if(k.y==='o'){
  let a=shuffle(k.d);while(a.every((x,i)=>x===k.d[i]))a=shuffle(k.d);if(A.v?.length===a.length&&A.v.every(x=>k.d.includes(x)))a=[...A.v];else delete A.r;
  const draw=(f,d)=>{body.innerHTML='<ol class="ord">'+a.map((x,i)=>`<li><span>${md(x)}</span><button aria-label="Move up: ${esc(x)}" data-i="${i}" data-d="-1" ${i?'':'disabled'}>↑</button><button aria-label="Move down: ${esc(x)}" data-i="${i}" data-d="1" ${i<a.length-1?'':'disabled'}>↓</button></li>`).join('')+'</ol>';
   $$('button',body).forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=i+ +b.dataset.d;[a[i],a[j]]=[a[j],a[i]];keep({v:a,r:null});draw(j,b.dataset.d)});
   if(f!=null)($(`button[data-i="${f}"][data-d="${d}"]:not(:disabled)`,body)||$(`button[data-i="${f}"]:not(:disabled)`,body))?.focus()};draw();
  const mark=old=>{let n=0;$$('li',body).forEach((li,i)=>{const ok=a[i]===k.d[i];n+=ok;li.className=ok?'right':'wrong'});end(n===a.length,n===a.length?'That’s the right order.':`${n} of ${a.length} in the right place. Move the red ones.`,0,old)};btn('Check order',()=>{keep({v:a});mark()},'go');
  const show=old=>{a=[...k.d];draw();if(!old)keep({v:a});end(false,'Order shown.',1,old)};btn('Show order',()=>show());if(A.r===2)show(1);else if(A.r!=null)mark(1);
 }
 if(k.y==='t'||k.y==='c'){
  body.innerHTML=`<label class="one"><span hidden>Your answer</span><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" ${k.y==='c'?'inputmode="decimal"':''} aria-label="Your answer${k.u?' in '+esc(k.u):''}" placeholder="${k.y==='c'?'Your answer in '+esc(k.u):'Type your answer'}"></label>`;
  const inp=$('input',body),work=()=>{const w=document.createElement('div');w.className='work';msg.append(w);showMath(w,k.d)};
  inp.value=A.v||'';inp.oninput=()=>keep({v:inp.value,r:null});const go=old=>{const v=inp.value.trim();if(!v)return;if(k.y==='t'){const ok=k.a.some(x=>near(norm(v),norm(x))<9);end(ok,ok?`Correct: ${esc(say(k))}.`:'Not quite. Try again, or show the answer.',0,old)}
   else{const n=parseFloat(v.replace(/[£,\s]/g,''));const ok=Math.abs(n-k.a)<=k.tol+1e-9;end(ok,ok?'Correct. Here is the full working.':'Not right yet. Check your units and rounding.',0,old);if(ok)work()}};
  inp.onkeydown=e=>{if(e.key==='Enter')go()};btn('Check',()=>go(),'go');
  const show=old=>{end(false,k.y==='c'?'Full working:':`The answer is ${esc(say(k))}.`,1,old);if(k.y==='c')work()};btn(k.y==='c'?'Show working':'Show answer',()=>show());if(k.y==='c')btn('Calculator',MATHS.pop);if(A.r===2)show(1);else if(A.r!=null)go(1);
 }
 if(k.y==='w'){
  body.innerHTML='<textarea aria-label="Your answer" placeholder="Your answer"></textarea>';const t=$('textarea',body);t.value=S.text[k.id]||'';t.oninput=()=>{S.text[k.id]=t.value;save()};
  const mark=()=>{if(t.value.trim().length<15)return msg.innerHTML='<p>Write an answer first.</p>';$('.wds',host).innerHTML=wordList([...early(k),...later(k)]);if(teach)refer($('.wds',host));
   if(banded(k)){msg.innerHTML=`<p><strong>Which band fits your whole answer best?</strong> Then pick a mark in it.</p><div class="bh"></div><p class="score" aria-live="polite"></p>${guide(k)}<div class="model"><h4>Model answer</h4><p>${md(k.e)}</p></div>`;
    const up=n=>{$('.score',msg).innerHTML=n==null?'':`<strong>${n} out of ${k.m}</strong>`;if(n!=null&&n>=k.m/2){if(!S.done[k.id])finish(k,true);if(next&&!$('.nx',bar))btn('Next',next,'go nx')}},g=mem()[k.id]?.b??null;
    bandPick($('.bh',msg),k,g,v=>{keep({b:v});up(v)});keep({m:1});if(teach)refer(...$$('details,.model p',msg));return up(g)}
   msg.innerHTML=`<p><strong>Tick each point your answer made.</strong> One mark each, up to ${k.m}.</p><ul class="pts">${k.d.map((p,i)=>`<li><label><input type="checkbox" id="p${i}"${(mem()[k.id]?.t||[]).includes(i)?' checked':''}><span>${md(p)}</span></label></li>`).join('')}</ul><p class="score"></p><div class="model"><h4>Model answer</h4><p>${md(k.e)}</p></div>`;
   const up=()=>{const n=Math.min(k.m,$$('.pts input',msg).filter(x=>x.checked).length);$('.score',msg).innerHTML=`<strong>${n} out of ${k.m}</strong>`;if(n>=k.m/2){if(!S.done[k.id])finish(k,true);if(next&&!$('.nx',bar))btn('Next',next,'go nx')}};
   $$('.pts input',msg).forEach(x=>x.onchange=()=>{keep({t:$$('.pts input',msg).flatMap((x,i)=>x.checked?[i]:[])});up()});keep({m:1});if(teach)refer($('.pts',msg),$('.model p',msg));up()};btn('Mark my answer',mark,'go');if(A.m)mark();
 }
 if(next)btn('Skip',next);
}

// ---------- routes helpers
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const IMGSRC=f=>`img/${f}.jpg`;
// img/big holds a larger copy of the photos listed in BIG (name: width, height); the browser takes it only where the screen needs it
const BIGSRC=f=>BIG[f]?`img/big/${f}.webp`:IMGSRC(f);
const sharp=(f,sizes)=>`src="${IMGSRC(f)}" data-f="${f}"${BIG[f]&&BIGSRC(f)!==IMGSRC(f)?` srcset="${IMGSRC(f)} ${BIG[f][2]}w, ${BIGSRC(f)} ${BIG[f][0]}w" sizes="${sizes}"`:''}`;
const num=n=>Math.round(n).toLocaleString('en-GB');
const qtext=s=>md(s).replace(/\\/g,'<br>');
// AQA's command words for design and technology: meaning, what it wants, objective
const CMD={State:['Express clearly and briefly','One short fact for each mark. No reasons.','AO4'],Name:['Give the correct title or term','One specific answer for each mark.','AO4'],Give:['Produce an answer from recall','One different point for each mark.','AO4'],Identify:['Name or otherwise characterise','Pick it out and name it.','AO4'],Outline:['Set out main characteristics','The main points in brief.','AO4'],Describe:['Set out characteristics','What it is or what happens, in order and in detail.','AO4'],Explain:['Set out purpose or reasons','Point, reason, then the effect on this product.','AO4'],Calculate:['Work out the value of something','Formula, substitution, answer, units.','AO4'],Compare:['Identify similarities and differences','Both options in the same sentence.','AO3'],Justify:['Support a case with evidence','Make a choice, then prove it.','AO3'],Analyse:['Separate information into components and identify their characteristics','Break it into factors. Link each one to the product.','AO3'],Evaluate:['Judge from available evidence','Good points, bad points, then a verdict.','AO3'],Discuss:['Present key points about different ideas, or strengths and weaknesses','Develop both sides, then conclude.','AO3']};
const cmds=q=>Object.keys(CMD).filter(c=>new RegExp('(^|[.\\\\] ?|and |choices\\. )'+c+'\\b','i').test(q.replace(/\*/g,''))&&new RegExp('\\b'+c+'\\b','i').test(q));
const mins=(m,n=1)=>{const s=m*(n===2?67.5:75);return s<120?`${Math.floor(s/60)} min${s%60?' '+s%60+' s':''}`:`${Math.round(s/60)} min`};
const figure=k=>k.i?`<figure class="fig1"><img src="${IMGSRC(k.i[0])}" alt="${esc(k.i[1])}"><figcaption>Figure 1</figcaption></figure>`:'';
const chips=k=>`<div class="chips">${cmds(k.q).map(c=>`<span><b>${c}</b> ${CMD[c][1]}</span>`).join('')}</div>`;
// 6, 9 and 12 mark answers are judged by band, the way AQA does it. The mark points are only a guide.
const banded=k=>k.y==='w'&&k.m>=6;
const BANDS=q=>{const c=cmds(q),has=(...w)=>w.some(x=>c.includes(x));
 if(has('Compare'))return ['Most points compare both on the same thing and say what the difference means here. It covers a range of points, and says which is better if the question asks.','Some real comparison, but some points only cover one of them or could be about anything.','Two separate descriptions, or only one of them covered.'];
 if(has('Evaluate','Analyse','Justify','Discuss'))return ['A range of developed points, nearly all about this product or situation. Both sides if the question needs them, and a judgement backed by reasons.','Good points with some reasons. Some are general, one side is thin, or the judgement is missing.','Mostly facts or description. Few reasons, and it could be about any product.'];
 if(has('Describe')&&!has('Explain'))return ['Detailed and in a sensible order. Everything the question asks for is there.','Most of the main points are there, but some lack detail or are out of order.','A few simple points with big gaps.'];
 return ['A range of points, each with a reason and what it means for this product or situation. Everything the question names is covered.','Good knowledge with some reasons, but not always linked to this product or situation.','Simple or general statements that could be about any product.']};
// draws the bands in host; got is the saved mark (or null), pick(n) saves a new one, lock stops changes
const bandPick=(host,k,got,pick,lock)=>{const t=k.m/3,T=BANDS(k.q),rows=[2,1,0].map(b=>[['Bottom band','Middle band','Top band'][b],T[2-b],Array.from({length:t},(_,x)=>b*t+t-x)]);rows.push(['No marks','Nothing that answers the question.',[0]]);
 host.innerHTML='<div class="bands" role="group" aria-label="Your mark">'+rows.map(([n,d,m])=>'<div class="bd"><div><strong>'+n+'</strong><p>'+d+'</p></div><div class="bm">'+m.map(x=>'<button type="button" data-v="'+x+'" aria-label="'+x+' out of '+k.m+'"'+(lock?' disabled':'')+'>'+x+'</button>').join('')+'</div></div>').join('')+'</div>';
 const show=v=>$$('.bd',host).forEach(r=>{let on=false;$$('button',r).forEach(b=>{const hit=v!=null&&+b.dataset.v===v;b.setAttribute('aria-pressed',hit);on=on||hit});r.classList.toggle('on',on)});
 show(got);$$('.bm button',host).forEach(b=>b.onclick=()=>{const v=+b.dataset.v;show(v);pick(v)})};
const guide=k=>'<details class="model"><summary>Points AQA might look for</summary><p>A guide, not a checklist. Other right points count too.</p><ul>'+k.d.map(p=>'<li>'+md(p)+'</li>').join('')+'</ul></details>';
// ---------- depth: light follows the pointer, tiles tilt and photos shift behind them
let near3=[];const light=()=>{if(calm||!matchMedia('(hover:hover)').matches)return;let ev=null,on=null;
 const step=()=>{const e=ev;ev=null;const t=e.target.closest?.('.tile'),R=$$('.tile').map(x=>[x,x.getBoundingClientRect()]).filter(([,r])=>r.bottom>0&&r.top<innerHeight&&e.clientX>r.left-110&&e.clientY>r.top-110&&e.clientX<r.right+110&&e.clientY<r.bottom+110);
  near3.forEach(x=>x.classList.remove('lit'));near3=R.map(([x])=>x);
  if(on&&on!==t)['--rx','--ry','--px','--py'].forEach(p=>on.style.removeProperty(p));on=t;
  R.forEach(([x,r])=>{x.style.setProperty('--mx',e.clientX-r.left+'px');x.style.setProperty('--my',e.clientY-r.top+'px');x.classList.add('lit');
   if(x===t){const u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5;x.style.setProperty('--ry',(u*9).toFixed(2)+'deg');x.style.setProperty('--rx',(-v*9).toFixed(2)+'deg');x.style.setProperty('--px',(-u*14).toFixed(1)+'px');x.style.setProperty('--py',(-v*14).toFixed(1)+'px')}})};
 addEventListener('pointermove',e=>{if(!ev)requestAnimationFrame(step);ev=e},{passive:true})};
// scroll parallax for the wallpaper and lesson photo
const wall=$('.wall');
// a background photo for each section; the workshop in the CSS is the default. The old photo stays until the new one has loaded
const WALLS={lesson:'drafting',cards:'morris',practice:'gear',exam:'clock',maths:'blueprint',map:'elwire'};let wallOn='';
const paper=k=>{const f=WALLS[k]||'workshop';if(f===wallOn)return;wallOn=f;if(!f)return wall.replaceChildren();const m=new Image;m.src=BIGSRC(f);m.decode().then(()=>{if(wallOn!==f)return;const i=document.createElement('i'),old=[...wall.children];i.style.backgroundImage=`url("${m.src}")`;wall.append(i);setTimeout(()=>old.forEach(o=>o.remove()),450)}).catch(()=>{if(wallOn===f){wallOn='';wall.replaceChildren()}})};
let sy=0;const drift=()=>{sy=0;const y=scrollY;wall.style.transform=`translate3d(0,${-Math.min(90,y*.06)}px,0) scale(1.12)`;const h=$('.hero img');if(h&&y<600)h.style.transform=`translate3d(0,${y*.28}px,0) scale(${1.06+y*.0002})`};
if(!calm)addEventListener('scroll',()=>{if(!sy){sy=1;requestAnimationFrame(drift)}},{passive:true});
// tile sizes that always fill the grid
const cols=()=>innerWidth>=1080?8:innerWidth>=620?4:2;
const fit=(n,C)=>{for(let b=C===2?1:Math.max(n>5?1:0,Math.floor(n/6));b>=0;b--){const w=(C-(n+3*b)%C)%C;if(w<=n-b)return[b,w]}return[0,0]};
const sizes=n=>{if(n===3&&cols()===8)return['wide','w3','w3'];const [b,w]=fit(n,cols()),o=Array(n).fill('');for(let i=0;i<b;i++)o[Math.round(i*n/b)]='big';let k=w;for(let i=1;k&&i<n*3;i+=2){const j=i%n;if(!o[j]){o[j]='wide';k--}}for(let j=0;k&&j<n;j++)if(!o[j]){o[j]='wide';k--}return o};
const LEAD=l=>l.p[0];
const tile=(l,s='')=>{const n=count(l),two=s&&l.p.length>1;return `<a class="tile pic ${s}" style="--g:${COL[l.g]}" href="#${l.id}" data-l="${l.id}"><span class="ph">${l.p.slice(0,two?3:1).map((f,i)=>`<img src="${IMGSRC(f)}" alt="" ${i?'class="off"':''} loading="lazy">`).join('')}</span><span class="cap"><b>${esc(l.t)}</b></span><span class="n">${n===l.k.length?'Done':n+'/'+l.k.length}</span></a>`};
// live tiles turn over to their next photo, one at a time
let liveT=0;const live=()=>{clearInterval(liveT);if(calm)return;liveT=setInterval(()=>{if(document.hidden)return;const c=$$('.tile .ph').filter(p=>p.children.length>1&&!p.matches('.tile:hover .ph')&&(r=>r.top<innerHeight&&r.bottom>0)(p.getBoundingClientRect()));if(!c.length)return clearInterval(c.length?0:0);const p=c[Math.floor(Math.random()*c.length)],a=$('img:not(.off)',p),b=a.nextElementSibling||p.firstElementChild;if(!b.complete)return;b.getAnimations().forEach(x=>x.cancel());b.classList.remove('off');const o={duration:520,easing:'cubic-bezier(.3,0,.1,1)'},h=p.clientHeight/2;a.animate([{transform:`translateZ(${-h}px) rotateX(0) translateZ(${h}px)`},{transform:`translateZ(${-h}px) rotateX(90deg) translateZ(${h}px)`}],o);b.animate([{transform:`translateZ(${-h}px) rotateX(-90deg) translateZ(${h}px)`},{transform:`translateZ(${-h}px) rotateX(0) translateZ(${h}px)`}],o).onfinish=()=>a.classList.add('off')},2600)};
// ---------- flashcards: every card asks a full question. Tables use the wording in CQ, single facts are in XC
const NOCARD=new Set(['Benefits','Business','For robots','Natural timber','Why make products overseas','Order','Part','Task','Problem']);
const lower=s=>/^(\S*[A-Z0-9]\S*[A-Z0-9]|Nitinol|Kevlar|Polymorph|Potatopak|Biopol|Styrofoam|Plastazote|Douglas|Fairtrade|Rainforest|Carbon Trust|Red Tractor|Green Dot|Energy Star|Danish|Mobius|Philippe|James|Margaret|Dieter|Charles|Marianne|\d)/.test(s)?s:s[0].toLowerCase()+s.slice(1);
const CARDS=L.flatMap(l=>{let n=0;
 const T=l.b.flatMap(b=>b.w?[]:b.h.filter(h=>h.T&&!NOCARD.has(h.T[0][0])).flatMap(h=>{const key=l.id+'#'+n++,[ask,back,lab,rows={}]=CQ[key]||['What do you know about **{t}**?',0];
  return h.T.slice(1).filter(r=>r[0]&&r.slice(1).some(Boolean)).map(r=>{const o=rows[r[0]],own=Array.isArray(o)?o:0,x={...(own?own[2]:o)},name=x.n||r[0],ans=own&&own[1]?[own[1]].flat():r.slice(1);
   return {id:hash(l.id+b.t+r[0]),l,key,q:own&&own[0]||ask.replace('{t}',x.t||lower(name)),b:ans.map((c,i)=>[ans.length>1?(lab||h.T[0].slice(1))[i]:'',c]).filter(c=>c[1]),name,f:r[0],alt:x.a||'',back:back?back.replace(/!$/,''):'',type:!!back&&!back.endsWith('!')}})}));
 return [...T,...(XC[l.id]||[]).map(([q,a,t])=>({id:hash(l.id+q),l,key:l.id,q,b:[['',a]],name:t||'',f:t||'',alt:'',back:t?'Which term is this?':'',type:!!t}))]});
const said=c=>c.b.map(x=>x.join(' ')).join(' '),front=c=>gives(c.q,said(c),2)?c.q:full(c.q,'',said(c)),answer=c=>{let s=c.q;return c.b.map(([h,t])=>{const x=full(t,s);s+=' '+t;return `<p>${h?`<small>${esc(h)}</small>`:''}${md(x)}</p>`}).join('')};
const GAP=[0,1,3,7,14],DAY=864e5;S.fc??={};S.mocks??=[];const due=c=>{const x=S.fc[c.id];return !x||x[1]<=Date.now()};
// ---------- process models and the labelling game: label.js
LABEL.use({S:()=>S,save,main,esc,shuffle,calm,tabs:()=>PIV(PR,'models')});
const MODELS=LABEL.models,still=LABEL.still,mtile=LABEL.tile,models=LABEL.hub,model=LABEL.play;
// ---------- pages
// topic picker shared by flashcards, exam questions and practice
const topicSel=(id,v,all='All topics')=>`<select id="${id}" aria-label="Topic"><option>${all}</option>${[1,2].map(n=>`<optgroup label="Paper ${n}"><option value="P${n}"${v==='P'+n?' selected':''}>All of Paper ${n}</option>${GP(n).map(g=>`<option${g===v?' selected':''}>${g}</option>`).join('')}</optgroup>`).join('')}</select>`,inTopic=(l,v)=>!v||v.startsWith('All')||(/^P\d$/.test(v)?l.n===+v[1]:l.g===v);
const cell=(r,c,i)=>{if(!i&&!ADDED.get(r)?.[0])return md(full(c,'',r.join(' ')));const n=ADDED.get(r)?.[i];return n==null?md(c):n?`${md(c.slice(0,n))} <span class="src add">Added</span> ${md(c.slice(n).trim())}`:`${md(c)} <span class="src add">Added</span>`};
// a photo entry [file, caption, row] sits in that table row, under its name
const rowPic=([f,c])=>`<figure class="rowpic${FIT.has(f)?' fit':''}"><button class="zoom" aria-label="Enlarge: ${esc(c)}"><img src="${IMGSRC(f)}" data-f="${f}" alt="${esc(c)}" loading="lazy"></button>${c.includes(': ')?`<figcaption>${esc(c.split(': ')[1].replace(/^./,x=>x.toUpperCase()))}</figcaption>`:''}</figure>`;
const table=(T,I=[])=>`<div class="scroll"><table class="stack"><thead><tr>${T[0].map(c=>`<th>${md(c)}</th>`).join('')}</tr></thead><tbody>${T.slice(1).map(r=>`<tr>${r.map((c,i)=>`<td data-l="${esc(T[0][i])}">${cell(r,c,i)}${i?'':I.filter(p=>p[2]===r[0]).map(rowPic).join('')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const FIT=new Set(['deepdraw','tensile','snapfit','sla','rivet','thermo','turning','patent','dyson','kettle','tracker','clock','trademark','juicy','dc01','roadsign','et66','mackin','chrysler','frankfurt','dancing','cc41','racket','micro','gonogo','mobius','weee','ce','energy','gantt','graphene','square','dti','kite','cup','brandt','phoneold','ikea']);
const block=(b,j,_,ws=[])=>{let h='',li=[];const fl=()=>{if(li.length)h+='<ul>'+li.map(x=>x[0]==='+'?`<li>${md(x.slice(1))} <span class="src add">Added</span></li>`:`<li>${md(x)}</li>`).join('')+'</ul>';li=[]};b.h.forEach(x=>{if(x.T){fl();h+=table(x.T,b.i?.filter(p=>p[2]))}else li.push(x)});fl();
 return `<section class="blk" id="b${j}"><span class="src${b.w?' web':b.a?' add':''}">${b.w?'Web':b.a?'Added':'Class notes'}</span><h3>${md(b.t)}</h3>${h}${wordList(ws)}${b.i?.some(p=>!p[2])?`<div class="pics">${b.i.filter(p=>!p[2]).map(([f,c])=>`<figure${FIT.has(f)?' class="fit"':''}><button class="zoom" aria-label="Enlarge: ${esc(c)}"><img src="${IMGSRC(f)}" data-f="${f}" alt="${esc(c)}" loading="lazy"></button><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>`:''}${b.w?`<p class="from">Source: ${b.w.map(w=>`<a href="${esc(w[1])}" target="_blank" rel="noopener">${esc(w[0])}</a>`).join(', ')}</p>`:''}</section>`};
const START=['metal-forming','metal-structure','testing','sheet','modern','metal-finishes','polymer-finishes','biopolymers'],START2=['cpa','ecolabels','directives','quality-systems','prototypes','rams-eames','circular','accuracy'];
const COL={Materials:'#0078d7',Processes:'#008272',Finishes:'#b4009e',Industry:'#d83b01',Designing:'#5c2d91','Design history':'#b4009e','Technology and society':'#0078d7','Design process':'#008272','Making and quality':'#d83b01',Environment:'#107c10',Standards:'#5c2d91'};
let from=null;
function home(){
 const pp=S.pp===2?2:1,LP=L.filter(l=>l.n===pp),done=ALL.filter(k=>S.done[k.id]).length,cont=LP.find(l=>l.id===S.last&&count(l)<l.k.length)||LP.find(l=>count(l)<l.k.length)||LP[0],best=Math.max(0,...Object.values(S.dive.best));
 const weak=LP.map(l=>[l,l.k.reduce((n,k)=>n+(S.miss[k.id]||0),0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]),nd=CARDS.filter(c=>S.fc[c.id]&&due(c)).length;
 const grp=(t,ls,r='')=>{const z=sizes(ls.length);return `<section><h3>${t}${r?`<span>${r}</span>`:''}</h3><div class="tiles">${ls.map((l,i)=>tile(l,z[i])).join('')}</div></section>`};
 const u=(href,cls,g,b,s,f,fig)=>`<a class="tile ${cls} ${f?'pic':''}" style="--g:${g}" href="#${href}">${f?`<span class="ph"><img src="${IMGSRC(f)}" alt=""></span>`:''}<span class="cap">${fig!=null?`<span class="fig">${fig}</span>`:''}<b>${b}</b>${s?`<small>${s}</small>`:''}</span></a>`;
 main.innerHTML=`<div class="tiles top"><a class="tile big sea-t" style="--g:#0b3a5e" href="#dive" aria-label="Dive game"><canvas id="mini"></canvas><span class="cap"><b class="px">Dive</b><small>${best?`Best: ${num(best)} m`:''}</small></span></a>
 ${u(cont.id,'big',COL[cont.g],esc(cont.t),LP.some(l=>l.id===S.last||count(l))?'Carry on':'Start here',LEAD(cont))}
 ${u('cards','wide','#5c2d91','Flashcards',nd?`${nd} due`:'',0,CARDS.length)}${u('mock','wide','#d83b01','Mock paper',S.mocks.length?`Last: ${S.mocks.at(-1).s} of ${S.mocks.at(-1).m}`:'','drafting')}
 <a class="tile big mapq" style="--g:#15181c" href="#map"><canvas id="mapmini" aria-hidden="true"></canvas><span class="cap"><b>Map</b><small>How the lessons link</small></span></a>${u('learn','wide','#008272','Learn',Object.keys(S.ln||{}).length?`${Object.values(S.ln).filter(x=>x===2).length} learnt`:'')}
 ${u('pictures','wide','#008272','Name the picture','','milling')}${u('exam','','#0078d7','Exam questions','','blueprint',ALL.filter(k=>k.y==='w').length)}${u('words','','#b4009e','Command words','',0,Object.keys(CMD).length)}${u('practice','wide','#107c10','Mixed practice','','caliper')}
 <a class="tile wide md" style="--g:#262b30" href="#models"><span class="ph">${still(MODELS.find(m=>m.id==='injection'))}</span><span class="cap"><b>Process models</b><small>${MODELS.length} to label</small></span></a><div class="tile wide" style="--g:#1f1f1f"><span class="cap"><span class="fig">${Math.round(done/ALL.length*100)}%</span><b>${done} of ${ALL.length} tasks</b></span><i class="pb" style="width:${done/ALL.length*100}%"></i></div>${u('make','wide','#2b2b2b','Make','Do each process by hand','bench')}${u('credits','wide','#2b2b2b','Sources','','workshop')}</div>
 <nav class="piv papers" aria-label="Paper">${[1,2].map(n=>`<a href="#home" data-p="${n}"${n===pp?' aria-current="page"':''}>Paper ${n}</a>`).join('')}</nav><div class="groups">${weak.length>=2?grp('Needs work',weak):''}${grp('Recap',(pp===2?START2:START).map(i=>L.find(l=>l.id===i)))}${GP(pp).map(g=>{const s=L.filter(l=>l.g===g);return grp(g,s,`${s.filter(l=>count(l)===l.k.length).length} of ${s.length} done`)}).join('')}</div>`;
 if(from){const t=$(`.groups .tile[data-l="${from}"] img`);if(t)t.style.viewTransitionName='hero'}
 $$('.papers a').forEach(a=>a.onclick=e=>{e.preventDefault();const y=scrollY;S.pp=+a.dataset.p;save();from=null;home();scrollTo(0,y)});
 const mc=$('#mini');Ocean.mini(mc);live();const [mn,me]=pull(()=>true,false);graph($('#mapmini'),mn,me,{bare:1,still:1,pad:16});
}
function lesson(l){
 S.last=l.id;S.pp=l.n;save();const i=L.indexOf(l),nx=L[i+1],n=count(l);
 main.innerHTML=`<div class="hero" style="--g:${COL[l.g]}"><img ${sharp(LEAD(l),'min(100vw,1800px)')} style="background:url(${IMGSRC(LEAD(l))}) center/cover" alt=""><div><small>Paper ${l.n} · AQA ${esc(l.s)}</small><h2>${esc(l.t)}</h2><a class="btn go" href="#${l.id}" id="skip">Tasks <span>${n}/${l.k.length}</span></a></div></div>
 <label id="jump"><span class="sub">Lesson</span><select id="jumpsel">${GROUPS.map(g=>`<optgroup label="Paper ${G2.includes(g)?2:1}: ${g}">${L.filter(x=>x.g===g).map(x=>`<option value="${x.id}"${x===l?' selected':''}>${esc(x.t)}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <div class="les" style="--g:${COL[l.g]}"><nav class="side" aria-label="Lessons">${GP(l.n).map(g=>`<h4>${g}</h4>${L.filter(x=>x.g===g).map(x=>`<a href="#${x.id}"${x===l?' aria-current="page"':''}>${esc(x.t)}</a>`).join('')}`).join('')}</nav>
 <article>${(w=>l.b.map((b,j)=>block(b,j,0,w[j])).join(''))(lessonWords(l))}
 ${MODELS.some(m=>m.l===l.id)?`<section class="blk"><h3>See it move</h3><div class="mgrid">${MODELS.filter(m=>m.l===l.id).map(mtile).join('')}</div></section>`:''}<section class="tasks" id="tasks" tabindex="-1"><h3>Tasks</h3><div class="dots"></div><div id="t"></div></section><section class="blk"><h3>${CARDS.filter(c=>c.l===l).length} flashcards</h3><div class="bar fcl"><a class="btn go" href="#learn">Learn</a><a class="btn" href="#cards">Cards</a></div></section><div id="ppq"></div>${linked(l)}${nx?`<a class="tile pic nextl" style="--g:${COL[nx.g]}" href="#${nx.id}"><span class="ph"><img src="${IMGSRC(LEAD(nx))}" alt="" loading="lazy"></span><span class="cap"><small>Next</small><b>${esc(nx.t)}</b></span></a>`:''}</article></div>`;
 $('#jumpsel').onchange=e=>location.hash=e.target.value;$('#skip').onclick=e=>{e.preventDefault();$('#tasks').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});$('#tasks').focus({preventScroll:true})};
 $$('.zoom').forEach(b=>b.onclick=()=>zoom($('img',b)));$$('.fcl a').forEach(a=>a.onclick=()=>{S.fcg='L:'+l.id;save()});drawLinked(l);PAPERS.lesson($('#ppq'),l.id);
 const sd=$('.side'),cu=$('.side [aria-current]');if(cu)sd.scrollTop=cu.offsetTop-sd.clientHeight/2;
 let c=Math.max(0,l.k.findIndex(k=>!S.done[k.id]));
 const draw=()=>{$('.dots').innerHTML=l.k.map((k,j)=>`<button class="${S.done[k.id]?'done':''}" ${j===c?'aria-current="true"':''} aria-label="Task ${j+1}${S.done[k.id]?', done':''}">${j+1}</button>`).join('');$$('.dots button').forEach((b,j)=>b.onclick=()=>{c=j;draw()});task(l.k[c],$('#t'),c<l.k.length-1?()=>{c++;draw();$('#tasks').scrollIntoView({block:'start'})}:null)};draw();
}
// a photo comes forward out of the page and goes back to where it was
const zoom=img=>{const d=document.createElement('dialog');d.className='lb';const f=img.dataset.f,B=f&&BIGSRC(f)!==IMGSRC(f)&&BIG[f]||[img.naturalWidth,img.naturalHeight],w=Math.max(Math.min(B[0],860),B[0]*1.1/devicePixelRatio);d.innerHTML=`<img src="${f?BIGSRC(f):img.src}" style="aspect-ratio:${B[0]}/${B[1]};width:min(94vw,${Math.round(w)}px,${(84*B[0]/B[1]).toFixed(1)}vh);background:url('${img.src}') center/100% 100%" alt="${esc(img.alt)}"><p>${esc(img.alt)}</p><button aria-label="Close">×</button>`;document.body.append(d);d.showModal();const big=$('img',d),A=()=>{const a=img.getBoundingClientRect(),b=big.getBoundingClientRect();return `translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width})`};
 if(!calm)big.animate([{transform:A(),opacity:.4},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(0,0,0,1)'});
 let shut=0;const close=()=>{if(shut++)return;if(calm)return d.close();d.classList.add('out');big.animate([{transform:'none'},{transform:A(),opacity:.3}],{duration:180,easing:'cubic-bezier(.6,0,1,1)',fill:'forwards'}).onfinish=()=>d.close()};
 d.onclick=close;d.oncancel=e=>{e.preventDefault();close()};d.onclose=()=>{d.remove();img.closest('button').focus({preventScroll:true})}};
const PIV=(a,on)=>`<nav class="piv" aria-label="Section">${a.map(([h,t])=>`<a href="#${h}"${h===on?' aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
const PR=[['practice','Mixed'],['models','Processes'],['make','Make'],['pictures','Pictures']],EX=[['exam','Questions'],['mock','Mock paper'],['past','Past papers'],['words','Command words']];
function practice(){
 let q=[],i=0;const pool=()=>ALL.filter(k=>k.y!=='w'&&inTopic(k.l,S.pt));
 main.innerHTML=`<h2>Practice</h2>${PIV(PR,'practice')}<label class="one">${topicSel('pt',S.pt)}</label><div id="px"></div>`;
 const start=()=>{q=pool().map(k=>[Math.random()**(1/(1+(S.miss[k.id]||0)*3+(S.done[k.id]?0:.6))),k]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(x=>x[1]);i=0;S.run={g:S.pt||'',q:q.map(k=>k.id),a:{}};step()};
 const step=()=>{S.run.i=i;save();const h=$('#px');if(i>=q.length){h.innerHTML='<section class="tasks"><h3>Set done</h3><div class="task"><button class="go">Ten more</button></div></section>';$('button',h).onclick=start;return}
  h.innerHTML=`<section class="tasks in"><h3>${i+1} of ${q.length} <a class="tag" href="#${q[i].l.id}">${esc(q[i].l.t)}</a></h3><i class="pb" style="width:${i*10}%"></i><div id="t"></div></section>`;task(q[i],$('#t'),()=>{i++;step()},()=>S.run.a)};$('#pt').onchange=e=>{S.pt=e.target.value;save();start()};
 const R=S.run,B=tasksBy();if(R&&R.g===(S.pt||'')&&R.i<R.q.length&&R.q.every(x=>B.has(x))){q=R.q.map(x=>B.get(x));i=R.i;step()}else start();
}
// ---------- name the picture
const PQ={'Joining metal':{mig:'MIG welding',tig:'TIG welding',spot:'Spot welding',brazing:'Brazing',oxy:'Oxy-fuel welding',rivet:'Pop riveting'},'Shaping metal':{sandcast:'Sand casting',diecast:'Die casting',spinning:'Spinning',deepdraw:'Deep drawing',pressbrake:'Bending on a press brake',blacksmith:'Forging'},Cutting:{laser:'Laser cutting',plasma:'Plasma cutting',milling:'Milling',turning:'Turning on a lathe',cncrouter:'CNC routing'},'Forming wood':{steambend:'Steam bending',lamination:'Laminating',woodturning:'Wood turning',comb:'Comb joint',dovetail:'Dovetail joint'},'Forming polymers':{vacuum:'Vacuum forming',blow:'Blow moulding',injection:'Injection moulding',rotational:'Rotational moulding',extrusion:'Extrusion',compression:'Compression moulding'},Finishes:{galv:'Galvanising',powder:'Powder coating',electroplate:'Electroplating',anodise:'Anodising',offset:'Offset lithography',screenprint:'Screen printing',embossp:'Embossing'},Materials:{glulam:'Glulam',plywood:'Plywood',mdf:'MDF',corrugated:'Corrugated card',rebar:'Reinforced concrete',carbonf:'CFRP',kevlar:'Kevlar',polymorph:'Polymorph',pmc:'Precious metal clay',xps:'Styrofoam'},'Smart materials':{elwire:'Electroluminescent wire',nitinol:'Shape memory alloy',thermo:'Thermochromic material',phos:'Phosphorescent pigment'},'Design tools':{fea:'FEA',cfd:'CFD',fdm:'FDM 3D printing',sla:'Stereolithography',agv:'Automated guided vehicle',jig:'A jig'},'Design movements':{morris:'Arts and Crafts',nouveau:'Art Nouveau',chrysler:'Art Deco',bauhaus:'Bauhaus',memphis:'Memphis',utility:'Utility furniture'},'Famous designs':{juicy:'Juicy Salif, Philippe Starck',dc01:'DC01, James Dyson',roadsign:'Road sign, Margaret Calvert',sk4:'SK4, Dieter Rams',eames:'Lounge chair, Charles and Ray Eames',brandt:'Teapot, Marianne Brandt',wassily:'Wassily chair, Marcel Breuer',mackin:'Chair, Charles Rennie Mackintosh',wagen:'Table lamp, Wilhelm Wagenfeld',guggen:'Guggenheim Museum, Frank Lloyd Wright'},'Measuring tools':{micro:'Micrometer',caliper:'Vernier callipers',gauge:'Marking gauge',square:'Try square',dti:'Dial test indicator',cmm:'Coordinate measuring machine probe',gonogo:'Go/no-go gauge'},Symbols:{mobius:'Mobius loop',weee:'WEEE, keep out of general waste',ce:'CE and UKCA marking',cc41:'CC41 Utility mark',kite:'Kitemark',ric:'Resin identification code'},'Test methods':{tunnel:'Wind tunnel',anechoic:'Anechoic chamber',crash:'Crash test',ndt:'Ultrasonic testing'},Testing:{hardness:'Vickers hardness test',tensile:'Tensile test',snapfit:'Snap fit',crystal:'Metal grain structure'}};
function pictures(){
 const all=Object.entries(PQ).flatMap(([g,o])=>Object.entries(o).map(([f,a])=>({f,a,g})));S.pq??={};let q,i,ok;
 main.innerHTML=`<h2>Practice</h2>${PIV(PR,'pictures')}<div id="px"></div>`;const h=$('#px');
 const start=()=>{q=all.map(x=>[Math.random()**(1/(1+(S.pq[x.f]||0))),x]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(x=>x[1]);i=ok=0;step()},put=()=>{S.prun={q:q.map(x=>x.f),i,ok};save()};
 const step=()=>{put();if(i>=q.length){h.innerHTML=`<section class="tasks in"><h3>${ok} of 10</h3><div class="task"><button class="go">Ten more</button></div></section>`;$('button',h).onclick=start;return}
  const c=q[i],same=shuffle(Object.values(PQ[c.g]).filter(x=>x!==c.a)),rest=shuffle(all.filter(x=>x.g!==c.g).map(x=>x.a)),o=shuffle([c.a,...[...same,...rest].slice(0,3)]);
  h.innerHTML=`<section class="tasks in pq"><img ${sharp(c.f,'(max-width:760px) 100vw, 1000px')} alt="Picture to identify"><div><h3>${i+1} of 10</h3><i class="pb" style="width:${i*10}%"></i><div class="opts">${o.map(x=>`<button>${esc(full(x))}</button>`).join('')}</div><div class="bar"></div></div></section>`;
  let first=1;$$('.opts button',h).forEach(b=>b.onclick=()=>{const r=b.textContent===full(c.a);b.classList.add(r?'right':'wrong');b.disabled=true;if(first){first=0;if(r)ok++;S.pq[c.f]=r?0:(S.pq[c.f]||0)+2;save()}if(r){$$('.opts button',h).forEach(x=>x.disabled=true);$('.bar',h).innerHTML='<button class="go">Next</button>';$('.bar button',h).onclick=()=>{i++;step()};$('.bar button',h).focus()}})};
 const R=S.prun;if(R&&R.i<R.q.length&&R.q.every(f=>all.some(x=>x.f===f))){q=R.q.map(f=>all.find(x=>x.f===f));i=R.i;ok=R.ok;step()}else start();
}
// ---------- flashcards
const FC=[['cards','Cards'],['learn','Learn']];
const cardTopic=v=>/^P\d$/.test(v)||GROUPS.includes(v)||L.some(l=>'L:'+l.id===v)?v:'All topics';
const inCards=(l,v)=>v.startsWith('L:')?l.id===v.slice(2):inTopic(l,v);
const cardSel=v=>`<label class="one"><select id="fg" aria-label="Topic"><option>All topics</option>${[1,2].map(n=>`<option value="P${n}"${v==='P'+n?' selected':''}>All of Paper ${n}</option>${GP(n).map(g=>`<optgroup label="Paper ${n}: ${g}"><option value="${g}"${g===v?' selected':''}>All of ${g}</option>${L.filter(l=>l.g===g).map(l=>`<option value="L:${l.id}"${'L:'+l.id===v?' selected':''}>${esc(l.t)}</option>`).join('')}</optgroup>`).join('')}`).join('')}</select></label>`;
let keys=null;addEventListener('keydown',e=>{if(!keys||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('select,textarea,input[type=search],a,dialog'))return;keys(e)});
function cards(){
 let g=cardTopic(S.fcg),q=[],n=0,total=0,busy=0;
 main.innerHTML=`<h2>Flashcards</h2>${PIV(FC,'cards')}<div class="fcol">${cardSel(g)}<div id="fx"></div></div>`;
 $('#fg').onchange=e=>{g=S.fcg=e.target.value;save();start()};
 const pool=()=>CARDS.filter(c=>inCards(c.l,g));
 const start=()=>{const p=pool();q=[...shuffle(p.filter(c=>S.fc[c.id]&&due(c))),...shuffle(p.filter(c=>!S.fc[c.id]))].slice(0,20);total=q.length;show()};
 const show=()=>{busy=0;const p=pool(),c=q[0],known=p.filter(c=>S.fc[c.id]?.[0]>0).length,h=$('#fx');keys=null;
  if(!c){h.innerHTML=`<section class="tasks in"><h3>Done for now</h3><div class="task"><p>You know ${known} of ${p.length} cards here.${known===p.length?' Cards come back when they’re due.':''}</p><div class="bar">${known<p.length||p.some(due)?'<button class="go" id="more">More cards</button>':''}<a class="btn" href="#learn">Learn</a></div></div></section>`;const m=$('#more');if(m)m.onclick=start;return}
  h.innerHTML=`<div class="stage"><div class="fchd"><a href="#${c.l.id}">${esc(c.l.t)}</a><span>${q.length} left</span></div><i class="pb" style="width:${(total-q.length)/total*100}%"></i><div class="deck${q.length>1?' more':''}"><div class="mover"><div class="card3" id="cd" tabindex="0" role="button" aria-label="Turn the card over"><div class="face"><b>${md(front(c))}</b></div><div class="face back" aria-hidden="true"><small>${md(full(c.q,'',said(c)))}</small><div class="ans">${answer(c)}</div></div></div></div></div><div class="fcb"><button class="go" id="turn">Turn over</button></div><p class="sub mid">You know ${known} of ${p.length}</p></div>`;
  let back=0;const cd=$('#cd');
  const turn=()=>{if(busy)return;back=1-back;cd.classList.toggle('over',!!back);$('.back',cd).setAttribute('aria-hidden',!back);$('.face',cd).setAttribute('aria-hidden',!!back);if(back&&!$('#good')){$('.fcb',h).innerHTML='<button id="bad">Again</button><button class="go" id="good">Knew it</button>';$('#bad').onclick=()=>mark(0);$('#good').onclick=()=>mark(1)}};
  const mark=k=>{if(busy)return;busy=1;const o=S.fc[c.id]?.[0]??0,x=k?Math.min(4,o+1):0;S.fc[c.id]=[x,k?Date.now()+GAP[x]*DAY-36e5:Date.now()];save();q.shift();if(!k)q.splice(Math.min(4,q.length),0,c);
   if(calm)return show();const s=k?1:-1;$('.mover',h).animate([{transform:'none',opacity:1},{transform:`translateX(${s*70}%) rotate(${s*5}deg)`,opacity:0}],{duration:200,easing:'cubic-bezier(.5,0,1,.7)',fill:'forwards'}).onfinish=()=>{if(cd.isConnected)show()}};
  cd.onclick=turn;$('#turn').onclick=turn;
  keys=e=>{if(e.key===' '||e.key==='Enter'){if(e.target.closest('button'))return;e.preventDefault();turn()}else if(back&&(e.key==='1'||e.key==='ArrowLeft'))mark(0);else if(back&&(e.key==='2'||e.key==='ArrowRight'))mark(1)}};
 start();
}
// ---------- learn: choose the answer, then recall it. Two right in a row, in different rounds, and a card is learnt
const bare=s=>norm(s).replace(/[®“”"]/g,'').replace(/ (joint|joints|welding|cutting|production|prototype|drawing|testing|test|snap fit|label|method|research|data|recycling|agent|polymer|polymers|adhesive|printing|energy|mark|group|metal|inspection)$/,'').trim();
const names=c=>[...new Set([c.name,c.f,...c.alt.split('/').filter(Boolean),c.alt].flatMap(s=>{const m=s.match(/^(.*?) ?\((.*?)\)$/);return m?[s.replace(/[()]/g,''),m[1],...(/\d|:|made/.test(m[2])?[]:m[2].split(/, | or /))]:[s]}).filter(Boolean).flatMap(s=>[norm(s),bare(s)]))].filter(Boolean);
const longs=c=>[c.name,c.name.replace(FULLRE,(m,k)=>FULL[k]),...[...c.name.matchAll(FULLRE)].map(m=>FULL[m[1]])].flatMap(s=>[norm(s),bare(s)]);
const flat=v=>v.replace(/[()]/g,''),same=(v,c)=>(v=flat(v),[...names(c),...longs(c)].some(n=>n===norm(v)||n===bare(v))),close=(v,c)=>(v=flat(v),[...names(c),...longs(c)].some(n=>near(norm(v),n)<9||near(bare(v),n)<9));
const hide=(t,c)=>names(c).filter(n=>n.length>3).sort((a,b)=>b.length-a.length).reduce((t,n)=>t.replace(new RegExp('(?<![\\w-])'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'[ -]')+'s?(?![\\w-])','gi'),'…'),t);
const clue=c=>c.b.map(([h,t])=>`<p>${h?`<small>${esc(h)}</small>`:''}${md(full(hide(t,c),c.name))}</p>`).join('');
const sib=(c,ok)=>{const r=CARDS.filter(x=>x!==c&&x.key===c.key&&ok(x)),m=r.length>=2?[]:CARDS.filter(x=>x!==c&&x.key!==c.key&&x.l===c.l&&ok(x)),z=r.length+m.length>=2?[]:CARDS.filter(x=>x.l!==c.l&&x.l.g===c.l.g&&ok(x));return [...shuffle(r),...shuffle(m),...shuffle(z)]};
const pick4=(c,ok,txt)=>{const o=[c],seen=new Set([txt(c)]);for(const x of sib(c,ok)){if(o.length===4)break;if(!seen.has(txt(x))){seen.add(txt(x));o.push(x)}}return shuffle(o)};
function learn(){
 S.ln??={};S.lo??={type:1};if(S.fcg==null)S.fcg='L:'+(S.last||'metals');
 let g=cardTopic(S.fcg),round=0,q=[],size=0,right=0,missed=new Set(),moved=[];
 main.innerHTML=`<h2>Flashcards</h2>${PIV(FC,'learn')}<div class="fcol"><div class="lset">${cardSel(g)}<label class="tog"><input type="checkbox" id="ty"${S.lo.type?' checked':''}><span>Typed answers</span></label></div><div id="fx"></div></div>`;
 const h=$('#fx'),lv=c=>S.ln[c.id]||0,pool=()=>CARDS.filter(c=>inCards(c.l,g));
 $('#fg').onchange=e=>{g=S.fcg=e.target.value;save();round=0;start()};$('#ty').onchange=e=>{S.lo.type=+e.target.checked;save()};
 const meter=()=>{const p=pool(),a=p.filter(c=>lv(c)===2).length,b=p.filter(c=>lv(c)===1).length;return `<div class="lm" role="img" aria-label="${a} learnt, ${b} still learning, ${p.length-a-b} new"><i style="flex:${a}"></i><i style="flex:${b}"></i><i style="flex:${p.length-a-b}"></i></div><p class="lk"><span><b>${a}</b> learnt</span><span><b>${b}</b> still learning</span><span><b>${p.length-a-b}</b> new</span></p>`};
 const start=()=>{const p=pool(),mid=shuffle(p.filter(c=>lv(c)===1)),fresh=shuffle(p.filter(c=>lv(c)===0));keys=null;
  if(!mid.length&&!fresh.length){h.innerHTML=`${meter()}<section class="tasks in"><h3>All ${p.length} learnt</h3><div class="task"><div class="bar"><button class="go" id="again">Start again</button><a class="btn" href="#cards">Cards</a></div></div></section>`;$('#again').onclick=()=>{p.forEach(c=>delete S.ln[c.id]);save();round=0;start()};return}
  const m=mid.slice(0,Math.max(4,7-fresh.length));q=shuffle([...m,...fresh.slice(0,7-m.length)]);size=q.length;right=0;missed=new Set();moved=[...q];round++;ask()};
 const done=()=>{keys=null;h.innerHTML=`${meter()}<section class="tasks in"><h3>Round ${round} done</h3><div class="task"><ul class="lres">${moved.map(c=>`<li class="${lv(c)===2?'l2':'l1'}"><small>${lv(c)===2?'Learnt':'Still learning'}</small><b>${md(full(c.q,'',said(c)))}</b><div>${answer(c)}</div></li>`).join('')}</ul><div class="bar"><button class="go" id="nx">Next round</button></div></div></section>`;const go=$('#nx');go.onclick=start;keys=e=>{if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();start()}};scrollTo(0,0)};
 const ask=()=>{const c=q[0];if(!c)return done();
  const lvl=lv(c),rev=!!c.back,typed=lvl===1&&rev&&c.type&&S.lo.type&&Math.min(...names(c).map(n=>n.split(' ').length))<=3,recall=lvl===1&&!typed&&!rev;
  const opts=typed||recall?[]:rev?pick4(c,x=>!!x.back,x=>x.name):pick4(c,x=>x.key!==x.l.id||!x.back,x=>x.b.map(b=>b[1]).join());
  const wait=rev&&gives(c.name,said(c)),reveal=()=>{if(!rev)$('.lq h3 span',h).innerHTML=md(full(c.q,'',said(c)));else if(wait)$$('.opts button span',h).forEach((s,i)=>s.textContent=full(opts[i].name))};
  h.innerHTML=`${meter()}<section class="tasks lq"><h3><span>${rev?md(c.back):md(front(c))}</span><small>${right} of ${size}</small></h3><i class="pb" style="width:${right/size*100}%"></i><div class="task">${rev?`<div class="clue">${clue(c)}</div>`:''}<div class="body">${typed?'<label class="one"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="Your answer"></label>':recall?'':`<div class="opts${rev?' two4':''}">${opts.map((o,i)=>`<button data-i="${i}"><i>${i+1}</i><span>${rev?esc(wait?o.name:full(o.name)):answer(o)}</span></button>`).join('')}</div>`}</div><div class="msg" aria-live="polite"></div><div class="bar"></div></div></section>`;
  const msg=$('.msg',h),bar=$('.bar',h),btn=(t,f,k='')=>{const b=document.createElement('button');b.textContent=t;b.className=k;b.onclick=f;bar.append(b);return b};let over=0;
  const settle=ok=>{q.shift();if(ok){right++;S.ln[c.id]=missed.has(c)?1:Math.min(2,lvl+1)}else{missed.add(c);S.ln[c.id]=0;q.splice(Math.min(3,q.length),0,c)}save()};
  const finish=(ok,html,redo)=>{if(over)return;over=1;const before=S.ln[c.id]||0;settle(ok);reveal();msg.innerHTML=html;bar.innerHTML='';const n=btn('Next',ask,'go');if(redo)btn('I was right',()=>{const i=q.indexOf(c);if(i>=0)q.splice(i,1);missed.delete(c);right++;S.ln[c.id]=Math.min(2,before+1);save();ask()});n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});keys=e=>{if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();ask()}}};
  if(typed){const inp=$('#ans');const go=()=>{const v=inp.value.trim();if(!v||over)return;const other=CARDS.some(x=>x!==c&&x.l===c.l&&x.back&&same(v,x)),ok=same(v,c)||!other&&close(v,c);inp.disabled=true;inp.classList.add(ok?'right':'wrong');finish(ok,ok?`<p class="good">${esc(full(c.name))}</p>`:`<p class="bad">The answer is ${esc(full(c.name))}</p>`,!ok)};
   inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};btn('Check',go,'go');btn('Don’t know',()=>{inp.disabled=true;finish(0,`<p class="bad">The answer is ${esc(full(c.name))}</p>`)});keys=null;inp.focus({preventScroll:true})}
  else if(recall){const show=()=>{if(over||$('#kn'))return;reveal();msg.innerHTML=`<div class="full">${answer(c)}</div>`;bar.innerHTML='';btn('Didn’t know',()=>{over=1;settle(0);ask()});btn('Knew it',()=>{over=1;settle(1);ask()},'go').id='kn'};btn('Show answer',show,'go');
   keys=e=>{const k=$('#kn');if((e.key==='Enter'||e.key===' ')&&!e.target.closest('button')){e.preventDefault();show()}else if(k&&e.key==='1')k.previousElementSibling.click();else if(k&&e.key==='2')k.click()}}
  else{const B=$$('.opts button',h),choose=i=>{if(over||!B[i])return;const ok=opts[i]===c;B.forEach((b,j)=>{b.disabled=true;if(opts[j]===c)b.classList.add('right')});if(!ok)B[i].classList.add('wrong');finish(ok,ok?'<p class="good">Correct</p>':`<p class="bad">${rev?`That was ${esc(full(c.name))}`:'Not quite. The right answer is in green'}</p>`)};
   B.forEach((b,i)=>b.onclick=()=>choose(i));btn('Don’t know',()=>{if(over)return;B.forEach((b,j)=>{b.disabled=true;if(opts[j]===c)b.classList.add('right')});finish(0,'<p class="bad">The right answer is in green</p>')});keys=e=>{if(/^[1-4]$/.test(e.key))choose(+e.key-1)}}
 };
 start();
}
// ---------- exam questions, mock paper, command words
function exam(){
 const pool=ALL.filter(k=>k.y==='w');let g=S.eg||'All topics',w=S.cw||back?.h==='exam'&&exW||'All commands',cur;S.cw='';
 main.innerHTML=`<h2>Exam</h2>${PIV(EX,'exam')}<div class="two"><label class="one"><span class="sub">Topic</span>${topicSel('eg',g)}</label><label class="one"><span class="sub">Command word</span><select id="ew"><option>All commands</option>${Object.keys(CMD).filter(c=>pool.some(k=>cmds(k.q).includes(c))).map(x=>`<option${x===w?' selected':''}>${x}</option>`).join('')}</select></label></div><div id="ex"></div>`;
 const next=()=>{const a=pool.filter(k=>inTopic(k.l,g)&&(w==='All commands'||cmds(k.q).includes(w)));if(!a.length)return $('#ex').innerHTML='<section class="tasks"><h3>No questions for that mix</h3></section>';const p=a.length>1?a.filter(k=>k!==cur):a,n=p.filter(k=>!S.done[k.id]);cur=shuffle(n.length?n:p)[0];paint()};
 const paint=()=>{S.ex=cur.id;save();$('#ex').innerHTML=`<section class="tasks in"><h3>${mins(cur.m,cur.l.n)} <a class="tag" href="#${cur.l.id}">${esc(cur.l.t)}</a></h3><div id="t"></div></section>`;exW=w;task(cur,$('#t'),next)};
 $('#eg').onchange=e=>{g=S.eg=e.target.value;save();next()};$('#ew').onchange=e=>{w=e.target.value;next()};cur=(w==='All commands'||back?.h==='exam')&&pool.find(k=>k.id===S.ex&&inTopic(k.l,g))||undefined;cur?paint():next();
}
function words(){const pool=ALL.filter(k=>k.y==='w');
 main.innerHTML=`<h2>Exam</h2>${PIV(EX,'words')}<div class="cw">${Object.entries(CMD).map(([c,[m,d,ao]])=>{const n=pool.filter(k=>cmds(k.q).includes(c)).length;return `<section><small>${ao}</small><h3>${c}</h3><p>${m}.</p><p class="do">${d}</p>${n?`<button data-c="${c}">${n} question${n>1?'s':''}</button>`:''}</section>`}).join('')}</div><p class="from">Meanings: <a href="https://www.aqa.org.uk/resources/design-and-technology/teach/command-words" target="_blank" rel="noopener">AQA</a></p>`;
 $$('.cw button').forEach(b=>b.onclick=()=>{S.cw=b.dataset.c;location.hash='exam'})}
let mockT=0;
function mock(){
 const mk=k=>k.y==='w'?k.m:Math.min(4,Math.max(2,k.d.length));
 main.innerHTML=`<h2>Exam</h2>${PIV(EX,'mock')}<div id="mk"></div>`;const h=$('#mk');
 const menu=()=>{mockAt=null;const U=S.paper;h.innerHTML=`${U?`<section class="blk"><h3>Paper ${U.n} in progress</h3><div class="bar"><button class="go" id="mgo">Carry on</button></div></section>`:''}${[1,2].map(n=>`<h3 class="mh">Paper ${n}</h3><div class="tiles mt3">${[20,40,n===2?80:120].map((m,i)=>`<button class="tile" style="--g:${['#008272','#0078d7','#d83b01'][i]}" data-m="${m}" data-n="${n}"><span class="cap"><span class="fig">${m}</span><b>marks</b><small>${m===120?'2 h 30 min':m===80?'1 h 30 min':m*(n===2?1.125:1.25)+' min'}</small></span></button>`).join('')}</div>`).join('')}${S.mocks.length?`<h3 class="mh">Past papers</h3><div class="scroll"><table><thead><tr><th>Date</th><th>Paper</th><th>Score</th><th>AO4 know and apply</th><th>AO3 analyse and evaluate</th><th>Answers</th></tr></thead><tbody>${S.mocks.map((x,j)=>[x,j]).slice(-10).reverse().map(([x,j])=>`<tr><td>${esc(x.d)}</td><td>${x.n||1}</td><td>${x.s} of ${x.m} (${Math.round(x.s/x.m*100)}%)</td><td>${x.a4.join(' of ')}</td><td>${x.a3.join(' of ')}</td><td>${x.p?`<button data-j="${j}">Open</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:''}`;
  $$('.mt3 button',h).forEach(b=>b.onclick=()=>run(+b.dataset.m,+b.dataset.n));$$('[data-j]',h).forEach(b=>b.onclick=()=>open(S.mocks[+b.dataset.j],1));if(U)$('#mgo').onclick=()=>open(U)};
 const run=(T,N)=>{const W=ALL.filter(k=>k.y==='w'&&k.l.n===N),C=ALL.filter(k=>k.y==='c'&&k.l.n===N),SP=N===2?67.5e3:75e3;let best=null;for(let t=0;t<400;t++){const p=[],calcs=T===20?1:T===40?2:4;let s=0;for(const k of shuffle(C).slice(0,calcs)){if(s+mk(k)<=T){p.push(k);s+=mk(k)}}for(const k of shuffle(W)){if(s+k.m<=T&&p.filter(x=>x.l===k.l).length<2){p.push(k);s+=k.m}}if(!best||s>best.s)best={p,s};if(s===T)break}
  S.paper={n:N,p:shuffle(best.p).sort((a,b)=>mk(a)-mk(b)>5?1:0).map(k=>k.id),left:best.s*SP,a:{},t:{}};save();open(S.paper)};
 // draws a paper from its saved state: a new one, one in progress, or a finished one to read again
 const open=(M,old)=>{mockAt=old?S.mocks.indexOf(M):-1;const B=tasksBy(),P=M.p.map(x=>B.get(x)).filter(Boolean),N=M.n,tot=old?M.m:P.reduce((s,k)=>s+mk(k),0),end=Date.now()+M.left;
  h.innerHTML=`<div class="clockbar"><b id="mt">${mins(tot,N)}</b><span>${tot} marks</span><button class="go" id="fin">Finish</button></div>${P.map((k,i)=>`<section class="tasks" data-i="${i}"><div class="task"><small class="qn">0${i+1}`.replace(/>0(\d\d)$/,'>$1')+`</small>${k.y==='w'?figure(k):''}<p class="q">${qtext(k.q)} <span class="mk">[${mk(k)} marks]</span></p>${k.y==='w'?`<textarea aria-label="Answer ${i+1}"></textarea>`:`<label class="one"><input inputmode="decimal" autocomplete="off" aria-label="Answer ${i+1} in ${esc(k.u)}" placeholder="Answer in ${esc(k.u)}"></label><textarea class="sm" aria-label="Working ${i+1}" placeholder="Working"></textarea>`}<div class="mark"></div></div></section>`).join('')}<button class="go" id="fin2">Finish</button>`;
  $$('section',h).forEach((x,i)=>$$('textarea,input',x).forEach((t,j)=>{t.value=M.a[P[i].id]?.[j]||'';t.oninput=()=>{(M.a[P[i].id]??=[])[j]=t.value;save()}}));
  scrollTo(0,0);clearInterval(mockT);mockT=setInterval(()=>{const t=$('#mt');if(!t)return clearInterval(mockT);const s=Math.round((end-Date.now())/1000),a=Math.abs(s);if(s!==Math.round(M.left/1000)){M.left=end-Date.now();if(s%5===0)save()}t.textContent=`${s<0?'+':''}${a>=3600?Math.floor(a/3600)+':':''}${String(Math.floor(a%3600/60)).padStart(2,'0')}:${String(a%60).padStart(2,'0')}`;t.classList.toggle('low',s<120)},1000);
  const finish2=()=>{clearInterval(mockT);if(!old){M.fin=1;save()}const got=P.map(()=>0),is3=k=>k.y==='w'&&cmds(k.q).some(c=>CMD[c][2]==='AO3');$('#fin2').remove();
   const up=()=>{const s=old?M.s:got.reduce((a,b)=>a+b,0);$('#mt').textContent=`${s} of ${tot}`;$('#mt').classList.remove('low');return s};
   $$('section',h).forEach((x,i)=>{const k=P[i],m=mk(k),b=$('.mark',x);$$('textarea,input',x).forEach(t=>t.readOnly=true);
    if(k.y==='c'){const v=parseFloat(($('input',x).value||'').replace(/[£,\s]/g,'')),ok=Math.abs(v-k.a)<=k.tol+1e-9;if(ok)got[i]=m;b.innerHTML=`<p class="${ok?'good':'bad'}">${ok?`${m} of ${m}`:`The answer is ${k.a.toLocaleString('en-GB')} ${esc(k.u)}`}</p>${ok?'':`<label>Method marks <select>${Array.from({length:m},(_,j)=>`<option>${j}</option>`).join('')}</select></label>`}<div class="work"></div>`;showMath($('.work',b),k.d);if(!ok){const z=$('select',b);got[i]=z.value=+(M.t[k.id]||0);z.disabled=!!old;z.onchange=e=>{got[i]=M.t[k.id]=+e.target.value;save();up()}}}
    else if(banded(k)&&!(old&&(!M.b||M.t?.[k.id]&&M.b[k.id]==null))){b.innerHTML=`${chips(k)}${wordList([...early(k),...later(k)])}<p><strong>Which band fits your whole answer best?</strong></p><div class="bh"></div><p class="score"></p>${guide(k)}<details class="model"><summary>Model answer</summary><p>${md(k.e)}</p></details>`;M.b??={};
     const u=v=>{got[i]=v||0;$('.score',b).innerHTML=v==null?'Not marked yet':`<strong>${v} of ${m}</strong>`;up()},g=M.b[k.id]??null;bandPick($('.bh',b),k,g,v=>{M.b[k.id]=v;save();u(v)},old);u(g)}
    else{b.innerHTML=`${chips(k)}${wordList([...early(k),...later(k)])}<ul class="pts">${k.d.map((p,j)=>`<li><label><input type="checkbox" id="m${i}_${j}"${(M.t[k.id]||[]).includes(j)?' checked':''}${old?' disabled':''}><span>${md(p)}</span></label></li>`).join('')}</ul><p class="score"></p><details class="model"><summary>Model answer</summary><p>${md(k.e)}</p></details>`;const u=()=>{got[i]=Math.min(m,$$('.pts input',b).filter(z=>z.checked).length);$('.score',b).innerHTML=`<strong>${got[i]} of ${m}</strong>`;up()};$$('.pts input',b).forEach(z=>z.onchange=()=>{M.t[k.id]=$$('.pts input',b).flatMap((x,j)=>x.checked?[j]:[]);save();u()});u()}if(k.y==='w')refer($('.q',x),$('.wd',b),...$$('.pts,details',b))});up();
   const f=$('#fin');if(old){f.textContent='Back';f.onclick=()=>{menu();scrollTo(0,0)};return scrollTo(0,0)}f.textContent='Save score';f.onclick=()=>{const s=up(),A=w=>[P.reduce((a,k,i)=>a+(is3(k)===w?got[i]:0),0),P.reduce((a,k)=>a+(is3(k)===w?mk(k):0),0)];S.mocks.push({d:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short'}),n:N,s,m:tot,a3:A(true),a4:A(false),p:M.p,a:M.a,t:M.t,b:M.b||{}});delete S.paper;S.mocks=S.mocks.slice(-30);P.forEach((k,i)=>{if(got[i]>=mk(k)/2)S.done[k.id]=1;else S.miss[k.id]=(S.miss[k.id]||0)+1});save();prog();menu();scrollTo(0,0)};scrollTo(0,0)};
  $('#fin').onclick=$('#fin2').onclick=finish2;if(old||M.fin)finish2()};
 const M=back?.h==='mock'&&back.at!=null?back.at<0?S.paper:S.mocks[back.at]:null;M?open(M,back.at>=0?1:undefined):menu();
}
function credits(){const W=new Map(L.flatMap(l=>l.b.flatMap(b=>(b.w||[]).map(w=>[w[1],w[0]]))));
 main.innerHTML=`<h2>Sources</h2><section class="blk"><h3>Web pages</h3><ul>${[...W].map(([u,t])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></section><section class="blk"><h3>Photos from Wikimedia Commons, resized, cropped or turned</h3><ul class="ph3">${PHOTOS.map(p=>`<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p[1])}" target="_blank" rel="noopener">${esc(p[1].replace(/_/g,' '))}</a>${p[2]?' by '+esc(p[2]):''}, ${p[4]?`<a href="${esc(p[4])}" target="_blank" rel="noopener">${esc(p[3])}</a>`:esc(p[3]||'see file page')}</li>`).join('')}</ul></section>`}
// ---------- map: every lesson is a dot, joined to the lessons it shares ideas or key words with
const GCOL={Materials:'#4aa3ff',Processes:'#2dd4bf',Finishes:'#f472d0',Industry:'#ff8a4c',Designing:'#a98bff','Design history':'#ff6b81','Technology and society':'#67d3ff','Design process':'#b8e04a','Making and quality':'#ffc83d',Environment:'#5fd068',Standards:'#d3b58c'};
const NET=(()=>{let n;return ()=>{if(n)return n;
 const txt=o=>typeof o==='string'?o:Array.isArray(o)?o.map(txt).join(' \n '):o&&o.T?txt(o.T):'',T=L.map(l=>l.b.map(b=>b.t+' \n '+txt(b.h)).join(' \n ').replace(/\*\*/g,''));
 const E=new Map(),W=[],at=id=>L.findIndex(l=>l.id===id),e=(a,b)=>{const k=a<b?a+'-'+b:b+'-'+a;if(!E.has(k))E.set(k,{a:Math.min(a,b),b:Math.max(a,b),why:'',w:[]});return E.get(k)};
 LINKS.forEach(([a,b,why])=>e(at(a),at(b)).why=why);
 Object.entries(KW).forEach(([h,ws])=>{const i=at(h);ws.forEach(w=>{const re=new RegExp('(?<![\\w-])(?:'+w.split('|').map(s=>s.replace(/[.*+?^$()[\]\\/]/g,'\\$&')).join('|')+')s?(?![\\w-])',/^[A-Z0-9]{2,6}(\||$)/.test(w)?'':'i'),name=w.split('|')[0],on=[];T.forEach((t,j)=>{if(j!==i&&re.test(t)){on.push(j);e(i,j).w.push(name)}});if(on.length)W.push({name,on:[i,...on]})})});
 const R=[...E.values()].filter(x=>x.why||x.w.length>1||Math.min(...[x.a,x.b].map(i=>[...E.values()].filter(y=>y.a===i||y.b===i).length))<5);
 const N=L.map((l,i)=>({l,i,t:l.t,c:GCOL[l.g],n:l.n,near:[]}));R.forEach(x=>{N[x.a].near.push(x);N[x.b].near.push(x)});return n={N,E:R,W}}})();
// forces: dots push apart, links pull together, everything drifts to the middle
const settle=(N,E,k,asp=1,len=70)=>{for(let i=0;i<N.length;i++){const a=N[i];for(let j=i+1;j<N.length;j++){const b=N[j];let x=b.x-a.x,y=b.y-a.y,d=x*x+y*y;if(d<1){x=Math.random()-.5;y=Math.random()-.5;d=1}if(d>250000)continue;const f=-k*1500/d;a.vx+=x*f/2;a.vy+=y*f/2;b.vx-=x*f/2;b.vy-=y*f/2}a.vx-=a.x*k*.03/asp;a.vy-=a.y*k*.03*asp}
 for(const e of E){const a=N[e.a],b=N[e.b],x=b.x-a.x,y=b.y-a.y,d=Math.hypot(x,y)||1,f=(d-len)/d*k*.5/Math.min(a.deg,b.deg)**.6;a.vx+=x*f;a.vy+=y*f;b.vx-=x*f;b.vy-=y*f}
 for(const a of N){a.vx*=.6;a.vy*=.6;if(!a.held){a.x+=a.vx;a.y+=a.vy}}};
const prep=(N,E)=>{N.forEach((a,i)=>{a.deg=0;if(a.x==null){const r=9*Math.sqrt(i+1)*2.4,t=i*2.4;a.x=Math.cos(t)*r;a.y=Math.sin(t)*r}a.vx=a.vy=0});E.forEach(e=>{N[e.a].deg++;N[e.b].deg++});N.forEach(a=>{a.deg=a.deg||1;a.r=a.word?3.2:4+Math.sqrt(a.deg)*1.7})};
function graph(cv,N,E,o={}){
 const G=cv.getContext('2d');let W=0,H=0,D=1,z=1,ox=0,oy=0,al=o.still?0:.09,hov=null,sel=o.sel??null,only=null,raf=0,moved=0,auto=1,asp=1;const adj=N.map(()=>new Set());E.forEach(e=>{adj[e.a].add(e.b);adj[e.b].add(e.a)});prep(N,E);
 const kick=()=>{if(!raf&&cv.isConnected)raf=requestAnimationFrame(frame)};
 const fitAll=()=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;N.forEach(n=>{a=Math.min(a,n.x);c=Math.max(c,n.x);b=Math.min(b,n.y);d=Math.max(d,n.y)});const p=o.pad??46;z=Math.min((W-p*2)/(c-a||1),(H-p*2)/(d-b||1),o.max||2);ox=W/2-(a+c)/2*z;oy=H/2-(b+d)/2*z};
 const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;D=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;if(auto)fitAll();kick()};
 const dim=i=>{const f=hov??sel;if(f!=null)return i!==f&&!adj[f].has(i);return only!=null&&N[i].g!==only};
 // soft light round each dot, drawn once per colour
 const lamp={},glow=c=>lamp[c]??=(()=>{const q=document.createElement('canvas');q.width=q.height=128;const g=q.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);g.fillStyle=c;g.fillRect(0,0,128,128);g.globalCompositeOperation='destination-in';for(let i=0;i<=12;i++){const t=i/12;r.addColorStop(t,`rgba(0,0,0,${(.55*(1-t)**1.9).toFixed(3)})`)}g.fillStyle=r;g.fillRect(0,0,128,128);return q})();
 // every brightness moves towards its target a little each frame, so nothing blinks
 let busy=0;N.forEach(n=>{n.on=n.on??1;n.gl=calm?1:0;n.lb=0});E.forEach(e=>e.al=.34);const ease=(v,t,k=.14)=>{if(calm||Math.abs(v-t)<.01)return t;busy=1;return v+(t-v)*k};
 const paint=()=>{busy=0;G.setTransform(D,0,0,D,0,0);G.clearRect(0,0,W,H);const f=hov??sel;
  for(const e of E){const a=N[e.a],b=N[e.b],hot=f===e.a||f===e.b,off=f!=null?!hot:only!=null&&(a.g!==only&&b.g!==only);G.globalAlpha=e.al=ease(e.al,off?.06:hot?.95:.34);G.strokeStyle=hot?N[f===e.a?e.b:e.a].c:'#cfd8e3';G.lineWidth=hot?1.8:1;G.beginPath();G.moveTo(a.x*z+ox,a.y*z+oy);G.lineTo(b.x*z+ox,b.y*z+oy);G.stroke()}
  const s=Math.max(.75,Math.min(1.7,Math.sqrt(z)*1.05));N.forEach((n,i)=>{n.on=ease(n.on,dim(i)?.16:1);n.gl=ease(n.gl,i===hov||i===sel?1.7:1,.07);const r=(n.r*4.2+22)*s*(o.bare?.5:1)*(.55+.45*n.gl);G.globalAlpha=Math.min(1,n.on*n.on*n.gl);G.drawImage(glow(n.c),n.x*z+ox-r,n.y*z+oy-r,r*2,r*2)});
  N.forEach((n,i)=>{const x=n.x*z+ox,y=n.y*z+oy;G.globalAlpha=n.on;G.fillStyle=n.c;G.beginPath();G.arc(x,y,n.r*s,0,7);G.fill();if(i===sel||i===hov){G.strokeStyle='#fff';G.lineWidth=2;G.stroke()}});
  if(o.bare)return;const seen=new Set();
  const dots0=N.map((n,i)=>n.word?null:[n.x*z+ox-n.r*s*.7,n.y*z+oy-n.r*s*.7,n.x*z+ox+n.r*s*.7,n.y*z+oy+n.r*s*.7,i]).filter(Boolean),used=[],fs=Math.max(12,Math.min(15,12*Math.sqrt(z)));G.textAlign='center';G.textBaseline='top';G.lineJoin='round';
  const order=N.map((n,i)=>i).sort((a,b)=>(b===f)-(a===f)||(f!=null?adj[f].has(b)-adj[f].has(a):0)||N[b].deg-N[a].deg);
  for(const i of order){const n=N[i],off=dim(i);if(off||n.word&&f==null&&z<1.15)continue;const x=n.x*z+ox,y=n.y*z+oy+n.r*s+3;if(x<-60||x>W+60||y<-20||y>H)continue;G.font=`${i===f?600:400} ${i===f?fs+2:fs}px "Segoe UI","Open Sans",sans-serif`;const w=G.measureText(n.t).width/2+3,xx=Math.max(w,Math.min(W-w,x)),bx=[xx-w,y-1,xx+w,y+fs+3];if(i!==f&&(f==null||!adj[f].has(i)?[...used,...dots0.filter(u=>u[4]!==i)]:used).some(u=>bx[0]<u[2]&&bx[2]>u[0]&&bx[1]<u[3]&&bx[3]>u[1]))continue;used.push(bx);seen.add(i);G.globalAlpha=n.lb=ease(n.lb,1,.18);G.strokeStyle='#0d0f12';G.lineWidth=4;G.strokeText(n.t,xx,y);G.fillStyle=n.word?'#d6d6d6':'#fff';G.fillText(n.t,xx,y)}
  N.forEach((n,i)=>{if(!seen.has(i))n.lb=0});G.globalAlpha=1};
 const frame=()=>{raf=0;if(!cv.isConnected)return;if(al>.02){settle(N,E,al,asp);al*=.96;if(auto&&!ptr.size)fitAll();raf=requestAnimationFrame(frame)}paint();if(busy)kick()};
 const hit=(x,y)=>{let b=null,bd=1e9;N.forEach((n,i)=>{const d=Math.hypot(n.x*z+ox-x,n.y*z+oy-y);if(d<Math.max(24,n.r*z+14)&&d<bd){bd=d;b=i}});return b};
 const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]},zoomAt=(x,y,f)=>{const k=Math.max(.25,Math.min(5,z*f));ox=x-(x-ox)*k/z;oy=y-(y-oy)*k/z;z=k;auto=0;kick()};
 const ptr=new Map();let grab=null,pinch=0;
 if(!o.bare){
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,pos(e));moved=0;if(ptr.size===1){grab=hit(...pos(e));if(grab!=null)N[grab].held=1}else{if(grab!=null){N[grab].held=0;grab=null}const[a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=9}};
 cv.onpointermove=e=>{const p=pos(e),q=ptr.get(e.pointerId);if(!q){if(e.pointerType==='mouse'){const h=hit(...p);if(h!==hov){hov=h;cv.style.cursor=h!=null?'pointer':'grab';kick()}}return}
  const dx=p[0]-q[0],dy=p[1]-q[1];moved+=Math.abs(dx)+Math.abs(dy);ptr.set(e.pointerId,p);if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,d/pinch);pinch=d;return}
  if(moved<5)return;auto=0;if(grab!=null){N[grab].x=(p[0]-ox)/z;N[grab].y=(p[1]-oy)/z;if(!calm)al=Math.max(al,.25)}else{ox+=dx;oy+=dy}kick()};
 const up=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);pinch=0;if(grab!=null)N[grab].held=0;if(e.type==='pointerup'&&moved<5)o.pick?.(grab);grab=null;if(e.pointerType!=='mouse')hov=null;kick()};cv.onpointerup=cv.onpointercancel=up;cv.onpointerleave=()=>{if(!ptr.size&&hov!=null){hov=null;kick()}};
 cv.addEventListener('wheel',e=>{if(o.local&&!e.ctrlKey)return;e.preventDefault();zoomAt(...pos(e),Math.exp(-e.deltaY*.0015))},{passive:false});
 }
 {const r=cv.getBoundingClientRect();if(r.height)asp=Math.max(.7,Math.min(1.5,r.width/r.height))}for(let i=0,k=1;i<(o.warm??220);i++,k*=.985)settle(N,E,k,asp);if(calm)al=0;
 const ro=new ResizeObserver(()=>cv.isConnected?size():ro.disconnect());ro.observe(cv);size();document.fonts?.ready.then(kick);
 return {select:i=>{sel=i;kick()},only:g=>{only=g;kick()},zoom:f=>zoomAt(W/2,H/2,f),fit:()=>{auto=1;fitAll();kick()},show:i=>{auto=0;z=Math.max(z,1.1);ox=W/2-N[i].x*z;oy=H/2-N[i].y*z;kick()}};
}
const pull=(keep,words)=>{const {N,E,W}=NET(),ix=new Map(),n=[];N.forEach((a,i)=>{if(keep(a)){ix.set(i,n.length);n.push({t:a.t,l:a.l,c:a.c,g:a.l.g,o:i,x:a.sx,y:a.sy})}});
 let e=E.filter(x=>ix.has(x.a)&&ix.has(x.b)).map(x=>({a:ix.get(x.a),b:ix.get(x.b)}));
 if(words){e=[];W.forEach(w=>{const on=w.on.filter(i=>ix.has(i));if(on.length<2)return;const i=n.length;n.push({t:w.name,word:1,c:'#9aa7b4',w});on.forEach(j=>e.push({a:i,b:ix.get(j)}))})}return [n,e]};
const links=i=>NET().N[i].near.map(e=>({i:e.a===i?e.b:e.a,why:e.why,w:e.w})).sort((a,b)=>!!b.why-!!a.why||b.w.length-a.w.length);
const because=x=>[x.why,x.w.length?(x.why?'Shared: ':'')+x.w.slice(0,5).join(', '):''].filter(Boolean).map(esc).join('<br>');
function map(id){
 let p=S.mp??0,words=!!S.mw,gr,N,E,sel=null,only=null;
 if(id)p=0;
 main.innerHTML=`<div class="maphd"><h2>Map</h2><div class="set" id="mp" role="group" aria-label="Paper">${['Both papers','Paper 1','Paper 2'].map((t,i)=>`<button data-p="${i}">${t}</button>`).join('')}<button id="mw">Key words</button></div></div><div class="mapw"><div class="mapc"><canvas id="mapcv" role="img" aria-label="Map of linked lessons. The same links are listed next to it"></canvas><div class="mapz"><button data-z="1.35" aria-label="Zoom in">+</button><button data-z="0.74" aria-label="Zoom out">−</button><button data-z="0" aria-label="Fit the whole map">Fit</button></div></div><aside class="mapp" id="mapp" tabindex="-1"></aside></div>`;
 const pan=$('#mapp');
 const side=()=>{const G=GROUPS.filter(g=>N.some(n=>n.g===g)),pickr=`<label><span class="sub">Lesson</span><select id="ml"><option value="">Choose a lesson</option>${G.map(g=>`<optgroup label="${g}">${N.map((n,i)=>n.g===g?`<option value="${i}"${i===sel?' selected':''}>${esc(n.t)}</option>`:'').join('')}</optgroup>`).join('')}</select></label>`;
  let h;if(sel==null){h=`<ul class="key">${G.map(g=>`<li><button data-g="${g}" aria-pressed="${g===only}"><i style="background:${GCOL[g]}"></i>${g}</button></li>`).join('')}</ul>`}
  else if(N[sel].word){const w=N[sel].w;h=`<h3>${esc(w.name)}</h3><ul class="ml">${w.on.map(o=>N.findIndex(n=>n.o===o)).filter(i=>i>=0).map(i=>`<li><button data-i="${i}" style="--g:${N[i].c}"><b>${esc(N[i].t)}</b></button></li>`).join('')}</ul>`}
  else{const n=N[sel];h=`<a class="tile pic mapt" style="--g:${COL[n.g]}" href="#${n.l.id}" data-l="${n.l.id}"><span class="ph"><img src="${IMGSRC(LEAD(n.l))}" alt=""></span><span class="cap"><small>${esc(n.g)}</small><b>${esc(n.t)}</b></span></a><div class="bar"><a class="btn go" href="#${n.l.id}">Open lesson</a><button id="mx">Clear</button></div><ul class="ml">${links(n.o).map(x=>[x,N.findIndex(m=>m.o===x.i)]).filter(([,i])=>i>=0).map(([x,i])=>`<li><button data-i="${i}" style="--g:${N[i].c}"><b>${esc(N[i].t)}</b><small>${because(x)}</small></button></li>`).join('')}</ul>`}
  pan.innerHTML=pickr+h;pan.scrollTop=0;$('#ml').onchange=e=>pick(e.target.value===''?null:+e.target.value);const mx=$('#mx');if(mx)mx.onclick=()=>pick(null);
  $$('[data-i]',pan).forEach(b=>b.onclick=()=>{pick(+b.dataset.i);pan.focus({preventScroll:true})});$$('[data-g]',pan).forEach(b=>b.onclick=()=>{only=only===b.dataset.g?null:b.dataset.g;gr.only(only);side()})};
 const pick=i=>{sel=i;only=null;gr.only(null);gr.select(i);side()};
 const draw=()=>{const cv=$('#mapcv'),c=cv.cloneNode();cv.replaceWith(c);[N,E]=pull(a=>!p||a.n===p,words);sel=null;only=null;const w=id?N.findIndex(n=>n.l?.id===id):-1;gr=graph(c,N,E,{pick,warm:words?140:220});if(w>=0){sel=w;gr.select(w)}id=null;side();$$('#mp [data-p]').forEach((b,i)=>b.setAttribute('aria-pressed',i===p));$('#mw').setAttribute('aria-pressed',words)};
 $$('#mp [data-p]').forEach(b=>b.onclick=()=>{p=S.mp=+b.dataset.p;save();draw()});$('#mw').onclick=()=>{words=!words;S.mw=words;save();draw()};$$('.mapz button').forEach(b=>b.onclick=()=>+b.dataset.z?gr.zoom(+b.dataset.z):gr.fit());draw();
}
// the lesson page shows only its own links
const linked=l=>{const i=L.indexOf(l),a=links(i).slice(0,8);return `<section class="blk near"><h3>Linked lessons</h3><div class="nearw"><canvas id="nearcv" aria-hidden="true"></canvas><ul class="ml">${a.map(x=>`<li><a href="#${L[x.i].id}" style="--g:${GCOL[L[x.i].g]}"><b>${esc(L[x.i].t)}</b><small>${because(x)}</small></a></li>`).join('')}</ul></div><div class="bar"><a class="btn" href="#map-${l.id}">See it on the map</a></div></section>`};
const drawLinked=l=>{const i=L.indexOf(l),a=new Set([i,...links(i).slice(0,8).map(x=>x.i)]),[N,E]=pull(n=>a.has(n.i),false);graph($('#nearcv'),N,E,{sel:N.findIndex(n=>n.o===i),local:1,pad:60,max:1.5,pick:k=>{if(k!=null)location.hash=N[k].l.id}})};
// ---------- links from a question to the part of the lesson that teaches a term
// each term goes to one place: a table row about it, a block named after it, or a line that explains it in bold
// names too vague to link
const REFBAD=new Set('float,objective,extraction,clay,ribs,feedback,perspective,inclusive,flash,net,stain,die,weak grip or arthritis,set-up'.split(','));
// one-word table rows are only linked when they're a real term
const REFONE=new Set('aluminium,copper,bronze,brass,zinc,titanium,beech,oak,birch,teak,pine,hardness,hardening,annealing,normalising,styrofoam,silicone,polymorph,spinning,rolling,batch,filler,plasma,punching,interviews,quantitative,qualitative,mercury,cadmium,social,moral,ethical,client,kanban,polylactide,plasticiser,concrete,kevlar,nylon,plywood,recycle,reuse,repair,anodising,galvanising,electroplating,turning,milling'.split(','));
// terms with several possible places: lesson, block, table row
const REFAT={'mass production':['scales',0,2],'batch production':['scales',0,1],'one-off':['scales',0,0],bespoke:['scales',0,0],corrosion:['metal-finishes',0],varnish:['wood-finishes',0],fea:['cadcam',2],cfd:['cadcam',2],'virtual testing':['cadcam',2],'3d printing':['cadcam',3],'circular economy':['circular',0],recycling:['circular',4,5],recycle:['circular',4,5],reuse:['circular',4,3],repair:['circular',4,4],'technical nutrients':['circular',1,1],'philippe starck':['starck-dyson',0],'james dyson':['starck-dyson',2],'margaret calvert':['starck-dyson',4],'dieter rams':['rams-eames',0],'charles and ray eames':['rams-eames',3],'marianne brandt':['rams-eames',4],polylactide:['biopolymers',2,3],branding:['marketing',0],epos:['systems',3],jit:['systems',1]};
const nomark=s=>s.replace(/\*\*|^\+/g,''),ABBR=/^[A-Z0-9-]{2,6}$/;
let refList=null;
const refs=()=>{if(refList)return refList;const terms=new Map(),out=[];
 const add=(names,l)=>{const v=names.map(x=>x.trim()).filter(x=>x.length>1&&x!=='lean');if(!v.length)return;const k=v[0].toLowerCase();if(REFBAD.has(k))return;const t=terms.get(k)||{v:new Set(),l};v.forEach(x=>t.v.add(x));t.l??=l;terms.set(k,t)};
 for(const [id,a] of Object.entries(KW))a.forEach(x=>add(x.split('|'),id));
 Object.keys(GLOSS).forEach(x=>add(x.split('|')));Object.keys(REFAT).forEach(k=>add([k]));
 L.forEach(l=>l.b.forEach(b=>b.h.forEach(h=>{if(!h.T||NOCARD.has(h.T[0][0]))return;h.T.slice(1).forEach(r=>{const n=nomark(r[0]),p=n.match(/^(.*?)\s*\((.+)\)$/),v=p&&ABBR.test(p[2])?[p[1],p[2]]:[p?p[1]:n],a=v[0];
  if((v[1]||ABBR.test(a)||a.length>3&&(a.includes(' ')||REFONE.has(a.toLowerCase())))&&a.split(' ').length<5&&/^[A-Z0-9]/.test(a))add(v,l.id)})})));
 for(const [k,t] of terms){const v=[...t.v].sort((a,b)=>b.length-a.length),src='(?:'+v.map(s=>s.replace(/[.*+?^$()[\]\\/]/g,'\\$&')).join('|')+')(?:s|es)?',fl=v.every(x=>ABBR.test(x))?'':'i';
  const re=new RegExp('(?<![\\w-])'+src+'(?![\\w-])',fl),whole=new RegExp('^'+src+'$',fl),lead=new RegExp('^'+src+'(?![\\w-])',fl),bold=new RegExp('\\*\\*'+src+'(?![\\w-])[^*]{0,25}\\*\\*',fl);
  let best=null;const at=REFAT[k];
  if(at)best={l:L.find(l=>l.id===at[0]),j:at[1],r:at[2]};
  else L.forEach(l=>l.b.forEach((b,j)=>{const up=l.id===t.l?3:0,put=(s,r)=>{if(s&&(!best||s+up>best.s))best={s:s+up,l,j,r}},T=nomark(b.t);put(whole.test(T)?9:re.test(T)?6:0);let r=0;
   b.h.forEach(h=>{if(!h.T){if(bold.test(h))put(h.replace(/^\+/,'').search(bold)<3?8:6);return}
    const card=!NOCARD.has(h.T[0][0]);h.T.slice(1).forEach(x=>{const n=nomark(x[0]).replace(/\s*\(.*\)$/,'');if(card)put(whole.test(n)?10:lead.test(n)?7:0,r);if(x.slice(1).some(c=>bold.test(c)))put(5,r);r++})})}));
  if(best)out.push({k,re,len:v[0].length,...best})}
 return refList=out.sort((a,b)=>b.len-a.len)};
// turns the first mention of each term inside these elements into a link
const refer=(...roots)=>roots.forEach(root=>{if(!root)return;const used=new Set(),w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];
 while(w.nextNode())if(!w.currentNode.parentElement.closest('a,.mk,button,textarea,select,dd,h4,summary,.chips,.score'))ns.push(w.currentNode);
 ns.forEach(n=>{let t=n.data;const dt=n.parentElement.closest('dt'),hits=[];
  for(const x of refs()){if(!dt&&used.has(x.k))continue;const m=t.match(x.re);if(!m)continue;hits.push([m.index,m[0],x]);if(!dt)used.add(x.k);t=t.slice(0,m.index)+'~'.repeat(m[0].length)+t.slice(m.index+m[0].length)}
  if(!hits.length)return;const f=document.createDocumentFragment();let p=0;
  hits.sort((a,b)=>a[0]-b[0]).forEach(([i,s,x])=>{const a=document.createElement('a');a.className='ref';a.href='#'+x.l.id;a.dataset.j=x.j;if(x.r!=null)a.dataset.r=x.r;a.title=x.l.t+': '+nomark(x.l.b[x.j].t);a.textContent=s;f.append(n.data.slice(p,i),a);p=i+s.length});
  f.append(n.data.slice(p));n.replaceWith(f)})});
// back: the question someone left by following a link, so they can return to it. mockAt: the mock paper that's open (-1 is the one in progress)
let row=null,back=null,mockAt=null,exW='';
main.addEventListener('click',e=>{const a=e.target.closest('a.ref,a.tag'),h=location.hash.slice(1);if(!a||e.ctrlKey||e.metaKey||e.shiftKey||h!=='exam'&&h!=='mock')return;
 if(a.dataset.j!=null){hit=+a.dataset.j;row=a.dataset.r}back={h,y:scrollY,at:mockAt,o:$$('details',main).map(d=>d.open)}});
const backBar=()=>{$('.backq')?.remove();if(!back)return;const h=location.hash.slice(1);
 if(h===back.h){const b=back;back=null;$$('details',main).forEach((d,i)=>d.open=!!b.o[i]);const go=()=>scrollTo(0,b.y);go();requestAnimationFrame(go);return}
 if(!L.some(l=>l.id===h)){back=null;return}
 const a=document.createElement('a');a.className='backq btn go';a.href='#'+back.h;a.textContent=back.h==='mock'?'Back to your paper':'Back to your question';document.body.append(a)};
// ---------- search
const IDX=L.flatMap(l=>[{l,t:l.t,x:'',j:-1},...l.b.flatMap((b,j)=>[{l,t:b.t,x:'',j},...b.h.flatMap(h=>h.T?h.T.slice(1).map(r=>({l,t:r[0],x:r.slice(1).filter(Boolean).join('. '),j})):[{l,t:'',x:h.replace(/^\+/,''),j}])])]).map(e=>({...e,s:(e.t+' '+e.x).toLowerCase().replace(/\*/g,'')})).concat(MATHS.TOP.flatMap(t=>t.m.map((m,j)=>({l:{id:'maths-'+t.id,t:'Maths: '+t.n},t:m.t,x:m.use,j,s:(m.t+' '+m.use+' maths '+t.n).toLowerCase()}))));
const sb=$('#find'),sr=$('#found');let hit=null;
const look=()=>{const v=sb.value.trim().toLowerCase();if(v.length<2)return sr.hidden=true;const w=v.split(/\s+/),r=IDX.filter(e=>w.every(x=>e.s.includes(x))).map(e=>[e.t.toLowerCase().startsWith(v)?0:e.t.toLowerCase().includes(v)?1:2,e]).sort((a,b)=>a[0]-b[0]).slice(0,9).map(x=>x[1]);
 sr.innerHTML=r.length?r.map(e=>`<a href="#${e.l.id}" data-j="${e.j}"><b>${md(e.t||e.x.slice(0,70))}</b><small>${esc(e.l.t)}${e.t&&e.x?'. '+esc(e.x.replace(/\*/g,'').slice(0,90)):''}</small></a>`).join(''):'<p>Nothing found</p>';sr.hidden=false;
 $$('a',sr).forEach(a=>a.onclick=()=>{hit=+a.dataset.j;sr.hidden=true;sb.value='';if(location.hash===a.hash){go2();return false}})};
const go2=()=>{if(hit===null)return;const b=$('#b'+hit),t=row!=null&&b&&$$('tbody tr',b)[row]||null;hit=row=null;if(b){(t||b).scrollIntoView({block:t?'center':'start'});(t||b).classList.add('flash')}};
sb.oninput=sb.onfocus=look;sb.onkeydown=e=>{if(e.key==='Escape'){sr.hidden=true;sb.blur()}if(e.key==='ArrowDown'){e.preventDefault();$('a',sr)?.focus()}if(e.key==='Enter')$('a',sr)?.click()};
sr.onkeydown=e=>{const a=$$('a',sr),i=a.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(a[i+(e.key==='ArrowDown'?1:-1)]||sb).focus()}if(e.key==='Escape'){sr.hidden=true;sb.focus()}};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.find'))sr.hidden=true});

// ---------- dive game
let tick=0,leaveDive=null;
const ANGLER=`
..yy..........
.y..y.........
yy..y..vvvv...
yy...vvvvvvv.v
....vvvvvvvvvv
...vwkvvvvvvvv
..vvvvvvvvvv.v
..vwvwvvvvv...
..vkkkvvvvvv..
..vwvwvvvv....
...vvvvvv.....`,NUT=`
...gggg...
.gggggggg.
gggwwggggg
ggwk..kggg
ggw....ggg
ggg....ggg
gggk..kggg
gggggggggg
.gggggggg.
...gggg...`;
const SQUID=`
.....p.....
....ppp....
...ppppp...
..ppppppp..
.ppppppppp.
...ppppp...
...pwpwp...
...pkpkp...
...ppppp...
..p.p.p.p..
.p..p.p..p.
.p.p...p.p.
..p.....p..`;
// tiers: points, name, colour, creature, line. An answer sinks 10 m a point
const TIER=[[10,'Offcut','#c9d8ee',NUT,'The one everybody says.'],[30,'Stock size','#4de3ff',FISH.replace(/o/g,'c'),'Solid. Plenty would say it.'],[60,'Special order','#ff5a62',SQUID.replace(/p/g,'r'),'Not many would say that.'],[85,'Rare find','#9a86ff',ANGLER,'Properly uncommon.'],[100,'Trench grade','#ffd166',JELLY.replace(/c/g,'y'),'As deep as it gets.']];
const tierOf=p=>Math.max(0,TIER.findLastIndex(t=>p>=t[0]));
// data.js rates each answer from 5 to 98 for how unusual it is. The game pays one of five fixed amounts
const rare=p=>p>=80?100:p>=65?85:p>=45?60:p>=25?30:10;
// what you pass on the way down: [metres, text]
const MARKS=[[60,'light begins to fade'],[200,'most sunlight stops here'],[330,'Eiffel Tower, wrought iron, 330 m tall'],[443,'Empire State Building, steel frame, 443 m tall'],[600,'aluminium: 2.7 times as dense as water'],[828,'Burj Khalifa, concrete and steel, 828 m tall'],[1000,'THE MIDNIGHT ZONE'],[1250,'titanium: 4.5 times as dense as water'],[1600,'steel: 7.8 times as dense as water'],[2000,'pressure: about 200 times the surface'],[2400,'copper: 8.9 times as dense as water'],[2900,'lead: 11.3 times as dense as water'],[3400,'tungsten: 19.3 times as dense as water'],[3800,'the Titanic, riveted steel, 3,800 m'],[4000,'THE ABYSS'],[4700,'cold, black and still'],[5400,'pressure: about 540 times the surface'],[6000,'THE HADAL ZONE'],[6500,'Alvin, titanium hull, dives to 6,500 m'],[6950,'the sea bed: a perfect dive ends here']];
// the sea itself is painted by dive.js
const M=10,PPM=DIVE.PPM,Ocean=DIVE.ocean;
// the home tile: a slow drift down and back up
Ocean.mini=c=>{if(!c)return;const o=Ocean(c),r=c.parentElement;let l=0,vis=true;o.size(r.clientWidth,r.clientHeight);const top=-r.clientHeight*.55;o.paint(0,top);if(calm)return;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);const f=t=>{if(!c.isConnected)return;requestAnimationFrame(f);if(!vis||document.hidden||t-l<30)return;l=t;o.paint(t,top+(1-Math.cos(t/16000))/2*1700)};requestAnimationFrame(f)};
function dive(){
 let pk=0,secs=25,G=null,alive=true,cam=0,to=null,shown=0,jobs=[],W=0,HH=0,snd=S.dive.snd?1:0,ac=null,skip=null;
 main.innerHTML=`<div class="sea" id="sea"><canvas id="cv" aria-hidden="true"></canvas><div class="world" id="wd" aria-hidden="true">${MARKS.map(([m,t],i)=>`<span class="mk ${i%2?'R':'L'}${t===t.toUpperCase()?' z':''}" data-m="${m}">${t}</span>`).join('')}<div id="lines"></div></div><div class="vig" aria-hidden="true"></div>
 <div class="world w2" id="w2"><div class="pill" id="pill" aria-hidden="true" hidden></div><div class="play" id="play"></div></div><div class="play" id="page" hidden></div><div class="edge" id="edge" aria-hidden="true"></div>
 <div class="hud" id="hud" hidden><div class="nb"><small>Depth</small><b id="hd">0m</b></div><div class="pips"><div id="pips"></div><small id="pn"></small></div><div class="nb hr"><small>Score</small><b id="hs">0</b></div></div><div class="tools" id="tools"><button id="mn" aria-label="Leave the dive" title="Leave">×</button><button id="snd"></button></div>
 <div class="wait" id="wait" hidden></div><div class="dm" id="dm" aria-live="polite"></div><div class="dock" id="dock" hidden></div><div class="crt" aria-hidden="true"></div></div>`;
 const P=$('#play'),F=$('#page'),sea=$('#sea'),wd=$('#wd'),w2=$('#w2'),O=Ocean($('#cv')),dock=$('#dock'),pill=$('#pill'),wait=$('#wait'),dm=$('#dm'),hd=$('#hd'),lab=$$('.mk',wd).map(e=>[e,+e.dataset.m*PPM]);O.mate=1;lab.forEach(([e,y])=>{e.style.top=y+'px';e.hidden=true});document.documentElement.style.overflow='hidden';
 const later=(f,ms)=>{const t=setTimeout(()=>{jobs=jobs.filter(x=>x!==t);if(alive)f()},ms);jobs.push(t)};
 let vk='',lastB=null,lastD='',askAt=.26;const vv=()=>{const v=window.visualViewport,h=v?v.height:innerHeight,o=v?v.offsetTop:0,k=innerWidth+'|'+h+'|'+o;if(k===vk)return;vk=k;sea.style.height=h+'px';sea.style.top=o+'px';HH=h;W=sea.clientWidth;O.size(W,h);lastB=null;if(G&&!to)cam=camFor(shown)};
 // how far down the screen the surface is on the menu
 const surf=()=>Math.min(HH*.6,HH-310);
 // where your depth sits on the screen: high while you answer, lower while you read the result
 const camFor=(d,at=askAt)=>d*PPM-HH*at;
 const beep=(f,d=.07,ty='square',v=.04,at=0)=>{if(!snd)return;try{ac??=new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch{}};
 const hush=(f0,f1,d,v)=>{if(!snd)return;try{ac??=new AudioContext();const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(ac.destination);s.start(t)}catch{}},thud=n=>{hush(420,60,.5+n*.12,.16+n*.03);beep(74-n*5,.4+n*.1,'sine',.2)};
 const sndT=()=>{$('#snd').innerHTML=snd?'♪':'<s>♪</s>';$('#snd').setAttribute('aria-label','Sound');$('#snd').title=snd?'Sound on':'Sound off';$('#snd').setAttribute('aria-pressed',!!snd)};sndT();$('#snd').onclick=()=>{snd=1-snd;S.dive.snd=snd;save();sndT();beep(520);$('#dv')?.focus({preventScroll:true})};
 // ---- one frame: move the camera, paint, then touch only the labels that changed
 const clockRef={f:null},ease=q=>q<.5?4*q**3:1-(-2*q+2)**3/2;
 const frame=t=>{if(!alive)return;tick=requestAnimationFrame(frame);
  if(to){const q=Math.min(1,Math.max(0,(t-to.t0)/to.ms)),e=ease(q);shown=to.a+(to.b-to.a)*e;cam=to.ca+(to.cb-to.ca)*e;to.on?.(shown,q);if(q>=1){const d=to.done;to=null;d?.()}}
  O.paint(t,cam);const tf=`translate3d(0,${-Math.round(cam)}px,0)`;wd.style.transform=w2.style.transform=tf;
  const B=Math.floor(cam/200);if(B!==lastB){lastB=B;for(const [e,y] of lab){const off=y<cam-260||y>cam+HH+460;if(e.hidden!==off)e.hidden=off}}
  if(G){const d=num(shown)+'m';if(d!==lastD){lastD=d;hd.textContent=d}}
  clockRef.f?.(t)};
 const pan=(d,ms,done,on,c=camFor(d))=>{if(calm){shown=d;cam=c;on?.(d,1);done?.();return}to={a:shown,b:d,ca:cam,cb:c,t0:performance.now(),ms,done,on}};
 const today=(o=0)=>{const d=new Date();d.setDate(d.getDate()-o);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
 const spr=(p,c='')=>px(TIER[tierOf(p)][3],c);
 const clear=()=>{jobs.forEach(clearTimeout);jobs=[];to=null;skip=null;clockRef.f=null;O.glow=null;O.quick=0;O.calm();pill.hidden=wait.hidden=true;$('#lines').innerHTML=dm.innerHTML='';$('#edge').classList.remove('on');sea.classList.remove('dim','sink');dock.hidden=true;dock.className='dock';dock.innerHTML=''};
 // ---- surface
 const menu=()=>{clear();G=null;shown=0;O.you=O.ruler=0;O.go=[.85,.7];askAt=.26;sea.classList.remove('end');sea.classList.add('top');$('#hud').hidden=true;P.innerHTML='';vv();if(calm||cam<=0||cam>4000)cam=-surf();pan(0,1400,null,null,-surf());const n=PACKS[pk].n,dd=S.dive.daily[today()+n],old=S.dive.dh?.[today()+n];
  F.hidden=false;F.scrollTop=0;F.className='play menu';F.innerHTML=`<h2 aria-label="Dive">${[...'DIVE'].map((c,i)=>`<span style="animation-delay:${i*-.55}s" aria-hidden="true">${c}</span>`).join('')}</h2><p class="tag">Product Design</p><p class="sub2">7 prompts · ${secs?secs+' seconds each':'no timer'} · rarer answers sink deeper</p>
  <div class="intro"><details class="how"><summary>How to play</summary><ul><li>Name one thing that fits the prompt</li><li>The fewer people would say it, the deeper it sinks</li><li>${TIER.map(t=>`${t[1]} ${t[0]}`).join(' · ')}</li><li>Every point is 10 m. A perfect dive is 7,000 m</li></ul></details>
  <div class="set" id="pk" role="group" aria-label="Topic">${PACKS.map((p,i)=>`<button aria-pressed="${i===pk}">${esc(p.n)}</button>`).join('')}</div><div class="set" id="tm" role="group" aria-label="Timer">${[[25,'25 seconds'],[45,'45 seconds'],[0,'No timer']].map(([s,t])=>`<button data-s="${s}" aria-pressed="${s===secs}">${t}</button>`).join('')}</div>
  <button class="big${dd!=null?' did':''}" id="daily">${dd!=null?`Today: ${num(dd)}m`:'▼ Start today’s dive ▼'}</button><div class="meta"><span>${S.dive.best[n]?`Deepest practice ${num(S.dive.best[n])}m`:''}</span><button id="free">Practice dive ∞</button></div></div>`;
  $$('#pk button').forEach((b,i)=>b.onclick=()=>{pk=i;menu();$$('#pk button')[i].focus()});$$('#tm button').forEach((b,i)=>b.onclick=()=>{secs=+b.dataset.s;menu();$$('#tm button')[i].focus()});$('#free').onclick=()=>begin(0);
  $('#daily').disabled=dd!=null&&!old;$('#daily').onclick=()=>{if(dd==null)return begin(1);G={pack:PACKS[pk],daily:1,h:old,d:dd,i:7};open();shown=dd;cam=camFor(dd);results(true)}};
 const open=()=>{sea.classList.remove('top');F.hidden=true;F.innerHTML='';$('#hud').hidden=false;O.ruler=1;lastD='';hud()};
 const hud=()=>{const n=G.h.length;$('#pips').innerHTML=[0,1,2,3,4,5,6].map(i=>`<i class="${i<n?'d':i===n?'n':''}"></i>`).join('');$('#pn').textContent=n>6?'Dive complete':`Prompt ${n+1} of 7`};
 const score=(a,b)=>{const e=$('#hs');if(calm||a===b)return e.textContent=num(b);const t0=performance.now(),f=()=>{if(!alive||!G)return;const q=Math.min(1,(performance.now()-t0)/500);e.textContent=num(a+(b-a)*q);if(q<1)requestAnimationFrame(f)};e.classList.remove('slam');void e.offsetWidth;e.classList.add('slam');f()};
 const begin=daily=>{clear();const pack=PACKS[pk];let r=Math.random;if(daily){let h=parseInt(hash(today()+pack.n),36);r=()=>{h=(h*1664525+1013904223)>>>0;return h/2**32}}
  const pr=daily?shuffle(pack.p,r):pack.p.map(p=>[Math.random()**(1/(1+(S.dive.miss[p[0]]||0)*2)),p]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  if(shown>0){shown=0}G={pack,daily,p:pr.slice(0,7),i:0,d:0,h:[],used:new Set()};O.you=0;sea.classList.remove('end');open();$('#hs').textContent='0';if(cam>0)cam=-surf();P.innerHTML='';hush(1800,200,.9,.1);round()};
 // the closest answer, and how many letters out it was
 const find=v=>{const x=norm(v);let best=null,bd=9;for(const it of G.pack.i)for(const a of [it[0],...it[1]]){const e=near(x,norm(a));if(e<bd){bd=e;best=it}}if(bd===9)return [null,9];const t=G.p[G.i][0];if(!best[3].includes(t)){for(const it of G.pack.i)if(it[3].includes(t)&&[it[0],...it[1]].some(a=>near(x,norm(a))<=bd))return [it,bd]}return [best,bd]};
 // ---- a prompt: three seconds to read it on the way down, then the clock and the answer box come up
 const round=()=>{const [tag,txt]=G.p[G.i];let over=false,t0=0,sure='';clear();hud();askAt=.26;sea.classList.add('look');O.you=G.d;O.go=[.72,.3];
  P.className='play ask';P.style.top=G.d*PPM+'px';P.innerHTML=`<div class="card"><small>Prompt ${G.i+1} of 7</small><h3>Name ${esc(txt)}</h3><small class="hint">▼ rarer answers sink deeper ▼</small></div>`;
  dock.hidden=false;dock.classList.add('off');dock.innerHTML=`<div class="row">${secs?`<div class="dial" id="dial"><i></i><b>${secs}</b></div>`:''}<div class="in"><input id="dv" disabled autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Your answer to: Name ${esc(txt)}" placeholder="type one answer…">${secs?'<i class="fuse"><u id="tb"></u></i>':''}</div><button class="go" id="ok">Dive</button></div><button class="ghost" id="pass">I don’t know</button>`;
  const inp=$('#dv');pan(G.d,G.i?1300:2600);
  const end=(it,why)=>{if(over)return;over=true;clockRef.f=null;land(tag,it,why)};
  const no=m=>{dm.innerHTML=`<p>${m}</p>`;dm.classList.remove('jolt');void dm.offsetWidth;dm.classList.add('jolt');beep(150,.12);O.blow(8,W/2,cam+HH-110);inp.select()};
  const go=()=>{const v=inp.value.trim();if(!v||over||inp.disabled)return;const [it,out]=find(v);
   if(!it)no(`“${esc(v)}”: no match. try again`);else if(G.used.has(it[0]))no(`“${esc(it[0])}” is already used`);else if(!it[3].includes(tag))no(`“${esc(it[0])}” doesn’t fit. ${esc(it[4])}`);
   else if(out&&sure!==norm(v)){sure=norm(v);dm.classList.remove('jolt');dm.innerHTML=`<div class="fix">“${esc(v)}” → <b>“${esc(full(it[0]))}”</b><small>press Dive again to confirm, or edit</small></div>`;beep(420)}else end(it)};
  $('#ok').onclick=go;inp.oninput=()=>{if(!over)dm.innerHTML=''};inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};$('#pass').onclick=()=>end(null,'Nothing landed');
  const up=()=>{sea.classList.remove('look');wait.hidden=true;dock.classList.remove('off');inp.disabled=false;inp.focus({preventScroll:true});O.go=[.05,.78]};
  t0=performance.now()+(calm?0:secs?3000:1500);let sec=-9,live=false;clockRef.f=t=>{if(over)return;if(t<t0){const c=Math.ceil((t0-t)/1000);if(c!==sec){sec=c;wait.hidden=false;wait.innerHTML=secs?`descending · the clock starts in <b>${c}</b>`:'descending';beep(330)}return}if(!live){live=true;up()}if(!secs)return clockRef.f=null;
    const l=1-(t-t0)/(secs*1000),s=Math.max(0,Math.ceil(l*secs));$('#tb').style.transform=`scaleX(${Math.max(0,l)})`;if($('#dial b').textContent!=s){$('#dial b').textContent=s;if(s<=5){beep(700,.05);dock.classList.add('hot');$('#edge').classList.add('on')}}if(l<=0)end(null,'Out of time')}};
 // ---- your answer sinks past the tier lines
 const land=(tag,it,why)=>{const pts=it?rare(it[2]):0,d0=G.d,s0=d0/M,tr=tierOf(pts),T=TIER[tr],txt=G.p[G.i][1];if(it)G.used.add(it[0]);G.d+=pts*M;
  S.dive.miss[tag]=Math.max(0,(S.dive.miss[tag]||0)+(it?-1:1));save();G.h.push([txt,it?it[0]:null,pts,tag]);dm.innerHTML='';$('#edge').classList.remove('on');dock.classList.add('off');$('#dv').disabled=true;$('#dv').blur();sea.classList.remove('look');
  const show=()=>{pill.hidden=true;skip=null;O.glow=null;O.quick=0;O.calm();sea.classList.remove('dim','sink');O.you=G.d;hud();score(s0,G.d/M);reveal(tag,it,why,pts,tr)};
  askAt=.43;if(!it||calm){if(calm)pan(G.d,0);return show()}
  O.you=0;sea.classList.add('sink');$$('.mk').forEach(k=>k.classList.toggle('off',TIER.some(t=>Math.abs(d0+t[0]*M-k.dataset.m)<16)));
  $('#lines').innerHTML=TIER.map(t=>{const m=d0+t[0]*M;return `<div class="tl" data-m="${m}" style="top:${m*PPM}px;--c:${t[2]}"><span>${px(t[3])}${t[1]} · ${t[0]}</span></div>`}).join('');
  P.className='play ask gone';pill.innerHTML=`“${esc(it[0])}”`;pill.style.setProperty('--c',T[2]);pill.hidden=false;const X=W/2-24;O.quick=1;O.blow(18,X,cam+HH*.5);hush(2600,220,.7,.12);
  const tls=$$('.tl'),px0=d0*PPM+150,px1=G.d*PPM+20,ms=2900+pts*13;let next=0;
  const drop=(x,q)=>{const y=px0+(px1-px0)*ease(q),w=Math.sin(q*13)*(1-q)*7;pill.style.transform=`translate(-50%,-50%) translate(${Math.sin(q*9)*14*(1-q)}px,${y}px) rotate(${w}deg)`;O.glow=[X,y];O.go=[(X+94+Math.sin(q*8)*26)/W,(y-cam-58)/HH];if(q<.94){if(tr===1&&q>.1)O.trail(1,X,y);if(tr===2)O.trail(2,X,y);if(tr!==2&&performance.now()>next){next=performance.now()+60;O.blow(1,X,y-50)}}
   tls.forEach((l,i)=>{if(!l.on&&x>=+l.dataset.m-3){l.on=1;l.classList.add('on');O.sparks(TIER[i][2],X,+l.dataset.m*PPM);beep(240+i*110,.12,'triangle',.07)}})};
  if(tr>=3){sea.classList.add('dim');beep(70,.9,'sawtooth',.05)}drop(d0,0);
  pan(G.d,ms,()=>{O.kick(T[2],X,G.d*PPM,tr);thud(tr);show()},drop,camFor(G.d));skip=()=>{jobs.forEach(clearTimeout);jobs=[];to=null;shown=G.d;cam=camFor(shown);show()}};
 const reveal=(tag,it,why,pts,tr)=>{const T=TIER[tr],best=G.pack.i.filter(x=>x[3].includes(tag)).sort((a,b)=>b[2]-a[2])[0];
  if(it)[0,1,2].slice(0,tr>2?3:2).forEach(i=>beep([392,523,659][i]*(1+tr*.06),.22,'triangle',.07,i*.09));O.go=[.16,.27];
  P.className='play rev';P.style.top=G.d*PPM+'px';P.style.setProperty('--c',it?T[2]:'#9fb4c7');
  P.innerHTML=`<div class="rp">${it?`<div class="cr">${spr(pts)}</div>`:'<div class="cr no"></div>'}<h3>${it?T[1]:why}</h3>${it?`<p class="ans">“${esc(full(it[0]))}”</p><p class="pt"><b>+${pts} PTS</b> · sink ${num(pts*M)}m</p><p class="ln">${esc(it[4])}</p>`:`<p class="pt">+0 PTS</p><p class="ln">You could have said ${esc(full(best[0]))}. ${esc(best[4])}</p>`}</div>`;
  if(!it)pan(G.d,500);dock.hidden=false;dock.className='dock nextup';dock.innerHTML=`<button class="big" id="nx">${G.i<6?'Descend ▼':'Surface ▲'}</button>`;
  $('#nx').onclick=()=>{$('#lines').innerHTML='';G.i++;G.i<7?round():results()};$('#nx').focus({preventScroll:true})};
 // ---- results
 // your own dives as a curve, with a marker for this one
 const curve=(lg,pts)=>{const V=lg.slice(0,-1),Y=x=>V.reduce((a,v)=>a+Math.exp(-(((x-v)/60)**2)),0),A=Array.from({length:71},(_,i)=>Y(i*10)),mx=Math.max(...A,.01),q=i=>[i*8,96-A[i]/mx*88],D=A.map((_,i)=>q(i).join(' ')).join('L'),yx=pts*.8,yy=96-Y(pts)/mx*88,few=V.length<3,beat=Math.round(V.filter(v=>v<pts).length/(V.length||1)*100);
  return `<svg class="bell" viewBox="-14 0 588 122" aria-hidden="true"><defs><linearGradient id="bg" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#4de3ff" stop-opacity=".5"/><stop offset="1" stop-color="#4de3ff" stop-opacity=".04"/></linearGradient></defs>${few?'':`<path fill="url(#bg)" d="M0 96L${D}L560 96z"/><path fill="none" stroke="#4de3ff" stroke-width="1.6" d="M${D}"/>`}<path stroke="#7d93b8" stroke-opacity=".5" d="M0 96H560"/><path stroke="#ff5d8f" stroke-width="2" d="M${yx} 96V${few?30:yy}"/><circle cx="${yx}" cy="${few?30:yy}" r="4" fill="#ff5d8f"/>${[0,100,200,300,400,500,600,700].map(n=>Math.abs(n-pts)<34?'':`<text x="${n*.8}" y="114">${n}</text>`).join('')}<text x="${yx}" y="114" class="y">YOU</text></svg><p class="beat">${few?'Dive a few more times to see your curve':`Better than ${beat}% of your past dives`}</p>`};
 const results=again=>{const n=G.pack.n,pts=G.d/M,D=S.dive;let rec=false;clear();
  if(!again){if(G.daily){D.daily={[today()+n]:G.d,...Object.fromEntries(Object.entries(D.daily).slice(0,60))};D.dh={[today()+n]:G.h,...Object.fromEntries(Object.entries(D.dh||{}).slice(0,3))}}else if(G.d>(D.best[n]||0)){rec=true;D.best[n]=G.d}D.log=[...(D.log||[]),pts].slice(-200);save()}
  const lg=D.log||[],rank=[[0,150,'Plenty of sea left below.'],[151,250,'In with the shoal.'],[251,350,'Past where the light stops.'],[351,449,'A seriously deep dive.'],[450,700,'Down on the trench floor.']],bi=rank.findIndex(r=>pts<=r[1]);let st=0;for(let o=PACKS.some(p=>D.daily[today()+p.n]!=null)?0:1;PACKS.some(p=>D.daily[today(o)+p.n]!=null);o++)st++;
  sea.classList.add('end');$('#hud').hidden=true;O.you=0;O.ruler=1;O.go=[.82,.2];P.innerHTML='';askAt=.26;F.hidden=false;F.className='play fin';F.scrollTop=0;pan(330,5200,null,null,camFor(330,.4));
  F.innerHTML=`<div class="col"><div class="hd"><b class="logo">DIVE</b><small>${G.daily?'Today’s dive':'Practice dive'} complete${rec?' · deepest yet':''}</small></div><div class="tot"><h3>${num(pts)}</h3><b>-${num(G.d)}m</b></div>${curve(again?[...lg,pts]:lg,pts)}
  <p class="sh"><span>Dive log</span><small>deeper = rarer</small></p><div class="log" role="img" aria-label="${G.h.map((x,i)=>`Prompt ${i+1}: ${x[2]} points`).join(', ')}">${[0,25,50,75,100].map(y=>`<i style="top:${y}%"><span>${y?'-'+y:'0m'}</span></i>`).join('')}<div class="cols">${G.h.map((x,i)=>`<div style="--c:${x[1]?TIER[tierOf(x[2])][2]:'#5b7189'}"><u style="height:${x[2]}%"></u><em style="top:${x[2]}%;animation-delay:${i*.09}s">${x[1]?spr(x[2]):'<q></q>'}</em><span>${i+1}</span></div>`).join('')}</div></div>
  <p class="sh"><span>Your rank</span></p><ul class="rk">${rank.map((r,i)=>`<li class="${i===bi?'on':''}" style="--c:${TIER[i][2]}">${px(TIER[i][3])}<b>${i<4?r[0]+'–'+r[1]:r[0]+'+'}</b><span>${TIER[i][1]}. ${r[2]}</span></li>`).join('')}</ul>
  <div class="acts"><button class="go" id="cp">Copy result</button><button class="go cy" id="ag">Keep diving ∞</button><button id="mn2">Back to menu</button></div>
  <p class="sh"><span>Your answers</span><small>open one for every answer</small></p><div class="ct">${G.h.map((x,i)=>{const tag=x[3],all=G.pack.i.filter(k=>k[3].includes(tag)).sort((a,b)=>a[2]-b[2]);return `<details style="--c:${x[1]?TIER[tierOf(x[2])][2]:'#9fb4c7'}"><summary><i>${i+1}</i><span>Name ${esc(x[0])}<strong>${esc(full(x[1])||'No answer')}</strong></span><b>${x[2]}</b></summary><ul>${all.map(k=>`<li${k[0]===x[1]?' class="me"':''}><b style="color:${TIER[tierOf(rare(k[2]))][2]}">${rare(k[2])}</b><span>${esc(full(k[0]))}<small>${esc(k[4])}</small></span></li>`).join('')}</ul></details>`}).join('')}</div>
  <p class="sh"><span>Logbook</span></p><p class="lb">Streak ${st} · dives ${lg.length} · average ${num(lg.reduce((a,b)=>a+b,0)/(lg.length||1))} · best ${num(Math.max(0,...lg))}</p></div>`;
  $('#ag').onclick=()=>begin(0);$('#mn2').onclick=menu;$('#cp').onclick=async()=>{const t=`Product Design dive: ${num(pts)} points, ${num(G.d)} m\n${G.h.map(x=>x[1]?['⬜','🟦','🟥','🟪','🟨'][tierOf(x[2])]:'⬛').join('')}`;let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;F.append(a);a.select();ok=document.execCommand('copy');a.remove()}$('#cp').textContent=ok?'Copied':'Couldn’t copy'}};
 $('#mn').onclick=()=>G?menu():location.hash='home';
 const click=e=>{if(skip&&!e.target.closest('button'))skip()},key=e=>{if(e.key==='Escape')G?menu():location.hash='home';else if(skip&&!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();skip()}else if(e.key==='Tab'){const f=$$('button,input,summary',sea).filter(x=>x.offsetParent&&!x.disabled),i=f.indexOf(document.activeElement);if(f.length&&(i<0||i===(e.shiftKey?0:f.length-1))){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}};
 sea.addEventListener('click',click);addEventListener('keydown',key);addEventListener('resize',vv);window.visualViewport?.addEventListener('resize',vv);window.visualViewport?.addEventListener('scroll',vv);
 leaveDive=()=>{alive=false;clear();cancelAnimationFrame(tick);removeEventListener('keydown',key);removeEventListener('resize',vv);window.visualViewport?.removeEventListener('resize',vv);window.visualViewport?.removeEventListener('scroll',vv);document.documentElement.style.overflow='';ac?.close?.();leaveDive=null};
 vv();cam=-surf();menu();tick=requestAnimationFrame(frame);
}


// ---------- routes
const make=h=>{MAKE.use(()=>S.mk??={},save);if(!h)main.innerHTML=`<h2>Practice</h2>${PIV(PR,'make')}<div id="mkh"></div>`;MAKE.render(h?main:$('#mkh'),h)};
const PAGES={past:()=>PAPERS.render(main,'past'),make:()=>make(''),models,home,dive,practice,pictures,cards,learn,map,exam,mock,words,credits},IN={learn:'cards',make:'practice',models:'practice',pictures:'practice',mock:'exam',words:'exam',past:'exam',credits:'home'};
let shown=null;
const paintPage=()=>{leaveDive?.();keys=null;clearInterval(liveT);clearInterval(mockT);const h=location.hash.slice(1)||'home',l=L.find(x=>x.id===h),mo=MODELS.find(x=>'model-'+x.id===h),mp=h.startsWith('map-'),mk=h.startsWith('make-'),ms=h==='maths'||h.startsWith('maths-'),pq=h.startsWith('past-'),on=pq?'exam':ms?'maths':l?'home':mo||mk?'practice':mp?'map':IN[h]||(PAGES[h]?h:'home');$$('.nav a').forEach(a=>a.hash==='#'+on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));paper(l?'lesson':on);l?lesson(l):mo?model(mo):mp?map(h.slice(4)):mk?make(h):ms?MATHS.render(main,h,()=>S.mt??={},save):pq?PAPERS.render(main,h):(PAGES[h]||home)();if(shown!==h)scrollTo(0,0);shown=h;if(!calm)drift();go2();backBar()};
const route=()=>{const h=location.hash.slice(1)||'home',deep=!!L.find(x=>x.id===h),was=L.find(x=>x.id===shown);from=was&&!deep?was.id:null;
 if(shown===null||calm||!document.startViewTransition||h==='dive'||shown==='dive'||document.hidden)return paintPage();
 document.documentElement.dataset.dir=deep&&!was?'in':was&&!deep?'out':'flat';
 const v=document.startViewTransition(paintPage);v.ready.catch(()=>{});v.finished.catch(()=>{}).finally(()=>$$('.tile img').forEach(i=>i.style.viewTransitionName=''))};
// the photo you press grows into the top of the lesson
document.addEventListener('click',e=>{const a=e.target.closest('a.tile[data-l]');if(!a||calm)return;$$('.tile img').forEach(i=>i.style.viewTransitionName='');const i=$('.ph img:not(.off)',a),f=$('.ph img',a);if(i!==f){f.classList.remove('off');i.classList.add('off')}f.style.viewTransitionName='hero'},true);
addEventListener('hashchange',route);let lc=cols();addEventListener('resize',()=>{const c=cols();if(c!==lc){lc=c;if(shown==='home'){from=null;home()}}});
PAPERS.use(()=>S.ppa??={},save,()=>PIV(EX,'past'));
const wipe=$('#wipe');wipe.onclick=()=>{if(wipe.dataset.c){S=BLANK();save();delete wipe.dataset.c;wipe.textContent='Reset my progress';paintPage()}else{wipe.dataset.c=1;wipe.textContent='Press again to delete everything';setTimeout(()=>{delete wipe.dataset.c;wipe.textContent='Reset my progress'},4000)}};
// a copy of everything saved, to keep or to move to another browser
$('#backup').onclick=()=>{const d=document.createElement('dialog');d.className='bk';d.innerHTML=`<h3>Back up</h3><textarea aria-label="Saved progress" spellcheck="false"></textarea><p aria-live="polite"></p><div class="bar"><button class="go" data-a="copy">Copy</button>${self===top?'<button data-a="file">Save as a file</button>':''}<button data-a="open">Open a file</button><button data-a="load">Restore</button><button data-a="shut">Close</button></div><input type="file" accept=".json,.txt" hidden>`;document.body.append(d);
 const t=$('textarea',d),p=$('p',d),f=$('input',d);t.value=JSON.stringify(S);let sure=0;d.onclose=()=>d.remove();f.onchange=async()=>{if(f.files[0]){t.value=await f.files[0].text();p.textContent='Press Restore to use this copy.'}};t.oninput=()=>{sure=0;p.textContent=''};
 const act={copy:async()=>{try{await navigator.clipboard.writeText(t.value);p.textContent='Copied.'}catch{t.select();p.textContent=document.execCommand('copy')?'Copied.':'Press Ctrl+C to copy.'}},
  file:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t.value],{type:'application/json'}));a.download='product-design-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)},open:()=>f.click(),shut:()=>d.close(),
  load:()=>{let v;try{v=JSON.parse(t.value)}catch{}if(!v||typeof v!=='object'||!v.done||!v.text)return p.textContent='That isn’t a copy from this site.';if(!sure++)return p.textContent='This replaces what’s saved here. Press Restore again to go ahead.';S=fill(v);save();d.close();paintPage()}};
 $$('button',d).forEach(b=>b.onclick=()=>act[b.dataset.a]());d.showModal();t.select()};
addEventListener('pagehide',()=>{if(S.paper)save()});
navigator.storage?.persist?.().catch(()=>{});state();
light();route();
}
