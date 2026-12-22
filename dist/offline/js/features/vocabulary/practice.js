// ===== Từ vựng: nhìn nghĩa tiếng Việt, gõ từ tiếng Anh =====
const VMAX=4;   // nhập sai lần thứ VMAX thì thua từ đó và chuyển từ khác
const VHINT=[.25,.5,.75];   // sau lần sai thứ 1, 2, 3: lộ dần tới 25%, 50%, 75% số chữ cái
const vNorm=s=>String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[-–—_\/]/g," ").replace(/[^\p{L}\p{N}\s]/gu,"").replace(/\s+/g," ").trim();   // không phân biệt hoa/thường, bỏ dấu câu
const vKey=p=>p[0]+"|"+p[1];
const vOk=p=>!isE(p)&&!/\.\.\.|—/.test(p[1])&&!/^(câu|cặp)/.test(p[3]||"")&&p[1].trim().split(/\s+/).length<=5;   // chỉ từ và cụm ngắn, bỏ mẫu câu
const vPool=us=>P.filter(p=>vOk(p)&&(!us.length||us.includes(p[0])));
let VM=0;   // 1 = đang chọn bộ "Từ của tôi"
const vList=()=>VM?cwBy(VT):vPool(VU);
const vWrong=()=>{const k=new Set(D.vw||[]);return vPool([]).concat(cwPool()).filter(p=>k.has(vKey(p)))};
const VC=new Map();
function vAlts(p){   // các cách viết được chấp nhận: "a / b", "(R&B)", "a(n)"
 if(VC.has(p))return VC.get(p);
 const en=p[1],set=new Set();
 (en.includes("a(n)")?[en.replace("a(n)","an"),en.replace("a(n)","a")]:[en]).forEach(s=>{
  const m=s.match(/^(.*?)\s*\(([^)]+)\)\s*(.*)$/);
  if(m){set.add((m[1]+" "+m[3]).trim());set.add(m[2].trim());set.add((m[1]+" "+m[2]+" "+m[3]).trim())}else set.add(s)});
 [...set].forEach(s=>{if(!s.includes("/"))return;
  const t=s.split("/").map(x=>x.trim()).filter(Boolean),w=t[0].split(" ");
  t.forEach((x,k)=>{if(k==0||/\s/.test(x)||w.length==1)set.add(x);else set.add(w.slice(0,-1).concat(x).join(" "))})});
 set.add(en);
 const all=[...set],r={all:all.map(vNorm),main:all.find(x=>!x.includes("/")&&!x.includes("("))||all[0]};
 VC.set(p,r);return r}
function vTog(u){VM=0;VT="";cwNote="";VU=u==0?[]:VU.includes(u)?VU.filter(x=>x!=u):[...VU,u].sort((a,b)=>a-b);render()}
function vStart(list,info){
 const dflt=!list;list=list||vList();if(!list.length)return;
 if(VS)clearTimeout(VS.tm);
 info=info||{t:"Luyện từ vựng",s:dflt&&VM?(VT?"Chủ đề: "+VT:"Từ của tôi"):dflt&&VU.length?(VU.length==1?"Unit "+VU[0]+" · "+UN[VU[0]-1]:VU.map(u=>"Unit "+u).join(", ")):"Tất cả "+UN.length+" Unit"};
 VS={ids:sh(list),i:0,ok:0,bad:[],w:0,rv:[],fb:"",msg:"",tm:0,d:0,res:[],info,t0:Date.now()};render();scrollTo(0,0)}
function vRetry(){const l=vWrong();if(l.length)vStart(l,{t:"Luyện lại từ sai",s:l.length+" từ đã lưu"})}
const vCur=()=>VS.ids[VS.i];
function vReveal(p){   // lộ ngẫu nhiên các chữ cái cho đủ tỉ lệ theo số lần sai, luôn chừa lại ít nhất 1 chữ
 const pos=[];[...vAlts(p).main].forEach((c,j)=>{if(/[\p{L}\p{N}]/u.test(c))pos.push(j)});
 const n=pos.length,pc=VHINT[Math.min(VS.w,VHINT.length)-1]||0;
 const target=Math.min(n-1,Math.max(VS.rv.length+1,Math.round(n*pc)));
 const hid=pos.filter(j=>!VS.rv.includes(j));
 while(VS.rv.length<target&&hid.length)VS.rv.push(hid.splice(Math.floor(Math.random()*hid.length),1)[0])}
