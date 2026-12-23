// ===== ABYSSAL NIGHTMARE =====
// Máu, câu hỏi, đạn: luật boss chung. Riêng boss này: ÁNH SÁNG của thuyền, xúc tu, mục tiêu rơi, ẢO ẢNH (đèn mồi) và NUỐT CHỬNG.
const BOSS_ABYSS={id:8,n:'Abyssal Nightmare',t:'Ác mộng vực sâu',an:true};
// Chỉnh độ khó riêng của boss này ở đây (giây / hệ số)
//  q: thời gian mỗi câu GĐ1 · tl: thời gian mỗi xúc tu · drain: năng lượng mất mỗi giây cho MỖI xúc tu còn sống
//  dim: ánh sáng mất mỗi giây · sw: số giây để thoát khỏi bụng · mi: số giây chọn đèn thật
//  gap: [lúc đầu, nhanh nhất] giữa 2 đợt mục tiêu · fall: hệ số tốc độ rơi · ratio: tỉ lệ chữ cái được gợi ý
const ANB={easy:{dim:.014,sw:30,mi:20,q:18,tl:24,drain:.8,gap:[8,6],fall:.75,ratio:.6},
  normal:{dim:.02,sw:23,mi:15,q:14,tl:18,drain:1.2,gap:[6.5,4.5],fall:.85,ratio:.5},
  hard:{dim:.027,sw:18,mi:12,q:11,tl:14,drain:1.6,gap:[5,3.5],fall:1,ratio:.4},ultra:{dim:.03,sw:17,mi:11,q:10,tl:13,drain:1.7,gap:[4.8,3.3],fall:1.05,ratio:.38}};
const AN=(()=>{
const TAU=Math.PI*2,K=3,R=(a,c)=>a+Math.random()*(c-a),S={};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const poly=(g,p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const ell=(g,x,y,rx,ry,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()};
const ln=(g,a,b,c,w=1.2)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
const lg=(g,x0,y0,x1,y1,s)=>{const r=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>r.addColorStop(i/(s.length-1),c));return r};
const mir=(g,w,fn)=>{fn();g.save();g.translate(w,0);g.scale(-1,1);fn();g.restore()};
const glow=(c,x,y,r,c0,c1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
function pix(c,g){const w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data;
 for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
 const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]===255,o=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x+1,y)||A(x-1,y)||A(x,y+1)||A(x,y-1)))o.push((y*w+x)*4);
 o.forEach(i=>{d[i]=5;d[i+1]=3;d[i+2]=15;d[i+3]=255});g.putImageData(im,0,0);return c}

