// ===== Thiên thạch phiên bản mới: sprite, vệt đuôi, hiệu ứng (từ bản thiết kế) =====
const MX=(()=>{
const mb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const poly=(g,p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()};

let FP=[],SR=[],fl=null,cold=0,slow=0,ck=0,shd=0,shA=0,shX=W/2,HX=null,BK=0;
const PS=2,txt=()=>{};
function rock(st){
  const S=st?23:18,rg=mb(st?7:3),c=mk(S*2,S*2),g=c.getContext('2d'),gl=mk(S*2,S*2),gg=gl.getContext('2d'),n=st?14:11,pts=[];
  for(let i=0;i<n;i++){const a=i/n*6.283,k=st?(i%2?.66:1.02+rg()*.22):.82+rg()*.3;pts.push([S+Math.cos(a)*(S-3)*k,S+Math.sin(a)*(S-3)*k])}
  const pal=st?['#c05a50','#5a1a20','#1c070c']:['#d4c8ff','#7762d8','#2b2062'];
  const gr=g.createRadialGradient(S-5,S-6,1,S,S,S);gr.addColorStop(0,pal[0]);gr.addColorStop(.55,pal[1]);gr.addColorStop(1,pal[2]);
  poly(g,pts);g.fillStyle=gr;g.fill();g.save();g.clip();
  for(let i=0;i<60;i++){g.fillStyle=rg()<.5?'rgba(255,255,255,.18)':'rgba(0,0,20,.28)';g.fillRect(rg()*S*2|0,rg()*S*2|0,1,1)}
  for(let i=0;i<(st?3:4);i++){const x=S+(rg()-.5)*S*1.1,y=S+(rg()-.5)*S*1.1,r=2+rg()*3.5;g.fillStyle='rgba(10,5,30,.55)';g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();g.arc(x,y,r,.3,1.6);g.stroke()}
  if(st){gg.strokeStyle='#ffb02e';gg.lineWidth=1.6;gg.lineCap='round';for(let k=0;k<6;k++){let x=S,y=S,a=k/6*6.283+rg();gg.beginPath();gg.moveTo(x,y);for(let s=0;s<4;s++){a+=(rg()-.5)*1.3;x+=Math.cos(a)*5;y+=Math.sin(a)*5;gg.lineTo(x,y)}gg.stroke()}
    g.globalAlpha=.45;g.drawImage(gl,0,0);g.globalAlpha=1}
  const hf=g.createLinearGradient(0,S*.9,0,S*2);hf.addColorStop(0,'rgba(255,120,40,0)');hf.addColorStop(1,st?'rgba(255,205,70,.95)':'rgba(255,140,50,.85)');g.fillStyle=hf;g.fillRect(0,0,S*2,S*2);
  g.restore();poly(g,pts);g.strokeStyle='#0c0518';g.lineWidth=1.6;g.stroke();
  return{c,gl:st?gl:null,S}}
function gem(){
  const S=18,c=mk(36,36),g=c.getContext('2d'),v=[];
  for(let i=0;i<6;i++){const a=-1.5708+i/6*6.283;v.push([S+Math.cos(a)*14.5,S+Math.sin(a)*16.5])}
  ['#e2ffee','#8cf0bd','#4cd197','#2a9a68','#1b7a52','#a9f7cf'].forEach((col,i)=>{poly(g,[[S,S],v[i],v[(i+1)%6]]);g.fillStyle=col;g.fill()});
  poly(g,v);g.strokeStyle='#08382a';g.lineWidth=1.6;g.stroke();
  g.save();g.translate(S,S+1);g.beginPath();g.moveTo(0,5);g.bezierCurveTo(-8,-1,-4,-8,0,-3);g.bezierCurveTo(4,-8,8,-1,0,5);g.fillStyle='#fff3f7';g.fill();g.strokeStyle='#ff5f93';g.lineWidth=1.2;g.stroke();g.restore();
  g.fillStyle='#fff';g.fillRect(9,7,2,2);g.fillRect(12,6,1,1);return{c,S}}
function ice(){
  const S=18,c=mk(36,36),g=c.getContext('2d');
  [[90,9,4],[25,11,4],[155,11,4],[-35,13,4.5],[-145,13,4.5],[-90,17,5.5]].forEach(([d,l,w])=>{
    const a=d*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),px=-sa,py=ca,bx=S+ca*3,by=S+sa*3,tx=S+ca*l,ty=S+sa*l,mx=S+ca*l*.55,my=S+sa*l*.55;
    poly(g,[[tx,ty],[mx+px*w,my+py*w],[bx,by]]);g.fillStyle='#f0fbff';g.fill();
    poly(g,[[tx,ty],[mx-px*w,my-py*w],[bx,by]]);g.fillStyle='#4a9ae8';g.fill();
    poly(g,[[tx,ty],[mx+px*w,my+py*w],[bx,by],[mx-px*w,my-py*w]]);g.strokeStyle='#0a2a5c';g.lineWidth=1.2;g.stroke()});
  g.fillStyle='#d8f3ff';g.beginPath();g.arc(S,S,4.5,0,6.283);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(S-2,S-2,2,2);return{c,S}}
function bomb(){
  const S=18,c=mk(36,36),g=c.getContext('2d');
  const gr=g.createRadialGradient(S-5,S-6,1,S,S,S);gr.addColorStop(0,'#fff6c4');gr.addColorStop(.5,'#ffc24b');gr.addColorStop(1,'#8a4d06');
  g.beginPath();g.arc(S,S+1,S-4,0,6.283);g.fillStyle=gr;g.fill();g.save();g.clip();g.fillStyle='rgba(90,45,4,.5)';g.fillRect(0,S-8,36,3);g.fillRect(0,S+8,36,3);g.restore();
  g.strokeStyle='#3a1c02';g.lineWidth=1.6;g.beginPath();g.arc(S,S+1,S-4,0,6.283);g.stroke();
  g.fillStyle='#6b3a06';g.fillRect(S-3,1,6,4);g.strokeRect(S-3,1,6,4);
  const star=(r1,r2,col)=>{g.beginPath();for(let i=0;i<10;i++){const r=i%2?r2:r1,a=-1.5708+i*.6283;g.lineTo(S+Math.cos(a)*r,S+1+Math.sin(a)*r)}g.closePath();g.fillStyle=col;g.fill()};
  star(8,3.4,'#5a2d04');star(5.8,2.4,'#fff0b8');return{c,S}}

function guardian(){
  const S=20,c=mk(40,40),g=c.getContext('2d');
  const sh=()=>{g.beginPath();g.moveTo(S-14,S-14);g.quadraticCurveTo(S,S-19,S+14,S-14);g.lineTo(S+14,S);g.quadraticCurveTo(S+13,S+12,S,S+18);g.quadraticCurveTo(S-13,S+12,S-14,S);g.closePath()};
  const gr=g.createRadialGradient(S-5,S-8,1,S,S,S);gr.addColorStop(0,'#aafcee');gr.addColorStop(.55,'#1fb8a8');gr.addColorStop(1,'#0a4f58');
  sh();g.fillStyle=gr;g.fill();
  g.save();sh();g.clip();g.fillStyle='rgba(255,255,255,.16)';g.fillRect(0,0,S,40);g.fillStyle='rgba(0,30,40,.2)';g.fillRect(S,0,S,40);g.restore();
  sh();g.strokeStyle='#0a1f26';g.lineWidth=4;g.stroke();g.strokeStyle='#ffd36b';g.lineWidth=2;g.stroke();
  g.fillStyle='#fff6d0';g.fillRect(S-2,S-9,4,17);g.fillRect(S-7,S-4,14,4);
  g.fillStyle='#ffd36b';g.fillRect(S-12,S-12,2,2);g.fillRect(S+10,S-12,2,2);
  return{c,S}}
function mirror(){
  const S=20,c=mk(40,40),g=c.getContext('2d'),c2=mk(40,40),h=c2.getContext('2d'),rg=mb(9);
  const el=(x,y)=>{g.beginPath();g.ellipse(S,S,x,y,0,0,6.283)};
  el(14.5,18);g.fillStyle='#3a2b73';g.fill();g.strokeStyle='#0a0620';g.lineWidth=1.8;g.stroke();
  el(11,14.5);const lg=g.createLinearGradient(S-11,S-14,S+11,S+14);[[0,'#ffffff'],[.3,'#a8bcf0'],[.5,'#f0e4ff'],[.75,'#8aa0e0'],[1,'#d8f4ff']].forEach(([o,col])=>lg.addColorStop(o,col));g.fillStyle=lg;g.fill();g.strokeStyle='#cfd8ff';g.lineWidth=1;g.stroke();
  g.save();el(11,14.5);g.clip();g.fillStyle='rgba(255,255,255,.7)';g.translate(S,S);g.rotate(-.6);g.fillRect(-14,-6,28,3);g.fillRect(-14,0,28,1);g.restore();
  g.fillStyle='#c9d4ff';[[S,3],[S,37],[6,S],[34,S]].forEach(([x,y])=>g.fillRect(x-1,y-1,3,3));
  h.drawImage(c,0,0);h.save();h.beginPath();h.ellipse(S,S,11,14.5,0,0,6.283);h.clip();h.fillStyle='rgba(15,10,40,.38)';h.fillRect(0,0,40,40);h.restore();
  h.lineCap='round';h.strokeStyle='rgba(10,5,30,.95)';h.lineWidth=1.3;
  for(let k=0;k<5;k++){let x=S,y=S,q=k/5*6.283+.4;h.beginPath();h.moveTo(x,y);for(let s=0;s<3;s++){q+=rg()-.5;x+=Math.cos(q)*5;y+=Math.sin(q)*6;h.lineTo(x,y)}h.stroke()}
  return{c,c2,S}}
function armor(){
  const S=21,rg=mb(5),c=mk(42,42),a=mk(42,42),g=c.getContext('2d'),h=a.getContext('2d'),pts=[],o=[];
  for(let i=0;i<9;i++){const q=i/9*6.283,k=.8+rg()*.25;pts.push([S+Math.cos(q)*13*k,S+Math.sin(q)*13*k])}
  let gr=g.createRadialGradient(S-4,S-5,1,S,S,S-4);gr.addColorStop(0,'#b4765a');gr.addColorStop(.6,'#55291c');gr.addColorStop(1,'#1c0b08');
  poly(g,pts);g.fillStyle=gr;g.fill();g.save();g.clip();
  g.strokeStyle='#ff9a30';g.lineWidth=1.3;g.lineCap='round';for(let k=0;k<5;k++){let x=S,y=S,q=k/5*6.283+rg();g.beginPath();g.moveTo(x,y);for(let s=0;s<3;s++){q+=(rg()-.5)*1.2;x+=Math.cos(q)*5;y+=Math.sin(q)*5;g.lineTo(x,y)}g.stroke()}
  for(let i=0;i<40;i++){g.fillStyle=rg()<.5?'rgba(255,255,255,.15)':'rgba(0,0,0,.3)';g.fillRect(rg()*42|0,rg()*42|0,1,1)}
  g.restore();poly(g,pts);g.strokeStyle='#0c0405';g.lineWidth=1.6;g.stroke();
  for(let i=0;i<8;i++){const q=(i+.5)/8*6.283;o.push([S+Math.cos(q)*19,S+Math.sin(q)*19])}
  gr=h.createRadialGradient(S-6,S-7,2,S,S,S);gr.addColorStop(0,'#eef4ff');gr.addColorStop(.5,'#8aa0c4');gr.addColorStop(1,'#2a3658');
  poly(h,o);h.fillStyle=gr;h.fill();h.save();h.clip();h.strokeStyle='#121a30';h.lineWidth=1.4;
  for(let i=0;i<4;i++){h.beginPath();h.moveTo(o[i][0],o[i][1]);h.lineTo(o[i+4][0],o[i+4][1]);h.stroke()}
  h.beginPath();h.arc(S,S,9,0,6.283);h.fillStyle='#5b6e96';h.fill();h.stroke();
  h.fillStyle='#dbe7fb';for(let i=0;i<8;i++){const q=(i+.5)/8*6.283;h.fillRect(Math.round(S+Math.cos(q)*14.5)-1,Math.round(S+Math.sin(q)*14.5)-1,2,2)}
  poly(h,[[S,S-5],[S+5,S],[S,S+5],[S-5,S]]);h.fillStyle='#e8f1ff';h.fill();h.stroke();
  h.restore();poly(h,o);h.strokeStyle='#0b1020';h.lineWidth=1.8;h.stroke();
  h.strokeStyle='rgba(255,255,255,.55)';h.lineWidth=1;h.beginPath();h.moveTo(o[4][0],o[4][1]);h.lineTo(o[5][0],o[5][1]);h.lineTo(o[6][0],o[6][1]);h.stroke();
  return{c,ar:a,S}}
function chrono(){
  const S=18,c=mk(36,36),g=c.getContext('2d');
  const gr=g.createRadialGradient(S-5,S-6,1,S,S,S);gr.addColorStop(0,'#ffc2f0');gr.addColorStop(.5,'#c23fb0');gr.addColorStop(1,'#3a0a48');
  g.beginPath();g.arc(S,S,15,0,6.283);g.fillStyle=gr;g.fill();g.strokeStyle='#0f0518';g.lineWidth=1.6;g.stroke();
  g.strokeStyle='#e8fbff';g.lineWidth=1.4;g.beginPath();g.arc(S,S,11.5,0,6.283);g.stroke();
  g.fillStyle='rgba(20,5,40,.55)';g.beginPath();g.arc(S,S,10,0,6.283);g.fill();
  g.fillStyle='#e8fbff';for(let i=0;i<12;i++){const a=i*.5236,l=i%3?1:2;g.fillRect(Math.round(S+Math.cos(a)*8.2-l/2),Math.round(S+Math.sin(a)*8.2-l/2),l,l)}
  g.fillStyle='#fff';g.fillRect(S-1,S-1,2,2);g.fillRect(8,7,2,2);
  g.fillStyle='#e8fbff';g.fillRect(S-2,1,4,3);g.strokeStyle='#0f0518';g.lineWidth=1;g.strokeRect(S-2,1,4,3);
  return{c,S}}
function thunder(){
  const S=18,rg=mb(11),c=mk(36,36),g=c.getContext('2d'),pts=[];
  for(let i=0;i<10;i++){const a=i/10*6.283,k=.88+rg()*.17;pts.push([S+Math.cos(a)*16*k,S+Math.sin(a)*16*k])}
  const gr=g.createRadialGradient(S-5,S-6,1,S,S,S);gr.addColorStop(0,'#8c7cf0');gr.addColorStop(.55,'#3a2f9a');gr.addColorStop(1,'#0e0b34');
  poly(g,pts);g.fillStyle=gr;g.fill();g.save();g.clip();
  for(let i=0;i<45;i++){g.fillStyle=rg()<.5?'rgba(255,255,255,.16)':'rgba(0,0,30,.3)';g.fillRect(rg()*36|0,rg()*36|0,1,1)}
  g.strokeStyle='rgba(255,230,100,.5)';g.lineWidth=1;g.beginPath();g.arc(S,S,13,3.6,5.2);g.stroke();g.restore();
  poly(g,pts);g.strokeStyle='#08061f';g.lineWidth=1.6;g.stroke();
  g.save();g.translate(S,S);g.scale(.9,.9);g.translate(-S,-S);
  poly(g,[[22,4],[10,20],[17,20],[13,32],[27,14],[20,14],[25,4]]);g.fillStyle='#ffe66b';g.fill();g.strokeStyle='#4a3300';g.lineWidth=1.4;g.stroke();
  poly(g,[[22,7],[14,19],[19,19],[16,28],[24,15],[19,15]]);g.fillStyle='#fffbe0';g.fill();g.restore();
  return{c,S}}

const T={
n:{col:'255,140,60',c2:'150,100,255',len:85,R:30,sp0:rock(0)},
strong:{col:'255,90,40',c2:'255,205,70',len:125,R:38,sp0:rock(1)},
heal:{col:'90,240,160',c2:'200,255,225',len:62,R:29,sp0:gem()},
freeze:{col:'120,205,255',c2:'230,248,255',len:78,R:30,sp0:ice()},
bomb:{col:'255,194,75',c2:'255,245,200',len:65,R:29,sp0:bomb()},
thunder:{col:'255,225,90',c2:'180,140,255',len:75,R:30,sp0:thunder()},
chrono:{col:'255,110,220',c2:'120,230,255',len:68,R:30,sp0:chrono()},
armor:{col:'160,200,255',c2:'255,170,80',len:72,R:34,sp0:armor()},
guardian:{col:'110,255,235',c2:'255,230,140',len:68,R:32,sp0:guardian()},
mirror:{col:'225,232,255',c2:'255,170,255',len:68,R:32,sp0:mirror()}};
const add=o=>{if(FP.length<1500)FP.push(Object.assign({x:0,y:0,vx:0,vy:0,g:0,d:0,l:1,t:1,s:3,c:'255,255,255',k:'sq',ad:1,bk:BK},o))};
const puff=(x,y,n,cols,v0,v1,s0,s1,l,g=0,k='sq')=>{for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(v0,v1),life=rnd(l*.6,l);add({k,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g,d:1.3,l:life,t:life,s:rnd(s0,s1),c:cols[i%cols.length]})}};
const ring=(x,y,c,gr,l=.55,s=8)=>add({k:'ring',x,y,s,gr,l,t:l,c});
function star4(x,y,r){ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r*.25,y-r*.25);ctx.lineTo(x+r,y);ctx.lineTo(x+r*.25,y+r*.25);ctx.lineTo(x,y+r);ctx.lineTo(x-r*.25,y+r*.25);ctx.lineTo(x-r,y);ctx.lineTo(x-r*.25,y-r*.25);ctx.closePath();ctx.fill()}
function zig(x0,y0,x1,y1,a,c,w){const d=Math.hypot(x1-x0,y1-y0)||1,n=Math.max(3,d/16|0),nx=-(y1-y0)/d,ny=(x1-x0)/d;ctx.beginPath();ctx.moveTo(x0,y0);for(let i=1;i<n;i++){const j=rnd(-9,9),f=i/n;ctx.lineTo(x0+(x1-x0)*f+nx*j,y0+(y1-y0)*f+ny*j)}ctx.lineTo(x1,y1);ctx.globalCompositeOperation='lighter';ctx.lineJoin='round';ctx.strokeStyle=`rgba(${c},${a*.4})`;ctx.lineWidth=w*3+2;ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineWidth=w;ctx.stroke()}
function drawP(p){const a=Math.max(0,p.l/p.t),c=p.c;ctx.globalCompositeOperation=p.ad?'lighter':'source-over';
  if(p.k==='sq'){ctx.fillStyle=`rgba(${c},${a})`;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
  else if(p.k==='glow'){const r=p.s*(1+(1-a)*.8),g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,`rgba(${c},${a*.5})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,r,0,6.283);ctx.fill()}
  else if(p.k==='smoke'){ctx.fillStyle=`rgba(46,36,58,${a*.45})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s*(1+(1-a)*2),0,6.283);ctx.fill()}
  else if(p.k==='plus'){ctx.fillStyle=`rgba(${c},${a})`;ctx.fillRect(p.x-p.s/2,p.y-1,p.s,2);ctx.fillRect(p.x-1,p.y-p.s/2,2,p.s)}
  else if(p.k==='heart'){ctx.fillStyle=`rgba(${c},${a})`;const s=p.s*.5;ctx.beginPath();ctx.moveTo(p.x,p.y+s*1.2);ctx.bezierCurveTo(p.x-s*2,p.y,p.x-s,p.y-s*1.6,p.x,p.y-s*.6);ctx.bezierCurveTo(p.x+s,p.y-s*1.6,p.x+s*2,p.y,p.x,p.y+s*1.2);ctx.fill()}
  else if(p.k==='ring'){ctx.strokeStyle=`rgba(${c},${a})`;ctx.lineWidth=1+4*a;ctx.beginPath();ctx.arc(p.x,p.y,p.s+p.gr*(1-a),0,6.283);ctx.stroke()}
  else if(p.k==='zig'){zig(p.x,p.y,p.tx,p.ty,a,p.c,p.w||2)}
  else if(p.k==='hex'){ctx.strokeStyle=`rgba(${c},${a})`;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<6;i++){const q=i*1.0472+p.l*2;ctx.lineTo(p.x+Math.cos(q)*p.s,p.y+Math.sin(q)*p.s)}ctx.closePath();ctx.stroke()}
  else if(p.k==='streak'){ctx.globalCompositeOperation='lighter';const vl=Math.hypot(p.vx,p.vy)||1,tx=p.x-p.vx/vl*70,ty=p.y-p.vy/vl*70,gg=ctx.createLinearGradient(tx,ty,p.x,p.y);gg.addColorStop(0,`rgba(${c},0)`);gg.addColorStop(1,`rgba(${c},${a})`);ctx.strokeStyle=gg;ctx.lineWidth=p.s;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.fillRect(p.x-3,p.y-3,6,6)}
  else if(p.k==='plate'){ctx.globalCompositeOperation='source-over';const al=Math.min(1,a*2);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot+(p.vr||0)*(p.t-p.l));ctx.fillStyle=`rgba(${c},${al})`;ctx.fillRect(-p.s/2,-p.s*.3,p.s,p.s*.6);ctx.fillStyle=`rgba(255,255,255,${al*.5})`;ctx.fillRect(-p.s/2,-p.s*.3,p.s,2);ctx.restore()}
  else if(p.k==='ray'){const e=p.gr*(1-a)+20,ca=Math.cos(p.ang),sa=Math.sin(p.ang);ctx.strokeStyle=`rgba(${c},${a})`;ctx.lineWidth=2+5*a;ctx.beginPath();ctx.moveTo(p.x+ca*e*.35,p.y+sa*e*.35);ctx.lineTo(p.x+ca*e,p.y+sa*e);ctx.stroke()}}
