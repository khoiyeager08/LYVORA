// ===== MÀN XUẤT HIỆN CỦA VORATH VÀ MÀN HẠ GỤC =====
// Một đồng hồ duy nhất (c.t) điều khiển cả hình, tiếng, rung và nhạc. Bảng EV bên dưới là nơi duy nhất phát tiếng.
//   0 Hội tụ → 1 Không gian bất thường → 2 Dị tượng → 3 Tín hiệu (con mắt, bàn tay bắt 5 boss) → 4 Phá cổng → 5 Danh tính → 6 Vào trận
const VCON=(()=>{
const{TAU,cl,lerp,eo,ei,seg,io,rn,mk,add,glow,ring,poly,GOLD,LET}=VART,VI='"Be Vietnam Pro",sans-serif',bell=(s,a,b)=>Math.sin(seg(s,a,b)*Math.PI);
const DUR=[2.7,2.1,1.9,1.7,2.1];                         // thời lượng từng lần bắt
const T={land:1.9,charge:3.6,warn:6.2,open:9.4,eye:13.2,grab:15.9};T.g=DUR.map((d,i)=>T.grab+DUR.slice(0,i).reduce((a,b)=>a+b,0));T.quiet=T.g[4]+DUR[4];
T.grip=T.quiet+1.7;T.pull=[T.grip+1.05,T.grip+1.95,T.grip+2.7];T.tear=T.pull[2]+.62;T.step=[1.5,2.65,3.75].map(x=>T.tear+x);T.reveal=T.tear+4.75;T.name=T.reveal+1.75;T.sub=T.name+1.05;T.line=T.name+1.75;T.out=T.name+4.1;T.bar=T.out+.35;T.drop=T.bar+1.5;T.end=T.drop+.85;
const CX=450,CY=318,POS=[[142,318],[244,146],[450,100],[656,146],[758,318]];
let c=null;
const flags=i=>[{b:BOSS_TRICLI,tri:{}},{b:BOSS_FROST,fr:{}},{b:BOSS_NULL,nl:{}},{b:BOSS_ABYSS,an:{}},{b:BOSS_PUPPET,pu:{}}][i];
const fake=(i,ph)=>Object.assign({x:450,y:150,flash:0,dead:0,age:tick,phase:ph,fr:null,nl:null,an:null,pu:null,tri:null},flags(i));
const idx=b=>[BOSS_TRICLI,BOSS_FROST,BOSS_NULL,BOSS_ABYSS,BOSS_PUPPET].indexOf(b),COLB=['140,255,100','160,228,255','224,92,255','63,240,208','255,90,112'];
const kick=n=>{shake=Math.max(shake,n)};
// ---------- bảng sự kiện: [giây, việc làm] ----------
function events(){const E=[],on=(t,f)=>E.push([t,f]);
  for(let i=0;i<5;i++)on(T.land+i*.3,()=>{const o=c.bs[i];kick(9);c.fx.push({k:'bang',x:o.x,y:o.y,i:o.i,t:0,d:.9});SFX.play(['intro_tricli','intro_frost','intro_null','intro_abyss','intro_puppet'][o.i])});
  on(T.charge,()=>SFX.play('v_charge'));
  on(T.warn,()=>{SFX.duck(0,2.6);SFX.play('v_slow')});
  [.9,1.7,2.4].forEach((d,i)=>on(T.warn+d,()=>{SFX.play('v_crack'+i);kick(2+i)}));
  on(T.open,()=>{SFX.duck(1,.1);SFX.play('v_open');kick(6)});
  [1.1,2.1,3].forEach(d=>on(T.open+d,()=>{SFX.play('v_pulse');kick(5);c.pulse=1}));
  on(T.eye+.15,()=>SFX.play('v_eye'));on(T.eye+1.75,()=>{SFX.play('v_growl');kick(5)});
  for(let i=0;i<5;i++){const g=T.g[i],D=DUR[i],o=c.bs[i];on(g+.02,()=>SFX.play('v_reach'));on(g+D*.3,()=>SFX.play('v_res'+o.i));on(g+D*.47,()=>{SFX.play('v_crush');kick(13);c.hit=1;c.pulse=1});on(g+D*.72,()=>SFX.play('v_yank'));on(g+D*.97,()=>{SFX.play('v_gulp',i);kick(8);c.pulse=1;o.gone=1;c.fx.push({k:'gulp',i:o.i,t:0,d:1})})}
  [.35,1.05].forEach(d=>on(T.quiet+d,()=>SFX.play('heartbeat')));
  on(T.grip,()=>{SFX.play('v_grip');kick(10)});on(T.grip+.42,()=>kick(10));
  T.pull.forEach((t,i)=>on(t,()=>{SFX.play('v_pull'+i);kick(9+i*4);c.hit=1}));
  on(T.tear,()=>{SFX.play('v_tear');G.white=.55;kick(24);torn();VART.shards(c.bg)});
  T.step.forEach((t,i)=>on(t,()=>{SFX.play('v_step',i);kick(12+i*3);c.fx.push({k:'step',i,t:0,d:.9})}));
  on(T.reveal-.7,()=>SFX.play('v_inhale'));
  on(T.reveal,()=>{SFX.play('v_roar');kick(26);G.white=.6;c.fx.push({k:'wave',t:0,d:1.8})});
  for(let i=0;i<5;i++)on(T.reveal+.62+i*.17,()=>{SFX.play('v_orb',i);c.orb[i]=1});
  for(let i=0;i<6;i++)on(T.name+i*.13,()=>{SFX.play('v_letter',i);kick(5)});
  on(T.sub-.12,()=>{SFX.play('v_name');kick(14);c.gl=1});on(T.line,()=>{SFX.play('v_whisper');c.gl=.45});
  on(T.out,()=>SFX.play('v_riser'));for(let i=0;i<5;i++)on(T.bar+.25+i*.22,()=>SFX.play('v_seg',i));
  on(T.drop,()=>{SFX.play('v_drop');kick(12);c.fx.push({k:'wave',sm:1,t:0,d:.85})});
  return E.sort((a,b)=>a[0]-b[0])}
function torn(){const s=document.querySelector('#gameScr .stage');s.classList.remove('torn');void s.offsetWidth;s.classList.add('torn');setTimeout(()=>s.classList.remove('torn'),2000)}
function start(){const[bgc,bg]=mk(W,H);try{BG.draw(bg,tick)}catch(e){}const list=G.gaunt&&G.gaunt.list.length?G.gaunt.list:BOSSES.slice().sort(()=>Math.random()-.5);
  c={t:0,wt:tick,bg:bgc,seen:!TEST&&(SV.meta.stats.metV||0)>0||!!TEST,only:!!(TEST&&TEST.run==='preview'),bs:list.map((x,i)=>({i:idx(x),x:POS[i][0],y:POS[i][1],cv:null,gone:0})),fx:[],orb:[0,0,0,0,0],hit:0,pulse:0,gl:0,e:0};c.ev=events();
  G.boss=null;G.state='conv';M=[];B=[];BO=[];ZQ=[];SH.vx=W/2;SH.y=WALL-36;inp.value='';inp.placeholder='...';hud();
  if(!TEST){ECO.bump('metV');ECO.check();save()}}
// bỏ qua: lần đầu gặp thì phải xem hết. Nhấn 1 lần tới đoạn phá cổng, nhấn lần nữa thì vào trận
function skip(){if(!c||!c.seen||c.t<.6)return false;const to=c.t<T.pull[2]-.1?T.pull[2]-.1:c.t<T.out?T.out:0;if(!to)return false;c.t=to;while(c.e<c.ev.length&&c.ev[c.e][0]<to)c.e++;c.bs.forEach(o=>o.gone=1);c.orb.fill(1);c.fx=[];c.hit=c.pulse=c.gl=0;G.white=0;SFX.duck(1,.1);if(to===T.out){VART.shards(c.bg);SFX.play('v_riser')}return true}
const submit=()=>{inp.value='';skip()};                    // trong lúc diễn ra cảnh: không ai tấn công được
function update(dt){const p=c.t;c.t+=dt;const t=c.t;
  // thời gian trên chiến trường chậm dần rồi đứng yên
  c.wt+=dt*(1-io(seg(t,T.warn,T.warn+2.6))*.985);
  for(const f of c.fx)f.t+=dt;c.fx=c.fx.filter(f=>f.t<f.d);c.hit=Math.max(0,c.hit-dt*3.2);c.pulse=Math.max(0,c.pulse-dt*1.8);c.gl=Math.max(0,c.gl-dt*1.25);
  while(c&&c.e<c.ev.length&&c.ev[c.e][0]<=t)c.ev[c.e++][1]();
  if(t>T.charge&&t<T.warn)kick(1+3*seg(t,T.charge,T.warn));
  for(let i=0;i<3;i++)if(t>T.pull[i]-.4&&t<T.pull[i])kick(2+i);
  if(t>T.reveal-.7&&t<T.reveal)kick(3);
  if(t>=T.end){const only=c.only;c=null;SFX.duck(1,.1);if(only)done();else VOR.begin(1,true)}}
// xem thử: hết cảnh thì hỏi xem lại hay thoát
function done(){VOR.begin(1,true);draw();playing=false;ov.innerHTML='<div class="vpv"><h3>Hết màn xuất hiện</h3><button type="button" data-v="again">Xem lại</button><button type="button" data-v="exit">Thoát</button></div>';ov.classList.remove('hide');
  ov.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ov.classList.add('hide');ov.innerHTML='';const v=b.dataset.v;if(v==='exit')menu();else xemVorath()})}
