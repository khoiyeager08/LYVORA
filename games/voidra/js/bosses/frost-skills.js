// ===== FROST TYRANT: thanh nhiệt + Tường Băng + Tuyết Lở =====
// Nhiệt của thuyền tụt dần, trả lời đúng thì ấm lại. Dưới 30% là "lạnh cóng": đạn bắn chậm.
// Khi đang có Tường Băng / Tuyết Lở thì câu hỏi chính và đồng hồ của nó tạm dừng.
const FROSTB={easy:{cool:.018,wall:24,aval:15},normal:{cool:.027,wall:18,aval:11},hard:{cool:.036,wall:14,aval:9},ultra:{cool:.04,wall:13,aval:8.5}};
const FSK=(()=>{
const TAU=Math.PI*2,VI='"Be Vietnam Pro",sans-serif',cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-cl(k))**3,ei=k=>cl(k)**3;
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const bal=()=>FROSTB[G.diff]||FROSTB.normal;
const COLD=.3;
function heat(d){const f=G.boss&&G.boss.fr;if(f)f.heat=cl(f.heat+d)}
// chọn n từ khác nhau, ngắn tới dài
function words(n){const ok=G.pool.filter(v=>v.len<=11),src=(ok.length>=n?ok:G.pool).slice().sort(()=>Math.random()-.5),out=[];
  for(const v of src){if(out.length>=n)break;if(!out.some(o=>o.keys.some(k=>v.keys.includes(k))))out.push(v)}
  return out.sort((a,b)=>a.len-b.len).map(v=>({v,h:hint(v.en,PHR[G.boss.phase-1]*.5+.2),ov:null}))}
const shot=()=>{const b=G.boss;B.push({x:SH.x,y:SH.y-26,t:b,tr:[]});G.rec=1;G.mz=.12;inp.value='';if(G.slow>0)G.reload=RL};
const gain=n=>{G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=n*mult();G.score+=p;gainXP(p);hud()};
function harm(b,d){b.hp-=d*ABL.bossMul();if(b.hp>0)bossPhaseUp(b);else b.cur=null}
function hurt(){if(ABL.guard())return false;G.hearts--;G.combo=0;G.flash=1;boom(SH.x,SH.y,true);float('-1 máu',SH.x,SH.y-50,'#ff6b6b');hud();
  if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return true}return false}
function start(k){const b=G.boss,f=b.fr;f.br=0;b.cur=null;inp.value='';G.white=.4;shake=12;
  if(k==='wall'){f.sp={k,t:0,st:'on',e:0,T:bal().wall,bl:words(3).map((w,i)=>({w,x:180+i*270,y:352,dead:0,i}))};inp.placeholder='Gõ 3 từ để phá Tường Băng!';SFX.play('fr_wall')}
  else{const x=[180,450,720].sort(()=>Math.random()-.5);f.sp={k,t:0,st:'on',e:0,T:bal().aval,gx:null,bl:words(3).map((w,i)=>({w,x:x[i],y:352,dead:0,i,rw:[2,5,9][i]}))};inp.placeholder='Phá MỘT cột để có chỗ né!';SFX.play('fr_aval')}
  if(f.sp.bl.length<3)f.sp=null}