function trail0(m,dt){
  const ty=m.kind,r={n:.025,strong:.014,heal:.04,freeze:.03,bomb:.022,thunder:.03,chrono:.035,armor:.03,guardian:.04,mirror:.05}[ty];m.acc+=dt;
  while(m.acc>r){m.acc-=r;const x=m.x+rnd(-14,14),y=m.y-10;
    if(ty==='n')add({x,y,vx:rnd(-15,15),vy:rnd(-40,-5),l:.5,t:.5,s:rnd(3,6),c:Math.random()<.5?'255,150,60':'160,110,255'});
    else if(ty==='strong'){add({x:m.x+rnd(-20,20),y,vx:rnd(-20,20),vy:rnd(-50,0),l:.7,t:.7,s:rnd(5,10),c:Math.random()<.5?'255,90,40':'255,205,70'});if(Math.random()<.4)add({k:'smoke',x,y:y-14,vx:rnd(-10,10),vy:-25,l:1.2,t:1.2,s:9,ad:0})}
    else if(ty==='heal')add({k:Math.random()<.35?'heart':'plus',x,y:y+14,vx:rnd(-20,20),vy:rnd(-35,-10),l:.9,t:.9,s:rnd(4,7),c:'130,255,190'});
    else if(ty==='freeze'){add({k:'glow',x,y,vx:rnd(-10,10),vy:rnd(-10,10),l:.8,t:.8,s:rnd(10,18),c:'130,200,255'});add({x,y:y+8,vx:rnd(-20,20),vy:rnd(-15,25),l:1,t:1,s:rnd(2,3),c:'255,255,255'})}
    else if(ty==='guardian'){if(Math.random()<.5)add({k:'hex',x,y:y+8,vx:rnd(-15,15),vy:rnd(-40,-10),l:.7,t:.7,s:rnd(3,6),c:'150,255,240'});add({x,y,vx:rnd(-12,12),vy:rnd(-25,0),l:.5,t:.5,s:rnd(2,4),c:Math.random()<.5?'150,255,240':'255,230,150'})}
    else if(ty==='mirror'){add({x,y,vx:rnd(-12,12),vy:rnd(-30,-5),l:.6,t:.6,s:rnd(2,4),c:['255,255,255','190,215,255','255,170,255','170,255,255'][Math.random()*4|0]})}
    else if(ty==='armor'){add({x,y:y+30,vx:rnd(-30,30),vy:rnd(-30,10),l:.4,t:.4,s:rnd(2,4),c:'255,200,110'});if(Math.random()<.3)add({k:'smoke',x,y:y-14,vx:rnd(-10,10),vy:-20,l:1,t:1,s:8,ad:0})}
    else if(ty==='chrono'){if(Math.random()<.12)add({k:'ring',x:m.x,y:m.y,s:30,gr:36,l:.7,t:.7,c:'255,130,225'});add({x,y,vx:rnd(-10,10),vy:rnd(-30,0),l:.6,t:.6,s:rnd(2,4),c:Math.random()<.5?'255,130,225':'130,235,255'})}
    else if(ty==='thunder'){if(Math.random()<.5){const a=rnd(0,6.283);add({k:'zig',x:m.x+Math.cos(a)*30,y:m.y+Math.sin(a)*30,tx:m.x+Math.cos(a)*62,ty:m.y+Math.sin(a)*62,l:.14,t:.14,c:'255,235,110',w:2})}add({x,y,vx:rnd(-30,30),vy:rnd(-40,-5),l:.4,t:.4,s:rnd(2,4),c:Math.random()<.5?'255,240,120':'190,150,255'})}
    else{const a=rnd(0,6.283),v=rnd(40,110);add({x:m.x,y:m.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,l:.5,t:.5,s:rnd(2,4),c:'255,215,100'});add({x:m.x+rnd(-3,3),y:m.y-54,vx:rnd(-25,25),vy:rnd(-90,-30),l:.35,t:.35,s:rnd(2,4),c:'255,250,200'})}}
}

