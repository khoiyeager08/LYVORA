// ===== NULL OVERLORD: virus 4 góc + Tường Lửa + Khôi Phục, thân khối lập phương lỗi =====
const NULLB={easy:{vir:13,inst:4,fw:26,rs:13},normal:{vir:10,inst:3.2,fw:24,rs:12},hard:{vir:9,inst:2.8,fw:20,rs:10},ultra:{vir:8.5,inst:2.6,fw:18,rs:9}};
const NSK=(()=>{
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-cl(k))**3;
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const bal=()=>NULLB[G.diff]||NULLB.normal;
const add=(g,f)=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
const glow=(g,x,y,r,col,a)=>{if(a<=0||r<=0)return;const c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,`rgba(${col},${cl(a)})`);c.addColorStop(1,`rgba(${col},0)`);g.fillStyle=c;g.fillRect(x-r,y-r,r*2,r*2)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const CORNER=[[66,132],[834,132],[66,426],[834,426]];

// ---------- thân: mặt khối dựng sẵn, tâm (100,110) ----------
let FACE;
function face(){if(FACE)return FACE;const[c,g]=mk(200,220),x=22,y=34,w=140,h=164;
  const f=(p,s)=>{g.fillStyle=s;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill();g.strokeStyle='#8a4fe8';g.lineWidth=2;g.stroke()};
  const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#1b0d3c');q.addColorStop(.5,'#0b0520');q.addColorStop(1,'#04010c');
  f([[x,y],[x+22,y-22],[x+w+22,y-22],[x+w,y]],'#3a1c78');f([[x+w,y],[x+w+22,y-22],[x+w+22,y+h-22],[x+w,y+h]],'#12072c');f([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],q);
  // khung viền, mạch điện, vít góc
  g.strokeStyle='rgba(176,124,255,.55)';g.lineWidth=2;g.strokeRect(x+7,y+7,w-14,h-14);
  g.strokeStyle='#7b3fe4';g.lineWidth=2;for(let i=0;i<11;i++){let a=x+14+rn(i)*110,b=y+96+rn(i+9)*52;g.beginPath();g.moveTo(a,b);for(let j=0;j<4;j++){if(j%2)a=cl(a+(rn(i*5+j)-.5)*60,x+12,x+w-12);else b=cl(b+(rn(i*7+j)-.5)*50,y+92,y+h-12);g.lineTo(a,b)}g.stroke();g.fillStyle=i%3?'#e0b8ff':'#7ffff0';g.fillRect(a-2,b-2,5,5)}
  for(const[a,b]of[[x+13,y+13],[x+w-17,y+13],[x+13,y+h-17],[x+w-17,y+h-17]]){g.fillStyle='#c49bff';g.fillRect(a,b,5,5)}
  // hốc mắt
  g.fillStyle='#000';g.fillRect(x+14,y+32,w-28,42);g.strokeStyle='#c49bff';g.strokeRect(x+14,y+32,w-28,42);
  g.fillStyle='#d9a8ff';g.font='700 11px "Courier New",monospace';g.fillText('NULL://0x00',x+18,y+26);
  return FACE=c}
const O=[-100,-116];   // góc trên trái của mặt khối so với tâm
function scan(g,X,Y,tick,w,col,off=0){const u=Math.sin(tick*2.1+off),ex=X-9+u*(w/2-20),ey=Y-29;add(g,()=>{glow(g,ex,ey,46,col,.85);g.fillStyle=`rgba(${col},.35)`;g.fillRect(X-9-w/2,ey-2,w,4)});
  g.fillStyle=`rgb(${col})`;g.fillRect(ex-13,ey-13,26,26);g.fillStyle='#fff';g.fillRect(ex-8,ey-8,16,16);g.fillStyle='#12001e';g.fillRect(ex-3,ey-8,6,16);
  for(let i=1;i<5;i++){g.fillStyle=`rgba(${col},${.4-i*.08})`;g.fillRect(ex-13-Math.cos(tick*2.1+off)*i*9,ey-13,26,26)}}
const proj=(p,ax,ay,X,Y,s)=>{let[x,y,z]=p;let c=Math.cos(ay),n=Math.sin(ay);[x,z]=[x*c+z*n,z*c-x*n];c=Math.cos(ax);n=Math.sin(ax);[y,z]=[y*c-z*n,z*c+y*n];const k=s*(1+z*.16);return[X+x*k,Y+y*k,z]};
const CUBE=[];for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])CUBE.push([x,y,z]);
const EDGE=[];CUBE.forEach((a,i)=>CUBE.forEach((b,j)=>{if(j>i&&a.filter((v,k)=>v!==b[k]).length===1)EDGE.push([i,j])}));
function wire(g,X,Y,s,ax,ay,col,w,a,lite){const P=CUBE.map(p=>proj(p,ax,ay,X,Y,s));for(const[i,j]of EDGE){const z=(P[i][2]+P[j][2])/2,al=a*(.55+z*.3);if(!lite){g.strokeStyle=`rgba(${col},${al*.3})`;g.lineWidth=w*4;g.beginPath();g.moveTo(P[i][0],P[i][1]);g.lineTo(P[j][0],P[j][1]);g.stroke()}g.strokeStyle=`rgba(${col},${al})`;g.lineWidth=w;g.stroke()}
  for(const p of P){g.fillStyle=`rgba(255,255,255,${a*(.7+p[2]*.25)})`;g.fillRect(p[0]-3,p[1]-3,6,6)}return P}
