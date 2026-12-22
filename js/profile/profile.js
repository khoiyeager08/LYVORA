// Tên người học, bật/tắt âm thanh, sao lưu tiến độ
function mute(){D.mute=D.mute?0:1;save();sfx.tap();render()}
function askName(edit){const m=$("md");m.hidden=false;
 m.innerHTML=`<div class="mc"><i class="lgi" aria-hidden="true"></i><h2>${edit?"Bạn muốn được gọi là gì?":"Chào mừng bạn đến với Lyvora, tôi có thể gọi bạn là gì?"}</h2><input id="ni" maxlength="24" placeholder="Nhập tên của bạn" aria-label="Tên của bạn" autocomplete="given-name" value="${edit?esc(D.name):""}"><button class="b" onclick="setName()">${edit?"Lưu tên":"Bắt đầu học"}</button>${edit&&D.name?'<button class="lk" onclick="$(\'md\').hidden=true">Để sau</button>':""}${edit?'<button class="lk" onclick="Store.exportFile()">Sao lưu tiến độ (tải file)</button>':""}<button class="lk" onclick="$(\'imp\').click()">Khôi phục tiến độ từ file</button><input type="file" id="imp" accept=".json,application/json" hidden onchange="Store.importFile(this.files[0])"></div>`;
 const i=$("ni");i.focus();i.select();i.oninput=()=>i.classList.remove("er");i.onkeydown=e=>{if(e.key=="Enter")setName()}}
function setName(){const i=$("ni"),v=i.value.trim().slice(0,24);if(!v){i.classList.add("er");i.focus();return}
 D.name=v;save();$("md").hidden=true;sfx.hi();render()}

// ===== Hộp thoại Hồ sơ: Tổng quan · Thành tựu · Tài khoản =====
let PT=0,PG="",PS="",_pfMsg="";   // ngăn đang mở, nhóm đang lọc, huy hiệu đang xem
const pfLv=()=>pfLevel(D.pf.xp).n;
// ----- Tùy biến hồ sơ: D.cz = {c: màu (-1 là tự động), e: emoji, img: ảnh, tt: danh hiệu} -----
const CZ_COL=[[215,1],[150,1],[38,1],[340,1],[280,1],[18,1],[190,6],[310,11],[255,16],[48,21]];   // [sắc màu, cấp mở]
const CZ_EMO="🦊 🐼 🐯 🐨 🐸 🐧 🦉 🐝 🦄 🐙 🐳 🐱 🐶 🌸 🍀 🌙 ⭐ 🔥 🚀 📚".split(" ");
const CZ_TT=["eb","st","ac","vp","es","ct","nt","tb"];   // thành tựu dùng làm danh hiệu được
const cz=()=>D.cz||(D.cz={c:-1,e:"",img:"",tt:""});
const czImg=()=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(cz().img)?cz().img:"";   // chặn dữ liệu lạ từ file sao lưu
const czHue=()=>{const x=CZ_COL[cz().c];return x&&D.pf&&pfLv()>=x[1]?x[0]:null};
const czFace=()=>CZ_EMO.includes(cz().e)?cz().e:esc((D.name||"?")[0].toUpperCase());
const czBg=()=>czImg()?`background:url(${czImg()}) center/cover`:czHue()!=null?`background:linear-gradient(135deg,hsl(${czHue()} 72% 52%),hsl(${czHue()+45} 78% 46%))`:"";
const czTitles=()=>[...PF_T.slice(0,pfTi(pfLv())+1).map((n,i)=>["l"+i,n]),...pfAch().filter(a=>CZ_TT.includes(a.id)&&pfEarned(a)>0).map(a=>[a.id,a.n])];
const czTitle=()=>(czTitles().find(x=>x[0]==cz().tt)||[0,pfTitle(pfLv())])[1];
const pfAv=big=>`<span class="pf-av${big?" big":""}" style="--h:${czHue()??PF_TH[pfTi(pfLv())]};${czImg()?czBg():""}">${czImg()?"":czFace()}</span>`;
const pfMe=()=>D.name?`<i style="${D.pf?czBg():""}">${czImg()?"":czFace()}</i><span>${esc(D.name)}</span>${D.pf?`<em class="lvp">Cấp ${pfLv()}</em>`:""}`:"<i>?</i>Đặt tên";
function czSet(k,v){cz()[k]=v;if(k=="e")cz().img="";save();sfx.tap();pfChip();pfBody()}
function czPhoto(file){
 if(!file)return;
 const fail=()=>alert("Không đọc được ảnh. Hãy chọn file JPG, PNG hoặc WebP.");
 if(!/^image\/(jpeg|png|webp)$/.test(file.type))return fail();
 const u=URL.createObjectURL(file),im=new Image();
 im.onerror=()=>{URL.revokeObjectURL(u);fail()};
 im.onload=()=>{const c=document.createElement("canvas"),x=c.getContext("2d"),m=Math.min(im.width,im.height);
  c.width=c.height=128;x.fillStyle="#fff";x.fillRect(0,0,128,128);
  x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,128,128);URL.revokeObjectURL(u);czSet("img",c.toDataURL("image/jpeg",.85))};
 im.src=u}
