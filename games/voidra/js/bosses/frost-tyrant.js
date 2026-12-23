const BOSS_FROST={id:6,n:'Frost Tyrant',t:'Bạo chúa băng giá',frost:true};
const FTY=(()=>{
const TAU=Math.PI*2,K=3,R=(a,c)=>a+Math.random()*(c-a),S={};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const poly=(g,p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const ell=(g,x,y,rx,ry,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()};
const ln=(g,a,b,c,w=1.2)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
const lg=(g,x0,y0,x1,y1,s)=>{const r=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>r.addColorStop(i/(s.length-1),c));return r};
const mir=(g,w,fn)=>{fn();g.save();g.translate(w,0);g.scale(-1,1);fn();g.restore()};
function pix(c,g){const w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data;
 for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
 const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]===255,o=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x+1,y)||A(x-1,y)||A(x,y+1)||A(x,y-1)))o.push((y*w+x)*4);
 o.forEach(i=>{d[i]=8;d[i+1]=12;d[i+2]=44;d[i+3]=255});g.putImageData(im,0,0);return c}

/* ---------- sprite ---------- */
function mkWing(v){const[c,g]=mk(64,60);
 const mem=()=>{g.beginPath();g.moveTo(60,38);g.lineTo(30,9);g.lineTo(3,17);g.quadraticCurveTo(15,24,7,38);g.quadraticCurveTo(21,38,22,54);g.quadraticCurveTo(40,42,60,38);g.closePath()};
 mem();g.fillStyle=lg(g,2,10,60,40,['#142f8c','#2f6fe0','#78ccff']);g.fill();
 g.save();mem();g.clip();g.fillStyle='rgba(200,240,255,.16)';g.beginPath();g.moveTo(60,38);g.lineTo(30,9);g.lineTo(14,13);g.lineTo(40,40);g.fill();g.restore();
 const bn='#e4f8ff';ln(g,[60,38],[30,9],bn,2.6);[[3,17],[7,38],[22,54]].forEach(p=>ln(g,[30,9],p,bn,2));
 ln(g,[46,24],[22,22],'rgba(255,255,255,.35)',1);
 poly(g,[[30,10],[26,1],[35,6],[38,13]],'#fff');poly(g,[[3,17],[0,11],[8,15]],'#e8f8ff');poly(g,[[7,38],[0,41],[6,33]],'#e8f8ff');poly(g,[[22,54],[22,59],[27,53]],'#e8f8ff');
 let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;mem();
 for(let i=0,n=0;i<300&&n<26;i++){const x=r()*60,y=r()*56;if(g.isPointInPath(x,y)){g.fillStyle='#eaffff';g.fillRect(x|0,y|0,1,1);n++}}
 // phase 1: vảy băng dày ở sống cánh · phase 2-3: gai pha lê, màng rách, mạch xanh
 if(v===0)[[56,34,7],[48,26,7],[40,18,7],[32,11,6]].forEach(([x,y,r])=>poly(g,[[x-r,y+2],[x-r*.3,y-r],[x+r*.8,y-r*.4],[x+r*.5,y+r*.6]],lg(g,0,y-r,0,y+r,['#ffffff','#bfe6ff','#6fa8ec'])));
 if(v>=1){[[50,29,4,20],[42,21,-1,8],[34,13,24,-1],[18,13,10,-2],[6,30,-1,28],[14,46,8,57]].forEach(([x,y,tx,ty])=>{const a=Math.atan2(ty-y,tx-x)+1.57,s=v===2?3.4:2.8;poly(g,[[x+Math.cos(a)*s,y+Math.sin(a)*s],[x+(tx-x)*.42,y+(ty-y)*.6-3],[x-Math.cos(a)*s,y-Math.sin(a)*s]],'#f4fdff')});
  g.strokeStyle='#38f0ff';g.lineWidth=1.2;g.beginPath();g.moveTo(58,38);g.lineTo(46,30);g.lineTo(38,32);g.lineTo(26,24);g.moveTo(46,30);g.lineTo(40,20);g.moveTo(38,32);g.lineTo(28,42);g.stroke()}
 if(v===2){g.globalCompositeOperation='destination-out';poly(g,[[12,32],[22,30],[16,38]],'#000');poly(g,[[26,46],[34,42],[32,48]],'#000');poly(g,[[20,20],[28,22],[22,25]],'#000');g.globalCompositeOperation='source-over'}
 return pix(c,g)}
