// ===== Thẻ và màn chọn Siêu khó =====
const ULTRAUI=(()=>{
const $=id=>document.getElementById(id),TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-cl(k))**3;
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
let mode=0,raf=0,brk=0,ptr=[0,0],hold=0,held=false,last=0,scr=false;
const seen=()=>SV.meta.sets.ultraSeen||(SV.meta.sets.ultraSeen=[]);
const G1='▒▓░#%&$?ΞЖ',noise=(s,k)=>[...s].map((c,i)=>c===' '?' ':rn(i+Math.floor(performance.now()/90)*3)<k?G1[Math.floor(rn(i+performance.now()/50)*G1.length)]:c).join('');
// ---- mắt khổng lồ mở trong vết nứt ----
function eye(g,x,y,r,o,lx,ly,t,a=1){if(o<=.02)return;g.save();g.globalAlpha=a;g.translate(x,y);
  const lid=()=>{g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*.86*o,r,0);g.quadraticCurveTo(0,r*.86*o,-r,0);g.closePath()};
  g.shadowColor='#ff2a3a';g.shadowBlur=r*.35;lid();g.fillStyle='#0a0206';g.fill();g.shadowBlur=0;g.save();lid();g.clip();
  const q=g.createRadialGradient(lx,ly,r*.05,lx,ly,r*.52);q.addColorStop(0,'#fff2c8');q.addColorStop(.18,'#ffb04a');q.addColorStop(.55,'#d0142c');q.addColorStop(1,'#1a0008');g.fillStyle=q;g.beginPath();g.arc(lx,ly,r*.52,0,TAU);g.fill();
  g.strokeStyle='rgba(255,210,150,.4)';g.lineWidth=1.4;for(let i=0;i<46;i++){const an=i*TAU/46+t*.12,b=r*(.2+rn(i)*.08);g.beginPath();g.moveTo(lx+Math.cos(an)*b,ly+Math.sin(an)*b);g.lineTo(lx+Math.cos(an+.05)*r*.49,ly+Math.sin(an+.05)*r*.49);g.stroke()}
  g.fillStyle='#000';g.beginPath();g.ellipse(lx,ly,r*(.075+.02*Math.sin(t*3)),r*.4,0,0,TAU);g.fill();g.restore();lid();g.strokeStyle='#ff3a48';g.lineWidth=Math.max(1.5,r*.02);g.stroke();g.restore()}
function chain(g,x0,y0,x1,y1,t,k,seed){// k: 0 nguyên · 1 đứt hẳn
  const d=Math.hypot(x1-x0,y1-y0),n=Math.floor(d/15),a=Math.atan2(y1-y0,x1-x0);for(let i=0;i<=n;i++){const u=i/n,sg=u<.5?-1:1;let x=lerp(x0,x1,u)+Math.sin(t*1.6+seed)*Math.sin(u*Math.PI)*3,y=lerp(y0,y1,u)+Math.sin(u*Math.PI)*8;if(k>0){x+=sg*k*k*260*(.4+rn(i+seed));y+=k*k*340*(.3+rn(i+seed+9))-k*70}
    g.save();g.globalAlpha=1-cl((k-.6)/.4);g.translate(x,y);g.rotate(a+(i%2?0:.5)+k*7*(rn(i)-.5));g.strokeStyle='#050308';g.lineWidth=7;g.beginPath();g.ellipse(0,0,10,i%2?6:3,0,0,TAU);g.stroke();g.strokeStyle='#6d6478';g.lineWidth=3.6;g.stroke();g.strokeStyle='rgba(255,235,220,.5)';g.lineWidth=1;g.beginPath();g.ellipse(0,-1,9,i%2?5:2,0,Math.PI,TAU);g.stroke();g.restore()}}
