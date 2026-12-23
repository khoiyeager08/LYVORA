// ===== Thời gian học: ô ở thanh trên cùng, bấm vào xem tổng theo ngày / tuần / tháng =====
// D.tm = {"YYYY-MM-DD": {t: số giây, a: {tab: số giây}}}, D.tg = mục tiêu mỗi ngày (phút, 0 = tắt). Dùng chung mọi level, đi theo file sao lưu.
// Chỉ tính khi tab đang hiển thị và có thao tác (chuột, phím, chạm, cuộn) trong 60 giây gần nhất.
D.tm=D.tm||{};if(typeof D.tg!="number")D.tg=15;
const TM_IDLE=60,TM_GOALS=[0,10,15,20,30,45,60];
const TM_ACT={home:"Luyện tập",test:"Thi thử",voc:"Từ vựng",fc:"Flashcard",ref:"Tra cứu",note:"Sổ tay",weak:"Điểm yếu",plan:"Lịch học",hub:"Khác"};
let _tmLast=Date.now(),_tmN=0,_tmDirty=0,_tmTxt="";
const tmDay=i=>{const d=new Date();d.setDate(d.getDate()-i);return dk(d)};
const tmSecs=k=>(D.tm[k]||{}).t||0;
const tmShort=s=>{const m=Math.floor(s/60);return m<60?m+"p":Math.floor(m/60)+"g"+String(m%60).padStart(2,"0")};
const tmLong=s=>{const m=Math.floor(s/60),h=Math.floor(m/60);return h?h+" giờ"+(m%60?" "+m%60+" phút":""):m?m+" phút":s?"dưới 1 phút":"0 phút"};
function tmChip(){
 const b=$("tt");if(!b)return;
 const td=tmSecs(tmDay(0)),txt=tmShort(td),ok=D.tg&&td>=D.tg*60;
 if(txt+ok==_tmTxt)return;_tmTxt=txt+ok;
 $("ttv").textContent=txt;b.classList.toggle("ok",!!ok);
 b.setAttribute("aria-label","Thời gian học hôm nay: "+tmLong(td)+". Bấm để xem chi tiết")}
function tmFlush(){if(_tmDirty){_tmDirty=0;_tmN=0;save()}}
function tmTick(){
 if(V=="game"||document.hidden||Date.now()-_tmLast>TM_IDLE*1e3)return;   // giờ chơi game không tính là giờ học
 const k=tmDay(0),d=D.tm[k]||(D.tm[k]={t:0,a:{}}),v=TM_ACT[V]?V:"hub";
 d.t++;d.a=d.a||{};d.a[v]=(d.a[v]||0)+1;_tmDirty=1;
 if(typeof pfTime=="function")pfTime(d.t);
 if(++_tmN>=20)tmFlush();
 tmChip();
 if($("tmst")&&_tmN%15==0)$("tmst").innerHTML=tmStats()}
