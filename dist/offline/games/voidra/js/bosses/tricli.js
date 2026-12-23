// ===== TRICLI: sinh vật ngoài hành tinh ba mắt. Ngoại hình + 4 kỹ năng riêng =====
// Luật trả lời giống game: nghĩa tiếng Việt + gợi ý chữ, gõ từ tiếng Anh. Mỗi kỹ năng làm mất tối đa 1 tim,
// không bao giờ có 2 kỹ năng cùng lúc; khi boss đang tung chiêu thì bảng câu hỏi và đồng hồ của nó tạm dừng.
const BOSS_TRICLI={id:3,n:'Tricli',t:'Bộ ba ba mắt'};
const TRI=(()=>{
const TAU=Math.PI*2,BW=96,BH=80,K=3,OX=48,OY=42;
const EYE=[[19,31,'#ff3b50','255,70,90'],[48,18,'#ffd23f','255,205,60'],[77,31,'#b96bff','190,110,255']];   // đỏ, vàng, tím
const VI='"Be Vietnam Pro",sans-serif',MONO='"Courier New",monospace';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const buf=document.createElement('canvas');buf.width=BW;buf.height=BH;const q=buf.getContext('2d',{willReadFrequently:true});

// ---------- thân ----------
const dot=(x,y,r,f)=>{q.fillStyle=f;q.beginPath();q.arc(x,y,r,0,TAU);q.fill()};
const poly=(p,f,s)=>{q.beginPath();p.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();if(f){q.fillStyle=f;q.fill()}if(s){q.strokeStyle=s;q.lineWidth=1;q.stroke()}};
function curve(a,c,b,w,col){q.strokeStyle=col;q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(...a);q.quadraticCurveTo(...c,...b);q.stroke()}
function blob(x,y,rx,ry,t,amp,f){q.beginPath();for(let i=0;i<=40;i++){const u=i/40*TAU,k=1+Math.sin(u*5+t*2.4)*amp+Math.sin(u*3-t*1.7)*amp*.6,px=x+Math.cos(u)*rx*k,py=y+Math.sin(u)*ry*k;i?q.lineTo(px,py):q.moveTo(px,py)}q.fillStyle=f;q.fill()}
function sprite(t,o){const ph=o.phase||1,open=o.open||[1,1,1],look=o.look||[0,1];
  q.clearRect(0,0,BW,BH);
  // xúc tu
  for(let i=0;i<5;i++){const x=28+i*10,s=Math.sin(t*2+i*1.3),end=[x+(i-2)*6+s*4,70+(i%2)*5-Math.abs(i-2)];
    curve([x,50],[x+s*7,63],end,6,'#062b1a');curve([x,50],[x+s*7,63],end,4,'#1f8a45');dot(end[0],end[1],1.6,'#8dff8a')}
  // càng
  for(const d of[-1,1]){const x=48+d*25,y=47,c=Math.sin(t*3+d)*2;curve([48+d*18,46],[x+d*8,38],[x+d*13,y+6],7,'#062b1a');curve([48+d*18,46],[x+d*8,38],[x+d*13,y+6],5,'#23994c');
    poly([[x+d*10,y+4],[x+d*19,y+10+c],[x+d*13,y+19],[x+d*14,y+11]],'#d9ff9e','#062b1a');poly([[x+d*10,y+6],[x+d*6,y+17-c],[x+d*12,y+12]],'#b6e872','#062b1a')}
  // cuống mắt
  EYE.forEach(([ex,ey],i)=>{const w=Math.sin(t*1.8+i*2)*1.6,a=[48+(i-1)*13,38],c=[48+(i-1)*27+w,i===1?28:24];curve(a,c,[ex+w,ey],7,'#062b1a');curve(a,c,[ex+w,ey],5,'#27a552');curve(a,c,[ex+w,ey],1.5,'#7df27a')});
  // thân nhớt
  blob(48,46,27,19,t,.045,'#062b1a');blob(48,46,25.5,17.5,t,.045,'#1d9148');blob(47,43,21,12,t+1,.05,'#35bd58');blob(40,37,8,3.5,t,.05,'#8af58a');
  // giáp sinh học
  for(const d of[-1,1])poly([[48+d*11,31],[48+d*25,38],[48+d*27,50],[48+d*18,56],[48+d*19,43]],'#0f4a45','#c7f56b');
  poly([[38,31],[48,26],[58,31],[53,36],[48,33],[43,36]],'#0f4a45','#c7f56b');
  // nhân phát sáng
  const beat=1+Math.sin(t*(3+ph*2))*.12;dot(48,44,8.5*beat,'#062b1a');dot(48,44,7*beat,ph===3?'#d8ff3a':'#8dff6a');dot(48,44,4*beat,'#eaffc4');dot(46.5,42.5,1.3,'#fff');
  // miệng răng nhọn
  poly([[36,55],[48,52],[60,55],[55,61],[48,63],[41,61]],'#041a10','#062b1a');
  for(let i=0;i<5;i++){const x=39+i*4.5;poly([[x,54],[x+3,54],[x+1.5,57.6]],'#f2ffd8');if(i<4)poly([[x+2,61.6],[x+5,61.6],[x+3.5,58.6]],'#f2ffd8')}
  // vết nứt giáp theo phase
  if(ph>1){const c=ph===3?'#f4ff7a':'#b9ff5a';q.strokeStyle=c;q.lineWidth=1;q.beginPath();[[[30,40],[34,45],[31,50],[35,54]],[[66,40],[62,44],[66,49],[61,53]]].concat(ph===3?[[[48,29],[45,34],[50,36]],[[24,44],[27,48],[24,52]],[[72,44],[69,48],[73,53]]]:[]).forEach(p=>p.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y)));q.stroke()}
  if(ph===3)for(const d of[-1,1]){poly([[48+d*9,28],[48+d*15,17],[48+d*16,31]],'#d9ff9e','#062b1a')}
  // mắt
  EYE.forEach(([ex,ey,col],i)=>{const w=Math.sin(t*1.8+i*2)*1.6,x=ex+w,r=(i===1?8.6:7.6)+(ph-1)*.55,o_=open[i];
    const blink=o_<1?o_:Math.sin(t*1.3+i*2.4)>.975?.15:1;
    dot(x,ey,r+1.2,'#062b1a');dot(x,ey,r,'#2fbf5a');
    q.save();q.translate(x,ey);q.scale(1,Math.max(.08,blink));dot(0,0,r-1.4,'#f4fff0');const lx=look[0]*1.8,ly=look[1]*1.8;dot(lx,ly,r*.56,col);
    q.fillStyle='#10021a';q.fillRect(lx-.9,ly-r*.42,1.8,r*.84);q.fillStyle='#fff';q.fillRect(lx-r*.36,ly-r*.34,1.6,1.6);q.restore();
    curve([x-r,ey-r*.55],[x,ey-r*1.45],[x+r,ey-r*.55],2,'#0f4a45')});
  // làm sắc viền kiểu pixel
  const im=q.getImageData(0,0,BW,BH),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;q.putImageData(im,0,0);
  if(o.flash>0){q.globalCompositeOperation='source-atop';q.fillStyle=`rgba(255,255,255,${cl(o.flash)*.8})`;q.fillRect(0,0,BW,BH);q.globalCompositeOperation='source-over'}}