function mkBody(v){const[c,g]=mk(72,70);
 ell(g,36,44,14,17,lg(g,0,27,0,61,['#4b93f5','#2a5cc4','#1b3d9c']));
 ell(g,36,49,8,12,lg(g,0,38,0,61,['#d8f6ff','#7fd0ff']));
 [43,47,51,55,59].forEach(y=>ln(g,[30,y],[42,y],'#4fa8e8',1));
 mir(g,72,()=>{
  poly(g,[[19,33],[11,22],[15,19],[23,30]],'#e8f8ff');poly(g,[[15,38],[5,33],[8,30],[18,34]],'#bfe9ff');
  poly(g,[[25,29],[22,18],[29,27]],'#9fe0ff');
  ell(g,21,37,7,6,lg(g,14,31,28,43,['#8fc8ff','#2f63c9']));
  poly(g,[[17,41],[14,52],[19,53],[24,43]],'#3b7be0');ell(g,15,55,5,4,'#4b93f5');
  poly(g,[[10,56],[8,62],[13,58]],'#fff');poly(g,[[14,58],[13,64],[17,59]],'#fff');poly(g,[[18,57],[19,63],[21,57]],'#fff');
  ell(g,26,63,6,4,'#2f63c9');poly(g,[[22,65],[21,69],[25,66]],'#fff');poly(g,[[26,66],[26,70],[29,66]],'#fff')});
 // phase 1: giáp băng dày · phase 2: giáp nứt, mạch xanh · phase 3: trơ thân
 const ice=(p,y0,y1)=>{poly(g,p,lg(g,0,y0,0,y1,['#ffffff','#c4e8ff','#6fa6ec']));g.strokeStyle='#2a57b8';g.lineWidth=.8;g.stroke()};
 if(v<2){mir(g,72,()=>{ice([[8,36],[12,25],[24,26],[29,33],[24,43],[12,43]],25,43);if(v===0){ice([[4,30],[9,18],[16,27]],18,30);ice([[11,45],[23,44],[21,55],[13,54]],44,55);ice([[19,59],[32,58],[31,67],[20,67]],58,67)}});
  ice([[23,31],[49,31],[50,43],[36,56],[22,43]],31,56);poly(g,[[25,33],[36,33],[33,45],[24,42]],'rgba(255,255,255,.6)');
  if(v===0){ice([[27,54],[45,54],[41,64],[31,64]],54,64)}}
 if(v>=1){g.strokeStyle='#1fe4ff';g.lineWidth=v===2?1.6:1.2;g.beginPath();[[[36,34],[31,38],[27,37],[24,42]],[[36,34],[42,37],[45,35],[48,41]],[[36,50],[32,54],[33,60],[29,64]],[[36,50],[40,55],[39,61],[43,64]],[[20,32],[17,37],[20,41]],[[52,32],[55,37],[52,41]]].forEach(p=>p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y)));g.stroke();
  if(v===1){g.globalCompositeOperation='destination-out';poly(g,[[44,31],[49,30],[47,37]],'#000');g.globalCompositeOperation='source-over';poly(g,[[43,31],[50,31],[50,40],[45,38]],'#2a5cc4')}}
 poly(g,[[36,35],[41,41],[36,50],[31,41]],'#e8fbff');poly(g,[[36,38],[38.5,41],[36,46],[33.5,41]],'#4fe8ff');
 return pix(c,g)}
function mkHead(open,v){const[c,g]=mk(48,40);
 mir(g,48,()=>{poly(g,[[18,13],[9,11],[4,6],[2,0],[8,4],[14,6],[19,9]],lg(g,2,0,18,13,['#fff','#7fcaff']));
  poly(g,[[17,18],[8,19],[3,15],[10,14]],'#bfe9ff');poly(g,[[13,19],[5,23],[12,25]],'#e8f8ff')});
 ell(g,24,17,11,9,lg(g,0,8,0,26,['#8fc8ff','#3b7be0']));
 poly(g,[[17,21],[31,21],[29,29],[19,29]],'#3b7be0');
 mir(g,48,()=>{poly(g,[[18,10],[17,3],[22,9]],'#e8f8ff');
  poly(g,[[12,11],[22,14],[22,16],[12,14]],'#0a1030');poly(g,[[14,14],[21,16],[20,18],[14,17]],'#8ff8ff');g.fillStyle='#0a1030';g.fillRect(18,16,1,2)});
 poly(g,[[21,9],[22,0],[24,6],[26,0],[27,9]],'#fff');
 if(v===0){poly(g,[[15,12],[24,7],[33,12],[30,15],[24,12],[18,15]],lg(g,0,7,0,15,['#fff','#8cc4f4']));mir(g,48,()=>poly(g,[[13,16],[17,19],[18,26],[14,23]],'#d8f1ff'))}
 if(v>=1){mir(g,48,()=>poly(g,[[17,10],[12,-1],[20,8]],'#eafaff'));g.strokeStyle='#1fe4ff';g.lineWidth=1.1;g.beginPath();g.moveTo(24,8);g.lineTo(22,13);g.lineTo(25,17);g.moveTo(17,20);g.lineTo(20,24);g.moveTo(31,20);g.lineTo(28,24);g.stroke()}
 if(v===2)mir(g,48,()=>{poly(g,[[14,12],[4,8],[0,-1],[11,7]],'#f4fdff');poly(g,[[20,9],[17,-1],[23,7]],'#8ff4ff')});
 g.fillStyle='#0a1030';g.fillRect(21,23,2,1);g.fillRect(25,23,2,1);
 if(!open){poly(g,[[18,28],[30,28],[28,33],[20,33]],'#2a5cc4');g.fillStyle='#fff';[20,23,25,28].forEach(x=>g.fillRect(x,28,1,2))}
 else{poly(g,[[19,26],[29,26],[28,36],[20,36]],'#0b1a60');poly(g,[[19,26],[20,32],[22,26]],'#fff');poly(g,[[26,26],[28,32],[29,26]],'#fff');
  poly(g,[[18,34],[30,34],[27,39],[21,39]],'#2a5cc4');poly(g,[[21,34],[22,30],[23,34]],'#fff');poly(g,[[25,34],[26,30],[27,34]],'#fff')}
 return pix(c,g)}
