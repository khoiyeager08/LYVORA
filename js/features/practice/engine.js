// Điều hướng, ghi kết quả, luyện tập / thi thử, bộ đếm giờ, phím tắt
function nav(v,quiet){   // quiet: gọi từ định tuyến, không đổi địa chỉ
 if(v=="note"&&V=="note"&&NE){noteBack();return}   // bấm Sổ tay khi đang sửa ghi chú: về danh sách
 if(VS&&VS.i>0&&VS.i<VS.ids.length&&!confirm("Thoát lượt luyện từ vựng? Các từ đã làm vẫn được lưu."))return;
 if(FS&&FS.i>0&&FS.i<FS.q.length&&!confirm("Thoát phiên Flashcard? Các thẻ đã chấm vẫn được lưu."))return;
 if(VS)clearTimeout(VS.tm);
 if(busy()&&!confirm(S.mode=="exam"?"Thoát bài thi? Bài chưa nộp sẽ không được chấm.":"Thoát bài đang làm? Các câu đã trả lời vẫn được lưu."))return;
 if(v=="hub"||v=="game"){if(CUR)sync();CUR=0;D.r=D.w=D.c=D.vw=D.h=D.vn=D.fc=null}V=v;S=null;VS=null;FS=null;if(!quiet)Games.onNav(v);render();scrollTo(0,0)}
function rec(id,ok){
 const k=KEY[id],r=D.r[k]=D.r[k]||[0,0];r[ok?0:1]++;D.n++;
 if(ok){if(D.w.includes(k)){D.c[k]=(D.c[k]||0)+1;if(D.c[k]>=2){D.w=D.w.filter(x=>x!=k);delete D.c[k]}}}
 else{if(!D.w.includes(k))D.w.push(k);D.c[k]=0}
 plLog("q",Q[id][0]);if(S&&S.mode=="rev")plLog("rv");
 const d=today();bump();
 const hh=D.h[d]=D.h[d]||[0,0];hh[ok?0:1]++;   // lịch sử đúng/sai theo ngày
 {const hu=D.hu=D.hu||{},hd=hu[d]=hu[d]||{},hk=CUR+"|"+Q[id][0],x=hd[hk]=hd[hk]||[0,0];x[ok?0:1]++;   // đúng/sai theo ngày và Unit, cho Tổng kết tuần
  const ks=Object.keys(hu);if(ks.length>70){ks.sort();ks.slice(0,ks.length-60).forEach(z=>delete hu[z])}}
 pfAnswer(k,ok);
 save();
}
const sInfo=()=>({t:"Luyện tập",s:(F.u?"Unit "+F.u+" · "+UN[F.u-1]:"Tất cả "+UN.length+" Unit")+(F.k?" · "+K[F.k]:"")});   // tiêu đề màn hình làm bài
function start(list,mode,n,min,info){min=min||15;const ids=rdArrange(list,mode=="exam").slice(0,n||9999);S={ids,i:0,a:[],mode,tr:0,d:0,min,info:info||sInfo(),t0:Date.now(),end:mode=="exam"?Date.now()+min*6e4:0};render();scrollTo(0,0)}
const mixK=(sp,u)=>sp.flatMap(([k,n])=>sh(pool(u||0,k)).slice(0,n));   // lấy n câu cho mỗi dạng
let TU=0;   // phạm vi thi thử: 0 = mọi Unit, hoặc số Unit
function exIds(k){   // bộ câu của từng loại bài, chỉ lấy trong phạm vi TU
 return k=="quick"?mix(10,3,TU):k=="exam"?[...mix(30,10,TU),...rdPick(1,TU)]:k=="gram"?mixK([["g",19],["e",6]],TU):k=="vocab"?mixK([["v",10],["d",8],["r",7]],TU):k=="read"?rdPick(2,TU):D.w.map(x=>IX[x]).filter(x=>x!=null)}
