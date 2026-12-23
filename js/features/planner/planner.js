// ===== Lịch học (Study Planner) =====
// D.pl = {tasks:[...], dn:{"ngày|id":1}, sk:{"ngày|id":1}, ex:"YYYY-MM-DD"}   (dùng chung mọi level, đi theo file sao lưu)
// task = {id, ty, lv, n, u, s, e, ti, c: ngày bắt đầu, rp:[thứ 0=T2..6=CN] (lặp) | d: ngày (một lần), x: ngày kết thúc, g: 1 nếu do "Gợi ý lịch" tạo}
// D.pg = {ngày:{level:{q:{unit:n}, f:{nguồn:n}, v:{nguồn:n}, rv:n, ex:{tên bài thi:n}}}}: bộ đếm hoạt động theo ngày để tự đánh dấu việc đã xong.
D.pl=D.pl||{};D.pl.tasks=D.pl.tasks||[];D.pl.dn=D.pl.dn||{};D.pl.sk=D.pl.sk||{};D.pl.bk=D.pl.bk||[];D.pg=D.pg||{};
(()=>{const lim=(()=>{const d=new Date();d.setDate(d.getDate()-400);return dk(d)})();Object.keys(D.pg).forEach(k=>{if(k<lim)delete D.pg[k]})})();
const PLMAX=100,PL_TY={q:"Luyện tập (số câu)",f:"Flashcard (số thẻ)",v:"Luyện từ vựng (số từ)",tm:"Học đủ thời gian (phút)",rv:"Ôn câu sai (số câu)",ex:"Làm bài thi",fr:"Việc tự do (tự tick)"};
const PL_EX={exam:"Thi thử có giờ",gram:"Thi ngữ pháp",vocab:"Thi từ vựng",read:"Thi đọc hiểu"},PL_DN={q:20,f:15,v:15,tm:20,rv:10},WD=["T2","T3","T4","T5","T6","T7","CN"];
let PV=0,_plF={};   // tab (0 thời khóa biểu, 1 mục tiêu), biểu mẫu đang mở
const plD=s=>new Date(s+"T00:00:00"),plWd=s=>(plD(s).getDay()+6)%7,plLbl=s=>{const d=plD(s);return d.getDate()+"/"+(d.getMonth()+1)};
const plAdd=(s,n)=>{const d=plD(s);d.setDate(d.getDate()+n);return dk(d)};
const plId=()=>"t"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const plGet=id=>D.pl.tasks.find(t=>t.id==id);
const plPseudo=b=>b&&b.go?Object.assign({},b.go,{id:b.id,c:b.c,rp:b.rp,d:b.d}):null;   // mục tiêu gắn trong khối thời khóa biểu, dùng chung cách tính tiến độ với việc thường
const plAny=id=>plGet(id)||plPseudo(D.pl.bk.find(b=>b.id==id));
const plLevels=()=>Object.keys(LV).filter(n=>LV[n].ok).map(Number);
// ----- ghi nhận hoạt động (gọi từ rec, fcRate, vDone, màn kết quả thi) -----
const plSrc=p=>p[0]?"u"+p[0]:"t:"+(p[4]||"");
function plLog(k,key){
 if(!CUR)return;const d=today(),day=D.pg[d]=D.pg[d]||{},a=day[CUR]=day[CUR]||{};
 if(k=="rv"){a.rv=(a.rv||0)+1;return}
 const o=a[k]=a[k]||{};o[key]=(o[key]||0)+1}
// ----- tên và tiến độ -----
const plSrcLbl=s=>!s?"":s=="m"?"Từ của tôi":s[0]=="u"?"Unit "+s.slice(1):s.startsWith("t:")?"Chủ đề "+(s.slice(2)||"chưa đặt tên"):"";
function plTitle(t){
 const sl=t.ty=="q"?(t.u?"Unit "+t.u:""):t.ty=="f"||t.ty=="v"?plSrcLbl(t.s):"";
 const m={q:"Luyện "+t.n+" câu",f:"Flashcard "+t.n+" thẻ",v:"Luyện "+t.n+" từ vựng",tm:"Học "+t.n+" phút",rv:"Ôn "+t.n+" câu sai",ex:PL_EX[t.e]||"Làm bài thi",fr:t.ti||"Việc tự do"}[t.ty]||"Việc";
 return m+(sl?" · "+sl:"")}