function draw(g,x,y,t,o){sprite(t,o||{});const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(buf,Math.round(x-OX*K),Math.round(y-OY*K),BW*K,BH*K);g.imageSmoothingEnabled=s}
const eyePos=(b,i)=>[b.x+(EYE[i][0]-OX)*K,b.y+(EYE[i][1]-OY)*K];
const lookAt=b=>{const dx=(typeof SH!=='undefined'?SH.x:b.x)-b.x,dy=300,d=Math.hypot(dx,dy);return[dx/d,dy/d]};

// ---------- trạng thái chiêu ----------
const anew=()=>({cd:4,run:null,last:'',p3:false,stun:0,fx:[],scorch:null,vines:[],t:0});
const D_=()=>dif();
function words(n){const b=G.boss,cur=b.cur&&b.cur.v,all=G.pool.filter(v=>v!==cur&&(!cur||v.en!==cur.en));
  let c=all.filter(v=>v.len<=8);if(c.length<n)c=all.length>=n?all:G.pool.slice();c=c.slice();
  return Array.from({length:n},(_,i)=>{const v=c.length?c.splice(Math.floor(Math.random()*c.length),1)[0]:G.pool[i%G.pool.length];return{v,h:hint(v.en,.45),ov:null}})}
const NAMES={beam:'Gõ từ trên Mắt Đỏ để cắt tia!',spore:'Gõ từ trên bào tử để bắn vỡ!',hyp:'Trả lời để tỉnh lại!',judge:'Gõ cả 3 từ để phá tam giác!'};
function start(b,k){const s=b.tri,p=b.phase,T=D_().bossT;let r={k,t:0,st:0,state:'on',hurt:false};
  if(k==='beam'){r.T=[10,9,8][p-1]*T;r.w=words(1)[0];r.dir=Math.random()<.5?1:-1;s.scorch=null}
  if(k==='spore'){const F=[13,11.5,10][p-1]*T,ws=words(3),xs=[130,450,770].sort(()=>Math.random()-.5);s.vines=[];r.list=ws.map((w,i)=>({w,tx:xs[i]+rnd(-30,30),delay:i*.55,fall:F,t:0,state:'on',x:0,y:-99}))}
  if(k==='hyp'){r.T=[12,11,10][p-1]*T;r.w=words(1)[0];r.w.h=r.h0=hint(r.w.v.en,.7);const idx=[...r.h0].map((c,i)=>/[A-Z0-9]/.test(c)?i:-1).filter(i=>i>=0);r.ord=idx.sort(()=>Math.random()-.5)}
  if(k==='judge'){r.T=16*T;r.list=words(3).map((w,i)=>({w,alive:true,i,br:0}))}
  s.run=r;s.last=k;G.white=Math.max(G.white||0,.25);shake=Math.max(shake,7);inp.value='';inp.placeholder=NAMES[k];SFX.play('tri_'+k)}
