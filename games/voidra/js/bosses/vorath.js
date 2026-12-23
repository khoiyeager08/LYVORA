// ===== VORATH: luật đánh 5 phase =====
const BOSS_VORATH={id:9,vo:true,get n(){return VOR.named()?'VORATH':'???'},get t(){return VOR.named()?'Kẻ Nuốt Vạn Ngữ':'Không có tên trong từ điển nào'}};
// Chỉnh độ khó ở đây (giây): slam = cho mỗi cú giáng · eat = mỗi câu phase 2 · organ = mỗi cặp bộ phận · fall = chữ rơi · pull = tốc độ bị hút
const VORB={slam:[4.4,.26],eat:5.8,ecl:4.8,organ:10.4,fall:6,gap:1.9,pull:.08};   // slam: [gốc, thêm cho mỗi chữ cái trên 4]
const VOR=(()=>{
const{TAU,cl,lerp,eo,ei,seg,io,rn,mk,add,glow,ring,poly,GOLD,LET}=VART,VI='"Be Vietnam Pro",sans-serif',MONO='"Courier New",monospace';
const HX=[190,710];let b=null,v=null,last=0;
const known=()=>(SV.meta.stats.beatV||0)>0||!!(b&&b.dead);
const named=()=>known()||(SV.meta.stats.metV||0)>0||!!(G&&G.boss&&G.boss.vo);   // tên lộ ra từ màn xuất hiện, hồ sơ vẫn khoá tới khi hạ được
// ---------- từ ----------
function pick(avoid=[]){const g=G,used=new Set(avoid.concat(v.recent||[])),ok=x=>!x.keys.some(k=>used.has(k));let p=g.pool.filter(x=>x.len<=12&&ok(x));if(!p.length)p=g.pool.filter(x=>!x.keys.some(k=>avoid.includes(k)));if(!p.length)p=g.pool;
  const w=p[Math.random()*p.length|0];v.recent=(v.recent||[]).concat(w.keys[0]).slice(-6);return w}
const W_=(w,r)=>({v:w,h:hint(w.en,r),ov:null});
const activeKeys=()=>things().map(o=>o.v.keys[0]);
function things(){if(!v||b.dead||v.tr)return[];if(b.phase===1)return v.hands.map(h=>h.w);if(b.phase===2)return v.q&&v.q.type==='eat'?[v.q.w]:[];if(b.phase===3)return v.org.filter((o,i)=>v.on.includes(i)&&o.hp>0).map(o=>o.w);if(b.phase===4)return v.com.filter(c=>!c.dead).map(c=>c.w);return v.q?[v.q.w]:[]}
// ---------- vào trận ----------
function begin(phase=1,cine){
  if(!cine)if(BG&&BG.draw){const[c,g]=mk(W,H);try{BG.draw(g,tick)}catch(e){}VART.shards(c)}else VART.shards(null);
  G.state='boss';G.gaunt=G.gaunt||{list:[],i:5};G.bossId=9;M=[];B=[];BO=[];ZQ=[];G.freeze=G.slow=G.azf=G.reload=G.tslow=G.shield=0;inp.value='';inp.disabled=false;SH.vx=W/2;
  b=G.boss={b:BOSS_VORATH,vo:true,x:W/2,y:170,hp:100-(phase-1)*20,shown:100-(phase-1)*20,phase,intro:0,dead:0,age:0,flash:0,wrong:0,qi:0,Q:50,cur:null,banner:null,maxhp:100};
  v={fx:[],imm:0,recent:[],tr:null,perfect:true,souls:0};SPRD.b9=face();SPRI.b9=new Image();SPRI.b9.src=SPRD.b9;enter(phase);if(!cine){v.fade=1;SFX.play('v_roar')}hud()}
function enter(p){b.phase=p;v.on=[];v.q=null;v.com=[];v.t=0;SH.vx=W/2;SH.y=WALL-36;inp.classList.remove('silent');inp.value='';
  inp.placeholder=['Gõ từ của bàn tay sắp giáng xuống','Gõ trước khi nó nuốt hết chữ','Gõ từ trên bộ phận đang phát sáng','Bắn vỡ những từ nó phun ra','Gõ liên tục để thoát khỏi con ngươi'][p-1];
  if(p===1){v.hands=[0,1].map(i=>({i,w:W_(pick(),.4),up:0,hot:0,flash:0,hit:0,slam:0}));v.wait=1.6;v.raise=null;v.n1=0}
  if(p===2){v.n2=0;v.wait=1.2}
  if(p===3){v.org=VART.ORG.map((o,i)=>({hp:2,w:W_(pick(),.4),fl:0,i}));v.wait=1.4;v.swap=0}
  if(p===4){v.spawn=1;v.mouth=0;v.sil=9;v.silT=0;v.old=G.missed.slice().sort(()=>Math.random()-.5);v.perfect=true}
  if(p===5){v.d=.8;v.n=0;v.pd=.8;next5()}}
const next5=()=>{v.q={w:W_(pick(v.q?[v.q.w.v.keys[0]]:[]),.34)}};
// ---------- sát thương hai chiều ----------
const lo=()=>100-b.phase*20;
function harm(d){b.qi++;b.hp=Math.max(lo(),b.hp-d*ABL.bossMul());b.flash=1;G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=25*mult();G.score+=p;G.kills++;gainXP(p);hud()}
function hurt(){if(v.imm>0)return false;v.imm=1.1;shake=Math.max(shake,20);G.flash=1;if(ABL.guard())return false;G.hearts--;G.combo=0;boom(SH.x,SH.y,true);float('-1 máu',SH.x,SH.y-55,'#ff6b6b');hud();if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return true}return false}
function shot(x,y,col='255,232,180'){v.fx.push({k:'shot',x,y,sx:SH.x,sy:SH.y-30,t:0,d:.35,c:col});WPN.hit(G.wfx,SV.ship,x,y);G.rec=1;G.mz=.12;inp.value=''}
const burstL=(x,y,n,w)=>{for(let i=0;i<n;i++)v.fx.push({k:'let',x,y,a:Math.random()*TAU,s:80+Math.random()*330,ch:w?w[i%w.length].toUpperCase():LET[Math.random()*26|0],z:12+Math.random()*18,t:0,d:.7+Math.random()*.7})};
function wrong(){G.combo=0;b.wrong++;if(b.phase===4)v.perfect=false;hud();bad();inp.select()}
function hit(bb){bb.flash=1;shake=Math.max(shake,7)}
// ---------- gõ đáp án ----------
// mỗi từ gõ trúng được ghi lại: màn kết dùng chính những từ này làm xích
function submit(s){if(b.dead){VEND.submit(s);return}const q=b.qi,o=things().find(o=>o.v.keys.includes(s));strike(s);if(o&&b.qi>q)(G.said||(G.said=[])).push(o.v.en)}
function strike(s){if(v.tr){inp.value='';return}const is=o=>o&&o.v.keys.includes(s);
  if(b.phase===1){const h=v.hands.find(h=>is(h.w));if(!h)return wrong();if(!v.raise||!v.raise.set.includes(h.i)){inp.value='';if(v.raise)v.raise.T-=1;G.combo=0;hud();float('Sai tay!',HX[h.i],300,'#ff9a7a');SFX.play('wrong');return}
    shot(HX[h.i],240);burstL(HX[h.i],250,18,h.w.v.en);h.flash=1;h.hit=1;v.raise.set=v.raise.set.filter(i=>i!==h.i);h.w=W_(pick(activeKeys()),.4);SFX.play('v_parry');shake=Math.max(shake,12);harm(2.5);if(!v.raise.set.length){v.raise=null;v.wait=.75}return}
  if(b.phase===2){const q=v.q;if(!q||!is(q.w)||q.type==='ecl'&&q.st==='show')return q&&q.type==='ecl'&&q.st==='show'?(inp.value='',float('Hãy ghi nhớ...',W/2,440,'#ffd9a0')):wrong();shot(450,146,'255,190,110');burstL(450,146,24,q.w.v.en);SFX.play('v_parry');const e=q.type==='ecl';v.q=null;v.wait=.7;if(e)v.reveal=1;harm(e?4.2:2.4);return}
  if(b.phase===3){const o=v.org.find((o,i)=>v.on.includes(i)&&o.hp>0&&is(o.w));if(!o)return wrong();const p=VART.ORG[o.i];shot(p.x,p.y,p.c);o.hp--;o.fl=1;harm(2.01);
    if(o.hp<=0){SFX.play('v_break');shake=18;G.white=.5;burstL(p.x,p.y,34);v.fx.push({k:'boom',x:p.x,y:p.y,c:p.c,t:0,d:1})}else{SFX.play('v_parry');o.w=W_(pick(activeKeys()),.4)}
    if(v.on.every(i=>v.org[i].hp<=0)){v.on=[];v.wait=1.1}return}
  if(b.phase===4){const c=v.com.filter(c=>!c.dead&&is(c.w)).sort((x,y)=>y.k-x.k)[0];if(!c)return wrong();c.dead=.001;shot(c.x,c.y);burstL(c.x,c.y,20,c.w.v.en);SFX.play('v_parry');harm(1.85);return}
  if(!is(v.q&&v.q.w)){v.d-=.05;return wrong()}
  v.n++;v.d=Math.min(1,v.d+.21);shot(450,300,'255,170,90');burstL(450,300,22,v.q.w.v.en);SFX.play('v_parry');harm(0);b.hp=Math.min(b.hp,20*(1-v.n/10));
  if(v.n%2===0){v.souls++;v.fx.push({k:'soul',i:v.souls-1,t:0,d:1.7});SFX.play('v_soul')}if(v.n<10)next5();else{v.q=null;die()}}
function die(only){const seen=!!TEST||(SV.meta.stats.beatV||0)>0;b.hp=0;b.dead=1;v.q=null;v.com=[];v.fx=[];inp.classList.remove('silent');grant();VEND.start(seen,only);SPRD.b9=face()}
// ---------- mỗi khung hình ----------
function update(bb,dt){if(bb!==b)return;b.age+=b.dead?0:dt;b.flash=Math.max(0,b.flash-dt*3.4);b.shown+=(b.hp-b.shown)*Math.min(1,dt*3);v.imm=Math.max(0,v.imm-dt);if(v.fade)v.fade=Math.max(0,v.fade-dt*.7);v.reveal=Math.max(0,(v.reveal||0)-dt*1.4);
  for(const f of v.fx)f.t+=dt;v.fx=v.fx.filter(f=>f.t<f.d);
  if(b.dead){if(b.dead<0)return;const r=VEND.update(dt);if(r){b.dead=-1;if(r==='only')replayDone('Hết màn phong ấn',xemKet);else win()}return}
  if(v.tr){const T=v.tr;T.t+=dt;if(T.t<1.35)shake=Math.max(shake,4+T.t*7);if(T.t>=1.35&&!T.sw){T.sw=1;G.white=1.2;shake=26;if(T.from===4)v.perfectSaved=v.perfect;G.hearts=Math.min(5,G.hearts+(T.to===5?1:0));enter(T.to);v.wait=(v.wait||0)+1.4;hud()}if(T.t>=2.9)v.tr=null;return}
  if(b.hp<=lo()+.01&&b.phase<5){b.hp=lo();v.tr={t:0,from:b.phase,to:b.phase+1};v.q=v.q&&null;v.com=[];inp.value='';SFX.play('v_shift');return}
  if(b.phase===5&&b.hp<=.01){die();return}
  v.t+=dt;[u1,u2,u3,u4,u5][b.phase-1](dt)}
function u1(dt){for(const h of v.hands){h.flash=Math.max(0,h.flash-dt*2.5);h.hit=Math.max(0,h.hit-dt*1.5);const up=v.raise&&v.raise.set.includes(h.i);h.up+=((up?1:0)-h.up)*Math.min(1,dt*4);h.hot+=((up?1:0)-h.hot)*Math.min(1,dt*3);if(h.slam>0)h.slam=Math.max(0,h.slam-dt/.9)}
  if(!v.raise){if((v.wait-=dt)<=0){v.n1++;const both=v.n1>2&&(b.hp<91?v.n1%2===0:v.n1%4===0),set=both?[0,1]:[Math.random()*2|0],len=set.reduce((a,i)=>a+Math.max(0,v.hands[i].w.v.len-4),0);v.raise={set,t:0,T:VORB.slam[0]*(both?1.45:1)+len*VORB.slam[1]};SFX.play('v_raise')}return}
  const r=v.raise;r.t+=dt;if(r.t>r.T*.7)shake=Math.max(shake,2.5);if(r.t>=r.T){r.set.forEach(i=>{const h=v.hands[i];h.slam=1;miss(h.w.v);h.w=W_(pick(activeKeys()),.4)});v.raise=null;v.wait=1.5;SFX.play('v_slam');shake=26;v.fx.push({k:'quake',t:0,d:.9});hurt()}}
function u2(dt){if(!v.q){if((v.wait-=dt)>0)return;v.n2++;const ecl=v.n2%3===0,w=pick();v.q=ecl?{type:'ecl',st:'show',w:W_(w,1),t:0,T:VORB.ecl}:{type:'eat',w:W_(w,.72),t:0,T:VORB.eat+Math.max(0,w.len-6)*.35,eat:1.15};if(ecl)SFX.play('v_total');return}
  const q=v.q;q.t+=dt;if(q.type==='ecl'){if(q.st==='show'){if(q.t>=1.6){q.st='dark';q.t=0}return}}
  else if((q.eat-=dt)<=0){q.eat=1.05;const c=[...q.w.h],id=c.map((x,i)=>/[A-Za-z0-9]/.test(x)?i:-1).filter(i=>i>=0);if(id.length&&!q.w.ov){const i=id[Math.random()*id.length|0];v.fx.push({k:'eat',ch:c[i],x:450+(i-c.length/2)*22,y:366,t:0,d:.8});c[i]='_';q.w.h=c.join('');SFX.play('v_eat')}}
  if(q.t>=q.T){miss(q.w.v);v.q=null;v.wait=1.5;v.fx.push({k:'beam',x:SH.x,t:0,d:1});SFX.play('v_beam');hurt()}}
function u3(dt){for(const o of v.org)o.fl=Math.max(0,o.fl-dt*2.2);
  if(!v.on.length){if((v.wait-=dt)>0)return;const L=v.org.filter(o=>o.hp>0).map(o=>o.i).sort(()=>Math.random()-.5);v.on=L.slice(0,2);v.on.forEach(i=>{v.org[i].w=W_(pick(activeKeys()),.42)});v.ot=0;v.oT=VORB.organ*(v.on.length<2?.6:1);SFX.play('v_raise');return}
  v.ot+=dt;if(v.on.includes(3)&&v.org[3].hp>0&&(v.swap-=dt)<=0)v.swap=1.6;if(v.ot>=v.oT){v.on.forEach(i=>{if(v.org[i].hp>0){miss(v.org[i].w.v);v.fx.push({k:'orgbeam',x:VART.ORG[i].x,y:VART.ORG[i].y,c:VART.ORG[i].c,t:0,d:.9})}});v.on=[];v.wait=1.6;SFX.play('v_beam');hurt()}}
function u4(dt){v.mouth=Math.max(0,v.mouth-dt*1.1);const live=v.com.filter(c=>!c.dead);
  if((v.sil-=dt)<=0){if(v.silT<=0&&v.sil<=0){v.silT=6;v.sil=17;SFX.play('v_mute');inp.classList.add('silent')}}if(v.silT>0){v.silT-=dt;if(v.silT<=0)inp.classList.remove('silent')}
  if((v.spawn-=dt)<=0&&live.length<3&&!live.some(c=>c.k<.2)){v.spawn=VORB.gap;v.mouth=1;const ks=activeKeys();let w=null,old=false;while(v.old.length&&!w){const x=v.old.pop();if(!ks.includes(x.keys[0])){w=x;old=true}}w=w||pick(ks);const xs=[170,450,730].filter(x=>!live.some(c=>Math.abs(c.tx-x)<120));v.com.push({w:W_(w,.34),old,k:0,T:VORB.fall+Math.max(0,w.len-6)*.3,tx:xs[Math.random()*xs.length|0]||450,x:450,y:380,dead:0});SFX.play('v_spit')}
  for(const c of v.com){if(c.dead){c.dead+=dt;continue}c.k+=dt/c.T;const k=c.k;c.x=lerp(450,c.tx,eo(k*6));c.y=lerp(300,WALL-70,k*k*.35+k*.65);if(k>=1){c.dead=1;miss(c.w.v);v.perfect=false;burstL(c.x,WALL-40,24,c.w.v.en);v.fx.push({k:'quake',t:0,d:.7});SFX.play('v_slam');if(hurt())return}}
  v.com=v.com.filter(c=>c.dead<.5)}
function u5(dt){v.d-=VORB.pull*(1+v.n*.04)*dt;v.pd+=(v.d-v.pd)*Math.min(1,dt*5);const a=tick*.5;SH.vx=450+Math.cos(a)*lerp(30,215,cl(v.pd));SH.y=lerp(318,486,cl(v.pd))+Math.sin(a*2)*7;if(v.d<.3)shake=Math.max(shake,3);if(v.d<=0){v.d=.6;G.white=.8;SFX.play('v_slam');if(v.q)miss(v.q.w.v);if(hurt())return;next5()}}
// ghi thưởng ngay lúc hạ gục: thoát giữa màn kết cũng không mất chiến thắng
function grant(){const m=SV.meta;if(!TEST){ECO.bump('beatV');if(v.perfectSaved)ECO.bump('v4perfect');if(G.hearts>=4)ECO.bump('v4hearts');const s=m.sets.vor||(m.sets.vor=[]);if(G.mode){if(!s.includes(G.mode))s.push(G.mode)}else LEVELS.unitsOf(LEVELS.cur()).forEach(u=>s.includes(u)||s.push(u));
    ULTRA.record(9,b.age);if(!m.ships.includes('x_vorath')){m.ships.push('x_vorath');G.reward=['🛸 Phi thuyền độc quyền: Hư Môn']}const k=dkey(G.mode,G.diff);SV.stars[k]=Math.max(SV.stars[k]||0,G.hearts>=4?3:G.hearts>=2?2:1);save()}}
function win(){if(!TEST){ECO.check();save()}draw();finish(true)}
// nút Thoát / Esc giữa màn kết: đi thẳng tới bảng kết quả
function leave(){if(TEST||!b||!v||G.boss!==b||!(b.dead>0))return false;VEND.stop();b.dead=-1;win();return true}
// chỉ xem màn kết (nút xem lại trong Hồ sơ boss)
function finale(){begin(5,true);die(true)}
function song(){return!b||b.dead<0?null:b.dead?VEND.song():v.tr&&v.tr.t<1.3?null:b.phase===5?'vorath5':'vorath'}

// ================= VẼ =================
const isOn=o=>{const t=nz(inp.value);return!!t&&!(b.phase===4&&v.silT>0)&&o.v.keys.some(k=>k.startsWith(t))};
// phiến đá đen hàn vàng
function plate(g,x,y,w,h,on,hot,a=1){g.globalAlpha*=a;const P=[[x-w/2+14,y-h/2],[x+w/2-20,y-h/2+2],[x+w/2,y-h/2+16],[x+w/2-5,y+h/2-9],[x+w/2-20,y+h/2],[x-w/2+9,y+h/2-3],[x-w/2,y+h/2-20],[x-w/2+3,y-h/2+12]];g.save();g.shadowColor=on?'#fff0c0':hot?'#ff5a30':'rgba(255,196,110,.7)';g.shadowBlur=on?26:14;poly(g,P,'rgba(9,5,13,.95)',on?'#fff3cf':hot?'#ff8a5a':'#e8b45e',on?3.4:2.4);g.restore();
  g.strokeStyle='rgba(255,214,140,.22)';g.lineWidth=1.4;g.beginPath();g.moveTo(x-w/2+22,y-h/2);g.lineTo(x-w/2+40,y-h*.12);g.lineTo(x-w/2+28,y+h/2);g.moveTo(x+w/2-40,y+h/2);g.lineTo(x+w/2-30,y);g.lineTo(x+w/2-50,y-h/2);g.stroke()}
function tag(g,x,y,o,{f=null,hot=0,vi=true,sub='',big=0,a=1}={}){g.save();g.textAlign='center';g.textBaseline='middle';const s=big?26:18,h=[...o.h].join('');g.font=`700 ${s}px ${MONO}`;const w=cl(Math.max(big?300:150,g.measureText(h).width+(big?90:36)),0,big?600:260),H_=big?96:64;x=cl(x,w/2+6,W-w/2-6);plate(g,x,y,w,H_,isOn(o),hot,a);
  g.font=`700 ${big?22:16}px ${VI}`;g.fillStyle='#fff8ea';if(vi)g.fillText(o.v.vi,x,y-(big?20:12),w-24);g.font=`700 ${s}px ${MONO}`;g.fillStyle=hot?'#ffb08a':'#ffdf9e';g.fillText(h,x,y+(big?14:11),w-16);
  if(f!=null){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x-w/2+18,y+H_/2-10,w-36,4);g.fillStyle=f<.3?'#ff4a34':'#ffd58a';g.fillRect(x-w/2+18,y+H_/2-10,(w-36)*cl(f),4)}if(sub){g.font=`700 12px ${VI}`;g.fillStyle='#ffb08a';g.fillText(sub,x,y-H_/2-10)}g.restore()}
