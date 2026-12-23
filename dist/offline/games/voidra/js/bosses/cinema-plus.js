// ===== Lớp hiệu ứng thứ hai cho cả 5 boss (chỉ hình ảnh, không đổi luật) =====
// under/over: thêm vào màn xuất hiện và màn hạ gục · fx: vòng phép khi tung chiêu, trúng đòn, mất tim, chuyển phase
const BFX=(()=>{
const TAU=Math.PI*2,CX=450,CY=150,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,seg=(s,a,b)=>cl((s-a)/(b-a)),eo=x=>1-(1-cl(x))**3,ei=x=>cl(x)**3,lerp=(a,b,t)=>a+(b-a)*t,bell=(s,a,b)=>Math.sin(seg(s,a,b)*Math.PI);
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const add=(g,f)=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
const glow=(g,x,y,r,col,a=1)=>{if(r<=0||a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${cl(a)})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const ring=(g,x,y,r,col,w,a,sy=1)=>{if(a<=0||r<=0)return;g.strokeStyle=`rgba(${col},${a})`;g.lineWidth=Math.max(.5,w);g.beginPath();g.ellipse(x,y,r,r*sy,0,0,TAU);g.stroke()};
const poly=(g,p,f,s,w=2)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const line=(g,x0,y0,x1,y1,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
const flake=(g,x,y,r,rot,col,w)=>{g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let i=0;i<6;i++){g.rotate(TAU/6);g.moveTo(0,0);g.lineTo(r,0);for(const q of[.45,.72]){g.moveTo(r*q,0);g.lineTo(r*(q+.18),r*.18);g.moveTo(r*q,0);g.lineTo(r*(q+.18),-r*.18)}}g.stroke();g.restore()};
const ngon=(g,x,y,r,n,rot,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<=n;i++){const a=i*TAU/n+rot;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.stroke()};
// ảnh bóng boss một màu, dựng 1 lần cho mỗi phase rồi dùng lại
let SIL={};function sil(b,col){const k=BOSSFX.key(b)+b.phase+col;if(SIL[k])return SIL[k];if(Object.keys(SIL).length>6)SIL={};const src=BOSSFX.paint(b),[c,g]=mk(src.width,src.height);g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgb(${col})`;g.fillRect(0,0,c.width,c.height);return SIL[k]=c}
const put=(g,c,x,y,sc,a,rot=0,sx=1)=>{if(a<=0)return;g.save();g.globalAlpha=cl(a);g.translate(x,y);g.rotate(rot);g.scale(sc*sx,sc);g.imageSmoothingEnabled=true;g.drawImage(c,-c.width/2,-c.height/2);g.restore()};
// sóng khúc xạ: chụp chiến trường 1 lần rồi vẽ lại phóng to trong một vành tròn đang nở
let SN,SG;function lens(g,x,y,k,R=620){if(k<=0||k>=1)return;if(!SN)[SN,SG]=mk(W,H);SG.globalCompositeOperation='copy';SG.drawImage(g.canvas,0,0,W,H);const r=eo(k)*R,w=70*(1-k)+14;g.save();
  for(const[o,z]of[[0,1.035],[1,1.07],[2,1.03]]){const a=r+o*w/3,zz=1+(z-1)*(1-k)*2.2;g.save();g.beginPath();g.arc(x,y,a+w/3,0,TAU);g.arc(x,y,Math.max(0,a),0,TAU,true);g.clip();g.drawImage(SN,x-x*zz,y-y*zz,W*zz,H*zz);g.restore()}
  g.globalCompositeOperation='lighter';ring(g,x,y,r+w,'255,255,255',3*(1-k),.55*(1-k));g.restore()}
const LENS={tricli:{in:[2.45],die:[3.45]},frost:{in:[1.8,2.85],die:[2]},null:{in:[3.05],die:[3.68]},abyss:{in:[2.5],die:[3.12]},puppet:{in:[2.3],die:[2.36]}};
const ACC={tricli:'#8dff6a',frost:'#8fe4ff',null:'#e05cff',abyss:'#3ff0d0',puppet:'#ff5a6e'};
const COL={tricli:'140,255,100',frost:'160,228,255',null:'224,92,255',abyss:'63,240,208',puppet:'255,70,100'};
// viền điện ảnh trên/dưới lúc boss xuất hiện
function bars(g,s,col){const k=eo(seg(s,0,.35))*(1-ei(seg(s,2.9,3.3)));if(k<=0)return;const h=34*k;g.fillStyle='#02020a';g.fillRect(-20,-20,W+40,h+20);g.fillRect(-20,H-h,W+40,h+20);g.fillStyle=col;g.globalAlpha=.9;g.fillRect(-20,h,W+40,2);g.fillRect(-20,H-h-2,W+40,2);g.globalAlpha=1}
// ---------- mảnh dùng chung ----------
function burst(g,x,y,k,n,R,seed,f){for(let i=0;i<n;i++){const a=rn(i+seed)*TAU,d=eo(k)*R*(.35+.65*rn(i+seed+31));f(x+Math.cos(a)*d,y+Math.sin(a)*d+k*k*70,i,a)}}
function petals(g,s,a,n=46){for(let i=0;i<n;i++){const y=((rn(i)*1.3+s*(.16+rn(i+3)*.16))%1.2)*H-60,x=rn(i+1)*W+Math.sin(s*2+i)*36,r=5+rn(i+2)*7;g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(s*2+i);g.scale(1,.45+.5*Math.sin(s*4+i));g.fillStyle=['#e0182d','#a00c20','#ff5a6e'][i%3];g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*1.2,-r*.2,0,r);g.quadraticCurveTo(-r*1.2,-r*.2,0,-r);g.fill();g.restore()}}
function goo(g,s,at){const k=s-at;if(k<0||k>1.8)return;const a=1-seg(k,1,1.8);for(let i=0;i<20;i++){const e=rn(i+5),x=i%2?e*W:(i%4?W-rn(i)*130:rn(i)*130),y=i%2?(i%4===1?rn(i)*90:H-rn(i)*120):rn(i+2)*H,r=(12+rn(i+7)*30)*eo(k*6),dr=k*k*(30+rn(i+8)*90);g.globalAlpha=a;g.fillStyle='#062b1a';g.beginPath();g.arc(x,y,r+3,0,TAU);g.fill();g.fillRect(x-r*.28-2,y,r*.56+4,dr+r);g.fillStyle='#35bd58';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.beginPath();g.roundRect(x-r*.28,y,r*.56,dr+r,r*.28);g.fill();g.fillStyle='#b9ff9a';g.beginPath();g.ellipse(x-r*.35,y-r*.35,r*.25,r*.15,-.6,0,TAU);g.fill()}g.globalAlpha=1}
function grid(g,a,col,sp){if(a<=0)return;add(g,()=>{const y0=330;g.lineWidth=1.6;for(let i=0;i<15;i++){const u=((i+tick*sp)%15)/15,y=y0+u*u*(H-y0);g.strokeStyle=`rgba(${col},${a*u})`;g.beginPath();g.moveTo(-10,y);g.lineTo(W+10,y);g.stroke()}for(let i=-14;i<=14;i++){const q=g.createLinearGradient(0,y0,0,H);q.addColorStop(0,`rgba(${col},0)`);q.addColorStop(1,`rgba(${col},${a})`);g.strokeStyle=q;g.beginPath();g.moveTo(CX+i*18,y0);g.lineTo(CX+i*120,H);g.stroke()}glow(g,CX,y0,360,col,a*.35)})}
function hand(g,x,y,sc,a){g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(sc,sc);g.lineCap='round';g.lineJoin='round';
  const F=[[-120,60],[-62,96],[0,106],[62,96],[122,56]];for(const[dx,dy]of F)for(const[w,c]of[[34,'#05030f'],[27,'#4a3658'],[14,'#8a749c']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(dx*.5,-26);g.lineTo(dx*.95,dy*.42);g.lineTo(dx*.9,dy);g.stroke()}
  g.fillStyle='#05030f';g.beginPath();g.ellipse(0,-40,96,50,0,0,TAU);g.fill();g.fillStyle='#4a3658';g.beginPath();g.ellipse(0,-42,87,42,0,0,TAU);g.fill();g.fillStyle='#8c1026';g.fillRect(-72,-230,144,160);g.fillStyle='#d9a441';g.fillRect(-76,-84,152,10);
  // thập tự điều khiển rối
  g.strokeStyle='#2a1206';g.lineWidth=20;g.beginPath();g.moveTo(-170,118);g.lineTo(170,118);g.moveTo(0,76);g.lineTo(0,160);g.stroke();g.strokeStyle='#b9783a';g.lineWidth=13;g.stroke();g.restore()}

// ================= XUẤT HIỆN =================
const IN={
tricli:{under(g,b,s){const a=eo(seg(s,.1,.8))*(1-seg(s,2.7,3.4)),R=230;
   // vòng tròn ngoài hành tinh trên mặt đất, ba cột sáng
   add(g,()=>{g.save();g.translate(CX,436);g.scale(1,.28);g.globalAlpha=a;ring(g,0,0,R,'140,255,100',5,.9);ring(g,0,0,R*.82,'200,255,140',2,.8);g.save();g.rotate(s*1.4);for(let i=0;i<24;i++){g.rotate(TAU/24);g.fillStyle=`rgba(160,255,110,${i%3?.5:1})`;g.fillRect(R*.86,-4,R*.1,i%3?4:12)}ngon(g,0,0,R*.78,3,0,'rgba(180,255,120,.9)',5);ngon(g,0,0,R*.78,3,Math.PI/3,'rgba(255,220,90,.7)',3);g.restore();for(let i=0;i<3;i++){const t=-s*1.4+i*TAU/3;g.fillStyle=['#ff465a','#ffcd3c','#be6eff'][i];g.beginPath();g.arc(Math.cos(t)*R*.5,Math.sin(t)*R*.5,20,0,TAU);g.fill()}g.restore();
     for(let i=0;i<3;i++){const x=CX+(i-1)*170,w=26+30*bell(s,.3,2.4),q=g.createLinearGradient(x-w,0,x+w,0),c=['255,70,90','255,205,60','190,110,255'][i];q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(.5,`rgba(${c},${.5*a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-w,0,w*2,436)}
     for(let i=0;i<50;i++){const u=(s*(.5+rn(i)*.6)+rn(i+1))%1;glow(g,CX+(rn(i+2)-.5)*520,440-u*380,4+rn(i+3)*5,i%4?'140,255,100':'255,230,120',a*Math.sin(u*Math.PI))}})},
  over(g,b,s){if(s>2.45&&s<3.7){const k=seg(s,2.45,3.6);add(g,()=>burst(g,CX,CY,k,40,560,3,(x,y,i,a)=>{g.save();g.translate(x,y);g.rotate(a+k*7);ngon(g,0,0,9+rn(i)*16,3,0,`rgba(${['255,90,110','255,215,90','190,120,255','150,255,110'][i%4]},${1-k})`,3);g.restore()}))}goo(g,s,2.45)}},