function choose(b){const s=b.tri;if(b.phase===3&&!s.p3){s.p3=true;return'judge'}
  const list=(b.phase===1?['beam','spore']:b.phase===2?['beam','spore','hyp']:['beam','spore','hyp','judge']).filter(k=>k!==s.last);
  if(b.phase===2&&!s.seenHyp){s.seenHyp=true;return'hyp'}
  return list[Math.floor(Math.random()*list.length)]}
function end(b){const s=b.tri;s.run=null;s.cd=[7,6,5][b.phase-1]*D_().bossA;b.t=b.limit;inp.value='';inp.placeholder='Gõ đáp án để tấn công Boss'}
// trả về true nếu người chơi hết máu (trận kết thúc)
function hurt(r,msg){if(r.hurt)return false;r.hurt=true;shake=Math.max(shake,14);
  if(ABL.guard())return false;G.hearts--;G.combo=0;G.flash=1;boom(SH.x,SH.y,true);float(msg||'-1 máu',SH.x,SH.y-55,'#ff6b6b');hud();
  if(G.hearts<=0&&!ABL.revive()){draw_();finish(false);return true}return false}
const draw_=()=>window.draw();
const fx=(b,o)=>b.tri.fx.push(Object.assign({t:0},o));
function splash(b,x,y,col,n=26){fx(b,{k:'splash',x,y,col,life:.9,p:Array.from({length:n},()=>({a:rnd(0,TAU),v:rnd(60,300),s:rnd(3,9)}))})}

