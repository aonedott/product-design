// The sea behind the dive game. Loaded before app.js, which owns the rules, the words and the score.
// 1 m of depth is PPM screen pixels. Scenery is painted once on small canvases, where one canvas pixel is Q screen pixels,
// then stretched, so a frame only copies pictures and draws a few fish, bubbles and the ruler.
const DIVE=(()=>{
const PPM=2,Q=4,CH=100,MAXD=7000,TAU=Math.PI*2,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],css=c=>`rgb(${c.map(v=>Math.round(v))})`;
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]};
const hsh=(x,y,s)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296};
const vn=(y,s)=>{const i=Math.floor(y),f=y-i,u=f*f*(3-2*f),a=hsh(i,1,s);return a+(hsh(i+1,1,s)-a)*u};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);

// ---------- the water, from the surface to the trench: [from, to, colour at the top, colour at the bottom, dotted blend]
const NIGHT=[5,11,22],BLUE=i=>[[10,28,51],[9,26,54],[9,30,48],[14,24,54],[17,22,48],[9,24,44]][i%6];
const BANDS=[[-99,15,[30,88,136],[30,88,136]],[15,40,[25,77,120],[25,77,120]],[40,190,[18,57,90],[25,79,123]],[190,330,[25,79,123],[22,68,108]],[330,470,[22,68,108],[11,40,70]]];
const DARK=[];for(let m=470,i=0;m<MAXD;i++){const b=BLUE(i),n=230+hsh(i,2,5)*120,u=130+hsh(i,3,5)*60,d=300+hsh(i,4,5)*110;BANDS.push([m,m+n,NIGHT,NIGHT],[m+n,m+n+u,NIGHT,b,1],[m+n+u,m+n+u+d,b,mix(b,NIGHT,.25)]);DARK.push([m+n+u*.4,m+n+u+d,i]);m+=n+u+d}
const water=m=>{let i=0;while(i<BANDS.length-1&&m>=BANDS[i][1])i++;return BANDS[i]};
const at=m=>{const b=water(m);return mix(b[2],b[3],clamp((m-b[0])/(b[1]-b[0]),0,1))};

