// ===== Trong trận: kỹ năng chủ động, kỹ năng bị động, thưởng Vàng / Tinh Thạch =====
const ABL=(()=>{
const A=()=>G&&G.ab,on=id=>A()&&A().act[id]>0,L=id=>ECO.lv(id);
const skLv=id=>SV.meta.skills[id]||1;
const cdOf=id=>SKILLBY[id].cd*(1-.08*(skLv(id)-1))*(1-.04*L('energy'));
const durOf=id=>SKILLBY[id].dur*(1+.15*(skLv(id)-1))*(id==='shield'||id==='overdrive'||id==='supernova'?1+.1*L('shield'):1);
const bar=()=>document.getElementById('skbar');
function start(){
  const m=SV.meta,a=G.ab={act:{},cd:{},load:TEST&&!FREE()?SKILLS.map(s=>s.id).filter(i=>m.skills[i]).slice(0,1):m.loadout.slice(0,1),used:new Set(),last:-9,t:0,frac:0,gold:0,crystal:0,wave:G.wave,bossWave:false,items:{},fx:[],appear:0,next:0,left:0};
  if(!TEST){for(const it of ITEMS)if(m.armed[it.id]&&m.items[it.id]>0){m.items[it.id]--;m.armed[it.id]=false;a.items[it.id]=true}
    const h=new Date().getHours();if(h<4)ECO.bump('night');
    if(a.items.startShield)a.act.start=15*(1+.1*L('shield'));save()}
  SKFX.reset();build()}
// ---- phần thưởng ----
function gold(n,kill){
  const a=A();if(!a||TEST||!(n>0))return 0;
  n*=BAL.diffGold[G.diff]*(1+.08*L('gold'))*(a.items.goldBoost?1.5:1);
  if(kill){if(G.combo>=8)n*=1+.1*L('combo');if(on('midas'))n*=2}
  a.frac+=n;const i=Math.floor(a.frac+1e-9);a.frac-=i;a.gold+=i;SV.meta.gold+=i;ECO.bump('goldEarned',i);return i}
function crystal(n){const a=A();if(!a||TEST)return;a.crystal+=n;SV.meta.crystal+=n}
function onKill(m,bySkill){
  if(!A()||TEST)return;ECO.bump('kills');ECO.peak('combo',G.maxCombo);
  gold((BAL.killGold[m.kind]||BAL.killGold.other)*(bySkill?.5:1),!bySkill);ECO.check()}
function onCorrect(){if(!A()||TEST)return;ECO.bump('correct');ECO.peak('combo',G.maxCombo);ECO.check()}
const xp=n=>{const a=A();if(!a)return n;a.xpf=(a.xpf||0)+n*(1+.03*L('xp'));const i=Math.floor(a.xpf+1e-9);a.xpf-=i;return i};
const bossMul=()=>1+.04*L('boss');
function bossDown(){
  const b=G.boss,a=A();if(TEST||b.vo)return;ULTRA.record(b.b.id,b.age);const id=b.b.id,key=id+'-'+G.diff,m=SV.meta;
  ECO.bump('bossKills');if(!m.sets.bosses.includes(id))m.sets.bosses.push(id);
  const g=gold(BAL.bossGold);let c=0;
  if(!m.sets.firstBoss.includes(key)){m.sets.firstBoss.push(key);c=ECO.crystalBonus(BAL.bossFirst)}
  else if(G.diff==='hard'||G.diff==='ultra'){const d=ECO.today();if(!m.bossDay.d||m.bossDay.d<d)m.bossDay={d,n:0};if(m.bossDay.n<BAL.bossHardDaily){m.bossDay.n++;c=ECO.crystalBonus(BAL.bossHardRepeat)}}
  crystal(c);float('+'+g+' vàng'+(c?'  +'+c+' 💎':''),W/2,H/2+20,'#ffd34d');ECO.check();save()}
function finish(win){
  const a=A();if(!a)return[];
  if(!TEST){
    ECO.peak('combo',G.maxCombo);ECO.peak('typos',G.wrong+(G.boss?G.boss.wrong:0));
    if(!G.mode)ECO.peak('endless',G.wave);
    if(win){const m=SV.meta;gold((BAL.winGold+BAL.starGold*(G.hearts>=4?3:G.hearts>=2?2:1))*(1+.08*L('lucky')));
      ECO.bump('wins');
      if(G.mode){ECO.bump('unitWins');if(!m.sets.units.includes(G.mode)){m.sets.units.push(G.mode);const c=ECO.crystalBonus(BAL.unitFirst.crystal);m.gold+=BAL.unitFirst.gold;a.gold+=BAL.unitFirst.gold;crystal(c)}}
      if(G.diff==='hard'||G.diff==='ultra')ECO.bump('hardWins');if(G.hearts>=5)ECO.bump('flawless');if(G.hearts===1)ECO.bump('clutch')}
    ECO.check();save()}
  return FREE()?['Luyện bằng Từ của tôi · không tính thưởng']:TEST?[]:['+'+a.gold+' 💰 Vàng'].concat(a.crystal?['+'+a.crystal+' 💎 Tinh Thạch']:[])}
// ---- phòng thủ ----
const guardOn=()=>on('shield')||on('quantum')||on('overdrive')||on('supernova')||on('start');
function guard(){if(!guardOn())return false;const q=on('quantum');float(q?'Né!':'Khiên chặn!',SH.x,SH.y-70,q?'#d0a0ff':'#7ff5e0');RG.push({x:SH.x,y:SH.y,l:.4,t:.4,c:q?'200,150,255':'120,255,230'});SFX.play('block');return true}
function revive(){
  const a=A();if(!a)return false;let why=null;
  if(on('phoenix')){a.act.phoenix=0;why='PHOENIX PROTOCOL!'}
  if(!why)return false;G.hearts=3;G.white=.8;a.act.shield=Math.max(a.act.shield||0,3);float(why,W/2,H/2,'#ffb347');SFX.play('rankup');if(!TEST){ECO.bump('revived');ECO.check()}hud();return true}
// Lõi Hồi Sinh: cứ REGEN giây đang đánh mà thiếu máu thì hồi 1 máu
const REGEN=45;
function regen(a,dt){
  const b=G.boss,fighting=G.state==='play'||G.state==='boss'&&b&&!(b.intro>0)&&!b.dead&&b.hp>0;
  if(G.hearts>=5){a.rv=0;return}
  if(!fighting)return;a.rv=(a.rv||0)+dt;
  if(a.rv>=REGEN){a.rv=0;G.hearts++;float('Lõi Hồi Sinh +1 máu',SH.x,SH.y-70,'#ff8aa0');SFX.play('heal');if(!TEST){ECO.bump('revived');ECO.check();save()}hud()}}
// ---- kỹ năng chủ động ----
const free=()=>M.filter(m=>!m.lock&&m.y>-60);
const low=()=>free().sort((p,q)=>q.y-p.y);
function kill(m){const i=M.indexOf(m);if(i<0)return;M.splice(i,1);boom(m.x,m.y);G.kills++;G.score+=10*mult();onKill(m,true);hud()}
function hitBoss(d){const b=G.boss;if(b&&b.pu){if(!(b.intro>0||b.dead))PUP.skill(d);return}if(!b||b.intro>0||b.dead||b.hp<=1)return;b.hp=Math.max(1,b.hp-d*bossMul());b.flash=1;shake=Math.max(shake,9);burst(b.x,b.y,'255,220,120');float('-'+Math.round(d*bossMul())+' HP boss',b.x,b.y+90,'#ffe27a')}
const boost=id=>1+.15*(skLv(id)-1);
const CAST={
  shield:()=>true,
  repair:()=>{if(G.hearts>=5){float('Máu đã đầy',SH.x,SH.y-70,'#a2a7c4');return false}G.hearts=Math.min(5,G.hearts+(skLv('repair')>=3?2:1));float('+ Sửa chữa',SH.x,SH.y-70,'#4cd197');return true},
  freeze:()=>{if(!G.boss||M.length)G.freeze=Math.max(G.freeze,durOf('freeze'));return true},
  burst:()=>{const q=low().slice(0,3),pts=q.map(m=>[m.x,m.y]);if(!q.length&&G.boss)pts.push([G.boss.x,G.boss.y]);q.forEach(kill);hitBoss(4*boost('burst'));shake=12;return{pts}},
  cannon:()=>{const t=low()[0],x=t?t.x:G.boss?G.boss.x:SH.x;free().filter(m=>Math.abs(m.x-x)<110).forEach(kill);if(G.boss&&Math.abs(G.boss.x-x)<200)hitBoss(10*boost('cannon'));shake=12;return{tx:x}},
  quantum:()=>true,
  pulse:()=>{for(const m of free())m.y=Math.max(-60,m.y-220*boost('pulse'));BO=[];return true},
  midas:()=>true,
  storm:()=>{A().left=6+skLv('storm')-1;A().next=0;hitBoss(8*boost('storm'));return true},
  oracle:()=>true,
  hole:()=>{hitBoss(10*boost('hole'));return true},
  overdrive:()=>{G.tslow=Math.max(G.tslow,durOf('overdrive'));return true},
  rewind:()=>{for(const m of free())m.y=-40-Math.random()*30;BO=[];G.freeze=Math.max(G.freeze,durOf('rewind'));return true},
  phoenix:()=>true,
  supernova:()=>{free().forEach(kill);BO=[];G.hearts=5;hitBoss(15*boost('supernova'));G.white=.5;shake=18;if(!TEST)ECO.bump('nova');return true}};
const usable=()=>playing&&G&&(G.state==='play'||G.state==='boss'&&G.boss.intro<=0&&G.boss.hp>0&&!G.boss.dead);
function cast(i){
  const a=A();if(!a||!usable())return false;const id=a.load[i];if(!id||a.cd[id]>0)return false;
  const info=CAST[id]();if(!info)return false;SKFX.cast(id,typeof info==='object'?info:{});
  const s=SKILLBY[id];a.cd[id]=cdOf(id);if(s.dur)a.act[id]=durOf(id);
  float(s.n+'!',W/2,H/2+70,SKCOL[id]);SFX.play('sk_'+id);const btn=bar().querySelector('.sk[data-i="'+i+'"]');if(btn){btn.classList.remove('fire');void btn.offsetWidth;btn.classList.add('fire')}
  if(!TEST){ECO.bump('skills');const K=SV.meta.sets.kinds||(SV.meta.sets.kinds=[]);if(!K.includes(id))K.push(id);ECO.peak('kinds',K.length);if(a.used.has(id))ECO.bump('chains');a.used.add(id);ECO.check();save()}
  a.last=a.t;hud();return true}
// ---- cập nhật mỗi khung hình ----
function update(dt){
  const a=A();if(!a)return;a.t+=dt;a.appear=Math.min(1,a.appear+dt/1.2);
  if(a.items.revive)regen(a,dt);
  for(const k in a.cd)a.cd[k]=Math.max(0,a.cd[k]-dt);
  for(const k in a.act)if(a.act[k]>0){a.act[k]-=dt;if(a.act[k]<=0){if(k==='hole')free().forEach(kill);SKFX.end(k)}}
  if(a.left>0){a.next-=dt;if(a.next<=0){a.next=.5;const t=low()[0];if(t){a.left--;SKFX.cast('storm_hit',{x:t.x,y:t.y});kill(t)}else if(!on('storm'))a.left=0}if(!on('storm'))a.left=0}
  if(on('hole'))for(const m of free()){const dx=W/2-m.x,dy=230-m.y;m.x+=dx*Math.min(1,dt*2.2);m.y+=dy*Math.min(1,dt*2.2);if(Math.hypot(dx,dy)<34)kill(m)}
  // Word Oracle: hiện đủ chữ rồi trả lại như cũ khi hết hiệu lực
  const full=v=>{const s=v.en.toUpperCase();return s.replace(/[^A-Z0-9]/g,'').length<=8?[...s].join(' '):s};
  const things=M.concat(G.boss&&G.boss.cur?[G.boss.cur]:[],G.boss&&G.boss.pu?PUP.things():[],G.boss&&G.boss.tri?TRI.things():[],G.boss&&G.boss.fr?FSK.things():[],G.boss&&G.boss.vo?VOR.things():[]);
  for(const o of things){if(on('oracle')){if(o.ov!==o.v){o.ov=o.v;o.h0=o.h;o.h=full(o.v)}}else if(o.ov){if(o.ov===o.v)o.h=o.h0;o.ov=null}}
  if(!TEST){
    if(G.wave>a.wave){if(!a.bossWave)waveClear();a.bossWave=false;a.wave=G.wave}
    if(G.state==='boss'&&!a.bossWave){a.bossWave=true;waveClear()}
    if(G.boss&&G.boss.hp<=0&&!G.boss.rw){G.boss.rw=1;bossDown()}}
  SKFX.tick(dt);
  sync()}
function waveClear(){ECO.bump('waves');const g=gold(BAL.waveGold);if(!G.mode)ECO.peak('endless',G.wave);float('Qua wave: +'+g+' vàng',W/2,H/2+60,'#ffd34d');ECO.check();save()}
// ---- vẽ ----
function draw(){
  const a=A();if(!a)return;
  SKFX.draw(ctx,a.act,tick);
  if(a.items.revive&&G.hearts<5){ctx.save();ctx.textAlign='left';ctx.font='700 13px "Be Vietnam Pro",sans-serif';ctx.fillStyle='#ff8aa0';ctx.fillText('♥ +1 sau '+Math.ceil(REGEN-(a.rv||0))+'s',14,WALL-10);ctx.restore()}}
// ---- thanh nút kỹ năng ----
const PI2=(i,d)=>`<span class="sk-ring"></span><span class="sk-core">${ICON(i)}</span><b></b><em></em>`;
function build(){const e=bar(),a=A();
  e.innerHTML=a.load.map((id,i)=>{const s=SKILLBY[id];return`<button type="button" class="sk r-${s.rar}" data-i="${i}" title="${s.n}: ${s.d}" aria-label="${s.n}" style="--sc:${SKCOL[id]}">${PI2(id)}<span class="nm2">${s.n}</span><kbd>${i+1}</kbd></button>`}).join('')||'<span class="skhint">Chưa trang bị kỹ năng — vào mục Kỹ năng ở menu.</span>';
  sync()}
function sync(){const a=A();if(!a)return;for(const b of bar().querySelectorAll('.sk')){const id=a.load[+b.dataset.i],c=a.cd[id]||0,on_=a.act[id]>0,t=c>0?Math.ceil(c)+'':'';
  if(b._t!==t){const was=b._t;b._t=t;b.querySelector('b').textContent=t;b.classList.toggle('cool',c>0);if(was&&!t){b.classList.remove('ready');void b.offsetWidth;b.classList.add('ready')}}
  b.style.setProperty('--p',c>0?(1-c/cdOf(id)).toFixed(3):1);b.style.setProperty('--a',on_?Math.min(1,a.act[id]/durOf(id)).toFixed(3):0);b.classList.toggle('act',on_);
  const e=on_?a.act[id].toFixed(1)+'s':'';if(b._e!==e){b._e=e;b.querySelector('em').textContent=e}}}
// bấm bằng chuột/cảm ứng mà không làm mất bàn phím ảo
document.getElementById('skbar').addEventListener('pointerdown',e=>{const b=e.target.closest('.sk');if(!b)return;e.preventDefault();cast(+b.dataset.i)});
document.getElementById('skbar').addEventListener('click',e=>{const b=e.target.closest('.sk');if(b&&e.detail===0)cast(+b.dataset.i)});
document.addEventListener('keydown',e=>{if(!playing||e.ctrlKey||e.metaKey||e.altKey||!/^[123]$/.test(e.key))return;e.preventDefault();if(!e.repeat)cast(+e.key-1)},true);
// đếm từ trả lời đúng: ô nhập được xoá = đáp án được chấp nhận
{const f=window.submit;window.submit=function(){const had=playing&&nz(inp.value);f();if(had&&G&&inp.value==='')onCorrect()}}
return{start,tick:update,draw,cast,gold,onKill,onCorrect,xp,bossMul,bossDown,finish,guard,guardOn,revive,shieldMul:()=>1+.1*L('shield'),
  timeScale:()=>on('freeze')||on('rewind')?.35:1,energy:()=>Math.random()<.1*L('energy'),cdOf,durOf}})();