/* ---------- sprite ---------- */
function mkWing(){const[c,g]=mk(64,60);
 const mem=()=>{g.beginPath();[[60,32],[34,4],[4,14],[12,24],[2,36],[14,38],[10,52],[24,44],[28,59],[38,44],[46,56],[52,42],[60,40]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
 mem();g.fillStyle=lg(g,2,6,60,44,['#0c0724','#35197a','#7a3fd0']);g.fill();
 g.save();mem();g.clip();g.fillStyle='rgba(190,130,255,.16)';g.beginPath();g.moveTo(60,32);g.lineTo(34,4);g.lineTo(20,8);g.lineTo(44,38);g.fill();g.restore();
 const bn='#d9ccff';ln(g,[58,34],[34,4],bn,2.6);[[4,14],[2,36],[10,52],[28,59],[46,56]].forEach(p=>ln(g,[58,34],p,bn,1.5));
 g.fillStyle='#3ff0d0';[[30,20],[18,28],[40,40],[24,48],[50,34]].forEach(p=>g.fillRect(p[0],p[1],1,1));
 return pix(c,g)}
function mkHead(open){const[c,g]=mk(56,54);
 mir(g,56,()=>{poly(g,[[14,14],[7,9],[3,0],[10,5],[17,10]],lg(g,3,0,16,14,['#fff','#9a7ce0']));
  poly(g,[[10,24],[2,21],[0,13],[8,17]],'#cbbcff');poly(g,[[15,36],[6,40],[8,33]],'#7a3fd0')});
 ell(g,28,22,22,19,lg(g,0,3,0,40,['#7a46c8','#35197a','#150a38']));
 poly(g,[[15,13],[28,8],[41,13],[36,15],[28,12],[20,15]],'#5a2fa0');
 ell(g,28,20,11,10,'#05010f');
 mir(g,56,()=>{ell(g,15,27,4,3.5,'#05010f');ln(g,[12,16],[8,24],'#b04cff',1);ln(g,[16,12],[14,19],'#b04cff',1)});
 const h=open?47:38;
 poly(g,[[12,31],[44,31],[41,h],[15,h]],'#12062a');
 poly(g,[[14,h],[42,h],[38,h+5],[18,h+5]],lg(g,0,h,0,h+5,['#5a2fa0','#1a0c44']));
 const tt=open?8:5;for(let x=14;x<42;x+=4){poly(g,[[x,31],[x+2,31+tt],[x+4,31]],'#efe6ff');poly(g,[[x+2,h],[x+4,h-tt+1],[x+6,h]],'#d9ccff')}
 if(open)glowFix=1;
 return pix(c,g)}
let glowFix=0;
const sp=()=>S.head?S:Object.assign(S,{wing:mkWing(),head:mkHead(0),ho:mkHead(1)});

/* ---------- helpers ---------- */
const mx=(a,b,u)=>`rgb(${a.map((v,i)=>v+(b[i]-v)*u|0)})`;
function tpts(x0,y0,x1,y1,tick,seed,amp,n=14){const P=[],L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L;
 for(let i=0;i<=n;i++){const u=i/n,o=Math.sin(tick*2.2+seed+u*5)*amp*Math.sin(Math.PI*u*.9+.2)*u;P.push([x0+(x1-x0)*u+nx*o,y0+(y1-y0)*u+ny*o])}return P}
function tent(c,P,w0,w1,a,b2,suck){c.save();c.lineCap='round';
 for(let pass=0;pass<2;pass++)for(let i=1;i<P.length;i++){const u=i/P.length,w=w0+(w1-w0)*u;
  c.strokeStyle=pass?mx(a,b2,u):'#05030f';c.lineWidth=pass?w:w+5;c.beginPath();c.moveTo(P[i-1][0],P[i-1][1]);c.lineTo(P[i][0],P[i][1]);c.stroke()}
 if(suck)for(let i=2;i<P.length;i+=2){const u=i/P.length,w=w0+(w1-w0)*u;c.fillStyle='rgba(255,170,240,.75)';c.beginPath();c.arc(P[i][0],P[i][1]+w*.15,Math.max(1.5,w*.2),0,TAU);c.fill()}
 c.restore()}
function eye(c,x,y,r,o,lx,ly,col){if(o<.05)return;
 c.save();c.globalCompositeOperation='lighter';glow(c,x,y,r*2.4,`rgba(${col},.5)`,`rgba(${col},0)`);c.restore();
 c.save();c.beginPath();c.ellipse(x,y,r,r*o,0,0,TAU);c.clip();
 glow(c,x,y,r,'#fff4ff',`rgb(${col})`);
 c.fillStyle=`rgb(${col})`;c.beginPath();c.arc(x+lx*r*.3,y+ly*r*.25,r*.58,0,TAU);c.fill();
 c.fillStyle='#05010f';c.beginPath();c.ellipse(x+lx*r*.3,y+ly*r*.25,r*.13,r*.52,0,0,TAU);c.fill();
 c.fillStyle='#fff';c.fillRect(x+lx*r*.3-r*.3,y+ly*r*.25-r*.3,r*.16,r*.16);c.restore();
 c.strokeStyle='#05030f';c.lineWidth=3;c.beginPath();c.ellipse(x,y,r,r*o,0,0,TAU);c.stroke()}
const pill=(c,x,y,w,typed,col='#b04cff')=>BOARDS.abyssTag(c,x,y,w,typed,col);

/* ---------- BOSS ---------- */
function draw(c,b,tick,SH){
 const s=sp(),q=b.phase,f=b.fr||{},t=b.age;if(b.dead<0)return;
 const sd=f.sd,dr=sd&&sd.tents.some(x=>!x.dead),open=dr||f.roar>0||(q===3&&Math.sin(tick*3)>.5),
  sh=q===3?3:0,bx=b.x+R(-sh,sh),by=b.y+Math.sin(t*2)*5+R(-sh,sh),
  dx=SH.x-bx,dy=SH.y-by,L=Math.hypot(dx,dy)||1,lx=dx/L,ly=dy/L,
  col=['255,70,220','60,255,210','255,50,70'][q-1],blink=(tick%4<.14)?.12:1;
 c.save();c.imageSmoothingEnabled=false;
 if(b.dead>0)c.globalAlpha=(Math.floor(tick*20)%2?.45:1)*Math.min(1,b.dead/.6);
 // aura tối + viền tím
 const R0=170+q*14+Math.sin(tick*2)*8;glow(c,bx,by,R0+40,'rgba(14,2,34,.75)','rgba(14,2,34,0)');
 c.save();c.globalCompositeOperation='lighter';glow(c,bx,by,R0,`rgba(${['110,40,200','40,150,170','190,30,70'][q-1]},.3)`,'rgba(0,0,0,0)');c.restore();
 // gai bóng (phase 2-3)
 if(q>=2){const n=q===3?10:6;for(let i=0;i<n;i++){const a=i*TAU/n+tick*(q===3?.2:.1),Ln=(q===3?200:170)+Math.sin(tick*3+i)*10;
  c.save();c.translate(bx,by-20);c.rotate(a);c.beginPath();c.moveTo(80,-10);c.lineTo(Ln,0);c.lineTo(80,10);c.closePath();
  c.fillStyle=lg(c,80,0,Ln,0,['rgba(20,8,50,.9)',`rgba(${col},.9)`]);c.fill();c.strokeStyle='rgba(5,3,15,.9)';c.lineWidth=2;c.stroke();c.restore()}}
 // tua xúc tu dưới thân
 const nT=[5,7,9][q-1];
 for(let i=0;i<nT;i++){const u=(i-(nT-1)/2)/((nT-1)/2),x0=bx+u*52,y0=by+34;
  tent(c,tpts(x0,y0,x0+u*38,y0+105+(i%2)*28,tick,i*1.7,16),13,3,[40,18,90],[130,60,210],true)}
 const parts=cc=>{
  const a=.12+Math.sin(t*[2,3,4.5][q-1])*[.12,.18,.24][q-1];
  for(const sd2 of[1,-1]){cc.save();cc.translate(bx-sd2*18*K,by-14);cc.scale(sd2*K,K);cc.rotate(a);cc.drawImage(s.wing,-60,-38);cc.restore()}
  cc.drawImage(open?s.ho:s.head,bx-28*K,by-36*K,56*K,54*K)};
 parts(c);
 if(b.flash>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=b.flash*.8;parts(c);c.restore()}
 // họng phát sáng
 c.save();c.globalCompositeOperation='lighter';
 if(open)glow(c,bx,by+14,34+Math.sin(tick*9)*4,`rgba(${col},.8)`,'rgba(0,0,0,0)');
 // vết nứt rune trán
 c.strokeStyle=`rgba(${col},${.5+.3*Math.sin(tick*3)})`;c.lineWidth=2;
 for(const sd2 of[-1,1]){c.beginPath();c.moveTo(bx+sd2*36,by-70);c.lineTo(bx+sd2*50,by-48);c.lineTo(bx+sd2*42,by-34);c.stroke()}
 c.restore();
 // mắt: giữa luôn mở, mắt phụ mở dần theo phase
 eye(c,bx,by-51,24,blink,lx,ly,col);
 eye(c,bx-39,by-30,9,q>=2?blink:.25,lx,ly,col);eye(c,bx+39,by-30,9,q>=2?blink:.25,lx,ly,col);
 if(q===3){eye(c,bx-26,by-86,8,blink,lx,ly,col);eye(c,bx+26,by-86,8,blink,lx,ly,col)}
 // hồn ma quay quanh
 const nS=[3,5,7][q-1];c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<nS;i++){const a=tick*(.8+q*.3)+i*TAU/nS;for(let k=0;k<4;k++){const aa=a-k*.12;
  glow(c,bx+Math.cos(aa)*(215+q*10),by+Math.sin(aa)*80,(10-k*2),k?`rgba(${col},${.5-k*.1})`:'rgba(255,255,255,.95)',`rgba(${col},0)`)}}
 c.restore();c.restore()}

/* ---------- ÁNH SÁNG: ngoài vùng sáng quanh thuyền, mọi thứ chìm vào bóng tối ---------- */
const lightR=L=>80+L*360;
function dark(c,SH,L,max,W,H,tick){const r=lightR(L)+Math.sin(tick*5)*5,g=c.createRadialGradient(SH.x,SH.y,r*.4,SH.x,SH.y,r*1.2);
 g.addColorStop(0,'rgba(2,1,10,0)');g.addColorStop(.55,`rgba(2,1,10,${max*.45})`);g.addColorStop(1,`rgba(2,1,10,${max})`);c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.globalCompositeOperation='lighter';glow(c,SH.x,SH.y,r*.5,'rgba(90,230,220,.16)','rgba(90,230,220,0)');
 c.strokeStyle=`rgba(140,255,235,${L<.25?.25+.25*Math.sin(tick*9):.13})`;c.lineWidth=2;c.setLineDash([3,12]);c.lineDashOffset=-tick*20;c.beginPath();c.arc(SH.x,SH.y,r*.8,0,TAU);c.stroke();c.restore()}
// mắt của boss và cần câu phát sáng: thứ duy nhất thấy rõ trong bóng tối
function beacon(c,b,SH,tick){const q=b.phase,bx=b.x,by=b.y+Math.sin(b.age*2)*5,dx=SH.x-bx,dy=SH.y-by,L=Math.hypot(dx,dy)||1,lx=dx/L,ly=dy/L,
  col=['255,70,220','60,255,210','255,50,70'][q-1],bl=(tick%4<.14)?.12:1;
 eye(c,bx,by-51,24,bl,lx,ly,col);eye(c,bx-39,by-30,9,q>=2?bl:.25,lx,ly,col);eye(c,bx+39,by-30,9,q>=2?bl:.25,lx,ly,col);
 if(q===3){eye(c,bx-26,by-86,8,bl,lx,ly,col);eye(c,bx+26,by-86,8,bl,lx,ly,col)}
 if(q===3)return;
 const ox=bx+Math.sin(tick*1.4)*95,oy=by+100+Math.sin(tick*2.8)*18;
 c.strokeStyle='#05030f';c.lineWidth=7;c.beginPath();c.moveTo(bx,by-72);c.bezierCurveTo(bx+(ox-bx)*1.7,by-170,ox+(ox-bx)*.5,oy-90,ox,oy);c.stroke();
 c.strokeStyle='#6a3ab8';c.lineWidth=3;c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,ox,oy,52+Math.sin(tick*6)*7,`rgba(${col},.75)`,`rgba(${col},0)`);glow(c,ox,oy,14,'#fff',`rgba(${col},.2)`);
 for(let i=0;i<6;i++){const a=tick*2+i;glow(c,ox+Math.cos(a)*(24+i*3),oy+Math.sin(a*1.3)*20,3,'#fff',`rgba(${col},0)`)}c.restore()}
