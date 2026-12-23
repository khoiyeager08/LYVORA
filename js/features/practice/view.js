// Màn hình làm bài (luyện tập, thi thử) và màn hình kết quả
const QICON={prac:"target",quick:"bolt",exam:"clip",rev:"book"};
const INS={g:"Chọn đáp án đúng để hoàn thành câu",v:"Chọn đáp án phù hợp nhất",e:"Tìm câu hoặc phần có lỗi sai",t:"Chọn cách đáp lại phù hợp với tình huống",d:"Chọn nghĩa tiếng Việt đúng",r:"Chọn từ hoặc cụm tiếng Anh đúng",p:"Đọc bài rồi chọn đáp án đúng"};
const TIP={g:"Đọc cả câu, xác định chủ ngữ và thì của câu trước khi chọn.",v:"Loại những đáp án chắc chắn sai trước, rồi chọn đáp án hợp ngữ cảnh nhất.",e:"Đọc từng câu thật chậm, chú ý trật tự từ, trợ động từ và dạng của động từ.",t:"Nghĩ xem người nói đang muốn gì, rồi chọn cách đáp lại tự nhiên nhất.",d:"Nhớ lại từ này đã gặp ở Unit nào, hoặc đoán qua các từ quen thuộc.",r:"Nhìn nghĩa tiếng Việt rồi nhớ lại cách nói tiếng Anh tương ứng.",p:"Đọc câu hỏi trước, gạch ý chính trong đầu, rồi tìm đoạn chứa thông tin đó trong bài."};
function result(){
 if(!S.d){S.d=1;S.fin=Date.now();const g=S.ids.filter((id,i)=>S.a[i]==Q[id][4]).length/(S.ids.length||1);setTimeout(()=>sfx[g>=.8?"win":"hi"](),150);if(S.mode=="exam"){S.ids.forEach((id,i)=>rec(id,S.a[i]==Q[id][4]));plLog("ex",S.info&&S.info.t);pfExam()}}
 const bad=S.ids.filter((id,i)=>S.a[i]!=Q[id][4]),badQ=bad.filter(id=>!isR(id)),ok=S.ids.length-bad.length,pc=S.ids.length?Math.round(ok*100/S.ids.length):0;
 const msg=(bad.length?"Đọc lại các câu sai bên dưới. Chúng đã được lưu vào Sổ tay.":"Xuất sắc, bạn không sai câu nào.")+` Thời gian làm bài: ${fmtT((S.fin||Date.now())-S.t0)}.`;
 return qHead("clip","Kết quả",S.info.t+" · "+S.info.s)
  +resCard(ok,S.ids.length,pc,msg,`<button class="b" onclick="start(S.ids,S.mode,0,S.min,S.info)">Làm lại phần này</button><button class="b ghost" onclick="nav(V)">Quay lại</button>`)
  +resParts()+rdReview()
  +(badQ.length?`<h3 class="sec" style="margin-top:26px">Các câu cần xem lại <small>${badQ.length}</small></h3><div class="cards">${badQ.map(id=>card(id,S.a[S.ids.indexOf(id)],true)).join("")}</div>`:"");
}
function quiz(){
 if(S.i>=S.ids.length)return result();
 const id=S.ids[S.i],rd=rdOf(id),[u,k,q,o,a,e,vi]=Q[id],c=S.a[S.i],ex=S.mode=="exam",f=c!=null&&!ex,n=S.ids.length,
  ans=S.a.filter(x=>x!=null).length,cor=S.ids.filter((x,j)=>S.a[j]!=null&&S.a[j]==Q[x][4]).length,
  pc=Math.round((ex?ans:S.i+(f?1:0))*100/n),
  mid=ex?`${IC.checkc}Đã trả lời: <b>${ans}/${n}</b>`:`${IC.checkc}Độ chính xác: <b>${ans?Math.round(cor*100/ans)+"%":"–"}</b>`;
 const fxn=f&&S.fx===S.i;if(fxn)S.fx=null;   // vòng sáng và chớp sáng chỉ chạy ở lần vẽ ngay sau khi chọn
 const ops=o.map((x,j)=>{const cls=f?(j==a?"ok"+(c!=a?" miss":""):j==c?"no":""):(ex&&j==c?"sel":""),mk=f?(j==a?IC.ck:j==c?IC.x:"ABCD"[j]):"ABCD"[j];
  return `<button class="op ${cls}" ${f?"disabled":""} onclick="pick(${j})"><i>${mk}</i><span>${x}</span></button>`}).join("");
 const ctl=ex?`<div class="acts qc-act"><button class="b ghost" onclick="prev()" ${S.i?"":"disabled"}>← Câu trước</button><button class="b ghost" onclick="next()" ${S.i<n-1?"":"disabled"}>Câu sau →</button><button class="b" onclick="submit()">Nộp bài</button></div>`:"";
 const hint=f?"":qHint(`<p>${rd?RD_TIP[Q[id][8].kind]||TIP[k]:TIP[k]}</p>${S.tr&&vi?`<p class="vi">${vi}</p>`:""}`,vi?`<button class="lk" onclick="S.tr=!S.tr;render()">${S.tr?"Ẩn nghĩa":"Xem nghĩa câu hỏi"}</button>`:"");
 const fb=f?`<div class="qfb ${c==a?"ok":"no"}"><span class="qfb-i">${c==a?IC.checkc:IC.xc}</span><div class="qfb-t"><b>${c==a?"Chính xác!":"Chưa đúng"}</b>${c==a?"":`<p>Đáp án đúng: <strong>${o[a]}</strong></p>`}</div><button id="nx" class="b" onclick="next()">${S.i+1<n?"Câu tiếp theo":"Xem kết quả"} →</button></div>${expl(id)}`:"";
 const nv=qNav(n,S.i,j=>{const x=S.a[j];return x==null?"":ex?"dn":x==Q[S.ids[j]][4]?"ok":"no"},ex?j=>`S.i=${j};S.tr=0;render()`:null);
 const rows=ex?[["checkc","Đã trả lời",ans,"ok"],["list","Chưa trả lời",n-ans,""],["flame","Chuỗi học",streak()+" ngày","hot"]]
  :[["checkc","Đúng",cor,"ok"],["xc","Sai",ans-cor,"no"],["flame","Chuỗi học",streak()+" ngày","hot"]];
 const lab=S.mode=="exam"?"Thoát bài thi":S.mode=="prac"?"Thoát luyện tập":"Thoát";
 return qHead(QICON[S.mode]||"target",S.info.t,S.info.s,pc)+qProg(`Câu ${S.i+1} / ${n}`,pc,mid)
 +`<div class="qx${rd?" rdx":""}">${rd?rdPanel(rd,{ev:f?[Q[id][8].ev]:[],words:!ex,say:1}):""}<div class="qmain"><article class="qc">
  <div class="qc-h"><span class="qc-i">${IC.chat}</span><span class="qc-ins">${INS[k]}</span>${spBtn(qSay(q))}</div>
  ${meta(u,k)}${rd?rdTag(id):""}
  <h2 class="qc-q">${q}</h2>
  <div class="ops${fxn?" fx":""}">${ops}</div>${ctl}
  <p class="qc-key">${IC.kb}${f?"Nhấn Enter để sang câu tiếp theo":ex?`Phím ${o.length==2?"A–B hoặc 1–2":"A–D hoặc 1–4"} để chọn, ← → để chuyển câu`:`Phím ${o.length==2?"A–B hoặc 1–2":"A–D hoặc 1–4"} để chọn đáp án`}</p>
 </article>${hint}${fb}</div>${qOver(rows,nv)}</div>`
 +qBot("nav(V)",lab,ex?"Đáp án được chấm khi bạn nộp bài":`${IC.checkc}Tự động lưu tiến độ`);
}
