// ===== LEVEL: mỗi Unit thuộc một Level =====
// Thêm nội dung: trong words.js thêm Unit mới kèm lv, ví dụ {n:"Thể thao",lv:2,w:[...]}. Unit không ghi lv thuộc Level 0.
const LEVELS=(()=>{
const LIST=[{id:0,n:'Level 0',d:'Khởi hành'},{id:2,n:'Level 2',d:'Tầng khí quyển'},{id:3,n:'Level 3',d:'Vành đai'},{id:4,n:'Level 4',d:'Thiên hà'},{id:5,n:'Level 5',d:'Hố đen'},{id:6,n:'Level 6',d:'Tận cùng'},{id:MY,n:'Từ của tôi',d:'Luyện tự do'}];
const of=mode=>UNITS[mode-1]?UNITS[mode-1].lv||0:0;
const unitsOf=lv=>UNITS.map((u,i)=>i+1).filter(m=>of(m)===lv);
const cur=()=>LIST.some(l=>l.id===SV.level)?SV.level:0;
const isMy=mode=>(mode?of(mode):cur())===MY;
return{LIST,of,unitsOf,cur,isMy,name:lv=>(LIST.find(l=>l.id===lv)||LIST[0]).n}})();