function end(){const b=G.boss,f=b.fr;f.sp=null;f.spCd=[13,11,12][b.phase-1]*dif().bossA;f.ic=Math.max(f.ic,4);inp.value='';inp.placeholder='Gõ đáp án để tấn công Boss';if(b.hp>0)nextQ()}
// true = câu hỏi chính đang tạm dừng; 'end' = trận đã kết thúc
function tick_(dt){const b=G.boss,f=b.fr,s=f.sp;
  if(!s){
    heat(-bal().cool*dt);if(f.heat<COLD)G.slow=Math.max(G.slow,.25);
    if(f.br>0||f.az||b.phase===3&&f.azcd<5)return false;
    f.spCd-=dt;if(f.spCd<=0){const k=b.phase===1?'wall':f.last==='aval'?'wall':'aval';f.last=k;M.forEach(m=>boom(m.x,m.y));M=[];start(k);return!!f.sp}
    return false}
  s.t+=dt;for(const o of s.bl)if(o.dead)o.dead+=dt;
  if(s.k==='wall'){
    if(s.st==='on'){if(s.t>=s.T){s.st='fall';s.e=0;s.bl.forEach(o=>o.dead||miss(o.w.v));SFX.play('ice_charge')}}
    else{s.e+=dt;if(s.st==='fall'&&!s.hit&&s.e>=.55){s.hit=1;shake=18;G.white=.5;heat(-.25);if(hurt())return'end'}
      if(s.e>=(s.st==='win'?.8:1.3))end()}}
  else{
    if(s.st==='on'){shake=Math.max(shake,1.5+3*(s.t/s.T));if(s.t>=s.T){s.st='fall';s.e=0;s.bl.forEach(o=>o.dead||miss(o.w.v));SFX.play('fr_slide')}}
    else{s.e+=dt;if(s.e>.25&&s.e<1.3)shake=Math.max(shake,9);
      if(!s.hit&&s.e>=.6){s.hit=1;G.white=.45;
        if(s.gx==null){heat(-.35);if(hurt())return'end'}else{heat(.15);float('Né được!',SH.x,SH.y-70,'#8ff0ff')}}
      if(s.e>=1.7)end()}}
  return true}
// trả về true nếu đã xử lý từ vừa gõ
function submit(v){const b=G.boss,s=b.fr&&b.fr.sp;if(!s)return false;if(s.st!=='on'){inp.value='';return true}
  const o=s.bl.find(o=>!o.dead&&o.w.v.keys.includes(v));
  if(!o){G.combo=0;b.wrong++;heat(-.06);hud();bad();inp.select();return true}
  o.dead=.001;G.rec=1;gain(12);heat(.12);shake=Math.max(shake,10);G.white=Math.max(G.white||0,.25);burst(o.x,o.y,'200,240,255');SFX.play('fr_crack');inp.value='';
  if(s.k==='wall'){if(s.bl.every(o=>o.dead)){s.st='win';s.e=0;shot();heat(.25);float('Phá tường!',W/2,300,'#c8f2ff');harm(b,8)}}
  else{s.gx=o.x;s.st='fall';s.e=0;s.bl.forEach(q=>{if(q!==o)q.dead=0});SFX.play('fr_slide');shot();harm(b,o.rw);float('-'+o.rw+' HP boss',b.x,b.y+90,'#ffe27a')}
  if(b.hp<=0)b.fr.sp=null;
  return true}

// ---------- vẽ ----------
const add=(g,f)=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
const glow=(g,x,y,r,col,a)=>{if(a<=0||r<=0)return;const c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,`rgba(${col},${cl(a)})`);c.addColorStop(1,`rgba(${col},0)`);g.fillStyle=c;g.fillRect(x-r,y-r,r*2,r*2)};
const poly=(g,p,f,s,w=2)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const lg=(g,y0,y1,...s)=>{const r=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>r.addColorStop(i/(s.length-1),c));return r};
function plate(g,o,x,y,extra){const t=nz(inp.value),on=t&&o.w.v.keys.some(k=>k.startsWith(t)),h=[...o.w.h].join('');g.save();g.textAlign='center';g.textBaseline='middle';
  g.font='700 18px "Courier New",monospace';const w=cl(Math.max(150,g.measureText(h).width+30),150,250);
  const P=[[x-w/2+12,y-33],[x+w/2-12,y-33],[x+w/2,y-20],[x+w/2-6,y+31],[x-w/2+6,y+31],[x-w/2,y-20]];
  if(on){g.shadowColor='#ffe27a';g.shadowBlur=22}poly(g,P,'rgba(8,28,78,.93)',on?'#ffe27a':'#d8f4ff',3);g.shadowBlur=0;
  poly(g,[P[0],P[1],[x+w/2-30,y-24],[x-w/2+30,y-24]],'rgba(255,255,255,.35)');
  g.fillStyle='#fff';g.font='700 17px '+VI;g.fillText(o.w.v.vi,x,y-10,w-18);g.fillStyle=on?'#ffe27a':'#9fe8ff';g.font='700 18px "Courier New",monospace';g.fillText(h,x,y+15,w-14);
  if(extra){g.font='800 13px '+VI;g.fillStyle='#ffe27a';g.fillText(extra,x,y+46)}g.restore()}