function czPanel(){
 const L=pfLv(),o=cz(),btn=(on,act,txt,label,style="",off)=>`<button class="cz${on?" on":""}" style="${style}" aria-pressed="${!!on}" aria-label="${label}" title="${label}" ${off?"disabled":`onclick="${act}"`}>${txt}</button>`;
 return `<h3 class="pf-h">Avatar</h3>
 <div class="pf-ac"><button class="b ghost" onclick="$('czf').click()">Tải ảnh từ máy</button>${czImg()?`<button class="b ghost" onclick="czSet('img','')">Bỏ ảnh</button>`:""}<input type="file" id="czf" accept="image/jpeg,image/png,image/webp" hidden onchange="czPhoto(this.files[0])"></div>
 <div class="czr">${btn(!CZ_EMO.includes(o.e)&&!czImg(),"czSet('e','')","Aa","Chữ cái đầu của tên")}${CZ_EMO.map(e=>btn(o.e==e&&!czImg(),`czSet('e','${e}')`,e,"Emoji "+e)).join("")}</div>
 <div class="czr">${btn(czHue()==null,"czSet('c',-1)","A","Màu tự động theo danh hiệu")}${CZ_COL.map(([h,l],i)=>btn(czHue()!=null&&o.c==i,`czSet('c',${i})`,L<l?"🔒"+l:"",L<l?"Mở ở cấp "+l:"Màu "+(i+1),`background:hsl(${h} 70% 50%${L<l?" / .35":""})`,L<l)).join("")}</div>
 <label class="pf-l" for="cztt">Danh hiệu dưới tên</label>
 <select id="cztt" onchange="czSet('tt',this.value)"><option value="">Tự động (cao nhất)</option>${czTitles().map(([k,n])=>`<option value="${k}"${o.tt==k?" selected":""}>${esc(n)}</option>`).join("")}</select>`}
function pfChip(){const m=$("me");if(m)m.innerHTML=pfMe();if($("pfx")&&!$("md").hidden&&PT!=2)pfBody()}
function pfOpen(t){
 if(!D.pf)return;
 PT=t==null?(D.name?0:2):t;PG="";PS="";_pfMsg="";
 const m=$("md");m.hidden=false;
 m.innerHTML=`<div class="mc wide pf" id="pfx">${CLOSEX}<div id="pfb"></div></div>`;
 pfBody();if(!reduced())$("pfx").classList.add("mo-run");const b=document.querySelector(".pf-tabs .on");if(b)b.focus()}
function pfTab(i){PT=i;PS="";_pfMsg="";pfBody();const b=document.querySelector(".pf-tabs .on");if(b)b.focus();$("pfx").scrollTop=0}
function pfBody(){
 const pf=D.pf,n=pfLv(),tabs=["Tổng quan","Thành tựu","Tài khoản"],keep=$("pfx").scrollTop;$("pfx").classList.remove("mo-run");
 $("pfb").innerHTML=`<div class="pf-head">${pfAv(1)}<div class="pf-id"><h2>${esc(D.name||"Chưa đặt tên")}</h2><p>Cấp ${n} · ${czTitle()}</p></div></div>
 <div class="pf-tabs" role="tablist">${tabs.map((x,i)=>`<button role="tab" aria-selected="${PT==i}" class="${PT==i?"on":""}" onclick="pfTab(${i})">${x}</button>`).join("")}</div>
 <div class="pf-pane" role="tabpanel">${[pfOver,pfAchTab,pfAcc,cardPane][PT]()}</div>`;
 if(PT==3)cardDraw();
 $("pfx").scrollTop=keep}