// tia sáng lọc qua nước, bong bóng, mắt rình trong bóng tối
function sea(c,tick,W,H,q){c.save();c.globalCompositeOperation='lighter';
 const rc=['90,90,255','63,240,208','255,60,120'][q-1];
 for(let i=0;i<6;i++){const x=80+i*150+Math.sin(tick*.4+i*2)*50,a=.05+.035*Math.sin(tick*.9+i*1.7);c.fillStyle=lg(c,0,0,0,H,[`rgba(${rc},${a*1.8})`,`rgba(${rc},0)`]);
  c.beginPath();c.moveTo(x-14,0);c.lineTo(x+22,0);c.lineTo(x-60+Math.sin(tick+i)*20,H);c.lineTo(x-150,H);c.closePath();c.fill()}
 c.strokeStyle='rgba(190,230,255,.32)';c.lineWidth=1.3;
 for(let i=0;i<34;i++){const u=(tick*(.06+(i%5)*.014)+i*.113)%1,x=(i*131)%W+Math.sin(tick*2+i)*9,r=1.5+(i%4)*1.4;c.beginPath();c.arc(x,H-u*H,r,0,TAU);c.stroke()}c.restore()}
function lurkers(c,tick){[[90,150],[800,120],[150,420],[760,400],[660,70],[240,90]].forEach(([x,y],i)=>{const o=Math.max(0,Math.sin(tick*.8+i*2.2));if(o<.15)return;
 for(const d of[-11,11]){c.fillStyle=`rgba(255,80,210,${o*.85})`;c.beginPath();c.ellipse(x+d,y,5,3*o,0,0,TAU);c.fill()}})}
// hàm khổng lồ phía sau boss ở phase 3
function maw(c,b,tick,k){if(!(k>0))return;c.save();c.globalAlpha=Math.min(1,k);const x=b.x*.3+315,y=b.y+40,o=(.82+.18*Math.sin(tick*1.6))*k;
 c.save();c.globalCompositeOperation='lighter';glow(c,x,y+20,330,'rgba(190,20,60,.55)','rgba(120,0,60,0)');c.restore();
 for(const s of[-1,1]){const yy=y+s*150*o;c.beginPath();c.moveTo(x-420,y);c.bezierCurveTo(x-340,yy+s*40,x+340,yy+s*40,x+420,y);c.bezierCurveTo(x+300,yy-s*45,x-300,yy-s*45,x-420,y);
  c.fillStyle=lg(c,0,yy-60,0,yy+60,['#2a0838','#10031f']);c.fill();c.strokeStyle='rgba(255,60,110,.8)';c.lineWidth=3;c.stroke();
  for(let i=0;i<17;i++){const u=(i+.5)/17,tx=x-360+u*720,base=y+s*150*o*Math.sin(Math.PI*u)*.72,len=(26+(i%3)*16)*Math.sin(Math.PI*u*.9+.15);
   c.fillStyle=lg(c,0,base,0,base-s*len,['#8a6ad0','#f4eaff']);c.beginPath();c.moveTo(tx-12,base);c.lineTo(tx,base-s*len);c.lineTo(tx+12,base);c.closePath();c.fill()}}
 c.restore()}
// ẢO ẢNH: ba đèn mồi, chỉ một đèn mang đúng từ
function lantern(c,x,y,word,typed,tick,i,age){const k=Math.min(1,age*2.5),sw=Math.sin(tick*1.7+i*2)*9;x+=sw;c.save();c.globalAlpha=k;
 c.strokeStyle='#05030f';c.lineWidth=5;c.beginPath();c.moveTo(x-sw*3,y-170);c.quadraticCurveTo(x+sw*2,y-95,x,y-40);c.stroke();c.strokeStyle='#5a34a0';c.lineWidth=2;c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,x,y-12,66+Math.sin(tick*5+i)*6,'rgba(255,190,90,.6)','rgba(255,150,60,0)');c.restore();
 glow(c,x,y-16,22,'#fff8d8','#ff9a3a');c.strokeStyle='#05030f';c.lineWidth=2.5;c.beginPath();c.arc(x,y-16,22,0,TAU);c.stroke();
 for(const d of[-.5,.5]){c.strokeStyle='rgba(120,40,10,.55)';c.beginPath();c.ellipse(x,y-16,22*Math.abs(d),22,0,0,TAU);c.stroke()}
 pill(c,x,y+28,word,typed,'#ffb45a');c.restore()}
