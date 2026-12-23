function hint(s,ratio){
  const ch=[...s],ok=c=>/[A-Za-z0-9]/.test(c),idx=[];
  ch.forEach((c,i)=>ok(c)&&idx.push(i));
  const keep=new Set();
  ch.forEach((c,i)=>{if(ok(c)&&(i==0||!ok(ch[i-1])))keep.add(i)});
  const need=Math.ceil(idx.length*ratio);let g=0;
  while(keep.size<need&&g++<99)keep.add(idx[Math.floor(Math.random()*idx.length)]);
  const out=ch.map((c,i)=>ok(c)&&!keep.has(i)?'_':c.toUpperCase());
  return idx.length<=8?out.join(' '):out.join('');
}
const KD={n:{a:'#5b45f0',b:'#c08cff'},strong:{a:'#c4271f',b:'#ff6b5e'},heal:{a:'#138a52',b:'#4cd197'},freeze:{a:'#2563eb',b:'#7fd0ff'},bomb:{a:'#c2780a',b:'#ffc24b'},
thunder:{a:'#b8860b',b:'#ffe66b'},chrono:{a:'#a3299a',b:'#ff7fe0'},armor:{a:'#5f7fb0',b:'#cfe0ff'},guardian:{a:'#14a090',b:'#7ff5e0'},mirror:{a:'#8a96d8',b:'#ffffff'}};
// Máu mất khi chạm đất (0 = vô hại) và hệ số tốc độ rơi theo loại
const DMG={n:1,strong:2,armor:1,mirror:1},SPD={strong:.85,armor:.8,mirror:.95};
// TỈ LỆ RƠI theo wave 1..5 (wave > 5 dùng cột cuối). Phần còn lại là thiên thạch thường.
// Loại mạnh/khó (strong, armor, mirror) để thấp; loại hỗ trợ cũng hiếm để game không rối.
const KW={
  strong:  [0,.04,.05,.06,.07],
  armor:   [0,0,.03,.04,.05],
  mirror:  [0,0,0,.03,.04],
  heal:    [.06,.06,.06,.06,.06],
  freeze:  [0,.04,.04,.04,.04],
  thunder: [0,.03,.04,.04,.04],
  chrono:  [0,0,.03,.03,.03],
  guardian:[0,0,.02,.03,.03],
  bomb:    [0,0,.02,.02,.025]};
function pickKind(){
  const D=dif(),low=G.hearts<=2,boss=!!G.boss,on=k=>M.some(m=>m.kind===k);
  const heavy=M.filter(m=>m.kind==='strong'||m.kind==='armor'||m.kind==='mirror').length;
  const r=Math.random();let a=0;
  for(const k in KW){
    const hs=k==='strong'||k==='armor'||k==='mirror';
    let p=KW[k][Math.max(0,Math.min(5,G.wave+(hs?D.wsH:D.wsS))-1)]*(hs?D.hos:D.sup);if(!p)continue;
    if(boss&&(k==='armor'||k==='mirror'||k==='chrono'||k==='guardian'))continue;
    if(k==='heal'){if(G.hearts>=5)continue;if(low)p*=2}
    else if(k==='guardian'){if(G.shield>0||on(k))continue;if(low)p*=2}
    else if(k==='freeze'){if(G.freeze>0||on(k))continue}
    else if(k==='chrono'){if(G.tslow>0||on(k))continue}
    else if(k==='thunder'||k==='bomb'){if(on(k))continue}
    else if(heavy>=D.heavy)continue;
    a+=p;if(r<a)return k}
  return'n'}
