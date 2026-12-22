// ===== Thời khóa biểu tuần: người học tự tạo các khối giờ (ngủ, ăn, học, đi chơi…) và chỉnh sửa =====
// D.pl.bk = [{id, t: tên, cat, h: màu (hue), s, e: phút trong ngày (e <= s nghĩa là qua nửa đêm), note,
//             rp:[thứ 0=T2..6=CN] lặp hằng tuần, c: ngày bắt đầu | d: ngày (một lần), go: mục tiêu Lyvora tùy chọn {ty,n,u,s,e,lv}}]
// Khối có "go" tự theo dõi tiến độ (dùng chung bộ đếm với tab Mục tiêu) và có nút Bắt đầu.
const BKMAX=200,TT_H=44,TT_HUES=[270,225,195,150,48,30,355,330],WD_FULL=["Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy","Chủ nhật"];
const TT_CATS=[{k:"hoc",n:"Học",i:"📚",h:270},{k:"ngu",n:"Ngủ",i:"😴",h:225},{k:"an",n:"Ăn",i:"🍚",h:30},{k:"van",n:"Vận động",i:"🏃",h:150},{k:"choi",n:"Đi chơi",i:"🎈",h:330},{k:"lam",n:"Làm việc",i:"💼",h:48},{k:"khac",n:"Khác",i:"📌",h:215}];
let PD="",PM=null,PR=0,_bk={},_bkD="";   // ngày đang xem, chế độ (1 ngày / cả tuần), hiện cả đêm, khối đang sửa, ngày của khối vừa bấm
const ttCatOf=b=>TT_CATS.find(c=>c.k==b.cat)||TT_CATS[TT_CATS.length-1];
const ttDay=()=>PD||today();
const ttFmt=m=>String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const ttMin=s=>{const m=/^(\d{1,2}):(\d{2})$/.exec(s||"");return m?+m[1]*60+ +m[2]:null};
const ttR=()=>PR?{a:0,b:1440}:{a:360,b:1440};
const ttOn=(b,d)=>!D.pl.sk[d+"|"+b.id]&&(b.rp&&b.rp.length?d>=b.c&&b.rp.includes(plWd(d)):b.d==d);
function ttSeg(d){   // các đoạn hiển thị trong ngày d, kể cả phần của khối qua nửa đêm từ hôm trước
 const out=[],pd=plAdd(d,-1);
 D.pl.bk.forEach(b=>{const over=b.e<=b.s;
  if(ttOn(b,d))out.push({b,d,s:b.s,e:over?1440:b.e});
  if(over&&b.e>0&&ttOn(b,pd))out.push({b,d:pd,s:0,e:b.e})});
 return out}
function ttLay(segs){   // xếp các khối chồng giờ cạnh nhau
 segs.sort((a,b)=>a.s-b.s||b.e-a.e);const cl=[];let end=-1;
 segs.forEach(g=>{if(!cl.length||g.s>=end){cl.push([g]);end=g.e}else{cl[cl.length-1].push(g);end=Math.max(end,g.e)}});
 cl.forEach(c=>{const ln=[];c.forEach(g=>{let i=ln.findIndex(x=>x<=g.s);if(i<0){i=ln.length;ln.push(0)}ln[i]=g.e;g.l=i});c.forEach(g=>g.n=ln.length)})}
function ttCol(d,R){
 const segs=ttSeg(d).filter(g=>g.e>R.a&&g.s<R.b),td=today();ttLay(segs);
 const bl=segs.map(g=>{
  const b=g.b,s=Math.max(g.s,R.a),e=Math.min(g.e,R.b),top=(s-R.a)*TT_H/60,h=Math.max((e-s)*TT_H/60,22),w=100/g.n,c=ttCatOf(b),ps=plPseudo(b);
  const gb=ps?`<em class="tt-g">${plDone(ps,g.d)?"✓":Math.floor(plVal(ps,g.d))+"/"+plNeed(ps)}</em>`:"";
  return `<button class="tt-b" style="top:${top}px;height:${h-2}px;left:calc(${(g.l*w).toFixed(2)}% + 1px);width:calc(${w.toFixed(2)}% - 3px);--h:${b.h}" onclick="event.stopPropagation();ttEdit('${b.id}','${g.d}')" aria-label="${esc(b.t)}, ${ttFmt(b.s)} đến ${ttFmt(b.e)}, ${WD_FULL[plWd(g.d)]} ${plLbl(g.d)}"><span class="tt-t1"><i>${c.i}</i><b>${esc(b.t)}</b>${gb}</span>${h>=46?`<small>${ttFmt(b.s)} – ${ttFmt(b.e)}</small>`:""}</button>`}).join("");
 const now=new Date(),nm=now.getHours()*60+now.getMinutes(),nl=d==td&&nm>=R.a&&nm<R.b?`<i class="tt-now" style="top:${(nm-R.a)*TT_H/60}px"></i>`:"";
 return `<div class="tt-col ${d==td?"now":""}" style="--th:${TT_H}px;height:${(R.b-R.a)*TT_H/60}px" onclick="ttAdd('${d}',event)">${bl}${nl}</div>`}