// một khối băng lớn có mặt cắt, vân nứt, ánh sáng chạy bên trong
function block(g,x,yb,w,h,seed,crack){const L=x-w/2,R=x+w/2,T=yb-h,k=rn(seed)*20;
  const P=[[L,yb],[L+6,T+34+k],[L+w*.22,T+12],[L+w*.4,T-18-k],[L+w*.58,T+6],[L+w*.74,T-8],[R-8,T+30],[R,yb]];
  poly(g,P,lg(g,T-30,yb,'rgba(244,253,255,.97)','rgba(140,208,255,.9)','rgba(48,104,214,.92)','rgba(22,48,140,.96)'),'#0a1c50',4);
  poly(g,[P[0],P[1],P[2],P[3],[L+w*.3,yb]],'rgba(255,255,255,.22)');poly(g,[P[4],P[5],[L+w*.66,yb],[L+w*.52,yb]],'rgba(255,255,255,.16)');poly(g,[P[6],P[7],[R-w*.2,yb]],'rgba(8,24,90,.3)');
  const u=(tick*.35+rn(seed+3))%1.6;if(u<1){g.save();g.beginPath();P.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.clip();add(g,()=>{const sx=lerp(L-60,R+60,u);poly(g,[[sx,T-40],[sx+26,T-40],[sx-34,yb],[sx-60,yb]],'rgba(255,255,255,.38)')});g.restore()}
  if(crack>0){g.strokeStyle=`rgba(255,255,255,${.95*crack})`;g.lineWidth=2.5;for(let i=0;i<6;i++){let a=i*1.05+seed,px=x,py=yb-h*.5;g.beginPath();g.moveTo(px,py);for(let j=0;j<5;j++){a+=(rn(seed+i*7+j)-.5);px+=Math.cos(a)*w*.13*crack;py+=Math.sin(a)*h*.15*crack;g.lineTo(px,py)}g.stroke()}}}
let PUFF;const puff=(g,x,y,r,a)=>{if(!PUFF){PUFF=document.createElement('canvas');PUFF.width=PUFF.height=96;const q=PUFF.getContext('2d');for(const[cx,cy,cr,col]of[[48,48,47,'214,234,255'],[42,40,34,'255,255,255']]){const h=q.createRadialGradient(cx,cy,cr*.15,cx,cy,cr);h.addColorStop(0,`rgba(${col},.95)`);h.addColorStop(.6,`rgba(${col},.55)`);h.addColorStop(1,`rgba(${col},0)`);q.fillStyle=h;q.fillRect(0,0,96,96)}}
  g.save();g.globalAlpha*=cl(a);g.imageSmoothingEnabled=true;g.drawImage(PUFF,x-r,y-r,r*2,r*2);g.restore()};
function shatter(g,x,y,w,h,k,seed){if(k>=1)return;for(let i=0;i<26;i++){const a=rn(seed+i)*TAU,v=120+rn(seed+i+40)*380,px=x+(rn(seed+i+9)-.5)*w*.8+Math.cos(a)*v*k,py=y+(rn(seed+i+19)-.5)*h*.8+Math.sin(a)*v*k+560*k*k,r=8+rn(seed+i+29)*22;
    g.save();g.translate(px,py);g.rotate(a+k*8*(rn(i)-.5));g.globalAlpha=1-k;poly(g,[[-r,-r*.5],[r*.9,-r*.2],[-r*.1,r]],i%3?'rgba(160,216,255,.95)':'#fff','#123a8a',1.5);g.restore()}
  add(g,()=>{glow(g,x,y,60+w*.9*k,'200,240,255',1-k);g.strokeStyle=`rgba(230,250,255,${1-k})`;g.lineWidth=9*(1-k)+1;g.beginPath();g.arc(x,y,20+eo(k)*w,0,TAU);g.stroke()})}
