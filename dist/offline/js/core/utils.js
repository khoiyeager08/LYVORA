// Hàm tiện ích dùng chung
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $=s=>document.getElementById(s);
const dk=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>dk(new Date());
const yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return dk(d)};
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return dk(d)};
const FZ_MAX=2,FZ_NEED=3,EB_FROM=4,EB_TO=6;   // đóng băng: giữ tối đa 2, cứ 3 mốc thành tựu được 1; chim sớm: 4h–6h
const frozen=()=>!!(D.pf&&D.pf.fz>0&&D.l==ago(2));   // lỡ đúng một ngày và còn lượt đóng băng
const streak=()=>D.l==today()||D.l==yest()||frozen()?D.s:0;   // giờ địa phương, không phải UTC
const pool=(u,k)=>Q.map((_,i)=>i).filter(i=>(!u||Q[i][0]==u)&&(!k||Q[i][1]==k));
const isV=i=>Q[i][1]=="d"||Q[i][1]=="r";
const isR=i=>Q[i][1]=="p";   // câu hỏi đọc hiểu: chỉ lấy theo cả bài (xem features/reading/reading.js), không trộn lẻ
function mix(n,nv,u){const all=pool(u||0,"").filter(i=>!isR(i));return [...sh(all.filter(i=>!isV(i))).slice(0,n-nv),...sh(all.filter(isV)).slice(0,nv)]}
const busy=()=>S&&S.i<S.ids.length&&(S.mode=="exam"?S.a.some(x=>x!=null):S.i>0);