function plVal(t,d){
 if(t.ty=="tm")return (((D.tm||{})[d]||{}).t||0)/60;
 const a=((D.pg[d]||{})[t.lv])||{},sum=o=>Object.values(o||{}).reduce((s,x)=>s+x,0);
 if(t.ty=="q")return t.u?(a.q||{})[t.u]||0:sum(a.q);
 if(t.ty=="f"||t.ty=="v"){const o=a[t.ty]||{};return !t.s?sum(o):t.s=="m"?sum(Object.fromEntries(Object.entries(o).filter(([k])=>k.startsWith("t:")))):o[t.s]||0}
 if(t.ty=="rv")return a.rv||0;
 if(t.ty=="ex")return (a.ex||{})[PL_EX[t.e]]||0;
 return 0}
const plNeed=t=>t.ty=="ex"||t.ty=="fr"?1:t.n;
const plDone=(t,d)=>!!D.pl.dn[d+"|"+t.id]||(t.ty!="fr"&&plVal(t,d)>=plNeed(t));
const plFor=d=>D.pl.tasks.filter(t=>!D.pl.sk[d+"|"+t.id]&&(t.rp&&t.rp.length?d>=t.c&&(!t.x||d<=t.x)&&t.rp.includes(plWd(d)):t.d==d));
const plLate=()=>{const td=today(),lo=plAdd(td,-14);return D.pl.tasks.filter(t=>!(t.rp&&t.rp.length)&&t.d<td&&t.d>=lo&&!D.pl.sk[t.d+"|"+t.id]&&!plDone(t,t.d))};
function plStreak(){   // số ngày liên tiếp làm đủ việc; ngày không có việc là ngày nghỉ, không làm đứt chuỗi
 if(!D.pl.tasks.length)return 0;
 const lo=D.pl.tasks.reduce((m,t)=>{const s=t.rp&&t.rp.length?t.c:t.d;return s<m?s:m},today());
 let d=today(),n=0;const f=plFor(d);if(f.length&&!f.every(t=>plDone(t,d)))d=plAdd(d,-1);
 for(let i=0;i<400&&d>=lo;i++,d=plAdd(d,-1)){const l=plFor(d);if(!l.length)continue;if(l.every(t=>plDone(t,d)))n++;else break}
 return n}
const plExam=()=>{const e=D.pl.ex;if(!e)return null;const n=Math.round((plD(e)-plD(today()))/864e5);return n<0?null:{d:e,n}};
// ----- thao tác -----
function plTick(id,d){const k=d+"|"+id;if(D.pl.dn[k])delete D.pl.dn[k];else D.pl.dn[k]=1;save();sfx.tap&&sfx.tap();render()}
function plLateMove(id){const t=plGet(id);if(!t)return;t.d=today();save();render()}
function plSkip(id,d){D.pl.sk[d+"|"+id]=1;save();render()}
function plStart(id){
 const t=plAny(id);if(!t||!LV[t.lv]||!LV[t.lv].ok)return;
 if(!CUR)enter(t.lv);
 else{if(CUR!=t.lv){enter(t.lv)}else{nav("home");if(V!="home"||S||VS||FS)return}}
 const rem=Math.max(1,Math.ceil(plNeed(t)-plVal(t,today())));
 if(t.ty=="q"){F={u:t.u||0,k:""};const l=pool(F.u,F.k);if(!l.length)return;start(l,"prac",rem,0,{t:"Lịch học",s:plTitle(t)})}
 else if(t.ty=="f"){FU=[];FM=0;FT="";FW=0;if(t.s=="m"||(t.s||"").startsWith("t:")){FM=1;FT=t.s=="m"?"":t.s.slice(2)}else if(t.s)FU=[+t.s.slice(1)];V="fc";fcStart()}
 else if(t.ty=="v"){VU=[];VM=0;VT="";if(t.s=="m"||(t.s||"").startsWith("t:")){VM=1;VT=t.s=="m"?"":t.s.slice(2)}else if(t.s)VU=[+t.s.slice(1)];V="voc";vStart()}
 else if(t.ty=="ex"){TU=0;go(t.e)}
 else if(t.ty=="rv"){if(!D.w.length){alert("Bạn chưa có câu sai nào để ôn.");return}go("rev")}}
