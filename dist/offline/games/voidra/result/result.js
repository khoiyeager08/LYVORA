const RANKS=[["Đồng",0,"#d9854a","Những vì sao đầu tiên. Mọi huyền thoại đều bắt đầu từ đây."],["Bạc",800,"#c4d0e6","Phản xạ đã sắc hơn, tàu lượn mượt giữa mưa thiên thạch."],["Vàng",3000,"#ffc24b","Ánh vàng nơi chiến trường. Bạn đã làm chủ nhịp trận."],["Bạch Kim",7000,"#5fe3d3","Lạnh lùng và chính xác, từng phát bắn đều có tính toán."],["Kim Cương",30000,"#5ab8ff","Sáng nhất đội hình. Đối thủ phải nheo mắt khi bạn bay qua."],["Tinh Anh",54000,"#8b85ff","Những phi công được cả tinh hệ để mắt tới."],["Huyền Thoại",89000,"#d46bff","Tên bạn bắt đầu được kể lại trong các phòng chờ."],["Siêu Huyền Thoại",139000,"#ff5fa8","Vượt khỏi giới hạn huyền thoại, ánh sáng cũng phải nhường đường."],["Cao Thủ",211000,"#2fe3a0","Bình tĩnh giữa bão thiên thạch, mỗi cú né là một nét vẽ."],["Đại Cao Thủ",316000,"#ffa43d","Ngọn lửa của kẻ luyện thành tuyệt kỹ, không ai theo kịp nhịp bay."],["Chiến Tướng",467000,"#ff3b4e","Dẫn đầu mặt trận. Bầu trời nhuộm đỏ theo từng đường bay."],["Chiến Thần",685000,"#ffe27a","Vàng và máu. Thiên thạch tự tránh đường, boss run sợ."],["Thách Đấu",1000000,"#c58bff","Đỉnh cao tuyệt đối. Chỉ 100 phi công được khắc tên lên bầu trời."]];
const emb=(i,u)=>EMB(i,u);

const $=id=>document.getElementById(id),fmt=n=>Math.round(n).toLocaleString('vi-VN');
const rankOf=xp=>{let r=0;RANKS.forEach((x,i)=>{if(xp>=x[1])r=i});return r};

/* ===== số liệu mẫu (cùng cấu trúc với finish() trong game) ===== */