function ttView(){
 if(PM===null)PM=innerWidth<761?1:0;
 const td=today(),pd=ttDay(),R=ttR(),mon=plAdd(pd,-plWd(pd)),wk=[0,1,2,3,4,5,6].map(i=>plAdd(mon,i)),days=PM?[pd]:wk;
 const title=PM?(pd==td?"Hôm nay":WD_FULL[plWd(pd)])+" · "+plLbl(pd):wk.includes(td)?"Tuần này":plLbl(wk[0])+" – "+plLbl(wk[6]);
 const step=PM?1:7,hrs=[];for(let m=R.a;m<R.b;m+=60)hrs.push(m);
 const hd=PM?`<div class="tt-dh now-h">${WD_FULL[plWd(pd)]}, ${plLbl(pd)}</div>`:days.map((d,i)=>`<button class="tt-dh ${d==td?"now-h":""}" onclick="PD='${d}';PM=1;render()" aria-label="Xem ${WD_FULL[i]} ${plLbl(d)}">${WD[i]}<small>${plLbl(d)}</small></button>`).join("");
 return `<div class="tt-bar"><div class="pills tt-mode"><button class="hc ${PM?"on":""}" style="--h:250" aria-pressed="${!!PM}" onclick="PM=1;render()">Ngày</button><button class="hc ${PM?"":"on"}" style="--h:250" aria-pressed="${!PM}" onclick="PM=0;render()">Tuần</button></div>
  <div class="tt-nav"><button class="b ghost" onclick="PD=plAdd(ttDay(),-${step});render()" aria-label="${PM?"Ngày trước":"Tuần trước"}">‹</button><b>${title}</b><button class="b ghost" onclick="PD=plAdd(ttDay(),${step});render()" aria-label="${PM?"Ngày sau":"Tuần sau"}">›</button>${(PM?pd!=td:!wk.includes(td))?`<button class="lk" onclick="PD='';render()">Về hôm nay</button>`:""}</div>
  <div class="tt-acts"><button class="hc ${PR?"on":""}" style="--h:225" aria-pressed="${!!PR}" onclick="PR=${PR?0:1};render()">Hiện cả đêm</button><button class="b" onclick="ttAdd('${PM?pd:td}')">+ Thêm khối</button></div></div>
 ${PM?`<div class="pills tt-days" role="group" aria-label="Chọn ngày">${wk.map((d,i)=>`<button class="hc ${d==pd?"on":""}" style="--h:250" aria-pressed="${d==pd}" onclick="PD='${d}';render()">${WD[i]} ${plLbl(d)}</button>`).join("")}</div>`:""}
 ${D.pl.bk.length?"":`<div class="c tt-empty"><h3>Thời khóa biểu của bạn còn trống</h3><p class="mut">Bấm vào ô giờ bất kỳ để thêm một khối: ngủ, ăn, học, đi chơi… Hoặc bắt đầu từ một mẫu rồi chỉnh theo ý bạn.</p><div class="acts"><button class="b" onclick="ttPreset()">Tạo thời khóa biểu mẫu</button></div></div>`}
 <div class="tt-wrap"><div class="tt-in ${PM?"":"wk"}" style="--n:${days.length}"><div class="tt-hd"><span></span>${hd}</div>
  <div class="tt-body"><div class="tt-ax" style="height:${(R.b-R.a)*TT_H/60}px">${hrs.map(m=>`<span style="top:${(m-R.a)*TT_H/60}px">${String(m/60).padStart(2,"0")}:00</span>`).join("")}</div>${days.map(d=>ttCol(d,R)).join("")}</div></div></div>
 <p class="mut tt-tip">Bấm vào ô trống để thêm khối, bấm vào khối để sửa. Khối lặp hằng tuần, sửa một lần là áp dụng cho mọi tuần.</p>`}
