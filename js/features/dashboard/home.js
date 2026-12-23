// Tab Luyện tập
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
const fx=s=>s.replace(/\{(\w)\|([^}]+)\}/g,'<b class="t-$1">$2</b>');
function chips(){
 let r=0,w=0,n=0;Object.entries(D.r).forEach(([k,x])=>{if(k in IX){n++;r+=x[0];w+=x[1]}});const t=r+w;
 const pc=t?Math.round(r*100/t):0,dn=Q.length?Math.round(n*100/Q.length):0;
 return stat("done","Đã làm",n,"/"+Q.length,226,sbar(dn))+stat("checkc","Đúng",r,"câu",150)+stat("target","Tỷ lệ đúng",pc,"%",270,sbar(pc))+stat("flame","Chuỗi",streak(),"ngày",22,"","hot");
}
const expl=id=>{const [u,k,q,o,a,e,vi,x]=Q[id];
 return `<div class="ex">${vi?`<div class="exb hc" style="--h:226"><h4>Nghĩa tiếng Việt của câu hỏi</h4><p>${vi}</p></div>`:""}<div class="exb hc" style="--h:150"><h4>Giải thích</h4><p>${e}</p></div>${x?`<div class="exb hc" style="--h:285"><h4>Ví dụ dễ hiểu</h4><p class="eg">${x}</p></div>`:""}</div>`};
const meta=(u,k)=>`<div class="meta"><span class="ut hc" style="--h:${UH[u-1]}">Unit ${u}: ${UN[u-1]}</span><span class="kt hc" style="--h:${KH[k]}">${K[k]}</span></div>`;
const card=(id,c,blank)=>{const [u,k,q,o,a]=Q[id];
 return `<div class="c hc" style="--h:${KH[k]}">${meta(u,k)}${isR(id)?rdDetails(id):""}<h3 style="margin-top:10px">${q}</h3>${c==null&&blank?`<p class="not">Bạn bỏ trống câu này</p>`:c!=null&&c!=a?`<p class="not">Bạn chọn: ${o[c]}</p>`:""}<p class="okt">Đáp án đúng: ${o[a]}</p>${expl(id)}</div>`};
const prog=()=>UN.map((n,k)=>{let a=0,b=0;pool(k+1).forEach(i=>{const x=D.r[KEY[i]];if(x){a+=x[0];b+=x[1]}});const p=a+b?Math.round(a*100/(a+b)):0;
 return `<div class="pu hc" style="--h:${UH[k]}"><div class="u"><span><b class="un">${k+1}</b>${n}</span><span>${a+b?p+"%":"–"}</span></div><div class="rail"><i style="width:${p}%"></i></div></div>`}).join("");
function home(){
 const n=pool(F.u,F.k).length,uu=[[0,"Tất cả",226],...UN.map((x,i)=>[i+1,"Unit "+(i+1),UH[i]])],kk=[["","Tất cả dạng",226],...Object.entries(K).map(([k,l])=>[k,l,KH[k]])];
 return fcBanner()+wkStrip()+`<div class="g2"><div><h2>Chọn phạm vi luyện tập</h2>
 <div class="pills">${uu.map(([v,l,h])=>`<button class="hc ${F.u==v?"on":""}" style="--h:${h}" onclick="F.u=${v};render()">${l}</button>`).join("")}</div>
 <h3 class="sub">Dạng bài</h3>
 <div class="pills">${kk.map(([k,l,h])=>`<button class="hc ${F.k==k?"on":""}" style="--h:${h}" onclick="F.k='${k}';render()">${l}</button>`).join("")}</div>
 <p class="mut" style="margin-top:18px">${F.u?"Unit "+F.u+": "+UN[F.u-1]:"Toàn bộ "+UN.length+" Unit"}, <b>${n}</b> câu${F.k=="p"?" trong "+rdAll(F.u).length+" bài đọc":""}. Phím A–D hoặc 1–4 để chọn, Enter để sang câu tiếp.</p>
 ${F.k=="p"?`<button class="b ghost" ${n?"":"disabled"} onclick="start(pool(F.u,'p'),'prac')">Làm liền tất cả ${rdAll(F.u).length} bài</button>`:`<button class="b" ${n?"":"disabled"} onclick="start(pool(F.u,F.k),'prac')">Bắt đầu luyện tập</button>`}</div>
 ${F.k=="p"?`<div><h2>Chọn bài đọc</h2>${rdList(F.u)}</div>`:`<div><h2>Tiến độ theo Unit</h2>${prog()}</div>`}</div>`;
}