function form(g,p,t,live){const f=b?b.flash:0;
  if(p===1){VART.rift(g,450,168,268+Math.sin(t)*5,176,t,3);if(live)add(g,()=>glow(g,450,168,220,GOLD,.18));VART.mask(g,450,172+Math.sin(t*1.1)*6,.96,t,{crack:live?cl((100-b.hp)/20):.4,flash:f*.8,mouth:live&&v.raise?.35:0});
    [0,1].forEach(i=>{const h=live&&v.hands?v.hands[i]:{up:0,hot:0,flash:0,hit:0,slam:0},d=i?-1:1,sl=h.slam>0?Math.sin(Math.min(1,(1-h.slam)*3.2)*Math.PI/2)*(h.slam>.35?1:h.slam/.35):0,x=lerp(HX[i],SH.x+(i?46:-46),sl)-d*h.hit*26,y=214+Math.sin(t*1.2+i*2)*8-h.up*60-h.hit*52+sl*268;
      VART.hand(g,x,y,.92+h.up*.12+sl*.2,Math.PI*(i?-.94:.94)+d*h.up*.16,lerp(.14,.02,h.up)+.5*sl,t+i,{flip:!!i,hot:h.hot,flash:h.flash,arm:620})})}
  else if(p===2)VART.form2(g,t,{hot:live&&v.q?v.q.t/v.q.T*.7:0,flash:f*.7});
  else if(p===3)VART.form3(g,t,live&&v.org?{hp:v.org.map(o=>o.hp),on:v.on,fl:v.org.map(o=>o.fl)}:{});
  else if(p===4)VART.form4(g,t,{mouth:live?v.mouth||0:.3+.3*Math.sin(t*1.5),flash:f,hot:live&&v.silT>0?1:0});
  else VART.form5(g,t,{lid:live&&v.tr?io((v.tr.t-1.35)/1.1):1,pupil:live?lerp(196,150,cl(v.pd)):172})}