/* ---------- NUỐT CHỬNG ---------- */
function jaws(c,SH,t,tick,W,H){const u=Math.min(1,t/1.6),e=u*u*u,x=SH.x,y=SH.y;c.save();
 c.fillStyle=`rgba(20,0,20,${.55*u})`;c.fillRect(0,0,W,H);
 for(const s of[-1,1]){const yy=s<0?y-90-330*(1-e):y+44+150*(1-e);c.beginPath();c.moveTo(x-260,yy+s*260);c.lineTo(x-230,yy);c.quadraticCurveTo(x,yy-s*40,x+230,yy);c.lineTo(x+260,yy+s*260);c.closePath();c.fillStyle='#150428';c.fill();c.strokeStyle='#ff3c6e';c.lineWidth=4;c.stroke();
  for(let i=0;i<11;i++){const tx=x-200+i*40,b0=yy-s*(1-Math.pow(i/5-1,2))*20,len=44+(i%2)*26;c.fillStyle='#efe6ff';c.beginPath();c.moveTo(tx-16,b0+s*3);c.lineTo(tx,b0-s*len);c.lineTo(tx+16,b0+s*3);c.closePath();c.fill()}}
 c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,80,140,${.4+.4*Math.sin(tick*18)})`;c.lineWidth=3;
 for(let i=0;i<14;i++){const a=i*TAU/14,d=80+((1-(tick*1.8+i*.19)%1))*220;c.beginPath();c.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d);c.lineTo(x+Math.cos(a)*(d-40),y+Math.sin(a)*(d-40));c.stroke()}
 c.restore()}
function belly(c,tick,W,H,WALL,ci,t){c.save();const pulse=Math.sin(tick*3.4);
 const g=c.createRadialGradient(W/2,H*.45,60,W/2,H*.45,H*.95);g.addColorStop(0,'#3a0a3e');g.addColorStop(.55,'#22062e');g.addColorStop(1,'#080110');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.lineCap='round';
 for(let i=0;i<7;i++){const k=((i/7+tick*.07)%1),w=120+k*400,yy=H*.45+k*k*250-110;c.globalAlpha=Math.min(1,k*2.5)*(1-k*.25);
  for(const s of[-1,1]){c.strokeStyle='#5a1a58';c.lineWidth=6+k*20;c.beginPath();c.moveTo(W/2+s*w*.25,yy-150*k-40);c.quadraticCurveTo(W/2+s*(w+pulse*10),yy-30,W/2+s*w*.72,yy+150*k+60);c.stroke();
   c.strokeStyle='rgba(255,120,170,.3)';c.lineWidth=1+k*3;c.stroke()}}
 c.globalAlpha=1;
 for(const s of[-1,1]){c.fillStyle='#14031f';c.beginPath();const x0=s<0?0:W;c.moveTo(x0,0);for(let y=0;y<=H;y+=40)c.lineTo(x0-s*(52+Math.sin(y*.045+tick*2.4)*18+pulse*7),y);c.lineTo(x0,H);c.closePath();c.fill();c.strokeStyle='rgba(255,70,130,.6)';c.lineWidth=3;c.stroke()}
 // ba cửa răng phía trên: mỗi từ đúng phá một cửa
 for(let i=ci;i<3;i++){const yy=196-i*48;c.fillStyle=`rgba(232,220,255,${i===ci?1:.5})`;for(let x=190;x<710;x+=40){c.beginPath();c.moveTo(x,yy);c.lineTo(x+20,yy+20+(i===ci?pulse*4:0));c.lineTo(x+40,yy);c.closePath();c.fill()}c.fillRect(190,yy-7,520,8)}
 c.globalCompositeOperation='lighter';
 glow(c,W/2,40,150,`rgba(140,255,235,${.18+ci*.16})`,'rgba(140,255,235,0)');
 for(let k=0;k<3;k++){c.strokeStyle=`rgba(120,255,120,${.55-k*.14})`;c.lineWidth=5-k;c.beginPath();for(let x=0;x<=W;x+=18){const y=WALL-22+k*9+Math.sin(x*.03+tick*(3+k)+k)*7;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
 for(let i=0;i<30;i++){const u=(tick*(.18+(i%4)*.05)+i*.137)%1;glow(c,(i*97)%W,WALL-u*260,3+(i%3)*2,`rgba(150,255,150,${.8*(1-u)})`,'rgba(0,0,0,0)')}
 if(t<.5){c.fillStyle=`rgba(255,60,120,${1-t*2})`;c.fillRect(0,0,W,H)}
 c.restore()}

/* ---------- SKILL 2: SOUL DRAIN ---------- */
function drain(c,b,SH,sd,tick){if(!sd)return;const n=sd.tents.length;c.save();
 sd.tents.forEach((T,i)=>{const dd=T.dead||0,k=dd?Math.max(0,1-dd/.5):Math.min(1,(T.grow=(T.grow||0)+.03)),x0=b.x+(i-(n-1)/2)*40,y0=b.y+34;
  if(dd>0){c.strokeStyle=`rgba(63,240,208,${Math.max(0,1-dd*3)})`;c.lineWidth=4;c.beginPath();c.arc(T.x,T.y,10+dd*160,0,TAU);c.stroke()}
  if(k<=0)return;const rt=Math.min(1,dd/.5),ex=T.x+(x0-T.x)*rt,ey=T.y+(y0-T.y)*rt;
  c.globalAlpha=k;const P=tpts(x0,y0,x0+(ex-x0)*Math.min(1,k+.2),y0+(ey-y0)*Math.min(1,k+.2),tick,i*2.3,dd?40:26);
  tent(c,P,16,7,[60,24,120],[160,80,240],true);if(dd){c.globalAlpha=1;return}
  c.save();c.globalCompositeOperation='lighter';
  for(let j=0;j<4;j++){const u=1-((tick*.55+j/4+i*.2)%1),p=P[Math.round(u*(P.length-1))];glow(c,p[0],p[1],8,'rgba(150,255,235,.95)','rgba(63,240,208,0)')}
  glow(c,T.x,T.y,18+Math.sin(tick*8)*3,'rgba(255,100,230,.7)','rgba(255,100,230,0)');c.restore();
  T.at=P[Math.floor(P.length*.55)];const m=T.slot||T.at;const ep=P[Math.floor(P.length*.8)];eye(c,ep[0],ep[1],9,Math.sin(tick*1.7+i*2)>.92?.15:1,0,.6,'63,240,208');pill(c,m[0],m[1],T.word,T.typed||0,'#3ff0d0');if(T.max){const u=Math.max(0,T.life/T.max);c.fillStyle='rgba(8,3,24,.9)';c.fillRect(m[0]-30,m[1]+16,60,5);c.fillStyle=u<.3?'#ff4060':'#3ff0d0';c.fillRect(m[0]-30,m[1]+16,60*u,5)}});
 c.restore()}
function shipDrain(c,SH,k,tick){if(!(k>0))return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=k;
 c.strokeStyle='rgba(63,240,208,.6)';c.lineWidth=3;c.beginPath();c.arc(SH.x,SH.y,38+Math.sin(tick*10)*3,0,TAU);c.stroke();
 for(let i=0;i<10;i++){const u=(tick*.8+i*.173)%1;glow(c,SH.x+Math.sin(i*5+tick*3)*26,SH.y-u*120,5*(1-u)+1,'rgba(150,255,235,.9)','rgba(63,240,208,0)')}c.restore()}

/* ---------- SKILL 3: NIGHTMARE REALM ---------- */
function realm(c,b,tick,W,H,WALL,layer,k){if(!(k>0))return;c.save();
 if(layer==='back'){
  const g=c.createRadialGradient(W/2,H*.35,40,W/2,H*.35,H);g.addColorStop(0,`rgba(100,10,60,${.6*k})`);g.addColorStop(.6,`rgba(40,5,70,${.65*k})`);g.addColorStop(1,`rgba(8,0,20,${.9*k})`);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.globalCompositeOperation='lighter';c.lineWidth=3;
  for(let a=0;a<5;a++){c.strokeStyle=`rgba(${a%2?'200,60,255':'255,60,100'},${.2*k})`;c.beginPath();
   for(let r=20;r<640;r+=10){const th=r*.012+tick*.4*(a%2?1:-1)+a*TAU/5,x=b.x+Math.cos(th)*r,y=b.y+Math.sin(th)*r*.7;r===20?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}
  c.globalCompositeOperation='source-over';
  for(let i=0;i<7;i++){const x=(i*173+60)%W,y=70+(i*97)%330,o=Math.max(0,Math.sin(tick*.7+i*1.9));if(o<.05)continue;
   c.fillStyle=`rgba(255,80,130,${.4*o*k})`;c.beginPath();c.ellipse(x,y,28,28*o,0,0,TAU);c.fill();c.fillStyle=`rgba(5,0,12,${.8*o*k})`;c.beginPath();c.ellipse(x,y,5,16*o,0,0,TAU);c.fill()}
  const fl=c.createLinearGradient(0,WALL-40,0,WALL+10);fl.addColorStop(0,'rgba(255,40,80,0)');fl.addColorStop(1,`rgba(255,40,80,${.45*k})`);c.fillStyle=fl;c.fillRect(0,WALL-40,W,50);realmFx(c,b,tick,W,H,WALL,k);
 }else{
  const lid=(70+Math.sin(tick*2)*6)*k;c.fillStyle='#05010c';
  for(const sg of[1,-1]){const y0=sg>0?0:H;c.beginPath();c.moveTo(0,y0);c.lineTo(W,y0);c.lineTo(W,y0+sg*lid);c.quadraticCurveTo(W/2,y0+sg*(lid+55*k),0,y0+sg*lid);c.closePath();c.fill();
   c.strokeStyle='#05010c';c.lineWidth=3;c.beginPath();for(let x=20;x<W;x+=34){const yy=y0+sg*(lid+55*k*(1-Math.pow(2*x/W-1,2))*.5*1.0);c.moveTo(x,yy);c.lineTo(x+4,yy+sg*14)}c.stroke()}
  const vg=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.85);vg.addColorStop(0,'rgba(255,30,70,0)');vg.addColorStop(1,`rgba(255,30,70,${(.2+.1*Math.sin(tick*6))*k})`);c.fillStyle=vg;c.fillRect(0,0,W,H);
  for(let i=0;i<30;i++){const x=(i*97+Math.sin(tick+i)*20)%W,y=H-((tick*(40+i%5*18)+i*53)%H);c.fillStyle=`rgba(255,${90+i%3*40},140,${.6*k})`;c.fillRect(x,y,2+i%2*2,2+i%2*2)}
 }c.restore()}
function target(c,T,tick){const d=T.dead||0,a=Math.min(1,T.age/.4);if(d>.35)return;c.save();
 if(T.age<.6){c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,80,160,${1-T.age/.6})`;c.lineWidth=3;
  for(let i=0;i<3;i++){c.beginPath();c.ellipse(T.x,T.y,10+T.age*80+i*8,(10+T.age*80)*.4,tick*4+i,0,TAU);c.stroke()}c.globalCompositeOperation='source-over'}
 if(d){c.globalAlpha=1-d/.35;c.translate(T.x,T.y);c.scale(1+d*3,1+d*3);c.translate(-T.x,-T.y)}else c.globalAlpha=a;
 c.save();c.globalCompositeOperation='lighter';glow(c,T.x,T.y,44,'rgba(190,40,220,.5)','rgba(0,0,0,0)');c.restore();
 for(let i=-1;i<=1;i++)tent(c,tpts(T.x+i*10,T.y+14,T.x+i*18,T.y+48,tick,i*2+T.x,8,6),7,2,[50,20,100],[140,60,220],false);
 c.fillStyle=lg(c,T.x-22,T.y-22,T.x+22,T.y+22,['#4a2090','#0a0220']);c.beginPath();c.arc(T.x,T.y,22,0,TAU);c.fill();c.strokeStyle='#05030f';c.lineWidth=3;c.stroke();
 eye(c,T.x,T.y,15,1,0,.6,'255,70,120');pill(c,T.x,T.y+66,T.word,T.typed||0,'#ff4678');c.restore()}

