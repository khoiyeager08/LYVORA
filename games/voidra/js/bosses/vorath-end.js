// ===== MÀN KẾT CỦA VORATH: PHONG ẤN VẠN NGỮ =====
// Một đồng hồ (c.t) điều khiển hình, tiếng, rung và nhạc. Riêng đoạn khoá ấn thì đồng hồ dừng, chờ người chơi gõ 3 từ.
//   0 Khựng lại → 1 Năm linh hồn thoát ra → 2 Con mắt vỡ, nó hiện thân → 3 Xích chữ → [khoá ấn: 3 từ] → 4 Dồn lực và nhát chém
//   → 5 Cổng sập → 6 Đóng ấn → 7 Trả lại vạn ngữ → 8 Hư Môn → 9 Vết nứt
// Chỉ là cảnh diễn: không trừ tim, không tính sai, thưởng đã được ghi từ lúc hạ gục (xem grant() trong vorath.js).
const VEND=(()=>{
const{TAU,cl,lerp,eo,ei,seg,io,rn,mk,add,glow,ring,poly,GOLD,LET}=VART,VI='"Be Vietnam Pro",sans-serif',CK='"Chakra Petch","Be Vietnam Pro",sans-serif';
const bell=(s,a,b)=>Math.sin(seg(s,a,b)*Math.PI),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---------- mốc thời gian (giây) ----------
const T={fear:.5,soul:[4.2,5.95,7.7,9.45,11.2],beam:12.9,burst:13.9,roar:16.1,line:17.3,words:19.2,chain:20.6,tight:25,lock:26};
T.charge=T.lock+.9;T.dash=T.charge+3.2;T.slash=T.dash+.55;T.split=T.slash+1.05;T.suck=T.split+1.2;T.grab=T.suck+2.7;T.strain=T.grab+1.5;T.shut=T.grab+2.9;
T.seal=T.shut+1.7;T.stamp=T.seal+2.2;T.name=T.stamp+.75;T.dawn=T.name+4.6;T.bow=T.dawn+2.2;T.forge=T.dawn+8;T.ship=T.forge+2.3;T.dark=T.ship+4.4;T.crack=T.dark+2.6;T.eye=T.crack+1.3;T.end=T.eye+2.7;
const LOCK_HINT=[7,14],LOCK_AUTO=26;                    // giây: hiện thêm chữ, hiện cả từ, tự khoá để không ai bị kẹt
const COL=['140,255,100','160,228,255','224,92,255','63,240,208','255,90,112'],WHO=['TRICLI','FROST TYRANT','NULL OVERLORD','ABYSSAL NIGHTMARE','PUPPETEER'];
const CX=450,CY=292,POST=[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*TAU/5;return[CX+Math.cos(a)*372,CY+Math.sin(a)*236]});POST[0][1]=60;
const LN=['TAY TRÁI','TAY PHẢI','CON MẮT'];
let c=null;
const kick=n=>{shake=Math.max(shake,calm?Math.min(4,n):n)},flash=n=>{G.white=Math.max(G.white,calm?n*.35:n)};

// ---------- bảng sự kiện ----------
function events(){const E=[],on=(t,f)=>E.push([t,f]),sfx=(t,n,a)=>on(t,()=>SFX.play(n,a));
  on(.02,()=>{SFX.play('e_freeze');kick(20);flash(.9)});[1.3,2.3,3.2].forEach(t=>sfx(t,'heartbeat'));sfx(1.9,'v_crack0');sfx(3.4,'v_crack1');
  T.soul.forEach((s,i)=>{sfx(s-.1,'v_pulse');on(s+.35,()=>{SFX.play('e_free',i);SFX.play('v_res'+i);kick(13);flash(.35);c.pulse=1;spark(CX,300,20,COL[i])});on(s+1.4,()=>{SFX.play('v_seg',i);kick(5);c.fx.push({k:'land',i,t:0,d:1})})});
  on(T.beam,()=>{SFX.play('v_charge');kick(6)});
  on(T.burst,()=>{SFX.play('v_tear');SFX.play('e_burst');kick(30);flash(1.2)});on(T.burst+.9,()=>{SFX.play('v_grip');kick(10)});
  on(T.roar-.7,()=>SFX.play('v_inhale'));on(T.roar,()=>{SFX.play('v_roar');kick(26);c.fx.push({k:'wave',t:0,d:1.7})});sfx(T.line,'v_whisper');
  sfx(T.words,'e_words');
  CH.forEach((h,i)=>on(T.chain+i*.5,()=>{SFX.play('e_chain',i);kick(7);c.hit=1}));
  on(T.tight,()=>{SFX.play('e_tight');kick(22);flash(.5);c.hit=1;c.fx.push({k:'wave',g:1,t:0,d:1.2})});
  // --- sau khi khoá xong ---
  on(T.lock+.15,()=>{SFX.play('v_growl');kick(6)});
  for(let i=0;i<5;i++)on(T.charge+.55+i*.42,()=>{SFX.play('v_orb',i);kick(4);c.fx.push({k:'gain',i,t:0,d:.7})});
  sfx(T.charge+1.3,'v_riser');
  on(T.dash,()=>{SFX.play('e_dash');kick(12)});on(T.slash,()=>{SFX.play('e_slash');kick(8);SFX.duck(0,.05)});
  on(T.split,()=>{SFX.duck(1,.1);SFX.play('v_break');SFX.play('v_drop');kick(30);flash(1);c.fx.push({k:'wave',g:1,t:0,d:1.5});spark(CX,235,46,GOLD)});
  on(T.suck,()=>{SFX.play('e_suck');kick(9)});on(T.grab,()=>{SFX.play('v_grip');kick(16)});on(T.grab+.5,()=>SFX.play('v_growl'));
  on(T.strain,()=>{SFX.play('e_chain',5);SFX.play('e_tight');kick(18);c.hit=1});on(T.strain+.6,()=>{SFX.play('e_chain',7);kick(12)});
  on(T.shut,()=>{SFX.play('e_shut');kick(34);flash(1.7);SFX.duck(0,.05)});
  on(T.seal,()=>SFX.play('e_gather'));on(T.stamp,()=>{SFX.play('e_stamp');kick(30);flash(.9);c.fx.push({k:'wave',g:1,t:0,d:1.6});spark(CX,235,40,GOLD)});
  for(let i=0;i<7;i++)on(T.name+i*.09,()=>SFX.play('v_letter',i%6));on(T.name+.85,()=>SFX.play('e_bell'));
  on(T.dawn,()=>{SFX.duck(1,1);SFX.play('e_dawn')});for(let i=0;i<5;i++)on(T.bow+i*.62,()=>SFX.play('v_soul'));
  on(T.forge,()=>SFX.play('e_gather'));on(T.ship,()=>{SFX.play('ent_x_vorath');SFX.play('e_stamp');kick(20);flash(1.1);c.fx.push({k:'wave',g:1,t:0,d:1.5})});
  on(T.dark,()=>SFX.duck(0,.8));[.9,1.9].forEach(d=>sfx(T.dark+d,'heartbeat'));on(T.crack,()=>{SFX.play('v_crack0');kick(5)});on(T.crack+.75,()=>{SFX.play('v_crack1');kick(4)});on(T.eye,()=>{SFX.play('v_eye');SFX.play('e_rattle');kick(7)});sfx(T.eye+1.2,'heartbeat');
  on(T.end-.22,()=>{SFX.play('v_crush')});
  return E.sort((a,b)=>a[0]-b[0])}
const spark=(x,y,n,col)=>{for(let i=0;i<n;i++)c.fx.push({k:'sp',x,y,a:Math.random()*TAU,s:90+Math.random()*420,ch:c.txt[Math.random()*c.txt.length|0],c:col,z:12+Math.random()*18,t:0,d:.7+Math.random()*.9})};

// ---------- bắt đầu, bỏ qua, kết thúc ----------
const uniq=a=>{const s=new Set();return a.filter(x=>x&&!s.has(x.toLowerCase())&&s.add(x.toLowerCase()))};
function start(seen,only){
  const mine=uniq(G.said||[]),pool=uniq(G.pool.map(v=>v.en));let w=mine.slice(-60);if(w.length<24)w=uniq(w.concat(pool.slice().sort(()=>Math.random()-.5))).slice(0,30);
  // 3 từ khoá ấn: ưu tiên những từ đã sai trong trận, rồi tới từ ngắn vừa phải
  const ok=v=>v.len<=11&&v.len>=3,miss=G.missed.filter(ok).sort(()=>Math.random()-.5),rest=G.pool.filter(ok).sort(()=>Math.random()-.5),L=[];
  for(const v of miss.concat(rest,G.pool))if(L.length<3&&!L.some(x=>x.keys[0]===v.keys[0]))L.push(v);while(L.length<3)L.push(G.pool[0]);
  c={t:0,et:tick,gt:0,seen:!!seen,only:!!only,n:mine.length,words:w,txt:w.join('').toUpperCase().replace(/[^A-Z]/g,'')||LET,keys:L,late:miss.map(v=>v.en),fx:[],pulse:0,hit:0,yank:0,yt:0,
    lk:{i:0,t:0,h:null,r:0,an:0,done:false},shut:[0,0,0],e:0,snap:null,home:null};
  c.ev=events();c.ring=w.join(' · ').toUpperCase();c.ct=(w.join('·').toUpperCase().replace(/[^A-Z·]/g,'')||LET)+'·';
  if(document.fonts&&document.fonts.load)[500,600,700,800].forEach(k=>document.fonts.load(k+' 18px '+VI,'Nó đang sợ ấn khoá Ư').catch(()=>{}));inp.value='';inp.placeholder='...'}
function home(){if(!c.home){const[k,g]=mk(W,H);try{BG.draw(g,tick)}catch(e){}c.home=k}return c.home}
function jump(to){c.t=to;while(c.e<c.ev.length&&c.ev[c.e][0]<to)c.e++;c.fx=[];c.hit=c.pulse=c.yank=0;G.white=0;SFX.duck(1,.1)}
// lần đầu phải xem hết; từ lần sau: nhấn một lần tới đoạn khoá ấn, nhấn lần nữa thì qua màn kết quả
function skip(){if(!c||!c.seen||c.t<.6||holding())return false;if(c.t<T.lock-.6){jump(T.lock-.05);return true}if(c.t<T.end-.3){jump(T.end);return true}return false}
const holding=()=>!!c&&c.t>=T.lock&&!c.lk.done;
function stop(){c=null;SFX.duck(1,.1)}
// trả về true khi cảnh đã hết
function update(dt){if(!c)return true;
  for(const f of c.fx)f.t+=dt;c.fx=c.fx.filter(f=>f.t<f.d);c.pulse=Math.max(0,c.pulse-dt*1.9);c.hit=Math.max(0,c.hit-dt*2.6);c.yank=Math.max(0,c.yank-dt*1.5);for(let i=0;i<3;i++)if(c.shut[i])c.shut[i]+=dt;
  if(c.t>=T.lock&&!c.lk.done){hold(dt);c.gt+=dt;return false}
  c.t+=dt;const t=c.t;if(t>=T.lock&&!c.lk.done){c.t=T.lock;ask(0);return false}
  c.et+=dt*(t<T.burst?lerp(1,.1,io(seg(t,0,.8)))+c.pulse*2:1);c.gt+=dt*(t>T.slash&&t<T.split?0:1);
  while(c&&c.e<c.ev.length&&c.ev[c.e][0]<=t)c.ev[c.e++][1]();
  if(t>T.beam&&t<T.burst)kick(2+7*seg(t,T.beam,T.burst));if(t>T.roar-.7&&t<T.roar)kick(3);if(t>T.charge+1&&t<T.dash)kick(1.5+3*seg(t,T.charge+1,T.dash));if(t>T.suck&&t<T.grab)kick(4);if(t>T.grab&&t<T.shut)kick(3+3*seg(t,T.strain,T.shut));if(t>T.ship-1&&t<T.ship)kick(3);
  if(t>=T.end){const o=c.only;stop();return o?'only':true}return false}

// ---------- khoá ấn: gõ 3 từ ----------
function ask(i){const k=c.lk;k.i=i;k.t=0;k.r=0;k.an=0;k.w={v:c.keys[i],h:hint(c.keys[i].en,.45),ov:null};inp.value='';inp.placeholder='Gõ từ để khoá '+LN[i].toLowerCase();inp.focus()}
function hold(dt){const k=c.lk;
  if(k.an>0){k.an+=dt;if(k.an-dt<.42&&k.an>=.42){SFX.play('e_lock',k.i);kick(24);flash(.55);c.hit=1;c.shut[k.i]=.001;const p=lockAt(k.i);spark(p[0],p[1],26,GOLD);c.fx.push({k:'clamp',x:p[0],y:p[1],t:0,d:1})}
    if(k.an>1.55){if(k.i<2)ask(k.i+1);else{k.done=true;inp.value='';inp.placeholder='...'}}return}
  k.t+=dt;c.yt-=dt;if(c.yt<=0){c.yt=2.7;c.yank=1;SFX.play('e_rattle');kick(9)}
  if(k.r<1&&k.t>LOCK_HINT[0]){k.r=1;k.w.h=hint(k.w.v.en,.75)}if(k.r<2&&k.t>LOCK_HINT[1]){k.r=2;k.w.h=hint(k.w.v.en,1)}if(k.t>LOCK_AUTO)clamp()}
function clamp(){const k=c.lk;k.an=.001;k.w.h=k.w.v.en;const p=lockAt(k.i);c.fx.push({k:'shot',x:p[0],y:p[1],t:0,d:.42});SFX.play('v_parry');inp.value='';G.rec=1}
function submit(s){if(!holding()){inp.value='';return}const k=c.lk;if(k.an>0){inp.value='';return}
  if(k.w.v.keys.includes(s)){clamp();return}c.yank=1.3;kick(14);SFX.play('e_rattle');bad();inp.select()}
const song=()=>{if(!c)return null;const t=c.t;return t<T.soul[0]?null:t<T.burst-.3?'omen':t<T.slash-.1?'seal':t<T.split?null:t<T.shut-.3?'seal':t<T.dawn-.4?null:t<T.dark-.3?'dawn':null};

// ================= VẼ: đồ dùng chung =================
// mắt xích: thẻ chữ vàng xen kẽ khoen vàng, vẽ sẵn một lần
const TL={};function tile(ch){if(TL[ch])return TL[ch];const[k,g]=mk(52,52);g.translate(26,26);if(ch==='o'){for(const[w,s]of[[11,'#120a06'],[7.5,'#a8742c'],[4.5,'#f0c777'],[1.4,'#fff6da']]){g.strokeStyle=s;g.lineWidth=w;g.beginPath();g.ellipse(0,0,17,9.5,0,0,TAU);g.stroke()}}
  else{const P=[[-15,-15],[12,-15],[16,-10],[16,15],[-12,15],[-16,10]];poly(g,P,'#0d0710','#120a06',7);const q=g.createLinearGradient(0,-16,0,16);q.addColorStop(0,'#fff0c4');q.addColorStop(.35,'#e8b45e');q.addColorStop(1,'#7a4c1a');poly(g,P,q,'#fff3cf',1.6);poly(g,P.map(([x,y])=>[x*.78,y*.78]),'#1a0f12');g.font='700 23px "Chakra Petch",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe7ae';g.fillText(ch,0,1.5)}return TL[ch]=k}
// một sợi xích từ A tới B: cong theo sag, k = phần đã vươn ra, z = cỡ mắt xích, j = độ rung
function chain(g,A,B,{k=1,sag=0,z=.62,j=0,seed=0,a=1,hot=0}={}){if(k<=0||a<=0)return;const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,st=25*z,n=Math.max(1,Math.floor(L/st)),m=Math.floor(n*k),ph=tick*31+seed*2,at=u=>{const w=Math.sin(u*Math.PI),o=sag*w+(j?Math.sin(u*9+ph)*j*w:0);return[A[0]+dx*u+nx*o,A[1]+dy*u+ny*o]};
  g.save();g.globalAlpha*=a;if(hot>0){g.save();g.globalCompositeOperation='lighter';for(const[w,q]of[[24*z,.16],[9*z,.3]]){g.strokeStyle=`rgba(255,196,110,${q*hot})`;g.lineWidth=w;g.lineCap='round';g.beginPath();for(let i=0;i<=12;i++){const p=at(i/12*m/n);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}g.restore()}
  const T0=g.getTransform();for(let pass=0;pass<2;pass++)for(let i=pass;i<=m;i+=2){const u=i/n,p=at(u),q=at(Math.min(1,u+.01)),r=Math.atan2(q[1]-p[1],q[0]-p[0]),im=tile(pass?c.ct[(seed*13+(dx<0?(n>>1)-(i>>1)+c.ct.length:i>>1))%c.ct.length]:'o');g.translate(p[0],p[1]);g.rotate(r+(pass?(Math.abs(r)>Math.PI/2?Math.PI:0):0));g.scale(z,z);g.drawImage(im,-26,-26);g.setTransform(T0)}
  g.restore();if(k<1){const p=at(m/n);add(g,()=>{glow(g,p[0],p[1],60*z+16,'255,232,180',.95);glow(g,p[0],p[1],130*z,GOLD,.4)})}}
// vòng xích siết quanh cổ tay: nửa sau vẽ trước, nửa trước vẽ sau
function coil(g,x,y,rx,ry,rot,front,k,seed=0){if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);const T0=g.getTransform();for(let r=-1;r<=1;r++)for(let i=0;i<11;i++){const a=(front?0:Math.PI)+(i+.5)/11*Math.PI;if((i+(r+1)*3)/18>k)continue;g.translate(Math.cos(a)*rx,r*13+Math.sin(a)*ry);g.rotate(Math.cos(a)*-.5);g.scale(.46,.46);g.drawImage(tile(i%2?c.txt[(seed+i+r*5+9)%c.txt.length]:'o'),-26,-26);g.setTransform(T0)}g.restore()}
// ổ khoá: thân vàng đen khắc từ vừa gõ. op 1 = quai mở, 0 = đã sập
let PL;function lockArt(){if(PL)return PL;const[k,g]=mk(260,200);g.translate(130,96);const P=[[-112,-58],[-96,-72],[96,-72],[112,-58],[112,44],[70,86],[-70,86],[-112,44]];g.shadowColor='rgba(255,190,90,.8)';g.shadowBlur=18;const q=g.createLinearGradient(0,-72,0,86);q.addColorStop(0,'#fff2c8');q.addColorStop(.3,'#e8b45e');q.addColorStop(.7,'#94602a');q.addColorStop(1,'#4a2c12');poly(g,P,q,'#fff3cf',3);g.shadowBlur=0;poly(g,P.map(([x,y])=>[x*.88,y*.86+1]),'#140b10','#5a3816',3);
  for(const[x,y]of[[-88,-50],[88,-50],[-58,62],[58,62]]){g.fillStyle='#e8b45e';g.beginPath();g.arc(x,y,5,0,TAU);g.fill()}g.strokeStyle='rgba(255,207,138,.35)';g.lineWidth=2;for(const r of[24,33]){g.beginPath();g.arc(0,26,r,0,TAU);g.stroke()}g.fillStyle='#000';g.strokeStyle='#ffe0a0';g.lineWidth=3;g.beginPath();g.arc(0,20,10,Math.PI*.75,Math.PI*.25);g.lineTo(9,46);g.lineTo(-9,46);g.closePath();g.fill();g.stroke();return PL=k}
function padlock(g,x,y,s,op,word,gl=0,a=1){if(a<=0)return;g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha*=a;if(gl)add(g,()=>glow(g,0,0,230,'255,210,130',gl));g.save();g.translate(0,-66-op*42);for(const[w,col]of[[30,'#140b08'],[22,'#a8742c'],[13,'#f0c777'],[4,'#fff6da']]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(-54,op?6:22);g.lineTo(-54,-26);g.arc(0,-26,54,Math.PI,0);g.lineTo(54,22);g.stroke()}g.restore();g.drawImage(lockArt(),-130,-96);
  if(word){g.textAlign='center';g.textBaseline='middle';g.font='700 34px "Chakra Petch",sans-serif';g.shadowColor='#ff9a3a';g.shadowBlur=14;g.fillStyle='#fff3cf';g.fillText(word.toUpperCase(),0,-32,180)}g.restore()}
// vòng ấn lớn: hai vành chữ là từ người chơi đã gõ, ngôi sao nối 5 linh hồn
function circle(g,k,t,a=1,z=1,x=CX,y=CY){if(k<=0||a<=0)return;add(g,()=>{const rx=372*z,ry=236*z;for(const[r,w,q]of[[1,2.4,.8],[1.075,1.2,.5],[.86,1.2,.42]]){g.strokeStyle=`rgba(${GOLD},${q*a})`;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx*r,ry*r,0,-Math.PI/2,-Math.PI/2+TAU*k);g.stroke()}
    g.font=`700 ${15*Math.max(.55,z)}px "Chakra Petch",sans-serif`;g.textAlign='center';g.textBaseline='middle';const n=78,s=c.ring;for(let i=0;i<n*k;i++){const b=i/n*TAU-Math.PI/2+t*.07;g.save();g.translate(x+Math.cos(b)*rx*1.037,y+Math.sin(b)*ry*1.037);g.rotate(Math.atan2(Math.cos(b)*ry,-Math.sin(b)*rx));g.fillStyle=`rgba(255,226,165,${a*(.55+.4*Math.sin(t*2+i*.4))})`;g.fillText(s[i%s.length],0,0);g.restore()}
    for(let i=0;i<5;i++){const p=POST[i],q=POST[(i+2)%5],u=cl(k*5-i),X=v=>x+(v[0]-CX)*z,Y=v=>y+(v[1]-CY)*z;if(u<=0)continue;for(const[w,al]of[[8,.13],[1.8,.6]]){g.strokeStyle=`rgba(${w>3?COL[i]:'255,236,196'},${al*a})`;g.lineWidth=w;g.beginPath();g.moveTo(X(p),Y(p));g.lineTo(lerp(X(p),X(q),u),lerp(Y(p),Y(q),u));g.stroke()}}})}