const sp=q=>S[q]||(S[q]={wing:mkWing(q-1),body:mkBody(q-1),hc:mkHead(0,q-1),ho:mkHead(1,q-1)});

/* ---------- helpers ---------- */
const shard=(c,x,y,s,r,al=1)=>{c.save();c.translate(x,y);c.rotate(r);c.globalAlpha=al;
 const P=()=>{c.beginPath();c.moveTo(0,-s*1.5);c.lineTo(s*.7,0);c.lineTo(0,s*1.5);c.lineTo(-s*.7,0);c.closePath()};
 P();c.fillStyle=lg(c,0,-s*1.5,0,s*1.5,['#fff','#7fd0ff','#2f63c9']);c.fill();c.strokeStyle='#0a1030';c.lineWidth=2;c.stroke();
 c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.moveTo(0,-s*1.5);c.lineTo(s*.7,0);c.lineTo(0,s*.1);c.closePath();c.fill();c.restore()};
const flake=(c,x,y,r,rot,col,w=2)=>{c.save();c.translate(x,y);c.rotate(rot);c.strokeStyle=col;c.lineWidth=w;c.beginPath();
 for(let i=0;i<6;i++){c.rotate(TAU/6);c.moveTo(0,0);c.lineTo(r,0);c.moveTo(r*.6,0);c.lineTo(r*.82,r*.2);c.moveTo(r*.6,0);c.lineTo(r*.82,-r*.2)}c.stroke();c.restore()};
const crys=(c,x,y,w,h,al=1)=>{if(Math.abs(h)<1)return;c.save();c.globalAlpha=al;const ax=x+w*.12,ay=y-h;
 c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w*.18,y-h*.55);c.lineTo(ax,ay);c.lineTo(x+w*.3,y-h*.6);c.lineTo(x+w/2,y);c.closePath();
 c.fillStyle=lg(c,x,ay,x,y,['#fff','#9ad8ff','#3b7be0']);c.fill();c.strokeStyle='#0a1030';c.lineWidth=2;c.stroke();
 c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(x-w*.18,y-h*.55);c.lineTo(ax,ay);c.lineTo(x+w*.02,y);c.lineTo(x-w/2,y);c.closePath();c.fill();c.restore()};
const rock=(c,x,y,s,rot,seed)=>{c.save();c.translate(x,y);c.rotate(rot);const n=8,pts=[];
 for(let i=0;i<n;i++){const a=i*TAU/n,r=s*(.75+.35*Math.abs(Math.sin(seed*3.1+i*2.3)));pts.push([Math.cos(a)*r,Math.sin(a)*r])}
 c.beginPath();pts.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.closePath();
 c.fillStyle=lg(c,-s,-s,s,s,['#e4f8ff','#6fb4f5','#2a4fb8']);c.fill();c.strokeStyle='#0a1030';c.lineWidth=2.5;c.stroke();
 c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(pts[5][0],pts[5][1]);c.lineTo(pts[6][0],pts[6][1]);c.lineTo(pts[7][0]*.4,pts[7][1]*.4);c.closePath();c.fill();
 c.fillStyle='rgba(10,20,80,.35)';c.beginPath();c.moveTo(pts[1][0],pts[1][1]);c.lineTo(pts[2][0],pts[2][1]);c.lineTo(pts[3][0]*.5,pts[3][1]*.5);c.closePath();c.fill();c.restore()};
const glowDot=(c,x,y,r,col0,col1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col0);g.addColorStop(1,col1);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const mouth=b=>({x:b.x,y:b.y-9});

/* ---------- BOSS ---------- */
// phase 3: thân trong suốt, thấy trái tim băng đang đập và mạch máu lạnh
function heart(c,x,y,tick,a=1){const u=(tick*1.5)%1,beat=1+.24*Math.exp(-u*7)+.14*Math.exp(-Math.abs(u-.28)*14);c.save();c.globalAlpha*=a;c.translate(x,y);
 c.globalCompositeOperation='lighter';glowDot(c,0,0,64*beat,'rgba(150,250,255,.85)','rgba(30,120,255,0)');
 c.strokeStyle='rgba(120,245,255,.8)';c.lineCap='round';for(let i=0;i<8;i++){const an=i*TAU/8+.3,L=52+(i%3)*14;c.lineWidth=3.5;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(an+.5)*L*.5,Math.sin(an+.5)*L*.5,Math.cos(an)*L,Math.sin(an)*L*.9);c.stroke();const p=(u+i*.1)%1;glowDot(c,Math.cos(an)*L*p,Math.sin(an)*L*.9*p,6,'rgba(255,255,255,.95)','rgba(120,240,255,0)')}
 c.globalCompositeOperation='source-over';c.scale(beat,beat);
 c.beginPath();c.moveTo(0,26);c.lineTo(-24,0);c.lineTo(-19,-17);c.lineTo(-8,-20);c.lineTo(0,-10);c.lineTo(9,-20);c.lineTo(20,-16);c.lineTo(24,0);c.closePath();c.fillStyle=lg(c,-20,-20,18,26,['#ffffff','#86f0ff','#1f8cf0','#0a3fae']);c.fill();c.strokeStyle='#eaffff';c.lineWidth=2.5;c.stroke();
 c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(0,-10);c.lineTo(-19,-17);c.lineTo(-24,0);c.lineTo(-6,4);c.closePath();c.fill();c.restore()}
