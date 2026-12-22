// ===== Flashcard: lật thẻ, tự chấm, lặp lại ngắt quãng (hộp Leitner 5 ngăn) =====
// D.fc = { "unit|từ": [ngăn 0–5, ngày đến hạn] }, lưu trong D.L[level].fc nên đi theo file sao lưu.
const FCN=20,FCI=[0,1,2,4,8,16];   // số thẻ mỗi phiên; số ngày hẹn ôn lại theo ngăn
let FU=[],FM=0,FW=0,FT="",FD="en",FS=null;   // chọn Unit / "Từ của tôi" / "Từ hay sai"; hướng thẻ; phiên đang học
const fcDay=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};   // số ngày theo giờ địa phương
const fcSrc=()=>FW?vWrong():FM?cwBy(FT):vPool(FU);
const fcGet=p=>(D.fc||{})[vKey(p)];
function fcStats(src){const t=fcDay();let due=0,nw=0,lr=0,ms=0;
 src.forEach(p=>{const c=fcGet(p);if(!c)nw++;else if(c[1]<=t)due++;else if(c[0]>=5)ms++;else lr++});
 return{due,nw,lr,ms}}
function fcCalc(it,r){   // [ngăn mới, số ngày hẹn]
 const c=(D.fc||{})[vKey(it.p)]||[0,0];let b=c[0];
 if(r==1)b=1;else if(r==2)b=Math.max(1,b);else if(it.re)b=1;   // thẻ vừa quên rồi nhớ lại trong phiên: vẫn ở ngăn 1
 else b=Math.min(5,b+(r==3?1:2));
 return[b,r==1?0:FCI[b]]}
function fcBuild(src,free){
 if(free)return sh(src).slice(0,FCN);
 const t=fcDay(),due=src.filter(p=>{const c=fcGet(p);return c&&c[1]<=t}).sort((a,b)=>fcGet(a)[1]-fcGet(b)[1]);
 return due.concat(sh(src.filter(p=>!fcGet(p)))).slice(0,FCN)}
function fcStart(free){
 const cards=fcBuild(fcSrc(),free);if(!cards.length)return;
 const sub=FW?"Từ hay sai":FM?(FT?"Chủ đề: "+FT:"Từ của tôi"):FU.length?(FU.length==1?"Unit "+FU[0]+" · "+UN[FU[0]-1]:FU.map(u=>"Unit "+u).join(", ")):"Tất cả "+UN.length+" Unit";
 FS={q:cards.map(p=>({p,d:FD=="mix"?(Math.random()<.5?"en":"vi"):FD})),i:0,flip:0,res:[],c:{again:0,hard:0,good:0,easy:0},first:{},n:cards.length,t0:Date.now(),d:0,
  info:{t:"Flashcard",s:sub+(free?" · ôn tự do":"")}};
 render();scrollTo(0,0)}
function fcFlip(){
 if(!FS||FS.flip||FS.i>=FS.q.length)return;
 FS.flip=1;const it=FS.q[FS.i];
 $("fcc").classList.add("flip");$("fcb").innerHTML=fcCtl(it);$("fcs").innerHTML=fcSp(it);$("fck").innerHTML=fcKey();
 $("live").textContent="Mặt sau: "+(it.d=="en"?it.p[2]:it.p[1])}
function fcRate(r){
 if(!FS||!FS.flip||FS.i>=FS.q.length)return;
 const it=FS.q[FS.i],k=vKey(it.p),[b,days]=fcCalc(it,r);
 D.fc=D.fc||{};D.fc[k]=[b,fcDay()+days];
 FS.res[FS.i]=r;FS.c[["","again","hard","good","easy"][r]]++;
 if(!FS.first[k])FS.first[k]={p:it.p,r};
 plLog("f",plSrc(it.p));
 if(r==1)FS.q.push({p:it.p,d:it.d,re:1});   // quên: gặp lại ở cuối phiên
 const d=today();bump();
 pfCard(k);save();sfx[r==1?"no":"ok"]();FS.i++;FS.flip=0;render();
 const c=document.querySelector(".qc");if(!c)scrollTo(0,0);else{const t=c.getBoundingClientRect().top;if(t<0||t>innerHeight*.6)scrollTo(0,scrollY+t-16)}}
const fcDays=n=>n==0?"Học lại ngay":n+" ngày";
const fcSp=it=>it.d=="en"||FS.flip?spBtn(it.p[1]):"";
const fcKey=()=>`${IC.kb}${FS.flip?"Phím 1–4 để chấm thẻ":"Nhấn Space hoặc Enter để lật thẻ"}`;
function fcCtl(it){
 if(!FS.flip)return `<button class="b qc-go" onclick="fcFlip()">${IC.cards}Lật thẻ</button>`;
 return `<div class="fc-rate">${[[1,"Quên","no"],[2,"Khó","hard"],[3,"Nhớ","good"],[4,"Dễ","easy"]].map(([r,l,c])=>`<button class="fc-r ${c}" onclick="fcRate(${r})"><i>${r}</i><b>${l}</b><small>${fcDays(fcCalc(it,r)[1])}</small></button>`).join("")}</div>`}