function drawWall(g,b,s){const rise=eo(s.t/.7),Y=462;
  g.fillStyle=`rgba(10,30,90,${.28*rise})`;g.fillRect(0,0,W,H);
  add(g,()=>{for(let i=0;i<3;i++){const q=(tick*.4+i/3)%1;glow(g,W/2,Y,260+240*q,'110,200,255',.16*(1-q))}});
  s.bl.forEach(o=>{
    if(o.dead){shatter(g,o.x,o.y+10,240,220,o.dead/1,o.i*50);return}
    const delay=cl((s.t-o.i*.12)/.55),h=214*eo(delay);if(h<4)return;const near=cl((s.t/s.T-.7)/.3),jit=s.st==='on'?(Math.random()-.5)*3*near:0;
    if(s.st==='fall'){const k=ei(s.e/.55);if(k<1){g.save();g.translate(lerp(o.x,SH.x,k),lerp(o.y+20,SH.y,k));g.rotate((o.x-SH.x)*.002*k);g.scale(1-.55*k,1-.55*k);block(g,0,107,246,214,o.i+1,1);g.restore()}else shatter(g,SH.x,SH.y,260,150,(s.e-.55)/.75,o.i*30);return}
    block(g,o.x+jit,Y,258,h,o.i+1,near);if(h>150)plate(g,o,o.x+jit,o.y+4)});
  if(s.st==='on')timer(g,'TƯỜNG BĂNG',s)}
function timer(g,t,s){const f=cl(1-s.t/s.T),w=300;g.save();g.textAlign='center';g.fillStyle='rgba(4,14,44,.8)';g.fillRect(W/2-w/2-3,478,w+6,14);g.fillStyle=f<.3?'#ff7a8a':'#8fe4ff';g.fillRect(W/2-w/2,481,w*f,8);g.restore()}
// khối tuyết trên cao; e = tiến độ rơi
function snowCol(g,x,k,e,sel,t){const w=262,L=x-w/2,sway=(Math.random()-.5)*(2+6*t),y=lerp(-150,96,k)+lerp(0,WALL+260,e);
  g.save();g.translate(sway,0);
  add(g,()=>{const q=g.createLinearGradient(0,y,0,WALL);q.addColorStop(0,`rgba(${sel?'255,226,122':'150,215,255'},${.26*k*(1-e)})`);q.addColorStop(1,'rgba(150,215,255,.03)');g.fillStyle=q;g.fillRect(L+6,y,w-12,WALL-y)});
  if(e>0)for(let i=0;i<18;i++)puff(g,L+rn(i+x)*w,y-80-i*22-rn(i)*40,60+rn(i+5)*50,.9*(1-i/18));
  g.beginPath();g.moveTo(L,y-170);for(let i=0;i<=8;i++){const px=L+i*w/8;g.lineTo(px,y-10+Math.sin(i*2.1+x)*14)}g.lineTo(L+w,y-170);g.closePath();g.fillStyle=lg(g,y-170,y+14,'#7fb4ea','#d8f0ff','#ffffff');g.fill();g.strokeStyle='#1a4a9a';g.lineWidth=3;g.stroke();
  for(let i=0;i<9;i++){const px=L+14+i*29,l=24+rn(i+x)*34;poly(g,[[px-9,y-8],[px+9,y-8],[px+1,y+l]],lg(g,y-8,y+l,'#fff','#7fc8ff','rgba(90,150,240,.7)'),'rgba(10,40,110,.7)',1.5)}
  g.fillStyle='rgba(80,130,210,.35)';for(let i=0;i<7;i++){g.beginPath();g.ellipse(L+30+rn(i+x+2)*200,y-40-rn(i+x)*90,26,9,0,0,TAU);g.fill()}
  g.restore()}