function draw(c,b,tick){
 const q=b.phase||1,s=sp(q),f=b.fr||{},az=f.az,open=(f.br>0&&f.br<1.4)||(az&&az.st==='freeze'),t=b.age;
 if(b.dead<0)return;
 const bob=az?Math.sin(tick*3)*2:Math.sin(t*2)*4,sh=q===3&&!az?3:0,bx=b.x+R(-sh,sh),by=b.y+bob+R(-sh,sh);
 c.save();c.imageSmoothingEnabled=false;
 if(b.dead>0)c.globalAlpha=(Math.floor(tick*20)%2?.45:1)*Math.min(1,b.dead/.6);
 // aura
 c.save();c.globalCompositeOperation='lighter';
 const R0=150+q*14+Math.sin(tick*(2+q*2))*10;glowDot(c,bx,by,R0,['rgba(110,200,255,.28)','rgba(100,160,255,.4)','rgba(190,240,255,.55)'][q-1],'rgba(40,100,255,0)');
 c.restore();
 // vương miện tinh thể (phase 2-3)
 if(q>=2){const n=q===3?12:7;for(let i=0;i<n;i++){const a=i*TAU/n+tick*(q===3?.25:.12),L=(q===3?190:160)+Math.sin(tick*3+i)*10;
  c.save();c.translate(bx,by);c.rotate(a);
  c.beginPath();c.moveTo(80,-11);c.lineTo(L,0);c.lineTo(80,11);c.closePath();c.fillStyle=lg(c,80,0,L,0,['rgba(60,120,240,.7)','rgba(225,248,255,.9)']);c.fill();
  c.strokeStyle='rgba(10,16,48,.8)';c.lineWidth=2;c.stroke();c.restore()}}
 // mảnh băng quay quanh
 const nS=[3,5,8][q-1],sh2=[];for(let i=0;i<nS;i++){const a=tick*(.8+q*.3)+i*TAU/nS;sh2.push([bx+Math.cos(a)*(205+q*10),by+12+Math.sin(a)*72,Math.sin(a),i,a])}
 sh2.filter(o=>o[2]<0).forEach(o=>shard(c,o[0],o[1],8,o[4]*2,.75));
 const parts=cc=>{
  const a=az?.32+Math.sin(tick*2)*.04:.1+Math.sin(t*[2.2,3.3,5][q-1])*[.14,.2,.26][q-1];
  for(const sd of[1,-1]){cc.save();cc.translate(bx-sd*15*K,by+K);cc.scale(sd*K,K);cc.rotate(a);cc.drawImage(s.wing,-60,-38);cc.restore()}
  if(q===3&&cc===c&&!(b.flash>.6)){heart(cc,bx,by+18,tick);cc.save();cc.globalAlpha*=.66;cc.drawImage(s.body,bx-36*K,by-35*K,72*K,70*K);cc.restore();heart(cc,bx,by+18,tick,.55)}else cc.drawImage(s.body,bx-36*K,by-35*K,72*K,70*K);cc.drawImage(open?s.ho:s.hc,bx-24*K,by-34*K,48*K,40*K)};
 parts(c);
 if(b.flash>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=b.flash*.8;parts(c);c.restore()}
 // phát sáng: mắt, lõi, miệng
 c.save();c.globalCompositeOperation='lighter';
 const pu=.75+.25*Math.sin(tick*(4+q*2)),er=10+q*4;
 for(const sd of[-1,1]){glowDot(c,bx+sd*19.5,by-54,er,'rgba(180,255,255,.95)','rgba(0,200,255,0)');
  if(q===3||az){c.strokeStyle='rgba(170,250,255,.65)';c.lineWidth=3;c.beginPath();c.moveTo(bx+sd*19.5,by-54);c.lineTo(bx+sd*52,by-84);c.stroke()}}
 glowDot(c,bx,by+21,(26+q*3)*pu,'rgba(160,255,255,.95)','rgba(40,150,255,0)');
 if(open)glowDot(c,bx,by-9,28,'rgba(200,255,255,.9)','rgba(60,170,255,0)');
 for(let i=0;i<7;i++){const x=bx+Math.sin(i*12.9)*80,y=by+Math.cos(i*7.7)*80,a=Math.max(0,Math.sin(tick*3+i*2)),r=2+a*6;
  c.fillStyle=`rgba(255,255,255,${a})`;c.fillRect(x-r,y-1,r*2,2);c.fillRect(x-1,y-r,2,r*2)}
 c.restore();
 sh2.filter(o=>o[2]>=0).forEach(o=>shard(c,o[0],o[1],10,o[4]*2,1));
 c.restore()}

