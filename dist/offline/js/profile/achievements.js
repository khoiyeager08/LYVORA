// ===== Hồ sơ: XP, cấp, thành tựu =====
// D.pf = {xp, lv, got:{"mãHuyHiệu.bậc": "YYYY-MM-DD" | ""}, st:{...bộ đếm}, xd:{...bộ đếm của ngày hôm nay}}
//   got: ngày mở khóa ("" = đã đạt từ trước khi có hệ thống thành tựu). Chỉ tăng, không bao giờ mất.
//   st:  bs kỷ lục chuỗi ngày · br kỷ lục đúng liên tiếp · run đang đúng liên tiếp · vp lượt luyện từ · fcn lượt flashcard
//        ex số bài thi · bx điểm thi cao nhất (%) · p100 đã có bài thi đúng 100% · exk các loại bài thi đã nộp · sh lần chia sẻ chủ đề
//        gd số ngày đạt mục tiêu giờ học · low các ô Unit×dạng từng dưới 60% (để tính "Lội ngược dòng")
//   xd:  d ngày · q/f/v các câu, thẻ, từ đã nhận XP hôm nay (mỗi cái chỉ nhận đủ XP một lần mỗi ngày) · tm XP giờ học · ex số bài thi đã cộng · g/p đã cộng mục tiêu ngày / lịch học
// Dùng chung mọi level, lưu cùng tiến độ nên đi theo file sao lưu.
const PF_XP={ok:5,no:1,card:3,word:4,min:2,minCap:60,exam:40,examMax:3,goal:20,plan:30};
const PF_T=["Người mới","Học viên","Chăm chỉ","Thành thạo","Tinh anh","Chuyên gia","Bậc thầy","Huyền thoại"];
const PF_TH=[215,195,150,38,280,340,18,48];   // màu avatar theo danh hiệu
const pfNeed=n=>80+20*n;                       // XP cần để lên từ cấp n sang cấp n+1
const pfBase=L=>(L-1)*(80+10*L);               // XP cộng dồn để đạt cấp L
function pfLevel(xp){let L=1;while(xp>=pfBase(L+1))L++;return{n:L,base:pfBase(L),next:pfBase(L+1)}}
const pfTi=L=>Math.min(PF_T.length-1,Math.floor((L-1)/5));
const pfTitle=L=>PF_T[pfTi(L)];
const fmtN=n=>Math.round(n).toLocaleString("vi-VN");
const fmtD=s=>s?s.split("-").reverse().join("/"):"";

// ----- khởi tạo / chuyển dữ liệu cũ -----
function pfInit(){
 let first=false;
 if(!D.pf||typeof D.pf!="object"){D.pf={xp:0,lv:1,got:{},st:{},xd:null,init:0};first=true}
 const pf=D.pf;pf.got=pf.got||{};pf.st=pf.st||{};pf.xp=+pf.xp||0;pf.lv=+pf.lv||1;pf.fz=Math.min(FZ_MAX,+pf.fz||0);pf.fzc=+pf.fzc||0;
 if(first||!pf.init){
  pf.init=1;const s=pfSnap();
  let xp=s.r*PF_XP.ok+s.w*PF_XP.no;
  Object.keys(D.L||{}).forEach(n=>{xp+=Object.keys((D.L[n]||{}).fc||{}).length*PF_XP.card});
  Object.values(D.tm||{}).forEach(x=>{xp+=Math.min(PF_XP.minCap,Math.floor(((x&&x.t)||0)/60)*PF_XP.min)});
  pf.xp=Math.max(pf.xp,Math.round(xp));
  pf.st.bs=Math.max(pf.st.bs||0,streak());
  pf.st.gd=s.gdRetro;
  pfMarkLow(s);
  pfCheck(true);   // mở khóa lặng lẽ những huy hiệu đã đạt từ dữ liệu cũ
  pf.lv=pfLevel(pf.xp).n;
  const have=Object.keys(pf.got).length;
  if(pf.xp>0||have)setTimeout(()=>pfToast("🎉","Hồ sơ của bạn đã sẵn sàng","Cấp "+pf.lv+" · "+fmtN(pf.xp)+" XP · "+have+" mốc thành tựu từ những gì bạn đã học",1),600);
  save();
 }
}
function pfDay(){const t=today(),pf=D.pf;
 if(!pf.xd||pf.xd.d!=t)pf.xd={d:t,q:{},f:{},v:{},tm:0,ex:0,g:0,p:0};
 return pf.xd}