frost:{under(g,b,s){const a=seg(s,0,.8)*(1-seg(s,3.4,4.2));add(g,()=>{for(let n=0;n<4;n++)for(let i=0;i<30;i++){const x=i*31+Math.sin(tick*.7+n)*30,y=40+n*20+Math.sin(x*.009+tick*(.8+n*.2)+n*1.7)*36,h=150+60*Math.sin(x*.02+tick+n),q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,`rgba(${['90,255,200','90,190,255','170,130,255','130,255,240'][n]},${.17*a})`);q.addColorStop(1,'rgba(60,120,255,0)');g.fillStyle=q;g.fillRect(x,y,30,h)}});
},
  over(g,b,s){
   // bóng rồng khổng lồ lượn ngang sau bão tuyết
   if(s>.15&&s<1.5){const u=seg(s,.15,1.5),c=sil(b,'12,34,96');put(g,c,lerp(-420,1320,u),230+Math.sin(u*5)*50,1.45,.9*bell(s,.15,1.5),-.12);add(g,()=>{for(const d of[-24,24])glow(g,lerp(-420,1320,u)+d*1.45*.85,230+Math.sin(u*5)*50-54*1.45,20,'150,250,255',bell(s,.15,1.5))})}
   // tiếng gầm: sóng băng toả ra, gai băng trồi lên theo phối cảnh
   if(s>2.95&&s<4.1){const k=seg(s,2.95,4);add(g,()=>{for(let i=0;i<5;i++){const q=seg(k,i*.1,.55+i*.1);if(q>0&&q<1){g.strokeStyle=`rgba(205,242,255,${.75*(1-q)})`;g.lineWidth=5*(1-q)+1;g.beginPath();g.arc(CX,CY,60+q*520,Math.PI*.12,Math.PI*.88);g.stroke()}}
      burst(g,CX,CY,k,34,620,60,(x,y,i)=>flake(g,x,y,7+rn(i)*15,s*3+i,`rgba(230,250,255,${1-k})`,2))})}
   if(s>1.8&&s<3.6){const a=1-seg(s,3,3.6);for(let i=0;i<9;i++){const r=(i%2?1:-1)*(90+Math.floor(i/2)*92),h=eo(seg(s,1.85+i*.04,2.2+i*.04))*(70+rn(i)*90)*a,x=CX+r;if(h>3){const q=g.createLinearGradient(0,H-40-h,0,H-40);q.addColorStop(0,'#ffffff');q.addColorStop(1,'rgba(70,140,240,.65)');poly(g,[[x-24,H-30],[x+r*.08,H-40-h],[x+24,H-30]],q,'rgba(10,40,110,.7)')}}}}},