/* ---------- SKILL 1: ICE BREATH ---------- */
function breath(c,b,SH,tick){const f=b.fr;if(!f||!(f.br>0))return;const m=mouth(b);c.save();c.globalCompositeOperation='lighter';
 if(f.br>1.1){const p=(1.4-f.br)/.3,r=8+p*30;
  glowDot(c,m.x,m.y,r+16,'rgba(255,255,255,.95)','rgba(40,100,255,0)');
  for(let i=0;i<12;i++){const a=tick*9+i*TAU/12,d=(1-p)*95+r*.8;c.fillStyle='#dff6ff';c.fillRect(Math.round((m.x+Math.cos(a)*d)/2)*2,Math.round((m.y+Math.sin(a)*d*.7)/2)*2,4,4)}
  flake(c,m.x,m.y,r,tick*3,'rgba(255,255,255,.95)',3);c.restore();return}
 const al=Math.min(1,(1.1-f.br)*5)*Math.min(1,f.br/.3),dx=SH.x-m.x,dy=SH.y-m.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
 c.globalAlpha=al;
 const cone=(w0,w1,c0,c1)=>{c.fillStyle=lg(c,m.x,m.y,SH.x,SH.y,[c0,c1]);c.beginPath();c.moveTo(m.x+nx*w0,m.y+ny*w0);c.lineTo(SH.x+nx*w1,SH.y+ny*w1);c.lineTo(SH.x-nx*w1,SH.y-ny*w1);c.lineTo(m.x-nx*w0,m.y-ny*w0);c.closePath();c.fill()};
 cone(12,90,'rgba(60,130,255,.55)','rgba(40,100,255,.12)');cone(8,58,'rgba(140,210,255,.7)','rgba(100,180,255,.22)');cone(4,26,'rgba(255,255,255,.95)','rgba(200,235,255,.45)');
 for(let i=0;i<60;i++){const u=(tick*(1.1+i%5*.3)+i*.381)%1,w=(8+82*u)*Math.sin(i*7.31),x=m.x+ux*L*u+nx*w,y=m.y+uy*L*u+ny*w,z=2+i%4*2;
  if(i%6===0)flake(c,x,y,5+i%3*3,tick*2+i,'rgba(235,250,255,.95)',2);
  else if(i%4===0)shard(c,x,y,z+2,Math.atan2(uy,ux)+1.57,.9);
  else{c.fillStyle=i%3?'#e8f8ff':'#7fd0ff';c.fillRect(Math.round(x/2)*2,Math.round(y/2)*2,z,z)}}
 if(f.br<.9){const h=Math.min(1,(.9-f.br)/.5);c.strokeStyle=`rgba(210,245,255,${1-h})`;c.lineWidth=5*(1-h)+1;c.beginPath();c.arc(SH.x,SH.y,24+h*70,0,TAU);c.stroke();
  for(let i=0;i<10;i++){const a=i*TAU/10+.3;c.save();c.translate(SH.x,SH.y);c.rotate(a);c.fillStyle=`rgba(225,248,255,${.9*(1-h*.6)})`;
   c.beginPath();c.moveTo(22,-6);c.lineTo(34+(i%3)*14+h*14,0);c.lineTo(22,6);c.closePath();c.fill();c.restore()}}
 c.restore()}
function shipFrost(c,SH,slow,tick){if(!(slow>0))return;const x=SH.x,y=SH.y;c.save();c.globalAlpha=Math.min(1,slow*2);
 c.fillStyle=lg(c,x-30,y-36,x+30,y+30,['rgba(230,250,255,.5)','rgba(110,190,255,.28)']);c.fillRect(x-30,y-36,60,66);
 c.strokeStyle='#e4f8ff';c.lineWidth=2;c.strokeRect(x-30,y-36,60,66);
 crys(c,x-20,y-36,14,22);crys(c,x+2,y-36,16,30);crys(c,x+22,y-36,11,17);crys(c,x-30,y+14,10,-16);crys(c,x+30,y+10,10,-14);
 c.strokeStyle='#bfe9ff';c.lineWidth=4;c.beginPath();c.arc(x,y-6,46,-1.57,-1.57+TAU*Math.min(1,slow/3.5));c.stroke();
 flake(c,x,y-64,9,tick*2,'#e8f8ff',2.5);c.restore()}