function pfTile(ic,l,v,sub,fl){return `<div class="pf-t"${fl?` data-fl="${fl}"`:""}><span class="pf-ti">${IC[ic]}</span><div><small>${l}</small><b>${v}</b>${sub?`<em>${sub}</em>`:""}</div></div>`}
function pfOver(){
 const pf=D.pf,L=pfLevel(pf.xp),s=pfSnap(),A=pfAch(),span=L.next-L.base,into=pf.xp-L.base,pc=Math.min(100,Math.round(into*100/span)),
  acc=s.r+s.w?Math.round(s.r*100/(s.r+s.w)):0,got=A.filter(a=>pfEarned(a)>0).length,
  nt=pfTi(L.n)<PF_T.length-1?`Danh hiệu kế tiếp: <b>${PF_T[pfTi(L.n)+1]}</b> ở Cấp ${(pfTi(L.n)+1)*5+1}`:"Bạn đang ở danh hiệu cao nhất",
  nm=s.best?((Object.values(LV).filter(l=>l.ok).length>1?"Level "+s.best.lv+" · ":"")+(LV[s.best.lv].UN[s.best.u-1]||"")):"";
 const rec=Object.entries(pf.got).filter(([,d])=>d).sort((a,b)=>a[1]<b[1]?1:-1).slice(0,4).map(([k])=>{const[id,i]=k.split("."),a=A.find(x=>x.id==id);return a?{a,i:+i}:null}).filter(Boolean);
 return `<section class="pf-xp"><div class="pf-xp-h"><b>Cấp ${L.n}</b><span>${fmtN(into)} / ${fmtN(span)} XP</span><b>Cấp ${L.n+1}</b></div>
  <div class="pf-bar" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="Kinh nghiệm đến cấp sau"><i style="width:${pc}%"></i></div>
  <p>Tổng <b>${fmtN(pf.xp)} XP</b>, còn ${fmtN(L.next-pf.xp)} XP để lên Cấp ${L.n+1}. ${nt}.</p></section>
 <div class="pf-ac"><button class="b" onclick="pfTab(3)">Tạo thẻ chia sẻ</button></div>
 <div class="pf-ts">${pfTile("flame","Chuỗi hiện tại",streak()+" ngày",streak()?"":"Làm 1 câu để bắt đầu",flameState())}
  ${pfTile("bolt","Kỷ lục chuỗi",Math.max(pf.st.bs||0,streak())+" ngày")}
 ${pfTile("flame","❄️ Đóng băng chuỗi",pf.fz+"/"+FZ_MAX,pf.fz<FZ_MAX?"Còn "+(FZ_NEED-pf.fzc)+" mốc thành tựu để nhận thêm":"Đã đầy")}
  ${pfTile("done","Tổng số câu",fmtN(s.n),s.r+s.w?acc+"% đúng":"")}
  ${pfTile("clock","Tổng giờ học",tmLong(s.secs))}
  ${pfTile("target","Unit mạnh nhất",s.best?"Unit "+s.best.u:"Chưa có",s.best?esc(nm)+" · "+Math.round(s.best.acc*100)+"%":"Cần 20 câu trong một Unit")}
  ${pfTile("checkc","Huy hiệu",got+"/"+A.length,"Bấm Thành tựu để xem")}</div>
 ${rec.length?`<h3 class="pf-h">Mở khóa gần đây</h3><div class="pf-rc">${rec.map(({a,i})=>`<button onclick="PG='';PS='${a.id}';pfTab(1)"><span>${a.ic}</span>${esc(a.n)}${PF_TN[a.t.length][i]?" · "+PF_TN[a.t.length][i]:""}</button>`).join("")}</div>`:""}`}