null:{under(g,b,s){const a=seg(s,.2,1.1)*(1-seg(s,3.3,4));grid(g,.75*a,'224,70,255',2.2);
   // dãy khối nhà mã hoá mọc lên
   for(let i=0;i<22;i++){const x=i*42-6,d=Math.abs(i-10.5)/10.5,h=(40+rn(i)*120)*(.35+d)*eo(seg(s,.5+rn(i)*.7,1.4+rn(i)*.7))*a;if(h<4)continue;g.fillStyle='rgba(10,2,26,.92)';g.fillRect(x,342-h,38,h);g.strokeStyle=`rgba(${i%3?'150,80,255':'70,235,255'},${.8*a})`;g.lineWidth=1.5;g.strokeRect(x,342-h,38,h);for(let y=342-h+7;y<336;y+=11)for(let k=0;k<4;k++)if(rn(i*9+k+y+Math.floor(tick*4))>.55){g.fillStyle=k%2?'rgba(255,90,220,.85)':'rgba(120,240,255,.7)';g.fillRect(x+5+k*8,y,4,5)}}},
  over(g,b,s){if(s<2.2){const T=['> BOOT NULL_OVERLORD.EXE','> bypass firewall ......... OK','> overwrite memory ....... OK','> user.hope = null'],a=1-seg(s,1.9,2.2);g.save();g.globalAlpha=a;g.textAlign='left';g.font='700 15px "Courier New",monospace';T.forEach((t,i)=>{const n=Math.floor(cl((s-.15-i*.4)/.35)*t.length);if(n>0){g.fillStyle=i===3?'#ff6ae0':'#8ffff0';g.fillText(t.slice(0,n)+(n<t.length||i===3?'█':''),40,420+i*22)}});g.restore()}
   if(s>3&&s<3.9){const k=seg(s,3,3.9);add(g,()=>{for(let i=0;i<20;i++){const y=rn(i+Math.floor(s*18))*H;g.fillStyle=`rgba(${i%2?'255,40,210':'40,235,255'},${.55*(1-k)})`;g.fillRect(rn(i+4)*W*.6-60,y,120+rn(i+9)*400,2+rn(i)*9)}burst(g,CX,CY,k,60,560,90,(x,y,i)=>{g.fillStyle=`rgba(${['224,92,255','90,240,255','255,255,255'][i%3]},${1-k})`;const z=5+rn(i)*13;g.fillRect(Math.round(x/6)*6,Math.round(y/6)*6,z,z)})})}}},