function drawAval(g,b,s){const k=eo(s.t/.8),near=cl(s.t/s.T);g.fillStyle=`rgba(14,30,80,${.25*k})`;g.fillRect(0,0,W,H);
  s.bl.forEach(o=>{const safe=o.x===s.gx,e=s.st==='fall'&&!safe?ei(s.e/.6):0;
    if(safe){shatter(g,o.x,130,260,140,o.dead/1.1,o.i*40);add(g,()=>{const a=cl(1.5-s.e);const q=g.createLinearGradient(o.x-130,0,o.x+130,0);q.addColorStop(0,'rgba(255,226,122,0)');q.addColorStop(.5,`rgba(255,240,190,${.4*a})`);q.addColorStop(1,'rgba(255,226,122,0)');g.fillStyle=q;g.fillRect(o.x-130,0,260,WALL)});return}
    snowCol(g,o.x,k,Math.min(1.3,s.st==='fall'?ei(s.e/.6)*1:0),false,near)});
  if(s.st==='on'){for(let i=0;i<46;i++){const y=(tick*(160+rn(i)*220)+rn(i+2)*WALL)%WALL;g.fillStyle='rgba(240,250,255,.8)';g.fillRect(rn(i+4)*W,y,3+rn(i)*3,3+rn(i)*3)}
    s.bl.forEach(o=>{if(k>.7)plate(g,o,o.x,o.y,['★','★★','★★★'][o.i]+'  -'+o.rw+' HP boss')});timer(g,'',s)}
  else if(s.e>.5){const q=cl((s.e-.5)/1.2);for(let i=0;i<60;i++){const x=rn(i)*W;if(s.gx!=null&&Math.abs(x-s.gx)<120)continue;puff(g,x+(rn(i+3)-.5)*160*q,WALL-10-rn(i+1)*170*Math.sin(q*3.14),40+rn(i+6)*80,1-q)}}}
// thanh nhiệt + sương giá bò từ mép màn hình khi lạnh
function hudHeat(g,f){const x=16,y=70,w=140,h=14,k=f.heat,c=k<COLD;g.save();
  if(k<.6){const a=cl((.6-k)/.6),v=g.createRadialGradient(W/2,H/2,H*(.62-.2*a),W/2,H/2,H*.95);v.addColorStop(0,'rgba(190,230,255,0)');v.addColorStop(1,`rgba(214,242,255,${.7*a})`);g.fillStyle=v;g.fillRect(0,0,W,H);
    g.strokeStyle=`rgba(240,252,255,${.85*a})`;g.lineWidth=1.6;for(let i=0;i<14;i++){const left=i%2,x0=left?0:W,y0=40+(i>>1)*76;let an=left?0:Math.PI,px=x0,py=y0;g.beginPath();g.moveTo(px,py);for(let j=0;j<6;j++){an+=(rn(i*9+j)-.5)*.9;px+=Math.cos(an)*22*a;py+=Math.sin(an)*22*a;g.lineTo(px,py);g.lineTo(px+Math.cos(an+.9)*15*a,py+Math.sin(an+.9)*15*a);g.moveTo(px,py);g.lineTo(px+Math.cos(an-.9)*15*a,py+Math.sin(an-.9)*15*a);g.moveTo(px,py)}g.stroke()}}
  g.fillStyle='rgba(6,16,44,.88)';g.fillRect(x-3,y-3,w+6,h+6);const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#5ab8ff');q.addColorStop(.45,'#ffd36a');q.addColorStop(1,'#ff5a2a');g.fillStyle=q;g.fillRect(x,y,w*k,h);
  g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,y,w*k,4);g.fillStyle='#fff';g.fillRect(x+w*COLD-1,y-3,2,h+6);g.strokeStyle=c&&Math.floor(tick*6)%2?'#8fdcff':'#fff';g.lineWidth=1.5;g.strokeRect(x-3,y-3,w+6,h+6);
  if(k>.05)add(g,()=>glow(g,x+w*k,y+h/2,20,k>.45?'255,150,60':'130,210,255',.9));
  g.font='700 12px '+VI;g.textAlign='left';g.fillStyle=c?'#a8e4ff':'#ffe2b8';g.fillText(c?'Lạnh cóng · bắn chậm':'Nhiệt',x,y+30);g.restore()}
function front(g,b){const f=b.fr,s=f.sp;if(s){(s.k==='wall'?drawWall:drawAval)(g,b,s);bossBar(b)}hudHeat(g,f)}
return{heat,tick:tick_,submit,front,start,harm,things:()=>{const s=G.boss.fr&&G.boss.fr.sp;return s&&s.st==='on'?s.bl.filter(o=>!o.dead).map(o=>o.w):[]}}})();
