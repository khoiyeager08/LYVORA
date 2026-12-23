(function(){
const mS=document.getElementById("menuScr"),gS=document.getElementById("gameScr");

const UNITS_L=UNITS.map(u=>[u.n,u.w.length]);
const bestOf=(t,m)=>Math.max(0,...DKEYS.map(k=>t[dkey(m,k)]||0));
const AC=["#4cd197","#ff8a5c","#4aa8ff","#c08cff","#ff5d9e"];
const $=id=>document.getElementById(id),rankOf=xp=>{let r=0;RANKS.forEach((x,i)=>{if(xp>=x[1])r=i});return r};
const emb=(i,u)=>EMB(i,u);
document.querySelectorAll('[data-ic]').forEach(e=>e.outerHTML=ICON(e.dataset.ic));

/* ---- hồ sơ + tàu ---- */
function head(){const r=rankOf(SV.xp),R=RANKS[r],N=RANKS[r+1],p=$('mbd').parentNode;
  if($('mbd')._r!==r){$('mbd')._r=r;$('mbd').innerHTML=emb(r,'pf')}p.style.setProperty('--c',R[2]);
  $('mnm').textContent=SV.name||'Phi công mới';$('mrk').textContent=R[0]+' · '+SV.xp.toLocaleString('vi-VN')+' XP';
  $('mxf').style.width=(N?(SV.xp-R[1])/(N[1]-R[1])*100:100)+'%'}
function shipShow(){const t=SHIPBY[SV.ship];$('sn').textContent=t.n;$('sr').textContent=RAR[t.rar][0]+' · chạm để đổi tàu';$('sr').style.color=RAR[t.rar][1]}
head();shipShow();

/* ---- panel ---- */
const DKEYS=["easy","normal","hard"];
const open=id=>{document.querySelectorAll('.mov').forEach(o=>o.classList.remove('on'));if(id)$(id).classList.add('on')};
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>open());
document.addEventListener('keydown',e=>{if(e.key==='Escape')open()});
function toast(t){const e=$('tt');e.textContent=t;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display='none',2000)}
$('bSet').onclick=()=>{$('mNin').value=SV.name||'';open('pSet')};
$('mNin').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')e.target.blur()};
$('mNin').oninput=e=>{SV.name=e.target.value.trim();save();head();if(HOST)HOST.setName(SV.name)};   // tên dùng chung với website

/* chọn Unit */
function mapPicker(){const cur=SV.map||'';
  $('gM').innerHTML=`<button type="button" class="mp${cur?'':' on'}" data-m=""><span class="auto">${ICON('map')}</span><b>Tự động</b><small>Mỗi Unit một nơi</small></button>`+MAPS.LIST.map(m=>`<button type="button" class="mp${cur===m.id?' on':''}" data-m="${m.id}" title="${m.d}"><img src="${MAPS.thumb(m.id)}" alt=""><b>${m.n}</b></button>`).join('');
  $('gM').querySelectorAll('.mp').forEach(b=>b.onclick=()=>{SV.map=b.dataset.m;save();$('gM').querySelectorAll('.mp').forEach(x=>x.classList.toggle('on',x===b))})}
