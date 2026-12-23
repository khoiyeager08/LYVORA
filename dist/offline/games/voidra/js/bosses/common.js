const PHL=[14,10,7],PHR=[.6,.4,.2],ph=h=>G.boss&&(G.boss.fr||G.boss.b.an||G.boss.b.pu)?(h>70?1:h>35?2:3):(h>60?1:h>30?2:3);
// Chọn Q câu hỏi cho boss, xếp từ ngắn đến dài; khi Q > số từ thì lặp lại từ (không để 2 câu giống nhau liền kề)
function bossQs(pool,Q){const n=pool.length;let a=Array.from({length:Q},(_,i)=>pool[Math.round(i*(n-1)/(Q-1))]);
  for(let i=1;i<Q;i++)if(a[i]===a[i-1]){const j=a.findIndex((x,k)=>k>i&&x!==a[i]&&x!==a[i-1]&&(k+1>=Q||x!==a[k+1]));if(j>0){const t=a[i];a[i]=a[j];a[j]=t}}
  return a}
// Hết giờ = người chơi không biết từ này -> đổi từ khác (không tính vào số câu đã đúng)
function swapQ(){const b=G.boss,i=Math.min(b.qi,b.Q-1),old=b.qs[i];
  const skip=b.skip||(b.skip=[]);skip.push(old.en);if(skip.length>8)skip.shift();   // 8 từ vừa trượt chưa quay lại ngay
  let c=G.pool.filter(v=>!skip.includes(v.en));if(!c.length)c=G.pool.filter(v=>v.en!==old.en);if(!c.length)return;
  const ahead=new Set(b.qs.slice(i)),fresh=c.filter(v=>!ahead.has(v));if(fresh.length>=4)c=fresh;   // ưu tiên từ chưa nằm trong các câu sắp tới
  const near=c.filter(v=>Math.abs(v.len-old.len)<=2);if(near.length>=4)c=near;
  b.qs[i]=c[Math.floor(Math.random()*c.length)];inp.value=''}
function nextQ(){const b=G.boss,v=b.qs[Math.min(b.qi,b.Q-1)];b.cur={v,h:hint(v.en,PHR[b.phase-1])};b.t=b.limit}
// Bù trừ tỉ lệ: boss vừa ra về trọng số 1, các boss khác +1 (tối đa 4) -> boss lâu chưa gặp dễ ra hơn
function endlessNext(){
  G.boss=null;G.state='banner';G.bt=2.6;G.wave++;G.spawned=0;G.timer=0;G.hearts=Math.min(5,G.hearts+1);
  M=[];B=[];BO=[];ZQ=[];G.freeze=0;G.slow=0;G.azf=0;G.reload=0;G.tslow=0;G.shield=0;G.white=0;
  gainXP(100);float(FREE()?'HẠ BOSS!':'HẠ BOSS! +100',W/2,H/2-40,'#ffc24b');
  inp.value='';inp.placeholder='Gõ từ tiếng Anh rồi nhấn Enter';hud()}