function orb(g,x,y,i,a=1,z=1){if(a<=0)return;add(g,()=>{glow(g,x,y,58*z,COL[i],.6*a);glow(g,x,y,20*z,'255,255,255',a);ring(g,x,y,(25+2*Math.sin(tick*3+i))*z,COL[i],2.4,.9*a,1);for(let j=0;j<3;j++){const b=tick*1.9+j*TAU/3+i;glow(g,x+Math.cos(b)*25*z,y+Math.sin(b)*25*z,8*z,'255,255,255',.9*a)}})}
const soul=(g,i,x,y,z,a)=>{const im=VOR.soulImg(i);if(!im||a<=0)return;const w=im.width*z,h=im.height*z;g.save();g.globalAlpha*=cl(a)*.94;g.drawImage(im,x-w/2,y-h/2,w,h);g.globalCompositeOperation='lighter';g.globalAlpha*=.22;g.drawImage(im,x-w/2,y-h/2,w,h);g.restore()};
// phụ đề nằm trong dải đen dưới, vẽ sau cùng để không bị phi thuyền hay máy quay che
const say=(s,a,o)=>{if(a>0)c.sub.push([s,Math.min(1,a),o])};
const cap=(g,s,x,y,px,a,{f=VI,w=600,col='#ffe9c6',ls=0,gl=0}={})=>{if(a<=0)return;g.save();g.globalAlpha*=cl(a);g.textAlign='center';g.textBaseline='middle';g.font=`${w} ${px}px ${f}`;g.letterSpacing=ls+'px';if(gl){g.shadowColor='#ff9a3a';g.shadowBlur=gl}else{g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8}g.fillStyle=col;g.fillText(s,x+ls/2,y);g.restore()};
const ship=(g,x,y,z)=>VCON.ship(g,x,y,z,tick);
// mảnh vỡ của ảnh chụp bay ra ngoài
function shatter(g,im,s,D,x=CX,y=300){const k=s/D;if(k<0||k>=1||!im)return;for(let i=0;i<46;i++){const a=rn(i)*TAU,d0=30+rn(i+9)*330,q=d0+eo(k)*(170+rn(i+1)*620),z=lerp(1,2.3,k),X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q*.8+k*k*70,r=(26+rn(i+2)*62)*z;g.save();g.translate(X,Y);g.rotate(k*3.4*(rn(i+4)-.5));g.globalAlpha*=1-ei(k);g.beginPath();g.moveTo(-r,-r*.5);g.lineTo(r*.3,-r*.8);g.lineTo(r,r*.1);g.lineTo(-r*.1,r*.8);g.closePath();g.save();g.clip();g.scale(z,z);g.drawImage(im,-x-Math.cos(a)*d0,-y-Math.sin(a)*d0*.8);g.restore();g.strokeStyle='rgba(255,226,170,.9)';g.lineWidth=2;g.stroke();g.restore()}}

