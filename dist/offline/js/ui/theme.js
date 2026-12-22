// ===== Giao diện sáng / tối =====
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t=="dark":matchMedia("(prefers-color-scheme:dark)").matches};
function themeBtn(){const b=$("th"),d=isDark();b.textContent=d?"☀️":"🌙";b.setAttribute("aria-label",d?"Chuyển sang giao diện sáng":"Chuyển sang giao diện tối");b.title=b.getAttribute("aria-label")}
function theme(){const n=isDark()?"light":"dark",el=document.documentElement,
 ap=()=>{el.dataset.theme=n;try{localStorage.setItem("lyvora_theme",n)}catch(e){}themeBtn()};
 sfx.tap();
 if(reduced()){ap();return}
 if(document.startViewTransition){document.startViewTransition(ap)}   // chuyển cảnh mờ dần cả trang
 else{el.classList.add("tt");ap();setTimeout(()=>el.classList.remove("tt"),900)}}
try{matchMedia("(prefers-color-scheme:dark)").addEventListener("change",themeBtn)}catch(e){}
