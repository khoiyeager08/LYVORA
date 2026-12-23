// ===== The Puppeteer · Kẻ điều khiển =====
// Cắt hết dây -> lộ lõi -> gõ từ trên ngực boss. Hết giờ còn dây -> Marionette Protocol.
// Mỗi dây cắt được là của người chơi: đủ 3 dây thì điều khiển một con rối đồng minh, gõ từ của nó để đánh ngược boss.
// Kéo Co: giằng dây với boss bằng chuỗi từ. Màn Kịch: nhớ thứ tự 3 con rối được rọi đèn rồi gõ lại đúng thứ tự.
const PUPB={easy:{pull:.055,play:22},normal:{pull:.075,play:17},hard:{pull:.1,play:14},ultra:{pull:.11,play:13}};
const BOSS_PUPPET={id:5,n:'The Puppeteer',t:'Kẻ điều khiển',pu:true};
// trong module, G / b / P / RG / SH là trạng thái riêng của boss; lấy dữ liệu game qua các hàm này
function pupGame(){return G}
function pupShip(){return SH}
function pupShots(){return B}
function pupTick(){return tick}
const PUP=(()=>{
const W=900,H=600,WALL=538,BY=178;

const TAU=Math.PI*2,K=3,R=(a,c)=>a+Math.random()*(c-a),lerp=(a,c,t)=>a+(c-a)*t,cl=(v,a=0,c=1)=>Math.max(a,Math.min(c,v)),ease=t=>(t=cl(t))<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eo=t=>1-Math.pow(1-cl(t),3);
/* ---------- sprite helpers ---------- */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const poly=(g,p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const ln=(g,a,b,c,w=1.2)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
const lg=(g,x0,y0,x1,y1,s)=>{const r=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>r.addColorStop(i/(s.length-1),c));return r};
const mir=(g,w,fn)=>{fn();g.save();g.translate(w,0);g.scale(-1,1);fn();g.restore()};
const glow=(c,x,y,r,c0,c1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
function pix(c,g){const w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
 const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]===255,o=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x+1,y)||A(x-1,y)||A(x,y+1)||A(x,y-1)))o.push((y*w+x)*4);
 o.forEach(i=>{d[i]=10;d[i+1]=2;d[i+2]=6;d[i+3]=255});g.putImageData(im,0,0);return c}
function mkBody(v){const[c,g]=mk(72,84);
 poly(g,[[26,36],[46,36],[60,52],[70,83],[2,83],[12,52]],lg(g,0,36,0,84,['#2a1530','#150a1a','#07030a']));
 poly(g,[[30,40],[42,40],[46,83],[26,83]],lg(g,0,40,0,84,['#5a0c1c','#2a0610','#0a0206']));
 poly(g,[[34,46],[38,46],[40,58],[36,67],[32,58]],'#a01828');poly(g,[[35,48],[37,48],[38,57],[36,62],[34,57]],'#e8d8e8');g.fillStyle='#c8b8d8';for(let y=70;y<82;y+=4)g.fillRect(35,y,2,2);
 if(v>0){g.strokeStyle='#e0182d';g.lineWidth=1;for(let i=0;i<5;i++){g.beginPath();g.moveTo(36,60+i*4);g.lineTo(28-i*2,66+i*3+v*2);g.moveTo(36,60+i*4);g.lineTo(44+i*2,66+i*3+v*2);g.stroke()}}
 mir(g,72,()=>{poly(g,[[24,38],[14,52],[4,78],[8,83],[10,70],[16,82],[18,62],[26,50]],lg(g,4,40,26,80,['#b0a0c0','#5a4a6a','#1a0d22']));ln(g,[26,42],[18,80],'rgba(200,180,220,.45)',1);ln(g,[10,60],[5,82],'rgba(200,180,220,.5)',1);
  poly(g,[[34,34],[24,32],[14,36],[6,46],[12,44],[10,52],[18,46],[16,54],[26,44],[34,44]],lg(g,6,32,34,54,['#c8b8d8','#7a6a8c','#2a1a38']));
  poly(g,[[31,13],[25,17],[23,32],[20,50],[24,45],[26,58],[28,40],[31,28]],lg(g,20,12,31,58,['#eee6f6','#a898b8','#4a3a5a']));ln(g,[27,18],[23,48],'rgba(255,255,255,.6)',1);
  if(v>0)poly(g,[[24,20],[16,24],[8,40],[14,36],[12,50],[20,36]],'#8a7a9c');
  poly(g,[[30,38],[24,27],[28,40]],'#2a1830')});
 const fc=[[36,16],[42,20],[43,32],[40,42],[36,47],[32,42],[29,32],[30,20]];
 poly(g,fc,v<2?lg(g,0,16,0,47,['#ddd2e4','#8a7e98']):'#06020a');
 if(v<2){poly(g,[[31,25],[35,26],[34,31],[31,29]],'#05020a');poly(g,[[41,25],[37,26],[38,31],[41,29]],'#05020a');ln(g,[30,33],[33,43],'#8a7e98',1);ln(g,[42,33],[39,43],'#8a7e98',1);ln(g,[36,30],[36,35],'#6a5e78',1)}
 if(v===0){// mặt nạ sứ cười
  const M=[[36,15],[43,19],[44,31],[41,42],[36,47],[31,42],[28,31],[29,19]];poly(g,M,lg(g,0,15,0,47,['#ffffff','#efe6ee','#b8a8c0']));g.strokeStyle='#5a4a6a';g.lineWidth=.8;g.beginPath();M.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();
  g.strokeStyle='#14040c';g.lineWidth=2;g.beginPath();g.arc(33,29,2.6,Math.PI*1.05,Math.PI*1.95);g.stroke();g.beginPath();g.arc(39.5,29,2.6,Math.PI*1.05,Math.PI*1.95);g.stroke();
  g.strokeStyle='#c01028';g.lineWidth=2;g.beginPath();g.arc(36.2,34.5,5.8,.12*Math.PI,.88*Math.PI);g.stroke();g.fillStyle='#e0304a';g.fillRect(29.5,33,3,2);g.fillRect(40,33,3,2);poly(g,[[36,17],[37.5,21],[36,24],[34.5,21]],'#c01028')}
 if(v===1){g.strokeStyle='#e0182d';g.lineWidth=1;g.beginPath();g.moveTo(36,16);g.lineTo(34,26);g.lineTo(38,33);g.lineTo(35,40);g.moveTo(41,22);g.lineTo(38,28);g.stroke();poly(g,[[41,17],[44,22],[43,30],[39,27],[40,21]],'#05020a');poly(g,[[31,37],[41,37],[40,46],[32,46]],'#05020a');g.strokeStyle='#ff2a48';g.lineWidth=.9;g.beginPath();g.moveTo(31,18);g.lineTo(33,24);g.lineTo(30,30);g.moveTo(39,27);g.lineTo(36,31);g.lineTo(37,36);g.stroke();g.fillStyle='#eee';for(let x=32;x<41;x+=2){g.fillRect(x,37,1,3);g.fillRect(x,43,1,3)}}
 if(v===2){g.strokeStyle='#3a2a48';g.lineWidth=1;g.beginPath();g.moveTo(30,22);g.lineTo(34,26);g.moveTo(42,22);g.lineTo(38,26);g.moveTo(31,34);g.lineTo(33,40);g.moveTo(41,34);g.lineTo(39,40);g.stroke();g.fillStyle='#eee';for(let x=31;x<42;x+=2){poly(g,[[x,40],[x+1,40],[x+.5,46+(x%4)]],'#eee');poly(g,[[x,47],[x+1,47],[x+.5,43-(x%3)]],'#eee')}}
 poly(g,[[26,15],[26,7],[30,12],[32,3],[34,11],[36,0],[38,11],[40,3],[42,12],[46,7],[46,15]],lg(g,0,0,0,15,['#e6dcee','#8a7a9c']));poly(g,[[26,14],[46,14],[46,17],[26,17]],'#6a5a7c');g.fillStyle='#e0182d';g.fillRect(35,14,2,3);
 g.globalCompositeOperation='destination-out';for(let x=1;x<71;x+=7)poly(g,[[x,84],[x+3.5,76+((x*7)%7)],[x+7,84]],'#000');g.globalCompositeOperation='source-over';return pix(c,g)}
const whiteOf=src=>{const[c,g]=mk(72,84);g.drawImage(src,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,72,84);return c};
const SPR=[0,1,2].map(mkBody),SPW=SPR.map(whiteOf),KB=2.5,SUIT=['#3a2a48','#4a1a28','#2a3048','#3a2830','#2a2a3a'];

const POSES={rest:[-85,25,85,25],wide:[-185,-55,185,-55],up:[-75,-130,75,-130],yank:[-62,105,62,105],hang:[-58,80,58,80],hi:[-85,25,70,-180]};
const SH={x:450,y:WALL-36,lift:0,dx:0,fl:0},P=[],RG=[],rocks=[];
let b,G,tick=0,last=0,wc,wg,tc,tg;
const COLS=['#e0182d','#ff3a4a','#c01040','#ff5a3a','#d02060'];
function init(){
  b={x:450,y:BY,hp:100,phase:1,flash:0,pl:[-58,80,58,80],pt:'hang',ps:8,ptT:0,lift:0,mode:'enter',t:0,dt:0,tips:[[],[]],hand:{x:0,y:0}};
  G={str:[],core:null,cyc:0,cycMax:24,vuln:0,vmax:9,sh:0,shake:0,flash:0,cast:{t:9},us:null,ud:null,st:null,rot:0,warp:0,cd:10,shx:0,shy:0,shr:0,curtain:1,hs:0,zoom:0,chroma:0,crt:0,cr:[],own:0,ally:null,tug:null,play:null,sp:9,spLast:'',jit:{x:0,y:0,r:0,t:0}};
  P.length=RG.length=rocks.length=0;Object.assign(SH,{lift:0,dx:0,fl:0})}
const snd=n=>SFX.play(n);
const spark=(x,y,n,col,sp=220,sz=3,g=320)=>{for(let i=0;i<n&&P.length<700;i++){const a=R(0,TAU),v=R(.2,1)*sp;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.2,l:R(.5,1.3),c:col,s:Math.max(2,sz*R(.6,1.4)|0),g})}};
const ring=(x,y,max,col,w=4,sp=1.6,fl=.4)=>RG.push({x,y,r:4,max,col,w,t:0,sp,fl});
const slotPos=n=>Array.from({length:n},(_,i)=>({x:n===1?450:100+i*(700/(n-1)),y:342+Math.sin(i*2.1+1)*22+(i%2)*12}));
function cast(n,s,c){G.cast={t:0,n,s,c}}
/* ---------- từ vựng lấy từ Unit đang chơi ---------- */
function pickWords(n,avoid){
  const pool=pupGame().pool.slice().sort(()=>Math.random()-.5),out=[],seen=new Set((avoid||[]).concat(G.ally?[G.ally.v.keys[0]]:[])),
    take=ok=>{for(const v of pool){if(out.length>=n)return;if(!seen.has(v.keys[0])&&ok(v)){out.push(v);seen.add(v.keys[0])}}};
  take(v=>v.len<=14&&!(pupGame().boss.pu.used||[]).includes(v.en));take(v=>v.len<=14);take(()=>true);
  const u=pupGame().boss.pu;u.used=(u.used||[]).concat(out.map(v=>v.en)).slice(-14);return out}
/* ---------- dây / vòng ---------- */
function startCycle(){const n=b.phase+2,sl=slotPos(n),words=pickWords(n),D=dif();G.str=[];G.vuln=0;
  words.forEach((v,i)=>{const nl=Math.ceil(words.length/2),left=i<nl,k=left?i:i-nl,m=left?nl:words.length-nl;
    G.str.push({v,h:hint(v.en,PHR[b.phase-1]),slot:i,x:sl[i].x,y:sl[i].y-70,snap:0,grow:-i*.12,seed:R(0,9),flash:0,fall:0,vy:0,col:COLS[i%5],type:(i+b.phase)%3,side:left?0:1,fi:m===1?2:Math.round(k*4/(m-1))})});
  G.cycMax=G.cyc=n*PHL[b.phase-1]*D.bossT*.7;pupGame().boss.cur=null;b.mode='strings';snd('pu_weave')}
function snapStr(s){if(s.snap)return;s.snap=.001;s.vy=-60;spark(s.mx||s.x,s.my||s.y-60,26,'#e8dcec',240,3);spark(s.x,s.y,12,s.col,160,3);ring(s.mx||s.x,s.my||s.y-60,60,'rgba(255,230,170,.8)',3);G.shake=Math.max(G.shake,.22);snd('pu_snap')}
// lõi dùng đúng bảng câu hỏi chung của boss (gb.cur, gb.t, gb.limit)
function newCore(){const gb=pupGame().boss,v=pickWords(1,gb.cur?[gb.cur.v.keys[0]]:[])[0];gb.cur={v,h:hint(v.en,PHR[b.phase-1])}}
function openShield(){b.mode='vuln';G.vuln=G.vmax=Math.max(9,PHL[b.phase-1]*dif().bossT*1.2);newCore();const gb=pupGame().boss;gb.t=gb.limit=G.vmax;spark(b.x,b.y,90,'#ff6a7a',420,4);spark(b.x,b.y,60,'#c8b8d8',300,3);ring(b.x,b.y,300,'rgba(255,200,120,.9)',6,2);ring(b.x,b.y,200,'rgba(255,80,100,.7)',4,2.4);G.shake=1;G.flash=.5;b.pt='wide';b.ps=12;b.ptT=.9;snd('pu_break');
  }