function vHint(){
 let j=0;
 return vAlts(vCur()).main.split(" ").map(wd=>`<span class="wd">${[...wd].map(c=>{const k=j++,L=/[\p{L}\p{N}]/u.test(c);return L?`<i class="${VS.rv.includes(k)?"on":""}">${VS.rv.includes(k)?esc(c):""}</i>`:`<s>${esc(c)}</s>`}).join("")}</span>${(j++,"")}`).join("")}
const vHintLabel=()=>{let j=0;return "Gợi ý: "+[...vAlts(vCur()).main].map(c=>{const k=j++;return /[\p{L}\p{N}]/u.test(c)?(VS.rv.includes(k)?c:"_"):c}).join(" ")};
const vDots=()=>Array.from({length:VMAX},(_,k)=>`<b class="${k<VS.w?"x":""}"></b>`).join("");
function vCheck(){
 if(!VS||VS.fb)return;
 const inp=$("vin"),v=vNorm(inp.value);if(!v){inp.focus();return}
 const p=vCur();
 if(vAlts(p).all.includes(v)){if(!VS.w)VS.ok++;vDone(p,true);return}
 VS.w++;vMark(p);   // sai ngay lần đầu là vào danh sách luyện lại
 if(VS.w>=VMAX){vDone(p,false);return}
 sfx.no();vReveal(p);
 VS.msg="Chưa đúng. Còn "+(VMAX-VS.w)+" lần thử.";
 $("vh").innerHTML=vHint();$("vh").setAttribute("aria-label",vHintLabel());$("vd").innerHTML=vDots();$("vm").textContent=VS.msg;
 inp.value="";inp.classList.remove("er");void inp.offsetWidth;inp.classList.add("er");inp.focus();
 $("live").textContent=VS.msg+" "+vHintLabel()}
function vMark(p){const k=vKey(p);D.vw=D.vw||[];if(!D.vw.includes(k)){D.vw.push(k);save()}if(!VS.bad.includes(p)){VS.bad.push(p);D.vn=D.vn||{};D.vn[k]=(D.vn[k]||0)+1;save()}}
function vR(){const y=window.scrollY;render();scrollTo(0,y)}   // vẽ lại nhưng giữ nguyên vị trí cuộn
function vSkip(){if(VS&&!VS.fb)vDone(vCur(),false)}
function vDone(p,ok){
 const k=vKey(p);VS.fb=ok?"ok":"no";VS.msg="";VS.res[VS.i]=ok&&!VS.w?1:2;
 D.vw=D.vw||[];
 if(ok){if(!VS.w)D.vw=D.vw.filter(x=>x!=k);sfx.ok()}   // từng sai thì vẫn nằm trong danh sách
 else{vMark(p);sfx.no()}
 plLog("v",plSrc(p));pfVocab(k,ok);
 const d=today();bump();
 save();vR();
 $("live").textContent=ok?"Chính xác":"Chưa đúng. Đáp án: "+p[1]}
function vNext(){if(!VS||!VS.fb)return;clearTimeout(VS.tm);VS.i++;VS.w=0;VS.rv=[];VS.fb="";VS.msg="";vR();if(VS.i>=VS.ids.length)scrollTo(0,0)}
addEventListener("keydown",e=>{   // Enter ở bất kỳ đâu cũng sang từ tiếp theo, khi đã có kết quả của từ hiện tại
 if(e.key!="Enter"||e.repeat||e.defaultPrevented||V!="voc"||!VS||!VS.fb||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.target.closest&&e.target.closest("button"))return;   // nút tự xử lý, tránh nhảy 2 từ
 e.preventDefault();vNext()});
