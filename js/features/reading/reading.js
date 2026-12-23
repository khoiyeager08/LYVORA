// ===== Đọc hiểu: chọn bài, khung bài đọc khi làm bài, xem lại sau khi nộp =====
// Dữ liệu ở data/levelN/reading.json, được trải vào ngân hàng câu hỏi trong data-init.js.
const RD_LV={1:["Dễ",150],2:["Vừa",38],3:["Khó",355]};
const RD_KIND={main:"Ý chính",info:"Tìm thông tin",tf:"True / False",word:"Đoán nghĩa từ",fill:"Điền từ",infer:"Suy luận"};
const RD_TIP={main:"Đọc lướt cả bài, để ý câu mở đầu và câu kết. Loại các đáp án chỉ nói về một chi tiết nhỏ.",info:"Tìm từ khóa của câu hỏi trong bài, rồi đọc kỹ câu chứa từ khóa đó.",tf:"Tìm câu nói về ý này trong bài rồi so từng chi tiết: ai, khi nào, bao nhiêu.",word:"Đọc câu đứng trước và đứng sau từ đó để đoán nghĩa.",fill:"Tìm lại ý này trong bài, rồi kiểm tra ngữ pháp của chỗ trống.",infer:"Bài không nói thẳng đáp án. Ghép hai chi tiết trong bài lại với nhau."};
const rdAll=u=>Object.values(RDP[CUR]||{}).filter(p=>!u||p.unit==u);
const rdOf=id=>Q[id]&&Q[id][8]?(RDP[CUR]||{})[Q[id][8].id]||null:null;   // bài đọc của câu hỏi, null nếu là dạng khác
const rdIds=pid=>pool(0,"p").filter(i=>Q[i][8].id==pid);                  // câu hỏi của một bài, theo thứ tự trong dữ liệu
const rdPick=(n,u)=>sh(rdAll(u)).slice(0,n).flatMap(p=>rdIds(p.id));      // n bài ngẫu nhiên, kèm đủ câu hỏi
const rdWords=p=>p.text.join(" ").split(/\s+/).length;
// Xáo câu nhưng giữ các câu của cùng một bài đọc đi liền nhau. last = đưa bài đọc xuống cuối đề.
function rdArrange(list,last){
 const one=[],by=new Map();
 list.forEach(i=>{if(!isR(i))return one.push([i]);const k=Q[i][8].id;by.has(k)?by.get(k).push(i):by.set(k,[i])});
 const g=sh([...by.values()].map(a=>a.sort((x,y)=>x-y)));
 return(last?[...sh(one),...g]:sh([...one,...g])).flat()}
// Đáp án True/False luôn theo thứ tự cố định, dù question-builder.js đã xáo
Object.values(LV).forEach(L=>L.ok&&L.Q.forEach(q=>{if(q[8]&&q[8].kind=="tf"&&q[3][0]!="True"){q[3].reverse();q[4]=1-q[4]}}));

function rdStat(p){let r=0,w=0,c=0;const ids=rdIds(p.id);ids.forEach(i=>{const x=D.r[KEY[i]];if(x){c++;r+=x[0];w+=x[1]}});return{n:ids.length,c,p:r+w?Math.round(r*100/(r+w)):null}}
function rdWeak(u,n){   // các bài có tỷ lệ đúng thấp nhất trước, bài chưa làm xếp sau bài đang yếu
 return sh(rdAll(u)).map(p=>[p,rdStat(p)]).sort((a,b)=>(a[1].p??90)-(b[1].p??90)).slice(0,n).flatMap(([p])=>rdIds(p.id))}
function rdStart(pid){const p=RDP[CUR][pid];start(rdIds(pid),"prac",0,0,{t:"Đọc hiểu",s:"Unit "+p.unit+" · "+p.title})}
const rdMeta=p=>{const[l,h]=RD_LV[p.level]||RD_LV[1];return `<span class="rd-lv hc" style="--h:${h}">${l}</span><span>${rdWords(p)} từ</span><span>${p.questions.length} câu hỏi</span>`};
function rdList(u){
 const l=rdAll(u);if(!l.length)return `<p class="mut">Phạm vi này chưa có bài đọc.</p>`;
 return `<div class="rd-l">${l.map(p=>{const s=rdStat(p);return `<button class="rd-c hc" style="--h:${UH[p.unit-1]}" onclick="rdStart('${p.id}')"><b class="un">${p.unit}</b><span class="rd-ct"><strong>${esc(p.title)}</strong><em>${esc(p.titleVi)}</em><span class="rd-m">${rdMeta(p)}</span></span><span class="rd-s">${s.c?`<b style="color:${wkCol(s.p)}">${s.p}%</b><small>đã làm ${s.c}/${s.n}</small>`:`<b class="go2">Đọc</b><small>chưa làm</small>`}</span></button>`}).join("")}</div>`}

// ----- khung bài đọc -----
let rdSc=0,rdKey="",rdBig=0,rdTalk="";
function rdText(p,ev){   // tô sáng câu bằng chứng. Tìm trên văn bản gốc rồi mới escape
 return p.text.map(t=>{
  const cut=(ev||[]).map(e=>[t.indexOf(e),e.length]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]);let h="",at=0;
  cut.forEach(([i,n])=>{if(i<at){if(i+n<=at)return;n-=at-i;i=at}h+=esc(t.slice(at,i))+"<mark>"+esc(t.slice(i,i+n))+"</mark>";at=i+n});
  return `<p>${h+esc(t.slice(at))}</p>`}).join("")}
