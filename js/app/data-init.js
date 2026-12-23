// Biến dùng chung của level đang mở; setLevel() (state.js) gán giá trị.
let UN=[],UH=[],Q=[],P=[],G=[];
// SC (tên mục) và CF (từ dễ nhầm) tự đổi theo level đang mở; CUR khai báo ở config.js, =0 khi ở trang chính.
for(const [name,read] of [["SC",VocabService.getSections],["CF",VocabService.getConfusables]])
 Object.defineProperty(window,name,{get:()=>read(CUR||VocabService.levels()[0])});
// Đọc hiểu: reading.json có từng bài kèm câu hỏi. Ở đây trải câu hỏi vào ngân hàng chung (dạng "p") trước khi state.js chạy,
// nên chấm điểm, tiến độ, câu sai, điểm yếu, thành tựu dùng lại đúng cơ chế sẵn có.
// Trường thứ 9 của câu hỏi là {id: mã bài đọc, kind: dạng câu, ev: câu làm bằng chứng trong bài}.
const RDP={};   // mã bài đọc -> bài đọc, theo từng level: RDP[level][id]
Object.entries(window.__LD||{}).forEach(([n,d])=>{
 RDP[n]={};
 if(!Array.isArray(d.reading))return;
 d.reading.forEach(p=>{RDP[n][p.id]=p});
 d.questions=d.questions.concat(d.reading.flatMap(p=>p.questions.map(q=>[p.unit,"p",q.q,q.options.slice(),q.answer,q.explain,q.vi,undefined,{id:p.id,kind:q.kind,ev:q.evidence}])))});
