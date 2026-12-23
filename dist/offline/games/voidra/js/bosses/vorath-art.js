// ===== VORATH · Kẻ Nuốt Vạn Ngữ: hình vẽ (vector mịn, khác hẳn 5 boss pixel) =====
const VART=(()=>{
const TAU=Math.PI*2,W=900,H=600,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-cl(k))**3,ei=k=>cl(k)**3,seg=(s,a,b)=>cl((s-a)/(b-a)),io=k=>{k=cl(k);return k*k*(3-2*k)};
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const add=(g,f)=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
const glow=(g,x,y,r,col,a=1)=>{if(r<=0||a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${cl(a)})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const ring=(g,x,y,r,col,w,a,sy=1,rot=0)=>{if(a<=0||r<=0)return;g.strokeStyle=`rgba(${col},${cl(a)})`;g.lineWidth=Math.max(.5,w);g.beginPath();g.ellipse(x,y,r,r*sy,rot,0,TAU);g.stroke()};
const poly=(g,p,f,s,w=2)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const path=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))};
const GOLD='255,207,138',LET='ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// ---------- nền hư không ----------
let VOID;function voidBg(){if(VOID)return VOID;const[c,g]=mk(W,H);g.fillStyle='#040207';g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const x=rn(i)*W,y=rn(i+50)*H,r=90+rn(i+90)*210;glow(g,x,y,r,['90,38,14','50,16,44','20,22,60','70,10,18'][i%4],.17)}
  for(let i=0;i<420;i++){const a=rn(i+7),z=a>.97?2.4:a>.8?1.6:1;g.fillStyle=`rgba(${i%5?'255,236,214':'255,190,120'},${.2+a*.7})`;g.fillRect(rn(i+200)*W,rn(i+300)*H,z,z)}return VOID=c}
// mảnh vỡ của chiến trường cũ còn dính quanh mép
let SHARDS;function shards(bg){const[c,g]=mk(W,H),[s,h]=mk(W,H);if(bg)h.drawImage(bg,0,0,W,H);else{h.fillStyle='#2a1a5c';h.fillRect(0,0,W,H)}
  for(let i=0;i<34;i++){const side=i%4,u=rn(i+3),x=side<2?(side?W-rn(i)*70:rn(i)*70):u*W,y=side<2?u*H:(side===2?rn(i)*46:H-70-rn(i)*30),r=18+rn(i+8)*50,a=rn(i+5)*TAU,P=[0,1,2,3].map(j=>[x+Math.cos(a+j*1.6+rn(i+j)*.7)*r*(.5+rn(i*3+j)*.7),y+Math.sin(a+j*1.6+rn(i+j)*.7)*r*(.5+rn(i*5+j)*.7)]);
    g.save();path(g,P);g.closePath();g.clip();g.drawImage(s,0,0);g.fillStyle='rgba(255,220,170,.07)';g.fillRect(0,0,W,H);g.restore();poly(g,P,null,'rgba(255,226,180,.75)',1.6)}
  SHARDS=c}
function backdrop(g,t,q,k=1){g.drawImage(voidBg(),0,0);
  const col=[GOLD,'255,120,40','190,140,255','255,240,214','255,50,56'][q-1];
  add(g,()=>{glow(g,450,170,430,col,(.13+.03*Math.sin(t*1.3))*k);for(let i=0;i<3;i++)ring(g,450,170,330+i*62+Math.sin(t*.7+i)*8,col,1.3,.17*k,.42,t*.05*(i%2?1:-1)+i*.3);
    for(let i=0;i<26;i++){const u=(t*(.02+rn(i)*.03)+rn(i+4))%1;g.fillStyle=`rgba(${col},${.55*Math.sin(u*Math.PI)*k})`;g.fillRect(rn(i+1)*W+Math.sin(t+i)*16,H-u*H,2,2)}});
  if(SHARDS&&q<4){g.save();g.translate(Math.sin(t*.4)*3,Math.cos(t*.5)*4);g.drawImage(SHARDS,0,0);g.restore()}}
// hố đen: đĩa bồi tụ nghiêng, vầng sáng bị bẻ cong phía trên
function hole(g,x,y,r,t,a=1,col=GOLD){if(r<=1||a<=0)return;add(g,()=>{glow(g,x,y,r*2.9,col,.4*a);for(let i=0;i<9;i++){const R=r*(1.12+i*.13),s=t*(2.2-i*.17)*(i%2?1:.8);g.lineCap='round';g.strokeStyle=`rgba(${i%3===0?'255,255,245':col},${(.75-i*.07)*a})`;g.lineWidth=r*(.085-i*.006);g.beginPath();g.ellipse(x,y,R*1.25,R*.36,-.12,s,s+2.6+rn(i));g.stroke()}
    ring(g,x,y,r*1.07,'255,250,235',r*.06,.95*a);ring(g,x,y,r*1.16,col,r*.05,.6*a)});
  g.fillStyle='#000';g.globalAlpha=a;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=1;
  add(g,()=>{for(let i=0;i<4;i++){const R=r*(1.14+i*.13),s=t*(2.4-i*.2);g.strokeStyle=`rgba(${i%2?col:'255,252,240'},${(.8-i*.13)*a})`;g.lineWidth=r*(.075-i*.01);g.beginPath();g.ellipse(x,y,R*1.25,R*.36,-.12,.15,Math.PI-.15);g.stroke()}})}
const jag=(x,y,rx,ry,t,seed,n=26)=>Array.from({length:n},(_,i)=>{const a=i*TAU/n,k=.84+rn(i+seed)*.3+.03*Math.sin(t*2+i);return[x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k]});
function rift(g,x,y,rx,ry,t,seed=0,fill='#020104'){const P=jag(x,y,rx,ry,t,seed);g.save();g.shadowColor='rgba(255,196,110,.95)';g.shadowBlur=26;poly(g,P,fill,'#fff1d2',3);g.restore();poly(g,jag(x,y,rx*1.09,ry*1.11,t+1,seed+9),null,'rgba(255,196,110,.45)',2);return P}