const song=()=>{if(!c)return null;const t=c.t;return t<T.land?null:t<T.open-.5?'boss3':t<T.quiet-.6||t>T.sub&&t<T.out-.3?'omen':t<T.drop-.02?null:'vorath'};

// ================= VẼ =================
const bossImg=(o,n,ph)=>{if(!o.cv||n){if(!o.cv)o.cv=mk(640,520);const g=o.cv[1];g.clearRect(0,0,640,520);g.drawImage(BOSSFX.paint(fake(o.i,ph)),0,0)}return o.cv[0]};
const holeR=t=>{const n=cl((t-T.grab)/(T.quiet-T.grab));let r=lerp(0,84,eo(seg(t,T.open+.15,T.eye)))+n*26+9*c.pulse;if(t>T.quiet)r=lerp(110,15,io(seg(t,T.quiet,T.quiet+.8)));return r};
// nền chiến trường lùi xa, dựng một lần cho mỗi mức thu nhỏ
function ground(g,t){const k=io(seg(t,.2,2.6)),bz=lerp(1,.62,k);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){g.save();g.translate(450+i*W*bz,300+j*H*bz);g.scale(i?-bz:bz,j?-bz:bz);g.drawImage(c.bg,-450,-300);g.restore()}
  g.fillStyle=`rgba(3,2,14,${.42*k})`;g.fillRect(-40,-40,W+80,H+80);add(g,()=>{const a=.5*k;g.lineWidth=1;for(let i=0;i<13;i++){const u=i/12,y=440+u*u*170;g.strokeStyle=`rgba(150,130,255,${a*u*.6})`;g.beginPath();g.moveTo(-40,y);g.lineTo(W+40,y);g.stroke()}for(let i=-14;i<=14;i++){g.strokeStyle=`rgba(150,130,255,${a*.2})`;g.beginPath();g.moveTo(450+i*26,440);g.lineTo(450+i*96,615);g.stroke()}})}
