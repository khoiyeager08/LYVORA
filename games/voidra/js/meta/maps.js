// ===== Bản đồ chiến trường: nhiều lớp pixel-dither (xa · giữa · gần) + chuyển động môi trường =====
const MAPS=(()=>{
const w=300,h=200,TAU=6.283185307,B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const rgb=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]};
const cv=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const mk=seed=>{let s=seed*9301+49297;return()=>((s=(s*9301+49297)%233280)/233280)};
const hs=(x,y,s)=>{const n=Math.sin(x*127.1+y*311.7+s*17.3)*43758.5453;return n-Math.floor(n)};
const vn=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,k=y-j,u=f*f*(3-2*f),v=k*k*(3-2*k);return hs(i,j,s)*(1-u)*(1-v)+hs(i+1,j,s)*u*(1-v)+hs(i,j+1,s)*(1-u)*v+hs(i+1,j+1,s)*u*v};
const fbm=(x,y,s,o=4)=>{let v=0,a=.55;for(let k=0;k<o;k++){v+=a*vn(x+k*9,y+k*5,s);a*=.5;x*=2;y*=2}return v};
const dith=(x,y)=>B4[(y&3)*4+(x&3)]/16-.5;
const pick=(cols,v)=>cols[Math.max(0,Math.min(cols.length-1,Math.floor(v*cols.length)))];
// ---- lớp xa: tinh vân + sao ----
function sky(seed,cols,{f=.022,sx=1,sy=1.3,bias=0,stars=240,band=0}={}){
  const c=cv(),g=c.getContext('2d'),im=g.createImageData(w,h),C=cols.map(rgb);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const wx=fbm(x*f*.7,y*f*.7,seed+3,3)*2.2;let v=(fbm(x*f*sx+wx,y*f*sy+wx,seed)-.24)/.74+bias;
    if(band){const d=Math.abs(y-(h*.75-x*.42))/46;v+=band*Math.max(0,1-d)*(fbm(x*.09,y*.09,seed+8)+.2)}
    const col=pick(C,v+dith(x,y)*.17),p=(y*w+x)*4;im.data[p]=col[0];im.data[p+1]=col[1];im.data[p+2]=col[2];im.data[p+3]=255}
  g.putImageData(im,0,0);const R=mk(seed+1);
  for(let i=0;i<stars;i++){const x=R()*w|0,y=R()*h|0,a=R();g.fillStyle=`rgba(${a>.85?'255,220,190':'215,225,255'},${.25+a*.6})`;g.fillRect(x,y,1,1);if(a>.96){g.fillStyle='rgba(200,215,255,.45)';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}
  return c}
// ---- hành tinh tô sáng theo pixel ----
function planet(g,cx,cy,r,cols,{seed=1,band=0,land=0,landCols,cap=null,city=null,lava=null,atmo=null,lx=-.62,ly=-.55}={}){
  if(atmo){const q=g.createRadialGradient(cx,cy,r*.92,cx,cy,r*1.22);q.addColorStop(0,atmo);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(cx,cy,r*1.22,0,TAU);g.fill()}
  const x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(w-1,Math.ceil(cx+r)),y0=Math.max(0,Math.floor(cy-r)),y1=Math.min(h-1,Math.ceil(cy+r));
  if(x1<x0||y1<y0)return;const im=g.getImageData(x0,y0,x1-x0+1,y1-y0+1),C=cols.map(rgb),L=landCols&&landCols.map(rgb),lz=Math.sqrt(Math.max(0,1-lx*lx-ly*ly));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const dx=(x-cx)/r,dy=(y-cy)/r,d=dx*dx+dy*dy;if(d>1)continue;const z=Math.sqrt(1-d);
    let lit=Math.max(0,dx*lx+dy*ly+z*lz);const u=Math.atan2(dx,z),v=Math.asin(dy);
    let tex=fbm(u*3.2+7,v*3.2+7,seed)-.5;if(band)tex+=Math.sin(v*band+fbm(u*2,v*5,seed+4)*5)*.16;
    let s=lit*1.05+tex*.45+dith(x,y)*.16,col=pick(C,s);
    if(L&&fbm(u*2.4+3,v*2.4+3,seed+9)>land)col=pick(L,s);
    if(cap&&Math.abs(dy)>.8+fbm(u*6,v*6,seed)*.12)col=pick(C,s+.45);
    if(city&&hs(x,y,seed)>.8&&fbm(u*14,v*14,seed+2)>.56)col=rgb(city[(x+y)%city.length]);
    if(lava){const n=Math.abs(fbm(u*4.5,v*4.5,seed+5)-.5);if(n<.028)col=rgb(lava[n<.012?0:1])}
    const p=((y-y0)*(x1-x0+1)+x-x0)*4;im.data[p]=col[0];im.data[p+1]=col[1];im.data[p+2]=col[2];im.data[p+3]=255}
  g.putImageData(im,x0,y0)}