function startBoss(){
  const D=dif(),bd=TEST&&TEST.boss?TEST.boss:G.diff==='ultra'?ULTRA.boss():pickBoss(),pool=G.pool.slice().sort((a,b)=>a.len-b.len||Math.random()-.5),n=pool.length;
  G.bossId=bd.id;G.boss={b:bd,x:W/2,y:-140,hp:100,shown:100,Q:D.bossQ,qs:bossQs(pool,D.bossQ),qi:0,phase:1,limit:(bd.frost?16:14)*D.bossT,t:(bd.frost?16:14)*D.bossT,xt:D.bossX?D.bossX[0]:99,intro:BOSSFX.IN,age:0,flash:0,wrong:0,dead:0,banner:null,cur:null,nl:bd.nlb?{}:null,sk:{cd:4,run:null,t:0,in:0},maxhp:100,fr:bd.frost?{heat:1,sp:null,spCd:4,ic:9,br:0,hit:false,st:1.5,azcd:6,az:null}:null,an:bd.an?anNew():null,pu:bd.pu?{}:null,tri:bd===BOSS_TRICLI?TRI.anew():null};
  if(bd.pu)PUP.start(G.boss);
  // Siêu khó: mỗi boss trong chuỗi vào trận với 60% máu, ở phase 2
  if(TEST&&TEST.boss||G.diff==='ultra'){const n=TEST&&TEST.boss?TEST.phase:2,t=G.boss;t.phase=n;t.hp=t.shown=G.diff==='ultra'&&n===2?60:(bd.frost||bd.an||bd.pu?[100,70,35]:[100,60,30])[n-1];
    if(n>1&&!bd.an&&!bd.nlb)t.limit=t.t=(bd.frost?[16,13,10]:PHL)[n-1]*D.bossT}
  G.state='boss';BO=[];M=[];B=[];ZQ=[];G.shield=0;G.tslow=0;nextQ();hud();inp.value='';inp.placeholder='Gõ đáp án để tấn công Boss';
  if(bd.pu){G.boss.cur=null;inp.placeholder='Gõ từ để cắt dây rồi nhấn Enter'}
  if(bd.nlb){G.boss.cur=null;{const one=l=>l.filter(v=>/^[a-z]+$/i.test(v.en)),q=one(G.pool);NO.cfg.pool=(q.length>=6?q:q.concat(one(VOC.filter(v=>v.u<=5)))).map(v=>[v.en.toLowerCase(),v.vi])}NO.cfg.cd.ph=15*(1+D.bossT)/2;NO.cfg.cd.ov=12*(1+D.bossT)/2}
}
// sang phase mới nếu máu đã xuống dưới mốc
function bossPhaseUp(b){const np=ph(b.hp);if(np>b.phase){b.phase=np;if(b.fr&&np===3){M.forEach(o=>boom(o.x,o.y));M=[];G.freeze=0;b.fr.spCd=5}b.limit=(b.fr?[16,13,10][np-1]:PHL[np-1])*dif().bossT;shake=14;G.white=.7;b.banner=b.fr?{t:np==2?'FROZEN STORM':'ABSOLUTE ZERO',s:np==2?'Bão tuyết! Thiên thạch rơi dồn dập!':'Sắp đóng băng cả chiến trường!',l:2.4}:{t:'PHASE '+np,s:np==2?'Boss tăng tốc tấn công!':'Boss cuồng nộ!!!',l:2.4};for(let i=0;i<3;i++)RG.push({x:b.x,y:b.y,l:.5+i*.15,t:.5+i*.15,c:'255,120,90'})}}
function bossAnswer(v){
  const b=G.boss;if(b.intro>0||b.hp<=0)return;
  if(b.fr&&b.fr.az){azAnswer(v);return}
  if(b.cur.v.keys.includes(v)){
    BO.forEach(o=>boom(o.x,o.y));BO=[];
    B.push({x:SH.x,y:SH.y-26,t:b,tr:[]});G.rec=1;G.mz=.12;inp.value='';if(G.slow>0)G.reload=RL;
    b.hp-=100/b.Q*ABL.bossMul();b.qi++;G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=15*mult();G.score+=p;G.kills++;gainXP(p);hud();
    if(b.fr)FSK.heat(.25);if(b.hp>0){bossPhaseUp(b);nextQ()}
  }else{G.combo=0;b.wrong++;if(b.fr)FSK.heat(-.07);miss(b.cur&&b.cur.v);hud();inp.classList.remove('bad');void inp.offsetWidth;inp.classList.add('bad');inp.select()}
}
// Di chuyển liền mạch: góc bắt đầu từ 0 khi hết màn xuất hiện (boss đứng đúng chỗ cũ), biên độ tăng dần,
// đổi phase không nhảy cóc, sau chiêu dịch chuyển thì lướt về chứ không biến về tức thì.
function bossMove(b,dt,sp,amp){b.ang=(b.ang||0)+dt*sp;b.amp=(b.amp||0)+(amp-(b.amp||0))*Math.min(1,dt*1.2);
  const tx=W/2+Math.sin(b.ang)*b.amp,step=dt*420;b.x+=Math.max(-step,Math.min(step,tx-b.x))}
