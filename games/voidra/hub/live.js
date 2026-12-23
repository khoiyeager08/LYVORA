// ===== Bìa động của VOIDRA =====
// Vẽ bằng chính hàm của game (VART: tay và con mắt Vorath, SHIPFX: phi thuyền, WPN: đạn). Khung này trong suốt và lớn hơn thẻ game,
// nên bàn tay thò được ra ngoài ảnh. Website gọi window.LIVE (xem js/features/games/live.js): geo, on, off, move, still.
window.LIVE=(()=>{
const A=VART,{TAU,cl,lerp,eo,io,rn}=A,cv=document.getElementById('c'),g=cv.getContext('2d');
let G=null,on=false,raf=0,last=0,T=0,k=0,host={},bg=null,skin=null,mx=0,my=0,hasM=0;
let gx=0,gy=0,tx=0,ty=0,nextLook=0,lid=0,blinkAt=2.4,cracks=[],planted={},hit=0,shot=[],nextShot=.4,glass=0,slow=.016;
const SHIP='x_hac',mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return[c,c.getContext('2d')]};
const add=(c,f)=>{c.save();c.globalCompositeOperation='lighter';f();c.restore()};

// ----- khung cảnh cố định: da đá nứt quanh mắt, vẽ một lần cho mỗi kích thước -----
function build(){
  const{w,h}=G.img,d=G.dpr,s=h/520;[bg]=mk(w*d,h*d);const c=bg.getContext('2d');c.scale(d,d);
  c.fillStyle='#0b0613';c.fillRect(0,0,w,h);
  // phiến giáp: ô lục giác méo, sáng dần về phía mắt
  const ex=G.fx*w,ey=.46*h,cs=58*s,cols=Math.ceil(w/cs)+3,rows=Math.ceil(h/(cs*.8))+3,V=(i,j)=>[(i-1+(j&1)*.5+(rn(i*7.1+j*3.3)-.5)*.55)*cs,(j-1+(rn(i*2.7+j*9.1)-.5)*.55)*cs*.8];
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const a=V(i,j),b=V(i+1,j),e=V(i+(j&1),j+1),f=V(i+(j&1)+1,j+1);
    for(const P of[[a,b,e],[b,f,e]]){const x=(P[0][0]+P[1][0]+P[2][0])/3,y=(P[0][1]+P[1][1]+P[2][1])/3,dx=(x-ex)/(w*.5),dy=(y-ey)/(h*.62),q=Math.hypot(dx,dy),n=rn(i*5+j*11+(P[1]===b?0:3)),l=cl(1.25-q)*(.35+n*.65);
      c.fillStyle=`rgb(${10+l*62|0},${6+l*22|0},${18+l*40|0})`;c.beginPath();P.forEach(([X,Y],z)=>z?c.lineTo(X,Y):c.moveTo(X,Y));c.closePath();c.fill();
      c.strokeStyle='rgba(3,1,6,.9)';c.lineWidth=2.4*s;c.stroke();
      if(n>.35){c.strokeStyle=`rgba(255,190,150,${.16*l})`;c.lineWidth=1*s;c.beginPath();c.moveTo(P[0][0]+2*s,P[0][1]+2*s);c.lineTo(P[1][0]-2*s,P[1][1]+2*s);c.stroke()}}}
  // khe nứt cháy âm ỉ toả ra từ hốc mắt
  add(c,()=>{for(let i=0;i<26;i++){const a=i*TAU/26+(rn(i)-.5)*.2;let x=ex+Math.cos(a)*w*.36,y=ey+Math.sin(a)*h*.4,an=a;const P=[[x,y]];for(let j=0;j<7;j++){an=a+(rn(i*9+j)-.5)*1.5;x+=Math.cos(an)*(16+rn(i+j)*26)*s;y+=Math.sin(an)*(16+rn(i+j)*26)*s;P.push([x,y])}
    for(const[lw,col]of[[9,'rgba(255,60,20,.10)'],[3.4,'rgba(255,110,40,.30)'],[1.2,'rgba(255,214,150,.75)']]){c.lineWidth=lw*s;c.strokeStyle=col;c.lineJoin='round';A.path(c,P);c.stroke()}}});
  const v=c.createRadialGradient(ex,ey,h*.35,ex,ey,Math.max(w*.62,h));v.addColorStop(0,'rgba(3,2,8,0)');v.addColorStop(1,'rgba(3,2,8,.93)');c.fillStyle=v;c.fillRect(0,0,w,h);
}

