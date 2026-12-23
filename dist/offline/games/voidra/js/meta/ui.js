// ===== Giao diện hệ thống tiến trình (toàn màn hình, dùng được trên PC và điện thoại) =====
const MUI=(()=>{
const root=document.getElementById('meta'),pops=document.getElementById('pops');
const M=()=>SV.meta,fmt=n=>Math.floor(n).toLocaleString('vi-VN');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rc=r=>RAR[r][1],rn=r=>RAR[r][0];
const TABS=[['profile','profile','Hồ sơ'],['hangar','hangar','Hangar'],['shop','shop','Cửa hàng'],['gacha','gacha','Gacha'],['skills','skills','Kỹ năng'],['ach','ach','Thành tựu'],['quest','quest','Nhiệm vụ'],['codex','eye','Hồ sơ boss']];
const st={tab:'hangar',filter:'all',rar:'',shop:'ships',banner:'ships',gsub:'main',sk:'all',ag:'all',detail:null,sel:null};
const btn=(act,label,o={})=>`<button type="button" class="mb ${o.cls||''}" data-a="${act}"${o.v!=null?` data-v="${o.v}"`:''}${o.off?' disabled':''}>${label}</button>`;
const seg=(key,list)=>`<div class="seg">${list.map(([v,l])=>`<button type="button" data-a="set" data-k="${key}" data-v="${v}" class="${st[key]===v?'on':''}">${l}</button>`).join('')}</div>`;
const prog=(p,g)=>`<div class="pg"><i style="width:${Math.min(100,p/g*100)}%"></i></div>`;
const coin=k=>`<i class="coin ${k}"></i>`,G$=n=>coin('gold')+fmt(n),C$=n=>coin('crystal')+fmt(n),S$=n=>coin('shard')+fmt(n);
const gems=r=>`<span class="gems" title="${rn(r)}">${RORD.map((_,i)=>`<i class="${i<=RORD.indexOf(r)?'on':''}"></i>`).join('')}</span>`;
const hid=t=>t.hide&&!ECO.ownsShip(t.id);
const srcText=t=>t.src==='vorath'?'Phần thưởng độc quyền · hạ Vorath lần đầu':t.src==='gold'?'Cửa hàng · '+fmt(t.price)+' vàng':t.src==='rank'?'Đạt rank '+RANKS[t.rank][0]:t.src==='xp'?(t.xp?'Đạt '+fmt(t.xp)+' XP':'Tàu khởi đầu'):'Gacha Astral Fleet'+(BAL.exchange[t.rar]?' · hoặc đổi '+fmt(BAL.exchange[t.rar])+' Shard':' · chỉ nhận khi quay');
const FXN={flame:'Luồng lửa cổ điển',ion:'Tia ion kéo dài',plasma:'Cầu plasma nhấp nháy',ring:'Vòng đẩy xung nhịp',spiral:'Vệt xoắn đôi',star:'Bụi sao lấp lánh',ember:'Tàn lửa bùng cháy',void:'Khói hư không',bolt:'Tia sét phóng điện',crystal:'Mảnh pha lê',prism:'Lăng kính cầu vồng',time:'Vòng thời gian'};
const PIC={gold:'midas',energy:'bolt',shield:'shield',lucky:'star',xp:'up',combo:'burst',boss:'target',crystal:'gacha',revive:'heart',startShield:'shield',goldBoost:'midas'};
const PCOLS={gold:'#ffd34d',energy:'#6fe7ff',shield:'#5cffe0',lucky:'#7dff9a',xp:'#8fa0ff',combo:'#ff8a4a',boss:'#ff6b81',crystal:'#c08cff',revive:'#ff6b81',startShield:'#5cffe0',goldBoost:'#ffd34d'};
const CATS={def:['Phòng thủ',['shield','repair','quantum','overdrive','phoenix']],atk:['Tấn công',['burst','cannon','storm','hole','supernova']],ctl:['Khống chế & hỗ trợ',['freeze','pulse','midas','oracle','rewind']]};
const catOf=id=>Object.keys(CATS).find(k=>CATS[k][1].includes(id));
const hex=(ic,col,cls='')=>`<span class="hex ${cls}" style="--sc:${col}">${ICON(ic)}</span>`;
// ---- thẻ phi thuyền ----
function shipCard(t,shop){if(hid(t))return`<div class="it r-${t.rar} locked hidn" style="--a:${rc(t.rar)}"><span class="tag">???</span><img src="${SPRD[t.id]}" alt=""><b>???</b><span class="st">${ICON('lock')}Không ai biết</span></div>`;const own=ECO.ownsShip(t.id),on=SV.ship===t.id,sel=!shop&&st.sel===t.id;
  const foot=on?`<span class="st on">${ICON('check')}Đang trang bị</span>`:own?'<span class="st own">Đã sở hữu</span>':t.src==='gold'?`<span class="price${M().gold<t.price?' poor':''}">${G$(t.price)}</span>`:`<span class="st">${ICON('lock')}${t.src==='rank'?RANKS[t.rank][0]:t.src==='xp'?fmt(t.xp)+' XP':'Gacha'}</span>`;
  return`<button type="button" class="it r-${t.rar}${own?'':' locked'}${on?' on':''}${sel?' sel':''}" style="--a:${rc(t.rar)}" data-a="${shop?'detail':'pick'}" data-v="${t.id}"><span class="tag">${rn(t.rar)}</span><img src="${SPRD[t.id]}" alt="" loading="lazy" class="${t.art?'':'px'}"><b>${t.n}</b>${foot}</button>`}
// ---- sân khấu trưng bày (Hangar & cửa sổ chi tiết) ----
function acts(id){const t=SHIPBY[id],own=ECO.ownsShip(id),on=SV.ship===id;
  if(on)return`<span class="st on big">${ICON('check')}Đang trang bị</span>`;
  if(own)return btn('equip','Trang bị',{v:id,cls:'gold big'});
  if(t.src==='gold')return btn('buyship','Mua · '+G$(t.price),{v:id,cls:'gold big',off:M().gold<t.price})+(M().gold<t.price?`<small class="warn">Còn thiếu ${fmt(t.price-M().gold)} vàng</small>`:'');
  if(t.src==='gacha')return btn('go','Đến Gacha',{v:'gacha',cls:'big'})+(BAL.exchange[t.rar]?btn('xship','Đổi · '+S$(BAL.exchange[t.rar]),{v:id,off:M().shard<BAL.exchange[t.rar],cls:'ghost'}):'');
  return`<span class="st big">${ICON('lock')}${srcText(t)}</span>`}
function showcase(id){const t=SHIPBY[id],w=WPN.info(id),r=RORD.indexOf(t.rar);
  const fx=[ENTR.has(id)?'Màn xuất hiện riêng':'Warp khi vào trận',r>=2&&'vệt đầu cánh',r>=3&&'hào quang',r>=4&&'bộ phận chuyển động riêng',r>=4&&'đạn & va chạm riêng'].filter(Boolean).join(' · ');
  return`<div class="show r-${t.rar}" style="--a:${rc(t.rar)}" data-ship="${id}">
    <div class="pod"><canvas data-stage="${id}" width="${STAGE.W*2}" height="${STAGE.H*2}"></canvas><button type="button" class="mb fire" data-a="fire">${ICON('target')}Thử bắn</button></div>
    <div class="sheet"><div class="rline"><span class="tag">${rn(t.rar)}</span>${gems(t.rar)}</div><h3>${t.n}</h3><p>${t.desc}</p>
      <dl><div><dt>${ICON('target')}Vũ khí</dt><dd><b>${w?w.name:'Đạn plasma chuẩn'}</b><small>${w?w.desc:'Đạn năng lượng dùng chung của hạm đội.'}</small></dd></div>
      <div><dt>${ICON('bolt')}Động cơ</dt><dd>${FXN[t.fx]}</dd></div><div><dt>${ICON('star')}Hiệu ứng</dt><dd>${fx}</dd></div>
      <div><dt>${ICON('hangar')}Phong cách</dt><dd>${t.style}</dd></div><div><dt>${ICON('lock')}Nguồn</dt><dd>${srcText(t)}</dd></div></dl>
      <small class="note">Phi thuyền chỉ khác nhau về ngoại hình và hiệu ứng, không thay đổi sức mạnh.</small>
      <div class="acts">${acts(id)}</div></div></div>`}
const stages=new Map();let raf=0,sdt=0;
function stageLoop(now){raf=requestAnimationFrame(stageLoop);if(document.hidden||GCINE.current)return;const t=now/1000;
  const list=dlg?dlg.querySelectorAll('canvas[data-stage]'):root.hidden?[]:root.querySelectorAll('canvas[data-stage]');
  for(const c of list){const key=c.closest('.dlg')?'dlg':'main';let s=stages.get(key);if(!s){s=STAGE.create();stages.set(key,s)}
    s.set(c.dataset.stage,t);const g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,STAGE.W,STAGE.H);s.step(g,t)}
  const cap=!root.hidden&&root.querySelector('#capsule');if(cap&&!dlg)banner(cap,t)}
// ---- banner gacha: khoang chứa & vật phẩm tiêu biểu ----
function banner(c,t){const g=c.getContext('2d'),W=600,H=250,ships=st.banner==='ships';g.clearRect(0,0,W,H);
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const p=(t*(.08+(i%7)*.02)+i*.137)%1;g.fillStyle=`rgba(${ships?'150,190,255':'200,160,255'},${Math.sin(p*3.14)*.7})`;g.fillRect((i*97.3)%W,H-p*H,2,2)}
  const q=g.createRadialGradient(W/2,H/2,8,W/2,H/2,170);q.addColorStop(0,ships?'rgba(111,231,255,.55)':'rgba(192,120,255,.55)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<3;i++){g.save();g.translate(W/2,H/2);g.rotate(Math.sin(t*.4+i)*.16);g.strokeStyle=['rgba(111,231,255,.55)','rgba(255,226,122,.45)','rgba(255,120,200,.4)'][i];g.lineWidth=1.6;g.setLineDash([60,14,8,14]);g.lineDashOffset=(i%2?1:-1)*t*40;g.beginPath();g.ellipse(0,0,100+i*46,28+i*14,0,0,6.283);g.stroke();g.restore()}
  g.restore();
  g.save();g.translate(W/2,H/2+Math.sin(t*1.8)*5);const lg=g.createLinearGradient(-40,-70,40,70);lg.addColorStop(0,'#eef3ff');lg.addColorStop(.4,'#545c9e');lg.addColorStop(1,'#10142e');g.fillStyle=lg;g.strokeStyle=ships?'#6fe7ff':'#c08cff';g.lineWidth=3;g.beginPath();g.moveTo(0,-70);g.bezierCurveTo(46,-46,46,46,0,70);g.bezierCurveTo(-46,46,-46,-46,0,-70);g.fill();g.stroke();
  g.beginPath();g.moveTo(-33,-10);g.lineTo(33,-10);g.moveTo(-33,12);g.lineTo(33,12);g.stroke();g.globalCompositeOperation='lighter';const cg=g.createRadialGradient(0,1,0,0,1,26+Math.sin(t*4)*5);cg.addColorStop(0,'#fff');cg.addColorStop(.4,ships?'rgba(111,231,255,.9)':'rgba(192,140,255,.9)');cg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=cg;g.beginPath();g.arc(0,1,32,0,6.283);g.fill();g.restore();
  const items=ships?['x_dragon','x_monarch','x_yggdrasil','x_seraph']:['supernova','rewind','hole','phoenix'];
  items.forEach((id,i)=>{const x=[82,188,412,518][i],y=H/2+[14,-34,-34,14][i]+Math.sin(t*1.5+i*1.7)*7;
    if(ships)SHIPFX.draw(g,id,x,y,i===1||i===2?92:104,t,{});
    else{g.save();g.translate(x,y);g.fillStyle='rgba(12,14,40,.85)';g.strokeStyle=SKCOL[id];g.lineWidth=2.5;g.beginPath();for(let k=0;k<6;k++){const a=k*1.047-1.571;g.lineTo(Math.cos(a)*36,Math.sin(a)*36)}g.closePath();g.fill();g.stroke();const im=sicon(id);if(im.complete&&im.width)g.drawImage(im,-21,-21,42,42);g.restore()}})}
const SI={};function sicon(id){if(!SI[id]){const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ICON(id).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ').replace(/currentColor/g,SKCOL[id]));SI[id]=i}return SI[id]}
// ---- các trang ----
const stat=(ic,n,v)=>`<div class="kv">${ICON(ic)}<b>${v}</b><small>${n}</small></div>`;
const ringPct=(p,label,col='#6fe7ff')=>`<div class="donut" style="--p:${p};--c:${col}"><b>${Math.round(p*100)}%</b><small>${label}</small></div>`;
const AIC={combat:'target',study:'book',skill:'bolt',collect:'gacha',rank:'rank',challenge:'star',secret:'eye'};
const medal=(ic,col,state)=>`<span class="medal ${state}" style="--m:${col}">${ICON(ic)}</span>`;
const VIEW={
profile(){const r=ECO.rank(),R=RANKS[r],N=RANKS[r+1],t=SHIPBY[SV.ship];
  const S=[['target','Thiên thạch đã hạ','kills'],['book','Từ trả lời đúng','correct'],['eye','Boss đã hạ','bossKills'],['check','Unit hoàn thành','unitWins'],['up','Wave đã qua','waves'],['burst','Combo cao nhất','combo'],['skills','Kỹ năng đã dùng','skills'],['gacha','Lượt gacha','pulls'],['midas','Vàng kiếm được','goldEarned']];
  return`<div class="hero2" style="--c:${R[2]}"><button type="button" class="em" data-a="rank" title="Xem các bậc rank">${MENU.emb(r,'mp')}</button><div class="who2"><h3>${esc(SV.name||'Phi công mới')}</h3><p style="color:${R[2]}">${R[0]} · ${fmt(SV.xp)} XP</p>${prog(N?SV.xp-R[1]:1,N?N[1]-R[1]:1)}<small>${N?'Còn '+fmt(N[1]-SV.xp)+' XP để lên '+N[0]:'Bậc cao nhất'}</small><div>${btn('rank','Xem 13 bậc rank',{cls:'ghost'})}</div></div><button type="button" class="ship2" data-a="go" data-v="hangar"><img src="${SPRD[t.id]}" alt="" class="${t.art?'':'px'}"><small style="color:${rc(t.rar)}">${t.n}</small></button></div>
  <div class="rings">${ringPct(ECO.ownedShips().length/FLEET.length,'Hạm đội '+ECO.ownedShips().length+'/'+FLEET.length)}${ringPct(Object.keys(M().ach).length/ACHS.length,'Thành tựu '+Object.keys(M().ach).length+'/'+ACHS.length,'#ffc857')}${ringPct(Object.keys(M().skills).length/SKILLS.length,'Kỹ năng '+Object.keys(M().skills).length+'/'+SKILLS.length,'#c08cff')}</div>
  <div class="kvs">${S.map(([i,n,k])=>stat(i,n,fmt(ECO.stat(k)))).join('')}</div>`},
hangar(){const f=st.filter;const list=FLEET.filter(t=>(f==='all'||(f==='owned'&&ECO.ownsShip(t.id))||(f==='missing'&&!ECO.ownsShip(t.id))||t.src===f)&&(!st.rar||t.rar===st.rar));
  if(!st.sel)st.sel=SV.ship;
  return`${showcase(st.sel)}<div class="filters">${seg('filter',[['all','Tất cả'],['owned','Đang sở hữu'],['missing','Chưa sở hữu'],['rank','Rank'],['gold','Mua bằng Gold'],['gacha','Gacha']])}${seg('rar',[['','Mọi độ hiếm'],...RORD.map(r=>[r,rn(r)])])}</div>
  <p class="sub">Đã sưu tầm <b>${ECO.ownedShips().length}/${FLEET.length}</b> · đang hiện ${list.length}</p><div class="grid2">${list.map(t=>shipCard(t)).join('')||'<p class="sub">Không có phi thuyền nào trong mục này.</p>'}</div>`},
shop(){let h=seg('shop',[['ships','Phi thuyền'],['passive','Nâng cấp bị động'],['items','Vật phẩm'],['active','Kỹ năng chủ động']]);
  if(st.shop==='ships')h+=['common','rare'].map(r=>{const l=FLEET.filter(t=>t.src==='gold'&&t.rar===r);return l.length?`<h4 class="sec" style="--a:${rc(r)}">${rn(r)}</h4><div class="grid2">${l.map(t=>shipCard(t,1)).join('')}</div>`:''}).join('');
  else if(st.shop==='passive')h+=passives();
  else if(st.shop==='active')h+=`<div class="cards">${SKILLS.filter(s=>!s.gacha).map(skillCard).join('')}</div>`;
  else h+=`<p class="sub">Bật “Mang vào trận” để dùng 1 món ở trận kế tiếp.</p><div class="cards">${ITEMS.map(it=>{const n=M().items[it.id]||0,ar=M().armed[it.id];return`<div class="sc item${ar?' equipped':''}" style="--a:${PCOLS[it.id]}">${hex(PIC[it.id],PCOLS[it.id])}<div class="tx"><b>${it.n}</b><small>${it.d}</small><div class="pips">${Array.from({length:9},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div></div><div class="ax">${btn('item',G$(it.price),{v:it.id,off:M().gold<it.price||n>=9,cls:'gold'})}${btn('arm',ar?ICON('check')+'Mang vào trận':'Mang vào trận',{v:it.id,off:!n,cls:ar?'on':'ghost'})}</div></div>`}).join('')}</div>`;
  return h},
skills(){const f=st.sk;let h=seg('sk',[['all','Tất cả'],...Object.entries(CATS).map(([k,v])=>[k,v[0]]),['passive','Bị động']]);
  const L=M().loadout;
  if(f==='passive')return h+passives();
  h=`<div class="slots">${[0].map(i=>{const s=SKILLBY[L[i]];return s?`<button type="button" class="slot" style="--sc:${SKCOL[s.id]}" data-a="eq" data-v="${s.id}" title="Bấm để gỡ">${hex(s.id,SKCOL[s.id],'xl')}<b>${s.n}</b><small>Phím 1 · bấm để gỡ</small></button>`:`<div class="slot empty"><span class="hex xl"></span><b>Ô kỹ năng</b><small>Đang trống</small></div>`}).join('')}</div>`+h;
  return h+Object.entries(CATS).filter(([k])=>f==='all'||f===k).map(([k,[n,ids]])=>`<h4 class="sec">${n}</h4><div class="cards">${ids.map(i=>skillCard(SKILLBY[i])).join('')}</div>`).join('')},
gacha(){const b=st.banner,p=M().pity[b];
  let h=seg('banner',[['ships','Astral Fleet · Phi thuyền'],['skills','Skill Archive · Kỹ năng']])+seg('gsub',[['main','Quay'],['pool','Vật phẩm trong banner'],['history','Lịch sử'],['exchange','Đổi Shard']]);
  if(st.gsub==='main'){
    h+=`<div class="banner ${b}"><div class="bhead"><h3>${b==='ships'?'ASTRAL FLEET':'SKILL ARCHIVE'}</h3><p>${b==='ships'?FLEET.filter(t=>t.src==='gacha').length+' phi thuyền chỉ có ở Gacha':SKILLS.filter(s=>s.gacha).length+' kỹ năng chủ động đặc biệt'}</p></div><canvas id="capsule" width="600" height="250"></canvas>
    <div class="pulls">${btn('pull',`<span>Quay 1 lần</span><small>${C$(BAL.cost1)}</small>`,{v:1,off:M().crystal<BAL.cost1,cls:'pull'})}${btn('pull',`<span>Quay 10 lần</span><small>${C$(BAL.cost10)}</small>`,{v:10,off:M().crystal<BAL.cost10,cls:'pull ten'})}</div>
    ${M().crystal<BAL.cost1?'<p class="warn">Chưa đủ Tinh Thạch. Kiếm thêm ở Thành tựu, Nhiệm vụ, Boss, Unit và leo rank.</p>':''}</div>
    <div class="odds"><h4>Tỷ lệ mỗi lượt</h4><div class="bar100">${RORD.slice(1).map(r=>`<i style="flex:${BAL.rates[r]};background:${rc(r)}"></i>`).join('')}</div>
      <div class="rates">${RORD.slice(1).reverse().map(r=>`<div class="rate" style="--a:${rc(r)}"><b>${BAL.rates[r]}%</b><span>${rn(r)}</span></div>`).join('')}</div>
      <h4>Bảo hiểm</h4><div class="pities">${[['celestial','c','Celestial'],['legendary','l','Legendary trở lên'],['mythic','m','Mythic trở lên']].map(([r,k,n])=>`<div class="pity" style="--a:${rc(r)}"><div><span>${n}</span><b>${p[k]||0} / ${BAL.pity[r]}</b></div>${prog(p[k]||0,BAL.pity[r])}<small>Chắc chắn nhận trong ${BAL.pity[r]-(p[k]||0)} lượt nữa</small></div>`).join('')}</div>
      <p class="sub">Bộ đếm Celestial đặt lại mỗi khi bạn nhận được một vật phẩm Celestial. Mỗi banner đếm riêng.</p></div>`}
  else if(st.gsub==='pool')h+=RORD.slice(1).reverse().map(r=>{const pool=ECO.poolOf(b,r);return`<h4 class="sec" style="--a:${rc(r)}">${rn(r)} · ${BAL.rates[r]}% chia đều cho ${pool.length} món (${(BAL.rates[r]/pool.length).toFixed(2)}% mỗi món)</h4><div class="${b==='ships'?'grid2':'cards'}">${pool.map(x=>b==='ships'?shipCard(x,1):skillCard(x)).join('')}</div>`}).join('');
  else if(st.gsub==='history'){const H=M().history.filter(x=>x.b===b);h+=H.length?`<div class="hist">${H.map(x=>`<div style="--a:${rc(x.rar)}"><i></i><b>${esc(x.n)}</b><span>${rn(x.rar)}</span><span>${x.dup?'Trùng → +'+x.shard+' Shard':'MỚI'}</span><small>${new Date(x.at).toLocaleString('vi-VN')}</small></div>`).join('')}</div>`:'<p class="sub">Chưa có lượt quay nào ở banner này.</p>'}
  else{const items=(b==='ships'?FLEET.filter(t=>t.src==='gacha'):SKILLS.filter(s=>s.gacha)).filter(t=>BAL.exchange[t.rar]);
    h+=`<p class="sub">Vật phẩm trùng được đổi thành Astral Shard (Rare ${BAL.dupe.rare} · Epic ${BAL.dupe.epic} · Legendary ${BAL.dupe.legendary} · Mythic ${BAL.dupe.mythic} · Celestial ${BAL.dupe.celestial}). Dùng Shard để đổi món chưa có hoặc nâng cấp kỹ năng Gacha. Vật phẩm Celestial chỉ nhận được khi quay.</p><div class="cards">${items.map(t=>{const own=b==='ships'?ECO.ownsShip(t.id):!!M().skills[t.id],c=BAL.exchange[t.rar];return`<div class="sc mini" style="--a:${rc(t.rar)}">${b==='ships'?`<img class="thumb" src="${SPRD[t.id]}" alt="">`:hex(t.id,SKCOL[t.id])}<div class="tx"><b>${t.n}</b><small style="color:${rc(t.rar)}">${rn(t.rar)}</small></div><div class="ax">${own?'<span class="st own">Đã sở hữu</span>':btn(b==='ships'?'xship':'xskill',S$(c),{v:t.id,off:M().shard<c})}</div></div>`}).join('')}</div>`}
  return h},
ach(){const done=ACHS.filter(a=>M().ach[a.id]),n=done.length,ready=done.filter(a=>!M().ach[a.id].claimed).length;
  const list=ACHS.filter(a=>st.ag==='all'||a.group===st.ag||(st.ag==='done'&&M().ach[a.id])||(st.ag==='todo'&&!M().ach[a.id]))
    .sort((a,b)=>{const k=x=>{const s=M().ach[x.id];return s?(s.claimed?2:0):1};return k(a)-k(b)});
  return`<div class="summary">${ringPct(n/ACHS.length,n+'/'+ACHS.length+' hoàn thành','#ffc857')}<div><h3>${ready?ready+' phần thưởng đang chờ':'Tiếp tục chinh phục'}</h3><p class="sub">Còn ${ACHS.length-n} thành tựu chưa mở.</p>${btn('claimall','Nhận tất cả ('+ready+')',{off:!ready,cls:'gold big'})}</div></div>
  ${seg('ag',[['all','Tất cả'],['done','Đã xong'],['todo','Chưa xong'],...Object.entries(AGROUPS)])}
  <div class="cards">${list.map(a=>{const s=M().ach[a.id],hide=a.secret&&!s,v=Math.min(a.goal,ECO.stat(a.stat));
    return`<div class="sc ach${s?' done':''}${s&&!s.claimed?' ready':''}" style="--a:${rc(a.rar)}">${medal(hide?'lock':AIC[a.group]||'star',rc(a.rar),s?'got':'')}<div class="tx"><b>${hide?'Thành tựu bí mật':a.n}</b><small>${hide?'Mở khoá để xem nội dung.':a.d}</small>${hide?'':prog(s?a.goal:v,a.goal)+`<small>${fmt(s?a.goal:v)}/${fmt(a.goal)} · ${rn(a.rar)}</small>`}</div><div class="ax"><span class="rw">${hide?'???':(a.gold?G$(a.gold):'')+(a.crystal?C$(a.crystal):'')}</span>${s?(s.claimed?`<span class="st own">${ICON('check')}Đã nhận</span>`:btn('claim','Nhận thưởng',{v:a.id,cls:'gold'})):''}</div></div>`}).join('')}</div>`},
codex:()=>CODEX.view(),
quest(){const got=M().login>=ECO.today();
  const qcards=(kind,q)=>{const c=ECO.chest(kind),ready=!c.claimed&&c.n>=c.all;return`<div class="cards">${q.map(x=>`<div class="sc${x.p>=x.goal&&!x.claimed?' ready':''}" style="--a:${kind==='daily'?'#6fe7ff':'#ff8fd8'}">${medal('target',kind==='daily'?'#6fe7ff':'#ff8fd8',x.p>=x.goal?'got':'')}<div class="tx"><b>${x.n}</b>${prog(x.p,x.goal)}<small>${x.p}/${x.goal}</small></div><div class="ax"><span class="rw">${G$(x.gold)}${C$(x.crystal)}</span>${x.claimed?`<span class="st own">${ICON('check')}Đã nhận</span>`:btn(kind==='daily'?'quest':'wquest','Nhận',{v:x.i,off:x.p<x.goal,cls:'gold'})}</div></div>`).join('')}
    <div class="sc gift${ready?' ready':''}" style="--a:#ffc857">${medal('gift','#ffc857',c.claimed||ready?'got':'')}<div class="tx"><b>Rương hoàn thành ${kind==='daily'?'ngày':'tuần'}</b>${prog(c.n,c.all)}<small>Nhận thưởng đủ ${c.all} nhiệm vụ (${c.n}/${c.all})</small></div><div class="ax"><span class="rw">${G$(c.gold)}${C$(c.crystal)}</span>${c.claimed?`<span class="st own">${ICON('check')}Đã nhận</span>`:btn('chest','Mở rương',{v:kind,off:!ready,cls:'gold'})}</div></div></div>`};
  const sum=l=>l.reduce((a,x)=>a+x[4],0),total=(sum(DAILY)+QCHEST.daily.crystal)*7+sum(WEEKLY)+QCHEST.weekly.crystal;
  return`<div class="sc gift${got?'':' ready'}" style="--a:#ffc857">${medal('gift','#ffc857',got?'':'got')}<div class="tx"><b>Quà đăng nhập hôm nay</b><small class="rw">${G$(BAL.login.gold)}${C$(ECO.crystalBonus(BAL.login.crystal))}</small></div><div class="ax">${got?`<span class="st own">${ICON('check')}Đã nhận</span>`:btn('login','Nhận quà',{cls:'gold big'})}</div></div>
  <p class="sub">Làm hết nhiệm vụ: ${fmt(total)} Tinh Thạch mỗi tuần.</p>
  <h4 class="sec">Nhiệm vụ ngày · làm mới lúc 0 giờ</h4>${qcards('daily',ECO.daily())}
  <h4 class="sec">Nhiệm vụ tuần · làm mới thứ Hai</h4>${qcards('weekly',ECO.weekly())}
  <h4 class="sec">Cột mốc dài hạn · tự nhận</h4><div class="cards">${BAL.milestones.map(([s,g,c])=>{const n={kills:'Hạ thiên thạch',correct:'Từ đúng',unitWins:'Lượt thắng Unit',bossKills:'Boss đã hạ'}[s],v=Math.min(g,ECO.stat(s)),d=M().miles[s+g];return`<div class="sc mini${d?' done':''}" style="--a:#c08cff">${medal(d?'check':'up','#c08cff',d?'got':'')}<div class="tx"><b>${n}: ${fmt(g)}</b>${prog(v,g)}<small>${fmt(v)}/${fmt(g)}</small></div><div class="ax"><span class="rw">${C$(c)}</span></div></div>`}).join('')}</div>
  <p class="sub">Mỗi rank mới: +${BAL.rankCrystal} Tinh Thạch và phi thuyền rank. Boss: +${BAL.bossFirst} Tinh Thạch lần hạ đầu mỗi boss ở mỗi độ khó; độ Khó hạ lại +${BAL.bossHardRepeat} (tối đa ${BAL.bossHardDaily} lần/ngày). Hoàn thành Unit lần đầu: +${BAL.unitFirst.gold} vàng +${BAL.unitFirst.crystal} Tinh Thạch.</p>`}};
function passives(){return`<div class="cards">${PASSIVES.map(p=>{const l=ECO.lv(p.id),c=PCOST[l],col=PCOLS[p.id];return`<div class="sc${l?'':' locked'}" data-card="${p.id}" style="--a:${col}">${hex(PIC[p.id],col)}<div class="tx"><b>${p.n} <em>Cấp ${l}/5</em></b><small>Hiện tại: ${l?p.d(l):'chưa mở khoá'}</small>${l<5?`<small class="next">Cấp ${l+1}: ${p.d(l+1)}</small>`:''}<div class="pips">${PCOST.map((_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div></div><div class="ax">${l<5?btn('passive',ICON('up')+(l?'Nâng cấp ':'Mở khoá ')+G$(c),{v:p.id,off:M().gold<c,cls:'gold upg'}):'<span class="st on">Tối đa</span>'}</div></div>`}).join('')}</div>`}
function skillCard(s){const l=M().skills[s.id]||0,eq=M().loadout.includes(s.id),up=ECO.upCost(s);
  const how=s.gacha?'Gacha Skill Archive'+(BAL.exchange[s.rar]?' hoặc đổi Shard':' · chỉ nhận khi quay'):s.price?'Mua bằng '+fmt(s.price)+' vàng':'Có sẵn';
  return`<div class="sc skill${l?'':' locked'}${eq?' equipped':''}" data-card="${s.id}" style="--a:${rc(s.rar)}">${hex(s.id,SKCOL[s.id])}<div class="tx"><b>${s.n}</b><div class="rline"><span class="tag">${rn(s.rar)}</span><div class="pips">${[0,1,2].map(i=>`<i class="${i<l?'on':''}"></i>`).join('')}</div><em>${l?'Cấp '+l+'/3':'Chưa mở'}</em></div><small>${s.d}</small>
    <div class="nums"><span>Hồi <b>${Math.round(l?ABL.cdOf(s.id):s.cd)}s</b></span><span>Tác dụng <b>${s.dur?(l?ABL.durOf(s.id):s.dur).toFixed(1)+'s':'tức thì'}</b></span></div>${l?'':`<small class="how">${how}</small>`}</div>
    <div class="ax">${l?btn('eq',eq?ICON('check')+'Đang trang bị':'Trang bị',{v:s.id,cls:eq?'on':'ghost',off:false})+(up?btn('up',ICON('up')+'Nâng cấp '+(up.cur==='gold'?G$(up.n):S$(up.n)),{v:s.id,off:M()[up.cur]<up.n,cls:'gold upg'}):'<span class="st on">Cấp tối đa</span>')
    :s.gacha?btn('go','Đến Gacha',{v:'skills'}):btn('buyskill',G$(s.price),{v:s.id,off:M().gold<s.price,cls:'gold'})}</div></div>`}
// hiệu ứng nâng cấp / mở khoá thành công
function celebrate(id){const c=root.querySelector(`[data-card="${id}"]`);if(!c)return;c.classList.add('boost');
  const f=document.createElement('div');f.className='spark';f.innerHTML=Array.from({length:14},(_,i)=>`<i style="--an:${i*26}deg;--d:${40+(i%3)*18}px"></i>`).join('')+'<b>▲ THÀNH CÔNG</b>';c.appendChild(f);setTimeout(()=>{f.remove();c.classList.remove('boost')},1100)}
// ---- khung ----
function refresh(){
  document.querySelectorAll('[data-w]').forEach(e=>e.textContent=fmt(M()[e.dataset.w]));
  const ready=Object.values(M().ach).filter(a=>!a.claimed).length,q=ECO.questReady()+(M().login>=ECO.today()?0:1);
  document.querySelector('#bAch em').textContent=ready||'';document.querySelector('#bQuest em').textContent=q||''}
function render(keep){
  if(root.hidden)return;const sc=root.querySelector('.mbody'),y=keep&&sc?sc.scrollTop:0;
  const name=TABS.find(t=>t[0]===st.tab)[2];
  root.innerHTML=`<header><button type="button" class="mb back" data-a="close">${ICON('back')}<span>Menu</span></button><h2>${name}</h2><div class="cur"><span title="Vàng">${coin('gold')}<b data-w="gold"></b></span><span title="Tinh Thạch">${coin('crystal')}<b data-w="crystal"></b></span><span title="Astral Shard">${coin('shard')}<b data-w="shard"></b></span></div></header>
  <main class="mbody t-${st.tab}">${VIEW[st.tab]()}</main><nav class="tabs">${TABS.map(([k,i,n])=>`<button type="button" data-a="go" data-v="${k}" class="${st.tab===k?'on':''}">${ICON(i)}<span>${n}</span></button>`).join('')}</nav>`;
  root.querySelector('.mbody').scrollTop=y;refresh();if(st.tab==='codex')CODEX.mount(root);
  const t=root.querySelector('.tabs .on');if(t)t.parentNode.scrollLeft=t.offsetLeft-t.parentNode.clientWidth/2+t.clientWidth/2}
function open(tab){closeDetail();if(tab!==st.tab||root.hidden)st.sel=SV.ship;st.tab=tab;root.hidden=false;document.body.classList.add('meta-on');ECO.check();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(stageLoop)}
function close(){closeDetail();cancelAnimationFrame(raf);stages.clear();root.hidden=true;root.innerHTML='';document.body.classList.remove('meta-on');MENU.shipShow();refresh()}
// ---- cửa sổ chi tiết (Cửa hàng, danh sách vật phẩm Gacha) ----
let dlg=null;
function closeDetail(){if(dlg)dlg.remove();dlg=null;stages.delete('dlg')}
function detail(id){closeDetail();st.detail=id;
  dlg=document.createElement('div');dlg.className='dlg';dlg.setAttribute('role','dialog');document.body.appendChild(dlg);
  dlg.paint=()=>{dlg.innerHTML=`<div class="modal"><button type="button" class="x" data-a="x" aria-label="Đóng">${ICON('close')}</button>${showcase(id)}</div>`};
  dlg.paint();cancelAnimationFrame(raf);raf=requestAnimationFrame(stageLoop)}
// sau khi mua / trang bị: vẽ lại và bùng sáng trên sân khấu
function after(){if(dlg)dlg.paint();render(true);const s=stages.get(dlg?'dlg':'main');if(s)s.burst(performance.now()/1000)}
// ---- gacha: hoạt cảnh rồi tới bảng kết quả ----
function show(res){
  GCINE.play(res,()=>{
    const best=res.reduce((a,r)=>RORD.indexOf(r.rar)>RORD.indexOf(a)?r.rar:a,'rare');
    const o=document.createElement('div');o.className='dlg gx r-'+best;o.style.setProperty('--a',rc(best));
    o.innerHTML=`<div class="gres"><h3>Phần thưởng</h3><div class="gcards n${res.length}">${res.map((r,i)=>`<div class="gc r-${r.rar}" style="--a:${rc(r.rar)};--d:${i*.09}s"><span class="tag">${rn(r.rar)}</span>${r.b==='skills'?hex(r.id,SKCOL[r.id]):`<img src="${SPRD[r.id]}" alt="">`}<b>${r.n}</b><small class="${r.dup?'dup':'new'}">${r.dup?'Trùng · +'+r.shard+' '+coin('shard'):'MỚI'}</small></div>`).join('')}</div><button type="button" class="mb gold big" data-a="x">Tiếp tục</button></div>`;
    document.body.appendChild(o);SFX.play(RORD.indexOf(best)>=3?'upgrade':'gacha_item')})}
// ---- thông báo mở khoá ----
let queued=0;
function pop(html,cls){const d=document.createElement('div');d.className='pop '+(cls||'');d.innerHTML=html;pops.appendChild(d);while(pops.children.length>3)pops.firstChild.remove();setTimeout(()=>d.remove(),4200)}
ECO.notify=(k,x)=>{if(playing&&G){G.toast={t:k==='ach'?'★ Thành tựu: '+(x.n):x,l:2.6};return}if(k==='ach')pop(`<span>${ICON(AIC[x.group]||"star")}</span><div><small>Mở khoá thành tựu</small><b>${x.n}</b></div>`,'r-'+x.rar);else pop(`<span>${ICON("gacha")}</span><div><b>${x}</b></div>`);queueMicrotask(refresh)};
// ---- sự kiện ----
const ACT={
  close,x:(v,el)=>{const d=el.closest('.dlg');if(d===dlg)closeDetail();else d.remove();render(true)},
  go:v=>{if(v==='skills'&&dlg==null&&st.tab==='skills'){st.tab='gacha';st.banner='skills';st.gsub='main';render();return}if(v==='gacha'){st.banner='ships';st.gsub='main'}closeDetail();if(root.hidden)open(v);else{if(v==='hangar')st.sel=SV.ship;st.tab=v;render()}},
  set:(v,el)=>{st[el.dataset.k]=v;render(true)},detail:v=>detail(v),rank:()=>{close();MENU.rankOpen()},
  pick:v=>{st.sel=v;render(true);const m=root.querySelector('.mbody');m.scrollTo({top:0,behavior:'smooth'})},
  fire:(v,el)=>{const s=stages.get(el.closest('.dlg')?'dlg':'main');if(s)s.fire(performance.now()/1000)},
  equip:v=>{if(ECO.equipShip(v)){SFX.play('sk_shield');MENU.shipShow();after()}},
  buyship:v=>{if(ECO.buyShip(v)){SFX.play('upgrade');after()}},
  xship:v=>{if(ECO.exchangeShip(v)){SFX.play('upgrade');after()}},
  xskill:v=>{if(ECO.exchangeSkill(v))SFX.play('upgrade');render(true)},
  passive:v=>{if(ECO.buyPassive(v)){SFX.play('upgrade');render(true);celebrate(v)}},
  buyskill:v=>{if(ECO.buySkill(v)){SFX.play('upgrade');render(true);celebrate(v)}},
  up:v=>{if(ECO.upSkill(v)){SFX.play('upgrade');render(true);celebrate(v)}},
  eq:v=>{ECO.toggleSkill(v);render(true)},item:v=>{ECO.buyItem(v);render(true)},arm:v=>{ECO.armItem(v);render(true)},
  pull:v=>{if(GCINE.current)return;const r=ECO.pull(st.banner,+v);if(r){render(true);show(r)}},
  claim:v=>{if(ECO.claim(v))SFX.play('upgrade');render(true)},claimall:()=>{ACHS.forEach(a=>ECO.claim(a.id));SFX.play('upgrade');render(true)},
  quest:v=>{ECO.claimDaily(+v);SFX.play('upgrade');render(true)},wquest:v=>{ECO.claimWeekly(+v);SFX.play('upgrade');render(true)},chest:v=>{ECO.claimChest(v);SFX.play('upgrade');render(true)},login:()=>{if(ECO.claimLogin())SFX.play('upgrade');render(true)}};
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){open(g.dataset.go);return}
  const b=e.target.closest('[data-a]');if(b&&!b.disabled&&ACT[b.dataset.a])ACT[b.dataset.a](b.dataset.v,b);
  else if(e.target===dlg){closeDetail()}});
document.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.hero[data-go]')){e.preventDefault();open(e.target.dataset.go);return}
  if(e.key!=='Escape')return;if(GCINE.current){GCINE.stop();return}const g=document.querySelector('.dlg.gx');if(g){g.remove();render(true)}else if(dlg)closeDetail();else if(!root.hidden)close()});
{const f=MENU.show;MENU.show=function(){f();MENU.shipShow();ECO.check();refresh()}}
addEventListener('load',()=>{ECO.check();refresh()});
return{open,close,refresh,render,detail,st}})();