function setPhase(n){const gb=pupGame().boss;G.tug=G.play=null;G.sp=[6,7,15][n-1];gb.phase=b.phase=n;b.mode='strings';b.curtain=0;G.curtain=0;b.lift=0;b.pt='rest';b.ps=6;G.us=G.ud=G.st=null;G.rot=G.warp=0;G.sh=1;SH.lift=0;SH.dx=0;P.length=0;startCycle();G.cd=[8,5,3][n-1];G.udDone=false;G.shake=.8;
  }
function checkPhase(){const h=pupGame().boss.hp;if(h<=0){pupGame().boss.cur=null;return}if(h<=35&&b.phase<3)setPhase(3);else if(h<=70&&b.phase<2)setPhase(2)}
/* ---------- skills ---------- */
const pal=()=>PUPB[pupGame().diff]||PUPB.normal;
function shotAt(){const g=pupGame(),sh=pupShip();pupShots().push({x:sh.x,y:sh.y-26,t:g.boss,tr:[]});g.rec=1;g.mz=.12}
function dmg(d){const g=pupGame(),gb=g.boss;gb.hp=Math.max(0,gb.hp-d*ABL.bossMul());if(gb.hp<1e-6)gb.hp=0;float('-'+Math.round(d*ABL.bossMul())+' HP boss',gb.x,gb.y+90,'#ffe27a');const q=b.phase;checkPhase();return gb.hp<=0||b.phase!==q}
function heartLost(){const g=pupGame();if(ABL.guard())return false;g.hearts--;g.combo=0;g.flash=1;SH.fl=1;boom(SH.x,SH.y,true);float('-1 máu',SH.x,SH.y-50,'#ff6b6b');hud();if(g.hearts<=0&&!ABL.revive()){draw();finish(false);return true}return false}
function release(){const gb=pupGame().boss;G.tug=G.play=null;SH.lift=SH.dx=0;b.lift=0;b.pt='rest';b.ps=6;gb.cur=null;inp.value='';inp.placeholder='Gõ từ để cắt dây rồi nhấn Enter';b.mode='strings';G.cyc=Math.max(G.cyc,G.cycMax*.55);G.sp=[13,12,12][b.phase-1]*dif().bossA}
/* KÉO CO: p từ -1 (boss kéo được thuyền) tới 1 (kéo ngã boss) */
function castTug(){if(b.mode!=='strings')return;b.mode='tug';G.tug={t:0,p:0,pv:0,st:'on',e:0,n:0,jerk:0};tugWord();b.pt='hi';b.ps=6;inp.value='';inp.placeholder='Gõ từ để giật dây về phía mình!';G.shake=.8;snd('pu_tug')}
function tugWord(){const gb=pupGame().boss,v=pickWords(1,gb.cur?[gb.cur.v.keys[0]]:[])[0];gb.cur={v,h:hint(v.en,PHR[b.phase-1]*.6+.2)}}
function tugUpd(dt){const s=G.tug,gb=pupGame().boss;s.t+=dt;s.jerk=Math.max(0,s.jerk-dt*2.5);
  if(s.st==='on'){s.p-=pal().pull*(1+.25*(b.phase-1))*Math.pow(.72,s.n)*dt*(s.t<1?0:1);   // mỗi từ đúng làm boss mệt dần, không giằng co mãi
    if(s.p<=-1){s.st='lose';s.e=0;miss(gb.cur&&gb.cur.v);gb.cur=null;b.pt='up';b.ps=20;snd('pu_charge')}}
  else s.e+=dt;
  s.pv+=(s.p-s.pv)*Math.min(1,dt*9);
  if(s.st==='on'){SH.lift=Math.min(0,s.pv*86);SH.dx=Math.sin(tick*23)*(3+5*Math.max(0,-s.pv));b.lift=Math.max(0,s.pv)*26;G.shake=Math.max(G.shake,.12+.25*Math.abs(s.pv))}
  gb.t=(s.pv+1)/2*(gb.limit=10);
  if(s.st==='lose'){SH.lift=s.e<.5?-86-70*eo(s.e/.5):-156*(1-ease((s.e-.5)/.12));if(s.e>=.62&&!s.hit){s.hit=1;SH.lift=0;G.shake=1.8;G.flash=.7;G.crt=1;spark(SH.x,WALL,70,'#ff8a5a',420,4,600);ring(SH.x,WALL,420,'rgba(255,80,100,.9)',9,1.8);snd('pu_slam');if(heartLost())return}if(s.e>1.4)release()}
  if(s.st==='win'){b.lift=s.e<.25?26+70*ease(s.e/.25):96*(1-eo((s.e-.25)/.9));if(s.e>=.25&&!s.hit){s.hit=1;G.shake=1.6;G.flash=.6;G.chroma=1;spark(b.x,b.y+90,90,'#ffd88a',460,4,500);ring(b.x,b.y+90,460,'rgba(255,220,140,.95)',9,1.8);snd('pu_break');shotAt();if(dmg(9)){return}}if(s.e>1.25)release()}}
/* MÀN KỊCH */
const PX3=[180,450,720];
function castPlay(){if(b.mode!=='strings')return;const w=pickWords(3);if(w.length<3)return;b.mode='play';const ord=[0,1,2].sort(()=>Math.random()-.5);
  G.play={t:0,st:'show',i:0,ord,T:pal().play,left:pal().play,bad:0,L:w.map((v,i)=>({v,h:hint(v.en,PHR[b.phase-1]*.5+.25),slot:i,x:PX3[i],y:322,snap:0,grow:1,seed:R(0,9),flash:0,fall:0,vy:0,col:COLS[i],type:i,done:0,lit:0}))};
  inp.value='';inp.placeholder='Nhớ thứ tự đèn rọi...';b.pt='wide';b.ps=6;snd('pu_play')}
const SHOW=1.15,OPEN=.8;
function playUpd(dt){const s=G.play;s.t+=dt;s.bad=Math.max(0,s.bad-dt*2);s.L.forEach(o=>{if(o.done)o.done+=dt});
  if(s.st==='show'){const k=Math.floor((s.t-OPEN)/SHOW);s.L.forEach((o,i)=>o.lit+=((k>=0&&k<3&&s.ord[k]===i?1:0)-o.lit)*Math.min(1,dt*12));if(k!==s.k&&k>=0&&k<3){s.k=k;snd('pu_spot')}if(k>=3){s.st='in';inp.placeholder='Gõ 3 từ theo đúng thứ tự đèn!';inp.value=''}}
  else if(s.st==='in'){s.L.forEach(o=>o.lit+=(1-o.lit)*Math.min(1,dt*8));s.left-=dt;if(s.left<=0){s.st='lose';s.e=0;s.L.forEach(o=>o.done||miss(o.v));G.shake=1.4;G.flash=.5;snd('pu_slam');if(heartLost())return}}
  else{s.e+=dt;if(s.e>1){const w=s.st==='win';release();if(w){G.str.forEach(o=>{if(!o.snap){o.snap=1;o.fall=80}});openShield()}}}}
function playSubmit(v){const s=G.play;if(s.st!=='in'){inp.value='';return true}const o=s.L.find(o=>!o.done&&o.v.keys.includes(v));if(!o)return false;
  if(s.L[s.ord[s.i]]!==o){inp.value='';s.bad=1;s.left-=3;s.i=0;s.L.forEach(q=>q.done=0);const g=pupGame();g.combo=0;g.boss.wrong++;hud();G.shake=.7;float('Sai thứ tự! Diễn lại từ đầu',450,262,'#ff9aa8');snd('pu_wrong');return true}
  inp.value='';o.done=.001;s.i++;reward();spark(o.x,o.y+10,40,'#ffe2a0',260,3);ring(o.x,o.y+10,120,'rgba(255,226,150,.9)',4,2);snd('pu_snap');if(s.i>=3){s.st='win';s.e=0;G.flash=.4;snd('pu_break')}return true}
/* RỐI ĐỒNG MINH */
function own(n=1){if(G.ally)return;G.own=Math.min(3,G.own+n);if(G.own>=3){const v=pickWords(1,G.str.map(s=>s.v.keys[0]))[0];if(!v)return;G.own=0;G.ally={v,h:hint(v.en,PHR[b.phase-1]*.6+.2),t:0,st:'idle',e:0,slot:2,seed:3};snd('pu_ally');float('Bạn điều khiển được một con rối!',330,470,'#9ff5ff')}}
function allyUpd(dt){const a=G.ally;if(!a)return;a.t+=dt;if(a.st==='go'){a.e+=dt;if(a.e>=.55&&!a.hit){a.hit=1;G.shake=1.5;G.flash=.5;G.chroma=1;G.hs=.06;spark(b.x,b.y,110,'#9ff5ff',480,4);spark(b.x,b.y,50,'#fff',340,3);ring(b.x,b.y,420,'rgba(150,240,255,.95)',9,1.9);snd('pu_break');shotAt();dmg(7)}if(a.e>=1.05)G.ally=null}}

function castUS(){if(b.mode!=='strings'&&b.mode!=='vuln'||G.us||G.ud)return;const seg=[];let sum=0;
 while(sum<10.5){const r=Math.random(),s=r<.25?{k:'tremor',d:R(1.4,3),a:R(10,16),m:'d'}:r<.55?{k:'sway',d:R(1.2,2.4),a:R(26,36),m:'h'}:{k:'jolt',d:R(.35,.7),a:R(55,80),m:Math.random()<.5?'v':'d'};seg.push(s);sum+=s.d}
 G.us={t:0,seg,sum,q:0};snd('pu_quake');b.pt='wide';b.ps=2.2;b.ptT=0}
function castUD(){if(b.mode!=='strings'&&b.mode!=='vuln'||G.us||G.ud)return;snd('pu_flip');G.ud={t:0,T1:1.6,T2:2.9,T3:2.9+8,T4:2.9+9.3,ev:[2.2,3.4,4.8,10.7].map(t=>({t,done:0})),pose:0};b.pt='hi';b.ps=3}
function shuffle(){const a=G.str.filter(s=>!s.snap);if(a.length<2)return;const sl=a.map(s=>s.slot);let o;do o=[...sl].sort(()=>Math.random()-.5);while(o.every((v,i)=>v===sl[i]));a.forEach((s,i)=>{s.slot=o[i];s.flash=1});ring(450,330,420,'rgba(255,255,255,.5)',3,2.5);G.shake=Math.max(G.shake,.2)}

function startStrike(){if(b.mode!=='strings')return;b.mode='strike';G.st={t:0,hit:0};G.us=G.ud=null;G.rot=G.warp=0;G.str.forEach(s=>{s.panic=1;if(!s.snap)miss(s.v)});b.pt='up';b.ps=4;snd('pu_charge');}
// trả true nếu trận đấu kết thúc (hết máu)
function slam(){const g=pupGame(),hit=!ABL.guard();snd('pu_slam');SH.fl=hit?1:0;G.shake=2.6;G.flash=1;G.crt=1;G.chroma=1;G.hs=.14;G.zoom=.14;
  spark(SH.x,WALL,120,'#ff8a5a',520,5,700);spark(SH.x,WALL,80,'#fff',380,3,500);ring(SH.x,WALL,900,'rgba(255,255,255,.9)',14,1.3,1);ring(SH.x,WALL,360,'rgba(255,70,90,.9)',8,2);ring(SH.x,WALL,220,'rgba(160,230,255,.9)',4,2.6);spark(SH.x,SH.y,70,'#ff4a5a',420,4);spark(SH.x,SH.y,40,'#e8dcec',300,3);G.str.forEach(snapStr);
  if(!hit)return false;g.hearts--;g.combo=0;g.flash=1;float('-1 máu',SH.x,SH.y-50,'#ff6b6b');hud();if(g.hearts<=0&&!ABL.revive()){draw();finish(false);return true}return false}
function strikeUpd(dt){const s=G.st,t=(s.t+=dt);if(t<1.9)G.shake=Math.max(G.shake,t*.4);if(t<1.9)for(let i=0;i<3;i++){const a=R(0,TAU),d=R(130,280);P.push({x:b.x+Math.cos(a)*d,y:b.y+10+Math.sin(a)*d,vx:-Math.cos(a)*d*1.7,vy:-Math.sin(a)*d*1.7,l:.55,c:i%2?'#e0182d':'#c8b8d8',s:3,g:0})}
  if(t<1){b.pt='up'}
  else if(t<1.9){SH.lift=-120*eo((t-1)/.5);SH.dx=Math.sin(t*16)*14*Math.min(1,(1.9-t)*2);b.pt=Math.floor(t*4.5)%2?'up':'wide';b.ps=9}
  else if(t<2){b.pt='yank';b.ps=40;SH.lift=-120*(1-ease((t-1.9)/.1));SH.dx*=.5}
  else{if(!s.hit){s.hit=1;SH.lift=0;SH.dx=0;if(slam())return}b.pt='rest';b.ps=5}
  if(t>3.2){SH.lift=0;SH.dx=0;startCycle();}}
/* ---------- đồng hồ chiêu (giống Null Overlord: chiêu hồi theo thời gian, không phụ thuộc câu trả lời) ----------
   Phase 1-2: Unstable Stage. Phase 3: lần đầu bắt buộc Upside Down, sau đó chia đều 50% hai chiêu. */