// ----- con mắt -----
function eyePath(c,x,y,rx,ry,o){const u=ry*o,b=ry*.86*o;c.beginPath();c.moveTo(x-rx,y+ry*.1);c.bezierCurveTo(x-rx*.62,y-u*.75,x-rx*.3,y-u*1.12,x+rx*.04,y-u*1.1);c.bezierCurveTo(x+rx*.42,y-u*1.08,x+rx*.72,y-u*.55,x+rx,y-ry*.12);c.bezierCurveTo(x+rx*.66,y+b*.75,x+rx*.34,y+b*1.08,x,y+b*1.08);c.bezierCurveTo(x-rx*.4,y+b*1.08,x-rx*.7,y+b*.62,x-rx,y+ry*.1);c.closePath()}
const edge=(x,y,rx,ry,o,u,up)=>{   // điểm trên mí để cắm gai
  const U=ry*o,b=ry*.86*o,B=up?[[x-rx,y+ry*.1],[x-rx*.62,y-U*.75],[x-rx*.3,y-U*1.12],[x+rx*.04,y-U*1.1],[x+rx*.42,y-U*1.08],[x+rx*.72,y-U*.55],[x+rx,y-ry*.12]]:[[x-rx,y+ry*.1],[x-rx*.7,y+b*.62],[x-rx*.4,y+b*1.08],[x,y+b*1.08],[x+rx*.34,y+b*1.08],[x+rx*.66,y+b*.75],[x+rx,y-ry*.12]];
  const z=u<.5?0:3,t=u<.5?u*2:u*2-1,m=1-t,[p,q,r,s]=B.slice(z,z+4),f=j=>m*m*m*p[j]+3*m*m*t*q[j]+3*m*t*t*r[j]+t*t*t*s[j];return[f(0),f(1)]};