// ---------- cập nhật; true = tạm dừng đồng hồ câu hỏi ----------
function update(b,dt){const s=b.tri;s.t+=dt;
  for(const f of s.fx)f.t+=dt;s.fx=s.fx.filter(f=>f.t<f.life);
  if(s.scorch&&(s.scorch.t+=dt)>4)s.scorch=null;
  for(const v of s.vines)v.t+=dt;s.vines=s.vines.filter(v=>v.t<4);
  if(b.hp<=0)return false;
  if(s.stun>0){s.stun-=dt;if(s.stun<=0){b.t=b.limit;s.cd=[7,6,5][b.phase-1]*D_().bossA}return true}
  if(b.phase===3&&!s.p3&&s.cd>2)s.cd=2;
  const r=s.run;
  if(!r){s.cd-=dt;if(s.cd<=0&&!BO.length){start(b,choose(b));return true}return false}
  r.t+=dt;
  if(r.k==='beam'){
    if(r.state==='on'){if(r.t>=r.T){r.state='fire';r.st=0;miss(r.w.v);SFX.play('tri_laser')}}
    else{r.st+=dt;if(r.state==='fire'){shake=Math.max(shake,4);const lx=beamX(r);
        if(!r.hurt&&(r.dir>0?lx>=SH.x:lx<=SH.x)&&hurt(r))return true;
        if(r.st>=1.4){s.scorch={t:0,dir:r.dir};end(b)}}
      else if(r.st>=1)end(b)}}
  if(r.k==='spore'){let live=0;
    for(const o of r.list){o.t+=dt;const u=o.t-o.delay;
      if(o.state!=='on'){continue}live++;
      const [ex,ey]=eyePos(b,2);
      if(u<0){o.y=-99;continue}
      if(u<1){o.x=lerp(ex,o.tx,u);o.y=lerp(ey,250,u)-Math.sin(u*Math.PI)*70}
      else{const k=cl((u-1)/o.fall);o.x=o.tx+Math.sin(u*2.2+o.delay*5)*16;o.y=lerp(250,WALL-24,k);
        if(k>=1){o.state='vine';miss(o.w.v);s.vines.push({x:o.x,t:0});splash(b,o.x,WALL-8,'120,255,90');SFX.play('tri_splat');if(hurt(r,'-1 máu · dây leo!'))return true}}}
    if(!live){r.st+=dt;if(r.st>(r.hurt?1.6:.7))end(b)}}
  if(r.k==='hyp'){
    if(r.state==='on'){const k=cl((r.t/r.T-.1)/.75),n=Math.round(k*r.ord.length);if(!r.w.ov){const c=[...r.h0];for(let i=0;i<n;i++)c[r.ord[i]]='_';r.w.h=c.join('')}
      if(r.t>=r.T){r.state='fail';r.st=0;miss(r.w.v);G.white=.5;SFX.play('tri_fail');if(hurt(r))return true}}
    else{r.st+=dt;if(r.st>=1)end(b)}}
  if(r.k==='judge'){for(const o of r.list)if(!o.alive)o.br+=dt;
    if(r.state==='on'){if(r.t>=r.T){r.state='fail';r.st=0;r.list.forEach(o=>o.alive&&miss(o.w.v));G.white=.8;SFX.play('tri_fail');splash(b,SH.x,SH.y-20,'255,230,120',60);if(hurt(r))return true}}
    else{r.st+=dt;if(r.st>=1.1){const win=r.state==='break';end(b);if(win){s.stun=5;float('TRICLI CHOÁNG!',b.x,b.y+110,'#ffe27a')}}}}
  return true}

// ---------- nhập đáp án ----------
function submit(v){const b=G.boss,s=b.tri;if(!s||b.intro>0||b.hp<=0||!s.run)return false;const r=s.run;
  const right=(x,y,col)=>{inp.value='';G.rec=1;G.mz=.12;G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);const p=10*mult();G.score+=p;gainXP(p);hud();
    fx(b,{k:'shot',x,y,sx:SH.x,sy:SH.y-26,col,life:.3});splash(b,x,y,col);shake=Math.max(shake,6)};
  const wrong=()=>{G.combo=0;b.wrong++;hud();inp.classList.remove('bad');void inp.offsetWidth;inp.classList.add('bad');inp.select()};
  if(r.state!=='on'){inp.value='';return true}
  if(r.k==='beam'){if(!r.w.v.keys.includes(v)){wrong();return true}const[x,y]=eyePos(b,0);right(x,y,'255,90,110');r.state='cut';r.st=0;b.flash=1;G.white=.4;float('CẮT TIA!',x,y+60,'#ff9aa8');SFX.play('tri_cut')}
  else if(r.k==='spore'){const o=r.list.filter(o=>o.state==='on'&&o.w.v.keys.includes(v)).sort((a,c)=>c.y-a.y)[0];if(!o){wrong();return true}
    const hidden=o.y<0,[ex,ey]=eyePos(b,2);o.state='dead';right(hidden?ex:o.x,hidden?ey:o.y,'130,255,90');SFX.play('tri_splat')}
  else if(r.k==='hyp'){if(!r.w.v.keys.includes(v)){wrong();return true}right(b.x,eyePos(b,1)[1],'255,215,80');r.state='wake';r.st=0;G.white=.6;float('TỈNH LẠI!',SH.x,SH.y-70,'#ffe27a');SFX.play('tri_cut')}
  else if(r.k==='judge'){const o=r.list.find(o=>o.alive&&o.w.v.keys.includes(v));if(!o){wrong();return true}
    const[x,y]=vert(r,o.i);right(x,y,EYE[o.i][3]);o.alive=false;SFX.play('tri_shard');if(r.list.every(o=>!o.alive)){r.state='break';r.st=0;G.white=.7;shake=16;b.flash=1}}
  return true}