abyss:{over(g,b,s){{const a=seg(s,0,.6)*(1-seg(s,3.1,3.8));
   // bóng quái vật khổng lồ bơi ngang rồi hàng trăm con mắt mở ra
   if(s>.15&&s<1.5)put(g,sil(b,'58,20,120'),lerp(1350,-350,seg(s,.15,1.5)),330,1.6,.9*bell(s,.15,1.5),.1);
   for(let i=0;i<34;i++){const x=rn(i+3)*W,y=60+rn(i+4)*420;if(Math.hypot(x-CX,y-215)<250)continue;const o=eo(seg(s,.6+rn(i)*.9,.85+rn(i)*.9))*(1-seg(s,2.3,2.6))*(Math.sin(s*9+i*3)>.94?.1:1),z=7+rn(i+6)*13;if(o<.05)continue;add(g,()=>glow(g,x,y,z*2.4,i%4?'255,60,170':'63,240,208',.55*o*a));g.fillStyle=i%4?'#ff5ac0':'#3ff0d0';g.beginPath();g.ellipse(x,y,z,z*.6*o,0,0,TAU);g.fill();g.fillStyle='#08000f';g.beginPath();g.ellipse(x+Math.sin(s*3)*z*.25,y,z*.2,z*.55*o,0,0,TAU);g.fill()}}
   const a=seg(s,.1,.4)*(1-seg(s,2.5,2.9));if(a>0){// thước đo độ sâu
    const d=Math.floor(10984*eo(seg(s,.1,2.4)));g.save();g.globalAlpha=a;for(let i=0;i<22;i++){const y=((i*24-d*.35)%528+528)%528+40;line(g,W-16,y,W-(i%4?28:42),y,'rgba(140,255,235,.7)',2)}g.fillStyle='rgba(2,0,12,.8)';g.fillRect(W-158,282,132,38);g.strokeStyle='#3ff0d0';g.lineWidth=1.5;g.strokeRect(W-158,282,132,38);g.textAlign='right';g.font='700 21px "Courier New",monospace';g.fillStyle='#c8fff4';g.fillText('-'+d+' m',W-36,308);g.restore()}
   if(s>2.45&&s<4){const k=seg(s,2.45,3.9);add(g,()=>{for(let i=0;i<70;i++){const an=-Math.PI/2+(rn(i)-.5)*2.6,v=eo(k)*(160+rn(i+2)*460);const x=CX+Math.cos(an)*v,y=400+Math.sin(an)*v+k*k*160;ring(g,x,y,2+rn(i+4)*10,'170,255,240',1.6,1-k)}for(let i=0;i<9;i++){const q=g.createLinearGradient(0,400,0,60);const x=CX+(i-4)*34;q.addColorStop(0,`rgba(63,240,208,${.4*(1-k)})`);q.addColorStop(1,'rgba(63,240,208,0)');g.fillStyle=q;poly(g,[[x-12,400],[x+12,400],[x+(i-4)*40+26,60],[x+(i-4)*40-26,60]],q)}})}}},
puppet:{under(g,b,s){const dn=eo(seg(s,.5,1.4))*(1-ei(seg(s,2.9,3.7)));if(s>.5)hand(g,CX+Math.sin(s*3)*14,lerp(-260,58,dn)+(s>2.25&&s<2.6?-30*bell(s,2.25,2.6):0),1.12,1);},
  over(g,b,s){const a=seg(s,.7,1.2)*(1-seg(s,3.1,3.7));
   // hàng khán giả và đèn chân sân khấu
   if(a>0){g.save();g.globalAlpha=a;for(let i=0;i<13;i++){add(g,()=>glow(g,40+i*68,H-78,34,'255,205,120',.7+.25*Math.sin(tick*7+i)))}for(let i=0;i<15;i++){const x=20+i*62+rn(i)*16,y=H-34-rn(i+1)*14+Math.abs(Math.sin(tick*2+i))*-4,r=20+rn(i+2)*7;g.fillStyle='#07020a';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.beginPath();g.ellipse(x,y+r*1.9,r*1.7,r*1.2,0,0,TAU);g.fill();if(i%4===1)g.fillRect(x-r*.8,y-r*1.9,r*1.6,r*1.3);if(i%5===2)poly(g,[[x-r*.9,y-r*.5],[x-r*.5,y-r*1.6],[x,y-r*.8]],'#07020a')}g.restore()}
   if(s>2.3)petals(g,s-2.3,1-seg(s,3.6,4.2),44)}}};