function soulCol(i){return['140,255,100','160,228,255','224,92,255','63,240,208','255,90,112'][i%5]}
function drawShip(g){SHIPFX.draw(g,SV.ship,SH.x,SH.y-6+Math.sin(tick*4)*3+G.rec*5,b.phase===5?82:100,tick,{tilt:0,moving:b.phase===5?.6:0,appear:G.ab?G.ab.appear:1});if(!SHIPBY[SV.ship].art){const im=SPRI[SV.ship];if(im&&im.width)g.drawImage(im,SH.x-im.width,SH.y-im.height,im.width*2,im.height*2)}
  if(v.imm>0){add(g,()=>ring(g,SH.x,SH.y,52,'255,120,90',4,v.imm))}}
function skillsBack(g){const t=tick;
  if(b.phase===1&&v.raise)for(const i of v.raise.set){const k=cl(v.raise.t/v.raise.T);add(g,()=>{const q=g.createLinearGradient(0,300,0,WALL);q.addColorStop(0,'rgba(255,70,40,0)');q.addColorStop(1,`rgba(255,70,40,${.2+.45*k})`);g.fillStyle=q;poly(g,[[HX[i]-60,300],[HX[i]+60,300],[SH.x+90,WALL],[SH.x-90,WALL]],q);ring(g,SH.x,SH.y+10,150-96*k,'255,90,60',3,.4+.6*k,.4)})}
  if(b.phase===3&&v.on.includes(4)&&v.org[4].hp>0){const R=250,q=g.createRadialGradient(SH.x,SH.y-90,R*.5,SH.x,SH.y-90,R*2.4);q.addColorStop(0,'rgba(1,0,6,0)');q.addColorStop(1,'rgba(1,0,6,.78)');g.fillStyle=q;g.fillRect(0,0,W,H)}
  if(b.phase===3&&v.on.includes(1)&&v.org[1].hp>0){g.fillStyle='rgba(160,220,255,.1)';g.fillRect(0,0,W,H);for(let i=0;i<60;i++){const x=(rn(i)*W-t*(190+rn(i+1)*200))%W;g.fillStyle='rgba(235,248,255,.7)';g.fillRect(x<0?x+W:x,(rn(i+2)*H+t*150)%H,5,2)}}}