function pfXp(n){if(!D.pf||!(n>0))return;D.pf.xp+=n;pfSoon()}
let _pfT=0;
function pfSoon(){if(_pfT||!D.pf)return;_pfT=setTimeout(()=>{_pfT=0;pfCheck()},60)}
function pfStat(k,n){if(!D.pf)return;D.pf.st[k]=(D.pf.st[k]||0)+(n||1);pfSoon()}

// ----- các điểm gắn vào hoạt động học -----
function bump(){   // gọi mỗi lần học: cập nhật chuỗi, dùng đóng băng, ghi nhận học sớm
 const d=today(),pf=D.pf,h=new Date().getHours();
 if(pf&&!pf.st.eb&&h>=EB_FROM&&h<EB_TO){pf.st.eb=1;pfSoon()}
 if(D.l==d)return;
 if(D.l==yest())D.s++;
 else if(frozen()){pf.fz--;D.s++;pfToast("❄️","Đã giữ chuỗi cho bạn","Dùng 1 lượt đóng băng, còn "+pf.fz,1)}
 else D.s=1;
 D.l=d}
function pfAnswer(k,ok){   // gọi từ rec()
 if(!D.pf)return;const x=pfDay(),st=D.pf.st;
 st.run=ok?(st.run||0)+1:0;if(st.run>(st.br||0))st.br=st.run;
 if(!x.q[k]){x.q[k]=1;pfXp(ok?PF_XP.ok:PF_XP.no)}else pfSoon()}
function pfCard(k){   // gọi từ fcRate()
 if(!D.pf)return;const x=pfDay();
 if(!x.f[k]){x.f[k]=1;pfXp(PF_XP.card);pfStat("fcn")}}
function pfVocab(k,ok){   // gọi từ vDone()
 if(!D.pf)return;const x=pfDay();
 if(!x.v[k]){x.v[k]=1;pfXp(ok?PF_XP.word:PF_XP.no);pfStat("vp")}}
function pfExam(){   // gọi từ result() khi nộp bài thi
 if(!D.pf||!S)return;const pf=D.pf,x=pfDay(),n=S.ids.length||1,
  ok=S.ids.filter((id,i)=>S.a[i]==Q[id][4]).length,pc=Math.round(ok*100/n);
 if(x.ex<PF_XP.examMax){x.ex++;pfXp(PF_XP.exam+Math.round(pc/2))}
 pf.st.ex=(pf.st.ex||0)+1;pf.st.bx=Math.max(pf.st.bx||0,pc);
 if(pc==100&&n>=10)pf.st.p100=1;
 const kind=Object.keys(PL_EX).find(k=>PL_EX[k]==(S.info&&S.info.t));
 if(kind){pf.st.exk=pf.st.exk||{};pf.st.exk[kind]=1}
 save();pfSoon()}
function pfTime(secs){   // gọi mỗi giây từ tmTick(); secs = số giây đã học hôm nay
 if(!D.pf)return;const x=pfDay();
 if(secs%60==0&&x.tm<PF_XP.minCap){const g=Math.min(PF_XP.min,PF_XP.minCap-x.tm);x.tm+=g;pfXp(g)}
 if(secs%10)return;
 if(D.tg&&secs>=D.tg*60&&!x.g){x.g=1;D.pf.st.gd=(D.pf.st.gd||0)+1;pfXp(PF_XP.goal);pfToast("⏱️","Đạt mục tiêu hôm nay","+"+PF_XP.goal+" XP")}
 if(!x.p&&typeof plFor=="function"){const l=plFor(today());
  if(l.length&&l.every(t=>plDone(t,today()))){x.p=1;pfXp(PF_XP.plan);pfToast("🗓️","Xong việc trong lịch hôm nay","+"+PF_XP.plan+" XP")}}}