function body(g,X,Y,tick,q,t,seed){const im=face();
  if(q===1){// khối đen vuông vức, một mắt quét
    g.drawImage(im,X+O[0],Y+O[1]);scan(g,X,Y,tick+seed,108,'255,70,220');
    for(let i=0;i<4;i++){const a=t*.9+i*TAU/4,x=X+Math.cos(a)*128,y=Y+Math.sin(a)*34+44,s=11+Math.sin(a)*4;g.fillStyle='#0b0520';g.fillRect(x-s,y-s,s*2,s*2);g.strokeStyle='#b07cff';g.lineWidth=2;g.strokeRect(x-s,y-s,s*2,s*2);g.fillStyle='#ff5ad8';g.fillRect(x-3,y-3,6,6)}}
  else if(q===2){// tách thành mảnh lệch, bóng đỏ/xanh
    const n=5,m=4,w=200/m,h=220/n,br=.5+.5*Math.sin(t*1.7),jolt=Math.sin(tick*2.3+seed)>.8?1:0;
    for(const[col,s]of[['255,40,90',-1],['40,220,255',1]]){g.save();g.globalAlpha=.5;for(let j=0;j<n;j++){const d=s*(9+7*br)+Math.sin(tick*3+j*2)*5;g.fillStyle=`rgba(${col},.55)`;g.fillRect(X-78+d+(rn(j)-.5)*18,Y-82+j*h*.76+s*3,140,h*.62)}g.restore()}
    for(let j=0;j<n;j++)for(let i=0;i<m;i++){const id=j*m+i,ex=(i-(m-1)/2)*(5+9*br)+(jolt?(rn(id+Math.floor(tick*12))-.5)*34:0)+Math.sin(t*1.3+id)*3,ey=(j-(n-1)/2)*(4+6*br)+Math.cos(t*1.6+id*1.7)*3;g.drawImage(im,i*w,j*h,w,h,X+O[0]+i*w+ex,Y+O[1]+j*h+ey,w,h)}
    add(g,()=>{g.strokeStyle='rgba(190,130,255,.75)';g.lineWidth=1.5;for(let i=0;i<7;i++){const a=rn(i+Math.floor(tick*9))*TAU;g.beginPath();g.moveTo(X-9,Y-10);g.lineTo(X-9+Math.cos(a)*92,Y-10+Math.sin(a)*96);g.stroke()}glow(g,X-9,Y,70,'190,110,255',.4+.2*br)});
    scan(g,X-28,Y-6,tick+seed,46,'255,60,110',0);scan(g,X+30,Y+6,tick+seed,46,'60,230,255',2)}
  else if(seed){// bản sao ở phase 3: một khung dây gọn, không hào quang chồng nhau
    wire(g,X,Y,70,t*.5,t*.8+seed,'200,130,255',2.2,.9,1);if(tick%.9<.58){g.fillStyle='#fff';g.fillRect(X-11,Y-27,22,54)}g.fillStyle='#ff5ad8';g.fillRect(X-11,Y+20,22,8)}
  else{// khung dây khổng lồ, lõi là con trỏ nhấp nháy
    add(g,()=>{glow(g,X,Y,150,'150,60,255',.42);wire(g,X,Y,74,t*.5,t*.8+seed,'200,130,255',2.6,1);wire(g,X,Y,44,-t*.9,-t*1.2,'255,70,210',2,.95);wire(g,X,Y,100,.5,-t*.35,'70,235,255',1.4,.55);
      g.font='700 92px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(220,180,255,.85)';g.fillText('<',X-96-Math.sin(t*2)*7,Y);g.fillText('>',X+96+Math.sin(t*2)*7,Y);g.textBaseline='alphabetic'});
    const on=tick%.9<.58;add(g,()=>glow(g,X,Y,on?90:44,'255,255,255',on?.8:.25));if(on){g.fillStyle='#fff';g.fillRect(X-14,Y-34,28,68);g.fillStyle='#ff5ad8';g.fillRect(X-14,Y+24,28,10)}else{g.strokeStyle='#ff5ad8';g.lineWidth=2;g.strokeRect(X-14,Y-34,28,68)}}}