/* ---------- SKILL 2: FROZEN STORM ---------- */
function storm(c,b,tick,W,H,layer){const bx=b.x,by=b.y+10;c.save();
 if(layer==='back'){
  c.fillStyle='rgba(150,200,255,.07)';c.fillRect(0,0,W,H);
  c.fillStyle=(()=>{const g=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.9);g.addColorStop(0,'rgba(80,150,255,0)');g.addColorStop(1,'rgba(90,160,255,.32)');return g})();c.fillRect(0,0,W,H);
  c.globalCompositeOperation='lighter';c.lineWidth=3;
  for(let j=0;j<4;j++){c.strokeStyle=`rgba(${150+j*20},${210+j*10},255,${.5-j*.08})`;for(let s=0;s<3;s++){const a0=tick*(j%2?1.6:-1.3)+s*TAU/3+j;c.beginPath();c.ellipse(bx,by,300-j*45,95-j*16,0,a0,a0+1.5);c.stroke()}}
  c.globalCompositeOperation='source-over';
  for(let i=0;i<90;i++){const l=i%3,sp=[260,420,640][l],m=W+160,x=(((i*131.7-tick*sp*.55)%m)+m)%m-40,y=(i*53.3+tick*sp)%H,len=[10,18,30][l];
   c.strokeStyle=`rgba(235,248,255,${[.35,.5,.75][l]})`;c.lineWidth=[2,2,3][l];c.beginPath();c.moveTo(x,y);c.lineTo(x+len*.55,y-len);c.stroke()}}
 for(let i=0;i<9;i++){const a=tick*.8+i*TAU/9,d=Math.sin(a),front=d>=0;if((layer==='front')!==front)continue;
  const x=bx+Math.cos(a)*(285-(i%3)*30),y=by+d*(90+(i%3)*10),s=(14+(i%3)*6)*(.8+.3*d),vx=-d*285*.08,vy=Math.cos(a)*90*.08;
  c.strokeStyle=lg(c,x,y,x-vx*8,y-vy*8,['rgba(220,245,255,.7)','rgba(120,190,255,0)']);c.lineWidth=s;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x-vx*8,y-vy*8);c.stroke();
  rock(c,x,y,s,tick*1.5+i,i)}
 if(layer==='front')for(let i=0;i<5;i++){const m=W+200,x=(((i*211-tick*(380+i*60))%m)+m)%m-60,y=(i*131+tick*(240+i*40))%H;flake(c,x,y,14+i*3,tick*2+i,'rgba(245,252,255,.55)',3)}
 c.restore()}

/* ---------- SKILL 3: ABSOLUTE ZERO ---------- */
function sigil(c,x,y,r,tick,spd,al){c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
 glowDot(c,0,0,r,`rgba(120,210,255,${.28*al})`,'rgba(60,120,255,0)');c.globalAlpha=al*.9;c.strokeStyle='#8fe0ff';c.lineWidth=3;
 c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.lineWidth=2;c.beginPath();c.arc(0,0,r*.86,0,TAU);c.stroke();
 c.save();c.rotate(tick*.5*spd);c.beginPath();for(let i=0;i<36;i++){c.rotate(TAU/36);c.moveTo(r*.86,0);c.lineTo(r*(i%3?.93:.99),0)}c.stroke();c.restore();
 c.rotate(-tick*.7*spd);for(let t=0;t<2;t++){c.beginPath();for(let i=0;i<3;i++){const a=i*TAU/3+t*TAU/6;c.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8)}c.closePath();c.stroke()}
 c.beginPath();c.arc(0,0,r*.42,0,TAU);c.stroke();flake(c,0,0,r*.36,tick*spd*.8,'#e4f8ff',3);c.restore()}
const spear=(c,x,y,ang,tick)=>{c.save();c.translate(x,y);c.rotate(ang);
 c.fillStyle=lg(c,-90,0,-10,0,['rgba(120,200,255,0)','rgba(210,245,255,.65)']);c.fillRect(-90,-5,80,10);
 c.beginPath();c.moveTo(38,0);c.lineTo(-6,10);c.lineTo(-26,0);c.lineTo(-6,-10);c.closePath();c.fillStyle=lg(c,-26,0,38,0,['#2f63c9','#9ad8ff','#fff']);c.fill();c.strokeStyle='#0a1030';c.lineWidth=2.5;c.stroke();
 ln(c,[-20,0],[32,0],'rgba(255,255,255,.8)',1.5);c.restore()};
