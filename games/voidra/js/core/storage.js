
// ===== Lưu trữ =====
let SV;
{ // đọc dữ liệu + migration; luôn giữ bản sao dữ liệu cũ trước khi nâng cấp
  let raw=null,old={};
  try{raw=localStorage.getItem(SAVE_KEY)}catch(e){}
  if(raw){try{old=JSON.parse(raw)}catch(e){try{localStorage.setItem(SAVE_KEY+'_corrupt',raw)}catch(_){}}
    if(isObj(old)&&old.v!==SAVE_V){try{if(!localStorage.getItem(SAVE_KEY+'_backup_v1'))localStorage.setItem(SAVE_KEY+'_backup_v1',raw)}catch(e){}}}
  if(raw&&isObj(old))try{if(!localStorage.getItem(SAVE_KEY+'_backup_v36'))localStorage.setItem(SAVE_KEY+'_backup_v36',raw)}catch(e){}   // bản sao trước khi nối với website
  SV=migrate(old);
  if(HOST){const n=HOST.getName();   // tên chung: ưu tiên tên trên website, website chưa có thì lấy tên trong game
    if(n){if(SV.name&&SV.name!==n&&!SV.nameOld)SV.nameOld=SV.name;SV.name=n}else if(SV.name)HOST.setName(SV.name)}
}
const save=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify(SV))}catch(e){}};
const rankOf=xp=>{let r=0;RANKS.forEach((x,i)=>{if(xp>=x[1])r=i});return r};
if(!ECO.ownsShip(SV.ship))SV.ship='yellow';
save();
function head(){
  const r=rankOf(SV.xp),R=RANKS[r],N=RANKS[r+1];
  if(window.MENU)$('bd').innerHTML=MENU.emb(r,'gb');else $('bd').textContent=r+1;$('bd').style.setProperty('--c',R[2]);
  $('nm').textContent=SV.name||'Chưa đặt tên';$('rk').textContent=R[0]+' · '+SV.xp+' XP';
  $('rk').parentNode.style.setProperty('--c',R[2]);
  $('xf').style.width=(N?Math.min(100,(SV.xp-R[1])/(N[1]-R[1])*100):100)+'%';
}
