// ===== Cân bằng kinh tế, kỹ năng, thành tựu (sửa số tại đây) =====
const BAL={
  killGold:{n:3,strong:6,armor:6,mirror:6,other:4}, waveGold:20, bossGold:150, winGold:100, starGold:30,
  diffGold:{easy:.7,normal:1,hard:1.4,ultra:2},
  unitFirst:{gold:300,crystal:25}, bossFirst:50, bossHardRepeat:5, bossHardDaily:4,
  rankCrystal:100, login:{gold:100,crystal:20},
  cost1:300, cost10:2700,
  rates:{rare:56,epic:27,legendary:10,mythic:5,celestial:2},
  pity:{legendary:50,mythic:120,celestial:150},   // mỗi banner đếm riêng, hiện bộ đếm trong màn Gacha
  dupe:{rare:10,epic:25,legendary:80,mythic:250,celestial:800},
  exchange:{rare:100,epic:250,legendary:800,mythic:4000},   // không đổi được Celestial (nếu đổi được thì quay đủ nhiều sẽ chắc chắn có)
  upBase:{rare:100,epic:250,legendary:800,mythic:2500,celestial:8000},   // gốc tính giá nâng cấp kỹ năng Gacha
  milestones:[['kills',250,40],['kills',1500,100],['kills',5000,250],['correct',300,50],['correct',1500,150],['correct',5000,300],['unitWins',5,40],['unitWins',25,120],['bossKills',5,60],['bossKills',30,200]]
};
// Nhiệm vụ: [chỉ số, mốc, tên, vàng, tinh thạch]. Làm hết: ngày 1.200 💎 x 7 + tuần 5.600 💎 = 14.000 💎 / tuần
const DAILY=[['kills',40,'Hạ 40 thiên thạch',80,200],['correct',30,'Trả lời đúng 30 từ',80,200],['wins',1,'Thắng 1 trận',120,200],['waves',8,'Vượt 8 wave',80,200],['bossKills',1,'Hạ 1 boss',120,200]];
const WEEKLY=[['kills',300,'Hạ 300 thiên thạch',300,800],['correct',250,'Trả lời đúng 250 từ',300,800],['wins',10,'Thắng 10 trận',500,900],['waves',50,'Vượt 50 wave',300,700],['bossKills',5,'Hạ 5 boss',500,1000],['skills',20,'Dùng kỹ năng 20 lần',200,600]];
const QCHEST={daily:{gold:100,crystal:200},weekly:{gold:500,crystal:800}};
const ITEMS=[
 {id:'revive',n:'Lõi Hồi Sinh',ic:'❤️‍🔥',price:700,d:'Trong trận, cứ 45 giây hồi 1 máu (tối đa 5 máu).'},
 {id:'startShield',n:'Khiên Xuất Kích',ic:'🛡️',price:300,d:'Vào trận với khiên 15 giây chặn mọi sát thương.'},
 {id:'goldBoost',n:'Chip Khai Khoáng',ic:'💰',price:400,d:'Vàng kiếm trong trận +50% (1 trận).'}];

const PCOST=[400,900,1800,3500,6000];
const PASSIVES=[
 {id:'gold',n:'Gold Hunter',ic:'💰',d:l=>`+${l*8}% vàng nhận trong trận`},
 {id:'energy',n:'Energy Core',ic:'🔋',d:l=>`Hồi chiêu -${l*4}% · ${l*10}% cơ hội hồi thêm 1 máu`},
 {id:'shield',n:'Shield Master',ic:'🛡️',d:l=>`Thời gian mọi loại khiên +${l*10}%`},
 {id:'lucky',n:'Lucky Pilot',ic:'🍀',d:l=>`Vàng thưởng cuối trận +${l*8}%`},
 {id:'xp',n:'XP Booster',ic:'📈',d:l=>`+${l*3}% XP`},
 {id:'combo',n:'Combo Master',ic:'🔥',d:l=>`Combo từ 8 trở lên: +${l*10}% vàng mỗi lần hạ`},
 {id:'boss',n:'Boss Hunter',ic:'👾',d:l=>`+${l*4}% sát thương lên boss`},
 {id:'crystal',n:'Crystal Finder',ic:'💎',d:l=>`+${l*5}% Tinh Thạch từ boss, Unit và đăng nhập`}];

