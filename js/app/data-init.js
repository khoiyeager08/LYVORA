// Biến dùng chung của level đang mở; setLevel() (state.js) gán giá trị.
let UN=[],UH=[],Q=[],P=[],G=[];
// SC (tên mục) và CF (từ dễ nhầm) tự đổi theo level đang mở; CUR khai báo ở config.js, =0 khi ở trang chính.
for(const [name,read] of [["SC",VocabService.getSections],["CF",VocabService.getConfusables]])
 Object.defineProperty(window,name,{get:()=>read(CUR||VocabService.levels()[0])});
