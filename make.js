// Copyright (C) 2026 aonedott. SPDX-License-Identifier: GPL-3.0-or-later
// Make: carry out each process by hand. Self-contained: exposes window.MAKE. Needs only a host element and img/.
window.MAKE=(()=>{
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
// for the 3D view: a round part turned about x (half: cut open), and a part d deep
RD=(x,q,half)=>`<g data-v="${x}"${half?'':' data-full="1"'}>${q}</g>`,DP=(d,q)=>`<g data-d="${d}">${q}</g>`,
chuck=(x,y,h,a)=>R(x,y-h,34,h*2,SV)+(a?rep(4,i=>RAW(x,y-h+((i/4+a/900)%1)*h*2,34,3,'#0004')):'')+R(x+34,y-h*.78,20,h*.42,ST)+R(x+34,y+h*.36,20,h*.42,ST)+R(x+34,y-9,12,18,DK),
// an end mill: helical flutes and teeth. a: how far it has turned. The 3D view makes the real twisted shape from data-mill
mill=(x,y0,y1,r,a)=>{const H=Math.PI/2,n=14,band=(i,p,q,c_)=>{let L=[],K=[],out='';const end=()=>{if(L.length>1)out+=P('M'+L.join('L')+'L'+K.reverse().join('L')+'z',c_);L=[];K=[]};
  for(let k=0;k<=n;k++){const y=y1-(y1-y0)*k/n,o=((i*H+(y1-y)*.022-a)%(4*H)+6*H)%(4*H)-2*H;let u=Math.max(-H,o+p),v=Math.min(H,o+q);if(o+p>H){u=Math.max(-H,o+p-4*H);v=Math.min(H,o+q-4*H)}if(v<=u){end();continue}if(L.length&&Math.abs(+L.at(-1).split(' ')[0]-(x+r*Math.sin(u)))>r)end();L.push(f(x+r*Math.sin(u))+' '+f(y));K.push(f(x+r*Math.sin(v))+' '+f(y))}end();return out};
 return `<g data-mill="${[x,y0,y1,r,a].map(q=>+(+q).toFixed(3)).join()}">`+RAW(x-r,y0,r*2,y1-y0,SV)+rep(4,i=>band(i,.6,1.5,'#33424d')+band(i,1.2,1.5,'#71838f')+band(i,1.5,1.6,'#ffffff'))+rep(5,i=>P(`M${f(x-r+i*r*.4)} ${y1}h${f(r*.4)}l${f(-r*.3)} 5z`,'#cfdae1'))+'</g>'},
// a gas bottle standing on the bench, with its valve and gauge
gas=(x,q)=>RD(x,P(`M${x-25} 346V172Q${x-25} 146 ${x-9} 140H${x+9}Q${x+25} 146 ${x+25} 172V346z`,q)+R(x-7,118,14,24,DK))+C(x-17,122,11,'#e8eef2','stroke="#39444c" stroke-width="3"')+N(x-17,122,x-12,115,'#e5484d',2.4),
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
// steps: k keyword, y type, d the job in plain words, m the line it adds to the method, a added (not in the notes), w extra pattern accepted in the write-up
const T=[],GROUPS=['Forming metal','Joining metal','Cutting','Forming wood','Forming polymers','Finishes','Printing and card'];
const pl=(k,x,y,d,m,o)=>({k,y:'place',x,Y:y,d,m,...o}),mv=(k,path,d,m,o)=>({k,y:'move',path,d,m,...o}),hd=(k,x,y,g,lo,hi,d,m,o)=>({k,y:'hold',x,Y:y,g,lo,hi,d,m,...o}),tp=(k,pts,d,m,o)=>({k,y:'tap',pts,d,m,...o});
const A={a:1};
const add=(id,n,g,les,img,make,x,steps,draw,o)=>T.push({id,n,g,les,img,make,x,steps,draw,...o});
// ---------- forming metal
add('sandcast','Sand casting',0,'metal-forming','sandcast','an iron engine part',['Wax pattern','Ejector pins'],[
pl('Pattern',320,296,'Put half of the copy of the part flat on the board.','Half of a split **pattern**, a copy of the part, is placed on a board.'),
pl('Drag',320,268,'Fit the first box around it. This will be the bottom half of the mould.','The first box, the **drag**, is placed around it.'),
tp('Green sand',[[170,250],[260,240],[390,240],[475,250]],'Pack it in tight around the shape.','**Green sand** is packed tightly around the pattern.',{lab:'Ram'}),
mv('Turn it over',[[560,316],[592,290],[600,262],[592,234],[560,212]],'Get the flat face of the pattern on top.','The drag is **turned over**.',{w:'turn|flip'}),
pl('Cope',320,160,'Add the other half of the pattern and the top box, then pack that too.','Parting powder stops the halves sticking. The other half of the pattern and the top box, the **cope**, are added and packed with sand.'),
mv('Lift off the cope',[[320,160],[320,55]],'Open the mould. The pattern is trapped until you do.','The **cope is lifted off** to separate the two halves.',{w:'(lift|separat|part|open|split)\\w*'}),
mv('Remove the pattern',[[320,215],[320,163],[560,163]],'Lift this straight up out of the sand, then take it away.','The **pattern is removed**, which leaves a cavity in the sand.',{w:'(remov|lift|tak|withdraw)\\w*( \\w+){0,3} pattern|pattern( \\w+){0,3} (remov|lift|tak|withdr)'}),
pl('Runner',266,45,'Cut the channel the metal goes down.','A **runner** is cut so metal can be poured in.'),
pl('Riser',374,45,'Cut the channel that shows when the mould is full.','A **riser** is cut. Metal rising in it shows the mould is full.',{w:'risers?'}),
mv('Close the mould',[[320,55],[320,160]],'Put the top half back on.','The **mould is closed**.',{w:'clos\\w*|back on|back together|reassembl\\w*'}),
hd('Molten metal',200,60,'Metal poured',['Short pour. The cavity is not full, so part of the casting is missing.'],['Too much. Metal spilled over the top of the box.'],'Fill the mould. Stop when metal shows in the riser.','**Molten metal** is poured down the runner until it shows in the riser.',{w:'molten|pour'}),
tp('Break the sand away',[[180,170],[460,170],[320,290]],'It has cooled. Get the casting out.','Once cool, the **sand is broken away**, so each mould is used once.',{w:'(break|broke|knock)\\w*',lab:'Hit'}),
mv('Cut off the runner and riser',[[225,240],[420,240]],'Remove the two stalks of extra metal.','The **runner and riser are cut off**.',{a:1,w:'(cut|saw|remov|trim)\\w*( \\w+){0,4} (runner|riser|excess|extra)|(runner|riser)( \\w+){0,5} (cut|saw|remov|trim)'})
],([b,a,s,fl,k,o,p,r,z,j,m,w,u],t)=>{const up='M240 215L246 192H288L292 170H348L352 192H394L400 215z',dn='M240 215L246 238H288L292 262H348L352 238H394L400 215z',body='M240 215L246 192H288L292 170H348L352 192H394L400 215L394 238H352L348 262H292L288 238H246z',full='M240 215L246 192H256V110H276V192H288L292 170H348L352 192H364V110H384V192H394L400 215L394 238H352L348 262H292L288 238H246z',low=57*S(w,.7,1),gone=1-c(w)*1.1;
 const box=(y,h)=>R(112,y,14,h,WH)+R(514,y,14,h,WH)+R(94,y+h/2-9,18,18,DK)+R(528,y+h/2-9,18,18,DK),cut='#5a3f1c';
 // the drag is packed upside down on the board, then turned over about its long edge
 const fy=l(-1,1,S(fl,0,1)),flip=q=>G(`translate(0 ${f(267.5-Math.sin(c(fl)*Math.PI)*50)}) scale(1 ${f(Math.abs(fy)<.06?.06:fy)}) translate(0 -267.5)`,q);
 const cy=-105*c(o)+105*c(j),d=c(p)*292,px=Math.max(0,d-52),py=-Math.min(d,52);
 return R(80,320,480,26,WD)+O(gone,at(0,0,flip((s?RAW(126,215,388,105*c(s),SA):'')+(p>0?P(dn,VOID,cut,3):b?D(b,P(dn,WD,'#5b3413',2),0,40):'')+(a?D(a,box(215,105),0,70):'')))
 +(k?at(0,cy,D(k,RAW(126,110,388,105,SA)+(o>0?P(up,VOID,cut,3):'')+(r?RAW(256,110,20,82,VOID,`opacity="${f(c(r))}"`):'')+(z?RAW(364,110,20,82,VOID,`opacity="${f(c(z))}"`):'')+box(110,105),0,-60)):'')
 +(k&&p<1?O(1-S(p,.86,1),at(px,py,D(k,P(up,WD,'#5b3413',2),0,-60)+(p>0?P(dn,WD,'#5b3413',2):'')+(o>0?N(244,215,396,215,'#5b341388',2):''))):''))
 +(m>0?at(0,low,clip('mk1',u>0?body+(u<.25?'M256 110H276V194H256z':'')+(u<.86?'M364 110H384V194H364z':''):full,RAW(200,m>=.999&&w>0?100:l(264,108,m),240,200,w>.1?ST:HO))+(w>.1?P(u>0?body:full,'none','#0a141b',1.6,'stroke-opacity=".5"'):aura(320,l(250,205,m),150,.55*c(m)*gone))):'')+(m>1.02&&!w?P('M250 108q-50 0 -80 6M390 108q60 0 90 6','none',hot,8):'')+
 (m>0&&m<.999||m>1.001?pour(266,74,112,9,t)+ladle(240,62,24):j>=1&&!m?ladle(200,62,0):'')+(m>0&&!w?steam(250,106,140,t,'#fff',.2):'')+(w>0&&w<1?steam(140,300,360,t*2,'#c69c5b',.5,14):'')+(u>0&&u<1?R(l(225,400,u)-60,226,90,14,ST)+P(`M${l(225,400,u)-60} 240`+rep(9,()=>'l5 5l5 -5'),'none','#cfd8de',2)+R(l(225,400,u)-92,220,34,26,'#e5484d','rx="4"'):'')});
add('diecast','Die casting',0,'metal-forming','diecast','an aluminium alloy part',['Green sand','Wax pattern'],[
mv('Close the die',[[520,170],[430,170]],'Bring the two halves of the reusable steel mould together.','The two halves of a tool steel **die** are closed.',{w:'\\bdies?\\b'}),
hd('Ladle',160,150,'Metal ladled in',['Not enough metal for a full shot.'],['Too much metal. It overflowed the chamber.'],'Put one measured shot of molten aluminium in the cold chamber.','Molten aluminium is **ladled** into the cold chamber for each shot.',{w:'ladl'}),
mv('Inject at high pressure',[[70,251],[190,251]],'Force the metal into the mould. Be quick.','A ram **forces** the metal in at **high pressure**, which gives thin walls and fine detail.',{sp:[90,2000],slow:'Too slow. The metal froze before it filled the die.',w:'pressure|forc\\w+|inject'}),
hd('Cool',330,120,'Cooling',['Opened too soon. The casting is still soft.'],['Left too long. It shrank tight onto the die and slowed the cycle.'],'Let the metal go solid.','It **cools** and goes solid quickly in the steel die.',{a:1,w:'cool|solidif'}),
mv('Ejector pins',[[560,190],[600,190]],'Open the mould and push the part out.','The die opens and **ejector pins** push the part out.',{a:1,w:'eject'}),
mv('Trim the flash',[[358,296],[358,336]],'Cut off the thin extra metal at the join.','The **flash** is trimmed off. The die is used again.',{a:1,w:'flash|trim'})
],([a,b,i,k,e,q],t)=>{const o=(1-c(a))*90+S(e,0,.6)*90,part=P('M306 120h22v40h34v80h-34v40h-22z',k>=.5?SV:HO);const dn=S(e,.6,1);
 return R(200,64,106,272,ST)+R(60,226,250,50,DK)+R(60,238,250,26,VOID)+R(150,222,34,16,VOID)+(b>0&&i<1?R(l(86,206,i),238+26*(1-c(b)),l(170,100,i),26*c(b),HO):'')+(b>1.03?P('M150 226q-40 6 -44 40','none',hot,8):'')+R(20,242,l(64,184,i),18,SV)+C(24,251,14,DK)+
 at(o,0,R(306,64,150,272,ST)+P('M306 120h22v40h34v80h-34v40h-22z',VOID)+at(-56*S(dn,0,.5),0,R(364,184,150,8,ZN)+R(364,212,150,8,ZN))+R(456,176,70,52,DK))+
 (i>0&&e<1?at(o-56*S(dn,0,.5),62*S(dn,.5,1),clip('mk2','M306 120h22v40h34v80h-34v40h-22z',R(306,l(290,110,i*1.2),60,190,k>=.5?SV:HO)))+'':'')+
 (e>=1?at(34,62,P('M306 120h22v40h34v80h-34v40h-22z',SV)+(q<1?at(0,c(q)*50,O(1-q*.8,R(300,276,34,16,ZN))):'')):'')+
 (a>=1&&!i?ladle(l(150,200,b?1:0)-20,b>0&&b<.999||b>1.001?178:150,b>0&&b<.999||b>1.001?26:0)+(b>0&&b<.999?pour(192,196,240,9,t):''):'')+(k>0&&k<1?rep(3,j=>arr(220+j*20,60,180,'#7cc3ff')):'')});
add('investment','Investment casting',0,'metal-forming',0,'a steel turbine blade',['Green sand','Cope','Runner'],[
pl('Wax pattern',320,200,'Hang up the copy of the part that came out of the master mould.','A **wax pattern** is made from a master mould.',{w:'wax'}),
tp('Ceramic slurry',[[320,130],[320,210],[320,285]],'Coat it in layers to build a shell.','It is dipped in **ceramic slurry** again and again to build a shell.',{w:'ceramic|slurry',lab:'Dip'}),
hd('Melt the wax out',320,356,'Heat',['Wax is still stuck inside the shell.'],['Overheated. The shell has cracked.'],'Turn the shell over and heat it so it empties.','Heat **melts the wax out** of the opening, which leaves a hollow shell.',{w:'melt\\w*( \\w+){0,3} (wax|out)|wax( \\w+){0,4} (melt|run|drain)'}),
hd('Molten metal',250,54,'Metal poured',['The shell is only part full.'],['Overfilled. Metal ran down the outside.'],'Turn the shell the right way up and fill it.','**Molten metal** is poured into the shell.',{w:'molten|pour'}),
tp('Break off the shell',[[245,200],[395,200],[320,290]],'The metal is solid. Get the part out.','The shell is **broken off** to show the part.',{w:'(break|broke|chip|crack|knock)\\w*',lab:'Hit'})
],([a,s,h,m,b],t)=>{const d='M304 74H336V104C362 122 374 176 362 226H394V242H368V254H382V268H366V280H376V292H264V280H274V268H258V254H272V242H246V226H284C298 180 290 134 304 104z',g=c(b),tilt=h>0?180*S(h,0,.14)*(1-S(m,0,.14)):0,fill=(m-.14)/.86,on=h>0&&h<1;
 return R(56,150,46,196,DK)+R(90,184,216,30,SV)+R(60,160,50,78,DK)+C(84,199,13,'#ffd23f')+R(200,362,240,14,on?'#ff5a3a':DK)+(on?aura(320,366,150,.7)+rays(210,356,220,t):'')+G(`rotate(${f(tilt)} 320 200)`,
 (s>0&&g<1?O(1-g,P(d,'none','#a99d86',18+34*c(s),'stroke-linejoin="round"')+P(d,'none','#e6decd',13+34*c(s),'stroke-linejoin="round"')+P(d,'none','#b9ac93',8+34*c(s),'stroke-linejoin="round" stroke-dasharray="2 11"')):'')+
 (a?D(a,P(d,h>0?VOID:'#f3dc9b','#8a6d2c',2)+(h>0?'':P('M318 118C312 150 316 190 306 220','none','#fff8',6,'stroke-linecap="round"'))):'')+(s>0&&g<1&&!h?'':'')+
 (h>0&&h<1?clip('mk3',d,RAW(200,60,240,l(240,0,(h-.14)/.86),'#f3dc9b')):'')+(m>0?clip('mk4',d,RAW(200,l(292,72,fill),240,260,b>0?SV:HO)):''))+(h>1.02&&!m?P('M250 160l18 24l-16 28l22 28','none','#1a1a1a',4):'')+
 (m>.14&&!b?aura(320,210,150,.5*c(m)):'')+(b>=1?P('M318 118C312 150 316 190 306 220','none','#fff9',5,'stroke-linecap="round"'):'')+
 (h>.16&&h<1?rep(4,i=>C(314+i*4,328+((t*1.4+i/4)%1)*32,5,'#f3dc9b')):'')+(m>1.03?P('M340 74q70 20 90 110','none',hot,9):'')+(m>.14&&m<.999?pour(310,58,82,9,t)+ladle(284,46,24):'')+
 (g>0&&g<1?rep(12,i=>at(320+Math.cos(i*1.9)*(90+90*g),200+Math.sin(i*1.9)*(90+60*g)+g*g*60,P('M-9 -8L11 -4L4 11z','#e6decd'),i*50*g)):'')});
add('dropforge','Drop forging',0,'metal-forming',0,'a tough steel spanner',['Molten metal','Roller tool'],[
hd('Heat the billet',150,250,'Heat',['Too cold. The metal will crack instead of flowing.'],['Overheated. The surface is burnt and flaking.'],'Get the block of steel hot enough to shape.','A metal **billet is heated** until it can be shaped.',{w:'billet|heat'}),
mv('Lower die',[[150,250],[320,250]],'Move the hot block to where it will be shaped.','It is placed in the **lower die**.',{w:'(lower|bottom) die'}),
tp('Upper die',[[320,100]],'Drop the hammer. Three good blows.','The **upper die** is dropped or driven down, so metal fills the cavity.',{w:'(upper|top) die|hammer',n:3,lab:'Drop'}),
mv('Trim the flash',[[206,262],[434,262]],'Cut away the metal that squeezed out at the edge.','Squeezed out metal forms **flash**, which is trimmed off.',{w:'flash'}),
hd('Heat treat',320,250,'Tempering',['Not hot enough to change anything.'],['Too hot. It has gone soft.'],'Finish the part so it is as tough as it should be.','The part is cooled, then **heat treated** if needed.',{w:'heat.?treat|temper'})
],([h,p,u,q,z],t)=>{const y=u>=1?0:u>0?Math.abs(Math.sin(c(u)*3*Math.PI))*118:0,s=c(u),x=l(150,320,p),bill=(w,hh)=>R(-w/2,-hh/2,w,hh,heatc(h),'rx="9"');
 return R(80,268,140,78,DK)+(p<=0?R(92,276,116,20,h>0?'#ff5a2a':VOID)+(h>0?rays(100,274,100,t):''):'')+R(200,268,240,78,ST)+P('M250 268V280Q252 298 274 298Q292 298 302 284H338Q348 298 366 298Q388 298 390 280V268z',VOID)+
 (p<1||u<=0?at(x,p>=1?248:l(246,248,p)-60*Math.sin(c(p)*Math.PI),bill(96,42)+(h>.4?aura(0,0,100,(h-.4)*1.3):'')):
 (q<1?at(0,0,aura(320,262,150,.7*(1-.4*c(q)))+P(`M${250-46*s*(1-c(q*2))} 262H250V${l(262,252,s)}Q252 ${l(238,234,s)} 274 ${l(238,234,s)}Q292 ${l(238,234,s)} 302 ${l(238,248,s)}H338Q348 ${l(238,234,s)} 366 ${l(238,234,s)}Q388 ${l(238,234,s)} 390 ${l(262,252,s)}V262H${390+46*s*(1-c(q*2-1))}V272H390V280Q388 298 366 298Q348 298 338 284H302Q292 298 274 298Q252 298 250 280V272H${250-46*s*(1-c(q*2))}z`,heatc(1-.25*s))):
 at(320,214,P('M-118 -16Q-104 -34 -78 -30Q-60 -26 -52 -11H52Q60 -26 78 -30Q104 -34 118 -16L92 -9V9L118 16Q104 34 78 30Q60 26 52 11H-52Q-60 26 -78 30Q-104 34 -118 16L-92 9V-9z',z>0&&z<1?mix(steel,'#7a4fb0',z):ST,'#0a141b',2)+P('M-46 -5H46','none','#fff9',3),-8)))+
 at(0,q>0?-40:y,R(286,-20,68,60,SV)+R(200,36,240,74,ST)+P('M250 110V98Q252 80 274 80Q292 80 302 94H338Q348 80 366 80Q388 80 390 98V110z',VOID))+(u>0&&u<1&&y>90?sparks(240,262,t*3)+sparks(400,262,t*3+.4):'')+(z>0&&z<1?rays(260,330,120,t):'')});
add('pressform','Press forming',0,'metal-forming','pressform','a car door panel',['Molten metal','Former'],[
pl('Die',320,290,'Fit the hardened steel shape the metal will be pushed into.','A hardened steel **die** is fitted in the press.',{w:'\\bdies?\\b'}),
pl('Sheet metal',320,214,'Load the material, such as low carbon steel or aluminium.','**Sheet metal**, such as low carbon steel, is laid over it.',{w:'sheet'}),
pl('Blank holder',320,196,'Hold the edges down so they cannot wrinkle.','A **blank holder** grips the edges so they do not wrinkle.',{a:1,w:'blank holder|clamp'}),
mv('Punch',[[320,120],[320,236]],'Press the material into shape. Smooth and steady.','A hydraulic press pushes the **punch** down, so the sheet takes the 3D shape.',{sp:[25,330],fast:'Too fast. The sheet tore at the corner.',slow:'Too slow for production.',w:'punch'}),
mv('Trim the waste',[[130,212],[510,212]],'Punch off the extra around the edge.','It is often combined with punching to **trim** the waste.',{w:'trim|waste|excess'})
],([a,s,b,p,q],t)=>{const d=c(p),up=q>0?1:0,y=up?0:d*100;return D(a,R(110,222,420,124,ST)+P('M206 222L246 330H394L434 222z',VOID),0,60)+
 at(0,up?-50:0,D(s,P(`M${q>0?l(150,206,q*2):130+d*20} 217H206L${l(207,246,d)} ${l(217,324,d)}H${l(433,394,d)}L434 217H${q>0?l(490,434,q*2-1):510-d*20}`,'none','#c9d4dc',9,'stroke-linejoin="round"')))+
 (up?'':D(b,R(110,190,90,22,DK)+R(440,190,90,22,DK)))+R(250,0,140,34,DK)+R(294,30,52,Math.max(0,y+18-(up?16:0)),SV)+at(0,y-(up?16:0),P('M218 46H422V96L390 212H250L218 96z',DK).replace('212','202'))});
add('spinning','Spinning',0,'metal-forming','spinning','a saucepan body',['Die','Green sand'],[
pl('Former',250,190,'Fix the shape of the inside of the pan to the lathe.','A **former** the shape of the inside of the product is fixed to the lathe.',{a:1,w:'former|mandrel'}),
pl('Metal disc',372,190,'Put the flat material against it.','A flat sheet **metal disc** is held against it.',{a:1,w:'disc|sheet|blank'}),
mv('Tailstock',[[520,190],[412,190]],'Push this up to trap the disc.','The **tailstock** clamps the disc in place.',{a:1,w:'tailstock|clamp'}),
hd('Spin the lathe',110,190,'Speed',['Too slow. The metal wrinkles.'],['Too fast. It is starting to shake.'],'Get everything turning together.','The **lathe spins** the former and disc together.',{w:'lathe|spin|rotat'}),
mv('Roller tool',[[384,308],[330,300],[270,304],[212,306]],'Press the metal down over the shape, bit by bit. Steady.','A **roller tool** gradually presses the metal over the former. It leaves fine parallel lines.',{a:1,w:'roller|tool',sp:[30,230],fast:'Too fast. The metal wrinkled instead of flowing.',slow:'Too slow. The metal work hardened and split.'})
],([a,b,s,h,r],t)=>{const d=c(r),A=h>0?t*900*c(h):0,X=l(368,212,d),sh=h>1.03?Math.sin(t*60)*4:0;return at(0,sh,R(22,96,84,250,DK)+chuck(106,190,46,A)+D(a,P('M152 172H200V92Q300 96 362 122V258Q300 284 200 288V208H152z',WD)+(h>0?rep(4,i=>N(202,98+((i/4+t*3)%1)*184,360,126+((i/4+t*3)%1)*128,'#0002',3)):''),0,-60)+
 D(b,P(`M368 190V${l(66,120,d)}`+(d?`Q300 ${l(66,90,d)} ${X} ${l(66,86,d)}`:'')+`M368 190V${l(314,260,d)}`+(d?`Q300 ${l(314,290,d)} ${X} ${l(314,294,d)}`:''),'none','#cfd9e0',9)+(d>.1?rep(7,i=>N(X+(368-X)*i/7,l(86,104,i/7)-3,X+(368-X)*i/7,l(86,104,i/7)+6,'#0005',1.5)):''),40,0))+
 (s||b?at(l(108,0,s),0,R(376,158,22,64,SV)+R(398,178,120,24,ST)+R(500,140,84,206,DK)+(s>0?tag(542,132,'Tailstock'):'')+(s>=1?tag(446,170,'Pressure pad'):'')):R(610,140,84,206,DK))+tag(64,88,'Headstock')+tag(128,140-8,'Chuck')+(h>=.999&&s?(()=>{const q=[[384,318],[330,304],[270,308],[212,310]],i=Math.min(2,Math.floor(d*3)),k=d*3-i,x=l(q[i][0],q[i+1][0],k),y=l(q[i][1],q[i+1][1],k);return N(x+8,y+14,x+70,y+90,'url(#mkDk)',14)+N(x+8,y+14,x+70,y+90,'#77858f',12)+at(x,y+4,`<g data-h="0" data-full="1">${P('M-8 -11Q0 -23 8 -11V11Q0 23 -8 11z',SV)}</g>`)})():'')});
add('deepdraw','Deep drawing',0,'metal-forming',0,'an aerosol can',['Molten metal','Billet'],[
pl('Blank',320,190,'Lay a flat disc over the hole in the die.','A flat sheet metal **blank** is placed over the die.',{a:1,w:'blank|sheet|disc'}),
pl('Blank holder',320,160,'Hold the edge flat.','A **blank holder** stops the edge wrinkling.',{a:1,w:'blank holder|clamp'}),
mv('Cupping',[[320,80],[320,170]],'Push the rounded punch in to make a shallow cup.','**Cupping**: a punch with rounded corners pushes it into a shallow cup. The metal stretches and does not shear.',{sp:[25,400],fast:'Too fast. The metal tore at the corner.',slow:'Too slow for production.',w:'cup'}),
mv('Deep drawing',[[320,170],[320,282]],'Push it on until it is deeper than it is wide.','It becomes **deep drawing** when the depth is greater than the diameter.',{sp:[25,400],fast:'Too fast. The wall split.',slow:'Too slow for production.',w:'deep.?draw|depth|deeper'}),
mv('Trim the rim',[[250,154],[390,154]],'Neaten the uneven top edge.','The uneven rim is **trimmed**.',{a:1,w:'trim'})
],([a,b,p,d,q],t)=>{const y=c(p)*50+c(d)*92,e=l(150,l(60,8,d),p),done=q>0;return R(110,196,162,150,ST)+R(368,196,162,150,ST)+R(272,196,96,150,VOID)+D(a,done?at(0,-34*S(q,0,.3),P(`M278 ${l(180,194,q>.12?1:0)}V322Q278 330 286 330H354Q362 330 362 322V${l(180,194,q>.88?1:0)}`,'none','#d5dee5',9)+(q<=.12?N(270,182,278,182,'#d5dee5',9):'')+(q<=.88?N(362,182,370,182,'#d5dee5',9):'')):y<1?R(278-e,184,84+2*e,9,'#d5dee5'):P(`M${278-e} 188H${270+8*c(1-y/4)*0}Q278 188 278 ${188+Math.min(y,12)}V${188+y}Q278 ${196+y} 286 ${196+y}H354Q362 ${196+y} 362 ${188+y}V${188+Math.min(y,12)}Q362 188 370 188H${362+e}`,'none','#d5dee5',9))+
 (done?'':D(b,R(120,150,146,32,DK)+R(374,150,146,32,DK)))+R(260,0,120,24,DK)+at(0,done?-20:y,R(288,-150,64,250,SV)+P('M288 100H352V178Q352 186 344 186H296Q288 186 288 178z',SV))});
// ---------- joining metal
const seam=(x,d,q)=>P(`M130 286H${f(x)}`,'none',q||'#c3ced6',15,'stroke-dasharray="7 3"');
add('mig','MIG welding',1,'metal-joining','mig','a welded steel frame',['Tungsten electrode','Capillary action'],[
mv('Clean the joint',[[120,262],[520,262]],'Brush off the rust and grease first.','The joint is **cleaned** of rust and grease.',{a:1,w:'clean|degreas|brush'}),
pl('Earth clamp',90,300,'Complete the circuit so an arc can form.','An **earth clamp** completes the circuit.',{a:1,w:'earth|circuit'}),
pl('Inert gas',576,240,'Turn on what keeps the air off the hot metal.','**Inert gas** shields the weld from the air.',{w:'inert|shield|argon'}),
mv('Wire electrode',[[130,240],[510,240]],'Strike the arc and run along the joint at a steady speed.','A **wire electrode melts** and fills the joint.',{sp:[45,210],fast:'Too fast. The weld is thin and has not joined properly.',slow:'Too slow. You burned a hole through.',w:'wire|electrode'})
],([k,e,g,w],t)=>{const x=l(130,510,w),on=w>0&&w<1;return R(100,320,40,26,DK)+R(500,320,40,26,DK)+R(60,280,520,40,ST)+N(130,280,510,280,'#0008',6)+(k<1?rep(14,i=>140+i*27>l(120,520,k)?E(140+i*27,282,15,5,'#9a4b22'):''):'')+(k>0&&k<1?at(l(120,520,k),262,R(-26,-14,52,12,WD)+rep(9,i=>N(-22+i*5.5,-2,-22+i*5.5,16,'#cfd8de',2))):'')+
 D(e,P('M76 262h40l14 26h-34v30h-20z','#e5484d')+P('M80 262q-30 -40 -80 -40','none','#6b7c89',9))+D(g,gas(610,PO)+(k>=1&&e?P(`M593 112Q${f((x+720)/2)} 0 ${x+88} 70`,'none','#4b5a66',6):''),40,0)+(w>0?seam(x):'')+
 (k>=1&&e&&g?(on?P(`M${x-32} 216L${x-46} 284H${x+46}L${x+32} 216z`,'#9fe3ff','none',0,'opacity=".25"'):'')+DP(16,P(`M${x} 172V140Q${x} 112 ${x+26} 101`,'none','#c3ced6',15))+DP(26,P(`M${x+16} 106L${x+90} 68`,'none','#39444c',30)+P(`M${x+42} 110l22 -11l4 9l-20 10z`,'#e5484d'))+RD(x,P(`M${x-24} 164H${x+24}L${x+18} 226H${x-18}z`,CU))+N(x,226,x,on?276:250,'#ffd23f',5)+(on?glow(x,280,15,'#bfe6ff')+sparks(x,276,t,16):''):'')});
add('tig','TIG welding',1,'metal-joining','tig','a neat stainless joint',['Wire electrode','Flux'],[
mv('Clean the joint',[[120,262],[520,262]],'Get the metal spotless first.','The joint is **cleaned**.',{a:1,w:'clean|degreas|brush'}),
pl('Argon gas',576,240,'Turn on the shield that keeps air out.','**Argon**, an inert gas, shields the weld.',{w:'argon|inert|shield'}),
hd('Tungsten electrode',130,262,'Weld pool',['No pool yet. The filler will not melt in.'],['Too long. You burned through thin metal.'],'Start the arc and wait for a small pool of melted metal.','An arc from a **tungsten electrode**, which does not melt, melts the metal.',{w:'tungsten'}),
mv('Filler rod',[[150,250],[510,250]],'Feed this in by hand along the joint. Slow and even.','A separate **filler rod** is added by hand.',{sp:[30,150],fast:'Too fast. There are gaps in the weld.',slow:'Too slow. Too much heat has warped it.',w:'filler'})
],([k,g,e,w],t)=>{const x=l(130,510,w),on=e>0&&w<1;return R(100,320,40,26,DK)+R(500,320,40,26,DK)+R(60,280,520,40,ZN)+N(130,280,510,280,'#0008',5)+(k<1?rep(14,i=>140+i*27>l(120,520,k)?E(140+i*27,282,14,4,'#8b8f7a'):''):'')+(k>0&&k<1?at(l(120,520,k),262,R(-26,-14,52,12,WD)+rep(9,i=>N(-22+i*5.5,-2,-22+i*5.5,16,'#cfd8de',2))):'')+D(g,gas(610,PO)+P('M593 112Q560 90 556 0','none','#4b5a66',6),40,0)+
 (w>0?P(`M130 285H${x}`,'none','#dfe7ec',11,'stroke-dasharray="4 2"'):'')+(e>1.03&&!w?C(130,284,14,VOID):'')+(k>=1&&g?(on?E(x,285,10+8*c(e),5,'#fff0b0')+glow(x,280,6+8*c(e),'#bfe6ff')+P(`M${x-26} 226L${x-38} 284H${x+38}L${x+26} 226z`,'#9fe3ff','none',0,'opacity=".22"'):'')+at(x,272,DP(24,P('M-4 -112L-76 -146','none','#39444c',24)+P('M-74 -145Q-120 -170 -128 -270','none','#4b5a66',7))+RD(0,P('M-9 -40L-15 -78H15L9 -40z','#e39bb0')+R(-13,-90,26,12,CU)+R(-16,-130,32,40,DK)+R(-7,-178,14,48,DK)+P('M-3.5 -40h7v31l-3.5 9l-3.5 -9z',SV)),-14)+(e>=1?N(x+12,278,x+180,196,'#c3ced6',8):''):'')});
add('spot','Spot welding',1,'metal-joining','spot','a car body panel',['Filler rod','Flux'],[
pl('Overlap the sheets',320,200,'Lay one piece of sheet metal over the other.','Two **sheets** of metal are overlapped.',{a:1,w:'sheets?|overlap'}),
mv('Copper electrodes',[[320,110],[320,166]],'Squeeze the sheets together from both sides.','Two **copper electrodes** squeeze the sheets together.',{w:'copper|electrode'}),
hd('Current',560,120,'Current on',['Too short. The spot is weak and will pull apart.'],['Too long. It burned right through.'],'Melt one spot between them.','A **current** flows and melts one spot, which fuses the sheets.',{w:'current|electric'}),
hd('Hold while it cools',320,200,'Pressure held',['Let go too soon. The spot cracked.'],['Long enough! You are slowing the line down.'],'Do not let go yet.','The pressure is **held** while the spot goes solid.',{a:1,w:'hold|held|cool|solid'})
],([a,e,u,h],t)=>{const y=l(-56,0,e)*(h>=1?1:1)-(h>=1?56:0),on=u>0&&u<.999;return R(166,222,26,124,DK)+R(470,222,26,124,DK)+D(a,R(90,180,400,20,ST)+R(150,201,400,20,SV)+(u>0?E(320,200,30*c(u),17*c(u),on?'#ffcf6a':h>=1?'#e8eef2':'#ff8a3a')+(u>1.03?C(320,200,18,VOID):''):''),-90,0)+G(`translate(0 ${f(y)})`,P('M288 20H352V140L336 180H304L288 140z',CU))+G(`translate(0 ${f(-y)})`,P('M288 380H352V260L336 221H304L288 260z',CU))+R(520,90,80,70,DK)+bolt(560,126,on?'#ffd23f':'#77858f')+P('M560 90V36H352M560 160V372H352','none',on?'#ffd23f':'#39444c',7)+(on?sparks(320,200,t,14):'')+(h>0&&h<1?arr(262,170,0)+arr(262,232,180):'')});
add('braze','Brazing',1,'metal-joining','brazing','a joint between two metals',['Wire electrode','Inert gas'],[
mv('Clean the joint',[[290,214],[460,214]],'Get rid of dirt and oxide first.','The joint is **cleaned**.',{a:1,w:'clean|degreas'}),
mv('Flux',[[460,214],[290,214]],'Paint on what stops oxide forming and helps the filler flow.','**Flux** stops oxide forming as it heats and helps the filler flow.',{w:'flux'}),
hd('Heat the joint',240,340,'Temperature',['Too cold. The brass just sits there in a ball.'],['Too hot. The parent metal is starting to melt.'],'Warm the metal, not the rod, until the rod will melt on it.','The **joint is heated**, but the parent metal does not melt.',{w:'heat'}),
mv('Brass filler rod',[[520,150],[424,246]],'Touch this to the joint.','A **brass rod** melts and flows into the joint.',{w:'brass|filler|rod'}),
mv('Clean off the flux',[[290,214],[460,214]],'Remove what is left over so it does not corrode the joint.','Leftover **flux is cleaned off**.',{w:'(clean|wash|remov)\\w*( \\w+){0,4} flux|flux( \\w+){0,4} (clean|wash|remov)'})
],([k,x,h,b,q],t)=>{const hh=h>0&&b<1?c(h):0,col=ST;return R(110,314,60,32,DK)+R(330,314,60,32,DK)+R(90,270,330,44,col)+R(300,216,240,44,CU)+(hh?O(hh*.75,RAW(180,270,240,44,'#ff5a24')+RAW(300,216,160,44,'#ff7a34'))+aura(350,266,130,hh*.6):'')+R(300,260,120,10,VOID)+(b>0?R(420-120*S(b,.4,1),260,120*S(b,.4,1),10,'#ffcf5a')+P('M420 246q0 14 14 14h-14z','#ffcf5a'):'')+
 (k<1?rep(6,i=>310+i*24>l(290,460,k)?E(310+i*24,216,12,4,'#8a4a22'):''):'')+(k>0&&k<1?R(l(290,460,k)-22,196,44,16,'#d9b45a','rx="3"'):'')+(x>0?(()=>{const a=l(460,290,x);return R(a,210,(q>0?0:460-a),7,'#7fd68a')+(q>0?R(l(290,460,q),210,460-l(290,460,q),7,'#7fd68a'):'')+(x<1?N(a,206,a+40,140,'#cf9558',9):'')})():'')+(q>0&&q<1?R(l(290,460,q)-20,192,40,16,'#9fe3ff','rx="4"'):'')+
 (h>0&&b<1?P(`M212 326Q250 ${352+Math.sin(t*20)*3} ${318+Math.sin(t*31)*8} 318Q262 ${316+Math.sin(t*26)*2} 206 314z`,'#5fb6ff','none',0,'opacity=".8"')+P('M210 324Q236 332 262 320Q236 317 207 316z','#d9f1ff','none',0)+rays(180,262,150,t):'')+(h>=1&&b<1?N(l(520,424,b),l(150,246,b),l(520,424,b)+90,l(150,246,b)-100,'#ffcf5a',10):'')+(b>.4&&b<1?arr(396,264,90,'#fff'):'')+`<g data-z="24">`+DP(24,R(-10,322,72,24,DK)+R(30,316,12,8,'#e5484d'))+DP(9,P('M60 334H176L200 324','none','#c3ced6',8))+DP(18,P('M190 318L208 311L215 328L197 336z',CU))+'</g>'});
add('solder','Soft soldering',1,'metal-joining',0,'a soldered circuit board',['Wire electrode','Inert gas'],[
mv('Clean the joint',[[250,262],[390,262]],'Get rid of grease and dirt first.','The parts are **cleaned** so they are free of grease.',{a:1,w:'clean|degreas'}),
pl('Flux',320,270,'Add what stops oxide forming as it heats.','**Flux** stops oxide forming and helps the solder flow. It can be inside the solder.',{w:'flux'}),
hd('Heat the joint',190,176,'Joint temperature',['Too cold. The solder sits in a dull ball.'],['Too hot. The board has burnt.'],'Heat the parts themselves, held still.','The parts are held still and **heated** with a soldering iron to about 200°C.',{a:1,w:'heat|iron'}),
mv('Solder',[[470,176],[352,268]],'Feed this into the joint, not onto the tool.','Tin based **solder** melts at a low temperature and flows into the joint.',{w:'solder( \\w+){0,4} (add|appl|melt|flow|fed|touch|put)\\w*|(add|appl|melt|feed|fed|touch|put)\\w*( \\w+){0,4} solder'}),
hd('Cool',540,120,'Cooling',['Moved too soon. The joint has cracked.'],['It went solid a while ago.'],'Take the heat away and keep it still.','The heat is removed and the joint **cools** until the solder is solid.',{a:1,w:'cool|solidif|harden'}),
mv('Clean off the flux',[[260,250],[390,250]],'Remove what could corrode the joint.','Leftover **flux is cleaned off**, or it can corrode the joint.',{a:1,w:'(clean|wash|remov)\\w*( \\w+){0,4} flux|flux( \\w+){0,4} (clean|wash|remov)'})
],([k,x,h,s,o,q],t)=>{const hotj=h>0&&o<.6,y=l(284,252,s),iron=h>0&&o<=0;return R(130,312,34,34,DK)+R(476,312,34,34,DK)+RAW(90,290,460,22,'#1d7a4c')+RAW(90,290,460,4,'#5fd39a','opacity=".6"')+rep(5,i=>i===2?'':R(130+i*92,284,26,6,CU)+E(143+i*92,282,9,5,'#dfe7ec'))+
 R(284,283,72,7,CU)+DP(7,N(320,190,320,322,'#cfd9e0',7))+R(278,140,84,50,'#d8b48a','rx="22"')+RAW(296,140,8,50,'#a33')+RAW(314,140,8,50,'#c9a227')+RAW(332,140,8,50,'#333')+
 (k<1?rep(5,i=>278+i*20>l(250,390,k)?E(286+i*17,280,9,4,'#6b5a3a'):''):'')+(k>0&&k<1?R(l(250,390,k)-22,258,44,20,'#d9b45a','rx="4"'):'')+
 (x>0&&q<1?D(x,`<rect x="${f(l(280,362,q))}" y="277" width="${f(l(82,0,q))}" height="7" rx="3" fill="#c98a2f" opacity=".85"/>`):'')+(s>0?P(`M284 284Q310 278 315 ${f(y)}H325Q330 278 356 284z`,hotj?'#f7fbff':ZN,'#0a141b',1.2)+(hotj?aura(320,276,50,.5):''):'')+(h>1.03&&!s?E(320,290,40,9,'#1a1208'):'')+
 (iron?at(0,0,N(302,278,232,214,'#dfe7ec',9,'stroke-linecap="round"')+DP(26,N(232,214,150,140,'#e5484d',26,'stroke-linecap="round"'))+N(150,140,80,90,'#22313b',9)+aura(304,278,60,c(h)*.8)):'')+(h>.5&&o<=0?steam(306,262,20,t,'#fff',.3,4):'')+
 (h>=1&&o<=0?at(l(118,0,s),l(-92,0,s),N(330,272,430,194,'#dfe7ec',5)):'')+(o>0&&o<1?arr(380,250,180,'#9fe3ff')+arr(260,250,180,'#9fe3ff'):'')+(q>0&&q<1?R(l(260,390,q)-20,256,40,18,'#9fe3ff','rx="4"'):'')});
add('rivet','Pop riveting',1,'metal-joining','rivet','two sheets fixed from one side',['Solder','Wire electrode'],[
mv('Drill',[[320,90],[320,200]],'Make a hole through both sheets.','A hole is **drilled** through both sheets.',{a:1,w:'drill|hole'}),
pl('Pop rivet',320,200,'Put the fixing in. You can only reach one side.','A **pop rivet** goes in from **one side**.',{w:'rivet'}),
pl('Rivet gun',320,120,'Fit the tool that grips the pin.','A **rivet gun** grips the pin.',{a:1,w:'gun|pliers'}),
tp('Pull the pin',[[500,150]],'Squeeze until the tail expands and the pin snaps.','The **pin is pulled**, which expands the tail so it grips, then it snaps off.',{n:3,lab:'Squeeze',w:'(pull|expand|snap)\\w*'})
],([d,r,g,p],t)=>{const u=c(p)*.85,s=S(p,.86,1);return R(100,232,28,114,DK)+R(512,232,28,114,DK)+R(80,190,226,20,ST)+R(334,190,226,20,ST)+R(80,211,226,20,CU)+R(334,211,226,20,CU)+(d<.75?R(306,190,28,41,'#a0afba'):'')+(d<1?at(320,l(0,150,d),R(-40,-60,80,60,DK)+R(-9,0,18,60,SV)+rep(4,i=>N(-9,8+((i/4+t*2)%1)*48,9,2+((i/4+t*2)%1)*48,'#0006',3))+P('M-9 60L0 72L9 60z',SV)):'')+
 D(r,RD(320,P(`M292 176H348V190H334V236Q${334+24*u} 248 334 ${l(306,262,u)}H306Q${306-24*u} 248 306 236V190H292z`,ZN),1)+(s<1?at(0,-90*s,R(314,40,12,l(260,222,u),SV)):'')+C(320,l(308,266,u),15,SV))+(d>=1&&g?D(g*(1-s*.0),at(0,-90*s,RD(320,P('M284 92H356V174H284z',DK))+DP(40,P(`M356 100L520 ${l(110,130,p)}V${l(134,154,p)}L356 140z`,'#e5484d')+P(`M356 150L520 ${l(210,176,p)}V${l(234,200,p)}L356 174z`,'#b93338')))):'')});
// ---------- cutting metal
add('turning','Turning on a lathe',2,'wasting','turning','a round shaft',['Milling cutter','Vacuum bed'],[
pl('Three jaw chuck',190,190,'Grip the round bar at one end.','The bar is clamped in a **three jaw chuck**.',{w:'chuck'}),
mv('Tailstock',[[590,190],[520,190]],'Support the far end of the bar.','The **tailstock** supports long work.',{w:'tailstock'}),
hd('Spindle speed',90,190,'Speed',['Too slow. The finish is rough.'],['Too fast for this diameter. The tool has overheated.'],'Start the work spinning at the right rate for this bar.','The work **spins**. Speed depends on the **diameter** and **material**.',{w:'speed|spin|rotat'}),
mv('Cutting tool',[[500,250],[190,250]],'Take a steady cut along the bar.','The **cutting tool** does not spin. It moves along the work.',{sp:[25,150],fast:'Too fast. The surface is torn and rough.',slow:'Too slow. The tool is rubbing, not cutting.',w:'cutting tool|cutter|\\btool\\b'})
],([k,s,h,q],t)=>{const x=l(500,190,q),a=h>0?t*1100*c(h):0,on=q>0&&q<1,jaw=l(-16,0,k);return R(20,90,70,256,DK)+R(90,104,34,172,SV)+(a?rep(5,i=>RAW(90,104+((i/5+a/900)%1)*172,34,3,'#0004')):'')+tag(56,82,'Headstock')+(k>0?tag(120,96,'Chuck'):'')+R(20,316,600,30,DK)+D(k,R(130,136,x-130,108,ST)+R(x,154,510-x,72,ST)+(h>0?rep(5,i=>N(130,140+((i/5+t*3)%1)*100,x,140+((i/5+t*3)%1)*100,'#0002',3)):''),60,0)+
 // stepped jaws close on the outside of the bar
 at(0,jaw,P('M124 110H148V122H168V136H124z',ST))+at(0,-jaw,P('M124 270H148V258H168V244H124z',ST))+
 // the point of the centre goes in the end of the bar
 at(l(70,0,s),0,P('M540 177L508 190L540 203z',SV)+R(540,172,26,36,SV)+P('M562 150H612V222H606V316H562z',DK)+R(612,164,10,52,ST)+(s>0?tag(576,142,'Tailstock'):''))+
 (h>=1?R(x-24,290,74,26,DK)+R(x-6,262,44,28,ST)+P(`M${x+2} 262V240L${x+20} 232V262z`,DK)+P(`M${x-4} 226L${x+15} 230L${x+18} 242L${x+1} 247z`,'#ffd23f')+(on?P(`M${x-6} 226q-34 -14 -26 ${18+Math.sin(t*14)*6}q14 14 0 30`,'none','#e6edf1',4):''):'')});
add('milling','Milling',2,'wasting','milling','a metal block with a step cut in it',['Three jaw chuck','Tailstock'],[
pl('Clamp the work',150,270,'Fix the metal so it cannot move.','The work is **clamped** to the table.',{w:'clamp|vice'}),
pl('Milling cutter',320,120,'Fit the tool that will spin.','A **milling cutter** is fitted.',{w:'cutter'}),
hd('Spin the cutter',320,60,'Speed',['Too slow. It is chipping the edge.'],['Too fast. The cutter has burnt out.'],'Unlike a lathe, the tool is the part that turns.','The **cutter spins**.',{w:'spin|rotat'}),
mv('Table feed',[[170,319],[405,319]],'Move the work past the tool at a steady rate.','The **table** moves the work past it to cut slots, flat faces and pockets.',{a:1,sp:[25,150],fast:'Too fast. The cutter snapped.',slow:'Too slow. It is rubbing, not cutting.',w:'table|feed|move'})
],([k,m,h,q],t)=>{const x=l(-145,90,q),on=q>0&&q<1,e=Math.min(430,290-x),jaw=l(16,0,k);return R(200,0,240,44,DK)+R(60,332,520,14,DK)+
 at(x,0,R(100,306,390,26,ST)+R(110,292,360,14,DK)+
  // the piece is as wide as the cutter, so one pass faces it down to a step
  D(k,DP(56,e>=430?R(150,222,280,70,ST):R(150,222,e-150,70,ST)+R(e,258,430-e,34,ST)))+R(110,264,40,28,DK)+at(jaw,0,R(430,264,30,28,DK))+R(460,273,42+jaw,10,SV)+R(500+jaw,262,8,32,ST))+
 P('M274 44H366L352 78H288z',SV)+D(m,R(304,96,32,56,SV)+mill(320,150,258,30,h>0?t*9*c(h):0))+R(294,78,52,20,SV)+(on?rep(10,i=>{const z=(t*2+i/10)%1;return R(352+z*80,240-Math.sin(z*3.1)*60,9,4,'#e6edf1')}):'')});
add('laser','Laser cutting',2,'wasting','laser','an engraved plywood coaster',['Steel blades','Milling cutter'],[
pl('CAD drawing',116,140,'Draw it. One colour to cut, another to engrave.','The design is drawn in **CAD**, with one colour for cutting and another for engraving.',{w:'cad|draw|file|design'}),
hd('Power and speed',116,262,'Power',['Too low. The beam will not get through.'],['Too high. The edges will scorch.'],'Set the machine for this material and thickness.','**Power and speed** are set to suit the material and its thickness.',{a:1,w:'power|speed|setting'}),
pl('Plywood',420,290,'Put the sheet at the origin of the bed.','**Plywood** of the right thickness is placed at the origin of the bed.',{a:1,w:'plywood|material|sheet|bed|wood'}),
mv('Focus the beam',[[560,110],[560,160]],'Bring the head to the right height above the surface.','The laser is **focused** on the top surface.',{a:1,w:'focus'}),
mv('Engrave',[[350,250],[490,250]],'Mark the surface first, with the extraction on.','It **engraves** the surface first, with the extraction on.',{a:1,w:'engrav|etch|mark'}),
mv('Cut',[[310,250],[530,250]],'Follow the outline so the piece comes free.','The beam then **cuts** the outline by burning through. No die is needed, just a file.',{sp:[35,190],fast:'Too fast. The beam did not get all the way through.',slow:'Too slow. The edges are burnt black.',w:'cuts?\\b|cutting|cutter|burn'})
],([d,p,m,o,e,q],t)=>{const x=q>0?l(310,530,q):e>0?l(350,490,e):420,y=l(-46,0,o),on=(e>0&&e<1)||(q>0&&q<1),end=q>=1;return R(230,306,384,40,ST)+rep(12,i=>N(246+i*32,306,246+i*32,346,'#0004',3))+R(230,44,384,18,DK)+R(236,62,14,244,DK)+R(594,62,14,244,DK)+
 R(30,80,172,122,DK)+RAW(40,90,152,102,VOID)+R(104,202,24,20,DK)+(d?D(d,C(116,141,40,'none','stroke="#ff5a5a" stroke-width="4"')+P('M96 150Q116 110 136 150M104 128h24','none','#5fb6ff',4)):'')+R(40,226,152,72,DK)+RAW(56,278,120,8,VOID)+RAW(56,278,120*c(p/1.38),8,p>1.03?'#e5484d':'#6ccb5f')+
 (m?D(m,end?R(260,286,44,20,WD)+R(536,286,44,20,WD)+at(0,-46*S(q,.98,1),R(310,286,220,20,WD)+rep(9,i=>RAW(350+i*16,286,9,5,'#3a2210'))):R(260,286,320,20,WD)+rep(9,i=>e>i/9?RAW(350+i*16,286,9,5,'#3a2210'):'')+(q>0?RAW(304,286,6,20,VOID)+(q>.95?RAW(530,286,6,20,VOID):'')+RAW(304,283,x-304,4,'#3a2210','opacity=".6"'):'')):'')+
 at(x,y-(end?20:0),R(-44,56,88,46,DK)+R(-20,102,40,72,SV)+RD(0,P('M-20 174H20L6 206H-6z',CU)))+(on?N(x,206,x,q>0?306:288,'#ff3b3b',4)+N(x,206,x,q>0?306:288,'#fff',1.4)+glow(x,287,8)+sparks(x,286,t,8)+steam(x-10,270,20,t,'#fff',.35,5):o>=1&&!end?N(x,206,x,286,'#ff3b3b',1.5,'stroke-dasharray="4 5" opacity=".7"'):'')});
// ---------- forming wood
add('steambend','Steam bending',3,'wood-forming','steambend','a curved chair back',['Veneers','PVA'],[
pl('Straight grained wood',170,140,'Load a suitable timber, such as ash, beech or oak.','**Straight grained**, open pored wood such as ash is chosen.',{w:'straight.?grain|ash|beech|oak'}),
hd('Steam',170,210,'Time in the steam',['Still stiff. The fibres snapped when it was bent.'],['Too long. The wood has gone weak and spongy.'],'Soften the lignin.','**Steam** heats it so the **lignin** softens and the wood can bend.',{w:'steam|lignin'}),
mv('Former',[[250,140],[380,116],[430,130]],'Get it out and round the shape fast, before it cools.','It is quickly bent around a **former**.',{sp:[90,4000],slow:'Too slow. It cooled and cracked.',w:'former|mould'}),
tp('Clamps',[[334,200],[430,140],[526,200]],'Hold the curve in place.','**Clamps** hold it in place.',{w:'clamp',lab:'Clamp'}),
hd('Leave to dry',430,250,'Drying time',['Taken off too soon. It sprang back straight.'],['It has been dry for ages. Take it off.'],'Wait so that it keeps the shape.','It is left until **cool and dry** so it keeps the shape, then taken off and trimmed.',{w:'dry|cool'})
],([w,s,b,k,d],t)=>{const u=S(b,.35,1),bent=b>.35;return R(50,96,240,96,WH)+R(60,108,232,72,VOID)+R(120,192,90,40,DK)+R(100,232,130,114,DK)+(s>0&&s<1?steam(70,176,200,t,'#fff',.5,12)+steam(280,140,20,t):'')+P('M320 326V290a110 110 0 0 1 220 0V326z',WD)+R(300,326,260,20,WH)+
 (w?D(w,!bent?R(l(74,240,b/.35),134,200,18,WD,'stroke="#0005"'):P(`M${f(l(300,309,u))} ${f(l(150,300,u))}Q${f(l(350,309,u))} ${f(l(150,171,u))} 430 ${f(l(150,171,u))}T${f(l(560,551,u))} ${f(l(150,300,u))}`,'none','#cf9558',20)+P(`M${f(l(300,309,u))} ${f(l(150,300,u))}Q${f(l(350,309,u))} ${f(l(150,171,u))} 430 ${f(l(150,171,u))}T${f(l(560,551,u))} ${f(l(150,300,u))}`,'none','#0003',2),110,0):'')+
 (k?[[-58,.01],[0,.34],[58,.67]].map(([a,m])=>k>m&&d<1?at(430,290,at(0,-14*(1-S(k,m,m+.3)),P('M-15 -146h30v22h-10v16h-10v-16h-10z','#e5484d')+R(-4,-164,8,20,SV)),a):'').join(''):'')+(d>0&&d<1?steam(340,170,180,t,'#fff',.25):'')});
add('laminate','Laminating wood',3,'wood-forming','lamination','a curved plywood seat',['Steam','Dowels'],[
mv('Wax or tape',[[120,236],[220,282],[320,300],[420,282],[520,236]],'Stop the work sticking to the mould.','The mould is covered in **wax or parcel tape** so nothing sticks.',{w:'wax|tape|release'}),
pl('Veneers',320,190,'Stack the thin layers.','Thin layers, called **veneers** or laminates, are stacked.',{w:'veneer|laminat|layers'}),
mv('Glue',[[130,170],[510,170]],'Spread this evenly between them.','An **even coat of glue** gives uniform strength.',{sp:[40,520],fast:'Too fast. There are dry patches with no glue.',slow:'Too slow. The glue is going off.',w:'glue|adhesive|pva'}),
mv('Press in the former',[[320,90],[320,166]],'Close the two halves and squeeze.','They are **pressed** between the two halves of a **former**.',{w:'press|former|clamp'}),
hd('Leave to set',320,340,'Drying time',['Too soon. The layers slid and it sprang open.'],['It set long ago. Take it out.'],'Wait so that the curve locks in.','The glue **sets**, which locks in the curve.',{w:'\\bsets?\\b|dry|cure'}),
mv('Trim to size',[[112,130],[528,130]],'Take it out and cut off the rough edges and extra glue.','It is taken out, then extra glue is removed and it is **trimmed** to size.',{a:1,w:'trim|to size|excess|extra|sand'})
],([x,v,g,p,d,z],t)=>{const k=c(p),w=(y,s)=>`M110 ${f(l(y,220+s,k))}Q320 ${f(l(y,340+s,k))} 530 ${f(l(y,220+s,k))}`,op=d>=1,sp=7*Math.sin(c(g)*Math.PI);return P('M96 220Q320 350 544 220V346H96z',WH)+(x>0?clip('mk5',`M0 0H${l(90,550,x)}V400H0z`,P('M100 223Q320 350 540 223','none','#f3dc9b',6)):'')+at(0,op?-60:0,clip('mka',`M${z>.12?132:0} 0H${z>.88?508:640}V400H${z>.12?132:0}z`,D(v,rep(5,i=>P(w(172+i*11-sp*(4-i),-34+i*8.5),'none',i%2?'#e0ad70':'#b9803f',8))+(g>0?clip('mk6',`M0 0H${l(105,535,g)}V400H0z`,rep(4,i=>P(w(177.5+i*11-sp*(3.5-i),-30+i*8.5),'none','#fff8e0',3))):'')+(g>0&&g<1?at(l(130,510,g),160,C(0,0,14,ZN)+N(0,0,30,-50,'#cf9558',8)):''),0,-60)))+
 at(0,op?-100:l(-116,0,k),P('M96 186Q320 306 544 186V70H96z',WD)+R(270,40,100,30,DK))+(k>=1&&!op?arr(200,60,0)+arr(440,60,0):'')});
add('vacbag','Vacuum bag laminating',3,'wood-forming',0,'a curved laminated panel',['Female former','Steam'],[
pl('One part mould',320,290,'Set up the single shape to work over.','A **one part mould** is set up and covered, so glue will not stick to it.',{w:'mould|former'}),
pl('Glued laminates',320,220,'Lay the thin layers on top.','Glued **laminates** are placed on it.',{w:'laminat|veneer|layers'}),
pl('Polythene bag',320,240,'Put it all inside something airtight.','It goes in a heavy duty **polythene bag**, which is **sealed**.',{w:'bag|seal'}),
hd('Vacuum pump',560,300,'Air removed',['Air is still in the bag. The layers have gaps between them.'],['Pulled too hard. The bag has split.'],'Suck out the air. The atmosphere does the pressing.','A **pump** removes the air, so **atmospheric pressure** pushes the layers down evenly.',{w:'pump|vacuum|atmospheric'}),
hd('Leave to set',320,150,'Drying time',['Too soon. It lifted off the mould.'],['It set long ago. Take it out.'],'Keep the pressure on until the glue is ready.','It stays under pressure until the glue has **set**, then it is trimmed.',{a:1,w:'\\bsets?\\b|dry|cure'})
],([m,v,b,p,d],t)=>{const k=c(p),op=d>=1;return D(m,P('M180 346V310Q320 190 460 310V346z',WH),0,50)+at(0,op?-50:0,D(v,rep(3,i=>P(`M150 ${f(l(236,312,k)-i*10)}Q320 ${f(l(216,182,k)-i*10)} 490 ${f(l(236,312,k)-i*10)}`,'none',['#b9803f','#e0ad70','#b9803f'][i],9))))+(op?'':D(b,P(`M100 340Q${f(l(90,140,k))} ${f(l(150,300,k))} ${f(l(200,200,k))} ${f(l(130,250,k))}Q320 ${f(l(90,176,k))} ${f(l(440,440,k))} ${f(l(130,250,k))}Q${f(l(550,500,k))} ${f(l(150,300,k))} 540 340z`,'#bfe6ff33','#bfe6ff',3)+R(86,334,40,12,'#ffd23f')+R(514,334,40,12,'#ffd23f')))+R(540,270,76,60,DK)+C(578,300,18,'#1b2125','stroke="#c3ced6" stroke-width="3"')+N(578,300,578+14*Math.cos(-2.4+k*4),300+14*Math.sin(-2.4+k*4),'#ff5a4a',3)+(b?P('M540 320H520','none','#6b7c89',10):'')+(k>0&&!op?rep(5,i=>arr(200+i*60,[180,140,118,140,180][i]-8+Math.sin(t*4)*4,[-20,-10,0,10,20][i]*-1,'#9fe3ff')):'')});
add('mortise','Mortise and tenon',3,'wood-joints',0,'a strong chair joint',['Dowels','Veneers'],[
mv('Marking gauge',[[410,130],[410,270]],'Scribe the lines to cut to.','The joint is marked out with a **marking gauge**.',{a:1,w:'mark'}),
tp('Mortise',[[440,170],[440,200],[440,230]],'Chop out the slot.','A slot, the **mortise**, is cut in one piece.',{w:'mortise',lab:'Chisel'}),
mv('Tenon',[[230,150],[130,150]],'Saw the other piece to leave a tongue.','A tongue, the **tenon**, is cut on the other.',{w:'tenon'}),
mv('Glue',[[150,200],[240,200]],'Brush this on before you join them.','**Glue** is applied.',{a:1,w:'glue|adhesive|pva'}),
mv('Slide together',[[190,200],[440,200]],'Fit the tongue in the slot.','The **tenon fits into the mortise**. The joint is very strong in shear.',{w:'fits?|slid|insert|push|into'})
],([g,m,n,u,s],t)=>{const x=l(0,250,s);return R(400,40,110,306,WH)+(g>0&&!s?N(412,140,412,l(140,260,g),'#fff',2)+N(470,140,470,l(140,260,g),'#fff',2):'')+(g>0&&g<1?at(442,l(130,270,g),R(-60,-9,120,18,WD)+R(-10,-20,34,40,WH)):'')+(m>0?R(400,164,l(0,92,m),72,'#2a1b0e'):'')+(m>0&&m<1?at(l(400,480,m)+4,200-Math.abs(Math.sin(t*9))*8,R(-60,-8,70,16,SV)+R(-120,-13,62,26,'#c9702b')):'')+
 at(x,0,P(`M30 130H${f(l(240,150,n))}V164H240V236H${f(l(240,150,n))}V270H30z`,WD)+(n>0&&n<1?at(l(236,146,n),Math.sin(t*9)*12,`<g data-z="6">`+DP(4,P('M0 96'+rep(13,i=>`L-6 ${100+i*10}L0 ${106+i*10}`)+'H34V96z',ST))+DP(10,R(30,92,9,136,CU)+P('M-6 96V62Q-8 44 8 42H36Q46 44 42 62V96zM8 58V80H28V58z',WH,'none',0,'fill-rule="evenodd"'))+'</g>'):'')+(u>0?R(150,164,l(0,90,u),5,'#fff8e0')+R(150,231,l(0,90,u),5,'#fff8e0'):'')+(u>0&&u<1?N(l(150,240,u),164,l(150,240,u)+36,100,'#c9702b',9):''))+R(400,40,s>0?0:0,0,WH)+(s>.4?R(400,164,l(0,90,(s-.4)/.6)*0,0,WD):'')});
// ---------- forming polymers
add('vacuum','Vacuum forming',4,'polymer-processes','vacuum','a food tray',['Parison','Granules'],[
pl('Mould',320,290,'Put the shape on the bed. It needs a draft angle, vent holes and no undercuts.','A **mould** with a draft angle, rounded edges, vent holes and no undercuts goes on the bed.',{w:'mould'}),
pl('Thermoplastic sheet',320,166,'Load the material.','A **thermoplastic sheet** is placed over it.',{w:'thermoplastic|sheet'}),
mv('Clamp',[[90,110],[90,160]],'Trap the edges so they are airtight.','It is **clamped** around the edge to make an airtight seal.',{a:1,w:'clamp'}),
hd('Heater',470,60,'Sheet temperature',['Not soft enough. It will not take the shape.'],['Overheated. The sheet has bubbled and gone thin.'],'Soften it until it just starts to sag.','A **heater** softens it until it sags.',{w:'heat|soft'}),
mv('Raise the mould',[[320,310],[320,226]],'Push the shape up into the soft sheet.','The **mould is raised** into the soft sheet.',{a:1,w:'(rais|lift|push)\\w*'}),
hd('Remove the air',540,360,'Air removed',['Not enough. The corners are still rounded and vague.'],['Too much. Webbing has formed at the corners.'],'Take away the air underneath so the atmosphere presses down.','**Air is removed** from under the sheet, so **atmospheric pressure** pushes it down over the mould.',{w:'atmospheric|vacuum|suck|air( \\w+){0,3} (remov|pump|out)|(remov|pump)\\w*( \\w+){0,3} air'}),
hd('Cool and release',90,60,'Cooling',['Too soon. It is still soft and lost its shape.'],['It set a while ago. Lift it off.'],'Let it set, then get the mould out.','It **cools** and sets. The mould is lowered, and air can be blown in to help it **release**.',{a:1,w:'cool|set|release|unclamp'}),
mv('Trim',[[130,214],[510,214]],'Cut off the waste sheet.','The waste is **trimmed** off and can be recycled.',{a:1,w:'trim|waste|excess'})
],([m,s,k,h,r,p,z,q],t)=>{const u=c(r),v=c(p),dn=z>=1?1:0,sag=h>0&&!r?18*Math.min(1.7,h):0,my=dn?26:l(66,0,u);const sh=u<=0?`M120 170Q320 ${f(170+sag*2)} 520 170`:v<.02?`M120 170Q210 ${f(l(170,160,u))} 250 ${f(l(172,150,u))}H390Q430 ${f(l(170,160,u))} 520 170`:`M${dn?l(150,222,q*2):f(l(120,128,v))} ${dn?247:170}${dn?'':`L${f(l(180,140,v))} ${f(l(170,247,v))}`}L${f(l(235,220,v))} ${f(l(160,247,v))}L250 150H390L${f(l(405,420,v))} ${f(l(160,247,v))}${dn?`H${f(l(490,418,q*2-1))}`:`L${f(l(460,500,v))} ${f(l(170,247,v))}L${f(l(520,512,v))} 170`}`;
 return R(100,166,14,180,DK)+R(526,166,14,180,DK)+D(m,at(0,my,P('M252 156H388L418 252H222z',WD)+rep(4,i=>N(268+i*35,156,268+i*35,252,'#0005',2)))+at(0,my,R(130,252,380,16,ST)+R(300,268,40,90,SV)),0,60)+(m?'':R(130,318,380,16,ST))+
 at(0,dn*-34,D(s,P(sh,'none',h>1.03&&!r?'#a9dcff':'#5fb6ff',10,'stroke-linejoin="round"')+(h>1.03&&!r?rep(5,i=>C(220+i*50,186+(i%2)*8,6,'#fff')):'')+(p>1.03?P('M206 172l14 66M434 172l-14 66','none','#5fb6ff',7):'')))+
 (dn?'':(()=>{const y=s?l(-46,0,k):-46;return R(100,150+y,60,14,'#e5484d')+R(480,150+y,60,14,'#e5484d')})())+(k>=1&&!r?at(h>=1?170:0,0,R(180,34,280,30,DK)+rep(7,i=>R(192+i*38,60,26,8,h>0&&h<1.4?'#ff5a3a':'#7a3a2f'))+(h>0&&h<.999?rep(6,i=>P(`M${210+i*44} ${76+((t*30+i*9)%30)}q8 9 0 18t0 18`,'none','#ff6a4a',3,'opacity=".7"')):'')):'')+
 R(510,346,60,30,DK)+(z>0&&!dn?arr(230,96,0,'#9fe3ff')+arr(410,96,0,'#9fe3ff'):'')+(v>0&&!z?rep(5,i=>arr(200+i*60,128+Math.sin(t*5)*4,0,'#9fe3ff'))+arr(540,342+((t*30)%10),0,'#fff',.6):'')});
add('injection','Injection moulding',4,'polymer-processes','injection','a bottle top',['Parison','Gel coat'],[
mv('Close the mould',[[560,130],[500,130]],'Bring the two halves together and lock them.','The two halves of a steel **mould** are clamped shut.',{a:1,w:'mould'}),
pl('Granules',120,70,'Fill the hopper with raw material.','Polymer **granules** and pigment are fed from a **hopper**.',{w:'granule|pellet|hopper'}),
hd('Heaters and screw',230,140,'Melt temperature',['Not fully melted. Lumps will block the gate.'],['Overheated. The polymer has burnt brown.'],'Melt the material as it is carried along the barrel.','The **screw** carries them past **heaters**, which melt them.',{w:'screw|heat'}),
mv('Ram',[[60,215],[150,215]],'Force the melt into the cavity. Be quick.','The screw acts as a **ram** and **forces** the melt into the mould.',{sp:[70,3000],slow:'Too slow. It went solid part way, a short shot.',w:'\\bram\\b|forc|inject|pressure'}),
hd('Cool',420,90,'Cooling',['Opened too soon. The part has warped.'],['Too long. Every extra second adds cost.'],'Let it go solid.','Water in the mould **cools** it so it sets.',{a:1,w:'cool|set|solid'}),
mv('Ejector pins',[[566,250],[606,250]],'Open the mould and push the part out.','The mould opens and **ejector pins** push the part out. Any excess is trimmed.',{w:'eject'})
],([m,g,h,r,k,e],t)=>{const o=(1-c(m))*60+S(e,0,.55)*70,d=S(e,.55,1),q=l(0,36,r),cav='M400 150h18v44h44v46h-44v44h-18z',mel=h>1.03?'#a8743a':PO;return R(110,116,20,62,DK)+R(90,276,240,70,DK)+P('M70 34H170L140 130H100z',DK)+P('M80 40H160L136 118H104z',VOID)+(g?D(g,clip('mk7','M80 40H160L136 118H104z',rep(26,i=>C(88+((i*29)%66),l(50,118,h*.7)+((i*17)%60),5,i%2?'#7cc3ff':'#2f87d6')))):'')+
 R(50,176,300,78,ST)+R(60,190,300,50,VOID)+(h>0?R(l(230,330,1-c(h)*1)+0,192,l(0,120,h),46,mel,r>=1?'opacity=".25"':''):'')+at(q,0,R(20,206,40,18,SV)+R(56,208,200,14,SV)+rep(9,i=>{const z=h>0&&h<1?(t*20)%22:0;return P(`M${62+i*22+z*.9} 194l12 42`,'none','#c3ced6',6)}))+rep(5,i=>R(150+i*36,162,24,12,h>0&&!k?'#ff5a3a':'#7a3a2f')+R(150+i*36,256,24,12,h>0&&!k?'#ff5a3a':'#7a3a2f'))+
 R(350,204,20,24,SV)+R(358,100,42,232,ST)+R(350,210,52,12,r>0?mel:VOID)+at(o,0,R(400,100,110,232,ST)+P(cav,VOID)+R(510,196,40,44,DK)+at(-62*S(d,0,.5),0,R(464,206,96,7,ZN)+R(464,224,96,7,ZN)))+(r>0?at(o-62*S(d,0,.5),104*S(d,.5,1),at(d*0,0,clip('mk8',cav,R(400,l(290,140,r*1.15),70,170,PO)))):'')+(k>0&&k<1?rep(3,i=>arr(430+i*24,96,180,'#9fe3ff')):'')});
add('blow','Blow moulding',4,'polymer-processes','blow','a plastic bottle',['Gel coat','Ejector pins'],[
hd('Parison',320,60,'Tube length',['Too short. It will not reach the bottom of the mould.'],['Too long. The tube has stretched and gone thin.'],'Extrude a soft hollow tube the length of the mould.','A hollow tube of soft polymer, the **parison**, is extruded.',{w:'parison'}),
mv('Close the split mould',[[150,220],[222,220]],'Trap the tube between the two halves.','A **split mould** closes round it and pinches the end.',{a:1,w:'mould'}),
hd('Blow in air',470,60,'Air pressure',['Too little. The bottle never reached the walls.'],['Too much. The wall burst.'],'Inflate it against the cold sides.','**Air** inflates it against the sides of the mould.',{w:'\\bair\\b|inflat|blow'}),
hd('Cool',320,220,'Cooling',['Too soon. The bottle slumped.'],['Too long. The line is waiting.'],'Let the wall go solid.','The polymer **cools** against the mould.',{a:1,w:'cool|set|solid'}),
mv('Trim the flash',[[280,338],[370,338]],'Open up and cut off the pinched waste.','The mould opens and the **flash** is trimmed.',{a:1,w:'flash|trim'})
],([p,m,b,k,q],t)=>{const g=(1-c(m))*72+S(k,.9,1)*0+(q>0||k>=1?72:0),v=c(b),L=l(0,250,p),bw=l(16,64,v),bt=`M306 88V120Q${306} 138 ${320-bw} 152V316Q${320-bw} 328 ${332-bw} 328H${308+bw}Q${320+bw} 328 ${320+bw} 316V152Q334 138 334 120V88z`,H=s=>at(s*g,0,P(s<0?'M190 96H306V120Q306 138 254 152V330H320V346H190z'.replace('H320V346','V346'):'M450 96H334V120Q334 138 386 152V330V346H450z',ST)+(s<0?R(254,330,66,16,ST):R(320,330,66,16,ST)));
 return R(270,10,100,46,DK)+R(292,56,56,20,SV)+(p>0?(v>0?P(bt,k>0?'#5fb6ff':'#8fd0ff','#fff6',2,'opacity=".9"')+(b>1.03?P('M380 200l40 -14l-14 24l34 12l-40 10z','#fff'):''):R(302,76,36,Math.min(L*1.02,286),'#7cc3ff','rx="4"')+R(312,76,16,Math.min(L*1.02,286),'#1f6fc2')):'')+(m>0&&q<1?P(`M300 330h40l-6 ${16}h-28z`,'#7cc3ff'):'')+H(-1)+H(1)+(b>0&&b<.999?arr(320,120+((t*60)%30),0)+arr(320,200+((t*60)%30),0):'')+(p>=1?R(430,40,90,30,DK)+P('M430 56H372','none','#9fe3ff',8):'')+(q>0&&q<1?R(l(280,370,q)-10,328,54,8,SV):'')});
add('rotational','Rotational moulding',4,'polymer-processes','rotational','a water tank',['Ram','Parison'],[
pl('Polymer powder',320,210,'Put a measured amount in the hollow mould.','A measured amount of polymer **powder** goes in a hollow mould.',{w:'powder'}),
mv('Close the mould',[[320,70],[320,120]],'Seal it.','The **mould** is closed.',{a:1,w:'(clos|seal)\\w*'}),
hd('Oven',90,120,'Oven temperature',['Not hot enough. The powder has not melted.'],['Too hot. The polymer is degrading.'],'Heat it until the powder melts.','It is **heated** in an oven so the powder melts.',{w:'heat|oven|melt'}),
mv('Rotate on two axes',[...Array(25)].map((_,i)=>[320+125*Math.sin(i*Math.PI/6),200-125*Math.cos(i*Math.PI/6)]),'Keep it turning so the wall is even. Two full turns.','It **turns** slowly so the melt coats the inside evenly.',{sp:[90,700],fast:'Too fast. The polymer was flung to the outside.',slow:'Too slow. The wall is thick on one side.',w:'rotat|turn'}),
hd('Cool',560,200,'Cooling',['Opened too soon. The tank collapsed.'],['It was ready a while ago. This is why it suits batches.'],'Keep it going while the wall sets. This is the slow part.','It **cools** slowly while it keeps turning, so it suits **batch** production.',{w:'cool|batch'}),
mv('Open the mould',[[320,120],[320,60]],'Take out the one piece hollow part.','The mould is **opened** and the hollow part comes out in one piece.',{a:1,w:'open|remov|tak'})
],([p,m,h,r,k,o],t)=>{const a=c(r)*720,ly=(1-c(m))*-60-c(o)*70,warm=h>0&&k<.5;return R(120,20,400,320,warm?'#4a211a':'#20272c','stroke="#53616c" stroke-width="8"')+(warm?rays(150,330,340,t)+rays(150,120,340,t+.4):'')+(k>0&&k<1?rep(4,i=>arr(180+i*92,330-((t*40+i*9)%40),180,'#9fe3ff')):'')+R(312,290,16,56,SV)+at(320,200,
 P('M-90 0V50Q-90 84 -56 84H56Q90 84 90 50V0H74V48Q74 68 54 68H-54Q-74 68 -74 48V0z',ST)+G(`translate(0 ${f(ly)})`,P('M-90 0V-50Q-90 -84 -56 -84H56Q90 -84 90 -50V0H74V-48Q74 -68 54 -68H-54Q-74 -68 -74 -48V0z',ST)+R(-104,-10,16,10,DK)+R(88,-10,16,10,DK))+
 (r>0?G(`translate(0 ${f(-c(o)*20)})`,`<rect x="-68" y="-62" width="136" height="124" rx="16" fill="none" stroke="#4aa3ff" stroke-width="${f(l(2,13,r))}" ${r<1?`stroke-dasharray="${f(l(60,480,r))} ${f(l(420,0,r))}"`:''}/>`):'')+(r<1?O(1-c(r),D(p,h>=.5?E(0,58,l(44,60,h),10,'#4aa3ff'):rep(34,i=>C(-52+((i*31)%104),62-((i*13)%22)*(1-Math.abs(((i*31)%104)-52)/70),4,i%2?'#7cc3ff':'#2f87d6')),0,-70)):''),a)+C(320,200,0,'none')+(m>0?R(560,180,0,0,DK):'')});
add('extrusion','Extrusion',4,'polymer-processes','extrusion','a length of pipe',['Parison','Charge'],[
pl('Granules',110,70,'Fill the hopper.','Thermoplastic **granules** are fed from a **hopper**.',{w:'granule|pellet|hopper'}),
mv('Screw',[...Array(13)].map((_,i)=>[50+34*Math.sin(i*Math.PI/6),215-34*Math.cos(i*Math.PI/6)]),'Turn this to carry the material along the barrel.','A turning Archimedean **screw** moves them along the barrel.',{w:'screw'}),
hd('Heaters',250,140,'Melt temperature',['Not melted. It will not go through the die.'],['Overheated. The polymer has burnt.'],'Melt the material in the barrel.','**Heaters** around the barrel soften and melt the polymer.',{w:'heat|melt'}),
mv('Die',[[386,215],[540,215]],'Force it through the steel plate that gives it its shape.','The melt is **forced through a steel die** with the shape of the cross-section.',{sp:[25,260],fast:'Too fast. The surface came out rough.',slow:'Too slow. It is sagging as it comes out.',w:'\\bdies?\\b|forc'}),
pl('Rollers',446,250,'Hold up the soft shape as it leaves.','**Rollers** support it as it leaves the die, and can pull it along so it keeps its shape.',{a:1,w:'roller|support|pull|tension'}),
pl('Water cooling',530,222,'Set the shape quickly.','It is **cooled** quickly in water or air.',{a:1,w:'cool|water'}),
mv('Cut to length',[[606,150],[606,250]],'It never stops coming. Slice it.','It runs non-stop, so it is **cut to length**.',{w:'cut|length|continuous'})
],([g,s,h,d,o,w,q],t)=>{const a=c(s)*360+(d>0&&q<1?t*70:0),z=c(d),run=(d>0?t*30:0)+s*60,len=q>.55?232:l(0,w>0?268:168,z);return R(100,128,20,50,DK)+R(90,264,250,82,DK)+P('M60 34H160L130 130H90z',DK)+P('M70 40H150L126 118H94z',VOID)+(g?D(g,clip('mk9','M70 40H150L126 118H94z',rep(26,i=>C(78+((i*29)%66),50+((i*17)%64),5,i%2?'#7cc3ff':'#2f87d6')))):'')+R(70,176,300,78,ST)+R(80,190,290,50,VOID)+
 (s>0&&h<1?rep(34,i=>{const x=92+i*8;return x<92+276*c(s)?C(x,198+(i*17)%36,4.5,i%2?'#7cc3ff':'#2f87d6'):''}):'')+(h>0?R(90,192,280,46,h>1.03?'#a8743a':PO,`opacity="${f(c(h))}"`):'')+R(60,208,280,14,SV)+rep(12,i=>P(`M${84+((i*22+run)%264)} 194l12 42`,'none','#d5dee5',6))+gear(50,215,34,a,'#ffd23f',6)+rep(6,i=>R(150+i*34,162,22,12,h>0?'#ff5a3a':'#7a3a2f'))+
 R(370,170,30,90,DK)+R(368,203,34,24,VOID)+(o?D(o,R(438,254,16,92,DK)+gear(424,239,13,a,'#c3ced6',1)+gear(464,239,13,a,'#c3ced6',1)+gear(424,191,13,-a,'#c3ced6',1)+gear(464,191,13,-a,'#c3ced6',1),0,40):'')+
 D(w,R(488,178,96,76,'#5fb6ee55','stroke="#9fe3ff" stroke-width="3"')+R(498,256,14,90,DK)+R(560,256,14,90,DK)+rep(4,i=>C(500+i*22,246-((t*30+i*8)%56),3,'#9fe3ff')),0,50)+(z>0?RAW(372,205,len,20,PO)+RAW(372,209,len,4,'#fff6')+(q>.55?at((q-.55)*30,(q-.55)*90,RAW(610,205,60,20,PO)+RAW(610,209,60,4,'#fff6')):''):'')+(q>0&&q<1?R(600,l(80,180,q),16,70,SV)+P(`M600 ${f(l(150,250,q))}l8 14l8 -14z`,SV):'')});
add('linebend','Line bending',4,'polymer-processes',0,'an acrylic menu holder',['Parison','Mould release'],[
pl('Acrylic sheet',320,226,'Lay the material over the hot wire, with the bend line above it.','An **acrylic sheet** is marked and laid over the heater.',{a:1,w:'acrylic|sheet|thermoplastic'}),
hd('Strip heater',320,300,'Bend line temperature',['Too cool. It cracked when bent.'],['Too hot. The line has bubbled.'],'Soften one line only.','A **strip heater** softens **one line**.',{w:'strip|heat'}),
mv('Bend on a jig',[[520,214],[486,120],[410,60]],'Fold it to the angle while it is soft.','It is **bent** to the angle on a **jig** or former.',{a:1,w:'ben[dt]|jig|former|fold'}),
hd('Cool',250,150,'Cooling',['Let go too soon. It has opened up again.'],['It set a while ago.'],'Hold the angle until it sets.','It is held until it **cools** and sets.',{a:1,w:'cool|set'})
],([s,h,b,k],t)=>{const a=-78*c(b),on=h>0&&!b;return R(120,262,170,84,WH)+R(350,262,170,84,WH)+R(290,300,60,46,DK)+R(296,286,48,8,h>0&&!k?'#ff5a3a':'#7a3a2f')+(on?rays(296,280,48,t):'')+(b>0?P('M326 240L360 80H380L346 240z',WD):'')+D(s,R(110,226,212,14,PO)+at(320,233,R(0,-7,210,14,PO)+R(0,-7,210,4,'#fff6'),a)+C(320,233,9,h>0&&!k?mix('#4aa3ff','#ff7a3a',h):'#4aa3ff')+(h>1.03&&!b?rep(4,i=>C(306+i*9,222,4,'#fff')):'')+R(110,226,212,4,'#fff6'),0,-60)});
add('compression','Compression moulding',4,'polymer-processes','compression','an electrical plug',['Parison','Thermoplastic sheet'],[
hd('Heat the mould',120,300,'Mould temperature',['Too cool. It will not flow or cure.'],['Too hot. It cured before it filled the mould.'],'Get it hot enough for the material to flow.','The mould is **heated**.',{w:'heat'}),
pl('Thermoset charge',320,250,'Put a measured lump of material in the hot bottom half.','A measured **charge** of **thermoset** is placed in the mould.',{w:'charge|thermoset'}),
mv('Close the mould',[[320,110],[320,200]],'Squeeze it into every corner.','A hydraulic press **closes** the mould and squeezes it into shape.',{w:'press|clos|squeez|compress'}),
hd('Cross-links',500,200,'Curing',['Under cured. It is still soft in the middle.'],['Longer than needed. It is slowing production.'],'Keep it hot and shut until it sets for good.','Heat forms **cross-links**, so it sets permanently.',{a:1,w:'cross.?link|cure|curing'}),
mv('Trim the flash',[[180,236],[460,236]],'Open it and cut off the thin edge.','The part comes out and the **flash** is trimmed.',{a:1,w:'flash|trim'})
],([h,g,m,k,q],t)=>{const u=c(m),z=c((u-.56)/.44),op=k>=1,y=op?-70:l(-100,0,u);return R(150,236,340,110,h>0&&!op?mix('#6f7d8a','#b04a2f',c(h)*.7):ST)+P('M220 236L236 312H404L420 236z',VOID)+(h>0&&!op?rep(6,i=>C(180+i*56,330,7,'#ff5a3a')):'')+at(0,op?-46:0,D(g,z<.99?P(`M${f(l(266,228,z))} ${f(l(300,240,z))}Q${f(l(268,222,z))} ${f(l(242,236,z))} 320 ${f(l(238,262,z))}Q${f(l(372,418,z))} ${f(l(242,236,z))} ${f(l(374,412,z))} ${f(l(300,240,z))}L${f(l(374,404,z))} 312H${f(l(266,236,z))}z`,'#d97a30','#7a3a10',2):P('M220 236L236 312H404L420 236H384L374 286H266L256 236z','#d97a30','#7a3a10',2)+(q<1?R(l(180,220,c(q*2)),230,l(40,0,q*2),8,'#c9702b')+R(420,230,l(40,0,q*2-1),8,'#c9702b'):'')))+at(0,y,R(150,130,340,100,h>0&&!op?mix('#6f7d8a','#b04a2f',c(h)*.6):ST)+P('M260 230L270 282H370L380 230z',DK)+R(290,60,60,70,SV))+(k>0&&k<1?rep(5,i=>{const x=240+i*40;return C(x,268,5,'#fff')+(i<4&&k>i/4?N(x,268,x+40,268,'#fff',3):'')}):'')});
add('layup','GRP lay-up',4,'polymer-processes','grp','a canoe hull',['Granules','Parison'],[
mv('Release agent',[[160,190],[230,290],[320,316],[410,290],[480,190]],'Wipe this on so the part comes out.','The mould is coated with a **release agent**.',{a:1,w:'release'}),
mv('Gel coat',[[160,190],[230,290],[320,316],[410,290],[480,190]],'Brush in the coloured layer that will be the outside.','A pigmented **gel coat** goes in first for the finish.',{w:'gel.?coat'}),
pl('Glass fibre matting',320,260,'Lay in the reinforcement.','Layers of **glass fibre matting** are laid in.',{w:'glass|fibre|matting'}),
mv('Resin and hardener',[[180,170],[250,266],[320,290],[390,266],[460,170]],'Wet it out with the liquid that sets.','**Resin** and hardener are worked into each layer.',{w:'resin'}),
mv('Roller',[[200,200],[320,280],[440,200],[320,280],[200,200]],'Push out the air bubbles. There and back.','A **roller** pushes out air bubbles.',{a:1,w:'roll|bubble|air'}),
hd('Cure',540,120,'Curing',['Too soon. It bent when it was lifted out.'],['Cured long ago. Lift it out.'],'Wait until it has gone hard.','It is left to **cure**, then lifted out.',{a:1,w:'cure|harden|set'}),
mv('Trim the edges',[[140,116],[500,116]],'Cut off the rough fibres that stick out.','The rough **edges are trimmed**.',{a:1,w:'trim|edge'})
],([r,g,m,s,o,k,z],t)=>{const d=n=>`M${f(150+n)} 170Q${f(180+n)} ${f(330-n)} 320 ${f(330-n)}Q${f(460-n)} ${f(330-n)} ${f(490-n)} 170`,W=(id,v,s)=>clip(id,`M0 0H${f(l(140,500,v))}V400H0z`,s),up=k>=1?-50:0,tool=(v,q)=>{const p=c(v),x=l(160,480,p);return at(x,190+126*Math.sin(p*Math.PI)-6,N(0,-4,34,-74,'#cf9558',9)+R(-14,-8,28,14,q))};
 return P('M110 170H150Q180 330 320 330Q460 330 490 170H530V346H110z',WH)+(r>0?W('mka',r,P(d(3),'none','#f3dc9b',5)):'')+at(0,up,(g>0?W('mkb',g,P(d(10),'none','#e5484d',9)):'')+D(m,P(d(22),'none','#dfe9ee',14)+P(d(22),'none','#8fa1ad',14,'stroke-dasharray="2 6"'))+(m>=1?[[171,.1,-4],[469,.9,4]].map(([x,q,d])=>z>q?'':N(x,174,x+d,146,s>0?'#d9a93f':'#dfe9ee',14)+N(x,174,x+d,146,'#8fa1ad',14,'stroke-dasharray="2 6"')).join(''):'')+(s>0?W('mkc',s,P(d(22),'none','#d9a93f',14,'opacity=".62"')):'')+(s>0&&o<1?rep(7,i=>i/7>=c(o*2)*1?C(200+i*40,246+44*Math.sin((i+.6)/7*3.14),6,'#fff9'):''):''))+(r>0&&r<1?tool(r,'#f3dc9b'):'')+(g>0&&g<1?tool(g,'#e5484d'):'')+(s>0&&s<1?tool(s,'#d9a93f'):'')+(o>0&&o<1?(()=>{const p=o<.5?o*2:2-o*2,x=l(200,440,p);return at(x,200+80*Math.sin(p*Math.PI),gear(0,0,15,o*900,'#c3ced6',8)+N(0,0,30,-70,'#cf9558',8))})():'')});
// ---------- finishes
const tank=(x,y,w,h,q,v=1,bub=0,t=0)=>R(x+4,y+h*(1-c(v)*.86),w-8,h*c(v)*.86,q)+P(`M${x} ${y}V${y+h}H${x+w}V${y}`,'none','#c3ced6',7)+(bub?rep(5,i=>C(x+14+(i*31)%(w-28),y+h-((t*50+i*23)%(h*.75)),3.5,'#fff8')):'');
add('galvanise','Hot-dip galvanising',5,'metal-finishes','galv','a steel gate that will not rust',['Electrolyte','Dye'],(()=>{const X=i=>78+i*69,s=(k,i,d,m,o)=>mv(k,[[X(i),110],[X(i),225],[X(i)+(i<7?0:0),112]],d,m,o);return[
s('Caustic clean',0,'Get the grease off.','The steel gets a **caustic clean**.',{w:'caustic|clean'}),s('Rinse',1,'Wash that off.','It is **rinsed**.',{w:'rins'}),s('Pickle in acid',2,'Strip off the rust and scale.','It is **pickled** in acid.',{w:'pickl|acid'}),s('Rinse',3,'Wash the acid off.','It is **rinsed** again.',{w:'rins'}),s('Flux',4,'Prepare the surface so the coating will bond.','It is dipped in **flux** solution.',{w:'flux'}),s('Dry',5,'Water and molten metal do not mix.','It is **dried**.',{w:'dr(y|ied)'}),s('Molten zinc',6,'Dip it in the bath at about 450°C.','It is dipped in **molten zinc** at about 450°C.',{w:'zinc'}),s('Cool and inspect',7,'Check for an even coat.','It is **cooled and inspected** for an even coat.',{w:'cool|inspect'})]})(),
(v,t)=>{const X=i=>78+i*69;let i=v.findIndex(x=>x<1);if(i<0)i=7;const p=c(v[i]),y=p<.5?l(0,112,p*2):l(112,0,p*2-1),q=['#9c7fd0aa','#5fb6ee99','#c9d45a99','#5fb6ee99','#8fd6a399','','','#5fb6ee55'],z=v[6]>=.5?ZN:v[2]>=.5?ST:'#9a5a35';const x=X(i);return R(20,64,600,8,DK)+rep(8,j=>j===5?R(X(j)-26,310,52,14,'#ff5a3a')+(i===5?rays(X(j)-24,306,48,t):''):j===6?at(0,0,tank(X(j)-30,236,60,104,HO,1,0,t)+steam(X(j)-20,236,40,t,'#fff',.25,4)):tank(X(j)-30,236,60,104,q[j],1,i===j,t))+N(x,72,x,104+y,'#c3ced6',4)+R(x-12,64,24,14,'#ffd23f')+P(`M${x-22} ${f(104+y)}h44v66h-44zM${x-14} ${f(112+y)}v50h8v-50zM${x-2} ${f(112+y)}v50h6v-50zM${x+8} ${f(112+y)}v50h7v-50z`,z,'none',0,'fill-rule="evenodd"')});
const cell=(an)=>(v,t)=>{const [a,b,e,u,q]=v,on=u>0&&u<.999,k=c(u);const sh=an?'M-22 -68H22Q30 -68 30 -60V52Q30 60 22 60H-22Q-30 60 -30 52V-60Q-30 -68 -22 -68z':'M-5 -70H5V-4Q26 6 26 30Q26 58 0 58Q-26 58 -26 30Q-26 6 -5 -4z',part=(x,m)=>at(x,250,P(sh,m)+(an?R(-20,-58,16,16,'#0b0e10','rx="4"')+C(-12,-50,4,'#5a6873'):P('M-14 22Q-12 12 -2 10','none','#fff8',4))),wire=(x)=>N(x,96,x,184,'#d08a55',5);
 return tank(110,150,420,190,an?mix('#9fd0e8','#e08ab5',c(q)):'#5a9fd0',e,on&&an,t)+R(250,36,140,52,DK)+bolt(320,66,on?'#ffd23f':'#77858f')+P('M250 62H200V96M390 62H440V96','none',on?'#ffd23f':'#66747f',5)+P('M272 62h14M279 55v14M354 62h14','none','#fff',4)+
 (an?D(a,wire(200)+(k>0?at(200,250,P(sh,q>0?mix('#dfe7ec','#d6337a',q):'#dfe7ec','#fff',3+9*k,`stroke-opacity=".75"`)):'')+part(200,q>0?mix('#a9b6c2','#d6337a',c(q)):ST))+O(1-c(q),D(b,wire(440)+R(424,180,32,126,DK))):D(b,wire(200)+R(l(182,188,k),180,l(36,24,k),126,CU))+D(a,wire(440)+(k>0?at(440,250,P(sh,'#d08a55','#d08a55',10*k)):'')+part(440,k>.25?CU:ST)))+
 (on?rep(9,i=>{const z=(t*.5+i/9)%1,x=an?l(424,232,z):l(226,412,z);return C(x,200+(i*37)%100,6,an?'#bfe6ff':'#f0b27e')+P(`M${x-3} ${200+(i*37)%100}h6`+(an?'':`m-3 -3v6`),'none','#000',1.5)}):'')+(u>1.03?rep(6,i=>C((an?200:440)-20+i*8,220+(i*29)%80,6,an?'#8a5a3a':'#7a4526')):'')};
add('electroplate','Electroplating',5,'metal-finishes','electroplate','a copper plated spoon',['Pickle in acid','Dye'],[
pl('Cathode',440,240,'Hang up the part to be coated, on the negative side.','The part is the **cathode**, connected to negative.',{w:'cathode'}),
pl('Anode',200,240,'Hang up the coating metal, on the positive side.','The coating metal is the **anode**, connected to positive.',{w:'anode'}),
hd('Electrolyte',320,300,'Tank level',['Not deep enough. Part of the work would stay bare.'],['Overfilled. It is spilling over the side.'],'Fill the tank with a solution of the coating metal.','Both sit in an **electrolyte** containing ions of the coating metal.',{w:'electrolyte|solution'}),
hd('Current',320,62,'Plating time',['Too thin. The base metal shows through.'],['Too long. The coat is thick and rough.'],'Switch on and let the metal ions build up.','A **current** moves **metal ions** to the part, where they form a thin coat.',{w:'current|ions?\\b'})
],cell(0));
add('anodise','Anodising',5,'metal-finishes','anodise','a coloured phone case',['Molten zinc','Flux'],[
pl('Anode',200,240,'Hang up the aluminium part. This is the opposite of plating.','The aluminium part is the **anode**, connected to positive.',{w:'anode'}),
pl('Cathode',440,240,'Add the other side of the circuit.','The **cathode** is inside the tank.',{w:'cathode'}),
hd('Acid electrolyte',320,300,'Tank level',['Not deep enough. Part of the work would stay bare.'],['Overfilled. Acid is spilling over the side.'],'Fill the tank.','Both sit in an **acid electrolyte**.',{w:'acid|electrolyte'}),
hd('Current',320,62,'Time',['Too short. The layer is too thin to protect it.'],['Too long. The surface is burnt and powdery.'],'Switch on and let the oxide layer build up.','A **current** releases **oxygen**, which thickens the **oxide layer**.',{w:'oxide|oxygen|current'}),
pl('Dye',200,240,'Move it to a tank of colour while the surface can still take it.','**Dye** can be added for **colour**.',{w:'dye|colou?r'})
],cell(1));
add('powdercoat','Powder coating',5,'metal-finishes','powder','a radiator panel',['Electrolyte','Cellulose paint'],[
mv('Degrease',[[440,110],[440,290]],'Clean the part first.','The part is cleaned and **degreased**.',{w:'degreas|clean'}),
pl('Earth the part',440,70,'Connect it so the powder is attracted to it.','The part is **earthed**.',{a:1,w:'earth'}),
mv('Charged powder',[[210,110],[210,170],[210,230],[210,290]],'Spray the whole height. Even speed.','Powder is given a **static charge** and **sprayed**, so it sticks evenly.',{sp:[35,240],fast:'Too fast. There are thin patches.',slow:'Too slow. The powder is too thick and will drip.',w:'charg|static|electrostatic|spray'}),
hd('Bake',560,320,'Baking',['Under baked. It will flake off.'],['Over baked. The colour has gone brown.'],'Melt it into one smooth coat.','It is **baked** so the powder melts into a tough coat, which hardens as it cools.',{w:'bak|oven'})
],([d,e,s,b],t)=>{const y=l(110,290,s),on=s>0&&s<1,bk=c(b);const pan=q=>rep(5,i=>R(400+i*17,100,14,200,q));return R(340,50,240,296,b>0&&b<1?'#4a211a':'#20272c','stroke="#53616c" stroke-width="6"')+(b>0&&b<1?rays(370,340,180,t):'')+R(380,56,120,6,DK)+N(440,60,440,100,'#c3ced6',4)+pan(ST)+(d<1?rep(9,i=>112+i*22>l(110,290,d)?E(410+(i*31)%70,112+i*22,12,6,'#5a4326'):''):'')+(d>0&&d<1?R(394,l(110,290,d)-10,92,20,'#9fe3ff','rx="6"'):'')+D(e,P('M440 70H610V200','none','#5bbf6a',6)+P('M592 200h36M599 210h22M606 220h8','none','#5bbf6a',5),0,-20)+
 (s>0?clip('mkd',`M380 90H500V${f(l(120,306,s))}H380z`,O(b>0?1:.8,pan(b>1.03?'#7a4526':mix('#e98a8d','#e5484d',bk)))+(bk<.7?rep(60,i=>C(402+(i*37)%80,100+(i*53)%200,2.5,'#fff5')):'')):'')+(d>=1&&e&&b<=0?at(150,y,R(-60,-14,110,28,DK)+R(50,-7,22,14,SV)+R(-40,10,26,50,DK)+bolt(-6,0))+(on?rep(18,i=>{const z=(t*1.8+i/18)%1;return C(222+z*180,y+Math.sin(i*2.1)*34*z,3.4,'#e5484d')}):''):'')});
add('dipcoat','Dip coating',5,'metal-finishes',0,'a pair of coated tool handles',['Static charge','Electrolyte'],[
hd('Heat the metal',120,300,'Metal temperature',['Not hot enough. The powder will not melt on.'],['Too hot. The coat will burn and drip.'],'It must be hot enough to melt the powder.','The metal is **heated** to about 230°C.',{w:'heat'}),
pl('Fluidised powder',430,290,'Blow air through the tank so it acts like a liquid.','Air is blown through polymer powder so it is **fluidised**.',{w:'fluidi[sz]ed|powder|air'}),
mv('Dip',[[120,150],[290,66],[430,80],[430,220]],'Lower the hot metal in.','The hot metal is **dipped** in, and the powder melts onto it.',{w:'dip'}),
mv('Lift and cool',[[430,220],[430,110]],'Take it out so the coat sets.','It is lifted out and **cools**, so the polymer goes solid.',{w:'cool|solid|set'})
],([h,p,d,k],t)=>{let x,y;if(d<=.35){x=l(120,290,d/.35);y=l(150,66,d/.35)}else if(d<.7){x=l(290,430,(d-.35)/.35);y=l(66,80,(d-.35)/.35)}else{x=430;y=l(80,220,(d-.7)/.3)}y-=110*c(k);const co=d>.72?c((d-.72)/.28):0;const pl2=q=>P('M-7 -60V0Q-26 20 -22 96M7 -60V0Q26 20 22 96','none',q,1);
 return R(60,290,120,56,DK)+(h>0&&d<.1?rays(70,286,100,t):'')+R(66,282,108,8,h>0?'#ff5a3a':'#7a3a2f')+at(x,y,P('M0 -96V-70','none','#c3ced6',4)+P('M-8 -70L0 -30L8 -70M0 -30Q-24 0 -20 86M0 -30Q24 0 20 86','none',k>0?steel:mix(steel,'#d3a03a',c(h)*.85),13,'stroke-linecap="round"')+(co>0?clip('mke',`M-60 ${f(l(90,-4,co))}H60V120H-60z`,P('M0 -30Q-24 0 -20 86M0 -30Q24 0 20 86','none','#e5484d',21,'stroke-linecap="round"')):''))+R(330,210,200,8,p?'#0000':'#0000')+(p?D(p,R(336,206,188,130,'#c9595d','opacity=".88"')+rep(26,i=>C(344+(i*43)%172,332-((t*46+i*19)%122),3.5,'#ffb0b3')),0,40):'')+P('M330 190V340H530V190','none','#c3ced6',7)+(p?arr(380,372,180,'#9fe3ff')+arr(480,372,180,'#9fe3ff'):'')});
// ---------- printing and card
add('screen','Screen printing',6,'printing','screenprint','a printed poster',['Blanket cylinder','Anilox roller'],[
pl('Paper or fabric',320,300,'Lay down what you are printing on.','**Paper** or fabric is laid flat.',{a:1,w:'paper|fabric|shirt|poster'}),
pl('Mesh and stencil',320,226,'Fit the frame that only lets ink through the design.','A **mesh** with a **stencil** is placed on top.',{w:'mesh|stencil'}),
pl('Ink',160,200,'Pour some along one end.','**Ink** is put along one end.',{w:'\\bink\\b'}),
mv('Squeegee',[[160,190],[480,190]],'Drag firmly across in one steady pull.','A **squeegee** pushes ink through the open mesh.',{sp:[60,420],fast:'Too fast. The print is patchy.',slow:'Too slow. The ink has bled under the stencil.',w:'squeegee'}),
mv('Lift the screen',[[540,226],[540,110]],'Raise it to show the print.','The screen is lifted. **Each colour needs its own screen**.',{w:'each colou?r|own screen|lift'})
],([p,m,i,s,u],t)=>{const x=l(160,480,s),y=-110*c(u),op=[[200,250],[280,370],[400,440]];return R(110,322,420,24,DK)+D(p,P('M130 322L160 296H480L510 322z','#f4f1ea')+(s>0?clip('mkf',`M0 0H${f(x)}V400H0z`,op.map(([a,b],j)=>P(`M${a} 316L${a+6} 302H${b-2}L${b} 316z`,['#e23d8b','#e23d8b','#e23d8b'][j])).join('')):''),0,50)+at(0,y,D(m,R(110,214,420,34,'#0000')+R(100,210,26,44,WH)+R(514,210,26,44,WH)+rep(48,k=>{const X=130+k*8;return op.some(([a,b])=>X>=a&&X<=b)?R(X,236,3,6,'#fff'):R(X-1,234,8,9,'#4a8f5a')}))+D(i,s>=1?E(480,232,20,8,'#e23d8b'):E(x+(s>0?18:0),s>0?230:230,26-8*c(s),11,'#e23d8b')))+(i&&u<=0?at(x,232,P('M-12 0L-6 -34H12L6 0z','#39444c')+R(-14,-74,36,42,WD),-12):'')});
add('litho','Offset lithography',6,'printing','offset','a magazine page',['Squeegee','Mesh and stencil'],[
pl('Plate',240,120,'Fit the sheet that holds the image to the top cylinder.','The image is put on a **plate**.',{w:'plate'}),
pl('Water',120,160,'Damp the areas that should stay blank.','**Water** covers the areas with no image.',{w:'water|damp'}),
pl('Oil ink',250,30,'Add what sticks to the image only. It repels the last one.','**Oil based ink** sticks only to the image, because oil and water repel.',{w:'oil|repel'}),
pl('Blanket',320,214,'Fit the rubber cylinder that picks up the image.','The image moves to a rubber **blanket**.',{w:'blanket'}),
mv('Run the paper',[[120,284],[520,284]],'Feed it through to pick up the print.','The blanket prints it on **paper**. Set-up is dear, so it suits **high volume**.',{w:'paper|volume'})
],([p,w,o,b,r],t)=>{const a=(r>0?c(r)*620:o>0?t*30:0),x=l(-230,170,r);return RAW(56,6,470,340,'#24343f','stroke="#0a141b" stroke-width="3"')+N(58,9,524,9,'#fff4',3)+rep(4,i=>C(i%2?508:74,i<2?26:326,6,'#7f929e'))+C(320,346,54,ST)+gear(320,344,54,a,'#93a3b0',1)+(b?D(b,gear(320,222,58,-a,'#4a5a68',1)+C(320,222,58,'none','stroke="#2f87d6" stroke-width="7"')+(o>0?at(320,222,P('M-58 0A58 58 0 0 1 -29 -50M58 0A58 58 0 0 1 29 50','none','#e23d8b',1),-a):''),50,0):'')+gear(240,122,p?56:50,a,'#7b8a95',1)+(p?D(p,C(240,122,56,'none','stroke="#e6edf1" stroke-width="7"')+(o>0?at(240,122,P('M-56 0A56 56 0 0 1 -28 -48M56 0A56 56 0 0 1 28 48','none','#e23d8b',7),a):'')):'')+
 (w?D(w,gear(150,150,30,-a*2,'#5fb6ee',1)+gear(98,178,24,a*2,'#3f8fcf',1)+rep(3,i=>C(80+i*12,216+((t*20+i*7)%16),3,'#9fe3ff')),-40,0):'')+(o?D(o,gear(256,38,26,-a*2,'#e23d8b',1)+gear(306,22,22,a*2,'#a62a66',1)):'')+R(x-70,282,300,7,'#f4f1ea')+(r>0?rep(8,i=>{const X=x+214-i*34;return X>324&&X<640&&X>x-66?R(X-14,279,22,4,'#e23d8b'):''}):'')});
add('diecut','Die cutting',6,'card-forming',0,'a carton net',['Laser beam','Squeegee'],[
pl('Steel blades',210,170,'Fit the sharp rules that cut the outline.','Steel **blades** in a **plywood base** cut the outline.',{w:'blade|steel|cut'}),
pl('Creasing rules',320,170,'Fit the blunt rules that crush the fold lines.','Blunt rules **crease** the folds, so fibres are crushed and not cut.',{w:'creas'}),
pl('Ejection rubbers',250,170,'Fit what pushes the card back out.','**Ejection rubbers** push the card out so the die does not jam.',{w:'eject|rubber'}),
pl('Card',320,292,'Feed the sheet in, up against the guides.','A sheet of **card** is fed in and lined up against guides.',{a:1,w:'card|board|sheet'}),
mv('Press the die',[[500,120],[500,214]],'Cut and crease in one stroke.','The die is **pressed** down and cuts and creases at once.',{w:'press'}),
mv('Fold the net',[[500,280],[470,190],[430,130]],'Fold along the creases.','The flat **net** can now be folded.',{w:'\\bnet|fold'})
],([b,r,e,k,p,n],t)=>{const y=n>0?-20:l(0,94,p),cut=p>=.98,a=c(n)*86;return R(90,300,460,46,ST)+(k?D(k,cut&&n>0?R(270,284,100,9,'#d8b98a')+at(270,293,R(-80,-9,80,9,'#d8b98a'),a)+at(370,293,R(0,-9,80,9,'#d8b98a'),-a):R(130,290,380,10,'#d8b98a')+(cut?rep(2,i=>R([188,448][i],288,5,13,VOID)):''),0,30):'')+at(0,y,R(130,96,380,50,WD)+R(250,40,140,56,DK)+(b?D(b,P('M184 146h10v50l-5 10l-5 -10zM446 146h10v50l-5 10l-5 -10z',SV)):'')+(r?D(r,P('M266 146h10v44a5 5 0 0 1 -10 0zM366 146h10v44a5 5 0 0 1 -10 0z',CU)):'')+(e?D(e,[204,284,384].map(x=>R(x,146,x===204?52:x===284?72:52,p>.9&&n<=0?54:48,'#5bbf6a')).join('')):''))});
// ---------- what each word means, shown when the wrong one is picked
const W={'Trim to size':'Cutting off the rough edges once the glue has set.','Cool and release':'The sheet sets, then comes off the mould.','Rollers':'They hold up a soft shape as it leaves the die.','Trim the edges':'Cutting off the rough fibres after curing.','Solder':'A tin based filler that melts at a low temperature.','CAD drawing':'The file that tells the machine where to go.','Power and speed':'Settings that decide how deep the beam cuts.','Plywood':'Thin layers of wood glued with the grain crossed.','Focus the beam':'Setting the height so the beam is at its finest on the surface.','Engrave':'Burning a mark into the surface without going through.','Cut':'Going all the way through the outline.','Drag':'The bottom half of a sand casting box.','Cope':'The top half of a sand casting box.','Pattern':'A copy of the part that leaves its shape in sand.','Green sand':'Damp sand that holds its shape around a pattern.','Runner':'The channel molten metal is poured down.','Riser':'The channel metal rises up, to show the mould is full.','Remove the pattern':'Leaves the empty cavity in the sand.','Molten metal':'Fills the mould once the cavity is ready.','Break the sand away':'Frees the casting once it is solid.','Turn it over':'Puts the flat face of the pattern on top, ready for the second box.','Lift off the cope':'Opens the mould so the pattern can come out.','Cut off the runner and riser':'Tidies the casting at the very end.','Wax pattern':'A wax copy of the part, used in investment casting.','Ejector pins':'Push a finished part out of a mould or die.','Close the die':'Shuts the reusable steel mould.','Ladle':'Puts one shot of molten metal in the chamber.','Inject at high pressure':'Forces metal into the die.','Cool':'Lets the material go solid.','Trim the flash':'Cuts off thin waste at the join line.','Ceramic slurry':'Liquid that dries to a shell around the wax.','Melt the wax out':'Leaves a hollow shell.','Break off the shell':'Frees the part once the metal is solid.','Heat the billet':'Makes the block of metal soft enough to shape.','Lower die':'Where the hot billet sits.','Upper die':'Drops onto the hot billet to shape it.','Heat treat':'Improves the part after it is shaped.','Roller tool':'Presses spinning metal over a former.','Die':'A shaped tool that gives material its form.','Sheet metal':'The flat material that is pressed.','Blank holder':'Grips the edge of a sheet so it does not wrinkle.','Punch':'The top tool that pushes sheet into a die.','Trim the waste':'Cuts off extra sheet after forming.','Former':'A shape that material is bent or pressed over.','Metal disc':'The flat blank used in spinning.','Tailstock':'Supports the far end of work on a lathe.','Spin the lathe':'Turns the former and disc together.','Blank':'The flat disc before it is drawn.','Cupping':'The first, shallow press.','Deep drawing':'Pressing deeper than the part is wide.','Trim the rim':'Neatens the edge at the end.','Billet':'A solid block of metal, used in forging.','Clean the joint':'Removes dirt and oxide before joining.','Earth clamp':'Completes the welding circuit.','Inert gas':'Shields a weld from the air.','Wire electrode':'Melts to fill the joint in MIG welding.','Tungsten electrode':'Makes the arc in TIG welding and does not melt.','Capillary action':'Pulls melted filler into a narrow gap.','Argon gas':'The inert gas that shields the weld.','Filler rod':'Extra metal fed in by hand.','Flux':'Stops oxide forming and helps metal flow and bond.','Overlap the sheets':'Sets up the two pieces to be joined.','Copper electrodes':'Squeeze the sheets and carry the current.','Current':'The electricity that does the work.','Hold while it cools':'Keeps the pressure on until the spot is solid.','Heat the joint':'Gets the metal hot enough to melt the filler.','Brass filler rod':'Melts and flows into the joint.','Clean off the flux':'Removes leftovers that could corrode.','Drill':'Makes the hole.','Pop rivet':'A fixing that only needs access from one side.','Rivet gun':'Grips and pulls the pin.','Pull the pin':'Expands the tail so it grips.','Solder':'A low melting filler metal.','Three jaw chuck':'Grips round or hexagonal bar on a lathe.','Spindle speed':'How fast the work turns.','Cutting tool':'Removes metal from the spinning work.','Milling cutter':'A spinning tool with several cutting edges.','Vacuum bed':'Holds sheets flat on a CNC router.','Clamp the work':'Stops the work moving.','Spin the cutter':'In milling, the tool turns and the work does not.','Table feed':'Moves the work past the cutter.','Straight grained wood':'Bends without splitting.','Steam':'Softens the lignin in wood.','Clamps':'Hold the wood on the former.','Leave to dry':'Lets the wood keep its shape.','Veneers':'Thin layers of wood.','PVA':'A glue for wood, paper and card.','Wax or tape':'Stops the work sticking to the mould.','Glue':'Bonds the pieces together.','Press in the former':'Squeezes the layers into a curve.','Leave to set':'Gives the glue time to go hard.','Dowels':'Wooden pegs used in a different joint.','One part mould':'The single shape used with a vacuum bag.','Glued laminates':'The layers to be shaped.','Polythene bag':'Seals the work so the air can be removed.','Vacuum pump':'Removes the air from the bag.','Female former':'The hollow half of a two part former.','Marking gauge':'Scribes lines parallel to an edge.','Mortise':'The slot.','Tenon':'The tongue.','Slide together':'Joins the two pieces.','Mould':'The shape the soft polymer takes.','Thermoplastic sheet':'Softens when heated, so it can be formed.','Clamp':'Holds the sheet and seals the edges.','Heater':'Softens the sheet.','Raise the mould':'Pushes the mould up into the soft sheet.','Remove the air':'Lets atmospheric pressure push the sheet down.','Trim':'Cuts off the waste at the end.','Parison':'A soft hollow tube of polymer, used in blow moulding.','Granules':'Small pellets of raw polymer.','Close the mould':'Shuts the two halves.','Heaters and screw':'Melt the polymer and carry it along.','Ram':'Forces melted polymer into the mould.','Gel coat':'The coloured outer layer of a GRP part.','Close the split mould':'Traps the parison.','Blow in air':'Inflates the tube against the mould.','Polymer powder':'The raw material for rotational moulding.','Oven':'Melts the powder.','Rotate on two axes':'Spreads the melt evenly round the inside.','Open the mould':'Lets the finished part out.','Heaters':'Melt the polymer in the barrel.','Screw':'Turns to push polymer along the barrel.','Water cooling':'Sets the shape after the die.','Cut to length':'Slices the continuous product.','Charge':'A measured lump of thermoset.','Acrylic sheet':'The thermoplastic being bent.','Strip heater':'Heats one narrow line.','Bend on a jig':'Sets the angle.','Mould release':'Stops a part sticking to its mould.','Thermoset charge':'A measured lump of polymer that sets for good.','Heat the mould':'Lets the charge flow and cure.','Cross-links':'Bonds between chains that make a thermoset permanent.','Release agent':'Stops the part sticking to the mould.','Glass fibre matting':'The reinforcement in GRP.','Resin and hardener':'The liquid that soaks the fibres and sets.','Roller':'Pushes out air bubbles.','Cure':'Lets the resin go hard.','Caustic clean':'Removes grease.','Rinse':'Washes off the last chemical.','Pickle in acid':'Removes rust and scale.','Dry':'Removes water before the hot metal.','Molten zinc':'The coating itself.','Cool and inspect':'The last check.','Electrolyte':'The liquid that carries ions.','Dye':'Colours an anodised surface.','Cathode':'The negative electrode.','Anode':'The positive electrode.','Acid electrolyte':'The liquid used in anodising.','Degrease':'Cleans the metal so the coat sticks.','Earth the part':'Lets charged powder be attracted to it.','Charged powder':'Sticks to the part by static.','Bake':'Melts the powder into a coat.','Cellulose paint':'A fast drying solvent paint.','Heat the metal':'Makes the powder melt on contact.','Fluidised powder':'Powder kept moving by air.','Dip':'Puts the hot metal in the powder.','Lift and cool':'Lets the coat go solid.','Static charge':'Used in powder coating, not dip coating.','Paper or fabric':'What the design is printed on.','Mesh and stencil':'Lets ink through only where the design is open.','Ink':'The colour.','Squeegee':'Pushes ink through a mesh.','Lift the screen':'Shows the print.','Blanket cylinder':'The rubber roller in offset lithography.','Anilox roller':'Carries ink in flexography.','Plate':'Holds the image.','Water':'Keeps ink off the blank areas.','Oil ink':'Sticks only to the image area.','Blanket':'The rubber cylinder that carries the image to the paper.','Run the paper':'Picks up the print.','Card':'The material being cut.','Steel blades':'Cut right through the card.','Creasing rules':'Crush fibres so the card folds cleanly.','Ejection rubbers':'Push the card off the blades.','Press the die':'Does the cutting and creasing.','Fold the net':'Turns the flat shape into a box.','Laser beam':'Cuts without a die, but cannot crease.'};
// what each part or tool does, shown under the method. "step it is used in|name|job"
const PARTS={sandcast:`1|Pattern|Copy of the part. It leaves its shape in the sand.
2|Drag|Bottom box. It holds the lower half of the sand.
3|Green sand|Damp sand that packs firm and stands up to molten metal.
5|Cope|Top box. It holds the upper half of the sand.
8|Runner|Channel that lets the metal in.
9|Riser|Channel that lets air out and shows when the mould is full.
11|Ladle|Carries and pours the molten metal.`,
diecast:`1|Steel die|Two halves with the shape cut into them. It is used again and again.
2|Shot chamber|Holds the right amount of molten metal for one part.
3|Ram|Forces the metal into the die at high pressure.
5|Ejector pins|Push the part off the die once it is solid.
6|Flash|Thin waste that squeezes out where the halves meet.`,
investment:`1|Wax pattern|Exact copy of the part. A new one is needed every time.
2|Ceramic shell|Sets hard round the wax and copies every detail.
3|Heat|Melts the wax so it drains out and leaves a hollow.
4|Molten metal|Fills the hollow the wax left.`,
dropforge:`1|Billet|Block of hot metal that becomes the part.
2|Lower die|Has half the shape. It stays still.
3|Upper die|Has the other half. It hits the billet so the metal fills both.
4|Flash|Extra metal that squeezes out, so you know the dies are full.
5|Heat treatment|Brings back toughness after shaping.`,
pressform:`1|Die|Hollow bottom tool. It sets the outside shape.
2|Sheet metal|Flat material that gets pressed.
3|Blank holder|Presses on the edge of the sheet so it doesn't wrinkle.
4|Punch|Top tool. It pushes the sheet into the die.`,
spinning:`0|Headstock|Holds the motor that turns the lathe.
1|Former|Solid shape the metal is pressed onto. It sets the inside of the pan.
2|Metal disc|Flat sheet that becomes the pan.
3|Tailstock|Pushes the pressure pad against the disc so it can't slip.
5|Roller tool|Presses the spinning metal down onto the former.`,
deepdraw:`0|Die|Ring with a hole that sets the outside of the can.
1|Blank|Flat disc that becomes the can.
2|Blank holder|Presses the edge of the sheet so it doesn't wrinkle.
3|Punch|Pushes the blank through the die. Its rounded corners stop the metal tearing.`,
mig:`2|Earth clamp|Completes the circuit so the arc can form.
3|Inert gas|Keeps air off the hot metal so it doesn't oxidise.
4|Wire electrode|Makes the arc and melts to fill the joint.
4|Torch|Feeds the wire and the gas to the joint.`,
tig:`2|Argon|Keeps air off the hot metal so it doesn't oxidise.
3|Tungsten electrode|Makes the arc. It doesn't melt.
4|Filler rod|Adds metal to the joint. It is fed in by hand.`,
spot:`2|Copper electrodes|Squeeze the sheets and carry the current to one spot.
3|Current|Heats the spot until the sheets melt together.
4|Pressure|Keeps the sheets tight while the spot goes solid.`,
braze:`2|Flux|Stops oxide forming and helps the brass flow.
3|Torch|Heats the joint, but not enough to melt the parts.
4|Brass rod|Melts and is drawn into the gap to join the parts.`,
solder:`2|Flux|Stops oxide forming and helps the solder flow.
3|Soldering iron|Heats the parts so the solder melts onto them.
4|Solder|Melts at a low temperature and makes the joint.`,
rivet:`1|Drill|Makes the hole for the rivet.
2|Rivet body|Fills the hole and holds the sheets together.
3|Rivet gun|Grips the pin and pulls it.
4|Pin|Pulls back into the tail so it spreads, then snaps off.`,
turning:`0|Headstock|Holds the motor that turns the work.
1|Three jaw chuck|Grips round or hexagonal bar in the centre.
2|Tailstock|Holds up the far end so long work doesn't bend.
4|Cutting tool|Stays still while the work turns, and shaves metal off.`,
milling:`1|Vice|Stops the work moving while it is cut.
2|Milling cutter|Spins and cuts metal away.
4|Table|Moves the work past the cutter.`,
laser:`1|CAD file|Tells the machine where to cut and where to engrave.
2|Power and speed|Decide how deep the beam burns.
4|Lens|Focuses the beam to a tiny spot on the surface.
5|Extraction|Takes the smoke and fumes away.`,
steambend:`2|Steam box|Heats and dampens the wood so its lignin softens.
3|Former|Sets the curve.
4|Clamps|Hold the wood on the former while it dries.`,
laminate:`1|Wax or tape|Stops glue sticking to the former.
2|Veneers|Thin layers that bend easily one at a time.
3|Glue|Locks the layers together so they can't slide back flat.
4|Former|Two halves that press the layers into the curve.`,
vacbag:`1|One part mould|Sets the curve.
3|Polythene bag|Seals the work in so the air can be taken out.
4|Pump|Removes the air, so the atmosphere presses the layers down.`,
mortise:`1|Marking gauge|Scratches lines the same distance from an edge.
2|Mortise|Slot the tongue fits into.
3|Tenon|Tongue that fills the slot.
4|Glue|Locks the joint.`,
vacuum:`1|Mould|Sets the shape. Its sloping sides help the part come off.
3|Clamp|Holds the sheet and makes an airtight seal.
4|Heater|Softens the sheet.
5|Platen|Lifts the mould into the soft sheet.
6|Vacuum pump|Removes the air, so the atmosphere pushes the sheet down.`,
injection:`1|Mould|Two steel halves with the shape between them.
2|Hopper|Feeds in the granules.
3|Screw|Carries the granules past the heaters and mixes them.
3|Heaters|Melt the polymer.
4|Ram|Forces the melt into the mould.
6|Ejector pins|Push the part out.`,
blow:`1|Parison|Soft tube that gets blown up into the bottle.
2|Split mould|Opens in two. It pinches the tube shut and sets the shape.
3|Compressed air|Pushes the tube out against the mould.`,
rotational:`1|Powder|Melts to make the wall of the part.
2|Hollow mould|Sets the outside shape.
3|Oven|Heats the mould so the powder melts.
4|Two axes|Turning both ways spreads the melt evenly.`,
extrusion:`1|Hopper|Feeds in the granules.
2|Archimedean screw|Pushes the polymer along the barrel.
3|Heaters|Melt the polymer as it moves.
4|Die|Hole that gives the length its shape.
5|Rollers|Hold up the soft length and pull it along.
6|Water|Cools it so it keeps its shape.`,
linebend:`1|Acrylic sheet|Thermoplastic, so it softens when heated.
2|Strip heater|Heats one narrow line, so only that line bends.
3|Jig|Holds the sheet at the right angle.`,
compression:`1|Heated mould|Two halves that shape the material and set it.
2|Charge|Measured lump of thermoset, enough to fill the mould.
3|Press|Squeezes the charge into every corner.
4|Cross-links|Bonds that lock the shape for good.`,
layup:`1|Release agent|Stops the part sticking to the mould.
2|Gel coat|Smooth, coloured outer surface.
3|Glass fibre|Gives strength.
4|Resin|Soaks the fibres, sets hard and holds them together.
5|Roller|Pushes out air bubbles, which would leave weak spots.`,
galvanise:`1|Caustic bath|Takes off grease.
2|Rinse|Stops one bath getting into the next.
3|Acid bath|Takes off rust and scale.
5|Flux|Helps the zinc bond to the steel.
7|Molten zinc|Coats the steel so air and water can't reach it.`,
electroplate:`1|Cathode|The part. Metal ions are drawn to it.
2|Anode|The coating metal. It dissolves to top up the ions.
3|Electrolyte|Liquid that carries the metal ions.
4|Current|Drives the ions onto the part.`,
anodise:`1|Anode|The aluminium part. Oxygen forms on it.
2|Cathode|Completes the circuit.
3|Acid electrolyte|Carries the current through the tank.
4|Oxide layer|Hard coat that grows on the aluminium.
5|Dye|Soaks into the oxide layer and colours it.`,
powdercoat:`2|Earth|Makes the charged powder jump to the part.
3|Spray gun|Charges the powder and sprays it.
4|Oven|Melts the powder into one smooth coat.`,
dipcoat:`1|Heat|Lets the metal melt the powder that touches it.
2|Air|Makes the powder flow like a liquid, so it reaches everywhere.
3|Polymer powder|Melts into a thick, grippy coat.`,
screen:`2|Mesh|Holds the stencil and lets ink through.
2|Stencil|Blocks ink where the design is blank.
4|Squeegee|Pushes ink through the open mesh.`,
litho:`1|Plate|Holds the image.
2|Water|Keeps ink off the blank areas.
3|Oil based ink|Sticks to the image, because oil and water repel.
4|Blanket|Rubber cylinder that passes the image to the paper.
5|Impression cylinder|Presses the paper against the blanket.`,
diecut:`1|Steel blades|Cut the outline.
2|Creasing rules|Crush the fold lines without cutting them.
3|Ejection rubbers|Push the card off the blades.
4|Guides|Line up every sheet the same way.
5|Press|Pushes the die through the card.`};
// the photo behind each drawing: the machine or place the process really happens in
const BACK={sandcast:'sandcast',diecast:'diecast',investment:'sandcast',dropforge:'forgehammer',pressform:'pressform',spinning:'schoollathe',deepdraw:'deeppress',mig:'mig',tig:'tig',spot:'spot',braze:'brazing',solder:'solderbench',rivet:'assembly',turning:'schoollathe',milling:'milling',laser:'laser',steambend:'steambend',laminate:'lamination',vacbag:'cncrouter',mortise:'woodturning',vacuum:'vacuum',injection:'moulders',blow:'blow',rotational:'rotational',extrusion:'extrusion',linebend:'assembly',compression:'compression',layup:'grp',galvanise:'galv',electroplate:'galv',anodise:'galv',powdercoat:'powder',dipcoat:'powder',screen:'screenprint',litho:'offset',diecut:'offset'};
// what each step is called on screen: the action, with the keyword in it. The short name stays as the key, so old saves still load. 'job/Name' is for one process only
const NAME={},nm=(k,id)=>NAME[id+'/'+k]||NAME[k]||k;
`Pattern|Place half the pattern
Wax pattern|Hang up the wax pattern
Drag|Fit the drag
Green sand|Pack in green sand
Cope|Fit and pack the cope
Runner|Cut the runner
Riser|Cut the riser
Molten metal|Pour in the molten metal
Ladle|Ladle in the metal
Ejector pins|Push out with ejector pins
Ceramic slurry|Dip in ceramic slurry
Lower die|Place on the lower die
Upper die|Drop the upper die
Billet|Load the billet
Die|Fit the die
extrusion/Die|Push through the die
Sheet metal|Lay on the sheet metal
Blank|Lay on the blank
Blank holder|Clamp with the blank holder
Punch|Press with the punch
Former|Fit the former
steambend/Former|Bend round the former
Female former|Fit a female former
Metal disc|Place the metal disc
Tailstock|Support with the tailstock
spinning/Tailstock|Clamp with the tailstock
Roller tool|Press with the roller tool
Earth clamp|Attach the earth clamp
Inert gas|Turn on the inert gas
Argon gas|Turn on the argon gas
Wire electrode|Weld with the wire electrode
Tungsten electrode|Strike the tungsten electrode
Filler rod|Feed in the filler rod
Capillary action|Fill by capillary action
Copper electrodes|Squeeze with copper electrodes
Current|Switch on the current
Flux|Add the flux
galvanise/Flux|Dip in flux
Brass filler rod|Feed in the brass filler rod
Solder|Feed in the solder
Drill|Drill the hole
Pop rivet|Insert the pop rivet
Rivet gun|Fit the rivet gun
Three jaw chuck|Clamp in the three jaw chuck
Spindle speed|Set the spindle speed
Cutting tool|Feed in the cutting tool
Milling cutter|Fit the milling cutter
Vacuum bed|Hold on a vacuum bed
Table feed|Feed the table along
CAD drawing|Draw it in CAD
Power and speed|Set the power and speed
Plywood|Load the plywood
Steel blades|Fit the steel blades
Laser beam|Fire the laser beam
Straight grained wood|Load straight grained wood
Steam|Steam the wood
Clamps|Hold with clamps
Veneers|Stack the veneers
PVA|Spread the PVA
Wax or tape|Cover with wax or tape
Glue|Spread the glue
Dowels|Fit the dowels
One part mould|Set up a one part mould
Glued laminates|Lay on the glued laminates
Polythene bag|Seal in a polythene bag
Vacuum pump|Turn on the vacuum pump
Marking gauge|Mark with a marking gauge
Mortise|Chop the mortise
Tenon|Saw the tenon
Mould|Place the mould
Thermoplastic sheet|Load the thermoplastic sheet
Clamp|Clamp the sheet
Heater|Soften with the heater
Trim|Trim the waste
Parison|Extrude the parison
Granules|Load the granules
Heaters and screw|Melt with heaters and screw
Ram|Inject with the ram
Gel coat|Brush on the gel coat
Polymer powder|Load the polymer powder
Oven|Heat in the oven
Screw|Turn the screw
Heaters|Melt with the heaters
Rollers|Support on rollers
Water cooling|Cool with water
Charge|Load the charge
Thermoset charge|Load the thermoset charge
Cross-links|Cure to form cross-links
Acrylic sheet|Lay on the acrylic sheet
Strip heater|Soften with the strip heater
Mould release|Wipe on mould release
Release agent|Wipe on release agent
Glass fibre matting|Lay in glass fibre matting
Resin and hardener|Work in resin and hardener
Roller|Roll out the air bubbles
Molten zinc|Dip in molten zinc
Electrolyte|Fill with electrolyte
Acid electrolyte|Fill with acid electrolyte
Dye|Dip in the dye
Cathode|Connect the cathode
Anode|Connect the anode
Charged powder|Spray the charged powder
Cellulose paint|Spray cellulose paint
Static charge|Give it a static charge
Fluidised powder|Blow air to fluidise the powder
Paper or fabric|Lay out paper or fabric
Mesh and stencil|Fit the mesh and stencil
Ink|Pour on the ink
Squeegee|Pull the squeegee
Blanket cylinder|Ink the blanket cylinder
Anilox roller|Ink the anilox roller
Plate|Fit the plate
Water|Damp with water
Oil ink|Roll on the oil ink
Blanket|Fit the blanket
Creasing rules|Fit the creasing rules
Ejection rubbers|Fit the ejection rubbers
Card|Feed in the card`.split('\n').forEach(x=>{const [k,v]=x.split('|');NAME[k]=v});
// ---------- styles (tiles, buttons and tabs come from the site)
const CSS=`.mkj{display:grid;gap:12px 20px;grid-template:"h h" auto "q t" auto "g t" auto "g s" 1fr/minmax(0,max(560px,calc((100vh - 300px)*1.6))) minmax(320px,1fr)}
.mkh{grid-area:h;display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap}.mkh h2{font-size:34px;font-weight:300;flex:1 1 240px}.mkseg{display:flex}.mkseg button{background:#ffffff1f}.mkseg button[aria-pressed=true]{background:var(--acc)}
.mkq{grid-area:q;min-height:92px;padding:12px 16px;background:var(--panel);box-shadow:var(--z8);border-left:4px solid var(--acc)}.mkq p{margin:0;max-width:none}.mkq .d{font-size:20px;line-height:1.3}.mkq .f{margin-top:4px;color:var(--soft)}.mkq.mkbad{border-color:var(--red)}.mkq.mkbad .f{color:var(--red)}.mkq.mkok{border-color:var(--ok)}.mkq.mkok .f{color:var(--ok)}
.mkg{grid-area:g;position:relative;box-shadow:var(--z8);background:#171c20;overflow:hidden;width:100%;aspect-ratio:16/10}.mkbg{position:absolute;inset:-14px;background:radial-gradient(ellipse at 50% 8%,#ffe2b02e,#0000 55%),linear-gradient(#0c1a22a8,#0c1a22d9),var(--bk) center/cover;filter:blur(3px)}.mk3{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}.mkg.d3 .bn{display:none}.mkh button[data-a=d][aria-pressed=true]{background:var(--acc)}.mkp{animation:mkp 1s linear infinite}@keyframes mkp{from{transform:scale(1);opacity:.9}to{transform:scale(1.75);opacity:0}}.mkz{animation:mkz 1.1s ease-in-out infinite alternate}@keyframes mkz{from{opacity:1}to{opacity:.35}}.mkp,.mkz{transform-box:fill-box;transform-origin:center}.mkj .btn,.mkhub .btn{color:#fff;text-decoration:none}.mkg svg{outline:0;position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-select:none;outline-offset:-3px}.kb .mkg svg:focus{outline:2px solid #fff}.mkg.arm svg{touch-action:none;cursor:pointer}.mkg.shake{animation:mksh .3s}@keyframes mksh{25%{transform:translateX(-7px)}50%{transform:translateX(6px)}75%{transform:translateX(-3px)}}
.mkt{grid-area:t;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start}.mkt button{background:var(--p2);box-shadow:var(--z2);touch-action:none;user-select:none;-webkit-user-select:none;padding:8px 16px}.mkt button[aria-pressed=true]{background:var(--acc)}.mkt button.no{animation:mksh .3s;border-color:var(--red)}
.mkdrag{position:fixed;z-index:60;left:0;top:0;pointer-events:none;background:var(--acc);color:#fff;padding:9px 18px;box-shadow:var(--z32);font-size:15px}
.mks{grid-area:s;background:var(--panel);box-shadow:var(--z8);padding:16px 18px;align-self:start}.mkn{margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}.mkn[hidden]{display:none}.mkn dl{margin:0}.mkn dt{font-weight:600;margin-top:8px}.mkn dd{margin:0;color:var(--soft)}.mks h3{font-size:20px;font-weight:400;margin-bottom:10px}.mks ol{margin:0;padding-left:22px}.mks li{margin-bottom:8px;animation:mkin .25s var(--in)}@keyframes mkin{from{transform:translateX(-16px);opacity:0}}.mks li::marker{color:var(--soft)}.mks .left{color:var(--soft);margin:8px 0 0}
.mkadd{margin:0 0 0 4px;padding:0 6px;white-space:nowrap}
.mkj.fin{grid-template:"h" auto "q" 1fr/minmax(0,1fr)}.mkr{grid-area:q;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);background:var(--panel);box-shadow:var(--z8);align-self:start}.mkr>div{padding:22px 24px}.mkr>.im{position:relative;min-height:300px;padding:0;background:#171c20}.im img,.im svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.mkr h3{font-size:46px;font-weight:300}.mkr .big{font-size:20px;margin:4px 0 16px}.mkr h4{font-size:15px;font-weight:600;margin:0 0 6px}.mkr .bar{margin-top:18px;display:flex;flex-wrap:wrap;gap:8px}
.mkw{grid-column:1/-1;border-top:1px solid var(--line)}.mkw label{display:block;font-size:20px;font-weight:350;margin-bottom:10px}.mkw .q{font-size:20px;font-weight:350;margin:0 0 12px;max-width:none}.mkw ol{list-style:none;margin:0;padding:0;max-width:900px}.mkw ol.in li{display:grid;grid-template-columns:34px minmax(0,1fr);align-items:start;margin:0 0 6px}.mkw ol.in span{font-size:20px;font-weight:300;line-height:42px;color:var(--soft)}.mkw textarea{display:block;width:100%;min-height:42px;height:42px;padding:9px 12px;resize:none;overflow:hidden;line-height:1.4;font-size:15px}
.mkv{margin-top:20px}.mkv .b{font-size:28px;font-weight:300;margin:0;max-width:none}.mkv p{max-width:none}.mkv ol{margin:12px 0 0;max-width:none}.mkv li{display:grid;grid-template-columns:34px minmax(0,1fr) 210px;gap:0 10px;margin:0;padding:10px 12px;border-left:4px solid var(--ok);background:#ffffff0a;margin-bottom:4px}.mkv li>:first-child{color:var(--soft)}.mkv li>:last-child{text-align:right}.mkv li.no{border-color:var(--red)}.mkv li.mv{border-color:#ffb900}.mkv .s{color:var(--soft);font-size:13px;margin:12px 0 0}
.mkg.thud svg{animation:mkth .18s}@keyframes mkth{30%{transform:translateY(7px)}70%{transform:translateY(-3px)}}.mkb{animation:mkb .6s cubic-bezier(0,0,0,1) forwards;transform-box:fill-box;transform-origin:center}@keyframes mkb{from{transform:scale(.4);opacity:1}to{transform:scale(2.6);opacity:0}}.mkh button[data-a=s][aria-pressed=true]{background:var(--acc)}
.mko{background:var(--panel);box-shadow:var(--z8);padding:20px 24px;margin-bottom:14px;border-left:4px solid var(--acc)}.mko p{margin:0;max-width:none}.mko .b{font-size:30px;font-weight:300;line-height:1.25}.mko .f{margin-top:8px;color:var(--soft)}.mko.mkbad{border-color:var(--red)}.mko.mkok{border-color:var(--ok)}.mko .bar{margin-top:16px}.mkc{display:grid;gap:6px;grid-template-columns:repeat(4,minmax(0,1fr))}.mkc.n3{grid-template-columns:repeat(3,minmax(0,1fr))}.mkc button{position:relative;height:210px;padding:0;overflow:hidden;color:#fff;box-shadow:var(--z8);background:#171c20;border:0;text-align:left}.mkc img,.mkc svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.mkc b{position:absolute;inset:auto 0 0;padding:34px 12px 10px;font-weight:400;background:linear-gradient(#0000,#000d)}.mkc button:hover{outline:2px solid #fff9;outline-offset:-2px}.mkc button.x{opacity:.35}.mkc button.y{outline:4px solid var(--ok);outline-offset:-4px;opacity:1}
.mkl{list-style:none;padding:0;margin:0 0 16px;max-width:none}.mkl li{display:flex;gap:4px 18px;flex-wrap:wrap;margin:0;padding:12px 0;border-top:1px solid var(--line)}.mkl li>:first-child{flex:1 1 260px}
.mkhub section{margin-bottom:30px}.mkhub h3{font-size:24px;font-weight:350;margin-bottom:10px}.mkhub .tile .ph svg{position:absolute;inset:0;width:100%;height:100%}
@media(max-width:1000px){.mkj{grid-template:"h" auto "q" auto "g" auto "t" auto "s" auto/minmax(0,1fr)}}
@media(max-width:800px){.mkc,.mkc.n3{grid-template-columns:repeat(2,minmax(0,1fr))}.mkc button{height:150px}}
@media(max-width:619px){.mkv li{grid-template-columns:26px minmax(0,1fr)}.mkv li>:last-child{grid-column:2;text-align:left;color:var(--soft)}.mko{padding:14px 16px}.mko .b{font-size:22px}.mkj{gap:8px}.mkh h2{font-size:26px;flex-basis:100%;order:3}.mkh .btn{padding-inline:12px}.mkseg{margin-left:auto}.mkseg button{padding-inline:12px}.mkq{min-height:104px;padding:10px 12px}.mkq .d{font-size:17px}.mkt button{padding:7px 12px;font-size:14.5px}.mkr{grid-template-columns:1fr}.mkr>.im{min-height:200px}.mkr>div{padding:16px}.mkr h3{font-size:34px}}
@media(prefers-reduced-motion:reduce){.mkj *,.mkg.shake,.mkg.thud svg{animation:none!important}.mkb{opacity:0}}`;
const KEY='aqa7552-make';let own={};try{own=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
// the site passes its own store through MAKE.use, so everything is saved in one place. On its own the game uses localStorage
let V=()=>own,keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(own))}catch{}};
const esc=s=>String(s).replace(/[&<>"]/g,q=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[q])),md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const mixUp=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,pc=x=>Math.round(x*100)+'%',TAG='<span class="src add mkadd">Added</span>';
const css=()=>{if(!document.getElementById('mkcss')){const s=document.createElement('style');s.id='mkcss';s.textContent=CSS;document.head.append(s)}};
// short made-up workshop sounds, only once Sound is switched on
let ac;const tone=(f0,d=.12,ty='sine',g=.1,to=f0,w=0)=>{if(!V().snd)return;try{ac??=new AudioContext();ac.resume();const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime+w;o.type=ty;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+d);a.gain.setValueAtTime(g,n);a.gain.exponentialRampToValueAtTime(.0008,n+d);o.connect(a).connect(ac.destination);o.start(n);o.stop(n+d)}catch{}};
const SFX={put:()=>tone(190,.13,'triangle',.22,85),hit:()=>{tone(130,.16,'square',.12,45);tone(1650,.28,'triangle',.05,1500)},ok:()=>{tone(523,.12,'sine',.1);tone(784,.2,'sine',.1,784,.09)},perfect:()=>[659,880,1175].forEach((q,i)=>tone(q,.22,'sine',.1,q,i*.08)),bad:()=>tone(170,.3,'sawtooth',.08,75)};
// the 3D view is a separate file, fetched the first time it is switched on
let got3;const load3=()=>window.MAKE3D?Promise.resolve(window.MAKE3D):got3??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=new URL('make3d.js',document.baseURI);const bad=()=>{got3=null;s.remove();no()};s.onload=()=>window.MAKE3D?ok(window.MAKE3D):bad();s.onerror=bad;document.head.append(s)});
// 3D is on unless the player turned it off. A failure never changes the saved choice (v3), so the next job tries again
const on3=()=>V().v3!==0;
let nth=0;const pic=j=>{const k='-p'+(++nth);return j.img?`<img src="img/${j.img}.jpg" alt="${esc(j.n)}" loading="lazy">`:`<svg viewBox="0 0 640 400" role="img" aria-label="${esc(j.n)}">${defs}${wall}${j.draw(j.steps.map((s,i)=>i===j.steps.length-1&&!j.end?.7:1),.3).replace(/id="(mk\w)"/g,`id="$1${k}"`).replace(/url\(#(mk[\da-f])\)/g,`url(#$1${k})`)}</svg>`};
const hub=host=>{css();host.innerHTML=`<div class="mkhub"><div class="bar" style="margin:0 0 22px"><a class="btn go" href="#make-orders">Work orders</a><a class="btn" href="#make-${T[Math.random()*T.length|0].id}">Random job</a></div>${GROUPS.map((g,i)=>`<section><h3>${g}</h3><div class="mgrid">${T.filter(j=>j.g===i).map(j=>{const s=V()[j.id]||{},b=s.g?'Perfect':s.m!=null?'Memory '+pc(s.m):s.h!=null?'Helped '+pc(s.h):'';return `<a class="tile md" href="#make-${j.id}"><span class="ph">${pic(j)}</span><span class="cap"><b>${esc(full(j.n))}</b></span>${b?`<span class="n" style="--g:${s.g?'#ffb900;color:#000':s.m>=.85?'#107c10':'#0078d7'}">${b}</span>`:''}</a>`}).join('')}</div></section>`).join('')}</div>`};
// real AQA mark schemes for "describe the stages" questions that the steps were checked against
const SRC={vacuum:'June 2023, Paper 1, question 23',extrusion:'June 2022, Paper 1, question 14',diecut:'November 2021, Paper 1, question 2',laminate:'June 2019, Paper 1, question 23',layup:'the sample Paper 1, question 17',solder:'November 2020, Paper 1, question 6',laser:'June 2024, Paper 1, question 6'};
// what counts as having written each step. nr(verbs, things): both, a few words apart, either way round
const nr=(a,b,n=5)=>`\\b(?:${a})\\w*(?: \\w+){0,${n}} (?:${b})|\\b(?:${b})(?: \\w+){0,${n}} (?:${a})`,PUT='put|plac|position|lay|laid|add|fit|mount|load|insert|attach|fix|us(?=e|ing)|mak|made|prepar',
 CLN='(?:clean|degreas)\\w*(?! off| the flux| up| flux| leftover| any)',FLX=nr('add|appl|put|brush|us(?=e|ing)|stop|help','flux',4);
const LX={sandcast:{Pattern:nr(PUT,'(?<!other half of the |second half of the |around the |round the )pattern',8),Drag:nr(PUT,'drag|bottom box|first box'),'Green sand':[nr('pack|ram|fill|press','sand',6),/cope|top (box|half)|other half|second half/],Cope:[nr(PUT+'|pack|fill','cope|top box|top half|other half|second half'),/\bback\b|clos/],'Lift off the cope':nr('lift|separat|tak|remov|split|open|apart','cope|halves|box|boxes|top half|mould',4),'Remove the pattern':nr('remov|tak|withdr|lift|pull','pattern',3),
Runner:[nr('cut|add|mak|made|form|put|creat|carv','runner|sprue'),/cut\w*( \w+){0,2} off|saw/],Riser:[nr('cut|add|mak|made|form|put|creat|carv','riser'),/cut\w*( \w+){0,2} off|saw/],'Molten metal':['molten|\\bpour\\w*',/can be poured/],'Cut off the runner and riser':'(?:saw|trim|remov)\\w*(?: \\w+){0,2} (?:runner|riser|excess)|cut\\w* off|(?:runner|riser)(?: \\w+){0,4} (?:cut off|saw|trim|remov|taken off)'},
diecast:{'Close the die':'clos\\w*|shut|clamp'},investment:{'Wax pattern':nr(PUT+'|creat|carv|inject','wax')+'|wax pattern'},dropforge:{'Heat the billet':'\\bheat\\w*(?! treat)(?<!heat(?= treat))|billet'},pressform:{'Sheet metal':nr(PUT+'|clamp','sheet',8),Punch:nr('push|press|driv|lower|forc','punch\\b')+'|\\bpress(?:es|ed)?\\b(?: \\w+){0,4} (?:sheet|metal|shape)|hydraulic'},
spinning:{Former:nr('fix|fit|attach|put|mount|plac|mak','former',10),'Metal disc':nr('put|placed|hold|held|fit|lay|laid','disc|sheet|blank'),'Spin the lathe':'\\bspin\\w*|spun|rotat|lathe(?: \\w+){0,3} turn|turn\\w* on'},
deepdraw:{Blank:nr('plac|put|lay|laid|clamp|set','(?:blank|sheet|disc)\\b(?! holder)',6)},spot:{'Overlap the sheets':'overlap|'+nr('plac|put|lay|laid','sheets?')},
braze:{'Clean the joint':CLN,Flux:FLX,'Heat the joint':'(?<!as it )heat','Brass filler rod':'brass|\\brod\\b|'+nr('melt|touch|add|put|feed','filler')},
solder:{'Clean the joint':CLN,Flux:FLX,'Heat the joint':'(?<!as it |the |remove )heat|soldering iron|'+nr('heat','joint|parts|components',3),Solder:nr('add|appl|melt|fed|feed|touch|put','solder(?!ing)',4)},
rivet:{'Pop rivet':nr('go|put|insert|plac|push|add|through','rivet(?! gun)',4)},turning:{'Spindle speed':'(?<!not )(?:spin|rotat)|speed|spun'},milling:{'Milling cutter':nr('fit|put|insert|attach|choos|select|load','cutter',4)},
laser:{'CAD drawing':'\\bcad\\b|\\bdraw|software',Plywood:nr('plac|put|lay|laid|load|position','plywood|material|sheet|bed|wood|origin',8),Cut:'\\bcuts?\\b(?: \\w+){0,5} (?:outline|out|through|shape|edge|coaster|free)|(?:laser|beam|then)(?: \\w+){0,2} cuts?\\b|burn\\w* through'},
laminate:{Glue:nr('coat|spread|appl|add|put|brush|between','glue|adhesive|pva',6)},vacbag:{'Glued laminates':'laminate|veneer|glue(?! will| has| to)','Leave to set':'\\bsets?\\b(?! up)|\\bdry|dries|\\bcure|\\bleft\\b'},
mortise:{Mortise:nr('cut|chisel|chop|mak|made|drill','mortise'),Tenon:nr('cut|saw|mak|made','tenon')},
vacuum:{Mould:[nr('plac|put|mak|made|creat|goes|need|position|fit','mould',14)+'|draft|vent hole',/(sheet|polymer|plastic)( \w+){0,6} (over|above)/],'Thermoplastic sheet':nr('plac|put|clamp|load|lay|laid|mount|fit|insert','sheet|plastic|thermoplastic|polymer'),Heater:'heat|soften','Raise the mould':'\\brais|'+nr('lift|push|mov\\w* up|bring','mould|platen|bed',3)},
injection:{'Close the mould':'clos\\w*|clamp|shut','Heaters and screw':'heat|archimedean|'+nr('carr|mov|turn|rotat','screw',4)},blow:{'Close the split mould':'clos\\w*|clamp|split|pinch'},
rotational:{'Polymer powder':nr('put|plac|add|weigh|load|pour|measur|fill|goes','powder|polymer|plastic|granules',6),Oven:'\\bheat|oven|melts\\b','Rotate on two axes':'(?<!keeps |still |keep )(?:turn|rotat)|two axes'},
extrusion:{Heaters:'heat|soften',Die:nr('forc|push|squeez|through','die\\b',6)+'|\\bdie\\b(?: \\w+){0,6} (?:shape|profile|section)|forced'},linebend:{'Acrylic sheet':nr('mark|lay|laid|plac|put|cut','acrylic|sheet|plastic|thermoplastic',4),'Strip heater':'heat(?!er\\b)|soften|strip heater(?: \\w+){0,3} (?:soft|warm)'},
layup:{Cure:'\\bcure|harden(?!er)|\\bsets?\\b|\\bdry|dries'},electroplate:{Current:'current|switch|'+nr('mov|deposit','ions',4)},dipcoat:{'Fluidised powder':'fluidi[sz]|'+nr('blow|blown|pump','air',4)},
screen:{'Mesh and stencil':nr('plac|put|lay|laid|lower|fit|mak|made|top','mesh|stencil',6),Ink:nr('put|pour|add|plac|spread|appl','ink\\b',3)},
litho:{Water:'damp|'+nr('cover|appl|add|roll|put|stick|wet','water'),Blanket:nr('image|transfer|mov|pass|offset|roll','blanket',7)},
compression:{'Heat the mould':'(?<!and |under )heat(?!s? forms)'},diecut:{'Steel blades':'blade|steel|cutting rule',Card:nr('plac|put|fed|feed|load|lay|laid|line|position','card|board|sheet')+'|guides','Press the die':'press(?!ure)|'+nr('lower|push|driv','die',3)}};
// match a written list to the real steps: the longest run that is in the right order counts, anything else found is in the wrong place
const marks=(j,txt)=>{const steps=j.steps,T_=txt.map(x=>x.toLowerCase().replace(/[’']/g,'').replace(/[.;:]+/g,' | ').replace(/[^\w|]+/g,' ')),hit=steps.map(s=>{const l=LX[j.id]?.[s.k]??(s.w||s.k.toLowerCase().replace(/s$/,'')+'s?'),[a,no]=Array.isArray(l)?l:[l],rx=new RegExp(a,'g');return T_.map(x=>no?.test(x)?0:(x.match(rx)||[]).length)}),memo={};
 const twin=steps.map((s,i)=>steps.slice(0,i).map(x=>x.k).lastIndexOf(s.k));
 const go=(i,r,tw)=>{if(i===steps.length)return [0,[]];const key=i+'|'+r+'|'+tw;if(memo[key])return memo[key];let b=go(i+1,r,tw),best=[b[0],[-1,...b[1]]];
  for(let q=Math.max(0,r);q<T_.length;q++){if(!hit[i][q]||(twin[i]>=0&&tw===q&&hit[i][q]<2))continue;const n=go(i+1,q,twin.includes(i)?q:tw),sc=n[0]+1+(q>r?.01:0);if(sc>best[0])best=[sc,[q,...n[1]]]}return memo[key]=best};
 const pick=go(0,-1,-1)[1],deep=q=>txt[q].trim().split(/\s+/).length>=5;
 return steps.map((s,i)=>{if(pick[i]>=0)return {s:'ok',r:pick[i],d:deep(pick[i])};const q=T_.findIndex((x,n)=>hit[i][n]&&!steps.some((y,m)=>m!==i&&y.k===s.k&&pick[m]===n));return q<0?{s:'no'}:{s:'mv',r:q}})};
// ---------- one job
function job(host,id,opt={}){css();const j=T.find(x=>x.id===id);if(!j)return hub(host);
 const N_=j.steps.length;let mem=opt.mem??(V()[id]?.h!=null),i=0,armed=false,v,goal,slip,wrongs=0,log=[],raw=0,held=false,prog=0,taps=0,time=0,spd=0,lock=0,done=false,t=0,last=0,callout=null,d3=null,s0,u0,perf=[],secs=0,dead=false,next=null,lastP=null;
 const sig=j.steps.map(s=>s.k).join(),timed=s=>s.y==='hold'||!!s.sp;
 const cards=mixUp([...new Set([...j.steps.map(s=>s.k),...j.x])]);
 v=j.steps.map(()=>0);goal=[...v];slip=j.steps.map(()=>0);
 const P0=V()[id]?.p,resume=P0&&P0.i>0&&P0.i<N_&&(P0.k?P0.k===sig:P0.slip?.length===N_&&!/^(sandcast|compression|diecut)$/.test(id))&&(opt.mem==null||opt.mem===P0.mem)&&!opt.fresh;if(resume){i=P0.i;mem=P0.mem;slip=[...P0.slip];log=[...P0.log];perf=[...P0.perf||[]];secs=P0.secs||0;v=v.map((_,n)=>n<i?1:0);goal=[...v]}
 const mark=()=>{(V()[id]??={}).p={i,mem,slip,log,perf,secs:Math.round(secs),k:sig};keep()};
 host.innerHTML=`<div class="mkj"><div class="mkh"><a class="btn" href="#make">All jobs</a><h2>${esc(full(j.n))}</h2><button data-a="d" aria-pressed="${on3()}">3D</button><button data-a="s" aria-pressed="${!!V().snd}">Sound</button><button data-a="r">Start again</button><div class="mkseg" role="group" aria-label="Difficulty"><button data-m="0" aria-pressed="${!mem}">With help</button><button data-m="1" aria-pressed="${mem}">From memory</button></div></div><div class="mkq" aria-live="polite"><p class="d"></p><p class="f"></p></div><div class="mkg"><div class="mkbg" style="--bk:url(${new URL('img/'+(BACK[id]||'milling')+'.jpg',document.baseURI)})"></div><svg viewBox="0 0 640 400" tabindex="0" role="application" aria-label="${esc(j.n)} workspace">${defs}<g class="bn">${bench}</g><g class="sc"></g><g class="ui"></g></svg></div><div class="mkt" role="group" aria-label="Keywords"></div><aside class="mks"><h3>Method</h3><ol></ol><p class="left"></p><div class="mkn"><h3>What each part does ${TAG}</h3><dl></dl></div></aside></div>`;
 const $=s=>host.querySelector(s),root=$('.mkj'),q=$('.mkq'),stage=$('.mkg'),svg=$('.mkg svg'),sc=$('.sc'),ui=$('.ui'),tray=$('.mkt'),ol=$('.mks ol');
 host.querySelectorAll('.mkseg button').forEach(b=>b.onclick=()=>{const m=b.dataset.m==='1';if(m!==mem)job(host,id,{...opt,mem:m,fresh:0})});
 $('[data-a=r]').onclick=()=>{delete V()[id]?.p;keep();job(host,id,{...opt,mem,fresh:1})};
 const flat=()=>{d3?.close();d3=null;stage.classList.remove('d3');s0=null};
 let want3=on3();const no3=()=>{want3=false;flat();$('[data-a=d]')?.setAttribute('aria-pressed',false);say('3D stopped working. Press 3D to try again.')};
 const solid=()=>load3().catch(()=>new Promise(r=>setTimeout(r,800)).then(load3)).then(M=>{if(dead||done||!want3||d3)return;d3=M.open(stage,id);stage.classList.add('d3');s0=null;if(/^3D stopped/.test($('.mkq .f').textContent))say('')}).catch(e=>{if(e)console.error(e);if(!dead)no3()});
 $('[data-a=d]').onclick=e=>{want3=!want3;V().v3=want3?1:0;keep();e.currentTarget.setAttribute('aria-pressed',want3);if(!done)want3?solid():flat()};
 $('[data-a=s]').onclick=e=>{V().snd=V().snd?0:1;keep();e.currentTarget.setAttribute('aria-pressed',!!V().snd);SFX.ok()};
 const say=(m,c='')=>{q.className='mkq '+(c&&'mk'+c);q.querySelector('.f').textContent=m};
 const how=s=>s.y==='place'?'Put it in the marked space.':s.y==='move'?(s.sp?(s.sp[1]>=2000?'Drag the ring along the line, quickly.':'Drag the ring along the line. Keep the speed in the white band.'):'Drag the ring along the line.'):s.y==='hold'?'Press and hold. Let go on the line in the white band.':`Tap the ring${(s.n||s.pts.length)>1?` ${s.n||s.pts.length} times`:''}.`;
 const ask=()=>{const s=j.steps[i];q.querySelector('.d').textContent=mem&&wrongs<2&&!armed?`Step ${i+1} of ${N_}. What comes next?`:s.d;$('.left').textContent=i<N_?`${N_-i} ${N_-i===1?'step':'steps'} left`:''};
 const deal=()=>{tell();const rest=j.steps.slice(i).map(s=>s.k);tray.innerHTML=cards.filter(k=>rest.includes(k)||j.x.includes(k)).map(k=>`<button data-k="${esc(k)}" aria-pressed="${armed&&j.steps[i].k===k}">${esc(nm(k,id))}</button>`).join('')};
 const arm=()=>{level();armed=true;raw=prog=taps=time=spd=0;stage.classList.add('arm');ask();for(const b of tray.children)b.setAttribute('aria-pressed',b.dataset.k===j.steps[i].k);say(how(j.steps[i]));svg.focus({preventScroll:true})};
 const pick=k=>{if(done)return false;if(lock){next=k;return false}const s=j.steps[i];if(armed)return k===s.k;if(k===s.k){arm();return true}
  slip[i]++;wrongs++;const later=j.steps.findIndex((x,n)=>n>i&&x.k===k);ask();say(`${nm(k,id)}: ${W[k]||''} ${later<0?'Not used in this process.':'Not yet.'}`,'bad');const b=[...tray.children].find(x=>x.dataset.k===k);b?.classList.remove('no');void b?.offsetWidth;b?.classList.add('no');return false};
 const fault=m=>{SFX.bad();slip[i]++;log.push([j.steps[i].k,m]);say(m+' Try again.','bad');stage.classList.remove('shake');void stage.offsetWidth;stage.classList.add('shake');held=false;lock=1;next=null;setTimeout(()=>{goal[i]=0;v[i]=0;raw=prog=taps=time=spd=0;lock=0;next=null},1100)};
 const kit=(PARTS[id]||'').split('\n').filter(Boolean).map(x=>x.split('|')),tell=()=>{const n=$('.mkn');if(!n)return;const a=kit.filter(x=>!mem||+x[0]<=i);n.hidden=!a.length;n.querySelector('dl').innerHTML=a.map(x=>`<dt>${esc(x[1])}</dt><dd>${esc(x[2])}</dd>`).join('')};
 const line=s=>{const li=document.createElement('li');li.innerHTML=md(s.m)+(s.a?' '+TAG:'');ol.append(li)};
 const end=s=>s.y==='move'?s.path.at(-1):s.y==='tap'?s.pts.at(-1):[s.x,s.Y];
 const win=a=>{const s=j.steps[i],good=s.y==='hold'?Math.abs(raw-1)<=.05:s.sp?a>=s.sp[0]*1.35&&a<=s.sp[1]*.8:false,best=good&&!slip[i];if(best)perf.push(i);SFX[best?'perfect':s.y==='place'?'put':'ok']();goal[i]=1;held=false;armed=false;lock=1;callout=[nm(s.k,id),...end(s),best];stage.classList.remove('arm');line(s);say(best?'Perfect.':'Done.','ok');
  setTimeout(()=>{if(dead)return;lock=0;wrongs=0;i++;if(i>=N_)return finish();mark();ask();say('');deal();if(next){const k=next;next=null;pick(k)}},s.y==='place'?650:500)};
 const finish=()=>{done=true;const sum=slip.reduce((a,x)=>a+(x?x>1?0:.5:1),0)/N_,r=V()[id]??={},f=mem?'m':'h';r[f]=Math.max(r[f]||0,sum);const nt=j.steps.filter(timed).length,clean=!slip.some(Boolean),was=r.s;if(clean){r.s=Math.min(was||1e9,Math.round(secs));if(mem&&perf.length===nt)r.g=1}delete r.p;keep();opt.shift?.(sum);const clock=x=>`${x/60|0}:${String(Math.round(x)%60).padStart(2,'0')}`;const n=T[(T.indexOf(j)+1)%T.length];
  q.remove();stage.remove();tray.remove();$('.mks').remove();const w=document.createElement('div');w.className='mkr';
  w.innerHTML=`<div class="im">${pic(j)}</div><div><h3>${sum>=.85?'Passed inspection':sum>=.5?'Passed with flaws':'Scrapped'}</h3><p class="big">${esc(j.make[0].toUpperCase()+j.make.slice(1))}, ${pc(sum)}</p><p>${nt?`${perf.length} of ${nt} timed ${nt===1?'step':'steps'} perfect. `:''}Time ${clock(Math.round(secs))}${clean&&was&&secs<was?', your best':r.s?`, best ${clock(r.s)}`:''}.</p>${log.length?`<h4>What went wrong ${TAG}</h4><ul>${log.slice(0,5).map(x=>`<li><strong>${esc(nm(x[0],id))}</strong>: ${esc(x[1])}</li>`).join('')}</ul>`:slip.some(Boolean)?`<h4>Keywords to look at again</h4><ul>${j.steps.filter((s,n)=>slip[n]).map(s=>`<li><strong>${esc(nm(s.k,id))}</strong>: ${esc(W[s.k])}</li>`).join('')}</ul>`:''}<div class="bar">${opt.shift?'<button data-a="n">Skip to next</button>':`<button data-a="m">${mem?'Again':'From memory'}</button><a class="btn" href="#make-${n.id}">${esc(n.n)}</a>`}${opt.lesson!==false&&typeof L!=='undefined'?`<a class="btn" href="#${j.les}">Lesson</a>`:''}</div></div>`;
  root.classList.add('fin');root.append(w);opt.shift?w.querySelector('[data-a=n]').onclick=opt.next:w.querySelector('[data-a=m]').onclick=()=>job(host,id,{...opt,mem:true});write(w);root.scrollIntoView({block:'start'})};
 const write=w=>{const r=V()[id]??={},d=document.createElement('div');d.className='mkw';const old=r.l||(r.t?r.t.split(/\n+|(?<=[.;])\s+/).map(x=>x.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean):[]);
  d.innerHTML=`<p class="q">Describe the stages of ${esc(/^(MIG|TIG|GRP)/.test(j.n)?j.n:j.n[0].toLowerCase()+j.n.slice(1))}. <strong>[6 marks]</strong></p><ol class="in"></ol><div class="bar"><button class="btn" data-l="a">Add a step</button><button class="btn go" data-l="c">Check</button></div><div class="mkv" aria-live="polite"></div>`;w.append(d);
  const ol=d.querySelector('ol'),out=d.querySelector('.mkv'),rows=()=>[...ol.querySelectorAll('textarea')],fit=a=>{a.style.height='42px';a.style.height=Math.max(42,a.scrollHeight+2)+'px'},put=()=>{r.l=rows().map(a=>a.value);while(r.l.length&&!r.l.at(-1).trim())r.l.pop();keep()},num=()=>rows().forEach((a,n)=>{a.previousSibling.textContent=n+1;a.setAttribute('aria-label','Step '+(n+1))});
  const row=(txt='',after)=>{const li=document.createElement('li'),sp=document.createElement('span'),a=document.createElement('textarea');a.rows=1;a.value=txt;a.spellcheck=true;li.append(sp,a);after?after.after(li):ol.append(li);num();
   a.oninput=()=>{if(/\n/.test(a.value)){const p=a.value.split(/\n+/).map(x=>x.replace(/^\s*\d+[.)]\s*/,''));a.value=p.shift();let at_=li,last;for(const x of p.filter(Boolean)){last=row(x,at_);at_=last.parentNode}fit(a);(last||a).focus()}fit(a);put()};
   a.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const nx=li.nextSibling;if(nx&&!nx.lastChild.value.trim())nx.lastChild.focus();else row('',li).focus();put()}else if(e.key==='Backspace'&&!a.value&&rows().length>1){e.preventDefault();const pv=(li.previousSibling||li.nextSibling).lastChild;li.remove();num();put();pv.focus()}};fit(a);return a};
  [...old,...Array(Math.max(1,3-old.length)).fill('')].forEach(x=>row(x));
  d.querySelector('[data-l=a]').onclick=()=>{row().focus();put()};
  d.querySelector('[data-l=c]').onclick=()=>{put();const txt=r.l,m=marks(j,txt),n=m.filter(x=>x.s==='ok').length,full=m.filter(x=>x.s==='ok'&&x.d).length,q=n/N_,band=!txt.some(x=>x.trim())||!m.some(x=>x.s!=='no')?'0':q>=.8&&full>=n*.6?'5 to 6':q>=.45?'3 to 4':'1 to 2';r.o=Math.max(r.o||0,q);keep();SFX[q>=.8?'perfect':'ok']();
   out.innerHTML=`<p class="b">${n} of ${N_} stages in order. About ${band} marks.</p><ol>${j.steps.map((s,i)=>{const x=m[i];return `<li class="${x.s==='ok'?'':x.s}"><span>${i+1}</span><span>${md(s.m)}${s.a?' '+TAG:''}</span><span>${x.s==='no'?'✗ Missing':x.s==='mv'?`↕ Wrong place, your step ${x.r+1}`:x.d?`✓ Your step ${x.r+1}`:`✓ Step ${x.r+1}, needs more detail`}</span></li>`}).join('')}</ol><p class="s">${SRC[id]?`Stages follow the AQA mark scheme for ${SRC[id]}.`:id==='sandcast'?'AQA asked for this in June 2025, Paper 1, question 24, for aluminium in a school workshop. Stages are from class notes.':'Stages are from class notes. No AQA mark scheme for this one was found.'}</p>`;const nb=w.querySelector('[data-a=n]');if(nb){nb.textContent='Next';nb.classList.add('go')}out.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})};
  rows()[Math.min(old.length,rows().length-1)].focus({preventScroll:true})};
 // ---------- hands
 // at: where a point of the drawing is in the picture. pt: the drawing point under the mouse. Both follow the model when it is turned in 3D
 const at_=(x,y)=>d3?d3.at(x,y):[x,y],pt=e=>{const m=svg.getScreenCTM(),q=[(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d];return d3?d3.pt(q):q},level=()=>{if(!d3||d3.face()>.35)return true;d3.home();return false},near=(p,x,y,r)=>Math.hypot(p[0]-x,p[1]-y)<r,scale=()=>640/(svg.clientWidth||640),reach=()=>Math.max(38,30*scale());
 const segs=s=>s.seg??=(()=>{let L=0;return s.path.slice(1).map((b,n)=>{const a=s.path[n],d=Math.hypot(b[0]-a[0],b[1]-a[1]),r={a,b,d,o:L};L+=d;s.len=L;return r})})();
 const along=(s,p)=>{const S_=segs(s),d=c(p)*s.len,g=S_.find(x=>d<=x.o+x.d)||S_.at(-1),k=(d-g.o)/g.d;return [g.a[0]+(g.b[0]-g.a[0])*k,g.a[1]+(g.b[1]-g.a[1])*k]};
 const project=(s,p)=>{let best=[1e9,prog];const win_=Math.max(60,s.len*(s.len<260?.45:.2));for(const g of segs(s)){const k=c(((p[0]-g.a[0])*(g.b[0]-g.a[0])+(p[1]-g.a[1])*(g.b[1]-g.a[1]))/(g.d*g.d)),o=g.o+k*g.d;if(o<prog*s.len-1||o>prog*s.len+win_)continue;const d=Math.hypot(p[0]-g.a[0]-(g.b[0]-g.a[0])*k,p[1]-g.a[1]-(g.b[1]-g.a[1])*k);if(d<best[0]-.5)best=[d,o/s.len]}return best[0]<Math.max(90,70*scale())?best[1]:prog};
 const step=()=>armed&&!lock&&!done?j.steps[i]:null;
 const moved=p=>{const s=step();prog=Math.max(prog,p);v[i]=goal[i]=Math.min(.999,prog);if(prog>=.985){if(s.sp){const a=s.len/Math.max(.001,time);if(a>s.sp[1])return fault(s.fast||'Too fast.');if(a<s.sp[0])return fault(s.slow||'Too slow.');return win(a)}win()}};
 const release=()=>{const s=step();if(!held)return;held=false;if(!s||s.y!=='hold')return;if(raw<.12){raw=v[i]=goal[i]=0;return say('Press and hold. Let go in the white band.')}const b=band();raw<b[0]?fault(s.lo[0]):raw>b[1]?fault(s.hi[0]):win()};
 const band=()=>mem?[.89,1.11]:[.85,1.15];
 const tap=()=>{const s=step(),n=s.n||s.pts.length;taps++;SFX.hit();stage.classList.remove('thud');void stage.offsetWidth;stage.classList.add('thud');goal[i]=taps/n;if(taps>=n){v[i]=Math.max(v[i],.001);win()}};
 svg.addEventListener('pointerdown',e=>{const s=step();if(!s)return;if(!level())return;const p=pt(e);
  if(s.y==='place'){if(near(p,s.x,s.Y,Math.max(110,60*scale())))win();else say('Not there. Use the marked space.')}
  else if(s.y==='tap'){const [x,y]=s.pts[taps%s.pts.length];if(near(p,x,y,reach()*1.5))tap()}
  else if(s.y==='hold'){if(near(p,s.x,s.Y,reach()*1.6)){held=true;svg.setPointerCapture(e.pointerId)}}
  else{const [x,y]=along(s,prog);if(near(p,x,y,reach()*1.5)){held=true;lastP=p;svg.setPointerCapture(e.pointerId)}}
  if(e.cancelable)e.preventDefault();svg.focus({preventScroll:true})});
 svg.addEventListener('pointermove',e=>{const s=step();if(held&&s?.y==='move')for(const x of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const p=pt(x),o=lastP||p,n=Math.max(1,Math.ceil(Math.hypot(p[0]-o[0],p[1]-o[1])/20));lastP=p;for(let k=1;k<=n&&step()&&held;k++)moved(project(s,[o[0]+(p[0]-o[0])*k/n,o[1]+(p[1]-o[1])*k/n]))}});
 svg.addEventListener('pointerup',release);svg.addEventListener('pointercancel',release);svg.addEventListener('contextmenu',e=>e.preventDefault());
 svg.addEventListener('keydown',e=>{const s=step();if(!s||!/^(Arrow|Enter| )/.test(e.key))return;e.preventDefault();if(s.y==='place'){if(!e.repeat)win()}else if(s.y==='tap'){if(!e.repeat)tap()}else if(s.y==='hold')held=true;else{segs(s);if(s.sp)time+=s.len*.03/Math.min((s.sp[0]+s.sp[1])/2,s.sp[0]*2);moved(prog+.03)}});
 root.addEventListener('keydown',()=>root.classList.add('kb'),true);root.addEventListener('pointerdown',()=>root.classList.remove('kb'),true);
 svg.addEventListener('keyup',release);svg.addEventListener('blur',release);
 tray.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail===0)pick(b.dataset.k)});
 tray.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||done||e.button>0)return;const k=b.dataset.k,x0=e.clientX,y0=e.clientY;let gh=null,good=false;b.setPointerCapture(e.pointerId);
  const mv=m=>{if(!gh&&Math.hypot(m.clientX-x0,m.clientY-y0)>7){good=k===j.steps[i]?.k;if(good&&!armed&&!lock)arm();gh=document.createElement('div');gh.className='mkdrag';gh.textContent=nm(k,id);host.append(gh);b.style.opacity=.35}if(gh)gh.style.transform=`translate(${m.clientX}px,${m.clientY}px) translate(-50%,-50%)`},
  up=m=>{b.removeEventListener('pointermove',mv);b.removeEventListener('pointerup',up);b.removeEventListener('pointercancel',up);b.style.opacity='';if(!gh){if(m.type==='pointerup')pick(k);return}gh.remove();if(m.type!=='pointerup')return;const r=svg.getBoundingClientRect(),inn=m.clientX>r.left&&m.clientX<r.right&&m.clientY>r.top&&m.clientY<r.bottom;if(!inn)return;if(!good)return void pick(k);const s=step();if(s?.y==='place'){near(pt(m),s.x,s.Y,Math.max(120,70*scale()))?win():say('Not there. Use the marked space.')}};
  b.addEventListener('pointermove',mv);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)});
 // ---------- picture
 const gauge=(x,w,lab,val,a,b,mx)=>{const y=374,W_=w,X=q=>x+W_*c(q/mx),z=Math.max(12,12.5*scale());return `<rect x="${x-10}" y="${y-z-8}" width="${W_+20}" height="${z+32}" fill="#000c"/><text x="${x}" y="${y-5}" font-size="${z}" fill="#fff">${esc(lab)}</text><rect x="${x}" y="${y+2}" width="${W_}" height="12" fill="#ffffff2e"/><rect x="${f(X(a))}" y="${y-1}" width="${f(X(b)-X(a))}" height="18" fill="none" stroke="#fff" stroke-width="3"/><rect x="${x}" y="${y+2}" width="${f(X(val)-x)}" height="12" fill="${val<a?'#5fb6ff':val>b?'#ff99a4':'#6ccb5f'}"/>${mx===1.4?`<path d="M${f(X(1))} ${y-4}v24" stroke="#ffd23f" stroke-width="4"/>`:''}`};
 const ring=(x,y,r=22)=>{const q=f(r*scale()**.6);return `<g transform="translate(${f(x)} ${f(y)})"><circle class="mkp" r="${q}" fill="none" stroke="#fff" stroke-width="3"/><circle r="${q}" fill="#0078d7aa" stroke="#fff" stroke-width="4"/></g>`};
 const label=(k,x,y,best)=>{[x,y]=at_(x,y);const X0=x,Y0=y;const z=Math.max(16,13*scale()),w=k.length*z*.56+22;x=Math.min(632-w,Math.max(8,x-w/2));y=Math.min(330,Math.max(10,y-z*2.6));return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(z*1.7)}" fill="#0078d7"/><text x="${f(x+w/2)}" y="${f(y+z*1.2)}" font-size="${f(z)}" fill="#fff" text-anchor="middle">${esc(k)}</text>`+(best?`<text x="${f(x+w/2)}" y="${f(y+z*3)}" font-size="${f(z*1.15)}" font-weight="600" fill="#ffd23f" stroke="#000a" stroke-width="4" paint-order="stroke" text-anchor="middle">Perfect</text>`:'')+`<circle class="mkb" cx="${X0}" cy="${Y0}" r="26" fill="none" stroke="${best?'#ffd23f':'#fff'}" stroke-width="4"/>`};
 const overlay=()=>{const s=step();if(!s)return callout&&!done?label(...callout):'';
  if(s.y==='place'){return `<path class="mkz" d="M${[[-58,-36],[58,-36],[58,36],[-58,36]].map(([a,b])=>at_(s.x+a,s.Y+b).map(f).join(' ')).join('L')}z" fill="#0078d755" stroke="#fff" stroke-width="3" stroke-dasharray="10 7"/>`}
  if(s.y==='tap'){return ring(...at_(...s.pts[taps%s.pts.length]),26)}
  if(s.y==='hold'){const b=band();return ring(...at_(s.x,s.Y),held?30:26)+gauge(s.x<320&&s.Y>280?330:s.Y>280&&s.x<500?20:170,300,s.g,raw,b[0],b[1],1.4)}
  const d='M'+s.path.map(p=>at_(...p).map(f).join(' ')).join('L'),[x,y]=at_(...along(s,prog)),[a,b2]=at_(...along(s,Math.min(1,prog+.04))),an=Math.atan2(b2-y,a-x)*180/Math.PI;let g='';if(s.sp){const hi=s.sp[1]>=2000?s.sp[0]*3:s.sp[1];g=gauge(170,300,'Speed',held?spd:0,s.sp[0],hi,s.sp[1]>=2000?hi:hi*1.4)}
  const [ex,ey]=at_(...s.path.at(-1)).map(f);return `<path d="${d}" fill="none" stroke="#000a" stroke-width="8"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="3 9" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="8" fill="#fff"/>`+ring(x,y)+(prog<.96?`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(an)})"><path d="M-7 -8L6 0L-7 8" fill="none" stroke="#fff" stroke-width="5"/></g>`:'')+g};
 let lp=0;// only touch the page when the picture has really changed
 // the marks on top follow the model. Move the ones that are there, because new ones would start their animation again on every frame
 const spare=ui.cloneNode(),same=(a,b)=>a.nodeName===b.nodeName&&a.getAttribute?.('class')===b.getAttribute?.('class')&&a.childNodes.length===b.childNodes.length&&[...a.childNodes].every((x,n)=>same(x,b.childNodes[n])),copy=(a,b)=>{if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}for(const x of b.attributes)if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);[...a.childNodes].forEach((x,n)=>copy(x,b.childNodes[n]))};
 const keepUp=(el,h)=>{spare.innerHTML=h;if(!h||!same(el,spare))return false;copy(el,spare);return true};
 const paint=()=>{let a=j.draw(v,t);if(d3)try{a=d3.draw(a)}catch(e){console.error(e);no3();a=j.draw(v,t)}const b=overlay();if(a!==s0)sc.innerHTML=s0=a;if(b!==u0){if(!keepUp(ui,b))ui.innerHTML=b;u0=b}};
 const frame=n=>{if(!svg.isConnected){dead=true;d3?.close();d3=null;return}requestAnimationFrame(frame);const rd=Math.min(.4,(n-last)/1000||0),dt=Math.min(.05,rd);last=n;if(document.hidden)return;if(!calm)t+=dt;if(!done)secs+=dt;const s=step();
  if(s?.y==='hold'&&held){raw+=dt/2.1;if((raw*12|0)!==((raw-dt/2.1)*12|0))tone(180+raw*260,.07,'triangle',.06);v[i]=goal[i]=raw;if(raw>=1.38)release()}
  if(s?.y==='move'&&held){time+=rd;const ins=(prog-lp)*(s.len||0)/Math.max(rd,.001);spd+=(ins-spd)*Math.min(1,rd*7)}lp=prog;
  v.forEach((x,k)=>{if(x!==goal[k]){const d=goal[k]-x,m=dt*(j.steps[k].y==='place'?3:3.2);v[k]=Math.abs(d)<=m?goal[k]:x+Math.sign(d)*m}});paint()};
 if(want3)solid();j.steps.slice(0,i).forEach(line);ask();deal();say('');paint();requestAnimationFrame(frame);
 if(opt.debug)return {j,d3:()=>d3,state:()=>({i,armed,lock,done,raw,slip:[...slip]}),peek:(a,tt=.4)=>{v=[...a];goal=[...a];t=tt;paint()}}}
