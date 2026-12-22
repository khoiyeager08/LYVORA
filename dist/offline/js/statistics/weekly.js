// ===== Tổng kết tuần: dải thu gọn ở trang chủ, hiện Thứ Hai–Thứ Tư, đóng thì nhớ đến hết tuần =====
// Dữ liệu: D.tm (giây theo ngày), D.L[n].h (đúng/sai theo ngày), D.hu (đúng/sai theo ngày và Unit, có từ khi thêm tính năng này).
// D.wkc = khóa tuần (ngày Thứ Hai) đã đóng thẻ. Tuần tính từ Thứ Hai, giống trang Thời gian.
const WK_MIN_SECS=15*60,WK_MIN_Q=20,WK_UMIN=10;
let _wkOpen=0;
const wkOff=i=>{const d=new Date();d.setDate(d.getDate()-i);return dk(d)};
const wkMon=()=>wkOff((new Date().getDay()+6)%7);
function wkData(){
 const wd=(new Date().getDay()+6)%7,days=a=>{const o=[];for(let i=a;i<a+7;i++)o.push(wkOff(i));return o};
 const lw=days(wd+1),pw=days(wd+8);
 const secs=ds=>ds.reduce((s,k)=>s+(((D.tm&&D.tm[k])||{}).t||0),0);
 const rw=ds=>{let r=0,w=0;Object.keys(LV).forEach(n=>{const h=(D.L[n]||{}).h||{};ds.forEach(k=>{if(h[k]){r+=h[k][0];w+=h[k][1]}})});return[r,w]};
 const u=ds=>{const o={};ds.forEach(k=>Object.entries((D.hu||{})[k]||{}).forEach(([id,v])=>{const a=o[id]=o[id]||[0,0];a[0]+=v[0];a[1]+=v[1]}));return o};
 const L=rw(lw),P=rw(pw),ul=u(lw),up=u(pw);
 let best=null,most=null;
 Object.entries(ul).forEach(([id,a])=>{const n=a[0]+a[1],[lv,un]=id.split("|");if(!LV[lv]||!LV[lv].ok)return;
  const nm="Unit "+un+" · "+(LV[lv].UN[un-1]||""),acc=a[0]/n;
  if(!most||n>most.n)most={nm,n};
  const b=up[id];if(b&&n>=WK_UMIN&&b[0]+b[1]>=WK_UMIN){const d=acc-b[0]/(b[0]+b[1]);if(d>0&&(!best||d>best.d))best={nm,d,from:Math.round(b[0]*100/(b[0]+b[1])),to:Math.round(acc*100)}}});
 let top=null;lw.forEach(k=>{const s=secs([k]);if(s>0&&(!top||s>top.s))top={s,k}});
 return{ls:secs(lw),ps:secs(pw),lq:L[0]+L[1],pq:P[0]+P[1],la:L[0]+L[1]?L[0]/(L[0]+L[1]):0,pa:P[0]+P[1]?P[0]/(P[0]+P[1]):0,best,most,top};
}
function wkClose(){D.wkc=wkMon();_wkOpen=0;save();render()}
function wkToggle(){_wkOpen=!_wkOpen;render()}
function wkCard(ln){
 if(((new Date().getDay()+6)%7)>2||D.wkc==wkMon())return"";
 const d=wkData();if(d.ls<WK_MIN_SECS&&d.lq<WK_MIN_Q)return"";
 const tp=d.ps>0?Math.round((d.ls-d.ps)*100/d.ps):null,
  dacc=d.pq>=WK_UMIN&&d.lq>=WK_UMIN?Math.round((d.la-d.pa)*100):null,
  sg=v=>(v>0?"+":v<0?"−":"")+Math.abs(v),
  cls=v=>v>0?"up":v<0?"dn":"";
 const chips=`<span class="wkw-c"><small>Thời gian học</small><b>${tmLong(d.ls)}</b>${tp!=null?`<em class="${cls(tp)}">${tp?sg(tp)+"% so với tuần trước":"Bằng tuần trước"}</em>`:`<em>Tuần đầu có dữ liệu</em>`}</span>`
  +`<span class="wkw-c"><small>Độ chính xác</small><b>${d.lq?Math.round(d.la*100)+"%":"–"}</b>${dacc!=null?`<em class="${cls(dacc)}">${dacc?sg(dacc)+" điểm":"Giữ nguyên"}</em>`:`<em>${d.lq} câu</em>`}</span>`;
 let more="";
 if(_wkOpen){
  const ag=hubKinds(ln).filter(a=>a.ok).sort((a,b)=>a.p-b.p)[0],tn=d.top?["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"][new Date(d.top.k+"T00:00").getDay()]:"";
  const rows=[
   d.best?`<li><span>🚀</span><div><b>Unit tiến bộ nhất:</b> ${esc(d.best.nm)}, từ ${d.best.from}% lên ${d.best.to}%.</div></li>`:d.most?`<li><span>📚</span><div><b>Unit luyện nhiều nhất:</b> ${esc(d.most.nm)} (${d.most.n} câu).</div></li>`:"",
   d.top?`<li><span>📅</span><div><b>Ngày học nhiều nhất:</b> ${tn}, ${tmLong(d.top.s)}.</div></li>`:"",
   ag&&ag.p<WHI?`<li><span>🎯</span><div><b>Nên ôn thêm:</b> ${K[ag.k]} (${ag.p}% đúng). <button class="lk" onclick="enter(${ln});wkGoK('${ag.k}')">Luyện ngay</button></div></li>`:""].join("");
  more=`<ul class="wkw-l">${rows||`<li><div class="mut">Chưa có thêm chi tiết cho tuần này.</div></li>`}</ul>`}
 return `<section class="d-card wkw" aria-label="Tổng kết tuần trước"><div class="wkw-r"><div class="wkw-t"><span class="wkw-i">📊</span><b>Tổng kết tuần trước</b></div><div class="wkw-cs">${chips}</div>
  <div class="wkw-a"><button class="lk" aria-expanded="${!!_wkOpen}" onclick="wkToggle()">${_wkOpen?"Thu gọn":"Xem chi tiết"}</button><button class="wkw-x" onclick="wkClose()" aria-label="Đóng tổng kết tuần">✕</button></div></div>${more}</section>`}
