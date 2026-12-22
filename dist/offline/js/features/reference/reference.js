// Tab Tra cứu: ngữ pháp và danh sách từ vựng
const gb=b=>`<section class="c gb"><h3>${b.h}</h3>${b.r.map(([t,f,e,v])=>`<div class="gr hc" style="--h:${T[t][1]}"><span class="tag">${T[t][0]}</span><div class="gf">${fx(f)}</div>${e?`<div class="ge">${fx(e)}${v?` <span class="gv">— ${v}</span>`:""}</div>`:""}</div>`).join("")}</section>`;
const nd=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");   // bỏ dấu để tìm tiếng Việt không cần gõ dấu
const vocab=()=>{const q=nd(RS.trim());
 let L=q?P.filter(p=>nd(p[1]+" "+p[2]).includes(q)):P.filter(p=>p[0]==R);
 if(RK)L=L.filter(p=>(RK=="e")==isE(p));
 const it=p=>`<div class="vw hc" style="--h:${UH[p[0]-1]}"><button class="sp" aria-label="Phát âm ${esc(p[1])}" data-t="${esc(p[1])}" onclick="say(this.dataset.t)">🔊</button><div><b>${esc(p[1])}</b><span>${esc(p[2])}</span>${p[3]?`<i class="fn">${esc(p[3])}</i>`:""}</div>${q?`<em>Unit ${p[0]}</em>`:""}</div>`;
 if(!L.length)return `<p class="mut">Không tìm thấy mục nào phù hợp.</p>`;
 if(q)return `<div class="vg">${L.map(it).join("")}</div>`;
 return SC[R-1].map((t,i)=>{const l=L.filter(p=>p[4]==i);return l.length?`<h4 class="sh hc" style="--h:${UH[R-1]}">${t} <small>${l.length}</small></h4><div class="vg">${l.map(it).join("")}</div>`:""}).join("")};
function ref(){
 return `<div class="pills">${UN.map((x,i)=>`<button class="hc ${R==i+1?"on":""}" style="--h:${UH[i]}" onclick="R=${i+1};render()">Unit ${i+1}</button>`).join("")}</div>
 <div class="ub hc" style="--h:${UH[R-1]}"><span class="bn">${R}</span><div><div class="us">Unit ${R}</div><h2>${UN[R-1]}</h2></div></div>
 <div class="g2 ref"><div><h3 class="sec">Ngữ pháp</h3>
 <div class="legend"><b class="t-s">Chủ ngữ</b><b class="t-a">be / trợ động từ / can</b><b class="t-v">Động từ chính</b><b class="t-n">Not</b><b class="t-x">Từ khóa khác</b></div>
 ${G[R-1].map(gb).join("")}</div>
 <div class="vcol"><div class="vhd"><h3 class="sec">Từ vựng và mẫu câu <small>${P.filter(p=>p[0]==R).length} mục</small></h3>
 <input class="si" type="search" placeholder="Tìm từ (Anh hoặc Việt, có thể gõ không dấu) trong mọi Unit…" aria-label="Tìm từ vựng" value="${esc(RS)}" oninput="RS=this.value;const v=$('vl');v.innerHTML=vocab();v.scrollTop=0">
 <div class="pills hc" style="--h:${UH[R-1]}">${[["","Tất cả"],["w","Từ vựng"],["e","Mẫu câu"]].map(([k,l])=>`<button class="${RK==k?"on":""}" onclick="RK='${k}';render()">${l}</button>`).join("")}</div></div>
 <div id="vl" class="vscroll" tabindex="0" role="region" aria-label="Danh sách từ vựng, cuộn để xem tiếp">${vocab()}</div></div></div>`;
}