// cd = hồi chiêu (giây), dur = tác dụng (giây). Cấp 1–3: mỗi cấp hồi chiêu -8%, hiệu lực +15%.
const SKILLS=[
 {id:'shield',n:'Plasma Shield',ic:'🛡️',rar:'common',cd:35,dur:8,price:0,d:'Khiên plasma chặn mọi sát thương, kể cả đòn boss.'},
 {id:'repair',n:'Repair System',ic:'🔧',rar:'common',cd:60,dur:0,price:1200,d:'Hồi ngay 1 máu (cấp 3: 2 máu).'},
 {id:'freeze',n:'Time Freeze',ic:'⏳',rar:'rare',cd:50,dur:4,price:2500,d:'Đóng băng thiên thạch; boss bị làm chậm 65%.'},
 {id:'burst',n:'Energy Burst',ic:'💥',rar:'rare',cd:45,dur:0,price:4000,d:'Nổ năng lượng phá 3 thiên thạch thấp nhất. Boss -4 HP.'},
 {id:'cannon',n:'Photon Cannon',ic:'🔫',rar:'epic',cd:55,dur:0,price:7000,d:'Tia photon phá mọi thiên thạch cùng cột với mục tiêu thấp nhất. Boss -10 HP.'},
 {id:'quantum',n:'Quantum Shift',ic:'👻',rar:'rare',cd:45,dur:6,gacha:1,d:'Tàu lệch pha: né mọi đòn, thiên thạch xuyên qua.'},
 {id:'pulse',n:'Pulse Wave',ic:'🌊',rar:'rare',cd:40,dur:0,gacha:1,d:'Sóng xung kích đẩy mọi thiên thạch và đạn boss lên cao.'},
 {id:'midas',n:'Midas Field',ic:'🪙',rar:'rare',cd:70,dur:12,gacha:1,d:'Hạ thiên thạch trong lúc này được vàng x2.'},
 {id:'storm',n:'Meteor Storm',ic:'☄️',rar:'epic',cd:60,dur:3,gacha:1,d:'Mưa sao băng liên tiếp phá tối đa 6 thiên thạch. Boss -8 HP.'},
 {id:'oracle',n:'Word Oracle',ic:'🔮',rar:'epic',cd:55,dur:8,gacha:1,d:'Hiện đầy đủ chữ của mọi từ đang rơi và câu hỏi boss.'},
 {id:'hole',n:'Black Hole',ic:'🕳️',rar:'legendary',cd:75,dur:3,gacha:1,d:'Hố đen hút rồi nghiền mọi thiên thạch. Boss -10 HP.'},
 {id:'overdrive',n:'Aegis Overdrive',ic:'🔰',rar:'legendary',cd:80,dur:14,gacha:1,d:'Khiên cực đại 14 giây và làm chậm thiên thạch.'},
 {id:'rewind',n:'Chrono Rewind',ic:'⏪',rar:'mythic',cd:80,dur:4,gacha:1,d:'Tua ngược: đưa mọi thiên thạch về đỉnh trời, đóng băng, xoá đạn boss.'},
 {id:'phoenix',n:'Phoenix Protocol',ic:'🐦‍🔥',rar:'mythic',cd:100,dur:20,gacha:1,d:'Trong 20 giây, nếu hết máu sẽ hồi sinh với 3 máu.'},
 {id:'supernova',n:'Supernova',ic:'🌟',rar:'celestial',cd:120,dur:5,gacha:1,d:'Xoá sạch chiến trường, hồi đầy máu, khiên 5 giây. Boss -15 HP.'}];
const SKILLBY=Object.fromEntries(SKILLS.map(s=>[s.id,s]));