function pfNeedTxt(a,x){return a.u=="%"?x+"%":a.u?pfFmt(a,x)+" "+a.u:"Hoàn thành"}
function pfProg(a,s,nx){
 const v=pfVal(a,s);let cur,tar,lab;
 if(a.p&&nx>=0){[cur,tar,lab]=a.p(s)}else{tar=a.t[nx];cur=Math.min(v,tar);lab=a.u}
 const sp=lab&&lab[0]=="%"?lab:lab?" "+lab:"";
 return{pc:Math.max(0,Math.min(100,Math.round(cur*100/(tar||1)))),txt:pfFmt(a,cur)+"/"+pfFmt(a,tar)+sp}}
function pfCardH(a,s){
 const e=pfEarned(a),hid=a.hid&&!e,nx=a.t.findIndex((_,i)=>pfGot(a,i)===undefined);
 let top=-1;a.t.forEach((_,i)=>{if(pfGot(a,i)!==undefined)top=i});
 const col=e?(a.num?"var(--ac)":pfTier(a,top).col):"var(--line)";
 let foot="";
 if(hid)foot=`<small class="pf-s">Chưa mở</small>`;
 else{
  if(a.t.length>1)foot+=`<span class="pf-pips">${a.t.map((_,i)=>`<i style="${pfGot(a,i)!==undefined?"background:"+pfTier(a,i).col:""}"></i>`).join("")}</span>`;
  if(nx>=0){if(a.t[nx]>1||a.p||a.t.length>1){const p=pfProg(a,s,nx);foot+=`<span class="pf-pr"><i style="width:${p.pc}%"></i></span><small class="pf-s">${p.txt}</small>`}else foot+=`<small class="pf-s">Chưa mở</small>`}
  else foot+=`<small class="pf-s ok">Hoàn thành</small>`}
 const nm=hid?"Huy hiệu ẩn":a.n;
 return `<button class="pf-b hc ${e?"on":"off"} ${PS==a.id?"sel":""}" style="--h:${a.h!=null?a.h:250};--col:${col}" aria-pressed="${PS==a.id}" aria-label="${esc(nm)}: ${e?"đã mở":"chưa mở"}" onclick="pfSel('${a.id}')"><span class="pf-m">${hid?"❔":a.ic}</span><b class="pf-n">${esc(nm)}</b>${foot}</button>`}
function pfDetail(a,s){
 const e=pfEarned(a),hid=a.hid&&!e,v=pfVal(a,s),x=a.x?a.x(s):"";
 let top=-1;a.t.forEach((_,i)=>{if(pfGot(a,i)!==undefined)top=i});
 const col=e?(a.num?`hsl(${a.h} 62% 45%)`:pfTier(a,top).col):"var(--line)";
 return `<div class="pf-dt" role="region" aria-label="Chi tiết huy hiệu"><button class="pf-dx" aria-label="Đóng chi tiết" onclick="pfSel('${a.id}')">✕</button>
  <div class="pf-dh"><span class="pf-m big ${e?"on":"off"}" style="--col:${col}">${hid?"❔":a.ic}</span><div><b>${hid?"Huy hiệu ẩn":esc(a.n)}</b><p>${hid?"Tiếp tục học và bạn sẽ tự khám phá ra huy hiệu này.":esc(a.d)}</p></div></div>
  ${hid?"":`<ul class="pf-tl">${a.t.map((need,i)=>{const g=pfGot(a,i),tr=pfTier(a,i);
   return `<li class="${g!==undefined?"ok":""}"><i style="background:${a.num?"hsl("+a.h+" 62% 45%)":tr.col}"></i><span>${tr.name?tr.name+" · ":""}${pfNeedTxt(a,need)}</span><em>${g===undefined?"Chưa mở":g?"Mở ngày "+fmtD(g):"Đã đạt từ trước khi có thành tựu"}</em><small>+${pfRew(a,i)} XP</small></li>`}).join("")}</ul>
  ${a.num||a.t.length==1&&!a.u?"":`<p class="pf-cur">Hiện tại: <b>${pfFmt(a,v)}${a.u=="%"?"%":a.u?" "+a.u:""}</b></p>`}${x?`<p class="pf-cur">${esc(x)}</p>`:""}`}</div>`}