// ----- số liệu tổng hợp từ dữ liệu của mọi level -----
function pfSnap(){
 if(CUR)sync();
 const s={n:D.n||0,r:0,w:0,kd:{},un:{},cell:{},fcHigh:0,cw:0,ct:0,nt:0,wr:0,maxDay:0,secs:0,gdRetro:0,bk:((D.pl||{}).bk||[]).length};
 Object.keys(K).forEach(k=>s.kd[k]={r:0,w:0});
 const days={};
 Object.keys(LV).forEach(n=>{const L=LV[n],d=D.L&&D.L[n];if(!L.ok||!d||!L.k)return;
  const r=d.r||{},KY=L.k[0],uu={};
  L.Q.forEach((q,i)=>{const x=r[KY[i]],u=q[0],k=q[1],o=uu[u]=uu[u]||{t:0,c:0,r:0,w:0},ck=n+"|"+u+"|"+k,cc=s.cell[ck]=s.cell[ck]||{r:0,w:0};
   o.t++;if(x){o.c++;o.r+=x[0];o.w+=x[1];cc.r+=x[0];cc.w+=x[1];s.r+=x[0];s.w+=x[1];if(s.kd[k]){s.kd[k].r+=x[0];s.kd[k].w+=x[1]}}});
  Object.entries(uu).forEach(([u,o])=>{
   const a=o.r+o.w,acc=a?o.r/a:0,done=o.t>0&&o.c>=o.t&&acc>=.8,v=done?o.t:Math.min(o.c,Math.max(0,o.t-1)),b=s.un[n+"|"+u];
   if(!b||(done&&!b.done)||(!b.done&&v>b.v))s.un[n+"|"+u]={v,t:o.t,done,acc,n:a,c:o.c}
   if(a>=20&&(!s.best||acc>s.best.acc))s.best={lv:+n,u:+u,acc,n:a}});
  s.fcHigh+=Object.values(d.fc||{}).filter(c=>c&&c[0]>=4).length;
  s.cw+=(d.cw||[]).length;s.ct+=(d.ct||[]).length;s.wr+=(d.w||[]).length;
  s.nt+=(d.nt||[]).filter(x=>((x.t||"")+(x.b||"")).trim()).length;
  Object.entries(d.h||{}).forEach(([k,v])=>days[k]=(days[k]||0)+(v[0]||0)+(v[1]||0))});
 s.maxDay=Math.max(0,...Object.values(days));
 Object.values(D.tm||{}).forEach(x=>{const t=(x&&x.t)||0;s.secs+=t;if(D.tg&&t>=D.tg*60)s.gdRetro++});
 s.units=Object.values(s.un).filter(x=>x.done).length;
 return s}
function pfCellP(c){const n=c.r+c.w;return n>=WMIN?Math.round(c.r*100/n):null}
function pfMarkLow(s){const lo=D.pf.st.low=D.pf.st.low||{};
 Object.entries(s.cell).forEach(([k,c])=>{const p=pfCellP(c);if(p!=null&&p<WLOW)lo[k]=1})}

