// Tạo câu hỏi từ vựng (Anh→Việt, Việt→Anh), mã câu hỏi cố định, xáo đáp án
function prep(){
const nz=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
const hd=s=>s.toLowerCase().split(/[,;(\/–]/)[0].replace(/^(sự|việc) /,"").replace(/[.!?…]/g,"").trim();
const gm={};CF.forEach((g,i)=>g.forEach(x=>gm[nz(x)]=i));
const isN=p=>(p[3]||"").startsWith("cặp ");
const seen=new Set(),first=[];
P.filter(p=>p[5]).forEach(p=>{const k=nz(p[1]);if(!seen.has(k)){seen.add(k);first.push(p)}});   // chỉ tạo câu hỏi cho 60 từ gốc; phần còn lại chỉ để tra cứu
const C=new Map(first.map(p=>[p,{h:hd(p[2]),g:gm[nz(p[1])],e:isE(p)}]));
const bad=(a,b)=>{const x=C.get(a),y=C.get(b);
 return a[1]==b[1]||a[2]==b[2]||x.h==y.h||(Math.min(x.h.length,y.h.length)>=4&&(x.h.includes(y.h)||y.h.includes(x.h)))||(x.g!=null&&x.g==y.g)};
const take=l=>{const o=[];for(const x of l){if(o.length<3&&!o.some(y=>bad(y,x)))o.push(x)}return o};
const W=first.filter(p=>!isN(p));
W.forEach(p=>{const E=C.get(p).e,c=W.filter(x=>x!==p&&C.get(x).e==E&&!bad(p,x)),su=x=>x[0]==p[0],sf=x=>x[3]==p[3];
 const w=take([...sh(c.filter(x=>su(x)&&sf(x))),...sh(c.filter(x=>!su(x)&&sf(x))),...sh(c.filter(x=>su(x)&&!sf(x))),...sh(c.filter(x=>!su(x)&&!sf(x))),...sh(W.filter(x=>x!==p&&C.get(x).e!=E&&!bad(p,x)))]);
 const [u,en,vi]=p;
 Q.push([u,"d",`“${en}” nghĩa là gì?`,[vi,...w.map(x=>x[2])],0,`“${en}” nghĩa là “${vi}”.`]);
 Q.push([u,"r",E&&!p[5]?`Câu nào có nghĩa “${vi}”?`:`Từ hoặc cụm nào có nghĩa “${vi}”?`,[en,...w.map(x=>x[1])],0,`“${vi}” trong tiếng Anh là “${en}”.`])});
// Quốc gia → quốc tịch
const N=[],NT=[];   // không tạo câu hỏi quốc gia – quốc tịch
N.forEach(p=>{const [c,n]=p[1].split(" — "),w=sh(NT.filter(t=>t!=n)).slice(0,3);
 Q.push([p[0],"v",`Người đến từ ${c} có quốc tịch (tính từ) là gì?`,[n,...w],0,`${c} → ${n}. Nghĩa: ${p[2]}.`])});
// Mã câu hỏi cố định (không phụ thuộc thứ tự), tính trước khi xáo đáp án
KEY=Q.map(q=>q[0]+"|"+q[2]+"|"+q[3][q[4]]);IX={};KEY.forEach((k,i)=>IX[k]=i);
Q.forEach(q=>{const c=q[3][q[4]];q[3]=sh(q[3]);q[4]=q[3].indexOf(c)});
}