// ----- thêm / sửa khối -----
function ttBlank(d,s){const c=TT_CATS[0];return{t:"",cat:c.k,h:c.h,st:s,en:(s+60)%1440,mode:"week",rp:[plWd(d)],d,note:"",g:null}}
function ttAdd(d,ev){
 let s=540;if(ev&&ev.currentTarget&&ev.currentTarget.getBoundingClientRect){const r=ev.currentTarget.getBoundingClientRect();s=Math.max(0,Math.min(1410,ttR().a+Math.floor((ev.clientY-r.top)/TT_H*2)*30))}
 _bk=ttBlank(d||today(),s);_bkD="";ttOpen()}
function ttEdit(id,date){
 const b=D.pl.bk.find(x=>x.id==id);if(!b)return;
 _bk={id,t:b.t,cat:b.cat,h:b.h,st:b.s,en:b.e,mode:b.rp&&b.rp.length?"week":"once",rp:b.rp&&b.rp.length?b.rp.slice():[0,1,2,3,4,5,6],d:b.d||date||today(),note:b.note||"",g:b.go?Object.assign({},b.go):null};_bkD=date||"";ttOpen()}
function ttOpen(){const m=$("md");m.hidden=false;m.innerHTML=`<div class="mc wide">${CLOSEX}<h2>${_bk.id?"Sửa khối giờ":"Thêm khối giờ"}</h2><div id="ttf"></div></div>`;ttPaint()}
function ttRead(){
 const o=Object.assign({},_bk),g=id=>$(id);
 if(g("btt"))o.t=g("btt").value;if(g("bts")){const v=ttMin(g("bts").value);if(v!=null)o.st=v}if(g("bte")){const v=ttMin(g("bte").value);if(v!=null)o.en=v}
 if(g("bnote"))o.note=g("bnote").value;if(g("bd"))o.d=g("bd").value;
 const md=document.querySelector('input[name="brp"]:checked');if(md)o.mode=md.value;
 if(g("bwd0"))o.rp=[0,1,2,3,4,5,6].filter(i=>g("bwd"+i).checked);
 if(g("gty")){const ty=g("gty").value;
  if(!ty)o.g=null;
  else{const lv=g("plv")?+g("plv").value:(o.g&&o.g.lv)||CUR||plLevels()[0]||2;
   o.g={ty,n:g("pn")?+g("pn").value:PL_DN[ty]||1,u:g("pu")?+g("pu").value:0,s:g("ps")?g("ps").value:"",e:g("pe")?g("pe").value:"exam",lv}}}
 return o}
function ttRepaint(){
 const prev=_bk;_bk=ttRead();
 if(_bk.g&&(!prev.g||prev.g.ty!=_bk.g.ty||prev.g.lv!=_bk.g.lv))_bk.g={ty:_bk.g.ty,n:PL_DN[_bk.g.ty]||1,u:0,s:"",e:"exam",lv:_bk.g.lv};
 ttPaint()}
function ttPick(k){_bk=ttRead();const old=ttCatOf(_bk),c=TT_CATS.find(x=>x.k==k);if(!_bk.t.trim()||_bk.t==old.n)_bk.t=c.n;_bk.cat=k;_bk.h=c.h;ttPaint()}
function ttHue(h){_bk=ttRead();_bk.h=h;ttPaint()}
function ttHint(){const s=ttMin($("bts").value),e=ttMin($("bte").value);
 $("bth").textContent=s==null||e==null?"":s==e?"Giờ bắt đầu và kết thúc không được trùng nhau.":e<s?"Khối này kéo dài qua nửa đêm, sang ngày hôm sau.":"Dài "+(e-s>=60?Math.floor((e-s)/60)+" giờ"+((e-s)%60?" "+(e-s)%60+" phút":""):(e-s)+" phút")+"."}
