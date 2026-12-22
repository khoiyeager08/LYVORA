// ===== Từ vựng của tôi + Chủ đề: người học tự nhập từ, gom theo chủ đề, chia sẻ chủ đề cho người khác =====
// D.cw = [[English, tiếng Việt, loại từ, chủ đề], ...]   (chủ đề có thể để trống)
// D.ct = [tên chủ đề, ...]   (để giữ cả chủ đề chưa có từ). Cả hai lưu trong D.L[level] nên đi theo file sao lưu.
// Định dạng văn bản (dán hoặc file .txt/.csv), dùng chung cho nhập và chia sẻ:
//   # Tên chủ đề
//   English ; tiếng Việt ; loại từ
const CWMAX=2000,CTMAX=60,CTLEN=40;   // tối đa số từ mỗi level, số chủ đề, độ dài tên chủ đề
const CLOSEX=`<button class="mc-x" aria-label="Đóng" onclick="$('md').hidden=true">✕</button>`;   // nút X cố định ở góc trên phải hộp thoại
let cwNote="",_cwK=null,_cwP=[],VT="",_cwSh={text:"",name:""};   // VT = chủ đề đang chọn ở tab Từ vựng ("" = tất cả từ của tôi)
const cwDirty=()=>{_cwK=null};
const ctNorm=s=>String(s||"").replace(/\s+/g," ").trim().slice(0,CTLEN);
const ctKey=s=>ctNorm(s).toLowerCase();
const ctHue=t=>[...String(t)].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7);
const ctSlug=s=>ctNorm(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"tu-vung";
function ctAll(list,ct){   // tên các chủ đề: theo thứ tự tạo, kèm cả chủ đề chỉ xuất hiện trong từ
 const out=[],seen=new Set();
 (ct||D.ct||[]).concat((list||D.cw||[]).map(x=>x[3]||"")).forEach(n=>{const k=ctKey(n);if(k&&!seen.has(k)){seen.add(k);out.push(ctNorm(n))}});
 return out}
const ctFind=n=>ctAll().find(x=>ctKey(x)==ctKey(n))||"";
const ctCount=t=>(D.cw||[]).filter(x=>ctKey(x[3])==ctKey(t)).length;
function cwPool(){   // [0, English, tiếng Việt, loại từ, chủ đề]: số 0 = không thuộc Unit nào. Giữ nguyên đối tượng giữa các lần gọi để bộ nhớ đệm và danh sách từ sai hoạt động
 const c=D.cw||[];if(_cwK!==c||_cwP.length!=c.length){_cwK=c;_cwP=c.map(x=>[0,x[0],x[1],x[2]||"",x[3]||""])}return _cwP}
const cwBy=t=>t?cwPool().filter(p=>ctKey(p[4])==ctKey(t)):cwPool();   // từ của tôi, lọc theo chủ đề nếu có
function cwSplit(line,d){   // tách theo dấu phân cách, hiểu dấu ngoặc kép kiểu CSV
 if(d.length>1||!line.includes('"'))return line.split(d);
 const o=[];let cur="",q=false;
 for(let i=0;i<line.length;i++){const c=line[i];
  if(c=='"'){if(q&&line[i+1]=='"'){cur+='"';i++}else q=!q}
  else if(c==d&&!q){o.push(cur);cur=""}else cur+=c}
 o.push(cur);return o}
function cwCells(line){
 const d=["\t",";","|"," = ","="," - "," – "].find(x=>line.includes(x))||(line.includes(",")?",":"");
 const c=(d?cwSplit(line,d):[line]).map(s=>s.trim().replace(/^"(.*)"$/,"$1").trim());
 if(c.length>=4&&["\t",";","|"].includes(d))return c.slice(0,4);   // cột thứ 4 = chủ đề
 return c.length>3?[c[0],c.slice(1).join(", ")]:c}
function cwParse(text,def,base){   // trả về {ok:[[en,vi,loại,chủ đề]], bad:số dòng lỗi, dup:số dòng trùng}
 const have=new Set((base||D.cw||[]).map(x=>vNorm(x[0]))),seen=new Set(),ok=[];let bad=0,dup=0,first=true,cur=ctNorm(def);
 String(text).replace(/^\uFEFF/,"").split(/\r?\n/).forEach(raw=>{
  const line=raw.trim();if(!line)return;
  const h=line.match(/^#+\s*(.*)$/);   // dòng "# Tên chủ đề": các từ bên dưới thuộc chủ đề đó
  if(h){cur=ctNorm(h[1].replace(/^chủ đề\s*[:：]\s*/i,""));return}
  const [en="",vi="",pos="",tp=""]=cwCells(line);
  if(first){first=false;if(/^(english|tiếng anh|word|từ vựng|từ)$/i.test(en)&&/^(vietnamese|tiếng việt|nghĩa|meaning)/i.test(vi))return}   // bỏ dòng tiêu đề
  const k=vNorm(en);
  if(!en||!vi||en.length>60||vi.length>160||!/\p{L}/u.test(en)||!k){bad++;return}
  if(have.has(k)||seen.has(k)){dup++;return}
  seen.add(k);ok.push([en,vi,pos.slice(0,20),ctNorm(tp)||cur])});
 // gộp tên chủ đề viết khác hoa/thường về một dạng
 const nm={};ctAll().forEach(n=>nm[ctKey(n)]=n);
 ok.forEach(x=>{if(x[3]){const k=ctKey(x[3]);x[3]=nm[k]||(nm[k]=x[3])}});
 return{ok,bad,dup}}
function cwPrune(){   // bỏ khỏi danh sách "từ sai" những từ tự nhập đã bị xóa
 const s=new Set((D.cw||[]).map(x=>"0|"+x[0]));
 D.vw=(D.vw||[]).filter(k=>!k.startsWith("0|")||s.has(k));
 Object.keys(D.vn||{}).forEach(k=>{if(k.startsWith("0|")&&!s.has(k))delete D.vn[k]})}
function cwCommit(list,ct){   // lưu danh sách (và chủ đề) mới; nếu trình duyệt từ chối (hết dung lượng) thì hoàn lại
 const pc=D.cw,pt=D.ct;D.cw=list;D.ct=ctAll(list,ct===undefined?D.ct:ct);cwDirty();cwPrune();
 if(!save()){D.cw=pc;D.ct=pt;cwDirty();alert("Không lưu được vì trình duyệt hết dung lượng hoặc đang chặn lưu trữ. Danh sách của bạn chưa bị thay đổi.");return false}
 return true}
const cwTarget=()=>{const s=$("cwtp").value;return s=="__new"?ctNorm($("cwtn").value):s};
function cwTpSel(){const n=$("cwtp").value=="__new";$("cwtn").hidden=!n;if(n)$("cwtn").focus();cwPreview()}
function cwPreview(){
 const t=$("cwt").value,r=cwParse(t,cwTarget()),room=CWMAX-(D.cw||[]).length,tc={};
 r.ok.forEach(x=>{const k=x[3]||"";tc[k]=(tc[k]||0)+1});
 const tl=Object.entries(tc).map(([k,n])=>`${k?esc(k):"không chủ đề"} (${n})`).join(", ");
 $("cwp").innerHTML=t.trim()?`Đọc được <b>${r.ok.length}</b> từ hợp lệ${r.dup?` · bỏ <b>${r.dup}</b> từ trùng`:""}${r.bad?` · <b class="er">${r.bad}</b> dòng sai định dạng`:""}${r.ok.length?`<br><span class="mut">Chủ đề: ${tl}</span><br><span class="mut">Ví dụ: ${r.ok.slice(0,3).map(x=>esc(x[0])+" → "+esc(x[1])).join(" · ")}</span>`:""}${r.ok.length>room?`<br><b class="er">Chỉ còn chỗ cho ${Math.max(room,0)} từ (tối đa ${CWMAX}).</b>`:""}`:"";
 const needName=$("cwtp").value=="__new"&&!cwTarget();
 $("cwa").disabled=!r.ok.length||needName;
 if(needName&&r.ok.length)$("cwp").innerHTML+=`<br><b class="er">Hãy đặt tên cho chủ đề mới.</b>`}
function cwFile(f){
 if(!f)return;if(f.size>1e6){alert("File quá lớn (tối đa 1 MB).");return}
 const rd=new FileReader();rd.onload=()=>{$("cwt").value=String(rd.result);cwPreview()};rd.readAsText(f,"utf-8")}
function askImport(topic){
 const m=$("md"),pre=topic&&ctFind(topic)?ctFind(topic):"";m.hidden=false;
 m.innerHTML=`<div class="mc wide">${CLOSEX}<h2>Nhập từ vựng của tôi</h2>
 <p class="cw-help">Mỗi dòng một từ theo mẫu <b>English ; nghĩa tiếng Việt ; loại từ</b> (loại từ có thể bỏ trống). Có thể ngăn cách bằng dấu <b>;</b> <b>,</b> <b>=</b> hoặc Tab, hoặc dán thẳng các ô từ Excel / Google Sheets.</p>
 <p class="cw-help">Muốn nhập nhiều chủ đề cùng lúc (hoặc nhập chủ đề bạn bè chia sẻ), thêm dòng <b># Tên chủ đề</b> trước các từ của chủ đề đó.</p>
 <label class="ct-l" for="cwtp">Thêm vào chủ đề</label>
 <select id="cwtp" class="ct-in" onchange="cwTpSel()"><option value="">Không có chủ đề</option>${ctAll().map(t=>`<option value="${esc(t)}" ${t==pre?"selected":""}>${esc(t)} (${ctCount(t)})</option>`).join("")}<option value="__new">+ Tạo chủ đề mới…</option></select>
 <input id="cwtn" class="ct-in" maxlength="${CTLEN}" placeholder="Tên chủ đề mới, ví dụ: Du lịch" aria-label="Tên chủ đề mới" hidden>
 <textarea id="cwt" rows="9" spellcheck="false" aria-label="Danh sách từ vựng" placeholder="apple ; quả táo ; danh từ&#10;run ; chạy ; động từ&#10;take a break ; nghỉ giải lao"></textarea>
 <div id="cwp" class="cw-pv" aria-live="polite"></div>
 <button class="lk" onclick="$('cwf').click()">Hoặc chọn file .txt / .csv từ máy (kể cả file chủ đề bạn bè gửi)</button><input type="file" id="cwf" accept=".csv,.txt,.tsv,text/plain,text/csv" hidden onchange="cwFile(this.files[0]);this.value=''">
 <div class="cw-act"><button class="b" id="cwa" onclick="cwGo(0)" disabled>Thêm vào danh sách</button><button class="b ghost" onclick="cwGo(1)">Thay thế</button></div>
 <p class="mut" style="font-size:.8rem;margin:0 0 6px">“Thay thế”: nếu đã chọn một chủ đề thì chỉ thay các từ của chủ đề đó, nếu không thì thay toàn bộ danh sách.</p>
 <button class="lk" onclick="$('md').hidden=true">Đóng</button></div>`;
 $("cwtn").oninput=cwPreview;const t=$("cwt");t.oninput=cwPreview;t.focus()}
function cwGo(replace){
 const tgt=cwTarget(),scope=replace&&tgt&&ctFind(tgt)?ctKey(tgt):null;
 const keep=!replace?(D.cw||[]):scope?(D.cw||[]).filter(x=>ctKey(x[3])!=scope):[];
 const r=cwParse($("cwt").value,tgt,keep);
 if(!r.ok.length)return;
 if(replace){const n=(D.cw||[]).length-keep.length;
  if(n&&!confirm(scope?`Xóa ${n} từ của chủ đề “${ctFind(tgt)}” và thay bằng danh sách này?`:`Xóa ${n} từ hiện có và thay bằng danh sách này?`))return}
 const room=Math.max(CWMAX-keep.length,0),add=r.ok.slice(0,room),list=keep.concat(add);
 const ct=replace&&!scope?[]:D.ct;
 if(ctAll(list,ct).length>CTMAX){alert("Tối đa "+CTMAX+" chủ đề.");return}
 if(!cwCommit(list,ct))return;
 const tps=[...new Set(add.map(x=>x[3]).filter(Boolean))];
 cwNote=`Đã ${replace?"thay bằng":"thêm"} ${add.length} từ${tps.length==1?` vào chủ đề “${tps[0]}”`:tps.length?` vào ${tps.length} chủ đề`:""}${r.dup?`, bỏ ${r.dup} từ trùng`:""}${r.bad?`, bỏ ${r.bad} dòng sai định dạng`:""}${r.ok.length>add.length?`, ${r.ok.length-add.length} từ vượt giới hạn ${CWMAX}`:""}.`;
 $("md").hidden=true;VM=1;VT=tps.length==1&&add.every(x=>x[3])?tps[0]:"";VU=[];VS=null;sfx.hi();render()}
function cwDel(i){if(!D.cw||!D.cw[i])return;const l=D.cw.slice();l.splice(i,1);if(cwCommit(l)){cwNote="";render()}}
function cwClear(){const n=(D.cw||[]).length;if(n&&confirm("Xóa toàn bộ "+n+" từ và mọi chủ đề của tôi? Việc này không hoàn tác được."))if(cwCommit([],[])){cwNote="";VM=0;VT="";render()}}
// ----- Chủ đề: tạo, đổi tên, xóa -----
function askTopic(old){
 const m=$("md");m.hidden=false;
 m.innerHTML=`<div class="mc wide">${CLOSEX}<h2>${old?"Đổi tên chủ đề":"Tạo chủ đề mới"}</h2>${old?"":`<p class="cw-help">Đặt tên cho chủ đề, ví dụ: Du lịch, Đồ ăn, Công việc. Tạo xong, bấm “+ Thêm từ” để đưa từ vào chủ đề.</p>`}
 <input id="ctn" class="ct-in" maxlength="${CTLEN}" value="${esc(old||"")}" data-old="${esc(old||"")}" placeholder="Tên chủ đề" aria-label="Tên chủ đề">
 <div class="cw-act"><button class="b" onclick="ctSave()">${old?"Lưu":"Tạo chủ đề"}</button></div>
 <button class="lk" onclick="$('md').hidden=true">Đóng</button></div>`;
 const i=$("ctn");i.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();ctSave()}};i.focus();i.select()}