// ================= 0–1: con mắt khựng lại, năm linh hồn xé ra =================
function motif(g,i,k){if(k<=0)return;const t=tick;
  if(i===0)add(g,()=>{const P=[0,1,2].map(j=>{const a=t*.5+j*TAU/3;return[450+Math.cos(a)*218,300+Math.sin(a)*218]});P.forEach((p,j)=>{const q=P[(j+1)%3],cc=['255,70,90','255,205,60','190,110,255'][j];for(const[w,a]of[[13,.22],[3,.95]]){g.strokeStyle=`rgba(${w>5?cc:'255,255,245'},${a*k})`;g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(lerp(p[0],q[0],k),lerp(p[1],q[1],k));g.stroke()}glow(g,p[0],p[1],44,cc,.8*k)})});
  if(i===1)for(let j=0;j<44;j++){const up=j%2,x=(j+.5)/44*W,h=(46+rn(j)*92)*eo(cl(k*1.4-rn(j+3)*.4)),y=up?-4:H+4,d=up?1:-1,m=40*Math.sin(x/W*Math.PI),q=g.createLinearGradient(0,y,0,y+d*(h+m));q.addColorStop(0,'rgba(70,140,240,.85)');q.addColorStop(.7,'rgba(190,234,255,.9)');q.addColorStop(1,'#fff');poly(g,[[x-17,y],[x+(rn(j+1)-.5)*26,y+d*(h+m)],[x+17,y]],q,'rgba(20,60,140,.6)',1.3)}
  if(i===2)add(g,()=>{for(let j=0;j<34;j++){const s=Math.floor(t*11)+j,a=rn(s)*TAU,d=90+rn(s+1)*250;g.fillStyle=`rgba(${j%3?'224,92,255':'90,240,255'},${.55*k})`;g.fillRect(450+Math.cos(a)*d-20,300+Math.sin(a)*d*.8,14+rn(s+2)*78,4+rn(s+3)*9)}});
  if(i===3)for(let j=0;j<6;j++)VART.tentacle(g,j<3?-20:W+20,330+(j%3)*120,300*k,(j<3?-.5:Math.PI+.5)+(j%3-1)*.22*(j<3?1:-1),j*1.8,44-(j%3)*7,t*1.2,1);
  if(i===4)add(g,()=>{for(let j=0;j<13;j++){const x=450+(j-6)*62,u=cl(k*1.5-rn(j)*.5),yy=lerp(-10,120+rn(j+2)*90+Math.sin(t*22+j)*2,u);for(const[w,a]of[[6,.2],[1.6,.95]]){g.strokeStyle=`rgba(255,${w>3?60:190},${w>3?90:205},${a})`;g.lineWidth=w;g.beginPath();g.moveTo(x*.8+90,-10);g.lineTo(x,yy);g.stroke()}glow(g,x,yy,17,'255,90,112',.9*u)}})}
