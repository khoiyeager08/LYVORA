// Tab Thi thử và Sổ tay
const TESTS=[["Kiểm tra nhanh","7 câu ngữ pháp, từ vựng, tìm lỗi, tình huống và 3 câu dịch từ. Có giải thích ngay sau mỗi câu.","quick",226],
 ["Thi thử có giờ","30 câu tổng hợp và 1 bài đọc hiểu ngẫu nhiên, trong 40 phút. Có thể quay lại sửa đáp án. Đáp án chỉ hiện sau khi nộp bài.","exam",355],
 ["Thi đọc hiểu","2 bài đọc ngẫu nhiên kèm câu hỏi, trong 20 phút. Nộp bài xong bạn xem lại được bài đọc và chỗ chứa đáp án.","read",330],
 ["Thi ngữ pháp","19 câu chọn đáp án đúng và 6 câu tìm lỗi sai, trong 25 phút. Đáp án chỉ hiện sau khi nộp bài.","gram",226],
 ["Thi từ vựng","Từ vựng trong ngữ cảnh, Anh → Việt và Việt → Anh, trong 25 phút. Đáp án chỉ hiện sau khi nộp bài.","vocab",150]];
function test(){
 const uu=[[0,"Tất cả",226],...UN.map((x,i)=>[i+1,"Unit "+(i+1),UH[i]])];if(TU>UN.length)TU=0;
 return `<h2>Thi thử</h2><h3 class="sub" style="margin-top:0">Phạm vi đề</h3><div class="pills">${uu.map(([v,l,h])=>`<button class="hc ${TU==v?"on":""}" style="--h:${h}" aria-pressed="${TU==v}" onclick="TU=${v};render()">${l}</button>`).join("")}</div>
 <p class="mut">${TU?`Chỉ lấy câu hỏi và bài đọc của Unit ${TU}: ${UN[TU-1]}.`:"Lấy câu hỏi từ mọi Unit."}</p>
 <div class="cards">${TESTS.map(([a,b,k,h])=>{const n=exIds(k).length;return `<div class="c hc" style="--h:${h};border-top:5px solid var(--ac)"><h3>${a} <small class="mut">${n} câu</small></h3><p class="mut">${b}</p><button class="b" ${n?"":"disabled"} onclick="go('${k}')">Bắt đầu</button></div>`}).join("")}</div>`}
const noteWrong=()=>{const L=D.w.map(x=>IX[x]).filter(x=>x!=null);
 return (L.length?`<button class="b" onclick="go('rev')">Luyện lại ${L.length} câu sai</button><p class="mut">Một câu chỉ rời khỏi Sổ tay khi bạn làm đúng 2 lần liên tiếp.</p><div class="cards" style="margin-top:14px">${L.map(i=>card(i)).join("")}</div>`:`<div class="c"><p class="mut" style="margin:0">Chưa có câu sai nào. Những câu bạn làm sai sẽ được gom về đây, và biến mất khi bạn làm đúng 2 lần liên tiếp.</p></div>`)};