function rings(g,cx,cy,r,cols,tilt,front){g.save();g.translate(cx,cy);g.rotate(tilt);for(let i=0;i<14;i++){g.strokeStyle=cols[i%cols.length];g.lineWidth=1.3;g.globalAlpha=.85-(i%4)*.14;g.beginPath();g.ellipse(0,0,r*(1.35+i*.055),r*(.3+i*.012),0,front?0:Math.PI,front?Math.PI:TAU);g.stroke()}g.restore()}
// ---- thiên thạch trang trí ----
function rock(g,x,y,r,cols,seed){const C=cols,R=mk(seed|0),P=[];for(let i=0;i<9;i++){const a=i/9*TAU,q=r*(.7+R()*.45);P.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}
  g.beginPath();P.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fillStyle=C[0];g.fill();g.save();g.clip();g.fillStyle=C[1];g.beginPath();g.arc(x-r*.35,y-r*.4,r*.8,0,TAU);g.fill();g.fillStyle=C[2];g.beginPath();g.arc(x-r*.55,y-r*.6,r*.42,0,TAU);g.fill();g.fillStyle=C[0];for(let i=0;i<4;i++){g.beginPath();g.arc(x+(R()-.5)*r*1.4,y+(R()-.5)*r*1.4,r*(.08+R()*.14),0,TAU);g.fill()}g.restore()}
const px=(g,c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,a,b)};
// ---- trạm không gian ----
function station(g,cx,cy,s){const P=(x,y,a,b,c)=>px(g,c,cx+x*s,cy+y*s,Math.ceil(a*s),Math.ceil(b*s));
  g.strokeStyle='#59628f';g.lineWidth=5*s;g.beginPath();g.ellipse(cx,cy,42*s,14*s,-.14,0,TAU);g.stroke();g.strokeStyle='#a9b3dc';g.lineWidth=1.4*s;g.beginPath();g.ellipse(cx,cy-2*s,42*s,14*s,-.14,0,TAU);g.stroke();
  P(-48,-1,96,3,'#3c4370');P(-6,-34,12,68,'#4a5388');P(-6,-34,4,68,'#8b95c4');P(-10,-12,20,24,'#5b649a');P(-10,-12,7,24,'#aab4de');P(-3,-44,3,10,'#8b95c4');
  for(const d of[-1,1])for(let i=0;i<3;i++){P(d*26+(d<0?-20:0),-30+i*7,20,5,'#1d3a78');P(d*26+(d<0?-20:0),-30+i*7,20,1,'#4a8ae0')}P(-27,-30,2,30,'#59628f');P(25,-30,2,30,'#59628f');
  for(let i=0;i<14;i++)P(-8+(i%4)*5,-8+((i/4)|0)*5,2,2,i%3?'#ffd98a':'#7ff0ff')}
function wreck(g,x,y,L,ang,cols){g.save();g.translate(x,y);g.rotate(ang);const P=(p,c)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a*L,b*L):g.moveTo(a*L,b*L));g.closePath();g.fillStyle=c;g.fill()};
  P([[-.5,0],[-.28,-.12],[.08,-.13],[.02,-.02],[.14,.02],[.04,.13],[-.34,.11]],cols[0]);P([[-.5,0],[-.28,-.12],[.08,-.13],[-.3,-.04]],cols[1]);
  P([[.2,-.1],[.42,-.08],[.5,.02],[.36,.11],[.22,.09],[.28,0]],cols[0]);P([[.2,-.1],[.42,-.08],[.3,-.03]],cols[1]);P([[-.18,-.12],[-.12,-.26],[-.04,-.13]],cols[0]);
  for(let i=0;i<9;i++)px(g,i%4?cols[2]:cols[1],(-.4+i*.05)*L,.03*L);g.restore()}