// ---------- vẽ chiêu ----------
const add=(g,f)=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
const glow=(g,x,y,r,col,a)=>{if(a<=0||r<=0)return;const c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,`rgba(${col},${cl(a)})`);c.addColorStop(1,`rgba(${col},0)`);g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const line=(g,a,b,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
const zig=(g,a,b,w,col,amp,n=9)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(...a);for(let i=1;i<n;i++){const k=i/n;g.lineTo(lerp(a[0],b[0],k)+rnd(-amp,amp),lerp(a[1],b[1],k)+rnd(-amp,amp))}g.lineTo(...b);g.stroke()};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function tag(g,x,y,w,col,f){const n=[...w.h].length,W_=cl(Math.max(150,n*12+44),150,300);x=cl(x,W_/2+6,W-W_/2-6);
  g.save();rr(g,x-W_/2,y-31,W_,62,14);g.fillStyle='rgba(5,24,14,.94)';g.fill();g.lineWidth=3;g.strokeStyle=`rgb(${col})`;g.stroke();
  g.textAlign='center';g.textBaseline='middle';g.font='700 17px '+VI;g.fillStyle='#f1ffe9';g.fillText(w.v.vi,x,y-13,W_-20);
  g.font='700 20px '+MONO;g.fillStyle=`rgb(${col})`;g.fillText(w.h,x,y+10,W_-20);
  if(f!=null){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x-W_/2+12,y+23,W_-24,4);g.fillStyle=f<.3?'#ff5a4a':`rgb(${col})`;g.fillRect(x-W_/2+12,y+23,(W_-24)*cl(f),4)}g.restore()}
const beamX=r=>{const k=cl(r.st/1.3),a=r.dir>0?40:W-40,c=r.dir>0?W-40:40;return lerp(a,c,k)};
function ground(g,a,dir){g.save();g.globalAlpha=a;g.fillStyle='rgba(30,6,4,.85)';g.fillRect(0,WALL-6,W,8);add(g,()=>{for(let i=0;i<46;i++){const x=(i*137.5)%W,fl=(tick*(1.2+(i%5)*.2)+i*.37)%1;glow(g,x,WALL-2,14+(i%4)*5,'255,90,30',.5*(1-fl*.5));g.fillStyle=`rgba(255,${150+i%90},60,${1-fl})`;g.fillRect(x+Math.sin(i+tick*3)*6,WALL-4-fl*46,3,3)}});g.restore()}
function vine(g,x,t){const k=cl(t/.6),a=cl((4-t)/.8);g.save();g.globalAlpha=a;
  for(let i=0;i<5;i++){const d=i-2,h=(70+((i*53)%40))*k,x0=x+d*15,x1=x0+d*13+Math.sin(tick*3+i)*5;
    g.strokeStyle='#0b4a22';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(x0,WALL);g.quadraticCurveTo(x0-d*10,WALL-h*.7,x1,WALL-h);g.stroke();g.strokeStyle='#4fe06a';g.lineWidth=3;g.stroke();
    g.fillStyle='#b9ff5a';g.beginPath();g.ellipse(x1,WALL-h,7*k,4*k,d*.5,0,TAU);g.fill()}
  glow(g,x,WALL,90*k,'90,255,110',.3);g.restore()}
function giantEyes(g,b,a){[[165,350,0,1.0],[450,440,1,1.3],[735,350,2,1.0]].forEach(([x,y,i,sc])=>{g.save();g.globalAlpha=a*(.3+.07*Math.sin(tick*2+i));g.translate(x,y);g.scale(sc,sc);
  const col=EYE[i][2];g.beginPath();g.moveTo(-100,0);g.quadraticCurveTo(0,-84,100,0);g.quadraticCurveTo(0,84,-100,0);g.closePath();g.fillStyle='#dfffe0';g.fill();g.lineWidth=7;g.strokeStyle=col;g.stroke();
  const lx=(SH.x-x)*.04;g.fillStyle=col;g.beginPath();g.arc(lx,0,38,0,TAU);g.fill();g.fillStyle='#10021a';g.beginPath();g.ellipse(lx,0,9,34,0,0,TAU);g.fill();g.restore()})}