function pfAchTab(){
 const A=pfAch(),s=pfSnap(),got=A.filter(a=>pfEarned(a)>0).length,list=A.filter(a=>!PG||a.g==PG),sel=A.find(a=>a.id==PS);
 return `<div class="pf-cnt"><span><b>${got}/${A.length}</b> huy hiệu đã mở</span><span class="pf-bar sm"><i style="width:${Math.round(got*100/A.length)}%"></i></span></div>
 <div class="pills hc pf-f" style="--h:250">${[["","Tất cả"]].concat(PF_G).map(([g,l])=>`<button class="${PG==g?"on":""}" aria-pressed="${PG==g}" onclick="pfFilter('${g}')">${l}</button>`).join("")}</div>
 <div class="pf-g">${list.map(a=>pfCardH(a,s)).join("")}</div>
 ${sel?pfDetail(sel,s):""}`}
function pfFilter(g){PG=g;PS="";pfBody()}
function pfSel(id){PS=PS==id?"":id;pfBody();const b=document.querySelector(".pf-b.sel");if(b)b.focus({preventScroll:true})}
function pfAcc(){
 return `<label class="pf-l" for="pni">Tên hiển thị</label>
 <div class="pf-nm"><input id="pni" maxlength="24" autocomplete="given-name" value="${esc(D.name||"")}" aria-label="Tên của bạn" onkeydown="if(event.key=='Enter')pfSaveName()"><button class="b" onclick="pfSaveName()">Lưu tên</button></div>
 <p class="pf-ok" aria-live="polite">${_pfMsg}</p>
 ${czPanel()}
 <h3 class="pf-h">Hiệu ứng</h3>
 <label class="pf-sw"><input type="checkbox" ${D.rm?"checked":""} onchange="setRM(this.checked)"> Giảm hiệu ứng chuyển động</label>
 <p class="mut pf-p">Tắt chuyển trang, thanh chạy và ngọn lửa nhấp nháy. Mặc định Lyvora đã tự tắt khi hệ điều hành bật chế độ giảm chuyển động.</p>
 <h3 class="pf-h">Sao lưu và khôi phục</h3>
 <p class="mut pf-p">Tiến độ, XP và thành tựu lưu ngay trong trình duyệt này và đi theo file sao lưu. Hãy sao lưu trước khi đổi máy hoặc xóa dữ liệu trình duyệt.</p>
 <div class="pf-ac"><button class="b ghost" onclick="Store.exportFile()">Sao lưu tiến độ (tải file)</button><button class="b ghost" onclick="$('imp').click()">Khôi phục tiến độ từ file</button><input type="file" id="imp" accept=".json,application/json" hidden onchange="Store.importFile(this.files[0])"></div>
 <details class="pf-how"><summary>Cách tính XP và cấp</summary><ul>
  <li>Câu đúng +${PF_XP.ok} XP, câu sai +${PF_XP.no} XP (vì vẫn là nỗ lực).</li>
  <li>Flashcard +${PF_XP.card} XP mỗi thẻ, luyện từ vựng +${PF_XP.word} XP mỗi từ.</li>
  <li>Mỗi phút học +${PF_XP.min} XP, tối đa ${PF_XP.minCap} XP mỗi ngày.</li>
  <li>Nộp bài thi +${PF_XP.exam} XP cộng thêm theo điểm (tối đa ${PF_XP.examMax} bài mỗi ngày).</li>
  <li>Đạt mục tiêu giờ học trong ngày +${PF_XP.goal} XP, làm đủ việc trong Lịch học +${PF_XP.plan} XP.</li>
  <li>Mở thành tựu được thưởng thêm XP.</li>
  <li>Cứ ${FZ_NEED} mốc thành tựu mới được 1 lượt đóng băng chuỗi (giữ tối đa ${FZ_MAX}). Nếu lỡ một ngày, lượt này tự dùng khi bạn học lại vào hôm sau.</li>
  <li>Cùng một câu, thẻ hoặc từ chỉ nhận XP một lần mỗi ngày.</li>
  <li>Cấp không bao giờ bị tụt. Cứ 5 cấp đổi một danh hiệu.</li></ul></details>`}