function eyeAct(g,t){const f=eo(seg(t,.05,.75)),end=seg(t,T.beam,T.burst),jt=(1.2+c.pulse*9+end*12)*f,z=1+.12*io(seg(t,.4,T.soul[0]))-.12*io(seg(t,T.soul[0],T.soul[0]+.8))+.03*c.pulse+.16*ei(end);
  g.save();g.translate(450,300);g.scale(z,z);g.translate(-450+(Math.random()-.5)*jt,-300+(Math.random()-.5)*jt);
  VART.form5(g,c.et,{lid:lerp(1,1.16,f)-.3*bell(t,T.beam,T.burst)*0,pupil:lerp(172,58,f)+c.pulse*66+Math.sin(tick*38)*2.4*f+end*70});
  // màu bị rút cạn vì sợ, mỗi linh hồn thoát ra lại trả một phần màu
  const got=T.soul.reduce((a,s)=>a+seg(t,s+.3,s+1.2),0)/5,gray=.8*io(seg(t,.2,1.6))*(1-got);if(gray>.01){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=gray;g.fillStyle='#808080';g.fillRect(-60,-60,W+120,H+120);g.restore()}
  VCON.cracks(g,.12*seg(t,1.9,2.2)+.13*seg(t,3.4,3.7)+T.soul.reduce((a,s)=>a+.12*eo(seg(t,s+.3,s+.6)),0)+.3*end,.95,450,300);
  for(let i=0;i<5;i++)motif(g,i,eo(seg(t,T.soul[i]+1.1,T.soul[i]+1.75)));
  if(end>0)add(g,()=>{const n=26;for(let i=0;i<n;i++){const a=rn(i)*TAU+t*.4*(i%2?1:-1),w=.02+rn(i+2)*.05;poly(g,[[450,300],[450+Math.cos(a-w)*900,300+Math.sin(a-w)*900],[450+Math.cos(a+w)*900,300+Math.sin(a+w)*900]],`rgba(255,240,205,${.4*seg(end,rn(i)*.6,rn(i)*.6+.4)})`)}glow(g,450,300,120+420*end,'255,244,216',end)});
  g.restore();
  circle(g,cl((t-T.soul[0]-1.3)/(T.soul[4]+1.6-T.soul[0]-1.3)),tick,.85);
  // năm luồng sáng dội ngược vào con mắt
  if(end>0)add(g,()=>POST.forEach((p,i)=>{const u=eo(end*2.4-i*.12);if(u<=0)return;for(const[w,a]of[[34,.2],[15,.5],[5,1]]){g.strokeStyle=`rgba(${w>9?COL[i]:'255,255,250'},${a*u})`;g.lineWidth=w*(1+.2*Math.sin(tick*40+i));g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(lerp(p[0],450,u),lerp(p[1],300,u));g.stroke()}}));
  T.soul.forEach((s,i)=>{const u=(t-s)/1.5,p=POST[i];if(u<=0)return;if(u>=1){orb(g,p[0],p[1],i);return}
    const o=seg(u,.22,.62),b=io(seg(u,.6,1)),a0=Math.atan2(p[1]-300,p[0]-450)+1.5,x=lerp(450+Math.cos(a0)*190*Math.sin(o*Math.PI/2),p[0],b),y=lerp(300+Math.sin(a0)*110*Math.sin(o*Math.PI/2),p[1],b),z=lerp(.12,1.25,eo(o))*(1-.88*b);
    add(g,()=>{glow(g,450,300,60+240*bell(u,0,.5),COL[i],.95*bell(u,0,.55));if(u>.22)for(let j=0;j<4;j++)ring(g,450,300,eo(cl((u-.22)*1.7-j*.08))*620,j%2?'255,255,255':COL[i],13*(1-u),1-u);
      for(let j=0;j<8;j++)glow(g,lerp(x,450,j*.07*(1-b*.4)),lerp(y,300,j*.07*(1-b*.4)),(120-j*11)*(1-b*.6),COL[i],.42-j*.045)});
    if(o>0){soul(g,i,x,y,z,1);soul(g,i,x+Math.sin(tick*50)*5,y,z*1.05,.4)}if(b>.7)orb(g,p[0],p[1],i,(b-.7)/.3);
    const na=bell(u,.2,1.12);say(WHO[i],na*1.6,{f:CK,w:700,col:`rgb(${COL[i]})`,ls:lerp(16,7,eo(o))})});
  ship(g,450,lerp(486,520,io(seg(t,0,2))),lerp(.82,.62,io(seg(t,0,2))));
  say('Nó đang sợ.',bell(t,1.1,4.1)*1.8,{w:500,col:'#f6e6cd'})}

// ================= 2–5: nó hiện thân, bị trói, bị chém, cổng sập =================
// vị trí hai bàn tay (trong hệ toạ độ cảnh) theo thời gian
function hands(t){const s=eo(seg(t,T.burst+.5,T.burst+1.5)),rr=bell(t,T.roar-.2,T.roar+1.8),K=io(seg(t,T.suck,T.grab));return[0,1].map(i=>{const d=i?1:-1,q=c.shut[i]?eo(c.shut[i]/.5):0,tg=eo(seg(t,T.tight,T.tight+.4)),wild=(1-q*.94)*(1-.45*tg),y0=c.yank*(1-q),x=CX+d*(lerp(60,254,s)+rr*34-tg*18+q*22+y0*-26)+Math.sin(c.gt*2.1+i*2)*13*wild+(Math.random()-.5)*(5*c.yank+2*tg)*wild,y=lerp(240,330,s)+rr*20-tg*14-q*58+Math.cos(c.gt*1.7+i)*13*wild+y0*22;
    return{x:lerp(x,CX+d*26,K),y:lerp(y,235,K),s:lerp(lerp(.35,1.12,s)+rr*.26,.3,K),curl:lerp(lerp(.12+.16*Math.sin(c.gt*2.6+i)*wild,.42,tg*(1-q)),.93,q),d,q}})}
const wrist=h=>{const a=Math.atan2(h.y-235,h.x-CX);return[h.x-Math.cos(a)*64*h.s,h.y-Math.sin(a)*64*h.s,a]};
const face=t=>{const s=eo(seg(t,T.burst+.15,T.burst+1.7)),r=bell(t,T.roar-.2,T.roar+1.7),K=io(seg(t,T.suck,T.grab)),q=c.shut[2]?eo(c.shut[2]/.4):0;return{x:CX+Math.sin(c.gt*1.3)*8*(1-q)+(Math.random()-.5)*9*c.yank*(1-q),y:lerp(300,238,s)+c.yank*-7,s:lerp(lerp(.2,1.1,s)+r*.24,.24,K),mouth:Math.max(r,.35*bell(t,T.line-.1,T.line+1.6),c.yank*.7*(1-q),.8*seg(t,T.charge+1,T.dash)*(t<T.split?1:0)),r}};
const lockAt=i=>{const t=c.t;if(i<2){const w=wrist(hands(t)[i]);return[w[0],w[1]]}const f=face(t);return[f.x,f.y+30*f.s]};
// các sợi xích: [đầu neo, đích, trễ]
const CH=[{a:()=>POST[4],to:h=>wrist(h[0]),z:.62,g:26},{a:()=>POST[1],to:h=>wrist(h[1]),z:.62,g:-26},{a:()=>POST[3],to:h=>wrist(h[0]),z:.62,g:-22},{a:()=>POST[2],to:h=>wrist(h[1]),z:.62,g:22},
  {a:()=>[-30,96],b:()=>[930,452],x:1,z:.86,g:0},{a:()=>[930,96],b:()=>[-30,452],x:1,z:.86,g:0},{a:()=>[250,-30],to:(h,f)=>[f.x-70*f.s,f.y-96*f.s],z:.7,g:14},{a:()=>[650,-30],to:(h,f)=>[f.x+70*f.s,f.y-96*f.s],z:.7,g:-14}];