function skillsFront(g){const t=tick,p=b.phase;
  if(p===1){v.hands.forEach(h=>{const up=v.raise&&v.raise.set.includes(h.i);tag(g,HX[h.i],up?396:386,h.w,{hot:up,f:up?1-v.raise.t/v.raise.T:null,a:up?1:.5,sub:up?'SẮP GIÁNG XUỐNG':''})})}
  if(p===2&&v.q){const q=v.q;if(q.type==='eat')tag(g,450,362,q.w,{big:1,f:1-q.t/q.T,hot:q.t/q.T>.7});
    else if(q.st==='show')tag(g,450,362,q.w,{big:1,sub:'GHI NHỚ'});
    else{const k=cl(q.t*3);g.fillStyle=`rgba(0,0,0,${.93*k})`;g.fillRect(-20,-20,W+40,H+40);VART.eclipse(g,450,146,72,t,.55);g.save();g.textAlign='center';plate(g,450,362,330,88,false,true);g.font=`700 19px ${VI}`;g.fillStyle='#ffd9a0';g.fillText('Từ vừa rồi là gì?',450,356);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(310,380,280,5);g.fillStyle=q.t/q.T>.7?'#ff4a34':'#ffd58a';g.fillRect(310,380,280*(1-q.t/q.T),5);g.restore()}}
  if(p===3){v.on.forEach(i=>{const o=v.org[i];if(o.hp<=0)return;const d=VART.ORG[i];let w=o.w;if(v.on.includes(3)&&v.org[3].hp>0&&v.swap>1.32&&!w.ov)w={v:w.v,ov:1,h:[...w.h].map(c=>c===' '?' ':'#%&?$'[Math.random()*5|0]).join('')};
        let x=d.lx,y=d.ly;if(v.on.includes(2)&&v.org[2].hp>0){x+=Math.sin(t*2.3+i)*26;y+=Math.cos(t*1.9+i)*10}tag(g,x,y,w,{f:1-v.ot/v.oT,hot:v.ot/v.oT>.7,sub:d.n+' '+'◆'.repeat(o.hp)+'◇'.repeat(2-o.hp)});
        if(v.on.includes(1)&&v.org[1].hp>0){g.save();g.globalAlpha=.42;for(let k=0;k<4;k++){const X=x-70+k*44;poly(g,[[X-15,y-34],[X+12,y-36],[X+3,y-8+(k%2)*13]],'#dff6ff')}g.restore()}});
    if(v.on.includes(0)&&v.org[0].hp>0){const k=cl(v.ot/v.oT);add(g,()=>[[-27,'255,70,90'],[0,'255,205,60'],[27,'190,110,255']].forEach(([dx,c],i)=>{const a=Math.sin(t*(1.4+i*.3)+i)*(1-k)*260;line2(g,450+dx,96,SH.x+a,SH.y,`rgba(${c},${.2+.6*k})`,1.5+3*k)}))}}
  if(p===4){for(const c of v.com){if(c.dead)continue;const u=c.k;add(g,()=>{for(let i=0;i<9;i++){const yy=c.y-24-i*17;g.font=`700 ${20-i*1.4}px "Chakra Petch",serif`;g.textAlign='center';g.fillStyle=`rgba(255,${210-i*16},${120-i*10},${.75-i*.08})`;g.fillText(c.w.v.en[i%c.w.v.en.length].toUpperCase(),c.x+Math.sin(t*8+i)*8,yy)}glow(g,c.x,c.y,84,u>.7?'255,70,40':'255,180,90',.5)});tag(g,c.x,c.y,c.w,{hot:u>.7,sub:c.old?'TỪ BẠN ĐÃ SAI':''})}
    if(v.silT>0){const a=Math.min(1,v.silT);g.save();g.globalAlpha=a;g.textAlign='center';plate(g,450,WALL-6,350,30,false,true);g.font=`700 14px ${VI}`;g.fillStyle='#ffb79a';g.fillText('CÂM LẶNG · nó đang nuốt chữ bạn gõ · '+Math.ceil(v.silT)+'s',450,WALL-1);g.restore()}}
  if(p===5&&v.q){tag(g,450,112,v.q.w,{big:1,f:cl(v.d),hot:v.d<.3});g.save();for(let i=0;i<10;i++){const x=450+(i-4.5)*30,k=i<v.n;g.beginPath();g.arc(x,178,8,0,TAU);g.fillStyle=k?'#ffe9b8':'rgba(20,4,8,.9)';g.fill();g.strokeStyle='#ffcf8a';g.lineWidth=2;g.stroke()}g.restore();
    for(let i=0;i<5;i++){const x=i<3?70:830,y=[210,300,390,250,345][i],k=i<v.souls;add(g,()=>{glow(g,x,y,k?20:34,soulCol(i),k?.25:.6+.2*Math.sin(t*3+i))});if(!k){g.strokeStyle='#d9ccb8';g.lineWidth=2.5;for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(x+j*9,y-24);g.lineTo(x+j*9,y+24);g.stroke()}g.beginPath();g.arc(x,y,24,0,TAU);g.stroke()}}}}
