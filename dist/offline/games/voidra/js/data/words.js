// ===== Từ khởi động của Level 0 (sửa/thêm tại đây; Level 2 trở lên nằm ở data/levelN/vocab.json của website): [từ tiếng Anh, nghĩa]. Dùng " / " để chấp nhận nhiều đáp án =====
const UNITS=[
{n:"Gia đình & bạn bè",w:[["mom","Mẹ"],["dad","Bố"],["son","Con trai"],["baby","Em bé"],["friend","Bạn bè"],["family","Gia đình"],["sister","Chị/em gái"],["brother","Anh/em trai"],["parents","Bố mẹ"],["cousin","Anh chị em họ"],["grandmother","Bà"],["grandfather","Ông"],["daughter","Con gái"],["neighbor","Hàng xóm"],["best friend","Bạn thân"],["husband / wife","Chồng / vợ"]]},
{n:"Đồ ăn & thức uống",w:[["rice","Cơm"],["egg","Trứng"],["milk","Sữa"],["bread","Bánh mì"],["apple","Quả táo"],["orange","Quả cam"],["banana","Quả chuối"],["chicken","Thịt gà"],["noodles","Mì"],["vegetable","Rau củ"],["breakfast","Bữa sáng"],["sandwich","Bánh sandwich"],["ice cream","Kem"],["orange juice","Nước cam"],["delicious","Ngon"],["restaurant","Nhà hàng"]]},
{n:"Trường học",w:[["book","Quyển sách"],["pen","Cây bút"],["desk","Bàn học"],["class","Lớp học"],["student","Học sinh"],["teacher","Giáo viên"],["school","Trường học"],["homework","Bài tập về nhà"],["notebook","Quyển vở"],["classroom","Phòng học"],["blackboard","Bảng đen"],["dictionary","Từ điển"],["exam","Kỳ thi"],["library","Thư viện"],["backpack","Ba lô"],["schoolbag","Cặp sách"]]},
{n:"Động vật",w:[["dog","Con chó"],["cat","Con mèo"],["bird","Con chim"],["fish","Con cá"],["cow","Con bò"],["horse","Con ngựa"],["rabbit","Con thỏ"],["monkey","Con khỉ"],["elephant","Con voi"],["tiger","Con hổ"],["butterfly","Con bướm"],["crocodile","Cá sấu"],["giraffe","Hươu cao cổ"],["penguin","Chim cánh cụt"],["kangaroo","Chuột túi"],["dolphin","Cá heo"]]},
{n:"Du lịch",w:[["trip","Chuyến đi"],["map","Bản đồ"],["hotel","Khách sạn"],["beach","Bãi biển"],["ticket","Vé"],["airport","Sân bay"],["passport","Hộ chiếu"],["suitcase","Va li"],["vacation","Kỳ nghỉ"],["tourist","Khách du lịch"],["luggage","Hành lý"],["souvenir","Quà lưu niệm"],["sightseeing","Tham quan"],["round trip","Vé khứ hồi"],["destination","Điểm đến"],["adventure","Cuộc phiêu lưu"]]}
];
// Level 2–6 lấy từ kho từ chung của website. Mã Unit cố định = Level × 100 + số Unit (201 = Level 2, Unit 1),
// nên thêm Unit hay Level mới không làm lệch sao và điểm cao đã lưu. Unit 1–5 (Level 0) giữ nguyên mã cũ.
SHARED.units().forEach(u=>{UNITS[u.lv*100+u.no-1]=u});
// Level 99 = "Từ của tôi": chỉ để luyện, không lưu sao, điểm hay phần thưởng nên mã 9901… đổi theo danh sách cũng không sao
const MY=99;SHARED.mine().forEach((u,i)=>{UNITS[MY*100+i]={n:u.n,lv:MY,no:i+1,w:u.w}});
const UNO=m=>(UNITS[m-1]||{}).no||m;      // số Unit để hiển thị
const ULB=m=>UNITS[m-1]&&UNITS[m-1].lv===MY?'Từ của tôi':'Unit '+UNO(m);   // nhãn hiển thị của một bộ từ
const nz=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9]/g,'');
const VOC=UNITS.flatMap((u,i)=>u.w.map(([en,vi])=>{const a=en.split(' / ');return{u:i+1,en:a[0],vi,keys:a.map(nz),len:nz(a[0]).length}}));
