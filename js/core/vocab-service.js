// Dịch vụ từ vựng dùng chung cho mọi level. Nguồn: window.__LD (boot.js hoặc bản single HTML nạp sẵn).
// Mỗi mục: [unit, tiếng Anh, tiếng Việt, loại từ?, mục?, cờ từ gốc?]. Trả về đúng đối tượng gốc, không sửa dữ liệu.
// Đầu vào sai không ném lỗi: trả về mảng rỗng. "Từ của tôi" không thuộc service này (xem vocabulary/import.js).
const VocabService=(()=>{
 const cache=new Map(),owner=new WeakMap();
 const text=s=>typeof s=="string"&&s.trim()!=="";
 const valid=p=>Array.isArray(p)&&Number.isInteger(p[0])&&p[0]>=1&&text(p[1])&&text(p[2]);
 const data=()=>(typeof window!="undefined"&&window.__LD)||{};
 const levels=()=>Object.keys(data()).map(Number).filter(n=>Number.isInteger(n)&&data()[n]&&data()[n].vocab).sort((a,b)=>a-b);
 const has=n=>levels().includes(Number(n));
 function load(n){
  n=Number(n);
  if(!has(n))return[];
  if(!cache.has(n)){
   const raw=data()[n].vocab.items,list=Array.isArray(raw)?raw.filter(valid):[];
   if(!Array.isArray(raw))console.warn("VocabService: level "+n+" thiếu vocab.items");
   else if(list.length<raw.length)console.warn("VocabService: level "+n+" bỏ qua "+(raw.length-list.length)+" mục sai định dạng");
   list.forEach(p=>owner.set(p,n));
   cache.set(n,list)}
  return cache.get(n)}
 const part=(n,key)=>{const v=has(n)&&data()[Number(n)].vocab[key];return Array.isArray(v)?v:[]};
 const getByLevel=n=>load(n).slice();
 const getAll=()=>levels().flatMap(load);
 // opts: {level, unit, filter}. Không truyền level = mọi level.
 function pool(opts){
  const o=opts||{};
  let l=o.level==null?getAll():getByLevel(o.level);
  if(o.unit!=null)l=l.filter(p=>p[0]===Number(o.unit));
  if(typeof o.filter=="function")l=l.filter(o.filter);
  return l}
 const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/\s+/g," ").trim();
 // Tìm theo tiếng Anh hoặc tiếng Việt (không cần dấu). Khớp chính xác, rồi khớp đầu, rồi khớp chứa.
 function search(query,opts){
  if(typeof query!="string")return[];
  const q=norm(query);if(!q)return[];
  const rank=p=>Math.max(...[p[1],p[2]].map(s=>{const t=norm(s);return t===q?3:t.startsWith(q)?2:t.includes(q)?1:0}));
  const out=pool(opts).map(p=>[rank(p),p]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  const max=opts&&opts.limit;
  return Number.isInteger(max)&&max>=0?out.slice(0,max):out}
 // Lấy ngẫu nhiên, không lặp. count mặc định 1.
 function random(count=1,opts){
  if(!Number.isInteger(count)||count<1)return[];
  const l=pool(opts),n=Math.min(count,l.length);
  for(let i=0;i<n;i++){const j=i+Math.floor(Math.random()*(l.length-i));[l[i],l[j]]=[l[j],l[i]]}
  return l.slice(0,n)}
 return Object.freeze({levels,has,getByLevel,getAll,search,random,
  levelOf:p=>owner.get(p)??null,
  getSections:n=>part(n,"sections"),
  getConfusables:n=>part(n,"confusables")})})();