function arms(c,tick,W,k){c.save();for(let i=0;i<6;i++){const sd=i%2?1:-1,x0=sd>0?W+30:-30,y0=90+i*85,r=.22+.1*Math.sin(tick*.8+i),x1=x0+(W/2-x0)*r*k,y1=y0+Math.sin(tick+i)*40;
 c.globalAlpha=Math.min(1,k);tent(c,tpts(x0,y0,x1,y1,tick,i*1.9,36,16),30,7,[8,3,20],[46,20,90],false);
 eye(c,x1,y1,9,Math.max(0,Math.sin(tick*1.1+i*1.3)),0,0,'255,70,220')}c.restore()}
function cast(c,b,tick,W,H,t,name,sub,col){if(t<0||t>2.6)return;c.save();
 c.fillStyle=`rgba(${col},${Math.max(0,1-t/.5)*.5})`;c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';
 for(let i=0;i<3;i++){const u=t-i*.22;if(u<0||u>1.4)continue;c.strokeStyle=`rgba(${col},${(1-u/1.4)*.8})`;c.lineWidth=14*(1-u/1.4)+2;c.beginPath();c.ellipse(b.x,b.y,u*900,u*600,0,0,TAU);c.stroke()}
 for(let i=0;i<16;i++){const L=Math.min(1,t*2.5)*(500+i%3*120),al=Math.max(0,1-t/1.5)*.35;c.save();c.translate(b.x,b.y);c.rotate(i*TAU/16+t*.3);c.fillStyle=lg(c,0,0,L,0,[`rgba(${col},${al})`,`rgba(${col},0)`]);c.fillRect(0,-4-(i%2)*3,L,8+(i%2)*6);c.restore()}
 c.restore()}