const still=()=>{if(!c.wc){const[k,g]=mk(W,H);ground(g,9);g.globalCompositeOperation='saturation';g.globalAlpha=.8;g.fillStyle='#808080';g.fillRect(0,0,W,H);c.wc=k}return c.wc};
// thấu kính hấp dẫn: nền quanh hố đen bị kéo giãn và xoắn lại theo từng vành
// dựng ở nửa độ phân giải, hai khung hình một lần cho nhẹ máy
let LZ;function lens(g,R,k,dark){const n=13,w=13+R*.05,Q=310;if(!LZ)LZ=mk(Q,Q);if(!c.ln||c.ln++%2){c.ln=c.ln||1;const q=LZ[1],S=still();q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,Q,Q);for(let i=n-1;i>=0;i--){const u=1-i/n,z=1+.62*u*u*k;q.setTransform(.5,0,0,.5,Q/2,Q/2);q.save();q.beginPath();q.arc(0,0,R+i*w+w+.8,0,TAU);if(i){q.arc(0,0,Math.max(0,R+i*w-1.5),0,TAU,true)}q.clip();q.rotate(u*u*1.5*k+Math.sin(c.t*1.1)*.05*u);q.scale(z,z);q.drawImage(S,-CX,-CY);q.restore()}}
  g.drawImage(LZ[0],CX-Q,CY-Q,Q*2,Q*2);
  const q=g.createRadialGradient(CX,CY,R,CX,CY,R+n*w);q.addColorStop(0,`rgba(0,0,0,${.75*k})`);q.addColorStop(.5,`rgba(0,0,0,${.3*k+dark*.3})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(CX,CY,R+n*w,0,TAU);g.fill()}
// vết nứt không gian toả ra từ một điểm
const CR=Array.from({length:17},(_,i)=>{let a=i*TAU/17+rn(i)*.4,x=0,y=0;const P=[[0,0]],K=[];for(let j=0;j<13;j++){a+=(rn(i*13+j)-.5)*.95;const L=26+rn(i*7+j)*24;x+=Math.cos(a)*L;y+=Math.sin(a)*L*.86;P.push([x,y]);if(j%3===1){const b=a+(rn(i+j*3)>.5?.9:-.9);K.push([j+1,x+Math.cos(b)*34,y+Math.sin(b)*30])}}return{P,K}});
function cracks(g,k,a=1,x=CX,y=CY){if(k<=0||a<=0)return;g.save();g.translate(x,y);g.lineJoin='round';for(const[w,col]of[[7,`rgba(255,176,90,${.28*a})`],[1.8,`rgba(255,246,224,${.9*a})`]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();CR.forEach(({P,K},i)=>{const n=cl(k*(1.15+.3*rn(i))-rn(i+4)*.15)*(P.length-1),m=Math.floor(n);if(n<=.05)return;g.moveTo(0,0);for(let j=1;j<=m;j++)g.lineTo(P[j][0],P[j][1]);if(m<P.length-1){const f=n-m;g.lineTo(lerp(P[m][0],P[m+1][0],f),lerp(P[m][1],P[m+1][1],f))}K.forEach(([j,X,Y])=>{if(j<=m){g.moveTo(P[j][0],P[j][1]);g.lineTo(X,Y)}})});g.stroke()}g.restore()}
// chữ cái rời khỏi mặt đất, trôi về phía dị tượng (báo trước phase 4)
function motes(g,t,a,suck){if(a<=0)return;g.textAlign='center';for(let i=0;i<46;i++){const u=(t*(.05+rn(i)*.05)*(1+suck*2.4)+rn(i+2))%1,x0=rn(i+1)*W,y0=420+rn(i+5)*200,q=suck?ei(u):0,ang=u*suck*2.4,x=lerp(x0+Math.sin(t+i)*14,CX,q),y=lerp(y0-u*150,CY,q),dx=x-CX,dy=y-CY,X=CX+dx*Math.cos(ang*q)-dy*Math.sin(ang*q),Y=CY+dx*Math.sin(ang*q)+dy*Math.cos(ang*q);g.fillStyle=`rgba(255,220,160,${a*Math.sin(u*Math.PI)*.85})`;g.font=`700 ${(11+rn(i+3)*17)*(1-q*.6)}px "Chakra Petch",serif`;g.fillText(LET[i%26],X,Y)}}
function attacks(g,wt,u,dis){if(u<=0||dis>=1)return;const sx=450,sy=478,A=1-dis,bd=dis*.9;   // dis: đòn đánh rã ra, cong về phía dị tượng
  const L=(x,y,X,Y)=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(lerp((x+X)/2,CX,bd),lerp((y+Y)/2,CY,bd),lerp(X,CX,bd),lerp(Y,CY,bd));g.stroke()};
  c.bs.forEach(o=>{const{x,y}=o,col=COLB[o.i];
  if(o.i===0)add(g,()=>{for(let k=0;k<3;k++){const a=wt*2.4+k*TAU/3,r=lerp(250,56,u),X=sx+Math.cos(a)*r,Y=sy+Math.sin(a)*r*.5;for(const[w,q]of[[9,.25],[2.4,.95]]){g.strokeStyle=`rgba(${['255,70,90','255,205,60','190,110,255'][k]},${q*(.3+.7*u)*A})`;g.lineWidth=w*(.5+u);L(x+(k-1)*28,y-12,X,Y)}}});
  if(o.i===1)for(let k=0;k<26;k++){const X=k*36+8,h=(40+rn(k)*100)*u*A*(1+.05*Math.sin(wt*5+k)),q=g.createLinearGradient(0,600-h,0,600);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(70,140,240,.55)');poly(g,[[X-15,602],[X+(rn(k)-.5)*20,600-h],[X+15,602]],q,'rgba(10,40,110,.7)',1.4)}
  if(o.i===2){g.font='700 15px "Courier New",monospace';g.textAlign='center';for(let k=0;k<70;k++){const q=((wt*(.3+rn(k)*.5)+rn(k+2))%1);g.fillStyle=`rgba(${k%3?col:'90,240,255'},${.8*u*(1-q)*A})`;g.fillText('01#%{}'[(k+Math.floor(wt*9))%6],rn(k+1)*W,q*H)}}
  if(o.i===3){g.lineCap='round';for(let k=0;k<8;k++){const R=k%2;let X=R?-20:W+20,Y=150+(k>>1)*110,a=R?0:Math.PI;const n=14,len=390*u*A;for(let j=0;j<n;j++){a+=Math.sin(wt*2.4+k+j*.5)*.15;const nx=X+Math.cos(a)*len/n,ny=Y+Math.sin(a)*len/n;g.strokeStyle='#34146a';g.lineWidth=24*(1-j/n)+3;g.beginPath();g.moveTo(X,Y);g.lineTo(nx,ny);g.stroke();if(j%2){g.fillStyle='rgba(63,240,208,.8)';g.fillRect(X-2,Y-2,4,4)}X=nx;Y=ny}}}
  if(o.i===4)add(g,()=>{for(let k=0;k<12;k++){const X=sx+(k-5.5)*lerp(80,9,u);for(const[w,a]of[[7,.25],[1.7,.95]]){g.strokeStyle=`rgba(255,${w>3?50:200},${w>3?80:215},${a*(.3+.7*u)*A})`;g.lineWidth=w;L(x+(k-5.5)*12,y+24,X,sy)}}})});
  add(g,()=>{glow(g,sx,sy,60+190*u,'255,90,70',.55*u*A);for(let i=0;i<3;i++)ring(g,sx,sy,lerp(260,34,(u+i*.12)%1),'255,120,90',3,.65*u*A,.5)})}
function drawBoss(g,o,x,y,s,a=1,rot=0,sx=1,sy=1,gl=.3){g.save();if(gl)add(g,()=>glow(g,x,y,300*s,COLB[o.i],gl*a));g.globalAlpha*=a;g.translate(x,y);g.rotate(rot);g.scale(s*sx,s*sy);g.drawImage(o.cv[0],-320,-260);g.restore()}
function bosses(g){const t=c.t,n=c.n=(c.n||0)+1,froz=t>T.warn+2.4;c.bs.forEach((o,k)=>{if(o.gone||t>=T.g[k])return;const ap=eo(seg(t,.4+k*.22,1.1+k*.22));if(ap<=0)return;const at=T.land+k*.3;bossImg(o,!froz&&n%5===k,t>at?3:1);
  const hop=t<at?-40*bell(t,at-.35,at+.02):0,fear=t>T.open?Math.sin(tick*44+k)*1.6*seg(t,T.open+1,T.grab):0;drawBoss(g,o,lerp(o.x,o.x+(o.x-CX)*.06,seg(t,T.open,T.eye))+fear,lerp(o.y-70,o.y,ap)+hop+Math.sin(c.wt*2+k)*6,.52+.06*eo(seg(t,at,at+.3)),ap)})}
function ship(g,x,y,z,tm){g.save();g.translate(x,y);g.scale(z,z);SHIPFX.draw(g,SV.ship,0,Math.sin(tm*4)*3,100,tm,{});if(!SHIPBY[SV.ship].art){const im=SPRI[SV.ship];if(im&&im.width)g.drawImage(im,-im.width,-im.height,im.width*2,im.height*2)}g.restore()}

// ---------- con mắt bên kia hố đen (báo trước phase 5) ----------
function hugeEye(g,x,y,R,k,lx,ly){if(k<=0)return;g.save();g.beginPath();g.arc(x,y,R*.97,0,TAU);g.clip();g.beginPath();const w=R*1.02,h=R*.72*k;g.moveTo(x-w,y+h*.1);g.quadraticCurveTo(x,y-h*1.7,x+w,y+h*.1);g.quadraticCurveTo(x,y+h*1.5,x-w,y+h*.1);g.save();g.clip();g.fillStyle='#120204';g.fillRect(x-R,y-R,R*2,R*2);const s=R*.86/600;g.save();g.translate(x+lx,y+ly);g.rotate(c.t*.12);g.scale(s,s);g.drawImage(VART.iris(),-600,-600);g.restore();g.fillStyle='#000';g.beginPath();g.ellipse(x+lx,y+ly,R*.085,R*.4,0,0,TAU);g.fill();const q=g.createLinearGradient(0,y-h,0,y+h*.4);q.addColorStop(0,'rgba(0,0,0,.85)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-R,y-R,R*2,R*2);g.restore();g.strokeStyle='rgba(255,176,96,.85)';g.lineWidth=2.4;g.stroke();g.restore();add(g,()=>glow(g,x,y,R*1.7,'255,110,50',.35*k))}
// ---------- bàn tay bắt từng boss, mỗi con chống cự một kiểu ----------
function seize(g,k){const o=c.bs[k],D=DUR[k],u=(c.t-T.g[k])/D;if(u<0||u>=1)return;const R=holeR(c.t),flip=o.x>CX,on=u>=.47,q=ei(seg(u,.7,.97)),n=c.n;
  // vị trí boss: Null dịch chuyển né một lần trước khi bị tóm
  let bx=o.x+(o.x-CX)*.06,by=o.y+Math.sin(c.wt*2+k)*6,ghost=null;const esc=seg(u,.27,.31);if(o.i===2&&esc>0){ghost=[bx,by];const side=o.y>250?-1:1;if(esc>=1){bx+=(o.x<CX?26:-26);by+=side*96}}
  const strug=on&&u<.72?1:0,jx=strug*Math.sin(tick*47)*4*(1-seg(u,.5,.72)*.5),jy=strug*Math.cos(tick*39)*3,X=lerp(bx,CX,q)+jx,Y=lerp(by,CY,q)+jy;bossImg(o,n%3===0,3);
  const sq=on?eo(seg(u,.47,.53)):0,bs=.6*(1-.1*sq)*(1-.86*q);
  // đường đi của tay: thò ra chậm, dừng lơ lửng ngay trước mặt, rồi chộp
  const r=u<.34?eo(u/.34)*.8:u<.42?.8-.05*bell(u,.34,.42):u<.47?lerp(.8,1,ei(seg(u,.42,.47))):1,hx=u<.47?lerp(CX,bx,r):X,hy=u<.47?lerp(CY,by,r):Y,s=(u<.34?lerp(.5,1.36,io(u/.3)):1.36)*(1-.8*q),curl=u<.3?.32-.3*seg(u,.08,.3):u<.42?.02:.02+.8*eo(seg(u,.42,.475))+.05*strug*Math.sin(tick*30);
  const fade=cl(Math.min(u/.1,(1-u)/.045)),opt={flip,hot:.2+.5*seg(u,.42,.5),bend:(flip?-1:1)*.13*(1-q),fade:R*1.25,a:fade,flash:on?.35*c.hit:0};
  add(g,()=>glow(g,X,Y,260*(1-q*.7),COLB[o.i],.32));
  const ha=Math.atan2(hy-CY,hx-CX),hd=Math.min(3*s,Math.hypot(hx-CX,hy-CY)*.5),px=hx-Math.cos(ha)*hd,py=hy-Math.sin(ha)*hd;
  VART.reach(g,CX,CY,px,py,s,curl,tick,Object.assign({layer:'back'},opt));
  if(ghost){for(let i=0;i<3;i++){g.globalCompositeOperation='lighter';drawBoss(g,o,ghost[0]+Math.sin(tick*60+i*2)*9,ghost[1],bs,.42*(1-seg(u,.31,.55)),0,1,1,0);g.globalCompositeOperation='source-over'}if(esc<1||u<.37)add(g,()=>{for(let i=0;i<20;i++){g.fillStyle=`rgba(${i%2?'224,92,255':'90,240,255'},${.8*(1-seg(u,.27,.37))})`;g.fillRect(lerp(ghost[0],bx,rn(i))+(rn(i+1)-.5)*120,lerp(ghost[1],by,rn(i))+(rn(i+2)-.5)*110,16*rn(i+3)+4,4)}})}
  drawBoss(g,o,X,Y,bs,fade,(flip?1:-1)*q*1.9+jx*.012,1-.1*sq,1-.05*sq,0);
  if(on&&c.hit>0){g.globalCompositeOperation='lighter';drawBoss(g,o,X,Y,bs,.55*c.hit,0,1-.1*sq,1,0);g.globalCompositeOperation='source-over'}
  VART.reach(g,CX,CY,px,py,s,curl,tick,Object.assign({layer:'front'},opt));
  resist(g,o,k,u,X,Y,hx,hy,s,q);
  // bụi đá và sóng nén khi khép tay
  const v=seg(u,.47,.75);if(v>0&&v<1)add(g,()=>{ring(g,hx,hy,eo(v)*190,'255,240,214',9*(1-v),1-v);ring(g,hx,hy,eo(cl(v*1.3))*130,COLB[o.i],14*(1-v),.8*(1-v))});if(v>0&&v<1)for(let i=0;i<16;i++){const a=rn(i+k)*TAU,d=60+eo(v)*(70+rn(i+3)*120),z=(3+rn(i+6)*8)*(1-v);poly(g,[[hx+Math.cos(a)*d-z,hy+Math.sin(a)*d+v*v*40],[hx+Math.cos(a)*d,hy+Math.sin(a)*d-z+v*v*40],[hx+Math.cos(a)*d+z,hy+Math.sin(a)*d+z*.6+v*v*40]],i%3?'#d9ccb8':`rgb(${COLB[o.i]})`)}
  // vệt kéo
  if(q>0)add(g,()=>{for(let i=0;i<14;i++){const f=rn(i)*.9,a=(rn(i+2)-.5)*90*(1-q);g.strokeStyle=`rgba(${COLB[o.i]},${.55*(1-q)})`;g.lineWidth=1+rn(i)*3;g.beginPath();g.moveTo(lerp(bx,X,f*.4)+a,lerp(by,Y,f*.4)+a*.4);g.lineTo(X+a*.5,Y+a*.2);g.stroke()}})}
function resist(g,o,k,u,X,Y,hx,hy,s,q){const a0=seg(u,.27,.33)*(1-seg(u,.46,.5));
  if(o.i===0&&a0>0)add(g,()=>[['255,70,90',-26],['255,205,60',0],['190,110,255',26]].forEach(([col,d],i)=>{const ex=lerp(X,CX,.62)+Math.sin(tick*31+i)*5,ey=lerp(Y,CY,.62);for(const[w,a]of[[13,.3],[4,.95]]){g.strokeStyle=`rgba(${w>5?col:'255,255,255'},${a*a0})`;g.lineWidth=w;g.beginPath();g.moveTo(X+d,Y-14);g.lineTo(ex,ey);g.stroke()}glow(g,ex,ey,46,col,.6*a0)}));
  if(o.i===1){const f=seg(u,.27,.44),br=seg(u,.47,.75);if(f>0&&br<1)for(let i=0;i<22;i++){const a=rn(i+2)*TAU,d=(30+rn(i+5)*74)*s*.62+eo(br)*(80+rn(i)*150),x=hx+Math.cos(a)*d,y=hy+Math.sin(a)*d+br*br*70,z=(9+rn(i+8)*19)*f*(1-br*.7);g.save();g.translate(x,y);g.rotate(a+br*5*(rn(i)-.5));g.globalAlpha=(1-br)*.92;poly(g,[[-z*.35,z*.4],[0,-z],[z*.35,z*.4],[0,z*.65]],i%3?'rgba(190,234,255,.9)':'#fff','rgba(40,110,200,.7)',1.2);g.restore()}}
  if(o.i===3){const w=seg(u,.27,.42),br=seg(u,.56,.72);if(w>0&&br<1){g.lineCap='round';for(let i=0;i<5;i++){const wx=lerp(hx,CX,.2+i*.07),wy=lerp(hy,CY,.2+i*.07),P=[];for(let j=0;j<=12;j++){const f=j/12*w,an=f*5+i*1.3+tick*2,rr=34*s*.7*(1-br*-.5);P.push([lerp(X,wx,cl(f*1.6))+Math.cos(an)*rr*f,lerp(Y,wy,cl(f*1.6))+Math.sin(an)*rr*f*.7+br*br*90])}for(const[lw,col]of[[15,`rgba(8,2,20,${1-br})`],[10,`rgba(74,34,140,${1-br})`]]){g.lineWidth=lw;g.strokeStyle=col;g.beginPath();P.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.fillStyle=`rgba(63,240,208,${.9*(1-br)})`;P.forEach(([x,y],j)=>{if(j%2)g.fillRect(x-2,y-2,4,4)})}}}
  if(o.i===4)add(g,()=>{for(let i=0;i<9;i++){const cut=.5+i*.022,br=seg(u,cut,cut+.22),x0=X+(i-4)*26-(X-o.x);if(br>=1)continue;const ten=u>.47?Math.sin(tick*70+i)*4*(1-br):0;g.strokeStyle=`rgba(255,${br>0?240:120},${br>0?240:140},${.95*(1-br)})`;g.lineWidth=2.2;g.beginPath();g.moveTo(x0*.9+45,-10);if(br>0)g.quadraticCurveTo(x0+Math.sin(i+br*14)*50*br,lerp(Y*.6,-40,br),x0+30*Math.sin(i),lerp(Y-40,10,eo(br)));else g.quadraticCurveTo(x0+ten,Y*.4,X+(i-4)*13,Y-26);g.stroke();if(br>0&&br<.4)glow(g,X+(i-4)*13,Y-26,30*(1-br*2),'255,255,255',.9)}})}

// ---------- nửa đầu: chiến trường (giai đoạn 0–3 và lúc bấu mép cổng) ----------
function world(g){const t=c.t,fz=io(seg(t,T.warn+.4,T.warn+2.6)),op=seg(t,T.open,T.eye),n=cl((t-T.grab)/(T.quiet-T.grab)),z=lerp(1,.5,io(seg(t,.2,2.6))),gone=t>T.quiet;
  if(t<T.warn+2.6)ground(g,t);else g.drawImage(still(),0,0);
  const R=holeR(t);if(t>T.open&&t<T.quiet+.8&&R>3)lens(g,R,eo(seg(t,T.open+.1,T.eye))*(1-seg(t,T.quiet,T.quiet+.8)),n);
  attacks(g,c.wt,eo(seg(t,T.charge,T.warn))*.96,seg(t,T.warn+1.2,T.open+.9));if(!gone)bosses(g);
  if(fz>0&&t<T.quiet){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.86*fz;g.fillStyle='#808080';g.fillRect(-90,-90,W+180,H+180);g.restore()}
  g.fillStyle=`rgba(4,3,12,${.34*fz+.12*op+.2*n+.1*c.pulse*op})`;g.fillRect(-90,-90,W+180,H+180);
  motes(g,t,seg(t,T.warn+.6,T.warn+2.2)*(1-seg(t,T.quiet,T.quiet+.7)),op);
  if(t<T.quiet+.1)cracks(g,.62*seg(t,T.warn+.8,T.open)*(1-.35*seg(t,T.open+.4,T.eye)),(1-.75*op)*(1-seg(t,T.quiet-.4,T.quiet)));
  // điểm tối đầu tiên: sáng rực lên rồi sập vào trong
  if(t>T.warn+.8&&t<T.open+.6)add(g,()=>glow(g,CX,CY,lerp(20,170,seg(t,T.warn+.8,T.open))*(1-ei(seg(t,T.open,T.open+.5))),'255,226,170',.8*seg(t,T.warn+.8,T.open)));
  if(t>T.open&&t<T.grip){if(R>3){
      add(g,()=>{for(let i=0;i<64;i++){const u=1-((tick*(.3+rn(i)*.45)+rn(i+2))%1),a=rn(i+1)*TAU+(1-u)*3.2,d=R+u*u*520;g.strokeStyle=`rgba(255,232,196,${(1-u)*.7*op*(1-seg(t,T.quiet,T.quiet+.5))})`;g.lineWidth=1.8;g.beginPath();g.moveTo(CX+Math.cos(a)*d,CY+Math.sin(a)*d*.86);g.lineTo(CX+Math.cos(a+.07)*(d+30*u),CY+Math.sin(a+.07)*(d+30*u)*.86);g.stroke()}});
      VART.hole(g,CX,CY,R,tick)}}
  const ek=eo(seg(t,T.eye+.15,T.eye+.95))*(1-io(seg(t,T.grab-.35,T.grab+.05))),lk=t-T.eye;if(ek>0)hugeEye(g,CX,CY,R,ek*(1-.9*bell(t,T.eye+1.45,T.eye+1.65)),lerp(-.3*R,.3*R,io(seg(lk,.9,1.35)))*(1-io(seg(lk,1.55,1.8))),.14*R*io(seg(lk,1.55,1.85)));
  // boss đã bị nuốt: đốm màu của chúng quay quanh hố (chính là 5 linh hồn của phase 3 và 5)
  if(t>T.grab&&t<T.grip)orbs(g,CX,CY,R*1.5+14,R*.5+8,c.bs.map((o,i)=>o.gone?1-seg(t,T.quiet+.3,T.quiet+.75):0),1);
  if(t<T.quiet+.4)ship(g,450,484,z,c.wt+(t>T.warn?Math.sin(t)*.02:0));
  for(let k=0;k<5;k++)seize(g,k);
  for(const f of c.fx){const k=f.t/f.d;add(g,()=>{if(f.k==='bang'){for(let i=0;i<3;i++)ring(g,f.x,f.y,eo(cl(k*1.3-i*.12))*(170+i*40),COLB[f.i],10*(1-k),1-k);glow(g,f.x,f.y,150*(1-k)+20,COLB[f.i],.9*(1-k))}if(f.k==='gulp'){ring(g,CX,CY,lerp(R*2.6,R,eo(k)),COLB[f.i],10*(1-k),1-k);ring(g,CX,CY,R+eo(k)*230,COLB[f.i],6*(1-k),.7*(1-k));glow(g,CX,CY,R*2.4,COLB[f.i],.5*(1-k))}})}
  if(t>T.quiet){// chỉ còn bạn
    const d=seg(t,T.quiet,T.quiet+.7),l=seg(t,T.grip,T.tear);g.fillStyle=`rgba(0,0,0,${.6*d-.25*l})`;g.fillRect(-120,-120,W+240,H+240);add(g,()=>glow(g,450,480,150,'200,220,255',.2*d*(1-l)*(.75+.25*Math.sin(t*9))));if(!c.nh)ship(g,450,484,z,tick*.4);if(t<T.grip)VART.hole(g,CX,CY,Math.max(6,R*.6),tick,1);else gate(g)}}
function orbs(g,x,y,rx,ry,A,sp){for(let pass=0;pass<2;pass++);add(g,()=>A.forEach((a,i)=>{if(a<=0)return;const o=c.bs[i];for(let j=0;j<7;j++){const w=tick*sp*1.5+i*TAU/5-j*.09;glow(g,x+Math.cos(w)*rx,y+Math.sin(w)*ry,(17-j*1.7),j?COLB[o.i]:'255,255,255',a*(.85-j*.1));}glow(g,x+Math.cos(tick*sp*1.5+i*TAU/5)*rx,y+Math.sin(tick*sp*1.5+i*TAU/5)*ry,30,COLB[o.i],.6*a)}))}
// hai bàn tay bấu mép, giật ba nhịp: mỗi nhịp cổng toạc rộng rồi hơi khép lại
function gate(g){const t=c.t,P=T.pull,o=eo(seg(t,T.grip,T.grip+.5))*50+[56,70,150].reduce((a,w,i)=>{const s=t-P[i];return a+(s<0?0:w*(1+.28*Math.exp(-s*4)*Math.cos(s*9))*eo(s/.16)*(i<2?lerp(1,.8,seg(s,.2,.7)):1))},0),rx=9+o*.74,ry=12+o*.94,k=seg(t,T.grip,T.tear),st=[0,1,2].some(i=>t>P[i]-.4&&t<P[i])?1:0;
  cracks(g,.12+.88*Math.max(seg(t,P[0],P[0]+.12)*.35,seg(t,P[1],P[1]+.12)*.62,seg(t,P[2],P[2]+.2)),.9);add(g,()=>glow(g,CX,CY,rx*2.3+60,GOLD,.34+.3*c.hit));
  if(c.nh)return;const J=VART.rift(g,CX,CY,rx,ry,t,3);
  // phía bên kia: hai con mắt hé nhìn ra
  const e=seg(t,P[0]+.1,P[0]+.5);if(e>0){g.save();g.beginPath();J.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();g.globalAlpha=e;const q=rx/170;visage(g,CX,CY+10*q,lerp(.2,.32,seg(t,P[0],T.tear)),0,.75,1);g.restore()}
  if(!c.nh)for(const d of[-1,1]){const u=eo(cl((t-T.grip-(d>0?.42:0))/.34));if(u<=0)continue;const j=st*2.4;VART.hand(g,CX+d*(rx*.96-6)+(Math.random()-.5)*j,CY-13*d+(Math.random()-.5)*j,lerp(.5,1.34,u)*(1+.05*k),d*Math.PI/2,lerp(.2,.95,u)-.25*st,tick+d,{flip:d<0,arm:0,pose:'rim',hot:.3+.5*k,flash:c.hit*.35})}}
// ---------- Vorath: bóng tối có đôi mắt, rồi lộ diện ----------
let DARK;function dark(){if(DARK)return DARK;const[k,g]=mk(900,960);VART.mask(g,450,540,2.1,1.2,{crack:0,mouth:0});g.globalCompositeOperation='source-atop';g.fillStyle='rgba(5,2,9,.93)';g.fillRect(0,0,900,960);const q=g.createLinearGradient(0,100,0,760);q.addColorStop(0,'rgba(255,190,110,.3)');q.addColorStop(.4,'rgba(255,170,100,.03)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,900,960);return DARK=k}
function visage(g,x,y,s,lit,eyes,a=1){const k=s/2.1;if(lit<1){g.save();g.globalAlpha*=a;g.drawImage(dark(),x-450*k,y-540*k,900*k,960*k);g.restore()}
  if(lit>0){g.save();g.globalAlpha*=a;VART.mask(g,x,y,s,tick,{crack:.35*bell(lit,0,1),mouth:c.mo||0,open:eyes*(1-lit),a:lit});g.restore()}
  if(eyes>0&&lit<1)for(const d of[-1,1]){const ex=x+d*36*s,ey=y-15*s,w=27*s,h=8.5*s*eyes;g.save();g.globalAlpha*=a*(1-lit);g.beginPath();g.moveTo(ex-d*w*.95,ey+h*.55);g.quadraticCurveTo(ex,ey-h*1.7,ex+d*w,ey-h*.9);g.quadraticCurveTo(ex+d*w*.1,ey+h*1.4,ex-d*w*.95,ey+h*.55);g.fillStyle='#ff9a45';g.fill();g.clip();g.fillStyle='#fff3cf';g.beginPath();g.ellipse(ex,ey-h*.1,w*.4,h,0,0,TAU);g.fill();g.fillStyle='#1a0204';g.beginPath();g.ellipse(ex,ey-h*.1,w*.09,h*1.1,0,0,TAU);g.fill();g.restore();add(g,()=>{glow(g,ex,ey,w*2.1,'255,120,50',.55*eyes*a*(1-lit))})}}
const keys=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const u=(t-K[i-1][0])/(K[i][0]-K[i-1][0]);return lerp(K[i-1][1],K[i][1],(K[i][2]||io)(u))}return K[K.length-1][1]};
function giant(g){const t=c.t,S=T.step,rv=t-T.reveal,lit=io(seg(rv,0,.75)),back=io(seg(rv,.05,1.35));
  VART.backdrop(g,tick,1,.35+.65*lit);if(lit<1){g.fillStyle=`rgba(0,0,0,${.5*(1-lit)})`;g.fillRect(-90,-90,W+180,H+180)}
  // mỗi bước: lùi lấy đà rồi lao tới, sau đó khựng lại
  const s=rv>0?lerp(1.95,.96,back):keys(t,[[T.tear,.32],[S[0]-.25,.35],[S[0],.56,ei],[S[1]-.25,.53],[S[1],.92,ei],[S[2]-.25,.86],[S[2],1.8,ei],[T.reveal-.7,1.78],[T.reveal,1.95]]),y=rv>0?lerp(330,172,back)+Math.sin(tick*1.1)*6*back:keys(t,[[T.tear,250],[S[0],262],[S[1],292],[S[2],330],[T.reveal,330]]);
  // nhật hoa bùng sau đầu (báo trước phase 2)
  const cor=Math.max(.0,bell(rv,-.05,2.6));if(cor>0)add(g,()=>{glow(g,450,y,330*s,'255,140,60',.5*cor);for(let i=0;i<36;i++){const a=i*TAU/36+tick*.05,L=(150+rn(i)*150)*s*(1+.5*(1-back))*cor;poly(g,[[450+Math.cos(a-.045)*95*s,y+Math.sin(a-.045)*110*s],[450+Math.cos(a)*(95*s+L),y+Math.sin(a)*(110*s+L)],[450+Math.cos(a+.045)*95*s,y+Math.sin(a+.045)*110*s]],`rgba(255,${175+(i%3)*28},${95+(i%4)*28},${.34*cor})`)}});
  const rk=eo(seg(rv,.5,1.7));if(rk>0){g.save();g.globalAlpha=seg(rv,.5,1);VART.rift(g,450,168,(268+Math.sin(tick)*5)*lerp(1.7,1,rk),176*lerp(1.7,1,rk),tick,3);g.restore();add(g,()=>glow(g,450,168,220,GOLD,.18*rk))}
  c.mo=.95*bell(rv,-.05,1.5)+.35*bell(t,T.line-.1,T.line+1.3);
  const A=c.orb.map(v=>v?0:seg(t,S[0],S[0]+.5));orbs(g,450,y+10*s,lerp(190,230,seg(t,S[0],T.reveal))*lerp(1,1.15,back),60,A,.8);
  visage(g,450,y,s,lit,seg(t,T.tear+.3,T.tear+1),1);
  // linh hồn lần lượt chui vào vương miện
  c.orb.forEach((v,i)=>{const at=T.reveal+.62+i*.17,u=seg(t,at,at+.42);if(!v||u>=1||t>T.name+1)return;const w=at*1.2+i*TAU/5,x=lerp(450+Math.cos(w)*260,450+(i-2)*54,ei(u)),yy=lerp(y+Math.sin(w)*60,y-150*s+Math.abs(i-2)*16,ei(u)),col=COLB[c.bs[i].i];add(g,()=>{for(let j=0;j<6;j++)glow(g,lerp(x,450+Math.cos(w)*260,j*.1*(1-u)),lerp(yy,y,j*.1*(1-u)),28-j*3,j?col:'255,255,255',.9-j*.13);if(u>.8)ring(g,x,yy,70*(u-.8)*5,col,5,1-(u-.8)*5)})});
  // hai bàn tay: chống xuống mép cổng theo từng bước, lộ diện thì nhấc lên thế đánh
  [0,1].forEach(i=>{const d=i?1:-1,at=S[i?0:1],p=eo(seg(t,at-.22,at));if(p<=0&&rv<0)return;const lift=io(seg(rv,.25,1.55)),fx=i?710:190,fy=214+Math.sin(tick*1.2+i*2)*8,px=450+d*lerp(250,322,p),py=lerp(690,498,p)+(1-Math.exp(-Math.max(0,t-at)*6))*8,rot=lerp(d*-.16,Math.PI*(i?-.94:.94),lift);
    VART.hand(g,lerp(px,fx,lift)+d*110*bell(lift,0,1),lerp(py,fy,lift),lerp(1.9,.92,lift),rot,lerp(.26,.14,lift),tick+i,{flip:!!i,arm:620,hot:.55*(1-lift)+.0001});if(p>0&&lift<.5)add(g,()=>glow(g,px,py-60,190,'255,130,70',.35*c.hit))});
  // chữ bị hút vào miệng lúc nó gầm (báo trước phase 4)
  const sk=bell(rv,-.65,1.15);if(sk>0){g.textAlign='center';for(let i=0;i<60;i++){const u=(tick*(.5+rn(i)*.5)+rn(i+3))%1,a=rn(i)*TAU+u*1.6,d=(1-ei(u))*620,x=450+Math.cos(a)*d,yy=y+72*s+Math.sin(a)*d*.7;g.fillStyle=`rgba(255,226,165,${sk*Math.min(1,u*4)})`;g.font=`700 ${30-22*u}px "Chakra Petch",serif`;g.fillText(LET[i%26],x,yy)}}}
// hai nửa thế giới bị đẩy sang hai bên
const JG=Array.from({length:16},(_,i)=>[450+(rn(i+4)-.5)*96*(i%2?1:.45),i*40]);
function halves(g,s){const k=io(cl(s/1.9));if(k>=1||!c.snap)return;for(const d of[-1,1]){g.save();g.translate(d*lerp(112,640,k),k*36);g.translate(d<0?0:W,300);g.rotate(d*k*.16);g.translate(d<0?0:-W,-300);const e=d<0?-60:W+60;g.beginPath();g.moveTo(e,-60);g.lineTo(JG[0][0],-60);JG.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(JG[15][0],H+60);g.lineTo(e,H+60);g.closePath();g.save();g.clip();g.drawImage(c.snap,0,0);g.fillStyle=`rgba(0,0,0,${.5*k})`;g.fillRect(-60,-60,W+120,H+120);g.restore();for(const[w,col]of[[14,'rgba(255,190,110,.35)'],[4,'#fff6e0']]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();JG.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}g.restore();
      VART.hand(g,450+d*(lerp(112,640,k)+4),CY-13*d+k*30,1.42,d*Math.PI/2,.9,tick+d,{flip:d<0,arm:0,pose:'rim',hot:.7})}
  for(let i=0;i<34;i++){const a=rn(i)*TAU,q=eo(s/1.7)*(150+rn(i+1)*620),x=450+Math.cos(a)*q,y=300+Math.sin(a)*q+s*s*50,r=8+rn(i+2)*30;g.save();g.translate(x,y);g.rotate(a+s*4*(rn(i)-.5));g.globalAlpha=1-k;g.beginPath();g.moveTo(-r,-r*.5);g.lineTo(r*.9,-r*.2);g.lineTo(-r*.1,r);g.closePath();g.save();g.clip();g.drawImage(c.snap,-450-Math.cos(a)*90,-300-Math.sin(a)*90);g.restore();g.strokeStyle='#ffe9c4';g.lineWidth=2;g.stroke();g.restore()}}
// ---------- giai đoạn 5: tên ----------
let NM;const NX=[-243,-146,-48,50,147,244];
function nameArt(i){if(NM&&NM[i])return NM[i];NM=NM||[];const[k,g]=mk(180,240);g.textAlign='center';g.textBaseline='middle';g.font='700 104px "Chakra Petch",sans-serif';g.translate(90,120);
  const ch='VORATH'[i],q=g.createLinearGradient(0,-52,0,50);q.addColorStop(0,'#fffdf2');q.addColorStop(.46,'#e9dcc4');q.addColorStop(.54,'#a08a72');q.addColorStop(1,'#f1c886');
  // gai nhọn mọc ra từ thân chữ
  g.fillStyle='#e9dcc4';for(const[x,up,L]of[[-30+rn(i)*12,1,30+rn(i+1)*16],[26-rn(i+2)*14,-1,14+rn(i+3)*10]]){g.beginPath();g.moveTo(x-5,-up*26);g.lineTo(x+(rn(i+x)-.5)*8,-up*(38+L));g.lineTo(x+5,-up*26);g.fill()}
  g.lineJoin='miter';g.strokeStyle='#160a08';g.lineWidth=9;g.strokeText(ch,0,4);g.fillStyle=q;g.fillText(ch,0,4);
  // vết nứt vàng xẻ qua chữ
  g.globalCompositeOperation='source-atop';for(const[w,col]of[[6,'#120706'],[2,'#ff9a45']]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();let x=-44,y=-30+rn(i+7)*44;g.moveTo(x,y);for(let j=0;j<6;j++){x+=16;y+=(rn(i*6+j)-.5)*30;g.lineTo(x,y)}g.stroke()}return NM[i]=k}
function nameCard(g){const t=c.t;if(t<T.name-.1||t>T.out+.35)return;const out=ei(seg(t,T.out-.1,T.out+.35)),y=450,a=1-out;
  g.save();const q=g.createLinearGradient(0,y-86,0,y+110);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.45,'rgba(0,0,0,.78)');q.addColorStop(.75,'rgba(0,0,0,.7)');q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=seg(t,T.name-.1,T.name+.3)*a;g.fillStyle=q;g.fillRect(-90,y-86,W+180,196);g.restore();
  const gl=Math.max(c.gl,out*.9),all=t>T.sub-.12;
  const paint=(dx,al,mode)=>{g.save();if(mode)g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const s=t-T.name-i*.13;if(s<0)continue;const u=eo(s/.16),z=lerp(2.3,.93,u)*(1+.05*Math.exp(-s*7)*Math.sin(s*40));g.globalAlpha=al*u*a;const w=180*z,h=240*z;g.drawImage(nameArt(i),450+NX[i]*(1+.05*seg(t,T.sub,T.out))+dx-w/2,y-h/2,w,h)}g.restore()};
  add(g,()=>{for(let i=0;i<6;i++){const s=t-T.name-i*.13;if(s>=0)glow(g,450+NX[i],y,120,'255,140,60',(.75*Math.exp(-s*5)+.16)*a)}});
  if(gl>.02&&all){// không gian quanh chữ bị cắt lát và lệch đi
    for(let b=0;b<15;b++){const yy=y-112+b*15,off=(rn(b+Math.floor(tick*22))-.5)*100*gl*gl*(rn(b*3+Math.floor(tick*14))>.45?1:.12);g.save();g.beginPath();g.rect(-90,yy,W+180,15.4);g.clip();paint(off,1);g.restore()}g.save();paint(9*gl,.35*gl,1);paint(-9*gl,.35*gl,1);g.restore()}
  else paint(0,1);
  const b=eo(seg(t,T.sub,T.sub+.5))*a;if(b>0){g.save();g.globalAlpha=b;g.textAlign='center';g.textBaseline='middle';g.font='700 21px '+VI;g.letterSpacing=lerp(18,7,b)+'px';g.fillStyle='#ffcf8a';g.shadowColor='#ff7a30';g.shadowBlur=16;g.fillText('KẺ NUỐT VẠN NGỮ',453,y+61);g.shadowBlur=0;g.letterSpacing='0px';const w=lerp(0,250,b);add(g,()=>{for(const d of[-1,1]){const l=g.createLinearGradient(450+d*170,0,450+d*(170+w),0);l.addColorStop(0,'rgba(255,200,120,.9)');l.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=l;g.fillRect(d>0?450+170:450-170-w,y+60,w,2)}});g.restore()}
  const m=seg(t,T.line,T.line+.45)*a;if(m>0){g.save();g.textAlign='center';g.textBaseline='middle';g.font='italic 500 17px '+VI;const s='“Mọi lời ngươi biết… đều sẽ là của ta.”',n=Math.ceil(s.length*seg(t,T.line,T.line+1.1));g.globalAlpha=m;g.fillStyle='#f3e6d2';g.fillText(s.slice(0,n),450,y+86);g.restore()}}
function draw_(){const g=ctx,t=c?c.t:0;g.setTransform(DPR,0,0,DPR,0,0);g.imageSmoothingEnabled=true;g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);if(!c)return;
  if(t>=T.tear&&!c.snap&&t<T.tear+2){// chụp lại thế giới ngay trước khi nó toạc đôi
    const s=mk(W,H);c.snap=s[0];const k=c.t;c.t=T.tear-.01;c.nh=1;s[1].fillRect(0,0,W,H);world(s[1]);c.t=k;c.nh=0}
  g.save();if(shake>0)g.translate((Math.random()-.5)*shake*1.7,(Math.random()-.5)*shake*1.7);
  if(t<T.tear){// camera: tiến gần dị tượng, nghiêng nhẹ theo bàn tay, áp sát bạn lúc im lặng
    let fx=CX,fy=CY,z=1+.07*io(seg(t,T.warn+1,T.open))+.1*io(seg(t,T.open,T.eye+.8))+.012*c.pulse-.13*io(seg(t,T.grab-.3,T.grab+.4));for(let k=0;k<5;k++){const u=(t-T.g[k])/DUR[k];if(u>0&&u<1){const w=bell(u,0,.95)*.3;fx=lerp(CX,c.bs[k].x,w);fy=lerp(CY,c.bs[k].y,w)}}
    z=lerp(z,1.42,io(seg(t,T.quiet,T.grip-.1)));fy=lerp(fy,430,io(seg(t,T.quiet,T.grip-.1)));const b=io(seg(t,T.grip-.05,T.grip+.6));z=lerp(z,1.04+.1*seg(t,T.grip,T.tear),b);fy=lerp(fy,CY,b);
    const cx=cl(fx,450/z,W-450/z),cy=cl(fy,300/z,H-300/z);g.translate(450,300);g.scale(z,z);g.translate(-cx,-cy);world(g)}
  else{const s=t-T.tear,bt=io(seg(t,T.out,T.bar+.7));g.save();const z=1+.035*bell(t,T.name,T.out);g.translate(450,300);g.scale(z,z);g.translate(-450,-300);giant(g);halves(g,s);g.restore();
    if(bt>0){g.save();g.translate(0,(1-bt)*90);VOR.floor(g);g.restore()}
    const push=c.fx.find(f=>f.k==='wave'),pk=push&&t<T.name?Math.sin(cl(push.t/push.d)*Math.PI)*26:0;ship(g,450,lerp(574,SH.y-6,bt)+pk,lerp(.42,1,bt),tick);
    for(const f of c.fx){const u=f.t/f.d;add(g,()=>{if(f.k==='wave')for(let i=0;i<6;i++){const q=cl(u*1.35-i*.08);if(q>0)ring(g,450,230,(f.sm?170:90)+eo(q)*820,i%2?'255,255,255':GOLD,(f.sm?7:13)*(1-q),(f.sm?.6:.8)*(1-q),.8)}if(f.k==='step'){const x=[772,128,450][f.i],y=[470,470,330][f.i];for(let i=0;i<3;i++)ring(g,x,y,eo(cl(u*1.3-i*.12))*(230+f.i*90),i%2?'255,255,255':'255,150,80',11*(1-u),.8*(1-u),.55)}});
      if(f.k==='step'&&f.i<2)cracks(g,.5*eo(u*2.4),1-u,[772,128][f.i],488)}
    nameCard(g);if(t>T.bar)VOR.barIn(g,seg(t,T.bar,T.drop))}
  if(c.seen&&t>.6&&t<T.out-.1){g.textAlign='right';g.font='600 13px '+VI;g.fillStyle='rgba(240,230,255,.6)';g.setTransform(DPR,0,0,DPR,0,0);g.fillText(t<T.pull[2]-.1?'Enter hoặc chạm để bỏ qua':'Enter hoặc chạm để vào trận',W-16,24)}
  if(G.white>0){g.fillStyle=`rgba(255,244,224,${Math.min(.6,G.white*.7)})`;g.fillRect(-60,-60,W+120,H+120)}g.restore()}

// ================= HẠ GỤC =================
// 5 linh hồn lần lượt giáng đòn → thân nứt sáng → mọi từ nó từng nuốt tuôn ra → hố đen sụp → bình minh
function death(g,D,b,v){const t=tick;if(D<5.6){const k=seg(D,3.6,5.6),j=(Math.random()-.5)*(6+20*k);g.save();g.translate(450+j,300+j*.6);const z=1+.12*k;g.scale(z,z);g.translate(-450,-300);VOR.form(g,5,t);
      // mặt nạ nổi lên trong con ngươi và nứt vỡ dần
      VART.mask(g,450,300,lerp(.8,1.15,eo(seg(D,0,3))),t,{crack:cl(.3+D/4),open:.9,mouth:.4+.6*k,flash:b.flash,a:eo(seg(D,0,.7)),crown:lerp(1,1.35,k)});g.restore();
      for(let i=0;i<5;i++){const at=.35+i*.62,u=(D-at)/.42,col=VOR.soulCol(i),a0=-Math.PI*.9+i*Math.PI*.45,x0=450+Math.cos(a0)*560,y0=300+Math.sin(a0)*400;if(u>=0&&u<1){const im=VOR.soulImg(i),x=lerp(x0,450,ei(u)),y=lerp(y0,300,ei(u));add(g,()=>{for(let q=0;q<9;q++){const w=ei(cl(u-q*.035));glow(g,lerp(x0,450,w),lerp(y0,300,w),70-q*6,col,.6-q*.05)}if(im){g.globalAlpha=.95;g.drawImage(im,x-im.width*.42,y-im.height*.42,im.width*.84,im.height*.84);g.globalAlpha=1}})}
        const h=(D-at-.42)/.8;if(h>=0&&h<1)add(g,()=>{for(let q=0;q<4;q++)ring(g,450,300,eo(cl(h*1.3-q*.1))*(420+q*60),q%2?'255,255,255':col,20*(1-h),1-h);glow(g,450,300,340*(1-h)+40,col,1-h);const ang=a0+Math.PI;g.strokeStyle=`rgba(255,255,255,${1-h})`;g.lineWidth=16*(1-h);g.beginPath();g.moveTo(450-Math.cos(ang)*420,300-Math.sin(ang)*420);g.lineTo(450+Math.cos(ang)*420,300+Math.sin(ang)*420);g.stroke()})}
      // tia sáng rò ra
      add(g,()=>{const n=Math.floor(seg(D,.8,5.4)*26);for(let i=0;i<n;i++){const a=rn(i)*TAU+t*.12*(i%2?1:-1),L=300+rn(i+1)*520,w=.018+rn(i+2)*.035;const q=g.createRadialGradient(450,300,20,450,300,L);q.addColorStop(0,`rgba(255,250,230,${.7})`);q.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=q;g.beginPath();g.moveTo(450,300);g.arc(450,300,L,a-w,a+w);g.fill()}glow(g,450,300,120+420*k,'255,246,220',.3+.7*k)});words(g,D,3.4)}
  else{const s=D-5.6;// bình minh: trả lại chiến trường
    const k=io(seg(s,0,2.6));g.fillStyle='#050208';g.fillRect(-30,-30,W+60,H+60);if(c0(v)){g.globalAlpha=k;g.drawImage(v.home,0,0);g.globalAlpha=1}const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,`rgba(255,214,150,${.16*k})`);q.addColorStop(.7,`rgba(255,166,110,${.34*k})`);q.addColorStop(1,`rgba(255,236,200,${.5*k})`);g.fillStyle=q;g.fillRect(-30,-30,W+60,H+60);
    add(g,()=>{for(let i=0;i<5;i++)ring(g,450,300,eo(cl(s/1.7-i*.1))*(900+i*80),i%2?'255,255,255':GOLD,34*(1-cl(s/1.7)),1-cl(s/1.7));glow(g,450,300,Math.max(0,300-s*230),'255,250,235',1);for(let i=0;i<16;i++){const a=-Math.PI/2+(i-7.5)*.19;poly(g,[[450,640],[450+Math.cos(a-.035)*900,640+Math.sin(a-.035)*900],[450+Math.cos(a+.035)*900,640+Math.sin(a+.035)*900]],`rgba(255,232,180,${.12*k})`)}});
    // mảnh mặt nạ rơi
    for(let i=0;i<26;i++){const a=rn(i)*TAU,d=eo(s/3)*(90+rn(i+1)*430),x=450+Math.cos(a)*d,y=290+Math.sin(a)*d*.7+s*s*34,r=8+rn(i+2)*26;g.save();g.globalAlpha=1-seg(s,2.4,3.8);g.translate(x,y);g.rotate(a+s*2*(rn(i)-.5));poly(g,[[-r,-r*.5],[r*.8,-r*.4],[r*.4,r*.8],[-r*.5,r*.5]],i%3?'#efe5d3':'#b9a994','#e8b45e',2);g.restore()}
    words(g,D,3.4);for(let i=0;i<5;i++){const u=seg(s,.3+i*.18,3.8);if(u<=0)continue;const im=VOR.soulImg(i),x=450+(i-2)*150+Math.sin(t*1.5+i)*12,y=lerp(330,-120,ei(u)),a=Math.sin(cl(u*1.05)*Math.PI);add(g,()=>{glow(g,x,y,90,VOR.soulCol(i),.7*a);if(im){g.globalAlpha=a*.8;const z=.34;g.drawImage(im,x-im.width*z/2,y-im.height*z/2,im.width*z,im.height*z);g.globalAlpha=1}})}
    const a=seg(s,.7,1.4)*(1-seg(s,3.5,4));if(a>0){g.save();g.globalAlpha=a;g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff9a4a';g.shadowBlur=30;g.fillStyle='#fff8ea';g.font='700 62px "Chakra Petch",sans-serif';g.letterSpacing=lerp(34,12,eo(seg(s,.7,1.9)))+'px';g.fillText('VORATH',450,250);g.letterSpacing='0px';g.shadowBlur=0;g.font='600 18px '+VI;g.fillStyle='#ffe2b0';g.fillText('Kẻ Nuốt Vạn Ngữ đã phải trả lại mọi thứ',450,300);g.restore()}
    SH.x=W/2;SH.y=lerp(SH.y,WALL-36,.05);VOR.drawShip(g)}}
const c0=v=>{if(v.home)return true;const[h,g]=mk(W,H);try{BG.draw(g,tick)}catch(e){}v.home=h;return true};
// những từ đã học trong Unit bay ra khỏi nó
function words(g,D,at){const s=D-at;if(s<0||!G)return;const P=G.pool;g.textAlign='center';for(let i=0;i<56;i++){const st=rn(i+3)*2.6,u=(s-st)/3.2;if(u<=0||u>=1)continue;const a=rn(i)*TAU,d=eo(u)*(260+rn(i+1)*360),z=15+rn(i+2)*20;g.fillStyle=`rgba(${['255,244,214','255,214,140','190,235,255','255,196,214'][i%4]},${Math.sin(u*Math.PI)})`;g.font=`700 ${z}px "Chakra Petch",sans-serif`;g.fillText(P[(i*7)%P.length].en,450+Math.cos(a)*d,300+Math.sin(a)*d*.75-u*40)}}
cv.addEventListener('pointerdown',()=>{if(playing&&G&&G.state==='conv')skip()});
return{start,update,submit,draw:draw_,skip,song,death,fake,cracks,peek:()=>c,T,DUR}})();