// ---------- virus ở 4 góc ----------
const live=nl=>(nl.vir||[]).filter(v=>!v.dead);
const infected=nl=>live(nl).filter(v=>v.t>=v.inst);
function addVirus(b){const nl=b.nl;nl.vir=nl.vir||[];const free=[0,1,2,3].filter(i=>!nl.vir.some(v=>v.c===i));if(!free.length)return;const c=free[Math.floor(Math.random()*free.length)],[x,y]=CORNER[c];
  nl.vir.push({vir:1,c,x,y,sc:.3,form:1,a:1,t:0,inst:bal().inst,dead:0,word:null,vi:'',seed:Math.random()*9,flash:0,age:0});SFX.play('nl_virus')}
function hurt(b){if(ABL.guard())return false;G.hearts--;G.combo=0;G.flash=1;boom(SH.x,SH.y,true);float('-1 máu',SH.x,SH.y-50,'#ff6b6b');hud();if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return true}return false}
// trả về true nếu trận kết thúc
function tick_(b,dt){const nl=b.nl;nl.vir=nl.vir||[];
  for(const v of nl.vir){v.t+=dt;if(v.dead)v.dead+=dt}nl.vir=nl.vir.filter(v=>v.dead<.7);
  if(nl.fx){nl.fx.t+=dt;if(nl.fx.t>1.1)nl.fx=null}
  // virus tạm ngừng cài thêm khi đang có Overload / Tường Lửa / Khôi Phục
  if(!nl.ov&&!nl.fw&&!nl.rs&&nl.vir.length<4){nl.vcd=(nl.vcd==null?5:nl.vcd)-dt;if(nl.vcd<=0){nl.vcd=bal().vir*[1,.85,.75][b.phase-1];addVirus(b)}}
  if(infected(nl).length>=4){nl.fx={k:'crash',t:0};nl.vir.forEach(v=>{miss_(v);v.dead=.001});nl.vcd=bal().vir;shake=18;G.white=.5;SFX.play('nl_crash');if(hurt(b))return true}
  if(nl.fw){nl.fw.t+=dt;nl.fw.hit=Math.max(0,nl.fw.hit-dt*3);if(nl.fw.t>=nl.fw.T){nl.fw=null;NO.shoot(b,SH)}}
  if(nl.rs){nl.rs.t+=dt;if(nl.rs.t>=nl.rs.T){const cap=[100,60,30][b.phase-1],up=Math.max(0,Math.min(cap,b.hp+12)-b.hp);b.hp+=up;nl.rs=null;nl.fx={k:'heal',t:0};if(up>=1)float('+'+Math.round(up)+' HP boss',b.x,b.y+90,'#7dffb0');SFX.play('nl_heal')}}
  return false}