/* ===== dựng màn hình ===== */
const star=(on,d,mid)=>`<svg viewBox="0 0 64 64" class="${mid?'m':''}"><g class="${on?'s':'e'}" style="--d:${d}s">${on?`<defs><linearGradient id="sg${d*10|0}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6c4"/><stop offset=".5" stop-color="#ffc24b"/><stop offset="1" stop-color="#d98a0c"/></linearGradient></defs>`:''}<path d="M32 4l8.4 17.2 19 2.7-13.8 13.3 3.4 18.9L32 47.2 14.9 56.1l3.4-18.9L4.5 23.9l19-2.7z" fill="${on?`url(#sg${d*10|0})`:'rgba(255,255,255,.07)'}" stroke="${on?'#5a2d04':'#3a3f66'}" stroke-width="3" stroke-linejoin="round"${on?' style="filter:drop-shadow(0 0 5px rgba(255,194,75,.9))"':''}/>${on?'<path d="M32 9l5 11-3 3-4-3z" fill="#fff" opacity=".7"/>':''}</g></svg>`;
const heart=on=>`<svg viewBox="0 0 24 24"><path d="M12 21C5 15.5 2.5 12 2.5 8.3A5 5 0 0 1 12 6a5 5 0 0 1 9.5 2.3C21.5 12 19 15.5 12 21z" fill="${on?'#ff3b55':'rgba(255,59,85,.12)'}" stroke="${on?'#7a0f22':'rgba(255,59,85,.4)'}" stroke-width="1.6"${on?' style="filter:drop-shadow(0 0 4px #ff2d4a)"':''}/></svg>`;

let timers=[];
function render(s){
  timers.forEach(clearTimeout);timers=[];
  const win=s.win;
  $('stg').className='stage '+(win?'win':'lose');
  // XP
  const parts=s.parts;
  const gain=parts.reduce((a,p)=>a+p[1],0),xp1=s.xp0+gain,r0=rankOf(s.xp0),r1=rankOf(xp1),up=r1>r0;
  const R0=RANKS[r0],N0=RANKS[r0+1],R1=RANKS[r1],N1=RANKS[r1+1];
  const pct=(x,r,n)=>n?Math.max(0,Math.min(100,(x-r[1])/(n[1]-r[1])*100)):100;
  const p0=pct(s.xp0,R0,N0),p1=up?100:pct(xp1,R0,N0);
  const showR=up?r0:r1,SR=RANKS[showR];
  const need=N1?fmt(N1[1]-xp1)+' XP nữa để lên '+N1[0]:'Bậc cao nhất';
  const hearts=Array.from({length:5},(_,k)=>heart(k<s.hearts)).join('');
  const starsH=[0,1,2].map(k=>star(k<s.stars,(1.2+k*.45).toFixed(2),k===1)).join('');
  const sub=s.sub;
  const review=s.review.length?`<small>Từ cần ôn lại</small><div class="w">${s.review.map(w=>`<span><b>${w[0]}</b>${w[1]}</span>`).join('')}</div>`:`<small>Từ cần ôn lại</small><div class="ok">✓ Không sai từ nào, quá xuất sắc!</div>`;
  $('res').style.setProperty('--rc',SR[2]);
  $('res').innerHTML=`
  <div class="top"><div class="lab in" style="--d:.05s">Kết quả trận đấu</div><h1 class="ttl mpx">${win?'VICTORY':'DEFEAT'}</h1><div class="sub in" style="--d:.5s">${sub}</div></div>
  <div class="body">
   <div class="left">
    <div class="art in" style="--d:.4s"><span class="tag">${s.art.tag}</span><img src="${s.art.img}" alt=""${s.art.dim?' style="filter:grayscale(.8) brightness(.75)"':s.art.own?' style="filter:none;animation:none;transform:none;opacity:1"':''}>${s.art.hp!=null?`<div class="bhp"><i style="width:${s.art.hp}%"></i></div>`:''}<div class="bn">${s.art.bn}</div></div>
    <div class="stars">${starsH}</div>
    <div class="hearts in" style="--d:2.4s"><span>Máu còn lại</span>${hearts}</div>
   </div>
   <div class="right">
    <div class="stats">
     <div class="card c1 in" style="--d:.7s"><small>ĐIỂM</small><b data-n="${s.score}">0</b>${s.rec?'<em class="rec">KỶ LỤC!</em>':''}</div>
     <div class="card c2 in" style="--d:.85s"><small>COMBO CAO NHẤT</small><b data-n="${s.combo}" data-p="x">0</b></div>
     <div class="card c3 in" style="--d:1s"><small>${s.killsL.toUpperCase()}</small><b>${s.kills}</b></div>
     <div class="card c4 in" style="--d:1.15s"><small>LẦN SAI</small><b data-n="${s.wrong}">0</b></div>
    </div>
    <div class="xp in" style="--d:1.5s">
     <div class="em" id="xem">${emb(showR,'rx')}</div>
     <div class="mid">
      <div class="r1"><div class="nl"><b id="xnm">${SR[0]}</b>${up?`<div class="up" style="--d:3.3s">↑ THĂNG HẠNG!</div>`:''}</div><span id="xtx">${fmt(s.xp0)} XP</span></div>
      <div class="bar"><div class="o" style="width:${p0}%"></div><div class="n" id="xbar" style="width:${p0}%"></div></div>
      <div class="chips">${parts.map((p,k)=>`<span class="chip" style="--d:${1.9+k*.2}s">+${fmt(p[1])} ${p[0]}</span>`).join('')}<span class="chip t" style="--d:${1.9+parts.length*.2}s">TỔNG +${fmt(gain)} XP</span>${(s.loot||[]).map((t,k)=>`<span class="chip t" style="--d:${2.1+(parts.length+k)*.2}s">${t}</span>`).join('')}</div>
     </div>
    </div>
   </div>
   <div class="bot in" style="--d:2.2s">
    <div class="rev">${review}</div>
    <div class="btns">
     <button class="pl" id="again">▶ CHƠI LẠI</button>
     <div class="row2">${s.next?'<button class="ghost" id="nxt">Unit tiếp theo ›</button>':''}<button class="ghost" id="mnu">Về menu</button></div>
    </div>
   </div>
  </div>`;
  // count-up
  document.querySelectorAll('#res [data-n]').forEach(el=>{
    const n=+el.dataset.n,suf=el.dataset.p==='x'?'':'',pre=el.dataset.p==='x'?'x':'';
    const t0=performance.now()+(el.closest('.c1')?900:1050),dur=1100;
    (function f(t){const k=Math.max(0,Math.min(1,(t-t0)/dur));el.textContent=pre+fmt(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(performance.now());
  });
  // thanh XP chạy
  timers.push(setTimeout(()=>{$('xbar').style.width=p1+'%';
    const t0=performance.now(),a=s.xp0,b=xp1;
    (function f(t){const k=Math.min(1,(t-t0)/1400);$('xtx').textContent=fmt(a+(b-a)*(1-Math.pow(1-k,3)))+' XP';if(k<1)requestAnimationFrame(f);else $('xtx').textContent=up?fmt(xp1)+' XP':need})(t0);
  },2000));
  if(up)timers.push(setTimeout(()=>{
    $('res').style.setProperty('--rc',R1[2]);$('xem').innerHTML=emb(r1,'rz');$('xem').classList.add('pop');
    $('xnm').textContent=R1[0];$('xtx').textContent=need;$('xbar').style.transition='none';$('xbar').style.width='0%';
    document.querySelector('#res .bar .o').style.width='0%';void $('xbar').offsetWidth;$('xbar').style.transition='';
    document.querySelector('#res .up').remove();
    requestAnimationFrame(()=>$('xbar').style.width=pct(xp1,R1,N1)+'%');
  },3900));
  fxStart(win);
}
$('res').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.id==='again'?'again':b.id==='nxt'?'next':b.id==='mnu'?'menu':null;if(a)parent.postMessage({rz:a},'*')});

/* ===== nền pixel ===== */
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const PALW=[[10,8,30],[26,14,70],[56,30,122],[104,62,190],[160,110,240]],PALL=[[22,6,18],[58,10,38],[108,20,56],[168,40,70],[228,92,92]];
function bgDraw(pal){const c=$('bg'),g=c.getContext('2d'),W=c.width,H=c.height,im=g.createImageData(W,H),sd=7.3;
  const hs=(x,y)=>{const n=Math.sin(x*127.1+y*311.7+sd)*43758.5453;return n-Math.floor(n)};
  const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return hs(xi,yi)*(1-u)*(1-v)+hs(xi+1,yi)*u*(1-v)+hs(xi,yi+1)*(1-u)*v+hs(xi+1,yi+1)*u*v};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=0,a=.55,f=.035;for(let o=0;o<4;o++){v+=a*vn(x*f+o*9,y*f*1.3+o*5);a*=.5;f*=2}
    v=(v-.2)/.8*1.1+(B4[(y%4)*4+x%4]/16-.5)*.28-.08;const k=pal[Math.max(0,Math.min(4,Math.floor(v*4.2)))];im.data.set([k[0],k[1],k[2],255],(y*W+x)*4)}
  g.putImageData(im,0,0)}

