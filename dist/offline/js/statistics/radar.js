// ===== Biểu đồ mạng nhện: mỗi đỉnh = một dạng bài, càng xa tâm càng vững =====
const fx1=x=>Math.round(x*10)/10;
let WKS=null,WKSEL=null;
function wkAgg(st){   // gộp mọi Unit lại theo từng dạng bài
 return Object.keys(K).map((k,ki)=>{let r=0,w=0;st.forEach(row=>{r+=row[ki].r;w+=row[ki].w});
  const n=r+w;return{k,r,w,n,ok:n>=WMIN,p:n?Math.round(r*100/n):null}})}
function wkMap(st){
 const cx=360,cy=320,R=210,ks=Object.keys(K),N=ks.length,ag=wkAgg(st);
 const pt=(i,r)=>{const a=(-90+360*i/N)*Math.PI/180;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]};
 const hex=p=>ks.map((_,i)=>pt(i,R*p/100).map(fx1).join(",")).join(" ");
 let g=`<polygon points="${hex(WLOW)}" style="fill:var(--no);fill-opacity:.07"/>`;   // vùng cần ôn
 [100].forEach(p=>g+=`<polygon class="rd-grid" points="${hex(p)}"/>`);
 ks.forEach((_,i)=>{const [x,y]=pt(i,R);g+=`<line class="rd-ax" x1="${cx}" y1="${cy}" x2="${fx1(x)}" y2="${fx1(y)}"/>`});
 g+=`<polygon class="rd-th" points="${hex(WLOW)}" style="stroke:var(--wm)"/><polygon class="rd-th" points="${hex(WHI)}" style="stroke:var(--ok)"/>`;
 const known=ag.filter(a=>a.ok).length;
 if(known){
  const pts=ag.map((a,i)=>pt(i,a.ok?R*a.p/100:0).map(fx1).join(",")).join(" ");
  g+=`<polygon class="rd-anim" points="${pts}" style="fill:url(#rdf);stroke:var(--pri);stroke-width:2.5;stroke-linejoin:round"/>`;
  const lo=ag.filter(a=>a.ok).sort((x,y)=>x.p-y.p)[0];
  ag.forEach((a,i)=>{if(!a.ok)return;const [x,y]=pt(i,R*a.p/100),d=(.55+i*.08).toFixed(2);
   if(a===lo&&a.p<WHI)g+=`<circle class="rd-pulse" cx="${fx1(x)}" cy="${fx1(y)}" r="8" style="fill:none;stroke:${wkCol(a.p)};stroke-width:2"/>`;
   g+=`<circle class="rd-pop" cx="${fx1(x)}" cy="${fx1(y)}" r="7" style="fill:${wkCol(a.p)};stroke:var(--bg);stroke-width:3;animation-delay:${d}s"/>`})}
 [[WLOW,"var(--wm)"],[WHI,"var(--ok)"],[100]].forEach(([p,c])=>{
  g+=`<text class="rd-tk" x="${cx+7}" y="${fx1(cy-R*p/100-3)}"${c?` style="fill:${c}"`:""}>${p}%</text>`});
 let v="";
 ag.forEach((a,i)=>{
  const ang=-90+360*i/N,co=Math.cos(ang*Math.PI/180),sn=Math.sin(ang*Math.PI/180),[lx,ly0]=pt(i,R+28);
  const y1=sn<-.9?ly0-26:sn>.9?ly0+16:sn<0?ly0-12:ly0+6,an=co>.3?"start":co<-.3?"end":"middle";
  const col=a.ok?wkCol(a.p):"var(--mut)",sid="K-"+a.k,[vx,vy]=pt(i,a.ok?R*a.p/100:R);
  const lab=`${K[a.k]}: `+(a.ok?`${a.p}% đúng, ${wkLv(a.p)}`:"chưa đủ dữ liệu");
  v+=`<g class="rd-v${sid==WKSEL?" sel":""}" data-id="${sid}" tabindex="0" role="button" aria-label="${lab}" onclick="wkPickK('${a.k}')" onmouseenter="wkPickK('${a.k}')" onfocus="wkPickK('${a.k}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();wkPickK('${a.k}')}">`
   +(a.ok?`<circle class="hit" cx="${fx1(vx)}" cy="${fx1(vy)}" r="17"/>`:"")
   +`<rect x="${fx1(an=="start"?lx-8:an=="end"?lx-168:lx-88)}" y="${fx1(y1-28)}" width="176" height="66" fill="transparent"/>`
   +`<text class="rd-lab" x="${fx1(lx)}" y="${fx1(y1)}" text-anchor="${an}">${K[a.k]}<tspan class="rd-pc" x="${fx1(lx)}" dy="1.2em" style="fill:${col}${a.ok?"":";font-size:.78em;font-weight:600"}">${a.ok?a.p+"%":"chưa đủ"}</tspan></text></g>`});
 return `<svg viewBox="0 0 720 640" role="group" aria-label="Biểu đồ mạng nhện độ chính xác theo ${N} dạng bài. Đỉnh càng xa tâm thì dạng bài đó càng vững. Số liệu chi tiết nằm ở bảng bên dưới."><defs>
 <linearGradient id="rdf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--pri)" stop-opacity=".34"/><stop offset="1" stop-color="var(--pri2)" stop-opacity=".14"/></linearGradient></defs>${g}${v}</svg>`}
function wkCount(){
 const e=$("wkt"),v=e&&e.dataset.v!==""?+e.dataset.v:null;
 if(v==null||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const t0=performance.now();
 (function f(t){const k=Math.min(1,(t-t0)/900);if(!e.isConnected)return;e.textContent=Math.round(v*(1-Math.pow(1-k,3)))+"%";if(k<1)requestAnimationFrame(f)})(t0)}
function wkMark(){document.querySelectorAll(".rd-v").forEach(g=>g.classList.toggle("sel",g.dataset.id==WKSEL))}
function wkInfoK(k){
 const ki=Object.keys(K).indexOf(k);let r=0,w=0,lo=null;
 WKS.forEach(row=>{const c=row[ki];r+=c.r;w+=c.w;if(c.ok&&(!lo||c.p<lo.p))lo=c});
 const n=r+w,ok=n>=WMIN,p=n?Math.round(r*100/n):0,col=ok?wkCol(p):"var(--mut)";
 return `<div class="mut" style="font-size:.85rem">Dạng bài · mọi Unit</div><h3>${K[k]}</h3>
 <div class="wk-big" style="color:${col}">${n?p+"%":"–"}</div>
 <p class="mut">${!n?"Chưa làm câu nào ở dạng này.":ok?`${r}/${n} lượt đúng · <b style="color:${col}">${wkLv(p)}</b>${lo&&lo.p<WHI?`<br>Unit yếu nhất: Unit ${lo.u} (${lo.p}%)`:""}`:`${n}/${WMIN} lượt · chưa đủ dữ liệu`}</p>
 <div class="rail"><i style="width:${p}%;background:${col}"></i></div>
 <button class="b" onclick="wkGoK('${k}')">${k=="p"?"Luyện 2 bài đọc yếu nhất":"Luyện 10 câu của dạng này"}</button>`}
function wkPickK(k){if(!WKS)return;WKSEL="K-"+k;wkMark();$("wkd").innerHTML=wkInfoK(k)}