function ttPaint(){
 const o=_bk,sel=plSel,lvs=plLevels(),ps=o.g&&o.id?plPseudo({id:o.id,c:today(),rp:o.mode=="week"?o.rp:null,d:o.d,go:o.g}):null;
 const goal=o.id&&o.g&&(o.mode=="week"?o.rp.includes(plWd(today())):o.d==today());
 $("ttf").innerHTML=`<label class="ct-l" for="btt">Tên khối</label><input id="btt" class="ct-in" maxlength="40" placeholder="Ví dụ: Ngủ, Ăn trưa, Học Flashcard" value="${esc(o.t)}">
 <div class="ct-l">Loại</div><div class="pills tt-cats">${TT_CATS.map(c=>`<button type="button" class="hc ${o.cat==c.k?"on":""}" style="--h:${c.h}" aria-pressed="${o.cat==c.k}" onclick="ttPick('${c.k}')">${c.i} ${c.n}</button>`).join("")}</div>
 <div class="ct-l">Màu</div><div class="tt-sw" role="group" aria-label="Màu của khối">${TT_HUES.map(h=>`<button type="button" class="${o.h==h?"on":""}" style="--h:${h}" aria-label="Màu ${h}" aria-pressed="${o.h==h}" onclick="ttHue(${h})"></button>`).join("")}</div>
 <div class="tt-tm"><div><label class="ct-l" for="bts">Bắt đầu</label><input id="bts" type="time" step="300" class="ct-in" value="${ttFmt(o.st)}" onchange="ttHint()"></div><div><label class="ct-l" for="bte">Kết thúc</label><input id="bte" type="time" step="300" class="ct-in" value="${ttFmt(o.en)}" onchange="ttHint()"></div></div><p id="bth" class="mut tt-hint" aria-live="polite"></p>
 <div class="ct-l">Khi nào</div><div class="pl-rp"><label><input type="radio" name="brp" value="week" ${o.mode=="week"?"checked":""} onchange="ttRepaint()"> Lặp hằng tuần</label><label><input type="radio" name="brp" value="once" ${o.mode=="once"?"checked":""} onchange="ttRepaint()"> Một lần</label></div>
 ${o.mode=="week"?`<div class="pl-wds" role="group" aria-label="Các ngày trong tuần">${WD.map((n,i)=>`<label class="pl-wd"><input type="checkbox" id="bwd${i}" ${o.rp.includes(i)?"checked":""}><span>${n}</span></label>`).join("")}</div>`:`<input id="bd" type="date" class="ct-in" value="${esc(o.d)}" aria-label="Ngày">`}
 <label class="ct-l" for="bnote">Ghi chú</label><textarea id="bnote" class="ct-in" rows="2" maxlength="200" placeholder="Không bắt buộc">${esc(o.note)}</textarea>
 <label class="ct-l" for="gty">Mục tiêu học trên Lyvora <span class="mut">(tùy chọn, tự đánh dấu khi đủ)</span></label>
 <select id="gty" class="ct-in" onchange="ttRepaint()">${sel("","Không gắn",o.g?o.g.ty:"")}${["q","f","v","rv","ex"].map(k=>sel(k,PL_TY[k],o.g?o.g.ty:"")).join("")}</select>
 ${o.g?(lvs.length>1?`<label class="ct-l" for="plv">Level</label><select id="plv" class="ct-in" onchange="ttRepaint()">${lvs.map(n=>sel(n,"Level "+n,o.g.lv)).join("")}</select>`:"")+plFields(o.g):""}
 ${goal&&ps?`<div class="tt-goal"><span>Hôm nay: <b>${plTitle(ps)}</b> · ${plDone(ps,today())?"đã xong":Math.floor(plVal(ps,today()))+"/"+plNeed(ps)}</span>${plDone(ps,today())?"":`<button class="b" onclick="$('md').hidden=true;plStart('${o.id}')">Bắt đầu</button>`}</div>`:""}
 <div class="cw-act"><button class="b" onclick="ttSave()">${o.id?"Lưu":"Thêm vào thời khóa biểu"}</button></div>
 ${o.id?`<div class="tt-more">${o.mode=="week"&&_bkD?`<button class="lk" onclick="ttSkip('${o.id}','${_bkD}')">Bỏ qua ngày ${plLbl(_bkD)}</button>`:""}<button class="lk" style="color:var(--no)" onclick="ttDel('${o.id}')">Xóa khối</button></div>`:""}`;
 ttHint()}