function eye(c,w,h,s){
  const x=G.fx*w,y=.46*h,rx=Math.min(w*.47,h*.86),ry=h*.47,o=cl(lid,.02,1.12),R=h*.52;
  c.save();eyePath(c,x,y,rx,ry,o);c.clip();
  const q=c.createRadialGradient(x,y,R*.6,x,y,rx);q.addColorStop(0,'#5a0a14');q.addColorStop(.6,'#2a0510');q.addColorStop(1,'#090208');c.fillStyle=q;c.fillRect(x-rx,y-ry*1.2,rx*2,ry*2.5);
  // mạch máu bò từ khoé mắt vào
  c.lineCap='round';for(let i=0;i<22;i++){const d=i%2?1:-1,y0=y+(rn(i)-.5)*ry*.7;let X=x+d*rx,Y=y0;c.strokeStyle=`rgba(255,${40+i*3},50,${.22+.16*Math.sin(T*3+i)*k})`;c.lineWidth=(2.6-i%5*.35)*s;c.beginPath();c.moveTo(X,Y);for(let j=0;j<5;j++){X-=d*rx*(.07+rn(i+j)*.05);Y+=(rn(i*3+j)-.5)*26*s;c.lineTo(X,Y)}c.stroke()}
  const X=x+gx*rx*.34,Y=y+gy*ry*.3,fx=1-Math.abs(gx)*.13,fy=1-Math.abs(gy)*.1;
  add(c,()=>A.glow(c,X,Y,R*1.5,'255,80,30',.4+.2*k));
  c.save();c.translate(X,Y);c.scale(fx,fy);c.rotate(.4+T*.06);c.drawImage(A.iris(),-R,-R,R*2,R*2);c.restore();
  // vòng cơ mống mắt co giãn theo nhịp
  add(c,()=>{for(let i=0;i<3;i++){const u=(T*.45+i/3)%1;A.ring(c,X,Y,lerp(R*.95,R*.24,u)*fx,'255,190,110',(4*u+1)*s,.5*Math.sin(u*Math.PI)*k)}A.glow(c,X,Y,R*.5,'255,214,120',.55)});
  // con ngươi: khe dọc, giãn khi nhìn gần, mép rung
  const pw=R*(.1+.075*k*(.6+.4*Math.sin(T*1.7))+.05*hit),ph=R*.68;c.save();c.translate(X,Y);c.rotate(gx*.12);c.fillStyle='#030005';c.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,j=1+.018*Math.sin(i*2+T*8)*k,ca=Math.cos(a),sa=Math.sin(a);c.lineTo(Math.sign(ca)*Math.pow(Math.abs(ca),1.25)*pw*j,sa*ph*j)}c.fill();
  add(c,()=>{c.strokeStyle='rgba(255,235,170,.85)';c.lineWidth=2*s;c.stroke()});c.restore();
  const sh=c.createLinearGradient(0,y-ry*1.1*o,0,y-ry*.2*o);sh.addColorStop(0,'rgba(2,0,6,.92)');sh.addColorStop(1,'rgba(2,0,6,0)');c.fillStyle=sh;c.fillRect(x-rx,y-ry*1.2,rx*2,ry*1.4);
  // ánh ướt trên giác mạc, hơi trôi ngược hướng nhìn
  const hx=X-R*(.3+gx*.08),hy=Y-R*(.34+gy*.06);add(c,()=>{A.glow(c,hx,hy,R*.2,'255,236,214',.5);A.glow(c,X+R*.27,Y+R*.34,R*.13,'255,200,170',.32)});c.fillStyle='#fffaf2';c.beginPath();c.ellipse(hx,hy,R*.045,R*.026,-.6,0,TAU);c.fill();c.restore();
  // viền mí và hàng gai xương
  c.lineJoin='round';eyePath(c,x,y,rx,ry,o);c.strokeStyle='#050209';c.lineWidth=20*s;c.stroke();c.strokeStyle='#3a1a2c';c.lineWidth=11*s;c.stroke();c.strokeStyle='rgba(255,140,90,.55)';c.lineWidth=2*s;c.stroke();
  for(const up of[0,1])for(let i=0;i<17;i++){const u=(i+.5)/17,[px,py]=edge(x,y,rx,ry,o,u,up),d=up?-1:1,L=(up?34:22)*s*(.6+Math.sin(u*Math.PI)*.8)*(1+.08*Math.sin(T*2+i)),lean=(u-.5)*44*s,b=8*s;
    const gr=c.createLinearGradient(px,py,px+lean,py+d*L);gr.addColorStop(0,'#2b1b2c');gr.addColorStop(.5,'#a48f7d');gr.addColorStop(1,'#fff1d8');c.fillStyle=gr;c.strokeStyle='#07030a';c.lineWidth=1.8*s;c.beginPath();c.moveTo(px-b,py);c.quadraticCurveTo(px-b*.2+lean*.4,py+d*L*.6,px+lean,py+d*L);c.quadraticCurveTo(px+b*.9+lean*.3,py+d*L*.5,px+b,py);c.closePath();c.fill();c.stroke()}}

// ----- bàn tay -----
// Mỗi tay bám một mép. rot: hướng ngón chỉ ra ngoài. Ngón vươn ra, bấu xuống rồi kéo về, lệch nhịp nhau.
const CY=2.9;   // một nhịp giật
function hands(){const{w,h}=G.img,s=cl(h/520,.42,1.05)*1.12;
  return[{id:0,x:w-4*s,y:h*(G.stacked?.3:.25),rot:Math.PI/2,s:s*(G.stacked?.74:1),flip:false,ph:0,from:[w*.8,h*1.2]},
         {id:1,x:w*(G.stacked?.3:G.hx),y:h-4*s,rot:Math.PI,s:s*(G.stacked?1.15:G.text?.62:.86),flip:false,ph:.5,from:[-w*.06,h*.52]}]}
function pose(H){   // k: 0 mới thò đầu vuốt, 1 vươn hết cỡ
  const c=((T/CY+H.ph)%1+1)%1,pull=k*(c<.55?eo(c/.5):1-io((c-.55)/.45)),haul=k*(c>.55&&c<.8?Math.sin((c-.55)/.25*Math.PI):0),D=[],tips=[];
  [[-43,-.30,.86],[-15,-.09,1.05],[14,.08,1.0],[41,.27,.82]].forEach(([kx,a,l],i)=>{
    const c1=((T/CY+H.ph-i*.055)%1+1)%1,ex=c1<.5?eo(c1/.45):1-io((c1-.5)/.5),e=lerp(.33,.74+.62*ex,k)*l,arch=lerp(.5,1-.55*ex,k),w=Math.sin(T*2.2+i*1.3)*.03*k,an=a*(1+.25*k)+w,L=132*e;
    const P=u=>[kx+Math.sin(an)*L*u+Math.sign(a)*Math.sin(u*Math.PI)*10*arch,8-Math.cos(an)*L*u];
    const r=17-(i===3?2:0);D.push([[kx,14,r],[...P(.27),r*(1.04+.1*arch)],[...P(.54),r*.86],[...P(.77),r*.68],[...P(1.05),1]]);tips.push({p:P(1.05),c:c1})});
  const te=lerp(.5,1,k),TH=[[-52,34,17],[-76,16,16],[-92,-6*te,12],[-98,-24*te,8],[-94,-54*te,1]];
  return{D,TH,tips,pull,haul}}