function miss(v){if(v&&G&&G.missed&&!G.missed.some(x=>x.en===v.en))G.missed.push(v)}
function float(t,x,y,c){FT.push({t,x:Math.max(110,Math.min(W-110,x)),y,c,l:1.4})}
function burst(x,y,c){for(let i=0;i<18;i++){const a=rnd(0,6.283),s=rnd(40,200);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.5,1),t:1,c,s:rnd(2,5),k:'x'})}}
function power(m){
  const k=m.kind;MX.hitFx(k,m.x,m.y);
  if(k==='heal'){if(G.hearts<5)G.hearts++;if(G.hearts<5&&ABL.energy())G.hearts++;float('+1 máu',m.x,m.y-40,'#4cd197')}
  else if(k==='freeze'){G.freeze=5;float('Đóng băng 5 giây!',W/2,H/2,'#7fd0ff')}
  else if(k==='bomb'){shake=12;float('Phá huỷ tất cả!',W/2,H/2,'#ffc24b');
    for(const o of M.filter(o=>!o.lock)){boom(o.x,o.y);M.splice(M.indexOf(o),1);G.combo++;const p=10*mult();G.score+=p;G.kills++;gainXP(p);ABL.onKill(o)}
    G.maxCombo=Math.max(G.maxCombo,G.combo)}
  else if(k==='thunder')chain(m);
  else if(k==='chrono'){G.tslow=6;float('Làm chậm 6 giây!',W/2,H/2-34,'#ff9be8')}
  else if(k==='guardian'){G.shield=8*ABL.shieldMul();float('Khiên bảo vệ 8 giây!',W/2,H/2+34,'#7ff5e0')}
}
// Sấm sét: tia sét lan sang tối đa 3 thiên thạch gần nhất (đến lần lượt, cách nhau 0.12s)
function chain(m){
  const tg=M.filter(o=>o!==m&&!o.lock).sort((a,b)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(b.x-m.x,b.y-m.y)).slice(0,3);
  let px=m.x,py=m.y;
  tg.forEach((o,i)=>{ZQ.push({t:.12*(i+1),o,ax:px,ay:py});px=o.x;py=o.y});
  float(tg.length?'Sét lan '+tg.length+' mục tiêu!':'Không có mục tiêu gần',m.x,m.y-50,'#ffe66b')
}
function zap(z){
  const o=z.o;if(!M.includes(o))return;
  MX.zig(z.ax,z.ay,o.x,o.y);
  if(o.hp>1){shellBreak(o,true);return}
  M.splice(M.indexOf(o),1);MX.zapFx(o.x,o.y);
  G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=10*mult();G.score+=p;G.kills++;gainXP(p);ABL.onKill(o);hud();
}
// Bọc giáp / Phản chiếu: phát bắn đầu chỉ phá lớp ngoài, còn thiên thạch vẫn rơi
function shellBreak(o,viaZap){
  o.hp--;
  if(o.kind==='armor'){
    MX.armorFx(o);float('Vỡ giáp! Còn 1 từ',o.x,o.y-70,'#cfe3ff');
    const c=cfg(G.wave,G.mode===0),v=pickWord(c);
    if(v){o.v=v;Object.assign(o,mkLabel(v,c.ratio));o.x=Math.max(o.bw/2+10,Math.min(W-o.bw/2-10,o.x))}
    if(!viaZap){G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=5*mult();G.score+=p;gainXP(p);hud()}
  }else{MX.mirrorFx(o);float('Phản đạn! Gõ lại',o.x,o.y-70,'#e8ecff')}
}
function mkLabel(v,ratio){
  const h=hint(v.en,ratio);
  ctx.font='15px "Press Start 2P",monospace';
  let fs=15,tw=ctx.measureText(h).width;if(tw>290){fs=15*290/tw;tw=290}
  ctx.font='500 14px "Be Vietnam Pro",sans-serif';
  return{h,fs,bw:Math.max(110,Math.max(tw,ctx.measureText(v.vi).width)+34)}
}
function pickWord(c){
  let pool=G.pool.filter(v=>v.len<=c.maxLen&&!M.some(m=>m.v===v)&&!G.recent.includes(v));
  if(pool.length<3)pool=G.pool.filter(v=>!M.some(m=>m.v===v));
  if(!pool.length)return null;
  const v=pool[Math.floor(Math.random()*pool.length)];
  G.recent.push(v);if(G.recent.length>6)G.recent.shift();
  return v
}
function spawnMeteor(o){
  const c=cfg(G.wave,G.mode===0);if(o)Object.assign(c,o);
  const v=pickWord(c);if(!v)return;
  const L=mkLabel(v,c.ratio),kind=pickKind(),D=MX.T[kind];
  M.push({kind,R:D.R,off:D.R-24,dmg:DMG[kind]||0,hp:kind==='armor'||kind==='mirror'?2:1,ph:rnd(0,6),acc:0,v,h:L.h,fs:L.fs,bw:L.bw,
    x:rnd(L.bw/2+10,W-L.bw/2-10),y:-70,vy:c.speed*(SPD[kind]||1)+rnd(0,8),rot:rnd(0,6),sp:rnd(-1,1),lock:false});
  G.spawned++;
}
function boom(x,y,big){
  shake=Math.max(shake,big?9:5);RG.push({x,y,l:.5,t:.5,c:'185,198,255'});
  for(let i=0;i<(big?34:22);i++){const a=rnd(0,6.283),s=rnd(60,300);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.4,.9),t:.9,c:['185,198,255','255,255,255','111,91,255','255,200,110'][i%4],s:rnd(2,5),k:'x'})}
}