function zero(c,b,SH,a,tick,W,H,WALL,layer){if(!a)return;const fr=a.st==='freeze',k=fr?1-a.t/3:1,e=1-Math.pow(1-k,3),p=fr?0:1-a.t/a.limit;c.save();
 if(layer==='back'){
  c.fillStyle=fr?`rgba(150,215,255,${.08+.22*e})`:'rgba(90,150,255,.12)';c.fillRect(0,0,W,H);
  const r=fr?60+190*e:250+Math.sin(tick*12)*6;sigil(c,b.x,b.y+10,r,tick,fr?1:2.4,fr?e:1);
  if(!fr){c.strokeStyle='#ffc24b';c.lineWidth=5;c.beginPath();c.arc(b.x,b.y+10,r+14,-1.57,-1.57+TAU*Math.max(0,a.t/a.limit));c.stroke()}
  for(let i=0;i<18;i++){const h=(40+(i*37)%80)*e+(fr?0:Math.sin(tick*6+i)*3);crys(c,i*W/17,WALL+8,28+(i*13)%22,h)}
  for(let i=0;i<14;i++)crys(c,i*W/13+14,0,22+(i*11)%16,-(14+(i*29)%40)*e,.9)}
 else{
  const x=SH.x,y=SH.y;
  if(!fr){const y0=b.y+70;for(const s of a.sh){const sx=s.x0+(s.x1-s.x0)*p,sy=y0+(SH.y-20-y0)*p;spear(c,sx,sy,Math.atan2(SH.y-20-y0,s.x1-s.x0),tick)}
   const g=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.85);g.addColorStop(0,'rgba(255,40,60,0)');g.addColorStop(1,`rgba(255,40,60,${.12+.3*p})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
  c.fillStyle=lg(c,x-32,y-38,x+32,y+34,['rgba(225,250,255,.62)','rgba(110,190,255,.5)']);c.fillRect(x-32,y-38,64,70);
  c.strokeStyle='#e8f8ff';c.lineWidth=3;c.strokeRect(x-32,y-38,64,70);
  crys(c,x-19,y-38,16,26*e);crys(c,x+4,y-38,20,38*e);crys(c,x+23,y-38,12,20*e);
  c.strokeStyle='#0b2a66';c.lineWidth=2;for(let i=0;i<(fr?0:a.ci);i++){c.beginPath();c.moveTo(x-24+i*20,y-36);c.lineTo(x-14+i*20,y-8);c.lineTo(x-26+i*18,y+28);c.stroke()}
  if(fr){c.strokeStyle=`rgba(225,247,255,${.5+.4*e})`;c.lineWidth=14*e+2;c.strokeRect(7,7,W-14,H-14)}}
 c.restore()}

return{draw,breath,shipFrost,storm,zero,mouth}})();
(function(){const c=document.createElement('canvas');c.width=520;c.height=340;FTY.draw(c.getContext('2d'),{x:260,y:170,phase:1,age:0,flash:0,dead:0,fr:{}},0);SPRD.b6=c.toDataURL()})();
// ===== FROST TYRANT =====
const RL=.9,bad=()=>{inp.classList.remove('bad');void inp.offsetWidth;inp.classList.add('bad')};
function bossSubmit(v){const b=G.boss;if(!b.fr||b.intro>0||b.hp<=0)return false;
  if(G.azf>0||G.reload>0){bad();float(G.azf>0?'Bị đóng băng!':'Đang nạp đạn...',SH.x,SH.y-60,'#7fd0ff');return true}
  if(b.fr.sp&&FSK.submit(v))return true;
  if(!(b.cur&&b.cur.v.keys.includes(v))){const hit=M.filter(m=>!m.lock&&m.v.keys.includes(v)).sort((p,q)=>q.y-p.y)[0];
    if(hit){hit.lock=true;B.push({x:SH.x,y:SH.y-26,t:hit,tr:[]});G.rec=1;G.mz=.12;inp.value='';FSK.heat(.1);if(G.slow>0)G.reload=RL;return true}}
  if(!b.cur){G.combo=0;bad();return true}
  return false}
function startAZ(){const b=G.boss,f=b.fr;f.sp=null;f.az={st:'freeze',t:3,limit:16*dif().bossT,ci:0,ch:[],sh:[]};f.br=0;G.azf=3;G.slow=0;G.reload=0;BO=[];
  shake=12;G.white=.6;inp.placeholder='Bị đóng băng...';
  for(let i=0;i<3;i++)RG.push({x:b.x,y:b.y,l:.6+i*.2,t:.6+i*.2,c:'150,220,255'})}
function azBreakStart(a){const b=G.boss,s=G.pool.filter(v=>v.len<=7),pl=(s.length>=6?s:G.pool).slice();
  while(a.ch.length<3&&pl.length)a.ch.push(pl.splice(Math.floor(Math.random()*pl.length),1)[0]);
  for(let i=0;i<7;i++)a.sh.push({x0:b.x+rnd(-70,70),x1:60+i*(W-120)/6});
  a.st='break';a.t=a.limit;G.azf=0;b.cur={v:a.ch[0],h:hint(a.ch[0].en,.4)};
  inp.value='';inp.placeholder='Gõ chuỗi từ để phá băng!';shake=10;G.white=.5;
  }
function azFinish(){const b=G.boss,f=b.fr;f.az=null;f.azcd=22*dif().bossA;f.ic=Math.max(f.ic,4);G.azf=0;
  inp.placeholder='Gõ đáp án để tấn công Boss';inp.value='';if(b.hp>0)nextQ()}
function azAnswer(v){const b=G.boss,a=b.fr.az;if(a.st!=='break')return;
  if(a.ch[a.ci].keys.includes(v)){
    B.push({x:SH.x,y:SH.y-26,t:b,tr:[]});G.rec=1;G.mz=.12;inp.value='';
    G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=10*mult();G.score+=p;gainXP(p);hud();
    a.ci++;shake=Math.max(shake,5);burst(SH.x,SH.y-20,'200,240,255');
    if(a.ci>=3){b.hp-=100/b.Q*ABL.bossMul();b.qi=Math.min(b.Q,b.qi+1);G.kills++;G.white=1;shake=16;
      float('PHẢN CÔNG! Boss -'+Math.round(100/b.Q)+' HP',W/2,H/2-40,'#ffc24b');
      for(let i=0;i<4;i++){RG.push({x:SH.x,y:SH.y,l:.5+i*.12,t:.5+i*.12,c:'150,220,255'});boom(SH.x+rnd(-40,40),SH.y+rnd(-30,10),true)}
      azFinish()}
    else b.cur={v:a.ch[a.ci],h:hint(a.ch[a.ci].en,.4)}
  }else{G.combo=0;b.wrong++;miss(b.cur&&b.cur.v);hud();bad();inp.select()}}
function frostUpdate(dt){
  const b=G.boss,f=b.fr,q=b.phase;
  G.slow=Math.max(0,G.slow-dt);G.reload=Math.max(0,G.reload-dt);
  if(!f.az&&q===3){f.azcd-=dt;if(f.azcd<=0)startAZ()}
  const a=f.az;
  if(a){
    if(a.st==='freeze'){a.t-=dt;G.azf=Math.max(0,a.t);if(Math.random()<.4)P.push({x:rnd(0,W),y:rnd(0,H),vx:0,vy:rnd(10,40),l:.8,t:.8,c:'200,240,255',s:rnd(3,6),k:'f'});if(a.t<=0)azBreakStart(a)}
    else{a.t-=dt;
      if(a.t<=0){miss(b.cur&&b.cur.v);if(!ABL.guard()){G.hearts-=2;G.combo=0;G.flash=1;boom(SH.x,SH.y,true);float('-2 máu',SH.x,SH.y-50,'#ff6b6b');hud();}
        if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return true}swapQ();azFinish()}}
    return true}
  {const z=FSK.tick(dt);if(z)return true}
  if(f.br>0){f.br-=dt;
    if(f.br<=.9&&!f.hit){f.hit=true;FSK.heat(-.35);G.reload=0;float('Lạnh buốt!',SH.x,SH.y-70,'#7fd0ff');shake=Math.max(shake,6);burst(SH.x,SH.y,'127,208,255')}
    if(f.br<1.1&&f.br>0){const mx=b.x,my=b.y-9;for(let i=0;i<3;i++)P.push({x:mx+rnd(-18,18),y:my,vx:(SH.x-mx)/.5+rnd(-70,70),vy:(SH.y-my)/.5+rnd(-70,70),l:.5,t:.5,c:'190,235,255',s:rnd(4,9),k:'f'})}}
  else{f.ic-=dt;if(f.ic<=0&&!(q===3&&f.azcd<3)){f.br=1.4;f.hit=false;f.ic=[11,16,16][q-1]*dif().bossA;}}
  if(q===2){f.st-=dt;if(f.st<=0&&M.length<3){spawnMeteor({speed:(34+rnd(0,8))*dif().speed,ratio:.65,maxLen:7});f.st=4.5*dif().bossA}}
  return false}
function drawFrostFx(){
  const b=G.boss,f=b.fr,a=f.az,q=b.phase;if(b.intro>0||b.hp<=0||b.dead>0)return;
  ctx.save();ctx.textAlign='center';
  FTY.breath(ctx,b,SH,tick);
  if(G.slow>0){const g=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.85);g.addColorStop(0,'rgba(120,200,255,0)');g.addColorStop(1,'rgba(120,200,255,.35)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(!a)FTY.shipFrost(ctx,SH,G.slow,tick);
    }
  if(G.reload>0){ctx.fillStyle='#000';ctx.fillRect(SH.x-32,SH.y-52,64,10);ctx.fillStyle='#7fd0ff';ctx.fillRect(SH.x-30,SH.y-50,60*(1-G.reload/RL),6)}
  if(!a)FSK.front(ctx,b);
  if(a){FTY.zero(ctx,b,SH,a,tick,W,H,WALL,'front');ctx.textAlign='center';
    if(a.st==='freeze'){ctx.fillStyle='#d5f1ff';ctx.font='700 16px "Be Vietnam Pro",sans-serif';ctx.fillText('❄ Bị đóng băng · '+Math.max(0,a.t).toFixed(1)+'s',W/2,444)}
    else{for(let i=0;i<3;i++){const x=W/2+(i-1)*44-14,done=i<a.ci;ctx.fillStyle=done?'#7fd0ff':'rgba(22,16,60,.9)';ctx.fillRect(x,252,28,28);ctx.strokeStyle=i===a.ci?'#ffc24b':'#7fd0ff';ctx.lineWidth=3;ctx.strokeRect(x,252,28,28);
        if(done){ctx.fillStyle='#0b0d1d';ctx.font='800 18px "Be Vietnam Pro",sans-serif';ctx.fillText('✓',x+14,273)}}
      ctx.fillStyle='#ffd5d5';ctx.font='700 16px "Be Vietnam Pro",sans-serif';ctx.fillText('Phá băng trong '+Math.max(0,a.t).toFixed(1)+'s',W/2,444)}}
  ctx.restore()}