const toW=(H,[x,y])=>{const c=Math.cos(H.rot),s=Math.sin(H.rot),X=x*(H.flip?-1:1)*H.s,Y=y*H.s;return[H.x+X*c-Y*s,H.y+X*s+Y*c]};
function arm(c,H){const{h}=G.img,[x0,y0]=H.from,s=H.s,nx=Math.sin(H.rot),ny=-Math.cos(H.rot);   // cẳng tay từ bóng tối trong ảnh ra tới mép
  const wx=H.x-nx*32*s,wy=H.y-ny*32*s,mx_=lerp(x0,wx,.55)-nx*70*s,my_=lerp(y0,wy,.5)-ny*70*s;A.forearm(c,[[wx,wy,35*s],[lerp(mx_,wx,.45),lerp(my_,wy,.45),42*s],[mx_,my_,50*s],[x0,y0,62*s]],.25+.35*k,T)}
function hand(c,H,P){   // vẽ bóng đổ rồi tới bàn tay
  A.hand(c,H.x,H.y,H.s,H.rot,.5,T,{flip:H.flip,arm:0,pose:'rim',hot:.2+.5*k,D:P.D,TH:P.TH})}
function shade(c,H,P){c.save();c.lineCap='round';c.lineJoin='round';for(const[lw,a]of[[40,.05],[30,.06],[20,.08]]){c.strokeStyle=`rgba(5,2,14,${a})`;c.lineWidth=lw*H.s;for(const F of P.D){c.beginPath();F.forEach((q,i)=>{const[x,y]=toW(H,q);i?c.lineTo(x+3*H.s,y+6*H.s):c.moveTo(x+3*H.s,y+6*H.s)});c.stroke()}}c.restore()}

// ----- vết nứt ngoài ảnh: toả từ chỗ vuốt bấu -----
function crackAt(x,y,dir,seed){const s=cl(G.img.h/520,.5,1),B=[];const n=5;for(let i=0;i<n;i++){let a=dir+(i-(n-1)/2)*.62+(rn(seed+i)-.5)*.5,X=x,Y=y;const P=[[X,Y]],m=3+(rn(seed+i*3)*4|0);for(let j=0;j<m;j++){a+=(rn(seed+i*7+j)-.5)*1.1;const L=(9+rn(seed+i+j*5)*22)*s;X+=Math.cos(a)*L;Y+=Math.sin(a)*L;P.push([X,Y])}B.push(P)}
  cracks.push({B,t:0,x,y});if(cracks.length>16)cracks.shift()}
function drawCracks(c){for(const q of cracks){const u=eo(q.t/.18),a=k*cl(1-(q.t-6)/3);if(a<=0)continue;for(const P of q.B){const n=Math.max(1,Math.ceil((P.length-1)*u));
  c.lineJoin='bevel';c.lineCap='butt';for(let j=0;j<n;j++){const w=(1-j/P.length)*4.4;for(const[dx,lw,col]of[[1.4,w,`rgba(255,255,255,${(G.dark?.1:.8)*a})`],[0,w,`rgba(12,5,26,${.92*a})`],[0,w*.4,`rgba(255,122,52,${(.95-.1*cl(q.t))*a})`]]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(P[j][0]+dx,P[j][1]+dx);c.lineTo(P[j+1][0]+dx,P[j+1][1]+dx);c.stroke()}}}
  if(q.t<.35)add(c,()=>A.glow(c,q.x,q.y,60*(1-q.t)*cl(G.img.h/520,.4,1),'255,140,60',.7*(1-q.t/.35)*k))}}

