// ===== Bìa động của Game Hub =====
// Game khai báo "live" trong games.json: một trang HTML vẽ canvas trong suốt, có window.LIVE = {geo, on, off, move, jolt?}.
// Bình thường trang đó chỉ vẽ một khung hình rồi đứng yên. Di chuột (hoặc focus bằng phím, hoặc cuộn tới trên điện thoại) mới chạy.
const GameLive=(()=>{
 const M=160,rnd=(a,b)=>a+Math.random()*(b-a);let units=[],io=null;
 // ----- ký tự phong ấn: nét ghép ngẫu nhiên theo hạt giống, không thuộc bảng chữ nào -----
 const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
 function strokes(seed){let h=seed>>>0;const r=n=>{h=Math.imul(h^(h>>>15),2246822519)+0x9e3779b9>>>0;return(h>>>9)%n},X=[1.5,5,8.5],Y=[1.5,5.2,8.8,12.5];let d="",p=[r(3),r(4)];
  const at=q=>X[q[0]]+" "+Y[q[1]];d="M"+at(p);
  for(let i=0,n=3+r(2);i<n;i++){let q;do q=[r(3),r(4)];while(q[0]==p[0]&&q[1]==p[1]);const k=r(5);d+=k==0?"A4 4 0 0 "+r(2)+" "+at(q):k==1?"Q"+X[r(3)]+" "+Y[r(4)]+" "+at(q):"L"+at(q);p=q;if(r(4)==0){p=[r(3),r(4)];d+="M"+at(p)}}
  const e=r(4);if(e==0)d+="M"+X[r(3)]+" 0.6v.1";if(e==1)d+="M3 14h4";if(e==2){const y=Y[1+r(2)];d+="M3.4 "+y+"a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0"}
  return d}
 const glyph=s=>`<svg class="gl" viewBox="0 0 10 14.6"><path d="${strokes(s)}"/></svg>`;
 const glyphs=(seed,words)=>words.map((n,w)=>`<span class="gw">${Array.from({length:n},(_,i)=>glyph(hash(seed+w+"|"+i))).join("")}</span>`).join("");

 // ----- chữ vỡ: mỗi chữ cái tách thành hai mảnh -----
 function split(el){
  if(el.dataset.done)return;el.dataset.done=1;const box=el.children.length?[...el.children]:[el];
  box.forEach(b=>{const t=b.textContent;b.setAttribute("role","text");b.setAttribute("aria-label",t);
   b.innerHTML=t.split(" ").map(w=>`<span class="wd" aria-hidden="true">${[...w].map(c=>`<span class="lt" data-c="${esc(c)}">${esc(c)}</span>`).join("")}</span>`).join(" ")})}
 function crack(u,x,y,r){
  if(!u.lt){const c=u.el.getBoundingClientRect();u.lt=[...u.el.querySelectorAll(".lt")].map(e=>{const b=e.getBoundingClientRect();return{e,x:b.left+b.width/2-c.left,y:b.top+b.height/2-c.top}})}
  u.lt.forEach(l=>{const d=Math.hypot(l.x-x,l.y-y);if(d>r)return;const f=1-d/r*.6,s=l.e.style,a=Math.atan2(l.y-y,l.x-x),p=(k,v)=>s.setProperty(k,v);
   p("--a",rnd(28,72)+"%");p("--b",rnd(28,72)+"%");p("--x1",(Math.cos(a)*5*f+rnd(-3,3))+"px");p("--y1",(Math.sin(a)*4*f-rnd(1,5)*f)+"px");p("--r1",rnd(-16,16)*f+"deg");p("--x2",(Math.cos(a)*6*f+rnd(-3,3))+"px");p("--y2",(Math.sin(a)*5*f+rnd(2,8)*f)+"px");p("--r2",rnd(-20,20)*f+"deg");l.e.classList.add("bk")})}
 const heal=u=>{u.el.querySelectorAll(".lt.bk").forEach(e=>setTimeout(()=>e.classList.remove("bk"),rnd(0,280)))};

 function geo(u){
  const c=u.el.getBoundingClientRect();if(!c.width)return;const R=e=>{const b=e.getBoundingClientRect();return[b.left-c.left,b.top-c.top,b.width,b.height]},hero=u.el.hasAttribute("data-hero"),
   wide=!hero||getComputedStyle(u.el.querySelector(".gm-i")).maxWidth!="none",p=hero?wide?[0,0,c.width,c.height]:R(u.el.querySelector(".gm-cv")):R(u.el.querySelector(".gm-p")),
   st=hero?!wide:p[2]>c.width*.8,r=hero?24:19;u.lt=null;
  u.api.geo({m:M,w:c.width,h:c.height,img:{x:p[0],y:p[1],w:p[2],h:p[3]},rad:hero&&wide?[r,r,r,r]:st?[r,r,0,0]:[r,0,0,r],stacked:st,text:hero&&wide,dark:hero||isDark(),btn:[...u.el.querySelectorAll(".acts .b")].map(R)},{
   crack:(x,y,q)=>crack(u,x,y,q),
   shake:v=>{const b=u.el.querySelector(".gm-b");if(b)b.style.transform=v>.02?`translate(${rnd(-3,3)*v}px,${rnd(-2.5,2.5)*v}px) rotate(${rnd(-.25,.25)*v}deg)`:""}})}
 function set(u,v){
  if(!u.api||u.act===v||v&&reduced())return;u.act=v;u.el.classList.toggle("act",v);
  if(v)units.forEach(o=>o!==u&&set(o,false));
  v?u.api.on():(u.api.off(),heal(u));
  clearInterval(u.gt);if(v&&u.el.classList.contains("gm-x"))u.gt=setInterval(()=>{const l=u.el.querySelectorAll(".gl path");for(let i=0;i<3;i++)l[Math.floor(Math.random()*l.length)].setAttribute("d",strokes(Math.random()*4e9))},110)}
 function start(u,g){
  const w=document.createElement("div"),f=document.createElement("iframe");w.className="gm-lv";w.setAttribute("aria-hidden","true");f.tabIndex=-1;f.title="";
  f.onload=()=>{let a=null;try{a=f.contentWindow.LIVE}catch(e){}if(!a||!u.el.isConnected)return;   // không chạy được thì vẫn còn ảnh bìa tĩnh
   u.api=a;let n=0;const go=()=>{if(!u.el.isConnected)return;geo(u);w.classList.add("on");u.el.classList.add("lv-ok");u.ro=new ResizeObserver(()=>{const c=u.el.offsetWidth+"x"+u.el.offsetHeight;if(c==u.size)return;u.size=c;set(u,false);geo(u);if(u.hov)set(u,true)});u.size=u.el.offsetWidth+"x"+u.el.offsetHeight;u.ro.observe(u.el);if(u.hov){set(u,true);if(io)u.tm=setTimeout(()=>set(u,false),5200)}};
   document.fonts.ready.then(()=>setTimeout(go,60))};
  if(g.liveHtml)f.srcdoc=g.liveHtml;else f.src=g.live+"?v="+encodeURIComponent(window.__APP_VERSION||"");
  w.append(f);u.el.append(w)}
 function mount(){   // gọi cuối render()
  units.forEach(u=>{clearInterval(u.gt);clearTimeout(u.tm);if(u.ro)u.ro.disconnect()});units=[];if(io){io.disconnect();io=null}
  if(V!="game"||Games.isOpen())return;
  const touch=matchMedia("(hover:none)").matches,see=new Map();
  if(touch&&"IntersectionObserver"in window)io=new IntersectionObserver(l=>{l.forEach(e=>see.set(e.target,e.intersectionRatio));const b=[...see].sort((x,y)=>y[1]-x[1])[0];units.forEach(u=>{const v=!!b&&b[1]>.72&&u.el===b[0];if(v==u.hov)return;u.hov=v;set(u,v);clearTimeout(u.tm);if(v)u.tm=setTimeout(()=>set(u,false),5200)})},{threshold:[0,.3,.5,.73,.9,1]});
  document.querySelectorAll("#m [data-live]").forEach((el,i,all)=>{
   el.style.zIndex=all.length-i;   // tay thò xuống phải nằm trên thẻ kế dưới
   const g=Games.get(el.dataset.live);if(!g)return;const u={el,api:null,act:false,hov:false};units.push(u);el.querySelectorAll("[data-crk]").forEach(split);
   if(!touch){el.addEventListener("pointerenter",()=>{u.hov=true;set(u,true)});el.addEventListener("pointerleave",()=>{u.hov=false;set(u,false)});
    el.addEventListener("focusin",e=>{if(e.target.matches(":focus-visible")){u.hov=true;set(u,true)}});el.addEventListener("focusout",()=>{if(!el.matches(":hover")){u.hov=false;set(u,false)}})}
   else if(io)io.observe(el);
   if(el.matches(":hover"))u.hov=!touch;
   el.addEventListener("pointermove",e=>{if(u.api){const c=el.getBoundingClientRect();u.api.move(e.clientX-c.left,e.clientY-c.top)}});
   el.querySelectorAll(".gm-x .acts .b,.gm-x.gm-c .acts .b").forEach(b=>b.addEventListener("pointerenter",()=>jolt(b,1)));
   start(u,g)})}
 function jolt(b,quiet){
  const el=b.closest("[data-live]"),u=units.find(x=>x.el===el);if(!u)return;
  if(u.api&&u.api.jolt&&!reduced()){const c=el.getBoundingClientRect(),r=b.getBoundingClientRect();u.api.jolt(r.left+r.width/2-c.left,r.top+r.height/2-c.top)}
  if(!quiet){[0,.05,.11,.2].forEach((t,i)=>{tone(1900-i*330+rnd(-90,90),t,.16,"triangle",.05);tone(3100-i*410,t,.07,"square",.012)});$("live").textContent="Game này đang bị phong ấn, chưa chơi được."}}
 return{glyphs,mount,jolt,units:()=>units}})();