function ctSave(){
 const i=$("ctn"),old=i.dataset.old,n=ctNorm(i.value);
 if(!n){i.focus();return}
 const all=ctAll(),clash=all.find(x=>ctKey(x)==ctKey(n)&&ctKey(x)!=ctKey(old));
 if(clash){alert("Đã có chủ đề tên “"+clash+"”.");return}
 if(!old&&all.length>=CTMAX){alert("Tối đa "+CTMAX+" chủ đề.");return}
 let ct=all.slice(),cw=D.cw||[];
 if(old){ct=ct.map(x=>ctKey(x)==ctKey(old)?n:x);cw=cw.map(x=>ctKey(x[3])==ctKey(old)?[x[0],x[1],x[2]||"",n]:x)}else ct.push(n);
 if(!cwCommit(cw,ct))return;
 cwNote=old?`Đã đổi tên chủ đề thành “${n}”.`:`Đã tạo chủ đề “${n}”. Bấm “+ Thêm từ” để thêm từ vào chủ đề.`;
 $("md").hidden=true;VM=1;VT=n;VU=[];VS=null;sfx.hi();render()}
function ctDel(t){
 $("md").hidden=false;
 $("md").innerHTML=`<div class="mc wide">${CLOSEX}<h2>Xóa chủ đề “${esc(t)}”?</h2><p class="cw-help">Chủ đề có <b>${ctCount(t)}</b> từ. Bạn muốn xóa luôn các từ này hay giữ lại (từ sẽ không còn thuộc chủ đề nào)?</p>
 <div class="cw-act"><button class="b ghost" data-t="${esc(t)}" onclick="ctDo(this.dataset.t,0)">Chỉ xóa chủ đề, giữ từ</button><button class="b ct-danger" data-t="${esc(t)}" onclick="ctDo(this.dataset.t,1)">Xóa cả chủ đề và từ</button></div>
 <button class="lk" onclick="$('md').hidden=true">Hủy</button></div>`}
