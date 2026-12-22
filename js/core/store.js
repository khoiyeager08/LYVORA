// Lớp lưu trữ duy nhất: mọi chỗ khác chỉ gọi Store.load / Store.save (nhận và trả dữ liệu dạng phẳng).
// v1: khóa lyvora1, dữ liệu phẳng. v2: khóa lyvora2, {v:2, src, study:{...}, game:{...}}.
// Không bao giờ sửa/xóa lyvora1, lingora1, tn1v3. Đọc hoặc migration lỗi thì chuyển sang chỉ đọc (locked).
const Store={
 KEY:"lyvora1",KEY2:"lyvora2",LEGACY:"lingora1",OLD:"tn1v3",VERSION:2,
 GAME:["s","l","pf","cz"],   // chuỗi ngày, XP/thành tựu/đóng băng, tùy biến hồ sơ. Còn lại là dữ liệu học
 locked:false,src:undefined,
 isObj:x=>!!x&&typeof x=="object"&&!Array.isArray(x),
 // Trả về tên trường sai kiểu, hoặc "" nếu hợp lệ. Trường thiếu/null được chấp nhận (state.js tự bù mặc định).
 invalid(d){
  if(!this.isObj(d))return"gốc";
  const bad=(o,keys,ok)=>keys.find(k=>o[k]!=null&&!ok(o[k]));
  let e=bad(d,["L","tm","pl","pg","pf","cz","hu"],this.isObj)||bad(d,["s","n"],Number.isFinite)||bad(d,["l"],x=>typeof x=="string");
  if(e)return e;
  for(const[n,l]of Object.entries(d.L||{})){
   if(!this.isObj(l))return"L."+n;
   e=bad(l,["r","c","h","vn","fc"],this.isObj)||bad(l,["w","vw","cw","ct","nt"],Array.isArray);
   if(e)return"L."+n+"."+e}
  return""},
 split(flat,src){const study={},game={};for(const[k,x]of Object.entries(flat))if(k!="v")(this.GAME.includes(k)?game:study)[k]=x;return{v:2,src,study,game}},
 join(o){return{...o.study,...o.game}},
 // Chuỗi JSON (v1 hoặc v2) -> {flat, ver, src}. Ném lỗi nếu hỏng.
 decode(raw){
  const o=JSON.parse(raw);if(!this.isObj(o))throw Error("gốc");
  const ver=o.v===undefined?1:o.v;if(!Number.isInteger(ver)||ver<1)throw Error("v");
  if(ver>=2&&(!this.isObj(o.study)||!this.isObj(o.game)))throw Error("study/game");
  const flat=ver>=2?this.join(o):{...o};delete flat.v;
  const e=this.invalid(flat);if(e)throw Error(e);
  return{flat,ver,src:o.src}},
 // Giữ một bản sao nguyên văn; không tạo trùng. Ném lỗi nếu không ghi được.
 keep(prefix,raw){
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(prefix)&&localStorage.getItem(k)===raw)return k}
  const k=prefix+Date.now();localStorage.setItem(k,raw);
  if(localStorage.getItem(k)!==raw)throw Error("backup");
  return k},
 warn(msg){setTimeout(()=>alert(msg),0)},
 lock(msg){this.locked=true;this.warn(msg+" Để không ghi đè dữ liệu cũ, thay đổi trong lần học này sẽ không được lưu. Đừng xóa dữ liệu trình duyệt.")},
 // v1 -> v2: sao lưu, chuyển đổi, đối chiếu, ghi khóa mới, đọc lại. Số phiên bản chỉ có ở lyvora2 khi ghi thành công.
 migrate(flat,raw,src){
  try{
   this.keep("lyvora_backup_v1_",raw);
   const text=JSON.stringify(this.split(flat,src)),canon=x=>JSON.stringify(x,(k,v)=>this.isObj(v)?Object.fromEntries(Object.keys(v).sort().map(i=>[i,v[i]])):v);
   if(canon(this.decode(text).flat)!==canon(flat))throw Error("verify");
   localStorage.setItem(this.KEY2,text);
   if(localStorage.getItem(this.KEY2)!==text){localStorage.removeItem(this.KEY2);throw Error("write")}
  }catch(e){console.error(e);this.lock("Không nâng cấp được dữ liệu sang phiên bản mới.")}},
 load(){   // trả về dữ liệu phẳng đã lưu, hoặc null nếu chưa có
  this.locked=false;
  try{
   const get=k=>localStorage.getItem(k),v1=get(this.KEY),cur=get(this.KEY2);
   this.src=v1===null?undefined:this.sign(v1);
   if(cur!==null){
    try{
     const d=this.decode(cur);
     if(d.ver>this.VERSION)this.lock("Dữ liệu được tạo bởi bản Lyvora mới hơn.");
     else if(v1!==null&&d.src!==this.src){
      this.warn("Một bản Lyvora cũ đã lưu thêm sau khi nâng cấp. Phần đó vẫn nằm trong trình duyệt nhưng không được gộp vào tiến độ hiện tại.");
      if(!this.save(d.flat))this.src=d.src}
     return d.flat
    }catch(e){
     console.error(e);this.quarantine(cur);
     try{return v1===null?null:this.decode(v1).flat}catch(x){return null}}
   }
   let raw=v1!==null?v1:get(this.LEGACY),flat;
   if(raw===null){
    raw=get(this.OLD);if(raw===null)return null;
    try{const o=JSON.parse(raw);if(!this.isObj(o))throw 0;   // bản Top Notch 1 cũ
     flat={s:o.s||0,l:o.l||"",n:o.n||0,L:{2:{r:o.r||{},w:o.w||[],c:o.c||{}}}};if(this.invalid(flat))throw 0
    }catch(e){this.quarantine(raw);return null}
   }else{
    try{const d=this.decode(raw);if(d.ver!==1){this.lock("Phiên bản dữ liệu không nhận diện được.");return d.flat}flat=d.flat}
    catch(e){console.error(e);this.quarantine(raw);return null}}
   this.migrate(flat,raw,this.src);
   return flat
  }catch(e){console.error(e);this.lock("Không truy cập được bộ nhớ trình duyệt.");return null}},
 quarantine(raw){   // dữ liệu không đọc được: giữ bản sao rồi khóa ghi
  let k="";try{k=this.keep("lyvora1_corrupt_",raw)}catch(e){}
  this.lock("Tiến độ đã lưu bị thiếu hoặc không hợp lệ"+(k?" (đã sao lưu vào "+k+").":" và không sao lưu thêm được."))},
 save(data){if(this.locked)return false;try{localStorage.setItem(this.KEY2,JSON.stringify(this.split(data,this.src)));return true}catch(e){return false}},
 // Sao lưu / khôi phục bằng file. File xuất giữ định dạng phẳng v1 nên bản cũ vẫn đọc được.
 sign(o){   // mã kiểm tra (cyrb53) để phát hiện file bị sửa tay
  const t="lyvora|"+JSON.stringify(o)+"|k7Qp2";let a=0xdeadbeef,b=0x41c6ce57;
  for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);
  b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
  return(4294967296*(2097151&b)+(a>>>0)).toString(36)},
 exportFile(){
  const raws=[this.KEY2,this.KEY,this.LEGACY].map(k=>localStorage.getItem(k)).filter(r=>r!==null);
  if(!raws.length){alert("Chưa có tiến độ nào để sao lưu.");return}
  let text=raws[0];   // nếu không bản nào đọc được: xuất nguyên văn để cứu dữ liệu
  for(const r of raws){try{text=this.pack(JSON.stringify({v:1,...this.decode(r).flat}));break}catch(e){}}
  const a=document.createElement("a"),d=new Date(),p=n=>String(n).padStart(2,"0");
  a.href=URL.createObjectURL(new Blob([text],{type:"application/json"}));
  a.download=`lyvora-tien-do-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}.json`;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)},
 pack(raw){const o=JSON.parse(raw);delete o.sig;return JSON.stringify({...o,sig:this.sign(o)})},
 importFile(file){
  if(!file)return;
  const rd=new FileReader();
  rd.onload=()=>{let flat,sig;try{
    const o=JSON.parse(rd.result);sig=o.sig;delete o.sig;
    if(sig!==undefined&&sig!==this.sign(o)){alert("File sao lưu đã bị chỉnh sửa nên không thể khôi phục.");return}
    const d=this.decode(JSON.stringify(o));
    if(d.ver>this.VERSION||!this.isObj(d.flat.L))throw 0;
    flat=d.flat;
   }catch(e){alert("File không đúng định dạng tiến độ Lyvora.");return}
   if(!confirm((sig===undefined?"File này không có mã kiểm tra (bản sao lưu cũ). XP và thành tựu sẽ được tính lại từ lịch sử học. ":"")+"Khôi phục tiến độ từ file này? Tiến độ hiện tại trên trình duyệt sẽ bị thay thế."))return;
   if(sig===undefined)delete flat.pf;
   try{
    const cur=localStorage.getItem(this.KEY2);
    if(cur!==null)localStorage.setItem("lyvora_backup_before_import",cur);
    _tmDirty=0;_nDirty=0;   // không để dữ liệu đang mở ghi đè lên bản vừa khôi phục
    localStorage.setItem(this.KEY2,JSON.stringify(this.split(flat,this.src)));
    this.locked=true;location.reload();
   }catch(e){alert("Không đủ bộ nhớ để khôi phục. Tiến độ hiện tại được giữ nguyên.")}};
  rd.readAsText(file)}
};