["pointerdown","pointermove","keydown","scroll","touchstart","wheel"].forEach(e=>addEventListener(e,()=>{_tmLast=Date.now()},{passive:true,capture:true}));
addEventListener("visibilitychange",()=>{if(document.hidden)tmFlush();else _tmLast=Date.now()});
addEventListener("pagehide",tmFlush);
setInterval(tmTick,1000);
function tmStats(){
 const g=D.tg*60,td=tmSecs(tmDay(0)),wd=(new Date().getDay()+6)%7,md=new Date().getDate();   // tuần tính từ thứ Hai
 const sum=(a,b)=>{let s=0;for(let i=a;i<=b;i++)s+=tmSecs(tmDay(i));return s};
 const wk=sum(0,wd),lw=sum(wd+1,wd+7),mo=sum(0,md-1),all=Object.values(D.tm).reduce((s,x)=>s+(x.t||0),0),days=Object.values(D.tm).filter(x=>x.t>0).length;
 const nm=["CN","T2","T3","T4","T5","T6","T7"],vals=[],lab=[];
 for(let i=6;i>=0;i--){vals.push(tmSecs(tmDay(i)));const d=new Date();d.setDate(d.getDate()-i);lab.push(i?nm[d.getDay()]:"Nay")}
 const mx=Math.max(...vals,g,60),ac={};
 for(let i=0;i<=wd;i++){const a=(D.tm[tmDay(i)]||{}).a||{};Object.entries(a).forEach(([k,v])=>ac[k]=(ac[k]||0)+v)}
 const al=Object.entries(ac).sort((a,b)=>b[1]-a[1]),at=al.reduce((s,x)=>s+x[1],0)||1;
 const p=g?Math.min(1,td/g):0,c=2*Math.PI*34;
 const ring=g?`<svg class="tm-ring" viewBox="0 0 80 80" role="img" aria-label="Đã đạt ${Math.round(p*100)}% mục tiêu hôm nay"><circle cx="40" cy="40" r="34" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke="${p>=1?"var(--ok)":"var(--pri)"}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 40 40)"/><text x="40" y="45" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">${Math.round(p*100)}%</text></svg>`:"";
 const sub=!g?"Chưa đặt mục tiêu mỗi ngày":td>=g?"Đã đạt mục tiêu hôm nay":"Mục tiêu "+g/60+" phút, còn "+tmLong(g-td);
 return `<div class="tm-top">${ring}<div><small class="mut">Hôm nay</small><div class="tm-big">${tmLong(td)}</div><small class="mut">${sub}</small></div></div>
 <div class="tm-grid"><div class="tm-c"><small>Tuần này</small><b>${tmLong(wk)}</b></div><div class="tm-c"><small>Tuần trước</small><b>${tmLong(lw)}</b></div><div class="tm-c"><small>Tháng này</small><b>${tmLong(mo)}</b></div><div class="tm-c"><small>Tất cả</small><b>${tmLong(all)}</b></div></div>
 <p class="mut tm-avg">${days?`Đã học ${days} ngày, trung bình ${tmLong(Math.round(all/days))} mỗi ngày học.`:"Chưa có dữ liệu. Thời gian sẽ được tính khi bạn học."}</p>
 <h3 class="sub">7 ngày gần nhất</h3>
 <div class="tm-chart" role="img" aria-label="Thời gian học 7 ngày gần nhất: ${vals.map((v,i)=>lab[i]+" "+tmLong(v)).join(", ")}">${g?`<i class="tm-goal" style="bottom:${(g/mx*100).toFixed(1)}%" title="Mục tiêu"></i>`:""}${vals.map((v,i)=>`<div class="tm-col ${i==6?"on":""}" title="${lab[i]}: ${tmLong(v)}"><span class="tm-v">${v?tmShort(v):""}</span><div class="tm-bar" style="height:${(v/mx*100).toFixed(1)}%"></div></div>`).join("")}</div>
 <div class="tm-lb">${lab.map((l,i)=>`<span class="${i==6?"on":""}">${l}</span>`).join("")}</div>
 ${al.length?`<h3 class="sub">Tuần này chia theo hoạt động</h3>${al.slice(0,6).map(([k,v])=>`<div class="tm-r"><span>${TM_ACT[k]||"Khác"}</span><div class="tm-t"><i style="width:${Math.max(3,Math.round(v*100/at))}%"></i></div><em>${tmLong(v)}</em></div>`).join("")}`:""}`}
function tmOpen(){
 if($("md")&&!$("md").hidden&&!$("tmst"))return;
 tmFlush();const m=$("md");m.hidden=false;
 m.innerHTML=`<div class="mc wide tm"><button class="mc-x" aria-label="Đóng" onclick="$('md').hidden=true">✕</button><h2>Thời gian học</h2><div id="tmst">${tmStats()}</div>
 <h3 class="sub">Mục tiêu mỗi ngày</h3>
 <div class="pills">${TM_GOALS.map(g=>`<button class="hc ${D.tg==g?"on":""}" style="--h:150" aria-pressed="${D.tg==g}" onclick="tmGoal(${g})">${g?g+" phút":"Tắt"}</button>`).join("")}</div>
 <p class="mut" style="font-size:.84rem;margin:8px 0 4px">Chỉ tính khi bạn đang mở trang và có thao tác trong vòng 60 giây gần nhất, nên để máy đó đi chỗ khác sẽ không bị tính.</p>
 <button class="lk" onclick="$('md').hidden=true">Đóng</button></div>`}
function tmGoal(g){D.tg=g;save();_tmTxt="";tmChip();tmOpen()}
tmChip();
