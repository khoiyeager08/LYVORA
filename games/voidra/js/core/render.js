// ===== Đồ hoạ =====
function heart(x,y,s,on){
  ctx.save();if(on){ctx.shadowColor='#ff2d4a';ctx.shadowBlur=14}
  ctx.beginPath();ctx.moveTo(x,y+s*.35);
  ctx.bezierCurveTo(x-s,y-s*.4,x-s*.5,y-s,x,y-s*.45);
  ctx.bezierCurveTo(x+s*.5,y-s,x+s,y-s*.4,x,y+s*.95);
  ctx.closePath();ctx.fillStyle=on?'#ff3b55':'rgba(255,59,85,.15)';ctx.fill();
  if(!on){ctx.strokeStyle='rgba(255,59,85,.4)';ctx.lineWidth=2;ctx.stroke()}ctx.restore();
}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function glow(on){ctx.globalCompositeOperation=on?'lighter':'source-over'}

function drawBg(){
  BG.draw(ctx,tick);
  for(const s of stars){s.y=(s.y+(8+s.l*10)*.016)%H;ctx.fillStyle=`rgba(238,240,251,${.35+s.l*.25+Math.sin(tick*2+s.x)*.15})`;const z=s.l>1?3:2;ctx.fillRect(Math.round(s.x/3)*3,Math.round(s.y/3)*3,z,z)}}