// ===== Hiệu ứng nổ =====
function hit(m,miss){
  const x=m.x,y=m.y,ty=m.kind;
  if(miss){if(shd>0){shieldAbsorb(x);return}const gy=WALL;fl={a:.22,c:'255,60,60'};shake=Math.max(shake,ty==='strong'?13:8);
    ring(x,gy,'255,120,90',ty==='strong'?150:100,.6);ring(x,gy,'255,200,120',70,.4);
    puff(x,gy,ty==='strong'?42:26,['255,120,60','255,210,100','255,255,255'],80,320,2,5,.8,380);
    for(let i=0;i<5;i++)add({k:'smoke',x:x+rnd(-30,30),y:gy-5,vx:rnd(-20,20),vy:rnd(-50,-15),l:1.4,t:1.4,s:12,ad:0});
    txt('-'+(ty==='strong'?2:1)+' máu',x,gy-50,'#ff6b6b');return}
  if(ty==='n'){ring(x,y,'185,170,255',90);puff(x,y,24,['185,198,255','255,255,255','111,91,255','255,200,110'],60,300,2,5,.8);fl={a:.12,c:'200,190,255'};shake=Math.max(shake,5)}
  else if(ty==='strong'){ring(x,y,'255,120,70',170,.65);ring(x,y,'255,210,100',100,.45);
    puff(x,y,46,['255,90,40','255,205,70','255,255,255'],80,380,3,7,.9,200);puff(x,y,14,['110,34,34','60,18,20'],80,260,5,9,1.1,600);
    for(let i=0;i<6;i++)add({k:'smoke',x:x+rnd(-20,20),y:y+rnd(-20,20),vx:rnd(-30,30),vy:rnd(-40,-10),l:1.3,t:1.3,s:12,ad:0});
    fl={a:.35,c:'255,170,80'};shake=Math.max(shake,12)}
  else if(ty==='heal'){ring(x,y,'90,240,160',100);ring(x,y,'200,255,225',60,.4);
    for(let i=0;i<14;i++)add({k:i%2?'heart':'plus',x:x+rnd(-20,20),y:y+rnd(-10,10),vx:rnd(-50,50),vy:-rnd(60,150),d:.8,l:1.1,t:1.1,s:rnd(5,9),c:'130,255,190'});
    puff(x,y,18,['130,255,190','255,255,255'],40,200,2,4,.8);fl={a:.14,c:'120,255,180'};txt('+1 máu',x,y-40,'#4cd197')}
  else if(ty==='freeze'){ring(x,y,'150,220,255',140,.6);ring(x,y,'255,255,255',80,.4);
    puff(x,y,28,['230,248,255','120,205,255','255,255,255'],80,320,3,6,.9,260);puff(x,y,20,['255,255,255'],20,120,2,3,1.4,40);
    cold=1.4;fl={a:.3,c:'160,225,255'};shake=Math.max(shake,4);txt('Đóng băng 5 giây!',W/2,H/2-30,'#7fd0ff')}
  else if(ty==='guardian')guardFx(m);
  else if(ty==='mirror'){ring(x,y,'235,240,255',120);ring(x,y,'255,170,255',80,.45);for(let i=0;i<10;i++){const a=i/10*6.283,v=rnd(100,300);add({k:'plate',ad:0,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:420,d:.6,l:1,t:1,s:rnd(8,14),rot:rnd(0,6),vr:rnd(-12,12),c:['235,240,255','170,200,255','255,190,255'][i%3]})}puff(x,y,24,['255,255,255','190,215,255','255,170,255','170,255,255'],80,360,2,4,.8);fl={a:.3,c:'235,240,255'};shake=Math.max(shake,6)}
  else if(ty==='armor'){ring(x,y,'255,150,70',110);ring(x,y,'200,215,235',70,.4);puff(x,y,26,['255,160,70','255,230,150','200,215,235'],70,320,2,5,.8);puff(x,y,8,['120,130,150'],60,200,4,7,.9,500);fl={a:.2,c:'255,190,120'};shake=Math.max(shake,7)}
  else if(ty==='chrono')slowFx(m);
  else if(ty==='thunder')chain(m);
  else{fl={a:.95,c:'255,245,210'};shake=Math.max(shake,14);ring(x,y,'255,210,100',230,.7);ring(x,y,'255,255,255',140,.5);
    for(let i=0;i<14;i++)add({k:'ray',x,y,ang:i/14*6.283+.2,gr:300,l:.55,t:.55,c:'255,225,130'});
    puff(x,y,64,['255,215,100','255,245,200','255,150,50'],100,520,2,5,1);txt('Phá huỷ tất cả!',W/2,H/2-30,'#ffc24b')}
}