// ----- hiển thị một việc -----
function plRow(t,d,o){
 o=o||{};const v=plVal(t,d),nd=plNeed(t),dn=plDone(t,d),p=dn?100:Math.round(Math.min(1,v/nd)*100);
 const pr=t.ty=="fr"?"":t.ty=="ex"?(dn?"Đã làm":"Chưa làm"):Math.floor(v)+"/"+nd+(t.ty=="tm"?" phút":"");
 const rep=t.rp&&t.rp.length?(t.rp.length==7?"Mỗi ngày":t.rp.map(i=>WD[i]).join(", ")):"";
 const meta=[pr,plLevels().length>1?"Level "+t.lv:"",o.late?"Hạn "+plLbl(d):rep].filter(Boolean).join(" · ");
 const canGo=t.ty!="fr"&&!dn&&d==today();
 return `<div class="pl-r ${dn?"dn":""}"><button class="pl-ck" ${t.ty=="fr"?`onclick="plTick('${t.id}','${d}')" aria-label="${dn?"Bỏ đánh dấu xong":"Đánh dấu xong"}: ${esc(plTitle(t))}"`:`disabled aria-label="${dn?"Đã hoàn thành":"Chưa hoàn thành"}"`} aria-pressed="${dn}">${dn?"✓":""}</button>
 <div class="pl-b"><b>${esc(plTitle(t))}</b>${meta?`<span class="pl-m">${esc(meta)}</span>`:""}${t.ty=="fr"?"":`<div class="pl-bar" aria-hidden="true"><i style="width:${p}%"></i></div>`}</div>
 ${o.late?`<div class="pl-lt"><button class="b ghost" onclick="plLateMove('${t.id}')">Dời sang hôm nay</button><button class="lk" onclick="plSkip('${t.id}','${d}')">Bỏ qua</button></div>`
 :canGo?`<button class="b pl-go" onclick="plStart('${t.id}')">${v>0?"Tiếp tục":"Bắt đầu"}</button>`:""}
 ${o.hub?"":`<button class="pl-ed" aria-label="Sửa việc" onclick="plEdit('${t.id}')">✎</button>`}</div>`}
function plSum(d){const l=plFor(d),n=l.filter(t=>plDone(t,d)).length;return{l,n}}
// ----- màn Lịch học -----
function planToday(){
 const d=today(),{l,n}=plSum(d),late=plLate(),st=plStreak();
 const sum=l.length?`<div class="pl-sum"><div><b>${n}/${l.length}</b><span>việc hôm nay</span></div><div class="pl-bar big" aria-hidden="true"><i style="width:${Math.round(n*100/l.length)}%"></i></div>${st?`<div><b>${st}</b><span>ngày đủ việc</span></div>`:""}</div>`:"";
 const empty=!D.pl.tasks.length?`<div class="c pl-start"><h3>Chưa có lịch học</h3><p class="mut">Tạo nhanh một lịch mẫu rồi chỉnh theo ý bạn, hoặc tự thêm từng việc.</p><div class="acts"><button class="b" onclick="plPreset()">Tạo lịch mẫu</button><button class="b ghost" onclick="plAddTask()">+ Thêm việc</button><button class="b ghost" onclick="plSuggest()">Gợi ý theo ngày thi</button></div><p class="mut" style="font-size:.84rem;margin:10px 0 0">Lịch mẫu gồm: luyện 20 câu, Flashcard 15 thẻ và học 20 phút, lặp mỗi ngày.</p></div>`:"";
 return sum+empty+(l.length?`<div class="pl-list">${l.map(t=>plRow(t,d)).join("")}</div>`:D.pl.tasks.length?`<div class="c"><p class="mut" style="margin:0">Hôm nay không có việc nào trong lịch.</p></div>`:"")
  +(late.length?`<h3 class="sub">Chưa làm xong</h3><div class="pl-list">${late.map(t=>plRow(t,t.d,{late:1})).join("")}</div>`:"")}
