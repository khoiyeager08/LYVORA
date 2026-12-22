// Thông báo phiên bản mới. Chỉ so version.json trên máy chủ với bản đang chạy rồi mời tải lại trang;
// không tự thay code và không đụng tới dữ liệu người dùng. Tắt khi mở bằng file://.
const Updater=(()=>{
 const parse=v=>{const m=/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/.exec(v);return m&&{n:[+m[1],+m[2],+m[3]],pre:m[4]?m[4].split("."):[]}};
 // Semantic Versioning: trả -1, 0, 1; null nếu chuỗi sai định dạng.
 function compare(a,b){
  const x=parse(a),y=parse(b);if(!x||!y)return null;
  for(let i=0;i<3;i++)if(x.n[i]!==y.n[i])return x.n[i]>y.n[i]?1:-1;
  if(!x.pre.length||!y.pre.length)return x.pre.length?-1:y.pre.length?1:0;
  for(let i=0;i<Math.max(x.pre.length,y.pre.length);i++){
   const p=x.pre[i],q=y.pre[i];if(p===q)continue;if(p===undefined)return-1;if(q===undefined)return 1;
   const pn=/^\d+$/.test(p),qn=/^\d+$/.test(q);
   if(pn&&qn){if(+p!==+q)return+p>+q?1:-1}else if(pn!==qn)return pn?-1:1;else return p>q?1:-1}
  return 0}
 const run=window.__APP_VERSION,LATER="lyvora_update_later",TRIED="lyvora_update_tried";
 const mem=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
 const studying=()=>!!((S&&S.i<S.ids.length)||(VS&&VS.i<VS.ids.length)||(FS&&FS.i<FS.q.length));
 let last=0,timer=0;
 const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 const close=()=>{const b=document.getElementById("upd");if(b)b.remove()};
 function show(info){
  clearTimeout(timer);
  if(studying()){close();timer=setTimeout(()=>show(info),5000);return}   // không chen ngang khi đang học
  close();
  const box=el("aside","","c upd"),stale=mem(TRIED)===info.version;box.id="upd";box.setAttribute("role","status");
  box.append(el("h3","Có phiên bản mới "+info.version),el("p",stale?"Đã tải lại nhưng máy chủ chưa phát đủ bản mới. Hãy thử lại sau.":"Bạn đang dùng bản "+run+". Tải lại trang để cập nhật.","mut"));
  const list=el("ul");
  (Array.isArray(info.changelog)?info.changelog:[]).filter(c=>c&&compare(c.version,run)===1).forEach(c=>(c.items||[]).forEach(t=>list.append(el("li",t))));
  if(list.children.length)box.append(list);
  if(Store.locked)box.append(el("p","Lưu ý: tiến độ lần học này không được lưu và sẽ mất khi tải lại.","mut"));
  const later=el("button","Để sau","b ghost"),go=el("button","Tải lại để cập nhật","b"),row=el("div","","upd-act");
  later.onclick=()=>{mem(LATER,info.version);close()};
  go.onclick=async()=>{
   if(studying())return show(info);
   if(!Store.locked){tmFlush();nFlush();if(!save()){box.append(el("p","Không lưu được tiến độ nên chưa tải lại. Hãy sao lưu tiến độ trước.","mut"));return}}
   go.disabled=true;mem(TRIED,info.version);
   await Promise.all([location.pathname,"js/app/boot.js"].map(u=>fetch(u,{cache:"reload"}).catch(()=>{})));
   location.reload()};
  row.append(later,go);box.append(row);document.body.append(box)}
 async function check(){
  if(!/^https?:$/.test(location.protocol)||!run)return;
  last=Date.now();
  try{
   const r=await fetch("version.json?t="+last,{cache:"no-store"});if(!r.ok)return;
   const info=await r.json();
   if(info&&compare(info.version,run)===1&&mem(LATER)!==info.version)show(info)
  }catch(e){}}   // mất mạng hoặc file lỗi: bỏ qua
 check();
 setInterval(check,30*60*1000);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-last>5*60*1000)check()});
 return Object.freeze({compare,check})})();
