// ===== Bìa của game bị phong ấn =====
// Hầm tối, một sinh vật chỉ lộ những con mắt, xích chằng kín và trói cả hai nút của thẻ. Xích là dây vật lý (verlet) nên rung thật khi bị giật.
window.LIVE=(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-cl(k))**3,io=k=>{k=cl(k);return k*k*(3-2*k)};
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)},mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return[c,c.getContext('2d')]};
const add=(c,f)=>{c.save();c.globalCompositeOperation='lighter';f();c.restore()},glow=(c,x,y,r,col,a)=>{if(r<=0||a<=0)return;const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${cl(a)})`);q.addColorStop(1,`rgba(${col},0)`);c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)};
let G=null,host={},on=false,raf=0,last=0,T=0,k=0,acc=0,ropes=[],bg=null,pile=null,fur=null,mx=0,my=0,lunge=0,nextL=.25,side=0,px=0,py=0,dust=[],spark=[],slow=.016,crack=0;

// ----- mắt xích: vẽ sẵn 2 kiểu (nhìn thẳng, nhìn nghiêng) × 3 độ sáng -----
const LK=[];(()=>{for(let v=0;v<3;v++){const b=[.5,.86,1.12][v],col=(r,q,z)=>`rgb(${Math.min(255,r*b|0)},${Math.min(255,q*b|0)},${Math.min(255,z*b|0)})`,set=[];
  for(const face of[1,0]){const[c,x]=mk(96,64);x.translate(48,32);const body=(lw,st)=>{x.lineWidth=lw;x.strokeStyle=st;x.beginPath();if(face)x.roundRect(-35,-19,70,38,19);else{x.moveTo(-35,0);x.lineTo(35,0)}x.stroke()};x.lineCap='round';
    const q=x.createLinearGradient(0,-26,0,26);q.addColorStop(0,col(206,212,226));q.addColorStop(.22,col(122,128,146));q.addColorStop(.55,col(58,60,74));q.addColorStop(.8,col(30,30,40));q.addColorStop(1,col(92,92,110));
    body(face?17:19,'#040408');body(face?13:15,q);x.globalAlpha=.9;if(face){x.lineWidth=2;x.strokeStyle=col(240,246,255);x.beginPath();x.arc(-16,0,21,Math.PI*1.08,Math.PI*1.5);x.lineTo(14,-21);x.stroke()}else{x.lineWidth=2.4;x.strokeStyle=col(236,242,255);x.beginPath();x.moveTo(-30,-4);x.lineTo(28,-4);x.stroke()}
    x.globalAlpha=1;x.globalCompositeOperation='source-atop';for(let i=0;i<34;i++){x.fillStyle=`rgba(${i%3?'122,62,30':'20,16,18'},${.1+rn(i+v*9+face*40)*.4})`;x.beginPath();x.arc((rn(i)-.5)*84,(rn(i+60)-.5)*56,1+rn(i+90)*4,0,TAU);x.fill()}set.push(c)}
  LK.push(set)}})();
function link(c,face,v,x,y,a,L){const w=L*1.52,h=w*64/96;c.save();c.translate(x,y);c.rotate(a);c.drawImage(LK[v][face?0:1],-w/2,-h/2,w,h);c.restore()}

// ----- xích -----
function rope(P,L,v,z,clip,slack=1.03){   // P: các điểm neo; nối thẳng rồi chia đều theo chiều dài mắt xích
  let len=0;const seg=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);seg.push(d);len+=d}
  const n=Math.max(3,Math.round(len/(L*.92))),N=[];for(let i=0;i<=n;i++){let d=i/n*len,j=0;while(j<seg.length-1&&d>seg[j]){d-=seg[j];j++}const u=d/seg[j],x=lerp(P[j][0],P[j+1][0],u),y=lerp(P[j][1],P[j+1][1],u);N.push({x,y,ox:x,oy:y,hx:x,hy:y,pin:i===0||i===n})}
  P.slice(1,-1).forEach(q=>{let b=0,bd=1e9;N.forEach((m,i)=>{const d=Math.hypot(m.x-q[0],m.y-q[1]);if(d<bd){bd=d;b=i}});N[b].soft=q[2]||.12});
  return{N,L,v,z,clip,rest:len/n*slack}}
function sim(dt){const{w,h}=G.img,cx=w*G.fx+px,cy=h*.4+py,R=h*(.33+.2*lunge),gr=900*(h/520);
  for(const r of ropes){for(const m of r.N){if(m.pin)continue;const vx=(m.x-m.ox)*.985,vy=(m.y-m.oy)*.985;m.ox=m.x;m.oy=m.y;m.x+=vx;m.y+=vy+gr*dt*dt*(r.clip?r.z:.22);
      if(m.soft){m.x+=(m.hx-m.x)*m.soft;m.y+=(m.hy-m.y)*m.soft}
      // thân sinh vật đẩy xích bung ra ngoài
      if(r.clip&&lunge>.02){const dx=m.x-cx,dy=(m.y-cy)*1.15,d=Math.hypot(dx,dy)||1;if(d<R*1.5){const f=(1-d/(R*1.5))*lunge*5.2*(h/520)*r.z;m.x+=dx/d*f;m.y+=dy/d*f}}}
    for(let q=0;q<5;q++)for(let i=1;i<r.N.length;i++){const a=r.N[i-1],b=r.N[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,e=(d-r.rest)/d*.5;if(d<r.rest*.9)continue;if(!a.pin){a.x+=dx*e*(b.pin?2:1);a.y+=dy*e*(b.pin?2:1)}if(!b.pin){b.x-=dx*e*(a.pin?2:1);b.y-=dy*e*(a.pin?2:1)}}}}
function kick(p,x,y,R){for(const r of ropes)for(const m of r.N){if(m.pin)continue;const d=x==null?0:Math.hypot(m.x-x,m.y-y);if(x!=null&&d>R)continue;const f=x==null?1:1-d/R;m.ox-=(Math.random()-.5)*p*f;m.oy-=(Math.random()-.5)*p*f}}
function drawRope(c,r){const N=r.N;for(const odd of[1,0])for(let i=1;i<N.length;i++){if((i&1)!==odd)continue;const a=N[i-1],b=N[i];link(c,!odd,r.v,(a.x+b.x)/2,(a.y+b.y)/2,Math.atan2(b.y-a.y,b.x-a.x),r.L)}}

function build(){
  const{w,h}=G.img,d=G.dpr,s=h/520,X=w*G.fx;
  let c;[bg,c]=mk(w*d,h*d);c.scale(d,d);c.fillStyle='#05060a';c.fillRect(0,0,w,h);
  // tường đá: khối gạch lớn mờ dần vào bóng tối
  const bh=64*s;for(let j=0;j<Math.ceil(h/bh);j++)for(let i=-1;i<Math.ceil(w/(bh*1.9))+1;i++){const x=(i+(j&1)*.5)*bh*1.9,y=j*bh,dx=(x+bh-X)/(w*.55),dy=(y-h*.45)/(h*.7),q=cl(Math.hypot(dx,dy)-.42),n=rn(i*7+j*13);c.fillStyle=`rgba(${70+n*30|0},${82+n*34|0},${98+n*36|0},${q*.3})`;c.fillRect(x+2*s,y+2*s,bh*1.9-4*s,bh-4*s);c.fillStyle=`rgba(190,215,235,${q*.1})`;c.fillRect(x+2*s,y+2*s,bh*1.9-4*s,1.4*s)}
  // vết cào trên tường
  c.lineCap='round';for(let b=0;b<5;b++){const x=(b%2?.08+rn(b)*.1:.8+rn(b)*.1)*w,y=(.12+rn(b+5)*.45)*h;for(let i=0;i<4;i++){c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=(3.6-i*.4)*s;c.beginPath();c.moveTo(x+i*11*s,y+rn(b+i)*9*s);c.quadraticCurveTo(x+i*11*s-9*s,y+38*s,x+i*11*s-26*s,y+(70+rn(i+b)*28)*s);c.stroke();c.strokeStyle='rgba(170,200,220,.13)';c.lineWidth=1*s;c.stroke()}}
  const v=c.createRadialGradient(X,h*.42,h*.1,X,h*.42,h*.95);v.addColorStop(0,'rgba(0,0,0,.98)');v.addColorStop(.5,'rgba(0,0,0,.8)');v.addColorStop(1,'rgba(0,0,0,.12)');c.fillStyle=v;c.fillRect(0,0,w,h);
  // sinh vật: khối lông/xúc tu đen có viền sáng lạnh, vẽ sẵn rồi phóng to thu nhỏ
  let f;[fur,f]=mk(900,900);f.translate(450,470);f.lineCap='round';for(let i=0;i<520;i++){const a=rn(i)*TAU,R=150+rn(i+9)*80,L=70+rn(i+5)*170,b=(rn(i+3)-.5)*1.5,x=Math.cos(a)*R,y=Math.sin(a)*R*.92,up=cl(-Math.sin(a)*.7+.45);f.strokeStyle=i%4?`rgba(5,6,10,.95)`:`rgba(${96+up*70|0},${122+up*84|0},${146+up*90|0},${.1+up*.32})`;f.lineWidth=i%4?9-rn(i)*5:1.5;f.beginPath();f.moveTo(x*.7,y*.7);f.quadraticCurveTo(x*1.15,y*1.15,Math.cos(a+b*.5)*(R+L),Math.sin(a+b*.5)*(R+L)*.92);f.stroke()}
  const q=f.createRadialGradient(0,0,60,0,0,250);q.addColorStop(0,'#020205');q.addColorStop(.75,'#030408');q.addColorStop(1,'rgba(3,4,8,0)');f.fillStyle=q;f.beginPath();f.arc(0,0,250,0,TAU);f.fill();
  // đống xích dưới sàn
  let p;[pile,p]=mk(w*d,h*d);p.scale(d,d);const L=30*s;for(let l=0;l<5;l++)for(let i=0;i<Math.ceil(w/(L*.62));i++){const u=i*L*.62/w,top=.86-.13*Math.pow(Math.abs(u-G.fx)*2,1.5)-.05*Math.sin(u*9+1)+l*.045,x=u*w+(rn(i+l*70)-.5)*L,y=h*top+rn(i*3+l)*L*.9;link(p,rn(i+l*31)>.42,l<1?0:l<3?1:2,x,y,(rn(i*5+l*17)-.5)*2.6,L*(.95+rn(i+l)*.3))}
  p.globalCompositeOperation='source-atop';const pg=p.createLinearGradient(0,h*.66,0,h);pg.addColorStop(0,'rgba(0,0,4,.45)');pg.addColorStop(.6,'rgba(0,0,4,.18)');pg.addColorStop(1,'rgba(0,0,4,.4)');p.fillStyle=pg;p.fillRect(0,0,w,h);
  // xích căng ngang dọc trong hầm
  const A=(x,y)=>[x*w,y*h],M=(x,y,q)=>[X+x*h,h*.47+y*h,q];
  ropes=[rope([A(-.02,.02),M(-.28,-.05),A(1.02,.62)],24*s,0,.4,1),rope([A(.3,-.04),M(-.1,.1),A(-.03,.8)],24*s,0,.4,1),rope([A(.72,-.04),M(.16,-.02),A(1.03,.9)],25*s,0,.4,1),
    rope([A(-.02,.5),M(-.4,.02),A(.46,-.05)],25*s,0,.4,1),rope([A(1.02,.4),M(.42,.0),A(.56,-.05)],25*s,0,.4,1),
    rope([A(-.03,.3),M(0,.15,.05),A(1.03,.1)],34*s,1,.7,1),rope([A(.1,-.05),M(0,.15,.05),A(.93,1.05)],34*s,1,.7,1),rope([A(.92,-.05),M(0,.15,.05),A(.06,1.05)],36*s,1,.7,1),rope([A(-.03,.62),M(-.3,.24,.03),A(.42,1.05)],34*s,1,.7,1),rope([A(1.03,.66),M(.3,.22,.03),A(.6,1.05)],34*s,1,.7,1),
    rope([A(-.03,.06),M(0,.17,.06),A(1.03,.46)],50*s,2,1,1),rope([A(1.03,-.04),M(0,.17,.06),A(-.03,.72)],50*s,2,1,1)];
  // xích trói nút: hai dây bắt chéo qua hàng nút, một đầu xuất phát từ ảnh
  const B=G.btn||[];if(B.length){const l=Math.min(...B.map(b=>b[0])),r=Math.max(...B.map(b=>b[0]+b[2])),t=Math.min(...B.map(b=>b[1])),b=Math.max(...B.map(b=>b[1]+b[3])),ms=cl(h/520,.62,1),z=24*ms,ey=G.w+6;
    if(G.stacked){const m=(l+r)/2;ropes.push(rope([[l-9,h-14],[l-7,t-3,.85],[m,b+4,.85],[r+7,t-3,.85],[Math.min(G.w-8,r+22),h-14]],z,2,1,0,1.01),rope([[l-20,G.h+8],[l-7,b+3,.85],[m,t-4,.85],[r+7,b+3,.85],[Math.min(G.w-4,r+26),G.h+8]],z,2,1,0,1.01))}
    else{const f=B.slice().sort((p,q)=>p[0]-q[0]),e=f[0],n=f[f.length-1],m1=(e[0]+e[2]+n[0])/2;   // mỗi nút một dấu X
      ropes.push(rope([[w-16,t-60*ms],[l-8,t-4,.85],[m1,b+5,.85],[r+8,t-3,.85],[ey,t-44*ms]],z,2,1,0,1.01),rope([[w-16,b+58*ms],[l-8,b+4,.85],[m1,t-5,.85],[r+8,b+3,.85],[ey,b+50*ms]],z,2,1,0,1.01))}
    const p=B.slice().sort((p,q)=>p[1]-q[1]||p[0]-q[0])[0];G.knot=[p[0]+p[2]/2,p[1]+p[3]/2+2,ms]}
  for(let i=0;i<240;i++)sim(1/120)
}

// ----- sinh vật -----
const EYES=[[-.15,.0,1],[.155,-.015,1.06],[-.045,-.13,.6],[.075,-.17,.42],[-.27,-.12,.48],[.28,-.13,.52],[-.3,.06,.36],[.315,.05,.4],[.005,-.03,.3],[-.4,-.03,.26],[.42,-.05,.28],[-.16,-.22,.3],[.19,-.25,.26]];
function beast(c){const{w,h}=G.img,X=w*G.fx+px,Y=h*.4+py,br=1+.018*Math.sin(T*1.6),z=h*1.28*br*(1+.3*lunge),fl=.7+.3*Math.sin(T*2.3);
  add(c,()=>{glow(c,X,Y-h*.1,h*(.62+.12*lunge),'70,130,165',.24+.16*k+.18*lunge)});
  for(const d of[-1,1]){c.save();c.translate(X,Y);c.rotate(d*(.05+.05*Math.sin(T*1.1+d)*(.3+k)));c.scale(d,1);c.globalAlpha=.92;c.drawImage(fur,-z/2,-z*.52,z,z);c.restore()}
  // hàm răng chỉ thấy khi nó lao tới
  if(lunge>.08){c.save();c.translate(X,Y+h*.1);c.globalAlpha=cl(lunge*1.1)*k;const W=h*(.3+.12*lunge),H=h*(.05+.14*lunge);for(const d of[-1,1])for(let i=0;i<19;i++){const u=(i+.5)/19*2-1,x=u*W,y=d*H*(1-u*u*.9)*.5+u*u*-h*.05,L=h*(.05+.035*rn(i+d*3))*(1-.45*u*u);c.fillStyle='rgba(150,196,214,.75)';c.beginPath();c.moveTo(x-h*.009,y);c.quadraticCurveTo(x,y-d*L*.5,x+u*h*.012,y-d*L);c.quadraticCurveTo(x+h*.004,y-d*L*.4,x+h*.009,y);c.fill()}c.restore()}
  EYES.forEach(([ex,ey,q],i)=>{const op=cl(i<2?lerp(.13,1,io(k*1.5)):io((k*1.35-.18-i*.075)*3.2)),b=T*(.6+rn(i)*.5)+rn(i+4)*9,bl=(b%1)>.965&&on?0:1,o=op*bl;if(o<=.02)return;
    const s=h*.08*q*(1+.22*lunge),x=X+ex*h*(1+.22*lunge),y=Y+ey*h*(1+.22*lunge),lx=cl(mx-ex*1.4,-1,1),ly=cl(my-ey*1.4,-1,1),tilt=ex*1.6;
    add(c,()=>glow(c,x,y,s*(1.9+.8*lunge),'190,235,255',(.16+.22*k)*o*fl));
    c.save();c.translate(x,y);c.rotate(tilt);c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(-s*.2,-s*.78*o,s,-s*.06);c.quadraticCurveTo(s*.1,s*.72*o,-s,0);c.closePath();const e=c.createRadialGradient(lx*s*.35,ly*s*.2,s*.05,0,0,s);e.addColorStop(0,'#ffffff');e.addColorStop(.35,'#d6f3ff');e.addColorStop(.8,'#6fa9c4');e.addColorStop(1,'#16303d');c.fillStyle=e;c.fill();c.clip();
    c.rotate(-tilt);c.fillStyle='#010206';c.beginPath();c.ellipse(lx*s*.4,ly*s*.22,s*(.32-.17*lunge),s*(.13+.03*Math.sin(T*3+i)),0,0,TAU);c.fill();c.beginPath();c.ellipse(lx*s*.4,ly*s*.22,s*.09,s*(.3-.1*lunge),0,0,TAU);c.fill();c.restore()});
}
function lock(c,x,y,s,hot){c.save();c.translate(x,y);c.scale(s,s);c.rotate(Math.sin(T*3)*.03*k+lunge*.05*side);
  c.lineCap='round';for(const[lw,st]of[[19,'#040408'],[13,'#5c6072'],[4,'#c9d0e0']]){c.lineWidth=lw;c.strokeStyle=st;c.beginPath();c.arc(0,-30,25,Math.PI,0);c.lineTo(25,-10);c.moveTo(-25,-30);c.lineTo(-25,-10);c.stroke()}
  const q=c.createLinearGradient(0,-20,0,52);q.addColorStop(0,'#8b90a5');q.addColorStop(.3,'#4a4d5f');q.addColorStop(1,'#1b1c27');c.fillStyle=q;c.strokeStyle='#040408';c.lineWidth=5;c.beginPath();c.moveTo(-43,-18);c.lineTo(43,-18);c.lineTo(47,20);c.lineTo(0,56);c.lineTo(-47,20);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(220,230,250,.4)';c.lineWidth=1.6;c.beginPath();c.moveTo(-38,-13);c.lineTo(38,-13);c.stroke();
  for(const[a,b]of[[-34,-9],[34,-9],[-36,17],[36,17]]){c.fillStyle='#0a0b12';c.beginPath();c.arc(a,b,4,0,TAU);c.fill();c.fillStyle='#a4abc0';c.beginPath();c.arc(a-1,b-1,1.8,0,TAU);c.fill()}
  // ấn ký không đọc được
  const sig=()=>{c.beginPath();c.arc(0,12,17,.5,5.4);c.moveTo(-9,2);c.lineTo(7,24);c.moveTo(10,-1);c.lineTo(-3,13);c.lineTo(11,17);c.moveTo(0,29);c.lineTo(0,42);c.stroke()};c.strokeStyle='#07080d';c.lineWidth=6;sig();c.strokeStyle=`rgba(170,235,255,${.35+.65*hot})`;c.lineWidth=2.6;sig();add(c,()=>{glow(c,0,12,60,'120,215,255',.12+.5*hot);c.strokeStyle=`rgba(120,220,255,${.3*hot})`;c.lineWidth=8;sig()});
  if(crack>0){c.strokeStyle='#020308';c.lineWidth=2.6;c.beginPath();c.moveTo(20,-18);c.lineTo(12,-4);c.lineTo(22,8);c.lineTo(lerp(22,9,crack),lerp(8,30,crack));c.stroke();c.strokeStyle=`rgba(170,240,255,${.8*crack})`;c.lineWidth=1;c.stroke()}c.restore()}

function rounded(c,w,h){const[a,b,d,e]=G.rad;c.beginPath();c.moveTo(a,0);c.lineTo(w-b,0);c.arcTo(w,0,w,b,b);c.lineTo(w,h-d);c.arcTo(w,h,w-d,h,d);c.lineTo(e,h);c.arcTo(0,h,0,h-e,e);c.lineTo(0,a);c.arcTo(0,0,a,0,a);c.closePath()}
function step(dt){
  T+=dt;k=cl(k+(on?dt/.5:-dt/.8));crack=cl(crack+(on?dt*.12:-dt));
  if(on){nextL-=dt;if(nextL<=0){const big=rn(T*9)>.35;nextL=big?1.05+rn(T*3)*.7:.28;side=rn(T*17)>.5?1:-1;lunge=Math.max(lunge,.001);step.v=big?9:4.5;const{w,h}=G.img;kick((big?17:7)*(h/520));
    for(let i=0;i<(big?16:5);i++)dust.push({x:rn(T+i)*w,y:-4,v:40+rn(T+i*3)*90,l:1.6,r:1+rn(i+T)*2.2});if(big)for(let i=0;i<9;i++){const a=rn(T+i*7)*TAU;spark.push({x:w*G.fx+Math.cos(a)*h*.2,y:h*.55+Math.sin(a)*h*.12,vx:Math.cos(a)*(90+rn(i)*180),vy:-60-rn(i+T)*150,l:.6})}}}
  step.v=(step.v||0)-lunge*62*dt-(step.v||0)*4.2*dt;lunge=cl(lunge+step.v*dt,0,1.05);
  px=lerp(px,side*lunge*G.img.h*.07+Math.sin(T*.9)*3*k,.2);py=lerp(py,-lunge*G.img.h*.01+Math.sin(T*1.6)*3,.2);
  acc+=dt;let n=0;while(acc>1/120&&n++<8){sim(1/120);acc-=1/120}if(n>7)acc=0;
  for(let i=dust.length-1;i>=0;i--){const p=dust[i];p.y+=p.v*dt;p.l-=dt;if(p.l<=0)dust.splice(i,1)}
  for(let i=spark.length-1;i>=0;i--){const p=spark[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*dt;p.l-=dt;if(p.l<=0)spark.splice(i,1)}
  if(host.shake)host.shake(lunge*.9)}
function draw(){const{w,h}=G.img,d=G.dpr,s=h/520,j=lunge*7*s,jx=(Math.random()-.5)*j,jy=(Math.random()-.5)*j;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(d,0,0,d,(G.m+G.img.x)*d,(G.m+G.img.y)*d);
  g.save();rounded(g,w,h);g.clip();g.fillStyle='#030408';g.fillRect(0,0,w,h);g.drawImage(bg,jx*.4,jy*.4,w,h);
  ropes.filter(r=>r.clip&&r.v===0).forEach(r=>drawRope(g,r));beast(g);
  ropes.filter(r=>r.clip&&r.v===1).forEach(r=>drawRope(g,r));g.drawImage(pile,jx,jy,w,h);ropes.filter(r=>r.clip&&r.v===2).forEach(r=>drawRope(g,r));
  const F=ropes.filter(r=>r.clip&&r.v===2),m=F[0].N[F[0].N.length>>1],m2=F[1].N[F[1].N.length>>1];lock(g,w*G.fx+px*1.2+jx,h*.68+(m.y+m2.y-m.hy-m2.hy)*.35+jy,1.05*s,cl(.12+k*.4+lunge*.6));
  g.fillStyle='rgba(190,205,220,.5)';for(const p of dust){g.globalAlpha=cl(p.l)*.7;g.fillRect(p.x,p.y,p.r,p.r*1.6)}g.globalAlpha=1;add(g,()=>{for(const p of spark){g.fillStyle=`rgba(200,240,255,${cl(p.l*2)})`;g.fillRect(p.x,p.y,2.4*s+.6,2.4*s+.6)}});
  const v=g.createRadialGradient(w*G.fx,h*.5,h*.4,w*G.fx,h*.5,w*.62);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=v;g.fillRect(0,0,w,h);g.restore();
  const out=ropes.filter(r=>!r.clip);g.save();g.translate(-G.img.x,-G.img.y);g.beginPath();g.rect(-20,0,G.w+20,G.h);g.clip();g.save();g.globalAlpha=.16;g.translate(3,6);for(const r of out){g.strokeStyle='#000';g.lineWidth=r.L*.62;g.lineCap=g.lineJoin='round';g.beginPath();r.N.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.stroke()}g.restore();out.forEach(r=>drawRope(g,r));
  if(G.knot){const n=out[0].N[Math.floor(out[0].N.length/2)];lock(g,G.knot[0]+(n.x-n.hx)*.6,G.knot[1]+(n.y-n.hy)*.6,.46*G.knot[2],cl(.1+k*.4+lunge*.6))}g.restore()}
function loop(now){const dt=Math.min(.05,Math.max(0,(now-last)/1e3));last=now;step(dt);draw();slow=slow*.94+dt*.06;if(slow>.03&&on&&G.dpr>.7){G.dpr*=.75;slow=.016;size()}
  if(on||k>0||lunge>.01)raf=requestAnimationFrame(loop);else{raf=0;if(host.shake)host.shake(0)}}
const size=()=>{cv.width=(G.w+2*G.m)*G.dpr;cv.height=(G.h+2*G.m)*G.dpr};
return{
  geo(o,h){host=h||host;const same=G&&JSON.stringify(o)===G.key;if(same)return;G=Object.assign({fx:.5,dpr:Math.min(1.5,window.devicePixelRatio||1)},o);G.key=JSON.stringify(o);size();build();if(!raf)draw()},
  on(){if(on||!G)return;on=true;nextL=.25;last=performance.now();if(!raf)raf=requestAnimationFrame(loop)},
  off(){on=false},
  move(x,y){const{img}=G;mx=cl((x-img.x-img.w*G.fx)/(img.w*.5),-1,1);my=cl((y-img.y-img.h*.47)/(img.h*.5),-1,1)},
  jolt(x,y){if(!G)return;kick(26*cl(G.img.h/520,.5,1),x,y,170);step.v=Math.max(step.v||0,6);if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}},   // chạm vào nút bị xích
  frame(t){T=0;k=0;lunge=0;on=true;nextL=.25;for(let i=0;i<t*60;i++)step(1/60);draw();on=false;const u=cv.toDataURL('image/png');k=0;return u}}
})();