function ttSave(){
 const o=ttRead(),old=o.id?D.pl.bk.find(x=>x.id==o.id):null;
 if(o.st==null||o.en==null||o.st==o.en){alert("Hãy chọn giờ bắt đầu và kết thúc khác nhau.");return}
 if(o.mode=="week"&&!o.rp.length){alert("Hãy chọn ít nhất một ngày trong tuần.");return}
 if(o.mode=="once"&&!/^\d{4}-\d{2}-\d{2}$/.test(o.d||"")){alert("Hãy chọn ngày.");return}
 if(!old&&D.pl.bk.length>=BKMAX){alert("Tối đa "+BKMAX+" khối. Hãy xóa bớt khối cũ.");return}
 if(o.g&&!(o.g.ty=="ex"||(o.g.n>=1&&o.g.n<=500))){alert("Số lượng mục tiêu phải từ 1 đến 500.");return}
 const b={id:o.id||plId(),t:String(o.t).trim().slice(0,40)||ttCatOf(o).n,cat:o.cat,h:o.h,s:o.st,e:o.en};
 if(String(o.note).trim())b.note=String(o.note).trim().slice(0,200);
 if(o.mode=="week"){b.rp=o.rp;b.c=old&&old.rp&&old.rp.length?old.c:today()}else b.d=o.d;
 if(o.g){b.go={ty:o.g.ty,lv:o.g.lv||CUR||plLevels()[0]||2};if(o.g.ty!="ex")b.go.n=Math.round(o.g.n);if(o.g.ty=="q"&&o.g.u)b.go.u=o.g.u;if((o.g.ty=="f"||o.g.ty=="v")&&o.g.s)b.go.s=o.g.s;if(o.g.ty=="ex")b.go.e=o.g.e}
 if(old)D.pl.bk[D.pl.bk.indexOf(old)]=b;else D.pl.bk.push(b);
 if(!save()){alert("Không lưu được vì trình duyệt hết dung lượng.");return}
 $("md").hidden=true;sfx.hi();render()}
function ttDel(id){const b=D.pl.bk.find(x=>x.id==id);if(!b||!confirm("Xóa khối “"+b.t+"”"+(b.rp&&b.rp.length?" khỏi mọi tuần":"")+"?"))return;
 D.pl.bk=D.pl.bk.filter(x=>x!=b);save();$("md").hidden=true;render()}
function ttSkip(id,d){D.pl.sk[d+"|"+id]=1;save();$("md").hidden=true;render()}
function ttPreset(){
 const c=today(),all=[0,1,2,3,4,5,6],mk=(t,cat,s,e,rp)=>D.pl.bk.push({id:plId(),t,cat,h:ttCatOf({cat}).h,s,e,rp:rp.slice(),c});
 mk("Ngủ","ngu",1350,360,all);mk("Ăn sáng","an",390,420,all);mk("Ăn trưa","an",690,750,all);mk("Ăn tối","an",1110,1170,all);
 mk("Học","hoc",1170,1260,all);mk("Vận động","van",1020,1065,[0,2,4]);mk("Đi chơi","choi",840,1080,[5]);
 save();render()}
// ----- thẻ "Lịch hôm nay" ở cuối Trang chủ: chỉ hiện khi hôm nay có gì đó -----
function planHubCard(){
 const d=today(),n=new Date(),nm=n.getHours()*60+n.getMinutes(),segs=ttSeg(d).filter(g=>g.d==d&&g.e>nm).sort((a,b)=>a.s-b.s),{l,n:dn}=plSum(d);
 if(!segs.length&&!l.length)return "";
 return `<section class="d-card pl-hub"><h2 class="d-h">Lịch hôm nay<button class="lk" onclick="jump('plan')">Mở lịch học</button></h2>
 ${segs.slice(0,5).map(g=>{const b=g.b,c=ttCatOf(b),ps=plPseudo(b),go=ps&&!plDone(ps,d);
  return `<div class="tt-hr ${g.s<=nm?"cur":""}" style="--h:${b.h}"><span class="tt-ht">${ttFmt(g.s)}</span><i>${c.i}</i><b>${esc(b.t)}</b>${go?`<button class="b pl-go" onclick="plStart('${b.id}')">Bắt đầu</button>`:""}</div>`}).join("")}
 ${segs.length>5?`<p class="mut" style="margin:6px 0 0;font-size:.86rem">…và ${segs.length-5} khối nữa</p>`:""}
 ${l.length?`<p class="pl-ex" style="margin:10px 0 0">Mục tiêu hôm nay: <b>${dn}/${l.length}</b> việc xong</p>`:""}</section>`}
