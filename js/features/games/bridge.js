// ===== Cầu nối web ↔ game =====
// Game chạy trong iframe cùng nguồn đọc window.parent.LyvoraHost. Dùng chung: tên người học và kho từ vựng.
// XP, thành tựu, chuỗi ngày, tiến độ học của web KHÔNG đi qua đây; dữ liệu riêng của game do game tự lưu.
window.LyvoraHost=Object.freeze({
 api:1,
 getName:()=>D.name||"",
 setName(v){   // game đổi tên thì web đổi theo
  if(typeof v!="string")return false;
  v=v.trim().slice(0,24);if(!v||v===D.name)return false;
  D.name=v;const ok=save();$("me").innerHTML=pfMe();return ok},
 // Kho từ chung: [{id, name, units:[{unit, name, words:[{en, vi, type, kind}]}]}]. kind: "word" hoặc "phrase" (mẫu câu, cặp quốc gia).
 getVocab:()=>VocabService.levels().map(n=>{
  const sc=VocabService.getSections(n),L=__LD[n],kind=p=>/^Mẫu câu|quốc gia/.test((sc[p[0]-1]||[])[p[4]]||"")?"phrase":"word";
  return{id:n,name:LV[n].name,units:L.units.names.map((name,i)=>({unit:i+1,name,words:VocabService.getByLevel(n).filter(p=>p[0]==i+1).map(p=>({en:p[1],vi:p[2],type:p[3]||"",kind:kind(p)}))}))}}),
 // Từ người học tự nhập (mọi level): [{en, vi, topic}]
 getMyWords(){if(CUR)sync();return Object.values(D.L||{}).flatMap(l=>(l&&l.cw||[]).map(x=>({en:x[0],vi:x[1],topic:x[3]||""})))},
 ready(){Games.onReady()},   // game gọi khi đã vẽ xong màn hình đầu
 exit(){Games.quit()}
});