const REST=[14,11,9];
function skillClock(dt){
  if(b.mode!=='strings'&&b.mode!=='vuln'||G.us||G.ud)return;
  if((G.cd-=dt)>0)return;
  const ud=b.phase===3&&(!G.udDone||Math.random()<.5);if(ud)G.udDone=true;
  G.cd=REST[b.phase-1]*dif().bossA;(ud?castUD:castUS)()}
// Kéo Co / Màn Kịch chạy đồng hồ riêng, chỉ khi đang cắt dây và sân khấu không rung / lộn ngược
function specialClock(dt){if(b.mode!=='strings'||G.us||G.ud||G.str.some(s=>s.grow<.9))return;if((G.sp-=dt)>0)return;
  const k=b.phase===1?'tug':G.spLast==='tug'?'play':G.spLast==='play'?'tug':Math.random()<.5?'tug':'play';G.spLast=k;G.sp=12;(k==='tug'?castTug:castPlay)()}
/* ---------- luật chơi (gọi từ bossUpdate) ---------- */
function update(gb,dt){
  if(b.mode==='enter'){b.phase=gb.phase;startCycle();G.cd=[8,5,3][b.phase-1];G.sp=[5,8,16][b.phase-1];G.udDone=false;G.curtain=0}
  const g=pupGame(),frozen=g.ab&&(g.ab.act.freeze>0||g.ab.act.rewind>0);
  if(!frozen){skillClock(dt);specialClock(dt)}allyUpd(dt);if(gb.hp<=0)return;
  if(b.mode==='tug'){tugUpd(dt);return}if(b.mode==='play'){playUpd(dt);return}
  if(b.mode==='strings'){if(!frozen)G.cyc-=dt;
    if(G.str.length&&G.str.every(s=>s.snap>.35))openShield();else if(G.cyc<=0&&G.str.some(s=>!s.snap))startStrike()}
  else if(b.mode==='vuln'){if(!frozen)G.vuln-=dt;gb.t=G.vuln;if(G.vuln<=0){miss(gb.cur&&gb.cur.v);startCycle();spark(b.x,b.y,40,'#ff6a7a',200,3)}}
  else if(b.mode==='strike')strikeUpd(dt)}
function reward(){const g=pupGame();g.combo++;g.maxCombo=Math.max(g.maxCombo,g.combo);const p=15*mult();g.score+=p;gainXP(p);hud()}
function submit(v){
  const g=pupGame(),gb=g.boss;if(gb.intro>0||gb.hp<=0||gb.dead)return;
  if(b.mode==='strings'){const s=G.str.find(o=>!o.snap&&o.grow>.3&&o.v.keys.includes(v));if(s){inp.value='';snapStr(s);own();reward();return}}
  else if(b.mode==='tug'){const s=G.tug;if(s.st!=='on'){inp.value='';return}if(gb.cur&&gb.cur.v.keys.includes(v)){inp.value='';reward();pullTug();return}s.p-=.08}
  else if(b.mode==='play'){if(playSubmit(v))return}
  else if(b.mode==='vuln'&&gb.cur&&gb.cur.v.keys.includes(v)){inp.value='';const sh=pupShip();pupShots().push({x:sh.x,y:sh.y-26,t:gb,tr:[]});g.rec=1;g.mz=.12;
    gb.hp=Math.max(0,gb.hp-100/gb.Q*ABL.bossMul());if(gb.hp<1e-6)gb.hp=0;gb.qi++;g.kills++;reward();if(gb.hp>0){newCore();checkPhase()}else gb.cur=null;return}
  if((b.mode==='strings'||b.mode==='vuln')&&G.ally&&G.ally.st==='idle'&&G.ally.v.keys.includes(v)){inp.value='';G.ally.st='go';G.ally.e=0;reward();snd('pu_dash');return}
  g.combo=0;gb.wrong++;hud();inp.classList.remove('bad');void inp.offsetWidth;inp.classList.add('bad');inp.select()}
function pullTug(){const s=G.tug;s.n++;s.p+=.42;s.jerk=1;G.shake=Math.max(G.shake,.5);spark(SH.x,SH.y+SH.lift-30,24,'#ffe2a0',220,3);snd('pu_yank');if(s.p>=1){s.p=1;s.st='win';s.e=0;pupGame().boss.cur=null;b.pt='yank';b.ps=26}else tugWord()}
// kỹ năng tấn công: còn dây thì cắt 1 sợi, lộ lõi rồi mới trừ máu
function skill(d){
  const gb=pupGame().boss;
  if(b.mode==='tug'){if(G.tug.st==='on')pullTug();return}
  if(b.mode==='play'){const s=G.play;if(s.st==='in')playSubmit(s.L[s.ord[s.i]].v.keys[0]);return}
  if(b.mode==='strings'){const a=G.str.filter(s=>!s.snap);if(a.length){snapStr(a[Math.random()*a.length|0]);own()}return}
  if(b.mode!=='vuln'||gb.hp<=1)return;
  const n=d*ABL.bossMul();gb.hp=Math.max(1,gb.hp-n);gb.flash=1;shake=Math.max(shake,9);burst(gb.x,gb.y,'255,220,120');float('-'+Math.round(n)+' HP boss',gb.x,gb.y+90,'#ffe27a');checkPhase()}
/* ---------- chuyển động hình ảnh (mỗi khung hình) ---------- */
function anim(gb,dt){
  tick+=dt;G.cast.t+=dt;b.hp=gb.hp;b.phase=gb.phase;b.flash=gb.flash;
  G.shake=Math.max(0,G.shake-dt*2.2);G.flash=Math.max(0,G.flash-dt*2);SH.fl=Math.max(0,SH.fl-dt*2);G.chroma=Math.max(0,G.chroma-dt*2.5);G.crt=Math.max(0,G.crt-dt*.5);G.zoom=Math.max(0,G.zoom-dt*1.2);
  rocks.forEach(r=>{r.x+=r.vx*dt;r.y+=r.vy*dt;r.rot+=r.vr*dt});for(let i=rocks.length-1;i>=0;i--)if(rocks[i].y>H+40)rocks.splice(i,1);
  for(let k=0;k<4;k++)b.pl[k]+=(POSES[b.pt][k]-b.pl[k])*Math.min(1,dt*b.ps);if(b.ptT>0&&(b.ptT-=dt)<=0){b.pt='rest';b.ps=6}
  G.sh+=((['strings','strike'].includes(b.mode)&&G.str.some(s=>!s.snap)?1:0)-G.sh)*Math.min(1,dt*3);
  if(gb.intro>0){const t=b.t=BOSSFX.IN-gb.intro;G.curtain=cl(1-t/.9);
    G.curtain=0;if(t>=2.3&&!b.entSnap){b.entSnap=1;b.pt='wide';b.ps=14;b.ptT=1}}
  else if(gb.dead){if(b.mode!=='dead'){b.mode='dead';b.dt=0;gb.cur=null;G.us=G.ud=G.st=G.tug=G.play=G.ally=null;G.str.forEach(snapStr);b.pt='hang';b.ps=6;G.shake=1.3;G.flash=.6;SH.lift=SH.dx=0}
    const D=b.dt=(BOSSFX.DIE-Math.max(0,gb.dead))*1.1;b.lift=-40*eo(D/.9)*(D<2.6?1:0);G.rot*=1-Math.min(1,dt*6);G.warp=0;
    if(D>=2.6&&!b.dsp){b.dsp=1;spark(b.x,b.y,160,'#c8b8d8',520,4);spark(b.x,b.y,120,'#ff3050',420,4);spark(b.x,b.y,80,'#c9965a',360,5,500);ring(b.x,b.y,500,'rgba(160,230,255,.95)',9,2.2);ring(b.x,b.y,340,'rgba(255,60,90,.8)',6,2.8);ring(b.x,b.y,820,'rgba(255,255,255,.9)',12,1.4,1);ring(b.x,b.y,620,'rgba(190,170,215,.8)',6,1.8,1);ring(b.x,b.y,420,'rgba(224,24,50,.8)',5,2.2,1);G.chroma=1;G.shake=1.8;G.flash=1}
    G.curtain=D>3.4?eo((D-3.4)/1.1)*.9:0;G.sh=0}

 const sl=slotPos(b.phase+2);G.str.forEach(s=>{if(b.mode!=='dead')s.grow=Math.min(1,s.grow+dt*2.2);s.flash=Math.max(0,s.flash-dt*2);const sp=sl[s.slot]||sl[0];
  if(s.snap){s.snap+=dt;s.vy+=700*dt;s.fall=Math.min(80,s.fall+s.vy*dt);s.y=lerp(s.y,sp.y,.0)}else{s.x+=(sp.x-s.x)*Math.min(1,dt*(G.ud?4:6));s.y+=(sp.y-s.y)*Math.min(1,dt*(G.ud?4:6))}});
 if(b.mode==='strings'&&G.cyc<7)G.str.forEach(s=>s.panic=1);
 // Unstable Stage
 let sx=0,sy=0,sr=0;
 if(G.us){const u=G.us;u.t+=dt;const WIND=1.7;if(u.t<WIND){const a=u.t/WIND;sx=Math.sin(tick*70)*a*a*10;sy=Math.cos(tick*63)*a*a*10;G.shake=Math.max(G.shake,a*.5);u.v=a;if(Math.random()<.1)spark(R(0,W),0,1,'#6a4a40',40,2,200)}
  else{if(!u.go){u.go=1;b.pt='yank';b.ps=30;b.ptT=.5;G.chroma=1;G.hs=.12;G.zoom=.1;G.flash=.6;ring(b.x,b.y,780,'rgba(224,24,50,.9)',9,1.3,1);ring(b.x,b.y,680,'rgba(190,170,215,.8)',5,1.7,1);ring(b.x,b.y,560,'rgba(255,255,255,.7)',3,2.1,1);G.cr=Array.from({length:8},()=>{const a=R(0,TAU);let x=b.x,y=b.y;const pts=[[x,y]];for(let i=0;i<9;i++){x+=Math.cos(a+R(-.5,.5))*90;y+=Math.sin(a+R(-.5,.5))*90;pts.push([x,y])}return pts});G.shake=Math.max(G.shake,2);spark(b.x,b.y,30,'#c8b8d8',300,3)}
   const q=u.t-WIND;let acc=0,s=null,loc=0;for(const g of u.seg){if(q<acc+g.d){s=g;loc=(q-acc)/g.d;break}acc+=g.d}
   if(!s){G.us=null;b.pt='rest';b.ps=6}else{u.v=1;if(u.ls!==s){u.ls=s;if(s.k==='jolt'){ring(b.x,b.y,760,'rgba(224,24,50,.85)',8,1.8,1);ring(b.x,b.y,520,'rgba(190,170,215,.8)',4,2.3,1);G.flash=Math.max(G.flash,.3);G.chroma=1;G.hs=.06;b.pt='yank';b.ps=30;b.ptT=.3;spark(b.x,b.y,30,'#ff6a7a',380,4);for(let i=0;i<4;i++)rocks.push({x:R(0,W),y:-30,vx:R(-120,120),vy:R(300,560),r:R(14,30),rot:0,vr:R(-5,5)})}}const env=s.k==='jolt'?Math.pow(1-loc,1.4):Math.min(1,loc*5,(1-loc)*5),A=s.a*env,J=G.jit;
    if((J.t-=dt)<=0){J.t=R(.035,.09);const an=R(0,TAU);J.x=Math.cos(an);J.y=Math.sin(an);J.r=R(-1,1)}
    if(s.k==='sway'){sx=Math.sin(q*13)*A;sy=Math.sin(q*8)*A*.35}else{sx=(s.m==='v'?J.x*.25:J.x)*A;sy=(s.m==='h'?J.y*.25:J.y)*A}sr=J.r*A*.0042;if(s.k==='jolt')G.chroma=Math.max(G.chroma,env);if(Math.random()<dt*A*.35)rocks.push({x:R(0,W),y:-30,vx:R(-90,90),vy:R(260,520),r:R(10,26),rot:0,vr:R(-4,4)});
    if(Math.random()<dt*(A*3))P.push({x:R(0,W),y:-4,vx:R(-20,20),vy:R(40,120),l:R(.8,1.6),c:'#8a6a50',s:2+Math.random()*3|0,g:500})}}}
 // Upside Down
 let rot=0,warp=0;
 if(G.ud){const u=G.ud,t=(u.t+=dt);
  if(t<u.T1){warp=.28*ease(t/u.T1);if(t>.5&&u.pose<1){u.pose=1;b.pt='hi';b.ps=5}}
  else if(t<u.T2){const k=(t-u.T1)/(u.T2-u.T1);if(u.pose<2){u.pose=2;b.pt='yank';b.ps=30;G.shake=1;G.flash=.35;spark(b.hand.x,b.hand.y,50,'#ffe8b0',420,3)}rot=Math.PI*ease(k);warp=Math.sin(k*Math.PI)*.95}
  else if(t<u.T3){rot=Math.PI;if(u.pose<3){u.pose=3;b.pt='rest';b.ps=5}if(t>u.T3-.7&&u.pose<4){u.pose=4;b.pt='hi';b.ps=5}}
  else if(t<u.T4){const k=(t-u.T3)/(u.T4-u.T3);if(u.pose<5){u.pose=5;b.pt='yank';b.ps=30;G.shake=1;G.flash=.3}rot=Math.PI*(1-ease(k));warp=Math.sin(k*Math.PI)*.95}
  else{G.ud=null;b.pt='rest';b.ps=6}
  u.ev.forEach(e=>{if(!e.done&&t>=e.t){e.done=1;shuffle()}})}
 G.rot=b.mode==='dead'?G.rot:rot;G.warp=warp;
 const k2=G.shake*7;G.shx=R(-k2,k2);G.shy=R(-k2,k2);G.shr=0;G.qx=sx;G.qy=sy;G.qr=sr;
 P.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.l-=dt});for(let i=P.length-1;i>=0;i--)if(P[i].l<=0)P.splice(i,1);
 RG.forEach(r=>{r.t+=dt;r.r=r.max*eo(r.t*r.sp)});for(let i=RG.length-1;i>=0;i--)if(RG[i].t*RG[i].sp>1)RG.splice(i,1)}