/* ===== hiệu ứng hạt: confetti (thắng) / tàn lửa (thua) ===== */
const fx=$('fx'),fg=fx.getContext('2d');let P=[],fxWin=true,fxT=0,fxOn=false;
const rnd=(a,b)=>a+Math.random()*(b-a);
function fxStart(win){fxWin=win;P=[];fxT=0;
  bgDraw(win?PALW:PALL);
  if(win)for(let i=0;i<90;i++)P.push(conf(true));
  else for(let i=0;i<50;i++)P.push(ember(true));
  if(!fxOn){fxOn=true;requestAnimationFrame(fxLoop)}}
const COL=['#ffc24b','#fff','#c08cff','#7fd0ff','#ff8a5c','#4cd197'];
const conf=burst=>({k:'c',x:burst?160+rnd(-30,30):rnd(0,320),y:burst?rnd(-10,20):-4,vx:burst?rnd(-90,90):rnd(-8,8),vy:burst?rnd(10,90):rnd(20,45),s:Math.random()<.3?3:2,c:COL[Math.random()*6|0],ph:rnd(0,6),l:99});
const ember=init=>({k:'e',x:rnd(0,320),y:init?rnd(0,180):184,vx:rnd(-6,6),vy:-rnd(10,34),s:Math.random()<.25?2:1,c:['#ff5d3a','#ffb02e','#ff8a5c','#fff1c4'][Math.random()*4|0],ph:rnd(0,6),l:99});
function fxLoop(){const dt=.016;fxT+=dt;fg.clearRect(0,0,320,180);
  if(fxWin&&Math.random()<.5)P.push(conf(false));
  if(!fxWin&&Math.random()<.35)P.push(ember(false));
  for(let i=P.length-1;i>=0;i--){const p=P[i];
    if(p.k==='c'){p.vy=Math.min(60,p.vy+(p.vy<40?40:0)*dt);p.vx*=.985;p.x+=(p.vx+Math.sin(fxT*3+p.ph)*14)*dt;p.y+=p.vy*dt;if(p.y>186)P.splice(i,1);else{fg.globalAlpha=.9;fg.fillStyle=p.c;fg.fillRect(p.x|0,p.y|0,p.s,Math.sin(fxT*8+p.ph)>0?p.s:1)}}
    else{p.x+=(p.vx+Math.sin(fxT*2+p.ph)*8)*dt;p.y+=p.vy*dt;if(p.y<-4)P.splice(i,1);else{fg.globalAlpha=Math.max(.15,Math.min(1,p.y/120));fg.fillStyle=p.c;fg.fillRect(p.x|0,p.y|0,p.s,p.s)}}}
  fg.globalAlpha=1;requestAnimationFrame(fxLoop)}

/* ===== nút chọn tình huống ===== */
let armed=0;
addEventListener('keydown',e=>{if(performance.now()<armed)return;if(e.key==='Enter'){e.preventDefault();parent.postMessage({rz:'again'},'*')}else if(e.key==='Escape')parent.postMessage({rz:'menu'},'*')});
addEventListener('message',e=>{const m=e.data;if(m&&m.rzShow){armed=performance.now()+1500;render(m.rzShow)}});
parent.postMessage({rz:'ready'},'*');