function planGoals(){
 const ex=plExam();
 return `<div class="pl-acts pl-gacts"><button class="b" onclick="plAddTask()">+ Thêm mục tiêu</button><button class="b ghost" onclick="plSuggest()">Gợi ý theo ngày thi</button></div>
 ${ex?`<p class="pl-ex">${ex.n?"Còn <b>"+ex.n+" ngày</b> đến ngày thi ("+plLbl(ex.d)+")":"<b>Hôm nay là ngày thi.</b> Chúc bạn làm bài tốt!"}</p>`:""}
 <p class="mut" style="margin:0 0 4px;font-size:.88rem">Mục tiêu học trong Lyvora (số câu, thẻ, phút…) được tự đánh dấu khi bạn hoàn thành.</p>${planToday()}`}
const plan=()=>`<div class="pl-head"><h2>Lịch học</h2></div>
 <div class="pills"><button class="hc ${PV?"":"on"}" style="--h:250" aria-pressed="${!PV}" onclick="PV=0;render()">Thời khóa biểu</button><button class="hc ${PV?"on":""}" style="--h:250" aria-pressed="${!!PV}" onclick="PV=1;render()">Mục tiêu</button></div>
 ${PV?planGoals():ttView()}`;
// ----- thêm / sửa việc -----
function plAddTask(date){
 _plF={ty:"q",n:20,u:0,s:"",e:"exam",ti:"",lv:CUR||plLevels()[0]||2,mode:date?"once":"week",rp:[0,1,2,3,4,5,6],d:date&&date>=today()?date:today()};plOpen()}
function plEdit(id){
 const t=plGet(id);if(!t)return;
 _plF={id,ty:t.ty,n:t.n||PL_DN[t.ty]||1,u:t.u||0,s:t.s||"",e:t.e||"exam",ti:t.ti||"",lv:t.lv,mode:t.rp&&t.rp.length?"week":"once",rp:t.rp&&t.rp.length?t.rp.slice():[0,1,2,3,4,5,6],d:t.d||today()};plOpen()}
function plOpen(){const m=$("md");m.hidden=false;m.innerHTML=`<div class="mc wide">${CLOSEX}<h2>${_plF.id?"Sửa việc":"Thêm việc vào lịch"}</h2><div id="plf"></div></div>`;plPaint()}
function plRead(){
 const o=Object.assign({},_plF),g=id=>$(id);
 if(g("pty"))o.ty=g("pty").value;if(g("pn"))o.n=+g("pn").value;if(g("pu"))o.u=+g("pu").value;if(g("ps"))o.s=g("ps").value;
 if(g("pe"))o.e=g("pe").value;if(g("pti"))o.ti=g("pti").value;if(g("plv"))o.lv=+g("plv").value;if(g("pd"))o.d=g("pd").value;
 const md=document.querySelector('input[name="prp"]:checked');if(md)o.mode=md.value;
 if(g("pwd0"))o.rp=[0,1,2,3,4,5,6].filter(i=>g("pwd"+i).checked);
 return o}
function plRepaint(){const prev=_plF;_plF=plRead();
 if(_plF.ty!=prev.ty){_plF.n=PL_DN[_plF.ty]||1;_plF.u=0;_plF.s=""}
 if(_plF.lv!=prev.lv){_plF.u=0;_plF.s=""}
 plPaint()}