// ---------- pictures, drawn small and made solid
const solid=(c,g,w,h)=>{const d=g.getImageData(0,0,w,h),p=d.data;for(let i=3;i<p.length;i+=4)p[i]=p[i]>110?255:0;g.putImageData(d,0,0);return c};
const flip=c=>{const [d,g]=canvas(c.width,c.height);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return d};
const sprite=(w,h,n,draw)=>{const F=[];for(let i=0;i<n;i++){const [c,g]=canvas(w,h);g.lineCap=g.lineJoin='round';draw(g,i/n);F.push(solid(c,g,w,h))}return {w,h,n,f:[F,F.map(flip)]}};
const el=(g,x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},poly=(g,...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()},line=(g,w,...p)=>{g.lineWidth=w;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()},dot=(g,c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
const bits=(s,P)=>{const R=s.trim().split('\n').map(x=>x.trim()),[c,g]=canvas(R[0].length,R.length);R.forEach((l,y)=>[...l].forEach((k,x)=>{if(P[k])dot(g,P[k],x,y)}));return c};
let SP=null;const sprites=()=>SP??=(()=>{const ink='#0c2036',far='#0f2742';const F=(g,c)=>{g.fillStyle=g.strokeStyle=c};return {
 whale:sprite(120,40,8,(g,t)=>{const s=Math.sin(t*TAU)*4;F(g,ink);g.beginPath();g.moveTo(14,20+s*.4);g.quadraticCurveTo(46,6,80,7);g.lineTo(113,8);g.quadraticCurveTo(120,11,118,22);g.lineTo(110,28);g.quadraticCurveTo(74,38,46,29);g.quadraticCurveTo(28,26,14,22+s*.4);g.fill();poly(g,18,21+s*.4,2,11+s,7,20+s,1,28+s);poly(g,78,30,68,38,86,31);dot(g,'#1c3a58',90,23,2,1)}),
 squid:sprite(60,20,6,(g,t)=>{const s=Math.sin(t*TAU);F(g,ink);poly(g,59,10,46,2,48,18);el(g,39,10,17,5);el(g,21,10,4,4);for(let i=0;i<6;i++)line(g,1.5,19,7.5+i,9,6+i*1.6+s,1,3+i*2.8-s*1.5);dot(g,'#24476a',21,9,2,2)}),
 angler:sprite(30,26,6,(g,t)=>{const s=Math.sin(t*TAU);F(g,ink);line(g,1,18,8,20,3,25,3+s);poly(g,7,15,1,9+s*2,3,15,1,22+s*2);el(g,16,16,10,8);poly(g,11,8,14,4,18,9);g.fillStyle='#040913';poly(g,27,12,18,16,25,22);for(let i=0;i<3;i++)dot(g,'#5d7d99',20+i*2,14,1,2);dot(g,'#9fd8e8',18,11);dot(g,'#c9fff2',24,2+Math.round(s),2,2)}),
 jelly:sprite(16,28,8,(g,t)=>{const s=1+Math.sin(t*TAU)*.14;F(g,'#16385a');for(let i=0;i<4;i++)line(g,1,...Array.from({length:8},(_,j)=>[4+i*2.7+Math.sin(j+i+t*TAU)*1.3,8+j*2.6]).flat());F(g,'#1b4468');g.beginPath();g.ellipse(8,9,7*s,7/s,0,Math.PI,TAU);g.fill();dot(g,'#2d6c93',5,4,2,1)}),
 eel:sprite(70,16,8,(g,t)=>{const P=[];for(let i=0;i<=18;i++)P.push(2+i*2.8,8+Math.sin(i*.55-t*TAU)*(4-i*.16));F(g,far);line(g,2.2,...P);poly(g,48,6,68,1,67,14,58,15,50,10);dot(g,'#4f7da0',65,3)}),
 // the little prawn that dives with you
 prawn:[bits(`
...............p.....p
..............p....pp.
.............p...pp...
....rrrrr...p..pp.....
..rrRrRrRrr.p.p.......
.rrRrRrRrRrrrr........
.rRr.....rrRrkrr......
rrr..o.o..orrrrrppp...
rr..o.o.o.o.o.o.......
pr.o.o.o.o.o..........
ppr...................
p.p...................`,{r:'#ff2f55',R:'#c4123b',p:'#ff8aa6',o:'#ff5d7a',k:'#ffffff'}),bits(`
................p..p..
..............pp..p...
.............p...p....
....rrrrr...p..pp.....
..rrRrRrRrr.p.p.......
.rrRrRrRrRrrrr........
.rRr.....rrRrkrr......
rrr...o.o.orrrrrpp....
.rr..o.o.o.o.o.o..pp..
.pr.o.o.o.o.o.........
..pr..................
.p.p..................`,{r:'#ff2f55',R:'#c4123b',p:'#ff8aa6',o:'#ff5d7a',k:'#ffffff'})]}})();
// one canvas pixel is 5 screen pixels
const BOAT=`
..........ppk..............
........ppppk..............
.......pppppk..............
.........pppk..............
...........pk..............
............k..............
............k..............
............k....kk........
.........kkkkkkkkkk........
..........kwwkwwkk.........
..........kwwkwwkk.........
kkk.......kkkkkkkk......kkk
.kkkkkkkkkkkkkkkkkkkkkkkkk.
..kkkkkkkkkkkkkkkkkkkkkkk..
...kkkkkkkkkkkkkkkkkkkkk...
....kkkkkkkkkkkkkkkkkkk....`;
const BP={k:'#12263b',p:'#ff6b93',w:'#4f8099'};
// who drifts past, and how deep: sprite, metres, side they start from, speed, size
const CAST=[['jelly',760,.72,1,3],['whale',620,.3,7,3],['jelly',1010,.18,-1,3],['angler',1290,.78,-5,3],['squid',1560,.2,8,3],['jelly',1700,.65,1,2],['whale',1980,.7,-6,3],['eel',2250,.3,6,3],['angler',2700,.25,4,3],['jelly',2960,.8,-1,3],['squid',3250,.75,-9,3],['eel',3500,.6,-5,3],['jelly',4060,.25,1,3],['angler',4420,.7,-4,3],['eel',4900,.2,5,3],['jelly',5350,.7,-1,2],['angler',5800,.3,4,3],['eel',6280,.75,-5,3],['jelly',6600,.3,1,3]];

return {PPM,GR:1,ocean(cvs){
 const S=sprites(),ctx=cvs.getContext('2d',{alpha:false}),R=Math.random;let W=0,H=0,cw=0,sky=null,skyH=0,clouds=[],boat=null,fish=[],specks=[],beams=null,last=0,shake=0,pc=null,fast=0,chunks=new Map();
 const O={bubbles:[],ruler:0,depth:0,w:0,you:0,mate:0},parts=[],ink=[],school=[];
 const buddy={x:0,y:0,vx:0,vy:0,f:0};

 // ---- scenery chunks, CH rows each. y0 is the first row below the surface
 const PLANTS=[[.055,470,34,30,'#08172a',1],[.19,470,13,12,'#123450',2],[.955,470,26,23,'#113350',3],[.86,470,9,9,'#123450',4]];
 const frond=(g,x,base,h,w,c,seed,y0)=>{if(base-h*1.1-y0>CH||base<y0)return;g.fillStyle=c;const b=Math.max(1,Math.round(w/13));
  for(let i=0;i<h;i+=1){const sx=Math.round(x+Math.sin(i/9+seed)*1.6);g.fillRect(sx-b,Math.round(base-i-y0),b*2,1)}
  for(let k=0,n=Math.round(h/6);k<n;k++){const y=base-3-k*6-(k%2),l=w*(1-k/n)**.7*Math.min(1,(k+1.6)/3)*.62*(.8+hsh(k,seed,3)*.4);for(const d of [-1,1]){const sx=x+Math.sin((base-y)/9+seed)*1.6;for(let j=0;j<l;j+=1){const u=j/l;g.fillRect(Math.round(sx+d*j),Math.round(y-(d>0?2:0)-Math.pow(u,1.7)*w*.3-y0),2,Math.max(1,Math.round(b*2.4*(1-u*.6))))}}}};
 const ribbon=(g,x,top,h,c,seed,y0)=>{g.fillStyle=c;for(let y=Math.max(top,y0);y<Math.min(top+h,y0+CH);y++){const q=(y-top)/h,w=Math.round(1+3.4*Math.sin(Math.min(1,q*2.2)*Math.PI/2)),sx=x+Math.sin(y/8+seed)*3.4+Math.sin(y/21+seed*2)*4;g.fillRect(Math.round(sx),y-y0,w,1);if(y%11<4)g.fillRect(Math.round(sx+(y%22<11?w:-2)),y-y0,2,1)}};
 const spire=(g,x,top,bot,w,c,seed,y0,down)=>{g.fillStyle=c;for(let y=Math.max(top,y0);y<Math.min(bot,y0+CH);y++){const q=down?1-(y-top)/(bot-top):(y-top)/(bot-top),h=w*(.22+.78*Math.pow(q,.75))+(vn(y/5,seed)-.5)*w*.22;const l=Math.round(x-h/2+(vn(y/9,seed+7)-.5)*3);g.fillRect(l,y-y0,Math.round(h),1)}};
 const wall=(g,side,top,bot,w,c,seed,y0)=>{g.fillStyle=c;for(let y=Math.max(top,y0);y<Math.min(bot,y0+CH);y++){const q=(y-top)/(bot-top),h=Math.round(w*Math.min(1,.35+q*1.5)*(1-Math.max(0,q-.8)*1.2)+(vn(y/6,seed)-.5)*7+(vn(y/2.2,seed+3)-.5)*3);if(h>0)g.fillRect(side?cw-h:0,y-y0,h,1)}};
 const wreck=(g,y0)=>{const base=Math.round(3800*PPM/Q),y=base-y0;if(y<-10||y>CH+46)return;const x=Math.round(cw*.06),L=Math.round(Math.min(92,cw*.3)),c='#0b1b2d';g.fillStyle=c;for(let i=0;i<L;i++){const lift=Math.round(i*.09),t=Math.round(13+i*.03);g.fillRect(x+i,y-t-lift,1,t+2-(i>L-6?(i-L+6)*2:0))}for(let i=0;i<26;i++)g.fillRect(x+12+i,y-22-Math.round(i*.09),1,8);for(const f of [18,30])g.fillRect(x+f,y-34,5,14);g.fillRect(x+Math.round(L*.72),y-44,1,27);for(let i=0;i<26;i++)g.fillRect(x+Math.round(L*.72)-i,y-43+i,1,1);g.fillStyle='#17324c';for(let i=0;i<L-8;i+=4)g.fillRect(x+3+i,y-9-Math.round(i*.09),1,1);g.fillStyle='#060e1a';g.fillRect(0,y,Math.round(cw*.44),3)};
 const chunk=i=>{let c=chunks.get(i);if(c){chunks.delete(i);chunks.set(i,c);return c}const [k,g]=canvas(cw,CH),y0=i*CH,[p,pg]=canvas(4,CH),im=pg.createImageData(4,CH),d=im.data;
  for(let y=0;y<CH;y++){const m=(y0+y)*Q/PPM,b=water(m),t=clamp((m-b[0])/(b[1]-b[0]),0,1);for(let x=0;x<4;x++){const th=BAY[(y&3)*4+x],c=b[4]?(th<t?b[3]:b[2]):mix(b[2],b[3],t),q=(y*4+x)*4;for(let n=0;n<3;n++)d[q+n]=c[n]+(b[4]?0:th-.5);d[q+3]=255}}
  pg.putImageData(im,0,0);g.fillStyle=g.createPattern(p,'repeat');g.fillRect(0,0,cw,CH);
  if(y0*Q/PPM<470){// shafts of light, in steps, spreading as they go down
   for(let y=0;y<CH;y++){const m=(y0+y)*Q/PPM;if(m<110||m>430)continue;const a=.062*Math.min(1,(m-110)/70)*Math.min(1,(430-m)/150),s=Math.floor(y/3)*3+y0,q=(s*Q/PPM-110)/320;g.fillStyle=`rgba(190,215,205,${a})`;for(const [x,dx,w] of [[.305,-.16,.05],[.4,-.07,.035],[.65,.07,.032],[.7,.15,.04]])g.fillRect(Math.round((x+dx*q-w*q*.6)*cw),y,Math.round((w*.55+w*q)*cw),1)}
   for(const [x,m,h,w,c,s] of PLANTS)frond(g,cw*x,m*PPM/Q,h*1.5,w*1.25,c,s,y0)}
  for(const [a,b,n] of DARK){const t=Math.round(a*PPM/Q),e=Math.round(b*PPM/Q);if(e<y0||t>y0+CH)continue;const h=e-t,c=BLUE(n),r=j=>hsh(n,j,31);
   spire(g,cw*(.16+r(1)*.08),t+h*(.12+r(2)*.2),e,cw*.09,css(mix(c,NIGHT,.45)),n*9+1,y0);spire(g,cw*(.8+r(3)*.07),t+h*(.05+r(4)*.25),e,cw*.1,css(mix(c,NIGHT,.45)),n*9+2,y0);
   if(n%2)spire(g,cw*(.2+r(5)*.1),t,t+h*.6,cw*.06,css(mix(c,NIGHT,.3)),n*9+3,y0,1),spire(g,cw*(.76+r(6)*.06),t,t+h*.5,cw*.045,css(mix(c,NIGHT,.3)),n*9+4,y0,1);
   for(let j=0;j<5;j++)ribbon(g,cw*(j<2?.02+r(j+10)*.12:.84+r(j+10)*.13),t+h*r(j+20)*.4-14,h*(.4+r(j+30)*.35),css(mix(c,NIGHT,j%2?.75:.5)),n*5+j,y0);
   wall(g,0,t+h*.2,e,cw*(.06+r(7)*.05),css(NIGHT.map(v=>v*.72)),n*9+5,y0);wall(g,1,t+h*.1,e,cw*(.07+r(8)*.06),css(NIGHT.map(v=>v*.72)),n*9+6,y0)}
  wreck(g,y0);
  {const f=MAXD*PPM/Q-y0;if(f<CH+20){for(let x=0;x<cw;x++){const h=Math.round(6+vn(x/14,3)*9+vn(x/4,5)*3+Math.pow(Math.abs(x/cw-.5)*2,4)*26);g.fillStyle='#0e2036';g.fillRect(x,f+10-h,1,CH+60);g.fillStyle='#1b3a58';g.fillRect(x,f+10-h,1,1)}}}
  chunks.set(i,k);if(chunks.size>9)chunks.delete(chunks.keys().next().value);return k};

 // ---- above the water
 const cloud=(w,h,s)=>{const [c,g]=canvas(w,h);for(const [col,o] of [['#d3e3f0',2],['#ffffff',0]]){g.fillStyle=col;for(let x=0;x<w;x+=2){const q=x/w,t=Math.max(0,Math.sin(q*Math.PI))**.6*(.12+.88*Math.max(vn(x/9,s),.8*Math.exp(-(((q-.35-hsh(1,s,2)*.3)/.13)**2))))*(h-3);if(t>1.2)g.fillRect(x+(o?1:0),Math.round(h-o-1-t+o*2),2,Math.round(t))}}return c};
 const paintSky=()=>{skyH=Math.max(500,H);const [c,g]=canvas(1,skyH),q=g.createLinearGradient(0,0,0,skyH);q.addColorStop(0,'#8fcde4');q.addColorStop(.45,'#c4e6f2');q.addColorStop(.8,'#eef8fc');q.addColorStop(1,'#fbfeff');g.fillStyle=q;g.fillRect(0,0,1,skyH);sky=c};
 let sun=null;const SUN=()=>sun??=(()=>{const [c,g]=canvas(300,300),q=g.createRadialGradient(150,150,50,150,150,150);q.addColorStop(0,'#ffe9a0cc');q.addColorStop(1,'#ffe9a000');g.fillStyle=q;g.fillRect(0,0,300,300);g.fillStyle='#ffdc82';for(let y=-7;y<7;y++){const w=Math.round(Math.sqrt(50-(y+.5)**2));g.fillRect(150-w*10,150+y*10,w*20,10)}return c})();
 const wave=(x,t)=>Math.sin(x/95+t/1500)*2.4+Math.sin(x/210-t/2300)*2.6+Math.sin(x/47+t/900)*.7;

 O.size=(w,h)=>{const nw=Math.max(1,Math.ceil(w/Q));if(w!==W){chunks.clear();beams=null}W=w;H=h;cw=nw;O.w=w;cvs.width=w;cvs.height=h;cvs.style.height=h+'px';paintSky();
  clouds=[[.2,-.04,50,11,1],[.64,-.04,28,7,2],[.02,.12,30,12,3],[.46,.15,34,12,4],[.95,.16,32,12,5],[.3,.3,18,6,6]].map(([x,y,a,b,s])=>({x:x*W,y,c:cloud(a,b,s+20)}));boat??=bits(BOAT,BP);
  fish=[];for(let i=0;i<8;i++)fish.push({x:i*W*.09+R()*40,m:88+hsh(i,1,9)*28+i*1.2,v:14,s:1});for(let i=0;i<7;i++)fish.push({x:R()*W,m:120+i*50+R()*20,v:(i%2?-1:1)*(9+R()*7),s:1.25});for(let i=0;i<60;i++)fish.push({x:R()*W,m:520+i*105+R()*60,v:(i%2?-1:1)*(6+R()*6),s:1.3});
  specks=Array.from({length:Math.round(W*H/9500)},()=>({x:R()*W,y:R()*H,p:.5+R()*.5,s:R()<.18?2:1,v:2+R()*5,a:.25+R()*.45}));buddy.x||=W*.72;buddy.y||=H*.7;pc=null};
 O.blow=(n,x,y)=>{for(let i=0;i<n;i++)O.bubbles.push({x:x+(R()-.5)*70,y:y+(R()-.5)*50,r:1.6+R()*3.4,v:40+R()*70,k:R()*9,l:4})};
 // a burst in the colour of the band
 O.kick=(c,x,y,n=0)=>{for(let i=0;i<16+n*9;i++){const a=R()*TAU,v=40+R()*(120+n*40);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,c,l:.5+R()*.7,s:R()<.4?5:3})}if(n>2&&!calm)shake=1};
 O.sparks=(c,x,y)=>{for(let i=0;i<9;i++)parts.push({x:x+(R()-.5)*30,y,vx:(R()-.5)*70,vy:-20-R()*60,c,l:.4+R()*.5,s:3})};
 // what trails behind a sinking answer: 1 a shoal, 2 ink
 O.trail=(k,x,y)=>{if(k===1&&!school.length)for(let i=0;i<6;i++)school.push({a:i/6*TAU,r:70+R()*46,k:.7+R()*.6});if(k===2&&(!ink.length||y-ink.at(-1).y>46||y<ink.at(-1).y))ink.push({x:x+(R()-.5)*44,y:y+(R()-.5)*16,r:12+R()*14,g:26+R()*22,l:1,c:0});O.tc=k};
 O.calm=()=>{school.length=0;O.tc=0};
 let blot=null;const BLOT=()=>blot??=(()=>{const [c,g]=canvas(64,64);for(const [x,y,r] of [[32,32,30],[24,26,18],[42,38,18]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#5c0a1ad0');q.addColorStop(.6,'#4a081670');q.addColorStop(1,'#4a081600');g.fillStyle=q;g.fillRect(0,0,64,64)}return c})();
 const halo={};const HALO=(c,r)=>halo[c+r]??=(()=>{const [k,g]=canvas(r*2,r*2),q=g.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,c+'4d');q.addColorStop(.5,c+'1a');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,r*2,r*2);return k})();
 const paintFish=(x,y,s,d,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,8.5*s,3.7*s,0,0,TAU);ctx.moveTo(x-d*7*s,y);ctx.lineTo(x-d*13.5*s,y-4*s);ctx.lineTo(x-d*13.5*s,y+4*s);ctx.fill()};

 O.paint=(t,cam)=>{const dt=clamp((t-last)/1000,0,.05);last=t;const g=ctx,dy=pc===null?0:cam-pc;pc=cam;fast+=(Math.abs(dy)-fast)*.2;g.setTransform(1,0,0,1,0,0);
  if(shake>0){shake=Math.max(0,shake-dt*2.6);g.translate((R()-.5)*9*shake,(R()-.5)*9*shake)}
  const c0=Math.round(cam);g.imageSmoothingEnabled=false;
  // water
  const CP=CH*Q;for(let i=Math.max(0,Math.floor(c0/CP));i*CP<c0+H;i++)g.drawImage(chunk(i),0,i*CP-c0,cw*Q,CP);
  if(!calm&&Math.abs(dy)>.4){const n=Math.floor((dy>0?c0+H:c0)/CP)+(dy>0?1:-1);if(n>=0&&!chunks.has(n))chunk(n)}
  // sky, clouds, boat and the smooth water line
  if(c0<8){const y=-c0;g.drawImage(sky,0,0,1,skyH,0,y-skyH,W,skyH+1);if(y>skyH){g.fillStyle='#8fcde4';g.fillRect(0,0,W,y-skyH)}
   const b=y;g.drawImage(SUN(),W*.84-150,b-H*.62-150);for(const c of clouds){const x=((c.x+t*.004*(1+c.y))%(W+500))-250;g.drawImage(c.c,Math.round(x),Math.round(b-H*.6+c.y*H),c.c.width*10,c.c.height*10)}
   g.imageSmoothingEnabled=false;if(O.showBoat!==0){const bx=Math.round(W*.25),bob=wave(bx+66,t);g.save();g.translate(bx+66,b+bob+4);g.rotate(Math.sin(t/1700)*.012);g.drawImage(boat,-67,-80,135,80);g.restore()}
   g.fillStyle='#fbfeff';g.fillRect(0,b-1,W,8);g.beginPath();g.moveTo(0,b+16);for(let x=0;x<=W+12;x+=12)g.lineTo(x,b+wave(x,t));g.lineTo(W+12,b+16);g.closePath();g.fillStyle=css(BANDS[0][2]);g.fill();
   g.beginPath();for(let x=0;x<=W+12;x+=12)g.lineTo(x,b+wave(x,t));g.strokeStyle='#bfe6ee';g.lineWidth=1.5;g.stroke()}
  const seen=(y,p)=>y>-p&&y<H+p;
  // drifting life
  for(const [k,m,x,v,z] of CAST){const y=m*PPM-c0+Math.sin(t/2600+m)*12,s=S[k];if(!seen(y,140))continue;const w=s.w*z,X=((x*W+t*.001*v*2.2)%(W+w*2)+W+w*2)%(W+w*2)-w,f=s.f[v>0?0:1][Math.floor(t/170)%s.n];if(k==='angler')g.drawImage(HALO('#b9ffe9',40),X+(v>0?25:5)*z-40,y+3*z-40);g.drawImage(f,Math.round(X),Math.round(y),w,s.h*z)}
  {const y=800*PPM-c0;if(seen(y,90))for(let i=0;i<34;i++){const a=Math.sin(t/900+i*1.3)*.5+.5;g.fillStyle=`rgba(94,190,190,${.15+a*.55})`;g.beginPath();g.arc(W*.08+i*W*.026+((t*.004)%60),y+Math.sin(i*.55+t/2400)*26,2.3,0,TAU);g.fill()}}
  for(const f of fish){f.x+=f.v*dt;if(f.x>W+60)f.x=-60;if(f.x<-60)f.x=W+60;const y=f.m*PPM-c0+Math.sin(t/900+f.x/90)*3;if(seen(y,20))paintFish(f.x,y,f.s,Math.sign(f.v),f.m<470?'#06101c':'#030810')}
  // specks hang in the water and lag behind the camera
  for(const s of specks){s.y-=dy*s.p*.8+s.v*dt;s.x+=Math.sin(t/3000+s.y/70)*.08;if(s.y<-3)s.y+=H+6;else if(s.y>H+3)s.y-=H+6;if(s.y+c0>6){g.globalAlpha=s.a;g.fillStyle='#cfe6f5';g.fillRect(s.x|0,s.y|0,s.s,s.s+Math.min(16,fast*.3)|0||1)}}g.globalAlpha=1;
  // ink, glow and the shoal round the sinking answer
  g.imageSmoothingEnabled=true;for(let i=ink.length;i--;){const p=ink[i];p.r+=p.g*dt;p.l-=dt*.36;if(p.l<=0){ink.splice(i,1);continue}g.globalAlpha=Math.min(1,p.l*1.5);g.drawImage(BLOT(),p.x-p.r,p.y-c0-p.r,p.r*2,p.r*2)}g.globalAlpha=1;
  if(O.glow){const [x,y]=O.glow;g.drawImage(HALO('#2aa7b8',78),x-78,y-c0-118)}
  if(school.length&&O.glow)for(const f of school){f.a+=dt*2.3*f.k;const x=O.glow[0]+Math.cos(f.a)*f.r*1.15,y=O.glow[1]-c0+Math.sin(f.a)*f.r*.42;paintFish(x,y,.95,Math.sin(f.a)>0?-1:1,'#36c7ec')}
  for(let i=parts.length;i--;){const p=parts[i];p.l-=dt;if(p.l<=0){parts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.985;p.vy*=.985;g.globalAlpha=Math.min(1,p.l*2.4);g.fillStyle=p.c;g.fillRect(p.x|0,p.y-c0|0,p.s,p.s)}g.globalAlpha=1;
  if(!calm&&R()<dt*.9&&c0+H>200)O.bubbles.push({x:R()*W,y:c0+H*(.4+R()*.6),r:1.6+R()*3,v:22+R()*26,k:R()*9,l:7});
  g.strokeStyle='#bfe3f2';g.lineWidth=1.3;for(let i=O.bubbles.length;i--;){const b=O.bubbles[i];b.y-=b.v*dt;b.l-=dt;if(b.l<=0||b.y<6){O.bubbles.splice(i,1);continue}const y=b.y-c0;if(!seen(y,9))continue;g.globalAlpha=Math.min(.8,b.l);g.beginPath();g.arc(b.x+Math.sin(t/420+b.k)*3,y,b.r,0,TAU);g.stroke()}g.globalAlpha=1;
  // the ruler
  if(O.ruler){const x=W-14;g.fillStyle='#8fb0cc88';g.fillRect(x,Math.max(0,-c0),2,H);g.font='14px VT323,monospace';g.textAlign='right';g.textBaseline='middle';for(let m=Math.max(0,Math.ceil(c0/PPM/10)*10);m*PPM-c0<H&&m<=MAXD;m+=10){const y=m*PPM-c0,l=m%100?m%50?5:9:16;g.fillRect(x-l,y,l,2);if(m%100===0&&(!O.you||Math.abs(m-O.you)>12)){g.fillStyle='#9fbdd6';g.fillText(m?'-'+m.toLocaleString('en-GB')+'m':'0m',x-20,y);g.fillStyle='#8fb0cc88'}}
   if(O.you>0){const y=O.you*PPM-c0;if(seen(y,20)){g.fillStyle='#ff5d8f';g.fillRect(x-20,y-1,22,2);g.beginPath();g.moveTo(W,y-6);g.lineTo(W-9,y);g.lineTo(W,y+6);g.fill();g.fillText('YOU',x-24,y)}}}
  // your prawn swims towards O.go, a place on the screen, never quite still
  if(O.mate){const [a,b]=O.go||[.72,.7],tx=a*W+Math.sin(t/2100)*26,ty=b*H+Math.sin(t/1300)*12,k=O.quick?7:1.7;buddy.vx+=((tx-buddy.x)*k-buddy.vx*2.4)*dt;buddy.vy+=((ty-buddy.y)*k-buddy.vy*2.4)*dt;buddy.x+=buddy.vx*dt;buddy.y+=buddy.vy*dt;if(Math.abs(buddy.vx)>12)buddy.f=buddy.vx<0?1:0;
   const m=S.prawn[Math.floor(t/(O.quick?90:220))%2];S.back??=S.prawn.map(flip);g.drawImage(HALO('#ff2f55',52),buddy.x-52,buddy.y-52);g.imageSmoothingEnabled=false;g.save();g.translate(buddy.x|0,buddy.y|0);g.rotate(Math.sin(t/650)*.09+clamp(buddy.vy/900,-.3,.3)*(buddy.f?-1:1));g.drawImage(buddy.f?S.back[S.prawn.indexOf(m)]:m,-28,-15,55,30);g.restore();if(!calm&&R()<dt*.8)O.blow(1,buddy.x+(buddy.f?-20:20),buddy.y+c0-20)}};
 return O}};
})();