const miss_=v=>{const w=G.pool.find(o=>o.en.toLowerCase()===v.word);if(w)miss(w)};
function start(b,k){const nl=b.nl;if(k==='fw')nl.fw={t:0,T:bal().fw,n:3,hit:0};else nl.rs={t:0,T:bal().rs,n:2};nl.cast=.6;SFX.play(k==='fw'?'nl_wall':'nl_restore')}
// gõ đúng từ của boss thật: trả về hệ số sát thương (0 = bị chặn)
function onReal(b){const nl=b.nl;if(nl.fw){nl.fw.n--;nl.fw.hit=1;shake=Math.max(shake,6);if(nl.fw.n>0){SFX.play('nl_crackle');return 0}nl.fw=null;nl.fx={k:'break',t:0};shake=16;G.white=.6;SFX.play('nl_break');float('Xuyên Tường Lửa!',b.x,b.y+90,'#ffe27a');return 1.6}
  if(nl.rs&&--nl.rs.n<=0){nl.rs=null;nl.fx={k:'cut',t:0};float('Ngắt Khôi Phục!',b.x,b.y+90,'#7ffff0');SFX.play('nl_break')}return 1}
function onWrong(b){const f=b.nl.fw;if(f&&f.n<3){f.n=3;float('Tường Lửa nạp lại!',b.x,b.y+90,'#ff8ae6')}}

// ---------- vẽ ----------
const BUG=['..#...#..','...#.#...','.#######.','##o###o##','#########','#.#####.#','#.#...#.#','...#.#...'];
function virus(g,v){const k=eo(v.t/v.inst),d=v.dead?cl(v.dead/.6):0,full=v.t>=v.inst,cx=v.x<450?0:W,cy=v.y<300?0:WALL,R_=(60+150*k)*(1-d);
  // vùng nhiễm lan từ góc
  g.save();g.globalAlpha=1-d;for(let i=0;i<84;i++){const a=rn(i+v.c*50)*Math.PI/2,r=rn(i+v.c*50+7)*R_*1.15,x=cx+(cx?-1:1)*Math.cos(a)*r,y=cy+(cy?-1:1)*Math.sin(a)*r,s=14;if(rn(i+Math.floor(tick*5))<.12)continue;g.fillStyle=`rgba(${['255,43,214','120,20,190','30,4,60'][i%3]},${.62*(1-r/(R_*1.3+1))})`;g.fillRect(Math.floor(x/s)*s,Math.floor(y/s)*s,s-1,s-1)}
  add(g,()=>{g.strokeStyle=`rgba(255,90,220,${.5*k})`;g.lineWidth=2;for(let i=0;i<5;i++){let x=v.x,y=v.y,a=i*TAU/5+v.seed;g.beginPath();g.moveTo(x,y);for(let j=0;j<5;j++){if(j%2)x+=Math.sign(Math.cos(a))*18*k;else y+=Math.sign(Math.sin(a))*16*k;g.lineTo(x,y)}g.stroke()}glow(g,v.x,v.y,62+6*Math.sin(tick*7),full?'255,40,110':'190,70,255',.75)});
  const s=6,bob=Math.sin(tick*5+v.seed)*3,ox=v.x-BUG[0].length*s/2,oy=v.y-BUG.length*s/2+bob;
  BUG.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;let x=ox+i*s,y=oy+j*s;if(d){x+=(i-4)*d*46;y+=(j-4)*d*40}else if(!full&&(j+1)/BUG.length>k)return;
    const gl=Math.random()<.04?6:0;g.fillStyle='#05020c';g.fillRect(x-1.5+gl,y-1.5,s+3,s+3)}));
  BUG.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;let x=ox+i*s,y=oy+j*s;if(d){x+=(i-4)*d*46;y+=(j-4)*d*40}else if(!full&&(j+1)/BUG.length>k)return;g.fillStyle=c==='o'?(Math.sin(tick*8)>-.6?'#fff':'#ff2b6a'):full?'#ff3b9a':'#c86bff';g.fillRect(x,y,s,s)}));
  if(d)add(g,()=>{g.strokeStyle=`rgba(127,255,240,${1-d})`;g.lineWidth=5*(1-d);g.beginPath();g.arc(v.x,v.y,20+110*eo(d),0,TAU);g.stroke();glow(g,v.x,v.y,90,'127,255,240',1-d)});
  else if(!full){g.fillStyle='rgba(8,2,20,.9)';g.fillRect(v.x-34,v.y-40,68,7);g.fillStyle='#e040fb';g.fillRect(v.x-33,v.y-39,66*k,5)}
  g.restore()}