function ctDo(t,words){
 const k=ctKey(t),cw=words?(D.cw||[]).filter(x=>ctKey(x[3])!=k):(D.cw||[]).map(x=>ctKey(x[3])==k?[x[0],x[1],x[2]||""]:x);
 if(!cwCommit(cw,ctAll().filter(x=>ctKey(x)!=k)))return;
 cwNote=`Đã xóa chủ đề “${t}”${words?" cùng các từ trong đó":", các từ vẫn được giữ lại"}.`;
 $("md").hidden=true;VT="";VM=1;VS=null;render()}
// ----- Chia sẻ chủ đề: xuất ra văn bản để gửi bạn bè, bạn bè dán hoặc chọn file ở "Nhập từ" là có đủ chủ đề lẫn từ -----
function cwText(t){
 const ln=x=>[x[0],x[1],x[2]].filter((s,j)=>j<2||s).map(s=>String(s).replace(/[;\r\n]+/g,", ")).join(" ; "),c=D.cw||[];
 if(t)return "# "+t+"\n"+c.filter(x=>ctKey(x[3])==ctKey(t)).map(ln).join("\n");
 const g=[],free=c.filter(x=>!x[3]);
 if(free.length)g.push(free.map(ln).join("\n"));
 ctAll().forEach(n=>g.push("# "+n+"\n"+c.filter(x=>ctKey(x[3])==ctKey(n)).map(ln).join("\n")));
 return g.join("\n\n")}
