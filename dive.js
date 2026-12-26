// The sea behind the dive game. Loaded before app.js, which owns the rules, the words and the score.
// Everything is painted on a small canvas (one canvas pixel is GR screen pixels) and scaled up, so it stays cheap.
// Scenery is cut into chunks that are painted once, just before they are needed, and then reused.
// Heights: 1 m of depth is PPM screen pixels. Tower heights and the ship's length are to that same scale.
const DIVE=(()=>{
const PPM=2,GR=3,MAXD=7000,K=PPM/GR,CH=192,TAU=Math.PI*2;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],css=c=>`rgb(${c.map(v=>Math.round(clamp(v,0,255)))})`;
const lerp=(P,m)=>{let i=1;while(i<P.length-1&&m>P[i][0])i++;const [a,x]=P[i-1],[b,y]=P[i],t=clamp((m-a)/(b-a),0,1);return Array.isArray(x)?mix(x,y,t):x+(y-x)*t};
const WATER=[[0,[52,150,190]],[60,[34,118,170]],[200,[22,84,138]],[450,[15,60,106]],[1000,[10,38,76]],[2000,[9,29,62]],[3500,[9,24,52]],[5000,[10,20,46]],[7000,[8,15,36]]],at=m=>lerp(WATER,Math.max(0,m));
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d',{willReadFrequently:false})]};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const hsh=(x,y,s)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296};
const vn=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),a=hsh(i,j,s),b=hsh(i+1,j,s),c=hsh(i,j+1,s),d=hsh(i+1,j+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);

// ---------- sprites: drawn as shapes, then every pixel is made solid, lit from above and tinted by the water
const solid=(c,g,w,h,lit=1,tint,ta=0)=>{const d=g.getImageData(0,0,w,h),p=d.data,a=i=>p[i*4+3]>110;const on=new Uint8Array(w*h);for(let i=0;i<w*h;i++)on[i]=a(i)?1:0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,q=i*4;if(!on[i]){p[q+3]=0;continue}p[q+3]=255;let k=1;if(lit){if(!y||!on[i-w])k=1.28;else if(y===h-1||!on[i+w])k=.62;else if(y<h-2&&!on[i+2*w])k=.82}for(let n=0;n<3;n++){let v=p[q+n]*k;if(tint)v+=(tint[n]-v)*ta;p[q+n]=v}}
 g.putImageData(d,0,0);return c};