function guardFx(m){const x=m.x,y=m.y;shd=8;shA=0;shX=x;ring(x,y,'110,255,235',120,.55);ring(x,y,'255,230,140',80,.4);
  for(let i=0;i<14;i++){const a=i/14*6.283,v=rnd(120,260);add({k:'hex',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d:1.5,l:.9,t:.9,s:rnd(5,10),c:'150,255,240'})}
  puff(x,y,18,['190,255,245','255,235,160','255,255,255'],60,260,2,4,.7);fl={a:.25,c:'150,255,240'};txt('Khiên bảo vệ 8 giây!',W/2,H/2-30,'#7ff5e0')}
function shieldAbsorb(x){SR.push({x,l:.6});ring(x,WALL-8,'130,255,235',80,.45);puff(x,WALL-8,14,['190,255,245','255,255,255'],60,240,2,4,.5,200);shake=Math.max(shake,3);txt('Khiên chặn!',x,WALL-60,'#7ff5e0')}
function mirrorFx(m){const x=m.x,y=m.y,sd=Math.random()<.5?-1:1;ring(x,y,'235,240,255',90,.4);ring(x,y,'255,170,255',60,.35);
  add({k:'glow',x,y,s:70,l:.3,t:.3,c:'255,255,255'});add({k:'streak',x,y,vx:sd*900,vy:380,l:.8,t:.8,s:3,c:'255,235,160'});
  puff(x,y,14,['255,255,255','200,225,255','255,170,255'],60,260,2,4,.5);txt('Phản đạn! Bắn lại lần nữa',x,y-70,'#e8ecff')}