function bossHit(){const b=G.boss;if(b.vo){VOR.hit(b);return}b.flash=1;shake=Math.max(shake,6);burst(b.x,b.y,'185,198,255');if(b.hp<=0&&!b.dead){b.dead=BOSSFX.DIE;BOSSFX.clean(b);G.white=.6}}
function fireBolts(x){const b=G.boss,D=dif(),n=x?1:Math.min(D.bolts[b.phase-1],3),sp=(x?D.xSpd:(b.phase===3?460:380)*D.bolt);
  for(let i=0;i<n;i++){const tx=SH.x+(i?rnd(-120,120):0),dx=tx-b.x,dy=SH.y-b.y-50,d=Math.hypot(dx,dy);BO.push({x:b.x+(i?50:0),y:b.y+50,vx:dx/d*sp,vy:dy/d*sp,v:b.cur&&b.cur.v})}}
function bossUpdate(dt){
  const b=G.boss;if(b.vo){VOR.update(b,dt);return}if(!(b.fr&&b.fr.az))b.age+=dt;b.flash=Math.max(0,b.flash-dt*4);b.shown+=(b.hp-b.shown)*Math.min(1,dt*3);
  if(b.banner){b.banner.l-=dt;if(b.banner.l<=0)b.banner=null}
  if(b.intro>0){b.intro-=dt;if(!b.pu){b.x=W/2;b.y=150}BOSSFX.tickShake(b,'in',BOSSFX.IN-b.intro,dt);return}
  if(b.dead>0){b.dead-=dt;BOSSFX.tickShake(b,'die',BOSSFX.DIE-b.dead,dt);if(b.dead<=0){b.dead=-1;if(G.diff==='ultra'&&!(TEST&&TEST.boss))ULTRA.next();else if(G.mode){draw();finish(true)}else endlessNext()}return}
  if(b.pu){if(b.hp>0)PUP.update(b,dt);return}
  const q=b.phase,sp=[.7,1.1,1.8][q-1];if(!b.an&&!(b.fr&&b.fr.az)&&!(b.nl&&b.nl.ov)){bossMove(b,dt,sp,70+30*q);const ty=150+Math.sin(b.ang*2)*8;b.y+=Math.max(-dt*260,Math.min(dt*260,ty-b.y))}
  if(b.hp<=0)return;
  if(b.b.nlb){nlTick(b,dt);return}
  if(b.an){anTick(b,dt);return}
  if(b.fr&&frostUpdate(dt))return;
  if(b.tri&&TRI.update(b,dt))return;
  b.t-=dt;if(b.t<=0){miss(b.cur&&b.cur.v);if(b.fr)FSK.heat(-.2);fireBolts();swapQ();nextQ()}
  if(!b.fr&&dif().bossX&&q>=2){b.xt-=dt;if(b.xt<=0){fireBolts(true);b.xt=dif().bossX[q-1]*(.85+Math.random()*.3)}}
  for(let i=BO.length-1;i>=0;i--){const o=BO[i];o.x+=o.vx*dt;o.y+=o.vy*dt;P.push({x:o.x,y:o.y,vx:rnd(-20,20),vy:rnd(-20,20),l:.3,t:.3,c:'255,120,60',s:6,k:'f'});
    if(o.y>=SH.y-14){BO.splice(i,1);miss(o.v);if(ABL.guard())continue;G.hearts--;G.combo=0;G.flash=1;boom(SH.x,SH.y,true);float('-1 máu',SH.x,SH.y-50,'#ff6b6b');hud();if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return}}}
}