function cwShare(t){
 _cwSh={text:cwText(t),name:t?"chu-de-"+ctSlug(t):"tu-vung-cua-toi"};
 $("md").hidden=false;
 $("md").innerHTML=`<div class="mc wide">${CLOSEX}<h2>${t?"Chia sẻ chủ đề “"+esc(t)+"”":"Chia sẻ toàn bộ từ của tôi"}</h2>
 <p class="cw-help">Gửi đoạn văn bản hoặc file này cho bạn bè. Họ mở Lyvora, vào Từ vựng, bấm <b>+ Nhập từ của tôi</b> rồi dán vào (hoặc chọn file) là có đủ chủ đề lẫn từ vựng.</p>
 <textarea id="cws" rows="10" readonly spellcheck="false" aria-label="Nội dung chia sẻ"></textarea>
 <p id="cwcm" class="cw-pv" aria-live="polite"></p>
 <div class="cw-act"><button class="b" onclick="cwCopy()">Sao chép</button><button class="b ghost" onclick="cwDownload()">Tải file .txt</button></div>
 <button class="lk" onclick="$('md').hidden=true">Đóng</button></div>`;
 $("cws").value=_cwSh.text}
function cwCopy(){
 const t=$("cws"),done=()=>{$("cwcm").textContent="Đã sao chép.";pfStat("sh")},
  fb=()=>{try{t.focus();t.select();document.execCommand("copy");done()}catch(e){$("cwcm").textContent="Không sao chép tự động được, hãy bôi đen và sao chép thủ công."}};
 navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t.value).then(done,fb):fb()}