function armorFx(m){const x=m.x,y=m.y;ring(x,y,'200,220,255',130,.5);ring(x,y,'255,200,120',80,.35);
  for(let i=0;i<9;i++){const a=i/9*6.283+rnd(-.2,.2),v=rnd(120,300);add({k:'plate',ad:0,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,g:520,d:.6,l:1.1,t:1.1,s:rnd(10,17),rot:rnd(0,6),vr:rnd(-12,12),c:i%2?'150,170,205':'210,225,245'})}
  puff(x,y,26,['255,230,160','255,255,255','255,170,80'],100,380,2,4,.6,300);fl={a:.3,c:'220,235,255'};shake=Math.max(shake,9);m.y-=12;txt('Vỡ giáp! Còn 1 phát',x,y-70,'#cfe3ff')}
function slowFx(m){const x=m.x,y=m.y;slow=6;ring(x,y,'255,130,225',150,.7);ring(x,y,'130,235,255',100,.55);ring(x,y,'255,255,255',200,.9,20);
  for(let i=0;i<12;i++)add({k:'ray',x,y,ang:i/12*6.283,gr:150,l:.7,t:.7,c:'255,170,235'});
  puff(x,y,26,['255,130,225','130,235,255','255,255,255'],40,200,2,4,1);fl={a:.3,c:'220,170,255'};shake=Math.max(shake,4);txt('Làm chậm 6 giây!',W/2,H/2-30,'#ff9be8')}