const hexP=(g,x,y,r,rot=0)=>{g.beginPath();for(let i=0;i<=6;i++){const a=i*TAU/6+rot;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}};
function firewall(g,b,f){const k=eo(f.t/.5),x=b.x,y=b.y+4;g.save();add(g,()=>{glow(g,x,y,235,'255,110,40',.24*k+.4*f.hit);
  for(let n=0;n<f.n;n++){const R=(150+n*24)*k,rot=tick*(n%2?-.35:.35);g.strokeStyle='rgba(255,90,30,.25)';g.lineWidth=13;hexP(g,x,y,R,rot);g.stroke();g.strokeStyle=`rgba(${['255,240,190','255,170,70','255,90,60'][n]},.95)`;g.lineWidth=3;hexP(g,x,y,R,rot);g.stroke();
    for(let i=0;i<6;i++){const a=i*TAU/6+rot,px=x+Math.cos(a)*R,py=y+Math.sin(a)*R;glow(g,px,py,20,'255,190,90',.9);g.fillStyle='#fff';g.fillRect(px-3,py-3,6,6)}}
  // lửa mã nhị phân bốc lên trên vành ngoài
  g.font='700 14px "Courier New",monospace';g.textAlign='center';const R=(150+(f.n-1)*24)*k;for(let i=0;i<46;i++){const a=i*TAU/46+tick*.3,u=(tick*(.8+rn(i))+rn(i+3))%1;g.fillStyle=`rgba(255,${Math.floor(210-u*150)},${Math.floor(110-u*90)},${1-u})`;g.fillText((i+Math.floor(tick*7))%2?'1':'0',x+Math.cos(a)*(R+u*10),y+Math.sin(a)*R-u*46)}
  if(f.hit>0){g.strokeStyle=`rgba(255,255,255,${f.hit})`;g.lineWidth=6;hexP(g,x,y,(150+f.n*24)+40*(1-f.hit),0);g.stroke()}});
  g.restore()}
function restore(g,b,r){const u=r.t/r.T,x=b.x,y=b.y;add(g,()=>{glow(g,x,y,170,'60,255,140',.25+.2*Math.sin(tick*8));
    g.font='700 15px "Courier New",monospace';g.textAlign='center';for(let i=0;i<70;i++){const a=rn(i)*TAU,d=(1-((tick*.6+rn(i+1))%1)),R=d*d*430+34;g.fillStyle=`rgba(${i%4?'90,255,160':'220,255,230'},${1-d*.75})`;g.fillText('01+{}'[(i+Math.floor(tick*6))%5],x+Math.cos(a+d)*R,y+Math.sin(a+d)*R*.8)}
    g.lineWidth=10;g.strokeStyle='rgba(60,255,140,.18)';g.beginPath();g.arc(x,y,142,0,TAU);g.stroke();g.strokeStyle='#5affa0';g.beginPath();g.arc(x,y,142,-Math.PI/2,-Math.PI/2+TAU*u);g.stroke();const a=-Math.PI/2+TAU*u;glow(g,x+Math.cos(a)*142,y+Math.sin(a)*142,30,'210,255,225',1)})}