const stars3=n=>'<span class="on">'+'★'.repeat(n)+'</span>'+'★'.repeat(3-n);
function unitOpen(){
  const lv=LEVELS.cur(),L=LEVELS.unitsOf(lv);
  $('gL').innerHTML=LEVELS.LIST.map(l=>{const n=LEVELS.unitsOf(l.id).length;return`<button type="button" role="tab" aria-selected="${l.id===lv}" class="${l.id===lv?'on':''}${n?'':' empty'}" data-l="${l.id}"><b>${l.n}</b><small>${l.id===MY?(n?n+' bộ':'Chưa có'):n?n+' Unit':'Sắp có'}</small></button>`}).join('');
  $('gL').querySelectorAll('button').forEach(b=>b.onclick=()=>{SV.level=+b.dataset.l;save();unitOpen()});
  if(lv===MY&&!L.length){const n=SHARED.info.used;$('gU').innerHTML=`<div class="lvsoon">${ICON('lock')}<b>${HOST?n?'Cần ít nhất '+SHARED.MY_MIN+' từ':'Bạn chưa thêm từ nào':'Mở game trong Game Hub để dùng Từ của tôi'}</b><small>Trên website LYVORA, vào Từ vựng → “+ Nhập từ của tôi” để thêm từ, rồi mở lại game.${n?' Hiện có '+n+' từ chơi được.':''}</small></div>`;open('pUnit');mapPicker();return}
  if(!L.length){$('gU').innerHTML=`<div class="lvsoon">${ICON('lock')}<b>${LEVELS.name(lv)} · ${LEVELS.LIST.find(l=>l.id===lv).d}</b><small>Nội dung đang được chuẩn bị. Hãy quay lại sau nhé.</small></div>`;open('pUnit');mapPicker();return}
  $('gU').innerHTML=(lv===MY?`<p class="mynote"><b>Luyện tự do.</b> Không tính XP, vàng, sao, nhiệm vụ, thành tựu và không có độ Siêu khó.${SHARED.info.total>SHARED.info.used?' '+(SHARED.info.total-SHARED.info.used)+' từ quá dài, quá ngắn hoặc trùng nên không dùng được trong trận.':''}</p>`:'')+UNITS_L.map((u,i)=>!L.includes(i+1)?'':`<button type="button" class="card" style="--a:${AC[i%5]}" data-u="${i+1}"><span class="no">${String(UNO(i+1)).padStart(2,"0")}</span><b>${u[0]}</b><span class="ct">${u[1]} từ</span>${lv===MY?'<small>Không tính thưởng</small>':`<span class="mst">${stars3(bestOf(SV.stars,i+1))}</span><small>${bestOf(SV.best,i+1)?'Cao nhất '+bestOf(SV.best,i+1):'Chưa chơi'}</small>`}</button>`).join('')
  +`<button type="button" class="card tot" data-u="0" style="--a:#ffc857"><span class="no">∞</span><b>Tổng ôn</b><span class="ct">${lv===MY?'Mọi từ của tôi':'Tất cả Unit của '+LEVELS.name(lv)}</span><small>${bestOf(SV.best,0)?'Cao nhất '+bestOf(SV.best,0):'Không giới hạn wave'}</small></button>`;
  document.querySelectorAll('#gU .card').forEach(b=>b.onclick=()=>pickDiff(+b.dataset.u));open('pUnit');mapPicker()}
$('bPlay').onclick=unitOpen;$('dBack').onclick=unitOpen;
/* Nối vào game: thay hàm này bằng start(mode) */
function pickDiff(mode){
  $('dSub').textContent=mode?ULB(mode)+' · '+UNITS_L[mode-1][0]:'Tổng ôn · '+LEVELS.name(LEVELS.cur());
  const cur=SV.diff||'normal';
  $('gD').innerHTML=DKEYS.map(k=>{const D=DIFFS[k],key=dkey(mode,k),s=SV.stars[key]||0,b=SV.best[key];
    return `<button type="button" class="card dcard${k===cur?' last':''}" style="--a:${D.color}" data-d="${k}"><span class="dn">${D.n}</span><span class="dl">${D.tag}</span>`
      +`<ul>${D.lines.map(t=>`<li>${t}</li>`).join('')}</ul>`
      +`${LEVELS.isMy(mode)?'<small>Không tính thưởng</small>':`<span class="dx">XP x${D.xp}</span><span class="mst">${mode?stars3(s):''}</span><small>${b?'Cao nhất '+b:'Chưa chơi'}</small>`}</button>`}).join('');
  document.querySelectorAll('#gD .card').forEach(b=>b.onclick=()=>startGame(mode,b.dataset.d));
  if(LEVELS.isMy(mode))$('gX').hidden=true;else{$('gX').hidden=false;ULTRAUI.card(mode)}open('pDiff')}
function startGame(mode,diff){hide();start(mode,diff)}

/* ---- bậc rank ---- */
let rc=0;const fmt=n=>n.toLocaleString('vi-VN');
function rankShow(i){
 rc=Math.max(0,Math.min(12,i));const r=RANKS[rc],me=rankOf(SV.xp),P=$('pRank'),nx=RANKS[rc+1];
 P.style.setProperty('--c',r[2]);
 const b=$('rBig');b.innerHTML=emb(rc,'rb');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');b.classList.toggle('locked',rc>me);
 $('rNo').textContent='Bậc '+(rc+1)+' / 13'+(rc===me?' · Hạng hiện tại':rc<me?' · Đã đạt':' · Chưa đạt');
 $('rNm').textContent=r[0];
 $('rRg').textContent=nx?fmt(r[1])+' – '+fmt(nx[1]-1)+' XP':fmt(r[1])+'+ XP';
 $('rPg').innerHTML=rc<me?'<div class="pb"><i style="width:100%"></i></div>':rc==me?(nx?`<div class="pb"><i style="width:${(SV.xp-r[1])/(nx[1]-r[1])*100}%"></i></div><b>${fmt(SV.xp)} / ${fmt(nx[1])} XP · còn ${fmt(nx[1]-SV.xp)} XP để lên ${nx[0]}</b>`:'<div class="pb"><i style="width:100%"></i></div><b>Bạn đang ở bậc cao nhất</b>'):`<div class="pb"><i style="width:${Math.min(100,SV.xp/r[1]*100)}%"></i></div><b>Cần thêm ${fmt(r[1]-SV.xp)} XP</b>`;
 $('rTg').textContent=r[3];
 const sh=FLEET.find(t=>t.rank===rc);
 $('rCh').innerHTML=`<img src="${SPRD[sh.id]}" alt=""><div><small>Phần thưởng của bậc</small><b>${sh.n}</b><span style="color:${RAR[sh.rar][1]}">${RAR[sh.rar][0]}</span>${rc?`<span>+${BAL.rankCrystal} Tinh Thạch</span>`:''}</div>`;
 $('rTest').style.visibility=rc>0?'':'hidden';
 document.querySelectorAll('#rLad button').forEach((e,j)=>e.classList.toggle('on',j==rc));
 const on=$('rLad').children[rc];if(on)$('rLad').scrollLeft=on.offsetLeft-$('rLad').clientWidth/2+on.clientWidth/2;
}
function rankOpen(){const me=rankOf(SV.xp);
 $('rLad').innerHTML=RANKS.map((r,i)=>`<button type="button" data-i="${i}" aria-label="${r[0]}" title="${r[0]}" class="${i<=me?'un':''} ${i==me?'me':''}" style="--c:${r[2]}">${emb(i,'rs'+i)}<em>${r[0]}</em></button>`).join('');
 open('pRank');rankShow(me)}
