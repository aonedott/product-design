// Copyright (C) 2026 aonedott
// SPDX-License-Identifier: GPL-3.0-or-later
// Past papers: you import AQA question papers and mark schemes you downloaded, and this splits them into questions.
// Nothing from AQA is kept in the site. The PDFs stay in this browser (IndexedDB) and every question is drawn from them.
(()=>{
// ---------- reading a paper. Everything here only finds where things are: pages, positions and question numbers. The words and figures shown are the PDF's own
const clean=s=>s.replace(/[\uE000-\uF8FF]/g,'').replace(/\s+/g,' ');
async function readPages(doc,step=()=>{}){const P=[];for(let i=1;i<=doc.numPages;i++){const p=await doc.getPage(i),v=p.getViewport({scale:1}),t=await p.getTextContent();
 const it=t.items.map(x=>({s:clean(x.str),x:x.transform[4],y:v.height-x.transform[5],h:Math.abs(x.transform[3])||x.height,w:x.width})).filter(x=>x.s.trim()&&Math.abs(x.y)<5000);
 P.push({w:v.width,h:v.height,it});p.cleanup();step(i,doc.numPages)}return P}
// text of a page in reading order, one string for each line
const linesOf=it=>{const a=[...it].sort((p,q)=>p.y-q.y||p.x-q.x),L=[];for(const x of a){const l=L.at(-1);if(l&&Math.abs(l.y-x.y)<3.5)l.a.push(x);else L.push({y:x.y,a:[x]})}
 return L.map(l=>{l.a.sort((p,q)=>p.x-q.x);let s='',e=null;for(const x of l.a){s+=(e!==null&&x.x-e>1.2&&!s.endsWith(' ')&&!x.s.startsWith(' ')?' ':'')+x.s;e=x.x+x.w}return {y:l.y,x:l.a[0].x,h:Math.max(...l.a.map(z=>z.h)),s:s.trim()}})};
function about(P){const t=P.slice(0,3).map(p=>linesOf(p.it).map(l=>l.s).join('\n')).join('\n'),one=linesOf(P[0].it).map(l=>l.s).join(' ');
 const pt=[...Array(Math.min(P.length,6)).keys()].map(i=>P[i].it.map(x=>x.s).join(' ')).join(' ');
 const code=pt.match(/75[0-9]{2}\/([12])/),dt=/product design/i.test(pt)||/7552/.test(pt),n=pt.match(/7552\/([12])/)?.[1]||one.match(/paper\s*([12])\b/i)?.[1]||t.match(/paper\s*([12])\b/i)?.[1];
 const spec=/specimen/i.test(t),y=spec?'Specimen':pt.match(/(?:june|november|jun|nov)\s*(20\d\d)\b/i)?.[1]||(m=>m&&'20'+m)(pt.match(/\/(?:Jun|Nov)(\d\d)\//i)?.[1]);
 return {ok:dt&&!!n&&!(code&&!/7552/.test(pt)),kind:/mark scheme/i.test(one)?'ms':'qp',n:+n||0,y:y||'',big:P[1]&&P[0].w>650||/modified|18pt|36pt/i.test(one)}}
const RULE=/^[_\s.]{12,}$|_{12,}/;
// where each question starts. qp: boxed digits "0 2 . 1". ms: "02" and "1" in the first two columns
function marks(P,ms){const R=[];let head=0;P.forEach((p,pi)=>{if(ms?pi<2:pi<1)return;const L=p.it.filter(x=>x.x<(ms?125:112)&&x.y>55&&x.y<p.h-60&&x.h>9);
  if(ms){const hd=p.it.find(x=>/^Qu(estion)?\b/i.test(x.s.trim())&&x.x<90);if(hd)head=1;if(!head)return;const seen=[];
   for(const x of L.filter(x=>(!hd||x.y>hd.y+4)&&x.x<68&&/^\d/.test(x.s))){if(seen.some(y=>Math.abs(y-x.y)<4))continue;const row=(u,v)=>L.filter(z=>Math.abs(z.y-x.y)<4&&z.x>=u&&z.x<v&&/^[\d. ]+$/.test(z.s)).sort((a,b)=>a.x-b.x).map(z=>z.s).join('').replace(/\s/g,''),m=row(0,78).match(/^(\d\d)(?:\.?(\d))?$|^(\d)(?:\.(\d))?$/);if(!m)continue;m[1]??='0'+m[3];m[2]??=m[4];seen.push(x.y);const sub=m[2]||row(78,118).match(/^\.?(\d)$/)?.[1];R.push({no:m[1]+(sub?'.'+sub:''),p:pi,y:x.y-x.h})}}
  else{const seen=[];for(const x of L.filter(x=>x.x<(66)&&/^\d( ?\d)?( ?\. ?\d)?$/.test(x.s.trim())&&x.h>9)){if(seen.some(y=>Math.abs(y-x.y)<4))continue;const row=L.filter(z=>Math.abs(z.y-x.y)<4&&z.x>=x.x-1&&/^[\d .]+$/.test(z.s)).sort((a,b)=>a.x-b.x).map(z=>z.s).join('').replace(/\s/g,'');const m=row.match(/^(\d\d?)(?:\.(\d))?$/);if(m){seen.push(x.y);R.push({no:m[1].padStart(2,'0')+(m[2]?'.'+m[2]:''),p:pi,y:x.y-x.h})}}}});
 R.sort((a,b)=>a.p-b.p||a.y-b.y);
 // keep numbers that go up one at a time, so a stray number in a drawing can't start a question
 const K=[];for(const r of R){const [a,b=0]=r.no.split('.').map(Number),l=K.at(-1),[c,d=0]=l?l.no.split('.').map(Number):[0,0];if(l&&l.no===r.no)continue;if(a===c&&b===d+1&&(d||!l||b===1)||a===c+1&&b<=1||ms&&a===c+2||a===c&&b>d&&ms)K.push(r)}return K}
const junk=l=>/^(turn over\b.*|do not write|outside the|box|end of questions?|there are no questions printed.*|copyright (information|©).*|\*?\d+[a-z]?\d*\*|section [ab]|answer all questions.*|extra space.*|blank page)$/i.test(l.s);
// the bands of page that belong to one question
function spans(P,K,ms){const last=P.length-1;return K.map((k,i)=>{const n=K[i+1],to=n?n.p:last,R=[];for(let p=k.p;p<=to;p++){const pg=P[p],hd=ms&&pg.it.filter(x=>x.y<130&&/^(Qu(estion)?|Part|Marking guidance|Total|marks|AO)$/i.test(x.s.trim())),L=linesOf(ms?pg.it:pg.it.filter(x=>x.x<pg.w-58));
   if(p>k.p&&ms&&!hd.some(x=>/^Qu/i.test(x.s))&&!L.some(l=>l.y>90&&l.y<pg.h-60))continue;
   if(!ms&&p>k.p&&L.some(l=>/there are no questions printed|copyright information|additional page|do not write on this page/i.test(l.s)))break;
   let a=p===k.p?k.y-(ms?5:7):ms?(hd.some(x=>/^Qu/i.test(x.s.trim()))?Math.max(...hd.map(x=>x.y))+7:62):48,b=n&&p===n.p?n.y-(ms?7:9):pg.h-62;
   if(!ms){const s=L.find(l=>l.y>a+(p>k.p?0:12)&&l.y<b&&/^(turn over for the next question|end of questions|end of section|section [abc]( *[–—-] *[a-z]{4}.{0,40})?$|copyright (ack|info))/i.test(l.s));if(s){b=Math.min(b,s.y-s.h-2);if(/^(end of q|copyright)/i.test(s.s)){R.push({p,a,b});break}}}
   // the next question's column headings
   if(ms){const q=n&&p===n.p&&pg.it.filter(x=>/^Qu(estion)?$/i.test(x.s.trim())&&x.y>a+25&&x.y<n.y+4).at(-1);if(q)b=Math.min(b,q.y-25)}
   if(b-a<14)continue;const real=L.filter(l=>l.y>a&&l.y<b&&!junk(l)&&!(l.y<50)&&!RULE.test(l.s));
   if(!real.length&&p>k.p&&b-a<100)continue;
   if(!real.length&&p>k.p&&!ms&&L.filter(l=>l.y>a&&l.y<b&&RULE.test(l.s)).length>2)continue; // only answer lines
   R.push({p,a,b})}return R})}
const textIn=(P,R)=>R.map(r=>linesOf(P[r.p].it.filter(x=>x.y>r.a&&x.y<r.b&&x.x<P[r.p].w-52)).filter(l=>!junk(l)&&!RULE.test(l.s)&&l.y>50).map(l=>l.s).join('\n')).join('\n');
const tariff=t=>{let n=0;for(const m of t.matchAll(/\[\s*(?:(\d+)\s*[x×]\s*)?(\d+)\s*marks?\s*\]/gi))n+=(+m[1]||1)*+m[2];return n};
function splitQP(P,spec){const K=marks(P,0);
 // in the specimen papers the introduction and figure are printed above the question number, so start higher up
 if(spec)K.forEach((k,i)=>{const L=linesOf(P[k.p].it).filter(l=>l.y>50&&l.y<k.y-4),o=K[i-1]?.p===k.p?K[i-1].y:0,m=L.filter(l=>l.y>o&&/marks?\s*\]/.test(l.s)).at(-1);k.top=m?m.y+12:o?k.y:55;if(!L.some(l=>l.y>k.top&&!junk(l)))k.top=k.y});
 K.forEach(k=>k.y=k.top??k.y);
 const R=spans(P,K,0);
 const Q=K.map((k,i)=>{const full=textIn(P,R[i]);return {no:k.no,r:R[i],t:full.replace(/^\d ?\d?( ?\. ?\d)? ?/,''),m:tariff(full)}});
 // a number with its own parts and no marks is the shared start of those parts
 const out=[];Q.forEach((q,i)=>{const n=Q[i+1];if(!q.m&&n&&n.no.startsWith(q.no+'.')){q.stem=1}out.push(q)});
 // a figure page before the first question belongs to it
 if(spec&&K[0]?.p>1)out[0].r=[{p:K[0].p-1,a:55,b:P[1].h-80},...out[0].r];
 const stems={};out.filter(q=>q.stem).forEach(q=>stems[q.no]=q.r);
 // figures and tables that are printed with a different question, or before the first one
 const cap=[];P.forEach((p,i)=>{if(i<1)return;linesOf(p.it.filter(x=>x.x<p.w-58)).forEach(l=>{const m=l.s.match(/^((Figure|Table) \d+)( (Figure|Table) \d+)?$/);if(m)[...l.s.matchAll(/(Figure|Table) \d+/g)].forEach(z=>cap.push({c:z[0],p:i,y:l.y}))})});
 const inR=(c,R)=>R.some(r=>r.p===c.p&&c.y>r.a&&c.y<r.b),firstP=K[0]?.p??0;
 return out.filter(q=>!q.stem).map(q=>{const refs=[...new Set([...q.t.matchAll(/(Figure|Table)s? (\d+)(?: (?:and|to) (?:(?:Figure|Table) )?(\d+))?/g)].flatMap(m=>[m[1]+' '+m[2],m[3]&&m[1]+' '+m[3]]).filter(Boolean))],see=[],pre=[];
  const main=q.no.split('.')[0];if(stems[main]&&q.no.includes('.'))pre.push(...stems[main]);
  refs.forEach(c=>{const at=cap.filter(z=>z.c===c);if(!at.length||at.some(z=>inR(z,q.r)||inR(z,pre)))return;const o=out.find(z=>at.some(y=>inR(y,z.r)));if(o){if(!see.includes(o.no))see.push(o.no)}else at.forEach(z=>{if(!pre.some(r=>r.p===z.p))pre.push({p:z.p,a:48,b:P[z.p].h-62})})});
  return {no:q.no,r:[...pre,...q.r],t:q.t,m:q.m,see}})}
function splitMS(P){const K=marks(P,1),R=spans(P,K,1),main=n=>K.findIndex(k=>k.no===n);K.forEach((k,i)=>{const j=k.no.includes('.')?main(k.no.split('.')[0]):-1;if(j>=0&&textIn(P,R[j]).length>20)R[i]=[...R[j],...R[i]]});return K.map((k,i)=>({no:k.no,r:R[i],t:textIn(P,R[i]).replace(/^\d\d\s*\d?\s*/,'')}))}
// the mark scheme entry for a question number, or null
const pair=(no,M)=>{const e=M.find(m=>m.no===no);if(e)return e.no;const [a,b]=no.split('.'),s=M.filter(m=>m.no.split('.')[0]===a);return b&&s.length===1&&!s[0].no.includes('.')||!b&&s.length===1?s[0].no:null};

// ---------- keeping the PDFs in this browser. If it won't allow that, they last until the page closes
const mem=new Map();let kept=true,db;
const open=()=>db??=new Promise((ok,no)=>{const r=indexedDB.open('aqa7552-papers',1);r.onupgradeneeded=()=>r.result.createObjectStore('papers',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>no(r.error)});
const tx=async(mode,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction('papers',mode),r=f(t.objectStore('papers'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
let list=null;
const all=async()=>{if(list)return list;let a=[];try{a=await tx('readonly',s=>s.getAll())}catch{kept=false}a.forEach(r=>mem.set(r.id,r));list=mem;tell();return list};
const put=async r=>{mem.set(r.id,r);try{await tx('readwrite',s=>s.put(r));navigator.storage?.persist?.().catch(()=>{})}catch{kept=false}tell()};
const drop=async id=>{mem.delete(id);docs.forEach((v,k)=>{if(k.startsWith(id))docs.delete(k)});try{await tx('readwrite',s=>s.delete(id))}catch{}tell()};
// how many question papers are here: the banner reads this
const tell=()=>{const n=[...mem.values()].filter(r=>r.qp).length;try{if(+(localStorage.getItem('aqa7552-pp')||0)!==n)localStorage.setItem('aqa7552-pp',n)}catch{}dispatchEvent(new Event('pp-change'))};
// another tab added or removed a paper
addEventListener('storage',e=>{if(e.key==='aqa7552-pp'&&kept){mem.clear();docs.clear();list=null}});

// ---------- pdf.js, fetched the first time a PDF is needed. The one-file copy of the site holds it in #pdfjs-src
let lib;const pdf=()=>lib??=new Promise((ok,no)=>{const s=document.createElement('script'),h=document.getElementById('pdfjs-src'),done=()=>globalThis.pdfjsLib?ok(globalThis.pdfjsLib):no(Error('pdf.js'));if(h)s.textContent=h.textContent;else{s.src='pdfjs.js';s.onload=done;s.onerror=()=>{lib=null;no(Error('pdf.js'))}}document.head.append(s);if(h)done()});
const read=async b=>(await pdf()).getDocument({data:new Uint8Array(b.slice(0)),isEvalSupported:false,verbosity:0}).promise;
const docs=new Map(),docOf=(r,k)=>{const i=r.id+k;if(!docs.has(i)){if(docs.size>5)docs.delete(docs.keys().next().value);docs.set(i,read(r[k]).then(d=>({d,c:new Map()})))}return docs.get(i)};

// ---------- drawing part of a page, straight from the PDF
const Z=2;
const pageOf=async(r,k,p)=>{const o=await docOf(r,k);if(!o.c.has(p)){if(o.c.size>7)o.c.delete(o.c.keys().next().value);o.c.set(p,(async()=>{const g=await o.d.getPage(p+1),v=g.getViewport({scale:Z}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);await g.render({canvasContext:x,viewport:v}).promise;
 // the exam paper's border, printed round each page
 if(k==='qp'){const w=c.width,h=c.height,D=x.getImageData(0,0,w,h).data,ink=(i,j)=>{const n=(j*w+i)*4;return D[n]<235};x.fillStyle='#fff';
  for(let i=0;i<w;i++){if(i>62*Z&&i<w-75*Z)continue;let m=0,z=0;for(let j=0;j<h;j++){z=ink(i,j)?z+1:0;if(z>m)m=z}if(m>h*.55)x.fillRect(i-1,0,3,h)}
  for(let j=0;j<h;j++){if(j>60*Z&&j<h-85*Z)continue;let m=0,z=0;for(let i=0;i<w;i++){z=ink(i,j)?z+1:0;if(z>m)m=z}if(m>w*.75)x.fillRect(0,j-1,w,3)}}
 const t=(await g.getTextContent()).items.map(i=>({s:clean(i.str),x:i.transform[4],y:v.height/Z-i.transform[5],w:i.width,h:i.height}));return {c,x,t,w:v.width/Z,h:v.height/Z}})())}return o.c.get(p)};
const crop=async(r,k,s,whole)=>{const g=await pageOf(r,k,s.p),L=whole?0:k==='qp'?38:14,R=whole?g.w:k==='qp'?g.w-(r.y==='Specimen'?26:56):g.w-14,a=whole?0:s.a,b=whole?g.h:Math.min(s.b,g.h);
 let c=document.createElement('canvas');const W=c.width=Math.round((R-L)*Z),H=c.height=Math.round((b-a)*Z);let x=c.getContext('2d',{willReadFrequently:true});x.drawImage(g.c,-L*Z,-a*Z);if(whole)return c;
 // the lines you'd write on aren't needed, because there's a box to type in
 x.fillStyle='#fff';if(k==='qp')g.t.forEach(i=>{if(/^[_\s]{4,}$/.test(i.s)||/^turn over|^question \d+ continues|continues on the next page|^\s*(►|\uF0D8)\s*$/i.test(i.s))x.fillRect((i.x-L-1)*Z,(i.y-a-(/_/.test(i.s)?3:11))*Z,(i.w+(/_/.test(i.s)?2:/^turn/i.test(i.s)?30:4))*Z,(/_/.test(i.s)?7:15)*Z)});
 const D=x.getImageData(0,0,W,H).data,dark=(i,j)=>{const n=(j*W+i)*4;return D[n]<200||D[n+1]<200||D[n+2]<200};
 const row=new Uint8Array(H);for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(dark(i,j)){row[j]=1;break}
 if(k==='qp'){const clear=(j,u,v)=>{if(j<0||j>=H)return true;for(let i=u;i<=v;i+=2)if(dark(i,j))return false;return true};
  for(let j=0;j<H;j++){if(!row[j])continue;let u=0;while(u<W&&!dark(u,j))u++;let v=u;while(v<W&&dark(v,j))v++;if(v-u<300*Z*.93)continue;let e=j;while(e<H&&e-j<8&&!clear(e,u,v))e++;if(e-j<7&&clear(j-3,u,v)&&clear(e+3,u,v)){for(let q=j;q<e;q++){let any=0;for(let i=0;i<W;i++)if((i<u-2||i>v+2)&&dark(i,q)){any=1;break}if(!any)row[q]=0}x.fillRect(u-2,j-1,v-u+4,e-j+2)}j=e}}
 let t=0,z=H-1;while(t<H&&!row[t])t++;while(z>t&&!row[z])z--;if(z-t<8)return null;
 let l=0,q=W-1;const col=i=>{for(let j=t;j<=z;j++)if(row[j]&&dark(i,j))return true;return false};while(l<W&&!col(l))l++;while(q>l&&!col(q))q--;
 // long empty stretches are closed up
 const keep=[];for(let j=t;j<=z;){if(row[j]){let e=j;while(e<=z&&row[e])e++;keep.push([j,e]);j=e}else{let e=j;while(e<=z&&!row[e])e++;const n=e-j;keep.push([j,j+(n>56*Z?22*Z:n)]);j=e}}
 const P=12*Z,o=document.createElement('canvas');o.width=Math.max(q-l+1,W*.72)+P*2;o.height=keep.reduce((n,[u,v])=>n+v-u,0)+P*2;const y=o.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,o.width,o.height);let n=P;for(const [u,v] of keep){y.drawImage(c,l,u,q-l+1,v-u,P,n,q-l+1,v-u);n+=v-u}return o};
// all the parts of one question or one mark scheme entry, as pictures with their text as the description
const show=async(el,r,k,e,whole)=>{el.innerHTML='<p class="sub">Opening the paper…</p>';try{const R=whole?[...new Map(e.r.map(s=>[s.p,s])).values()]:e.r,C=[];for(const s of R){const c=await crop(r,k,s,whole);if(c)C.push(c)}
 el.innerHTML='';C.forEach((c,i)=>{c.style.width=c.width/Z*1.3+'px';c.setAttribute('role','img');c.setAttribute('aria-label',i?`Part ${i+1} of the same ${k==='qp'?'question':'mark scheme'}`:e.t||'A page of the PDF');el.append(c)});if(!C.length)throw 0}catch(x){el.innerHTML='<p class="bad">This page couldn’t be opened. Remove the paper and import the PDF again.</p>'}};

// ---------- importing
const MON={2020:'November',2021:'November'},name=r=>r.y==='Specimen'?'Specimen':`${MON[r.y]||'June'} ${r.y}`,full=r=>`${name(r)}, Paper ${r.n}`;
const whole=P=>P.map((p,i)=>i?{no:'Page '+(i+1),r:[{p:i,a:30,b:p.h-20}],t:linesOf(p.it).map(l=>l.s).join('\n'),m:0,see:[]}:0).filter(Boolean);
async function take(f,say){say('Reading…');let P;const b=await f.arrayBuffer();try{const d=await read(b);P=await readPages(d,(i,n)=>say(`Reading page ${i} of ${n}…`));d.destroy()}catch(e){return {bad:e.message==='pdf.js'?'The PDF reader didn’t load. Reload the page and try again.':e.name==='PasswordException'?'This PDF is locked with a password.':'This file isn’t a PDF that can be read.'}}
 if(!P.some(p=>p.it.length))return {bad:'This PDF is a scan with no text in it, so it can’t be split into questions. Use AQA’s own copy from the links below.'};
 const a=about(P);if(!a.ok||!a.y)return {bad:'This doesn’t look like an AQA 7552 question paper or mark scheme.'};
 await all();const id=(a.y==='Specimen'?'specimen':a.y)+'-'+a.n,old=mem.get(id),r={...(old||{id,y:a.y,n:a.n})};let note='';
 if(a.kind==='ms'){r.ms=b;r.M=splitMS(P);if(r.M.length<3)r.M=whole(P)}
 else{r.qp=b;r.Q=splitQP(P,a.y==='Specimen');const m=r.Q.reduce((n,q)=>n+q.m,0),w=a.n===1?120:80;if(r.Q.length<5){r.Q=whole(P);note='The questions couldn’t be separated, so it’s shown page by page.'}else note=`${r.Q.length} questions, ${m} marks.`+(m===w?'':` AQA’s total is ${w}, so check a question’s whole page if something looks missing.`)}
 docs.delete(id+(a.kind==='ms'?'ms':'qp'));await put(r);
 if(r.Q&&r.M){const n=r.Q.filter(q=>!pair(q.no,r.M)).length;if(n)note+=` ${n} question${n>1?'s':''} had no clear match in the mark scheme. You can pick it yourself on the question.`}
 return {r,ms:a.kind==='ms',note}}

// ---------- pages. S.ppa holds the written answer, the mark and any corrections for each question, so Back up covers them
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let get=()=>({}),save=()=>{},PIVOT=()=>'';
const num=n=>n.replace(/^0/,''),key=(r,q)=>r.id+':'+q.no,ans=(r,q)=>get()[key(r,q)]||{},set=(r,q,o)=>{const a=get(),k=key(r,q);a[k]={...a[k],...o};save()};
const msOf=(r,q)=>{if(!r.M)return null;const o=ans(r,q).ms,n=o??pair(q.no,r.M);return r.M.find(m=>m.no===n)||null};
const lessonOf=(r,q)=>{const o=ans(r,q).l;if(o!=null)return o;if(/^Page/.test(q.no))return '';const m=r.M?.find(m=>m.no===pair(q.no,r.M))?.t||'';if(q.lk!==m.length){q.lk=m.length;try{q.l=globalThis.PPMATCH?.(q.t,r.n,m)||''}catch{q.l=''}}return q.l};
const marked=r=>r.Q.filter(q=>ans(r,q).m!=null),done=(r,q)=>ans(r,q).m!=null;
const order=()=>[...mem.values()].sort((a,b)=>(b.y==='Specimen'?0:b.y)-(a.y==='Specimen'?0:a.y)||a.n-b.n);

function question(el,r,q,o={}){const A=ans(r,q),les=lessonOf(r,q),L_=L.find(l=>l.id===les);
 el.innerHTML=`<div class="task ppq"><p class="sub pph"><span>${o.from?`<a href="#past-${r.id}">${esc(full(r))}</a>, question ${num(q.no)}`:/^Page/.test(q.no)?q.no:'Question '+num(q.no)}</span>${q.m?`<span>${q.m} mark${q.m>1?'s':''}</span>`:''}</p><div class="ppi"></div>${q.see?.length?`<div class="bar">${q.see.map(n=>`<button data-see="${n}">Show question ${num(n)}, which has the figure</button>`).join('')}</div><div class="ppi" data-seen></div>`:''}
 <label class="sub" for="ppa">Your answer</label><textarea id="ppa" spellcheck="true"></textarea><div class="bar"><button class="go" data-a="ms">Show mark scheme</button>${o.next?'<button data-a="next">Next question</button>':''}</div><div class="ppm" hidden></div>
 <details class="ppf"><summary>Something wrong with this question?</summary><div class="bar"><button data-a="page">Show the whole page</button></div>${r.M?`<label>Mark scheme entry<select data-s="ms"><option value="">None</option>${r.M.map(m=>`<option value="${m.no}">${num(m.no)}</option>`).join('')}</select></label>`:''}<label>Lesson it belongs to<select data-s="l"><option value="">None</option>${[1,2].map(n=>`<optgroup label="Paper ${n}">${L.filter(l=>l.n===n).map(l=>`<option value="${l.id}">${esc(l.t)}</option>`).join('')}</optgroup>`).join('')}</select></label></details></div>`;
 const $=s=>el.querySelector(s),t=$('textarea'),M=$('.ppm'),go=$('[data-a=ms]');t.value=A.a||'';t.oninput=()=>set(r,q,{a:t.value});
 let big=false;const img=()=>show($('.ppi'),r,'qp',q,big);img();
 $('[data-a=page]').onclick=e=>{big=!big;e.target.textContent=big?'Show only the question':'Show the whole page';img();if(!M.hidden)scheme()};
 el.querySelectorAll('[data-see]').forEach(b=>b.onclick=()=>show($('[data-seen]'),r,'qp',r.Q.find(x=>x.no===b.dataset.see)));
 const scheme=()=>{const m=msOf(r,q),now=ans(r,q).m;M.hidden=false;go.textContent='Hide mark scheme';
  M.innerHTML=!r.M?`<p>The mark scheme for ${esc(full(r))} isn’t imported yet.</p><a class="btn go" href="#past">Import it</a>`:!m?'<p>No mark scheme entry was matched. Pick it under “Something wrong with this question?”</p>':`<h4>AQA mark scheme</h4><div class="ppi"></div>`;
  if(!m&&r.M)$('.ppf').open=true;if(m)show(M.querySelector('.ppi'),r,'ms',m,big);
  if(m&&q.m){const d=document.createElement('div');d.className='ppg7';d.innerHTML=`<p>What mark does your answer get?</p><div class="bar">${[...Array(q.m+1).keys()].map(i=>`<button aria-pressed="${i===now}">${i}</button>`).join('')}</div>`;M.append(d);d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{set(r,q,{m:i});d.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',j===i));o.mark?.()})}};
 go.onclick=()=>{if(M.hidden)scheme();else{M.hidden=true;go.textContent='Show mark scheme'}};if(o.next)$('[data-a=next]').onclick=o.next;
 const s=$('[data-s=ms]'),l=$('[data-s=l]');if(s){s.value=msOf(r,q)?.no||'';s.onchange=()=>{set(r,q,{ms:s.value});scheme()}}l.value=L_?les:'';l.onchange=()=>set(r,q,{l:l.value})}

function dots(el,Q,at,go){el.innerHTML=Q.map(({r,q,t},i)=>`<button class="${done(r,q)?'done':''}"${i===at?' aria-current="true"':''} aria-label="${t}${done(r,q)?', marked':''}">${esc(num(q.no).replace('Page ',''))}</button>`).join('');el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>go(i))}

async function home(main){main.innerHTML=`<h2>Exam</h2>${PIVOT()}<section class="blk ppd"><h3>Import past papers</h3><p>Download a question paper and its mark scheme from AQA with the links below, then choose both files here. Your PDFs stay in this browser and are never uploaded.</p><div class="bar"><button class="go" id="ppb">Choose PDFs</button><span class="sub">or drop them here. You can pick several at once.</span></div><input type="file" accept="application/pdf,.pdf" multiple hidden><ul class="ppr" aria-live="polite"></ul></section><div id="ppt"></div><div id="pplinks"></div>`;
 const box=main.querySelector('.ppd'),f=main.querySelector('input'),out=main.querySelector('.ppr');globalThis.PPLINKS?.(main.querySelector('#pplinks'));
 const tiles=async()=>{await all();const t=main.querySelector('#ppt');if(!t)return;const R=order();t.innerHTML=(kept?'':'<p class="bad">This browser isn’t letting the site keep files, so papers will be gone when you close this page.</p>')+(R.length?`<div class="ppl"><h3>Your papers</h3><div class="ppc">${R.map(r=>{if(!r.qp)return `<div><b>${esc(full(r))}</b><span class="sub">Mark scheme only. Import the question paper too.</span><button data-x="${r.id}">Remove</button></div>`;const m=marked(r),n=m.reduce((a,q)=>a+ans(r,q).m,0);return `<div><a href="#past-${r.id}"><b>${esc(full(r))}</b><span class="sub">${m.length} of ${r.Q.length} marked${m.length?`, ${n} out of ${m.reduce((a,q)=>a+q.m,0)}`:''}</span>${r.M?'':'<span class="sub">No mark scheme yet</span>'}</a><button data-x="${r.id}">Remove</button></div>`}).join('')}</div></div>`:'');
  t.querySelectorAll('[data-x]').forEach(b=>{b.setAttribute('aria-label','Remove '+full(mem.get(b.dataset.x)));b.onclick=async()=>{if(b.dataset.c){await drop(b.dataset.x);tiles()}else{b.dataset.c=1;b.textContent='Press again to remove';setTimeout(()=>{delete b.dataset.c;b.textContent='Remove'},4000)}}})};
 let busy=Promise.resolve();const add=F=>[...F].forEach(x=>{const li=document.createElement('li');li.innerHTML=`<b>${esc(x.name)}</b> <span>Waiting…</span>`;out.append(li);const s=li.lastChild;busy=busy.then(async()=>{let v;try{v=await take(x,m=>s.textContent=m)}catch(e){v={bad:'Something went wrong reading this file.'}}if(v.bad){s.className='bad';s.textContent=v.bad}else{s.className='good';s.textContent=`${full(v.r)} ${v.ms?'mark scheme':'question paper'} added. ${v.note}`}await tiles()})});
 main.querySelector('#ppb').onclick=()=>f.click();f.onchange=()=>{add(f.files);f.value=''};
 box.ondragover=e=>{e.preventDefault();box.classList.add('on')};box.ondragleave=e=>{if(!box.contains(e.relatedTarget))box.classList.remove('on')};box.ondrop=e=>{e.preventDefault();box.classList.remove('on');add(e.dataTransfer.files)};
 await tiles()}

async function paperPage(main,id){main.innerHTML=`<h2>Exam</h2>${PIVOT()}<div id="ppp"></div>`;const h=main.querySelector('#ppp');await all();if(!h.isConnected)return;const r=mem.get(id);
 if(!r?.qp){h.innerHTML='<section class="blk"><h3>This paper isn’t in this browser</h3><div class="bar"><a class="btn go" href="#past">Import past papers</a></div></section>';return}
 const Q=r.Q.map(q=>({r,q,t:/^Page/.test(q.no)?q.no:'Question '+num(q.no)}));let at=Math.max(0,r.Q.findIndex(q=>!done(r,q)));
 h.innerHTML=`<section class="tasks in"><h3><span>${esc(full(r))}</span><small class="sub" id="ppx"></small></h3><div class="dots"></div><div id="ppo"></div></section><a class="btn" href="#past">All past papers</a>`;
 const head=()=>{const m=marked(r);h.querySelector('#ppx').textContent=m.length?`${m.reduce((a,q)=>a+ans(r,q).m,0)} out of ${m.reduce((a,q)=>a+q.m,0)} so far`:'';dots(h.querySelector('.dots'),Q,at,go)},go=i=>{at=i;head();question(h.querySelector('#ppo'),r,Q[i].q,{mark:head,next:i<Q.length-1?()=>{go(i+1);h.scrollIntoView({block:'start'})}:null})};go(at)}

// the questions that belong to one lesson, at the end of it
async function lesson(el,id){if(!el)return;await all();if(!el.isConnected)return;const Q=order().filter(r=>r.qp).flatMap(r=>r.Q.filter(q=>lessonOf(r,q)===id).map(q=>({r,q,t:`${full(r)}, question ${num(q.no)}`})));if(!Q.length)return;
 el.innerHTML=`<section class="tasks"><h3>Past paper questions<small class="sub"></small></h3><div class="dots"></div><div></div></section>`;let at=Math.max(0,Q.findIndex(({r,q})=>!done(r,q)));const s=el.firstChild,head=()=>{s.querySelector('small').textContent=`${Q.filter(({r,q})=>done(r,q)).length} of ${Q.length} marked`;const d=s.querySelector('.dots');dots(d,Q,at,go);d.querySelectorAll('button').forEach((b,i)=>b.textContent=i+1)},go=i=>{at=i;head();question(s.lastChild,Q[i].r,Q[i].q,{from:1,mark:head,next:i<Q.length-1?()=>{go(i+1);s.scrollIntoView({block:'start'})}:null})};
 // nothing is drawn until the reader gets near it
 head();const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();go(at)}},{rootMargin:'600px'});io.observe(el)}

all();
globalThis.PAPERS={use(g,s,p){get=g;save=s;PIVOT=p},render:(main,h)=>h.startsWith('past-')?paperPage(main,h.slice(5)):home(main),lesson};
})();