const rdGloss=p=>`<div class="rd-w"><h4>Từ cần biết</h4><dl>${p.words.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div>`;
function rdPanel(p,o){
 const key=p.id+"|"+(S?S.t0:0);if(key!=rdKey){rdKey=key;rdSc=0}
 return `<article class="rdp hc" style="--h:${UH[p.unit-1]}" aria-label="Bài đọc: ${esc(p.title)}"><div class="rdp-h"><div class="rdp-t"><small>BÀI ĐỌC</small><h2 lang="en">${esc(p.title)}</h2><div class="rd-m">${rdMeta(p)}</div></div>
 <div class="rdp-b"><button onclick="rdZoom()" aria-pressed="${!!rdBig}" aria-label="Đổi cỡ chữ" title="Đổi cỡ chữ">A${rdBig?"−":"+"}</button><button id="rds" onclick="rdSay('${p.id}')" aria-label="Nghe đọc bài" title="Nghe đọc bài">${IC.spk}</button></div></div>
 <div class="rdp-s${rdBig?" big":""}" id="rdsc" tabindex="0" role="region" aria-label="Nội dung bài đọc, cuộn để xem tiếp" onscroll="rdSc=this.scrollTop"><div class="rdp-x" lang="en">${rdText(p,o.ev)}</div>${o.words?rdGloss(p):""}</div></article>`}
const rdTag=id=>`<p class="rd-tag"><span>${RD_KIND[Q[id][8].kind]||"Đọc hiểu"}</span><button class="lk rd-up" onclick="document.querySelector('.rdp').scrollIntoView({block:'start'})">Xem lại bài đọc ↑</button></p>`;
function rdZoom(){rdBig=rdBig?0:1;render()}
function rdStop(){rdTalk="";try{speechSynthesis.cancel()}catch(e){}const b=$("rds");if(b)b.classList.remove("on")}
function rdSay(pid){
 if(rdTalk==pid)return rdStop();
 rdStop();const p=RDP[CUR][pid];rdTalk=pid;
 try{p.text.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.88;if(i==p.text.length-1)u.onend=()=>{if(rdTalk==pid)rdStop()};speechSynthesis.speak(u)})}catch(e){rdTalk=""}
 const b=$("rds");if(b)b.classList.toggle("on",!!rdTalk)}
// Gọi cuối render(): giữ vị trí cuộn của bài đọc, đưa câu bằng chứng vào khung nhìn, dừng giọng đọc khi rời bài
function rdAfter(){
 const nv=$("nv"),on=nv&&nv.querySelector(".on");   // điện thoại: thanh dưới cuộn ngang, đưa mục đang mở vào giữa
 if(on&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=on.offsetLeft-nv.offsetLeft-(nv.clientWidth-on.offsetWidth)/2;
 const el=$("rdsc"),here=S&&S.i<S.ids.length?rdOf(S.ids[S.i]):null;
 if(rdTalk&&(!here||here.id!=rdTalk))rdStop();else if(rdTalk&&$("rds"))$("rds").classList.add("on");
 if(!el)return;
 el.scrollTop=rdSc;
 const m=el.querySelector("mark");
 if(m){const a=m.getBoundingClientRect(),b=el.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom)el.scrollTop+=a.top-b.top-b.height/3}}

// ----- xem lại -----
const rdDetails=id=>{const p=rdOf(id);return p?`<details class="rd-d"><summary>Xem bài đọc: ${esc(p.title)}</summary><div class="rdp-x" lang="en">${rdText(p,[Q[id][8].ev])}</div></details>`:""};
function rdReview(){   // trang kết quả: từng bài đọc kèm mọi câu hỏi, đúng lẫn sai
 const by=new Map();S.ids.forEach((id,i)=>{const p=rdOf(id);if(p){by.has(p)||by.set(p,[]);by.get(p).push(i)}});
 if(!by.size)return"";
 return `<h3 class="sec" style="margin-top:26px">Xem lại bài đọc <small>${by.size}</small></h3>`+[...by].map(([p,ix])=>{
  const ok=ix.filter(i=>S.a[i]==Q[S.ids[i]][4]).length;
  return `<details class="rd-rv" ${by.size==1?"open":""}><summary><b lang="en">${esc(p.title)}</b><span>Unit ${p.unit} · đúng ${ok}/${ix.length}</span></summary><div class="rd-rg"><div class="rdp-x" lang="en">${rdText(p,ix.map(i=>Q[S.ids[i]][8].ev))}${rdGloss(p)}</div>
  <div>${ix.map((i,n)=>{const id=S.ids[i],[,,q,o,a,e,vi]=Q[id],c=S.a[i],good=c==a;
   return `<div class="rd-q ${good?"ok":"no"}"><p class="rd-qh"><span>${good?IC.checkc:IC.xc}</span><b>${n+1}. ${q}</b></p><p class="mut">${vi}</p>${good?"":`<p class="not">${c==null?"Bạn bỏ trống câu này":"Bạn chọn: "+o[c]}</p>`}<p class="okt">Đáp án đúng: ${o[a]}</p><p>${e}</p></div>`}).join("")}</div></div></details>`}).join("")}
function resParts(){   // điểm từng phần, cộng lại đúng bằng tổng điểm
 if(S.mode!="exam")return"";
 const g={};S.ids.forEach((id,i)=>{const x=g[Q[id][1]]=g[Q[id][1]]||[0,0];x[1]++;if(S.a[i]==Q[id][4])x[0]++});
 const ks=Object.keys(K).filter(k=>g[k]);if(ks.length<2)return"";
 return `<div class="rs-p">${ks.map(k=>`<span class="hc" style="--h:${KH[k]}">${K[k]} <b>${g[k][0]}/${g[k][1]}</b></span>`).join("")}</div>`}