function pr(x,y,w,h,n=4){ctx.beginPath();ctx.moveTo(x+n,y);ctx.lineTo(x+w-n,y);ctx.lineTo(x+w-n,y+n);ctx.lineTo(x+w,y+n);ctx.lineTo(x+w,y+h-n);ctx.lineTo(x+w-n,y+h-n);ctx.lineTo(x+w-n,y+h);ctx.lineTo(x+n,y+h);ctx.lineTo(x+n,y+h-n);ctx.lineTo(x,y+h-n);ctx.lineTo(x,y+n);ctx.lineTo(x+n,y+n);ctx.closePath()}
function drawMeteor(m,typed){
  const K=KD[m.kind],fz=G&&(G.freeze>0||G.azf>0),on=typed&&!m.lock&&m.v.keys.some(k=>k.startsWith(typed)),x=m.x,y=m.y,R=m.R;
  if(on){glow(true);ctx.globalAlpha=.25+.1*Math.sin(tick*5);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,R+12,0,6.283);ctx.fill();ctx.globalAlpha=1;glow(false)}
  MX.body(m);
  if(fz){ctx.globalAlpha=.35;ctx.fillStyle='#9fdcff';ctx.beginPath();ctx.arc(x,y,R*.85,0,6.283);ctx.fill();ctx.globalAlpha=1}
  if(m.lock){ctx.strokeStyle='#4cd197';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,R+4,0,6.283);ctx.stroke()}
  const bx=x-m.bw/2,by=y+30+m.off,bh=54;
  ctx.save();if(on){ctx.shadowColor='#c08cff';ctx.shadowBlur=20}
  pr(bx,by,m.bw,bh);const pg=ctx.createLinearGradient(0,by,0,by+bh);pg.addColorStop(0,'rgba(60,45,140,.85)');pg.addColorStop(1,'rgba(22,16,60,.9)');
  ctx.fillStyle=pg;ctx.fill();ctx.lineWidth=3;
  const sg=ctx.createLinearGradient(bx,0,bx+m.bw,0);sg.addColorStop(0,m.lock?'#4cd197':fz?'#7fd0ff':K.a);sg.addColorStop(1,m.lock?'#4cd197':fz?'#cfefff':K.b);
  ctx.strokeStyle=on?'#fff':sg;ctx.stroke();ctx.restore();
  ctx.textAlign='center';ctx.fillStyle='#eef0fb';ctx.font=`${m.fs}px "Press Start 2P",monospace`;ctx.fillText(m.h,x,by+24);
  ctx.fillStyle='#b4b9d6';ctx.font='500 14px "Be Vietnam Pro",sans-serif';ctx.fillText(m.v.vi,x,by+44);
  if(m.hp>1){ctx.textAlign='right';ctx.fillStyle=K.b;ctx.font='800 13px "Be Vietnam Pro",sans-serif';ctx.fillText('×2 phát',bx+m.bw,by-5);ctx.textAlign='center'}
}
function drawBoss(){
  const b=G.boss,im=SPRI['b'+G.bossId];if(b.pu){if(b.intro>0){BOSSFX.intro(ctx,b);bossBar(b)}else if(!b.dead)bossBar(b);else if(b.dead>0)BOSSFX.die(ctx,b);return}if(!im||!im.width)return;
  const q=b.phase,k=Math.max(3,Math.round(210/im.width)),w=b.tri?230:im.width*k,h=b.tri?170:im.height*k;
  let bx=b.x,by=b.y;if(q===3){bx+=rnd(-3,3);by+=rnd(-3,3)}
  if(b.intro>0){BOSSFX.intro(ctx,b);bossBar(b);return}
  if(b.dead>0){BOSSFX.die(ctx,b);return}
  if(b.dead<0)return;
  if(b.tri)TRI.back(ctx,b);
  glow(true);
  if(b.intro>0&&t>1.2){const g=ctx.createLinearGradient(0,0,0,by);g.addColorStop(0,'rgba(255,120,90,0)');g.addColorStop(1,'rgba(255,120,90,.45)');ctx.fillStyle=g;ctx.fillRect(bx-w/2,0,w,by)}
  if(!b.fr&&!b.b.nlb&&!b.an&&q>=2&&b.dead<=0){const R0=150+Math.sin(tick*(q==3?14:7))*(q==3?16:8),g=ctx.createRadialGradient(bx,by,20,bx,by,R0);g.addColorStop(0,b.tri?'rgba(90,255,100,.22)':b.fr?(q==3?'rgba(130,210,255,.55)':'rgba(110,170,255,.42)'):(q==3?'rgba(255,40,40,.5)':'rgba(255,170,40,.4)'));g.addColorStop(1,b.tri?'rgba(40,200,60,0)':b.fr?'rgba(60,120,255,0)':'rgba(255,60,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by,R0,0,6.283);ctx.fill();
    ctx.fillStyle=b.tri?'#a8ff6a':b.fr?'#d8f4ff':(q==3?'#ff5d5d':'#ffc24b');for(let i=0;i<(q==3?12:6);i++){const a=tick*(q==3?3:1.6)+i*6.283/(q==3?12:6);ctx.fillRect(Math.round((bx+Math.cos(a)*(w/2+22))/4)*4,Math.round((by+Math.sin(a)*(h/2+18))/4)*4,8,8)}}
  if(b.hp>0&&b.intro<=0&&!b.b.nlb&&!b.an&&!(b.fr&&b.fr.az)&&!TRI.busy(b)){const c=1-b.t/b.limit,r=8+24*c,my=b.fr?by-9:b.tri?by+6:by+h*.35;const g=ctx.createRadialGradient(bx,my,0,bx,my,r+10);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,b.fr?'rgba(90,180,255,.6)':'rgba(255,90,60,.6)');g.addColorStop(1,b.fr?'rgba(60,120,255,0)':'rgba(255,60,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,my,r+10,0,6.283);ctx.fill()}

  glow(false);
  if(b.fr){const fx=b.hp>0,az=b.fr.az;if(fx)BOSSFX.frostBack(ctx,b);if(fx&&q===2&&!az)FTY.storm(ctx,b,tick,W,H,'back');if(fx&&az)FTY.zero(ctx,b,SH,az,tick,W,H,WALL,'back');FTY.draw(ctx,b,tick);if(fx&&q===2&&!az)FTY.storm(ctx,b,tick,W,H,'front')}
  else if(b.b.nlb){NSK.back(ctx,b);NO.overload(ctx,b,tick,W,H,'back');NO.clones(ctx,b,tick,'back');NO.draw(ctx,b,tick);NO.clones(ctx,b,tick,'front');NSK.front(ctx,b)}
  else if(b.an)anBack(b);
  else if(b.tri)TRI.draw(ctx,b.x+(bx-b.x),by,tick,{phase:q,flash:b.flash,look:TRI.lookAt(b)});
  else if(b.dead>=0){ctx.save();ctx.globalAlpha=b.dead>0?(Math.floor(tick*20)%2?.45:1)*Math.min(1,b.dead/.6):1;ctx.drawImage(im,bx-w/2,by-h/2,w,h);
    if(b.flash>0){glow(true);ctx.globalAlpha=b.flash*.8;ctx.drawImage(im,bx-w/2,by-h/2,w,h);glow(false)}ctx.restore()}
  // đòn tấn công
  glow(true);for(const o of G.boss.fr?[]:BO){const g=ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,26);g.addColorStop(0,G.boss.fr?'rgba(190,235,255,.9)':'rgba(255,200,120,.9)');g.addColorStop(1,G.boss.fr?'rgba(60,140,255,0)':'rgba(255,60,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(o.x,o.y,26,0,6.283);ctx.fill()}glow(false);
  if(G.boss.fr)for(const o of BO)BOSSFX.iceBolt(ctx,o);
  for(const o of G.boss.fr?[]:BO){ctx.fillStyle='#ff5d3a';ctx.fillRect(o.x-10,o.y-4,20,8);ctx.fillRect(o.x-4,o.y-10,8,20);ctx.fillStyle='#fff';ctx.fillRect(o.x-5,o.y-5,10,10)}
  if(q===3&&b.dead<=0&&!b.an){const g=ctx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.8);g.addColorStop(0,'rgba(255,0,0,0)');g.addColorStop(1,`rgba(${b.fr?'90,170,255':'255,0,30'},${.28+.12*Math.sin(tick*10)})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(b.tri)TRI.front(ctx,b);
  bossBar(b);
  if(!TRI.busy(b))bossPanel(b);
}
// bảng câu hỏi: mỗi boss một kiểu (js/ui/boards.js)
function bossPanel(b,g=ctx){
  const az=b.fr&&b.fr.az;if(!(b.intro<=0&&b.hp>0&&b.cur)||az&&az.st==='freeze')return;
  BOARDS.draw(g,BOSSFX.key(b),{vi:b.cur.v.vi,h:b.cur.h,v:b.cur.v,f:az?az.t/az.limit:b.t/b.limit,alert:!!az,count:b.pu&&PUP.peek().b.mode==='tug'?'KÉO CO':b.an&&b.an.sw?'THOÁT BỤNG '+(b.an.sw.ci+1)+'/3':b.an&&b.an.mi?'ĐÈN NÀO?':az?'PHÁ BĂNG '+(az.ci+1)+'/3':'CÂU '+Math.min(b.Q,b.qi+1)+'/'+b.Q})}
function bossBar(b){
  const t=BOSSFX.IN-Math.max(0,b.intro),q=b.phase;
  if(b.dead!==0)return;
  // thanh máu boss
  if(t>3.4){const bw=620,x0=(W-bw)/2,y0=34;ctx.globalAlpha=Math.min(1,(t-3.4)*2);ctx.fillStyle='#000';ctx.fillRect(x0-4,y0-4,bw+8,26);ctx.fillStyle='#2a1030';ctx.fillRect(x0,y0,bw,18);
    ctx.fillStyle='#fff';ctx.fillRect(x0,y0,bw*Math.max(0,b.shown)/100,18);ctx.fillStyle=['#4cd197','#ffa726','#ff3b55'][q-1];ctx.fillRect(x0,y0,bw*Math.max(0,b.hp)/100,18);
    ctx.fillStyle='rgba(0,0,0,.75)';(b.fr||b.an||b.pu?[.35,.7]:[.3,.6]).forEach(p=>ctx.fillRect(x0+bw*p-1,y0,3,18));
    ctx.fillStyle='#fff';ctx.font='12px "Press Start 2P",monospace';ctx.textAlign='left';ctx.fillText(b.b.n.toUpperCase(),x0,y0-10);ctx.textAlign='right';ctx.fillText('PHASE '+q+'  '+Math.max(0,b.hp)+'/100',x0+bw,y0-10);ctx.globalAlpha=1}
}
function drawHearts(){for(let i=0;i<5;i++)heart(34+i*42,H-30,14,i<G.hearts)}
function drawShip(){
  if(SHIPBY[SV.ship].art){const mv=Math.min(1,Math.abs(SH.tx-SH.x)/220);SHIPFX.draw(ctx,SV.ship,SH.x,SH.y-6+Math.sin(tick*4)*3+(G?G.rec*5:0),108,tick,{tilt:Math.max(-.25,Math.min(.25,(SH.tx-SH.x)*.002)),moving:mv,appear:G&&G.ab?G.ab.appear:1});return}
  if(G&&G.ab&&G.ab.appear<1){SHIPFX.draw(ctx,SV.ship,SH.x,SH.y,92,tick,{appear:G.ab.appear});return}
  {const im=SPRI[SV.ship]||SPRI.yellow;
  if(im.complete&&im.width){const k=2,w=im.width*k,h=im.height*k,bob=Math.sin(tick*4)*3;
    ctx.save();ctx.translate(SH.x,SH.y+bob);ctx.rotate(Math.max(-.25,Math.min(.25,(SH.tx-SH.x)*.002)));ctx.drawImage(im,-w/2,-h/2+(G?G.rec*5:0),w,h);ctx.restore()}}
}
function draw(){
  if(G&&G.state==='conv'){VCON.draw();return}if(G&&G.boss&&G.boss.vo){VOR.frame();return}
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,W,H);
  ctx.save();if(shake>0)ctx.translate(rnd(-shake,shake),rnd(-shake,shake));
  const pu=G&&G.boss&&G.boss.pu;if(pu)PUP.world(ctx,G.boss);else drawBg();
  const typed=nz(inp.value);
  glow(true);for(const p of P)if(p.k==='f'){ctx.fillStyle=`rgba(${p.c},${p.l/p.t*.6})`;const z=Math.max(2,Math.round(p.s*p.l/p.t/2)*2);ctx.fillRect(Math.round(p.x/2)*2,Math.round(p.y/2)*2,z,z)}glow(false);
  MX.layer(true);for(const m of M)MX.tail(m);for(const m of M)drawMeteor(m,typed);
  if(G&&G.boss)drawBoss();
  const f=G?G.flash:0,sg=ctx.createLinearGradient(0,WALL-50,0,WALL+4);sg.addColorStop(0,'rgba(255,50,80,0)');sg.addColorStop(1,`rgba(255,50,80,${.25+f*.5})`);
  ctx.fillStyle=sg;ctx.fillRect(0,WALL-50,W,54);
  ctx.save();ctx.shadowColor='#ff2d4a';ctx.shadowBlur=14+f*20;ctx.strokeStyle='#ff4560';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,WALL+4);ctx.lineTo(W,WALL+4);ctx.stroke();ctx.restore();
  const gg=ctx.createLinearGradient(0,WALL+6,0,H);gg.addColorStop(0,'#1a1030');gg.addColorStop(1,'#0b0d1d');ctx.fillStyle=gg;ctx.fillRect(0,WALL+6,W,H);
  if(G){drawHearts();
    ctx.textAlign='right';ctx.fillStyle='#a2a7c4';ctx.font='500 14px "Be Vietnam Pro",sans-serif';
    const c=cfg(G.wave,G.mode===0);ctx.fillText(G.state==='omen'||G.state==='conv'?'':G.boss?'BOSS '+G.boss.b.n.toUpperCase():'Wave '+G.wave+(G.mode||G.diff==='ultra'?'/'+WAVES:'')+' · còn '+Math.max(0,c.count-G.spawned+M.length)+' thiên thạch',W-20,H-24)}
  if(!pu&&!(G&&G.entr))drawShip();
  if(G&&G.mz>0&&!pu&&!WPN.has(SV.ship)){glow(true);const mg=ctx.createRadialGradient(SH.x,SH.y-30,0,SH.x,SH.y-30,26);mg.addColorStop(0,'rgba(185,198,255,.95)');mg.addColorStop(1,'rgba(111,91,255,0)');ctx.fillStyle=mg;ctx.beginPath();ctx.arc(SH.x,SH.y-30,26,0,6.283);ctx.fill();glow(false)}
  if(G&&G.shield>0)MX.shield();const fr=Math.floor(tick*18)%16;
  const own=WPN.has(SV.ship);
  glow(true);for(const b of own||pu?[]:B){const bg=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,30);bg.addColorStop(0,'rgba(140,150,255,.55)');bg.addColorStop(1,'rgba(111,91,255,0)');ctx.fillStyle=bg;ctx.beginPath();ctx.arc(b.x,b.y,30,0,6.283);ctx.fill()}glow(false);
  for(const b of pu?[]:B){
    if(own){WPN.bullet(ctx,SV.ship,b,tick);continue}
    b.tr.forEach(([x,y],i)=>{const q=(i+1)/(b.tr.length+1),z=10+24*q;ctx.globalAlpha=q*.5;ctx.drawImage(SPRI.bullet,fr*40,0,40,40,x-z/2,y-z/2,z,z)});
    ctx.globalAlpha=1;ctx.drawImage(SPRI.bullet,fr*40,0,40,40,b.x-19,b.y-19,38,38)}
  if(G&&own&&!pu){if(G.mz>0)WPN.muzzle(ctx,SV.ship,SH.x,SH.y-44,G.mz/.12,tick);const dt=Math.min(.05,Math.max(0,tick-(G.wt||tick)));G.wt=tick;WPN.impacts(ctx,G.wfx,dt,tick)}
  glow(true);
  for(const r of RG){const k=1-r.l/r.t;{const sz=26+k*110;ctx.globalAlpha=1-k;ctx.drawImage(SPRI.bullet,Math.floor(k*15)*40,0,40,40,r.x-sz/2,r.y-sz/2,sz,sz);ctx.globalAlpha=1}ctx.strokeStyle=`rgba(${r.c},${1-k})`;ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.arc(r.x,r.y,10+k*70,0,6.283);ctx.stroke()}
  for(const p of P)if(p.k==='x'){ctx.fillStyle=`rgba(${p.c},${p.l/p.t})`;const z=Math.max(2,Math.round(p.s*p.l/p.t/2)*2);ctx.fillRect(Math.round(p.x/2)*2,Math.round(p.y/2)*2,z,z)}
  glow(false);
  MX.layer(false);if(G&&G.state==='banner'&&!G.entr){
    const a=Math.min(1,G.bt*2,(2.2-G.bt)*3);ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';
    ctx.fillStyle='#fff';ctx.font='44px "Press Start 2P",monospace';ctx.fillText('WAVE '+G.wave,W/2,H/2-10);
    const c=cfg(G.wave,G.mode===0);ctx.fillStyle='#c08cff';ctx.font='600 18px "Be Vietnam Pro",sans-serif';
    ctx.fillText((G.mode?'Unit '+G.mode+' · ':'Tổng ôn · ')+c.count+' thiên thạch'+(G.wave>1?' · +1 máu':''),W/2,H/2+24);ctx.globalAlpha=1}
  if(G&&G.toast){ctx.globalAlpha=Math.min(1,G.toast.l);ctx.textAlign='center';ctx.fillStyle='#ffc24b';ctx.font='700 24px "Be Vietnam Pro",sans-serif';ctx.fillText(G.toast.t,W/2,70);ctx.globalAlpha=1}
  if(G&&G.boss&&G.boss.fr){if(G.boss.intro<=0&&G.boss.dead===0)BOSSFX.frostFront(ctx,G.boss);drawFrostFx()}
  if(G&&G.boss&&G.boss.an&&G.boss.intro<=0&&G.boss.dead===0){const b=G.boss;anFront(b);bossBar(b);drawHearts();drawShip()}
  if(G&&G.boss&&G.boss.b.nlb&&G.boss.intro<=0&&G.boss.dead===0){const b=G.boss;ctx.save();NO.overload(ctx,b,tick,W,H,'front',WALL);NO.corrupt(ctx,b,tick,W,H,null);NO.labels(ctx,b,tick,W,H,nz(inp.value),WALL);NSK.hud(ctx,b);ctx.restore()}
  if(G&&(G.freeze>0||G.tslow>0||G.shield>0)){
    if(G.freeze>0){ctx.fillStyle='rgba(127,208,255,.10)';ctx.fillRect(0,0,W,H)}
    if(G.tslow>0){const g=ctx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.9);g.addColorStop(0,'rgba(255,120,225,0)');g.addColorStop(1,'rgba(255,120,225,'+(.3*Math.min(1,G.tslow))+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
    let sy=28;const bar=(t,col,bg,v,mx)=>{ctx.textAlign='center';ctx.font='700 16px "Be Vietnam Pro",sans-serif';ctx.fillStyle=col;ctx.fillText(t,W/2,sy);ctx.fillStyle=bg;ctx.fillRect(W/2-80,sy+8,160*Math.min(1,v/mx),4);sy+=34};
    if(G.freeze>0)bar('❄ Đóng băng '+G.freeze.toFixed(1)+'s','#bfe9ff','rgba(127,208,255,.7)',G.freeze,5);
    if(G.tslow>0)bar('⏳ Rơi chậm '+G.tslow.toFixed(1)+'s','#ffb3f0','rgba(255,130,225,.7)',G.tslow,6);
    if(G.shield>0)bar('🛡 Khiên '+G.shield.toFixed(1)+'s','#9ffbee','rgba(90,255,230,.7)',G.shield,8)}
  if(G&&G.ab)ABL.draw();MX.flash();if(G&&G.white>0){ctx.fillStyle=`rgba(255,240,200,${G.white*.6})`;ctx.fillRect(0,0,W,H)}
  if(pu)PUP.hud(ctx);
  BFX.draw(ctx);ULTRA.drawOmen(ctx);
  ctx.textAlign='center';for(const f of FT){ctx.globalAlpha=Math.min(1,f.l);ctx.fillStyle=f.c;ctx.font='800 24px "Be Vietnam Pro",sans-serif';ctx.fillText(f.t,f.x,f.y)}ctx.globalAlpha=1;
  if(G&&G.entr){ENTR.draw(ctx,SV.ship,G.entr.t,{w:W,h:H,cx:W/2,cy:H*.42,S:1,home:{x:SH.x,y:SH.y-6,size:108}});
    ctx.textAlign='right';ctx.fillStyle='rgba(220,228,255,.6)';ctx.font='600 13px "Be Vietnam Pro",sans-serif';ctx.fillText('Enter / chạm để bỏ qua',W-16,22)}
  ctx.restore();
}
BG=MAPS.create('nebula');head();menu();
(function idle(){if(!playing&&!$('gameScr').hidden){tick+=.016;draw()}requestAnimationFrame(idle)})();
