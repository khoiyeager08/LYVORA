// ===== Điểm yếu (Smart Weakness): độ chính xác theo từng ô Unit x dạng bài =====
const WMIN=5,WLOW=60,WHI=85;   // tối thiểu 5 câu đã làm mới đánh giá; <60% cần ôn, ≥85% vững
function wkStats(){
 const ks=Object.keys(K);
 return UN.map((_,u)=>ks.map(k=>{const ids=pool(u+1,k);let r=0,w=0;
  ids.forEach(i=>{const x=D.r[KEY[i]];if(x){r+=x[0];w+=x[1]}});
  const n=r+w;return{u:u+1,k,ids,r,w,n,p:n?Math.round(r*100/n):null,ok:n>=WMIN}}))}
const wkRank=a=>a.flat().filter(c=>c.ok).sort((x,y)=>x.p-y.p||y.w-x.w);
const wkCol=p=>p<WLOW?`color-mix(in srgb,var(--wm) ${Math.round(p*100/WLOW)}%,var(--no))`:p<WHI?`color-mix(in srgb,var(--ok) ${Math.round((p-WLOW)*100/(WHI-WLOW))}%,var(--wm))`:"var(--ok)";
const wkInt=p=>p>=WHI?16:Math.round(24+(WHI-p)*.55);   // độ đậm nền (%): 0% đúng ≈ 71, 60% ≈ 38, 85%+ ≈ 16
const wkLv=p=>p<WLOW?"Cần ôn":p<WHI?"Khá":"Vững";
function wkGo(u,k){   // 10 câu của ô đó, ưu tiên câu từng làm sai
 if(k=="p"){start(rdWeak(u,2),"prac",0,0,{t:"Luyện điểm yếu",s:"Unit "+u+" · "+K[k]});return}   // đọc hiểu: luyện trọn bài
 const ids=sh(pool(u,k)).sort((a,b)=>((D.r[KEY[b]]||[0,0])[1])-((D.r[KEY[a]]||[0,0])[1]));
 start(ids.slice(0,10),"prac",10,0,{t:"Luyện điểm yếu",s:"Unit "+u+" · "+K[k]})}
function wkStrip(){
 const c=wkRank(wkStats())[0];if(!c||c.p>=WHI)return"";
 return `<div class="c wk-strip hc" style="--h:355"><div><b>Điểm cần ôn: Unit ${c.u} · ${K[c.k]}</b><span class="mut"> ${c.p}% đúng (${c.r}/${c.n})</span></div>
 <div class="acts" style="margin:0"><button class="b" onclick="wkGo(${c.u},'${c.k}')">Luyện ngay</button><button class="b ghost" onclick="nav('weak')">Xem phân tích</button></div></div>`}