// nền chiến trường dùng chung với các boss khác; chỉ giữ dây rung của Unstable Stage
function bgDraw(c){const t=pupTick();BG.draw(c,t);
 for(const s of stars){s.y=(s.y+(8+s.l*10)*.016)%H;c.fillStyle=`rgba(238,240,251,${.35+s.l*.25+Math.sin(t*2+s.x)*.15})`;const z=s.l>1?3:2;c.fillRect(Math.round(s.x/3)*3,Math.round(s.y/3)*3,z,z)}
 if(G.us){const a=G.us.v||0;c.save();c.globalCompositeOperation='lighter';c.lineWidth=1.3;for(let i=0;i<12;i++){const x=30+i*76,v=Math.sin(tick*(40+i*3)+i)*a*(b.pt==='yank'?8:3);c.strokeStyle=`rgba(224,24,50,${.12+.45*a})`;c.beginPath();c.moveTo(x,0);c.lineTo(x+v,WALL);c.stroke()}c.restore()}}
function riftDraw(c){const E=b.mode==='enter'?b.t:99,cx=b.x,cy=b.y-10;if(E<.25||E>3)return;const k=eo((E-.3)/1)*(1-eo((E-2.3)/.6)),rx=190*k,ry=215*k;c.save();c.globalCompositeOperation='lighter';
 if(E<1.3){const L=340*eo((E-.25)/.6);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(cx,cy-L*.6);c.lineTo(cx+Math.sin(tick*50)*4,cy);c.lineTo(cx,cy+L*.6);c.stroke();glow(c,cx,cy,L*.4,'rgba(255,255,255,.5)','rgba(255,255,255,0)')}
 if(k>.02){glow(c,cx,cy,rx*1.7,'rgba(224,24,50,.38)','rgba(224,24,50,0)');c.globalCompositeOperation='source-over';c.fillStyle='#000';c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,TAU);c.fill();c.globalCompositeOperation='lighter';
  for(let i=0;i<5;i++){c.strokeStyle=`rgba(${i%2?'224,24,50':'190,170,215'},.8)`;c.lineWidth=3-i*.4;c.beginPath();c.ellipse(cx,cy,rx+i*5,ry+i*5,tick*.5*(i%2?1:-1),0,TAU);c.stroke()}
  for(let i=0;i<6;i++){const a=R(0,TAU);let x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;c.strokeStyle='rgba(200,240,255,.9)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++){x+=Math.cos(a+R(-.6,.6))*22;y+=Math.sin(a+R(-.6,.6))*22;c.lineTo(x,y)}c.stroke()}}c.restore()}
function tipPos(){const [lx,ly,rx,ry]=b.pl,bx=b.x,by=b.y+(b.lift||0)+Math.sin(tick*1.8)*3,res=[];
 [[bx-44,by-8,bx+lx,by+ly+Math.sin(tick*2)*4,-1],[bx+44,by-8,bx+rx,by+ry+Math.sin(tick*2+1)*4,1]].forEach(([sx,sy,hx,hy,sd],si)=>{
  const dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;let nx=-dy/d,ny=dx/d;if(ny<0){nx=-nx;ny=-ny}const ex=(sx+hx)/2+nx*(d*.16+8)*(sd<0?1:1),ey=(sy+hy)/2+ny*(d*.16+8),ang=Math.atan2(hy-ey,hx-ex);
  const tips=[];for(let i=0;i<5;i++){const a=ang+(i-2)*.36+Math.sin(tick*3+i+si)*.08,p0=[hx+Math.cos(a)*6,hy+Math.sin(a)*6],p1=[p0[0]+Math.cos(a)*21,p0[1]+Math.sin(a)*21],a2=a+(i-2)*.12,p2=[p1[0]+Math.cos(a2)*18,p1[1]+Math.sin(a2)*18];tips.push({x:p2[0],y:p2[1],p0,p1})}
  res.push({sx,sy,hx,hy,ex,ey,tips})});return res}
function armsDraw(c,T){T.forEach((h,si)=>{c.save();c.lineCap='round';c.lineJoin='round';const path=()=>{c.beginPath();c.moveTo(h.sx,h.sy);c.lineTo(h.ex,h.ey);c.lineTo(h.hx,h.hy)};
 [[15,'#05030f'],[11,'#3a2a48']].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;path();c.stroke()});c.strokeStyle='rgba(190,170,215,.85)';c.lineWidth=2;path();c.stroke();
 c.fillStyle='#05030f';c.beginPath();c.arc(h.ex,h.ey,8,0,TAU);c.fill();c.fillStyle='#8a7a9c';c.beginPath();c.arc(h.ex,h.ey,5,0,TAU);c.fill();
 c.fillStyle='#05030f';c.beginPath();c.arc(h.hx,h.hy,11,0,TAU);c.fill();c.strokeStyle='#e0182d';c.lineWidth=1.6;c.beginPath();c.arc(h.hx,h.hy,7,0,TAU);c.stroke();
 h.tips.forEach(t=>{[[7,'#05030f'],[4,'#d8cce0']].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(t.p0[0],t.p0[1]);c.lineTo(t.p1[0],t.p1[1]);c.lineTo(t.x,t.y);c.stroke()});c.save();c.globalCompositeOperation='lighter';glow(c,t.x,t.y,10,'rgba(224,24,50,.8)','rgba(224,24,50,0)');c.restore()});c.restore();b.tips[si]=h.tips});b.hand={x:T[1].hx,y:T[1].hy}}
function ropeDraw(c,x,y0,y1,w=5){c.save();[[w+5,'rgba(255,200,120,.2)'],[w,'#c9a060'],[w*.4,'#fff0c8']].forEach(([lw,col])=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x,y0);c.lineTo(x+Math.sin(tick*30)*1,y1);c.stroke()});c.restore()}
function bossDraw(c){const D=b.mode==='dead'?b.dt:0,E=b.mode==='enter'?b.t:99,bx=b.x,by=b.y+b.lift+Math.sin(tick*1.8)*3,top=by-42*KB,x0=bx-36*KB,ph=b.phase,body=SPR[ph-1],wh=SPW[ph-1],BW=72*KB,BH=84*KB;
 if(E<1)return;const em=E<99?eo((E-1)/1.3):1,T=tipPos();
 if(D<2.6){c.save();c.globalAlpha=em*(D>1.7?cl(1-(D-1.7)/.9):1);const my=by-34;c.globalCompositeOperation='lighter';glow(c,bx,my,240,'rgba(190,20,40,.38)','rgba(120,10,30,0)');c.globalCompositeOperation='source-over';
  const mg=c.createRadialGradient(bx-12,my-14,6,bx,my,78);mg.addColorStop(0,'#d82038');mg.addColorStop(.7,'#7a0c1c');mg.addColorStop(1,'#3a0610');c.fillStyle=mg;c.beginPath();c.arc(bx,my,78,0,TAU);c.fill();c.globalCompositeOperation='lighter';
  [[112,'224,24,50',1,[]],[138,'190,170,215',-1,[8,12]],[164,'224,24,50',.6,[30,10,3,10]]].forEach(([r0,col,dr,dash])=>{c.lineWidth=2;c.strokeStyle=`rgba(${col},.7)`;c.setLineDash(dash);c.lineDashOffset=tick*dr*24;c.beginPath();c.arc(bx,my,r0,0,TAU);c.stroke()});c.setLineDash([]);
  for(let i=0;i<36;i++){const a=i*TAU/36+tick*.25,r2=112+(i%3?5:12);c.strokeStyle='rgba(224,24,50,.6)';c.lineWidth=1.5;c.beginPath();c.moveTo(bx+Math.cos(a)*112,my+Math.sin(a)*112);c.lineTo(bx+Math.cos(a)*r2,my+Math.sin(a)*r2);c.stroke()}c.restore()}
 if(D>=2.6)return;
 c.save();const sc=D>=1.7?1-ease((D-1.7)/.9)*.97:E<99?.7+.3*em:1;c.translate(bx,by);c.scale(sc,sc);c.translate(-bx,-by);c.globalAlpha=E<99?em:1;
 if(D>.9)c.translate(Math.sin(D*80)*(D<1.7?5:7*(2.6-D)/.9),Math.sin(D*61)*3);
 const gl=E<99?1-em:0;c.imageSmoothingEnabled=false;
 if(gl>.02){for(let r=0;r<84;r+=2)c.drawImage(body,0,r,72,2,x0+Math.sin(r*3+tick*40)*gl*45*(r%6<2?1:.25),top+r*KB,BW,2*KB)}else c.drawImage(body,x0,top,BW,BH);
 if(ph>1){const na=ph===2?2:4;c.lineCap='round';for(let i=0;i<na;i++){const sd=i%2?1:-1,lv=i>>1,sx=bx+sd*(30+lv*8),sy=by+(ph===3?-12+lv*40:30),wv=Math.sin(tick*1.7+i*1.9),hx=sx+sd*(72+lv*28+wv*16),hy=sy+(lv?60:42)+Math.cos(tick*1.3+i)*14,ex=(sx+hx)/2+sd*8,ey=Math.min(sy,hy)-16;
   [[9,'#05030f'],[5,'#6a5a7a']].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.lineTo(hx,hy);c.stroke()});const an=Math.atan2(hy-ey,hx-ex);for(let f=-1;f<=1;f++){c.strokeStyle='#d8cce0';c.lineWidth=2.5;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+Math.cos(an+f*.4)*22,hy+Math.sin(an+f*.4)*22);c.stroke()}}}
 const ig=E<99?[E>2.0,E>2.15]:[1,1],eyeK=D>.9&&D<1.7?(Math.sin(D*40)>0?1:.2):1;
 if(ph<3)[[33.5,27.5],[38.5,27.5]].forEach(([ex,ey],i)=>{if(!ig[i])return;const X=x0+ex*KB,Y=top+ey*KB;c.save();c.globalCompositeOperation='lighter';glow(c,X,Y,17+Math.sin(tick*5+i)*2+D*5,`rgba(255,40,60,${.95*eyeK})`,'rgba(255,40,60,0)');c.restore();c.fillStyle='#ff8a90';c.fillRect(X-2,Y-1,4,3)});
 else if(ig[0]){const X=x0+36*KB,Y=top+29*KB,r=1+.08*Math.sin(tick*4);c.save();c.globalCompositeOperation='lighter';glow(c,X,Y,52+D*10,`rgba(255,30,50,${.85*eyeK})`,'rgba(255,30,50,0)');c.restore();c.fillStyle='#ff2a40';c.beginPath();c.ellipse(X,Y,15*r,11*r,0,0,TAU);c.fill();c.fillStyle='#ffd0d0';c.beginPath();c.ellipse(X,Y,8*r,6*r,0,0,TAU);c.fill();c.fillStyle='#05020a';c.fillRect(X-1.5,Y-10*r,3,20*r)}
 const vu=b.mode==='vuln',ci=vu?1:.45+.15*Math.sin(tick*3),cx=x0+36*KB,cy=top+56*KB;c.save();c.globalCompositeOperation='lighter';
 glow(c,cx,cy,28+ci*34+D*16,vu?'rgba(255,225,190,.85)':'rgba(230,30,60,.55)','rgba(224,24,50,0)');glow(c,cx,cy,9,'rgba(255,255,255,.95)','rgba(255,255,255,0)');
 if(vu)for(let i=0;i<8;i++){const a=i*TAU/8+tick*2,L=60+Math.sin(tick*9+i)*14;c.strokeStyle='rgba(255,210,190,.6)';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.stroke()}c.restore();
 if(D>.9){const k=cl((D-.9)/.8);c.save();c.globalCompositeOperation='lighter';[.4,1.6,2.7,4,5.2,.9,3.3].forEach((a,i)=>{const L=(40+i*12)*k;c.strokeStyle=i%2?'#e0182d':'#e8dcec';c.lineWidth=3;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L+Math.sin(i*3)*10);c.stroke()});c.restore()}
 if(b.flash>0){c.globalAlpha=b.flash*.8;c.drawImage(wh,x0,top,BW,BH);c.globalAlpha=1}
 if(D>1.7){c.globalAlpha=cl((D-1.7)/.9);c.drawImage(wh,x0,top,BW,BH);c.globalAlpha=1}
 armsDraw(c,T);c.restore();
 if(D>1.7){c.save();c.globalCompositeOperation='lighter';glow(c,bx,by,50+(D-1.7)*160,'rgba(255,255,255,.85)','rgba(224,24,50,0)');c.restore()}}

