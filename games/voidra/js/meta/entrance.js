// ===== Màn xuất hiện riêng của từng phi thuyền Celestial (chỉ hình ảnh) =====
// ENTR.draw(g,id,s,{w,h,cx,cy,S,home:{x,y,size},title,fade}) · s = giây kể từ lúc bắt đầu
// Toạ độ trong mỗi màn: gốc = tâm sân khấu, tàu hiện ra ở cỡ 300, đơn vị theo khung 600x600.
const ENTR=(()=>{
const TAU=Math.PI*2,D=3.8,AT=2.2,SZ=300;
const cl=v=>v<0?0:v>1?1:v,seg=(s,a,b)=>cl((s-a)/(b-a)),eo=v=>1-(1-cl(v))**3,ei=v=>cl(v)**3,back=v=>{v=cl(v)-1;return Math.max(0,1+v*v*(2.7*v+1.7))},lerp=(a,b,k)=>a+(b-a)*k;
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const glow=(g,x,y,r,col,a=1)=>{if(r<=0||a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${Math.min(1,a)})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const line=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const poly=(g,p,f,s,w=2)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const ring=(g,x,y,r,col,w,a,sy=1)=>{if(r<=0||a<=0)return;g.strokeStyle=`rgba(${col},${Math.min(1,a)})`;g.lineWidth=Math.max(.5,w);g.beginPath();g.ellipse(x,y,r,r*sy,0,0,TAU);g.stroke()};
const star=(g,x,y,r,a,col='255,255,255')=>{if(a<=0)return;g.fillStyle=`rgba(${col},${a})`;g.beginPath();for(let i=0;i<8;i++){const an=i*TAU/8,q=i%2?r*.2:r;g.lineTo(x+Math.cos(an)*q,y+Math.sin(an)*q)}g.fill()};
const add=(g,fn)=>{g.save();g.globalCompositeOperation='lighter';fn();g.restore()};
const ship=(g,id,t,{x=0,y=0,size=SZ,a=1,sx=1,sy=1,rot=0}={})=>{if(a<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(sx,sy);g.globalAlpha*=cl(a);SHIPFX.draw(g,id,0,0,size,t,{});g.restore()};
const img=id=>{const i=SPRI[id];return i&&i.complete&&i.width?i:null};

// ---------- từng màn ----------
const FX={
// Vũ Trụ Chí Tôn: các sao nối thành chòm sao hình vương miện, rồi giáng thành tàu
r12:{col:'127,249,255',motto:'CHÒM SAO ĐĂNG QUANG',draw(g,s,id,t){
  const P=[[-210,60],[-170,-120],[-90,-30],[0,-190],[90,-30],[170,-120],[210,60],[100,110],[0,70],[-100,110]];
  add(g,()=>{for(let i=0;i<120;i++){const k=eo(seg(s,.1+rn(i)*.4,1.2+rn(i)*.4));star(g,(rn(i+1)-.5)*900,(rn(i+2)-.5)*620,2+rn(i+3)*5,k*(.4+.6*Math.abs(Math.sin(t*3+i)))*(1-seg(s,2.6,3.4)),i%3?'190,200,255':'127,249,255')}
    const a=1-seg(s,AT,AT+.5);for(let i=0;i<P.length;i++){const k=seg(s,.5+i*.14,.72+i*.14),[x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length];if(k>0){line(g,[[x0,y0],[lerp(x0,x1,k),lerp(y0,y1,k)]],`rgba(150,225,255,${a})`,2.5);glow(g,x0,y0,34,'170,200,255',a);star(g,x0,y0,16+4*Math.sin(t*6+i),a)}}
    const fall=ei(seg(s,1.8,AT));if(fall>0&&a>0)for(const[x,y]of P)line(g,[[x,y],[x*(1-fall),y*(1-fall)]],`rgba(200,230,255,${a*(1-fall*.5)})`,3)});
  if(s>1.85&&s<AT)ship(g,id,t,{a:seg(s,1.85,AT),size:SZ*(1.5-.5*seg(s,1.85,AT))})}},
// Celestial Monarch: cổng trời mở, mười hai thương vàng hộ giá, quân vương giáng lâm
x_monarch:{col:'255,226,122',motto:'QUÂN VƯƠNG GIÁNG LÂM',draw(g,s,id,t){
  const open=eo(seg(s,.6,1.5)),gone=seg(s,2.7,3.3),a=seg(s,.1,.5)*(1-gone);
  add(g,()=>{const w=12+170*open,q=g.createLinearGradient(-w,0,w,0);q.addColorStop(0,'rgba(255,200,80,0)');q.addColorStop(.5,`rgba(255,246,205,${.85*a})`);q.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=q;g.fillRect(-w,-400,w*2,800);
    for(let i=0;i<14;i++){const an=-Math.PI/2+(i-6.5)*.22;line(g,[[0,-300],[Math.cos(an+Math.PI)*700*open,-300-Math.sin(an+Math.PI)*700*open]],`rgba(255,215,110,${.12*a})`,22)}});
  g.save();g.globalAlpha=a;for(const d of[-1,1]){const x=d*(20+200*open);g.save();g.translate(x,0);g.scale(d,1);poly(g,[[0,-270],[52,-300],[104,-240],[104,250],[0,250]],'rgba(28,22,86,.94)','#ffd34d',4);for(let i=0;i<4;i++){const y=-210+i*118;poly(g,[[18,y],[52,y-30],[86,y],[86,y+78],[18,y+78]],null,'rgba(255,215,100,.75)',2);add(g,()=>glow(g,52,y+30,30,'255,220,120',.4+.3*Math.sin(t*4+i)))}g.restore()}g.restore();
  add(g,()=>{for(let i=0;i<12;i++){const k=eo(seg(s,1+i*.07,1.4+i*.07)),x=(i-5.5)*62,end=-30+Math.abs(i-5.5)*42,y=lerp(-520,end,k),al=(k>0?1:0)*(1-seg(s,2.5,3));
    line(g,[[x,y-170],[x,y]],`rgba(255,225,140,${al*.45})`,9);poly(g,[[x,y+44],[x-9,y+8],[x-3,y],[x-3,y-40],[x+3,y-40],[x+3,y],[x+9,y+8]],`rgba(255,250,225,${al})`,`rgba(255,190,50,${al})`,2);if(k>=1)ring(g,x,end+44,(s-1.4-i*.07)*90,'255,220,120',3,1-(s-1.4-i*.07)*2,.3)}});
  const d=eo(seg(s,1.35,AT));if(s>1.35&&s<AT)ship(g,id,t,{y:-380*(1-d),a:d});
  const c=back(seg(s,2.25,2.75)),ca=c*(1-gone);if(ca>0){g.save();g.translate(0,-200-(1-c)*80);g.globalAlpha=cl(ca);add(g,()=>glow(g,0,0,110,'255,210,90',.8));poly(g,[[-70,22],[-80,-40],[-36,-10],[0,-64],[36,-10],[80,-40],[70,22]],'#ffd34d','#fffbe0',3);for(const x of[-46,0,46])add(g,()=>glow(g,x,6,12,'110,140,255',1));g.restore()}}},
// Khởi Nguyên: một điểm sáng trong hư vô → vụ nổ lớn → thiên hà xoáy tụ thành tàu
x_genesis:{col:'255,138,240',motto:'VỤ NỔ KHAI THIÊN',dark:.95,draw(g,s,id,t){
  add(g,()=>{if(s<1){const beat=Math.max(0,Math.sin(s*s*22))**6;glow(g,0,0,14+s*26+beat*40,'255,255,255',1);ring(g,0,0,30+beat*60,'200,180,255',2,beat*.7)}
    if(s>=1){const k=s-1,boom=eo(seg(s,1,1.55)),pull=ei(seg(s,1.6,AT+.1));
      for(let i=0;i<3;i++)ring(g,0,0,eo(seg(s,1+i*.1,1.9+i*.1))*620,['255,255,255','127,249,255','255,138,240'][i],22*(1-seg(s,1,2)),1-seg(s,1.2+i*.1,2));
      for(let i=0;i<360;i++){const arm=i%3,q=rn(i),an=arm*TAU/3+q*4.4+k*(2.6-q*1.6)+(rn(i+1)-.5)*.5,r=(24+q*330)*boom*(1-pull*.94),x=Math.cos(an)*r,y=Math.sin(an)*r*.62,al=(1-seg(s,AT,AT+.7));
        line(g,[[x,y],[Math.cos(an-.11)*r,Math.sin(an-.11)*r*.62]],`rgba(${['127,249,255','255,138,240','255,240,200'][arm]},${al*.9})`,1+rn(i+2)*3)}
      glow(g,0,0,90+120*pull,'255,230,255',(1-seg(s,AT,AT+.4)))}});
  if(s>1.75&&s<AT){const k=seg(s,1.75,AT);ship(g,id,t,{a:k,size:SZ*k,rot:(1-eo(k))*5})}}},
// Thế Giới Thụ: rễ và cành mọc lên, nụ sáng nở hoa, tàu bước ra
x_yggdrasil:{col:'150,255,140',motto:'CÂY SỰ SỐNG ĐƠM HOA',draw(g,s,id,t){
  const gr=eo(seg(s,.2,1.8)),fade=1-seg(s,2.7,3.4);
  const br=(x,y,a,L,w,d,k,seed)=>{const q=cl(k*6-(5-d));if(!q)return;const nx=x+Math.cos(a)*L*q,ny=y+Math.sin(a)*L*q;line(g,[[x,y],[(x+nx)/2+(rn(seed)-.5)*24,(y+ny)/2],[nx,ny]],d>2?`rgba(235,205,120,${fade})`:`rgba(150,240,140,${fade})`,w);
    if(d<=0){glow(g,nx,ny,14,'190,255,150',fade*q);return}br(nx,ny,a-.42-rn(seed+1)*.25,L*.76,w*.68,d-1,k,seed*2+1);br(nx,ny,a+.42+rn(seed+2)*.25,L*.76,w*.68,d-1,k,seed*2+2)};
  add(g,()=>{br(0,330,-Math.PI/2,150,22,5,gr,1);for(const d of[-1,1])br(d*20,300,Math.PI/2-d*1.15,90,12,3,gr,d+9);
    const bloom=back(seg(s,1.55,AT+.2));if(bloom>0)for(let i=0;i<10;i++){g.save();g.rotate(i*TAU/10+t*.2);const L=190*bloom;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(58*bloom,-L*.6,0,-L);g.quadraticCurveTo(-58*bloom,-L*.6,0,0);g.fillStyle=`rgba(${i%2?'255,225,130':'140,255,170'},${.32*fade})`;g.fill();g.strokeStyle=`rgba(240,255,210,${.8*fade})`;g.lineWidth=2;g.stroke();g.restore()}
    if(s>1&&s<AT)glow(g,0,0,30+90*seg(s,1,AT),'255,250,190',1);
    for(let i=0;i<46;i++){const p=(t*.22+rn(i))%1,x=(rn(i+4)-.5)*760+Math.sin(t*2+i)*34,y=-330+p*660,al=seg(s,1.4,2)*(1-seg(s,3.2,3.8));g.save();g.translate(x,y);g.rotate(t*2+i);g.fillStyle=`rgba(${i%3?'170,255,130':'255,225,120'},${al})`;g.beginPath();g.ellipse(0,0,8,3.5,0,0,TAU);g.fill();g.restore()}});
  if(s>1.6&&s<AT)ship(g,id,t,{a:seg(s,1.6,AT),size:SZ*(.35+.65*back(seg(s,1.6,AT)))})}},
// Thiên Cơ: khung ngắm khoá mục tiêu, các mảnh giáp bay về lắp ráp, sáu phi kiếm cắm trận
x_tenki:{col:'255,201,60',motto:'CƠ GIÁP HỢP THỂ',draw(g,s,id,t){
  const fade=1-seg(s,2.8,3.4),a=seg(s,0,.3)*fade;
  add(g,()=>{for(let i=-9;i<=9;i++){line(g,[[i*50,-330],[i*50,330]],`rgba(90,160,255,${.12*a})`,1);line(g,[[-460,i*40],[460,i*40]],`rgba(90,160,255,${.12*a})`,1)}
    const lk=eo(seg(s,.2,1.2));for(const[r,d]of[[250,.8],[196,-1.2]]){g.save();g.rotate(t*d);g.setLineDash([46,22]);ring(g,0,0,r*(1.8-.8*lk),'255,215,110',3,a*.9);g.restore()}g.setLineDash([]);
    for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=170+240*(1-lk);line(g,[[x*q,y*(q-44)],[x*q,y*q],[x*(q-44),y*q]],`rgba(255,255,255,${a})`,4)}});
  const im=img(id);if(im&&s<AT){const N=6;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const n=j*N+i,k=eo(seg(s,.45+rn(n)*.8,1.15+rn(n)*.8));if(!k)continue;const c=SZ/N,hx=-SZ/2+i*c,hy=-SZ/2+j*c,an=rn(n+40)*TAU,d=(1-k)*560;g.save();g.translate(hx+c/2+Math.cos(an)*d,hy+c/2+Math.sin(an)*d);g.rotate((1-k)*(rn(n+80)-.5)*8);g.globalAlpha=k;g.drawImage(im,i*im.width/N,j*im.height/N,im.width/N,im.height/N,-c/2,-c/2,c+.6,c+.6);
      if(k<1)add(g,()=>{g.strokeStyle='rgba(140,200,255,.8)';g.lineWidth=1.5;g.strokeRect(-c/2,-c/2,c,c)});g.restore()}}
  add(g,()=>{const pts=[];for(let i=0;i<6;i++){const an=i*TAU/6-Math.PI/2,k=ei(seg(s,1.35+i*.1,1.65+i*.1)),r=lerp(600,215,k),x=Math.cos(an)*r,y=Math.sin(an)*r;pts.push([x,y]);if(!k)continue;g.save();g.translate(x,y);g.rotate(an-Math.PI/2);poly(g,[[0,-44],[11,-10],[5,34],[-5,34],[-11,-10]],`rgba(245,250,255,${fade})`,`rgba(255,200,60,${fade})`,2);line(g,[[-22,30],[22,30]],`rgba(255,200,60,${fade})`,4);g.restore()}
    const h=seg(s,2,2.3);if(h>0){poly(g,pts,null,`rgba(255,225,140,${h*fade})`,3);poly(g,[pts[0],pts[2],pts[4]],null,`rgba(140,190,255,${h*fade})`,2);poly(g,[pts[1],pts[3],pts[5]],null,`rgba(255,160,215,${h*fade})`,2)}})}},
// Kim Ô: nhật thực → nhẫn kim cương → quạ vàng ba chân xoè cánh lửa
x_kimo:{col:'255,150,40',motto:'QUẠ VÀNG XÉ NHẬT THỰC',dark:.93,draw(g,s,id,t){
  const fade=1-seg(s,2.9,3.5),moon=lerp(-330,0,eo(seg(s,.25,1.35))),burst=eo(seg(s,1.7,AT+.3));
  add(g,()=>{const a=seg(s,0,.5)*(1-burst*.6)*fade;glow(g,0,0,330,'255,120,20',a*.65);for(let i=0;i<64;i++){const an=i*TAU/64+t*.12,L=128+30*rn(i)+22*Math.sin(t*5+i*2)+(Math.abs(moon)<20?60*rn(i+9):0);line(g,[[Math.cos(an)*112,Math.sin(an)*112],[Math.cos(an)*L,Math.sin(an)*L]],`rgba(255,${140+rn(i)*90|0},50,${a})`,3)}
    g.fillStyle=`rgba(255,215,120,${a})`;g.beginPath();g.arc(0,0,112,0,TAU);g.fill()});
  if(s<1.75){g.fillStyle='#060202';g.beginPath();g.arc(moon,moon*.25,110,0,TAU);g.fill()}
  add(g,()=>{const dia=seg(s,1.3,1.5)*(1-seg(s,1.6,1.9));if(dia){glow(g,82,-76,120,'255,255,240',dia);star(g,82,-76,130*dia,dia)}
    if(burst>0){for(const d of[-1,1])for(let i=0;i<11;i++){const an=-.95+i*.17+Math.sin(t*3+i)*.03,L=(400-i*17)*burst,x=d*Math.cos(an)*L,y=Math.sin(an)*L-30*(1-i/11),al=fade*(.75-i*.04);
        g.beginPath();g.moveTo(d*30,-20+i*8);g.quadraticCurveTo(x*.45,y-70,x,y);g.quadraticCurveTo(x*.55,y+24,d*34,6+i*8);g.fillStyle=`rgba(255,${80+i*14},15,${al})`;g.fill()}
      for(const x of[-70,0,70]){const L=260*burst;g.beginPath();g.moveTo(x*.3-14,60);g.quadraticCurveTo(x*1.4+Math.sin(t*4+x)*30,60+L*.6,x*1.9,60+L);g.quadraticCurveTo(x*.8,60+L*.5,x*.3+14,60);g.fillStyle=`rgba(255,200,70,${.75*fade})`;g.fill();star(g,x*1.9,60+L,18,fade,'255,240,190')}}
    for(let i=0;i<60;i++){const p=(t*.6+rn(i))%1;glow(g,(rn(i+2)-.5)*700,300-p*620,7,'255,170,60',(1-p)*burst*fade)}});
  if(s>1.65&&s<AT)ship(g,id,t,{a:seg(s,1.65,AT),size:SZ*(.5+.5*eo(seg(s,1.65,AT)))})}},
// Thiên Hạc: tờ giấy sao tự gấp lại, đàn hạc giấy bay quanh
x_hac:{col:'150,220,255',motto:'NGÀN CÁNH HẠC GIẤY',draw(g,s,id,t){
  const F=[[[-170,-170],[0,-170],[170,-170],[170,0],[170,170],[0,170],[-170,170],[-170,0]],
    [[0,-200],[46,-54],[200,0],[54,46],[0,200],[-54,46],[-200,0],[-46,-54]],
    [[0,-210],[20,-40],[230,-90],[40,30],[14,190],[-14,190],[-40,30],[-230,-90]],
    [[0,-150],[14,-46],[150,40],[30,30],[0,140],[-30,30],[-150,40],[-14,-46]]];
  const steps=[.55,1.05,1.5,1.95],n=steps.filter(v=>s>v).length;
  if(s<AT){const k=back(seg(s,steps[Math.max(0,n-1)],steps[Math.max(0,n-1)]+.3)),A=F[Math.max(0,n-1)],B=F[Math.min(3,n)],P=A.map(([x,y],i)=>[lerp(x,B[i][0],k),lerp(y,B[i][1],k)]);
    g.save();const a=seg(s,0,.45),sq=n?1:Math.abs(Math.cos((1-a)*2));g.globalAlpha=a*(1-seg(s,2,AT));g.rotate((1-eo(a))*-1.4);g.scale(sq,1);
    for(let i=0;i<8;i++)poly(g,[[0,0],P[i],P[(i+1)%8]],['#ffffff','#dce8ff','#eef5ff','#c3d4f5'][(i+n)%4],'rgba(90,140,220,.75)',1.6);
    add(g,()=>{glow(g,0,0,260,'150,210,255',.25);const fl=1-seg(s,steps[Math.max(0,n-1)],steps[Math.max(0,n-1)]+.22);if(n&&fl>0){poly(g,P,null,`rgba(127,224,255,${fl})`,9);for(let i=0;i<8;i++)star(g,P[i][0],P[i][1],30*fl,fl)}for(let i=0;i<4;i++)line(g,[P[i],P[i+4]],'rgba(127,224,255,.4)',1.2)});g.restore()}
  const fly=(x,y,z,an,al,ph)=>{g.save();g.translate(x,y);g.rotate(an);g.scale(z,z);g.globalAlpha=al;const f=Math.sin(t*11+ph)*17;poly(g,[[0,-4],[-34,-14-f],[-6,8]],'#dbe9ff','#6f9ee0',1);poly(g,[[0,-4],[34,-14-f],[6,8]],'#ffffff','#6f9ee0',1);poly(g,[[0,-24],[5,0],[0,18],[-5,0]],'#f4f8ff','#6f9ee0',1);poly(g,[[0,-24],[-9,-30],[-1,-18]],'#ff8aa0');g.restore()};
  for(let i=0;i<34;i++){const k=eo(seg(s,.9+rn(i)*.8,1.9+rn(i)*.8)),an=rn(i+1)*TAU+t*(.8+rn(i+2)*.6),r=lerp(620,150+rn(i+3)*190,k)*(1+seg(s,3,3.8)*1.4);if(k>0)fly(Math.cos(an)*r,Math.sin(an)*r*.66,.55+rn(i+4)*.6,an+Math.PI,k*(1-seg(s,3.2,3.8)),i)}
  if(s>1.95&&s<AT)ship(g,id,t,{a:seg(s,1.95,AT),sx:back(seg(s,1.95,AT))})}},
// Vô Cực Xà: hai thân rắn vẽ vòng luân hồi, cắn đuôi nhau, cổng ∞ mở ra
x_ouro:{col:'190,130,255',motto:'VÒNG LUÂN HỒI KHÉP KÍN',dark:.9,draw(g,s,id,t){
  const k=eo(seg(s,.2,1.5)),fade=1-seg(s,2.7,3.3),spin=ei(seg(s,.2,AT))*9+t*.6,R=lerp(330,215,k)*(1+.55*seg(s,AT,AT+.7));
  if(s>1.3){const o=back(seg(s,1.45,AT));g.save();g.globalAlpha=fade;g.fillStyle='#030008';g.beginPath();g.arc(0,0,R*.82*o,0,TAU);g.fill();add(g,()=>{for(let i=0;i<14;i++){g.strokeStyle=`rgba(${i%2?'190,120,255':'130,255,180'},${.55})`;g.lineWidth=4;const r=R*.8*o*(i/14),a=-t*(3-i*.15)+i;g.beginPath();g.arc(0,0,Math.max(1,r),a,a+2.2);g.stroke()}
      const q=seg(s,1.6,2.1),P=[];for(let i=0;i<=Math.round(90*q);i++){const u=i/90*TAU,d=1+Math.sin(u)**2;P.push([190*Math.cos(u)/d,190*Math.sin(u)*Math.cos(u)/d])}if(P.length>1){line(g,P,`rgba(190,130,255,${fade*.6})`,18);line(g,P,`rgba(255,255,255,${fade})`,4)}});g.restore()}
  for(const h of[0,1]){const N=54,len=Math.PI*1.02*k;for(let i=N;i>=0;i--){const q=i/N,a=spin+h*Math.PI-q*len,r=R+Math.sin(q*14-t*7)*9,x=Math.cos(a)*r,y=Math.sin(a)*r,z=26*(1-q*.72);if(!k)break;g.save();g.translate(x,y);g.rotate(a+Math.PI/2);poly(g,[[z,0],[0,z*.82],[-z*.75,0],[0,-z*.82]],h?`rgba(120,${210-i*2},${150},${fade})`:`rgba(${170-i},100,${235-i},${fade})`,`rgba(235,255,220,${fade*.7})`,1.2);g.restore()}
    if(k>0){const a=spin+h*Math.PI;g.save();g.translate(Math.cos(a)*R,Math.sin(a)*R);g.rotate(a+Math.PI/2);poly(g,[[52,0],[20,-28],[-18,-24],[-6,0],[-18,24],[20,28]],h?`rgba(150,255,190,${fade})`:`rgba(215,160,255,${fade})`,`rgba(255,255,255,${fade})`,2);add(g,()=>{glow(g,16,-10,16,'255,240,120',fade);glow(g,16,10,16,'255,240,120',fade)});g.restore()}}
  if(s>1.75&&s<AT)ship(g,id,t,{a:seg(s,1.75,AT),size:SZ*(.2+.8*eo(seg(s,1.75,AT))),rot:-(1-eo(seg(s,1.75,AT)))*TAU})}},
// Vạn Hoa Kính: màn hình nứt vỡ, kính vạn hoa nhân bản tàu rồi hội tụ làm một
x_kinh:{col:'255,122,217',motto:'VẠN ẢNH QUY NHẤT',draw(g,s,id,t){
  const fade=1-seg(s,2.6,3.2);
  add(g,()=>{const c=seg(s,.15,.85),a=1-seg(s,1.05,1.3);for(let i=0;i<13&&a>0;i++){let an=i*TAU/13+rn(i),x=0,y=0;const P=[[0,0]];for(let j=0;j<Math.ceil(c*7);j++){an+=(rn(i*9+j)-.5)*.8;x+=Math.cos(an)*68;y+=Math.sin(an)*68;P.push([x,y])}if(P.length>1){line(g,P,`rgba(255,255,255,${a})`,2.5);line(g,P,`hsla(${i*28},100%,70%,${a*.6})`,9)}}
    if(c>=1)for(const r of[70,150,250])ring(g,0,0,r,'220,200,255',1.5,a*.7)});
  if(s>1&&s<AT+.5){const m=eo(seg(s,1,1.6)),pull=ei(seg(s,1.75,AT));for(let i=0;i<8;i++){const an=i*TAU/8+t*.9+pull*4,r=235*m*(1-pull);g.save();g.rotate(an);g.translate(0,-r);if(i%2)g.scale(-1,1);ship(g,id,t,{size:lerp(150,SZ,pull),a:(i&&pull>.97)?0:.3+.7*(pull*pull+(i?0:.2))});g.restore()}}
  add(g,()=>{for(let i=0;i<54;i++){const k=eo(seg(s,1.02+rn(i)*.12,2+rn(i)*.3)),an=rn(i+1)*TAU,d=k*(120+rn(i+2)*420),x=Math.cos(an)*d,y=Math.sin(an)*d+seg(s,2,3.4)**2*120,z=10+rn(i+3)*34;if(!k)continue;g.save();g.translate(x,y);g.rotate(an+s*(rn(i+4)-.5)*7);poly(g,[[-z*.4,-z],[z*.8,-z*.1],[-z*.2,z*.7]],`hsla(${(i*37+t*90)%360},100%,75%,${.55*fade})`,`rgba(255,255,255,${fade})`,1.2);g.restore()}
    const h=seg(s,1.8,2.3)*fade;for(let i=0;i<6;i++){const an=i*TAU/6+t*.3;line(g,[[0,0],[Math.cos(an)*600,Math.sin(an)*600]],`hsla(${i*60+t*60},100%,65%,${.3*h})`,26)}
    for(const[r,n,d]of[[215,6,.5],[262,12,-.3]]){const P=[];for(let i=0;i<=n;i++){const an=i*TAU/n+t*d;P.push([Math.cos(an)*r,Math.sin(an)*r])}line(g,P,`rgba(255,190,240,${h})`,2.5)}})}},
// Thiên Cầm: bảy dây đàn ánh sáng buông xuống, từng dây được gảy, hợp âm kết thành tàu
x_cam:{col:'111,255,224',motto:'HỢP ÂM CỦA THIÊN HÀ',draw(g,s,id,t){
  const fade=1-seg(s,2.8,3.4),pinch=ei(seg(s,1.85,AT));
  add(g,()=>{for(let i=0;i<7;i++){const x=(i-3)*66*(1-pinch*.85),drop=eo(seg(s,.1+i*.05,.55+i*.05)),at=.55+i*.18,q=s-at,amp=q>0?26*Math.exp(-q*2.6):0,h=i*46+140,P=[];
      for(let j=0;j<=36;j++){const v=j/36,y=-340+v*680*drop;P.push([x+Math.sin(v*Math.PI)*Math.sin(q*34)*amp,y])}
      line(g,P,`hsla(${h},100%,65%,${(.35+amp/40)*fade})`,9);line(g,P,`rgba(255,255,255,${fade*drop})`,2);
      if(q>0){const e=q*260;ring(g,x,(i-3)*26,e,'180,255,235',4*(1-q),(1-q*1.3)*fade,.45);const ny=(i-3)*26-q*150,nx=x+Math.sin(q*6+i)*30,al=(1-q*.6)*fade;if(al>0){glow(g,nx,ny,30,'255,240,180',al*.6);g.fillStyle=`rgba(255,250,225,${al})`;g.beginPath();g.ellipse(nx,ny,11,8,-.4,0,TAU);g.fill();line(g,[[nx+9,ny-3],[nx+9,ny-38],[nx+24,ny-26]],`rgba(255,250,225,${al})`,3)}}}
    const w=seg(s,1.4,2.2)*fade;for(let k=0;k<5;k++){const P=[];for(let x=-460;x<=460;x+=20)P.push([x,(k-2)*16+Math.sin(x*.014+t*5)*62*w]);line(g,P,`rgba(255,220,150,${w*.55})`,1.8)}
    if(s>1.7)for(let i=0;i<40;i++){const an=i*TAU/40,L=190+70*Math.abs(Math.sin(t*7+i*1.7))*(1-seg(s,AT,3.2));line(g,[[Math.cos(an)*180,Math.sin(an)*180],[Math.cos(an)*L,Math.sin(an)*L]],`hsla(${i*9+t*70},100%,68%,${seg(s,1.7,AT)*fade})`,7)}});
  if(s>1.8&&s<AT){const k=seg(s,1.8,AT);ship(g,id,t,{a:k,sx:.05+.95*back(k)})}}},
};

function draw(g,id,s,o){
  const F=FX[id];if(!F)return;const t=tick_(),{w,h,cx,cy,S}=o,fly=o.home?ei(seg(s,3.15,D)):0,fade=o.fade===false?1:seg(s,0,.3)*(1-seg(s,3.1,D-.1));
  g.save();g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(o.dim!==false){g.fillStyle=`rgba(3,4,16,${(F.dark||.84)*fade})`;g.fillRect(-20,-20,w+40,h+40)}
  g.translate(cx,cy);g.scale(S,S);
  F.draw(g,s,id,t);
  if(s>=AT){const k=s-AT,c=F.col;
    add(g,()=>{const a=1-seg(s,3.1,3.7);g.save();g.rotate(t*.18);for(let i=0;i<18;i++){g.rotate(TAU/18);g.fillStyle=`rgba(${c},${.085*a*seg(k,0,.3)})`;g.beginPath();g.moveTo(0,0);g.lineTo(-22,-520);g.lineTo(22,-520);g.fill()}g.restore();
      glow(g,0,0,240,c,.4*(1-fly));for(let i=0;i<3;i++){const q=seg(k,i*.12,.9+i*.12);ring(g,0,0,60+eo(q)*520,i===1?'255,255,255':c,16*(1-q),q>0?1-q:0)}
      for(let i=0;i<60;i++){const an=rn(i)*TAU,d=eo(seg(k,0,1.1))*(110+rn(i+5)*360);star(g,Math.cos(an)*d,Math.sin(an)*d,4+rn(i+7)*10,(1-seg(k,.4,1.4)),i%2?c:'255,255,255')}})}
  g.restore();
  if(s>=AT){const hm=o.home,x=hm?lerp(cx,hm.x,fly):cx,y=(hm?lerp(cy,hm.y,fly):cy)+Math.sin(t*3)*5*S*(1-fly),size=hm?lerp(SZ*S,hm.size,fly):SZ*S;
    ship(g,id,t,{x,y,size:size*(1+.18*(1-eo(seg(s,AT,AT+.35))))})}
  const fl=1-seg(s,AT,AT+.32);if(s>=AT&&fl>0){g.save();g.fillStyle=`rgba(255,255,255,${fl*.9})`;g.fillRect(-20,-20,w+40,h+40);g.restore()}
  if(o.title!==false)title(g,id,s,w,o.titleY||cy+212*S,o.titleS||S,F);
  g.restore()}
function title(g,id,s,w,y,S,F){const k=seg(s,AT+.15,AT+.6),a=k*(1-seg(s,3.15,3.5));if(a<=0)return;g.save();g.globalAlpha=a;g.textAlign='center';g.textBaseline='middle';
  const band=g.createLinearGradient(0,0,w,0);band.addColorStop(0,'rgba(0,0,0,0)');band.addColorStop(.5,'rgba(2,3,14,.85)');band.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=band;g.fillRect(0,y-46*S,w,116*S);
  g.font=`600 ${15*S}px "Chakra Petch",sans-serif`;g.letterSpacing=5*S+'px';g.fillStyle=`rgb(${F.col})`;g.fillText('✦ CELESTIAL ✦',w/2,y-28*S);
  const name=SHIPBY[id].n.toUpperCase(),gr=g.createLinearGradient(w/2-220*S,0,w/2+220*S,0);['#7ff9ff','#ffffff','#ffe29a','#ff9ce6'].forEach((c,i)=>gr.addColorStop(i/3,c));
  g.font=`700 ${44*S}px "Chakra Petch",sans-serif`;g.letterSpacing=(3+(1-eo(k))*18)*S+'px';g.shadowColor=`rgb(${F.col})`;g.shadowBlur=26;g.fillStyle=gr;g.fillText(name,w/2,y+8*S);g.shadowBlur=0;
  g.letterSpacing=3*S+'px';g.font=`600 ${14*S}px "Be Vietnam Pro",sans-serif`;g.fillStyle='#dfe6ff';g.fillText(F.motto,w/2,y+46*S);g.letterSpacing='0px';g.restore()}
const tick_=()=>performance.now()/1000;
const has=id=>!!FX[id];
const sound=id=>{if(has(id))SFX.play('ent_'+id)};
return{has,draw,sound,D,AT,add:o=>Object.assign(FX,o)}})();