function cwDownload(){
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["\uFEFF"+_cwSh.text],{type:"text/plain;charset=utf-8"}));a.download="lyvora-"+_cwSh.name+".txt";pfStat("sh");
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function cwPanel(){
 const c=D.cw||[],wr=new Set(D.vw||[]),t=VT?ctFind(VT):"",rows=[];
 c.forEach((x,i)=>{if(!t||ctKey(x[3])==ctKey(t))rows.push([x,i])});
 const head=t?`<h2>Chủ đề: ${esc(t)} <small class="mut">(${rows.length} từ)</small></h2>
  <div class="ct-bar"><button class="b ghost" onclick="askImport(VT)">+ Thêm từ</button><button class="b ghost" onclick="askTopic(VT)">Đổi tên</button><button class="b ghost" onclick="cwShare(VT)">Chia sẻ</button><button class="b ghost ct-del" onclick="ctDel(VT)">Xóa chủ đề</button></div>`
  :`<h2>Từ của tôi <small class="mut">(${c.length}/${CWMAX})</small></h2>${c.length?`<div class="ct-bar"><button class="b ghost" onclick="cwShare('')">Chia sẻ tất cả</button></div>`:""}`;
 const list=rows.length?`<div class="cw-list">${rows.slice(0,300).map(([x,i])=>`<div class="cwr"><span><b>${esc(x[0])}</b> <em>${esc(x[1])}</em>${x[2]?` <small>${esc(x[2])}</small>`:""}${!t&&x[3]?` <i class="ct-tag" style="--h:${ctHue(x[3])}">${esc(x[3])}</i>`:""}</span>${wr.has("0|"+x[0])?'<i class="cw-w" title="Từng nhập sai">sai</i>':""}<button class="cwx" aria-label="Xóa từ ${esc(x[0])}" onclick="cwDel(${i})">✕</button></div>`).join("")}${rows.length>300?`<p class="mut" style="text-align:center">…và ${rows.length-300} từ nữa</p>`:""}</div>`
  :`<p class="mut">${t?"Chủ đề này chưa có từ nào. Bấm “+ Thêm từ” để thêm.":"Chưa có từ nào. Bấm “+ Nhập từ của tôi” để thêm danh sách riêng."}</p>`;
 return head+list+(!t&&c.length?`<button class="lk" style="color:var(--no)" onclick="cwClear()">Xóa toàn bộ danh sách và chủ đề</button>`:"")}
addEventListener("keydown",e=>{if(e.key=="Escape"&&$("md")&&!$("md").hidden&&$("md").querySelector(".wide"))$("md").hidden=true});