function go(k){
 const ids=exIds(k),n=ids.length,sc=TU?"Unit "+TU+" · ":"",M={exam:40,gram:25,vocab:25,read:20}[k];
 if(!n)return;
 const I={quick:{t:"Kiểm tra nhanh",s:sc+(TU?n+" câu ngẫu nhiên":n+" câu ngẫu nhiên từ mọi Unit")},rev:{t:"Ôn câu sai",s:"Sổ tay của bạn"}}[k]||{t:PL_EX[k],s:sc+n+" câu · "+M+" phút"};
 k=="quick"?start(ids,"quick",0,0,I):k=="rev"?start(ids,"rev",0,0,I):start(ids,"exam",n,M,I)}
function next(){const from=rdOf(S.ids[S.i]);S.i++;S.tr=0;render();   // giữ nguyên vị trí cuộn; chỉ kéo thẻ câu hỏi vào khung nhìn nếu nó bị đẩy ra ngoài
 const to=S.i<S.ids.length?rdOf(S.ids[S.i]):null,c=to&&to!==from?document.querySelector(".rdp"):document.querySelector(".qc");   // sang bài đọc mới thì kéo tới đầu bài đọc
 if(!c)scrollTo(0,0);else{const t=c.getBoundingClientRect().top;if(t<0||t>innerHeight*.6)scrollTo(0,scrollY+t-16)}}
function prev(){if(S.i>0){S.i--;S.tr=0;render()}}
function submit(){const n=S.ids.filter((_,j)=>S.a[j]==null).length;if(n&&!confirm("Bạn còn "+n+" câu chưa làm. Nộp bài ngay?"))return;S.i=S.ids.length;render();scrollTo(0,0)}
function pick(k){
 const i=S.i,id=S.ids[i];if(!(k>=0&&k<Q[id][3].length))return;S.a[i]=k;   // câu True/False chỉ có 2 đáp án
 if(S.mode=="exam"){sfx.tap();if(i<S.ids.length-1)S.i++;render();return}
 const ok=k==Q[id][4];rec(id,ok);sfx[ok?"ok":"no"]();S.fx=i;render();
 $("live").textContent=ok?"Chính xác":"Chưa đúng. Đáp án đúng: "+Q[id][3][Q[id][4]];
 const nx=$("nx");if(nx)nx.focus();
}
function tick(){   // thi: đếm ngược; luyện tập: đếm thời gian đã làm
 const el=$("tm");
 if(S.end){const r=Math.max(0,S.end-Date.now());
  if(el){el.textContent="Còn "+fmtT(r);el.parentElement.classList.toggle("low",r<6e4)}
  if(!r&&S.i<S.ids.length){S.i=S.ids.length;render()}}
 else if(el)el.textContent=fmtT(Date.now()-S.t0)}
function tickV(){const el=$("tm");if(el&&VS)el.textContent=fmtT(Date.now()-VS.t0)}
function tickF(){const el=$("tm");if(el&&FS)el.textContent=fmtT(Date.now()-FS.t0)}
function tickAll(){if(S&&S.i<S.ids.length)tick();else if(V=="voc"&&VS&&VS.i<VS.ids.length)tickV();else if(V=="fc"&&FS&&FS.i<FS.q.length)tickF()}
setInterval(tickAll,500);
addEventListener("beforeunload",e=>{if(S&&S.mode=="exam"&&busy()){e.preventDefault();e.returnValue=""}});
addEventListener("keydown",e=>{
 if(!S||S.i>=S.ids.length||e.ctrlKey||e.metaKey||e.altKey)return;   // không bắt Ctrl/Cmd/Alt + phím
 const k=e.key.toLowerCase(),ex=S.mode=="exam";
 if(k=="enter"&&e.target.closest&&e.target.closest("button"))return;   // để nút tự xử lý, tránh nhảy 2 câu
 const j=k.length==1?"abcd1234".indexOf(k):-1;
 if(j>=0){if(ex||S.a[S.i]==null){pick(j%4);e.preventDefault()}return}
 if(ex){if(k=="arrowright"&&S.i<S.ids.length-1)next();else if(k=="arrowleft")prev();return}
 if((k=="enter"||k=="arrowright")&&S.a[S.i]!=null)next();
});