function plFields(o){   // các ô nhập riêng theo loại việc (dùng cho mục tiêu và khối thời khóa biểu)
 const lv=o.lv,L=LV[lv]||{UN:[]},sel=plSel;
 let f="";
 const tp=ctAll((D.L[lv]||{}).cw||[],(D.L[lv]||{}).ct||[]);
 const srcOpts=sel("","Tất cả",o.s)+sel("m","Từ của tôi (tất cả)",o.s)+tp.map(t=>sel("t:"+t,"Chủ đề: "+t,o.s)).join("")+L.UN.map((n,i)=>sel("u"+(i+1),"Unit "+(i+1)+" · "+n,o.s)).join("");
 if(o.ty=="q")f=`<label class="ct-l" for="pn">Số câu</label><input id="pn" type="number" class="ct-in" min="1" max="500" value="${o.n}"><label class="ct-l" for="pu">Unit</label><select id="pu" class="ct-in">${sel(0,"Tất cả Unit",o.u)}${L.UN.map((n,i)=>sel(i+1,"Unit "+(i+1)+" · "+n,o.u)).join("")}</select>`;
 else if(o.ty=="f"||o.ty=="v")f=`<label class="ct-l" for="pn">${o.ty=="f"?"Số thẻ":"Số từ"}</label><input id="pn" type="number" class="ct-in" min="1" max="500" value="${o.n}"><label class="ct-l" for="ps">Nguồn</label><select id="ps" class="ct-in">${srcOpts}</select>`;
 else if(o.ty=="tm")f=`<label class="ct-l" for="pn">Số phút</label><input id="pn" type="number" class="ct-in" min="1" max="600" value="${o.n}">`;
 else if(o.ty=="rv")f=`<label class="ct-l" for="pn">Số câu</label><input id="pn" type="number" class="ct-in" min="1" max="500" value="${o.n}">`;
 else if(o.ty=="ex")f=`<label class="ct-l" for="pe">Bài thi</label><select id="pe" class="ct-in">${Object.entries(PL_EX).map(([k,v])=>sel(k,v,o.e)).join("")}</select>`;
 else f=`<label class="ct-l" for="pti">Việc cần làm</label><input id="pti" class="ct-in" maxlength="60" placeholder="Ví dụ: Đọc lại ghi chú Unit 3" value="${esc(o.ti)}">`;
 return f}
const plSel=(v,t,c)=>`<option value="${esc(v)}" ${String(v)==String(c)?"selected":""}>${esc(t)}</option>`;
function plPaint(){
 const o=_plF,lvs=plLevels(),sel=plSel,f=plFields(o);
 $("plf").innerHTML=`<label class="ct-l" for="pty">Loại việc</label><select id="pty" class="ct-in" onchange="plRepaint()">${Object.entries(PL_TY).map(([k,v])=>sel(k,v,o.ty)).join("")}</select>
 ${lvs.length>1&&o.ty!="tm"&&o.ty!="fr"?`<label class="ct-l" for="plv">Level</label><select id="plv" class="ct-in" onchange="plRepaint()">${lvs.map(n=>sel(n,"Level "+n,o.lv)).join("")}</select>`:""}
 ${f}
 <div class="ct-l">Khi nào</div><div class="pl-rp"><label><input type="radio" name="prp" value="week" ${o.mode=="week"?"checked":""} onchange="plRepaint()"> Lặp hằng tuần</label><label><input type="radio" name="prp" value="once" ${o.mode=="once"?"checked":""} onchange="plRepaint()"> Một lần</label></div>
 ${o.mode=="week"?`<div class="pl-wds" role="group" aria-label="Các ngày trong tuần">${WD.map((n,i)=>`<label class="pl-wd"><input type="checkbox" id="pwd${i}" ${o.rp.includes(i)?"checked":""}><span>${n}</span></label>`).join("")}</div>`
  :`<input id="pd" type="date" class="ct-in" value="${esc(o.d)}" ${o.id?"":`min="${today()}"`} aria-label="Ngày làm">`}
 <div class="cw-act"><button class="b" onclick="plSave()">${o.id?"Lưu":"Thêm vào lịch"}</button>${o.id?`<button class="b ghost ct-del" onclick="plDel('${o.id}')">Xóa việc</button>`:""}</div>`}