$('rLad').onclick=e=>{const b=e.target.closest('button');if(b)rankShow(+b.dataset.i)};
$('rPv').onclick=()=>rankShow(rc-1);$('rNx').onclick=()=>rankShow(rc+1);
$('bProf').onclick=rankOpen;
$('bProf').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();rankOpen()}};
document.addEventListener('keydown',e=>{if(!$('pRank').classList.contains('on'))return;if(e.key==='ArrowLeft')rankShow(rc-1);if(e.key==='ArrowRight')rankShow(rc+1)});

/* ---- thăng hạng: tụ sáng → bùng nổ → ra mắt biểu tượng mới ---- */
const rewards=r=>['Phi thuyền '+FLEET.find(t=>t.rank===r).n,'+'+BAL.rankCrystal+' Tinh Thạch'];
let pmT=[],pmRaf=0;const pmW=(f,ms)=>pmT.push(setTimeout(f,ms));
function pmFx(o,n){
 const c=$('pmC'),g=c.getContext('2d'),t0=performance.now(),A=RANKS[o][2],B=RANKS[n][2],N=50+n*9;
 const P=Array.from({length:N},()=>({a:Math.random()*6.283,r:.2+Math.random(),v:.4+Math.random(),s:1+Math.random()*3,w:Math.random()}));
 cancelAnimationFrame(pmRaf);
 (function loop(now){
  const T=(now-t0)/1000,w=c.clientWidth,h=c.clientHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  const cx=w/2,el=$('pmO').parentNode.getBoundingClientRect(),cy=el.top+el.height/2,R=Math.max(w,h);
  g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';
  if(T<1.9){const k=T/1.9;for(const p of P){const q=1-((T*p.v*1.3+p.w)%1),r=q*R*.45*p.r+30;g.strokeStyle=A;g.globalAlpha=(1-q)*k;g.lineWidth=p.s*.7;g.beginPath();g.moveTo(cx+Math.cos(p.a)*r,cy+Math.sin(p.a)*r);g.lineTo(cx+Math.cos(p.a)*(r+26*k),cy+Math.sin(p.a)*(r+26*k));g.stroke()}
   g.globalAlpha=1;const q=g.createRadialGradient(cx,cy,0,cx,cy,60+k*k*190);q.addColorStop(0,'rgba(255,255,255,'+(k*k*.9)+')');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(cx,cy,60+k*k*190,0,6.283);g.fill()}
  else{const S=T-1.9;
   g.save();g.translate(cx,cy);g.rotate(S*.18);const rays=n>=10?24:n>=4?16:10;g.fillStyle=B;g.globalAlpha=.07+n*.004;for(let i=0;i<rays;i++){g.rotate(6.283/rays);g.beginPath();g.moveTo(0,0);g.lineTo(-R*.035,-R);g.lineTo(R*.035,-R);g.fill()}g.restore();
   const rn=2+(n>=4)+(n>=8)+(n>=11);for(let i=0;i<rn;i++){const k=(S-i*.16)/1.2;if(k<0||k>1)continue;g.globalAlpha=1-k;g.strokeStyle=i%2?'#fff':B;g.lineWidth=12*(1-k)+1;g.beginPath();g.arc(cx,cy,k*R*.55,0,6.283);g.stroke()}
   for(const p of P){const d=(1-Math.exp(-S*2.2))*p.r*R*.42,x=cx+Math.cos(p.a)*d,y=cy+Math.sin(p.a)*d+S*S*14*p.v;g.globalAlpha=Math.max(0,1-S/(1.4+p.v));g.fillStyle=p.w<.3?'#fff':B;g.fillRect(x,y,p.s,p.s)}
   // tàn sáng bay lên liên tục
   for(let i=0;i<N*.6;i++){const p=P[i],q=(S*.12*p.v+p.w)%1;g.globalAlpha=Math.sin(q*3.14)*.7*Math.min(1,S);g.fillStyle=i%3?B:'#fff';g.fillRect((p.w*7.3%1)*w,h-q*h,p.s,p.s)}
   const f=Math.max(0,1-S/.45);if(f){g.globalAlpha=f;g.fillStyle='#fff';g.fillRect(0,0,w,h)}}
  g.globalAlpha=1;pmRaf=requestAnimationFrame(loop)})(t0)}
