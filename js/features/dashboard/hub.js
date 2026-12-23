// Trang chủ chọn level
function enter(n){if(!LV[n].ok&&false)return;if(V=="game")Games.onNav("home");setLevel(n);D.last=n;save();F={u:0,k:""};R=1;RS="";RK="";VU=[];VM=0;VT="";PV=0;PD="";PM=null;NE="";NT=0;NQ="";NG="";cwNote="";VS=null;FS=null;FU=[];FM=FW=0;FT="";V="home";S=null;render();scrollTo(0,0)}
const st=n=>{const L=LV[n];if(!L.ok)return{t:0,d:0,r:0,w:0,p:0,m:0};const d=(D.L[n]||{r:{}}).r,X=L.k[1];let r=0,w=0,c=0;
 Object.entries(d).forEach(([k,x])=>{if(k in X){c++;r+=x[0];w+=x[1]}});
 return{t:L.Q.length,d:c,r,w,p:r+w?Math.round(r*100/(r+w)):0,m:L.Q.length?Math.round(c*100/L.Q.length):0}};
// ===== Dashboard trang chủ: chỉ ĐỌC dữ liệu từ D.L, không đổi level đang mở =====
const side=v=>!CUR?jump(v):nav(v);   // thanh bên: ở trang chủ thì vào level gần nhất rồi mở tab
function jump(v,u){const n=hubLv();enter(n);F.u=u||0;V=v;render();scrollTo(0,0)}   // vào level gần nhất rồi mở thẳng tab
const hubLv=()=>LV[D.last]&&LV[D.last].ok?D.last:DEF_LV;
function hubUnits(n){const L=LV[n],r=(D.L[n]||{r:{}}).r,KY=L.k[0];
 return L.UN.map((name,j)=>{let t=0,c=0;L.Q.forEach((q,i)=>{if(q[0]==j+1){t++;if(r[KY[i]])c++}});return{u:j+1,name,h:L.UH[j],t,c,m:t?Math.round(c*100/t):0}})}
function hubKinds(n){const L=LV[n],r=(D.L[n]||{r:{}}).r,KY=L.k[0],a={};
 Object.keys(K).forEach(k=>a[k]={k,r:0,w:0});
 L.Q.forEach((q,i)=>{const x=r[KY[i]];if(x&&a[q[1]]){a[q[1]].r+=x[0];a[q[1]].w+=x[1]}});
 return Object.values(a).map(o=>{const t=o.r+o.w;return{...o,n:t,ok:t>=WMIN,p:t?Math.round(o.r*100/t):0}})}
function hubRadar(ag){const cx=170,cy=138,R=88,N=ag.length,pt=(i,r)=>{const a=(-90+360*i/N)*Math.PI/180;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]},f=a=>a.map(fx1).join(",");
 let g=[.5,1].map(s=>`<polygon points="${ag.map((_,i)=>f(pt(i,R*s))).join(" ")}" fill="none" stroke="var(--line)"/>`).join("");
 g+=ag.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${fx1(pt(i,R)[0])}" y2="${fx1(pt(i,R)[1])}" stroke="var(--line)"/>`).join("");
 if(ag.some(a=>a.ok))g+=`<polygon points="${ag.map((a,i)=>f(pt(i,a.ok?R*a.p/100:0))).join(" ")}" fill="var(--pri)" fill-opacity=".16" stroke="var(--pri)" stroke-width="2.5" stroke-linejoin="round"/>`;
 g+=ag.map((a,i)=>{const th=(-90+360*i/N)*Math.PI/180,[x,y]=pt(i,a.ok?a.p/100*R:0),[lx,ly]=pt(i,R+22),c=Math.cos(th),sn=Math.sin(th),
   y1=a.ok?(sn<-.9?ly-14:sn>.9?ly+4:sn<0?ly-6:ly+2):ly+4;   // có % thì nhãn cao 2 dòng nên dịch lên một chút
  return(a.ok?`<circle cx="${fx1(x)}" cy="${fx1(y)}" r="4.5" fill="${wkCol(a.p)}" stroke="var(--hcd)" stroke-width="2"/>`:"")+`<text x="${fx1(lx)}" y="${fx1(y1)}" text-anchor="${c>.3?"start":c<-.3?"end":"middle"}" font-size="11.5" fill="var(--mut)">${K[a.k]}${a.ok?`<tspan x="${fx1(lx)}" dy="1.25em" font-size="12.5" font-weight="700" fill="var(--ink)">${a.p}%</tspan>`:""}</text>`}).join("");
 return`<svg viewBox="0 0 340 280" role="img" aria-label="Độ chính xác theo ${N} dạng bài: ${ag.map(a=>K[a.k]+" "+(a.ok?a.p+"%":"chưa đủ dữ liệu")).join(", ")}">${g}</svg>`}