const line2=(g,x0,y0,x1,y1,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
function beamV(g,x,k,c,w){const q=g.createLinearGradient(x-w,0,x+w,0);q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(.5,`rgba(255,255,245,${k})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-w,120,w*2,WALL-116)}
function fxDraw(g){for(const f of v.fx){const k=f.t/f.d;add(g,()=>{
  if(f.k==='shot'){line2(g,f.sx,f.sy,f.x,f.y,`rgba(${f.c},${.6*(1-k)})`,16*(1-k));line2(g,f.sx,f.sy,f.x,f.y,`rgba(255,255,255,${1-k})`,5*(1-k));ring(g,f.x,f.y,20+eo(k)*90,f.c,7*(1-k),1-k)}
  if(f.k==='let'){const d=f.s*eo(k);g.font=`700 ${f.z}px "Chakra Petch",serif`;g.textAlign='center';g.fillStyle=`rgba(255,226,160,${1-k})`;g.fillText(f.ch,f.x+Math.cos(f.a)*d,f.y+Math.sin(f.a)*d+k*k*60)}
  if(f.k==='eat'){const u=ei(k);g.font='700 28px '+MONO;g.textAlign='center';g.fillStyle=`rgba(255,200,120,${1-k*.6})`;g.fillText(f.ch,lerp(f.x,450,u)+Math.sin(k*9)*26*(1-k),lerp(f.y,146,u));glow(g,lerp(f.x,450,u),lerp(f.y,146,u),22,'255,170,80',.7)}
  if(f.k==='beam'){beamV(g,f.x,(1-k),'255,130,40',150*(1-k*.6));glow(g,f.x,WALL-20,210,'255,150,60',1-k)}
  if(f.k==='orgbeam'){line2(g,f.x,f.y,SH.x,SH.y,`rgba(${f.c},${1-k})`,34*(1-k));line2(g,f.x,f.y,SH.x,SH.y,`rgba(255,255,255,${1-k})`,11*(1-k));glow(g,SH.x,SH.y,170,f.c,1-k)}
  if(f.k==='boom'){for(let i=0;i<4;i++)ring(g,f.x,f.y,eo(cl(k*1.4-i*.12))*300,i%2?'255,255,255':f.c,12*(1-k),1-k);glow(g,f.x,f.y,260*(1-k)+30,f.c,1-k)}
  if(f.k==='quake'){for(let i=0;i<3;i++)ring(g,SH.x,WALL-6,eo(cl(k*1.3-i*.12))*560,i%2?'255,255,255':'255,120,60',14*(1-k),1-k,.2);g.strokeStyle=`rgba(255,170,90,${1-k})`;g.lineWidth=3;for(let i=0;i<11;i++){let x=SH.x,y=WALL;const d=(i-5)*1;g.beginPath();g.moveTo(x,y);for(let j=0;j<5;j++){x+=d*18+(rn(i*5+j)-.5)*22;y-=(rn(i*7+j)-.2)*18;g.lineTo(x,y)}g.stroke()}}
  if(f.k==='soul'){const x0=f.i<3?70:830,y0=[210,300,390,250,345][f.i],c=soulCol(f.i),u=io(k*1.15),im=soulImg(f.i);const x=lerp(x0,450,u)+Math.sin(u*Math.PI)*(f.i<3?-60:60),y=lerp(y0,300,u)-Math.sin(u*Math.PI)*170;for(let j=0;j<8;j++){const q=io(cl(k*1.15-j*.03));glow(g,lerp(x0,450,q)+Math.sin(q*Math.PI)*(f.i<3?-60:60),lerp(y0,300,q)-Math.sin(q*Math.PI)*170,50-j*5,c,.5-j*.05)}if(im&&k<.9){g.globalAlpha=.85;const s=.5+.35*Math.sin(u*Math.PI);g.drawImage(im,x-im.width*s/2,y-im.height*s/2,im.width*s,im.height*s);g.globalAlpha=1}if(k>.85){const e=(k-.85)/.15;glow(g,450,300,330*e,c,1-e);for(let j=0;j<3;j++)ring(g,450,300,e*(280+j*90),c,12*(1-e),1-e)}}})}}
// bóng linh hồn 5 boss: lấy đúng hình phase 3, nhuộm màu, dựng một lần
const SIMG={};function soulImg(i){if(SIMG[i])return SIMG[i];try{const src=BOSSFX.paint(VCON.fake(i,3)),[c,g]=mk(src.width,src.height);g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(${soulCol(i)},.62)`;g.fillRect(0,0,c.width,c.height);return SIMG[i]=c}catch(e){return null}}
// thanh máu 5 đoạn
function bar(g){if(b.dead)return;const w=640,x=(W-w)/2,y=16,k=b.phase;g.save();g.fillStyle='rgba(4,1,6,.86)';g.fillRect(x-5,y-5,w+10,20);for(let i=0;i<5;i++){const X=x+i*(w/5)+1.5,ww=w/5-3,ph=5-i,full=cl((b.hp-(5-ph)*20)/20,0,1);const j=i,lo_=j*20,f=cl((b.hp-lo_)/20),s=cl((b.shown-lo_)/20);g.fillStyle='#24101a';g.fillRect(X,y,ww,10);g.fillStyle='#fff';g.fillRect(X,y,ww*s,10);const q=g.createLinearGradient(X,0,X+ww,0);q.addColorStop(0,'#c01a28');q.addColorStop(1,'#ffb45a');g.fillStyle=q;g.fillRect(X,y,ww*f,10)}
  g.strokeStyle='#e8b45e';g.lineWidth=1.5;g.strokeRect(x-5,y-5,w+10,20);g.font='700 13px "Chakra Petch",sans-serif';g.textAlign='left';g.fillStyle='#ffe2ae';g.fillText(BOSS_VORATH.n,x-2,y+30);g.textAlign='right';g.fillText('I II III IV V'.split(' ')[k-1],x+w+2,y+30);g.restore()}
// thanh máu ghép lại từng đoạn ở cuối màn xuất hiện; k=1 trùng khít với bar()
function barIn(g,k){const w=640,x=(W-w)/2,y=16,o=eo(k/.22);g.save();add(g,()=>glow(g,450,21,360*o,'255,170,80',.5*(1-k)));g.fillStyle='rgba(4,1,6,.86)';g.fillRect(450-(w/2+5)*o,y-5,(w+10)*o,20);for(let i=0;i<5;i++){const at=.17+i*.147,u=eo((k-at)/.13),X=x+i*(w/5)+1.5,ww=w/5-3;if(k<at)continue;const dy=(1-u)*-26;g.globalAlpha=u;g.fillStyle='#24101a';g.fillRect(X,y+dy,ww,10);const q=g.createLinearGradient(X,0,X+ww,0);q.addColorStop(0,'#c01a28');q.addColorStop(1,'#ffb45a');g.fillStyle=q;g.fillRect(X,y+dy,ww,10);const f=cl(1-(k-at)/.24);if(f>0){g.fillStyle=`rgba(255,250,235,${f})`;g.fillRect(X,y+dy,ww,10)}g.globalAlpha=1}
  g.strokeStyle='#e8b45e';g.lineWidth=1.5;g.strokeRect(450-(w/2+5)*o,y-5,(w+10)*o,20);g.globalAlpha=seg(k,.55,.85);g.font='700 13px "Chakra Petch",sans-serif';g.textAlign='left';g.fillStyle='#ffe2ae';g.fillText('VORATH',x-2,y+30);g.textAlign='right';g.fillText('I',x+w+2,y+30);g.restore()}
function floor(g){const q=g.createLinearGradient(0,WALL-4,0,H);q.addColorStop(0,'#12070c');q.addColorStop(1,'#040205');g.fillStyle=q;g.fillRect(0,WALL+4,W,H-WALL);g.strokeStyle='#ff5a3a';g.lineWidth=3;g.beginPath();g.moveTo(0,WALL+4);g.lineTo(W,WALL+4);g.stroke();drawHearts()}
function particles(g){g.save();g.globalCompositeOperation='lighter';for(const r of RG){const k=1-r.l/r.t;g.strokeStyle=`rgba(${r.c},${1-k})`;g.lineWidth=4*(1-k)+1;g.beginPath();g.arc(r.x,r.y,10+k*70,0,TAU);g.stroke()}for(const p of P)if(p.k==='x'){g.fillStyle=`rgba(${p.c},${p.l/p.t})`;g.fillRect(p.x,p.y,p.s,p.s)}g.restore();if(WPN.has(SV.ship)){g.save();if(G.mz>0)WPN.muzzle(g,SV.ship,SH.x,SH.y-44,G.mz/.12,tick);WPN.impacts(g,G.wfx,Math.min(.05,Math.max(0,tick-(v.wt||tick))),tick);g.restore()}else G.wfx.length=0;v.wt=tick}
function overlay(g){if(G.white>0){g.fillStyle=`rgba(255,240,215,${Math.min(1,G.white*.75)})`;g.fillRect(-30,-30,W+60,H+60)}if(G.flash>0){const q=g.createRadialGradient(450,300,220,450,300,560);q.addColorStop(0,'rgba(255,0,30,0)');q.addColorStop(1,`rgba(255,0,30,${.55*G.flash})`);g.fillStyle=q;g.fillRect(-30,-30,W+60,H+60)}
  g.textAlign='center';for(const f of FT){g.globalAlpha=Math.min(1,f.l);g.fillStyle=f.c;g.font='800 24px '+VI;g.fillText(f.t,f.x,f.y)}g.globalAlpha=1}
function frame(){const g=ctx,t=tick;g.setTransform(DPR,0,0,DPR,0,0);g.imageSmoothingEnabled=true;g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();if(shake>0)g.translate((Math.random()-.5)*shake*2,(Math.random()-.5)*shake*2);
  if(b.phase===3&&v.on.includes(2)&&v.org[2].hp>0&&!v.tr){g.translate(450,300);g.rotate(Math.sin(t*1.6)*.035);g.scale(1.05,1.05);g.translate(-450,-300)}
  if(b.dead){VEND.draw(g);overlay(g);g.restore();return}
  const T=v.tr,p=b.phase;if(p<5||T&&T.t<1.35)VART.backdrop(g,t,p);
  if(T){const k=T.t;if(k<1.35){const u=k/1.35;g.save();g.translate(450+(Math.random()-.5)*20*u,250);g.scale(1+u*.09,1+u*.09);g.translate(-450,-250);form(g,T.from,t,true);g.restore();add(g,()=>{for(let i=0;i<18;i++){const a=i*TAU/18+rn(i)*.3,on=seg(u,rn(i)*.6,rn(i)*.6+.3);if(on)poly(g,[[450,230],[450+Math.cos(a-.03)*760*on,230+Math.sin(a-.03)*760*on],[450+Math.cos(a+.03)*760*on,230+Math.sin(a+.03)*760*on]],`rgba(255,236,190,${.4*on})`)}glow(g,450,230,90+u*330,'255,240,210',u)});VCON.cracks(g,.25+u*(.45+T.from*.08),.9,450,235);const tw=eo(seg(u,.1,.4))*26+ei(seg(u,.55,1))*(150+T.from*40);for(const d of[-1,1])if(u>.08)VART.hand(g,450+d*(tw+6)+(Math.random()-.5)*4*u,235,lerp(.5,1.1+T.from*.07,eo(seg(u,.08,.35))),d*Math.PI/2,.9,t+d,{flip:d<0,arm:0,pose:'rim',hot:.3+.6*u})}
    else{const u=eo((k-1.35)/1.2);g.save();g.translate(450,280);g.scale(1.35-.35*u,1.35-.35*u);g.translate(-450,-280);form(g,p,t,true);g.restore();add(g,()=>{for(let i=0;i<4;i++){const q=cl((k-1.35)/1.3-i*.1);if(q>0)ring(g,450,250,eo(q)*800,i%2?'255,255,255':GOLD,20*(1-q),1-q)}g.font='700 26px "Chakra Petch",serif';g.textAlign='center';for(let i=0;i<60;i++){const a=rn(i)*TAU,d=u*(120+rn(i+1)*560);g.fillStyle=`rgba(255,226,160,${1-u})`;g.fillText(LET[i%26],450+Math.cos(a)*d,250+Math.sin(a)*d)}})}}
  else form(g,p,t,true);
  if(!T)skillsBack(g);if(p<5)floor(g);else drawHearts();drawShip(g);fxDraw(g);particles(g);if(!T)skillsFront(g);bar(g);if(G.ab)ABL.draw();if(v.fade){g.fillStyle=`rgba(0,0,0,${v.fade})`;g.fillRect(-20,-20,W+40,H+40)}overlay(g);g.restore()}
// ---------- ảnh hồ sơ ----------
function portrait(g,ph,t,dark){const w=g.canvas.width,h=g.canvas.height,s=Math.max(w/900,h/600);g.save();g.scale(s,s);g.translate((w/s-900)/2,(h/s-600)/2);if(dark){g.fillStyle='#050106';g.fillRect(0,-100,900,800);g.save();VART.mask(g,450,300,1.25,t,{crack:0});g.restore();g.fillStyle='rgba(0,0,0,.965)';g.fillRect(0,-100,900,800)}else{if(ph<5)VART.backdrop(g,t,ph);const b0=b,v0=v;b=null;try{form(g,ph,t,false)}finally{b=b0;v=v0}}g.restore()}
const FC={};function face(){const k=named()?1:0;if(FC[k])return FC[k];const[c,g]=mk(260,260);if(k)VART.mask(g,130,140,.72,1,{crack:1});else{VART.mask(g,130,140,.72,1,{crack:0});g.globalCompositeOperation='source-atop';g.fillStyle='rgba(6,2,8,.96)';g.fillRect(0,0,260,260);g.globalCompositeOperation='source-over';g.font='700 120px "Chakra Petch",sans-serif';g.textAlign='center';g.fillStyle='#ff3a4a';g.fillText('?',130,182)}return FC[k]=c.toDataURL()}
return{leave,finale,tag,known,named,barIn,begin,update,submit,hit,frame,form:(g,p,t)=>form(g,p,t,false),portrait,face,things,song,overlay,drawShip,floor,soulCol,soulImg,peek:()=>({b,v})}})();
