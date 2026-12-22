// ===== Từ điển tra nhanh: mở từ mọi nơi bằng nút "Tra từ nhanh" hoặc phím / hoặc Ctrl+K =====
// Tìm trong toàn bộ từ vựng của level (mọi Unit) và "Từ của tôi": Anh hoặc Việt, không cần gõ dấu, gõ sai nhẹ vẫn ra.
let DQ={q:"",sel:0,res:[],fuzzy:0};
const DQK="lyvora_dict_recent";
const dqRecent=()=>{try{return JSON.parse(localStorage.getItem(DQK)||"[]").filter(x=>typeof x=="string").slice(0,8)}catch(e){return[]}};
const dqRemember=t=>{try{localStorage.setItem(DQK,JSON.stringify([t,...dqRecent().filter(x=>x!=t)].slice(0,8)))}catch(e){}};
const dqNorm=s=>[...String(s).toLowerCase()].map(c=>(c.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")[0])||c).join("");   // giữ nguyên số ký tự để tô sáng đúng vị trí
function dqLev(a,b,max){   // khoảng cách chỉnh sửa, dừng sớm khi vượt max
 if(Math.abs(a.length-b.length)>max)return max+1;
 let p=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const c=[i];let m=c[0];
  for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));m=Math.min(m,c[j])}
  if(m>max)return max+1;p=c}
 return p[b.length]}
function dictFind(q){
 const toks=dqNorm(q).split(/[\s,.;:!?]+/).filter(Boolean);if(!toks.length)return{list:[],fuzzy:0};
 const pool=P.concat(cwPool()),qq=toks.join(" "),out=[];
 pool.forEach(p=>{
  const en=dqNorm(p[1]),vi=dqNorm(p[2]);
  if(!toks.every(t=>en.includes(t))&&!toks.every(t=>vi.includes(t)))return;   // mọi từ khóa phải nằm cùng một phía (Anh hoặc Việt)
  let s=30;
  if(en==qq)s=100;else if(vi==qq)s=95;else if(en.startsWith(qq))s=85;else if(vi.startsWith(qq))s=70;
  else if(toks.every(t=>(" "+en).includes(" "+t)))s=60;else if(toks.every(t=>(" "+vi).includes(" "+t)))s=50;else if(en.includes(qq))s=45;
  out.push({p,s:s-Math.min(en.length,40)/100})});
 let fuzzy=0;
 if(!out.length&&qq.length>=3){   // không có kết quả chính xác: thử tìm gần đúng theo từng từ tiếng Anh
  const seen=new Set(out.map(x=>x.p));
  pool.forEach(p=>{if(seen.has(p))return;
   const ws=dqNorm(p[1]).split(/[\s\/()-]+/).filter(Boolean);let best=9;
   toks.forEach(t=>{const mx=t.length>=7?2:t.length>=4?1:0;if(!mx)return;ws.forEach(w=>{const d=dqLev(t,w,mx);if(d<=mx&&d<best)best=d})});
   if(best<9)out.push({p,s:20-best,f:1})});
  fuzzy=out.some(x=>x.f)?1:0}
 out.sort((a,b)=>b.s-a.s);
 return{list:out.slice(0,40),fuzzy}}
function dqHl(text,q){   // tô sáng phần khớp, giữ nguyên chữ gốc
 const t=[...String(text)],n=[...dqNorm(text)],on=new Array(t.length).fill(0);
 dqNorm(q).split(/\s+/).filter(Boolean).forEach(k=>{const i=n.join("").indexOf(k);if(i>=0)for(let j=i;j<i+k.length&&j<on.length;j++)on[j]=1});
 let h="",open=0;t.forEach((c,i)=>{if(on[i]&&!open){h+="<mark>";open=1}if(!on[i]&&open){h+="</mark>";open=0}h+=esc(c)});
 return h+(open?"</mark>":"")}
function dqStatus(p){
 const c=p[0]?fcGet(p):(D.fc||{})[vKey(p)],tags=[];
 if(p[0]==0)tags.push(`<em class="dq-t0">Của tôi${p[4]?" · "+esc(p[4]):""}</em>`);else tags.push(`<em class="hc" style="--h:${UH[p[0]-1]}">Unit ${p[0]}${isE(p)?" · Mẫu câu":""}</em>`);
 tags.push(`<em class="dq-st ${c?c[0]>=5?"ok":"lr":""}">${c?c[0]>=5?"Đã thuộc":"Đang học":"Chưa học"}</em>`);
 if((D.vw||[]).includes(vKey(p)))tags.push(`<em class="dq-st no">Từng sai</em>`);
 return tags.join("")}