function pfSaveName(){const i=$("pni"),v=i.value.trim().slice(0,24);if(!v){i.classList.add("er");i.focus();return}
 D.name=v;save();_pfMsg="Đã lưu tên.";sfx.hi();render();pfBody();const n=$("pni");if(n)n.focus()}
addEventListener("keydown",e=>{if(e.key=="Escape"&&$("pfx")&&!$("md").hidden)$("md").hidden=true});

// ----- Thẻ hồ sơ để chia sẻ (ảnh 1080×1350) -----
let _card=null,_cardSeq=0;
const cardGot=()=>pfAch().filter(a=>pfEarned(a)>0).sort((a,b)=>pfEarned(b)-pfEarned(a));
function cardPick(){const g=cardGot(),sel=(cz().bd||[]).map(id=>g.find(a=>a.id==id)).filter(Boolean);return sel.length?sel:g.slice(0,3)}
function cardToggle(id){const c=cardPick().map(a=>a.id);cz().bd=c.includes(id)?c.filter(x=>x!=id):[...c,id].slice(-3);save();pfBody()}
function cardPane(){
 const on=cardPick().map(a=>a.id),g=cardGot();
 return `<button class="lk" onclick="pfTab(0)">← Tổng quan</button>
 <canvas id="cardc" width="1080" height="1350" role="img" aria-label="Xem trước thẻ hồ sơ"></canvas>
 <div class="pf-ac"><button class="b" onclick="cardSave()">Tải ảnh</button>${navigator.canShare?`<button class="b ghost" onclick="cardShare()">Chia sẻ</button>`:""}</div>
 ${g.length?`<h3 class="pf-h">Huy hiệu trên thẻ (tối đa 3)</h3><div class="pf-rc">${g.map(a=>`<button class="${on.includes(a.id)?"cd-on":""}" aria-pressed="${on.includes(a.id)}" onclick="cardToggle('${a.id}')"><span>${a.ic}</span>${esc(a.n)}</button>`).join("")}</div>`:""}`}