function shieldDraw(c){if(G.sh<.02)return;const al=G.str.length?G.str.filter(s=>!s.snap).length/G.str.length:1,a=G.sh*(.35+.65*al),bx=b.x,by=b.y+b.lift-5;c.save();c.globalCompositeOperation='lighter';
 glow(c,bx,by,190,`rgba(160,20,40,${.14*a})`,'rgba(160,20,40,0)');c.lineWidth=1.4;
 for(let j=0;j<12;j++){c.strokeStyle=`rgba(${j%2?'224,24,50':'190,170,215'},${.45*a})`;c.beginPath();c.ellipse(bx,by,132+Math.sin(tick*2+j)*5,162+Math.cos(tick*1.7+j)*5,tick*(.25+j*.05)*(j%2?1:-1),0,TAU);c.stroke()}
 for(let k=0;k<3;k++){let an=R(0,TAU);c.strokeStyle=`rgba(255,255,255,${.7*a})`;c.lineWidth=1.3;c.beginPath();for(let i=0;i<7;i++){an+=.18;const r0=135+R(-8,8),x=bx+Math.cos(an)*r0,y=by+Math.sin(an)*(r0+28);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.restore()}
function skull(c,r,lp){c.fillStyle='#05030f';c.beginPath();c.arc(0,0,r+2,0,TAU);c.fill();c.fillStyle='#d8d0dc';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.arc(r*.35,r*.2,r*.75,0,TAU);c.fill();
 c.fillStyle='#05030f';[-1,1].forEach(d=>{c.beginPath();c.ellipse(d*r*.38,-r*.05,r*.28,r*.34,0,0,TAU);c.fill()});c.beginPath();c.moveTo(0,r*.18);c.lineTo(-r*.1,r*.42);c.lineTo(r*.1,r*.42);c.fill();
 if(!lp){c.save();c.globalCompositeOperation='lighter';[-1,1].forEach(d=>glow(c,d*r*.38,-r*.05,r*.4,'rgba(255,40,60,.9)','rgba(255,40,60,0)'));c.restore()}
 c.strokeStyle='#05030f';c.lineWidth=1.3;c.beginPath();c.moveTo(-r*.55,r*.68);c.lineTo(r*.55,r*.68);for(let i=-2;i<=2;i++){c.moveTo(i*r*.22,r*.58);c.lineTo(i*r*.22,r*.8)}c.stroke()}
function pupDraw(c,s){const lp=s.snap>0,x=s.x,y=s.y+s.fall,sw=Math.sin(tick*2.2+s.seed),a=lp?cl(1-(s.snap-.9)/.8):cl(s.grow*2);if(a<=0||s.grow<0)return;const q=lp?0:1,ty=s.type,sc2=SUIT[(s.slot+ty)%5];
 c.save();c.globalAlpha=a;
 if(!lp){c.strokeStyle='rgba(224,24,50,.3)';c.lineWidth=1;[[-24,30],[24,30],[-9,-2],[9,-2]].forEach(([hx,hy],i)=>{c.beginPath();c.moveTo(x+hx,y+hy);c.lineTo(b.x+(hx<0?-1:1)*(30+i*6),b.y+20);c.stroke()})}
 c.translate(x,y);c.rotate(lp?Math.min(1.2,s.snap*1.5)*(s.seed%2<1?1:-1):sw*.07);
 if(!lp){c.save();c.globalCompositeOperation='lighter';glow(c,0,20,72,'rgba(200,20,40,.22)','rgba(200,20,40,0)');c.restore()}
 const L=(x1,y1,x2,y2,w)=>{c.lineCap='round';c.lineWidth=w+3;c.strokeStyle='#05030f';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.lineWidth=w;c.strokeStyle='#7a6a72';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()},J=(x1,y1)=>{c.fillStyle='#05030f';c.beginPath();c.arc(x1,y1,4,0,TAU);c.fill();c.fillStyle='#b8a8b0';c.beginPath();c.arc(x1,y1,2.2,0,TAU);c.fill()};
 const kl=sw*6*q;L(-5,40,-6+kl,56,4);L(-6+kl,56,-7+kl*1.4,68,4);L(5,40,6-kl,56,4);L(6-kl,56,7-kl*1.4,68,4);J(-6+kl,56);J(6-kl,56);c.fillStyle='#05030f';c.fillRect(-12+kl*1.4,66,10,5);c.fillRect(2-kl*1.4,66,10,5);
 const ah=lp?16:0;L(-8,18,-17+sw*6*q,30,4);L(-17+sw*6*q,30,-21+sw*10*q,44+ah,4);L(8,18,17-sw*6*q,30,4);L(17-sw*6*q,30,21-sw*10*q,44+ah,4);J(-17+sw*6*q,30);J(17-sw*6*q,30);J(-8,18);J(8,18);
 c.fillStyle='#05030f';if(ty===0){c.beginPath();c.moveTo(-10,20);c.lineTo(10,20);c.lineTo(20,52);c.lineTo(-20,52);c.fill();c.fillStyle=sc2;c.beginPath();c.moveTo(-8,22);c.lineTo(8,22);c.lineTo(17,50);c.lineTo(-17,50);c.fill();c.fillStyle='rgba(0,0,0,.35)';for(let i=-3;i<4;i++)c.fillRect(i*5,30,1.5,20);c.fillStyle='#8a1020';c.fillRect(-17,47,34,3)}
 else if(ty===1){c.fillRect(-11,12,22,32);c.fillStyle=sc2;c.fillRect(-9,14,18,28);c.fillStyle='#c8b8d8';c.fillRect(-9,14,18,3);c.fillStyle='#e0182d';c.fillRect(-1,17,2,14);c.fillStyle='#05030f';c.fillRect(-1,34,2,2);c.fillRect(-1,38,2,2)}
 else{c.beginPath();c.moveTo(-12,12);c.lineTo(12,12);c.lineTo(17,46);c.lineTo(8,52);c.lineTo(2,46);c.lineTo(-4,52);c.lineTo(-17,46);c.fill();c.fillStyle=sc2;c.beginPath();c.moveTo(-10,14);c.lineTo(10,14);c.lineTo(15,44);c.lineTo(8,48);c.lineTo(2,43);c.lineTo(-4,48);c.lineTo(-15,44);c.fill();c.strokeStyle='#e0182d';c.lineWidth=1;c.beginPath();c.moveTo(-8,20);c.lineTo(8,34);c.moveTo(8,20);c.lineTo(-8,34);c.stroke()}
 c.fillStyle='#d8d0dc';c.fillRect(-9,10,18,4);J(0,10);
 c.save();c.translate(0,-6);c.rotate(sw*.1*q+(lp?.4:0));
 if(ty===2){c.fillStyle='#05030f';c.beginPath();c.arc(0,-2,19,Math.PI,0);c.lineTo(17,14);c.lineTo(-17,14);c.fill();c.fillStyle=sc2;c.beginPath();c.arc(0,-2,16,Math.PI,0);c.lineTo(14,10);c.lineTo(-14,10);c.fill()}
 skull(c,14,lp);
 if(ty===1){c.fillStyle='#05030f';c.fillRect(-15,-20,30,6);c.fillStyle=sc2;c.fillRect(-13,-18,26,3)}
 if(ty===0){c.strokeStyle='#05030f';c.lineWidth=3;c.beginPath();c.moveTo(-13,-6);c.lineTo(-17,8);c.moveTo(13,-6);c.lineTo(17,8);c.stroke();c.fillStyle='#8a1020';c.beginPath();c.moveTo(0,-14);c.lineTo(-7,-20);c.lineTo(-7,-11);c.lineTo(7,-20);c.lineTo(7,-11);c.fill()}
 if(lp){c.strokeStyle='#05030f';c.lineWidth=1.5;c.beginPath();c.moveTo(-3,-14);c.lineTo(0,-6);c.lineTo(-4,0);c.stroke()}c.restore();
 if(s.flash>0){c.strokeStyle=`rgba(255,255,255,${s.flash})`;c.lineWidth=3;c.strokeRect(-20,-24,40,98)}
 c.restore()}
function strDraw(c,s){if(s.grow<=0)return;const A=b.tips[s.side][s.fi]||{x:b.x,y:b.y},g=eo(s.grow),hx=s.x,hy=s.y+s.fall-18,ax=A.x,ay=A.y,ex=lerp(ax,hx,g),ey=lerp(ay,hy,g);
 const pn=s.panic&&!s.snap,col=pn?'#ff4a5a':s.col,sag=Math.sin(tick*2+s.seed)*6+(pn?Math.sin(tick*45+s.seed)*5:0)+(G.us&&G.us.v?Math.sin(tick*55+s.seed)*G.us.v*6:0);
 const mx=(ax+ex)/2+sag,my=(ay+ey)/2+14,qp=u=>[(1-u)*(1-u)*ax+2*u*(1-u)*mx+u*u*ex,(1-u)*(1-u)*ay+2*u*(1-u)*my+u*u*ey];[s.mx,s.my]=qp(.5);
 c.save();c.lineCap='round';
 if(!s.snap){const N=24,pts=[];for(let i=0;i<=N;i++){const u=i/N,[x1,y1]=qp(u),[x2,y2]=qp(Math.min(1,u+.02)),dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy)||1;pts.push([x1,y1,-dy/d,dx/d,u])}
  const strand=(ph,w,cc)=>{c.strokeStyle=cc;c.lineWidth=w;c.beginPath();pts.forEach(([x,y,nx,ny,u],i)=>{const o=Math.sin(u*34-tick*9+ph)*(3.5+(pn?3:0))*Math.sin(u*Math.PI);i?c.lineTo(x+nx*o,y+ny*o):c.moveTo(x+nx*o,y+ny*o)});c.stroke()};
  c.globalCompositeOperation='lighter';c.strokeStyle=col+'30';c.lineWidth=9;c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();
  strand(0,1.8,col);strand(Math.PI,1.4,'#ffc8d0');c.strokeStyle=col+'aa';c.lineWidth=1;c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();
  for(let j=0;j<3;j++){const[px,py]=qp((tick*.7+s.seed*.1+j/3)%1);glow(c,px,py,9,col+'dd',col+'00')}glow(c,ax,ay,10,col+'aa',col+'00');glow(c,ex,ey,9,col+'aa',col+'00')}
 else{const u=cl(s.snap/.5),al=cl(1-s.snap/1.2);c.globalAlpha=al;c.strokeStyle='#fff';c.lineWidth=2;const wob=Math.sin(s.snap*40)*6*(1-u);
  c.beginPath();c.moveTo(ax,ay);const[tx,ty]=qp(.5*(1-u));c.lineTo(tx+wob,ty);c.stroke();c.strokeStyle=col;c.beginPath();c.moveTo(ex,ey+s.fall);const[bx2,by2]=qp(1-.5*(1-u));c.lineTo(bx2-wob,by2+s.fall);c.stroke()}
 c.restore()}

/* ---------- chữ: từ trên đầu con rối, nghĩa dưới chân ---------- */
function split(c,t,max){const sep=t.includes('\u0001')?'\u0001':' ',gap=sep===' '?' ':'  ',one=t.split(sep).join(gap);if(c.measureText(one).width<=max||!t.includes(sep))return[one];const w=t.split(sep);let best=null;
  for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(gap),z=w.slice(i).join(gap),m=Math.max(c.measureText(a).width,c.measureText(z).width);if(!best||m<best[0])best=[m,a,z]}return[best[1],best[2]]}