// ================= HẠ GỤC =================
const DIE={
tricli:{over(g,b,s){if(s<1.35){// ba mắt mất kiểm soát, quét tia khắp nơi
     const a=seg(s,.1,.4)*(1-seg(s,1.15,1.35));add(g,()=>{for(let i=0;i<3;i++){const ex=CX+(i-1)*87,ey=CY-(i===1?72:33),an=s*(3+i)*(i%2?-1:1)+i*2,c=['255,70,90','255,215,80','190,110,255'][i];for(const[w,q]of[[26,.25],[11,.6],[4,1]])line(g,ex,ey,ex+Math.cos(an)*900,ey+Math.sin(an)*900,w===4?`rgba(255,255,255,${a})`:`rgba(${c},${q*a})`,w);glow(g,ex,ey,60,c,a)}})}
    if(s>3.45){const k=seg(s,3.45,4.2);add(g,()=>{for(let i=0;i<5;i++)ngon(g,CX,CY,30+eo(seg(k,i*.08,.7+i*.08))*560,3,-Math.PI/2+i*.35+k,`rgba(140,255,100,${1-k})`,10*(1-k)+1);for(let i=0;i<16;i++){const a=i*TAU/16;line(g,CX+Math.cos(a)*50,CY+Math.sin(a)*50,CX+Math.cos(a)*(80+eo(k)*560),CY+Math.sin(a)*(80+eo(k)*560),`rgba(220,255,180,${.8*(1-k)})`,3)}});}}},
frost:{over(g,b,s){if(s>2){const k=seg(s,2,3);if(k<1)add(g,()=>{const w=130*(1-k)+10,q=g.createLinearGradient(CX-w,0,CX+w,0);q.addColorStop(0,'rgba(150,220,255,0)');q.addColorStop(.5,`rgba(255,255,255,${.95*(1-k)})`);q.addColorStop(1,'rgba(150,220,255,0)');g.fillStyle=q;g.fillRect(CX-w,-H,w*2,H*3);for(let i=0;i<24;i++){const a=i*TAU/24+rn(i),L=eo(k)*(240+rn(i+3)*320);poly(g,[[CX+Math.cos(a-.03)*40,CY+Math.sin(a-.03)*40],[CX+Math.cos(a)*L,CY+Math.sin(a)*L],[CX+Math.cos(a+.03)*40,CY+Math.sin(a+.03)*40]],`rgba(200,240,255,${.6*(1-k)})`)}});
     // linh hồn rồng bay lên
     if(s>2.35){const u=seg(s,2.35,4.15),y=CY-eo(u)*250,a=bell(s,2.35,4.15);add(g,()=>{for(let i=3;i>=0;i--)put(g,sil(b,'150,225,255'),CX+Math.sin(u*5-i*.2)*26,y+i*26,1+.25*u,(i?.16:.55)*a,0,1+.07*Math.sin(s*14));glow(g,CX,y,210,'170,235,255',.4*a)})}}}},
null:{over(g,b,s){if(s>.35&&s<3.05){// cửa sổ lỗi nảy tung để lại vệt
     const a=1-seg(s,2.75,3.05);for(let w=0;w<3;w++){const st=.35+w*.5,n=Math.floor(cl((s-st)/1.7)*34);for(let i=0;i<n;i++){const t=i*.055,vx=(w%2?-1:1)*(210+w*60),x=CX+vx*t-60,T=.62,ph=t%T,h=230*Math.pow(.78,Math.floor(t/T)),y=430-h*4*(ph/T)*(1-ph/T)-(t<T?0:0);g.globalAlpha=a;g.fillStyle='#1a0530';g.fillRect(x,y,124,60);g.fillStyle=['#ff2bd6','#2bd8ff','#ffb42b'][w];g.fillRect(x,y,124,14);g.strokeStyle='#fff';g.lineWidth=1;g.strokeRect(x+.5,y+.5,123,59);if(i===n-1){g.textAlign='left';g.font='700 12px "Courier New",monospace';g.fillStyle='#fff';g.fillText(['ERROR 404','NOT FOUND','GOODBYE.'][w],x+10,y+38)}}}g.globalAlpha=1}
    if(s>3.68){const k=seg(s,3.68,4.2);add(g,()=>{burst(g,CX,CY,k,70,520,12,(x,y,i)=>{g.fillStyle=`rgba(${['224,92,255','90,240,255','255,255,255'][i%3]},${1-k})`;g.font='700 16px "Courier New",monospace';g.fillText('01{}<>'[i%6],x,y)})})}}},
abyss:{over(g,b,s){const c=seg(s,3.1,3.5)*(1-seg(s,3.95,4.2));if(c>0)add(g,()=>{// ánh mặt trời xuyên xuống đáy biển
     for(let i=0;i<9;i++){const x=(i-1)*118+Math.sin(tick+i)*22,q=g.createLinearGradient(0,-CY,0,440);q.addColorStop(0,`rgba(200,255,245,${.42*c})`);q.addColorStop(1,'rgba(90,220,255,0)');poly(g,[[x-16,-170],[x+34,-170],[x-50,450],[x-170,450]],q)}});
    if(s>2.9){const k=seg(s,2.9,4.2);for(let i=0;i<14;i++){const u=seg(k,rn(i)*.25,.8+rn(i)*.2);if(u<=0)continue;const x=CX+(rn(i+1)-.5)*620+Math.sin(tick*2+i)*12,y=440-eo(u)*(260+rn(i+2)*220),a=Math.sin(u*Math.PI);add(g,()=>glow(g,x,y,40,'255,200,120',.8*a));g.globalAlpha=a;g.fillStyle='#ffcf7a';g.beginPath();g.roundRect(x-8,y-11,16,22,6);g.fill();g.fillStyle='#fff6d8';g.fillRect(x-3,y-5,6,10);g.fillStyle='#7a3a12';g.fillRect(x-9,y-13,18,3);g.fillRect(x-9,y+10,18,3);g.globalAlpha=1}}}},
puppet:{over(g,b,s){// từng sợi dây đứt và quất ngược lên
    if(s<2.4)add(g,()=>{for(let i=0;i<9;i++){const at=.15+i*.17,k=seg(s,at,at+.6),x=CX+(i-4)*40,al=1-seg(s,at+.35,at+.6);if(al<=0)continue;if(k<=0){line(g,CX+(i-4)*74,-CY-40,x,CY-30,'rgba(255,220,225,.85)',2)}else{g.strokeStyle=`rgba(255,235,238,${al})`;g.lineWidth=2.5;g.beginPath();g.moveTo(CX+(i-4)*74,-200);const L=lerp(330,60,eo(k));for(let j=1;j<=8;j++)g.lineTo(CX+(i-4)*74+Math.sin(j*1.2+k*16)*34*k,-200+L*j/8);g.stroke();glow(g,x,CY-30-k*40,40*(1-k)+8,'255,120,140',al)}}});
    // chiếc mặt nạ rơi xuống trong ánh đèn rồi vỡ đôi
    if(s>2.36){const k=s-2.36,a=1-seg(s,3.85,4.2),fall=Math.min(1,k/.95),y=CY+ei(fall)*190,cr=seg(k,.95,1.5);add(g,()=>{const q=g.createLinearGradient(0,-CY,0,430);q.addColorStop(0,`rgba(255,235,205,${.4*a})`);q.addColorStop(1,'rgba(255,220,180,0)');poly(g,[[CX-26,-CY-20],[CX+26,-CY-20],[CX+130,430],[CX-130,430]],q);burst(g,CX,CY,seg(k,0,1.1),44,470,140,(x,y2,i,an)=>{g.save();g.translate(x,y2);g.rotate(an+k*8);g.fillStyle=`rgba(${i%3?'200,140,80':'255,90,110'},${1-seg(k,.3,1.1)})`;g.fillRect(-14,-3,28,6);g.restore()})});
      for(const d of[-1,1]){g.save();g.globalAlpha=a;g.translate(CX+d*cr*46,y+cr*cr*16);g.rotate((1-fall)*Math.sin(k*9)*.8+d*cr*.7);g.beginPath();g.rect(d<0?-60:0,-70,60,140);g.clip();g.fillStyle='#f6eef4';g.strokeStyle='#3a2a48';g.lineWidth=4;g.beginPath();g.moveTo(0,-46);g.bezierCurveTo(38,-46,42,6,22,30);g.quadraticCurveTo(0,54,-22,30);g.bezierCurveTo(-42,6,-38,-46,0,-46);g.fill();g.stroke();g.strokeStyle='#14040c';g.lineWidth=5;for(const e of[-1,1]){g.beginPath();g.arc(e*15,-6,8,Math.PI*1.1,Math.PI*1.9);g.stroke()}g.strokeStyle='#c01028';g.beginPath();g.arc(0,8,18,.14*Math.PI,.86*Math.PI);g.stroke();if(cr>0){g.strokeStyle='#3a2a48';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-46);g.lineTo(6,-20);g.lineTo(-5,4);g.lineTo(4,24);g.lineTo(0,42);g.stroke()}g.restore()}
      petals(g,k,.95*a,38)}}}};

