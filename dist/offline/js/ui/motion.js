// ===== Chuyển động: chuyển trang mềm, thanh và số chạy, ngọn lửa chuỗi ngày =====
const reduced=()=>!!D.rm||matchMedia("(prefers-reduced-motion:reduce)").matches;
function setRM(v){D.rm=v?1:0;document.documentElement.classList.toggle("rm",!!D.rm);save()}
document.documentElement.classList.toggle("rm",!!D.rm);
// Trạng thái chuỗi: on = đã học hôm nay, risk = còn chuỗi nhưng hôm nay chưa học, off = chưa có chuỗi
const flameState=()=>streak()?(D.l==today()?"on":"risk"):"off";
// Số đếm từ 0 đến giá trị thật trong 600ms; node bị vẽ lại giữa chừng thì tự dừng
function countUp(root,delay){
 root.querySelectorAll(".sx-t b").forEach(b=>{
  const t=[...b.childNodes].find(n=>n.nodeType==3);if(!t)return;
  const raw=t.nodeValue.trim();if(!/^\d+$/.test(raw)||+raw<2)return;
  const to=+raw,t0=performance.now()+(delay||0);t.nodeValue="0";
  const step=now=>{const p=Math.min(1,Math.max(0,(now-t0)/600));t.nodeValue=String(Math.round(to*(1-Math.pow(1-p,3))));if(p<1&&t.isConnected)requestAnimationFrame(step)};
  requestAnimationFrame(step)})}
// Gọi cuối render(). Chỉ chạy khi MỞ một trang mới (đổi tab, đổi level, vào/ra bài làm),
// không chạy khi render lại trong cùng trang (chọn Unit, sang câu kế, trả lời...).
let _mo="",_hubSeen=0;
// Thẻ trang chủ hiện lần lượt, cách nhau 40ms. Chỉ ở lần vào Trang chủ ĐẦU TIÊN sau khi mở web,
// các lần quay về sau đó dùng chuyển trang mềm như bình thường.
const ST_GAP=40;
const ST_SEL=":scope>.d-top,:scope>.wkw,:scope>.sxs>.sx,:scope>.d-card,:scope>.d-cols>.d-card,:scope>.d-cols>.d-side>.d-card";
function staggerHub(m){
 const it=[...m.querySelectorAll(ST_SEL)];
 it.forEach((el,i)=>el.style.setProperty("--i",i));
 m.classList.add("mo-st");
 setTimeout(()=>{m.classList.remove("mo-st");it.forEach(el=>el.style.removeProperty("--i"))},it.length*ST_GAP+400);   // dọn sau khi xong
 return it.length}
function motionRender(){
 const m=$("m"),lh=$("lvh"),sig=V+"|"+CUR+"|"+(S?"q":"")+(VS?"v":"")+(FS?"f":""),enter=sig!=_mo;_mo=sig;
 [m,lh].forEach(el=>el.classList.remove("pg-in","mo-run","mo-late"));
 const first=enter&&V=="hub"&&!_hubSeen;if(V=="hub")_hubSeen=1;
 if(!enter||reduced())return;
 m.classList.remove("mo-st");void m.offsetWidth;
 if(first){const n=staggerHub(m),d=Math.min(n,4)*ST_GAP;   // thanh và số chạy sau khi các thẻ thống kê đã hiện
  [m,lh].forEach(el=>el.classList.add("mo-run","mo-late"));countUp(m,d);countUp(lh,d);return}
 m.classList.add("pg-in");
 if(V=="hub"||(V=="home"&&!S)){[m,lh].forEach(el=>el.classList.add("mo-run"));countUp(m);countUp(lh)}}