function crystal(g,x,y,len,wid,ang,c){g.save();g.translate(x,y);g.rotate(ang);const P=(p,f)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fillStyle=f;g.fill()};P([[-wid,0],[-wid,-len*.75],[0,-len],[0,0]],c[1]);P([[0,0],[0,-len],[wid,-len*.75],[wid,0]],c[0]);P([[-wid,-len*.75],[0,-len],[0,-len*.7]],c[2]);g.restore()}
// ---- định nghĩa 9 bản đồ: build(far,mid,near) + live(g,t) toạ độ 900x600 ----
const R_=(seed)=>{const R=mk(seed),a=[];for(let i=0;i<80;i++)a.push([R(),R(),R(),R()]);return a};
const D=R_(77);
const dot=(g,x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const rise=(g,t,n,col,speed,size,dir=-1)=>{for(let i=0;i<n;i++){const[a,b,c]=D[i%80],p=((b+dir*t*speed*(.5+c))%1+1)%1;g.fillStyle=`rgba(${col},${.25+.55*Math.sin(p*3.14)})`;const s=size*(.5+c);g.fillRect(a*900+Math.sin(t*.8+i)*14,p*600,s,s)}};
const comet=(g,t,period,off,col)=>{const p=((t+off)%period)/1.6;if(p>1)return;const c=Math.floor((t+off)/period),x=200+hs(c,off,3)*800-p*380,y=-40+hs(c,off,4)*180+p*240;const q=g.createLinearGradient(x,y,x+90,y-56);q.addColorStop(0,`rgba(${col},${.8*(1-p)})`);q.addColorStop(1,`rgba(${col},0)`);g.strokeStyle=q;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+90,y-56);g.stroke()};
const DEF=[
{id:'nebula',n:'Tinh Vân Tím',d:'Đại dương mây sao quanh một hành tinh có vành đai.',
 far:()=>sky(11,['#0a081e','#140d38','#241458','#3d2482','#6a42b8','#9a6ce0'],{stars:300}),
 mid(g){rings(g,232,58,30,['#cbb8ff','#7a62c8'],-.32,false);planet(g,232,58,30,['#14103a','#2b2470','#4c3da8','#7a66d8','#b9a6ff'],{seed:3,band:11,atmo:'rgba(150,120,255,.45)'});rings(g,232,58,30,['#cbb8ff','#7a62c8'],-.32,true);planet(g,52,118,11,['#120e30','#262060','#5548a0','#9b8ce0'],{seed:5});planet(g,188,128,5,['#0d0a22','#3a3078','#8d7fd0'],{seed:6})},
 near(g){rock(g,8,178,22,['#0b0820','#1c1446','#33246e'],21);rock(g,296,160,16,['#0b0820','#1c1446','#33246e'],22);rock(g,280,196,26,['#080618','#150f34','#271b55'],23)},
 live(g,t){dot(g,696,174,150,'150,110,255',.10+.05*Math.sin(t*.7));comet(g,t,7,0,'210,190,255');rise(g,t,26,'190,170,255',.012,2.4,1)}},
{id:'inferno',n:'Hoả Ngục Đỏ',d:'Sao khổng lồ đỏ rực và hành tinh dung nham nứt vỡ.',
 far:()=>sky(23,['#12040c','#24071a','#42101f','#6c1a24','#a03428','#d86a36'],{sx:.8,sy:1.9,stars:170}),
 mid(g){const q=g.createRadialGradient(34,24,8,34,24,90);q.addColorStop(0,'rgba(255,240,190,1)');q.addColorStop(.18,'rgba(255,170,70,.9)');q.addColorStop(.4,'rgba(220,70,40,.35)');q.addColorStop(1,'rgba(200,40,30,0)');g.fillStyle=q;g.fillRect(0,0,160,140);
  planet(g,244,152,66,['#14040a','#2c0a12','#4c1418','#722420','#a8422a'],{seed:8,lava:['#ffe27a','#ff6a20'],atmo:'rgba(255,90,40,.4)',lx:-.7,ly:-.6});planet(g,150,46,9,['#1a0610','#4a1420','#8a3428','#d0704a'],{seed:4})},
 near(g){rock(g,10,190,30,['#0e0308','#2a0a12','#55161a'],31);rock(g,44,204,22,['#0e0308','#2a0a12','#55161a'],32);for(let i=0;i<7;i++)rock(g,(i*47+18)%300,8+(i*31)%46,2+i%3,['#1a060c','#50181c','#8a3020'],40+i)},
 live(g,t){dot(g,102,72,170+Math.sin(t*1.3)*14,'255,140,50',.16);rise(g,t,46,'255,150,60',.05,3);dot(g,730,460,190,'255,80,30',.07+.05*Math.sin(t*2))}},
{id:'aurora',n:'Đại Dương Băng',d:'Hành tinh băng giá rực cực quang xanh ngọc.',
 far:()=>sky(37,['#030d14','#062027','#0a3a42','#105a5c','#1d8478','#38b896'],{sy:2.1,bias:-.08,stars:320}),
 mid(g){planet(g,70,232,96,['#06202c','#0c3a4c','#16627a','#2e92a8','#6ac8d4','#c8f4f4'],{seed:12,land:.55,landCols:['#0a2a30','#155050','#3a8a80','#8ad0c0','#e0fff4'],cap:true,atmo:'rgba(90,240,220,.45)',lx:.2,ly:-.9});planet(g,248,40,17,['#0a2030','#1c4a60','#4a8aa0','#a8e0ec','#eaffff'],{seed:14,atmo:'rgba(150,240,255,.35)'});planet(g,218,72,4,['#10242e','#6aa8b8','#d0f4ff'],{seed:2})},
 near(g){crystal(g,292,200,48,7,-.35,['#1a5c66','#2f8c90','#a8f0e8']);crystal(g,278,204,30,5,.1,['#14464e','#247078','#8ad8d0']);crystal(g,300,190,28,4,-.8,['#14464e','#247078','#8ad8d0'])},
 live(g,t){g.save();g.globalCompositeOperation='lighter';for(let b=0;b<3;b++){const col=['70,255,190','80,200,255','170,120,255'][b];for(let x=0;x<900;x+=15){const y=70+b*48+Math.sin(x*.008+t*(.35+b*.12)+b*2)*38+Math.sin(x*.021-t*.5)*14,H=60+40*Math.sin(x*.013+t*.6+b);const q=g.createLinearGradient(0,y,0,y+H);q.addColorStop(0,`rgba(${col},0)`);q.addColorStop(.35,`rgba(${col},${.075-b*.015})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x,y,15,H)}}g.restore();rise(g,t,30,'215,250,255',.02,2.2,1)}},
{id:'station',n:'Trạm Quỹ Đạo',d:'Tiền đồn VOIDRA lơ lửng trên một hành tinh xanh.',
 far:()=>sky(41,['#050915','#0a1128','#101c40','#1a2c5c','#2b4684'],{bias:-.12,stars:380}),
 mid(g){planet(g,310,250,150,['#04102a','#0a2450','#123f7c','#1f62a8','#4a98d0','#b0e0f8'],{seed:15,land:.54,landCols:['#06201c','#104030','#2a6a40','#6aa858','#c8e090'],cap:true,atmo:'rgba(80,170,255,.55)',lx:-.85,ly:-.45});station(g,70,66,1.05);station(g,214,30,.34)},
 near(g){g.fillStyle='#070b1c';g.fillRect(0,0,7,200);g.fillRect(293,0,7,200);for(let y=0;y<200;y+=18){g.strokeStyle='#141c3c';g.lineWidth=2;g.beginPath();g.moveTo(0,y);g.lineTo(7,y+18);g.moveTo(300,y);g.lineTo(293,y+18);g.stroke();px(g,'#2a3868',6,y);px(g,'#2a3868',293,y)}},
 live(g,t){for(const[x,y,c,p]of[[210,66,'255,80,90',0],[198,66,'90,255,200',1.5],[264,190,'255,210,90',.7],[68,190,'255,80,90',2.2],[642,60,'120,220,255',1]]){if(Math.sin(t*3+p)>.2)dot(g,x,y,12,c,.9)}
  for(let i=0;i<3;i++){const p=(t*(.035+i*.012)+i*.37)%1,x=p*1100-100,y=260+i*46+Math.sin(p*5)*14;g.fillStyle='rgba(180,200,255,.55)';g.fillRect(x,y,7,3);dot(g,x-6,y+1,9,'110,220,255',.8)}}},
{id:'belt',n:'Vành Đai Khí Khổng Lồ',d:'Dòng thiên thạch trôi quanh một hành tinh khí màu hổ phách.',
 far:()=>sky(53,['#0b0810','#181020','#2a1828','#452430','#6a3a34'],{band:.3,bias:-.1,stars:260}),
 mid(g){rings(g,62,78,54,['#f0c890','#a87048','#6a4438'],.22,false);planet(g,62,78,54,['#241018','#4a2420','#7c4428','#b87038','#e8a858','#ffdca0'],{seed:19,band:17,atmo:'rgba(255,180,100,.3)',lx:.6,ly:-.6});rings(g,62,78,54,['#f0c890','#a87048','#6a4438'],.22,true);
  const R=mk(5);for(let i=0;i<60;i++){const x=R()*w,y=h*.78-x*.42+(R()-.5)*34;rock(g,x,y,1+R()*R()*5,['#160e12','#4a3030','#8a6048'],100+i)}},
 near(g){rock(g,284,26,24,['#0e090c','#2c1c20','#5a3a34'],61);rock(g,262,8,11,['#0e090c','#2c1c20','#5a3a34'],62);rock(g,12,188,27,['#0e090c','#2c1c20','#5a3a34'],63)},
 live(g,t){for(let i=0;i<22;i++){const[a,b,c]=D[i],x=((a*1100+t*(8+c*22))%1100)-100,y=600*.78-x*.42+(b-.5)*120,s=3+c*7;g.save();g.translate(x,y);g.rotate(t*(c-.5)*2+i);g.fillStyle='#3a2628';g.fillRect(-s/2,-s/2,s,s*.8);g.fillStyle='#8a6450';g.fillRect(-s/2,-s/2,s*.6,s*.3);g.restore()}dot(g,186,234,210,'255,170,90',.07+.02*Math.sin(t))}},
{id:'blackhole',n:'Chân Trời Sự Kiện',d:'Đĩa bồi tụ xoáy quanh một lỗ đen khổng lồ.',
 far:()=>sky(67,['#040308','#0c0716','#180c28','#2a123c','#42204c'],{bias:-.14,stars:420}),
 mid(g){const cx=206,cy=66,q=g.createRadialGradient(cx,cy,20,cx,cy,92);q.addColorStop(0,'rgba(255,170,90,.75)');q.addColorStop(.4,'rgba(170,60,120,.3)');q.addColorStop(1,'rgba(100,30,120,0)');g.fillStyle=q;g.fillRect(cx-100,cy-100,200,200);
  g.save();g.translate(cx,cy);g.rotate(-.2);for(let i=0;i<20;i++){g.strokeStyle=['#fff0c8','#ffb060','#e0603c','#8a2c58'][Math.min(3,i/5|0)];g.globalAlpha=1-i*.035;g.lineWidth=1.3;g.beginPath();g.ellipse(0,0,28+i*2.7,6+i*.72,0,Math.PI,TAU);g.stroke()}g.globalAlpha=1;g.strokeStyle='#ffe0a8';g.lineWidth=3;g.beginPath();g.arc(0,0,24,Math.PI*1.04,Math.PI*1.96);g.stroke();g.fillStyle='#000';g.beginPath();g.arc(0,0,22,0,TAU);g.fill();g.strokeStyle='#ffd08a';g.lineWidth=1.4;g.stroke();for(let i=0;i<20;i++){g.strokeStyle=['#fff0c8','#ffb060','#e0603c','#8a2c58'][Math.min(3,i/5|0)];g.globalAlpha=1-i*.035;g.lineWidth=1.3;g.beginPath();g.ellipse(0,0,28+i*2.7,6+i*.72,0,0,Math.PI);g.stroke()}g.restore()},
 near(g){rock(g,16,30,12,['#060408','#18101e','#342038'],71);rock(g,4,170,20,['#060408','#18101e','#342038'],72);rock(g,292,188,18,['#060408','#18101e','#342038'],73)},
 live(g,t){g.save();g.translate(618,198);g.rotate(-.2);g.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const[a,b,c]=D[i],r=90+a*160,an=b*TAU+t*(1.9-a*1.4);g.strokeStyle=`rgba(255,${150+c*90|0},${90+c*60|0},${.55-a*.3})`;g.lineWidth=2;g.beginPath();g.ellipse(0,0,r,r*.27,0,an,an+.22);g.stroke()}g.restore();dot(g,618,198,130,'255,160,90',.08+.04*Math.sin(t*1.7))}},
{id:'graveyard',n:'Nghĩa Địa Hạm Đội',d:'Xác chiến hạm trôi dạt giữa mây bụi xanh rêu.',
 far:()=>sky(71,['#060c0c','#0e1a18','#1a2c24','#2c4230','#4a5c38','#72783c'],{sx:1.2,bias:-.06,stars:220}),
 mid(g){planet(g,150,-52,86,['#0a100c','#182418','#2c3c24','#4c5c30','#7a8440'],{seed:23,band:8,atmo:'rgba(190,220,90,.25)',lx:.3,ly:.8});wreck(g,66,104,110,-.34,['#1c2830','#3e5460','#ffb050']);wreck(g,234,86,84,.42,['#18222a','#364854','#70ffd0']);wreck(g,180,146,46,-.9,['#141c24','#2c3a46','#ff7050']);wreck(g,40,40,30,.8,['#141c24','#2c3a46','#ffb050'])},
 near(g){wreck(g,296,188,92,-.5,['#070c10','#152029','#2a3a40']);wreck(g,0,192,70,.3,['#070c10','#152029','#2a3a40'])},
 live(g,t){for(const[x,y,p]of[[200,318,0],[696,262,2],[540,438,4]]){const f=Math.sin(t*9+p)*Math.sin(t*2.3+p);if(f>.3){dot(g,x,y,26,'255,170,70',f);for(let i=0;i<5;i++){const a=t*7+i*1.3;g.fillStyle='#ffd27a';g.fillRect(x+Math.cos(a)*18*f,y+Math.sin(a)*18*f,2,2)}}}for(let i=0;i<14;i++){const[a,b,c]=D[i+20],x=((a*1000-t*(5+c*9))%1000+1000)%1000-50,y=b*520;g.save();g.translate(x,y);g.rotate(t*(c-.5)+i);g.fillStyle='rgba(110,140,150,.6)';g.fillRect(-5*c-2,-2,10*c+4,3);g.restore()}rise(g,t,20,'200,230,120',.008,2,1)}},
{id:'nightcity',n:'Đô Thị Đêm',d:'Bầu trời phía trên một hành tinh rực ánh đèn thành phố.',
 far:()=>sky(83,['#07071a','#0e0c2c','#1c1244','#36185c','#5c2470','#8a3478'],{sy:2,bias:-.1,stars:280}),
 mid(g){planet(g,150,398,232,['#04030c','#080716','#0d0a26','#181240','#2e1c58','#7a3c90'],{seed:29,city:['#ffd27a','#ff9a5a','#7fe8ff','#ff7ad0'],atmo:'rgba(255,100,200,.45)',lx:0,ly:-.93});planet(g,254,42,19,['#140c28','#342054','#66428c','#a878c0','#f0c8f0'],{seed:31});planet(g,228,28,5,['#181028','#6a5090','#e0ccff'],{seed:32})},
 near(g){const R=mk(9);for(const s of[0,1])for(let i=0;i<5;i++){const bw=5+R()*7|0,bh=(46-i*8+R()*10)|0,x=s?300-i*8-bw:i*8,y=200-bh;g.fillStyle='#04030c';g.fillRect(x,y,bw,bh);g.fillRect(x+bw/2|0,y-6,1,6);for(let yy=y+3;yy<198;yy+=4)for(let xx=x+1;xx<x+bw-1;xx+=3)if(R()>.62)px(g,R()>.5?'#ffd27a':'#7fe8ff',xx,yy)}},
 live(g,t){for(let i=0;i<30;i++){const[a,b,c]=D[i+40];if(Math.sin(t*(1+c*3)+i)>.6)dot(g,a*900,492+b*70,6,c>.5?'255,210,130':'130,230,255',.9)}for(let i=0;i<4;i++){const p=(t*(.06+i*.017)+i*.29)%1,x=i%2?p*1100-100:1000-p*1100,y=430+i*18-Math.sin(p*3.14)*40;g.fillStyle=i%2?'#ffd27a':'#7fe8ff';g.fillRect(x,y,3,3);const q=g.createLinearGradient(x,0,x+(i%2?-44:44),0);q.addColorStop(0,'rgba(200,220,255,.55)');q.addColorStop(1,'rgba(200,220,255,0)');g.fillStyle=q;g.fillRect(i%2?x-44:x,y+1,44,1)}comet(g,t,9,4,'255,180,230')}},
{id:'crystal',n:'Vườn Tinh Thể',d:'Khoáng tinh khổng lồ phát sáng trong tinh vân hồng lam.',
 far:()=>sky(97,['#090a1c','#121438','#1c2460','#2e3a8c','#6448a8','#b860b0'],{sx:1.3,sy:1,stars:260}),
 mid(g){planet(g,152,44,23,['#180c30','#3a1c60','#6c3490','#b060c0','#f0a0e0','#ffd8f8'],{seed:35,band:6,atmo:'rgba(255,130,220,.35)'});const P=['#3450a8','#5a80e0','#d0e4ff'],Q=['#7a2c8c','#c054c0','#ffd0f4'];for(const[x,y,L,W,a,c]of[[26,172,58,9,.42,P],[46,184,40,7,.9,P],[8,150,34,6,1.1,Q],[270,120,52,8,-.6,Q],[292,132,36,6,-1.1,P],[262,132,26,5,-.1,P],[60,22,22,4,2.5,Q]]){crystal(g,x,y,L,W,a,c)}rock(g,28,180,22,['#0e0c26','#211a4a','#3a2c6c'],81);rock(g,274,132,19,['#0e0c26','#211a4a','#3a2c6c'],82)},
 near(g){crystal(g,4,204,62,10,.3,['#182458','#2c408c','#8aa8ff']);crystal(g,296,204,54,9,-.4,['#3c1450','#64287c','#e090e8'])},
 live(g,t){const G=[[105,385],[165,450],[800,230],[855,300],[755,335],[60,300],[215,115]];G.forEach(([x,y],i)=>{const p=.5+.5*Math.sin(t*1.5+i*1.9);dot(g,x,y,44+p*20,i%2?'255,130,230':'130,170,255',.10+p*.14);const s=p*p*p*13;g.fillStyle='#fff';g.fillRect(x-s,y,s*2,1);g.fillRect(x,y-s,1,s*2)});rise(g,t,30,'230,190,255',.016,2.4)}},
];
const LIST=DEF.map(({id,n,d})=>({id,n,d})),cache={};
function layers(id){if(cache[id])return cache[id];const m=DEF.find(x=>x.id===id)||DEF[0],far=m.far(),a=cv(),b=cv();m.mid(a.getContext('2d',{willReadFrequently:true}));m.near(b.getContext('2d'));
  // chỉ giữ vài bản đồ trong bộ nhớ
  const k=Object.keys(cache);if(k.length>3)delete cache[k[0]];return cache[id]={id:m.id,n:m.n,far,mid:a,near:b,live:m.live}}
// vẽ lên khung (W x H); dim = độ tối phủ để chữ và thiên thạch nổi bật
function create(id){const L=layers(id);return{id:L.id,n:L.n,
  draw(g,t,W=900,H=600,dim=.16){const smooth=g.imageSmoothingEnabled,s=Math.max(W/900,H/600);g.save();g.translate((W-900*s)/2,(H-600*s)/2);g.scale(s,s);g.imageSmoothingEnabled=false;
    const sx=Math.sin(t*.07),sy=Math.cos(t*.053);
    g.drawImage(L.far,-6+sx*3,-4+sy*2,912,608);
    g.drawImage(L.mid,-9+sx*8,-6+sy*5,918,612);
    for(let i=0;i<34;i++){const[a,b,c]=D[i+44],tw=Math.sin(t*(1.4+c*2.5)+i);if(tw>.3){g.fillStyle=`rgba(230,238,255,${(tw-.3)*.9})`;g.fillRect(a*900,(b*600+t*(2+c*5))%600,2,2)}}
    L.live(g,t);
    g.drawImage(L.near,-14+sx*14,-10+sy*9,928,620);
    if(dim){g.fillStyle=`rgba(4,5,18,${dim})`;g.fillRect(-20,-20,940,640)}
    g.restore();g.imageSmoothingEnabled=smooth}}}
const thumbs={};
function thumb(id){if(thumbs[id])return thumbs[id];const c=document.createElement('canvas');c.width=300;c.height=200;create(id).draw(c.getContext('2d'),3,300,200,0);return thumbs[id]=c.toDataURL('image/jpeg',.82)}
const forUnit=u=>DEF[((u-1)%DEF.length+DEF.length)%DEF.length].id;
const random=not=>{const l=DEF.filter(m=>m.id!==not);return l[Math.random()*l.length|0].id};
return{LIST,create,thumb,forUnit,random}})();