// ---------- mặt nạ trắng không mắt ----------
const face=g=>{g.beginPath();g.moveTo(0,-128);g.bezierCurveTo(58,-126,88,-72,81,-8);g.bezierCurveTo(76,52,40,110,0,140);g.bezierCurveTo(-40,110,-76,52,-81,-8);g.bezierCurveTo(-88,-72,-58,-126,0,-128);g.closePath()};
const KIN=[[[-8,-128],[4,-92],[-12,-66],[8,-34],[-4,-6],[12,28]],[[4,-92],[34,-74],[52,-40],[80,-24]],[[-12,-66],[-44,-58],[-64,-30]],[[8,-34],[40,-8],[34,30],[56,56]],[[-4,-6],[-34,18],[-30,52],[-52,70]],[[12,28],[2,62],[14,96],[0,140]]];
function mask(g,x,y,s,t,o={}){const a=o.a==null?1:o.a;if(a<=0)return;const cr=o.crack==null?.5:o.crack;g.save();g.translate(x,y);g.rotate((o.rot||0)+Math.sin(t*.6)*.02);g.scale(s,s);g.globalAlpha*=a;
  if(o.crown!==0)crown(g,t,o.crown||1);
  g.shadowColor='rgba(255,205,140,.65)';g.shadowBlur=34;face(g);const q=g.createRadialGradient(-26,-56,8,-6,-10,168);q.addColorStop(0,'#fffef8');q.addColorStop(.42,'#e6dccb');q.addColorStop(.78,'#9d8c7b');q.addColorStop(1,'#3e3036');g.fillStyle=q;g.fill();g.shadowBlur=0;
  g.save();face(g);g.clip();
  // hốc mắt liền da, sống mũi, gò má
  for(const d of[-1,1]){const e=g.createRadialGradient(d*35,-16,3,d*35,-16,40);e.addColorStop(0,'rgba(44,26,38,.72)');e.addColorStop(.6,'rgba(70,46,50,.34)');e.addColorStop(1,'rgba(70,46,50,0)');g.fillStyle=e;g.save();g.translate(d*35,-16);g.scale(1,.62);g.translate(-d*35,16);g.fillRect(d*35-44,-62,88,92);g.restore();
    g.strokeStyle='rgba(70,46,50,.5)';g.lineWidth=2;g.beginPath();g.moveTo(d*12,-34);g.quadraticCurveTo(d*38,-52,d*66,-28);g.stroke();const c=g.createRadialGradient(d*46,34,2,d*46,34,34);c.addColorStop(0,'rgba(80,54,54,.3)');c.addColorStop(1,'rgba(80,54,54,0)');g.fillStyle=c;g.fillRect(d*46-36,0,72,72)}
  g.fillStyle='rgba(70,46,50,.28)';g.beginPath();g.moveTo(4,-30);g.quadraticCurveTo(16,14,12,30);g.lineTo(0,36);g.closePath();g.fill();{const sh=g.createLinearGradient(-6,-20,84,10);sh.addColorStop(0,'rgba(10,4,16,0)');sh.addColorStop(.45,'rgba(10,4,16,.26)');sh.addColorStop(1,'rgba(10,4,16,.62)');g.fillStyle=sh;g.fillRect(-10,-140,120,300)}
  if(o.open>0){// hé mắt: bên trong là vực sao
    for(const d of[-1,1]){const h=15*o.open;g.save();g.beginPath();g.moveTo(d*12,-12);g.quadraticCurveTo(d*35,-12-h*1.7,d*62,-18);g.quadraticCurveTo(d*36,-12+h,d*12,-12);g.fillStyle='#000';g.fill();g.clip();add(g,()=>{glow(g,d*36+Math.sin(t)*4,-15,22,o.eye||'255,140,60',1);glow(g,d*36+Math.sin(t)*4,-15,7,'255,255,240',1)});g.restore()}}
  g.restore();
  // miệng khâu bằng chỉ vàng
  const mo=(o.mouth||0)*26;g.fillStyle='#050208';g.beginPath();g.moveTo(-40,66);g.quadraticCurveTo(0,72-mo*.3,40,66);g.quadraticCurveTo(0,80+mo*1.6,-40,66);g.fill();g.strokeStyle='#2c1a1c';g.lineWidth=2;g.stroke();if(mo>4)add(g,()=>glow(g,0,76+mo*.4,30,GOLD,.8));
  g.strokeStyle='#e8b45e';g.lineWidth=1.8;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(i*9-1,60);g.lineTo(i*9+1,78+mo*(1-Math.abs(i)/5)*1.1);g.stroke()}
  // vết nứt hàn vàng
  if(cr>0){g.lineJoin='round';for(const[w,c]of[[5,`rgba(255,180,80,${.35+.2*Math.sin(t*3)})`],[1.9,'#ffe2a4']]){g.strokeStyle=c;g.lineWidth=w;KIN.forEach((p,i)=>{const n=Math.ceil(cl(cr*KIN.length-i)*p.length);if(n<2)return;path(g,p.slice(0,n));g.stroke()})}}
  // dấu ấn trên trán
  g.strokeStyle='#e8b45e';g.lineWidth=2;g.beginPath();g.arc(0,-84,11,0,TAU);g.stroke();g.beginPath();g.moveTo(0,-103);g.lineTo(0,-62);g.moveTo(-17,-84);g.lineTo(17,-84);g.stroke();
  if(o.flash>0){g.globalCompositeOperation='lighter';g.globalAlpha=o.flash*.6*a;face(g);g.fillStyle='#fff';g.fill()}
  g.restore()}
// vương miện gươm đen và vành chữ quay
function crown(g,t,k=1){for(let i=0;i<13;i++){const u=(i-6)/6,a=-Math.PI/2+u*1.45,L=(178-Math.abs(u)*34+(i%2?26:0)+Math.sin(t*1.4+i)*5)*k,w=.052;poly(g,[[Math.cos(a-w)*78,Math.sin(a-w)*96],[Math.cos(a)*L,Math.sin(a)*L*1.06],[Math.cos(a+w)*78,Math.sin(a+w)*96]],'#08050d','rgba(232,180,94,.95)',1.6);add(g,()=>glow(g,Math.cos(a)*L,Math.sin(a)*L*1.06,9,GOLD,.9))}
  g.font='700 13px "Chakra Petch",serif';g.textAlign='center';g.textBaseline='middle';for(let r=0;r<2;r++)for(let i=0;i<32;i++){const a=i*TAU/32+t*(r?-.16:.22),R=(r?168:148)*k;g.fillStyle=`rgba(255,216,150,${.3+.35*Math.sin(t*2+i)**2})`;g.fillText(LET[(i*7+r*3)%26],Math.cos(a)*R,Math.sin(a)*R*1.02)}g.textBaseline='alphabetic'}