// ----- danh sách huy hiệu -----
// t: các mốc (1 mốc = huy hiệu thường, nhiều mốc = đồng/bạc/vàng…); v(s): giá trị hiện tại; u: đơn vị; p(s): tiến độ riêng (tùy chọn)
let _ACH=null,_ACHL=0;
const ACH_OLD_LV=2;   // thành tựu Unit đã lưu trước đây (u1…, uall) thuộc Level 2
function pfAch(){
 const ln=typeof hubLv=="function"?hubLv():DEF_LV;
 if(_ACH&&_ACHL===ln)return _ACH;
 _ACHL=ln;const pre=ln===ACH_OLD_LV?"":ln+"-",uk=u=>ln+"|"+u;
 const st=()=>D.pf.st,L=LV[ln],N=L.UN.length,kn=Object.keys(K).length;
 const A=[
  {id:"q",g:"q",n:"Cày câu hỏi",ic:"✍️",d:"Trả lời tổng cộng nhiều câu hỏi.",t:[10,100,500,1000,5000],u:"câu",v:s=>s.n},
  {id:"st",g:"s",n:"Giữ lửa",ic:"🔥",d:"Học liên tiếp nhiều ngày không nghỉ.",t:[3,7,14,30,100],u:"ngày",v:()=>st().bs||0},
  {id:"eb",g:"s",n:"Chim sớm",ic:"🐦",d:"Học trong khoảng 4 đến 6 giờ sáng.",t:[1],u:"",v:()=>st().eb?1:0},
  {id:"ac",g:"a",n:"Xạ thủ",ic:"🎯",d:"Đạt từ 90% độ chính xác trên ít nhất 50 câu.",t:[1],u:"",v:s=>s.r+s.w>=50&&s.r/(s.r+s.w)>=.9?1:0,
   p:s=>{const a=s.r+s.w;return a<50?[a,50,"câu"]:[Math.round(s.r*100/a),90,"% chính xác"]}},
  {id:"rn",g:"a",n:"Chuỗi đúng",ic:"⚡",d:"Trả lời đúng liên tiếp 10 câu.",t:[10],u:"câu liên tiếp",v:()=>st().br||0}
 ];
 for(let u=1;u<=N;u++){const tot=L.Q.filter(q=>q[0]==u).length;
  A.push({id:pre+"u"+u,g:"u",n:"Unit "+u,ic:String(u),h:L.UH[u-1],d:"Làm hết câu của Unit "+u+" ("+L.UN[u-1]+") và đạt từ 80% độ chính xác.",t:[Math.max(1,tot)],u:"câu",num:1,
   v:s=>(s.un[uk(u)]||{v:0}).v,x:s=>{const o=s.un[uk(u)];return o&&o.c>=o.t&&!o.done?"Đã làm hết nhưng mới đạt "+Math.round(o.acc*100)+"%, cần từ 80%":""}})}
 A.push(
  {id:pre+"uall",g:"u",n:"Trọn bộ Unit",ic:"🏆",d:"Hoàn thành cả "+N+" Unit.",t:[N],u:"Unit",v:s=>Object.entries(s.un).filter(([k,o])=>k.startsWith(ln+"|")&&o.done).length},
  {id:"kv",g:"k",n:"Vững một dạng",ic:"💪",d:"Đạt từ 85% ở một dạng bài, với ít nhất 20 câu đã làm.",t:[1],u:"",
   v:s=>Object.values(s.kd).some(o=>o.r+o.w>=20&&o.r/(o.r+o.w)>=.85)?1:0,
   p:s=>{const b=Object.values(s.kd).map(o=>({n:o.r+o.w,a:o.r+o.w?o.r/(o.r+o.w):0})).sort((x,y)=>y.a-x.a)[0];return b&&b.n<20?[b.n,20,"câu"]:[Math.round((b?b.a:0)*100),85,"%"]}},
  {id:"ka",g:"k",n:"Toàn năng",ic:"🌈",d:"Đạt từ 70% ở cả "+kn+" dạng bài (mỗi dạng ít nhất 10 câu).",t:[kn],u:"dạng",v:s=>Object.values(s.kd).filter(o=>o.r+o.w>=10&&o.r/(o.r+o.w)>=.7).length},
  {id:"cb",g:"k",n:"Lội ngược dòng",ic:"🚀",d:"Nâng một ô điểm yếu (Unit × dạng bài) từ dưới 60% lên từ 85%.",t:[1],u:"",
   v:s=>{const lo=st().low||{};return Object.keys(lo).some(k=>{const c=s.cell[k],p=c&&pfCellP(c);return p!=null&&p>=WHI})?1:0},
   p:s=>{const n=Object.keys(st().low||{}).length;return[0,1,n?"Đang có "+n+" ô từng dưới "+WLOW+"%":"Chưa có ô nào dưới "+WLOW+"%"]}},
  {id:"vp",g:"w",n:"Bậc thầy từ vựng",ic:"📖",d:"Luyện nhiều lượt từ vựng và flashcard (mỗi từ, mỗi thẻ tính một lần mỗi ngày).",t:[100,500],u:"lượt",v:()=>(st().vp||0)+(st().fcn||0)},
  {id:"ct",g:"w",n:"Người sưu tầm",ic:"🗂️",d:"Tạo chủ đề từ vựng đầu tiên.",t:[1],u:"chủ đề",v:s=>s.ct},
  {id:"cw",g:"w",n:"Từ điển riêng",ic:"✏️",d:"Nhập 50 từ riêng vào “Từ của tôi”.",t:[50],u:"từ",v:s=>s.cw},
  {id:"sh",g:"w",n:"Chia sẻ kiến thức",ic:"🎁",d:"Chia sẻ một chủ đề (sao chép hoặc tải file).",t:[1],u:"lần",v:()=>st().sh||0},
  {id:"fh",g:"w",n:"Trí nhớ bền",ic:"🧠",d:"Đưa 50 thẻ flashcard lên ngăn 4 trở lên.",t:[50],u:"thẻ",v:s=>s.fcHigh},
  {id:"e1",g:"e",n:"Thí sinh",ic:"📝",d:"Nộp bài thi thử đầu tiên.",t:[1],u:"bài",v:()=>st().ex||0},
  {id:"es",g:"e",n:"Điểm cao",ic:"🥇",d:"Đạt điểm cao trong một bài thi thử.",t:[80,90],u:"%",v:()=>st().bx||0},
  {id:"ea",g:"e",n:"Đủ bộ ba",ic:"🎓",d:"Nộp cả ba loại bài thi: Thi thử có giờ, Thi ngữ pháp, Thi từ vựng.",t:[3],u:"loại bài",v:()=>["exam","gram","vocab"].filter(k=>(st().exk||{})[k]).length},
  {id:"nt",g:"n",n:"Cây bút",ic:"🗒️",d:"Viết ghi chú trong Sổ tay.",t:[1,10],u:"ghi chú",v:s=>s.nt},
  {id:"tb",g:"n",n:"Người có kế hoạch",ic:"🗓️",d:"Tạo thời khóa biểu với ít nhất một khối giờ.",t:[1],u:"khối giờ",v:s=>s.bk},
  {id:"gd",g:"n",n:"Đủ mục tiêu",ic:"⏱️",d:"Đạt mục tiêu thời gian học mỗi ngày.",t:[7],u:"ngày",v:()=>st().gd||0},
  {id:"hr",g:"h",n:"Giờ vàng",ic:"⌛",d:"Tổng thời gian học trên Lyvora.",t:[1,10,50,100],u:"giờ",dec:1,v:s=>s.secs/3600},
  {id:"x1",g:"x",hid:1,n:"Hoàn hảo",ic:"💯",d:"Làm bài thi đúng 100% (bài từ 10 câu trở lên).",t:[1],u:"",v:()=>st().p100?1:0},
  {id:"x2",g:"x",hid:1,n:"Sạch sổ",ic:"🧹",d:"Làm sạch Sổ tay câu sai (không còn câu nào) sau khi từng sai ít nhất 10 lượt.",t:[1],u:"",v:s=>s.w>=10&&s.wr==0?1:0},
  {id:"x3",g:"x",hid:1,n:"Ngày bứt phá",ic:"🌋",d:"Trả lời 100 câu trong một ngày.",t:[100],u:"câu",v:s=>s.maxDay}
 );
 return _ACH=A}