const CR=Array.from({length:9},(_,i)=>{let a=i*TAU/9+rn(i)*.5,x=0,y=0;const p=[[0,0]];for(let j=0;j<9;j++){a+=(rn(i*9+j)-.5)*.9;x+=Math.cos(a)*.13;y+=Math.sin(a)*.13;p.push([x,y])}return p});
function cracks(g,x,y,sx,sy,k,t){for(const[w,c]of[[7,`rgba(255,30,50,${.28*k})`],[2,`rgba(255,120,110,${.95*k})`]]){g.strokeStyle=c;g.lineWidth=w;for(const p of CR){g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(x+a*sx,y+b*sy):g.moveTo(x+a*sx,y+b*sy));g.stroke()}}}
function fog(g,w,h,t,col,a){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const x=(rn(i)*w+t*(8+rn(i+2)*16)*(i%2?1:-1))%(w+300),X=x<-150?x+w+300:x,y=h*(.35+rn(i+4)*.75),r=90+rn(i+5)*170,q=g.createRadialGradient(X,y,0,X,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(X-r,y-r,r*2,r*2)}g.restore()}
// ---- thẻ ở màn chọn độ khó ----
function card(m){mode=m;const op=ULTRA.open(m),D=DIFFS.ultra,b=$('gX'),key=dkey(m,'ultra'),st=SV.stars[key]||0,fresh=op&&!seen().includes(key);brk=op?(fresh?.001:1):0;
  b.className='ucard '+(op?'open':'lock');b.style.setProperty('--a',D.color);
  b.innerHTML=`<canvas width="1600" height="380" aria-hidden="true"></canvas><span class="ux"><b class="un">${op?D.n:'▒▒▒▒ ▒▒▒'}</b><span class="ut">${op?D.tag:m?'Đạt 3 sao ở độ Khó để tháo xích':'Đạt 3 sao độ Khó ở mọi Unit của '+LEVELS.name(LEVELS.cur())}</span></span><span class="us">${op?`<span class="mst"><span class="on">${'★'.repeat(st)}</span>${'★'.repeat(3-st)}</span><small>XP x${D.xp} · ${SV.best[key]?'Cao nhất '+SV.best[key]:'Chưa ai sống sót'}</small>`:`${ICON('lock')}<small>${m?(SV.stars[dkey(m,'hard')]||0)+'/3 sao Khó':LEVELS.unitsOf(LEVELS.cur()).filter(ULTRA.hard3).length+'/'+LEVELS.unitsOf(LEVELS.cur()).length+' Unit'}</small>`}</span>`;
  if(fresh){seen().push(key);save();setTimeout(()=>SFX.play('ultra_unlock'),350)}
  b.onclick=()=>{if(!ULTRA.open(mode)){SFX.play('ultra_deny');b.classList.remove('deny');void b.offsetWidth;b.classList.add('deny');MENU.toast(mode?'Cần 3 sao ở độ Khó của Unit này':'Cần 3 sao độ Khó ở mọi Unit của '+LEVELS.name(LEVELS.cur()));return}enter()};
  run()}
function run(){cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(tickUI)}
function tickUI(now){const on=$('pDiff').classList.contains('on')&&!$('menuScr').hidden;scr=$('pUltra').classList.contains('on')&&!$('menuScr').hidden;if(!on&&!scr){raf=0;return}
  raf=requestAnimationFrame(tickUI);const dt=Math.max(0,Math.min(.05,(now-last)/1000)),t=now/1000;last=now;if(brk>0&&brk<1)brk=Math.min(1,brk+dt/1.8);
  if(on){const c=$('gX').querySelector('canvas');if(c)drawCard(c.getContext('2d'),t);const n=$('gX').querySelector('.un');if(n&&!ULTRA.open(mode))n.textContent=noise('???? ???',.8)}
  if(scr)screen(dt,t)}
function drawCard(g,t){const w=1600,h=380,op=brk>0;g.clearRect(0,0,w,h);const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#0a0206');q.addColorStop(.5,op?'#2a040c':'#12040a');q.addColorStop(1,'#050104');g.fillStyle=q;g.fillRect(0,0,w,h);
  fog(g,w,h,t,'190,10,34',op?.16:.09);const br=.55+.45*Math.sin(t*1.4),k=op?eo(brk*1.6):.35;cracks(g,w*.56,h*.5,op?1500:700,op?700:420,(op?.7:.45)*br+.2,t);
  const cy=t%9,o=op?.95*(1-Math.exp(-brk*5))*(Math.sin(t*.9)>.985?.1:1):cy>5&&cy<8.2?Math.sin((cy-5)/3.2*Math.PI)*.7:0;eye(g,w*.56,h*.5,op?230:150,o,Math.sin(t*.8)*44,Math.sin(t*1.3)*12,t);
  const c=op?brk:0;if(c<1){chain(g,-20,30,w+20,h-20,t,c,1);chain(g,-20,h-40,w+20,20,t,c,5);chain(g,w*.2,-20,w*.34,h+20,t,c,9);chain(g,w*.8,-20,w*.7,h+20,t,c,13)}
  if(op&&brk<1){g.fillStyle=`rgba(255,220,200,${Math.max(0,1-brk*4)})`;g.fillRect(0,0,w,h)}
  const v=g.createLinearGradient(0,0,w,0);v.addColorStop(0,'rgba(5,1,4,.92)');v.addColorStop(.38,'rgba(5,1,4,.2)');v.addColorStop(.72,'rgba(5,1,4,.1)');v.addColorStop(1,'rgba(5,1,4,.86)');g.fillStyle=v;g.fillRect(0,0,w,h)}
// ---- màn xác nhận toàn màn hình ----
function enter(){hold=0;held=false;const D=DIFFS.ultra,p=ULTRA.progress(ULTRA.levelOf(mode)),ready=ULTRA.vorathOpen(mode);
  $('uNo').textContent=mode?ULB(mode)+' · '+UNITS[mode-1].n:'Tổng ôn · '+LEVELS.name(LEVELS.cur());
  $('uL').innerHTML=D.lines.slice(0,3).map(x=>`<li>${x}</li>`).join('')+'<li>Thua ở đâu cũng phải làm lại từ đầu</li>'+`<li class="uz">${ready?'▒▒▒▒ ▒▒ ▒▒▒ ▒▒▒▒':'Cánh cổng cuối: '+p.n+'/'+p.all+' Unit của '+LEVELS.name(ULTRA.levelOf(mode))}</li>`;
  $('uB').textContent='Giữ 2 giây, hoặc giữ phím Enter';MENU.open('pUltra');SFX.play('ultra_open');if(!raf)run()}