function meaning(c,x,y,t,max=164){c.save();let fs=15,lines;for(;;){c.font=fs+'px "Be Vietnam Pro",system-ui';lines=split(c,t,max);if(fs<=11||lines.every(l=>c.measureText(l).width<=max))break;fs--}
  const tw=Math.max(...lines.map(l=>c.measureText(l).width))+14,lh=fs+4;x=cl(x,tw/2+3,W-tw/2-3);c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(18,4,10,.9)';c.fillRect(x-tw/2,y-4,tw,lines.length*lh+8);c.fillStyle='#ffd9a0';lines.forEach((l,i)=>c.fillText(l,x,y+lh*(i+.5)));c.restore()}
function labelDraw(c,s){if(s.grow<.3)return;const y=s.y+s.fall;c.save();c.globalAlpha=s.snap?cl(1-s.snap*2):1;
  if(c.globalAlpha>0){if(!s.snap){const t=nz(inp.value);BOARDS.woodTag(c,s.x,s.y-50,s.h,s.v,!!t&&s.v.keys.some(k=>k.startsWith(t)),s.panic)}meaning(c,s.x,y+68,s.v.vi)}c.restore()}

function bossDraw(c){const D=b.mode==='dead'?b.dt:0,E=b.mode==='enter'?b.t:99,bx=b.x,by=b.y+b.lift+Math.sin(tick*1.8)*3,top=by-42*KB,x0=bx-36*KB,ph=b.phase,body=SPR[ph-1],wh=SPW[ph-1],BW=72*KB,BH=84*KB;
 if(E<1)return;const em=E<99?eo((E-1)/1.3):1,T=tipPos();
 if(D<2.6){c.save();c.globalAlpha=em*(D>1.7?cl(1-(D-1.7)/.9):1);const my=by-34;c.globalCompositeOperation='lighter';glow(c,bx,my,240,'rgba(190,20,40,.38)','rgba(120,10,30,0)');c.globalCompositeOperation='source-over';
  const mg=c.createRadialGradient(bx-12,my-14,6,bx,my,78);mg.addColorStop(0,'#d82038');mg.addColorStop(.7,'#7a0c1c');mg.addColorStop(1,'#3a0610');c.fillStyle=mg;c.beginPath();c.arc(bx,my,78,0,TAU);c.fill();c.globalCompositeOperation='lighter';
  [[112,'224,24,50',1,[]],[138,'190,170,215',-1,[8,12]],[164,'224,24,50',.6,[30,10,3,10]]].forEach(([r0,col,dr,dash])=>{c.lineWidth=2;c.strokeStyle=`rgba(${col},.7)`;c.setLineDash(dash);c.lineDashOffset=tick*dr*24;c.beginPath();c.arc(bx,my,r0,0,TAU);c.stroke()});c.setLineDash([]);
  for(let i=0;i<36;i++){const a=i*TAU/36+tick*.25,r2=112+(i%3?5:12);c.strokeStyle='rgba(224,24,50,.6)';c.lineWidth=1.5;c.beginPath();c.moveTo(bx+Math.cos(a)*112,my+Math.sin(a)*112);c.lineTo(bx+Math.cos(a)*r2,my+Math.sin(a)*r2);c.stroke()}c.restore()}
 if(D>=2.6)return;
 c.save();const sc=D>=1.7?1-ease((D-1.7)/.9)*.97:E<99?.7+.3*em:1;c.translate(bx,by);c.scale(sc,sc);c.translate(-bx,-by);c.globalAlpha=E<99?em:1;
 if(D>.9)c.translate(Math.sin(D*80)*(D<1.7?5:7*(2.6-D)/.9),Math.sin(D*61)*3);
 const gl=E<99?1-em:0;c.imageSmoothingEnabled=false;
 if(gl>.02){for(let r=0;r<84;r+=2)c.drawImage(body,0,r,72,2,x0+Math.sin(r*3+tick*40)*gl*45*(r%6<2?1:.25),top+r*KB,BW,2*KB)}else c.drawImage(body,x0,top,BW,BH);
 if(ph>1){const na=ph===2?2:4;c.lineCap='round';for(let i=0;i<na;i++){const sd=i%2?1:-1,lv=i>>1,sx=bx+sd*(30+lv*8),sy=by+(ph===3?-12+lv*40:30),wv=Math.sin(tick*1.7+i*1.9),hx=sx+sd*(72+lv*28+wv*16),hy=sy+(lv?60:42)+Math.cos(tick*1.3+i)*14,ex=(sx+hx)/2+sd*8,ey=Math.min(sy,hy)-16;
   [[9,'#05030f'],[5,'#6a5a7a']].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.lineTo(hx,hy);c.stroke()});const an=Math.atan2(hy-ey,hx-ex);for(let f=-1;f<=1;f++){c.strokeStyle='#d8cce0';c.lineWidth=2.5;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+Math.cos(an+f*.4)*22,hy+Math.sin(an+f*.4)*22);c.stroke()}}}
 const ig=E<99?[E>2.0,E>2.15]:[1,1],eyeK=D>.9&&D<1.7?(Math.sin(D*40)>0?1:.2):1;
 if(ph<3)[[33.5,27.5],[38.5,27.5]].forEach(([ex,ey],i)=>{if(!ig[i])return;const X=x0+ex*KB,Y=top+ey*KB;c.save();c.globalCompositeOperation='lighter';glow(c,X,Y,17+Math.sin(tick*5+i)*2+D*5,`rgba(255,40,60,${.95*eyeK})`,'rgba(255,40,60,0)');c.restore();c.fillStyle='#ff8a90';c.fillRect(X-2,Y-1,4,3)});
 else if(ig[0]){const X=x0+36*KB,Y=top+29*KB,r=1+.08*Math.sin(tick*4);c.save();c.globalCompositeOperation='lighter';glow(c,X,Y,52+D*10,`rgba(255,30,50,${.85*eyeK})`,'rgba(255,30,50,0)');c.restore();c.fillStyle='#ff2a40';c.beginPath();c.ellipse(X,Y,15*r,11*r,0,0,TAU);c.fill();c.fillStyle='#ffd0d0';c.beginPath();c.ellipse(X,Y,8*r,6*r,0,0,TAU);c.fill();c.fillStyle='#05020a';c.fillRect(X-1.5,Y-10*r,3,20*r)}
 const vu=b.mode==='vuln',ci=vu?1:.45+.15*Math.sin(tick*3),cx=x0+36*KB,cy=top+56*KB;c.save();c.globalCompositeOperation='lighter';
 glow(c,cx,cy,28+ci*34+D*16,vu?'rgba(255,225,190,.85)':'rgba(230,30,60,.55)','rgba(224,24,50,0)');glow(c,cx,cy,9,'rgba(255,255,255,.95)','rgba(255,255,255,0)');
 if(vu)for(let i=0;i<8;i++){const a=i*TAU/8+tick*2,L=60+Math.sin(tick*9+i)*14;c.strokeStyle='rgba(255,210,190,.6)';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.stroke()}c.restore();
 if(D>.9){const k=cl((D-.9)/.8);c.save();c.globalCompositeOperation='lighter';[.4,1.6,2.7,4,5.2,.9,3.3].forEach((a,i)=>{const L=(40+i*12)*k;c.strokeStyle=i%2?'#e0182d':'#e8dcec';c.lineWidth=3;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L+Math.sin(i*3)*10);c.stroke()});c.restore()}
 if(b.flash>0){c.globalAlpha=b.flash*.8;c.drawImage(wh,x0,top,BW,BH);c.globalAlpha=1}
 if(D>1.7){c.globalAlpha=cl((D-1.7)/.9);c.drawImage(wh,x0,top,BW,BH);c.globalAlpha=1}
 armsDraw(c,T);c.restore();
 if(D>1.7){c.save();c.globalCompositeOperation='lighter';glow(c,bx,by,50+(D-1.7)*160,'rgba(255,255,255,.85)','rgba(224,24,50,0)');c.restore()}}
// ---------- phông nền theo phase: rèm nhung nhỏ sau lưng · bàn tay khổng lồ giật dây chính nó ----------
function drape(c,x,y,w,h,side,open){c.save();c.translate(x,y);c.scale(side,1);const g=c.createLinearGradient(0,0,w,0);for(let i=0;i<=10;i++)g.addColorStop(i/10,i%2?'#8c1026':'#310412');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.quadraticCurveTo(w*.95,h*.35,w*(1-open*.75),h*.55);c.quadraticCurveTo(w*(1-open*.45)+Math.sin(tick*2)*4,h*.8,w*(1-open*.4)+Math.sin(tick*2)*6,h);c.lineTo(0,h);c.closePath();c.fill();c.strokeStyle='#d9a441';c.lineWidth=3;c.stroke();c.fillStyle='#d9a441';c.fillRect(0,h*.53,w*(1-open*.72),7);c.restore()}
function stageBack(c){if(b.mode==='dead'||b.mode==='enter')return;const bx=b.x;
 if(b.phase===1){for(const s of[-1,1])drape(c,bx+s*176,-6,120,290,-s,.62+.05*Math.sin(tick*1.3));c.save();const g=c.createLinearGradient(0,0,0,46);g.addColorStop(0,'#8c1026');g.addColorStop(1,'#4a0818');c.fillStyle=g;c.beginPath();c.moveTo(bx-190,-6);c.lineTo(bx+190,-6);for(let i=5;i>=0;i--)c.quadraticCurveTo(bx-190+(i+.5)*63.4,64,bx-190+i*63.4,22);c.closePath();c.fill();c.strokeStyle='#d9a441';c.lineWidth=3;c.stroke();c.restore()}
 if(b.phase===2){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<2;i++){const a=(i?-1:1)*(.34+.12*Math.sin(tick*1.1+i*2)),x=bx+(i?230:-230),g=c.createLinearGradient(x,-10,x+Math.sin(a)*460,430);g.addColorStop(0,`rgba(${i?'255,60,90':'200,120,255'},.38)`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-14,-10);c.lineTo(x+14,-10);c.lineTo(x+Math.sin(a)*460+80,430);c.lineTo(x+Math.sin(a)*460-80,430);c.fill()}c.restore()}
 if(b.phase===3)handDraw(c,bx,b.y+b.lift)}
