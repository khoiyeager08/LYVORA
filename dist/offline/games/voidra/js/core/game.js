// ===== Điều khiển =====
const mult=()=>Math.min(4,1+Math.floor(G.combo/4));
function start(mode,diff){
  diff=diff||SV.diff||'normal';
  if(LEVELS.isMy(mode)){TEST={free:1};if(diff==='ultra')diff='hard'}else if(FREE())TEST=null;
  SV.diff=diff;
  if(RK0==null)RK0=rankOf(SV.xp);
  head();$('resScr').hidden=true;$('gameScr').hidden=false;
  const pool=mode?VOC.filter(v=>v.u===mode):LEVELS.isMy(0)?VOC.filter(v=>v.u===MY*100+1):VOC.filter(v=>LEVELS.of(v.u)===LEVELS.cur());
  G={diff,xp0:SV.xp,missed:[],wrong:0,mode,wave:1,spawned:0,timer:0,state:'banner',bt:2.2,hearts:5,score:0,wfx:[],combo:0,kills:0,flash:0,rec:0,mz:0,pool,recent:[],toast:null,maxCombo:0,freeze:0,white:0,slow:0,reload:0,azf:0,bossId:1,tslow:0,shield:0};
  SH.y=WALL-36;M=[];B=[];P=[];RG=[];FT=[];BO=[];ZQ=[];MX.reset();BG=MAPS.create(mapFor(mode));inp.disabled=false;inp.placeholder='Gõ từ tiếng Anh rồi nhấn Enter';inp.value='';ov.classList.add('hide');$('ex').hidden=false;
  playing=true;inp.focus();last=performance.now();hud();ABL.start();
  if((!TEST||FREE())&&ENTR.has(SV.ship)){G.entr={t:0};G.ab.appear=1;ENTR.sound(SV.ship)}if(TEST&&!FREE()){if(TEST.run==='conv'||TEST.run==='preview')VCON.start();else if(TEST.run==='end')VOR.finale();else if(TEST.run==='vorath')VOR.begin(TEST.phase);else startBoss()}requestAnimationFrame(loop);
}
// SV.map: '' = tự động (mỗi Unit một bản đồ, Tổng ôn ngẫu nhiên)
function mapFor(mode){return MAPS.LIST.some(m=>m.id===SV.map)?SV.map:mode?MAPS.forUnit(mode):MAPS.random(BG&&BG.id)}
function hud(){
  $('md').innerHTML=G?(G.mode?ULB(G.mode):'Tổng ôn')+' · <i class="dtag d-'+G.diff+'">'+dif().n+'</i>'+(G.boss||G.state==='conv'?' · <b>BOSS'+(G.gaunt&&G.boss&&!G.boss.vo?' '+(G.gaunt.i+1)+'/5':'')+'</b>':' · Wave <b>'+G.wave+(G.mode?'/'+WAVES:'')+'</b>'):'';
  $('sc').innerHTML=G?'Điểm <b>'+G.score+'</b>':'';
  $('cb').textContent=G&&G.combo>=3?'Combo x'+mult():'';
}
function gainXP(n){
  if(TEST)return;
  n=ABL.xp(Math.round(n*dif().xp));const room=XPCAP-(SV.xp-G.xp0);if(n>room)n=Math.max(0,room);if(!n)return;
  const before=rankOf(SV.xp),old=SV.xp;SV.xp+=n;const after=rankOf(SV.xp);
  if(after>before){G.toast={t:'Thăng hạng: '+RANKS[after][0]+'! Mở khoá tàu rank',l:3};ECO.check();save()}
  const us=SHIPS.find(t=>old<t.xp&&SV.xp>=t.xp);if(us)G.toast={t:'Mở khoá tàu: '+us.n+'!',l:3.5};
  head();
}
function submit(){
  const v=nz(inp.value);if(!playing||!v)return;if(G.state==='conv'){VCON.submit(v);return}if(G.state==='omen')return;if(G.state==='boss'){if(G.boss.vo){VOR.submit(v);return}if(G.boss.pu){PUP.submit(v);return}if(G.boss.b.nlb){nlSubmit(v);return}if(G.boss.an){anSubmit(v);return}if(bossSubmit(v))return;if(G.boss.tri&&TRI.submit(v))return;bossAnswer(v);return}if(G.state!=='play')return;
  const hit=M.filter(m=>!m.lock&&m.v.keys.includes(v)).sort((a,b)=>b.y-a.y)[0];
  if(hit){hit.lock=true;B.push({x:SH.x,y:SH.y-26,t:hit,tr:[]});G.rec=1;G.mz=.12;inp.value=''}
  else{G.combo=0;G.wrong++;hud();inp.classList.remove('bad');void inp.offsetWidth;inp.classList.add('bad');inp.select()}
}
function finish(win){
  playing=false;$('ex').hidden=true;inp.disabled=true;
  const D=dif(),key=dkey(G.mode,G.diff),bs=G.boss,prev=SV.best[key]||0,newBest=!TEST&&G.score>prev;if(newBest)SV.best[key]=G.score;
  const playXP=SV.xp-G.xp0;
  let st=0,bonus=0;
  let wb=0,sb=0;
  if(win&&!TEST){st=G.hearts>=4?3:G.hearts>=2?2:1;SV.stars[key]=Math.max(SV.stars[key]||0,st);const room=Math.max(0,XPCAP-playXP);wb=Math.min(room,ABL.xp(Math.round(100*D.xp)));sb=Math.min(room-wb,ABL.xp(Math.round(50*st*D.xp)));SV.xp+=wb+sb}
  const loot=ABL.finish(win).concat(G.reward||[]);if(!TEST)save();head();
  const unit=(G.mode?ULB(G.mode)+' · '+UNITS[G.mode-1].n:'Tổng ôn · '+LEVELS.name(LEVELS.cur()))+' · '+D.n;
  const parts=FREE()?[['Luyện tự do: không tính XP',0]]:[['Điểm trận',playXP]];if(win&&!FREE()){parts.push(['Chiến thắng',wb]);parts.push(['Thưởng '+'★'.repeat(st),sb])}
  let art,sub;
  if(bs){const hp=Math.max(0,bs.hp),im=SPRD['b'+G.bossId];
    art=win?{img:im,tag:'ĐÃ HẠ GỤC',bn:bs.b.n}:{img:im,tag:'BOSS',bn:bs.b.n,hp};
    sub=win?'Bạn đã hạ <b>'+bs.b.n+'</b> · '+unit:'<b>'+bs.b.n+'</b> vẫn còn '+hp+' HP · '+unit}
  else if(win){art={img:SPRD[SV.ship]||SPRD.yellow,tag:'HẠ ĐỦ 5 BOSS',bn:'Phong ấn chưa vỡ',own:true};sub='Bạn đã hạ cả <b>5 boss</b> · '+unit}
  else{art={img:SPRD[SV.ship]||SPRD.yellow,tag:'HẾT MÁU',bn:'Wave '+G.wave+(G.mode?'/'+WAVES:''),dim:true};sub='Hết máu ở <b>Wave '+G.wave+'</b> · '+unit}
  RZ.mode=G.mode;RZ.diff=G.diff;
  showResult({loot,win,sub,art,hearts:Math.max(0,G.hearts),stars:st,score:G.score,rec:newBest&&prev>0,combo:G.maxCombo,
    kills:bs?(bs.vo?String(bs.qi):bs.an?String(bs.an.n):Math.min(bs.Q,bs.qi)+'/'+bs.Q):String(G.kills),killsL:bs?(bs.an||bs.vo?'Đòn trúng':'Câu đúng'):'Thiên thạch',wrong:(bs?bs.wrong:0)+G.wrong,
    xp0:G.xp0,parts,review:G.missed.slice(0,6).map(v=>[v.en,v.vi]),next:!!(win&&G.mode&&UNITS[G.mode]&&LEVELS.of(G.mode+1)===LEVELS.of(G.mode)&&(G.diff!=='ultra'||ULTRA.open(G.mode+1)))});
}
function menu(){
  $('resScr').hidden=true;if(G&&!TEST){ECO.check();save()}
  playing=false;TEST=null;G=null;FT=[];ZQ=[];MX.reset();$('ex').hidden=true;inp.disabled=true;inp.value='';inp.blur();inp.placeholder='Chọn Unit để bắt đầu';hud();head();
  ov.classList.add('hide');ov.innerHTML='';
  if(window.MENU){MENU.show();const k=rankOf(SV.xp);if(RK0!=null&&k>RK0)MENU.promoSeq(RK0,k)}
  RK0=null;
}
inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(playing&&G&&G.entr&&!nz(inp.value)){G.entr=null;return}if(playing&&G&&G.state==='conv'){inp.value='';VCON.skip();return}if(playing&&G&&G.state==='omen'){inp.value='';OMEN.skip();return}if(playing&&G&&G.boss&&G.boss.vo&&G.boss.dead>0&&!nz(inp.value)){VEND.skip();return}submit()});
cv.addEventListener('pointerdown',()=>{if(playing&&G&&G.entr&&G.entr.t>.3)G.entr=null});
const quit=()=>{if(!VOR.leave()&&!OMEN.leave())menu()};
$('ex').onclick=quit;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&playing)quit()});