function promoClose(){pmT.forEach(clearTimeout);pmT=[];cancelAnimationFrame(pmRaf);$('pPromo').className='promo';const f=promoClose.cb;promoClose.cb=null;if(f)f()}
/* GỌI HÀM NÀY khi người chơi lên bậc: showPromotion(bậcCũ, bậcMới, hàmSauKhiĐóng) */
function showPromotion(o,n,cb){
 pmT.forEach(clearTimeout);pmT=[];promoClose.cb=cb||null;
 const P=$('pPromo'),A=RANKS[o],B=RANKS[n];
 P.className='promo on';P.style.setProperty('--c',A[2]);
 $('pmO').className='pm-em';$('pmO').style.display='';$('pmO').innerHTML=emb(o,'po');$('pmN').className='pm-em';$('pmN').innerHTML='';
 $('pmNm').textContent=B[0];$('pmS').textContent='Từ '+A[0]+' · '+fmt(B[1])+' XP';
 const rw=rewards(n);$('pmR').innerHTML=rw.map((x,i)=>`<span style="animation-delay:${(.7+i*.18).toFixed(2)}s">${x}</span>`).join('');
 $('pmX').textContent='Đạt '+fmt(B[1])+' XP';$('pmF').style.transition='none';$('pmF').style.width='55%';
 void $('pmF').offsetWidth;$('pmF').style.transition='';requestAnimationFrame(()=>$('pmF').style.width='100%');
 pmFx(o,n);
 pmW(()=>$('pmO').classList.add('rat'),900);
 pmW(()=>{P.style.setProperty('--c',B[2]);$('pmO').style.display='none';$('pmN').innerHTML=emb(n,'pn');$('pmN').classList.add('burst');P.classList.add('go');if(n>=4)P.classList.add('shake')},1900);
 pmW(()=>$('pmB').focus(),3200);
}
$('pmB').onclick=promoClose;
document.addEventListener('keydown',e=>{if($('pPromo').classList.contains('on')&&(e.key==='Escape'||e.key==='Enter')){e.stopPropagation();promoClose()}},true);
/* Cộng XP sau mỗi ván: tự lưu, cập nhật hồ sơ và hiện màn hình thăng hạng nếu lên bậc */
function addXP(n){const o=rankOf(SV.xp);SV.xp=Math.max(0,SV.xp+n);save();head();const k=rankOf(SV.xp);if(k>o)showPromotion(o,k)}
$('rTest').onclick=()=>{if(rc>0)showPromotion(rc-1,rc)};

/* ---- nền menu + tàu đang trang bị ---- */
const bg=$('bg'),bx=bg.getContext('2d'),hc=$('hero'),hx=hc.getContext('2d'),HS=STAGE.create({target:false,auto:0,size:190,y:150});
let map=null,lastDraw=0;
(function loop(now){requestAnimationFrame(loop);
  if(mS.hidden||!$('meta').hidden||document.hidden||now-lastDraw<15)return;lastDraw=now;const t=now/1000;
  const want=MAPS.LIST.some(m=>m.id===SV.map)?SV.map:'nebula';if(!map||map.id!==want)map=MAPS.create(want);
  if(document.querySelector('.mov.on'))return;
  const w=Math.round(innerWidth*.75),h=Math.round(innerHeight*.75);if(bg.width!==w||bg.height!==h){bg.width=w;bg.height=h}
  map.draw(bx,t,w,h,.3);
  HS.set(SV.ship,t);hx.clearRect(0,0,360,300);HS.step(hx,t)})(0);

function show(){gS.hidden=true;mS.hidden=false;document.body.classList.add('in-menu');head();shipShow();open()}
function hide(){mS.hidden=true;gS.hidden=false;document.body.classList.remove('in-menu')}
function promoSeq(o,k){if(o>=k)return;showPromotion(o,o+1,()=>promoSeq(o+1,k))}
window.MENU={open,toast,startGame,pickDiff,show,hide,emb,rankOpen,shipShow,promo:showPromotion,promoSeq:(o,k)=>promoSeq(Math.max(o,k-3),k)};
})();