let MC;function maskImg(t,cr){if(!MC)MC=mk(620,700);const g=MC[1];g.clearRect(0,0,620,700);VART.mask(g,310,380,1.5,t,{crack:cr,open:1,mouth:.5});return MC[0]}
function giantAct(g,t){const h=hands(t),f=face(t),K=io(seg(t,T.suck,T.grab)),sp=t>=T.split,shut=ei(seg(t,T.shut-.28,T.shut)),str=seg(t,T.strain,T.strain+.4),opn=eo(seg(t,T.burst,T.burst+1.4)),
    rx=lerp(lerp(24,318,opn),68+Math.sin(tick*26)*4+9*Math.sin(tick*5)*(1-str)-30*str,K)*(1-shut)+1.5,ry=lerp(lerp(20,214,opn),182,K)*(1-.2*shut),tight=seg(t,T.tight,T.tight+.35),q=t>T.tight?1:4;
  VART.backdrop(g,c.gt,q>1?5:1,1);g.fillStyle=`rgba(4,1,6,${.28+.3*K})`;g.fillRect(-90,-90,W+180,H+180);
  circle(g,1,tick,.62+.38*Math.max(tight*.6,c.hit)+.2*K);
  // tia sáng xoáy vào khe lúc cổng sập
  if(K>0)add(g,()=>{for(let i=0;i<90;i++){const u=1-((tick*(.5+rn(i)*.7)+rn(i+2))%1),a=rn(i+1)*TAU+(1-u)*2.6,d=20+u*u*620;g.strokeStyle=`rgba(255,232,190,${(1-u)*.75*K})`;g.lineWidth=2;g.beginPath();g.moveTo(CX+Math.cos(a)*d,235+Math.sin(a)*d*.8);g.lineTo(CX+Math.cos(a+.06)*(d+34*u),235+Math.sin(a+.06)*(d+34*u)*.8);g.stroke()}});
  add(g,()=>glow(g,CX,235,rx*1.7+90,K>.5?GOLD:'255,96,50',.42));const J=VART.rift(g,CX,235,rx,ry,c.gt,3);
  // thân: tay + mặt nạ, khi cổng sập thì chỉ thấy phần còn trong khe
  g.save();if(K>.55){g.beginPath();J.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip()}
  if(K<1){h.forEach((o,i)=>{const w=wrist(o);if(o.s>.32)coil(g,w[0],w[1],41*o.s,15*o.s,w[2]+Math.PI/2,0,t>T.chain?seg(t,T.chain+i*.5+.35,T.chain+i*.5+.9):0,i*7)});
    h.forEach((o,i)=>VART.reach(g,CX+o.d*34,238,o.x,o.y,o.s,o.curl,c.gt+i,{flip:!!i,hot:(holding()&&c.lk.i===i&&!c.lk.an?.75:.35)*(1-o.q),bend:o.d*.1,fade:78*Math.min(1,o.s),flash:c.shut[i]?Math.max(0,.8-c.shut[i]*2):0}))}
  const cr=cl(.45+.18*tight+.12*(c.shut[2]?1:0)+.3*seg(t,T.charge,T.dash));
  if(!sp)VART.mask(g,f.x,f.y,f.s,c.gt,{crack:cr,open:t>T.shut?0:1,mouth:f.mouth,flash:c.shut[2]?Math.max(0,1-c.shut[2]*2):0,crown:1+.16*f.r,rot:.05*Math.sin(tick*30)*c.yank});
  else if(K<1){const im=maskImg(c.gt,1),u=eo(seg(t,T.split,T.split+1.2)),z=f.s/1.5;for(const d of[-1,1]){g.save();g.translate(f.x+d*(7+46*u*(1-K)),f.y+u*18*d);g.rotate(d*.13*u);g.beginPath();g.moveTo(d*13,-420);for(let i=0;i<=14;i++)g.lineTo(lerp(16,-16,i/14)+(rn(i+3)-.5)*15,-420+i*60);g.lineTo(d*420,420);g.lineTo(d*420,-420);g.closePath();g.clip();g.scale(z,z);g.drawImage(im,-310,-380);g.restore()}add(g,()=>{const e=Math.exp(-(t-T.split)*2.2);glow(g,f.x,f.y,230*(1-K),'255,190,110',(.35+.5*e)*(1-K));for(let i=0;i<22;i++){const a=(i%2?-1:1)*Math.PI/2+(rn(i)-.5)*.5+Math.sin(tick*2+i)*.03,L=(180+rn(i+3)*260)*(1-K),w=.012+rn(i+5)*.03;const q=g.createRadialGradient(f.x,f.y,6,f.x,f.y,L);q.addColorStop(0,`rgba(255,244,214,${.5+.4*e})`);q.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=q;g.beginPath();g.moveTo(f.x,f.y);g.arc(f.x,f.y,L,a-w,a+w);g.fill()}})}
  if(K>=1)add(g,()=>{const b=1-.9*bell(t,T.grab+.8,T.grab+1);for(const d of[-1,1])glow(g,CX+d*11,218+Math.sin(tick*3)*3,17*b,'255,120,50',.95*(1-shut));glow(g,CX,235,120,'255,90,40',.3)});
  g.restore();
  // hai bàn tay bấu mép khe lần cuối
  if(t>T.grab-.12&&t<T.shut+.02)for(const d of[-1,1]){const u=eo(seg(t,T.grab-.12+(d>0?.14:0),T.grab+.16)),slip=ei(seg(t,T.shut-.4,T.shut));VART.hand(g,CX+d*(rx*.94)+(Math.random()-.5)*3.4,235-18*d+slip*26,lerp(.4,1.18,u)*(1-.55*slip),d*Math.PI/2,.95-.3*slip,tick+d,{flip:d<0,arm:0,pose:'rim',hot:.7,a:u*(1-slip)})}
  // ---- xích ----
  const wh=c.hit;CH.forEach((o,i)=>{const at=T.chain+i*.5,k=ei(seg(t,at-.12,at+.3))*.5+.5*eo(seg(t,at,at+.42));if(t<at-.12)return;const A=o.a(),done=t>at+.42,loose=done?(1-tight)*1:0;let B=o.x?o.b():o.to(h,f);
      const j=(done?2.4:7)*(1-tight*.7)+7*wh+6*c.yank,sg=o.g*(1-tight)*2.2*loose+(o.x?0:o.g*.25*(1-tight));
      if(K>0){const z=o.z*(1-.25*K),M=[CX+(o.x?0:(A[0]<CX?-rx:rx)*.8),o.x?235:235+(i-1.5)*22];
        if(o.x){const E=o.b();chain(g,A,[lerp(CX,M[0],K),lerp(262,232,K)],{k:1,z,j,seed:i,hot:.5+.5*wh});chain(g,E,[lerp(CX,M[0],K),lerp(262,232,K)],{k:1,z,j,seed:i+20,hot:.5+.5*wh})}else chain(g,A,[lerp(B[0],M[0],K),lerp(B[1],M[1],K)],{k:1,z,j,seed:i,hot:.5+.5*wh})}
      else chain(g,A,B,{k,sag:sg,z:o.z,j,seed:i,hot:done?.35+.65*wh+.3*tight:1})});
  if(K<.9)h.forEach((o,i)=>{const w=wrist(o);coil(g,w[0],w[1],41*o.s,15*o.s,w[2]+Math.PI/2,1,t>T.chain?seg(t,T.chain+i*.5+.35,T.chain+i*.5+.9):0,i*7+3)});
  // xích quất thêm quanh khe
  if(str>0&&shut<1)for(let i=0;i<5;i++){const y=235+(i-2)*52,u=eo(seg(t,T.strain+i*.13,T.strain+.35+i*.13)),w=(rx+72)*(1-.25*shut);chain(g,[CX-w,y+16*Math.sin(i*2)],[CX+w,y-16*Math.sin(i*2)],{k:u,z:.6,j:3+6*wh,sag:10,seed:i+30,hot:.8})}
  // ---- ổ khoá ----
  for(let i=0;i<3;i++){if(!c.lk.done&&i>c.lk.i)continue;const p=lockAt(i),z0=i<2?.42:.56,k=c.lk;if(!c.shut[i]){if(!(t>=T.lock&&k.i===i))continue;const u=k.an>0?ei(k.an/.42):0,ho=1+.05*Math.sin(tick*5);if(!k.an){const a=cl(k.t*2);add(g,()=>{ring(g,p[0],p[1],(72+10*Math.sin(tick*6))*(i<2?1:1.25),'255,120,60',3.5,.9*a);ring(g,p[0],p[1],112-((tick*44)%44),'255,190,110',2,.6*a)});padlock(g,p[0],p[1]-54-8*Math.sin(tick*2.4),z0*1.15*ho,1,'',.35,.62*a)}else padlock(g,p[0],lerp(p[1]-54,p[1],u),z0*lerp(2.6,1,u),1-u,c.keys[i].en,.7)}
    else{const s=c.shut[i],z=z0*(1+.22*Math.exp(-s*7)*Math.cos(s*30))*(1-.62*K);padlock(g,p[0],p[1],z,0,c.keys[i].en,.22+.8*Math.exp(-s*2.4),sp&&i===2?1-seg(t,T.split,T.split+.25):1-seg(K,.6,.95))}}
  // từ đã gõ bay lên kết thành xích
  if(t>T.words&&t<T.tight+.4){g.textAlign='center';g.textBaseline='middle';c.words.forEach((w,i)=>{const s=T.words+rn(i+2)*4.1,u=(t-s)/1.7;if(u<=0||u>=1)return;const p=POST[i%5],a=rn(i)*TAU+u*3,r=(1-u)*150,x=lerp(450+(rn(i+1)-.5)*560,p[0],io(u))+Math.cos(a)*r*.7,y=lerp(610,p[1],io(u))+Math.sin(a)*r*.4;g.save();g.translate(x,y);g.rotate(Math.sin(a)*.18);const al=Math.sin(u*Math.PI);g.font=`700 ${lerp(25,11,u)}px "Chakra Petch",sans-serif`;g.shadowColor='#ffb04a';g.shadowBlur=12;g.fillStyle=`rgba(255,240,204,${al})`;g.fillText(w,0,0);g.restore()})}
  // linh hồn: đứng gác, sau đó dồn vào phi thuyền
  const sy=shipY(t);POST.forEach((p,i)=>{const at=T.charge+i*.42,u=ei(seg(t,at,at+.55));if(u>=1){if(t>T.suck)orb(g,p[0],p[1],i,seg(t,T.suck,T.suck+.7));return}const x=lerp(p[0],450,u)+Math.sin(u*Math.PI)*(p[0]<450?-90:90),y=lerp(p[1],sy,u);orb(g,x,y,i,1,1-.35*u);if(u>0)soul(g,i,x,y,.42*(1-u*.6),.8*bell(u,0,1))});
  const pw=seg(t,T.charge+.5,T.dash),pa=pw*(1-seg(t,T.slash,T.slash+.1));
  if(pa>0)add(g,()=>{glow(g,450,sy,60+130*pw,'255,240,205',.75*pa);for(let i=0;i<5;i++){const a=tick*(3+pw*5)+i*TAU/5;glow(g,450+Math.cos(a)*(46+8*pw),sy+Math.sin(a)*(17+4*pw),20,COL[i],pa);ring(g,450,sy,30+((tick*70+i*26)%130),COL[i],2.4,.5*pa*(1-((tick*70+i*26)%130)/130),.45)}});
  // nhát chém
  if(t>T.dash&&t<T.split+.6){const u=seg(t,T.dash,T.slash),a=1-seg(t,T.split,T.split+.6),y1=lerp(sy,-60,cl((t-T.slash)*20));add(g,()=>{for(const[w,q]of[[74,.16],[30,.4],[10,1]]){g.strokeStyle=`rgba(${w>40?'255,170,80':'255,250,235'},${q*a*u})`;g.lineWidth=w*(t>T.slash?1:u);g.lineCap='round';g.beginPath();g.moveTo(462,620);g.lineTo(450-(t>T.slash?16:0),t>T.slash?-40:sy);g.stroke()}COL.forEach((q,i)=>{g.strokeStyle=`rgba(${q},${.8*a*u})`;g.lineWidth=5;g.beginPath();g.moveTo(462+(i-2)*15,620);g.quadraticCurveTo(450+(i-2)*34,330,450-(t>T.slash?16:0),t>T.slash?-40:sy);g.stroke()})})}
  if(sy>-50&&(t<T.slash||t>T.suck))ship(g,450,sy,.62);
  if(t<T.burst+1.5)shatter(g,c.snap,t-T.burst,1.5);
  // lời thoại
  say('“Ta đã nuốt vạn ngôn ngữ… ngươi lấy gì trói ta?”',Math.min(1,seg(t,T.line,T.line+.4))*(1-seg(t,T.words-.15,T.words+.3)),{w:500,col:'#ffd9b0'});
  say('Bằng chính những từ bạn đã học.',seg(t,T.words+.7,T.words+1.2)*(1-seg(t,T.chain+2.6,T.chain+3.1)),{w:700,col:'#fff3d6',gl:16});
  say('“Ta… vẫn… còn đói…”',seg(t,T.grab+.35,T.grab+.7)*(1-seg(t,T.shut-.45,T.shut-.1)),{w:500,col:'#ffb79a'});
  if(holding()){const k=c.lk;if(!k.an){const a=cl(k.t*3);g.save();g.globalAlpha=a;cap(g,'ẤN '+(k.i+1)+'/3 · KHOÁ '+LN[k.i],450,386,16,1,{f:CK,w:700,col:'#ffd58a',ls:3});VOR.tag(g,450,446,k.w,{big:1,hot:0,sub:''});if(c.late.includes(k.w.v.en))cap(g,'Từ bạn từng để lọt',450,506,13,1,{col:'#ffb08a'});g.restore()}}}