// ================= TRONG TRẬN =================
// vòng phép riêng từng boss
function sigil(g,key,x,y,R,rot,a,col){if(a<=0)return;add(g,()=>{glow(g,x,y,R*1.2,col,.3*a);ring(g,x,y,R,col,4,a);ring(g,x,y,R*.9,'255,255,255',1.5,.8*a);const c=`rgba(${col},${a})`,w=`rgba(255,255,255,${.85*a})`;
  if(key==='tricli'){for(let i=0;i<3;i++)ngon(g,x,y,R*(.88-i*.2),3,rot*(i%2?-1:1)+i*.5,i%2?w:c,4-i);for(let i=0;i<3;i++){const t=rot+i*TAU/3;glow(g,x+Math.cos(t)*R,y+Math.sin(t)*R,34,['255,70,90','255,215,80','190,110,255'][i],a)}}
  if(key==='frost'){flake(g,x,y,R*.86,rot*.6,c,4);flake(g,x,y,R*.5,-rot,w,2.5);for(let i=0;i<12;i++){const t=i*TAU/12+rot*.4;poly(g,[[x+Math.cos(t-.06)*R,y+Math.sin(t-.06)*R],[x+Math.cos(t)*R*1.17,y+Math.sin(t)*R*1.17],[x+Math.cos(t+.06)*R,y+Math.sin(t+.06)*R]],c)}}
  if(key==='null'){ngon(g,x,y,R*.86,6,rot,c,4);ngon(g,x,y,R*.62,4,-rot*1.4,w,2);g.font='700 15px "Courier New",monospace';g.textAlign='center';g.fillStyle=c;for(let i=0;i<30;i++){const t=i*TAU/30+rot*.7;g.fillText((i*7+Math.floor(tick*12))%2?'1':'0',x+Math.cos(t)*R*1.1,y+Math.sin(t)*R*1.1+5)}}
  if(key==='abyss'){for(let n=0;n<4;n++){g.strokeStyle=n%2?w:c;g.lineWidth=4-n*.7;g.beginPath();for(let i=0;i<=46;i++){const u=i/46,t=rot*1.6+n*TAU/4+u*4.4;g.lineTo(x+Math.cos(t)*R*u,y+Math.sin(t)*R*u)}g.stroke()}for(let i=0;i<8;i++){const t=i*TAU/8-rot;g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.ellipse(x+Math.cos(t)*R*1.08,y+Math.sin(t)*R*1.08,11,5,t,0,TAU);g.stroke()}}
  if(key==='puppet'){for(let i=0;i<16;i++){const t=i*TAU/16+rot,u=t+TAU*5/16;line(g,x+Math.cos(t)*R*.9,y+Math.sin(t)*R*.9,x+Math.cos(u)*R*.9,y+Math.sin(u)*R*.9,i%2?c:w,1.6)}for(let i=0;i<8;i++){const t=i*TAU/8+rot;glow(g,x+Math.cos(t)*R,y+Math.sin(t)*R,16,'255,200,210',a)}}})}