function vFocus(){const e=$("vin")||$("vnx");if(e)e.focus({preventScroll:true})}
const vItem=p=>`<div class="vw hc" style="--h:${p[0]?UH[p[0]-1]:270}"><button class="sp" aria-label="Phát âm ${esc(p[1])}" data-t="${esc(p[1])}" onclick="say(this.dataset.t)">🔊</button><div><b>${esc(p[1])}</b><span>${esc(p[2])}</span></div><em>${p[0]?"Unit "+p[0]:esc(p[4]||"Của tôi")}</em></div>`;
function vSetup(){
 const n=vList().length,wr=vWrong(),uu=[[0,"Tất cả",226],...UN.map((x,i)=>[i+1,"Unit "+(i+1),UH[i]])];
 const on=u=>u==0?!VU.length&&!VM:!VM&&VU.includes(u),tps=ctAll();
 return `<div class="g2"><div><h2>Luyện từ vựng</h2>
 <p class="mut">Màn hình hiện nghĩa tiếng Việt, bạn gõ từ tiếng Anh tương ứng. Không phân biệt chữ hoa hay thường. Số chữ cần nhập hiện sẵn bằng các gạch ngang. Mỗi lần nhập sai sẽ hiện thêm chữ gợi ý (lần lượt khoảng 25%, 50%, 75% số chữ), sai lần thứ ${VMAX} thì thua từ đó và chuyển sang từ khác. Từ nào nhập sai dù chỉ 1 lần cũng được lưu vào danh sách luyện lại.</p>
 <h3 class="sub">Chọn Unit <small class="mut">(có thể chọn nhiều Unit)</small></h3>
 <div class="pills">${uu.map(([u,l,h])=>`<button class="hc ${on(u)?"on":""}" style="--h:${h}" aria-pressed="${on(u)}" onclick="vTog(${u})">${l}</button>`).join("")}<button class="hc ${VM&&!VT?"on":""}" style="--h:270" aria-pressed="${!!VM&&!VT}" onclick="vMine()">Từ của tôi (${(D.cw||[]).length})</button>${tps.map((t,i)=>`<button class="hc ${VM&&ctKey(VT)==ctKey(t)?"on":""}" style="--h:${ctHue(t)}" aria-pressed="${!!VM&&ctKey(VT)==ctKey(t)}" onclick="vTopic(${i})">${esc(t)} (${ctCount(t)})</button>`).join("")}<button class="hc cw-new" style="--h:270" onclick="askTopic()">+ Chủ đề mới</button></div>
 <p class="mut" style="margin-top:18px">${VM?(VT?"Chủ đề “"+esc(VT)+"”":"Từ của tôi"):VU.length?VU.map(u=>"Unit "+u).join(", "):"Toàn bộ "+UN.length+" Unit"}: <b>${n}</b> từ.</p>
 <div class="acts"><button class="b" ${n?"":"disabled"} onclick="vStart()">Bắt đầu</button><button class="b ghost" ${wr.length?"":"disabled"} onclick="vRetry()">Luyện lại từ sai${wr.length?" ("+wr.length+")":""}</button><button class="b ghost" onclick="askImport(VM?VT:'')">+ Nhập từ của tôi</button></div>
 ${cwNote?`<p class="cw-note" role="status">${esc(cwNote)}</p>`:""}
 ${wr.length?"":`<p class="mut" style="margin-top:12px">Những từ bạn làm sai sẽ được lưu ở đây để luyện lại.</p>`}</div>
 <div>${VM?cwPanel():`<h2>Số từ theo Unit</h2>${UN.map((x,k)=>{const t=vPool([k+1]).length,w=wr.filter(p=>p[0]==k+1).length;
  return `<div class="vu hc" style="--h:${UH[k]}"><span><b class="un">${k+1}</b>${x}</span><em>${t} từ${w?` · <b>${w} sai</b>`:""}</em></div>`}).join("")}`}</div></div>`}
function vMine(){VM=1;VT="";VU=[];cwNote="";render()}
function vTopic(i){const t=ctAll()[i];if(t===undefined)return;VM=1;VT=t;VU=[];cwNote="";render()}
function vResult(){
 const n=VS.ids.length,ok=VS.ok,pc=n?Math.round(ok*100/n):0,wr=vWrong();
 if(!VS.d){VS.d=1;VS.fin=Date.now();setTimeout(()=>sfx[pc>=80?"win":"hi"](),150)}
 const msg=`${pc}% đúng ngay lần đầu. ${VS.bad.length?"Những từ từng nhập sai bên dưới đã được lưu để luyện lại.":"Xuất sắc, bạn không sai từ nào."} Thời gian: ${fmtT((VS.fin||Date.now())-VS.t0)}.`;
 return qHead("kb","Kết quả",VS.info.t+" · "+VS.info.s)
 +resCard(ok,n,pc,msg,`<button class="b" onclick="vStart(VS.ids,VS.info)">Làm lại lượt này</button>${wr.length?`<button class="b" onclick="vRetry()">Luyện lại từ sai (${wr.length})</button>`:""}<button class="b ghost" onclick="nav('voc')">Chọn Unit khác</button>`)
 +(VS.bad.length?`<h3 class="sec" style="margin-top:26px">Các từ cần ôn <small>${VS.bad.length}</small></h3><div class="vg">${VS.bad.map(vItem).join("")}</div>`:"")}