function hubView(){
 let r=0,w=0;Object.keys(LV).forEach(n=>{const s=st(n);r+=s.r;w+=s.w});
 const nm=D.name?esc(D.name):"bạn",ln=hubLv(),h=new Date().getHours(),gr=h<11?"Chào buổi sáng":h<14?"Chào buổi trưa":h<18?"Chào buổi chiều":"Chào buổi tối",
  L=LV[ln],un=hubUnits(ln),ag=hubKinds(ln),wrong=((D.L[ln]||{}).w||[]).length;
 return `<div class="d-top"><div><h1>${gr}, ${nm}</h1><p class="mut">Chọn một level để bắt đầu, hoặc học tiếp từ chỗ bạn đang dừng.</p></div>
 </div>
 ${wkCard(ln)}
 <div class="sxs">${(()=>{const pc=r+w?Math.round(r*100/(r+w)):0;return stat("flame","Chuỗi ngày học",streak(),"ngày",22,frozen()?`<small class="sx-n">❄️ Học hôm nay để giữ chuỗi</small>`:streak()?"":`<small class="sx-n">Làm 1 câu để bắt đầu</small>`,"xl hot")+stat("done","Đã trả lời",D.n,"câu",226,"","xl")+stat("checkc","Câu đúng",r,"câu",150,"","xl")+stat("target","Tỷ lệ đúng",pc,"%",270,sbar(pc),"xl")})()}</div>
 <section class="d-card"><h2 class="d-h">Chọn level</h2><div class="lvs">${Object.keys(LV).map(n=>{const L=LV[n],s=st(n),cur=L.ok&&+n==ln;
  return `<button class="lc hc ${L.ok?"":"soon"} ${cur?"cur":""}" style="--h:${L.h};--m:${s.m}" onclick="enter(${n})"><div class="lt"><div class="ring"><span>${n}</span></div><div><h3>Level ${n}</h3><p>${L.ok?L.name+", "+L.sub:"Sắp ra mắt"}</p></div></div>
  <div class="rail"><i style="width:${s.m}%"></i></div><div class="lf"><span>${L.ok?s.d+"/"+s.t+" câu đã làm":"Chưa có nội dung"}</span><span>${L.ok?(s.r+s.w?s.p+"% đúng":"Chưa bắt đầu"):"–"}</span></div>${cur?`<span class="go">${s.d?"Tiếp tục học":"Bắt đầu học"}</span>`:""}</button>`}).join("")}</div></section>
 <div class="d-cols"><section class="d-card"><h2 class="d-h">Các Unit · Level ${ln}</h2><div class="ulist">${un.map(x=>`<button class="uu hc" style="--h:${x.h}" onclick="jump('home',${x.u})"><b class="n">${x.u}</b><span class="un2"><span>${x.name}</span><span class="rail"><i style="width:${x.m}%"></i></span></span><em>${x.c}/${x.t}</em></button>`).join("")}</div></section>
 <div class="d-side"><section class="d-card"><h2 class="d-h">Độ vững theo dạng bài<button class="lk" onclick="jump('weak')">Xem chi tiết</button></h2>${hubRadar(ag)}${ag.some(a=>a.ok)?"":`<p class="mut d-note">Làm ít nhất ${WMIN} câu mỗi dạng để thấy biểu đồ.</p>`}</section></div></div>
 ${planHubCard()}`}
const empty=()=>`<div class="c"><h2>Level ${CUR} đang chờ nội dung</h2><p class="mut">Mục này đã sẵn sàng nhưng chưa có câu hỏi, ngữ pháp hay từ vựng. Khi nội dung được thêm vào, Luyện tập, Tra cứu, Thi thử và Sổ tay sẽ hoạt động riêng cho level này.</p><button class="b" onclick="nav('hub')">Về trang chủ</button></div>`;
const lvbar=()=>{const L=LV[CUR];return `<div class="lvh"><div class="lvh-id"><span class="lvh-n">${CUR}</span><div><div class="lvh-e">LEVEL ${CUR}</div><h2>${L.ok?L.name+", "+L.sub:"Chưa có nội dung"}</h2></div></div>${L.ok?`<div class="lvh-s">${chips()}</div>`:""}</div>`};
