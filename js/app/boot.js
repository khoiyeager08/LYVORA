// Bootstrap LYVORA: registry.json là nguồn duy nhất cho CSS, dữ liệu và thứ tự JavaScript.
(async()=>{
 const get=async(u,v)=>{const r=await fetch(u+(u.includes("?")?"&":"?")+"v="+encodeURIComponent(v),{cache:"no-cache"});if(!r.ok)throw new Error(u+" ("+r.status+")");return r};
 const loadCSS=(u,v)=>new Promise((ok,no)=>{const l=document.createElement("link");l.rel="stylesheet";l.href=u+"?v="+encodeURIComponent(v);l.onload=ok;l.onerror=()=>no(new Error("CSS: "+u));document.head.appendChild(l)});
 const loadJS=(u,v)=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=u+"?v="+encodeURIComponent(v);s.async=false;s.onload=ok;s.onerror=()=>no(new Error("JavaScript: "+u));document.body.appendChild(s)});
 try{
  const reg=await(await get("registry.json","registry")).json(),v=reg.version;
  if(!Array.isArray(reg.css)||!Array.isArray(reg.scripts)||!reg.levels)throw new Error("registry.json không đúng cấu trúc.");
  window.__APP_VERSION=v;window.__LI=reg.levelInfo||{};
  await Promise.all(reg.css.map(u=>loadCSS(u,v)));
  window.__LD={};
  await Promise.all(Object.entries(reg.levels).map(async([n,files])=>{
   const level={};
   await Promise.all(Object.entries(files).map(async([k,u])=>level[k]=await(await get(u,reg.dataVersion||v)).json()));
   window.__LD[n]=level;
  }));
  for(const file of reg.scripts)await loadJS(file,v);
 }catch(e){
  console.error(e);
  const m=document.getElementById("m");
  if(m)m.innerHTML='<div class="c"><h2>Không tải được trang</h2><p class="mut">Lyvora cần chạy qua một máy chủ web cục bộ (ví dụ serve.bat), hoặc mở bản <b>lyvora_single.html</b> để dùng trực tiếp. Xem README.md để biết cách chạy.</p><p class="mut">Chi tiết: '+String(e.message||e).replace(/[<>&]/g,"")+'</p></div>';
 }
})();