// mảnh văng đặc trưng
function chips(g,key,x,y,k,n,R,seed){const a=1-k;
  if(key==='frost')burst(g,x,y,k,n,R,seed,(px,py,i,an)=>{const r=5+rn(i+seed)*11;g.save();g.globalAlpha=a;g.translate(px,py);g.rotate(an+k*8);poly(g,[[-r,-r*.4],[r,-r*.1],[-r*.1,r]],i%3?'#a8dcff':'#fff','#2a62c0',1);g.restore()});
  else if(key==='null')add(g,()=>burst(g,x,y,k,n,R,seed,(px,py,i)=>{g.fillStyle=`rgba(${['255,43,214','43,240,255','255,255,255'][i%3]},${a})`;const z=4+Math.floor(rn(i+seed)*4)*4;g.fillRect(Math.round(px/5)*5,Math.round(py/5)*5,z*(i%5===0?3:1),z)}));
  else if(key==='abyss'){burst(g,x,y,k,n,R*.8,seed,(px,py,i)=>{g.fillStyle=`rgba(${i%2?'46,10,88':'14,2,34'},${a*.9})`;g.beginPath();g.arc(px,py,(6+rn(i+seed)*15)*(1-k*.5),0,TAU);g.fill()});add(g,()=>burst(g,x,y,k,n>>1,R,seed+7,(px,py,i)=>ring(g,px,py,3+rn(i)*6,'140,255,235',1.6,a)))}
  else if(key==='puppet')burst(g,x,y,k,n,R,seed,(px,py,i,an)=>{g.save();g.globalAlpha=a;g.translate(px,py);g.rotate(an+k*9);if(i%3){g.fillStyle=i%2?'#c9965a':'#7a4418';g.fillRect(-9,-2.5,18,5)}else{g.strokeStyle='#ff5a72';g.lineWidth=2;g.beginPath();g.moveTo(-14,0);g.quadraticCurveTo(0,-12,14,3);g.stroke()}g.restore()});
  else burst(g,x,y,k,n,R*.85,seed,(px,py,i)=>{const r=(4+rn(i+seed)*10)*(1-k*.6);g.globalAlpha=a;g.fillStyle='#0b4a22';g.beginPath();g.arc(px,py,r+2,0,TAU);g.fill();g.fillStyle=i%4?'#4fe06a':'#d8ff8a';g.beginPath();g.arc(px,py,r,0,TAU);g.fill();g.globalAlpha=1})}
// chiêu đang chạy của từng boss (chỉ đọc trạng thái)
function skillOf(b){if(b.tri)return b.tri.run&&b.tri.run.k;
  if(b.fr)return b.fr.az?'az':b.fr.sp?b.fr.sp.k:b.fr.br>0?'br':null;
  if(b.nl)return b.nl.ov?'ov':b.nl.ph?'ph':b.nl.fw?'fw':b.nl.rs?'rs':b.nl.co?'co':null;
  if(b.an)return b.an.sw?'sw':b.an.mi?'mi':b.an.strike.t<.8?'st':null;
  if(b.pu){const p=PUP.peek(),s=p.G;return s?s.ud?'ud':s.us?'us':s.st&&p.b.mode==='strike'?'st':s.tug?'tug':s.play?'play':null:null}return null}