function dictList(){
 const q=DQ.q.trim(),box=$("dql");if(!box)return;
 if(!q){const r=dqRecent();
  box.innerHTML=r.length?`<p class="dq-h">Tra gần đây</p><div class="dq-rc">${r.map(x=>`<button class="dq-chip" data-q="${esc(x)}" onclick="dictSet(this.dataset.q)">${esc(x)}</button>`).join("")}</div>`:`<p class="dq-h">Gõ tiếng Anh hoặc tiếng Việt, không cần gõ dấu. Ví dụ: <b>badminton</b>, <b>bong ro</b>, <b>play bad</b>.</p>`;
  $("dqn").textContent="";return}
 DQ.sel=Math.min(DQ.sel,Math.max(DQ.res.length-1,0));
 box.innerHTML=DQ.res.length?`${DQ.fuzzy?`<p class="dq-h">Không có kết quả chính xác. Có phải bạn muốn tìm:</p>`:""}`+DQ.res.map((r,i)=>`<div id="dqr${i}" role="option" aria-selected="${i==DQ.sel}" class="dq-r ${i==DQ.sel?"on":""}" onclick="dictGo(${i})"><button class="sp hc" style="--h:${r.p[0]?UH[r.p[0]-1]:270}" aria-label="Phát âm ${esc(r.p[1])}" data-t="${esc(r.p[1])}" onclick="event.stopPropagation();say(this.dataset.t)">🔊</button><div class="dq-x"><b>${dqHl(r.p[1],q)}</b><span>${dqHl(r.p[2],q)}${r.p[3]?` <i class="fn">${esc(r.p[3])}</i>`:""}</span></div><div class="dq-c">${dqStatus(r.p)}</div></div>`).join("")
  :`<p class="dq-h">Không tìm thấy “${esc(q)}” trong bộ từ của bạn. Thử gõ ít chữ hơn hoặc kiểm tra chính tả. Bạn cũng có thể thêm từ này vào “Từ của tôi” ở tab Từ vựng.</p>`;
 $("dqn").textContent=DQ.res.length?DQ.res.length+" kết quả":"Không có kết quả";
 const a=$("dqr"+DQ.sel);if(a)a.scrollIntoView({block:"nearest"})}
function dictSet(t){const i=$("dqi");i.value=t;DQ.q=t;dictRun();i.focus()}
function dictRun(){const r=dictFind(DQ.q);DQ.res=r.list;DQ.fuzzy=r.fuzzy;DQ.sel=0;dictList()}
function dictOpen(){
 if((S&&S.mode=="exam"&&S.i<S.ids.length)||(V=="voc"&&VS&&VS.i<VS.ids.length&&!VS.fb))return;   // không tra từ khi đang thi hoặc đang gõ từ
 if(V=="hub")enter(D.last&&LV[D.last]&&LV[D.last].ok?D.last:DEF_LV);
 if(!LV[CUR]||!LV[CUR].ok)return;
 DQ={q:"",sel:0,res:[],fuzzy:0};
 const m=$("md");m.hidden=false;
 m.innerHTML=`<div class="mc wide dict" role="search"><div class="dq-top"><input id="dqi" type="search" autocomplete="off" spellcheck="false" placeholder="Tra từ Anh hoặc Việt trong mọi Unit…" aria-label="Tra từ" role="combobox" aria-expanded="true" aria-controls="dql" aria-autocomplete="list"><button class="dq-x0" aria-label="Đóng" onclick="$('md').hidden=true">✕</button></div>
 <div id="dql" class="dq-l" role="listbox" aria-label="Kết quả tra từ"></div>
 <div class="dq-f"><span id="dqn" aria-live="polite"></span><span class="dq-k">↑ ↓ chọn · Enter xem trong ${"Tra cứu"} · Esc đóng</span></div></div>`;
 const i=$("dqi");
 i.oninput=()=>{DQ.q=i.value;dictRun()};
 i.onkeydown=e=>{
  if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();if(DQ.res.length){DQ.sel=(DQ.sel+(e.key=="ArrowDown"?1:-1)+DQ.res.length)%DQ.res.length;dictList();i.setAttribute("aria-activedescendant","dqr"+DQ.sel)}}
  else if(e.key=="Enter"){e.preventDefault();dictGo(DQ.sel)}};
 dictList();i.focus()}
function dictGo(k){
 const r=DQ.res[k];if(!r)return;const p=r.p;dqRemember(p[1]);$("md").hidden=true;
 if(p[0]){nav("ref");if(V=="ref"){R=p[0];RS=p[1];RK="";render()}}
 else{nav("voc");if(V=="voc"){VM=1;VT=p[4]?ctFind(p[4]):"";VU=[];cwNote="";render()}}}
addEventListener("keydown",e=>{
 const t=e.target,typing=t&&(t.tagName=="INPUT"||t.tagName=="TEXTAREA"||t.tagName=="SELECT"||t.isContentEditable);
 const open=(e.key=="/"&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=="k");
 if(open&&$("md").hidden){e.preventDefault();dictOpen()}});