function note(g,b,t,col){g.save();g.font='700 14px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width+20,x=cl(b.x,w/2+130,W-130-w/2);g.fillStyle='rgba(8,2,20,.9)';g.fillRect(x-w/2,62,w,22);g.strokeStyle=col;g.lineWidth=1.5;g.strokeRect(x-w/2,62,w,22);g.fillStyle=col;g.fillText(t,x,74);g.restore()}
function fx(g,b,f){const k=cl(f.t/1.1),x=b.x,y=b.y;add(g,()=>{
  if(f.k==='break'||f.k==='cut'){const c=f.k==='break'?'255,150,60':'127,255,240';glow(g,x,y,120+260*k,c,1-k);for(let i=0;i<30;i++){const a=i*TAU/30+rn(i),d=140+eo(k)*(120+rn(i)*260),r=(20+rn(i+1)*26)*(1-k);g.save();g.translate(x+Math.cos(a)*d,y+Math.sin(a)*d+k*k*120);g.rotate(k*6+i);g.strokeStyle=`rgba(${c},${1-k})`;g.fillStyle=`rgba(${c},${.35*(1-k)})`;g.lineWidth=2;hexP(g,0,0,r);g.fill();g.stroke();g.restore()}}
  if(f.k==='heal'){for(let i=0;i<4;i++){const q=cl(k*1.6-i*.15);if(q>0&&q<1){g.strokeStyle=`rgba(90,255,160,${1-q})`;g.lineWidth=9*(1-q);g.beginPath();g.arc(x,y,190*(1-q)+20,0,TAU);g.stroke()}}glow(g,x,y,190,'90,255,160',1-k)}});
  if(f.k==='crash'){const a=1-k;g.fillStyle=`rgba(20,40,190,${.72*a})`;g.fillRect(0,0,W,H);g.fillStyle=`rgba(255,255,255,${a})`;g.textAlign='left';g.font='700 64px "Courier New",monospace';g.fillText(':(',90,200);g.font='700 20px "Courier New",monospace';g.fillText('SYSTEM INFECTED 4/4',90,250);g.fillText('0x000000E7 · NULL_OVERLORD.SYS',90,284);for(let i=0;i<14;i++){g.fillStyle=`rgba(${i%2?'255,43,214':'43,240,255'},${.5*a})`;g.fillRect(0,rn(i+Math.floor(tick*20))*H,W,3+rn(i)*9)}}}
function back(g,b){const nl=b.nl;for(const v of nl.vir||[])virus(g,v)}
function front(g,b){const nl=b.nl;if(nl.rs)restore(g,b,nl.rs);if(nl.fw)firewall(g,b,nl.fw)}
function hud_(g,b){const nl=b.nl;if(nl.fw)note(g,b,'TƯỜNG LỬA '+'▮'.repeat(nl.fw.n)+'▯'.repeat(3-nl.fw.n)+' · đúng '+nl.fw.n+' từ liên tiếp','#ffb45a');else if(nl.rs)note(g,b,'KHÔI PHỤC '+Math.floor(nl.rs.t/nl.rs.T*100)+'% · đúng '+nl.rs.n+' từ để ngắt','#7dffb0');
  const n=infected(nl).length,w=live(nl).length;g.save();for(let i=0;i<4;i++){g.fillStyle=i<n?(n===3&&Math.floor(tick*6)%2?'#ff8ab0':'#ff2b7a'):i<w?'#7b3fe4':'rgba(255,255,255,.14)';g.fillRect(636+i*17,556,13,13)}g.restore();
  if(nl.fx)fx(g,b,nl.fx)}
function clear(b){const nl=b.nl;if(nl){nl.fw=nl.rs=nl.fx=null;nl.vir=[]}}
return{body,face,tick:tick_,start,onReal,onWrong,back,front,hud:hud_,clear,addVirus,live}})();