const SKC={beam:'255,80,100',spore:'140,255,90',hyp:'255,215,80',judge:'210,255,110',br:'170,230,255',wall:'120,200,255',aval:'225,244,255',az:'150,250,255',co:'255,60,220',ph:'150,130,255',ov:'255,70,160',fw:'255,140,60',rs:'90,255,150',mi:'255,185,90',sw:'255,60,110',us:'255,60,80',ud:'200,120,255',tug:'255,200,110',play:'255,220,140'};
let cur=null,st={},L=[],last=0;
function push(k,d,o){if(L.length<9)L.push(Object.assign({k,d,t:0,seed:Math.floor(Math.random()*900)},o))}
function draw(g){const b=G&&G.boss,now=tick,dt=Math.min(.05,Math.max(0,now-last));last=now;
  if(b!==cur){cur=b;L=[];SIL={};st=b?{ph:b.phase,fl:0,h:G.hearts,sk:null}:{}}
  if(!b||b.vo||b.intro>0||!playing){if(b){st.ph=b.phase;st.h=G.hearts}L=[];return}
  if(b.dead!==0){L=L.filter(e=>e.k==='hurt')}
  const key=BOSSFX.key(b),col=COL[key];let bx=b.x,by=b.y;if(b.pu){const r=PUP.peek().G.rot;if(Math.abs(r)>1.57){bx=W-bx;by=H-by}}
  if(b.dead===0){if(b.phase>st.ph)push('phase',1.6);const sk=skillOf(b);if(sk&&sk!==st.sk)push('cast',1.05,{c:SKC[sk]||col});st.sk=sk;if(b.flash>st.fl+.3)push('hit',.6)}
  st.fl=b.flash;st.ph=b.phase;if(G.hearts<st.h)push('hurt',.9,{x:SH.x,y:SH.y});st.h=G.hearts;
  for(let i=L.length-1;i>=0;i--){const e=L[i];e.t+=dt;const k=e.t/e.d;if(k>=1){L.splice(i,1);continue}g.save();
    if(e.k==='hit'){chips(g,key,bx,by,k,18,230,e.seed);add(g,()=>{glow(g,bx,by,60+130*eo(k),col,.7*(1-k));const s=eo(k);for(let j=0;j<4;j++){const a=j*Math.PI/2+.785+e.seed;line(g,bx+Math.cos(a)*30*s,by+Math.sin(a)*30*s,bx+Math.cos(a)*(60+150*s),by+Math.sin(a)*(60+150*s),`rgba(255,255,255,${.85*(1-k)})`,5*(1-k)+.5)}})}
    if(e.k==='hurt'){chips(g,key,e.x,e.y,k,26,260,e.seed);const v=g.createRadialGradient(W/2,H/2,240,W/2,H/2,560);v.addColorStop(0,`rgba(${col},0)`);v.addColorStop(1,`rgba(${key==='frost'?'120,190,255':key==='null'?'255,40,160':'255,30,60'},${.55*(1-k)})`);g.fillStyle=v;g.fillRect(0,0,W,H);add(g,()=>ring(g,e.x,e.y,20+eo(k)*170,col,8*(1-k),1-k))}
    if(e.k==='cast'){// năng lượng hút về rồi mở vòng phép sau lưng boss
      const u=seg(k,0,.38);if(u<1)add(g,()=>{for(let j=0;j<30;j++){const a=rn(j+e.seed)*TAU,d=(1-ei(u))*(150+rn(j+e.seed+5)*240);line(g,bx+Math.cos(a)*d,by+Math.sin(a)*d,bx+Math.cos(a)*(d+34*(1-u)),by+Math.sin(a)*(d+34*(1-u)),`rgba(${e.c},${u})`,2.5)}glow(g,bx,by,150*u,e.c,.5*u)});
      const o=seg(k,.3,.55),f=1-seg(k,.68,1);if(o>0){sigil(g,key,bx,by,60+130*eo(o)+50*seg(k,.68,1),e.t*2.2,.55*f,e.c);add(g,()=>ring(g,bx,by,100+eo(seg(k,.36,1))*420,e.c,9*f,.6*f))}}
    if(e.k==='phase'){const d=.5*bell(k,0,.45);g.fillStyle=`rgba(2,2,12,${d})`;g.fillRect(0,0,W,H);add(g,()=>{for(let j=0;j<3;j++){const q=seg(k,.06+j*.1,.62+j*.1);if(q>0&&q<1)put(g,sil(b,col),bx,by,1+eo(q)*1.25,.26*(1-q))}
        for(let j=0;j<26;j++){const a=j*TAU/26+rn(j)*.2,q=eo(seg(k,.12,.7)),w=.022+rn(j+4)*.03,L_=90+q*(280+rn(j+2)*360);poly(g,[[bx+Math.cos(a-w)*70,by+Math.sin(a-w)*70],[bx+Math.cos(a)*L_,by+Math.sin(a)*L_],[bx+Math.cos(a+w)*70,by+Math.sin(a+w)*70]],`rgba(${j%3?col:'255,255,255'},${.3*(1-seg(k,.2,.65))})`)}});
      sigil(g,key,bx,by,130+190*eo(seg(k,.1,.9)),e.t*1.6,.7*(1-seg(k,.4,.85)),col);if(k>.1)chips(g,key,bx,by,seg(k,.1,1),54,560,e.seed);lens(g,bx,by,seg(k,.12,.72))}
    g.restore()}}
// gọi từ BOSSFX.run: khung đã dời tới đúng chỗ boss khi hạ gục
const under=(g,b,key,kind,s)=>{const f=(kind==='intro'?IN:DIE)[key];if(f&&f.under){g.save();f.under(g,b,s);g.restore()}};
const over=(g,b,key,kind,s)=>{const f=(kind==='intro'?IN:DIE)[key];if(f&&f.over){g.save();f.over(g,b,s);g.restore()}};
const post=(g,b,key,kind,s)=>{const x=kind==='intro'?CX:b.x,y=kind==='intro'?CY:b.y;for(const at of LENS[key][kind==='intro'?'in':'die'])lens(g,x,y,(s-at)/.75);if(kind==='intro')bars(g,s,ACC[key])};
return{draw,under,over,post,skillOf}})();
