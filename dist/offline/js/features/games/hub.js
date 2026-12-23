// ===== Game Hub: danh sách, trang chi tiết, khu vực chơi. Mọi thứ vẽ từ games/games.json, không viết riêng cho game nào =====
// Thêm game: đặt thư mục vào games/<slug>/, thêm một mục vào games/games.json, chuẩn bị ảnh. Xem games/README.md.
const GS={available:["Chơi được",150],beta:["Thử nghiệm",38],"coming-soon":["Sắp ra mắt",226],maintenance:["Đang bảo trì",18],sealed:["Phong ấn",200]};
const Games=(()=>{
 let list=window.__GAMES||null,err="",slug="",timer=0,opened=0;
 const LEAVE="Thoát trận đang chơi? XP và vàng đã kiếm được vẫn lưu, nhưng trận này không tính sao và điểm cao.";
 const get=s=>(list||[]).find(g=>g.slug===s||(g.aliases||[]).includes(s));
 const can=g=>(g.status=="available"||g.status=="beta")&&(g.gamePath||g.html);
 async function load(){
  err="";
  try{const r=await fetch("games/games.json?v="+encodeURIComponent(window.__APP_VERSION||""),{cache:"no-cache"});if(!r.ok)throw Error(r.status);
   const o=await r.json();if(!Array.isArray(o.games))throw Error("games.json");
   list=o.games.filter(g=>g&&/^[a-z0-9-]+$/.test(g.slug||"")&&g.name)}
  catch(e){err="Không tải được danh sách game. Kiểm tra mạng rồi thử lại.";console.error(e)}
  if(V=="game")render()}

 // ----- định tuyến bằng #game, #game/<slug>, #game/<slug>/play để tải lại trang và nút Back hoạt động -----
 const hash=(s,play)=>"#game"+(s?"/"+s+(play?"/play":""):"");
 const put=h=>{try{if(location.hash!=h)history.pushState(null,"",h||location.pathname+location.search)}catch(e){}};
 function route(){
  if(opened&&!/\/play$/.test(location.hash)&&busyNow()&&!confirm(LEAVE)){history.pushState(null,"",hash(slug,1));return}   // bấm Back giữa trận
  const m=/^#game(?:\/([a-z0-9-]+)(\/play)?)?$/.exec(location.hash);
  if(!m){if(opened)close();if(V=="game"){slug="";nav("hub")}return}
  if(!m[2]&&opened)close();
  if(V!="game"){nav("game",1);if(V!="game")return put("")}   // người dùng chọn ở lại bài đang làm
  slug=m[1]||"";render();
  if(m[2]&&!opened)play(slug,1)}
 addEventListener("popstate",route);
 function go(s){slug=s||"";put(hash(slug));render();scrollTo(0,0)}

 // ----- giao diện -----
 const badge=g=>{const[t,h]=GS[g.status]||GS["coming-soon"];return `<span class="gm-st hc" style="--h:${h}">${t}</span>`};
 const cats=g=>(g.category||[]).map(c=>`<span>${esc(c)}</span>`).join("");
 const pic=(src,alt,c)=>src?`<img class="${c||""}" src="${esc(src)}" alt="${esc(alt)}" onerror="this.outerHTML='<span class=&quot;gm-no&quot;>Không tải được ảnh</span>'">`:`<span class="gm-no">${esc(alt)}</span>`;
 const lv=g=>(g.live||g.liveHtml)?` data-live="${g.slug}"`:"";
 const card=g=>g.status=="sealed"?sealed(g):`<article class="gm-c"${lv(g)}><button class="gm-p" onclick="Games.go('${g.slug}')" aria-label="Xem chi tiết ${esc(g.name)}">${pic(g.thumbnail||g.cover,"Ảnh bìa "+g.name)}</button>
  <div class="gm-b"><div class="gm-h"><h2 data-crk>${esc(g.name)}</h2>${badge(g)}</div><p data-crk>${esc(g.description||"")}</p><div class="gm-k" data-crk>${cats(g)}</div>
  <div class="acts">${can(g)?`<button class="b" onclick="Games.play('${g.slug}')">Chơi ngay</button>`:""}<button class="b ghost" onclick="Games.go('${g.slug}')">Xem chi tiết</button></div></div></article>`;
 // Game bị phong ấn: tên và mô tả là ký tự vẽ riêng, không dịch được; hai nút bị xích, bấm chỉ làm xích rung
 const sealed=g=>`<article class="gm-c gm-x"${lv(g)} aria-label="Game bị phong ấn, chưa có thông tin"><div class="gm-p" onclick="GameLive.jolt(this)">${pic(g.thumbnail||g.cover,"Xích chằng kín một hầm tối")}</div>
  <div class="gm-b"><div class="gm-h"><h2 aria-hidden="true">${GameLive.glyphs(g.slug,[6])}</h2>${badge(g)}</div><p aria-hidden="true">${GameLive.glyphs(g.slug+"d",[5,3,7,4,6,2,5,8,3])}</p><div class="gm-k" aria-hidden="true"><span>${GameLive.glyphs(g.slug+"k",[6])}</span><span>${GameLive.glyphs(g.slug+"l",[4])}</span></div>
  <div class="acts"><button class="b" aria-disabled="true" onclick="GameLive.jolt(this)">Chơi ngay</button><button class="b ghost" aria-disabled="true" onclick="GameLive.jolt(this)">Xem chi tiết</button></div></div></article>`;
 const detail=g=>`<button class="qb-x" onclick="Games.go('')">${IC.back}Game Hub</button>
  <section class="gm-d"${lv(g)} data-hero><div class="gm-cv">${pic(g.cover||g.thumbnail,"Ảnh bìa "+g.name)}</div>
  <div class="gm-i"><div class="gm-h"><h1>${esc(g.name)}</h1>${badge(g)}</div>${g.tagline?`<p class="gm-tl">${esc(g.tagline)}</p>`:""}
  <div class="acts">${can(g)?`<button class="b gm-go" onclick="Games.play('${g.slug}')">Chơi ngay</button>`:`<button class="b" disabled>${(GS[g.status]||GS["coming-soon"])[0]}</button>`}</div></div></section>
  <div class="gm-g"><div>${(g.about||[g.description||""]).map(t=>`<p>${esc(t)}</p>`).join("")}
  ${(g.features||[]).length?`<h2 class="gm-s">Trong game có gì</h2><ul class="gm-f">${g.features.map(t=>`<li>${IC.ck}<span>${esc(t)}</span></li>`).join("")}</ul>`:""}</div>
  <dl class="gm-m"><div><dt>Thể loại</dt><dd>${esc((g.category||[]).join(" / "))}</dd></div><div><dt>Phiên bản</dt><dd>${esc(g.version||"–")}</dd></div><div><dt>Trạng thái</dt><dd>${(GS[g.status]||GS["coming-soon"])[0]}</dd></div>${g.releaseDate?`<div><dt>Phát hành</dt><dd>${fmtD(g.releaseDate)}</dd></div>`:""}${g.controls?`<div><dt>Cách chơi</dt><dd>${esc(g.controls)}</dd></div>`:""}</dl></div>
  ${(g.screenshots||[]).length?`<h2 class="gm-s">Ảnh trong game</h2><div class="gm-sh">${g.screenshots.map(s=>`<figure>${pic(s.src,s.alt||"")}<figcaption>${esc(s.alt||"")}</figcaption></figure>`).join("")}</div>`:""}
  ${(g.saveKeys||[]).length?`<h2 class="gm-s">Dữ liệu chơi</h2><p class="mut">Tiến độ game lưu trên máy này, tách riêng với tiến độ học. Hãy tải file sao lưu trước khi đổi máy, đổi trình duyệt hoặc chuyển sang ứng dụng Windows.</p>
  <div class="acts" style="margin-top:8px"><button class="b ghost" onclick="Games.backup('${g.slug}')">Tải file sao lưu</button><button class="b ghost" onclick="$('gmi').click()">Khôi phục từ file</button><input type="file" id="gmi" accept=".json,application/json" hidden onchange="Games.restore('${g.slug}',this.files[0]);this.value=''"></div>`:""}`;
 function view(){
  if(!list){if(!err)setTimeout(()=>list||load(),0);return `<div class="c"><h2>Game Hub</h2><p class="mut">${err||"Đang tải danh sách game…"}</p>${err?`<button class="b" onclick="Games.load()">Thử lại</button>`:""}</div>`}
  if(slug){const g=get(slug);if(g&&g.status!="sealed")return detail(g);return `<div class="c"><h2>Không tìm thấy game này</h2><p class="mut">Game có thể đã đổi tên hoặc chưa được thêm vào danh sách.</p><button class="b" onclick="Games.go('')">Về Game Hub</button></div>`}
  return `<div class="d-top"><div><h1>Game Hub</h1><p class="mut">Nghỉ giải lao mà vẫn nhớ từ. Tên và kho từ vựng dùng chung với phần học.</p></div></div>
  ${list.length?`<div class="gm-l${list.length<4?" one":""}">${list.map(card).join("")}</div>`:`<div class="c"><p class="mut" style="margin:0">Chưa có game nào.</p></div>`}`}

 // ----- khu vực chơi: lớp phủ nằm ngoài #m để render() của web không nạp lại game -----
 const isOpen=()=>!!opened;
 const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
 function play(s,fromUrl){
  const g=get(s);
  if(!g){if(!list){load().then(()=>get(s)&&play(s,fromUrl))}return}
  if(!can(g)||opened)return;
  if(V!="game"){nav("game");if(V!="game")return}
  try{speechSynthesis.cancel()}catch(e){}
  slug=s;opened=1;if(!fromUrl){put(hash(s));put(hash(s,1))}
  const el=document.createElement("div");el.id="gp";el.className="gp";el.setAttribute("role","dialog");el.setAttribute("aria-label","Đang chơi "+g.name);
  el.innerHTML=`<div class="gp-h"><button onclick="Games.quit()" aria-label="Quay lại Game Hub">${IC.back}<span>Game Hub</span></button><b>${esc(g.name)}</b><button onclick="Games.reload()" aria-label="Tải lại game" title="Tải lại game">${sv('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>')}</button><button id="gpf" onclick="Games.fullscreen()" aria-label="Toàn màn hình" title="Toàn màn hình">${sv('<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>')}<span>Toàn màn hình</span></button></div><div class="gp-f" id="gpb"></div>`;
  document.body.append(el);document.documentElement.classList.add("gp-on");render();boot(g)}
 async function boot(g){
  const b=$("gpb");if(!b)return;clearTimeout(timer);
  b.innerHTML=`<div class="gp-l" id="gpl"><div class="gp-bg" style="background-image:url('${g.thumbnail||g.cover||""}')"></div><div class="gp-sp"></div><p>Đang tải ${esc(g.name)}…</p></div>`;
  const f=document.createElement("iframe");f.title=g.name;f.allow="fullscreen; autoplay; gamepad";f.allowFullscreen=true;f.id="gpi";
  const mine=()=>$("gpi")===f;
  timer=setTimeout(()=>mine()&&$("gpl")&&fail(g,"Game tải quá lâu. Mạng có thể đang chậm."),45000);
  if(g.html)f.srcdoc=g.html;   // bản Single HTML và ứng dụng Windows: game nhúng sẵn trong file
  else{
   const u=g.gamePath+(g.gamePath.includes("?")?"&":"?")+"v="+encodeURIComponent(g.version||"");
   try{const r=await fetch(u,{cache:"no-cache"});if(!r.ok)throw Error("HTTP "+r.status)}
   catch(e){console.error(e);if(opened&&$("gpl"))fail(g,"Không tải được file game ("+(e.message||"lỗi mạng")+").");return}
   if(!opened||!$("gpl"))return;   // người dùng đã thoát trong lúc chờ
   f.src=u}
  f.onload=()=>{if(mine()&&!g.handshake)onReady()};
  b.append(f)}
 function onReady(){clearTimeout(timer);const l=$("gpl"),f=$("gpi");if(l)l.remove();if(f)f.focus()}
 function fail(g,msg){clearTimeout(timer);const b=$("gpb");if(b)b.innerHTML=`<div class="gp-l"><p><b>${esc(g.name)} chưa chạy được</b><br>${esc(msg)}</p><div class="acts"><button class="b" onclick="Games.reload()">Thử lại</button><button class="b ghost" onclick="Games.quit()">Về Game Hub</button></div></div>`}
 const busyNow=()=>{try{const w=$("gpi").contentWindow;return !!(w.GAME_BUSY&&w.GAME_BUSY())}catch(e){return false}};
 function reload(){if(busyNow()&&!confirm("Tải lại game? Trận đang chơi sẽ dừng lại."))return;const g=get(slug);if(g)boot(g)}
 function close(){   // gỡ iframe là game dừng hẳn, kể cả âm thanh
  clearTimeout(timer);try{const w=$("gpi").contentWindow;if(w.GAME_SAVE)w.GAME_SAVE()}catch(e){}
  opened=0;if(full())(document.exitFullscreen||document.webkitExitFullscreen).call(document);
  const e=$("gp");if(e)e.remove();document.documentElement.classList.remove("gp-on")}
 function quit(){
  if(!opened)return;
  if(busyNow()&&!confirm(LEAVE))return;
  close();put(hash(slug));render()}
 function fullscreen(){
  const e=$("gp");if(!e)return;
  if(full()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  const rq=e.requestFullscreen||e.webkitRequestFullscreen,alt=()=>e.classList.toggle("solo");   // iPhone không có toàn màn hình: ẩn thanh trên thay thế
  if(!rq)return alt();
  const p=rq.call(e);if(p&&p.catch)p.catch(alt);
  if($("gpi"))$("gpi").focus()}
 document.addEventListener("fullscreenchange",()=>{const b=$("gpf");if(!b)return;const on=!!full();b.lastElementChild.textContent=on?"Thu nhỏ":"Toàn màn hình";b.setAttribute("aria-label",on?"Thoát toàn màn hình":"Toàn màn hình");if($("gpi"))$("gpi").focus()});
 addEventListener("beforeunload",e=>{if(opened&&busyNow()){e.preventDefault();e.returnValue=""}});

 // ----- sao lưu dữ liệu riêng của từng game (các khóa khai báo ở saveKeys) -----
 function backup(s){
  const g=get(s),data={};g.saveKeys.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data[k]=v});
  if(!Object.keys(data).length){alert("Chưa có dữ liệu chơi để sao lưu.");return}
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({app:"LYVORA",type:"game-save",game:s,version:g.version,data})],{type:"application/json"}));
  a.download="lyvora-game-"+s+"-"+today().replace(/-/g,"")+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 function restore(s,file){
  if(!file)return;const g=get(s),rd=new FileReader();
  rd.onload=()=>{
   let o;try{o=JSON.parse(rd.result);if(o.type!="game-save"||!(o.game===g.slug||(g.aliases||[]).includes(o.game))||!Store.isObj(o.data))throw 0;
    o=Object.entries(o.data).filter(([k,v])=>g.saveKeys.includes(k)&&typeof v=="string");if(!o.length)throw 0;o.forEach(([,v])=>{if(!Store.isObj(JSON.parse(v)))throw 0})}
   catch(e){alert("File này không phải bản sao lưu của game "+g.name+".");return}
   if(!confirm("Khôi phục dữ liệu "+g.name+"? Dữ liệu chơi hiện tại trên máy này sẽ được thay bằng dữ liệu trong file."))return;
   const old=o.map(([k])=>[k,localStorage.getItem(k)]);
   try{old.forEach(([k,v])=>{if(v!==null)localStorage.setItem(k+"_before_import",v)});o.forEach(([k,v])=>localStorage.setItem(k,v));alert("Đã khôi phục dữ liệu "+g.name+".")}
   catch(e){old.forEach(([k,v])=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(_){}});alert("Không đủ bộ nhớ để khôi phục. Dữ liệu cũ được giữ nguyên.")}};
  rd.readAsText(file)}
 // Gọi từ nav(): rời Game Hub thì xóa #game khỏi địa chỉ, vào Game Hub thì về danh sách
 function onNav(v){if(v=="game"){slug="";put(hash(""))}else if(location.hash.startsWith("#game"))put("")}
 return{view,go,play,isOpen,get,quit,reload,fullscreen,load,backup,restore,onReady,route,onNav,title:()=>{const g=slug&&get(slug);return g?g.name+" · Game Hub":"Game Hub"}}})();