function plSave(){
 const o=plRead(),old=o.id?plGet(o.id):null,auto=!["ex","fr"].includes(o.ty);
 if(o.ty=="fr"&&!String(o.ti).trim()){$("pti").focus();return}
 if(auto&&!(o.n>=1&&o.n<=(o.ty=="tm"?600:500))){alert("Số lượng phải từ 1 đến "+(o.ty=="tm"?600:500)+".");return}
 if(o.mode=="week"&&!o.rp.length){alert("Hãy chọn ít nhất một ngày trong tuần.");return}
 if(o.mode=="once"&&!/^\d{4}-\d{2}-\d{2}$/.test(o.d||"")){alert("Hãy chọn ngày làm.");return}
 if(!old&&D.pl.tasks.length>=PLMAX){alert("Tối đa "+PLMAX+" việc trong lịch. Hãy xóa bớt việc cũ.");return}
 const t={id:o.id||plId(),ty:o.ty,lv:o.ty=="tm"||o.ty=="fr"?(old?old.lv:(o.lv||CUR||2)):o.lv};
 if(auto)t.n=Math.round(o.n);if(o.ty=="q"&&o.u)t.u=o.u;if((o.ty=="f"||o.ty=="v")&&o.s)t.s=o.s;if(o.ty=="ex")t.e=o.e;if(o.ty=="fr")t.ti=String(o.ti).trim().slice(0,60);
 if(o.mode=="week"){t.rp=o.rp;t.c=old&&old.rp&&old.rp.length?old.c:today();if(old&&old.x)t.x=old.x}else t.d=o.d;
 if(old&&old.g&&o.ty==old.ty)t.g=old.g;
 if(old)D.pl.tasks[D.pl.tasks.indexOf(old)]=t;else D.pl.tasks.push(t);
 if(!save()){alert("Không lưu được vì trình duyệt hết dung lượng.");return}
 $("md").hidden=true;sfx.hi();render()}
function plDel(id){const t=plGet(id);if(!t||!confirm("Xóa việc “"+plTitle(t)+"” khỏi lịch?"))return;
 D.pl.tasks=D.pl.tasks.filter(x=>x!=t);save();$("md").hidden=true;render()}
function plPreset(){
 const c=today(),all=[0,1,2,3,4,5,6],lv=CUR||plLevels()[0]||2;
 [{ty:"q",n:20},{ty:"f",n:15},{ty:"tm",n:20}].forEach(x=>D.pl.tasks.push(Object.assign({id:plId(),lv,c,rp:all.slice()},x)));
 save();render()}
// ----- gợi ý lịch theo ngày thi -----
function plUnits(lv){   // các Unit cần học, Unit yếu / chưa làm xếp trước
 const L=LV[lv],r=(D.L[lv]||{}).r||{},KY=L.k[0],u=L.UN.map(()=>({r:0,w:0,t:0,c:0}));
 L.Q.forEach((q,i)=>{const o=u[q[0]-1];if(!o)return;o.t++;const x=r[KY[i]];if(x){o.c++;o.r+=x[0];o.w+=x[1]}});
 const sc=u.map((o,i)=>({u:i+1,need:(1-(o.r+o.w?o.r/(o.r+o.w):0))*.6+(1-(o.t?o.c/o.t:1))*.4})).sort((a,b)=>b.need-a.need||a.u-b.u);
 const keep=sc.filter(x=>x.need>=.08);return (keep.length?keep:sc).map(x=>x.u)}