// ===== Vòng lặp =====
function loop(t){
  if(!playing)return;
  const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;tick+=dt;   // khung đầu có thể có t < last: không cho thời gian chạy lùi
  const c=cfg(G.wave,G.mode===0);
  if(G.entr){if((G.entr.t+=dt)>=ENTR.D)G.entr=null}   // màn xuất hiện Celestial: chưa đếm wave
  else if(G.state==='banner'){G.bt-=dt;if(G.bt<=0){G.state='play';G.spawned=0;G.timer=0}}
  else if(G.state==='boss')bossUpdate(dt*ABL.timeScale());
  else if(G.state==='conv')VCON.update(dt);
  else if(G.state==='omen'){OMEN.update(dt);if(!playing)return}
  else{
    if(!(G.freeze>0))G.timer-=dt*(G.tslow>0?.35:1);
    if(G.spawned<c.count&&G.timer<=0){spawnMeteor();G.timer=c.gap}
    if(G.spawned>=c.count&&!M.length&&!B.length){
      if(G.mode||G.diff==='ultra'?G.wave>=WAVES:G.wave%5===0){startBoss();draw();requestAnimationFrame(loop);return}
      G.wave++;if(!G.mode&&!SV.map&&G.wave%5===1)BG=MAPS.create(MAPS.random(BG.id));G.hearts=Math.min(5,G.hearts+1);G.state='banner';G.bt=2.2;hud();
    }
  }
  ABL.tick(dt);if(!playing)return;
  const fz=G.freeze>0||G.azf>0,ts=G.tslow>0?.35:1;if(G.freeze>0)G.freeze-=dt;G.tslow=Math.max(0,G.tslow-dt);G.shield=Math.max(0,G.shield-dt);
  for(const m of M){if(fz)continue;m.y+=m.vy*dt*ts;m.rot+=m.sp*dt*ts;MX.trail(m,dt*ts)}
  for(let i=0;i<ZQ.length;){const z=ZQ[i];z.t-=dt;if(z.t<=0){ZQ.splice(i,1);zap(z)}else i++}
  for(let i=M.length-1;i>=0;i--){const m=M[i];
    if(m.y+m.R+60>=WALL){
      if(!m.lock){
        miss(m.v);if(m.dmg>0){if(ABL.guard()){}else if(G.shield>0){MX.shieldAbsorb(m.x);float('Khiên chặn!',m.x,WALL-60,'#7ff5e0')}else{G.hearts-=m.dmg;G.combo=0;G.flash=1;MX.missFx(m.kind,m.x,WALL);float('-'+m.dmg+' máu',m.x,WALL-50,'#ff6b6b');hud()}}
        else float('Trượt mất rồi',m.x,WALL-50,'#a2a7c4')
      }
      M.splice(i,1);
      if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return}
    }
  }
  if(G.state==='conv'||G.boss&&G.boss.vo)SH.x+=((SH.vx==null?W/2:SH.vx)-SH.x)*Math.min(1,dt*6);else{const tb=B[B.length-1];SH.tx=G.boss&&G.boss.fr&&G.boss.fr.sp&&G.boss.fr.sp.gx!=null?G.boss.fr.sp.gx:tb&&(tb.t===G.boss||M.includes(tb.t))?tb.t.x:W/2;SH.x+=(SH.tx-SH.x)*Math.min(1,dt*9);if(!SHIPBY[SV.ship].art)P.push({x:SH.x+rnd(-5,5),y:SH.y+18,vx:rnd(-12,12),vy:rnd(70,130),l:.3,t:.3,c:'255,170,60',s:6,k:'f'})}
  for(let i=B.length-1;i>=0;i--){const b=B[i];
    if(b.t!==G.boss&&!M.includes(b.t)){B.splice(i,1);continue}
    const tx=b.t.x,ty=b.t.y,dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy),s=1200*dt*(G.azf>0?0:G.slow>0?.5:1);
    aim=Math.atan2(dy,dx);b.a=aim;b.tr.push([b.x,b.y]);if(b.tr.length>8)b.tr.shift();
    if(d<=s+16){
      B.splice(i,1);WPN.hit(G.wfx,SV.ship,tx,ty);if(b.t===G.boss){boom(tx,ty);bossHit();continue}const tg=b.t;if(tg.hp>1){shellBreak(tg,false);tg.lock=false;continue}M.splice(M.indexOf(tg),1);(G.said||(G.said=[])).push(tg.v.en);power(tg);ABL.onKill(tg);
      G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const pts=10*mult();G.score+=pts;G.kills++;gainXP(pts);hud();
    }else{b.x+=dx/d*s;b.y+=dy/d*s}
  }
  MX.update(dt,G.tslow,G.shield);for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.l<=0)P.splice(i,1)}
  for(let i=RG.length-1;i>=0;i--){RG[i].l-=dt;if(RG[i].l<=0)RG.splice(i,1)}
  G.flash=Math.max(0,G.flash-dt*2.5);G.white=Math.max(0,G.white-dt*2);for(let i=FT.length-1;i>=0;i--){FT[i].l-=dt;FT[i].y-=30*dt;if(FT[i].l<=0)FT.splice(i,1)}G.rec=Math.max(0,G.rec-dt*6);G.mz=Math.max(0,G.mz-dt);shake=Math.max(0,shake-dt*20);
  if(G.toast){G.toast.l-=dt;if(G.toast.l<=0)G.toast=null}
  // một khung vẽ lỗi thì bỏ qua khung đó, không làm đứng cả trận
  try{draw()}catch(e){if(!loop.err){loop.err=1;console.error(e)}ctx.reset&&ctx.reset()}
  requestAnimationFrame(loop);
}