const PF_G=[["q","Số câu"],["s","Chuỗi ngày"],["a","Chính xác"],["u","Theo Unit"],["k","Dạng bài"],["w","Từ vựng"],["e","Thi thử"],["n","Ghi chú & lịch"],["h","Giờ học"],["x","Ẩn"]];
const PF_TN={1:[""],2:["Bạc","Vàng"],3:["Đồng","Bạc","Vàng"],4:["Đồng","Bạc","Vàng","Bạch kim"],5:["Đồng","Bạc","Vàng","Bạch kim","Kim cương"]};
const PF_TC={1:["#e0a000"],2:["#9aa4b6","#e0a000"],3:["#c4793a","#9aa4b6","#e0a000"],4:["#c4793a","#9aa4b6","#e0a000","#2fb4c8"],5:["#c4793a","#9aa4b6","#e0a000","#2fb4c8","#8a63ff"]};
const pfRew=(a,i)=>a.hid?60:a.t.length==1?50:[20,50,100,150,250][i];
const pfTier=(a,i)=>({name:PF_TN[a.t.length][i],col:PF_TC[a.t.length][i]});
const pfGot=(a,i)=>D.pf.got[a.id+"."+i];   // undefined = chưa mở
const pfEarned=a=>a.t.filter((_,i)=>pfGot(a,i)!==undefined).length;
const pfVal=(a,s)=>{const v=a.v(s);return a.dec?Math.round(v*10)/10:Math.floor(v)};
const pfFmt=(a,x)=>(a.dec?x.toLocaleString("vi-VN"):fmtN(x));