function wkGoK(k){if(k=="p"){start(rdWeak(0,2),"prac",0,0,{t:"Luyện điểm yếu",s:K[k]});return}const ids=sh(pool(0,k)).sort((a,b)=>((D.r[KEY[b]]||[0,0])[1])-((D.r[KEY[a]]||[0,0])[1]));start(ids.slice(0,10),"prac",10,0,{t:"Luyện điểm yếu",s:K[k]})}
function weak(){
 const st=wkStats(),rk=wkRank(st),total=st.flat().reduce((a,c)=>a+c.n,0),wr=vWrong();
 const w=rk[0],wa=wkAgg(st).filter(a=>a.ok).sort((x,y)=>x.p-y.p)[0];
 let ban;
 if(!w&&wa)ban=`<div class="lb hc" style="--h:${wa.p<WHI?355:150}"><span class="bn">${wa.p<WHI?"🎯":"🌟"}</span><div><div class="us">Dạng bài cần ôn nhất</div><h2>${K[wa.k]}</h2><div>${wa.p}% đúng (${wa.r}/${wa.n} lượt) · ${wkLv(wa.p)}</div></div><div class="st"><button class="b ghost" onclick="wkGoK('${wa.k}')">${wa.k=="p"?"Luyện 2 bài đọc":"Luyện dạng này (10 câu)"}</button></div></div>`;
 else if(!w)ban=`<div class="lb hc" style="--h:250"><span class="bn">🎯</span><div><div class="us">Chưa đủ dữ liệu</div><h2>Làm thêm vài câu để mình phân tích</h2><div>Đã làm ${total} lượt. Cần ít nhất ${WMIN} lượt trong cùng một dạng bài thì biểu đồ mới được vẽ.</div></div><div class="st"><button class="b ghost" onclick="nav('home')">Đi luyện tập</button></div></div>`;
 else ban=`<div class="lb hc" style="--h:${w.p<WHI?355:150}"><span class="bn">${w.p<WHI?"🎯":"🌟"}</span><div><div class="us">${w.p<WHI?"Điểm cần ôn nhất":"Chưa có điểm yếu rõ rệt, ô thấp nhất"}</div><h2>Unit ${w.u} · ${K[w.k]}</h2><div>${w.p}% đúng (${w.r}/${w.n} lượt) · ${wkLv(w.p)}</div></div><div class="st"><button class="b ghost" onclick="wkGo(${w.u},'${w.k}')">${w.k=="p"?"Luyện 2 bài đọc":"Luyện điểm yếu (10 câu)"}</button></div></div>`;
 const ks=Object.keys(K);
 const cell=c=>{
  if(!c.ids.length)return `<button class="wk-c no" disabled aria-label="Unit ${c.u}, ${K[c.k]}: không có câu hỏi"><span class="wk-k">${K[c.k]}</span><b>–</b><small>không có câu</small></button>`;
  const lab=`Unit ${c.u}, ${K[c.k]}: `+(c.n?`${c.p}% đúng, ${c.r} trên ${c.n} lượt. ${c.ok?wkLv(c.p):"Chưa đủ dữ liệu"}`:"chưa làm");
  if(!c.ok)return `<button class="wk-c na" onclick="wkGo(${c.u},'${c.k}')" aria-label="${lab}. Bấm để luyện"><span class="wk-k">${K[c.k]}</span><b>${c.n?c.p+"%":"–"}</b><small>${c.n}/${WMIN} lượt · chưa đủ</small></button>`;
  return `<button class="wk-c ${c.p<WLOW?"bad":""}" style="--cc:${wkCol(c.p)};--bi:${wkInt(c.p)}%" onclick="wkGo(${c.u},'${c.k}')" aria-label="${lab}. Bấm để luyện"><span class="wk-k">${K[c.k]}</span><b>${c.p}%</b><small>${c.r}/${c.n} · ${wkLv(c.p)}</small></button>`};
 const map=`<div class="wk"><div class="wk-h"><span></span>${ks.map(k=>`<span>${K[k]}</span>`).join("")}</div>
 ${st.map((row,u)=>`<div class="wk-r hc" style="--h:${UH[u]}"><div class="wk-u"><b class="un">${u+1}</b><span>${UN[u]}</span></div>${row.map(cell).join("")}</div>`).join("")}</div>`;
 const dot=c=>`<span class="wk-d" style="background:${c}"></span>`;
 const legend=`<div class="legend"><span>${dot("var(--no)")}Cần ôn (dưới ${WLOW}%)</span><span>${dot("var(--wm)")}Khá (từ ${WLOW}%)</span><span>${dot("var(--ok)")}Vững (từ ${WHI}%)</span><span>${dot("var(--mut)")}Chưa đủ dữ liệu (dưới ${WMIN} lượt)</span><span>Càng sai nhiều thì màu càng đỏ và đậm. Bấm vào một ô để luyện 10 câu (hoặc 2 bài đọc) của ô đó.</span></div>`;
 const li=(c,b)=>`<div class="wk-li"><span>Unit ${c.u} · ${K[c.k]}</span><b>${c.p}%</b>${b?`<button class="lk" onclick="wkGo(${c.u},'${c.k}')">Luyện</button>`:""}</div>`;
 const weak3=rk.filter(c=>c.p<WHI).slice(0,3),best3=[...rk].reverse().filter(c=>c.p>=WLOW).slice(0,3);
 const sum=rk.length?`<div class="cards"><div class="c"><h3>Cần ôn thêm</h3>${weak3.length?weak3.map(c=>li(c,1)).join(""):`<p class="mut" style="margin:0">Chưa có ô nào dưới ${WHI}%.</p>`}</div>
  <div class="c"><h3>Đang làm tốt</h3>${best3.length?best3.map(c=>li(c,0)).join(""):`<p class="mut" style="margin:0">Cố lên, bạn sẽ sớm có ô vững đầu tiên.</p>`}</div></div>`:"";
 const voc=wr.length?`<div class="c wk-strip hc" style="--h:150;margin-top:16px"><div><b>Từ vựng cần luyện lại: ${wr.length} từ</b><span class="mut"> (những từ bạn từng nhập sai)</span></div><button class="b" onclick="nav('voc');vRetry()">Luyện lại từ sai</button></div>`:"";
 WKS=st;WKSEL=wa?"K-"+wa.k:null;
 const init=wa?wkInfoK(wa.k):`<p class="mut" style="margin:0">Làm thêm câu hỏi để biểu đồ hiện hình. Mỗi dạng bài cần ít nhất ${WMIN} lượt. Chạm vào một đỉnh để xem chi tiết.</p>`;
 const tr=st.flat().reduce((x,c)=>x+c.r,0),tp=total?Math.round(tr*100/total):null;
 const sky=`<div class="wk-radar"><div class="wk-rh"><div><h3>Sức mạnh theo dạng bài</h3><p class="wk-sub">Độ chính xác trung bình, mọi Unit</p></div><div class="wk-tot"><b id="wkt" data-v="${tp==null?'':tp}">${tp==null?"–":tp+"%"}</b>${tp==null?"":`<small style="color:${wkCol(tp)}">${wkLv(tp).toUpperCase()}</small>`}</div></div>${wkMap(st)}<p class="wk-cap">Mỗi đỉnh là một dạng bài, đỉnh càng xa tâm thì càng vững. Vòng nét đứt vàng là mốc ${WLOW}% (dưới đó cần ôn), vòng xanh là mốc ${WHI}% (đã vững). Dạng nào chưa đủ ${WMIN} lượt thì chưa được vẽ. Chạm vào một đỉnh để xem chi tiết.</p></div>`;
 return `<div class="wk-t"><h2>Điểm yếu</h2><small>SMART WEAKNESS</small></div>${ban}
 <div class="wk-top">${sky}<div><div class="c wk-pn hc" style="--h:250;margin-top:0"><div id="wkd" aria-live="polite">${init}</div></div><div style="margin-top:14px">${sum}</div></div></div>
 <h3 class="sec" style="margin-top:22px">Bảng chi tiết từng ô</h3>${map}${legend}${voc}`}