function plBuild(o){
 const lv=CUR||plLevels()[0]||2,td=today(),out=[],mk=x=>out.push(Object.assign({id:plId(),lv,c:td,g:1},x));
 const days=[];for(let d=td;d<o.ex;d=plAdd(d,1))days.push(d);
 const study=days.filter(d=>o.wd.includes(plWd(d))),last=plAdd(o.ex,-1),pre=plAdd(o.ex,-2);
 if(o.fc)mk({ty:"f",n:15,rp:o.wd.slice(),x:o.ex});
 if(o.tm)mk({ty:"tm",n:o.tm,rp:o.wd.slice(),x:o.ex});
 if(last>=td)mk({ty:"ex",e:"exam",d:last});
 if(pre>=td)mk({ty:"rv",n:15,d:pre});
 const un=plUnits(lv);let i=0;
 study.filter(d=>d<pre).slice(0,28).forEach(d=>{mk({ty:"q",n:i<un.length?15:10,u:un[i%un.length],d});i++});
 return out}
function plSuggest(){
 const ex=D.pl.ex||"",m=$("md"),wd=[0,1,2,3,4,5];m.hidden=false;
 m.innerHTML=`<div class="mc wide">${CLOSEX}<h2>Gợi ý lịch học</h2>
 <p class="cw-help">Đặt ngày thi, Lyvora chia các Unit còn lại vào những ngày trước đó (Unit yếu hoặc chưa làm xếp trước), thêm bài thi thử vào ngày liền trước ngày thi. Bạn vẫn sửa hoặc xóa từng việc được.</p>
 <label class="ct-l" for="sex">Ngày thi</label><input id="sex" type="date" class="ct-in" min="${plAdd(today(),1)}" value="${esc(ex)}">
 <div class="ct-l">Các ngày bạn học trong tuần</div><div class="pl-wds" role="group" aria-label="Ngày học">${WD.map((n,i)=>`<label class="pl-wd"><input type="checkbox" id="swd${i}" ${wd.includes(i)?"checked":""}><span>${n}</span></label>`).join("")}</div>
 <label class="pl-opt"><input type="checkbox" id="sfc" checked> Thêm Flashcard 15 thẻ mỗi ngày học</label>
 <label class="pl-opt"><input type="checkbox" id="stm" checked> Thêm mục tiêu học ${D.tg||15} phút mỗi ngày học</label>
 <div class="cw-act"><button class="b" onclick="plSugGo()">Tạo lịch gợi ý</button><button class="b ghost" onclick="plExSave()">Chỉ lưu ngày thi</button></div>
 ${ex?`<button class="lk" style="color:var(--no)" onclick="plExClear()">Xóa ngày thi</button>`:""}
 <p class="mut" style="font-size:.82rem;margin:8px 0 0">Khi tạo lại, các việc do gợi ý tạo trước đó sẽ được thay thế. Việc bạn tự thêm giữ nguyên.</p></div>`}
function plExSave(){const e=$("sex").value;if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||e<=today()){alert("Ngày thi phải sau hôm nay.");return}
 D.pl.ex=e;save();$("md").hidden=true;render()}
function plExClear(){delete D.pl.ex;save();$("md").hidden=true;render()}
function plSugGo(){
 const ex=$("sex").value,wd=[0,1,2,3,4,5,6].filter(i=>$("swd"+i).checked);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(ex)||ex<=today()){alert("Hãy chọn ngày thi sau hôm nay.");return}
 if(!wd.length){alert("Hãy chọn ít nhất một ngày học trong tuần.");return}
 const out=plBuild({ex,wd,fc:$("sfc").checked,tm:$("stm").checked?(D.tg||15):0}),keep=D.pl.tasks.filter(t=>!t.g);
 if(keep.length+out.length>PLMAX){alert("Lịch sẽ vượt quá "+PLMAX+" việc. Hãy xóa bớt việc cũ rồi thử lại.");return}
 const rep=D.pl.tasks.length-keep.length;
 if(!confirm("Tạo "+out.length+" việc trong "+Math.round((plD(ex)-plD(today()))/864e5)+" ngày tới"+(rep?" (thay thế "+rep+" việc gợi ý cũ)":"")+"?"))return;
 D.pl.tasks=keep.concat(out);D.pl.ex=ex;PV=0;if(!save()){alert("Không lưu được vì trình duyệt hết dung lượng.");return}
 $("md").hidden=true;sfx.hi();render()}
