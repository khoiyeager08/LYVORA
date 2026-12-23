// ===== NÓ SUÝT THOÁT RA: hạ đủ 5 boss ở Siêu khó nhưng chưa đủ Unit để gặp boss cuối =====
// 0 Im bặt → 1 Khe nứt → 2 Con mắt → 3 Hai bàn tay giật 3 nhịp → 4 Vòng ấn ép khe đóng lại → 5 Dư âm
// Chỉ là cảnh diễn, luôn giống nhau. Không lộ tên hay khuôn mặt của boss cuối.
const OMEN=(()=>{
const{TAU,cl,lerp,eo,ei,seg,io,rn,mk,add,glow,ring,poly,GOLD,LET}=VART,VI='"Be Vietnam Pro",sans-serif';
const bell=(s,a,b)=>Math.sin(seg(s,a,b)*Math.PI),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T={line:2,open:2.9,eye:4.3,left:5.1,right:5.9,you:6.8,grip:[8.3,8.75],pull:[9.9,10.9,11.9],ring:12.9,hold:14.1,shut:15.3,text:16.1,blink:18.1,end:20};
const X=450,Y=262,RY=214;let c=null;
const kick=n=>{shake=Math.max(shake,calm?Math.min(3,n):n)},flash=n=>{G.white=Math.max(G.white,calm?n*.3:n)};
function events(){const E=[],on=(t,f)=>E.push([t,f]),s=(t,n,a)=>on(t,()=>SFX.play(n,a));
  [.6,1.4].forEach(t=>s(t,'heartbeat'));
  on(T.line,()=>{SFX.play('v_crack0');kick(4)});on(T.line+.5,()=>{SFX.play('v_crack1');kick(5)});
  on(T.open,()=>{SFX.play('v_open');SFX.play('v_crack2');kick(12);c.fx.push({k:'ring',t:0,d:1.2})});
  on(T.eye,()=>SFX.play('v_eye'));s(T.left,'ultra_tick');s(T.right,'ultra_tick');on(T.you,()=>{SFX.play('v_growl');kick(9);c.hit=1});s(T.you+.75,'heartbeat');
  T.grip.forEach(t=>on(t,()=>{SFX.play('v_slam');kick(13);c.hit=.7}));s(T.grip[0]-.35,'v_reach');
  T.pull.forEach((t,i)=>on(t,()=>{SFX.play('v_pull'+i);kick(12+i*5);c.hit=1;spark(12+i*7,'255,190,110');c.fx.push({k:'ring',r:1,t:0,d:.9})}));
  on(T.ring,()=>{SFX.play('e_gather');SFX.play('e_bell')});for(let i=0;i<4;i++)s(T.ring+.35+i*.3,'e_chain',i);
  on(T.hold,()=>{SFX.play('v_growl');SFX.play('e_tight');kick(14);c.hit=1});
  on(T.shut,()=>{SFX.play('e_shut');SFX.play('v_crush');kick(32);flash(1.3);spark(44,GOLD);c.fx.push({k:'ring',g:1,t:0,d:1.5})});
  s(T.shut+.98,'ultra_deny');s(T.blink,'heartbeat');
  return E.sort((a,b)=>a[0]-b[0])}
const spark=(n,col)=>{for(let i=0;i<n;i++)c.fx.push({k:'sp',x:X+(Math.random()-.5)*50,y:Y+(Math.random()-.5)*300,a:Math.random()*TAU,s:80+Math.random()*380,ch:LET[Math.random()*26|0],c:col,z:11+Math.random()*16,t:0,d:.6+Math.random()*.9})};
// ---------- vào cảnh, bỏ qua ----------
function start(){const lv=ULTRA.levelOf(G.mode),u=LEVELS.unitsOf(lv),left=u.filter(m=>m!==G.mode&&!ULTRA.won(m)).length;
  const w=G.pool.map(v=>v.en).filter(Boolean).slice(0,24),st=SV.meta.stats;
  c={t:0,e:0,fx:[],hit:0,left:Math.max(1,left),lv:LEVELS.name(lv),seen:(st.omen||0)>0,txt:(w.join(' · ')||LET).toUpperCase()+' · '};c.ev=events();
  G.state='omen';inp.value='';inp.placeholder='...';SH.vx=W/2;if(!TEST){st.omen=(st.omen||0)+1;save()}}
function skip(){if(!c||!c.seen||c.t<.6)return false;c.t=T.end;return true}
// thoát giữa cảnh: vẫn tính là đã thắng
function leave(){if(!c||!G||G.state!=='omen')return false;c=null;finish(true);return true}
function update(dt){if(!c)return;c.t+=dt;const t=c.t;for(const f of c.fx)f.t+=dt;c.fx=c.fx.filter(f=>f.t<f.d);c.hit=Math.max(0,c.hit-dt*2.4);
  if(t>=T.end){draw();c=null;finish(true);return}
  while(c.e<c.ev.length&&c.ev[c.e][0]<=t)c.ev[c.e++][1]();
  T.pull.forEach(p=>{if(t>p-.4&&t<p)kick(3)});if(t>T.ring+.3&&t<T.shut)kick(3+4*seg(t,T.ring,T.shut))}
const song=()=>c&&c.t>T.open&&c.t<T.shut-.2?'omen':null;

// ---------- hình ----------
// độ rộng khe: hé ra, giật ba nhịp (mỗi nhịp hơi co lại), bị ép về, gồng lên một lần rồi sập
function width(t){if(t<T.line)return 0;let w=2.5*seg(t,T.line,T.line+.3)+30*eo(seg(t,T.open,T.open+.7))+16*io(seg(t,T.eye,T.eye+.6));
  T.pull.forEach((p,i)=>{const s=t-p;w-=9*io(seg(t,p-.4,p));if(s>0)w+=9+[30,38,58][i]*eo(s/.16)*(1+.22*Math.exp(-s*5)*Math.cos(s*13))*lerp(1,.8,seg(s,.25,.8))});
  if(t>T.ring){const top=w,a=io(seg(t,T.ring+.3,T.hold));w=lerp(top,34,a)+44*eo(seg(t,T.hold,T.hold+.25))*(1-ei(seg(t,T.hold+.25,T.shut)))-22*ei(seg(t,T.hold+.4,T.shut-.1))}
  return Math.max(0,w)*(1-ei(seg(t,T.shut-.16,T.shut)))}
// con mắt nằm sau khe: khe hẹp nên chỉ thấy một phần, khe rộng ra thì thấy cả con mắt
function eye(g,t,rx){const o=eo(seg(t,T.eye,T.eye+.8))*(1-.96*bell(t,T.eye+1.15,T.eye+1.35))*(1-.95*bell(t,T.you-.25,T.you-.05))*(1-seg(t,T.shut-.35,T.shut-.1));if(o<=.01)return;
  const you=eo(seg(t,T.you,T.you+.15)),mad=Math.max(0,...T.pull.map(p=>bell(t,p-.1,p+.8)),bell(t,T.hold-.1,T.shut)),j=(1.2+4*mad)*(t>T.you?1:0);
  const lx=(-26*io(seg(t,T.left,T.left+.18))+54*io(seg(t,T.right,T.right+.18)))*(1-you)+(Math.random()-.5)*j,ly=20*you+(Math.random()-.5)*j,R=132,h=R*.66*o*(1+.16*mad),x=X+lx*.25,y=Y-12;
  const lid=()=>{g.beginPath();g.moveTo(x-R*1.12,y+6);g.quadraticCurveTo(x,y-h*1.75,x+R*1.12,y+6);g.quadraticCurveTo(x,y+h*1.55,x-R*1.12,y+6);g.closePath()};
  g.save();lid();g.fillStyle='#140205';g.fill();g.clip();const s=R*.86/600;g.save();g.translate(x+lx,y+ly);g.rotate(t*.1);g.scale(s,s);g.drawImage(VART.iris(),-600,-600);g.restore();
  g.fillStyle='#000';g.beginPath();g.ellipse(x+lx,y+ly,lerp(19,7,you)+3*Math.sin(t*9)*you*.4,R*.5,0,0,TAU);g.fill();add(g,()=>{glow(g,x+lx-22,y+ly-30,20,'255,250,235',.8);glow(g,x+lx,y+ly,R*.75,'255,120,50',.35+.35*mad)});
  const q=g.createLinearGradient(0,y-h*1.1,0,y+h*.2);q.addColorStop(0,'rgba(0,0,0,.9)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-R*1.2,y-R*1.5,R*2.4,R*3);
  g.strokeStyle='rgba(255,90,50,.45)';g.lineWidth=1.6;for(let i=0;i<14;i++){const d=i%2?1:-1,yy=y+(rn(i)-.5)*70;g.beginPath();g.moveTo(x+d*R*1.1,y+6);g.quadraticCurveTo(x+d*R*(.8+rn(i+3)*.15),yy,x+d*R*(.45+rn(i+1)*.2)+lx*.4,yy+(rn(i+2)-.5)*30);g.stroke()}g.restore();
  lid();g.strokeStyle='#3a0a0e';g.lineWidth=9;g.stroke();g.strokeStyle='rgba(255,170,96,.9)';g.lineWidth=2.4;g.stroke()}
// vòng ấn: hai vành chữ quay ngược nhau, tám dấu ấn, siết lại dần quanh khe
const RUNE=[0,1,2,3,4,5,6,7].map(i=>i*TAU/8+TAU/16);
function seal(g,t){const k=eo(seg(t,T.ring,T.ring+.9)),a=k*(1-seg(t,T.shut+.35,T.shut+1.3));if(a<=0)return;const sq=io(seg(t,T.ring+.3,T.shut)),R=lerp(330,226,sq)*(1+.3*eo(seg(t,T.shut,T.shut+1.2)))+5*c.hit;
  add(g,()=>{for(const[r,w,q]of[[1,3,.9],[.9,1.4,.6],[1.12,1.4,.5]]){g.strokeStyle=`rgba(${GOLD},${q*a})`;g.lineWidth=w;g.beginPath();g.arc(X,Y,R*r,-Math.PI/2,-Math.PI/2+TAU*k);g.stroke()}
    g.textAlign='center';g.textBaseline='middle';for(let r=0;r<2;r++){const n=r?74:62,Q=R*(r?1.06:.95),sp=(r?-1:1)*(.18+sq*.5);g.font=`700 ${r?17:15}px "Chakra Petch",sans-serif`;for(let i=0;i<n*k;i++){const b=i/n*TAU+t*sp;g.save();g.translate(X+Math.cos(b)*Q,Y+Math.sin(b)*Q);g.rotate(b+Math.PI/2);g.fillStyle=`rgba(255,228,170,${a*(.6+.4*Math.sin(t*4+i))})`;g.fillText(c.txt[i%c.txt.length],0,0);g.restore()}}
    RUNE.forEach((b,i)=>{const u=eo(seg(t,T.ring+.25+i*.07,T.ring+.6+i*.07));if(u<=0)return;const x=X+Math.cos(b+t*.12)*R*1.24,y=Y+Math.sin(b+t*.12)*R*.98,z=(1+1.4*(1-u))*24;glow(g,x,y,z*2.4,GOLD,.5*a*u);ring(g,x,y,z,'255,240,205',2.6,a*u);g.save();g.translate(x,y);g.rotate(i*.8+t*.6);g.strokeStyle=`rgba(255,236,190,${a*u})`;g.lineWidth=2.4;g.beginPath();for(let j=0;j<3+i%3;j++){const q=j*TAU/(3+i%3);g.lineTo(Math.cos(q)*z*.72,Math.sin(q)*z*.72)}g.closePath();g.stroke();g.restore();
      // tia từ mỗi dấu ấn ép vào mép khe
      const p=seg(t,T.ring+.7+i*.05,T.ring+1.1+i*.05)*(1-seg(t,T.shut,T.shut+.2));if(p>0){const d=x<X?-1:1,ex=X+d*(width(t)+8),ey=Y+Math.sin(b+t*.12)*150;for(const[w,q]of[[12,.18],[3,.85]]){g.strokeStyle=`rgba(${w>5?GOLD:'255,250,230'},${q*a*(.8+.2*Math.sin(t*40+i))})`;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(lerp(x,ex,p),lerp(y,ey,p));g.stroke()}glow(g,lerp(x,ex,p),lerp(y,ey,p),30,'255,240,205',.8*a)}})})}
// hai bàn tay so le: một trên, một dưới, bấu lấy hai mép
function hands(g,t,rx){[-1,1].forEach((d,i)=>{const at=T.grip[i],u=ei(seg(t,at-.3,at));if(u<=0||t>T.shut+.02)return;const y=Y+(i?74:-66),pl=Math.max(0,...T.pull.map(p=>bell(t,p-.42,p+.1))),st=Math.max(pl,seg(t,T.ring+.4,T.shut)),slip=ei(seg(t,T.shut-.3,T.shut)),j=(1+3.6*st)*(calm?.3:1),k=Math.sqrt(Math.max(0,1-((y-Y)/RY)**2)),e=rx*k;
    VART.hand(g,X+d*(e*.97-3)-d*30*(1-u)+(Math.random()-.5)*j,y+(Math.random()-.5)*j+slip*20,lerp(.5,1.28,u)*(1+.07*c.hit)*(1-.5*slip),d*Math.PI/2+d*.07*Math.sin(t*3+i),lerp(.35,.95,u)-.22*pl,t+i*2,{flip:d<0,arm:0,pose:'rim',hot:.3+.5*Math.max(c.hit,st),flash:c.hit*.25,a:Math.min(1,u*2)*(1-slip)});
    // vệt móng cào khi bị ép lùi
    const s=seg(t,T.ring+.6,T.shut),fa=s*(1-seg(t,T.shut+1.2,T.text+2));if(fa>0)add(g,()=>{for(let q=0;q<4;q++){const yy=y-36+q*24,x0=X+d*(22+width(Math.min(t,T.shut-.17))),x1=X+d*(60+128*eo(s)-q%2*14);g.strokeStyle=`rgba(255,150,80,${.75*fa})`;g.lineWidth=3-q*.3;g.beginPath();g.moveTo(x1,yy);g.quadraticCurveTo((x0+x1)/2,yy+7,x0,yy+3);g.stroke()}})})}
const STAR=Array.from({length:110},(_,i)=>[rn(i+1)*W,rn(i+200)*(WALL-10),.15+rn(i+60)*1.7,1+rn(i+90)*1.8]);
function draw_(g){if(!G||G.state!=='omen'||!c)return;const t=c.t,rx=width(t),dk=io(seg(t,0,1.7)),out=seg(t,T.end-.7,T.end);g.save();g.imageSmoothingEnabled=true;
  // chiến trường tối dần, sao tắt từng ngôi
  g.fillStyle=`rgba(3,1,7,${.88*dk})`;g.fillRect(-60,-60,W+120,H+120);add(g,()=>STAR.forEach(([x,y,at,z],i)=>{const a=dk*(1-seg(t,at,at+.18)),p=bell(t,at-.05,at+.28);if(a>0||p>0){g.fillStyle=`rgba(235,235,255,${a*.8})`;g.fillRect(x,y,z,z);if(p>0)glow(g,x,y,9*p,'255,255,255',p)}}));
  const z=1+.05*io(seg(t,T.eye,T.you))+.05*eo(seg(t,T.you,T.you+.2))-.1*io(seg(t,T.grip[0]-.3,T.grip[0]+.3))+.025*c.hit+.03*seg(t,T.ring,T.shut)*(t<T.shut?1:0);g.translate(X,Y);g.scale(z,z);g.rotate(calm?0:.012*Math.sin(t*15)*c.hit);g.translate(-X,-Y);
  if(t>=T.line&&t<T.shut+.05){const o=seg(t,T.open,T.open+.7),l=eo(seg(t,T.line,T.line+.55));VCON.cracks(g,.1*l+.22*o+T.pull.reduce((a,p)=>a+.17*eo(seg(t,p,p+.15)),0),.75*(1-.5*seg(t,T.ring+.5,T.shut)),X,Y);
    add(g,()=>{glow(g,X,Y,150+rx*2.6,'255,96,46',.3*o+.25*c.hit);for(let i=0;i<40;i++){const u=(t*(.16+rn(i)*.2)+rn(i+4))%1,a=rn(i+1)*TAU;g.fillStyle=`rgba(255,206,140,${.8*Math.sin(u*Math.PI)*o})`;g.fillRect(X+Math.cos(a)*(rx+u*300),Y+Math.sin(a)*(120+u*170),2.2,2.2)}});
    seal(g,t);const ry=RY*l*(1-.12*seg(t,T.ring+.4,T.shut)),P=VART.rift(g,X,Y,Math.max(1.4,rx),ry,t,5,'#050106');
    g.save();g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();add(g,()=>glow(g,X,Y,210,'150,26,20',.55*o));for(let i=0;i<26;i++){g.fillStyle=`rgba(255,225,190,${.25+.5*rn(i)})`;g.fillRect(X+(rn(i+2)-.5)*260,Y+(rn(i+7)-.5)*400,1.8,1.8)}eye(g,t,rx);
    // mép khe đổ bóng vào trong cho có chiều sâu
    g.lineJoin='round';for(const[w,a]of[[34,.28],[16,.4]]){g.strokeStyle=`rgba(0,0,0,${a})`;g.lineWidth=w;g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke()}g.restore();
    // mảnh không gian vỡ trôi quanh mép
    for(let i=0;i<20;i++){const a=rn(i)*TAU,b=T.open+rn(i+6)*.6,u=eo(seg(t,b,b+1)),r=rx+26+rn(i+1)*92*u+14*c.hit,q=(5+rn(i+2)*13)*u;if(q<=0)continue;const suck=ei(seg(t,T.hold,T.shut));g.save();g.translate(X+Math.cos(a)*r*(1-suck*.7),Y+Math.sin(a)*(150+r*.6)*(1-suck*.4)+Math.sin(t*1.3+i)*5);g.rotate(a+t*(rn(i+3)-.5)*1.4);poly(g,[[-q,-q*.5],[q*.6,-q*.8],[q,q*.5],[-q*.4,q*.8]],i%3?'#150b18':'#2c1d30','rgba(255,214,150,.85)',1.5);g.restore()}
    hands(g,t,rx)}
  else if(t>=T.shut){hands(g,t,0);seal(g,t);
    // sẹo còn lại, một lần hé mắt rồi nhắm
    const a=1-.75*seg(t,T.shut+.4,T.text+2.4),b=bell(t,T.blink,T.blink+.75);add(g,()=>{for(const[w,q]of[[24,.16],[7,.5],[2,1]]){g.strokeStyle=`rgba(255,${w>9?150:236},${w>9?70:200},${q*a*(.85+.15*Math.sin(t*5))})`;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let i=0;i<=16;i++){const y=Y+lerp(-170,170,i/16),x=X+(rn(i+11)-.5)*18*Math.sin(i/16*Math.PI);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}glow(g,X,Y,170,'255,140,60',.3*a);if(b>0){glow(g,X,Y-10,70*b,'255,90,40',.8*b);g.fillStyle=`rgba(255,226,170,${b})`;g.beginPath();g.ellipse(X,Y-10,4+9*b,17*b,0,0,TAU);g.fill()}});if(b>0){g.fillStyle='#120103';g.beginPath();g.ellipse(X,Y-10,2.6,14*b,0,0,TAU);g.fill()}}
  // mảnh móng gãy rơi xuống
  if(t>T.shut&&t<T.end){const s=t-T.shut,fl=1,y0=Y+60,yE=WALL-8;let y=y0+520*s*s*.5-60*s,r=s*7;if(y>yE){const q=s-fl;y=yE-Math.abs(Math.sin(cl(q*2.2)*Math.PI))*26*(1-cl(q*1.2));r=7+eo(cl(q*2))*1.4}g.save();g.translate(X+34+Math.min(s,1.5)*46,y);g.rotate(r);g.globalAlpha=1-out;const q=g.createLinearGradient(-20,0,24,0);q.addColorStop(0,'#5b4c46');q.addColorStop(.35,'#efe4cf');q.addColorStop(1,'#fffdf4');g.beginPath();g.moveTo(-20,-9);g.quadraticCurveTo(6,-11,30,3);g.quadraticCurveTo(4,7,-20,8);g.lineTo(-14,1);g.closePath();g.fillStyle=q;g.fill();g.strokeStyle='#120a0c';g.lineWidth=2;g.stroke();g.restore()}
  for(const f of c.fx){const u=f.t/f.d;add(g,()=>{if(f.k==='sp'){const d=f.s*eo(u);g.font=`700 ${f.z}px "Chakra Petch",sans-serif`;g.textAlign='center';g.fillStyle=`rgba(${f.c},${1-u})`;g.fillText(f.ch,f.x+Math.cos(f.a)*d,f.y+Math.sin(f.a)*d+u*u*70)}else for(let i=0;i<4;i++){const q=cl(u*1.3-i*.09);if(q>0)ring(g,X,Y,40+eo(q)*(f.g?760:430),i%2?'255,255,255':f.g?GOLD:'255,120,60',(f.g?16:8)*(1-q),(f.g?.95:.6)*(1-q),1)}})}
  g.restore();g.save();
  // phi thuyền vẫn sáng trong bóng tối
  add(g,()=>glow(g,SH.x,SH.y,95,t>T.you?'255,150,110':'190,205,255',.24*dk));drawShip();
  const L=34*io(seg(t,.1,1.1))*(1-out);g.fillStyle='#000';g.fillRect(-60,-60,W+120,60+L);g.fillRect(-60,H-L,W+120,60+L);
  const cap=(s,y,px,a,col,w=600,gl=0)=>{if(a<=0)return;g.save();g.globalAlpha=cl(a);g.textAlign='center';g.textBaseline='middle';g.font=`${w} ${px}px ${VI}`;g.shadowColor=gl?'#ff8a2a':'#000';g.shadowBlur=gl||8;g.fillStyle=col;g.fillText(s,X,y);g.restore()};
  cap('Có thứ gì đó đang nhìn bạn...',H-16,18,seg(t,T.you+.1,T.you+.5)*(1-seg(t,T.grip[0]-.3,T.grip[0])),'#ffd9b0');
  const a=seg(t,T.text,T.text+.5)*(1-out);if(a>0){g.fillStyle=`rgba(3,1,7,${.55*a})`;g.fillRect(-60,322,W+120,92);cap('Phong ấn vẫn còn giữ được nó...',348,26,a,'#ffe9c0',700,16);cap('Hoàn thành thêm '+c.left+' Unit của '+c.lv+' để đối mặt với nó',386,17,seg(t,T.text+.5,T.text+1)*(1-out),'#f0dcc0')}
  if(c.seen&&t>.7&&t<T.end-.8){g.textAlign='right';g.textBaseline='alphabetic';g.font='600 13px '+VI;g.fillStyle='rgba(240,230,255,.62)';g.fillText('Enter hoặc chạm để bỏ qua',W-16,22)}
  if(G.white>0){g.fillStyle=`rgba(255,240,215,${Math.min(.9,G.white*.8)})`;g.fillRect(-60,-60,W+120,H+120)}g.restore()}
cv.addEventListener('pointerdown',()=>{if(playing&&G&&G.state==='omen')skip()});
return{start,update,draw:draw_,skip,leave,song,peek:()=>c,T}})();