const VB=[[450,246],[92,500],[808,500]];
function vert(r,i){const k=r.state==='break'?0:cl(r.t/r.T),f=k*k*.5+k*.1,[x,y]=VB[i];return[lerp(x,SH.x,f),lerp(y,SH.y-24,f)]}

function back(g,b){const s=b.tri,r=s.run;
  if(b.intro>0||b.dead!==0)return;
  // hào quang nhớt
  add(g,()=>{const ph=b.phase;glow(g,b.x,b.y+6,150+Math.sin(tick*(3+ph*2))*8,ph===3?'190,255,60':'60,255,120',.13+ph*.05);
    for(let i=0;i<8+ph*6;i++){const k=(tick*.35+i*.173)%1,x=b.x+Math.sin(i*4.7)*110,y=b.y+90-k*170;glow(g,x,y,4+(i%3)*2,'160,255,120',.7*Math.sin(k*Math.PI))}});
  if(s.scorch)ground(g,cl(4-s.scorch.t),s.scorch.dir);
  for(const v of s.vines)vine(g,v.x,v.t);
  if(r&&r.k==='hyp'){const a=cl(r.t/.8)*(r.state==='on'?1:1-r.st);
    g.fillStyle=`rgba(30,10,30,${.55*a})`;g.fillRect(-20,-20,W+40,H+40);giantEyes(g,b,a);
    const[ex,ey]=eyePos(b,1);add(g,()=>{for(let n=0;n<3;n++){g.strokeStyle=`rgba(${['255,215,80','190,110,255','120,255,150'][n]},${.3*a})`;g.lineWidth=5;g.beginPath();for(let i=0;i<150;i++){const an=i*.17+tick*2.4+n*TAU/3,d=i*3.6;const x=ex+Math.cos(an)*d,y=ey+Math.sin(an)*d*.8;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}})}}
const snap=document.createElement('canvas');   // chụp 1 lần rồi cắt lát (tự vẽ canvas lên chính nó rất chậm)
function warp(g,a){const cv=g.canvas,h=14,y0=60;if(snap.width!==W){snap.width=W;snap.height=H}const c=snap.getContext('2d');c.clearRect(0,0,W,H);c.drawImage(cv,0,0,W,H);
  for(let y=y0;y<WALL;y+=h){const dx=Math.sin(y*.045+tick*5)*7*a;g.drawImage(snap,0,y,W,h,dx,y,W,h)}}
function front(g,b){const s=b.tri,r=s.run;
  if(b.intro>0||b.dead!==0)return;
  if(s.stun>0){for(let i=0;i<5;i++){const a=tick*4+i*TAU/5,x=b.x+Math.cos(a)*84,y=b.y-96+Math.sin(a)*20;g.fillStyle='#ffe27a';g.beginPath();for(let j=0;j<10;j++){const R=j%2?4:11,u=j*TAU/10+tick*3;j?g.lineTo(x+Math.cos(u)*R,y+Math.sin(u)*R):g.moveTo(x+Math.cos(u)*R,y+Math.sin(u)*R)}g.fill()}
    g.textAlign='center';g.font='800 15px '+VI;g.fillStyle='#ffe27a';g.fillText('CHOÁNG '+Math.ceil(s.stun)+'s · tấn công thoải mái!',W/2,WALL-16)}
  if(r){
  if(r.k==='beam'){const e=eyePos(b,0),aim=[SH.x,SH.y-20];
    if(r.state==='on'){const k=cl(r.t/r.T);add(g,()=>{glow(g,...e,24+70*k+Math.sin(tick*30)*5*k,'255,60,80',.45+.5*k);glow(g,...e,10+18*k,'255,235,235',k);
        for(let i=0;i<22;i++){const u=(tick*(.8+k)+i*.13)%1,a=i*2.4,d=(1-u)*(120+40*(i%3));line(g,[e[0]+Math.cos(a)*d,e[1]+Math.sin(a)*d],[e[0]+Math.cos(a)*(d+14),e[1]+Math.sin(a)*(d+14)],2.5,`rgba(255,${110+i*5},110,${u})`)}
        g.setLineDash([10,9]);g.lineDashOffset=-tick*90;line(g,e,aim,1.5+2*k,`rgba(255,80,90,${.25+.55*k})`);g.setLineDash([]);
        g.strokeStyle=`rgba(255,80,90,${.4+.6*k})`;g.lineWidth=2.5;g.beginPath();g.arc(...aim,46-22*k,tick*3,tick*3+4.6);g.stroke()});
      tag(g,e[0]-96,e[1]+92,r.w,'255,90,110',1-k)}
    else if(r.state==='fire'){const x=beamX(r),end_=[x,WALL-4];add(g,()=>{for(const[w,c]of[[54,'rgba(255,30,60,.3)'],[28,'rgba(255,70,90,.6)'],[10,'rgba(255,240,235,.95)']])line(g,e,end_,w+rnd(-3,3),c);
        zig(g,e,end_,3,'rgba(255,200,120,.9)',22,14);glow(g,...e,80,'255,120,120',1);glow(g,...end_,110,'255,120,50',.95);
        for(let i=0;i<22;i++){const a=rnd(Math.PI,TAU),d=rnd(20,100);line(g,end_,[x+Math.cos(a)*d,WALL+Math.sin(a)*d],2,'rgba(255,190,90,.8)')}});
      const a0=r.dir>0?40:W-40;g.fillStyle='rgba(255,110,40,.8)';g.fillRect(Math.min(a0,x),WALL-4,Math.abs(x-a0),5)}
    else{const k=r.st;add(g,()=>{glow(g,...e,60+200*k,'255,200,200',1-k);for(let i=0;i<8;i++)zig(g,e,[e[0]+Math.cos(i*.8+1)*180*k,e[1]+Math.sin(i*.8+1)*180*k],3,`rgba(255,120,140,${1-k})`,14,6)})}}
  if(r.k==='spore')for(const o of r.list){if(o.state!=='on'||o.y<0)continue;const R=23+Math.sin(tick*7+o.delay*9)*2;
    add(g,()=>glow(g,o.x,o.y,46,'110,255,80',.55));
    for(let i=1;i<6;i++){g.fillStyle=`rgba(140,255,90,${.5-i*.08})`;g.beginPath();g.arc(o.x+Math.sin(tick*5+i)*5,o.y-i*13,8-i,0,TAU);g.fill()}
    for(let i=0;i<9;i++){const a=i*TAU/9+tick*1.4;line(g,[o.x+Math.cos(a)*R*.8,o.y+Math.sin(a)*R*.8],[o.x+Math.cos(a)*(R+9),o.y+Math.sin(a)*(R+9)],4,'#7a3fd0')}
    g.fillStyle='#2fae4c';g.beginPath();g.arc(o.x,o.y,R,0,TAU);g.fill();g.lineWidth=3;g.strokeStyle='#062b1a';g.stroke();g.fillStyle='#b9ff5a';g.beginPath();g.arc(o.x,o.y,R*.5,0,TAU);g.fill();
    g.fillStyle='#7a2bd0';g.beginPath();g.ellipse(o.x,o.y,4,R*.4,0,0,TAU);g.fill();
    tag(g,o.x,Math.min(o.y+R+36,WALL-34),o.w,'150,255,110')}
  if(r.k==='hyp'){const a=cl(r.t/.8);
    if(r.state==='on'){warp(g,a);const y=330;add(g,()=>glow(g,W/2,y,190,'255,210,70',.3));
      g.save();g.translate(W/2,y);for(let i=0;i<3;i++){g.strokeStyle=`rgba(255,215,80,${.6-i*.15})`;g.lineWidth=2;g.setLineDash([14+i*6,10]);g.lineDashOffset=tick*(i%2?-60:60);g.beginPath();g.ellipse(0,0,185+i*26,52+i*13,Math.sin(tick+i)*.05,0,TAU);g.stroke()}g.setLineDash([]);g.restore();
      tag(g,W/2,y,r.w,'255,215,80',1-r.t/r.T)}
    else{const k=r.st;add(g,()=>{glow(g,W/2,330,120+500*k,r.state==='wake'?'255,240,180':'190,90,255',1-k)})}}
  if(r.k==='judge'){const P=[0,1,2].map(i=>vert(r,i)),k=cl(r.t/r.T),grow=cl(r.t/.7);
    if(r.state!=='break'){g.save();g.beginPath();g.rect(-20,-20,W+40,H+40);P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=`rgba(8,30,8,${.5*grow})`;g.fill('evenodd');g.restore()}
    add(g,()=>{[[0,1],[1,2],[2,0]].forEach(([i,j])=>{const on=r.list[i].alive||r.list[j].alive;if(!on)return;const both=r.list[i].alive&&r.list[j].alive,a=(both?1:.4)*grow,A=P[i],B=[lerp(A[0],P[j][0],grow),lerp(A[1],P[j][1],grow)];
        line(g,A,B,22+k*10,`rgba(140,255,80,${.18*a})`);line(g,A,B,8,`rgba(200,255,100,${.55*a})`);zig(g,A,B,2.5,`rgba(255,255,220,${a})`,7+k*9,16)});
      P.forEach(([x,y],i)=>{const o=r.list[i],c=EYE[i][3];if(o.alive){glow(g,x,y,70+Math.sin(tick*9+i)*8,c,.75);g.strokeStyle=`rgb(${c})`;g.lineWidth=4;g.beginPath();for(let j=0;j<=3;j++){const u=tick*2.5+j*TAU/3;g.lineTo(x+Math.cos(u)*30,y+Math.sin(u)*30)}g.stroke()}
        else if(o.br<.8){glow(g,x,y,60+200*o.br,c,1-o.br/.8);for(let j=0;j<12;j++){const u=j*TAU/12,d=o.br*260;line(g,[x+Math.cos(u)*d,y+Math.sin(u)*d],[x+Math.cos(u)*(d+22),y+Math.sin(u)*(d+22)],4,`rgba(${c},${1-o.br/.8})`)}}});
      if(r.state==='break')glow(g,SH.x,SH.y-40,80+600*r.st,'255,245,190',1-r.st);
      if(r.state==='fail')glow(g,SH.x,SH.y-20,60+420*r.st,'200,255,90',1-r.st)});
    if(r.state==='on'){r.list.forEach((o,i)=>{if(!o.alive)return;const[x,y]=P[i];tag(g,x,i?Math.min(y-2,WALL-34):y+8,o.w,EYE[i][3])});
      g.textAlign='center';g.font='800 20px '+VI;g.fillStyle='#f4ff9a';g.fillText('TAM NHÃN PHÁN QUYẾT · '+Math.ceil(r.T-r.t)+'s',W/2,cl(lerp(392,SH.y-90,k*.5),360,WALL-110))}}
  }
  // tia bắn, nhớt văng
  for(const f of s.fx){const k=f.t/f.life;
    if(f.k==='shot')add(g,()=>{line(g,[f.sx,f.sy],[f.x,f.y],12*(1-k),`rgba(${f.col},${1-k})`);line(g,[f.sx,f.sy],[f.x,f.y],4*(1-k),'rgba(255,255,255,.95)')});
    else{g.fillStyle=`rgba(${f.col},${1-k})`;for(const p of f.p){const x=f.x+Math.cos(p.a)*p.v*f.t,y=f.y+Math.sin(p.a)*p.v*f.t+260*f.t*f.t;g.beginPath();g.arc(x,y,p.s*(1-k*.6),0,TAU);g.fill()}
      add(g,()=>glow(g,f.x,f.y,40+90*k,f.col,.8*(1-k)))}}}
const things=()=>{const r=G.boss&&G.boss.tri&&G.boss.tri.run;return!r||r.state!=='on'?[]:r.w?[r.w]:r.list.filter(o=>o.alive!==false&&o.state!=='dead').map(o=>o.w)};
const clear=b=>{if(b.tri){if(b.tri.run)inp.placeholder='Gõ đáp án để tấn công Boss';b.tri.run=null;b.tri.fx=[];b.tri.vines=[];b.tri.scorch=null;b.tri.stun=0}};
return{draw,eyePos,lookAt,anew,start,update,submit,back,front,things,clear,busy:b=>!!(b.tri&&b.tri.run)}})();
// ảnh đại diện dùng chung (HUD, thẻ kết quả)
(function(){const c=document.createElement('canvas');c.width=288;c.height=240;TRI.draw(c.getContext('2d'),144,126,.4,{});SPRD.b3=c.toDataURL();SPRI.b3=c})();