function tail(m){ctx.save();
  const ty=m.kind,D=T[ty],sp=D.sp0,S=sp.S,R=S*PS,t=tick+m.ph,rock=ty==='n'||ty==='strong';
  let by=m.y+(rock||ty==='armor'?0:Math.sin(t*3)*3),rot=rock?m.rot:ty==='armor'?m.rot*.3:Math.sin(t*2.2)*.12,sc=PS*(ty==='heal'?1+.07*Math.pow(Math.max(0,Math.sin(t*5)),3):1);
  ctx.globalCompositeOperation='lighter';
  
// vệt đuôi
  const w=R*(ty==='strong'?.85:.6),g=ctx.createLinearGradient(0,by,0,by-D.len);g.addColorStop(0,`rgba(${D.col},.6)`);g.addColorStop(.5,`rgba(${D.c2},.18)`);g.addColorStop(1,`rgba(${D.c2},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(m.x-w,by);ctx.lineTo(m.x+w,by);ctx.lineTo(m.x+w*.15,by-D.len);ctx.lineTo(m.x-w*.15,by-D.len);ctx.closePath();ctx.fill();
  const g2=ctx.createLinearGradient(0,by,0,by-D.len*.6);g2.addColorStop(0,'rgba(255,255,255,.55)');g2.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g2;ctx.fillRect(m.x-w*.25,by-D.len*.6,w*.5,D.len*.6);
  
ctx.restore()}
function body(m){ctx.save();
  const ty=m.kind,D=T[ty],sp=D.sp0,S=sp.S,R=S*PS,t=tick+m.ph,rock=ty==='n'||ty==='strong';
  let by=m.y+(rock||ty==='armor'?0:Math.sin(t*3)*3),rot=rock?m.rot:ty==='armor'?m.rot*.3:Math.sin(t*2.2)*.12,sc=PS*(ty==='heal'?1+.07*Math.pow(Math.max(0,Math.sin(t*5)),3):1);
  ctx.globalCompositeOperation='lighter';
  
// quầng sáng
  const ar=R*(1.5+.15*Math.sin(t*(ty==='bomb'?9:4))),ag=ctx.createRadialGradient(m.x,by,R*.3,m.x,by,ar);ag.addColorStop(0,`rgba(${D.col},.4)`);ag.addColorStop(1,`rgba(${D.col},0)`);ctx.fillStyle=ag;ctx.beginPath();ctx.arc(m.x,by,ar,0,6.283);ctx.fill();
  ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;
  if(ty==='chrono'){for(let k=2;k>0;k--){ctx.save();ctx.globalAlpha=.32/k;ctx.translate(m.x,by-k*26);ctx.scale(sc,sc);ctx.drawImage(sp.c,-S,-S);ctx.restore()}}
  ctx.save();ctx.translate(m.x,by);ctx.rotate(rot);ctx.scale(sc,sc);ctx.drawImage(sp.c2&&m.hp<2?sp.c2:sp.c,-S,-S);if(sp.ar&&m.hp>1)ctx.drawImage(sp.ar,-S,-S);
  if(sp.gl){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55+.45*Math.sin(t*6);ctx.drawImage(sp.gl,-S,-S);ctx.globalAlpha=1}
  ctx.restore();ctx.globalCompositeOperation='lighter';
  if(ty==='bomb'){ctx.fillStyle='rgba(255,230,140,.95)';for(let i=0;i<3;i++){const a=t*2+i*2.094;star4(m.x+Math.cos(a)*R*1.35,by+Math.sin(a)*R*.5,5+2*Math.sin(t*8+i))}}
  if(ty==='guardian'){ctx.strokeStyle=`rgba(150,255,240,${.35+.2*Math.sin(t*5)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(m.x,by,R*1.12+3*Math.sin(t*5),0,6.283);ctx.stroke();ctx.fillStyle='rgba(170,255,245,.85)';for(let i=0;i<3;i++){const a=t*1.8+i*2.094,hx=m.x+Math.cos(a)*R*1.4,hy=by+Math.sin(a)*R*.55;ctx.beginPath();for(let j=0;j<6;j++){const q=j*1.0472;ctx.lineTo(hx+Math.cos(q)*7,hy+Math.sin(q)*7)}ctx.closePath();ctx.fill()}}
  if(ty==='mirror'){if(m.hp>1){ctx.strokeStyle=`hsla(${t*90%360},95%,75%,.55)`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x,by,R*.9,R*1.1,rot,0,6.283);ctx.stroke();const a=(t*.9)%1;ctx.fillStyle=`rgba(255,255,255,${Math.sin(a*3.14)})`;star4(m.x-R*.35+a*R*.6,by-R*.5+a*R*.7,8)}else{ctx.fillStyle='rgba(255,255,255,.35)';star4(m.x+R*.2,by-R*.3,4)}}
  if(ty==='armor'){ctx.globalCompositeOperation='lighter';if(m.hp<2){const gg=ctx.createRadialGradient(m.x,by,0,m.x,by,R*.9);gg.addColorStop(0,`rgba(255,150,50,${.5+.25*Math.sin(t*9)})`);gg.addColorStop(1,'rgba(255,100,30,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(m.x,by,R*.9,0,6.283);ctx.fill()}else{const a=(t*.8)%1;ctx.fillStyle=`rgba(255,255,255,${Math.sin(a*3.14)})`;star4(m.x-R*.5+a*R,by-R*.55+a*R*.3,6)}ctx.globalCompositeOperation='lighter'}
  if(ty==='chrono'){ctx.globalCompositeOperation='source-over';ctx.save();ctx.translate(m.x,by);ctx.lineCap='round';
    ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ck*.25-1.57)*R*.3,Math.sin(ck*.25-1.57)*R*.3);ctx.stroke();
    ctx.strokeStyle='#8be9ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ck*3-1.57)*R*.46,Math.sin(ck*3-1.57)*R*.46);ctx.stroke();ctx.restore();
    ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(150,240,255,.9)';for(let i=0;i<8;i++){const a=ck*1.2+i*.785,x0=Math.cos(a)*R*1.35,y0=Math.sin(a)*R*.4;ctx.fillRect(m.x+x0*.88+y0*.48-2,by-x0*.48+y0*.88-2,4,4)}}
  if(ty==='thunder'){for(let i=0;i<2;i++){if(Math.sin(t*14+i*3)>.2){const a=rnd(0,6.283);zig(m.x+Math.cos(a)*R*.7,by+Math.sin(a)*R*.7,m.x+Math.cos(a+rnd(-.5,.5))*R*1.5,by+Math.sin(a)*R*1.5,.9,'255,230,100',2)}}}
  if(ty==='freeze'||ty==='heal'){const a=(t*1.7)%1;ctx.fillStyle=`rgba(255,255,255,${1-a})`;star4(m.x+Math.cos(t*3)*R*.4,by-R*.5+a*R*.4,4+4*(1-a))}
  ctx.globalCompositeOperation='source-over';
ctx.restore()}
function drawShield(){if(shd<=0)return;
  if(!HX){HX=mk(W,70);const g=HX.getContext('2d');g.strokeStyle='rgba(170,255,240,.8)';g.lineWidth=1;const r=13,hh=r*.866;for(let row=0;row<4;row++)for(let col=-1;col<W/(r*1.5)+1;col++){const cx=col*r*1.5,cy=row*hh*2+(col&1?hh:0);g.beginPath();for(let i=0;i<6;i++){const a=i*1.0472;g.lineTo(cx+Math.cos(a)*r*.92,cy+Math.sin(a)*r*.92)}g.closePath();g.stroke()}}
  const rad=Math.min(1,shA/.5)*W,fade=shd<1.5?(Math.sin(shd*22)>0?1:.35):1,y0=WALL-54;
  ctx.save();ctx.beginPath();ctx.rect(shX-rad,0,rad*2,H);ctx.clip();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=fade;
  const g=ctx.createLinearGradient(0,y0,0,WALL);g.addColorStop(0,'rgba(90,255,230,0)');g.addColorStop(1,'rgba(90,255,230,.38)');ctx.fillStyle=g;ctx.fillRect(0,y0,W,54);
  ctx.globalAlpha=fade*(.35+.15*Math.sin(tick*4));ctx.drawImage(HX,0,WALL-60);
  ctx.globalAlpha=fade;ctx.fillStyle='rgba(190,255,245,.9)';ctx.fillRect(0,WALL-3,W,3);
  for(const r of SR){const k=1-r.l/.6,gg=ctx.createRadialGradient(r.x,WALL-8,0,r.x,WALL-8,60+80*k);gg.addColorStop(0,`rgba(255,255,255,${(1-k)*.8})`);gg.addColorStop(1,'rgba(120,255,235,0)');ctx.fillStyle=gg;ctx.fillRect(r.x-150,WALL-80,300,80)}
  ctx.restore()}

function chain(m){const x=m.x,y=m.y,cs=['255,240,120','255,255,255','170,130,255'];
  ring(x,y,'255,235,110',120);ring(x,y,'190,150,255',70,.4);puff(x,y,24,cs,80,360,2,4,.7);fl={a:.3,c:'255,245,170'};shake=Math.max(shake,8)}
function zapFx(x,y){const cs=['255,240,120','255,255,255','170,130,255'];ring(x,y,'255,235,110',80,.4);puff(x,y,18,cs,60,280,2,4,.6);shake=Math.max(shake,6)}
function update(dt,tslow,shield){
  for(let i=FP.length-1;i>=0;i--){const p=FP[i];p.vx*=1-p.d*dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.l<=0)FP.splice(i,1)}
  if(fl){fl.a-=dt*2.2;if(fl.a<=0)fl=null}
  ck+=dt*(tslow>0?.25:1);shd=shield||0;shA+=dt;
  for(let i=SR.length-1;i>=0;i--){SR[i].l-=dt;if(SR[i].l<=0)SR.splice(i,1)}
  cold=Math.max(0,cold-dt)}
function layer(bk){ctx.save();for(const p of FP)if(!!p.bk===bk)drawP(p);ctx.restore()}
function flash(){if(fl){ctx.fillStyle='rgba('+fl.c+','+fl.a+')';ctx.fillRect(0,0,W,H)}}
function reset(){FP=[];SR=[];fl=null;cold=0;ck=0;shd=0}
return{T,trail:(m,dt)=>{BK=1;trail0(m,dt);BK=0},tail,body,
 hitFx:(k,x,y)=>hit({kind:k,x,y},false),missFx:(k,x,y)=>hit({kind:k,x,y},true),
 shieldAbsorb,armorFx,mirrorFx,zapFx,
 zig:(ax,ay,bx,by)=>add({k:'zig',x:ax,y:ay,tx:bx,ty:by,l:.4,t:.4,c:'255,230,100',w:3}),
 update,layer,shield:drawShield,flash,reset};
})();