function handDraw(c,bx,by){const hx=bx+Math.sin(tick*.9)*22,hy=44+Math.sin(tick*1.6)*7;c.save();c.lineCap='round';c.lineJoin='round';
 c.globalCompositeOperation='lighter';glow(c,hx,hy,210,'rgba(255,40,70,.34)','rgba(120,0,40,0)');c.globalCompositeOperation='source-over';
 const F=[[-206,96,-190],[-138,70,-120],[0,40,0],[138,70,120],[206,96,190]],tips=[];
 F.forEach(([dx,dy,mx],i)=>{const w=Math.sin(tick*2.2+i*1.3)*9,x0=hx+dx*.55,y0=hy-22,x1=hx+mx*.9,y1=hy+dy*.42+w*.4,x2=hx+dx+w*.3,y2=hy+dy*.86+w;tips.push([x2,y2]);
  for(const[lw,col]of[[31,'#05030f'],[25,'#4a3658'],[15,'#7c6690']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
  c.strokeStyle='rgba(230,215,245,.5)';c.lineWidth=3;c.beginPath();c.moveTo(x0-5,y0);c.lineTo(x1-5,y1);c.stroke();
  c.fillStyle='#05030f';c.beginPath();c.arc(x1,y1,8,0,TAU);c.fill();c.fillStyle='#c8b8d8';c.beginPath();c.arc(x1,y1,4,0,TAU);c.fill();
  c.fillStyle='#e8dcec';c.beginPath();c.moveTo(x2-7,y2);c.lineTo(x2,y2+22);c.lineTo(x2+7,y2);c.fill()});
 c.fillStyle='#05030f';c.beginPath();c.ellipse(hx,hy-34,132,46,0,0,TAU);c.fill();c.fillStyle='#4a3658';c.beginPath();c.ellipse(hx,hy-36,124,38,0,0,TAU);c.fill();c.fillStyle='#8c1026';c.fillRect(hx-74,-12,148,14);
 const J=[[-78+b.pl[0]*.2,6],[-26,-88],[0,-96],[26,-88],[78+b.pl[2]*.2,6]];c.globalCompositeOperation='lighter';
 tips.forEach(([x,y],i)=>{const ex=bx+J[i][0],ey=by+J[i][1],v=Math.sin(tick*26+i)*2;for(const[lw,col]of[[7,'rgba(255,50,80,.32)'],[1.8,'rgba(255,235,240,.95)']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x,y+18);c.quadraticCurveTo((x+ex)/2+v,(y+ey)/2,ex,ey);c.stroke()}const u=(tick*.9+i*.2)%1;glow(c,x+(ex-x)*u,y+18+(ey-y-18)*u,8,'rgba(255,220,220,.95)','rgba(255,50,80,0)')});c.restore()}
// ---------- KÉO CO ----------
function tugDraw(c){const s=G.tug,x0=b.hand.x,y0=b.hand.y,x1=SH.x+SH.dx,y1=SH.y+SH.lift-24,p=s.pv,on=s.st==='on';c.save();
 const side=(lx,col,a)=>{const g=c.createRadialGradient(lx,300,20,lx,300,420);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(0,0,W,H)};if(p<0)side(b.x,'255,30,60',.34*-p);else side(SH.x,'255,220,120',.3*p);
 // dây thừng hai sợi xoắn, căng và rung
 const N=30,P_=[];for(let i=0;i<=N;i++){const u=i/N,sag=Math.sin(u*Math.PI)*(on?10-8*Math.abs(p):0);P_.push([lerp(x0,x1,u)+230*Math.sin(u*Math.PI)*(1-.25*Math.abs(p))+Math.sin(tick*60+u*20)*(2+s.jerk*6)*Math.sin(u*Math.PI),lerp(y0,y1,u)+sag])}
 const rope=(w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();P_.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};c.lineCap='round';c.lineJoin='round';
 c.globalCompositeOperation='lighter';rope(26,`rgba(${p<0?'255,40,70':'255,200,90'},.24)`);c.globalCompositeOperation='source-over';rope(12,'#1c0a06');rope(8,'#b8854a');
 for(let i=0;i<N;i++){const[ax,ay]=P_[i],[bx2,by2]=P_[i+1],nx=-(by2-ay),ny=bx2-ax,d=Math.hypot(nx,ny)||1;c.strokeStyle=i%2?'#ffe0a8':'#7a4a20';c.lineWidth=2.4;c.beginPath();c.moveTo(ax+nx/d*4,ay+ny/d*4);c.lineTo(bx2-nx/d*4,by2-ny/d*4);c.stroke()}
 // nơ đỏ đánh dấu vị trí giằng co
 const u=cl(.5-p*.42),m=P_[Math.round(u*N)];c.globalCompositeOperation='lighter';glow(c,m[0],m[1],44+s.jerk*30,'rgba(255,90,110,.9)','rgba(255,40,70,0)');c.globalCompositeOperation='source-over';for(const d of[-1,1]){c.fillStyle='#e0182d';c.beginPath();c.moveTo(m[0],m[1]);c.lineTo(m[0]+d*22,m[1]-13);c.lineTo(m[0]+d*22,m[1]+13);c.fill();c.strokeStyle='#ffd0d6';c.lineWidth=1.5;c.stroke()}c.fillStyle='#ffd88a';c.beginPath();c.arc(m[0],m[1],6,0,TAU);c.fill();
 if(s.jerk>0){c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,235,190,${s.jerk})`;c.lineWidth=2.5;for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(x1+Math.cos(a)*36,y1+20+Math.sin(a)*36);c.lineTo(x1+Math.cos(a)*(60+30*(1-s.jerk)),y1+20+Math.sin(a)*(60+30*(1-s.jerk)));c.stroke()}}
 c.restore()}
// ---------- MÀN KỊCH ----------
function playDraw(c){const s=G.play,o=eo(s.t/OPEN),end=s.st==='win'||s.st==='lose'?cl(s.e/1):0;c.save();c.fillStyle=`rgba(8,2,12,${.62*o*(1-end)})`;c.fillRect(-20,-20,W+40,H+40);
 // sàn gỗ
 c.globalAlpha=o*(1-end);const fg=c.createLinearGradient(0,400,0,470);fg.addColorStop(0,'#7a4418');fg.addColorStop(1,'#2a1206');c.fillStyle=fg;c.beginPath();c.moveTo(90,404);c.lineTo(810,404);c.lineTo(870,468);c.lineTo(30,468);c.fill();c.strokeStyle='rgba(20,6,0,.6)';c.lineWidth=2;for(let i=0;i<=12;i++){c.beginPath();c.moveTo(90+i*60,404);c.lineTo(30+i*70,468);c.stroke()}c.fillStyle='#d9a441';c.fillRect(30,466,840,5);
 for(let i=0;i<15;i++){const x=56+i*56;c.globalCompositeOperation='lighter';glow(c,x,470,15,`rgba(255,220,140,${.6+.35*Math.sin(tick*6+i*2)})`,'rgba(255,170,60,0)');c.globalCompositeOperation='source-over'}
 s.L.forEach((q,i)=>{const lit=q.lit,dn=q.done>0;c.save();c.globalCompositeOperation='lighter';
  const g=c.createLinearGradient(0,40,0,410);g.addColorStop(0,`rgba(255,240,200,${.62*lit*(s.st==='show'?1:.45)})`);g.addColorStop(1,`rgba(255,220,150,${.12*lit})`);c.fillStyle=g;c.beginPath();c.moveTo(q.x-16,40);c.lineTo(q.x+16,40);c.lineTo(q.x+96,410);c.lineTo(q.x-96,410);c.fill();c.fillStyle=`rgba(255,235,180,${.35*lit})`;c.beginPath();c.ellipse(q.x,410,96,18,0,0,TAU);c.fill();c.restore();
  c.strokeStyle='rgba(255,225,225,.7)';c.lineWidth=1.3;for(const d of[-20,0,20]){c.beginPath();c.moveTo(q.x+d*1.6,-10);c.lineTo(q.x+d,q.y+(d?26:-20));c.stroke()}
  q.grow=dn?1:s.st==='show'?.5*(.12+.88*lit):1;const y=q.y;q.y=y-Math.abs(Math.sin(tick*5+i))*12*lit*(dn?0:1);pupDraw(c,q);q.y=y;
  if(s.st!=='show'||lit>.3){c.save();c.globalAlpha=(s.st==='show'?lit:1)*(dn?.45:1)*(1-end);const t=nz(inp.value);BOARDS.woodTag(c,q.x,q.y-64,q.h,q.v,!!t&&!dn&&q.v.keys.some(k=>k.startsWith(t)),false);meaning(c,q.x,q.y+92,q.v.vi);c.restore()}
  if(dn){c.fillStyle='#ffe27a';c.font='800 40px system-ui';c.textAlign='center';c.fillText('✓',q.x,q.y+36)}});
 // số thứ tự đã gõ
 for(let i=0;i<3;i++){const x=450+(i-1)*44,k=i<s.i;c.fillStyle=k?'#ffe27a':'rgba(30,8,16,.95)';c.beginPath();c.arc(x,448,12,0,TAU);c.fill();c.strokeStyle='#d9a441';c.lineWidth=2.5;c.stroke();c.fillStyle=k?'#2a1206':'#ffd9a0';c.font='800 15px "Be Vietnam Pro",system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,x,449);c.textBaseline='alphabetic'}
 // rèm kéo mở hai bên
 c.globalAlpha=1;const ow=lerp(470,64,o)+(end?400*ease(end)*(s.st==='lose'?1:0):0);for(const d of[0,1]){c.save();if(d){c.translate(W,0);c.scale(-1,1)}const q=c.createLinearGradient(0,0,ow,0);for(let i=0;i<=12;i++)q.addColorStop(i/12,i%2?'#8c1026':'#2c0410');c.globalAlpha=s.st==='win'?1-end:1;c.fillStyle=q;c.beginPath();c.moveTo(0,0);c.lineTo(ow,0);for(let y=0;y<=WALL;y+=30)c.lineTo(ow-8+Math.sin(y*.04+tick*3)*7,y);c.lineTo(0,WALL);c.fill();c.strokeStyle='#d9a441';c.lineWidth=4;c.stroke();c.restore()}
 if(s.bad>0){c.fillStyle=`rgba(255,30,60,${.3*s.bad})`;c.fillRect(0,0,W,H)}
 c.restore()}
// ---------- RỐI ĐỒNG MINH: rối gỗ mang hào quang xanh, dây nối về phi thuyền ----------
const AX=118,AY=462;
function allyDraw(c){if(b.mode==='play')return;const a=G.ally;c.save();
 if(!a){// ba cuộn dây đã thu
  for(let i=0;i<3;i++){const x=AX-34+i*34,y=AY+44,k=i<G.own;c.globalAlpha=k?1:.55;c.fillStyle='#4e2a0e';c.fillRect(x-11,y-14,22,5);c.fillRect(x-11,y+9,22,5);c.fillStyle=k?'#ff4a62':'#3a2430';c.fillRect(x-8,y-9,16,18);if(k){c.strokeStyle='#ffc8d0';c.lineWidth=1.3;for(let j=0;j<4;j++){c.beginPath();c.moveTo(x-8,y-6+j*5);c.lineTo(x+8,y-8+j*5);c.stroke()}c.globalCompositeOperation='lighter';glow(c,x,y,22,'rgba(255,90,110,.6)','rgba(255,50,80,0)');c.globalCompositeOperation='source-over'}}c.restore();return}
 let x=AX,y=AY+Math.sin(tick*3)*4,sc=.82,rot=0;const go=a.st==='go';if(go){const u=cl(a.e/.55),v=ease(u),r=cl((a.e-.55)/.5);x=lerp(AX,b.x,v)+Math.sin(u*Math.PI)*-60;y=lerp(AY,b.y+10,v)-Math.sin(u*Math.PI)*90;rot=u*TAU*2;sc=.82+.5*Math.sin(u*Math.PI);c.globalAlpha=1-r;
  c.globalCompositeOperation='lighter';for(let i=1;i<9;i++){const q=ease(cl(u-i*.035)),qx=lerp(AX,b.x,q)+Math.sin(cl(u-i*.035)*Math.PI)*-60,qy=lerp(AY,b.y+10,q)-Math.sin(cl(u-i*.035)*Math.PI)*90;glow(c,qx,qy,44-i*4,`rgba(140,240,255,${.55-i*.055})`,'rgba(60,160,255,0)')}c.globalCompositeOperation='source-over'}
 c.globalCompositeOperation='lighter';glow(c,x,y+14,78,`rgba(120,235,255,${.42+.1*Math.sin(tick*5)})`,'rgba(60,160,255,0)');
 const sx=SH.x+SH.dx,sy=SH.y+SH.lift;for(let i=0;i<3;i++){c.strokeStyle=i===1?'rgba(230,252,255,.9)':'rgba(90,220,255,.55)';c.lineWidth=i===1?1.5:3;c.beginPath();c.moveTo(sx,sy-6);c.quadraticCurveTo((sx+x)/2,Math.min(sy,y)-40+i*9+Math.sin(tick*3+i)*5,x+(i-1)*13,y-8);c.stroke()}
 c.globalCompositeOperation='source-over';c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);a.pup=a.pup||{slot:3,type:1,seed:2,snap:0,grow:1,flash:0,fall:0,v:a.v};a.pup.x=0;a.pup.y=-20;const bx=b.x,by=b.y;b.x=0;b.y=-60;pupDraw(c,a.pup);b.x=bx;b.y=by;
 // kiếm gỗ
 c.strokeStyle='#05030f';c.lineWidth=9;c.beginPath();c.moveTo(20,26);c.lineTo(44,-26);c.stroke();c.strokeStyle='#9ff5ff';c.lineWidth=5;c.stroke();c.restore();
 if(!go&&(b.mode==='strings'||b.mode==='vuln')){const t=nz(inp.value);c.globalAlpha=cl(a.t*2);BOARDS.woodTag(c,x+112,y-6,a.h,a.v,!!t&&a.v.keys.some(k=>k.startsWith(t)),false,130);meaning(c,x+112,y+16,a.v.vi,130)}
 c.restore()}
function strikeDraw(c){const s=G.st,t=s.t,sx=SH.x+SH.dx,sy=SH.y+SH.lift;
 if(t<1.95){c.save();c.globalCompositeOperation='lighter';const k=1-cl(t/1.9);for(let i=0;i<3;i++){c.strokeStyle=`rgba(255,${50+i*40},70,${.4+.4*Math.sin(tick*14+i)})`;c.lineWidth=2.5;c.beginPath();c.ellipse(SH.x,WALL+4,(40+k*160)*(1+i*.4),(8+k*30)*(1+i*.4),0,0,TAU);c.stroke()}c.strokeStyle='rgba(255,60,80,.6)';c.setLineDash([6,8]);c.beginPath();c.moveTo(SH.x,WALL+4);c.lineTo(sx,sy+20);c.stroke();c.setLineDash([]);c.restore()}
 if(t>=2&&t<2.7){const f=1-(t-2)/.7,w=70*f+10;c.save();c.globalCompositeOperation='lighter';const gg=c.createLinearGradient(SH.x-w,0,SH.x+w,0);gg.addColorStop(0,'rgba(255,40,70,0)');gg.addColorStop(.5,`rgba(255,230,220,${f})`);gg.addColorStop(1,'rgba(255,40,70,0)');c.fillStyle=gg;c.fillRect(SH.x-w,0,w*2,WALL+4);c.restore()}
 if(t<2){const p=eo(t/.9),ox=b.x,oy=b.y+10,orb=10+46*eo(t/1)*(t<1.9?1:0);c.save();c.fillStyle='#000';c.beginPath();c.arc(ox,oy,orb,0,TAU);c.fill();c.globalCompositeOperation='lighter';
  glow(c,ox,oy,orb*2.6,'rgba(224,24,50,.45)','rgba(224,24,50,0)');for(let i=0;i<3;i++){c.strokeStyle=i%2?'rgba(190,170,215,.8)':'rgba(255,170,90,.9)';c.lineWidth=3;c.beginPath();c.ellipse(ox,oy,orb*(1.3+i*.25),orb*(.35+i*.08),tick*(2+i)+i,0,TAU);c.stroke()}
  c.lineCap='round';(b.tips.flat()).forEach((T,i)=>{if(!T)return;const ex=lerp(T.x,sx+(i%5-2)*6,p),ey=lerp(T.y,sy,p);[[16,'rgba(255,40,70,.3)'],[6,'rgba(255,80,110,.8)'],[2.4,'#fff']].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(T.x,T.y);c.lineTo(ex+Math.sin(tick*40+i)*2,ey);c.stroke()})});
  if(t>.6){for(let k=0;k<3;k++){c.strokeStyle=k?'#fff':'rgba(255,60,120,.9)';c.lineWidth=k?1.2:3;c.beginPath();c.moveTo(ox,oy);for(let j=1;j<=8;j++)c.lineTo(lerp(ox,sx,j/8)+R(-14,14),lerp(oy,sy,j/8)+R(-14,14));c.stroke()}
   c.strokeStyle='rgba(255,200,170,.9)';c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.ellipse(sx,sy,20+i*3,8,tick*3+i,0,TAU);c.stroke()}}c.restore()}}
function giantString(c){const u=G.ud;if(!u)return;const t=u.t;let al=0;if(t<u.T1+.4)al=cl(Math.min((t-.2)/.4,1));else if(t>u.T3-.9&&t<u.T3+.4)al=1;if(al<=0)return;
 const hx=b.hand.x,hy=b.hand.y,taut=t>u.T1||t>u.T3-.1?0:1;c.save();c.globalAlpha=al;c.lineCap='round';[[22,'rgba(255,60,120,.18)'],[12,'rgba(255,200,120,.35)'],[5,'#fff0c0']].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(hx,-20);c.quadraticCurveTo(hx+Math.sin(tick*3)*18*taut,hy/2,hx,hy);c.stroke()});
 c.globalCompositeOperation='lighter';for(let j=0;j<5;j++){const y=((tick*220+j*130)%(hy+20));glow(c,hx,y,9,'rgba(255,230,170,.9)','rgba(255,120,150,0)')}c.restore()}

function shipDraw(c){const g=pupGame(),sh=pupShip(),id=SV.ship,x=sh.x+SH.dx,y=sh.y+SH.lift,art=SHIPBY[id].art,appear=g.ab?g.ab.appear:1,mv=Math.min(1,Math.abs(sh.tx-sh.x)/220);
  SH.x=sh.x;c.save();
  if(art||appear<1)SHIPFX.draw(c,id,x,y-(art?6:0)+Math.sin(tick*4)*3+g.rec*5,art?108:92,tick,{tilt:Math.max(-.25,Math.min(.25,(sh.tx-sh.x)*.002)),moving:mv,appear});
  else{const im=SPRI[id]||SPRI.yellow;if(im.complete&&im.width)c.drawImage(im,x-im.width,y-im.height+Math.sin(tick*4)*3+g.rec*5,im.width*2,im.height*2)}
  if(SH.fl>0){c.globalCompositeOperation='lighter';glow(c,x,y,60,`rgba(255,40,60,${SH.fl})`,'rgba(255,40,60,0)')}c.restore();
  const own=WPN.has(id),shots=pupShots(),fr=Math.floor(tick*18)%16;
  for(const s of shots){c.save();if(own)WPN.bullet(c,id,s,tick);else c.drawImage(SPRI.bullet,fr*40,0,40,40,s.x-19,s.y-19,38,38);c.restore()}
  if(own){c.save();if(g.mz>0)WPN.muzzle(c,id,sh.x,sh.y-44,g.mz/.12,tick);const d=Math.min(.05,Math.max(0,tick-(G.wt||tick)));G.wt=tick;WPN.impacts(c,g.wfx,d,tick);c.restore()}}

function scene(c){c.imageSmoothingEnabled=false;bgDraw(c);riftDraw(c);
 if(G.us&&G.us.go){const u=G.us,f=cl(u.sum+1.7-u.t)*(.6+.4*Math.random());c.save();c.globalCompositeOperation='lighter';G.cr.forEach(pts=>{[[9,`rgba(224,24,50,${.35*f})`],[2,`rgba(255,255,255,${f})`]].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()})});c.restore()}
 if(G.crt>0){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const dx=(i-4)*95,x=SH.x,y=WALL+3;c.strokeStyle=`rgba(255,${80+i*10},70,${G.crt})`;c.lineWidth=2+G.crt*3;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx*.3,y+16);c.lineTo(x+dx*.6,y+10+(i%3)*14);c.lineTo(x+dx,y+34+(i%2)*18);c.stroke()}c.restore()}
 if(G.ud){const u=G.ud,k=cl(Math.min(u.t/1.2,(u.T2+.5-u.t)/.5));if(k>0){c.save();const cx=b.x,cy=b.y-5,r=24+70*k;glow(c,cx,cy,r*2.4,`rgba(224,24,50,${.35*k})`,'rgba(224,24,50,0)');c.fillStyle='#000';c.beginPath();c.arc(cx,cy,r,0,TAU);c.fill();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){c.strokeStyle=i%2?'rgba(190,170,215,.8)':'rgba(255,170,90,.9)';c.lineWidth=3;c.beginPath();c.ellipse(cx,cy,r*(1.25+i*.22),r*(.3+i*.07),tick*(1.5+i)+i,0,TAU);c.stroke()}c.restore()}}
 stageBack(c);const solo=b.mode==='tug'||b.mode==='play';
 if(!solo)G.str.forEach(s=>pupDraw(c,s));bossDraw(c);shieldDraw(c);if(!solo){G.str.forEach(s=>strDraw(c,s));G.str.forEach(s=>labelDraw(c,s))}giantString(c);
 if(b.mode==='play')playDraw(c);if(b.mode!=='dead')allyDraw(c);if(b.mode==='tug')tugDraw(c);
 bossPanel(pupGame().boss,c);
 if(b.mode==='strike')strikeDraw(c);
 shipDraw(c);
 rocks.forEach(r=>{c.save();c.translate(r.x,r.y);c.rotate(r.rot);c.fillStyle='#1a1330';c.strokeStyle='#ff6a3a';c.lineWidth=2;c.beginPath();for(let i=0;i<7;i++){const a=i/7*TAU,rr=r.r*(.7+.3*((i*5)%3)/2);i?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fill();c.stroke();c.restore();c.strokeStyle='rgba(255,140,60,.4)';c.lineWidth=r.r*.6;c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x-r.vx*.12,r.y-r.vy*.12);c.stroke()});
 RG.forEach(r=>{c.strokeStyle=r.col.replace(/[\d.]+\)$/,(1-r.t*r.sp)*.9+')');c.lineWidth=r.w*(1-r.t*r.sp)+1;c.beginPath();c.ellipse(r.x,r.y,r.r,r.r*r.fl,0,0,TAU);c.stroke()});
 P.forEach(p=>{c.globalAlpha=cl(p.l/.5);c.fillStyle=p.c;c.fillRect(p.x,p.y,p.s,p.s)});c.globalAlpha=1}

function world(ctx,gb){
  let dt=Math.min(.05,Math.max(0,pupTime()-last));last=pupTime();if(G.hs>0){G.hs-=dt;dt*=.08}
  anim(gb,dt);
  // màn giới thiệu: chỉ vẽ nền + phi thuyền, phần còn lại do BOSSFX.puppet (cùng khuôn với các boss khác)
  if(gb.intro>0){ctx.save();ctx.imageSmoothingEnabled=false;bgDraw(ctx);shipDraw(ctx);ctx.restore();return}
  const fx=G.warp>.01||Math.abs(G.rot+G.shr)>.001||G.zoom>.002||G.chroma>.05||Math.hypot(G.shx,G.shy)>.6;
  if(!fx){ctx.save();scene(ctx);ctx.restore();return}
  if(!wc){[wc,wg]=mk(W*DPR,H*DPR);[tc,tg]=mk(W,H)}
  wg.setTransform(DPR,0,0,DPR,0,0);wg.globalAlpha=1;wg.globalCompositeOperation='source-over';scene(wg);
  ctx.save();ctx.fillStyle='#050208';ctx.fillRect(-20,-20,W+40,H+40);const sc=1+G.warp*.05+G.zoom+Math.hypot(G.shx,G.shy)*.0018;ctx.translate(W/2+G.shx,H/2+G.shy);ctx.rotate(G.rot+G.shr);ctx.scale(sc,sc);ctx.translate(-W/2,-H/2);
  if(G.warp>.01){for(let y=0;y<H;y+=5){const o=Math.sin(y*.045+tick*9)*G.warp*24+Math.sin(y*.11-tick*5)*G.warp*9;ctx.drawImage(wc,0,y*DPR,W*DPR,5*DPR,o,y,W,5)}}else ctx.drawImage(wc,0,0,W,H);
  const ch=Math.max(G.chroma,G.warp*.6);if(ch>.05){for(const[col,d]of[['#ff2060',1],['#5040c0',-1]]){tg.globalCompositeOperation='source-over';tg.drawImage(wc,0,0,W,H);tg.globalCompositeOperation='multiply';tg.fillStyle=col;tg.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5*Math.min(1,ch);ctx.drawImage(tc,d*ch*16,0,W,H)}}
  ctx.restore()}
function hudDraw(c){c.save();c.textBaseline='middle';
  if(b.mode!=='enter'&&b.mode!=='dead'){
    const X=222,Y=H-48,Wd=486,Hh=32;c.fillStyle='rgba(26,6,14,.96)';c.fillRect(X,Y,Wd,Hh);c.strokeStyle='#c8b8d8';c.lineWidth=2;c.strokeRect(X,Y,Wd,Hh);
    let txt='',u=0,col='#c8b8d8';
    if(b.mode==='strings'){const n=G.str.filter(s=>!s.snap).length;txt=`Cắt dây: còn ${n} sợi · gõ từ rồi nhấn Enter`;u=G.cyc/G.cycMax;col=u<.3?'#ff4060':'#c8b8d8'}
    else if(b.mode==='vuln'){txt='LỘ SƠ HỞ! Trả lời câu hỏi để gây sát thương';u=G.vuln/G.vmax;col='#ffd060'}
    else if(b.mode==='strike'){txt='Hết giờ!';col='#ff4060'}
    else if(b.mode==='tug'){txt='Kéo Co: gõ đúng để giật dây về phía bạn';u=(G.tug.pv+1)/2;col=u<.3?'#ff4060':'#ffd060'}
    else if(b.mode==='play'){txt=G.play.st==='show'?'Màn Kịch: nhớ thứ tự đèn rọi':'Màn Kịch: gõ 3 từ theo đúng thứ tự đèn';u=cl(G.play.left/G.play.T);col=u<.3?'#ff4060':'#ffd060'}
    c.fillStyle='#f3e7d0';c.font='600 15px "Be Vietnam Pro",system-ui';c.textAlign='center';c.fillText(txt,X+Wd/2,Y+Hh/2-1);if(u>0){c.fillStyle=col;c.fillRect(X,Y+Hh-5,Wd*cl(u),5)}
}

 const C=G.cast,t=C.t;if(t>=0&&t<1.9){const al=cl(Math.min(t/.3,(1.9-t)/.5)),y=245;c.save();c.globalAlpha=al;c.textAlign='center';c.fillStyle='rgba(10,2,6,.82)';c.fillRect(0,y-46,W,104);c.fillStyle=`rgba(${C.c},.9)`;c.fillRect(0,y-46,W,2);c.fillRect(0,y+56,W,2);c.font='bold 40px system-ui';c.letterSpacing='8px';c.fillStyle=`rgb(${C.c})`;c.fillText(C.n,450+(1-al)*30,y);c.letterSpacing='1px';c.font='14px system-ui';c.fillStyle='#f3e7d0';c.fillText(C.s,450,y+34);c.restore()}
 if(b.mode==='strike'&&G.st&&G.st.t<2){const v=cl(G.st.t/1.5),r=c.createRadialGradient(450,300,200,450,300,560);r.addColorStop(0,'rgba(80,0,10,0)');r.addColorStop(1,`rgba(160,0,30,${.55*v*(.7+.3*Math.sin(tick*16))})`);c.fillStyle=r;c.fillRect(0,0,W,H)}
 if(G.warp>.05){const w=G.warp;c.save();glow(c,450,300,170,`rgba(0,0,10,${w*.7})`,'rgba(0,0,10,0)');c.globalCompositeOperation='lighter';c.lineWidth=2.5;for(let k=0;k<5;k++){c.strokeStyle=`rgba(${k%2?'224,24,50':'190,170,215'},${w*.45})`;c.beginPath();for(let r=14;r<520;r+=8){const an=k*TAU/5+r*.014-tick*4;const x=450+Math.cos(an)*r,y=300+Math.sin(an)*r*.75;r<15?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}c.restore()}
 
 if(G.flash>0){c.fillStyle=`rgba(255,235,200,${G.flash*.6})`;c.fillRect(0,0,W,H)}
 if(G.ud&&G.warp>.05){c.fillStyle=`rgba(120,0,60,${G.warp*.18})`;c.fillRect(0,0,W,H)}
  c.restore()}
/* ---------- ảnh đại diện cho màn tổng kết ---------- */
const[pc,pg]=mk(216,252);pg.imageSmoothingEnabled=false;pg.drawImage(SPR[0],0,0,216,252);
SPRD.b5=pc.toDataURL();SPRI.b5=Object.assign(new Image(),{src:SPRD.b5});
/* Unstable Stage rung cả màn hình: chiến trường, bảng chữ, thanh máu, ô nhập (bàn phím cảm ứng đứng yên để bấm được) */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let shaking=false;
requestAnimationFrame(function quake(){requestAnimationFrame(quake);
  let g,on=false;try{g=pupGame();on=playing}catch(e){}// khung hình đầu có thể chạy trước khi các script sau nạp xong
  on=on&&g&&g.boss&&g.boss.pu&&!g.boss.dead&&G&&G.us;
  if(!on&&!shaking)return;shaking=!!on;
  const k=on?cv.clientWidth/900*(calm?.15:.5):0,v=on?`${(G.qx*k).toFixed(1)}px ${(G.qy*k).toFixed(1)}px`:'',r=on&&!calm?(G.qr*.07).toFixed(4)+'rad':'';
  for(const q of['#gameScr .bar','#gameScr .stage','#skbar','#gameScr .row']){const e=document.querySelector(q);if(e){e.style.translate=v;e.style.rotate=r}}});
function pupTime(){return performance.now()/1000}
function start(gb){init();gb.x=450;gb.y=BY+35;last=pupTime()}
// đúng chỗ phi thuyền đang hiện trên màn hình: kéo lên / giật ngang / lộn ngược / bóp méo / rung
function shipScreen(){let x=SH.x+SH.dx,y=SH.y+SH.lift;const rot=(G.rot||0)+(G.shr||0);
  if(G.warp>.01)x+=Math.sin(y*.045+tick*9)*G.warp*24+Math.sin(y*.11-tick*5)*G.warp*9;
  if(G.warp>.01||Math.abs(rot)>.001||G.zoom>.002||G.chroma>.05||Math.hypot(G.shx,G.shy)>.6){
    const sc=1+G.warp*.05+G.zoom+Math.hypot(G.shx,G.shy)*.0018,px=(x-W/2)*sc,py=(y-H/2)*sc,c=Math.cos(rot),n=Math.sin(rot);
    return{x:W/2+G.shx+px*c-py*n,y:H/2+G.shy+px*n+py*c,rot}}
  return{x,y,rot:0}}
return{start,update,submit,skill,world,shipScreen,hud:hudDraw,
  things:()=>(b.mode==='play'?G.play.L.filter(o=>!o.done):b.mode==='tug'?[]:G.str.filter(o=>!o.snap)).concat(G.ally&&G.ally.st==='idle'?[G.ally]:[]),
  peek:()=>({b,G}),
  // thân boss vẽ sạch lên bộ đệm của cinema, tâm tại (x,y)
  paint(g,x,y,ph){if(!b)init();const m=b.mode,t=b.t,p0=b.phase;b.mode='strings';if(ph)b.phase=ph;if(!playing)tick=performance.now()/1000;g.save();g.translate(x-b.x,y-b.y);bossDraw(g);g.restore();b.mode=m;b.t=t;b.phase=p0},breakAll:()=>G.str.forEach(snapStr),strike:startStrike,unstable:castUS,upside:castUD,tug:castTug,play:castPlay,own}})();