// ---------- bàn tay khổng lồ: da đá đen, giáp xương, vết nứt vàng ----------
// curl 0 xoè · 1 nắm (ngón khép RA PHÍA TRƯỚC lòng tay). layer 'back' = cánh tay + lòng tay + ngón, 'front' = phần ngón phủ lên vật đang bị nắm.
// pose 'rim' = bấu lên mép cổng. Ngón hướng lên trên (-y), gốc toạ độ ở giữa lòng tay.
function spline(P,n=5){const O=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;O.push([0,1,2].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}O.push(P[P.length-1].slice());return O}
// dải thuôn: mỗi điểm [x,y,bán kính]; off dịch ngang theo bán kính để tạo khối
function limb(g,S,k,off,fill){const L=[],R=[];for(let i=0;i<S.length;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,[x,y,r]=S[i],w=typeof k==='function'?k(r):r*k;L.push([x+nx*(w+off*r),y+ny*(w+off*r)]);R.push([x-nx*(w-off*r),y-ny*(w-off*r)])}
  g.beginPath();L.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));for(let i=R.length-1;i>=0;i--)g.lineTo(R[i][0],R[i][1]);g.closePath();g.fillStyle=fill;g.fill();return[L,R]}
function flesh(g,S,hot,seed=0){limb(g,S,r=>r+3.2,0,'#020104');limb(g,S,1,0,'#120d19');limb(g,S,.66,-.24,'#251c31');limb(g,S,.32,-.42,'#43374f');const[,R]=limb(g,S,.07,-.62,'rgba(190,176,204,.55)');
  // viền sáng hắt từ cánh cổng
  g.strokeStyle=hot>.5?'rgba(255,120,70,.75)':'rgba(255,200,130,.5)';g.lineWidth=1.5;const E=[];for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;E.push([b[0]-dy/d*b[2]*.94,b[1]+dx/d*b[2]*.94])}g.beginPath();E.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
// phiến giáp xương ôm lấy một đốt, nhọn về phía đầu ngón
function carapace(g,a,b,hot){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);if(d<5)return;const ux=dx/d,uy=dy/d,nx=-uy,ny=ux,r=a[2],P=(u,v)=>[a[0]+dx*u+nx*r*v,a[1]+dy*u+ny*r*v],q=g.createLinearGradient(...P(.5,-1),...P(.5,1));q.addColorStop(0,'#f6ecd9');q.addColorStop(.5,'#c2b29c');q.addColorStop(1,'#5b4c46');
  poly(g,[P(-.08,-.5),P(.1,-.86),P(.5,-.72),P(.98,-.02),P(.5,.72),P(.1,.86),P(-.08,.5),P(.06,0)],q,'#170e12',1.8);g.strokeStyle='rgba(255,255,248,.6)';g.lineWidth=1.1;g.beginPath();g.moveTo(...P(.12,-.66));g.lineTo(...P(.52,-.5));g.lineTo(...P(.86,-.08));g.stroke();g.strokeStyle=hot>.5?'#ff7a45':'#e8b45e';g.lineWidth=1.5;g.beginPath();g.moveTo(...P(.12,.04));g.lineTo(...P(.42,-.1));g.lineTo(...P(.74,.06));g.stroke()}
function claw(g,S){limb(g,S,r=>r+2.4,0,'#0d070a');const a=S[0],b=S[S.length-1],q=g.createLinearGradient(a[0],a[1],b[0],b[1]);q.addColorStop(0,'#5b4c46');q.addColorStop(.3,'#efe4cf');q.addColorStop(1,'#fffdf4');limb(g,S,1,0,q);limb(g,S,.3,-.36,'rgba(255,255,255,.75)')}
const FK=[[-40,-34,-.27,.92],[-14,-47,-.08,1.08],[13,-46,.09,1.04],[38,-32,.27,.84]];
function finger(i,curl,t,rim){const[kx,ky,a,l]=FK[i],w=Math.sin(t*1.6+i*1.1)*.025;let O;const r0=17-(i===3?2:0);
  if(rim){const lift=(1-curl)*16;return[[kx,8,r0],[kx*1.03,-30-lift,r0*1.06],[kx*1.1,-62*l-lift*.6,r0*.84],[kx*1.1,-84*l,r0*.66],[kx*1.06,-101*l,r0*.46],[kx*1.02,-122*l,1]]}
  const A=a+w,p=[[kx,ky,r0]];let x=kx,y=ky,an=A;[[50,.02],[38,-.12],[25,-.2]].forEach(([L,b],k)=>{an+=b*Math.sign(a)*(1+k*.2);x+=Math.sin(an)*L*l;y-=Math.cos(an)*L*l;p.push([x,y,r0*[.86,.7,.52][k]])});p.push([x+Math.sin(an*.4)*40*l,y-Math.cos(an*.4)*40*l,1]);O=p;
  // tư thế nắm: ngón gập về phía người xem, đầu vuốt cắm vào giữa
  const C=[[kx,ky,r0],[kx*1.34,ky-44*l,r0*1.08],[kx*1.3,ky-30*l,r0*1.12],[kx*1.02,ky+6,r0*.92],[kx*.62,ky+44,1.4]],k=io(cl(curl));
  return O.map((o,j)=>{const m=[o[0]*1.06,o[1]-(j>1?10:0),o[2]],u=k;return[0,1,2].map(q=>(1-u)*(1-u)*o[q]+2*u*(1-u)*m[q]*(j>1&&q===1?.86:1)+u*u*C[j][q])})}
function thumb(curl,rim,t){const k=io(cl(curl)),w=Math.sin(t*1.4)*2;if(rim)return[[-52,34,17],[-78,14,16],[-90,-8,12],[-94,-22,8],[-92,-44,1]];const O=[[-46,22,18],[-78,2,16.5],[-101,-24,13],[-108,-42,9],[-104,-74+w,1]],C=[[-46,22,18],[-74,6,18],[-58,-12,16],[-34,-16,11],[2,-14,1.4]];return O.map((o,j)=>[0,1,2].map(q=>lerp(o[q],C[j][q],k)))}
function digit(g,P,hot,from=0){const F=spline(P.slice(0,4),5),S=from?F.slice(Math.floor(from*5)):F;flesh(g,S,hot);for(let j=0;j<3;j++)if(j>=from-.01)carapace(g,P[j],P[j+1],hot);
  const T=spline([P[3],[lerp(P[3][0],P[4][0],.5)+(P[4][1]-P[3][1])*.09,lerp(P[3][1],P[4][1],.5)-(P[4][0]-P[3][0])*.09,P[3][2]*.72],P[4]],5);claw(g,T);
  add(g,()=>{for(let j=1;j<3;j++)if(j>=from)glow(g,P[j][0],P[j][1],P[j][2]*1.15,hot>.5?'255,96,50':GOLD,.42+.3*hot)})}