function vQuiz(){
 const p=vCur(),n=VS.ids.length,f=VS.fb,dn=VS.i+(f?1:0),pc=Math.round(dn*100/n),wd=vAlts(p).main,
  nl=[...wd].filter(c=>/[\p{L}\p{N}]/u.test(c)).length,nw=wd.split(" ").length;
 const body=f?`<div class="vq-ans ${f}"><span>${esc(p[1])}</span>${spBtn(p[1])}</div>`
  :`<div id="vh" class="vq-hint" role="img" aria-label="${vHintLabel()}">${vHint()}</div>
  <div class="vq-in"><input id="vin" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Nhập từ tiếng Anh…" aria-label="Nhập từ tiếng Anh" oninput="this.classList.remove('er')" onkeydown="if(event.key=='Enter'){event.preventDefault();vCheck()}"></div>
  <button class="b qc-go" onclick="vCheck()">${IC.ck}Kiểm tra</button>
  <p id="vm" class="vq-msg">${esc(VS.msg)}</p><div id="vd" class="vq-dots" aria-hidden="true">${vDots()}</div>
  <p class="qc-key">${IC.kb}Nhấn Enter để gửi · <button class="lk" onclick="vSkip()">Bỏ qua (tính là sai)</button></p>`;
 const hint=f?`<div class="qfb ${f}"><span class="qfb-i">${f=="ok"?IC.checkc:IC.xc}</span><div class="qfb-t"><b>${f=="ok"?"Chính xác!":"Bạn đã thua từ này"}</b><p>${f=="ok"?(VS.w?"Từ này được lưu vào danh sách luyện lại vì bạn đã nhập sai trước đó.":"Giỏi lắm, sang từ tiếp theo nhé."):"Đáp án đúng là từ ở trên. Từ này đã được lưu để luyện lại."}</p></div><button id="vnx" class="b" onclick="vNext()">${VS.i+1<n?"Từ tiếp theo":"Xem kết quả"} →</button></div><p class="qc-key" style="text-align:right">${IC.kb}Nhấn Enter để sang ${VS.i+1<n?"từ tiếp theo":"kết quả"}</p>`
  :qHint(`<p>${p[3]?`Đây là <b>${esc(p[3])}</b>, `:"Từ này "}gồm <b>${nl}</b> chữ cái${nw>1?` (${nw} từ)`:""}. Mỗi lần nhập sai sẽ lộ thêm chữ gợi ý.</p>`);
 const nv=qNav(n,VS.i,j=>VS.res[j]==1?"ok":VS.res[j]==2?"no":"",null,"Từ");
 const rows=[["checkc","Đúng ngay lần đầu",VS.ok,"ok"],["xc","Từng sai",VS.bad.length,"no"],["flame","Chuỗi học",streak()+" ngày","hot"]];
 return qHead("kb",VS.info.t,VS.info.s,pc)+qProg(`Từ ${VS.i+1} / ${n}`,pc,`${IC.checkc}Độ chính xác: <b>${dn?Math.round(VS.ok*100/dn)+"%":"–"}</b>`)
 +`<div class="qx"><div class="qmain"><article class="qc vq"><div class="qc-h"><span class="qc-i">${IC.chat}</span><span class="qc-ins">Gõ từ tiếng Anh có nghĩa sau</span>${f?spBtn(p[1]):""}</div>
 <div class="meta"><span class="ut hc" style="--h:${p[0]?UH[p[0]-1]:p[4]?ctHue(p[4]):270}">${p[0]?"Unit "+p[0]+": "+UN[p[0]-1]:p[4]?"Chủ đề: "+esc(p[4]):"Từ của tôi"}</span></div>
 <h2 class="qc-q vq-vi">${esc(p[2])}</h2>${body}</article>${hint}</div>${qOver(rows,nv,"Điều hướng từ")}</div>`
 +qBot("nav('voc')","Thoát luyện từ vựng",`${IC.checkc}Tự động lưu tiến độ`)}
function voc(){return !VS?vSetup():VS.i>=VS.ids.length?vResult():vQuiz()}
