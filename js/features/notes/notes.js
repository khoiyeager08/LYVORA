// ===== Sổ tay: "Ghi chú của tôi" (viết tự do) + "Câu đã sai" =====
// D.nt = [{id, t: tiêu đề, b: nội dung, g: [nhãn], p: 1 nếu ghim, c: ngày tạo, u: ngày sửa, r: {k, key, u, label} | null}] theo từng level, lưu cùng tiến độ.
// Định dạng nhẹ: "# Tiêu đề", "**đậm**", "- gạch đầu dòng", "- [ ] ô việc" (bấm tick được ở chế độ Xem).
const NMAX=300,NBODY=20000,NTITLE=80,NTAGS=6,NTAGLEN=20;
let NT=0,NE="",NQ="",NG="",NR=0,_nTm=0,_nDirty=0;   // tab (0 ghi chú, 1 câu sai), ghi chú đang sửa, từ khóa tìm, nhãn lọc, chế độ Xem
const nList=()=>D.nt||[];
const nGet=id=>nList().find(n=>n.id==id);
const nId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const nTitle=n=>n.t||(String(n.b||"").split("\n").map(l=>l.trim().replace(/^#+\s*|^[-*]\s+(\[[ xX]\]\s*)?/,"")).find(Boolean)||"").slice(0,60)||"Ghi chú chưa đặt tên";
const nDate=ts=>{const d=new Date(ts),p=x=>String(x).padStart(2,"0");return dk(d)==today()?"Hôm nay "+p(d.getHours())+":"+p(d.getMinutes()):p(d.getDate())+"/"+p(d.getMonth()+1)+"/"+d.getFullYear()};
const nInl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
function nMd(b){   // chuyển nội dung thành HTML an toàn
 const out=[];String(b).split("\n").forEach((raw,i)=>{
  const l=raw.replace(/\s+$/,""),h=l.match(/^#{1,3}\s+(.*)$/),c=l.match(/^- \[( |x|X)\]\s?(.*)$/),li=l.match(/^[-*]\s+(.*)$/);
  if(!l.trim())out.push('<div class="nm-sp"></div>');
  else if(h)out.push(`<h4 class="nm-h">${nInl(h[1])}</h4>`);
  else if(c){const on=c[1]!=" ";out.push(`<label class="nm-ck"><input type="checkbox" ${on?"checked":""} onchange="noteTick(${i})"><span class="${on?"dn":""}">${nInl(c[2])||"&nbsp;"}</span></label>`)}
  else if(li)out.push(`<div class="nm-li"><i>•</i><span>${nInl(li[1])}</span></div>`);
  else out.push(`<p>${nInl(l)}</p>`)});
 return out.join("")}
function nPrev(n){
 const ls=String(n.b||"").split("\n").map(x=>x.trim()).filter(Boolean),ck=ls.filter(x=>/^- \[[ xX]\]/.test(x)),dn=ck.filter(x=>/^- \[[xX]\]/.test(x));
 const t=ls.filter(x=>!/^- \[[ xX]\]/.test(x)).map(x=>x.replace(/^#+\s*|^[-*]\s+|\*\*/g,"")).join(" · ").slice(0,160);
 return {t,ck:ck.length,dn:dn.length}}
// ----- lưu -----
function nPend(){_nDirty=1;const s=$("nst");if(s)s.textContent="Đang lưu…";clearTimeout(_nTm);_nTm=setTimeout(nFlush,600)}
function nFlush(){clearTimeout(_nTm);if(!_nDirty)return;_nDirty=0;const ok=save(),s=$("nst");if(s)s.textContent=ok?"Đã lưu":"Không lưu được: trình duyệt đã hết dung lượng"}
addEventListener("pagehide",nFlush);addEventListener("visibilitychange",()=>{if(document.hidden)nFlush()});
function noteSet(f,v){const n=nGet(NE);if(!n)return;n[f]=f=="t"?v.slice(0,NTITLE):v.slice(0,NBODY);n.u=Date.now();nPend();
 if(f=="b"){const c=$("ntc");if(c)c.textContent=n.b.length+" / "+NBODY}}
function noteTags(v){const n=nGet(NE);if(!n)return;const seen=new Set(),a=[];
 v.split(/[,;]/).map(x=>x.replace(/\s+/g," ").trim().slice(0,NTAGLEN)).forEach(x=>{const k=x.toLowerCase();if(x&&!seen.has(k)){seen.add(k);a.push(x)}});
 n.g=a.slice(0,NTAGS);n.u=Date.now();$("ntg").value=n.g.join(", ");nPend()}
function noteNew(ref){
 if(nList().length>=NMAX){alert("Tối đa "+NMAX+" ghi chú. Hãy xóa bớt ghi chú cũ.");return null}
 const n={id:nId(),t:"",b:"",g:[],p:0,c:Date.now(),u:Date.now(),r:ref||null};D.nt.push(n);return n}
function noteAdd(){const n=noteNew();if(!n)return;NE=n.id;NR=0;_nDirty=1;nFlush();render();const b=$("ntb");if(b)b.focus()}
function noteOpen(id){NE=id;NR=0;render();scrollTo(0,0)}
function noteBack(){
 nFlush();const n=nGet(NE);
 if(n&&!n.t&&!String(n.b).trim()){D.nt=D.nt.filter(x=>x!=n);save()}
 NE="";render();scrollTo(0,0)}
function notePin(){const n=nGet(NE);if(!n)return;n.p=n.p?0:1;n.u=Date.now();_nDirty=1;nFlush();render()}
function noteDel(){const n=nGet(NE);if(!n||!confirm("Xóa ghi chú “"+nTitle(n)+"”? Việc này không hoàn tác được."))return;
 D.nt=D.nt.filter(x=>x!=n);save();NE="";render();scrollTo(0,0)}
function noteMode(r){nFlush();NR=r;render()}
function noteTick(i){const n=nGet(NE);if(!n)return;const l=n.b.split("\n");
 l[i]=l[i].replace(/^- \[( |x|X)\]/,(m,c)=>"- ["+(c==" "?"x":" ")+"]");n.b=l.join("\n");n.u=Date.now();_nDirty=1;nFlush();vR()}
function noteFmt(k){
 const ta=$("ntb");if(!ta)return;const v=ta.value,s=ta.selectionStart,e=ta.selectionEnd;let nv,a,b;
 if(k=="b"){const sel=v.slice(s,e)||"in đậm";nv=v.slice(0,s)+"**"+sel+"**"+v.slice(e);a=s+2;b=a+sel.length}
 else{const p={h:"# ",l:"- ",c:"- [ ] "}[k],ls=s?v.lastIndexOf("\n",s-1)+1:0;nv=v.slice(0,ls)+p+v.slice(ls);a=b=s+p.length}
 if(nv.length>NBODY)return;ta.value=nv;ta.focus();ta.setSelectionRange(a,b);noteSet("b",nv)}
function noteGo(){
 const n=nGet(NE);if(!n||!n.r)return;nFlush();const r=n.r,[u,en]=String(r.key||"").split("|");
 if(r.k=="w"&&!+u){nav("voc");if(V=="voc"){VM=1;VT="";VU=[];cwNote="";render()}}
 else{nav("ref");if(V=="ref"){R=+r.u||+u||1;RS=r.k=="w"?en:"";RK="";render()}}}
// ----- xuất file -----
function noteText(n){return (n.t?"# "+n.t+"\n":"")+(n.g&&n.g.length?"Nhãn: "+n.g.join(", ")+"\n":"")+(n.r?"Gắn với: "+n.r.label+"\n":"")+"\n"+n.b}
function noteExport(id){
 const l=id?[nGet(id)].filter(Boolean):nList().slice().sort((a,b)=>b.u-a.u);if(!l.length)return;
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["\uFEFF"+l.map(noteText).join("\n\n---\n\n")],{type:"text/markdown;charset=utf-8"}));
 a.download="lyvora-"+(id?"ghi-chu-"+ctSlug(nTitle(l[0])):"tat-ca-ghi-chu")+".md";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
// ----- danh sách -----
function noteSearch(v){NQ=v;noteFill()}
function noteTag(t){NG=NG==t?"":t;render()}
function noteFill(){
 const box=$("nls");if(!box)return;
 const toks=dqNorm(NQ).split(/\s+/).filter(Boolean);
 const l=nList().filter(n=>(!NG||(n.g||[]).includes(NG))&&toks.every(t=>dqNorm([n.t,n.b,(n.g||[]).join(" ")].join(" ")).includes(t)))
  .sort((a,b)=>(b.p||0)-(a.p||0)||b.u-a.u);
 box.innerHTML=l.length?`<div class="nt-g">${l.map(n=>{const pv=nPrev(n);
  return `<button class="nt-c" onclick="noteOpen('${n.id}')"><b>${n.p?'<span class="nt-pin" title="Đã ghim">📌</span>':""}<span>${esc(nTitle(n))}</span></b>${pv.t?`<p>${esc(pv.t)}</p>`:""}${pv.ck?`<span class="nt-ck">${pv.dn}/${pv.ck} việc đã xong</span>`:""}
  <div class="nt-f">${(n.g||[]).map(t=>`<i class="ct-tag" style="--h:${ctHue(t)}">${esc(t)}</i>`).join("")}${n.r?`<i class="nt-rf">Gắn với mục học</i>`:""}<span>${nDate(n.u)}</span></div></button>`}).join("")}</div>`
  :`<div class="c"><p class="mut" style="margin:0">${nList().length?"Không có ghi chú nào khớp.":"Chưa có ghi chú nào. Bấm “+ Ghi chú mới” để viết bất cứ điều gì bạn muốn: mẹo ngữ pháp, câu ví dụ, việc cần ôn… Khi đang học, nút ✎ ở góc màn hình giúp bạn ghi nhanh ngay tại chỗ."}</p></div>`}
function noteListView(){
 const tags=[...new Set(nList().flatMap(n=>n.g||[]))].sort((a,b)=>a.localeCompare(b));
 return `<div class="nt-bar"><input id="nqi" type="search" class="ct-in" autocomplete="off" placeholder="Tìm trong ghi chú…" aria-label="Tìm ghi chú" value="${esc(NQ)}" oninput="noteSearch(this.value)"><button class="b" onclick="noteAdd()">+ Ghi chú mới</button>${nList().length?`<button class="b ghost" onclick="noteExport('')">Xuất tất cả</button>`:""}</div>
 ${tags.length?`<div class="pills">${tags.map(t=>`<button class="hc ${NG==t?"on":""}" style="--h:${ctHue(t)}" aria-pressed="${NG==t}" data-g="${esc(t)}" onclick="noteTag(this.dataset.g)">${esc(t)}</button>`).join("")}</div>`:""}
 <div id="nls"></div><p class="mut" style="font-size:.82rem;margin-top:14px">${nList().length}/${NMAX} ghi chú. Ghi chú lưu trong trình duyệt và đi theo file sao lưu tiến độ.</p>`}
function noteEditView(n){
 const tg=(n.g||[]).join(", ");
 return `<div class="nt-ed"><div class="nt-top"><button class="lk" onclick="noteBack()">← Tất cả ghi chú</button><span id="nst" class="mut nt-st" role="status">Đã lưu</span>
 <div class="nt-act"><button class="b ghost" onclick="notePin()">${n.p?"Bỏ ghim":"📌 Ghim"}</button><button class="b ghost" onclick="noteExport('${n.id}')">Tải .md</button><button class="b ghost ct-del" onclick="noteDel()">Xóa</button></div></div>
 ${n.r?`<div class="nt-ref"><span>Gắn với: <b>${esc(n.r.label)}</b></span><button class="lk" onclick="noteGo()">Đi tới</button></div>`:""}
 <input id="nti" class="nt-title" maxlength="${NTITLE}" placeholder="Tiêu đề (có thể bỏ trống)" aria-label="Tiêu đề ghi chú" value="${esc(n.t)}" oninput="noteSet('t',this.value)">
 <div class="pills nt-mode"><button class="hc ${NR?"":"on"}" style="--h:250" aria-pressed="${!NR}" onclick="noteMode(0)">Viết</button><button class="hc ${NR?"on":""}" style="--h:250" aria-pressed="${!!NR}" onclick="noteMode(1)">Xem</button></div>
 ${NR?`<div class="nt-read">${n.b.trim()?nMd(n.b):'<p class="mut">Ghi chú đang trống. Chuyển sang “Viết” để bắt đầu.</p>'}</div>`
 :`<div class="nt-fmt" role="toolbar" aria-label="Định dạng"><button onclick="noteFmt('b')" title="In đậm"><b>B</b></button><button onclick="noteFmt('h')" title="Tiêu đề">Tiêu đề</button><button onclick="noteFmt('l')" title="Gạch đầu dòng">• Danh sách</button><button onclick="noteFmt('c')" title="Ô việc cần làm">☑ Ô việc</button></div>
 <textarea id="ntb" class="nt-body" maxlength="${NBODY}" spellcheck="false" placeholder="Viết bất cứ điều gì bạn muốn: mẹo ngữ pháp, câu ví dụ, việc cần ôn…&#10;&#10;# Tiêu đề   **in đậm**   - gạch đầu dòng   - [ ] ô việc" aria-label="Nội dung ghi chú" oninput="noteSet('b',this.value)">${esc(n.b)}</textarea><div class="nt-cnt mut"><span id="ntc">${n.b.length} / ${NBODY}</span></div>`}
 <label class="ct-l" for="ntg" style="margin-top:14px">Nhãn <span class="mut">(cách nhau bằng dấu phẩy, tối đa ${NTAGS})</span></label>
 <input id="ntg" class="ct-in" maxlength="140" placeholder="Ví dụ: ngữ pháp, hay nhầm" value="${esc(tg)}" onchange="noteTags(this.value)"></div>`}
function noteWrongView(){return noteWrong()}
const note=()=>{
 const nw=D.w.map(x=>IX[x]).filter(x=>x!=null).length,e=NE&&nGet(NE);
 if(e&&!NT)return noteEditView(e);
 NE="";
 const tabs=`<h2>Sổ tay</h2><div class="pills nt-tabs"><button class="hc ${NT?"":"on"}" style="--h:250" aria-pressed="${!NT}" onclick="NT=0;render()">Ghi chú của tôi (${nList().length})</button><button class="hc ${NT?"on":""}" style="--h:355" aria-pressed="${!!NT}" onclick="NT=1;render()">Câu đã sai (${nw})</button></div>`;
 setTimeout(noteFill,0);
 return tabs+(NT?noteWrongView():noteListView())};
// ----- ghi nhanh từ bất kỳ màn học nào -----
function noteCtx(){
 if(S&&S.i<S.ids.length&&S.mode!="exam"){const id=S.ids[S.i],q=Q[id];if(q){const t=String(q[2]).replace(/\s+/g," ").slice(0,70);return{k:"q",key:KEY[id],u:q[0],label:"Unit "+q[0]+" · "+t,show:"Câu hỏi hiện tại: "+t}}}
 if(V=="voc"&&VS&&VS.i<VS.ids.length){const p=VS.ids[VS.i];return{k:"w",key:vKey(p),u:p[0],label:p[1]+" · "+p[2],show:"Từ: "+(VS.fb?p[1]+" · ":"")+p[2]}}
 if(V=="fc"&&FS&&FS.i<FS.q.length){const p=FS.q[FS.i].p;return{k:"w",key:vKey(p),u:p[0],label:p[1]+" · "+p[2],show:FS.flip?"Thẻ: "+p[1]+" · "+p[2]:"Thẻ hiện tại"}}
 if(V=="ref"&&UN[R-1])return{k:"r",key:"u"+R,u:R,label:"Unit "+R+" · "+UN[R-1],show:"Unit "+R+" · "+UN[R-1]};
 return null}
function noteFab(){const b=$("nq");if(!b)return;
 b.hidden=!(V!="hub"&&V!="game"&&V!="note"&&LV[CUR]&&LV[CUR].ok&&!(S&&S.mode=="exam"&&S.i<S.ids.length))}
function noteQuick(){
 if(!LV[CUR]||!LV[CUR].ok)return;const cx=noteCtx(),m=$("md");m.hidden=false;
 m.innerHTML=`<div class="mc wide">${CLOSEX}<h2>Ghi chú nhanh</h2>${cx?`<p class="cw-help nq-cx">${esc(cx.show)}</p>`:""}
 <textarea id="nqt" rows="6" maxlength="${NBODY}" spellcheck="false" placeholder="Viết điều bạn muốn nhớ…" aria-label="Nội dung ghi chú" onkeydown="event.stopPropagation();noteQKey(event)"></textarea>
 <div class="cw-act"><button class="b" onclick="noteQSave()">Lưu ghi chú</button></div>
 <p class="mut" style="font-size:.82rem;margin:0 0 6px">Ctrl + Enter để lưu. Xem và sửa lại ở tab Sổ tay.</p></div>`;
 $("nqt").focus()}
function noteQKey(e){
 if(e.key=="Escape"){e.preventDefault();noteQClose()}
 else if(e.key=="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();noteQSave()}}
function noteQClose(){$("md").hidden=true;if(V=="voc"&&VS&&!VS.fb)vFocus()}
function noteQSave(){
 const t=$("nqt").value.trim();if(!t){$("nqt").focus();return}
 const cx=noteCtx(),n=noteNew(cx?{k:cx.k,key:cx.key,u:cx.u,label:cx.label}:null);if(!n)return;
 n.b=t.slice(0,NBODY);
 if(!save()){D.nt=D.nt.filter(x=>x!=n);alert("Không lưu được vì trình duyệt hết dung lượng.");return}
 sfx.hi();$("live").textContent="Đã lưu ghi chú";noteQClose()}