// ---------- work orders: read what the customer wants, choose the process, then make it. [process, brief, why, wrong choices]
const ORD=[['sandcast','20 large cast iron post boxes','Cast iron has a high melting point, which green sand can take. It suits one-offs and batches.','diecast spinning extrusion'],
['diecast','100,000 zinc toy cars','Zinc melts at a low temperature and the tool steel mould is reusable, so it suits mass production.','sandcast investment dropforge'],
['investment','A stainless steel part with an awkward, very detailed shape','The ceramic shell forms around wax, so it can copy details that would be hard to make any other way.','diecast spinning pressform'],
['dropforge','50,000 spanners that must be as tough as possible','The grain structure flows through the part, so it is tougher than casting or machining.','sandcast milling diecast'],
['pressform','200,000 car body panels from thin steel sheet','It makes 3D shapes in thin sheet. The dies are expensive, so it suits mass production.','dropforge turning sandcast'],
['spinning','A batch of round aluminium lampshades','A roller presses the spinning disc over a former, which gives a round, hollow shape.','milling sandcast dropforge'],
['deepdraw','A million aerosol cans with no seam','It makes a seamless tube that is deeper than it is wide.','spot sandcast turning'],
['mig','Thin steel frames, welded fast on a production line','The wire electrode is also the filler, so it is fast and easy on thin steel.','tig braze mortise'],
['tig','One very neat, precise weld on a titanium frame','The tungsten electrode does not melt and the filler is added separately, so there is more control.','mig spot braze'],
['spot','Overlapping car body sheets, joined in small dots','Two copper electrodes squeeze the sheets while a current melts one spot.','tig braze turning'],
['braze','Copper joined to steel without melting either of them','Only the brass filler melts, so it can join dissimilar metals.','mig tig spot'],
['solder','Wires fixed to a circuit board without much heat','Tin based solder melts at a low temperature, so the parts are not damaged.','mig braze rivet'],
['rivet','A fixing for a thin panel you can only reach from one side','The tail expands when the pin is pulled, so it only needs access from one side.','spot mortise braze'],
['turning','A round door knob cut from solid brass bar','The work spins against the tool, so the shape is round.','milling pressform extrusion'],
['milling','A square pocket cut into an aluminium block','The cutter spins and the work moves past it, which cuts slots, flat faces and pockets.','turning spinning pressform'],
['laser','30 plywood coasters, each engraved with a different name','It only needs a file, not a die, so every one can be different.','diecut milling turning'],
['steambend','A curved chair back from one solid strip of ash','Steam softens the lignin, so solid wood can bend.','laminate vacbag mortise'],
['laminate','A curved seat of glued veneers, pressed between two formers','The glue sets with the veneers held in the curve, which locks it in.','steambend vacbag mortise'],
['vacbag','Glued veneers curved over a one part mould, with no press','Air is pumped out of the bag, so atmospheric pressure does the pressing.','laminate steambend vacuum'],
['mortise','A joint for a chair leg that is very strong in shear','The tenon fits inside the mortise.','rivet laminate steambend'],
['vacuum','A batch of shallow seed trays from polymer sheet','The soft sheet is pushed over the mould by atmospheric pressure. It suits shallow shapes.','blow rotational extrusion'],
['injection','A million bottle tops with a screw thread','The melted polymer is forced into every detail of the mould, in seconds.','vacuum layup rotational'],
['blow','Half a million thin, hollow drinks bottles','Air pushes the parison out against the mould, so the inside is hollow.','injection rotational vacuum'],
['rotational','A batch of large, hollow water tanks with no seam','The mould turns on two axes, so the powder coats the inside evenly.','blow extrusion compression'],
['extrusion','Kilometres of the same window frame profile','Polymer is pushed through a die, which makes one continuous length.','injection compression blow'],
['linebend','30 acrylic menu holders with one straight fold','Only a strip of the sheet is heated, so it folds in a straight line. No mould is needed.','vacuum injection blow'],
['compression','A batch of thermoset plugs that cannot melt again','The charge sets for good while it is squeezed in a heated mould.','vacuum extrusion blow'],
['layup','One canoe hull in glass fibre and resin','Layers of matting and resin are built up in an open mould, which suits one-offs and batches.','rotational injection blow'],
['galvanise','Steel lampposts that need a zinc coat to last outdoors','Molten zinc at about 450°C bonds to the steel and stops it rusting.','anodise dipcoat electroplate'],
['electroplate','Cheap metal cutlery with a thin layer of silver','A current deposits a thin layer of the better metal onto a cheaper one.','galvanise anodise powdercoat'],
['anodise','Aluminium carabiners with a thicker oxide layer that takes dye','The aluminium is the anode, so oxygen builds up its natural oxide layer.','galvanise electroplate dipcoat'],
['powdercoat','Steel radiators with an even, baked on colour','Charged powder clings to the metal, then melts into one even coat.','anodise galvanise electroplate'],
['dipcoat','Tool handles with a thick coat that gives grip','The hot metal melts the powder around it, which builds a thick coat.','powdercoat anodise electroplate'],
['screen','50 T-shirts printed in two colours','One simple stencil per colour suits a short run.','litho diecut'],
['litho','100,000 copies of a glossy magazine','Set-up is dear, but it is spread over a high volume.','screen diecut'],
['diecut','50,000 cereal boxes, cut and creased in one stroke','The die has blades to cut and blunt rules to crease, so it does both at once.','litho screen']];
const orders=host=>{css();const J=id=>T.find(j=>j.id===id),O_=V().orders??={};let p=O_.p;
 if(!p||!p.ids?.every(id=>ORD.some(o=>o[0]===id))){const gs=mixUp([...new Set(T.map(j=>j.g))]).slice(0,3),done=O_.d||[];p=O_.p={ids:gs.map(g=>{const all=mixUp(ORD.filter(o=>J(o[0]).g===g));return (all.find(o=>!done.includes(o[0]))||all[0])[0]}),i:0,r:[]};keep()}
 const top=`<div class="mkh"><a class="btn" href="#make">All jobs</a><h2>Work orders</h2></div>`;
 if(p.i>=p.ids.length){const tot=p.r.reduce((a,x)=>a+(x[0]?x[0]>1?0:.25:.5)+x[1]/2,0)/p.ids.length,best=O_.b;O_.b=Math.max(best||0,tot);delete O_.p;keep();
  host.innerHTML=`<div class="mkhub">${top}<div class="mko" style="margin-top:14px"><p class="b">${pc(tot)} for this shift${best!=null&&tot>best?', your best yet':best!=null?`. Best ${pc(Math.max(best,tot))}`:''}</p></div><ul class="mkl">${p.ids.map((id,n)=>`<li><span>${esc(ORD.find(o=>o[0]===id)[1])}</span><span><strong>${esc(J(id).n)}</strong></span><span>${p.r[n][0]?p.r[n][0]+' wrong first':'Chosen first time'}, made to ${pc(p.r[n][1])}</span></li>`).join('')}</ul><button class="btn go">New shift</button></div>`;host.querySelector('.go').onclick=()=>orders(host);return}
 const id=p.ids[p.i],[,brief,why,x]=ORD.find(o=>o[0]===id);let miss=p.miss||0;
 const make=()=>{p.on=1;p.miss=miss;keep();job(host,id,{shift:q=>{p.r.push([miss,q]);O_.d=[...(O_.d||[]).filter(k=>k!==id),id].slice(-28);p.i++;p.on=0;p.miss=0;keep()},next:()=>orders(host)})};
 if(p.on)return make();
 const ch=mixUp([id,...x.split(' ')]);
 host.innerHTML=`<div class="mkhub">${top}<div class="mko" style="margin-top:14px" aria-live="polite"><p class="f" style="margin:0 0 4px">Order ${p.i+1} of ${p.ids.length}</p><p class="b">${esc(brief)}</p><p class="f a">Which process?</p><div class="bar"></div></div><div class="mkc ${ch.length===3?'n3':''}">${ch.map(k=>`<button data-k="${k}">${pic(J(k))}<b>${esc(full(J(k).n))}</b></button>`).join('')}</div></div>`;
 const box=host.querySelector('.mko'),a=box.querySelector('.a');
 host.querySelectorAll('.mkc button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(box.classList.contains('mkok')||b.classList.contains('x'))return;
  if(k!==id){miss++;p.miss=miss;keep();SFX.bad();b.classList.add('x');box.classList.add('mkbad');const o=ORD.find(q=>q[0]===k);a.textContent=`${J(k).n} would suit this better: ${o[1][0].toLowerCase()===o[1][0]?o[1]:o[1][0].toLowerCase()+o[1].slice(1)}.`;return}
  SFX.perfect();box.classList.remove('mkbad');box.classList.add('mkok');b.classList.add('y');host.querySelectorAll('.mkc button:not(.y)').forEach(q=>q.classList.add('x'));a.textContent=why;const g=document.createElement('button');g.className='btn go';g.textContent='Make it';g.onclick=make;box.querySelector('.bar').append(g);g.focus({preventScroll:true});box.scrollIntoView({block:'nearest'})})};
return {jobs:T,words:W,orders:ORD,marks,render:(host,h='')=>h==='make-orders'?orders(host):h.startsWith('make-')?job(host,h.slice(5)):hub(host),job,hub,use:(get,save)=>{V=get;keep=save}};
})();