function drainFx(c,b,SH,k,W,H,tick){if(!(k>0))return;c.save();c.globalCompositeOperation='lighter';const bx=b.x,by=b.y;
 const vg=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(40,255,200,${(.12+.08*Math.sin(tick*5))*k})`);c.fillStyle=vg;c.fillRect(0,0,W,H);
 for(let i=0;i<4;i++){const u=1-((tick*.5+i/4)%1);c.strokeStyle=`rgba(63,240,208,${(1-u)*.5*k})`;c.lineWidth=3+u*4;c.beginPath();c.ellipse(bx,by,60+u*420,40+u*280,0,0,TAU);c.stroke()}
 for(let i=0;i<46;i++){const u=1-((tick*.35+i*.137)%1),a=i*2.4+u*5,x0=bx+Math.cos(i*2.4)*(380+i%5*40),y0=by+Math.sin(i*2.4)*(260+i%4*40),e=u*u,x=bx+(x0-bx)*e+Math.cos(a)*30*u,y=by+(y0-by)*e+Math.sin(a)*20*u;
  glow(c,x,y,3+5*(1-u),`rgba(${i%3?'150,255,235':'255,120,230'},${.9*k})`,'rgba(0,0,0,0)')}
 const y2=by+30;c.strokeStyle=lg(c,SH.x,SH.y,bx,y2,[`rgba(63,240,208,${.55*k})`,`rgba(255,100,230,${.35*k})`]);c.lineWidth=10+4*Math.sin(tick*12);c.lineCap='round';c.beginPath();c.moveTo(SH.x,SH.y-10);c.lineTo(bx,y2);c.stroke();
 c.strokeStyle=`rgba(255,255,255,${.7*k})`;c.lineWidth=3;c.stroke();
 glow(c,bx,by-20,120+Math.sin(tick*9)*14,`rgba(63,240,208,${.38*k})`,'rgba(0,0,0,0)');c.restore();
 c.save();c.globalAlpha=.55*k;c.fillStyle='#2a1450';c.beginPath();c.moveTo(SH.x,SH.y-24);c.lineTo(SH.x+16,SH.y+20);c.lineTo(SH.x,SH.y+12);c.lineTo(SH.x-16,SH.y+20);c.closePath();c.fill();c.restore()}
function realmFx(c,b,tick,W,H,WALL,k){c.save();c.globalCompositeOperation='lighter';c.translate(b.x,b.y-10);
 for(let j=0;j<2;j++){c.save();c.rotate(tick*(j?-.3:.2));const r=330-j*90;c.strokeStyle=`rgba(255,50,90,${.45*k})`;c.lineWidth=3;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.beginPath();c.arc(0,0,r*.9,0,TAU);c.stroke();
  for(let i=0;i<24;i++){c.rotate(TAU/24);c.fillStyle=`rgba(255,90,120,${.5*k})`;c.fillRect(r*.9,-3,r*.1,i%2?3:8)}
  c.beginPath();for(let i=0;i<5;i++){const a=i*TAU*2/5;c.lineTo(Math.cos(a)*r*.88,Math.sin(a)*r*.88)}c.closePath();c.stroke();c.restore()}
 c.restore();c.save();c.globalCompositeOperation='lighter';
 const sd=Math.floor(tick*4),ph=(tick*4)%1;if(ph<.35){let x=(sd*379)%W,y=0;c.strokeStyle=`rgba(255,160,200,${(1-ph/.35)*k})`;c.lineWidth=3;c.shadowColor='#ff3060';c.shadowBlur=14;c.beginPath();c.moveTo(x,y);
  for(let i=0;i<9;i++){x+=Math.sin(sd*7+i*3.1)*50;y+=WALL/9;c.lineTo(x,y)}c.stroke();c.fillStyle=`rgba(255,60,100,${(1-ph/.35)*.12*k})`;c.fillRect(0,0,W,H)}
 c.restore();c.strokeStyle=`rgba(255,50,80,${.8*k})`;c.lineWidth=2;
 for(let i=0;i<9;i++){let x=i*W/8+(i%2)*20,y=WALL+8;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++){x+=Math.sin(i*5+j*2)*22;y-=9+j*3;c.lineTo(x,y)}c.stroke()}}
function strike(c,b,SH,s,tick,W,H){if(!s||s.t>2)return;const t=s.t,p=s.p,x=SH.x,y=SH.y,col=['255,70,220','63,240,208','255,50,70'][p-1],hit=t>.8,h=t-.8,bx=b.x,my=b.y+14;c.save();
 if(!hit){const u=t/.8;c.strokeStyle=`rgba(${col},${.3+.6*u})`;c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.arc(x,y,76,0,TAU);c.stroke();c.setLineDash([]);c.beginPath();c.arc(x,y,76-46*u,0,TAU);c.stroke();
  c.fillStyle=`rgba(${col},${.5+.5*u})`;c.font='bold 28px system-ui';c.textAlign='center';c.fillText('!',x,y-90)}
 c.globalCompositeOperation='lighter';
 if(p===1&&t>.4&&t<1.7){const e=Math.min(1,Math.max(0,(t-.55)/.25)),cy=y+10-480*(1-e*e);c.globalCompositeOperation='source-over';c.globalAlpha=t>1.4?Math.max(0,(1.7-t)/.3):1;
  for(let i=0;i<4;i++)tent(c,tpts(x+(i-1.5)*30,cy-120,x+(i-1.5)*22,cy,tick,i,hit?0:10,6),22,8,[12,4,30],[70,30,130],false);
  c.fillStyle='#e9e0ff';for(let i=0;i<4;i++){const fx=x+(i-1.5)*22;c.beginPath();c.moveTo(fx-7,cy);c.lineTo(fx,cy+22);c.lineTo(fx+7,cy);c.fill()}
  ell(c,x,cy-125,70,34,'#150a38');eye(c,x,cy-125,22,1,0,.8,col);c.globalAlpha=1;c.globalCompositeOperation='lighter'}
 if(p===2){if(!hit){glow(c,bx,my,18+t*60,`rgba(${col},.9)`,'rgba(0,0,0,0)');for(let i=0;i<10;i++){const a=i*TAU/10+tick*6,d=(1-t/.8)*110+10;glow(c,bx+Math.cos(a)*d,my+Math.sin(a)*d*.7,4,'rgba(200,255,245,.9)','rgba(0,0,0,0)')}}
  else if(h<.7){const w=(1-h/.7)*34+4;c.lineCap='round';c.strokeStyle=`rgba(${col},.6)`;c.lineWidth=w*1.8;c.beginPath();c.moveTo(bx,my);c.lineTo(x,y);c.stroke();c.strokeStyle='#fff';c.lineWidth=w*.5;c.stroke()}}
 if(p===3)[[0,-51],[-39,-30],[39,-30],[-26,-86],[26,-86]].forEach(([ox,oy])=>{const ex=bx+ox,ey=b.y+oy;
  if(!hit){c.strokeStyle=`rgba(${col},${.2+.4*t})`;c.lineWidth=1.5;c.beginPath();c.moveTo(ex,ey);c.lineTo(x,y);c.stroke();glow(c,ex,ey,10+t*20,`rgba(${col},.9)`,'rgba(0,0,0,0)')}
  else if(h<.6){const w=(1-h/.6)*16+2;c.strokeStyle=`rgba(${col},.7)`;c.lineWidth=w*1.6;c.beginPath();c.moveTo(ex,ey);c.lineTo(x,y);c.stroke();c.strokeStyle='#fff';c.lineWidth=w*.4;c.stroke()}});
 if(hit){const f=Math.max(0,1-h/.9);glow(c,x,y,60+h*150,`rgba(${col},${.8*f})`,'rgba(0,0,0,0)');c.strokeStyle=`rgba(${col},${f})`;c.lineWidth=10*f+1;c.beginPath();c.arc(x,y,h*420,0,TAU);c.stroke();
  for(let i=0;i<20;i++){const a=i*TAU/20,d=h*(200+i%4*80);c.fillStyle=`rgba(255,255,255,${f})`;c.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d*.8,4,4)}
  c.fillStyle=`rgba(${col},${.35*f})`;c.fillRect(0,0,W,H)}
 c.restore()}
return{draw,drain,shipDrain,realm,target,cast,drainFx,strike,arms,dark,beacon,sea,lurkers,maw,lantern,jaws,belly,lightR}})();

// ===== Ảnh boss cho màn tổng kết =====
(function(){const c=document.createElement('canvas');c.width=520;c.height=360;AN.draw(c.getContext('2d'),{x:260,y:185,phase:1,age:0,flash:0,dead:0,fr:{}},.5,{x:260,y:600});SPRD.b8=c.toDataURL();SPRI.b8=c})();

// ===== Luật riêng =====
const anBal=()=>ANB[G.diff]||ANB.normal;
const anNew=()=>({in:0,L:1,mi:null,sw:null,mc:0,swT:99,miT:99,maw:0,dk:0,realm:0,sd:null,tg:[],spawn:1,rt:0,roar:0,n:0,cast:9,strike:{t:9,p:1}});
const anView=b=>({x:b.x,y:b.y,phase:b.phase,age:b.age,flash:b.flash,dead:b.dead,fr:b.an});
const anLive=a=>[...(a.sd?a.sd.tents.filter(t=>!t.dead):[]),...a.tg.filter(t=>!t.dead)];
// Từ cho xúc tu / mục tiêu: lấy trong Unit đang chơi, ưu tiên từ ngắn, không trùng đáp án đang hiện
function anWord(skip){
  const used=anLive(G.boss.an).flatMap(o=>o.v.keys),free=v=>v!==skip&&!v.keys.some(k=>used.includes(k));
  let pool=G.pool.filter(v=>/^[a-z]+( [a-z]+)?$/i.test(v.en)&&v.len<=7&&free(v));
  if(!pool.length)pool=G.pool.filter(free);
  const v=pool[Math.floor(Math.random()*pool.length)];
  return{v,h:hint(v.en,anBal().ratio),word:'',typed:0,dead:0}}
// Ô chữ: gợi ý kiểu M _ M, chữ đã gõ đúng hiện dần
function anShow(o,buf){
  const en=o.v.en.toUpperCase(),gap=o.h.length!==en.length?2:1;
  let n=buf&&nz(o.v.en).startsWith(buf)?buf.length:0,end=0;
  const out=[...o.h];
  for(let i=0;i<en.length&&n>0;i++){out[i*gap]=en[i];if(/[A-Z0-9]/.test(en[i]))n--;end=i*gap+1}
  o.word=out.join('');o.typed=end}
const anTent=(i,skip)=>Object.assign(anWord(skip),{x:SH.x+(i-1.5)*34,y:SH.y-6,life:anBal().tl,max:anBal().tl,slot:[i<2?262:638,i%2?392:308]});
function anEnter(n){
  const b=G.boss,a=b.an;b.phase=n;a.tg=[];a.sd=null;a.L=1;a.rt=0;a.spawn=1.2;a.cast=0;shake=14;a.mi=a.sw=null;a.mc=0;a.swT=n===2?13:24;a.miT=n===3?11:99;
  b.banner={t:['SHADOW VEIL','SOUL DRAIN','NIGHTMARE REALM'][n-1],s:['Bóng tối nuốt chửng chiến trường','Rút cạn sinh lực! Gõ từ để phá xúc tu','Vực sâu mở ra! Bắn hạ ác mộng'][n-1],l:2.4};
  inp.value='';
  if(n===1){b.limit=anBal().q;b.t=b.limit;return}
  b.cur=null;inp.placeholder=n===2?'Gõ từ để phá xúc tu':'Gõ từ để phá mục tiêu';
  if(n===2){a.sd={tents:[]};for(let i=0;i<4;i++)a.sd.tents.push(anTent(i))}}
function anStrike(p){const a=G.boss.an;if(a.strike.t<2)return;a.strike={t:0,p};a.roar=.9}
const anIdle=()=>{inp.placeholder=['Gõ đáp án để tấn công Boss','Gõ từ để phá xúc tu','Gõ từ để phá mục tiêu'][G.boss.phase-1]};
const anLight=d=>{const a=G.boss.an;a.L=Math.max(0,Math.min(1,a.L+d))};
// ẢO ẢNH: ba đèn mồi, chỉ một đèn đúng nghĩa; gõ từ của đèn giả bị cắn mất 1 tim
function anMirage(){
  const b=G.boss,a=b.an,real=anWord().v,no=v=>v!==real&&v.vi!==real.vi&&!v.keys.some(k=>real.keys.includes(k)),simple=v=>/^[a-z]+$/i.test(v.en)&&v.len<=8;
  let pool=G.pool.filter(v=>no(v)&&simple(v));if(pool.length<2)pool=G.pool.filter(no);
  if(pool.length<2)return false;
  // ưu tiên mồi cùng chữ cái đầu / gần độ dài để khó phân biệt
  const score=v=>(v.en[0].toLowerCase()===real.en[0].toLowerCase()?3:0)+(Math.abs(v.len-real.len)<=1?1:0)+Math.random();
  const fakes=pool.map(v=>[score(v),v]).sort((p,q)=>q[0]-p[0]).slice(0,2).map(x=>x[1]);
  const opts=[real,...fakes].sort(()=>Math.random()-.5).map((v,i)=>({v,h:hint(v.en,anBal().ratio),word:'',typed:0,x:190+i*260,y:212-(i===1?30:0),real:v===real}));
  a.mi={opts,age:0};b.cur={v:real,h:hint(real.en,0)};b.limit=b.t=anBal().mi;inp.value='';inp.placeholder='Gõ từ trên chiếc đèn ĐÚNG NGHĨA';SFX.play('ab_mirage');return true}
function anMirageEnd(){const b=G.boss,a=b.an;a.mi=null;a.mc=0;a.miT=26;inp.value='';if(b.phase===1){b.limit=anBal().q;b.qi++;nextQ()}else b.cur=null;anIdle()}
// NUỐT CHỬNG: 1,6 giây há hàm, sau đó ở trong bụng và gõ 3 từ để thoát
function anSwallow(){const b=G.boss,a=b.an;a.sw={st:'jaws',t:0,ci:0,words:[]};a.tg=[];b.cur=null;inp.value='';inp.placeholder='Nó đang nuốt chửng bạn...';SFX.play('ab_gulp')}
function anSwallowEnd(ok){const b=G.boss,a=b.an;a.sw=null;a.swT=34;a.spawn=2.5;b.cur=null;inp.value='';G.white=.8;shake=16;
  if(a.sd)a.sd.tents.forEach((T,i)=>a.sd.tents[i]=anTent(i));anIdle();
  if(ok){anLight(.5);b.hp=Math.max(0,b.hp-6*ABL.bossMul());b.flash=1;float('Thoát ra!',SH.x,SH.y-70,'#7dffea');bossHit()}}
// Mất 1 tim; trả về true nếu thua
function anHurt(){if(ABL.guard())return false;G.hearts--;G.combo=0;G.flash=1;shake=Math.max(shake,9);boom(SH.x,SH.y,true);float('-1 máu',SH.x,SH.y-50,'#ff6b6b');hud();
  if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return true}return false}
function anTick(b,dt){
  const a=b.an,B_=anBal();
  if(!a.in){a.in=1;anEnter(b.phase)}
  if(!a.sw)bossMove(b,dt,[.7,1.1,1.6][b.phase-1],60+30*b.phase);
  b.y+=(175-b.y)*Math.min(1,dt*3);
  a.cast+=dt;a.roar=Math.max(0,a.roar-dt);
  const ease=(k,t)=>a[k]+=(t-a[k])*Math.min(1,dt*2.5);ease('realm',b.phase===3?1:0);ease('maw',b.phase===3?1:0);ease('dk',1);
  if(a.strike.t<9){const o=a.strike.t;a.strike.t+=dt;if(o<.8&&a.strike.t>=.8&&anHurt())return}
  // đang bị nuốt: mọi thứ bên ngoài dừng lại
  if(a.sw){const w=a.sw;w.t+=dt;
    if(w.st==='jaws'){if(w.t>=1.6){const pool=G.pool.filter(v=>v.len<=7),src=(pool.length>=3?pool:G.pool).slice();
        while(w.words.length<3&&src.length)w.words.push(src.splice(Math.floor(Math.random()*src.length),1)[0]);
        w.st='in';w.t=0;b.cur={v:w.words[0],h:hint(w.words[0].en,.4)};b.limit=b.t=B_.sw;inp.value='';inp.placeholder='Gõ 3 từ để thoát ra!';shake=14}}
    else{b.t-=dt;if(b.t<=0){miss(b.cur&&b.cur.v);if(anHurt())return;anSwallowEnd(false)}}
    return}
  // đang chọn đèn
  if(a.mi){a.mi.age+=dt;b.t-=dt;if(b.t<=0){miss(b.cur&&b.cur.v);anLight(-.3);anStrike(b.phase);anMirageEnd()}return}
  // ánh sáng tắt dần; xúc tu còn sống hút thêm
  const live=a.sd?a.sd.tents.filter(t=>!t.dead).length:0;
  anLight(-(B_.dim+live*B_.drain*.006)*dt);
  if(a.L<=0){a.L=.6;float('Bóng tối cắn!',SH.x,SH.y-80,'#c8a0ff');if(anHurt())return}
  if(b.phase>1){a.swT-=dt;if(a.swT<=0){anSwallow();return}}
  if(b.phase===3){a.miT-=dt;if(a.miT<=0){if(anMirage())return;a.miT=20}}
  if(b.phase===1){
    b.t-=dt;if(b.t<=0){miss(b.cur&&b.cur.v);anStrike(1);anLight(-.12);swapQ();nextQ()}
  }else if(b.phase===2){
    a.sd.tents.forEach((T,i)=>{
      if(T.dead){T.dead+=dt;if(T.dead>2)a.sd.tents[i]=anTent(i,T.v)}
      else{T.life-=dt;if(T.life<=0){miss(T.v);T.dead=.001;anStrike(2)}}});
  }else{
    a.rt+=dt;a.spawn-=dt;
    if(a.spawn<=0){a.spawn=Math.max(B_.gap[1],B_.gap[0]-a.rt/50);
      for(let i=0;i<2&&a.tg.length<5;i++){let x,k=0;do x=rnd(90,W-90);while(k++<20&&a.tg.some(t=>Math.abs(t.x-x)<130&&t.y<90));
        a.tg.push(Object.assign(anWord(),{x,y:-30-i*55,vy:rnd(26,38),age:0}))}}
    const spd=B_.fall*(1+Math.min(.6,a.rt/90));
    for(const T of a.tg){T.age+=dt;if(T.dead)T.dead+=dt;else{T.y+=T.vy*spd*dt;if(T.y>WALL-90){T.dead=1;miss(T.v);anStrike(3)}}}
    a.tg=a.tg.filter(T=>T.dead<.5)}
}
function anSubmit(v){
  const b=G.boss,a=b.an;if(b.intro>0||b.hp<=0||b.dead!==0)return;
  const shot=()=>{B.push({x:SH.x,y:SH.y-26,t:b,tr:[]});G.rec=1;G.mz=.12;inp.value='';a.n++};
  const gain=(pts)=>{G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=pts*mult();G.score+=p;G.kills++;gainXP(p);hud()};
  const wrong=()=>{G.combo=0;b.wrong++;if(b.cur)miss(b.cur.v);anLight(-.07);hud();bad();inp.select()};
  const after=dmg=>{b.hp-=dmg*ABL.bossMul();if(b.hp<=0){a.sd=null;a.tg=[];a.mi=a.sw=null;b.cur=null;return true}
    const np=ph(b.hp);if(np>b.phase){anEnter(np);if(np===1){b.limit=anBal().q}G.white=.7;for(let i=0;i<3;i++)RG.push({x:b.x,y:b.y,l:.5+i*.15,t:.5+i*.15,c:'200,120,255'});return true}return false};
  if(a.sw){const w=a.sw;if(w.st!=='in'){return}
    if(!b.cur.v.keys.includes(v)){wrong();return}
    shot();gain(12);w.ci++;shake=12;G.white=.4;burst(W/2,200-(w.ci-1)*48,'232,220,255');
    if(w.ci>=3){anSwallowEnd(true);return}
    b.cur={v:w.words[w.ci],h:hint(w.words[w.ci].en,.4)};return}
  if(a.mi){const o=a.mi.opts.find(o=>o.v.keys.includes(v));
    if(!o){wrong();return}
    if(!o.real){miss(b.cur.v);G.combo=0;b.wrong++;inp.value='';float('Đèn mồi!',o.x,o.y-50,'#ffb45a');a.strike={t:9,p:1};anLight(-.2);if(anHurt())return;anMirageEnd();return}
    shot();gain(20);anLight(.5);boom(o.x,o.y-16);if(!after(b.phase===1?100/b.Q*1.3:6))anMirageEnd();return}
  let tg=null;
  if(b.phase===1){if(!(b.cur&&b.cur.v.keys.includes(v)))tg=false}
  else tg=anLive(a).filter(o=>o.v.keys.includes(v)).sort((p,q)=>q.y-p.y)[0]||false;
  if(tg===false){if(b.phase!==1){G.combo=0;b.wrong++;anLight(-.07);hud();bad();inp.select()}else wrong();return}
  if(tg){tg.dead=.001;tg.typed=0}
  shot();anLight([.25,.2,.12][b.phase-1]);gain(b.phase===1?15:10);
  if(after([100/b.Q,4,2.5][b.phase-1]))return;
  if(b.phase===1){b.qi++;if(++a.mc>=2&&anMirage())return;nextQ()}
}

// ===== Vẽ =====
const anOn=b=>b.intro<=0&&b.dead>=0;
function anBack(b){ // biển sâu + nền Realm + hàm khổng lồ + thân boss (trước thanh máu, câu hỏi)
  const a=b.an,k=b.dead>0?b.dead/BOSSFX.DIE:1;
  if(anOn(b)){AN.realm(ctx,b,tick,W,H,WALL,'back',a.realm*k);AN.sea(ctx,tick,W,H,b.phase);AN.maw(ctx,b,tick,a.maw*k)}
  // phase 3 thân boss được vẽ một lần trên lớp bóng tối (anFront)
  if(!(b.phase===3&&anOn(b)&&b.hp>0))AN.draw(ctx,anView(b),tick,SH)}
function anVi(text,x,y,col){ctx.save();
  // ngoài vùng sáng thì nghĩa chỉ hiện mờ
  const d=Math.hypot(x-SH.x,y-SH.y),r=AN.lightR(G.boss.an.L);ctx.globalAlpha=Math.max(.45,Math.min(1,1.6-d/r));
  ctx.font='600 13px "Be Vietnam Pro",sans-serif';const w=ctx.measureText(text).width+14;
  ctx.fillStyle='rgba(8,3,24,.9)';ctx.fillRect(x-w/2,y-10,w,20);ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y+1);ctx.textBaseline='alphabetic';ctx.restore()}
// bảng câu hỏi vẽ lại trên lớp bóng tối, tối theo lượng ánh sáng
function anPanel(b,dim){if(!b.cur)return;bossPanel(b);if(dim>0){ctx.fillStyle=`rgba(2,1,10,${dim})`;ctx.beginPath();ctx.roundRect(150,298,600,112,22);ctx.fill()}}
function anFront(b){ // xúc tu, mục tiêu, bóng tối, rồi tới những thứ tự phát sáng
  const a=b.an;if(!anOn(b)||b.hp<=0)return;
  const buf=nz(inp.value),sw=a.sw,mi=a.mi,live=a.sd&&!sw&&!mi?a.sd.tents.filter(t=>!t.dead).length:0;
  ctx.save();
  if(sw&&sw.st==='in'){AN.belly(ctx,tick,W,H,WALL,sw.ci,sw.t);AN.strike(ctx,b,SH,a.strike,tick,W,H);anPanel(b,0);ctx.restore();anBar(a);return}
  if(a.sd&&!mi&&!sw){a.sd.tents.forEach(T=>anShow(T,buf));
    ctx.strokeStyle='rgba(63,240,208,.55)';ctx.lineWidth=1.5;
    for(const T of a.sd.tents)if(!T.dead&&T.at){ctx.beginPath();ctx.moveTo(T.at[0],T.at[1]);ctx.lineTo(T.slot[0],T.slot[1]);ctx.stroke()}
    AN.drain(ctx,b,SH,a.sd,tick)}
  AN.shipDrain(ctx,SH,live/4,tick);AN.drainFx(ctx,b,SH,live/4,W,H,tick);
  if(b.phase===1)AN.arms(ctx,tick,W,.8);
  // bóng tối: phase 1 gần như nuốt trọn boss, phase 2 lộ một nửa, phase 3 lộ toàn thân
  AN.dark(ctx,SH,a.L,[.94,.86,.74][b.phase-1]*a.dk,W,H,tick);
  if(b.phase>1){ctx.globalAlpha=b.phase===2?.45:1;AN.draw(ctx,anView(b),tick,SH);ctx.globalAlpha=1}
  if(b.phase===1)AN.lurkers(ctx,tick);
  AN.beacon(ctx,b,SH,tick);
  // mục tiêu rơi nằm trước boss; ngoài vùng sáng thì phủ bóng để chỉ hiện mờ
  if(!mi&&!sw)for(const T of a.tg){anShow(T,buf);AN.target(ctx,T,tick);const d=Math.hypot(T.x-SH.x,T.y-SH.y),f=Math.min(.55,Math.max(0,d/AN.lightR(a.L)-.6)*.9);
    if(f>0&&!T.dead){const g=ctx.createRadialGradient(T.x,T.y+33,10,T.x,T.y+33,80);g.addColorStop(0,`rgba(2,1,10,${f})`);g.addColorStop(.7,`rgba(2,1,10,${f})`);g.addColorStop(1,'rgba(2,1,10,0)');ctx.fillStyle=g;ctx.fillRect(T.x-80,T.y-47,160,160)}}
  AN.strike(ctx,b,SH,a.strike,tick,W,H);
  AN.realm(ctx,b,tick,W,H,WALL,'front',a.realm*.8);
  if(a.sd&&!mi&&!sw)for(const T of a.sd.tents)if(!T.dead)anVi(T.v.vi,T.slot[0],T.slot[1]+34,'#d5fff6');
  if(!mi&&!sw)for(const T of a.tg)if(!T.dead&&T.age>.4)anVi(T.v.vi,T.x,T.y+92,'#ffd5df');
  if(mi){mi.opts.forEach((o,i)=>{anShow(o,buf);AN.lantern(ctx,o.x,o.y,o.word,o.typed,tick,i,mi.age)});anPanel(b,0)}
  else if(!sw)anPanel(b,(1-a.L)*.35);
  if(sw)AN.jaws(ctx,SH,sw.t,tick,W,H);
  ctx.restore();
  AN.cast(ctx,b,tick,W,H,a.cast,'','',['255,70,220','63,240,208','255,50,70'][b.phase-1]);
  anBar(a)}
function anBar(a){ctx.save();ctx.fillStyle='rgba(10,4,24,.85)';ctx.fillRect(14,70,132,12);const low=a.L<.25;ctx.fillStyle=low?(Math.floor(tick*6)%2?'#ff4060':'#ff9ab0'):'#8ffff0';ctx.fillRect(14,70,132*a.L,12);
  ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.strokeRect(14,70,132,12);ctx.fillStyle='#d5fff6';ctx.font='700 12px "Be Vietnam Pro",sans-serif';ctx.textAlign='left';ctx.fillText('Ánh sáng',14,98);ctx.restore()}