function fcView(){
 if(FS.i>=FS.q.length)return fcResult();
 const it=FS.q[FS.i],p=it.p,n=FS.q.length,pc=Math.round(FS.i*100/n),f=FS.flip,en=it.d=="en",
  good=FS.c.good+FS.c.easy,bad=FS.c.again+FS.c.hard;
 const nv=qNav(n,FS.i,j=>{const r=FS.res[j];return !r?"":r==1?"no":r==2?"dn":"ok"},null,"Thẻ");
 const rows=[["checkc","Nhớ",good,"ok"],["xc","Quên hoặc khó",bad,"no"],["flame","Chuỗi học",streak()+" ngày","hot"]];
 return qHead("cards",FS.info.t,FS.info.s,pc)+qProg(`Thẻ ${FS.i+1} / ${n}`,pc,`${IC.checkc}Đã nhớ: <b>${good}</b>`)
 +`<div class="qx"><div class="qmain"><article class="qc">
  <div class="qc-h"><span class="qc-i">${IC.chat}</span><span class="qc-ins">${en?"Nghĩ nghĩa tiếng Việt của từ, rồi lật thẻ để kiểm tra":"Nghĩ từ tiếng Anh tương ứng, rồi lật thẻ để kiểm tra"}</span></div>
  <div class="meta"><span class="ut hc" style="--h:${p[0]?UH[p[0]-1]:270}">${p[0]?"Unit "+p[0]+": "+UN[p[0]-1]:"Từ của tôi"}</span>${it.re?'<span class="kt hc" style="--h:355">Ôn lại</span>':""}</div>
  <div class="fc-wrap"><button id="fcc" class="fc-card ${f?"flip":""}" onclick="fcFlip()" aria-label="Lật thẻ">
   <span class="fc-face fc-f"><small>${en?"Tiếng Anh":"Tiếng Việt"}</small><b>${esc(en?p[1]:p[2])}</b></span>
   <span class="fc-face fc-b"><small>${en?"Tiếng Việt":"Tiếng Anh"}</small><b>${esc(en?p[2]:p[1])}</b>${p[3]?`<em>${esc(p[3])}</em>`:""}</span>
  </button><span id="fcs">${fcSp(it)}</span></div>
  <div id="fcb">${fcCtl(it)}</div>
  <p id="fck" class="qc-key">${fcKey()}</p>
 </article></div>${qOver(rows,nv,"Điều hướng thẻ")}</div>`
 +qBot("nav('fc')","Thoát Flashcard",`${IC.checkc}Tự động lưu tiến độ`)}
function fcResult(){
 if(!FS.d){FS.d=1;FS.fin=Date.now();setTimeout(()=>sfx.win(),150)}
 const f=Object.values(FS.first),ok=f.filter(x=>x.r>=3).length,n=f.length,pc=n?Math.round(ok*100/n):0,bad=f.filter(x=>x.r<=2).map(x=>x.p),
  more=fcBuild(fcSrc(),0).length;
 const msg=`${ok}/${n} thẻ nhớ ngay lần đầu. ${bad.length?"Những thẻ quên hoặc khó được hẹn ôn lại sớm hơn.":"Tuyệt vời, không có thẻ nào bị quên."} Thời gian: ${fmtT((FS.fin||Date.now())-FS.t0)}.`;
 return qHead("cards","Kết quả",FS.info.t+" · "+FS.info.s)
 +resCard(ok,n,pc,msg,`${more?`<button class="b" onclick="fcStart(0)">Học tiếp (${Math.min(more,FCN)} thẻ)</button>`:""}<button class="b ${more?"ghost":""}" onclick="fcStart(1)">Ôn tự do ${FCN} thẻ</button><button class="b ghost" onclick="nav('fc')">Về màn hình chọn bộ thẻ</button>`)
 +(bad.length?`<h3 class="sec" style="margin-top:26px">Các thẻ cần ôn <small>${bad.length}</small></h3><div class="vg">${bad.map(vItem).join("")}</div>`:"")}
function fcTog(u){FM=FW=0;FT="";FU=u==0?[]:FU.includes(u)?FU.filter(x=>x!=u):[...FU,u].sort((a,b)=>a-b);render()}
function fcSet(k){FT="";FU=[];FM=k=="m"?1:0;FW=k=="w"?1:0;render()}
function fcTopic(i){const t=ctAll()[i];if(t===undefined)return;FU=[];FM=1;FW=0;FT=t;render()}
function fcDir(d){FD=d;render()}
function fcDue(){   // số thẻ đến hạn trong toàn bộ từ vựng của level (dùng cho nhắc nhở ở tab Luyện tập)
 const t=fcDay(),c=D.fc||{};return Object.keys(c).length?vPool([]).concat(cwPool()).filter(p=>{const x=c[vKey(p)];return x&&x[1]<=t}).length:0}