function screen(dt,t){const c=$('uC'),w=Math.round(innerWidth*.75),h=Math.round(innerHeight*.75);if(c.width!==w||c.height!==h){c.width=w;c.height=h}const g=c.getContext('2d');
  if(held){hold=Math.min(1,hold+dt/2);if(hold>=1){held=false;hold=0;go();return}}else hold=Math.max(0,hold-dt*1.6);
  $('uGo').style.setProperty('--h',hold);const beat=Math.exp(-((t*(1.1+hold*1.6))%1)*6),R=Math.min(w,h);
  g.fillStyle='#030104';g.fillRect(0,0,w,h);g.save();if(hold>0)g.translate((Math.random()-.5)*14*hold,(Math.random()-.5)*14*hold);
  const q=g.createRadialGradient(w/2,h*.4,20,w/2,h*.4,Math.max(w,h)*.7);q.addColorStop(0,`rgba(140,6,26,${.42+.2*beat+.3*hold})`);q.addColorStop(1,'rgba(3,1,4,0)');g.fillStyle=q;g.fillRect(-20,-20,w+40,h+40);fog(g,w,h,t,'170,10,34',.1);
  // vòng xoáy ký tự bị hút vào mắt
  g.font='700 '+Math.round(R*.026)+'px "Courier New",monospace';g.textAlign='center';for(let i=0;i<110;i++){const u=1-((t*(.05+rn(i)*.06+hold*.25)+rn(i+3))%1),a=rn(i+1)*TAU+(1-u)*6,d=u*Math.max(w,h)*.62;g.fillStyle=`rgba(255,${150+rn(i)*90},${130+rn(i)*70},${(1-u)*.65})`;g.fillText(String.fromCharCode(65+i%26),w/2+Math.cos(a)*d,h*.36+Math.sin(a)*d*.62)}
  cracks(g,w/2,h*.36,w*.9,h*.9,.25+.4*beat+.35*hold,t);const lx=cl((ptr[0]*.75-w/2)/w*2,-1,1)*R*.07,ly=cl((ptr[1]*.75-h*.36)/h*2,-1,1)*R*.04;
  eye(g,w/2,h*.36,R*(.34+.1*hold+.012*beat),(Math.sin(t*.7)>.985?.08:.86)+.14*hold,lx,ly,t);
  // hai bàn tay bóng tối bò vào từ mép
  for(const s of[-1,1]){const x=w/2+s*(w*.56-w*.13*(.3+.1*Math.sin(t*.8+s)+hold*.9));g.save();g.translate(x,h*.62);g.scale(s,1);g.strokeStyle='#000';g.lineCap='round';g.lineJoin='round';for(let f=0;f<5;f++){const L=R*(.3+.05*Math.sin(f*2)),a=Math.PI+(-.55+f*.27)+Math.sin(t*1.4+f)*.05;g.lineWidth=R*.034;g.beginPath();g.moveTo(R*.16,(f-2)*R*.035);g.lineTo(Math.cos(a)*L*.55,(f-2)*R*.05+Math.sin(a)*L*.3);g.lineTo(Math.cos(a)*L,(f-2)*R*.075+Math.sin(a)*L*.2+R*.05);g.stroke();g.strokeStyle='rgba(255,60,70,.35)';g.lineWidth=1.5;g.stroke();g.strokeStyle='#000'}g.restore()}
  g.restore();const v=g.createRadialGradient(w/2,h/2,R*.4,w/2,h/2,Math.max(w,h)*.72);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.92)');g.fillStyle=v;g.fillRect(0,0,w,h);if(hold>.85){g.fillStyle=`rgba(255,235,220,${(hold-.85)/.15})`;g.fillRect(0,0,w,h)}
  const s=Math.floor(t*1.1);if(s!==screen.s){screen.s=s;SFX.play('heartbeat')}}
function go(){SFX.play('ultra_go');MENU.startGame(mode,'ultra')}
addEventListener('pointermove',e=>{ptr=[e.clientX,e.clientY]});
const b=$('uGo'),dn=e=>{if(e.type==='pointerdown')e.preventDefault();held=true;b.classList.add('h')},up=()=>{held=false;b.classList.remove('h')};
b.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(k=>b.addEventListener(k,up));b.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if($('pUltra').classList.contains('on')&&!$('menuScr').hidden&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!e.repeat)held=true}});addEventListener('keyup',e=>{if(e.key==='Enter'||e.key===' ')held=false});
$('uBack').onclick=()=>MENU.pickDiff(mode);
return{card,enter,eye,get locked(){return!ULTRA.open(mode)}}})();
