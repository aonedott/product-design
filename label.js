// Copyright (C) 2026 aonedott. SPDX-License-Identifier: GPL-3.0-or-later
// Label: name the parts of each process while it moves. Load it after make.js, whose drawings it shares. Exposes window.LABEL.
window.LABEL=(()=>{
const c=x=>Math.min(1,Math.max(0,x||0)),S=(x,a,b)=>{const t=c((x-a)/(b-a));return t*t*(3-2*t)},l=(a,b,t)=>a+(b-a)*c(t),f=n=>(+n).toFixed(1);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((x,i)=>Math.round(l(x,B[i],t)).toString(16).padStart(2,'0')).join('')};
const ST='url(#mkSt)',SV='url(#mkSv)',DK='url(#mkDk)',WD='url(#mkWd)',WH='url(#mkWh)',SA='url(#mkSa)',HO='url(#mkHo)',CU='url(#mkCu)',PO='url(#mkPo)',LQ='url(#mkLq)',ZN='url(#mkZn)',VOID='#0b0e10';
const steel='#93a3b0',hot='#ff7a2f',wt='#ffd98a';
const heatc=v=>v<.6?mix(steel,'#d8401f',v/.6):v<1?mix('#d8401f','#ff8a2f',(v-.6)/.4):mix('#ff8a2f','#fff0b0',(v-1)/.3);
const RAW=(x,y,w,h,q,e='')=>`<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0,w))}" height="${f(Math.max(0,h))}" fill="${q}" ${e}/>`,
// big solid parts get a lit top edge, a shaded bottom edge and, when they stand on the bench, a contact shadow
MAT=new Set([ST,SV,DK,WD,WH,CU,ZN]),
R=(x,y,w,h,q,e='')=>{if(e||!MAT.has(q)||w<13||h<9)return RAW(x,y,w,h,q,e);const foot=Math.abs(y+h-346)<1.5&&w>24?E(x+w/2,349,w*.6,9,'url(#mkSh)'):'';return foot+RAW(x,y,w,h,q)+`<path d="M${f(x)} ${f(y+1.2)}H${f(x+w)}" stroke="#fff" stroke-opacity=".42" stroke-width="2.4"/><path d="M${f(x+1)} ${f(y+2)}V${f(y+h)}" stroke="#fff" stroke-opacity=".14" stroke-width="2"/><path d="M${f(x)} ${f(y+h-1.5)}H${f(x+w)}M${f(x+w-1)} ${f(y+2)}V${f(y+h)}" stroke="#000" stroke-opacity=".3" stroke-width="3"/>`},
C=(x,y,r,q,e='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0,r))}" fill="${q}" ${e}/>`,
E=(x,y,a,b,q,e='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0,a))}" ry="${f(Math.max(0,b))}" fill="${q}" ${e}/>`,
P=(d,q='none',s='none',w=0,e='')=>{if(s==='none'&&MAT.has(q)){s='#0a141b';w=1.6;e+=' stroke-opacity=".55" stroke-linejoin="round"'}return `<path d="${d}" fill="${q}" stroke="${s}" stroke-width="${w}" ${e}/>`},
G=(t,s)=>`<g transform="${t}">${s}</g>`,O=(o,s)=>o<=0?'':`<g opacity="${f(c(o)*10)/10}">${s}</g>`,
N=(x1,y1,x2,y2,s,w=3,e='')=>`<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${s}" stroke-width="${w}" fill="none" ${e}/>`,
at=(x,y,s,r=0)=>G(`translate(${f(x)} ${f(y)})${r?` rotate(${f(r)})`:''}`,s),
D=(v,s,dx=0,dy=-46)=>v<=0?'':`<g opacity="${f(c(v*1.6))}" transform="translate(${f(dx*(1-c(v)))} ${f(dy*(1-c(v)))})">${s}</g>`,
rep=(n,g)=>Array.from({length:n},(_,i)=>g(i,i/n)).join(''),
clip=(id,d,s)=>`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`,
aura=(x,y,r,o=1,b=0)=>o<=0?'':C(x,y,r,b?'url(#mkGb)':'url(#mkGl)',`opacity="${f(c(o)*10)/10}"`),
glow=(x,y,r,q)=>aura(x,y,r*6,.8,q)+aura(x,y,r*2.2,1,q)+C(x,y,r*.5,'#fff'),
sparks=(x,y,t,n=12)=>rep(n,(i,k)=>{const q=(t*1.6+k)%1,a=i*2.4;const X=x+Math.cos(a)*q*76,Y=y-Math.abs(Math.sin(a))*q*46+q*q*80;return N(X,Y,X-Math.cos(a)*9*(1-q),Y+4-q*12,i%3?wt:'#fff',2.2*(1-q)+.5,'stroke-linecap="round"')}),
steam=(x,y,w,t,q='#fff',o=.3,n=7)=>rep(n,(i,k)=>{const z=(t*.45+k)%1;return C(x+w*((i*.37)%1)+Math.sin(z*4+i)*7,y-z*78,10+z*24,q==='#fff'?'url(#mkSm)':q,`opacity="${f(Math.min(1,(1-z)*o*(q==='#fff'?2.4:1))*10)/10}"`)}),
rays=(x,y,w,t)=>rep(6,i=>{const q=(t*.8+i/6)%1,X=x+w*(i+.5)/6;return P(`M${f(X)} ${f(y-q*10)}q8 -9 0 -18t0 -18`,'none','#ff6a4a',3.5,`opacity="${f((1-q)*10)/10}"`)}),
arr=(x,y,a,q='#fff',o=.9)=>at(x,y,P('M0 0V-22M-8 -9L0 1L8 -9','none',q,4,`opacity="${o}"`),a),
bolt=(x,y,q='#ffd23f')=>P(`M${x} ${y-16}l-10 18h8l-4 15l15 -21h-8l6 -12z`,q),
pour=(x,y,y2,w,t,q=hot)=>aura(x,y2,w*4.2,.8)+P(`M${x} ${y}V${y2}`,'none',q,w)+P(`M${x} ${y}V${y2}`,'none','#ffe9a8',w*.45)+P(`M${x-w*.18} ${y}V${y2}`,'none','#fff3',w*.3,`stroke-dasharray="14 9" stroke-dashoffset="${f(-t*120)}"`),
ladle=(x,y,r,q=hot)=>at(x,y,aura(-10,-30,64,.75)+P('M-46 -30H26V-4q0 26 -36 26t-36 -26z',DK)+P('M-40 -22V-4q0 14 12 19','none','#fff4',4)+E(-10,-29,34,6,'#ffcf6a')+E(-10,-28,24,3.4,'#fff3c4')+R(-130,-29,88,9,DK),r),
gear=(x,y,r,a,q,n=10)=>at(x,y,C(0,0,r,q)+C(0,0,r*.93,'none',`stroke="#fff" stroke-opacity=".28" stroke-width="${f(r*.06+1)}"`)+C(0,0,r*.62,'#0002')+rep(n,i=>G(`rotate(${i*360/n})`,RAW(-2.5,-r,5,r*.32,'#0006')))+C(0,0,r*.26,'#e8eef2')+C(0,0,r*.13,'#1a2228'),a),
grains=(x,y,n,q,s=5)=>rep(n,i=>C(x+((i*37)%60)-30,y-((i*23)%22),s,q)),
// a chuck seen from the side: body, three jaws (two show) and streaks that run while it turns
chuck=(x,y,h,a)=>R(x,y-h,34,h*2,SV)+(a?rep(4,i=>RAW(x,y-h+((i/4+a/900)%1)*h*2,34,3,'#0004')):'')+R(x+34,y-h*.78,20,h*.42,ST)+R(x+34,y+h*.36,20,h*.42,ST)+R(x+34,y-9,12,18,DK),
tag=(x,y,s)=>`<text x="${x}" y="${y}" font-size="15" fill="#fff" stroke="#000b" stroke-width="3.5" paint-order="stroke" text-anchor="middle">${s}</text>`,
barrel=(x,y,w,h)=>R(x,y,w,h,ST)+R(x,y+h*.24,w,h*.52,VOID);
const bench=RAW(0,346,640,54,'url(#mkBe)')+rep(5,i=>N(0,356+i*10,640,356+i*10,'#0003',1.4))+rep(6,i=>N(60+i*110,346+(i%3)*10,60+i*110,356+(i%3)*10,'#0004',1.6))+RAW(0,345,640,3,'#ffd9a4','opacity=".5"');
const wall=RAW(0,0,640,346,'url(#mkBg)')+C(320,40,330,'url(#mkLa)')+bench;
const defs=(()=>{const g=(id,...s)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${s.map(([o,q])=>`<stop offset="${o}" stop-color="${q}"/>`).join('')}</linearGradient>`,h=(id,...s)=>g(id,...s).replace('x2="0" y2="1"','x2="1" y2="0"');
return `<defs>${g('mkBg',[0,'#33505f'],[1,'#141d23'])}${g('mkBe',[0,'#8a5c34'],[.25,'#6b4526'],[1,'#2c1b0e'])}${g('mkSt',[0,'#f1f6f9'],[.1,'#c3d0d9'],[.5,'#8fa3b1'],[.9,'#5a6c79'],[1,'#44535e'])}${h('mkSv',[0,'#4e5e69'],[.2,'#cfdae1'],[.34,'#fbfdfe'],[.6,'#9db0bd'],[1,'#43525c'])}${g('mkDk',[0,'#3f8fae'],[.5,'#2a6a85'],[1,'#15394a'])}${g('mkHo',[0,'#fff1b8'],[.3,'#ffc04d'],[.7,'#ff7f27'],[1,'#e8481a'])}${g('mkCu',[0,'#ffd2a6'],[.3,'#e39a63'],[1,'#8a4a22'])}${g('mkPo',[0,'#a8daff'],[.35,'#4ba6f5'],[1,'#175fae'])}${g('mkLq',[0,'#5fb6ee'],[1,'#17507f'])}${g('mkZn',[0,'#f4f8fa'],[1,'#a3b1ba'])}
<radialGradient id="mkGl"><stop offset="0" stop-color="#fff6d0"/><stop offset=".25" stop-color="#ffc45a" stop-opacity=".75"/><stop offset=".6" stop-color="#ff7a22" stop-opacity=".22"/><stop offset="1" stop-color="#ff5a10" stop-opacity="0"/></radialGradient><radialGradient id="mkGb"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#a9e2ff" stop-opacity=".8"/><stop offset=".6" stop-color="#3aa0ff" stop-opacity=".22"/><stop offset="1" stop-color="#1478ff" stop-opacity="0"/></radialGradient><radialGradient id="mkSm"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="mkSh"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><radialGradient id="mkLa"><stop offset="0" stop-color="#ffe9c4" stop-opacity=".3"/><stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/></radialGradient>
<pattern id="mkWd" width="80" height="26" patternUnits="userSpaceOnUse"><rect width="80" height="26" fill="#dba163"/><path d="M0 9q20 3 40 0t40 0M0 18q20 -2 40 0t40 0" fill="none" stroke="#fff3" stroke-width="1.2"/><path d="M0 5q20 3 40 0t40 0M0 14q20 -3 40 0t40 0M0 22q20 2 40 0t40 0" fill="none" stroke="#00000026" stroke-width="1.6"/></pattern>
<pattern id="mkWh" width="26" height="80" patternUnits="userSpaceOnUse"><rect width="26" height="80" fill="#b47a42"/><path d="M9 0q3 20 0 40t0 40M18 0q-2 20 0 40t0 40" fill="none" stroke="#fff2" stroke-width="1.2"/><path d="M5 0q3 20 0 40t0 40M14 0q-3 20 0 40t0 40M22 0q2 20 0 40t0 40" fill="none" stroke="#0000002e" stroke-width="1.6"/></pattern>
<pattern id="mkSa" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#c69c5b"/><g fill="#7a5a2a88"><circle cx="7" cy="9" r=".9"/><circle cx="19" cy="6" r=".9"/><circle cx="12" cy="19" r="1"/><circle cx="1" cy="12" r=".8"/></g><g fill="#0003"><circle cx="4" cy="5" r="1.5"/><circle cx="14" cy="3" r="1.2"/><circle cx="9" cy="13" r="1.6"/><circle cx="18" cy="16" r="1.4"/></g><g fill="#fff3"><circle cx="16" cy="9" r="1.2"/><circle cx="4" cy="17" r="1.2"/></g></pattern></defs>`})();
// ---------- the models. d(p,t) draws one moment, p from 0 to 1. Label: [name, point or point(v,p,t), badge x, badge y, what it does]
const M=[],vs=new Map(),TX=/<text[^>]*>.*?<\/text>/g;
const add=(id,n,g,l,sec,lab,cap,d,o)=>M.push({id,n,g,l,sec,lab,cap,d,...o});
// Drawings shared with the Make game. K is the timeline: [p, steps done]
const mk=(id,job,n,g,l,sec,K,lab,cap)=>{const j=window.MAKE.jobs.find(x=>x.id===job),N=j.steps.length,V=p=>{let i=1;while(i<K.length-1&&p>K[i][0])i++;const [a,u]=K[i-1],[b,w]=K[i],k=u+(w-u)*c((p-a)/(b-a||1));return j.steps.map((_,q)=>Math.min(1,Math.max(0,k-q)))};
 add(id,n,g,l,sec,lab.map(a=>typeof a[1]==='function'?[a[0],(p,t)=>a[1](V(p),t,p),...a.slice(2)]:a),cap,(p,t)=>j.draw(V(p),t).replace(TX,''),{job})};
const turnBy=(x,y,cx,cy,a)=>{const r=a*Math.PI/180,q=Math.cos(r),s=Math.sin(r);return [cx+(x-cx)*q-(y-cy)*s,cy+(x-cx)*s+(y-cy)*q]};
// ---- forming metal
mk('pressforming','pressform','Press forming','Metal','metal-forming',10,[[0,3],[.15,3],[.55,4],[.66,4],[.92,5],[1,5]],[
['Punch',v=>[340,110+(v[4]>0?-16:c(v[3])*100)],470,70,'Pushes the sheet down into the die.'],
['Die',[150,290],60,320,'Sets the outside shape.'],
['Sheet metal',v=>v[4]>0?[222,216]:[l(224,224,1),l(217,264,c(v[3]))],60,140,'Starts flat and becomes the part.'],
['Blank holder',v=>v[4]>0?null:[490,200],585,150,'Presses on the edge of the sheet so it doesn’t wrinkle.'],
['Hydraulic press',[270,17],150,50,'Gives the force that drives the punch.']],
[[0,'A flat sheet lies over the die and its edges are held down.'],[.15,'The press forces the punch down and the sheet takes the 3D shape.'],[.66,'The punch lifts, the part comes out and the waste edge is trimmed off.']]);
mk('spinning','spinning','Spinning','Metal','metal-forming',10,[[0,3],[.12,3],[.22,4],[.85,5],[1,5]],[
['Former',[280,190],280,40,'Solid shape that sets the inside of the part.'],
['Sheet metal disc',v=>[368,l(84,136,c(v[4]))],450,50,'Flat sheet that ends up as the part.'],
['Roller tool',v=>{if(v[3]<.999)return null;const d=c(v[4]),q=[[384,318],[330,304],[270,308],[212,310]],i=Math.min(2,Math.floor(d*3)),k=d*3-i;return [l(q[i][0],q[i+1][0],k),l(q[i][1],q[i+1][1],k)+4]},300,372,'Presses the spinning metal down onto the former.'],
['Lathe chuck',[123,170],150,50,'Grips the former and turns it.'],
['Tailstock',[540,260],600,372,'Pushes the disc against the former so it can’t slip.']],
[[0,'A metal disc is clamped against a former on a lathe.'],[.12,'Both spin while a roller presses on the disc.'],[.85,'The metal has flowed over the former to make a round, hollow shape.']]);
mk('deepdraw','deepdraw','Cupping and deep drawing','Metal','metal-forming',11,[[0,2],[.15,2],[.4,3],[.5,3],[.86,4],[1,4]],[
['Punch',[340,60],450,40,'Pushes the blank through the die. Its rounded corners stop the metal tearing.'],
['Blank holder',[200,166],60,120,'Presses on the edge of the sheet so it doesn’t wrinkle.'],
['Die',[150,290],60,320,'Ring that sets the outside of the cup.'],
['Blank',v=>[278-l(150,l(60,8,v[3]),v[2])+4,188],60,220,'Flat disc that the cup is made from.'],
['Drawn cup',v=>{const y=c(v[2])*50+c(v[3])*92;return y<16?null:[346,195+y]},580,320,'Seamless, with no join to leak.']],
[[0,'A flat blank is held between the holder and the die.'],[.15,'The punch pushes it through the die to make a cup.'],[.5,'Pushing it deeper makes a longer tube with no seam.']]);
mk('dropforge','dropforge','Drop forging','Metal','metal-forming',11,[[0,1],[.1,1],[.25,2],[.33,2],[.75,3],[1,3]],[
['Top die',v=>[225,75+fallY(v)],90,120,'Has half the shape. It hits the billet so the metal fills both halves.'],
['Hot billet',v=>v[2]>0?[320,264]:[l(150,320,v[1])+20,l(246,248,v[1])-60*Math.sin(c(v[1])*Math.PI)],560,200,'Red hot metal is soft enough to be shaped.'],
['Bottom die',[225,325],80,372,'Has the other half of the shape. It stays still.'],
['Hammer',v=>[336,8+fallY(v)],480,40,'Drops the top die with a lot of force.'],
['Flash',v=>v[2]<.35?null:[392+36*c(v[2]),267],560,290,'Extra metal that squeezes out. It is trimmed off.']],
[[0,'A red hot billet is put on the bottom die.'],[.33,'The hammer drops the top die onto it, again and again.'],[.75,'Metal fills the shape. The extra has squeezed out as flash.']]);
function fallY(v){return v[2]>=1?0:v[2]>0?Math.abs(Math.sin(c(v[2])*3*Math.PI))*118:0}
mk('sandcast','sandcast','Sand casting','Metal','metal-forming',12,[[0,9],[.16,10],[.24,10],[.68,11],[.84,11],[1,11.45]],[
['Runner (pour here)',v=>[266,130-105*c(1-v[9])],190,30,'Channel that lets the metal in.'],
['Riser',v=>[374,130-105*c(1-v[9])],470,40,'Lets air out, and shows when the mould is full.'],
['Cope (top box)',v=>[121,190-105*c(1-v[9])],45,150,'Holds the upper half of the sand.'],
['Drag (bottom box)',[121,290],45,330,'Holds the lower half of the sand.'],
['Mould cavity',[320,236],590,240,'Space left by the pattern. The metal takes its shape.'],
['Green sand',[470,290],590,330,'Damp sand that packs firm and stands up to molten metal.']],
[[0,'A pattern has left its shape in the sand. The two boxes are closed.'],[.24,'Molten metal is poured down the runner until it shows in the riser.'],[.84,'It cools, the sand is broken away and the extra metal is cut off.']]);
mk('diecast','diecast','Die casting','Metal','metal-forming',12,[[0,0],[.14,1],[.32,2],[.4,3],[.62,4],[.88,5],[1,5]],[
['Fixed die',[230,100],110,50,'Half of the steel mould. It is used again and again.'],
['Moving die',v=>[420+dieX(v),310],600,340,'Opens to let the part out.'],
['Shot chamber',[80,232],50,180,'Holds the right amount of metal for one part.'],
['Ram',v=>[28+l(50,170,v[2]),251],50,330,'Forces the metal in at high pressure.'],
['Molten metal',v=>v[1]<.3||v[4]>0?null:v[2]>.5?[317,150]:[l(86,206,v[2])+110,256],300,30,'Fills the die fast, so it copies fine detail.'],
['Ejector pins',v=>[440+dieX(v)-56*S(v[4],.6,.8),188],590,120,'Push the part out once it is solid.']],
[[0,'The die closes and a measured shot of molten aluminium is ladled in.'],[.32,'A ram forces it into the steel die at high pressure.'],[.62,'It cools quickly, the die opens and pins push the part out.']]);
function dieX(v){return (1-c(v[0]))*90+S(v[4],0,.6)*90}
mk('investment','investment','Investment casting','Metal','metal-forming',12,[[0,.6],[.05,1],[.25,2],[.5,3],[.55,3],[.82,4],[.9,4],[1,5]],[
['Wax pattern',v=>v[2]>.12?null:[322,190],520,120,'Exact copy of the part. A new one is needed every time.'],
['Ceramic shell',v=>v[1]<.3||v[4]>.4?null:turnBy(283,190,320,200,v[2]>0?180*S(v[2],0,.14)*(1-S(v[3],0,.14)):0),190,60,'Sets hard round the wax and copies every detail.'],
['Molten metal',v=>v[3]<.4?null:[322,232],540,230,'Fills the hollow the wax left.'],
['Heater',[410,369],560,330,'Melts the wax so it drains out.']],
[[0,'A wax copy of the part is dipped in ceramic again and again.'],[.25,'Heating melts the wax out, which leaves a hollow shell.'],[.55,'Metal is poured in. The shell is broken off to show the part.']]);
// ---- joining metal
const wx=v=>l(130,510,v[3]);
mk('mig','mig','MIG welding','Joining','metal-joining',11,[[0,3.12],[1,3.88]],[
['Wire electrode',(v)=>[wx(v),254],470,370,'Makes the arc, and melts to fill the joint.'],
['Gas shield',v=>[wx(v)-31,262],60,200,'Keeps air off the hot metal so it doesn’t oxidise.'],
['Nozzle',v=>[wx(v)-10,186],110,110,'Guides the wire and the gas to the joint.'],
['Weld pool',v=>[wx(v),284],320,370,'Melted metal that joins the parts when it goes solid.'],
['Earth clamp',[92,274],60,350,'Completes the circuit so the arc can form.']],
[[0,'A wire feeds through the torch and strikes an arc with the work.'],[.35,'The wire melts and fills the joint.'],[.65,'Inert gas keeps air away from the hot metal.']]);
mk('tig','tig','TIG welding','Joining','metal-joining',11,[[0,3.12],[1,3.88]],[
['Tungsten electrode',v=>[wx(v)-6,247],90,130,'Makes the arc. It doesn’t melt.'],
['Filler rod',v=>[wx(v)+110,232],500,60,'Adds metal to the joint. It is fed in by hand.'],
['Argon gas shield',v=>[wx(v)-31,266],60,220,'Keeps air off the hot metal so it doesn’t oxidise.'],
['Weld pool',v=>[wx(v),285],400,370,'Melted metal that joins the parts when it goes solid.']],
[[0,'An arc jumps from a tungsten electrode that doesn’t melt.'],[.35,'A separate filler rod is dipped into the pool if it is needed.'],[.65,'Argon shields the weld, so there is no flux and no spatter.']]);
mk('spot','spot','Spot welding','Joining','metal-joining',9,[[0,1],[.2,2],[.28,2],[.68,3],[.92,3.92],[1,3.92]],[
['Copper electrode',v=>[332,90+l(-56,0,v[1])],440,90,'Squeezes the sheets and carries the current to one spot.'],
['Sheet metal',[120,190],60,130,'Two sheets that overlap.'],
['Weld nugget',v=>v[2]<.3?null:[320,200],200,110,'Melted spot that joins the sheets when it goes solid.'],
['Current',[560,270],605,310,'Heats the spot, because the metal resists it.']],
[[0,'Two sheets overlap between copper electrodes.'],[.28,'The electrodes squeeze and a large current flows. Resistance heats one spot until the sheets fuse.'],[.68,'The pressure stays on while the spot goes solid.']]);
mk('braze','braze','Brazing and soldering','Joining','metal-joining',11,[[0,1],[.22,2],[.48,3],[.92,3.97],[1,3.97]],[
['Filler rod',v=>v[2]<.999?null:[l(520,424,v[3])+45,l(150,246,v[3])-50],590,60,'Melts and runs into the joint. The parts don’t melt.'],
['Flux',v=>v[1]<.15?null:[430,213],330,120,'Stops oxide forming and helps the filler flow.'],
['Joint gap',[340,265],180,190,'Narrow, so the melted filler is drawn along it.'],
['Heat',v=>v[2]>0?[246,334]:null,170,375,'Warms the parts, which then melt the filler.'],
['Parent metal (not melted)',[125,294],50,230,'The parts being joined. They stay solid.']],
[[0,'The joint is cleaned and coated in flux.'],[.22,'Heat the metal, not the filler.'],[.48,'The filler melts and capillary action pulls it into the gap.']]);
mk('rivet','rivet','Pop riveting','Joining','metal-joining',9,[[0,1.4],[.12,2],[.28,3],[.36,3],[.78,4],[1,4]],[
['Mandrel (pin)',v=>v[3]>.9?null:[320,70],200,60,'Pulls back into the tail so it spreads, then snaps off.'],
['Rivet body',v=>v[1]<.5?null:[297,183],200,130,'Fills the hole and holds the sheets together.'],
['Sheets to join',[110,200],50,140,'Need a hole drilled through both.'],
['Bulge that grips',v=>v[3]<.4?null:[334+12*v[3],246],560,300,'Forms at the back, so you only need access to the front.'],
['Rivet gun',v=>v[2]<.9?null:[430,120-90*S(v[3],.86,1)],585,60,'Grips the pin and pulls it.']],
[[0,'A rivet goes through a hole drilled in both sheets.'],[.36,'The gun pulls the mandrel up.'],[.78,'The back has bulged out to grip and the mandrel has snapped off.']]);
// ---- cutting
mk('milling','milling','Milling','Cutting','wasting',10,[[0,2],[.1,3],[.95,4],[1,4]],[
['Rotating cutter',[302,190],180,120,'Spins and cuts metal away.'],
['Workpiece',v=>[l(-145,90,v[3])+240,285],60,200,'Clamped so it can’t move.'],
['Machine table',v=>[l(-145,90,v[3])+260,319],80,375,'Moves the work past the cutter.'],
['Spindle',[336,70],470,70,'Holds the cutter and turns it.'],
['Swarf (chips)',v=>v[3]>.02&&v[3]<.99?[392,190]:null,560,150,'Waste metal the cutter removes.']],
[[0,'The work is clamped to the table.'],[.1,'The cutter spins while the table moves the work past it.'],[.7,'It makes flat faces, slots and pockets.']]);
mk('turning','turning','Turning on a centre lathe','Cutting','wasting',10,[[0,2],[.12,3],[.92,4],[1,4]],[
['Chuck',[107,150],180,50,'Grips the work in the centre and spins it.'],
['Workpiece',[172,165],280,60,'Spins, so it ends up round.'],
['Cutting tool',v=>v[2]<.999?null:[l(500,190,v[3])+5,236],440,375,'Stays still while the work turns, and shaves metal off.'],
['Tailstock',[580,180],600,90,'Holds up the far end so long work doesn’t bend.'],
['Tool post',v=>v[2]<.999?null:[l(500,190,v[3])+14,300],230,375,'Holds the tool and moves it along.']],
[[0,'The work is gripped in a chuck and spun.'],[.12,'A tool that doesn’t spin moves along it.'],[.7,'It makes round parts such as shafts, threads and knobs.']]);
// ---- wood
mk('mortise','mortise','Mortise and tenon joint','Wood joints','wood-joints',8,[[0,3],[.2,4],[.32,4],[.75,5],[1,5]],[
['Tenon',v=>[205+250*c(v[4]),200],300,340,'Tongue that fills the slot.'],
['Mortise',[440,167],560,110,'Slot the tongue fits into.'],
['Shoulder',v=>[150+250*c(v[4]),140],110,60,'Sits flat against the other piece, which hides the slot and keeps it square.'],
['Glue',v=>v[3]<.3?null:[155+250*c(v[4]),233],110,340,'Locks the joint.']],
[[0,'A tongue, the tenon, is cut on one piece and glued.'],[.32,'It fits into a slot, the mortise.'],[.75,'It is very strong, so it suits chairs and tables.']]);
mk('steambend','steambend','Steam bending','Wood','wood-forming',11,[[0,1],[.36,2],[.42,2],[.66,3],[.7,3],[.84,4],[1,4.7]],[
['Steam box',[110,101],60,50,'Heats and dampens the wood so its lignin softens.'],
['Former',[430,270],600,372,'Sets the curve.'],
['Clamps',v=>v[3]<.55?null:[438,160],560,90,'Hold the wood on the former while it dries.'],
['Softened wood',v=>{const b=v[2],u=S(b,.35,1);return b>.35?[372,l(150,184,u)]:[l(74,240,b/.35)+100,143]},330,40,'Bends without splitting while it is hot.']],
[[0,'Wood is steamed until its fibres go soft.'],[.42,'It is bent round a former straight away.'],[.7,'It is clamped until dry. It springs back a little.']]);
mk('laminate','laminate','Laminating wood','Wood','wood-forming',12,[[0,1.5],[.08,2],[.36,3],[.42,3],[.7,4],[1,4.95]],[
['Veneers',v=>[150,l(195,225,v[3])],50,130,'Thin layers that bend easily one at a time.'],
['Glue between layers',v=>v[2]<.95?null:[494,l(187,226,v[3])],595,130,'Locks the layers together so they can’t slide back flat.'],
['Male former',v=>[470,Math.max(30,l(20,130,v[3]))],590,60,'Half that pushes the layers into the curve.'],
['Female former',[140,320],50,300,'Hollow half that sets the outside of the curve.'],
['Clamp pressure',v=>v[3]<.95?null:[330,55],200,30,'Keeps the layers tight until the glue sets.']],
[[0,'Thin veneers are coated with glue.'],[.42,'They are pressed between two formers.'],[.7,'The glue sets and locks the curve, so there is little springback.']]);
// ---- polymers
mk('vacuum','vacuum','Vacuum forming','Polymers','polymer-processes',12,[[0,3],[.32,4],[.36,4],[.5,5],[.55,5],[.76,6],[.92,6.8],[1,6.8]],[
['Heater',v=>v[4]>0?null:[430,48],560,40,'Softens the sheet.'],
['Thermoplastic sheet',v=>v[4]>.98?[330,151]:[280,170+18*c(v[3])*(v[4]>0?0:1)-(v[4]>0?20*c(v[4]):0)],60,70,'Stretches over the mould while it is soft.'],
['Clamp',[118,157],40,210,'Holds the sheet and makes an airtight seal.'],
['Mould (tapered sides)',v=>[330,205+l(66,0,v[4])],595,230,'Sets the shape. Its sloping sides help the part come off.'],
['Vacuum pump',[540,361],600,320,'Removes the air under the sheet.']],
[[0,'A thermoplastic sheet is clamped and heated until soft.'],[.36,'The mould rises and a pump removes the air under the sheet.'],[.6,'Atmospheric pressure pushes the sheet over the mould.']]);
mk('linebend','linebend','Line bending','Polymers','polymer-processes',9,[[0,1],[.38,2],[.44,2],[.74,3],[1,3.95]],[
['Strip heater',[330,290],440,375,'Heats one narrow line, so only that line bends.'],
['Acrylic sheet',[150,233],70,170,'Thermoplastic, so it softens when heated.'],
['Softened line',[320,233],230,120,'The only part that bends.'],
['Bending jig',v=>v[2]<=0?null:[360,140],480,100,'Holds the sheet at the right angle.']],
[[0,'A hot wire heats one line on the sheet.'],[.38,'Only that line goes soft.'],[.44,'It is bent to an angle and held on a jig until cool.']]);
mk('layup','layup','Laminating GRP (lay-up)','Polymers','polymer-processes',14,[[0,0],[.12,1],[.28,2],[.36,3],[.6,4],[.88,5],[1,5.9]],[
['Mould',[130,300],50,330,'Its polished surface gives the part a smooth face.'],
['Release agent',v=>v[0]<.95?null:[463,246],595,190,'Stops the part sticking to the mould.'],
['Gel coat',v=>v[1]<.35?null:[187,246],50,190,'Smooth, coloured outer surface.'],
['Glass fibre matting',v=>v[2]<.9?null:[404,280],560,345,'Gives strength.'],
['Resin and hardener',v=>v[3]<.5?null:[234,279],200,90,'Soaks the fibres, sets hard and holds them together.'],
['Roller',v=>{const o=v[4];if(o<=0||o>=1)return null;const p=o<.5?o*2:2-o*2;return [l(200,440,p),200+80*Math.sin(p*Math.PI)]},400,60,'Pushes out air bubbles, which would leave weak spots.']],
[[0,'A release agent and a gel coat go into a polished mould.'],[.28,'Layers of glass fibre are laid in and wetted with resin.'],[.6,'A roller pushes out air bubbles. It cures, then lifts out.']]);
mk('injection','injection','Injection moulding','Polymers','polymer-processes',13,[[0,.4],[.07,1],[.14,2],[.42,3],[.46,3],[.62,4],[.76,5],[.93,6],[1,6]],[
['Hopper with granules',[120,90],40,120,'Feeds in the granules.'],
['Heaters',[198,168],250,90,'Melt the polymer.'],
['Screw (and ram)',v=>[78+36*c(v[3]),215],40,300,'Carries the granules past the heaters, then pushes the melt in.'],
['Mould cavity',v=>[442+injX(v),205],470,50,'Space with the shape of the part.'],
['Ejector pins',v=>[545+injX(v)-62*S(v[5],.55,.8),209],600,130,'Push the part out.']],
[[0,'Granules fall from the hopper onto a turning screw. Heaters melt them.'],[.46,'The screw moves forward like a ram and fills the mould.'],[.62,'The polymer cools, the mould opens and pins push the part out.']]);
function injX(v){return (1-c(v[0]))*60+S(v[5],0,.55)*70}
mk('blow','blow','Blow moulding','Polymers','polymer-processes',11,[[0,0],[.25,1],[.29,1],[.45,2],[.48,2],[.7,3],[.84,3.95],[.88,4],[1,4]],[
['Parison (soft tube)',v=>v[0]<.3||v[2]>0?null:[307,76+Math.min(200,250*v[0])*.6],180,50,'Gets blown up into the bottle.'],
['Split mould',v=>[206-((1-c(v[1]))*72+(v[3]>=1?72:0)),230],50,300,'Opens in two. It pinches the tube shut and sets the shape.'],
['Compressed air',v=>v[0]<1?null:[475,55],570,110,'Pushes the tube out against the cold mould.'],
['Hollow bottle',v=>v[2]<.4?null:[320+l(16,64,v[2])-8,270],590,250,'Made in one piece, with thin walls.']],
[[0,'A tube of hot polymer, the parison, hangs down.'],[.29,'The mould closes round it and pinches the end.'],[.48,'Air inflates it against the cold mould. It opens and the bottle comes out.']]);
const spin=(v,x,y)=>turnBy(320+x,200+y,320,200,c(v[3])*720);
mk('rotational','rotational','Rotational moulding','Polymers','polymer-processes',13,[[0,0],[.08,1],[.16,2],[.28,3],[.3,3],[.72,4],[.85,5],[1,6]],[
['Oven',[140,40],50,60,'Heats the mould so the powder melts.'],
['Turning mould',v=>spin(v,-82,24),50,240,'Hollow. Turning on two axes spreads the melt evenly.'],
['Polymer powder',v=>v[0]<.6||v[3]>.3?null:spin(v,16,56),200,372,'Melts to make the wall of the part.'],
['Even, hollow wall',v=>{if(v[3]<.4)return null;const q=spin(v,68,-20);return [q[0],q[1]-20*c(v[5])]},590,120,'The same thickness all the way round, with no seam.']],
[[0,'Powder is sealed in a hollow mould.'],[.16,'The mould turns on two axes in an oven.'],[.45,'The powder melts and coats the inside evenly. It cools and comes out in one piece.']]);
mk('extrusion','extrusion','Extrusion','Polymers','polymer-processes',13,[[0,.4],[.06,1],[.2,2],[.32,3],[.48,4],[.56,5],[.64,6],[1,7]],[
['Hopper with granules',[110,100],200,50,'Feeds in the granules.'],
['Heated barrel',[352,183],290,100,'Melts the polymer as it moves along.'],
['Screw',[128,216],40,320,'Pushes the polymer along the barrel.'],
['Die',[386,250],370,320,'Hole that gives the length its shape.'],
['Water cooling',v=>v[5]<.5?null:[566,244],605,320,'Cools it so it keeps its shape.'],
['Long product',v=>v[3]<.9?null:[v[6]>0?594:v[5]>.6?610:470,215],520,130,'The same shape all the way along.']],
[[0,'A screw carries granules along a heated barrel.'],[.32,'Molten polymer is pushed through a die.'],[.56,'It cools as a long constant shape and is cut to length.']]);
mk('compression','compression','Compression moulding','Polymers','polymer-processes',11,[[0,.5],[.06,1],[.14,2],[.2,2],[.44,3],[.78,4],[.95,5],[1,5]],[
['Top mould',v=>[180,180+(v[3]>=1?-70:l(-100,0,v[2]))],50,110,'Sets the inside, and squeezes the charge into every corner.'],
['Thermoset charge',v=>v[1]<.5?null:v[3]>=1?[320,254]:v[2]>.8?[245,280]:[320,272],580,220,'Measured lump, enough to fill the mould.'],
['Heated bottom mould',[170,315],50,300,'Sets the outside. Its heat makes the charge set.'],
['Flash',v=>v[2]<.999||v[4]>.4?null:[200,234-(v[3]>=1?46:0)],50,220,'Thin waste that squeezes out where the halves meet.']],
[[0,'A measured charge of thermoset is put in a hot mould.'],[.2,'The mould closes and squeezes it into shape.'],[.44,'Heat makes cross-links, so it sets for good and won’t remelt.']]);
// ---- card, finishes and printing
mk('diecut','diecut','Die cutting','Paper','card-forming',10,[[0,4],[.15,4],[.45,5],[.58,5],[.85,6],[1,6]],[
['Cutting blade',v=>[189,180+dieY(v)],60,180,'Sharp steel rule that cuts right through.'],
['Creasing rule (rounded)',v=>[271,186+dieY(v)],90,40,'Presses a line so the card folds neatly.'],
['Plywood base',v=>[490,122+dieY(v)],585,80,'Holds the rules in the right places.'],
['Card',v=>v[5]>0?[330,288]:[140,295],60,350,'Comes out as a flat net.'],
['Foam that pushes card out',v=>[404,170+dieY(v)],585,210,'Stops the card sticking between the rules.']],
[[0,'Steel rules are set in a plywood base.'],[.15,'The die presses into the card. Sharp rules cut and rounded rules crease, all in one stroke.'],[.58,'The net comes out ready to fold.']]);
function dieY(v){return v[5]>0?-20:l(0,94,v[4])}
mk('electroplate','electroplate','Electroplating','Finishes','metal-finishes',10,[[0,2],[.18,3],[1,3.97]],[
['Anode (plating metal)',[197,210],60,210,'Dissolves to top up the metal ions.'],
['Cathode (the part)',[440,285],580,230,'The metal ions are drawn to it.'],
['Electrolyte',v=>v[2]<.5?null:[150,322],60,350,'Liquid that carries the metal ions.'],
['Power supply',[265,75],130,40,'Drives the ions onto the part.'],
['Metal ions',(v,t)=>v[3]<.04?null:[l(226,412,(t*.5)%1),200],580,120,'Leave the anode and build up on the part.']],
[[0,'The part is the cathode in an electrolyte.'],[.18,'Metal ions move from the anode through the solution.'],[.6,'They build a thin, even coat on the part.']]);
mk('anodise','anodise','Anodising','Finishes','metal-finishes',10,[[0,2],[.18,3],[.9,3.97],[1,3.97]],[
['Aluminium part (anode)',[206,270],60,320,'Oxygen forms on it when the current flows.'],
['Cathode',[440,250],580,230,'Completes the circuit.'],
['Acid electrolyte',v=>v[2]<.5?null:[330,325],470,372,'Carries the current through the tank.'],
['Thicker oxide layer',v=>v[3]<.25?null:[167,215],60,170,'Hard coat that grows on the aluminium. It can hold dye.'],
['Power supply',[265,75],130,40,'Makes the part positive, so oxygen is drawn to it.']],
[[0,'The aluminium part is the anode in weak acid.'],[.18,'Oxygen forms at its surface.'],[.55,'The natural oxide layer gets thicker and harder. Dye can be added.']]);
const gate=v=>{let i=v.findIndex(x=>x<1);if(i<0)i=7;const p=c(v[i]);return [78+i*69,104+(p<.5?l(0,112,p*2):l(112,0,p*2-1))]};
mk('galvanise','galvanise','Hot-dip galvanising','Finishes','metal-finishes',18,[[0,0],[1,7.95]],[
['Steel part',v=>{const [x,y]=gate(v);return [x-18,y+30]},320,30,'Rusts quickly if it isn’t coated.'],
['Caustic clean',[62,310],50,372,'Takes off grease.'],
['Acid pickle',[200,310],190,372,'Takes off rust and scale.'],
['Flux',[338,310],330,372,'Helps the zinc bond to the steel.'],
['Molten zinc (450°C)',[500,310],490,372,'Bonds to the surface of the steel.'],
['Zinc coating',v=>{if(v[6]<.6)return null;const [x,y]=gate(v);return [x+18,y+50]},600,190,'Corrodes first, so it protects the steel even if it is scratched.']],
[[0,'The steel is cleaned, pickled in acid and fluxed, with rinses between. Then it is dried.'],[.755,'It is dipped in molten zinc at about 450°C.'],[.86,'Zinc bonds to the surface and protects it, even if it gets scratched.']]);
const hand=v=>{const d=v[2],k=c(v[3]);let x=430,y;if(d<=.35){x=l(120,290,d/.35);y=l(150,66,d/.35)}else if(d<.7){x=l(290,430,(d-.35)/.35);y=l(66,80,(d-.35)/.35)}else y=l(80,220,(d-.7)/.3);return [x,y-110*k]};
mk('dipcoat','dipcoat','Dip coating','Finishes','metal-finishes',11,[[0,.1],[.24,1],[.32,2],[.66,3],[.74,3],[.9,3.97],[1,3.97]],[
['Heated metal part',v=>{const [x,y]=hand(v);return [x,y-32]},60,60,'Hot enough to melt the powder that touches it.'],
['Fluidised polymer powder',v=>v[1]<.5?null:[505,300],595,270,'Air makes it flow like a liquid, so it reaches everywhere.'],
['Air blown through',v=>v[1]<.5?null:[380,374],260,375,'Keeps the powder moving.'],
['Smooth polymer coat',v=>{if(v[2]<.95)return null;const [x,y]=hand(v);return [x+19,y+62]},590,120,'Thick, soft and comfortable to grip.']],
[[0,'The metal is heated to about 230°C.'],[.32,'It is dipped in powder that air keeps moving like a liquid.'],[.7,'The powder melts onto it as a thick, soft coat.']]);
mk('powdercoat','powdercoat','Powder coating','Finishes','metal-finishes',11,[[0,1],[.12,2],[.62,3],[.66,3],[1,3.95]],[
['Spray gun (+ charge)',v=>v[3]>0?null:[120,l(110,290,v[2])],50,230,'Charges the powder and sprays it.'],
['Charged powder',v=>v[2]<=0||v[2]>=1?null:[300,l(110,290,v[2])],260,40,'Is pulled onto the part, even round the back.'],
['Earthed metal part',[441,200],590,300,'Attracts the charged powder.'],
['Oven for baking',[350,330],230,370,'Melts the powder into one smooth coat.']],
[[0,'The part is earthed. Dry powder is given a static charge as it is sprayed.'],[.3,'The charge pulls the powder onto the part.'],[.66,'Baking melts it into a tough, even coat.']]);
mk('screen','screen','Screen printing','Printing','printing',10,[[0,3],[.75,4],[.82,4],[1,5]],[
['Squeegee',v=>v[4]>0?null:[l(160,480,v[3])-10,180],110,50,'Pushes ink through the open mesh.'],
['Ink',v=>v[4]>0?[480,232-110*c(v[4])]:[l(160,480,v[3])+22,231],560,130,'Lands only where the mesh is open.'],
['Mesh with stencil',v=>[140,238-110*c(v[4])],50,190,'Blocks ink where the design is blank.'],
['Paper or fabric',[146,313],50,300,'Sits under the screen.']],
[[0,'A stencil on fine mesh blocks part of the design.'],[.1,'A squeegee drags ink across and it goes through the open mesh.'],[.82,'The screen lifts off. Each colour needs its own screen.']]);
mk('litho','litho','Offset lithography','Printing','printing',10,[[0,4],[1,5]],[
['Plate cylinder',[252,140],440,80,'Holds the image.'],
['Water rollers',[140,160],30,260,'Keep the blank areas wet, so ink stays off them.'],
['Ink rollers',[268,42],400,30,'Put oil based ink on the image areas.'],
['Blanket cylinder',[334,238],570,170,'Rubber. It picks up the image and prints it.'],
['Impression cylinder',[310,362],160,372,'Presses the paper against the blanket.'],
['Paper',v=>v[4]<.12?null:[Math.min(560,l(-230,170,v[4])+190),286],595,330,'Never touches the plate, so the plate lasts longer.']],
[[0,'The image area on the plate holds oil ink. The rest holds water.'],[.35,'The image moves to a rubber blanket.'],[.62,'The blanket prints it onto paper. It suits very large runs.']]);
// ---------- drawings made for this game. wide() is a smooth step in p
// hints for the 3D view, ignored in 2D: v or h turns a shape about its own axis (full leaves it whole), d is its depth, z how far forward it stands
const D3d=(o,s)=>`<g ${Object.entries(o).map(([k,v])=>`data-${k}="${v}"`).join(' ')}>${s}</g>`;
const WI='#cfd9e0',SH='#c3ced6',CARD='#f4f1ea';
add('wroughtforge','Wrought iron forging','Metal','metal-forming',10,[
['Hammer',p=>ham(p,0,-22),150,60,'Shapes the metal by hand.'],
['Hot metal bar',[330,221],420,110,'Soft enough to bend while it glows.'],
['Anvil',[320,300],150,330,'Heavy steel block the bar is hammered on.'],
['Scroll',p=>{const q=coil(p).at(-1);return S(p,.3,.95)<.25?null:[q[0],q[1]]},590,110,'Decorative curl, as seen on gates.']],
[[0,'The bar is heated until it is soft.'],[.15,'It is hammered over an anvil.'],[.4,'The end is worked into a twist or scroll by hand.']],(p,t)=>{const q=coil(p),d='M250 221L'+q.map(a=>f(a[0])+' '+f(a[1])).join('L');
return P('M196 231H440Q490 232 536 250Q500 266 440 266V280Q398 290 398 316L430 346H230L262 316Q262 290 224 280V262H196z',ST)+P('M404 231H440Q490 232 536 250Q500 266 440 266L404 262z',SV)+
 aura(400,221,120,.45)+D3d({d:20,z:-34},R(20,212,240,18,ST)+P(d,'none','#ff7a2f',17,'stroke-linejoin="round"'))+P(d,'none','#ffd98a',5,'stroke-linejoin="round" opacity=".7"')+
 G(`rotate(${f(-hit(p))} 100 175)`,D3d({d:14,z:-37},R(96,174,200,12,WH))+D3d({d:44,z:-22},P('M276 150H324V206Q324 211 318 211H282Q276 211 276 206z',ST)))+(hit(p)<3&&p>.12&&p<.97?sparks(300,212,t*2,10):'')});
function hit(p){return p<.1||p>.97?26:Math.abs(Math.sin(p*30))*30}
function ham(p){return turnBy(300,178,100,175,-hit(p))}
// the bar curls from its tip: tighter at the end, so it winds into a scroll
function coil(p){const L=210,n=42,d=S(p,.3,.95)*L,s=L/n,q=[[352,221]];let a=0;for(let i=0;i<n;i++){const u=L-i*s;if(u<d)a-=s/(9+u*.15)*(d>0?1:0);const b=q.at(-1);q.push([b[0]+Math.cos(a)*s,b[1]+Math.sin(a)*s])}return q}
add('bend','Bending on a press brake','Metal','metal-forming',9,[
['Punch',p=>[330,110+bendY(p)],460,60,'Long, straight tool that pushes the sheet down.'],
['V die',[230,320],90,320,'Its V shape sets the angle of the fold.'],
['Sheet metal',p=>{const h=66*S(p,.2,.6),a=Math.atan2(h,58);return [320-110*Math.cos(a),241+h-110*Math.sin(a)]},70,150,'Folds along one straight line.'],
['Back stop',[480,240],580,160,'Puts the fold in the same place every time.']],
[[0,'The sheet is pushed up to a stop above a V shaped die.'],[.2,'A long punch presses it into the V.'],[.65,'It comes out with a straight, accurate fold.']],p=>{const h=66*S(p,.2,.6),a=Math.atan2(h,58),X=150*Math.cos(a),Y=150*Math.sin(a),v=241+h;
return R(200,246,240,100,ST)+P('M262 246L320 318L378 246z',VOID)+R(472,214,16,40,ST)+R(484,226,40,14,DK)+R(516,226,20,120,DK)+P(`M${f(320-X)} ${f(v-Y)}L320 ${f(v)}L${f(320+X)} ${f(v-Y)}`,'none',WI,9,'stroke-linejoin="round"')+at(0,bendY(p),R(270,-90,100,110,DK)+P('M296 20H344V202L320 232L296 202z',ST))+(p>.2&&p<.58?arr(420,80,0):'')});
function bendY(p){return 66*S(p,.2,.6)-58*(1-S(p,.02,.16))-66*S(p,.72,.92)}
add('rolling','Rolling','Metal','metal-forming',10,[
['Hot slab',[130,200],70,110,'Heated so it squeezes easily.'],
['Rollers',[330,104],440,50,'The gap between them sets the thickness.'],
['Thinner sheet',p=>l(100,660,p*1.15)>430?[Math.min(530,l(100,660,p*1.15)-20),200]:null,580,110,'Longer than the slab, because the metal has to go somewhere.']],
[[0,'Hot metal is fed between heavy rollers.'],[.35,'The gap is smaller than the slab, so it gets thinner and longer.'],[.7,'Shaped rollers can make I beams, channel and rail.']],(p,t)=>{const a=p*620,X=l(100,660,p*1.15);
return RAW(262,6,116,340,'#24343f','stroke="#0a141b" stroke-width="3"')+[60,130,200,450,520,590].map((x,i)=>R(x-7,i<3?246:228,14,i<3?100:118,DK)+gear(x,i<3?247:229,14,a*3,'#7b8a95',4)).join('')+aura(X<300?X-60:200,200,150,.5)+
 (X>273?P(`M0 168H273Q296 182 320 186H${f(Math.max(321,X))}V214H320Q296 218 273 232H0z`,HO):R(0,168,X,64,HO))+rep(9,i=>{const q=(i*70+p*560)%640;return q<X-8&&(q<262||q>384)?N(q,q<270?172:189,q,q<270?228:211,'#7a1f0055',3):''})+gear(320,116,70,a,'#93a3b0',14)+gear(320,284,70,-a,'#93a3b0',14)});
add('lowtemp','Low temperature casting','Metal','metal-forming',10,[
['Pewter',p=>S(p,.25,.65)<.2?null:[300,275],150,220,'Tin alloy that melts at a low temperature.'],
['Mould (MDF or silicone)',[222,300],70,320,'Can be cheap, because the metal isn’t very hot.'],
['Ladle',p=>p>.72?null:[272,34],120,60,'Carries and pours the molten metal.'],
['Backing board',[368,240],520,180,'Closes the open face of the mould.'],
['Pouring hole',[324,142],480,90,'Wide at the top, so it is easy to pour into.']],
[[0,'A mould is cut from MDF, foam or metal.'],[.22,'Pewter melts at a low temperature and is poured in.'],[.7,'It sets in minutes, then it is filed and polished.']],(p,t)=>{const k=S(p,.22,.66),on=p>.22&&p<.66,cav='M306 128H346V304H290V286H262V262H290V216H262V192H318V160z';
return R(200,128,146,218,WD)+P(cav,VOID)+(k?clip('lb1',cav,RAW(250,l(306,136,k),100,200,p>.8?ZN:'#eef3f6')):'')+R(346,128,40,218,WH)+R(186,318,214,8,SV)+R(180,310,14,24,DK)+R(392,310,14,24,DK)+
 (p<.74?(on?P('M326 44V'+f(l(300,140,k)),'none','#eef3f6',7):'')+ladle(on?300:276,32,on?24:0,'#dfe7ec').replace(/#ffcf6a/g,'#e8eef2').replace(/#fff3c4/g,'#ffffff'):'')});
// ---- joining
const ox=p=>l(140,436,p*1.04);
add('oxy','Oxy-acetylene welding','Joining','metal-joining',11,[
['Oxygen hose',[610,70],500,30,'Blue. Oxygen makes the flame hot enough to melt steel.'],
['Acetylene hose',[610,118],590,190,'Red. Acetylene is the fuel gas.'],
['Flame',p=>[ox(p)+8,254],110,220,'Reaches about 3,500°C and melts the edges.'],
['Steel filler rod',p=>[ox(p)-70,229],90,110,'Melts into the joint to fill it.'],
['Molten joint',p=>[ox(p),285],420,370,'Joins the parts when it goes solid.']],
[[0,'Oxygen and acetylene mix in the torch.'],[.3,'The flame reaches about 3,500°C and melts the edges.'],[.65,'A steel filler rod is melted into the joint. No electricity is needed.']],(p,t)=>{const x=ox(p),w=Math.sin(t*40)*1.5,[ex,ey]=turnBy(x+8,62,x+8,262,38);
return R(100,320,40,26,DK)+R(500,320,40,26,DK)+R(60,280,520,40,ST)+N(130,280,510,280,'#0008',6)+(x>132?P(`M130 286H${f(x)}`,'none',SH,15,'stroke-dasharray="7 3"'):'')+aura(x,280,80,.7)+E(x,285,15,6,'#ffd98a')+D3d({d:9,z:-2},N(x-10,277,x-150,166,SH,8))+
 D3d({d:12,z:-40},P(`M${f(ex-4)} ${f(ey-6)}C${f(ex+50)} ${f(ey-70)} 560 66 640 70`,'none','#2f87d6',11)+P(`M${f(ex+4)} ${f(ey+4)}C${f(ex+60)} ${f(ey-30)} 560 122 640 118`,'none','#e5484d',11))+
 D3d({v:0,full:1,z:-45},at(x+8,262,P(`M-7 -26Q-13 2 0 ${f(24+w)}Q13 2 7 -26z`,'#4aa3ff','none',0,'opacity=".75"')+P('M-4 -26Q-6 -10 0 2Q6 -10 4 -26z','#ffffff')+P('M-6 -24H6L9 -74H-9z',CU)+R(-11,-118,22,46,SV)+R(-14,-200,28,84,DK),38))+sparks(x,278,t,6)});
// ---- cutting
const kx=p=>140+Math.min(1,p*1.05)*340;
const lathe=(x,s)=>`<g data-v="0" transform="translate(${f(x)} 0)">${s}</g>`,cutter=(id,n,lab,cap,head,edge)=>add(id,n,'Cutting','wasting',9,lab,cap,(p,t)=>{const x=kx(p);return R(84,286,26,60,DK)+R(530,286,26,60,DK)+R(60,240,520,46,ST)+RAW(60,241,x-60,44,'#6d7f8c')+(edge?rep(Math.floor((x-70)/11),i=>P(`M${66+i*11} 242q${-edge*.2} 24 ${-edge} 42`,'none','#0006',2)):'')+head(x,p,t)+sparks(x,298,t,14)});
cutter('flame','Flame cutting',[
['Oxygen jet',p=>[kx(p),226],560,150,'Burns the hot steel and blows it out of the cut.'],
['Preheat flame',p=>[kx(p)-15,222],70,150,'Gets the steel red hot first.'],
['Low carbon steel',[545,262],600,340,'Burns in oxygen. Stainless steel and aluminium don’t cut this way.'],
['Slag blown out',p=>[kx(p),318],320,375,'Waste metal and oxide.']],
[[0,'An oxy-acetylene flame preheats the steel.'],[.2,'A jet of pure oxygen burns through it and blows the metal out.'],[.7,'It is portable, but the edge is rough.']],(x,p,t)=>aura(x,250,70,.8)+lathe(x,P('M-18 208Q-16 232 -9 244H9Q16 232 18 208z','#4aa3ff','none',0,'opacity=".75"')+P('M-3 200H3L4 322H-4z','#fff6d0')+R(-16,40,32,110,DK)+P('M-24 146H24V176L15 208H-15L-24 176z',CU)),9);
cutter('plasma','Plasma cutting',[
['Electrode',p=>[kx(p),130],520,60,'Starts the electric arc.'],
['Plasma arc',p=>[kx(p),225],80,190,'Gas so hot that it conducts. It melts the metal.'],
['Gas flow',p=>[kx(p)-21,150],80,90,'Turns into plasma, and blows the melted metal away.'],
['Sheet metal',[545,262],600,340,'Must conduct electricity.']],
[[0,'Gas is blown through a small nozzle.'],[.2,'An electric arc turns the gas into plasma at up to 28,000°C.'],[.7,'It cuts most metals quickly.']],(x,p,t)=>aura(x,244,64,.9,1)+lathe(x,P('M-40 70H40V172L16 208H-16L-40 172z',DK)+P('M-28 70H28V166L7 200H-7L-28 166z',VOID)+P('M-8 70H8V170L3 180H-3L-8 170z',CU)+P('M-3 180H3L6 316H-6z','#8ff0ff')+P('M-1.5 182H1.5L3 300H-3z','#ffffff')+rep(3,i=>arr(-18,100+(t*60+i*26)%70,0,'#9fe3ff',.9).replace('M0 0V-22','M0 0V-16')+arr(18,100+(t*60+i*26)%70,0,'#9fe3ff',.9).replace('M0 0V-22','M0 0V-16'))),4);
cutter('laser','Laser cutting',[
['Laser beam',p=>[kx(p),66],540,40,'Melts, burns or turns the material to gas.'],
['Focusing lens',p=>[kx(p)+30,106],560,120,'Brings the beam to a tiny spot on the surface.'],
['Assist gas',p=>[kx(p)-52,160],70,110,'Blows the melted metal out of the cut.'],
['Narrow, clean cut',[100,262],70,340,'Little waste, and the edge rarely needs finishing.']],
[[0,'A lens focuses a laser to a tiny spot.'],[.2,'The metal melts and a gas jet clears it.'],[.7,'It follows a CAD file, so detail is very accurate.']],(x,p,t)=>lathe(x,P('M-54 20H54V172L16 222H-16L-54 172z',ST)+P('M-40 20H40V166L6 222H-6L-40 166z',VOID)+P('M-24 20H24V106L2 242H-2L-24 106z','#ff4a4a','none',0,'opacity=".82"')+P('M-5 20H5V106L.8 242H-.8L-5 106z','#ffd0c8')+E(0,106,41,10,'#9fe3ff','opacity=".9"')+E(-8,103,20,3,'#ffffff','opacity=".8"')+R(-84,152,32,16,DK)+arr(-34,160+((t*30)%14),-90,'#9fe3ff'))+aura(x,243,46,1),0);
add('punch','Punching and blanking','Cutting','wasting',8,[
['Punch',p=>[332,100+58*punY(p)],450,60,'Pushes straight through the sheet.'],
['Sheet',[140,218],60,150,'Has a hole left in it after punching.'],
['Die',[180,310],70,340,'Has a matching hole, just bigger than the punch.'],
['Slug',p=>[320,218+l(0,108,S(p,.35,.6))],560,300,'The piece that is cut out.'],
['Stripper',[440,184],560,120,'Holds the sheet down so it doesn’t lift with the punch.']],
[[0,'The sheet sits on a die with a matching hole.'],[.2,'The punch shears straight through.'],[.5,'Punching keeps the sheet. Blanking keeps the piece that falls out.']],p=>{const d=S(p,.35,.6);
return R(110,228,170,118,ST)+R(360,228,170,118,ST)+R(280,228,80,118,VOID)+R(70,208,210,20,ZN)+R(360,208,210,20,ZN)+R(280,208+d*108,80,20,ZN)+R(150,176,128,28,DK)+R(362,176,128,28,DK)+at(0,58*punY(p),R(240,-80,160,100,DK)+R(283,20,74,152,SV))});
function punY(p){return S(p,.2,.38)-S(p,.68,.88)}
// ---- wood joints: k is 1 apart, 0 together
const gap=p=>1-S(p,.15,.6)+S(p,.88,1),glueLine=(d,k)=>k<.04?'':P(d,'none','#fff8e0',5);
add('dovetail','Dovetail joint','Wood joints','wood-joints',8,[
['Tails',[350,166],480,70,'Flared like a dove’s tail.'],
['Pins',[345,215],560,190,'Fit between the tails.'],
['Can’t pull apart this way',[206,334],320,372,'The flare locks it, so a drawer can be pulled again and again.']],
[[0,'Flared tails are cut on one piece and matching pins on the other.'],[.2,'They slide together in one direction only.'],[.6,'The flare stops the joint pulling apart, so it suits drawer fronts.']],p=>{const k=gap(p),T='M40 96H300V140L380 124V192L300 176V232L380 216V284L300 268V310H40z';
return P('M300 76H380V330H300z',WH)+P('M300 140L380 124V192L300 176zM300 232L380 216V284L300 268z',VOID)+`<g data-z="${f(k*85)}" transform="translate(${f(-14*k)} ${f(-26*k)}) translate(300 200) scale(${(1+.1*k).toFixed(3)}) translate(-300 -200)">`+P(T,WD)+'</g>'+arr(220,334,90,'#fff')+P('M236 326L250 342M250 326L236 342','none','#ff5a4a',5)});
add('comb','Comb joint','Wood joints','wood-joints',8,[
['Fingers',p=>[340-150*gap(p),145],230,50,'Square, equal and easy to machine.'],
['Glue area',p=>[340-150*gap(p),190],540,110,'Lots of long grain touching makes it strong.'],
['Slots',[345,206],540,330,'The same size as the fingers.']],
[[0,'Equal square fingers are cut in both pieces.'],[.2,'They push together like interlocked hands.'],[.6,'Lots of long grain gives a large area for glue.']],p=>{const k=gap(p);return P('M380 86H440V316H300V280H380V250H300V220H380V190H300V160H380V130H300V100H300V86z',WH)+at(-150*k,0,P('M40 100H300V130H380V160H300V190H380V220H300V250H380V280H300V310H40z',WD)+glueLine('M302 130H380M302 160H380M302 190H380M302 220H380M302 250H380',k))});
add('housing','Housing joint','Wood joints','wood-joints',8,[
['Housing (slot)',[302,200],110,300,'Cut about a third of the way through.'],
['Shelf',p=>[450+150*gap(p)*.6,200],530,100,'Its whole end is held by the slot.'],
['Upright',[262,90],120,90,'The side of a bookcase or cabinet.']],
[[0,'A slot is cut across one piece.'],[.2,'The end of the other piece slides in.'],[.6,'The slot carries the load, so it suits shelves.']],p=>{const k=gap(p);return R(230,24,100,322,WH)+R(292,177,38,46,VOID)+at(150*k,0,R(293,178,290,44,WD)+glueLine('M296 180V220',k))});
add('halflap','Half-lap joint','Wood joints','wood-joints',8,[
['Half the thickness removed',p=>[330,l(196,220,gap(p))],130,120,'From both pieces, so they fit together level.'],
['Lap',p=>[350,185-120*gap(p)],540,90,'The part that overlaps.'],
['Glue surface',[290,223],130,340,'Wide and flat, so the glue holds well.']],
[[0,'Half the thickness is removed from each piece.'],[.2,'The two halves overlap.'],[.6,'The faces finish level. It suits simple frames.']],p=>{const k=gap(p);return P('M40 170H250V222H390V274H40z',WD)+(k<.96?'':P('M250 222H390','none','#fff8e0',5))+at(0,-120*k,P('M251 170H600V274H391V221H251z',WH)+glueLine('M253 219H389',k))});
add('dowel','Dowel joint','Wood joints','wood-joints',8,[
['Dowels',p=>[320-120*gap(p),170],240,50,'Wooden pegs that line up the pieces and hold them.'],
['Drilled holes',[362,250],560,250,'Drilled with a jig so they match.'],
['Glue',p=>[300-(gap(p)>.1?120*gap(p):0),205],140,345,'Fills the grooves in the dowels and locks the joint.']],
[[0,'Matching holes are drilled in both pieces.'],[.2,'Glued wooden pegs go into the holes.'],[.6,'It is quick and hidden. It suits flat pack and frames.']],p=>{const k=gap(p);return R(300,76,140,260,WH)+D3d({h:170},R(300,156,74,28,VOID))+D3d({h:250},R(300,236,74,28,VOID))+at(-120*k,0,R(50,110,250,200,WD)+[170,250].map(y=>D3d({h:y},R(230,y-14,140,28,VOID)+R(232,y-12,136,24,'#e0ad70','rx="5"'))+rep(3,i=>N(238,y-6+i*6,362,y-6+i*6,'#0003',1.6))).join('')+glueLine('M298 114V154M298 186V234M298 266V306',k))});
add('cam','Cam fitting','Wood joints','wood-joints',9,[
['Cam',[430,232],560,300,'Metal disc that grips the head of the dowel and pulls it.'],
['Steel dowel',p=>[330-110*(1-S(p,.1,.4)),200],330,50,'Screws into one panel.'],
['Panel edge',[284,310],70,360,'Drilled so the dowel can go in.'],
['Screwdriver slot',[430,200],560,130,'Turned half way round to lock it.']],
[[0,'A steel dowel is screwed into one panel.'],[.25,'Its head goes into the cam in the other panel.'],[.5,'A half turn pulls the panels tight. It can be undone again.']],p=>{const k=1-S(p,.1,.4),a=S(p,.5,.75)*180;return R(263,80,310,266,WH)+R(263,186,170,28,VOID)+C(430,200,46,VOID)+at(-110*k,0,R(70,80,190,266,WD)+D3d({h:200},R(206,190,190,20,SV))+rep(5,i=>N(210+i*10,190,206+i*10,210,'#0007',3))+D3d({h:200},R(396,194,14,12,SV)+C(416,200,14,ST)))+
 at(430,200,P('M30 -28A41 41 0 1 1 -30 -28L-16 -15A22 22 0 1 0 16 -15z',ZN)+P('M8 -21A22 22 0 1 1 -8 -21L-5 -14H5z','none','#0a141b',1.5)+C(14,0,9,DK)+P('M14 -7V7M7 0H21','none','#ffffff',3),a-90)});
// ---- forming wood
const spindle=x=>34+16*Math.sin((x-140)/372*Math.PI*4)+8*Math.cos((x-140)/372*Math.PI*2),cutX=p=>326+Math.sin(p*22)*130,radius=(x,p)=>l(58,spindle(x),S(p,.12,.85));
add('woodturn','Turning wood','Wood','wood-forming',11,[
['Driving centre',[133,200],180,50,'Spikes that grip the wood and spin it.'],
['Tool rest',[250,292],110,372,'Steadies the chisel. Kept close to the wood.'],
['Gouge or chisel',p=>[cutX(p)-10,222+radius(cutX(p),p)+22],500,372,'Held by hand and moved along the rest.'],
['Tailstock',[575,250],605,90,'Holds the other end.'],
['Workpiece',p=>[260,200-radius(260,p)+12],320,60,'Starts square and ends up round.']],
[[0,'The blank spins between two centres.'],[.15,'A chisel held on the rest cuts it round.'],[.7,'Bowls are held at one end on a faceplate so they can be hollowed.']],(p,t)=>{const x=cutX(p),r=radius(x,p),Q=k=>rep(32,i=>{const q=k>0?512-i*12:140+i*12;return `L${q} ${f(200+k*radius(q,p))}`}),y=200+r;
return R(20,110,80,236,DK)+R(100,184,24,32,SV)+P('M124 184L142 196V204L124 216z',SV)+P('M'+Q(-1).slice(1)+Q(1)+'z',WD)+rep(5,i=>{const q=((i/5+t*3)%1)*2-1;return N(142,200+q*30,510,200+q*30,'#0002',3)})+P('M536 184L510 200L536 216z',SV)+R(534,164,76,72,DK)+R(552,234,40,112,DK)+
 D3d({d:44},R(316,300,28,46,DK)+R(180,286,300,16,ST))+D3d({d:16,z:10},P(`M${f(x-5)} ${f(y+2)}L${f(x+6)} ${f(y)}L${f(x-24)} ${f(y+84)}H${f(x-38)}z`,SV)+P(`M${f(x-23)} ${f(y+78)}L${f(x-54)} ${f(y+168)}H${f(x-76)}L${f(x-39)} ${f(y+78)}z`,WH))+(p>.12&&p<.86?rep(7,i=>{const q=(t*1.5+i/7)%1;return P(`M${f(x+q*66)} ${f(y-8-q*74+q*q*50)}q7 -8 12 0t10 -2`,'none','#e0ad70',4)}):'')});
const rx=p=>l(150,500,S(p,.06,.94));
add('routing','CNC routing','Wood','wood-forming',10,[
['Router bit',p=>[rx(p),216],90,130,'Spins fast and cuts the wood away.'],
['Sheet of wood',[545,280],605,200,'Can be cut into many parts at once.'],
['Vacuum bed',[330,330],480,375,'Sucks the sheet flat, so no clamps are in the way.'],
['Gantry',[560,48],600,110,'Moves the router along the path from the CAD file.'],
['Slot',p=>rx(p)<215?null:[150,262],60,210,'Every one is identical.']],
[[0,'A sheet is held flat on a vacuum bed.'],[.12,'The spinning bit follows a CAD path.'],[.7,'It cuts slots, pockets and whole shapes.']],(p,t)=>{const x=rx(p);return R(50,30,540,32,ST)+R(70,312,500,34,ST)+rep(12,i=>R(86+i*41,312,15,24,VOID))+R(90,238,470,74,WD)+R(134,238,x-134+11,36,VOID)+R(x-46,22,92,48,DK)+R(x-34,70,68,86,DK)+R(x-20,154,40,26,SV)+R(x-11,180,22,94,SV)+rep(4,i=>P(`M${f(x-11)} ${f(182+((i/4+t*2.4)%1)*76)}l22 14`,'none','#0008',4))+(p>.07&&p<.93?rep(10,i=>{const q=(t*1.8+i/10)%1;return C(x+12+q*70,234-Math.sin(q*3.1)*56,3.4,'#e0ad70')}):'')+rep(3,i=>arr(170+i*150,372+((t*20)%8),0,'#9fe3ff'))});
// ---- polymers
add('thermoform','Thermoforming','Polymers','polymer-processes',10,[
['Male mould',p=>[340,110+thY(p)],480,60,'Presses the sheet from above.'],
['Female mould',[130,310],50,350,'Hollow. It gives the outside its shape.'],
['Heated sheet',[120,191],50,130,'Thermoplastic, softened so it stretches.'],
['Vacuum holes',[318,328],520,375,'Let the air out from under the sheet.']],
[[0,'A heated sheet is held over a female mould.'],[.25,'A male mould presses it down while air is removed.'],[.6,'Pressing from both sides gives sharper detail than vacuum forming.']],(p,t)=>{const d=S(p,.25,.5),y=thY(p);
return P('M70 196H570V346H70z',ST)+P('M200 196L240 310H400L440 196z',VOID)+rep(5,i=>R(258+i*30,310,6,36,VOID))+P(`M70 191H203L${f(l(204,244,d))} ${f(l(191,304,d))}H${f(l(436,396,d))}L437 191H570`,'none','#5fb6ff',9,'stroke-linejoin="round"')+at(0,y,R(292,-140,56,170,SV)+R(200,24,240,46,DK)+P('M214 70H426V74L390 184H250L214 74z',ST))+(d<.05?rays(180,180,280,t):'')+(p>.28&&p<.66?rep(3,i=>arr(258+i*60,374+((t*24+i*4)%10),0,'#9fe3ff')):'')});
function thY(p){return S(p,.25,.5)*114-S(p,.7,.9)*114}
add('calender','Calendering','Polymers','polymer-processes',10,[
['Molten polymer',[270,72],130,40,'Soft enough to squeeze flat.'],
['Heated rollers',[214,104],70,130,'Squeeze it thinner and keep it soft.'],
['Chill roller',[470,268],440,360,'Cools the sheet so it sets.'],
['Thin sheet or film',[550,270],600,200,'Wound onto a roll as one long length.']],
[[0,'Soft polymer is fed into heated rollers.'],[.3,'Each gap squeezes it thinner.'],[.7,'A cold roller sets it as sheet or film.']],(p,t)=>{const a=p*900;
return RAW(110,20,470,326,'#24343f','stroke="#0a141b" stroke-width="3"')+P('M236 30H304L290 74Q276 92 270 116Q264 92 250 74z','#4aa3ff')+gear(210,120,56,a,'#93a3b0',10)+gear(330,120,56,-a,'#93a3b0',10)+gear(330,242,56,a,'#93a3b0',10)+gear(470,260,46,a*1.2,'#5fb6ee',10)+gear(588,322,22,a*2,'#7b8a95',6)+
 P('M270 104V120A60 60 0 0 0 330 181','none','#4aa3ff',8)+P('M330 181L336 182L462 211A49 49 0 0 1 505 226L590 303','none','#4aa3ff',5)+(p>.02?rep(7,i=>{const q=(p*3+i/7)%1;return q<.6?C(338+q*206,182+q*48,2.5,'#fff8'):C(l(506,588,(q-.6)/.4),l(227,302,(q-.6)/.4),2.5,'#fff8')}):'')+rays(180,60,60,t)+rays(300,60,60,t)});
// ---- card
add('crease','Creasing and folding','Paper','card-forming',10,[
['Creasing rule',p=>p>.62?null:[326,crY(p)-40],450,60,'Rounded, so it dents the card without cutting it.'],
['Card',p=>[150,214-crL(p)],60,140,'Thick card cracks if it is folded without a crease.'],
['Channel',p=>p>.6?null:[320,250],470,372,'Gives the card somewhere to go when it is pressed.'],
['Neat fold',p=>S(p,.7,.92)<.3?null:[322,214-crL(p)],200,50,'Straight, with no cracks.']],
[[0,'Card lies over a narrow channel.'],[.2,'A blunt rule crushes the fibres along a line.'],[.58,'It now folds neatly without cracking.']],p=>{const y=crY(p),d=S(p,.28,.42),b=S(p,.7,.92)*88,L=crL(p);
return O(1-S(p,.58,.68),R(100,222,440,124,ST)+R(306,222,28,34,VOID))+at(0,-L,R(90,208,228,14,CARD)+at(320,215,R(0,-7,222,14,CARD),b)+(b<1?P(`M306 ${222}Q320 ${f(222+16*d)} 334 222z`,CARD):C(320,216,8,CARD))+(d>0?P(`M310 208Q320 ${f(208+14*d)} 330 208z`,b>1?'#cfc8b8':'#a99d86'):''))+(p<.68?at(0,y-120+(p>.55?-S(p,.55,.66)*160:0),R(270,-60,100,90,DK)+P('M311 30H329V111A9 9 0 0 1 311 111z',SV)):'')});
function crY(p){return 160+62*S(p,.2,.4)-62*S(p,.45,.56)}function crL(p){return 120*S(p,.58,.7)}
// ---- finishes
add('cathodic','Cathodic protection','Finishes','metal-finishes',10,[
['Zinc or magnesium block',p=>[404,246],560,330,'More reactive, so it corrodes first. It is the anode.'],
['Steel hull',[200,150],90,80,'Stays sound, because it becomes the cathode.'],
['Sea water',[90,330],60,270,'Carries the ions between the block and the hull.'],
['Electrons',p=>[330,205],300,60,'Flow from the block into the steel.']],
[[0,'A more reactive metal is fixed to the steel.'],[.3,'It gives up its electrons first, so it corrodes instead.'],[.7,'The steel stays sound. The block is replaced when it is worn.']],(p,t)=>{const w=S(p,.05,.95);
return R(0,176,640,224,'#2f6f9a')+rep(7,i=>P(`M${i*96-20+(t*8)%96} 184q24 -9 48 0t48 0`,'none','#9fd8f0',3))+P('M40 96H610L560 224H124Q66 200 40 96z',DK)+P('M40 96H610L604 112H44z','#e5484d')+R(420,30,110,66,CARD)+rep(3,i=>R(434+i*32,46,20,18,'#24343f'))+R(350,60,50,36,CARD)+
 R(352+w*8,224,14,8,ST)+R(446-w*8,224,14,8,ST)+D3d({d:80,z:24},P(`M${f(346+w*18)} 230H${f(464-w*18)}Q${f(468-w*20)} ${f(268-w*18)} ${f(440-w*18)} ${f(276-w*20)}H${f(370+w*18)}Q${f(342+w*20)} ${f(268-w*18)} ${f(346+w*18)} 230z`,ZN))+D3d({z:14},rep(8,i=>{const q=(t*.35+i/8)%1;return at(388-q*230,214-Math.sin(q*3.1)*14,C(0,0,7,'#ffd23f')+N(-3.5,0,3.5,0,'#000000',2))}))+rep(8,i=>{const q=(t*.3+i/8)%1;return C(366+i*11+Math.sin(q*6+i)*5,272+q*80,4,'#dfe7ec',`opacity="${f(1-q)}"`)})},{bg:'sky'});
add('pressuretreat','Pressure treating timber','Finishes','wood-finishes',11,[
['Sealed cylinder',[140,96],60,50,'Strong enough to hold the pressure.'],
['Timber',[400,152],590,260,'Its air is drawn out first, to make room for the preservative.'],
['Preservative',p=>S(p,.25,.5)<.3?null:[150,280],60,340,'Stops rot and insects.'],
['Pressure gauge',[486,52],580,60,'Shows how hard the preservative is being pushed in.']],
[[0,'Timber is sealed in a tank and air is drawn out of it.'],[.25,'Preservative is pumped in under pressure.'],[.55,'It is forced deep into the wood, so it resists rot and insects.']],(p,t)=>{const k=S(p,.25,.5),d=S(p,.45,.92),b='M170 98H470Q552 98 552 200Q552 302 470 302H170Q88 302 88 200Q88 98 170 98z';
return R(150,300,40,46,DK)+R(450,300,40,46,DK)+P(b,VOID)+(k?clip('lb2',b,RAW(80,l(304,96,k),480,220,'#3f8f55','opacity=".6"')):'')+R(180,286,280,8,ST)+rep(6,i=>{const X=184+(i%2)*142,Y=128+Math.floor(i/2)*53;return R(X,Y,134,46,WD)+(d>.02?P(`M${X} ${Y}h134v46h-134zM${f(X+22*d)} ${f(Y+21*d)}v${f(46-42*d)}h${f(134-44*d)}v${f(42*d-46)}z`,'#4f9a5e','none',0,'fill-rule="evenodd" opacity=".72"'):'')})+P(b,'none',SH,14)+R(552,184,18,32,DK)+R(462,70,14,28,SV)+C(469,50,26,ST)+C(469,50,20,CARD)+at(469,50,N(0,0,0,-15,'#e5484d',3.5),l(-120,100,S(p,.4,.6)))+
 (p<.24?rep(3,i=>arr(230+i*90,84-((t*30)%14),180,'#9fe3ff')):d>0&&d<1?rep(3,i=>arr(230+i*110,112+((t*20)%8),0,'#d8ffe0')):'')+P('M88 200H40V346','none','#5bbf6a',12)});
// ---- printing
add('flexo','Flexography','Printing','printing',9,[
['Anilox roller (carries ink)',[205,90],70,60,'Covered in tiny cells, so it carries an exact amount of ink.'],
['Raised flexible plate',p=>{const q=((60-p*900%60)%60)*Math.PI/180;return [330+79*Math.sin(q),184-79*Math.cos(q)]},480,50,'Only the raised parts print.'],
['Fast drying ink',[176,176],50,200,'Dries before the film is wound up.'],
['Packaging film',p=>[545,270],600,200,'Doesn’t soak up ink, so the ink has to dry fast.'],
['Impression cylinder',[340,345],470,372,'Presses the film against the plate.']],
[[0,'An anilox roller picks up an exact amount of ink.'],[.3,'Ink goes onto the raised parts of a flexible plate.'],[.6,'The plate prints on fast moving film or card.']],(p,t)=>{const a=p*900;
return RAW(56,14,470,332,'#24343f','stroke="#0a141b" stroke-width="3"')+gear(330,330,54,a*1.3,'#93a3b0',10)+P('M150 132V192H238V160','none',SH,7)+R(154,146,81,43,'#e23d8b')+gear(217,105,52,a*1.4,'#7b8a95',18)+C(217,105,52,'none','stroke="#e23d8b" stroke-width="3" opacity=".7"')+gear(330,184,70,-a,'#4a5a68',1)+at(330,184,rep(6,i=>G(`rotate(${i*60})`,R(-18,-84,36,16,i%2?'#e23d8b':'#e0ad70'))),-a)+R(0,268,640,7,'#bfe6ff')+rep(6,i=>{const q=(p*2.5+i/6)%1,x=346+q*300;return R(x,265,28,4,'#e23d8b')})+rep(2,i=>gear([40,600][i],290,16,a*3,'#7b8a95',4))});
add('digital','Digital (laser) printing','Printing','printing',9,[
['Laser',[470,58],560,40,'Draws the page on the drum with light.'],
['Charged drum',[312,190],430,170,'Holds toner only where the laser drew.'],
['Toner',p=>[196,170],70,90,'Coloured powder.'],
['Heated fuser rollers',[520,214],600,140,'Melt the toner so it sticks to the paper.'],
['Paper',[90,256],50,330,'Can be different on every copy, as there is no plate.']],
[[0,'A laser draws the page on a charged drum.'],[.3,'Toner powder sticks to the drawn areas.'],[.6,'Hot rollers melt the toner onto the paper. There are no plates to make.']],(p,t)=>{const a=p*800;
return R(436,36,80,46,DK)+R(420,50,18,16,SV)+(Math.floor(t*12)%4?P('M420 58L352 134','none','#ff4a4a',4):P('M420 58L352 134','none','#ff4a4a55',4))+R(128,112,96,120,DK)+R(140,124,72,96,VOID)+R(140,150,72,70,'#e23d8b')+gear(236,190,16,a*3,'#39444c',4)+gear(312,186,62,-a,'#5bbf6a',10)+rep(7,i=>{const q=(a*Math.PI/180+i*.38)%2.4,g=Math.PI*.98-q*.62;return C(312+Math.cos(g)*62,186+Math.sin(g)*62,4,'#e23d8b')})+gear(312,284,24,a*2.5,'#7b8a95',6)+
 R(20,250,600,6,CARD)+gear(520,218,30,-a*2,'#e5484d',8)+gear(520,288,30,a*2,'#93a3b0',8)+rays(496,184,50,t)+rep(5,i=>{const q=(p*2.4+i/5)%1;return R(314+q*300,245,26,4,'#e23d8b')})+gear(80,274,16,a*3,'#7b8a95',4)+R(300,308,24,38,DK)+R(508,316,24,30,DK)+R(72,288,16,58,DK)});
add('foil','Foil blocking','Printing','printing',9,[
['Heated die',p=>[404,60+foY(p)],520,50,'Presses the foil on. The shape of the die is the shape of the design.'],
['Metallic foil',p=>[150,p>.25&&p<.62?l(196,268,S(p,.24,.4)-S(p,.55,.7)):196],60,110,'A thin shiny layer on a carrier film.'],
['Card',[130,288],50,250,'Can be printed first.'],
['Shiny logo',p=>S(p,.55,.75)<.5?null:[290,277],540,340,'Foil stays only where the die touched.']],
[[0,'A metal die is heated to between 100 and 200°C.'],[.25,'It presses foil onto the card.'],[.62,'Foil sticks only where the die touched. Embossing works the same way without foil.']],(p,t)=>{const y=foY(p),s=S(p,.24,.4)-S(p,.55,.7),d=p>.42,Y=l(196,275,s),v=x=>`${x} ${f(Y)}`;
return R(80,300,480,46,ST)+R(90,280,460,20,CARD)+(d?R(266,276,36,5,'#ffd23f')+R(338,276,36,5,'#ffd23f'):'')+P(`M60 196L${v(240)}H400L580 196`,'none','#ffd23f',5)+C(60,184,14,DK)+C(580,184,14,DK)+gear(60,184,26,p*500,'#d9a93f',8)+gear(580,184,20,p*500,'#d9a93f',8)+at(0,y,R(290,-140,60,170,SV)+R(200,28,240,56,CU)+R(266,84,36,34,CU)+R(338,84,36,34,CU)+(p<.8?rays(210,20,60,t)+rays(370,20,60,t):''))});
function foY(p){return (S(p,.24,.4)-S(p,.55,.72))*155}
// ---------- Paper 2: planning, measuring and energy
{
const WHAT={iterative:'Finds out what the user needs.|Gives lots of ideas to choose from.|Turns an idea into something you can try.|Shows what to change next time round.',
circulareco:'Uses renewable energy and sustainable materials.|Lasts as long as possible, so fewer new products are needed.|Keeps the product going, or passes it to someone else.|Turns old products into material for new ones.',
dmaic:'Says what the problem is.|Collects data on the defects.|Finds the main causes.|Fixes the process.|Keeps checking so the problem stays fixed.',
lineareco:'Raw materials are dug up or cut down, and many are finite.|Uses energy to turn materials into products.|The product is thrown away after use.|The materials are lost, and can pollute the ground.',
plc:'New, so few people buy it and advertising costs a lot.|More people buy it and profit rises.|Sales peak. Most profit is made here.|Sales fall as something newer takes over.|The number sold over time.',
cpanet:'Longest route. A delay here delays everything.|Can start late without delaying the end.|A task or event.|Where the project begins.|Can only happen once both routes are done.',
ganttc:'List every job that has to be done.|Shows days or weeks.|Can be worked on at the same time.|An important point, such as a sample being approved.|Shows if the work is ahead or behind.',
sprint:'Wish list of everything the product could have.|The team picks what to do next.|Short, fixed length of time to finish the chosen tasks.|Quick meeting to share progress and problems.|Shows the result to the customer for feedback.',
nesting:'The material the parts are cut from.|Fitted closely together so less is wasted.|What is left over. Some can be recycled.|Route the cutter follows.',
datumm:'One fixed edge that every size is measured from.|Any error stays small, because it doesn’t add up.|Each error is added to the one before.|Lots of small errors added together.',
gonogom:'Must fit. It checks the hole isn’t too small.|Must not fit. It checks the hole isn’t too big.|Has to be between the two sizes.',
micrometer:'Fixed face the part rests against.|Measured to 0.01 mm.|Moves in to touch the part.|Read this to get the size.|Clicks so the pressure is the same every time.',
vernierc:'Measure the outside of a part.|Measure the inside of a hole.|Fixed ruler along the body.|Moves with the jaw and shows the size.|Measures how deep a hole is.',
cmmm:'Moves the probe across the table.|Touches the part and records the point.|Compared with the CAD model.|Very flat, and it doesn’t change size much with heat.',
laserscan:'Shines a line of light on the part.|Sees the light that reflects back.|Isn’t touched, so soft or delicate parts are safe.|Build a 3D model to compare with the CAD.',
ultra:'Sends sound into the part and listens for the echo.|Travel through the metal and bounce back.|Reflects some of the sound early.|How early it comes shows how deep the fault is.',
xraym:'Aims X-rays at the part.|Checked without cutting it open.|Lets more X-rays through than solid metal.|Shows the hole as a different shade.',
windtun:'Moves air at a known speed.|Stays still while the air moves past it.|Let you see how the air flows.|Causes drag, which uses more fuel.',
hydrom:'Stores water high up.|Holds the water back.|The water gains speed as it falls.|Spun by the moving water.|Turns movement into electricity.',
windm:'Shaped so the wind turns them.|Housing at the top that turns to face the wind.|Lifts the blades up to where the wind is stronger.|Free and renewable, but it doesn’t always blow.',
solarm:'Free and renewable, but not at night.|Made of silicon cells that turn light into electricity.|Powers the building or goes to the grid.',
geom:'Heats the water. Always hot, so it works day and night.|Comes up under pressure.|Spun by the steam.|Turns movement into electricity.|Goes back down to be heated again.',
tidalm:'Rises and falls twice a day.|Wall across an estuary.|Spun by the water in both directions.|Fills at high tide and empties at low tide.',
biomassm:'Wood, crop or food waste.|Burns the waste to boil water.|High pressure, so it pushes hard on the blades.|Spun by the steam.|Turns movement into electricity.'};
const K={st:ST,sd:ST,tool:ST,dk:DK,hot:'#ff7a2f',pol:'#4aa3ff',pd:'#2676c9',wood:WD,wd:WH,cu:'#d08a55',zn:ZN,red:'#ff5a4a',gas:'#9fe3ff',grn:'#5bbf6a',liq:'#2f7db5',yel:'#ffd23f'},c01=S,lerp=l,dots=(n,g)=>rep(n,g),flat=s=>s[0]==='u'?'#b4c0ca':s,L_=(a,b,d,e,s,w,x)=>N(a,b,d,e,flat(s),w,x),
A=(x1,y1,x2,y2,s='#ffffff',o=1)=>{s=flat(s);const a=Math.atan2(y2-y1,x2-x1),q=11;return `<g opacity="${o}">${N(x1,y1,x2-Math.cos(a)*8,y2-Math.sin(a)*8,s,4)}${P(`M${f(x2)} ${f(y2)}L${f(x2-q*1.4*Math.cos(a-.5))} ${f(y2-q*1.4*Math.sin(a-.5))}L${f(x2-q*1.4*Math.cos(a+.5))} ${f(y2-q*1.4*Math.sin(a+.5))}z`,s)}</g>`};
// old style labels are [name, x, y, badge x, badge y] or [name, point(p), badge x, badge y]. WHAT holds the line on each part's job
const m=(id,n,g,l,lab,cap,d)=>{const w=(WHAT[id]||'').split('|');add(id,n,g,l,9,lab.map((q,i)=>typeof q[1]==='function'?[q[0],q[1],q[2],q[3],w[i]]:[q[0],[q[1],q[2]],q[3],q[4],w[i]]),cap,d,{bg:g==='Energy'?'sky':'plain'})};
const ring=(n,r=125,cx=320,cy=200,o=-90)=>Array.from({length:n},(_,i)=>{const a=(o+i*360/n)*Math.PI/180;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]}),
arcs=(n,r,f,g=26,cx=320,cy=200)=>Array.from({length:n},(_,i)=>{const q=x=>[cx+Math.cos(x*Math.PI/180)*r,cy+Math.sin(x*Math.PI/180)*r],s=-90+i*360/n+g,e=-90+(i+1)*360/n-g,[a,b]=q(s),[c,d]=q(e),[c2,d2]=q(e-9);return P(`M${a} ${b}A${r} ${r} 0 0 1 ${c} ${d}`,'none',f,5)+A(c2,d2,c,d,f)}).join(''),
disc=(x,y,on,s)=>C(x,y,44,on?K.pd:K.dk)+G(`translate(${x.toFixed(1)} ${y.toFixed(1)})`,s),
IC={look:C(-5,-5,13,'none','stroke="#fff" stroke-width="5"')+L_(5,5,18,18,'#fff',6),bulb:C(0,-6,14,K.yel)+R(-6,9,12,10,'#fff'),cube:P('M0 -20L18 -10V10L0 20L-18 10V-10z','none','#fff',4)+P('M-18 -10L0 0L18 -10M0 0V20','none','#fff',4),tick:P('M-16 2L-4 14L18 -12','none',K.grn,7),bin:R(-13,-10,26,28,'none','stroke="#fff" stroke-width="4"')+L_(-18,-14,18,-14,'#fff',5)+R(-5,-20,10,5,'#fff'),man:C(0,-11,8,'#fff')+P('M-15 18Q-15 0 0 0T15 18z','#fff'),fix:P('M-16 14L8 -10','none','#fff',8)+C(11,-12,10,'none','stroke="#fff" stroke-width="6" stroke-dasharray="46 17"'),mine:P('M-20 16L-4 -14L8 8L14 -2L22 16z','#fff'),fac:P('M-20 18V-4L-7 4V-4L6 4V-16H18V18z','#fff'),loop:P('M14 -8A16 16 0 1 0 16 6','none','#fff',5)+A(8,-16,17,-5,'#fff'),bar:R(-18,4,9,14,'#fff')+R(-5,-6,9,24,'#fff')+R(8,-16,9,34,'#fff'),list:dots(3,i=>R(-16,-14+i*12,6,6,K.yel)+R(-5,-14+i*12,22,6,'#fff')),lock:R(-14,-2,28,20,'#fff')+P('M-8 -2V-9A8 8 0 0 1 8 -9V-2','none','#fff',5)},
cyc=(id,n,g,l,it,cap)=>{const N=it.length,pt=ring(N);m(id,n,g,l,it.map(([t,ic],i)=>{const [x,y]=pt[i],d=[(x-320)/125,(y-200)/125];return [t,x+d[0]*44,y+d[1]*44,Math.max(30,Math.min(610,320+d[0]*(Math.abs(d[0])<.3?200:235)+(Math.abs(d[0])<.3?110:0))),Math.max(28,Math.min(372,200+d[1]*165))]}),cap,p=>{const k=Math.min(N-1,Math.floor(p*N));return arcs(N,125,'#b4c0ca',N>4?25:27)+pt.map(([x,y],i)=>disc(x,y,i===k,IC[it[i][1]])).join('')})};
const PL='Planning',ME='Measuring',EN='Energy';
cyc('iterative','Iterative design',PL,'iterative',[['Research','look'],['Ideate','bulb'],['Prototype','cube'],['Test','tick']],[[0,'Find out what the user needs.'],[.25,'Come up with many ideas.'],[.5,'Make a quick version.'],[.75,'Test it, then go round again with what you learned.']]);
cyc('circulareco','Circular economy',PL,'circular',[['Make','fac'],['Use','man'],['Repair and reuse','fix'],['Recycle','loop']],[[0,'Products are made with renewable energy and sustainable materials.'],[.25,'They are used for as long as possible.'],[.5,'They are maintained, repaired and passed on.'],[.75,'At the end, the materials go back into new products.']]);
cyc('dmaic','Six Sigma (DMAIC)',PL,'quality-systems',[['Define','list'],['Measure','bar'],['Analyse','look'],['Improve','fix'],['Control','lock']],[[0,'Say what the problem is.'],[.2,'Collect data on the defects.'],[.4,'Find the main causes.'],[.6,'Fix the process.'],[.8,'Keep checking, so the problem stays fixed.']]);
m('lineareco','Linear economy',PL,'circular',[['Take',120,150,120,60],['Make',320,150,320,60],['Dispose',520,150,520,60],['Landfill',540,330,440,365]],[[0,'Raw materials are taken from finite sources.'],[.33,'They are made into products.'],[.66,'Products are thrown away, often into landfill. Nothing comes back.']],p=>{const x=lerp(120,520,c01(p,.05,.75)),y=lerp(200,318,c01(p,.8,.95));return A(170,200,268,200,K.sd)+A(370,200,468,200,K.sd)+disc(120,200,p<.33,IC.mine)+disc(320,200,p>=.33&&p<.66,IC.fac)+disc(520,200,p>=.66,IC.bin)+P('M440 360Q520 250 610 360z','#7a5a38')+dots(6,i=>R(470+i*19,330-(i%3)*9,14,10,[K.zn,K.red,K.pol][i%3]))+C(x,p<.78?200:lerp(200,320,c01(p,.78,.95)),9,K.yel)});
m('plc','Product life cycle',PL,'lifecycle',[['Introduction',130,312,110,240],['Growth',250,245,170,130],['Maturity',365,118,365,50],['Decline',510,247,560,150],['Sales',70,120,28,60]],[[0,'Few sales while the product is new.'],[.25,'Sales and profit rise quickly.'],[.5,'Sales peak and competitors arrive. Most profit is made here.'],[.75,'Sales fall as the market is full or the product is out of date.']],p=>{const g=x=>330-212*Math.exp(-(((x-365)/(x<365?120:150))**2)),X=lerp(80,600,p);let d='';for(let x=80;x<=X;x+=6)d+=`${d?'L':'M'}${x} ${g(x).toFixed(1)}`;return R([80,185,295,440][Math.min(3,Math.floor(p*4))],60,[105,110,145,170][Math.min(3,Math.floor(p*4))],280,'#ffffff12')+L_(70,60,70,340,K.st,4)+A(70,340,620,340,K.st)+P(rep(87,i=>`${i?'L':'M'}${80+i*6} ${f(g(80+i*6))}`),'none','#ffffff33',4)+(d?P(d,'none',K.pol,7):'')+C(X,g(X),10,K.yel)});
m('cpanet','Critical path network',PL,'cpa',[['Critical path',145,155,130,50],['Task with float',145,245,130,350],['Node',400,200,400,120],['Start',70,200,40,90],['End',570,200,600,290]],[[0,'Each node is a task or event. Arrows show what must come first.'],[.3,'The longest route is the critical path. It sets the finish time.'],[.65,'The shorter task has float, so it can wait without delaying the end.']],p=>{const a=c01(p,.05,.55),b=c01(p,.05,.32),e=c01(p,.6,.92),t=(x1,y1,x2,y2,k,f)=>L_(x1,y1,x2,y2,'#3b4650',12)+(k>0?L_(x1,y1,lerp(x1,x2,k),lerp(y1,y2,k),f,12):'');return t(70,200,220,110,Math.min(1,a*2),K.red)+t(220,110,400,200,Math.max(0,a*2-1),K.red)+t(70,200,220,290,Math.min(1,b*2),K.pol)+t(220,290,400,200,Math.max(0,b*2-1),K.pol)+t(400,200,570,200,e,K.red)+[[70,200],[220,110],[220,290],[400,200],[570,200]].map(([x,y])=>C(x,y,30,K.dk)+C(x,y,22,K.st)).join('')});
m('ganttc','Gantt chart',PL,'cpa',[['Tasks down the side',83,110,40,50],['Time along the top',420,60,560,30],['Tasks that overlap',255,148,560,150],['Milestone',498,290,605,240],['Today',p=>[lerp(150,590,p),350],250,378]],[[0,'Each bar shows when a task starts and how long it lasts.'],[.35,'Bars that overlap can be worked on at the same time.'],[.75,'A milestone marks an important point, such as a sample being approved.']],p=>{const T=[[150,130],[230,150],[330,130],[430,70]],X=lerp(150,590,p);return dots(11,i=>L_(150+i*44,70,150+i*44,350,'#ffffff14',2))+A(150,64,610,64,K.st)+T.map(([x,w],i)=>R(40,98+i*56,86,24,K.dk)+R(x,98+i*56,w,24,'#3b4650')+R(x,98+i*56,Math.max(0,Math.min(w,X-x)),24,[K.pol,K.grn,K.yel,K.cu][i])).join('')+P('M498 276l13 13l-13 13l-13 -13z','#fff')+L_(X,70,X,352,K.red,4)});
m('sprint','Scrum sprint',PL,'quality-systems',[['Product backlog',110,150,60,60],['Sprint planning',215,200,215,310],['Sprint',400,98,400,34],['Daily stand up',470,150,590,120],['Sprint review',545,255,590,350]],[[0,'The product owner keeps a wish list.'],[.2,'The team picks tasks for one short sprint.'],[.35,'Work goes round, with a quick meeting every day.'],[.8,'Results are shown, then the team decides what to do better next time.']],p=>{const a=(-180+c01(p,.25,.8)*720)*Math.PI/180;return dots(5,i=>R(70,112+i*34,80,26,i===0&&p>.18?'#3b4650':[K.yel,K.pol,K.grn,K.cu,K.zn][i]))+A(160,200,188,200,'#fff')+R(194,170,44,60,K.dk)+R(202,p>.18?186:240,28,p>.18?26:0,K.yel)+A(244,200,288,200,'#fff')+C(400,200,102,'none',`stroke="${K.pd}" stroke-width="16"`)+C(470,150,24,K.dk)+C(462,146,6,'#fff')+C(478,146,6,'#fff')+C(470,158,6,'#fff')+(p>.24&&p<.82?C(400+Math.cos(a)*102,200+Math.sin(a)*102,15,K.yel):'')+A(500,226,528,244,'#fff')+R(530,236,54,44,K.dk)+(p>.82?G('translate(557 258)',IC.tick):'')});
m('nesting','Nesting on a sheet',PL,'efficiency2',[['Sheet',50,120,28,40],['Nested parts',200,130,200,36],['Waste',p=>[590,205],600,60],['Tool path',p=>[lerp(80,560,p),300],320,375]],[[0,'Shapes are arranged closely in CAD.'],[.3,'Turning every other part round leaves smaller gaps.'],[.6,'The cutter follows an efficient path, so there is less waste.']],p=>{const k=c01(p,.08,.4);return R(50,70,560,260,K.wood)+dots(10,i=>{const r=Math.floor(i/5),c=i%5,f=c%2,x=c*lerp(110,78,k),y=80+r*lerp(130,124,k);return G(`translate(${(60+x).toFixed(1)} ${y.toFixed(1)})${f?` rotate(${(180*k).toFixed(1)} 52 58)`:''}`,P('M34 0H70L104 116H0z',K.pd,'#fff',2))})+R(lerp(604,476,k),72,lerp(4,132,k),256,'#ffffff30')+(p>.55?C(lerp(80,560,p),300,9,K.red):C(lerp(80,560,p),300,5,K.red))});
m('datumm','Measuring from a datum',PL,'accuracy',[['Datum edge',80,120,40,40],['From one datum',320,100,560,40],['From the last hole',360,290,540,368],['Cumulative error',p=>[lerp(510,556,c01(p,.35,.8)),255],600,190]],[[0,'Every hole on the top part is measured from one edge.'],[.35,'On the bottom part, each hole is measured from the last one.'],[.7,'Its small errors add up, so the last hole ends up in the wrong place.']],p=>{const k=c01(p,.35,.8);return R(80,110,520,60,K.st)+R(80,225,520,60,K.st)+L_(80,70,80,310,K.red,6)+[150,270,390,510].map((x,i)=>C(x,140,13,VOID)+L_(80,100-i*11,x,100-i*11,K.pol,3)+L_(x,100-i*11,x,126,K.pol,1.5)+C(x,255,14,'none','stroke="#fff" stroke-width="2" stroke-dasharray="4 4"')+C(x+k*(i+1)*11,255,13,VOID)+L_(i?[150,270,390][i-1]+k*i*11:80,302,x+k*(i+1)*11,302,K.cu,4)+L_(x+k*(i+1)*11,294,x+k*(i+1)*11,310,K.cu,3)).join('')});
m('gonogom','Go/no-go gauge',ME,'accuracy',[['Go end',p=>[p>.5?225+gx(p):425+gx(p),200],90,90],['No-go end',p=>[p>.5?420+gx(p):230+gx(p),200],320,330],['Hole being checked',p=>[p>.5?120:530,p>.5?168:168],p=>0,0]].map((l,i)=>i<2?l:['Hole being checked',p=>[560,155],580,60]),[[0,'The part has a hole that must be inside tolerance.'],[.1,'The go end must fit.'],[.5,'Turn it round. The no-go end must not fit.'],[.85,'Fits one and not the other, so the part passes.']],p=>{const f=p>.5,x=gx(p);return P('M520 90H600V310H520V232H600V168H520z',K.sd)+R(520,168,80,64,VOID)+D3d({h:200,full:1,z:-35},R(270+x,182,110,36,K.dk))+dots(6,i=>R(284+i*15+x,182,4,36,'#0005'))+D3d({h:200,full:1,z:-35},f?R(380+x,162,80,76,K.red)+R(180+x,170,90,60,K.grn):R(380+x,170,90,60,K.grn)+R(190+x,162,80,76,K.red))+(p>.42&&p<.5||p>.85?G('translate(560 50) scale(1.4)',IC.tick):'')});
function gx(p){return p<.5?c01(p,.1,.25)*110-c01(p,.35,.48)*110:c01(p,.6,.72)*58}

m('micrometer','Micrometer',ME,'accuracy',[['Anvil',150,200,60,90],['Part',p=>[185,220],185,330],['Spindle',p=>[lerp(265,222,c01(p,.15,.6))+10,200],262,110],['Sleeve scale',385,192,385,100],['Ratchet',p=>[lerp(590,557,c01(p,.15,.6)),200],585,300]],[[0,'The part goes between the anvil and the spindle.'],[.15,'Turning the thimble moves the spindle in tiny, exact steps.'],[.6,'The ratchet clicks at the same pressure every time. Read the scale.']],p=>{const d=c01(p,.15,.6),x=lerp(253,220,d);return P('M118 180V260Q118 330 220 330Q330 330 330 230V170H350V250Q345 372 220 372Q80 372 80 250V180z',K.tool)+D3d({h:200,full:1,z:-25},R(80,180,70,40,K.dk)+R(140,186,20,28,K.zn))+R(160,170,60,60,K.wood)+D3d({h:200,full:1,z:-25},R(x,188,140,24,K.zn))+D3d({h:200,full:1,z:-25},R(330,176,130,48,K.st))+dots(12,i=>L_(345+i*9,184,345+i*9,i%5?194:202,'#222',2))+D3d({h:200,full:1,z:-25},R(x+190,166,120,68,K.sd))+dots(7,i=>{const q=(p*8+i/7)%1;return L_(x+192,168+q*64,x+(i%2?204:212),168+q*64,'#111',2)})+D3d({h:200,full:1,z:-25},R(x+310,184,44,32,K.dk))+dots(4,i=>L_(x+320+i*9,184,x+320+i*9,216,'#0008',3))});
m('vernierc','Vernier callipers',ME,'accuracy',[['Outside jaws',p=>[172,280],90,350],['Inside jaws',p=>[166,118],90,60],['Main scale',420,172,470,70],['Sliding display',p=>[vx(p)+60,180],vernLab,0],['Depth probe',p=>[Math.min(628,590+vx(p)-250),187],590,290]].map((l,i)=>i===3?['Sliding display',p=>[vx(p)+60,215],330,320]:l),[[0,'The large jaws close round the outside of a part.'],[.45,'The small jaws open inside a hole.'],[.75,'The probe slides out of the end to measure depth.']],p=>{const x=vx(p);return R(120,160,470,40,K.st)+dots(38,i=>L_(200+i*10,160,200+i*10,i%5?168:176,'#222',1.5))+P('M120 160V310L172 330V200H172V160z',K.sd)+P('M140 160L160 90L172 90V160z',K.sd)+P(`M${x-60} 160V90L${x-48} 90L${x-28} 160V200H${x-60}z`,K.sd)+P(`M${x-60} 200V330L${x-10} 310V200z`,K.sd)+R(x-60,146,170,72,K.dk)+R(x-20,156,84,34,'#c9e3c4')+R(x+110,182,250,9,K.zn)+C((172+x-60)/2,270,(x-60-172)/2,K.wood)});
function vernLab(p){return[0,0]}function vx(p){return 250+c01(p,.45,.7)*56-c01(p,.85,1)*56+(1-c01(p,.05,.2))*50}
m('cmmm','Coordinate measuring machine',ME,'quality-control',[['Gantry',160,70,60,60],['Probe',p=>[qx(p),qy(p)-36],470,70],['Part',330,290,540,250],['Flat granite table',140,345,60,300]],[[0,'The part sits on a very flat table.'],[.15,'The probe touches the part at set points.'],[.75,'The 3D points are compared with the CAD model.']],p=>{const x=qx(p),y=qy(p);return R(70,330,500,40,K.tool)+R(110,60,26,270,K.dk)+R(504,60,26,270,K.dk)+R(96,50,448,34,K.sd)+R(x-26,44,52,46,K.dk)+R(x-9,88,18,Math.max(0,y-150),K.st)+R(x-13,y-66,26,24,K.dk)+L_(x,y-44,x,y-10,K.zn,4)+C(x,y-7,7,K.red)+P('M210 330V290H280V250H380V290H440V330z',K.wood)+Q5.map(([a,b],i)=>p>.15+i*.12+.08?C(a,b,5,K.grn):'').join('')});
const Q5=[[230,290],[262,290],[310,250],[350,250],[415,290]];function qi(p){return Math.max(0,Math.min(4.999,(p-.15)/.12))}function qx(p){const q=qi(p),i=Math.floor(q);return lerp(Q5[Math.max(0,i-1)][0],Q5[i][0],c01(q-i,0,.5))}function qy(p){const q=qi(p),i=Math.floor(q),f=q-i;return p<.13||p>.78?200:Q5[i][1]-Math.max(0,1-c01(f,.45,.75)+c01(f,.9,1))*42}
m('laserscan','Laser scanning',ME,'quality-control',[['Laser',150,80,70,60],['Sensor',300,80,390,50],['Part',p=>[250,300],70,300],['3D points on the computer',520,200,560,80]],[[0,'A laser line sweeps over the part without touching it.'],[.3,'A sensor sees the light that reflects back.'],[.7,'Thousands of points build a 3D model to compare with the CAD.']],p=>{const x=lerp(140,320,c01(p,.08,.9)),f=a=>300-70*Math.exp(-(((a-230)/48)**2));return R(120,50,60,44,K.dk)+R(270,50,60,44,K.sd)+C(300,94,10,VOID)+L_(150,94,x,f(x),K.red,4)+L_(x,f(x),300,94,K.red,2,'stroke-dasharray="6 6"')+P('M120 330V300Q190 296 205 250Q230 212 255 250Q270 296 340 300V330z',K.st)+C(x,f(x),7,K.red)+R(420,120,190,150,'#0a0d10',`stroke="${K.dk}" stroke-width="10"`)+R(490,275,50,30,K.dk)+dots(34,i=>{const a=140+i*5.4;return a<x?C(440+(a-140)*.82,f(a)-60,3,K.grn)+C(440+(a-140)*.82,f(a)-48,2,K.grn):''})});
m('ultra','Ultrasonic testing',ME,'quality-control',[['Transducer',p=>[ux(p),110],470,50],['Sound waves',p=>[ux(p),190],60,190],['Hidden crack',360,240,480,365],['Echo on the screen',560,190,590,330]],[[0,'A probe sends sound waves into the part.'],[.35,'Waves bounce back early if they hit a crack.'],[.7,'An early echo on the screen shows where the fault is.']],p=>{const x=ux(p),h=Math.abs(x-345)<45,b=h?238:320;return R(60,140,400,180,K.sd)+P('M310 244l30 -10l24 12l32 -8','none',VOID,7)+R(x-24,92,48,46,K.dk)+dots(5,i=>{const q=(p*8+i/5)%1;return P(`M${x-16} ${146+q*(b-150)}q16 12 32 0`,'none',K.gas,3,`opacity="${(1-q*.6).toFixed(2)}"`)})+R(490,110,130,120,'#0a0d10',`stroke="${K.dk}" stroke-width="8"`)+P(`M498 210h14l5 -70l5 70h22${h?'l5 -50l5 50':'h10'}h22l5 -40l5 40h20`,'none',K.grn,3)});
function ux(p){return lerp(110,410,c01(p,.05,.6))-c01(p,.72,.95)*65}
m('xraym','X-ray testing',ME,'quality-control',[['X-ray source',320,60,440,50],['Casting',200,190,70,190],['Hidden hole',365,195,540,150],['Image on the detector',413,330,560,290]],[[0,'X-rays are aimed at the part.'],[.25,'They pass through. Thicker metal absorbs more.'],[.6,'A hidden hole lets more through, so it shows on the image.']],p=>{const k=c01(p,.1,.35),i=c01(p,.35,.7);return R(280,34,80,44,K.dk)+(k?P(`M320 78L${lerp(320,130,k)} ${lerp(78,320,k)}H${lerp(320,510,k)}z`,K.gas,'none',0,'opacity=".22"'):'')+R(170,150,300,90,K.sd)+C(365,195,20,VOID,'stroke="#fff6" stroke-width="2" stroke-dasharray="4 4"')+R(120,318,400,22,'#0a0d10')+R(150,320,340,18,K.zn,`opacity="${(i*.35).toFixed(2)}"`)+R(385,320,56,18,'#fff',`opacity="${i.toFixed(2)}"`)});
m('windtun','Wind tunnel',ME,'product-testing',[['Fan',80,200,50,60],['Model being tested',330,240,330,350],['Smoke lines',500,129,560,50],['Rough air behind it',470,225,585,300]],[[0,'A fan moves air at a known speed.'],[.3,'Smoke shows how the air flows over the model.'],[.65,'Rough air behind it means drag, so the shape is changed and tested again.']],p=>R(30,96,590,216,'#20272c')+P('M30 82L130 102H620V112H130L30 92z',DK)+P('M30 330L130 310H620V300H130L30 320z',DK)+G(`translate(80 205) rotate(${(p*2400).toFixed(0)})`,dots(4,i=>G(`rotate(${i*90})`,P('M0 0Q14 -40 0 -78Q-18 -40 0 0',K.st))))+C(80,205,12,K.dk)+dots(6,i=>{const y=128+i*24,b=i<5?(5-i)*0:0,u=i<4?-lerp(6,34,i/4):-46;return P(`M130 ${y}C200 ${y} 230 ${y} 270 ${y+u}S390 ${y+u} 440 ${y+(i>2?-8:0)}T620 ${y}`,'none',K.gas,3,`stroke-dasharray="26 12" stroke-dashoffset="${(-p*1500).toFixed(0)}" opacity=".8"`)})+D3d({d:80,z:-20},P('M240 276V250Q262 232 290 228Q316 196 352 196Q388 198 404 228Q432 232 436 250V276z',K.red))+P('M302 228Q322 206 350 206Q376 208 390 228z',K.gas)+C(278,278,17,'#111')+C(396,278,17,'#111')+dots(4,i=>{const q=(p*5+i/4)%1;return G(`translate(${446+q*90} ${222+i%2*30}) rotate(${q*500})`,P('M-10 0A10 10 0 1 1 4 9','none','#fff',3,`opacity="${(1-q).toFixed(2)}"`))}));
// energy
const gen=(x,y,p)=>R(x-34,y-26,68,52,K.dk)+gear(x,y,18,p*1500,K.yel,6),bolt=(x,y)=>D3d({d:9},P(`M${x} ${y-16}l-10 18h8l-4 14l14 -20h-8l6 -12z`,K.yel)),turb=(x,y,p,r=30)=>C(x,y,r+5,VOID)+G(`translate(${x} ${y}) rotate(${(p*1700).toFixed(0)})`,dots(6,i=>G(`rotate(${i*60})`,P(`M0 0Q10 ${-r/2} 0 ${-r}Q-8 ${-r/2} 0 0`,K.st))))+C(x,y,6,K.dk),flow=(d,p,c=K.gas,w=4)=>P(d,'none',c,w,`stroke-dasharray="14 16" stroke-dashoffset="${(-p*900).toFixed(0)}"`);
m('hydrom','Hydroelectric power',EN,'energy',[['Reservoir',120,140,60,50],['Dam',300,130,360,60],['Pipe down to the turbine',350,270,250,365],['Turbine',460,310,460,372],['Generator',460,225,560,150]],[[0,'A dam holds back water high up.'],[.25,'Water falls through a pipe and gains speed.'],[.55,'It spins a turbine, which drives a generator.'],[.8,'The gate can be closed to save water for later.']],p=>R(20,110,260,250,K.liq)+P('M20 118q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t20 0V130H20z',K.gas,'none',0,'opacity=".5"')+P('M270 90H320L390 360H270z',K.zn)+P('M270 240L430 300V322L270 268z',K.pd)+flow('M274 254L440 312',p)+R(390,340,240,24,K.liq)+turb(460,310,p)+L_(460,250,460,300,K.st,8)+gen(460,225,p)+A(496,225,560,225,K.yel)+bolt(590,225));
m('windm','Wind turbine',EN,'energy',[['Blades',p=>[300+Math.sin(p*5*Math.PI)*70,152-Math.cos(p*5*Math.PI)*70],140,50],['Nacelle (generator inside)',360,150,510,90],['Tower',330,300,440,320],['Wind',110,190,60,270]],[[0,'Wind pushes the shaped blades round.'],[.3,'The shaft turns a generator inside the nacelle.'],[.7,'Electricity goes down the tower to the grid.']],p=>dots(3,i=>flow(`M30 ${110+i*70}H250`,p+i*.1,K.gas,5))+P('M322 160H342L352 380H312z',K.zn)+R(300,132,110,40,K.st)+gear(370,152,14,p*2000,K.yel,6)+G(`translate(300 152) rotate(${(p*900).toFixed(0)})`,dots(3,i=>G(`rotate(${i*120})`,P('M0 0Q16 -50 4 -118Q-10 -50 0 0','#fff'))))+C(300,152,11,K.dk)+flow('M332 180V372',p,K.yel,4));
m('solarm','Solar power',EN,'energy',[['Sunlight',220,130,90,170],['Photovoltaic panel',330,235,240,350],['Electric current',480,300,430,365]],[[0,'Light hits the photovoltaic cells.'],[.35,'It knocks electrons free in the silicon, which makes a current.'],[.7,'The current powers the building or goes to the grid.']],p=>D3d({v:110,full:1},C(110,80,40,K.yel))+C(110,80,56,K.yel,'opacity=".25"')+dots(4,i=>flow(`M${160+i*22} ${120-i*14}L${290+i*36} ${240-i*26}`,p+i*.07,K.yel,4))+D3d({d:12},P('M240 270L420 140L470 200L290 330z',K.pd,'#fff',4))+dots(3,i=>L_(285+i*45,238-i*32,335+i*45,298-i*32,'#fff8',2))+L_(265,300,445,170,'#fff8',2)+flow('M400 262Q440 320 540 300',p,K.yel,5)+P('M530 270L575 232L620 270V330H530z',K.dk)+R(562,290,26,24,p>.5?K.yel:VOID));
m('geom','Geothermal power',EN,'energy',[['Hot rock',200,360,60,365],['Hot water and steam rising',170,230,60,200],['Turbine',300,110,300,40],['Generator',430,110,430,40],['Cooled water returns',500,250,600,250]],[[0,'Rock deep underground heats water.'],[.3,'Hot water and steam rise up a pipe.'],[.6,'Steam spins a turbine and generator.'],[.8,'Cooled water is pumped back down.']],p=>R(0,170,640,40,'#5f7a3c')+R(0,210,640,110,'#6b4a2c')+R(0,320,640,80,'#8c2f1a')+dots(7,i=>C(50+i*92,365,16,K.hot,'opacity=".7"'))+R(158,110,24,220,K.dk)+flow('M170 330V112H262',p,K.hot,7)+turb(300,110,p,34)+L_(334,110,398,110,K.st,8)+gen(430,110,p)+bolt(500,70)+R(488,140,24,190,K.dk)+flow('M320 144V156H500V330',p,K.gas,7));
m('tidalm','Tidal barrage',EN,'energy',[['Sea',90,p=>0,0,0],['Barrage',320,110,380,50],['Turbine',320,290,320,372],['Basin behind it',540,p=>0,0,0]].map((l,i)=>i===0?['Sea',p=>[90,ty(p)[0]+30],60,60]:i===3?['Basin behind it',p=>[550,ty(p)[1]+30],580,60]:l),[[0,'The tide rises on the sea side.'],[.3,'Water flows through turbines into the basin.'],[.6,'When the tide falls, it flows back out and turns them again.']],p=>{const [a,b]=ty(p),r=a<b;return R(0,a,270,400-a,K.liq)+R(370,b,270,400-b,K.liq)+P('M270 90H370V360H270z',K.zn)+R(270,262,100,56,VOID)+flow(r?'M200 290H440':'M440 290H200',p,K.gas,6)+turb(320,290,r?p:-p,26)+R(0,360,640,40,'#7a6a45')});
function ty(p){return [200-90*Math.sin(p*Math.PI*2),200-70*Math.sin(p*Math.PI*2-.9)]}
m('biomassm','Biomass power',EN,'energy',[['Organic waste',90,250,60,140],['Furnace',210,270,210,370],['Steam',330,120,330,50],['Turbine',430,190,430,300],['Generator',560,190,560,290]],[[0,'Wood waste, crop waste or food waste is burned.'],[.3,'The heat boils water to make steam.'],[.6,'Steam spins a turbine and generator. Carbon dioxide is released.']],p=>dots(5,i=>{const q=(p*2+i/5)%1;return R(40+q*110,262-q*14,24,14,K.wd,`rx="4"`)})+L_(30,282,160,262,K.st,6)+R(160,130,110,200,K.dk)+R(172,150,86,60,K.liq)+dots(4,i=>P(`M${180+i*20} 318q-9 -22 5 -${34+8*Math.sin(p*60+i*2)}q14 22 5 ${34+8*Math.sin(p*60+i*2)}z`,i%2?K.hot:K.yel))+R(180,70,24,60,K.dk)+dots(3,i=>{const q=(p*3+i/3)%1;return C(192+q*30,62-q*44,8+q*12,'#8b949b',`opacity="${(.7-q*.7).toFixed(2)}"`)})+flow('M258 170H300V120H400V166',p,'#fff',7)+turb(430,190,p,34)+L_(464,190,526,190,K.st,8)+gen(560,190,p));
}
// ---------- the game
const GR=['Metal','Joining','Cutting','Wood joints','Wood','Polymers','Paper','Finishes','Printing','Planning','Measuring','Energy'],TI={Planning:'Planning and cycles',Measuring:'Measuring and testing',Energy:'Energy sources',Metal:'Forming metal',Joining:'Joining metal',Cutting:'Cutting metal',Wood:'Forming wood',Paper:'Paper and board'};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let X=null,run=null;// X: what the site lends us (save data, helpers). run: a set of five in progress
const sky='<linearGradient id="lbSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f4b6b"/><stop offset=".7" stop-color="#4d8aa8"/><stop offset="1" stop-color="#2b4f60"/></linearGradient>';
const setup=()=>{if($('#lbdefs'))return;const d=document.createElement('div');d.id='lbdefs';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML=`<svg width="0" height="0">${defs.replace('</defs>',sky+'</defs>')}</svg>`;document.body.append(d);const s=document.createElement('style');s.id='lbcss';s.textContent=CSS;document.head.append(s)};
const CSS=`#mv3{position:absolute;inset:0}
.lbx{position:relative;aspect-ratio:8/5;overflow:hidden}.lbx svg{position:absolute;inset:0;width:100%;height:100%;background:none}.lbx canvas{position:absolute;inset:0;width:100%;height:100%}.scrub .d3{margin-left:auto;white-space:nowrap}.scrub .d3[aria-pressed=true]{background:#0078d7;color:#fff}.lbx .bdg{transition:opacity .2s}.lbx .bdg.off{opacity:.5}.lbx .bdg.hi circle{stroke:#ffd23f;stroke-width:5}.lbx .bdg:hover circle{fill:#2b95ea}
.slots span small{display:block;color:var(--soft);font-size:14px;line-height:1.3;font-weight:400}.slots .right{align-items:start}.slots button:disabled{opacity:1}.slots b{margin-top:1px}
.lbx .go1{animation:lbp .5s}@keyframes lbp{40%{r:25px}}`;
// ---- 3D: the Make game's make3d.js, fetched the first time it is switched on. D3 is how deep the solids are and which are round
const D3={wroughtforge:{deep:90},bend:{deep:200},rolling:{deep:150},lowtemp:{deep:120},oxy:{deep:110},flame:{deep:120},plasma:{deep:120},laser:{deep:120},punch:{ax:{v:320}},dovetail:{deep:80},comb:{deep:100},housing:{deep:120},halflap:{deep:80},dowel:{deep:80},cam:{deep:110},woodturn:{ax:{h:200}},routing:{deep:200},calender:{deep:160,bench:false},crease:{deep:180},cathodic:{deep:150},pressuretreat:{deep:170},flexo:{deep:160,bench:false},digital:{deep:150},foil:{deep:170},plc:{deep:26},cpanet:{deep:34},ganttc:{deep:26},sprint:{deep:36},iterative:{deep:36},circulareco:{deep:36},dmaic:{deep:36},lineareco:{deep:40},nesting:{deep:24},datumm:{deep:50},gonogom:{deep:70},micrometer:{deep:50},vernierc:{deep:36},cmmm:{deep:150},laserscan:{deep:110},ultra:{deep:120},xraym:{deep:130},windtun:{deep:120},hydrom:{deep:170},windm:{deep:40},solarm:{deep:60},geom:{deep:120},tidalm:{deep:170},biomassm:{deep:90}};
const opt3=m=>m.job?undefined:{bench:!m.bg,...D3[m.id]};
let L3=null;const load3=()=>window.MAKE3D?Promise.resolve():L3??=new Promise((y,n)=>{const s=document.createElement('script');s.src='make3d.js';const bad=()=>{L3=null;s.remove();n()};s.onload=()=>window.MAKE3D?y():bad();s.onerror=bad;document.head.append(s)});
const bare=m=>m.bg?back(m):RAW(0,0,640,400,'url(#mkBg)')+C(320,40,330,'url(#mkLa)');
const back=m=>m.bg==='sky'?RAW(0,0,640,400,'url(#lbSk)'):m.bg==='plain'?RAW(0,0,640,400,'url(#mkBg)')+C(320,40,330,'url(#mkLa)'):wall;
const spot=(q,p,t)=>typeof q[1]==='function'?q[1](p,t):q[1];
// in 3D the numbers in the top right move down, clear of the view cube
const seats=(m,on)=>{const S=m.lab.map(q=>[q[2],q[3]]);if(on)S.forEach((s,i)=>{if(s[0]<515||s[1]>105)return;let y=124;while(y<380&&S.some((o,k)=>k!==i&&Math.hypot(o[0]-s[0],o[1]-y)<40))y+=8;s[1]=y});return S};
// eye: the 3D view, which says where a point of the drawing is once the model has been turned
const leads=(m,p,t,eye)=>{const S=seats(m,eye);return m.lab.map((q,i)=>{const a=spot(q,p,t);if(!a)return '';const [x,y]=eye?eye.at(...a):a,[bx,by]=S[i];return `<path d="M${bx} ${by}L${f(x)} ${f(y)}" stroke="#000" stroke-opacity=".45" stroke-width="5"/><path d="M${bx} ${by}L${f(x)} ${f(y)}" stroke="#fff" stroke-width="2"/><circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#fff" stroke="#000" stroke-opacity=".5" stroke-width="1.5"/>`}).join('')};
const nums=(m,ok,on)=>seats(m,on).map(([x,y],i)=>`<g class="bdg${ok[i]?' ok':''}" data-i="${i}"><circle cx="${x}" cy="${y}" r="17"${ok[i]===2?' class="go1"':''}/><text x="${x}" y="${y+6}" text-anchor="middle">${i+1}</text></g>`).join('');
let nth=0;const still=(m,p=.55)=>{setup();const k='-l'+(++nth);return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${back(m)}${m.d(p,p*m.sec).replace(/id="((?:mk|lb)\w+)"/g,`id="$1${k}"`).replace(/clip-path="url\(#(\w+)\)"/g,`clip-path="url(#$1${k})"`)}</svg>`};
const D_=()=>X.S().md??={};
const tile=m=>{const v=D_()[m.id];return `<a class="tile md" style="--g:#262b30" href="#model-${m.id}"><span class="ph">${still(m)}</span><span class="cap"><b>${X.esc(full(m.n))}</b></span>${v?`<span class="n" style="--g:${v>=1?'#107c10':'#0078d7'}">${Math.round(v*100)}%</span>`:''}</a>`};
const hub=()=>{run=null;const main=X.main;main.innerHTML=`<h2>Practice</h2>${X.tabs()}<div class="bar" style="margin:0 0 22px"><button class="go" id="mr">Word bank: 5 random processes</button></div><div class="groups" style="margin-top:0">${GR.map(g=>`<section><h3>${TI[g]||g}</h3><div class="mgrid">${M.filter(m=>m.g===g).map(tile).join('')}</div></section>`).join('')}</div>`;
 $('#mr').onclick=()=>{run={q:M.map(m=>[Math.random()**(1/(1.3-(D_()[m.id]||0))),m]).sort((a,b)=>b[0]-a[0]).slice(0,5).map(x=>x[1]),i:0,s:0,m:0};location.hash='model-'+run.q[0].id}};
// words from other models that can't be confused with this one's own
const stems=s=>s.toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(w=>w.length>2).map(w=>w.replace(/(ers|er|es|s|ing|ed)$/,''));
const decoys=m=>{const own=new Set(m.lab.flatMap(q=>stems(q[0])));return X.shuffle([...new Set(M.filter(x=>x.g===m.g&&x!==m).flatMap(x=>x.lab.map(q=>q[0])))].filter(n=>!stems(n).some(w=>own.has(w)))).slice(0,2)};
const play=m=>{setup();const {main,esc,shuffle,calm,save}=X,five=run&&run.q[run.i]===m;if(!five)run=null;
 let p=0,on=!calm,last=0,named=!five,ok=m.lab.map(()=>0),first=m.lab.map(()=>1),pick=null,nameOK=1,old='',hid='',eye=null,h2='',l0='';
 const bank=shuffle([...m.lab.map(q=>q[0]),...decoys(m)]),drags=e=>e.dataTransfer.getData('text');
 main.innerHTML=`<div class="mhd"><a class="btn" href="#models">All processes</a><h2 id="mn2"></h2>${five?`<span class="sub">${run.i+1} of 5 · ${run.s} points</span>`:''}</div><div class="mstage"><div class="tasks mv"><div class="lbx" id="mx3"><svg id="mw0" viewBox="0 0 640 400" aria-hidden="true">${back(m)}</svg><div id="mv3"><svg id="ms" viewBox="0 0 640 400" role="img" aria-label="Moving drawing with ${m.lab.length} numbered parts"><g id="mg"></g><g id="ml"></g><g id="mb"></g></svg></div></div><div class="scrub"><button id="mp" aria-label="Play or pause"></button><input id="mq" type="range" min="0" max="1000" value="0" aria-label="Step through the process"><button class="d3" id="m3" aria-pressed="false">3D</button></div><p id="mc" class="mcap"></p></div><div class="tasks mw" id="mw"></div></div>`;
 const mg=$('#mg'),mb=$('#mb'),ml=$('#ml'),mq=$('#mq'),mc=$('#mc'),mw=$('#mw');
 const draw=()=>{const t=p*m.sec,h=m.d(p,t);if(eye)try{mg.innerHTML!==(h2=eye.draw(h))&&(mg.innerHTML=h2)}catch(e){console.error(e);flip(0);return}else if(h!==old)mg.innerHTML=old=h;if(named){const L=leads(m,p,t,eye);if(L!==l0)ml.innerHTML=l0=L;const z=m.lab.map(q=>spot(q,p,t)?'':'off').join();if(z!==hid){hid=z;const a=z.split(',');$$('.bdg',mb).forEach((g,i)=>g.classList.toggle('off',!!a[i]))}}const s=named?m.cap.filter(x=>p>=x[0]).at(-1)[1]:'';if(mc.textContent!==s)mc.textContent=s;mq.value=p*1000};
 const btn=()=>$('#mp').textContent=on?'Pause':'Play';btn();$('#mp').onclick=()=>{on=!on;btn()};mq.oninput=()=>{on=false;btn();p=mq.value/1000;draw()};
 // jump to a moment when part i can be seen
 const find=i=>{if(spot(m.lab[i],p,p*m.sec))return;for(let k=1;k<=60;k++){const q=(p+k/60)%1;if(spot(m.lab[i],q,q*m.sec)){p=Math.min(.995,q+.02);if(!spot(m.lab[i],p,p*m.sec))p=q;on=false;btn();draw();return}}};
 const tick=t=>{if(!mg.isConnected){eye?.close();eye=null;return}requestAnimationFrame(tick);const dt=Math.min(60,t-last);last=t;if(document.hidden)return;if(!on){eye&&draw();return}p=(p+dt/1000/m.sec)%1;draw()};
 const flip=async v=>{const b=$('#m3');if(v){b.disabled=true;try{await load3().catch(()=>new Promise(r=>setTimeout(r,800)).then(load3));if(!mg.isConnected)return;eye=MAKE3D.open($('#mv3'),m.job||'lb-'+m.id,opt3(m));$('#mw0').innerHTML=bare(m);b.textContent='3D'}catch{eye=null;v=false;b.textContent='3D didn’t load. Try again'}b.disabled=false}else if(eye){eye.close();eye=null;$('#mw0').innerHTML=back(m)}old='';b.setAttribute('aria-pressed',!!v);if(named){mb.innerHTML=nums(m,ok,eye);hid=''}draw();return v};
 $('#m3').onclick=()=>{const v=!eye;X.S().v3=v?1:0;save();flip(v)};
 draw();requestAnimationFrame(tick);if(X.S().v3!==0)flip(1);// on unless the player turned it off

 const title=()=>$('#mn2').textContent=named?m.n:'Which process is this?';title();
 const ask=()=>{const o=[m.n,...shuffle(M.filter(x=>x.g===m.g&&x!==m)).slice(0,3).map(x=>x.n)];while(o.length<4)o.push(shuffle(M.filter(x=>!o.includes(x.n)))[0].n);
  mw.innerHTML=`<div class="task"><div class="opts">${shuffle(o).map(x=>`<button>${esc(x)}</button>`).join('')}</div></div>`;$$('button',mw).forEach(b=>b.onclick=()=>{if(b.textContent===m.n){named=true;title();words();draw()}else{nameOK=0;b.classList.add('wrong');b.disabled=true}})};
 const place=(i,w)=>{if(ok[i]||!w)return;pick=null;if(m.lab[i][0]===w){ok=ok.map(x=>x&&1);ok[i]=2;words();if(ok.every(Boolean))end()}else{first[i]=0;words(i)}};
 const words=bad=>{mb.innerHTML=nums(m,ok,eye);hid='';draw();mw.classList.remove('pk');mw.innerHTML=`<div class="task"><div class="bank" role="group" aria-label="Word bank">${bank.map(w=>{const u=m.lab.some((q,i)=>ok[i]&&q[0]===w);return `<button draggable="${!u}" ${u?'disabled':''} aria-pressed="false">${esc(w)}</button>`}).join('')}</div><ol class="slots">${m.lab.map((q,i)=>`<li><button class="${ok[i]?'right':''}${bad===i?' miss':''}" data-i="${i}" ${ok[i]?'':`aria-label="Part ${i+1}"`}><b>${i+1}</b><span>${ok[i]?esc(q[0])+(q[4]?`<small>${esc(q[4])}</small>`:''):''}</span></button></li>`).join('')}</ol><div class="bar" id="mx">${ok.every(Boolean)?'':'<button id="mz">Show labels</button>'}</div></div>`;
  $$('.bank button',mw).forEach(b=>{b.onclick=()=>{pick=pick===b.textContent?null:b.textContent;$$('.bank button',mw).forEach(x=>x.setAttribute('aria-pressed',x.textContent===pick));mw.classList.toggle('pk',!!pick)};b.ondragstart=e=>{pick=b.textContent;e.dataTransfer.setData('text',pick)}});
  $$('.slots button',mw).forEach(b=>{const i=+b.dataset.i,g=()=>$$('.bdg',mb)[i];b.onclick=()=>pick&&!ok[i]?place(i,pick):find(i);b.onpointerenter=b.onfocus=()=>g()?.classList.add('hi');b.onpointerleave=b.onblur=()=>g()?.classList.remove('hi');b.ondragover=e=>{if(ok[i])return;e.preventDefault();b.classList.add('on')};b.ondragleave=()=>b.classList.remove('on');b.ondrop=e=>{e.preventDefault();place(i,drags(e))}});
  if($('#mz'))$('#mz').onclick=()=>{first=first.map((x,i)=>ok[i]?x:0);ok=ok.map(()=>1);words();end()}};
 mb.addEventListener('click',e=>{const g=e.target.closest('.bdg');if(g)pick?place(+g.dataset.i,pick):find(+g.dataset.i)});$('#ms').ondragover=e=>e.preventDefault();$('#ms').ondrop=e=>{e.preventDefault();const g=e.target.closest('.bdg');if(g)place(+g.dataset.i,drags(e))};
 const end=()=>{const s=first.filter(Boolean).length,r=s/m.lab.length,d=D_();d[m.id]=Math.max(d[m.id]||0,r);save();const x=$('#mx');
  if(five){run.s+=s+(nameOK?1:0);run.m+=m.lab.length+1;x.innerHTML=`<button class="go">${run.i<4?'Next process':'See score'}</button>`;$('button',x).onclick=()=>{run.i++;if(run.i<5)location.hash='model-'+run.q[run.i].id;else{const a=run;run=null;main.innerHTML=`<h2>Practice</h2>${X.tabs()}<section class="tasks in"><h3>${a.s} of ${a.m}</h3><div class="task"><p>${a.q.map(k=>`<a href="#model-${k.id}">${esc(k.n)}</a>`).join(', ')}</p><a class="btn go" href="#models">Back to processes</a></div></section>`}}}
  else{const n=M[(M.indexOf(m)+1)%M.length];x.innerHTML=`<span class="${r===1?'good':''}">${s} of ${m.lab.length} first time</span><button id="ma">Again</button><a class="btn go" href="#model-${n.id}">${esc(n.n)}</a><a class="btn" href="#${m.l}">Lesson</a>`;$('#ma').onclick=()=>play(m)}
  $('button,a.go',x)?.focus({preventScroll:true})};
 named?words():ask();
};
return {opt3,bare,models:M,use:o=>{X=o},hub,play,still,tile,back,leads,nums,setup};
})();