// ----- kiểm tra & mở khóa -----
function pfCheck(silent){
 const pf=D.pf;if(!pf)return;
 const s=pfSnap(),newly=[];
 pf.st.bs=Math.max(pf.st.bs||0,streak());
 pfMarkLow(s);
 pfAch().forEach(a=>{const v=a.v(s);
  a.t.forEach((need,i)=>{const k=a.id+"."+i;
   if(v>=need&&pf.got[k]===undefined){pf.got[k]=silent?"":today();if(!silent){newly.push([a,i]);pf.xp+=pfRew(a,i)}}})});
 let fzNew=0;
 if(!silent){pf.fzc+=newly.length;
  while(pf.fzc>=FZ_NEED){pf.fzc-=FZ_NEED;if(pf.fz<FZ_MAX){pf.fz++;fzNew++}}}
 const old=pf.lv,cur=pfLevel(pf.xp).n;
 if(cur>pf.lv)pf.lv=cur;   // cấp chỉ tăng
 if(silent)return;
 if(newly.length||cur>old)save();
 let won=0;
 if(cur>old){won=1;const t=pfTi(cur)!=pfTi(old);pfToast("⬆️","Lên Cấp "+cur,t?"Danh hiệu mới: "+pfTitle(cur):"Tiếp tục phát huy nhé!",1);sfx.win()}
 newly.slice(0,3).forEach(([a,i])=>{const tr=pfTier(a,i);
  pfToast(a.hid||!a.num?a.ic:"🏅",(a.hid?"Mở huy hiệu ẩn: ":"Thành tựu mới: ")+a.n+(tr.name?" · "+tr.name:""),"+"+pfRew(a,i)+" XP · bấm để xem",0,"1");if(!won){sfx.hi();won=1}});
 if(newly.length>3)pfToast("🏅","Và "+(newly.length-3)+" thành tựu khác","Bấm để xem trong Hồ sơ",0,"1");
 if(fzNew)pfToast("❄️","Nhận "+fzNew+" lượt đóng băng chuỗi","Đang có "+pf.fz+"/"+FZ_MAX,1);
 pfChip()}

// ----- thông báo nhỏ -----
function pfToast(ic,t,sub,long,open){
 let box=$("pft");if(!box){box=document.createElement("div");box.id="pft";box.className="pft";box.setAttribute("aria-live","polite");document.body.appendChild(box)}
 const el=document.createElement("button");el.className="pft-i";el.type="button";
 el.innerHTML=`<span class="pft-ic">${ic}</span><span class="pft-t"><b>${esc(t)}</b><small>${esc(sub||"")}</small></span>`;
 el.onclick=()=>{el.remove();pfOpen(open?1:0)};
 box.appendChild(el);while(box.children.length>4)box.firstChild.remove();
 setTimeout(()=>el.classList.add("out"),long?6500:4200);setTimeout(()=>el.remove(),long?6900:4600)}