// ---- thành tựu: [id, nhóm, biểu tượng, tên, mô tả, chỉ số, mốc, vàng, tinh thạch, độ hiếm, bí mật] ----
const AGROUPS={combat:'Chiến đấu',study:'Học tập',skill:'Kỹ năng',collect:'Sưu tầm',rank:'Leo rank',challenge:'Thử thách',secret:'Bí mật'};
const ACHS=[
['c1','combat','🎯','Phát súng đầu','Hạ 1 thiên thạch','kills',1,50,0,'common'],
['c2','combat','☄️','Thợ săn đá trời','Hạ 100 thiên thạch','kills',100,200,10,'common'],
['c3','combat','🌠','Máy quét bầu trời','Hạ 1.000 thiên thạch','kills',1000,800,60,'epic'],
['c4','combat','🌌','Huyền thoại dọn dẹp','Hạ 10.000 thiên thạch','kills',10000,4000,300,'legendary'],
['c5','combat','👾','Kẻ diệt boss','Đánh bại 1 boss','bossKills',1,200,20,'common'],
['c6','combat','💀','Nỗi ám ảnh của boss','Đánh bại 10 boss','bossKills',10,1000,100,'epic'],
['c7','combat','👑','Chúa tể săn boss','Đánh bại 50 boss','bossKills',50,3000,300,'legendary'],
['c8','combat','🐲','Thợ săn quái vật','Đánh bại 4 loại boss khác nhau','bossTypes',4,1500,150,'epic'],
['c9','combat','🌊','Lướt sóng','Hoàn thành 10 wave','waves',10,150,0,'common'],
['c10','combat','🌪️','Bất khuất','Hoàn thành 100 wave','waves',100,1000,80,'rare'],
['s1','study','📖','Từ đầu tiên','Trả lời đúng 1 từ','correct',1,50,0,'common'],
['s2','study','📚','Mọt sách vũ trụ','Trả lời đúng 200 từ','correct',200,300,20,'common'],
['s3','study','🧠','Bộ não thiên hà','Trả lời đúng 1.000 từ','correct',1000,1200,100,'rare'],
['s4','study','🎓','Đại học giả','Trả lời đúng 5.000 từ','correct',5000,4000,300,'legendary'],
['s5','study','✅','Unit đầu tiên','Hoàn thành 1 Unit','unitWins',1,150,10,'common'],
['s6','study','🏫','Chăm chỉ','Hoàn thành 10 lượt Unit','unitWins',10,600,60,'rare'],
['s7','study','🗺️','Đi khắp chương trình','Hoàn thành 5 Unit khác nhau','unitsDistinct',5,1500,150,'epic'],
['k1','skill','⚡','Kích hoạt!','Dùng kỹ năng 1 lần','skills',1,100,0,'common'],
['k2','skill','🔁','Thành thạo','Dùng kỹ năng 50 lần','skills',50,500,40,'rare'],
['k3','skill','🧨','Bậc thầy kỹ năng','Dùng kỹ năng 300 lần','skills',300,2000,120,'epic'],
['k4','skill','🔗','Liên hoàn','Dùng lại kỹ năng lần thứ hai trong một trận','chains',1,300,30,'rare'],
['k5','skill','🎼','Bản hoà tấu','Dùng lại kỹ năng trong trận 25 lần','chains',25,1200,100,'epic'],
['k6','skill','🎛️','Đủ vũ khí','Từng dùng 3 kỹ năng khác nhau','kinds',3,500,50,'rare'],
['o1','collect','🚀','Đội bay nhỏ','Sở hữu 5 phi thuyền','owned',5,300,20,'common'],
['o2','collect','🛸','Hạm đội','Sở hữu 10 phi thuyền','owned',10,800,60,'rare'],
['o3','collect','🛰️','Đại hạm đội','Sở hữu 25 phi thuyền','owned',25,2500,200,'epic'],
['o4','collect','🏛️','Bảo tàng bay','Sở hữu 45 phi thuyền','owned',45,6000,500,'legendary'],
['o5','collect','💠','Ánh sáng hiếm','Sở hữu 1 phi thuyền Legendary trở lên từ Gacha','gLegend',1,500,0,'epic'],
['o6','collect','🔥','Thần thoại sống','Sở hữu 1 phi thuyền Mythic trở lên từ Gacha','gMythic',1,1500,0,'legendary'],
['o7','collect','🎁','Người gieo vận','Quay gacha 100 lượt','pulls',100,1500,0,'rare'],
['r2','rank','🥈','Rank Bạc','Đạt rank Bạc','rank',1,200,20,'common'],
['r3','rank','🥇','Rank Vàng','Đạt rank Vàng','rank',2,300,30,'common'],
['r4','rank','💿','Rank Bạch Kim','Đạt rank Bạch Kim','rank',3,500,40,'rare'],
['r5','rank','💎','Rank Kim Cương','Đạt rank Kim Cương','rank',4,900,80,'rare'],
['r6','rank','🟣','Rank Tinh Anh','Đạt rank Tinh Anh','rank',5,1200,100,'rare'],
['r7','rank','🔮','Rank Huyền Thoại','Đạt rank Huyền Thoại','rank',6,1600,130,'epic'],
['r9','rank','🏵️','Rank Cao Thủ','Đạt rank Cao Thủ','rank',8,2500,200,'epic'],
['r11','rank','⚔️','Rank Chiến Tướng','Đạt rank Chiến Tướng','rank',10,4000,300,'legendary'],
['r13','rank','🌟','Rank Thách Đấu','Đạt rank Thách Đấu','rank',12,10000,1000,'celestial'],
['h1','challenge','🔥','Combo 10','Đạt combo 10','combo',10,150,10,'common'],
['h2','challenge','💫','Combo 30','Đạt combo 30','combo',30,800,60,'rare'],
['h3','challenge','🌋','Combo 60','Đạt combo 60','combo',60,2000,150,'epic'],
['h4','challenge','💯','Hoàn hảo','Thắng một Unit không mất máu','flawless',1,600,60,'rare'],
['h5','challenge','🥵','Không sợ khó','Thắng 1 trận độ Khó','hardWins',1,500,50,'rare'],
['h6','challenge','🏔️','Đỉnh núi','Thắng 15 trận độ Khó','hardWins',15,2500,250,'legendary'],
['h7','challenge','♾️','Bền bỉ','Đạt wave 15 ở Tổng ôn','endless',15,1500,150,'epic'],
['u1','challenge','🩸','Bước qua vạch đỏ','Mở khoá Siêu khó ở 1 Unit','ultraOpen',1,500,100,'epic'],
['u2','challenge','🌧️','Mưa máu','Vượt 5 wave Siêu khó','ultraWaves',1,1000,150,'epic'],
['u3','challenge','🖐️','Ngũ quái quy hàng','Hạ đủ 5 boss trong một trận Siêu khó','gauntlet',1,3000,300,'legendary'],
['u4','secret','🕳️','Kẻ nhìn vào vực','Gặp thứ ở phía sau 5 boss','metV',1,1000,200,'legendary',1],
['u5','secret','📜','Người giữ ngôn ngữ','Hạ Vorath, Kẻ Nuốt Vạn Ngữ','beatV',1,10000,1000,'celestial',1],
['u6','secret','🧩','Không quên từ nào','Qua phase Vạn Ngữ của Vorath mà không gõ sai','v4perfect',1,4000,400,'mythic',1],
['u7','secret','🛡️','Bất diệt','Hạ Vorath khi còn từ 4 tim','v4hearts',1,8000,800,'celestial',1],
['u8','secret','🌐','Vạn ngữ quy tông','Hạ Vorath ở mọi Unit của Level 0','vorUnits',5,15000,1500,'celestial',1],
['x1','secret','🫀','Ngàn cân treo sợi tóc','Thắng khi chỉ còn 1 máu','clutch',1,800,80,'epic',1],
['x2','secret','🦉','Cú đêm','Chơi một trận lúc 0–4 giờ sáng','night',1,300,30,'rare',1],
['x3','secret','🙃','Kiên trì','Gõ sai 15 lần trong một trận mà vẫn chơi tiếp','typos',15,300,30,'rare',1],
['x4','secret','🌟','Ngày tận thế','Kích hoạt Supernova','nova',1,1000,100,'mythic',1],
['x5','secret','🐣','Tái sinh','Được Lõi Hồi Sinh hoặc Phoenix cứu trong trận','revived',1,400,40,'rare',1]
].map(([id,group,ic,n,d,stat,goal,gold,crystal,rar,secret])=>({id,group,ic,n,d,stat,goal,gold,crystal,rar,secret:!!secret}));