async function cardDraw(){
 const seq=++_cardSeq;_card=null;
 let img=null;if(czImg()){img=new Image();img.src=czImg();await img.decode().catch(()=>img=null)}
 await document.fonts.ready;
 const probe=document.body.appendChild(document.createElement("i"));probe.className="lgi";
 const logo=new Image();logo.src=getComputedStyle(probe).backgroundImage.slice(5,-2);probe.remove();await logo.decode().catch(()=>0);
 const c=$("cardc");if(!c||seq!=_cardSeq)return;
 const x=c.getContext("2d"),sn=pfSnap(),mins=Math.floor(sn.secs/60),h=czHue()??PF_TH[pfTi(pfLv())],k=isDark()?.65:1,dark=`hsl(${h+4} 85% ${19*k}%)`;
 x.setTransform(1080/1122,0,0,1080/1122,0,0);   // vẽ theo hệ tọa độ 1122×1402 của mẫu
 const txt=(t,px,y,size,col="#fff",o={})=>{x.font=`${o.i?"italic ":""}${o.w||800} ${size}px "Be Vietnam Pro",system-ui,sans-serif`;x.fillStyle=col;x.textAlign=o.al||"center";x.textBaseline="middle";if("letterSpacing"in x)x.letterSpacing=(o.ls||0)+"px";x.fillText(t,px,y,o.max||900)};
 const grad=(y0,y1,a,b)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 const path=(d,fill,glow,blur=0)=>{x.save();x.shadowColor=glow||"transparent";x.shadowBlur=blur;x.fillStyle=fill;x.fill(new Path2D(d));x.restore()};
 const rr=(a,b,w,h,r)=>`M${a+r} ${b}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
 const panel=(a,b,w,ht)=>path(rr(a,b,w,ht,36),grad(b,b+ht,`hsl(${h-10} 77% 96%)`,`hsl(${h-7} 50% 83%)`),`hsl(${h-11} 100% 79% / .75)`,30);
 const circle=(px,y,r,fill)=>{x.fillStyle=fill;x.beginPath();x.arc(px,y,r,0,7);x.fill()};
 const line=(a,y,b,col=`hsl(${h-8} 100% 85% / .55)`,w=2,y2=y)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap="round";x.beginPath();x.moveTo(a,y);x.lineTo(b,y2);x.stroke()};
 const star=(px,y,r,col)=>path(`M${px} ${y-r}Q${px} ${y} ${px+r} ${y}Q${px} ${y} ${px} ${y+r}Q${px} ${y} ${px-r} ${y}Q${px} ${y} ${px} ${y-r}z`,col,col,12);
 // nền
 x.fillStyle=grad(0,1402,`hsl(${h+5} 100% ${20*k}%)`,`hsl(${h+3} 86% ${29*k}%)`);x.fillRect(0,0,1122,1402);
 path("M0 0H330Q190 200 0 270Z",`hsl(${h-2} 69% ${55*k}% / .22)`);
 path("M0 640Q200 520 130 380Q330 560 0 790Z",`hsl(${h-4} 100% 74% / .16)`);
 path("M640 470Q900 440 960 250L900 260L1040 170L1062 322L1012 288Q960 500 640 470Z",`hsl(${h-8} 100% 77% / .34)`);
 [["M35 305Q120 270 190 330Q250 300 300 340L320 455Q260 420 205 450Q140 395 60 425Z"],["M885 450Q950 420 1000 475Q1060 420 1122 440V545Q1050 530 1000 570Q945 520 900 545Z"]].forEach(([d])=>path(d,`hsl(${h-8} 100% 83% / .16)`));
 path("M0 1290Q260 1420 620 1360Q900 1320 1122 1235V1402H0Z",grad(1240,1402,`hsl(${h-6} 79% 72%)`,`hsl(${h+1} 80% ${36*k}%)`));
 path("M0 1335Q300 1440 700 1375Q920 1340 1122 1290V1402H0Z",`hsl(${h+3} 100% ${22*k}% / .55)`);
 // đầu thẻ
 if(logo.naturalWidth){x.save();x.shadowColor=`hsl(${h-9} 100% 85% / .85)`;x.shadowBlur=22;x.drawImage(logo,46,38,71,72);x.restore();x.drawImage(logo,46,38,71,72)}
 txt("LYVORA",136,73,46,"#fff",{al:"left"});
 path(rr(912,48,164,56,28),"rgba(255,255,255,.18)");txt("Cấp "+pfLv(),994,77,30);
 // avatar
 x.save();x.shadowColor=`hsl(${h-8} 100% 81%)`;x.shadowBlur=36;circle(560,220,126,`hsl(${h-9} 100% 96%)`);x.restore();circle(560,220,121,`hsl(${h} 76% ${41*k}%)`);circle(560,220,111,`hsl(${h-11} 100% 96%)`);
 if(img){x.save();x.beginPath();x.arc(560,220,108,0,7);x.clip();x.drawImage(img,452,112,216,216);x.restore()}
 else txt(CZ_EMO.includes(cz().e)?cz().e:(D.name||"?")[0].toUpperCase(),560,228,112,dark);
 txt("⭐",664,158,56);line(663,100,672,"#ffe27a",7,76);line(686,112,709,`hsl(${h-9} 100% 89%)`,7,90);line(697,134,728,`hsl(${h-9} 100% 89%)`,7,124);
 [[355,235,18],[793,308,21],[132,1003,16],[343,1080,12],[670,1062,12],[772,1088,13],[984,1063,11]].forEach(([a,b,r])=>star(a,b,r,`hsl(${h-9} 100% 83%)`));
 txt(D.name||"Người học",561,380,62,"#fff",{max:760});
 txt(czTitle(),561,437,31,`hsl(${h-9} 100% 83%)`,{w:700,max:370});line(305,437,365);line(757,437,818);
 // chuỗi ngày
 panel(153,485,816,222);
 path("M322 516C335 560 392 575 386 620C382 655 355 670 320 670C280 670 254 645 255 610C256 585 268 570 280 558C282 576 290 584 298 586C290 555 305 535 322 516Z",grad(516,670,"#ff5a1f","#ff9a1f"),"rgba(255,140,40,.5)",22);
 path("M322 580C330 605 357 614 357 637C357 657 340 669 320 669C300 669 283 657 283 638C283 620 296 612 302 602C305 614 310 616 314 617C310 602 314 592 322 580Z",grad(580,669,"#ffb21f","#fff27a"));
 line(214,512,224,"#f6c63c",6,528);line(196,540,213,"#f6c63c",6,548);line(208,566,224,"#f6c63c",6,563);
 line(438,528,438,`hsl(${h-6} 40% 69%)`,2,668);
 const days=streak();
 txt("Chuỗi hiện tại",488,530,31,`hsl(${h+1} 63% ${31*k}%)`,{al:"left",w:700});
 txt(days+" ngày",488,601,88,dark,{al:"left",max:450});
 txt(days?"Đều đặn mỗi ngày, giỏi lên từng chút.":"Hôm nay là ngày tốt để bắt đầu.",488,671,27,dark,{al:"left",i:1,w:600,max:455});
 // số câu, thời gian
 panel(84,734,461,166);panel(577,734,460,166);
 [[223,fmtN(sn.n),"Câu hỏi đã làm",310],[718,mins<60?mins:fmtN(Math.floor(mins/60)),mins<60?"Phút học tập":"Giờ học tập",806]].forEach(([px,v,l,tx],i)=>{
  circle(px,811,46,grad(765,857,`hsl(${h-1} 61% ${48*k}%)`,`hsl(${h+2} 87% ${25*k}%)`));
  if(i){line(px,788,px,"#fff",7,812);line(px,812,px+17,"#fff",7,824)}else{line(px-20,811,px-6,"#fff",9,826);line(px-6,826,px+21,"#fff",9,797)}
  txt(v,tx,803,66,dark,{al:"left",max:200});txt(l,tx,862,27,dark,{al:"left",w:700,max:220})});
 // huy hiệu
 txt("HUY HIỆU CỦA TÔI",561,953,28,`hsl(${h-9} 100% 89%)`,{w:700,ls:4});line(85,951,346);line(774,951,1037);
 const b=cardPick(),HC=[[`hsl(${h-3} 57% ${49*k}%)`,`hsl(${h+0} 86% ${24*k}%)`],["#ffb12b","#d96a05"],["#3da5ff","#0a5fd0"]];
 b.forEach((a,i)=>{const px=561+(i-(b.length-1)/2)*320,hex=r=>`M${px} ${1060-r}L${px+r*.9} ${1060-r/2}V${1060+r/2}L${px} ${1060+r}L${px-r*.9} ${1060+r/2}V${1060-r/2}Z`;
  path(hex(80),grad(980,1140,"#ffffff",HC[i][0]),HC[i][0],30);path(hex(64),grad(996,1124,HC[i][0],HC[i][1]));
  txt(a.ic,px,1064,62);
  path(rr(px-108,1117,216,56,24),grad(1117,1173,`hsl(${h-12} 100% 98%)`,`hsl(${h-10} 54% 85%)`),`hsl(${h+5} 100% ${8*k}% / .35)`,12);txt(a.n,px,1146,26,dark,{max:196})});
 if(!b.length)txt("Huy hiệu đầu tiên đang chờ",561,1065,34,`hsl(${h-9} 100% 89%)`,{w:600});
 // chân thẻ
 const d=new Date(),p2=n=>String(n).padStart(2,"0");
 x.strokeStyle="#fff";x.lineWidth=3;x.stroke(new Path2D(rr(429,1229,32,28,5)+"M429 1238H461M437 1224V1233M453 1224V1233"));txt(p2(d.getDate())+"."+p2(d.getMonth()+1)+"."+d.getFullYear(),576,1242,31,"#fff",{w:700});line(190,1242,410);line(710,1242,932);
 txt("HỌC CÙNG LYVORA",561,1295,24,`hsl(${h-9} 100% 86%)`,{w:600,ls:5});
 c.toBlob(bl=>{if(seq==_cardSeq)_card=bl},"image/png")}
function cardSave(){if(!_card)return;const a=document.createElement("a");a.href=URL.createObjectURL(_card);a.download="the-lyvora.png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}
function cardShare(){
 if(!_card)return;const files=[new File([_card],"the-lyvora.png",{type:"image/png"})];
 if(!navigator.canShare({files}))return cardSave();
 navigator.share({files}).catch(e=>{if(e.name!="AbortError")cardSave()})}