const flip=c=>{const [d,g]=canvas(c.width,c.height);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return d};
// frames[direction][frame]; shapes face right
const sprite=(w,h,n,draw,m,ta,lit=1)=>{const F=[];for(let i=0;i<n;i++){const [c,g]=canvas(w,h);g.lineCap=g.lineJoin='round';draw(g,i/n);F.push(solid(c,g,w,h,lit,at(m),ta))}return {w,h,n,f:[F,F.map(flip)]}};
const el=(g,x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},poly=(g,...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()},dot=(g,c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
const line=(g,c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const fish=(w,h,body,belly,fin,o={})=>(g,t)=>{const s=Math.sin(t*TAU)*h*.16,cy=h/2,L=w*.72;g.fillStyle=fin;poly(g,w*.3,cy,1,cy-h*(o.tail||.4)+s,w*.1,cy+s*.6,1,cy+h*(o.tail||.4)+s);if(o.dorsal)poly(g,w*.45,cy-h*.2,w*o.dorsal,1,w*.72,cy-h*.2);if(o.pec)poly(g,w*.62,cy+h*.1,w*.42,cy+h*.48,w*.5,cy+h*.1);
 g.fillStyle=body;el(g,w-L/2-1,cy,L/2,h*(o.fat||.3));g.save();g.beginPath();g.rect(0,cy+h*.06,w,h);g.clip();g.fillStyle=belly;el(g,w-L/2-1,cy,L/2,h*(o.fat||.3));g.restore();o.more?.(g,w,h,cy);dot(g,'#071018',Math.round(w*.84),Math.round(cy-h*.08));};
let SP=null;const glowCache={};
const glow=(r,c,p=2)=>{const k=r+c+p;if(glowCache[k])return glowCache[k];const [d,g]=canvas(r*2,r*2),im=g.createImageData(r*2,r*2),q=im.data,[R,G,B]=c.match(/\w\w/g).map(v=>parseInt(v,16));for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){const l=1-Math.hypot(x-r+.5,y-r+.5)/r,i=(y*r*2+x)*4;if(l<=0)continue;const v=clamp(Math.floor(l**p*14+BAY[(y&3)*4+(x&3)]+.5)/14,0,1);q[i]=R;q[i+1]=G;q[i+2]=B;q[i+3]=v*255}g.putImageData(im,0,0);return glowCache[k]=d};
const sprites=()=>{if(SP)return SP;const jelly=(c,d,arms)=>(g,t)=>{const s=1+Math.sin(t*TAU)*.13,w=22;for(let i=0;i<arms;i++){const x=5+i*(12/(arms-1));line(g,d,1,...Array.from({length:9},(_,j)=>[x+Math.sin(j*.9+i+t*TAU)*1.6,10+j*2.6]).flat())}g.fillStyle=c;g.beginPath();g.ellipse(w/2,11,9.5*s,9/s,0,Math.PI,TAU);g.fill();el(g,w/2,11,9.5*s,2.4);g.fillStyle=d;el(g,w/2,7,3.5,2.5);dot(g,'#ffffff',6,5,2,1)};
return SP={
 sardine:sprite(12,6,4,fish(12,6,'#5f8fb0','#e8f4fa','#6f9ab6',{fat:.27}),60,.12),
 mackerel:sprite(20,9,4,fish(20,9,'#2f7a86','#dcecee','#3b7f8a',{fat:.27,dorsal:.52,more:(g,w,h,c)=>{for(let i=0;i<5;i++)dot(g,'#123c49',8+i*2,Math.round(c-2),1,2)}}),120,.15),
 tuna:sprite(44,22,4,fish(44,22,'#27507e','#d4e2ea','#e0b63a',{fat:.27,dorsal:.55,pec:1,more:(g,w,h,c)=>{for(let i=0;i<4;i++){dot(g,'#e0b63a',8+i*3,Math.round(c-3-i*.6),1,2);dot(g,'#e0b63a',8+i*3,Math.round(c+2+i*.6),1,2)}}}),200,.22),
 shark:sprite(66,26,4,(g,t)=>{const s=Math.sin(t*TAU)*2.5;g.fillStyle='#46657f';poly(g,14,13,2,2+s,8,13+s,3,20+s);poly(g,30,9,31,1,41,9);poly(g,40,16,28,24,46,16);g.beginPath();g.moveTo(10,13);g.quadraticCurveTo(34,2,64,12);g.quadraticCurveTo(40,22,10,14);g.fill();g.fillStyle='#cfdde6';g.beginPath();g.moveTo(16,14);g.quadraticCurveTo(40,15,61,13);g.quadraticCurveTo(40,22,16,14);g.fill();for(let i=0;i<4;i++)dot(g,'#23394c',46+i*2,11,1,4);dot(g,'#04111f',57,11)},260,.25),
 turtle:sprite(30,22,6,(g,t)=>{const s=Math.sin(t*TAU);g.fillStyle='#7fae6b';el(g,26,10,3.6,2.8);poly(g,19,11,14+s*3,20,22,13);poly(g,18,9,12+s*3,2,21,8);poly(g,7,12,1,16-s,9,14);g.fillStyle='#8a6a34';el(g,14,11,8.5,5.5);g.fillStyle='#5c4420';for(const [x,y] of [[10,9],[14,8],[18,9],[12,12],[16,12]])g.fillRect(x,y,2,2);dot(g,'#04111f',27,9)},70,.12),
 mola:sprite(34,44,6,(g,t)=>{const s=Math.sin(t*TAU)*2;g.fillStyle='#7d95a5';poly(g,10,14,13+s,1,18,13);poly(g,10,30,13-s,43,18,31);el(g,17,22,14,10.5);g.fillStyle='#a9bdc8';el(g,20,25,10,6);poly(g,3,14,1,22,3,30,7,22);dot(g,'#04111f',26,19,2,2)},260,.2),
 moon:sprite(22,34,8,jelly('#cfe3ff','#a4b8f0',6),140,.12,0),
 atolla:sprite(22,34,8,jelly('#c22f4d','#ff6f91',7),2000,.05,0),
 comb:sprite(14,20,6,(g,t)=>{g.fillStyle='#8fb6d8';el(g,7,9,5,8);const C=['#ff6f91','#ffd23f','#6ff7a1','#4de1ff','#b79bff'];for(let r=0;r<3;r++)for(let i=0;i<7;i++)dot(g,C[(i+Math.floor(t*6))%5],4+r*3,3+i*2)},700,.05,0),
 lantern:sprite(14,8,4,fish(14,8,'#34506e','#5d7f9c','#2c4460',{fat:.3,more:(g,w,h,c)=>{for(let i=0;i<4;i++)dot(g,'#8ff6ff',5+i*2,Math.round(c+1))}}),700,.12),
 hatchet:sprite(16,16,4,(g,t)=>{const s=Math.sin(t*TAU);g.fillStyle='#8fa9bb';poly(g,1,5+s,1,11+s,6,8);poly(g,4,7,9,2,15,6,12,14,8,13);for(let i=0;i<3;i++)dot(g,'#7ff0ff',8+i*2,12);dot(g,'#e8ffff',12,5,2,2);dot(g,'#04111f',13,5)},700,.15),
 squid:sprite(46,18,6,(g,t)=>{const s=Math.sin(t*TAU);g.fillStyle='#c65a4a';poly(g,45,9,35,2,36,16);el(g,30,9,13,4.6);el(g,16,9,4,3.6);for(let i=0;i<5;i++)line(g,'#b04c42',1.4,14,7+i,7,6+i*1.6+s,1,4+i*2.6-s*1.5);dot(g,'#fff3c8',16,8,2,2);dot(g,'#04111f',17,8)},700,.22),
 sperm:sprite(130,44,8,(g,t)=>{const s=Math.sin(t*TAU)*4;g.fillStyle='#4d6276';g.beginPath();g.moveTo(16,22+s*.4);g.quadraticCurveTo(50,8,84,8);g.lineTo(122,9);g.quadraticCurveTo(129,12,128,24);g.lineTo(120,31);g.quadraticCurveTo(80,42,50,32);g.quadraticCurveTo(30,28,16,24+s*.4);g.fill();poly(g,20,23+s*.4,2,12+s,8,22+s,1,30+s);poly(g,46,14,52,8,60,12);poly(g,84,32,76,42,92,34);line(g,'#22303f',1,122,31,96,30);g.fillStyle='#6d8396';for(let i=0;i<16;i++)g.fillRect(24+hsh(i,1,4)*60,17+hsh(i,2,4)*12,5,1);dot(g,'#04111f',92,26,2,1)},1200,.3),
 angler:sprite(38,32,6,(g,t)=>{const s=Math.sin(t*TAU);line(g,'#5b4a6e',1,22,11,25,4,31,3+s);g.fillStyle='#5b4a6e';poly(g,9,19,1,11+s*2,4,19,1,27+s*2);poly(g,14,9,18,5,22,10);el(g,20,19,12.5,10);g.fillStyle='#120b1c';poly(g,33,14,22,19,31,27);for(let i=0;i<4;i++){dot(g,'#f3efe0',24+i*2,17-Math.floor(i/2),1,3);dot(g,'#f3efe0',24+i*2,22+Math.floor(i/2),1,2)}g.fillStyle='#46385a';poly(g,13,20,8,25+s,16,24);dot(g,'#fff',22,12,2,2);dot(g,'#04111f',23,12);dot(g,'#e9ffd0',30,2+Math.round(s),3,3)},2000,.1),
 gulper:sprite(84,20,8,(g,t)=>{const P=[];for(let i=0;i<=20;i++)P.push(2+i*2.9,10+Math.sin(i*.55-t*TAU)*(4-i*.15));line(g,'#54395c',2.4,...P);g.fillStyle='#54395c';poly(g,56,8,82,1,80,17,70,19,58,13);g.fillStyle='#1a0e20';poly(g,66,9,82,3,79,15,70,16);dot(g,'#fff',78,2);dot(g,'#ff6f91',1,Math.round(P[1])-1,2,2)},2000,.1),
 dumbo:sprite(26,28,8,(g,t)=>{const s=Math.sin(t*TAU);g.fillStyle='#e39aa8';poly(g,6,9,0,5-s*3,3,12);poly(g,20,9,26,5-s*3,23,12);el(g,13,11,8,8);poly(g,5,14,21,14,24,24+s,18,21,13,26+s,8,21,2,24+s);dot(g,'#2a0d18',9,11,2,2);dot(g,'#2a0d18',16,11,2,2);dot(g,'#ffd6dd',10,5,4,1)},4000,.12),
 rattail:sprite(40,14,6,(g,t)=>{const s=Math.sin(t*TAU)*2;g.fillStyle='#8b8f9e';g.beginPath();g.moveTo(1,8+s);g.quadraticCurveTo(20,3,32,2);g.quadraticCurveTo(41,5,38,9);g.quadraticCurveTo(26,14,1,9+s);g.fill();poly(g,26,3,24,0,29,2);dot(g,'#e8f6ff',34,4,2,2);dot(g,'#04111f',35,5)},4500,.18),
 snail:sprite(34,14,6,(g,t)=>{const s=Math.sin(t*TAU)*2;g.fillStyle='#eeb9c4';g.beginPath();g.moveTo(1,7+s);g.quadraticCurveTo(14,2,26,2);g.quadraticCurveTo(35,4,33,9);g.quadraticCurveTo(24,14,1,8+s);g.fill();g.fillStyle='#f7dbe0';el(g,26,8,6,3.5);dot(g,'#20101a',30,5)},6500,.06),
 amph:sprite(9,7,4,(g,t)=>{g.fillStyle='#ffc9a3';g.beginPath();g.ellipse(4.5,5,4.2,4,0,Math.PI,TAU);g.fill();dot(g,'#e08f6a',3,2,1,3);dot(g,'#e08f6a',5,2,1,3);for(let i=0;i<3;i++)dot(g,'#ffc9a3',1+i*2+Math.round(t),5);dot(g,'#20101a',7,3)},6600,.1)}};
// who lives where: sprite, shallowest, deepest, how many, speed, [shoal size, spread], glow
const LIFE=[['sardine',14,170,5,9,[22,34]],['mackerel',60,260,4,12,[9,34]],['turtle',18,140,2,4],['moon',30,320,8,.6],['tuna',60,420,4,17,[3,46]],['mola',110,520,2,2.5],['shark',120,700,3,8],['comb',250,1200,8,.8,0,['4de1ff',12]],['lantern',230,1150,7,7,[13,34],['4de1ff',6]],['hatchet',260,1300,8,3.5,[4,24],['4de1ff',8]],['squid',330,1500,5,11],['sperm',520,1950,3,6],
 ['atolla',900,4300,16,.5,0,['ff5277',22]],['angler',1050,3900,9,2.6,0,['e9ffb0',26,14,-12]],['gulper',1000,3300,6,3.4,0,['ff6f91',9,-38,0]],['dumbo',2900,5200,8,1.6],['rattail',2000,5900,12,3],['snail',6020,6940,9,2.4],['amph',5600,6960,7,3,[11,30]]];

// ---------- the shape of the trench: how far each wall reaches in, by depth, in shares of e
const LW=[[0,0],[26,0],[34,.62],[96,.58],[150,.16],[322,.2],[331,1.02],[372,.95],[520,.42],[800,.55],[1080,.8],[1500,.32],[2076,.42],[2090,1.02],[2260,.74],[2900,.36],[3400,.5],[3640,.3],[3796,.24],[3801,1.62],[3930,1.16],[4300,.6],[4900,.92],[5500,.55],[6300,1.05],[6960,1.3],[7600,1.4]];
const RW=[[0,0],[60,0],[72,.4],[120,.38],[190,.08],[436,.14],[444,1.0],[500,.9],[640,.5],[822,.62],[829,1.02],[960,.86],[1300,.34],[1800,.6],[2470,.36],[2486,.98],[2680,.66],[3200,.4],[3700,.72],[4180,.5],[4196,1.02],[4500,.66],[5300,.9],[5900,.5],[6500,1.0],[6960,1.2],[7600,1.4]];
const VENTS=[[0,2090,.55],[0,2090,.8],[1,2486,.5],[1,2486,.78]];

return {PPM,GR,ocean(cvs){
 const S=sprites(),ctx=cvs.getContext('2d',{alpha:false}),R=Math.random;let W=0,H=0,e=0,last=0,shake=0,vel=0,pc=null,bobA=0,bobV=0,zone=0,rays=[],sky=null,layers=[],life=[],water;
 const O={bubbles:[],ruler:0,line:0,depth:0,w:0},parts=[],rings=[];
 const edge=(side,m)=>{const y=m*K;return e*lerp(side?RW:LW,m)};
 // ---- chunk painters. y0 is the first row, in canvas pixels below the surface
 const paintWater=(g,w,y0)=>{const T=canvas(64,CH),im=T[1].createImageData(64,CH),p=im.data;for(let y=0;y<CH;y++){const c=at((y0+y)/K);for(let x=0;x<64;x++){const q=(y*64+x)*4,b=BAY[(y&3)*4+(x&3)]*5;for(let n=0;n<3;n++)p[q+n]=Math.round((c[n]+b)/5)*5;p[q+3]=255}}T[1].putImageData(im,0,0);for(let x=0;x<w;x+=64)g.drawImage(T[0],x,0)};
 const rock=(g,w,y0,opt)=>{const [t,tg]=canvas(w,CH),im=tg.createImageData(w,CH),p=im.data,{k,sd,amp,lo,hi,rim}=opt;for(let y=0;y<CH;y++){const Yy=y0+y,m=Yy/K/k,base=at(m),L=opt.f(0,m),Rr=opt.f(1,m);if(m<0)continue;
   for(let s=0;s<2;s++){const f=s?Rr:L;if(f<1)continue;const n=f+(vn(Yy/11,s*9,sd)-.5)*amp*Math.min(1,f/20)+(hsh(0,Yy>>1,sd+s)-.5)*2.2;for(let i=0;i<n;i++){const x=s?w-1-i:i,d=n-i,q=(y*w+x)*4;let v=vn(x/13,Yy/6,sd+3)*.65+vn(x/4,Yy/3,sd+5)*.35;v=lo+(hi-lo)*Math.floor(v*4+BAY[(y&3)*4+(x&3)]*.8+.4)/4;if(d<1.6)v=rim;else if(d<4)v=(v+rim)/2;const deep=Math.min(1,d/50);v*=(1-deep*.35)*(opt.warm?1+Math.min(.75,m/3400):1);p[q]=base[0]*v+opt.warm*v*5;p[q+1]=base[1]*v+opt.warm*v*2;p[q+2]=base[2]*v;p[q+3]=255;if(opt.warm&&m>700&&d>5&&hsh(x,Yy,77)>.9984){const z=hsh(x,Yy,78);p[q]=z>.7?255:90;p[q+1]=z>.7?150:225;p[q+2]=z>.7?190:240}}}
  }tg.putImageData(im,0,0);g.drawImage(t,0,0)};
 // tops of ledges catch the light
 const caps=(g,y0)=>{const list=[[0,33,.62],[0,331,1.02],[0,2090,1.02],[0,3801,1.62],[1,72,.4],[1,444,1],[1,829,1.02],[1,2486,.98],[1,4196,1.02]];for(const [s,m,f] of list){const y=Math.round(m*K)-y0;if(y<-6||y>CH+6)continue;const n=e*f-3;g.fillStyle=css(at(m).map(v=>v*1.45+8));for(let x=0;x<n;x+=2)g.fillRect(s?W-x-2:x,y-1-Math.round(hsh(x,m,3)*2),2,2)}};
 // to scale against the ruler: tops at the surface, bases at their own height below it
 const towers=(g,y0)=>{const tone=(m,k)=>css(mix(at(m),[8,26,48],k));const c=(m)=>tone(m,.42),c2=m=>tone(m,.68),lite=m=>css(mix(at(m),[170,220,240],.2));
  const rows=(top,bot,f)=>{for(let y=Math.max(top,y0);y<Math.min(bot,y0+CH);y++)f(y,(y-top)/(bot-top),y/K)};
  {const x=e*.52,b=Math.round(330*K);// Eiffel Tower, 125 m wide at the base
   rows(3,b,(y,q,m)=>{const h=(1.2+40*Math.pow(q,3.1)+3*q)*Math.min(1,e/70),Y=y-y0;const leg=q>.62?Math.max(3,h*.42):h;g.fillStyle=c(m);if(q>.62&&!(q>.8&&q<.825)&&!(q>.62&&q<.64)){const arch=q>.86?Math.max(0,h-leg-Math.sqrt(Math.max(0,1-((q-.99)/.13)**2))*0):0;g.fillRect(x-h,Y,leg,1);g.fillRect(x+h-leg,Y,leg,1);g.fillStyle=c2(m);const z=(y%8)/8;g.fillRect(x-h+z*leg,Y,1.5,1);g.fillRect(x-h+(1-z)*leg,Y,1.5,1);g.fillRect(x+h-z*leg,Y,1.5,1);g.fillRect(x+h-(1-z)*leg,Y,1.5,1)}else{g.fillRect(x-h,Y,h*2,1);g.fillStyle=c2(m);const z=(y%6)/6;if(h>2.5){g.fillRect(x-h+z*h*2,Y,1,1);g.fillRect(x+h-z*h*2,Y,1,1)}if(q>.62&&q<.64||q>.8)g.fillRect(x-h-2,Y,h*2+4,1)}g.fillStyle=lite(m);g.fillRect(Math.round(x-h),Y,1,1)})}
  {const x=W-e*.5,b=Math.round(443*K);const z=Math.min(1,e/80);// Empire State Building
   rows(2,b,(y,q,m)=>{const M=m,h=(M<62?.8:M<72?4:M<92?7:M<330?17:M<368?23:M<420?29:38)*z,Y=y-y0;g.fillStyle=c(m);g.fillRect(x-h,Y,h*2,1);if(h>6){g.fillStyle=c2(m);for(let i=-h+2;i<h-1;i+=4)if(y%3)g.fillRect(x+i,Y,1.4,1)}g.fillStyle=lite(m);g.fillRect(Math.round(x-h),Y,1,1)})}
  {const x=W-e*1.18,b=Math.round(828*K),z=Math.min(1,e/80);// Burj Khalifa, stepping in as it rises
   rows(1,b,(y,q,m)=>{const st=Math.floor(Math.pow(q,1.25)*17)/17,h1=(q<.24?.6+q*4:2+st*22)*z,h2=(q<.3?h1:2+Math.floor(Math.pow(q,1.25)*17+.5)/17*24)*z,Y=y-y0;g.fillStyle=tone(m,.3);g.fillRect(x-h1,Y,h1+h2,1);if(q>.24){g.fillStyle=tone(m,.5);for(let i=-h1+2;i<h2-1;i+=3)g.fillRect(x+i,Y,1,1);if(y%26<2){g.fillStyle=tone(m,.7);g.fillRect(x-h1,Y,h1+h2,1)}}g.fillStyle=lite(m);g.fillRect(Math.round(x-h1),Y,1,1)})}};
 const plant=(g,x,y,h,c,c2,seed)=>{for(let i=0;i<h;i++){const sx=x+Math.round(Math.sin(i/7+seed)*2);g.fillStyle=i%2?c:c2;g.fillRect(sx,y-i,2,1);if(i%5===0&&i>3){const d=i%10?1:-1;g.fillStyle=c;for(let k=0;k<5;k++)g.fillRect(sx+(d>0?2+k:-1-k),y-i-Math.round(k*.7),1,2)}}};
 const coral=(g,x,y,h,c,seed)=>{const r=rng(seed+11);const br=(x,y,a,l,w)=>{if(l<2)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;line(g,c,w,x,y,x2,y2);br(x2,y2,a-.35-r()*.3,l*.68,w*.75);br(x2,y2,a+.35+r()*.3,l*.68,w*.75)};br(x,y,-Math.PI/2,h*.42,2.2)};
 const PROPS=()=>{const P=[],Y=m=>Math.round(m*K),add=(a,b,f)=>P.push([a,b,f]);
  const reef=(s,m,f)=>{const X=q=>s?W-e*f*q:e*f*q,y=Y(m);add(y-32,y+4,g=>{for(let i=0;i<9;i++)plant(g,X(.05+i*.055),y,14+hsh(i,s,2)*9,i%2?'#3d7a4a':'#4f9650','#2c5e40',i);[['#ff7f7a',.58,14],['#ffb35c',.7,10],['#e86aa6',.8,12],['#8d76d6',.9,8]].forEach(([c,q,h],i)=>coral(g,X(q),y,h,c,i+s*7));g.fillStyle='#d98b4f';for(let i=0;i<5;i++){const x=X(.5+i*.09);el(g,x,y-1,3,2)}})};
  reef(0,33,.62);reef(1,72,.4);
  // cold water coral and sponges
  for(const [s,m,f] of [[0,331,1.02],[1,829,1.02],[1,4196,1.02],[0,3801,1.62]]){const y=Y(m),X=q=>s?W-e*f*q:e*f*q;add(y-18,y+2,g=>{const b=at(m);for(let i=0;i<4;i++)coral(g,X([.06,.2,.88,.95][i]),y,9+hsh(i,m,1)*6,css(mix(b,[[255,140,120],[255,205,150],[230,150,220]][i%3],m>1000?.38:.5)),i+m)})}
  // black smokers
  for(const [s,m,f] of VENTS){const x=s?W-e*f:e*f,y=Y(m);add(y-34,y+2,g=>{const b=at(m);for(let i=0;i<30;i++){const w=2.5+(1-i/30)*6+(hsh(i>>1,m,2)-.5)*3;g.fillStyle=css(mix(b,[120,104,98],.3+hsh(i,m,5)*.25));g.fillRect(x-w,y-i,w*2,1);g.fillStyle=css([b[0]*1.5+26,b[1]*1.35,b[2]*1.1]);g.fillRect(Math.round(x-w),y-i,1,1)}dot(g,'#ffb35c',x-2,y-30,4,1);dot(g,'#ff7a3c',x-3,y-29,6,1);for(let i=0;i<9;i++){const q=x-14+i*3.4,h=4+hsh(i,m,8)*7;dot(g,'#e9e4d8',Math.round(q),y-h,1,h);dot(g,'#ff5a5a',Math.round(q),y-h-2,1,3)}})}
  {const y=Y(3801),L=100*Math.min(1,e/80),x=e*1.5-L;// the front of the Titanic, to scale
   add(y-50,y+14,g=>{const b=at(3800),hull=css(mix(b,[92,120,138],.42)),dk=css(mix(b,[40,58,76],.5)),lt=css(mix(b,[190,222,230],.62)),rust=css(mix(b,[196,108,60],.62));g.save();g.translate(x,y-1);g.rotate(.045);g.fillStyle=hull;poly(g,0,-18,L*.86,-23,L+2,-27,L-3,2,2,2,5,-6);g.fillStyle=dk;poly(g,0,-18,9,-18,5,-9,8,-3,3,2,0,-2);g.fillStyle=lt;poly(g,0,-19,L*.86,-24,L+2,-28,L+2,-26.6,L*.86,-22.6,0,-17.6);g.fillStyle=css(mix(b,[150,176,186],.42));g.fillRect(6,-27,42,8);g.fillRect(10,-32,30,6);g.fillStyle=dk;for(let i=0;i<12;i++)g.fillRect(8+i*3.2,-25,1.6,2);for(let i=0;i<20;i++)g.fillRect(8+i*4.4,-14-i*.2,1.6,1.6);for(let i=0;i<18;i++)g.fillRect(10+i*4.6,-9-i*.15,1.4,1.4);line(g,lt,1,L*.72,-22,L*.42,-38);g.fillStyle=rust;for(let i=0;i<34;i++){const q=4+hsh(i,2,2)*(L-8);g.fillRect(q,-17+hsh(i,3,2)*4-q*.03,1,3+hsh(i,4,2)*9)}g.fillStyle=lt;for(let i=0;i<14;i++)g.fillRect(L*.6+i*3,-25-i*.35,1,2);g.restore()})}
  {const y=Y(6985);// the bed, with a few things a designer might drop
   add(y-70,y+500,g=>{const b=at(6900),sand=css(mix(b,[196,170,130],.3)),s2=css(mix(b,[196,170,130],.18)),s3=css(mix(b,[230,205,160],.44));for(let x=0;x<W;x+=2){const h=Math.round(vn(x/38,1,6)*9+vn(x/9,2,6)*3);g.fillStyle=sand;g.fillRect(x,y-h,2,600);g.fillStyle=s3;g.fillRect(x,y-h,2,1);g.fillStyle=s2;for(let i=0;i<14;i++){const q=hsh(x,i,9);if(q>.6)g.fillRect(x,y-h+4+i*7+q*5,2,1)}}
    const st=[206,216,226],T=(c,k)=>css(mix(b,c,k));const gear=(x,q,r,k)=>{g.fillStyle=T(st,k);g.beginPath();for(let i=0;i<48;i++){const a=i/48*TAU,z=i%4<2?r:r*.8;g.lineTo(x+Math.cos(a)*z,q+Math.sin(a)*z)}g.closePath();g.fill();g.fillStyle=T(st,k*.45);el(g,x,q,r*.52,r*.52);g.fillStyle=T(st,k);el(g,x,q,r*.24,r*.24);for(let a=0;a<3;a++){const z=a*TAU/6;line(g,T(st,k),2,x-Math.cos(z)*r*.6,q-Math.sin(z)*r*.6,x+Math.cos(z)*r*.6,q+Math.sin(z)*r*.6)}g.fillStyle=T([60,70,90],.5);el(g,x,q,1.6,1.6)};
    const ax=W*.5;gear(ax-52,y-19,17,.5);gear(ax-29,y-11,9,.62);
    // a bent tube chair
    const cx=ax+2,cy=y-5;line(g,T(st,.75),1.6,cx+26,cy,cx,cy,cx,cy-17,cx+20,cy-17);line(g,T(st,.75),1.6,cx+20,cy-17,cx+25,cy-37);g.fillStyle=T([150,60,50],.75);g.fillRect(cx+2,cy-19,18,3);poly(g,cx+21,cy-26,cx+24,cy-26,cx+27,cy-37,cx+24,cy-37);
    // a desk lamp that still works
    const lx=ax+58,ly=y-5;g.fillStyle=T([255,210,63],.8);el(g,lx,ly,8,2.5);line(g,T(st,.8),1.4,lx,ly-1,lx-7,ly-17,lx+8,ly-30);g.fillStyle=T([255,210,63],.8);poly(g,lx+5,ly-34,lx+11,ly-31,lx+16,ly-20,lx+5,ly-22);
    for(let i=0;i<12;i++){const q=hsh(i,5,5)*W;g.fillStyle=T([30,34,50],.55);el(g,q,y-4+hsh(i,6,5)*4,3+hsh(i,7,5)*4,2)}})}
  return P};
 let props=[];
 const mk=(k,paint)=>({k,paint,c:new Map});
 const chunk=(l,i)=>{let c=l.c.get(i);if(c){l.c.delete(i);l.c.set(i,c);return c}const [cc,g]=canvas(W,CH);l.paint(g,W,i*CH);l.c.set(i,cc);if(l.c.size>9)l.c.delete(l.c.keys().next().value);return cc};
 const LAY=()=>[
  mk(1,paintWater),
  mk(.55,(g,w,y0)=>rock(g,w,y0,{k:.55,sd:21,amp:46,lo:.78,hi:.88,rim:.97,warm:0,f:(s,m)=>m<130?0:e*(.75+1.15*vn(m/420,s*5,8))*Math.min(1,(m-130)/300)})),
  mk(1,(g,w,y0)=>{if(y0<840*K)towers(g,y0);rock(g,w,y0,{k:1,sd:3,amp:15,lo:.4,hi:.78,rim:1.32,warm:1,f:edge});caps(g,y0);g.save();g.translate(0,-y0);for(const [a,b,f] of props)if(b>y0&&a<y0+CH)f(g);g.restore()}),
  mk(1.45,(g,w,y0)=>rock(g,w,y0,{k:1.45,sd:47,amp:34,lo:.16,hi:.22,rim:.3,warm:0,f:(s,m)=>m<200?0:Math.max(0,e*(vn(m/170,s*7,31)*1.5-.78))}))];
 const boat=(()=>{const [c,g]=canvas(84,58),P='#ff6f91',N='#122a40',N2='#1d4460';g.lineCap='round';line(g,N,1.6,43,40,43,3);g.fillStyle=P;poly(g,42,4,28,7,33,10,27,14,42,14);line(g,N,1.4,43,16,14,30);line(g,N,1.4,43,16,70,38);g.fillStyle='#f3f6f4';g.fillRect(33,28,25,12);g.fillStyle='#ffb35c';g.fillRect(31,26,29,3);g.fillStyle='#7fd3ec';g.fillRect(36,31,5,5);g.fillRect(44,31,5,5);g.fillRect(52,31,4,5);line(g,N,2,14,42,9,24,3,24);// the arm the line hangs from
  g.fillStyle=N;poly(g,6,38,80,35,72,55,14,55);g.fillStyle=N2;poly(g,6,38,80,35,79,38,7,41);g.fillStyle=P;g.fillRect(12,49,62,2);dot(g,'#ffd23f',62,38,6,3);return flip(solid(c,g,84,58,0))})();
 const bob=(()=>{const [c,g]=canvas(15,28);g.fillStyle='#8fb3cc';g.fillRect(6,0,3,4);g.fillStyle='#d99e0b';g.fillRect(3,4,9,4);g.fillStyle='#ffd23f';poly(g,1.5,8,13.5,8,13,15,8.5,25,6.5,25,2,15);g.fillStyle='#fff2b0';g.fillRect(4,9,2,8);g.fillStyle='#a87208';g.fillRect(10,9,2,6);g.fillStyle='#dfe9f0';poly(g,6.4,23,8.6,23,7.5,28);return solid(c,g,15,28,0)})();
 const cloud=[[64,16,[[14,11,12,5],[30,8,14,7],[46,11,13,5]]],[40,11,[[10,8,9,3.5],[22,5,10,5],[32,8,7,3]]]].map(([w,h,b])=>{const [c,g]=canvas(w,h);g.fillStyle='#fffdf6';b.forEach(q=>el(g,...q));solid(c,g,w,h,0);g.globalCompositeOperation='source-atop';g.fillStyle='#d5e8f0';g.fillRect(0,h-4,w,4);return c});
 const bub=[1,2,3].map(q=>{const [c,g]=canvas(q*2+2,q*2+2);g.strokeStyle='rgba(214,244,255,.85)';g.beginPath();g.arc(q+1,q+1,q,0,7);g.stroke();if(q>1)dot(g,'#fff',q,q-1);return c});
 const SKY=[[0,[86,172,214]],[.45,[140,206,232]],[.8,[214,238,240]],[1,[255,232,198]]];
 const skyOf=(h)=>{const [c,g]=canvas(64,h),im=g.createImageData(64,h),p=im.data;for(let y=0;y<h;y++){const a=lerp(SKY,y/h);for(let x=0;x<64;x++){const q=(y*64+x)*4,b=BAY[(y&3)*4+(x&3)]*9;for(let n=0;n<3;n++)p[q+n]=Math.round((a[n]+b)/9)*9;p[q+3]=255}}g.putImageData(im,0,0);const [d,k]=canvas(W,h);for(let x=0;x<W;x+=64)k.drawImage(c,x,0);k.drawImage(glow(70,'fff0b8',1.6),W*.8-70,h*.62-70);k.fillStyle='#fffbe2';el(k,W*.8,h*.62,9,9);
  // a headland on the horizon
  for(let x=0;x<W;x+=2){const q=x/W,n=q<.17?(1-q/.17)*15+vn(x/9,1,2)*5:q>.9?(q-.9)*90+vn(x/9,1,2)*4:0;if(n>1){k.fillStyle='#7fb0bf';k.fillRect(x,h-n-4,2,n+6)}}return d};
 O.size=(w,h)=>{const nw=Math.max(60,Math.ceil(w/GR)),nh=Math.ceil(h/GR)+2;if(nw===W&&nh===H)return;const wide=nw!==W;W=nw;H=nh;cvs.width=W;cvs.height=H;cvs.style.height=H*GR+'px';O.w=W;sky=null;
  if(wide){e=clamp(W*.215,24,112);layers.forEach(l=>l.c.clear());props=PROPS();layers=LAY();const r=rng(77);life=[];for(const [n,a,b,q,v,sh,gl] of LIFE){const s=S[n],cnt=Math.max(1,Math.round(q*clamp(W/480,.5,1.6)));for(let i=0;i<cnt;i++){const y=(a+(i+.2+r()*.6)/cnt*(b-a))*K,d=r()<.5?0:1,o={s,x:r()*W*1.3,y,v:v*(.7+r()*.6)*(d?-1:1),d,p:r()*9,gl,vert:v<1,M:null};if(sh){const [k,sp]=sh;o.M=Array.from({length:Math.round(k*(.7+r()*.6))},()=>{const a=r()*TAU,q=Math.sqrt(r());return [Math.cos(a)*q*sp*1.5,Math.sin(a)*q*sp*.45,r()*9]})}o.r=sh?sh[1]*1.6+s.w:s.w;life.push(o)}}
   rays=[0,1,2,3,4].map(i=>{const w0=10+hsh(i,1,1)*16,h=Math.ceil(620*K),[c,g]=canvas(Math.ceil(w0*2.6+h*.24),h);const im=g.createImageData(c.width,h),p=im.data;for(let y=0;y<h;y++){const x0=(h-y)*.24,ww=w0*(1+1.5*y/h),a=(1-y/h)**1.35;for(let x=0;x<ww;x++){const l=Math.sin(x/ww*Math.PI)*a*.34,v=Math.floor(l*22+BAY[(y&3)*4+(x&3)]+.5)/22;if(v>0){const q=(y*c.width+Math.floor(x0+x))*4;p[q]=170;p[q+1]=236;p[q+2]=255;p[q+3]=v*255}}}g.putImageData(im,0,0);return [c,.04+i*.21,i]})}};
 const wave=(x,t,k)=>Math.sin(x/31+t/1100+k)*2.2+Math.sin(x/13-t/800+k*2)*1.1;
 O.kick=(c,x,y,n=1)=>{shake=calm?0:3+n*1.6;rings.push([x,y,0,c]);for(let i=0;i<14+n*10;i++){const a=R()*TAU,v=20+R()*(34+n*16);parts.push([x,y,Math.cos(a)*v,Math.sin(a)*v*.7,.7+R()*.8,c])}bobV+=(R()<.5?-1:1)*1.1};
 O.blow=(n,x,y)=>{for(let i=0;i<n&&O.bubbles.length<120;i++)O.bubbles.push([x+(R()-.5)*26,y+(R()-.5)*8,Math.floor(R()*3),16+R()*34])};
 const dust=Array.from({length:90},()=>[R(),R(),.35+R()*.65]),smoke=[];
 O.paint=(t,cam)=>{const dt=clamp((t-last)/1000,0,.05);last=t;if(pc===null)pc=cam;const v0=dt?(cam-pc)/dt/GR:0;pc=cam;vel+=(v0-vel)*Math.min(1,dt*9);
  const top=Math.floor(cam/GR),m0=Math.max(0,cam/PPM);let sx=0,sy=0;if(shake>.2){shake*=Math.exp(-dt*7);sx=(R()-.5)*shake*GR*.7;sy=(R()-.5)*shake*GR*.7}
  // the leftover part of a pixel moves the canvas itself, so scrolling stays smooth
  cvs.style.transform=`translate3d(${sx.toFixed(1)}px,${(top*GR-cam+sy).toFixed(2)}px,0)`;ctx.imageSmoothingEnabled=false;ctx.globalAlpha=1;
  const y0=Math.max(0,-top);
  if(top<4){const h=Math.max(8,-top+6);if(!sky||sky.height<h||sky.height>h+60)sky=skyOf(h);const sh=h-sky.height;ctx.drawImage(sky,0,sh);
   cloud.forEach((c,i)=>{for(let j=0;j<2;j++)ctx.drawImage(c,Math.round(((t/1000*(1.1+i*.7)+j*W*.62+i*W*.3)%(W+90))-80),Math.round(sh+sky.height*(.16+i*.16+j*.1)))});
   for(let i=0;i<3;i++){const x=W*(.62+i*.055),y=y0-5,r=11+i*2;line(ctx,'#e9f4f6',1.4,x,y+4,x,y-19-i*3);for(let b=0;b<3;b++){const a=t/1700+i+b*TAU/3;line(ctx,'#f7fcfd',1,x,y-19-i*3,x+Math.cos(a)*r,y-19-i*3+Math.sin(a)*r)}}
   ctx.fillStyle='#24506a';for(let i=0;i<4;i++){const x=Math.round((t/1000*5+i*W*.3+Math.sin(i*9)*30)%(W+20))-10,y=Math.round(sh+sky.height*(.45+.12*Math.sin(i*4+t/2300))),f=Math.sin(t/150+i*2)>0?1:0;ctx.fillRect(x-2,y-f,2,1);ctx.fillRect(x,y,1,1);ctx.fillRect(x+1,y-f,2,1)}}
  // scenery
  const lay=l=>{const s=Math.round(top*l.k),a=Math.max(0,Math.floor(s/CH)),b=Math.floor((s+H)/CH);for(let i=a;i<=b;i++)ctx.drawImage(chunk(l,i),0,i*CH-s)};
  lay(layers[0]);lay(layers[1]);
  const lit=1-m0/620;if(lit>0){ctx.globalCompositeOperation='lighter';for(const [c,x,i] of rays){ctx.globalAlpha=clamp((.55+.45*Math.sin(t/1900+i*1.9))*Math.min(1,lit*1.6),0,1);const s=Math.max(0,top);if(s<c.height)ctx.drawImage(c,0,s,c.width,Math.min(H,c.height-s),Math.round(x*W+Math.sin(t/2900+i)*7-c.width*.5),Math.max(0,-top),c.width,Math.min(H,c.height-s))}ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
  lay(layers[2]);
  // vents smoke while they are in view
  for(const [s,m,f] of VENTS){const y=m*K-31;if(y>top-20&&y<top+H+20){const x=s?W-e*f:e*f;if(R()<dt*16)smoke.push([x,y,(R()-.5)*3,-13-R()*8,0,2+R()*2]);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55+.2*Math.sin(t/210+m+f*9);ctx.drawImage(glow(26,'ff7a3c',2.2),Math.round(x-26),Math.round(y-top-26));ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}}
  let n=0;for(const q of smoke){q[4]+=dt;if(q[4]>5)continue;q[0]+=(q[2]+Math.sin(q[4]*2+q[5])*3)*dt;q[1]+=q[3]*dt*(1-q[4]*.1);smoke[n++]=q;const r=Math.round(q[5]+q[4]*2.2);ctx.globalAlpha=.5*(1-q[4]/5);ctx.fillStyle='#02060f';ctx.beginPath();ctx.arc(Math.round(q[0]),Math.round(q[1]-top),r,0,TAU);ctx.fill()}smoke.length=n;ctx.globalAlpha=1;
  // animals
  for(const f of life){const Y=f.y-top;if(Y<-60-f.r*.4||Y>H+60+f.r*.4)continue;const span=W+f.r*2,x=((f.x+t/1000*f.v)%span+span)%span-f.r,F=f.s.f[f.d],fr=q=>F[Math.floor(q)%f.s.n];
   if(f.M){for(const q of f.M){const bx=x+q[0]+Math.sin(t/1300+q[2])*3,by=Y+q[1]+Math.sin(t/900+q[2]*1.7)*2.5+Math.sin(bx/40+t/1500)*3;if(by+top<5)continue;ctx.drawImage(fr(t/110+q[2]),Math.round(bx-f.s.w/2),Math.round(by-f.s.h/2));if(f.gl){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.4+.3*Math.sin(t/420+q[2]*3);const r=f.gl[1];ctx.drawImage(glow(r,f.gl[0],2),Math.round(bx-r),Math.round(by-r));ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}}}
   else{const by=Y+Math.sin(t/(f.vert?1700:2300)+f.p)*(f.vert?9:4),a=Math.round(x-f.s.w/2),b=Math.round(by-f.s.h/2);if(by+top<8)continue;if(f.gl){const [c,r,ox=0,oy=0]=f.gl;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.6+.3*Math.sin(t/600+f.p*3);ctx.drawImage(glow(r,c,2),Math.round(x+(f.d?-ox:ox)-r),Math.round(by+oy-r));ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}if(f.vert&&f.s!==S.comb)ctx.globalAlpha=.86;ctx.drawImage(fr(t/(f.vert?210:f.s.w>60?230:140)+f.p),a,b);ctx.globalAlpha=1}}
  // the lamp on the desk at the very bottom
  {const y=(6985*K-28)-top;if(y<H+60){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.75;ctx.drawImage(glow(46,'ffd98a',1.7),Math.round(W*.5+68-46),Math.round(y-40));ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}
  // the plumb line from the boat, and the brass bob at your depth
  if(O.line){const bx=Math.round(W*.262),by=O.depth*K,ys=by-top;bobV+=(-bobA*5-bobV*1.3)*dt;bobA+=bobV*dt;const X=Math.round(bx+bobA*7+Math.sin(t/1700)*1.5);if(O.depth>=0){const from=Math.max(-4,-top-16);ctx.fillStyle='rgba(226,240,248,.72)';for(let y=from;y<ys-1&&y<H;y+=1){const q=(y-from)/Math.max(1,ys-from);ctx.fillRect(Math.round(bx+(X-bx)*q),Math.round(y),1,1)}
    const dk=clamp(O.depth/900,0,1);if(dk>.02){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=dk*.5;ctx.drawImage(glow(96,'ffe2a0',2.1),X-96,Math.round(ys+12-96));ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
    ctx.drawImage(bob,X-7,Math.round(ys)-1);if(vel>40&&R()<dt*30)O.blow(1,X,by)}}
  // drifting specks: sunlit plankton above, falling snow below. They stretch when you drop fast
  const st=clamp(Math.abs(vel)/34,0,26);ctx.fillStyle='rgb(206,236,255)';for(let i=0;i<90;i++){const d=dust[i],y=((d[1]*H-top*d[2]+(m0>300?t/130:-t/220)*d[2])%H+H)%H;if(y+top<6)continue;ctx.globalAlpha=(.1+.34*d[2]*(i%3?.6:1))*(st>3?.7:1);ctx.fillRect(Math.round(d[0]*W+Math.sin(t/1500+i)*3),Math.round(y),i%11?1:2,(i%11?1:2)+Math.round(st*d[2]))}ctx.globalAlpha=1;
  n=0;for(const b of O.bubbles){b[1]-=b[3]*dt;if(b[1]>top-10&&b[1]>3&&b[1]<top+H+80){O.bubbles[n++]=b;ctx.drawImage(bub[b[2]],Math.round(b[0]+Math.sin(t/200+b[1]/6)),Math.round(b[1]-top))}}O.bubbles.length=n;
  n=0;for(const p of parts){p[4]-=dt;if(p[4]<=0)continue;p[2]*=1-dt*2.2;p[3]=p[3]*(1-dt*2.2)-6*dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;parts[n++]=p;ctx.globalAlpha=Math.min(1,p[4]*1.6);ctx.fillStyle=p[5];const z=p[4]>.7?2:1;ctx.fillRect(Math.round(p[0]),Math.round(p[1]-top),z,z)}parts.length=n;
  n=0;for(const r of rings){r[2]+=dt;if(r[2]>.8)continue;rings[n++]=r;const q=1-(1-r[2]/.8)**3;ctx.globalAlpha=(1-r[2]/.8)*.8;ctx.strokeStyle=r[3];ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r[0],r[1]-top,q*90,q*34,0,0,TAU);ctx.stroke()}rings.length=n;ctx.globalAlpha=1;
  lay(layers[3]);
  // the surface goes on last, over anything that pokes out of the water
  if(top<14){const s=-top;for(let x=0;x<W;x+=2){const a=Math.round(s+wave(x,t+900,2)-3);ctx.fillStyle='rgba(120,196,220,.75)';ctx.fillRect(x,a,2,5)}
   if(O.line||O.showBoat){const bx=Math.round(W*.262)-81,q=Math.round(wave(bx+40,t,0));ctx.save();ctx.translate(bx+42,s+q+6);ctx.rotate(Math.sin(t/1500)*.022);ctx.drawImage(boat,-42,-52);ctx.restore()}
   for(let x=0;x<W;x+=2){const a=Math.round(s+wave(x,t,0));ctx.fillStyle='rgb(48,144,186)';ctx.fillRect(x,a,2,5);ctx.fillStyle=(x*7+Math.floor(t/260))%23<3?'#ffffff':'#c9eef6';ctx.fillRect(x,a,2,1);if((x*13+Math.floor(t/320)*5)%37<4){ctx.fillStyle='rgba(180,236,248,.5)';ctx.fillRect(x-2,a+3+(x%5),5,1)}}}
  if(O.ruler){ctx.fillStyle='rgba(170,205,226,.6)';const x=W-4;ctx.fillRect(x,y0,1,H-y0);const s=10*K;for(let k=Math.max(0,Math.floor(top/s));k*s-top<H;k++)ctx.fillRect(x-(k%10?2:5),Math.round(k*s-top),k%10?2:5,1)}
  // paint at most one chunk ahead per frame, so a fast drop never has to wait for one
  for(const l of layers){const i=Math.floor((Math.max(0,top)*l.k+H)/CH)+1;if(!l.c.has(i)&&i*CH<(MAXD+500)*K*l.k){chunk(l,i);break}}};
 return O}};
})();