function hand(g,x,y,s,rot,curl,t,o={}){const a=o.a==null?1:o.a;if(a<=0||s<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(o.flip?-s:s,s);g.globalAlpha*=a;g.lineCap='round';g.lineJoin='round';
  const hot=o.hot||0,arm=o.arm==null?520:o.arm,rim=o.pose==='rim',front=o.layer==='front',back=o.layer==='back',D=o.D||[0,1,2,3].map(i=>finger(i,cl(curl*(1+.12*(1.5-Math.abs(i-1.5)))),t,rim)),TH=o.TH||thumb(curl,rim,t);
  if(!front){if(hot&&!o.D)add(g,()=>glow(g,0,-20,200,'255,80,40',.42*hot));
    if(arm>0)forearm(g,[[0,46,33],[-4,arm*.34,44],[6,arm*.68,52],[0,arm,58]],hot,t);
    // mu/lòng bàn tay
    if(rim){const q=g.createLinearGradient(0,-6,0,62);q.addColorStop(0,'#1d1527');q.addColorStop(.45,'rgba(8,5,12,.85)');q.addColorStop(1,'rgba(2,1,4,0)');g.beginPath();g.moveTo(-58,0);g.quadraticCurveTo(0,-22,56,0);g.quadraticCurveTo(66,46,40,88);g.lineTo(-44,88);g.quadraticCurveTo(-70,46,-58,0);g.fillStyle=q;g.fill();FK.forEach(([kx],i)=>{const p=[[kx*.86,38,2],[kx*.94,20,6],[kx,2,12]];limb(g,spline(p,4),1,0,'rgba(48,38,60,.7)')})}
    else{const pm=()=>{g.beginPath();g.moveTo(-31,62);g.bezierCurveTo(-52,50,-68,22,-60,-10);g.bezierCurveTo(-58,-34,-48,-48,-36,-46);g.quadraticCurveTo(0,-66,34,-44);g.bezierCurveTo(52,-40,58,-20,54,4);g.bezierCurveTo(52,30,42,52,31,62);g.quadraticCurveTo(0,72,-31,62);g.closePath()};
      pm();g.lineWidth=6.4;g.strokeStyle='#020104';g.stroke();const q=g.createRadialGradient(-20,-24,4,0,2,82);q.addColorStop(0,'#4a3d58');q.addColorStop(.45,'#221a2d');q.addColorStop(1,'#0a0710');g.fillStyle=q;g.fill();g.save();pm();g.clip();
      // cơ gốc ngón cái, gân nối khớp
      limb(g,spline([[-34,56,14],[-46,26,20],[-46,-2,13]],5),1,0,'rgba(66,54,80,.65)');FK.forEach(([kx,ky],i)=>limb(g,spline([[kx*.34,54,4],[kx*.72,6,6],[kx,ky+8,12]],4),1,0,'rgba(74,61,88,.5)'));
      g.strokeStyle='rgba(2,1,4,.75)';g.lineWidth=3;g.beginPath();g.moveTo(-50,-14);g.quadraticCurveTo(-6,-26,44,-18);g.moveTo(-48,2);g.quadraticCurveTo(0,-4,36,14);g.moveTo(-22,-20);g.quadraticCurveTo(-28,20,-14,58);g.stroke();
      for(const[w,c]of[[5,hot>.5?'rgba(255,90,40,.4)':'rgba(255,190,100,.32)'],[1.7,hot>.5?'#ffb184':'#ffe2a4']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-10,64);g.lineTo(-4,40);g.lineTo(-18,22);g.lineTo(-10,4);g.moveTo(-18,22);g.lineTo(-40,14);g.moveTo(-4,40);g.lineTo(20,30);g.lineTo(30,12);g.lineTo(46,4);g.stroke()}g.restore();
      // con mắt trong lòng bàn tay (báo trước phase 5)
      const ey=o.eye==null?.0:o.eye;if(ey>.02){g.save();g.translate(0,-8);g.beginPath();g.moveTo(-27,0);g.quadraticCurveTo(0,-25*ey,27,0);g.quadraticCurveTo(0,25*ey,-27,0);g.fillStyle='#050003';g.fill();g.strokeStyle='#ff9a5a';g.lineWidth=2;g.stroke();g.clip();g.save();g.scale(.052,.052);g.rotate(t*.3);g.drawImage(iris(),-600,-600);g.restore();g.fillStyle='#000';g.beginPath();g.ellipse(Math.sin(t*2)*3,0,3.4,13,0,0,TAU);g.fill();g.restore();add(g,()=>glow(g,0,-8,46,'255,120,50',.5*ey))}
      else add(g,()=>{glow(g,0,-6,34,hot>.5?'255,90,50':GOLD,.34);for(let i=0;i<9;i++){const an=i*2.4+t*.8,d=4+i*2.4;g.fillStyle=`rgba(255,238,205,${.5+.4*Math.sin(t*3+i)})`;g.fillRect(Math.cos(an)*d,-6+Math.sin(an)*d*.6,1.9,1.9)}})}
    digit(g,TH,hot);for(const i of[0,3,1,2])digit(g,D[i],hot)}
  else{const k=seg(curl,.3,.5);if(k>0){g.globalAlpha*=k;digit(g,TH,hot,1);for(const i of[0,3,1,2])digit(g,D[i],hot,1)}}
  if(o.flash>0&&!front){g.globalCompositeOperation='lighter';glow(g,0,-40,170,'255,255,255',o.flash*.8)}
  g.restore()}
// cẳng tay: bắp thịt đá, gai xương mọc bên ngoài, dây chữ quấn quanh
function forearm(g,P,hot,t,k=1){const S=spline(P,7),n=S.length;
  // gai cong mọc từ hai bên, gốc nằm dưới lớp thịt
  let acc=0,m=0;for(let i=1;i<n-1;i++){const a=S[i-1],b=S[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;acc+=d;if(acc<b[2]*.62)continue;acc=0;m++;const ux=dx/d,uy=dy/d,nx=-uy,ny=ux,r=b[2],sd=m%2?1:-1,L=sd<0?1:.8,q=(u,v)=>[b[0]+ux*u*r+nx*v*r*sd,b[1]+uy*u*r+ny*v*r*sd],A=q(.34,.7),B=q(-.3,.7),C=q(-.86*L,1.62*L+.1),M=q(.02,1.36),N=q(-.42,1.12);
    const gr=g.createLinearGradient(...q(0,.8),...C);gr.addColorStop(0,'#2a2032');gr.addColorStop(.45,sd<0?'#a89682':'#75675f');gr.addColorStop(1,sd<0?'#fff6e2':'#cdbda6');g.beginPath();g.moveTo(...A);g.quadraticCurveTo(...M,...C);g.quadraticCurveTo(...N,...B);g.closePath();g.fillStyle=gr;g.fill();g.strokeStyle='#050207';g.lineWidth=2.2;g.stroke()}
  flesh(g,S,hot);limb(g,S.map(([x,y,r],i)=>[x,y,r*(.3+.12*Math.sin(i*.9))]),1,.34,'rgba(70,57,86,.38)');
  // vòng giáp mảnh ôm cẳng tay
  acc=0;for(let i=2;i<n-1;i++){const a=S[i-1],b=S[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;acc+=d;if(acc<b[2]*.9)continue;acc=0;const r=b[2],an=Math.atan2(dy,dx);g.save();g.translate(b[0],b[1]);g.rotate(an);for(const[w,c]of[[r*.2,'#07040a'],[r*.12,'#8f7f70'],[r*.04,'#efe2cb']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(0,0,r*.26,r*.96,0,-1.45,1.45);g.stroke()}g.restore()}
  g.strokeStyle=hot>.5?'rgba(255,140,80,.9)':'rgba(255,214,140,.8)';g.lineWidth=2;g.beginPath();S.forEach(([x,y,r],i)=>{const o=Math.sin(i*1.7)*r*.2;i?g.lineTo(x+o,y+o*.3):g.moveTo(x,y)});g.stroke();
  g.textAlign='center';g.textBaseline='middle';for(let i=0;i<n*2;i++){const u=i/(n*2)*(n-1),j=Math.floor(u),f=u-j,a=S[j],b=S[Math.min(n-1,j+1)],ph=i*.55-t*2.2,z=Math.sin(ph);if(z<0)continue;const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,r=a[2]*1.18;g.font=`700 ${Math.max(7,a[2]*.36)}px "Chakra Petch",serif`;g.fillStyle=`rgba(255,226,165,${z*.85*k})`;g.fillText(LET[(i*7)%26],lerp(a[0],b[0],f)-dy/d*Math.cos(ph)*r,lerp(a[1],b[1],f)+dx/d*Math.cos(ph)*r)}g.textBaseline='alphabetic'}
// cánh tay vươn từ (x0,y0) tới bàn tay ở (x1,y1): cong tự nhiên, gốc chìm vào bóng tối
function reach(g,x0,y0,x1,y1,s,curl,t,o={}){const d=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);if(d<20)return;const bend=(o.bend||0)*d,nx=-Math.sin(a),ny=Math.cos(a),B=u=>[lerp(x0,x1,u)+nx*bend*Math.sin(u*Math.PI),lerp(y0,y1,u)+ny*bend*Math.sin(u*Math.PI)],rot=Math.atan2(y1-B(.86)[1],x1-B(.86)[0])+Math.PI/2+(o.twist||0);
  if(o.layer!=='front'){const wx=x1-Math.sin(rot)*0-Math.cos(rot-Math.PI/2)*46*s,wy=y1-Math.sin(rot-Math.PI/2)*46*s,P=[[wx,wy,33*s]];for(const u of[.72,.44,.2,.02]){const b=B(u);if(Math.hypot(b[0]-wx,b[1]-wy)>14*s&&(u<.7||d>150*s))P.push([b[0],b[1],s*lerp(56,40,u)])}
    if(P.length>1){forearm(g,P,o.hot||0,t);const q=g.createRadialGradient(x0,y0,10,x0,y0,(o.fade||120));q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.62,'rgba(0,0,0,.86)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(x0,y0,o.fade||120,0,TAU);g.fill()}}
  hand(g,x1,y1,s,rot,curl,t,Object.assign({},o,{arm:0}));return rot}

// ---------- phase 2: áo choàng thiên hà, đầu nhật thực ----------
let CLOAK;const cloakP=g=>{g.beginPath();g.moveTo(450,150);g.bezierCurveTo(360,176,290,176,196,236);g.bezierCurveTo(96,300,46,430,-30,612);g.lineTo(930,612);g.bezierCurveTo(854,430,804,300,704,236);g.bezierCurveTo(610,176,540,176,450,150);g.closePath()};
function cloak(){if(CLOAK)return CLOAK;const[c,g]=mk(W,H);g.save();cloakP(g);g.clip();const q=g.createLinearGradient(0,150,0,600);q.addColorStop(0,'#1b0f24');q.addColorStop(.5,'#0c0714');q.addColorStop(1,'#040207');g.fillStyle=q;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';for(let i=0;i<340;i++){const a=i*.21,d=8+i*1.05,x=450+Math.cos(a)*d*1.35+(rn(i)-.5)*60,y=360+Math.sin(a)*d*.72+(rn(i+1)-.5)*50;glow(g,x,y,10+rn(i+2)*26,['255,140,60','150,80,255','60,120,255'][i%3],.13)}
  for(let i=0;i<620;i++){const z=rn(i+4)>.95?2.6:1.3;g.fillStyle=`rgba(255,244,226,${.25+rn(i+5)*.75})`;g.fillRect(rn(i+6)*W,150+rn(i+7)*450,z,z)}glow(g,450,360,90,'255,232,190',.7);
  g.globalCompositeOperation='source-over';for(let i=0;i<15;i++){const u=i/14,x0=230+u*440,x1=-20+u*940;g.strokeStyle=`rgba(0,0,0,${.4+.3*(i%2)})`;g.lineWidth=9;g.beginPath();g.moveTo(x0,230);g.quadraticCurveTo(lerp(x0,x1,.35),400,x1,610);g.stroke();g.strokeStyle='rgba(232,180,94,.2)';g.lineWidth=1.4;g.stroke()}g.restore();
  cloakP(g);g.strokeStyle='#e8b45e';g.lineWidth=3;g.stroke();
  // giáp vai bằng xương
  for(const d of[-1,1])for(let i=0;i<5;i++){const x=450+d*(92+i*38),y=170+i*15;poly(g,[[x-d*24,y+6],[x+d*4,y-26-i*7],[x+d*22,y+12],[x,y+26]],i%2?'#d9ccb8':'#efe5d2','#2a1c20',2.5)}
  // chữ thêu dọc hai vạt
  g.font='700 20px "Chakra Petch",serif';g.textAlign='center';for(let i=0;i<13;i++)for(const d of[-1,1]){g.fillStyle=`rgba(255,207,138,${.75-i*.04})`;g.fillText(LET[(i*3+(d>0?9:0))%26],450+d*(44+i*5),214+i*31)}
  return CLOAK=c}
function eclipse(g,x,y,r,t,k=1,hot=0){add(g,()=>{glow(g,x,y,r*3.6,'255,130,40',.55*k);for(let i=0;i<40;i++){const a=i*TAU/40+Math.sin(t*.5+i)*.05,L=r*(1.32+.5*rn(i)+.22*Math.sin(t*3+i*1.7)+hot*.8);poly(g,[[x+Math.cos(a-.05)*r,y+Math.sin(a-.05)*r],[x+Math.cos(a)*L,y+Math.sin(a)*L],[x+Math.cos(a+.05)*r,y+Math.sin(a+.05)*r]],`rgba(255,${170+(i%3)*30},${80+(i%4)*30},${.5*k})`)}ring(g,x,y,r*1.03,'255,250,235',r*.09,k)});
  g.fillStyle='#000';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();add(g,()=>{const a=-.9+Math.sin(t*.3)*.2;glow(g,x+Math.cos(a)*r,y+Math.sin(a)*r,r*.62,'255,255,245',.95*k);glow(g,x+Math.cos(a)*r,y+Math.sin(a)*r,r*1.5,'255,200,120',.5*k)})}
function form2(g,t,o={}){const br=Math.sin(t*1.1)*5;g.save();g.translate(0,br);g.drawImage(cloak(),0,0);add(g,()=>{glow(g,450,360,120+Math.sin(t*2)*10,'255,214,150',.35);for(let i=0;i<40;i++){const a=i*2.4+t*.5,d=30+i*7;g.fillStyle=`rgba(255,240,215,${.35+.5*Math.sin(t*2.6+i)})`;g.fillRect(450+Math.cos(a)*d*1.3,360+Math.sin(a)*d*.62,2.2,2.2)}});
  for(const d of[-1,1])hand(g,450+d*(300+Math.sin(t*.9)*10),392+Math.sin(t*1.2+d)*12,.62,d*(-.32+.1*Math.sin(t)),.18+.12*Math.sin(t*1.3+d),t,{flip:d>0,arm:150,hot:o.hot});
  // mảnh mặt nạ vỡ quay quanh đầu
  const P=[];for(let i=0;i<9;i++){const a=t*.6+i*TAU/9;P.push([450+Math.cos(a)*168,146+Math.sin(a)*46,Math.sin(a),i])}const frag=([x,y,z,i])=>{g.save();g.translate(x,y);g.rotate(t+i);const r=17+z*5;poly(g,[[-r,-r*.5],[r*.7,-r*.8],[r,r*.5],[-r*.3,r]],z>0?'#f3ead9':'#9d8f80','#e8b45e',1.8);g.restore()};
  P.filter(p=>p[2]<0).forEach(frag);eclipse(g,450,146,72,t,1,o.hot||0);P.filter(p=>p[2]>=0).forEach(frag);
  if(o.flash>0)add(g,()=>glow(g,450,146,190,'255,255,255',o.flash*.9));g.restore()}

// ---------- phase 3: hợp thể từ 5 boss ----------
const ORG=[{id:'eye',n:'Ba Mắt',x:450,y:92,lx:450,ly:176,c:'140,255,100'},{id:'wing',n:'Cánh Băng',x:188,y:138,lx:150,ly:252,c:'150,226,255'},{id:'hand',n:'Tay Rối',x:712,y:138,lx:750,ly:252,c:'255,90,112'},{id:'core',n:'Lõi Null',x:450,y:258,lx:450,ly:352,c:'224,92,255'},{id:'tent',n:'Xúc Tu',x:196,y:398,lx:182,ly:430,c:'63,240,208'}];
function tentacle(g,x0,y0,len,ang,ph,w,t,a){let x=x0,y=y0,an=ang;g.lineCap='round';const P=[[x,y]];for(let i=0;i<16;i++){an+=Math.sin(t*2+ph+i*.5)*.16;x+=Math.cos(an)*len/16;y+=Math.sin(an)*len/16;P.push([x,y])}for(let pass=0;pass<2;pass++)for(let i=1;i<P.length;i++){g.strokeStyle=pass?`rgba(${40+i*4},${20+i*7},${88+i*6},${a})`:`rgba(3,1,8,${a})`;g.lineWidth=w*(1-i/18)+(pass?0:6);g.beginPath();g.moveTo(...P[i-1]);g.lineTo(...P[i]);g.stroke()}
  for(let i=2;i<P.length;i+=2){g.fillStyle=`rgba(63,240,208,${.8*a})`;g.beginPath();g.arc(P[i][0],P[i][1],Math.max(1.4,w*.13*(1-i/18)),0,TAU);g.fill()}}
function form3(g,t,o={}){const L=i=>o.hp?o.hp[i]>0?1:0:1,on=i=>o.on&&o.on.includes(i),fl=i=>o.fl?o.fl[i]||0:0,sway=Math.sin(t*.8)*6;g.save();g.translate(sway*.4,Math.sin(t*1.2)*5);
  g.globalAlpha=.9;g.drawImage(cloak(),0,0);g.globalAlpha=1;
  // cánh băng
  for(const d of[-1,1]){const a=L(1);g.save();g.translate(450+d*96,176);g.scale(d,1);g.globalAlpha=a?1:.28;for(let i=0;i<8;i++){const an=-1.12+i*.23+Math.sin(t*1.7+i*.3)*.07,len=(300-i*21)*(a?1:.55),q=g.createLinearGradient(0,0,Math.cos(an)*len,Math.sin(an)*len);q.addColorStop(0,'#2f63c9');q.addColorStop(.6,'#9fdcff');q.addColorStop(1,'#ffffff');poly(g,[[0,0],[Math.cos(an-.075)*len*.62,Math.sin(an-.075)*len*.62],[Math.cos(an)*len,Math.sin(an)*len],[Math.cos(an+.06)*len*.55,Math.sin(an+.06)*len*.55]],a?q:'#1c2438','#0a1a48',2)}if(on(1))add(g,()=>glow(g,150,-70,210,'150,226,255',.5+.3*Math.sin(t*8)));if(fl(1))add(g,()=>glow(g,150,-60,230,'255,255,255',fl(1)));g.restore()}
  // xúc tu
  if(L(4)){for(let i=0;i<8;i++){const d=i%2?1:-1,j=i>>1;tentacle(g,450+d*(120+j*92),604,196-j*8,-Math.PI/2+d*(.1+j*.1),i*1.7,38-j*4,t,1)}if(on(4))add(g,()=>{glow(g,196,430,170,'63,240,208',.4+.25*Math.sin(t*8));glow(g,704,430,170,'63,240,208',.4+.25*Math.sin(t*8))});if(fl(4))add(g,()=>glow(g,196,420,220,'255,255,255',fl(4)))}
  // bốn tay rối và sợi dây
  if(L(2)){for(let i=0;i<4;i++){const d=i%2?1:-1,j=i>>1,x=450+d*(238+j*74)+Math.sin(t*1.3+i)*9,y=212+j*96+Math.cos(t*1.5+i)*9;g.lineCap='round';for(const[w,c]of[[19,'#05020a'],[13,'#4a3658'],[4,'#b9a6c4']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(450+d*70,214+j*34);g.lineTo(450+d*(170+j*30),176+j*96);g.lineTo(x,y);g.stroke()}
      for(let f=-2;f<=2;f++){const an=(d>0?0:Math.PI)+f*.34;g.strokeStyle='#e4d8ea';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*30,y+Math.sin(an)*30);g.stroke();add(g,()=>{g.strokeStyle='rgba(255,70,100,.6)';g.lineWidth=1.4;g.beginPath();g.moveTo(x+Math.cos(an)*30,y+Math.sin(an)*30);g.lineTo(x+f*26+Math.sin(t*3+f)*6,y+190);g.stroke()})}}if(on(2))add(g,()=>glow(g,712,220,180,'255,90,112',.45+.25*Math.sin(t*8)));if(fl(2))add(g,()=>glow(g,712,200,220,'255,255,255',fl(2)))}
  // lõi khối lập phương trong lồng ngực
  g.fillStyle='#050208';g.beginPath();g.ellipse(450,258,86,80,0,0,TAU);g.fill();for(let i=0;i<5;i++)for(const d of[-1,1]){g.strokeStyle='#e9dfcd';g.lineWidth=8-i*.6;g.beginPath();g.moveTo(450+d*18,194+i*27);g.quadraticCurveTo(450+d*104,186+i*29,450+d*(82-i*7),232+i*24);g.stroke();g.strokeStyle='#4a3a38';g.lineWidth=1.4;g.stroke()}
  if(L(3)){g.save();g.translate(450,262);const j=on(3)&&Math.random()<.4?(Math.random()-.5)*16:0;g.rotate(Math.sin(t*.9)*.12);g.drawImage(NSK.face(),-52+j,-58,104,114);g.restore();add(g,()=>glow(g,450,262,on(3)?130:84,'224,92,255',on(3)?.6+.25*Math.sin(t*9):.4))}else add(g,()=>glow(g,450,262,50,'120,60,140',.4));if(fl(3))add(g,()=>glow(g,450,262,180,'255,255,255',fl(3)));
  // đầu: mặt nạ tách ba với ba con mắt
  mask(g,450,96,.62,t,{crack:1,crown:.9,flash:fl(0)});if(L(0))[[-27,-14,'255,70,90'],[0,-52,'255,205,60'],[27,-14,'190,110,255']].forEach(([dx,dy,c],i)=>{const x=450+dx,y=96+dy,op=Math.sin(t*1.7+i*2)>.97?.15:1;add(g,()=>glow(g,x,y,on(0)?40:22,c,on(0)?.7:.5));g.save();g.translate(x,y);g.scale(1,op);g.fillStyle='#fffdf2';g.beginPath();g.ellipse(0,0,13,10,0,0,TAU);g.fill();g.fillStyle=`rgb(${c})`;g.beginPath();g.arc(0,2,7,0,TAU);g.fill();g.fillStyle='#08020c';g.fillRect(-1.5,-5,3,13);g.restore()});
  g.restore()}

// ---------- phase 4: gương mặt ghép từ chữ ----------
let FACE4;const CX4=450,CY4=226;
function faceLayers(){if(FACE4)return FACE4;const L=[];for(let k=0;k<3;k++)L.push([mk(700,460),mk(700,170)]);let n=0;
  const F=(x,y)=>{// độ sáng của khuôn mặt tại (x,y), đơn vị -1..1
    const e=(x/.8)**2+((y+.02)/1)**2;if(e>1)return 0;let b=1-e*.55;const eye=d=>((x-d*.36)/.21)**2+((y+.16)/.115)**2;for(const d of[-1,1]){const q=eye(d);if(q<1)return .04;if(q<1.7)b*=.45}
    if(Math.abs(x)<.055&&y>-.2&&y<.2)b*=1.35;if(((x)/.12)**2+((y-.24)/.05)**2<1)b*=.4;const m=((x)/.4)**2+((y-.5)/.09)**2;if(m<1)return .02;if(Math.abs(x)>.3&&y>.12&&y<.36)b*=.7;if(y<-.36&&Math.abs(y+.36)<.035&&Math.abs(x)>.14&&Math.abs(x)<.6)b*=1.5;return Math.min(1,b*(x>0?.72:1))};
  for(let y=-1;y<=1;y+=.036)for(let x=-.84;x<=.84;x+=.037){const b=F(x,y);if(b<.03)continue;const i=n++,jaw=y>.49,g=L[i%3][jaw?1:0][1],s=9+b*10;g.font=`700 ${s}px "Chakra Petch",serif`;g.textAlign='center';g.fillStyle=`rgba(255,${206+b*48|0},${140+b*100|0},${.22+b*.78})`;g.fillText(LET[Math.floor(rn(i)*26)],350+x*330+(rn(i+1)-.5)*7,310+y*290+(rn(i+2)-.5)*7-(jaw?450:0))}
  return FACE4=L.map(([a,b])=>[a[0],b[0]])}
function form4(g,t,o={}){const m=o.mouth||0,L=faceLayers(),hot=o.hot||0;{const q=g.createRadialGradient(CX4,CY4,120,CX4,CY4,360);q.addColorStop(0,'rgba(0,0,0,.72)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(60,-150,780,750)}add(g,()=>{glow(g,CX4,CY4,420,'255,190,110',.2+.1*hot);
    L.forEach(([a,j],i)=>{const dx=Math.sin(t*.9+i*1.3)*(3+hot*7),dy=Math.cos(t*.8+i*1.7)*3;g.globalAlpha=.78+.22*Math.sin(t*1.6+i*1.25);g.drawImage(a,CX4-350+dx,CY4-310+dy);g.drawImage(j,CX4-350+dx,CY4+140+dy+m*56)});g.globalAlpha=1;
    for(const d of[-1,1]){const x=CX4+d*119,y=CY4-46;glow(g,x,y,74+hot*30,'255,110,40',.62+.2*Math.sin(t*2.4+d));glow(g,x+Math.sin(t*.7)*9,y,15,'255,252,235',1)}
    if(m>.05)glow(g,CX4,CY4+152+m*24,130*m+30,'255,170,80',.85*m);
    g.font='700 17px "Chakra Petch",serif';g.textAlign='center';for(let i=0;i<54;i++){const u=(t*(.07+rn(i)*.08)+rn(i+2))%1,a=rn(i+3)*TAU+t*.16*(i%2?1:-1),d=lerp(560,250,u);g.fillStyle=`rgba(255,226,170,${.7*Math.sin(u*Math.PI)})`;g.fillText(LET[i%26],CX4+Math.cos(a)*d,CY4+Math.sin(a)*d*.8)}});
  if(o.flash>0)add(g,()=>glow(g,CX4,CY4,360,'255,255,255',o.flash*.5))}

// ---------- phase 5: cả nền là con mắt ----------
let IRIS;function iris(){if(IRIS)return IRIS;const R=600,[c,g]=mk(R*2,R*2);g.translate(R,R);const q=g.createRadialGradient(0,0,110,0,0,R);q.addColorStop(0,'#fff0c4');q.addColorStop(.1,'#ffb347');q.addColorStop(.3,'#d8361e');q.addColorStop(.62,'#5a0716');q.addColorStop(.85,'#1a0208');q.addColorStop(1,'#050003');g.fillStyle=q;g.beginPath();g.arc(0,0,R,0,TAU);g.fill();
  for(let i=0;i<520;i++){const a=i*TAU/520+rn(i)*.01,r0=120+rn(i+1)*70,r1=260+rn(i+2)*330;g.strokeStyle=i%3===0?`rgba(255,226,150,${.12+rn(i+3)*.3})`:i%3===1?`rgba(20,0,6,${.2+rn(i+3)*.4})`:`rgba(255,90,40,${.12+rn(i+3)*.28})`;g.lineWidth=1+rn(i+4)*3.4;g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);g.quadraticCurveTo(Math.cos(a+.06)*(r0+r1)/2,Math.sin(a+.06)*(r0+r1)/2,Math.cos(a+.02)*r1,Math.sin(a+.02)*r1);g.stroke()}
  g.font='700 26px "Chakra Petch",serif';g.textAlign='center';for(let r=0;r<5;r++){const n=22+r*12,d=215+r*78;for(let i=0;i<n;i++){g.save();g.rotate(i*TAU/n+r*.2);g.fillStyle=`rgba(255,222,160,${.34-r*.04})`;g.fillText(LET[(i*3+r*5)%26],0,-d);g.restore()}}
  return IRIS=c}
function form5(g,t,o={}){const x=450+Math.sin(t*.5)*6,y=300,pr=o.pupil||172,op=o.lid==null?1:o.lid;g.fillStyle='#050003';g.fillRect(-20,-20,W+40,H+40);
  g.save();g.translate(x,y);g.rotate(t*.05);const s=1.02+.02*Math.sin(t*1.6);g.scale(s,s);g.drawImage(iris(),-600,-600);g.restore();
  add(g,()=>{for(let i=0;i<4;i++){const u=(t*.33+i/4)%1;ring(g,x,y,lerp(600,pr,u),'255,190,110',5*u+1,.5*Math.sin(u*Math.PI))}for(let i=0;i<70;i++){const u=1-((t*(.18+rn(i)*.2)+rn(i+5))%1),a=rn(i+6)*TAU+(1-u)*2.4,d=pr+u*430;g.fillStyle=`rgba(255,236,190,${.8*(1-u)})`;g.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,3,3)}});
  g.fillStyle='rgba(8,0,4,.42)';g.fillRect(-20,-20,W+40,H+40);hole(g,x,y,pr*(1+.02*Math.sin(t*4)),t,1,'255,120,50');
  // mí mắt khổng lồ với gai
  const lid=lerp(330,34,op)+Math.sin(t*.9)*6;for(const d of[-1,1]){const y0=d<0?-30:H+30,ed=d<0?lid:H-lid;g.fillStyle='#070106';g.beginPath();g.moveTo(-30,y0);g.lineTo(W+30,y0);g.lineTo(W+30,ed+d*-1*-74);g.quadraticCurveTo(450,ed-d*62,-30,ed+d*74);g.closePath();g.fill();g.strokeStyle='#8a1a20';g.lineWidth=5;g.beginPath();g.moveTo(-30,ed+d*74);g.quadraticCurveTo(450,ed-d*62,W+30,ed+d*74);g.stroke();
    for(let i=0;i<15;i++){const u=(i+.5)/15,px=-30+u*(W+60),py=(1-u)**2*(ed+d*74)+2*u*(1-u)*(ed-d*62)+u*u*(ed+d*74);poly(g,[[px-9,py+d*3],[px+(u-.5)*46,py-d*(34+(i%3)*12)],[px+9,py+d*3]],'#0c0208','#8a1a20',1.6)}}}
return{tentacle,W,H,TAU,cl,lerp,eo,ei,seg,io,rn,mk,add,glow,ring,poly,path,GOLD,LET,voidBg,shards,backdrop,hole,rift,jag,mask,hand,iris,reach,limb,spline,forearm,cloak,eclipse,form2,form3,form4,form5,ORG,faceLayers,iris}})();