function shipY(t){if(t<T.burst+2)return 528;if(t<T.dash)return 532+10*io(seg(t,T.charge+1,T.dash))+(Math.random()-.5)*3*seg(t,T.charge+1,T.dash);if(t<T.slash+.12)return lerp(542,-90,ei(seg(t,T.dash,T.slash+.02)));if(t<T.suck)return-200;return lerp(680,532,eo(seg(t,T.suck,T.suck+1)))}

// ================= 6: đóng ấn =================
// phiến ấn: đá đen viền vàng, vành chữ là từ đã gõ, 5 viên ngọc linh hồn, con mắt nhắm ở giữa
function medal(){if(c.md)return c.md;const[k,g]=mk(720,720);g.translate(360,360);g.shadowColor='rgba(255,186,90,.75)';g.shadowBlur=26;const q=g.createRadialGradient(-80,-110,20,0,0,310);q.addColorStop(0,'#4a3a44');q.addColorStop(.6,'#1a1219');q.addColorStop(1,'#080509');g.fillStyle=q;g.beginPath();g.arc(0,0,306,0,TAU);g.fill();g.shadowBlur=0;
  const rim=(r,w)=>{const z=g.createLinearGradient(-r,-r,r,r);z.addColorStop(0,'#fff4cf');z.addColorStop(.3,'#e8b45e');z.addColorStop(.55,'#7a4c1a');z.addColorStop(.8,'#f0c777');z.addColorStop(1,'#6a4016');g.strokeStyle='#0a0607';g.lineWidth=w+6;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();g.strokeStyle=z;g.lineWidth=w;g.stroke()};rim(298,17);rim(232,6);rim(158,10);
  for(let i=0;i<170;i++){g.fillStyle=`rgba(${i%3?'0,0,0':'255,230,190'},${.05+rn(i)*.12})`;const a=rn(i+1)*TAU,d=rn(i+2)*285;g.fillRect(Math.cos(a)*d,Math.sin(a)*d,2+rn(i+3)*9,1.5)}
  g.textAlign='center';g.textBaseline='middle';g.font='700 27px "Chakra Petch",sans-serif';let s='';for(let i=0;i<400&&s.length<80;i++){const w=c.words[i%c.words.length].toUpperCase()+' · ';if(s.length+w.length<=88)s+=w}for(let i=0;i<s.length;i++){g.save();g.rotate(i/s.length*TAU);g.fillStyle='#ffdf9e';g.shadowColor='#ff9a3a';g.shadowBlur=8;g.fillText(s[i],0,-264);g.restore()}
  // sao năm cánh
  const P=[0,1,2,3,4].map(i=>[Math.cos(-Math.PI/2+i*TAU/5)*196,Math.sin(-Math.PI/2+i*TAU/5)*196]);for(const[w,cc]of[[11,'#0a0607'],[5,'#c98f42'],[1.5,'#fff0c4']]){g.strokeStyle=cc;g.lineWidth=w;g.lineJoin='round';g.beginPath();for(let i=0;i<=5;i++){const p=P[i*2%5];i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}
  g.fillStyle='#0b070a';g.beginPath();g.arc(0,0,152,0,TAU);g.fill();rim(152,8);
  P.forEach((p,i)=>{g.fillStyle='#0a0607';g.beginPath();g.arc(p[0],p[1],29,0,TAU);g.fill();g.strokeStyle='#f0c777';g.lineWidth=5;g.stroke();const z=g.createRadialGradient(p[0]-7,p[1]-8,1,p[0],p[1],23);z.addColorStop(0,'#fff');z.addColorStop(.35,`rgb(${COL[i]})`);z.addColorStop(1,`rgba(${COL[i]},.25)`);g.fillStyle=z;g.beginPath();g.arc(p[0],p[1],22,0,TAU);g.fill()});
  return c.md=k}
function sealAt(g,x,y,z,t,{open=0,look=0,crack=0,snap=0,a=1,gl=.5}={}){if(a<=0||z<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);if(gl)add(g,()=>glow(g,0,0,480*z,GOLD,gl));g.scale(z,z);g.drawImage(medal(),-360,-360);
  // mắt ở giữa: nhắm là một đường mi có gai, hé mở thì thấy tròng
  if(open>.01){const h=74*open;g.save();g.beginPath();g.moveTo(-118,0);g.quadraticCurveTo(0,-h*1.75,118,0);g.quadraticCurveTo(0,h*1.55,-118,0);g.fillStyle='#090002';g.fill();g.clip();g.save();g.translate(look*30,0);g.scale(.2,.2);g.rotate(t*.1);g.drawImage(VART.iris(),-600,-600);g.restore();g.fillStyle='#000';g.beginPath();g.ellipse(look*30,0,11,54,0,0,TAU);g.fill();g.restore();g.strokeStyle='#ffb066';g.lineWidth=4;g.beginPath();g.moveTo(-118,0);g.quadraticCurveTo(0,-h*1.75,118,0);g.quadraticCurveTo(0,h*1.55,-118,0);g.stroke();add(g,()=>glow(g,0,0,250,'255,90,40',.6*open))}
  else{g.strokeStyle='#c98f42';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(-112,-8);g.quadraticCurveTo(0,40,112,-8);g.stroke();for(let i=-4;i<=4;i++){const u=(i+4)/8,px=lerp(-104,104,u),py=-4+Math.sin(u*Math.PI)*21;g.lineWidth=4;g.beginPath();g.moveTo(px,py);g.lineTo(px+i*4,py+24);g.stroke()}
    for(const d of[-1,1])chain(g,[d*-150,-112],[d*150,112],{z:1.15,seed:40+d,hot:.15})}
  // hai sợi xích đứt đôi văng ra
  if(open>.01&&snap<1)for(const d of[-1,1])for(const e of[-1,1]){const u=eo(snap)*150;chain(g,[e*d*(34+u),e*(26+u*.8)+snap*snap*90],[e*d*(150+u*1.2),e*(112+u)+snap*snap*130],{z:1.15,seed:40+d,a:1-snap,j:9})}
  if(crack>0){g.save();g.beginPath();g.arc(0,0,304,0,TAU);g.clip();VCON.cracks(g,crack,1,0,0);g.restore()}g.restore()}
function sealAct(g,t){const s=t-T.shut;g.drawImage(VART.voidBg(),-30,-30,W+60,H+60);g.fillStyle='rgba(2,1,5,.45)';g.fillRect(-60,-60,W+120,H+120);
  // vết sẹo vàng còn lại trong hư không
  const sc=(1-seg(t,T.seal,T.seal+1));if(sc>0)add(g,()=>{const l=lerp(190,120,cl(s/1.7));for(const[w,a]of[[26,.2],[7,.6],[2,1]]){g.strokeStyle=`rgba(255,${w>9?180:240},${w>9?90:210},${a*sc})`;g.lineWidth=w;g.lineCap='round';g.beginPath();for(let i=0;i<=12;i++){const y=235+lerp(-l,l,i/12),x=450+(rn(i+5)-.5)*22;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}glow(g,450,235,190,GOLD,.5*sc)});
  if(s<1.6)add(g,()=>{for(let i=0;i<5;i++)ring(g,450,235,eo(cl(s/1.5-i*.07))*(800+i*70),i%2?'255,255,255':GOLD,30*(1-cl(s/1.5)),1-cl(s/1.5),.8)});
  // tàn dư: chữ và mắt xích trôi trong im lặng rồi bị gom về
  const k=io(seg(t,T.seal,T.stamp)),sp=t>=T.stamp;if(!sp){g.textAlign='center';for(let i=0;i<74;i++){const a=rn(i)*TAU+k*3.4+s*.05,d=(130+rn(i+1)*430)*(1-ei(k))*eo(cl(s*1.2+.2)),x=450+Math.cos(a)*d,y=235+Math.sin(a)*d*.78;g.save();g.translate(x,y);g.rotate(a+s*(rn(i+3)-.5)*2);const z=.4+rn(i+2)*.45;g.scale(z,z);g.globalAlpha=cl(s*2)*(.5+.5*rn(i+4));g.drawImage(tile(i%3?c.txt[i%c.txt.length]:'o'),-26,-26);g.restore()}
    circle(g,1,tick*(1+k*22),1-.2*k,lerp(1,.34,k),CX,lerp(CY,235,k));POST.forEach((p,i)=>{const b=-Math.PI/2+i*TAU/5+k*k*7,r=lerp(1,.34,k);orb(g,450+Math.cos(b)*372*r,lerp(CY,235,k)+Math.sin(b)*lerp(236,372,k)*r,i,1,1-.4*k)});add(g,()=>glow(g,450,235,40+230*ei(k),'255,240,205',ei(k)))}
  else{const u=t-T.stamp,z=.5*(1+1.5*Math.max(0,1-u*9))*(1+.05*Math.exp(-u*6)*Math.cos(u*34)),lift=io(seg(t,T.dawn-1,T.dawn+.3));add(g,()=>{for(let i=0;i<30;i++){const a=i*TAU/30+tick*.06*(i%2?1:-1),w=.012+rn(i)*.03;poly(g,[[450,235],[450+Math.cos(a-w)*760,235+Math.sin(a-w)*760],[450+Math.cos(a+w)*760,235+Math.sin(a+w)*760]],`rgba(255,220,150,${(.05+.3*Math.exp(-u*1.6))*(1-lift)})`)}});
    circle(g,1,tick,.35*(1-lift),1.02,450,250);sealAt(g,450,235-lift*60,z*(1-.3*lift),tick,{gl:.32+.7*Math.exp(-u*3)});
    if(t>T.name){const a=1-seg(t,T.dawn-.9,T.dawn-.3),S='PHONG ẤN',dx=[-206,-150,-92,-34,24,62,118,190];g.save();g.globalAlpha*=a;for(let i=0;i<S.length;i++){const q=eo((t-T.name-i*.09)/.2);if(q<=0||S[i]===' ')continue;g.save();g.translate(450+(i-3.5)*58,470);const z2=lerp(2.6,1,q);g.scale(z2,z2);g.globalAlpha*=q;g.textAlign='center';g.textBaseline='middle';g.font='800 62px '+VI;g.shadowColor='#ff8a2a';g.shadowBlur=26;const gr=g.createLinearGradient(0,-30,0,30);gr.addColorStop(0,'#fffbe8');gr.addColorStop(.5,'#ffd58a');gr.addColorStop(1,'#c5822f');g.fillStyle=gr;g.fillText(S[i],0,0);g.restore()}
      cap(g,'VORATH · KẺ NUỐT VẠN NGỮ',450,520,17,seg(t,T.name+.85,T.name+1.3),{f:VI,w:700,col:'#ffcf8a',ls:4});cap(g,c.n>=5?`Khoá bằng ${c.n} từ bạn đã gõ đúng trong trận này`:'Khoá bằng những từ bạn đã gõ đúng',450,547,14.5,seg(t,T.name+1.5,T.name+2),{w:500,col:'#e9dcc8'});g.restore()}}}

// ================= 7–8: trả lại vạn ngữ, Hư Môn =================
function dawnAct(g,t){const s=t-T.dawn,k=io(seg(s,0,2.4)),F=io(seg(t,T.forge-.5,T.forge+.8));g.fillStyle='#050208';g.fillRect(-60,-60,W+120,H+120);g.save();g.globalAlpha=k;g.drawImage(home(),-20,-20,W+40,H+40);g.restore();
  const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,`rgba(20,14,52,${.55*k})`);q.addColorStop(.55,`rgba(150,72,96,${.34*k})`);q.addColorStop(.82,`rgba(255,166,96,${.5*k})`);q.addColorStop(1,`rgba(255,232,190,${.6*k})`);g.fillStyle=q;g.fillRect(-60,-60,W+120,H+120);
  add(g,()=>{glow(g,450,640,520,'255,190,120',.6*k);for(let i=0;i<13;i++){const a=-Math.PI/2+(i-6)*.23+Math.sin(tick*.2+i)*.02;poly(g,[[450,660],[450+Math.cos(a-.03)*980,660+Math.sin(a-.03)*980],[450+Math.cos(a+.03)*980,660+Math.sin(a+.03)*980]],`rgba(255,232,180,${.1*k*(1-F)})`)}});
  // phiến ấn lùi xa thành một vì sao
  const m=io(seg(s,0,2));if(m<1)sealAt(g,450,lerp(175,86,m),lerp(.35,.02,m),tick,{gl:.8});add(g,()=>{const a=seg(s,1.2,2.2)*(1-F);glow(g,450,86,70+10*Math.sin(tick*3),'255,240,205',.9*a);for(const r of[0,Math.PI/2]){g.save();g.translate(450,86);g.rotate(r);poly(g,[[-70,0],[0,-2],[70,0],[0,2]],`rgba(255,250,235,${.9*a})`);g.restore()}});
  // từng từ bay về trời: vệt sáng → chữ → vì sao
  g.save();g.globalAlpha=1-F*.8;g.textAlign='center';g.textBaseline='middle';const N=54;for(let i=0;i<N;i++){const s0=1.1+rn(i+3)*4.6,u=(s-s0)/2.1;if(u<=0)continue;const a=lerp(-.25,Math.PI+.25,rn(i)),d=eo(u)*(170+rn(i+1)*430),x=450+Math.cos(a)*d,y=86+Math.sin(a)*d*.66+rn(i+5)*30-14,w=c.words[i%c.words.length],al=u<1?Math.min(1,u*5):1;
    if(u<1){add(g,()=>{const b=.17;g.strokeStyle=`rgba(255,232,184,${.6*(1-u)})`;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(lerp(x,450,b),lerp(y,86,b));g.stroke()})}
    const st=seg(u,1.1,1.6);if(st<1){g.font=`700 ${13+rn(i+2)*13}px "Chakra Petch",sans-serif`;g.shadowColor='#ff9a4a';g.shadowBlur=9;g.fillStyle=`rgba(${['255,246,222','255,220,150','200,238,255','255,206,222'][i%4]},${al*(1-st)})`;g.fillText(w,x,y);g.shadowBlur=0}if(st>0)add(g,()=>glow(g,x,y,8+4*Math.sin(tick*4+i),'255,244,220',st))}g.restore();
  // năm linh hồn cúi chào rồi tan vào ánh sáng
  for(let i=0;i<5;i++){const u=(t-T.bow-i*.62)/3;if(u<=0||u>=1)continue;const x=450+(i-2)*158+Math.sin(tick*1.4+i)*8,y=lerp(410,60,ei(u))-24*eo(cl(u*3)),a=Math.sin(cl(u*1.02)*Math.PI);add(g,()=>{glow(g,x,y,120,COL[i],.55*a);const q2=g.createLinearGradient(0,y,0,H);q2.addColorStop(0,`rgba(${COL[i]},${.3*a})`);q2.addColorStop(1,`rgba(${COL[i]},0)`);g.fillStyle=q2;g.fillRect(x-22,y,44,H-y)});soul(g,i,x,y,.4,.95*a)}
  ship(g,450,lerp(680,528,eo(seg(s,.6,2)))+90*F,.62);
  say('Những ngôn ngữ nó từng nuốt đã được trả lại bầu trời.',seg(s,2,2.6)*(1-seg(s,4.6,5)),{w:600,col:'#fff6e2'});say('Mỗi từ bạn nhớ là một ngôi sao không tắt.',seg(s,5.1,5.7)*(1-seg(s,7.4,7.9)),{w:700,col:'#fff3cf',gl:12});
  if(F>0){// mảnh cổng rèn thành Hư Môn
    g.fillStyle=`rgba(5,2,9,${.72*F})`;g.fillRect(-60,-60,W+120,H+120);const u=t-T.forge,k2=seg(u,0,2.3),out=t-T.ship,y=262;
    if(out<0){for(let i=0;i<46;i++){const at=rn(i)*.45,v=ei(seg(k2,at,at+.55));if(v>=1)continue;const a=rn(i+1)*TAU+v*3.2,d=lerp(420+rn(i+2)*280,20,v),x=450+Math.cos(a)*d,yy=y+Math.sin(a)*d*.8,r=(11+rn(i+3)*30)*(1-.7*v);g.save();g.globalAlpha=cl(k2*6)*F;g.translate(x,yy);g.rotate(a*2+u*3);poly(g,[[-r,-r*.4],[r*.5,-r*.8],[r,r*.3],[-r*.2,r*.7]],i%3?'#0b0710':'#241a2c','#ffd58a',2.2);g.restore()}
      add(g,()=>glow(g,450,y,60+260*ei(k2),'255,232,184',ei(k2)));VART.hole(g,450,y,70*eo(k2),tick,F);for(let i=0;i<5;i++){const a=tick*4+i*TAU/5,r=lerp(330,60,io(k2));orb(g,450+Math.cos(a)*r,y+Math.sin(a)*r*.45,i,F,.6)}}
    else{add(g,()=>{for(let i=0;i<26;i++){const a=i*TAU/26+tick*.12*(i%2?1:-1),w=.014+rn(i)*.03;poly(g,[[450,y],[450+Math.cos(a-w)*620,y+Math.sin(a-w)*620],[450+Math.cos(a+w)*620,y+Math.sin(a+w)*620]],`rgba(255,214,140,${.09+.25*Math.exp(-out*2)})`)}});
      const z=1+.5*Math.exp(-out*6);SHIPFX.draw(g,'x_vorath',450,y+Math.sin(tick*1.6)*6,225*z,tick,{});cap(g,'HƯ MÔN',450,474,50,seg(out,.35,.7),{w:800,col:'#ffe9bd',ls:lerp(26,9,eo(seg(out,.35,1.3))),gl:26});cap(g,'Rèn từ mảnh cánh cổng Vorath đã xé',450,518,17,seg(out,.9,1.4),{w:600,col:'#ffd9a0'})}}}

// ================= 9: vết nứt =================
function darkAct(g,t){const s=t-T.dark,o=eo(seg(t,T.eye,T.eye+.7))*(1-.97*bell(t,T.eye+1.05,T.eye+1.25)),lk=lerp(-1,1,io(seg(t,T.eye+.35,T.eye+.8)))*(1-io(seg(t,T.eye+1.12,T.eye+1.3)));g.fillStyle='#000';g.fillRect(-60,-60,W+120,H+120);g.save();g.globalAlpha=.5*seg(s,.5,2);g.drawImage(VART.voidBg(),0,0);g.restore();
  const a=io(seg(s,.5,1.9)),z=lerp(.4,.56,io(seg(s,.5,T.end-T.dark)));sealAt(g,450,296+Math.sin(tick*.9)*5,z,t,{a,gl:.16+.25*o,open:o,look:lk,snap:seg(t,T.eye,T.eye+.7),crack:.34*eo(seg(t,T.crack,T.crack+.25))+.24*eo(seg(t,T.crack+.75,T.crack+1))});
  g.fillStyle=`rgba(0,0,0,${1-a})`;g.fillRect(-60,-60,W+120,H+120);if(t>T.end-.2){g.fillStyle='#000';g.fillRect(-60,-60,W+120,H+120)}}

function effects(g){for(const f of c.fx){const u=f.t/f.d;add(g,()=>{
  if(f.k==='sp'){const d=f.s*eo(u);g.font=`700 ${f.z}px "Chakra Petch",sans-serif`;g.textAlign='center';g.fillStyle=`rgba(${f.c},${1-u})`;g.fillText(f.ch,f.x+Math.cos(f.a)*d,f.y+Math.sin(f.a)*d+u*u*60)}
  if(f.k==='land'){const p=POST[f.i];for(let i=0;i<3;i++)ring(g,p[0],p[1],eo(cl(u*1.3-i*.12))*(120+i*36),i%2?'255,255,255':COL[f.i],8*(1-u),1-u)}
  if(f.k==='gain')for(let i=0;i<3;i++)ring(g,450,535,lerp(150-i*24,20,eo(u)),COL[f.i],6*(1-u)+1,1-u,.6);
  if(f.k==='wave')for(let i=0;i<6;i++){const q=cl(u*1.35-i*.08);if(q>0)ring(g,450,235,60+eo(q)*860,i%2?'255,255,255':f.g?GOLD:'255,110,60',14*(1-q),.85*(1-q),.82)}
  if(f.k==='clamp'){for(let i=0;i<4;i++)ring(g,f.x,f.y,eo(cl(u*1.35-i*.1))*(250+i*50),i%2?'255,255,255':GOLD,13*(1-u),1-u);glow(g,f.x,f.y,260*(1-u)+20,'255,220,150',1-u);for(let i=0;i<14;i++){const a=i*TAU/14,r0=40+eo(u)*170;g.strokeStyle=`rgba(255,240,205,${1-u})`;g.lineWidth=4*(1-u);g.beginPath();g.moveTo(f.x+Math.cos(a)*r0,f.y+Math.sin(a)*r0);g.lineTo(f.x+Math.cos(a)*(r0+60*(1-u)),f.y+Math.sin(a)*(r0+60*(1-u)));g.stroke()}}
  if(f.k==='shot'){const y0=505,x=lerp(450,f.x,eo(u*1.6)),y=lerp(y0,f.y,eo(u*1.6));for(const[w,a]of[[20,.4],[6,1]]){g.strokeStyle=`rgba(${w>9?'255,196,110':'255,255,245'},${a*(1-u)})`;g.lineWidth=w*(1-u);g.lineCap='round';g.beginPath();g.moveTo(450,y0);g.lineTo(x,y);g.stroke()}glow(g,x,y,56,'255,240,205',1-u)}})}}
function draw(g){if(!c)return;const t=c.t;c.sub=[];
  if(t>=T.burst&&!c.snap&&t<T.burst+1){const s=mk(W,H),k=c.t;c.snap=s[0];c.t=T.burst-.6;s[1].fillRect(0,0,W,H);eyeAct(s[1],c.t);c.t=k}
  // máy quay: áp sát lúc dồn lực, nghiêng theo cú giật
  g.save();let z=1,fx=450,fy=300,r=0;if(t>=T.burst&&t<T.shut){z=lerp(1.16,1,eo(seg(t,T.burst,T.burst+1.6)))+.05*bell(t,T.roar-.3,T.roar+1.8)+.02*c.hit;const q=io(seg(t,T.charge+.2,T.dash))*(1-seg(t,T.dash,T.dash+.25));z+=.24*q;fy=lerp(300,400,q);const e=io(seg(t,T.grab-.3,T.grab+.6));z+=.2*e;fy=lerp(fy,250,e);r=(calm?.3:1)*(Math.sin(tick*2.2)*.012*(holding()?1:.4)+c.yank*.035*Math.sin(tick*17))}
  else if(t>=T.stamp&&t<T.dawn)z=1+.03*seg(t,T.stamp,T.dawn);
  if(z!==1||r){g.translate(450,300);g.rotate(r);g.scale(z*(1+Math.abs(r)*1.2),z*(1+Math.abs(r)*1.2));g.translate(-450,-lerp(300,cl(fy,300/z,600-300/z),1))}
  (t<T.burst?eyeAct:t<T.shut?giantAct:t<T.dawn?sealAct:t<T.dark?dawnAct:darkAct)(g,t);effects(g);g.restore();
  // khung hình chết ngay lúc chém: rút màu, tối viền, chỉ còn vệt chém
  if(t>=T.slash&&t<T.split){const s=t-T.slash;g.save();if(s<.09&&!calm){g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(-60,-60,W+120,H+120)}else{g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(-60,-60,W+120,H+120);g.globalCompositeOperation='multiply';const q=g.createRadialGradient(450,260,120,450,300,560);q.addColorStop(0,'#d8d2c8');q.addColorStop(1,'#141014');g.fillStyle=q;g.fillRect(-60,-60,W+120,H+120)}g.restore();add(g,()=>{const l=eo(s/.12);for(const[w,a]of[[24,.35],[7,1]]){g.strokeStyle=`rgba(255,250,236,${a})`;g.lineWidth=w*(1-.55*seg(s,.2,1));g.beginPath();g.moveTo(463,620);g.lineTo(lerp(463,434,l),lerp(620,-20,l));g.stroke()}})}
  // hai dải đen kiểu phim
  const L=36*io(seg(t,.2,1.2));g.fillStyle='#000';g.fillRect(-60,-60,W+120,60+L);g.fillRect(-60,H-L,W+120,60+L);c.sub.forEach(([s,a,o])=>cap(g,s,450,H-17,18,a,o));
  if(c.seen&&!holding()&&t>.8&&t<T.dark){g.textAlign='right';g.textBaseline='alphabetic';g.font='600 13px '+VI;g.fillStyle='rgba(240,230,255,.62)';g.fillText(t<T.lock-.6?'Enter hoặc chạm để tới đoạn khoá ấn':'Enter hoặc chạm để bỏ qua',W-16,23)}}
cv.addEventListener('pointerdown',()=>{if(playing&&c)skip()});
return{start,stop,update,draw,submit,skip,song,holding,peek:()=>c,T,CH}})();