// kính của khung ảnh rạn dần từ hai chỗ nắm
const GL=(()=>{const B=[];for(let j=0;j<2;j++)for(let i=0;i<9;i++){const P=[[0,0]];let a=(i/9-.5)*2.9,x=0,y=0;for(let q=0;q<7;q++){a+=(rn(i*13+q+j*50)-.5)*.8;const L=.045+rn(i+q*3+j*9)*.07;x+=Math.cos(a)*L;y+=Math.sin(a)*L;P.push([x,y])}B.push([j,P])}return B})();
function drawGlass(c,HH){if(glass<=.01)return;const h=G.img.h;c.save();c.lineJoin='round';for(const[j,P]of GL){const H=HH[j],a=H.rot+Math.PI/2,n=1+(P.length-2)*glass,cs=Math.cos(a),sn=Math.sin(a);c.beginPath();P.forEach(([x,y],i)=>{if(i>n)return;const X=H.x+(x*cs-y*sn)*h,Y=H.y+(x*sn+y*cs)*h;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.strokeStyle=`rgba(255,240,225,${.75*glass})`;c.lineWidth=1.3;c.stroke();c.strokeStyle=`rgba(0,0,0,${.6*glass})`;c.lineWidth=.8;c.translate(1.2,1.2);c.stroke();c.translate(-1.2,-1.2)}c.restore()}

function rounded(c,w,h){const[a,b,d,e]=G.rad;c.beginPath();c.moveTo(a,0);c.lineTo(w-b,0);c.arcTo(w,0,w,b,b);c.lineTo(w,h-d);c.arcTo(w,h,w-d,h,d);c.lineTo(e,h);c.arcTo(0,h,0,h-e,e);c.lineTo(0,a);c.arcTo(0,0,a,0,a);c.closePath()}

function ship(c,w,h,s){const x=G.fx*w+Math.sin(T*1.3)*8*s*k,y=h*.775+Math.sin(T*2.1)*5*s*k,z=h*.36;
  add(c,()=>{A.glow(c,x,y,h*.46,'70,140,255',.42);A.glow(c,x,y,h*.2,'190,230,255',.35)});
  for(const b of shot){const q=2*s;c.save();c.translate(b.x,b.y);c.scale(q,q);c.translate(-b.x,-b.y);WPN.bullet(c,SHIP,{x:b.x,y:b.y,a:-Math.PI/2,tr:Array.from({length:7},(_,i)=>[b.x,b.y+(7-i)*9])},T);c.restore()}
  SHIPFX.draw(c,SHIP,x,y,z,2.2+T,{moving:.3*k,tilt:Math.sin(T*1.3)*.1*k});return[x,y-z*.5]}

function step(dt){
  T+=dt*(on||k>0?1:0);k=cl(k+(on?dt/.55:-dt/.45));hit=Math.max(0,hit-dt*3);glass=lerp(glass,on?cl(k*.35+.65*cl((T-(G.t0||0))/5)):0,dt*2.5);
  // mắt không bao giờ đứng yên: bám con trỏ, thỉnh thoảng đảo nhanh sang chỗ khác
  if(on){if(T>nextLook){nextLook=T+.28+rn(T*91)*.75;const f=rn(T*37)<.62&&hasM;tx=f?mx+(rn(T*3)-.5)*.16:(rn(T*7)-.5)*1.9;ty=f?my+(rn(T*5)-.5)*.16:(rn(T*11)-.5)*1.5}}else tx=ty=0;
  gx=lerp(gx,cl(tx,-1,1)+Math.sin(T*23)*.012*k,1-Math.pow(.0000008,dt));gy=lerp(gy,cl(ty,-1,1)+Math.cos(T*19)*.012*k,1-Math.pow(.0000008,dt));
  if(T>blinkAt+.26)blinkAt=T+1.8+rn(T*13)*2.6;const b=T-blinkAt,bl=on&&b>0&&b<.26?Math.sin(b/.26*Math.PI):0;lid=lerp(.84,1.06+.05*hit,io(k))*(1-bl*.96);
  if(on){nextShot-=dt;if(nextShot<=0){nextShot=.55;const{w,h}=G.img;shot.push({x:G.fx*w+Math.sin(T*1.3)*8,y:h*.6})}}
  for(let i=shot.length-1;i>=0;i--){shot[i].y-=G.img.h*1.15*dt;if(shot[i].y<G.img.h*.44){shot.splice(i,1);hit=1}}
  for(const q of cracks)q.t+=dt;if(k<=0)cracks=[]}
function draw(){
  const{w,h}=G.img,s=h/520,HH=hands(),PP=HH.map(pose),d=G.dpr;
  const jx=(Math.random()-.5)*7*s*Math.max(PP[0].haul,PP[1].haul),jy=(Math.random()-.5)*7*s*Math.max(PP[0].haul,PP[1].haul);
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(d,0,0,d,(G.m+G.img.x)*d,(G.m+G.img.y)*d);
  g.save();const lean=(PP[0].haul-PP[1].haul)*.006;g.translate(w/2+jx,h/2+jy);g.rotate(lean);g.scale(1+.012*Math.max(PP[0].haul,PP[1].haul),1+.012*Math.max(PP[0].haul,PP[1].haul));g.translate(-w/2,-h/2);
  g.save();rounded(g,w,h);g.clip();g.drawImage(bg,0,0,w,h);eye(g,w,h,s);ship(g,w,h,s);
  HH.forEach(H=>arm(g,H));
  if(G.text){const q=g.createLinearGradient(0,0,w*.5,0);q.addColorStop(0,'rgba(4,4,12,.94)');q.addColorStop(.6,'rgba(4,4,12,.72)');q.addColorStop(1,'rgba(4,4,12,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}
  drawGlass(g,HH);
  if(hit>0)add(g,()=>A.glow(g,G.fx*w,h*.44,h*.4,'150,210,255',.35*hit));g.restore();
  drawCracks(g);
  HH.forEach((H,i)=>{shade(g,H,PP[i]);hand(g,H,PP[i])});g.restore();
  // vuốt vừa bấu xuống: nứt mặt thẻ, báo cho website làm vỡ chữ quanh đó
  if(on&&k>.7)HH.forEach((H,i)=>PP[i].tips.forEach((t,j)=>{const id=i*4+j,z=t.c>.44&&t.c<.54;if(z&&!planted[id]){planted[id]=1;const[x,y]=toW(H,t.p);crackAt(x,y,H.rot-Math.PI/2+(rn(id+T)-.5)*.5,id*17+Math.floor(T*10));if(host.crack)host.crack(x+G.img.x,y+G.img.y,58*H.s)}else if(!z)planted[id]=0}));
  if(host.shake)host.shake(k*Math.max(PP[0].haul,PP[1].haul))}
function loop(now){const dt=Math.min(.05,Math.max(0,(now-last)/1e3));last=now;step(dt);draw();slow=slow*.94+dt*.06;if(slow>.03&&on&&G.dpr>.7){G.dpr*=.75;slow=.016;size()}if(on||k>0)raf=requestAnimationFrame(loop);else{raf=0;reset();draw()}}
const size=()=>{cv.width=(G.w+2*G.m)*G.dpr;cv.height=(G.h+2*G.m)*G.dpr};   // máy yếu: tự giảm độ phân giải để giữ mượt
function reset(){T=0;k=0;gx=gy=tx=ty=0;lid=.84;shot=[];cracks=[];hit=glass=0;nextLook=0;blinkAt=1.6;planted={};if(host.shake)host.shake(0)}
return{
  // o: {m: lề quanh thẻ, w, h: cỡ thẻ, img:{x,y,w,h}, rad:[4 góc bo], stacked, dark, text: có chữ đè lên ảnh}
  geo(o,h){host=h||host;const re=!G||o.img.w!==G.img.w||o.img.h!==G.img.h;G=Object.assign({fx:o.text?.66:.5,hx:o.text?.5:.2,dpr:Math.min(1.5,window.devicePixelRatio||1)},o);size();if(re||!bg)build();if(!raf){reset();draw()}},
  on(){if(on||!G)return;on=true;G.t0=T;last=performance.now();if(!raf)raf=requestAnimationFrame(loop)},
  off(){on=false},
  move(x,y){const{img}=G;hasM=1;mx=cl((x-img.x-img.w*G.fx)/(img.w*.5),-1,1);my=cl((y-img.y-img.h*.46)/(img.h*.5),-1,1);if(T>nextLook-.12&&rn(T)<.5)nextLook=Math.min(nextLook,T+.05)},
  // dựng một khung hình bất kỳ (dùng để xuất ảnh bìa và kiểm thử)
  frame(t,kk=1){reset();on=true;G.t0=0;for(let i=0;i<t*60;i++){step(1/60);if(i%2)draw()}k=kk;draw();on=false;const u=cv.toDataURL('image/png');k=0;return u}}
})();
