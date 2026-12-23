// Hằng số dùng chung: tên dạng bài, màu, nhãn
const K={g:"Ngữ pháp",v:"Từ vựng",e:"Tìm lỗi sai",t:"Tình huống",d:"Anh → Việt",r:"Việt → Anh",p:"Đọc hiểu"};
const isE=p=>/^Mẫu câu/.test((SC[p[0]-1]||[])[p[4]]||"");
const KH={g:226,v:150,e:355,t:285,d:28,r:188,p:330};
const OH=[226,150,28,285];
let KEY=[],IX={},CUR=0;
const T={"+":["Khẳng định",150],"-":["Phủ định",355],"?":["Câu hỏi Yes/No",226],"w":["Câu hỏi Wh-",188],"a":["Trả lời ngắn",285],"f":["Cấu trúc",250],"n":["Lưu ý",38]};
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