function fcBanner(){const n=fcDue();return n?`<div class="fc-ban"><span class="fc-bi">${IC.cards}</span><div><b>Hôm nay có ${n} thẻ Flashcard đến hạn ôn</b><p>Ôn đúng lúc giúp bạn nhớ lâu hơn.</p></div><button class="b" onclick="nav('fc')">Ôn ngay</button></div>`:""}
function fcSetup(){
 const src=fcSrc(),st=fcStats(src),n=Math.min(FCN,st.due+st.nw),cw=(D.cw||[]).length,wr=vWrong().length,
  uu=[[0,"Tất cả",226],...UN.map((x,i)=>[i+1,"Unit "+(i+1),UH[i]])],on=u=>u==0?!FU.length&&!FM&&!FW:!FM&&!FW&&FU.includes(u);
 const dirs=[["en","Anh → Việt"],["vi","Việt → Anh"],["mix","Trộn"]];
 return `<div class="g2"><div><h2>Flashcard</h2>
 <p class="mut">Nhìn từ, tự nhớ nghĩa rồi lật thẻ để kiểm tra, sau đó tự chấm: <b>Quên</b>, <b>Khó</b>, <b>Nhớ</b> hoặc <b>Dễ</b>. Thẻ nhớ tốt sẽ được hẹn ôn lại sau 1, 2, 4, 8, 16 ngày, thẻ quên quay lại ngay trong phiên. Mỗi phiên tối đa ${FCN} thẻ, ưu tiên thẻ đến hạn rồi tới thẻ mới.</p>
 <h3 class="sub">Chọn bộ thẻ <small class="mut">(có thể chọn nhiều Unit)</small></h3>
 <div class="pills">${uu.map(([u,l,h])=>`<button class="hc ${on(u)?"on":""}" style="--h:${h}" aria-pressed="${on(u)}" onclick="fcTog(${u})">${l}</button>`).join("")}<button class="hc ${FM&&!FT?"on":""}" style="--h:270" aria-pressed="${!!FM&&!FT}" onclick="fcSet('m')">Từ của tôi (${cw})</button>${ctAll().map((t,i)=>`<button class="hc ${FM&&ctKey(FT)==ctKey(t)?"on":""}" style="--h:${ctHue(t)}" aria-pressed="${!!FM&&ctKey(FT)==ctKey(t)}" onclick="fcTopic(${i})">${esc(t)} (${ctCount(t)})</button>`).join("")}<button class="hc ${FW?"on":""}" style="--h:355" aria-pressed="${!!FW}" onclick="fcSet('w')">Từ hay sai (${wr})</button></div>
 <h3 class="sub">Hướng thẻ</h3>
 <div class="pills">${dirs.map(([d,l])=>`<button class="hc ${FD==d?"on":""}" style="--h:250" aria-pressed="${FD==d}" onclick="fcDir('${d}')">${l}</button>`).join("")}</div>
 <p class="mut" style="margin-top:18px">Bộ thẻ này có <b>${src.length}</b> từ${st.due+st.nw?`. Phiên tới: <b>${n}</b> thẻ (${Math.min(st.due,FCN)} đến hạn, ${Math.max(n-st.due,0)} mới)`:src.length?". Hôm nay không còn thẻ nào đến hạn, bạn có thể ôn tự do":""}.</p>
 <div class="acts"><button class="b" ${n?"":"disabled"} onclick="fcStart(0)">Bắt đầu học${n?" ("+n+" thẻ)":""}</button><button class="b ghost" ${src.length?"":"disabled"} onclick="fcStart(1)">Ôn tự do (${Math.min(FCN,src.length)} thẻ)</button></div>
 ${!src.length?`<p class="mut" style="margin-top:12px">${FM?"Bạn chưa có từ nào. Vào tab Từ vựng và bấm “Nhập từ của tôi”.":FW?"Chưa có từ hay sai nào. Làm bài ở tab Từ vựng để từ sai được lưu tại đây.":"Bộ thẻ trống."}</p>`:""}</div>
 <div><h2>Tiến độ bộ thẻ</h2><div class="fc-st">${stat("clock","Đến hạn",st.due,"thẻ",22)}${stat("bolt","Thẻ mới",st.nw,"thẻ",226)}${stat("bars","Đang học",st.lr,"thẻ",270)}${stat("checkc","Đã thuộc",st.ms,"thẻ",150)}</div>
 ${src.length?`<p class="mut" style="margin:14px 0 6px">Đã thuộc ${Math.round(st.ms*100/src.length)}% bộ thẻ</p>${sbar(Math.round(st.ms*100/src.length))}`:""}
 <p class="mut" style="margin-top:14px;font-size:.88rem">“Đã thuộc” là thẻ đã lên ngăn 5 (ôn cách nhau 16 ngày).</p></div></div>`}
const flash=()=>!FS?fcSetup():fcView();
addEventListener("keydown",e=>{
 if(V!="fc"||!FS||FS.i>=FS.q.length||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 if(!FS.flip&&(e.key==" "||e.key=="Enter")){if(e.target.closest&&e.target.closest("button"))return;e.preventDefault();fcFlip();return}
 if(FS.flip&&/^[1-4]$/.test(e.key)){e.preventDefault();fcRate(+e.key)}});
