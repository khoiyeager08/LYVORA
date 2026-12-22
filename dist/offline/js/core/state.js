// Danh sách level, trạng thái toàn cục D, chọn level, lưu tiến độ
// ===== Các level =====
// Level có dữ liệu trong registry.json thì tự bật; tên, mô tả, màu lấy từ registry.json → levelInfo.
// 2–6 luôn hiện trên trang chính ("Sắp ra mắt" nếu chưa có dữ liệu).
const LV={};
[[2,250],[3,190],[4,150],[5,38],[6,325]].forEach(([n,h])=>LV[n]={name:"",h,UN:[],UH:[],Q:[],P:[],G:[]});
VocabService.levels().forEach(n=>{const d=__LD[n],i=(window.__LI||{})[n]||{};
 LV[n]={ok:1,name:i.name||"Level "+n,sub:i.sub||"Unit 1–"+d.units.names.length,h:i.hue??(LV[n]||{}).h??250,UN:d.units.names,UH:d.units.hues,Q:d.questions,P:VocabService.getByLevel(n),G:d.grammar}});
const DEF_LV=VocabService.levels()[0];
let D={s:0,l:"",n:0,name:"",mute:0,last:DEF_LV,L:{}},V="hub",S=null,F={u:0,k:""},R=1,RS="",RK="",VU=[],VS=null;
{const o=Store.load();if(o)D=Object.assign(D,o)}
D.L=D.L||{};
function bind(n){const d=D.L[n]=D.L[n]||{r:{},w:[],c:{}};d.vw=d.vw||[];d.h=d.h||{};d.vn=d.vn||{};d.cw=d.cw||[];D.cw=d.cw;d.ct=d.ct||[];D.ct=d.ct;d.nt=d.nt||[];D.nt=d.nt;d.fc=d.fc||{};D.fc=d.fc;D.r=d.r;D.w=d.w;D.c=d.c;D.vw=d.vw;D.h=d.h;D.vn=d.vn}
function sync(){if(CUR&&D.r)D.L[CUR]={r:D.r,w:D.w,c:D.c,vw:D.vw,h:D.h,vn:D.vn,cw:D.cw,ct:D.ct,nt:D.nt,fc:D.fc}}
function setLevel(n){const L=LV[n];CUR=n;UN=L.UN;UH=L.UH;Q=L.Q;P=L.P;G=L.G;
 if(L.ok){if(!L.k){prep();L.k=[KEY,IX]}[KEY,IX]=L.k}else{KEY=[];IX={}}
 bind(n)}
const save=()=>{try{sync();return Store.save({s:D.s,l:D.l,n:D.n,name:D.name,mute:D.mute,last:D.last,tm:D.tm,tg:D.tg,pl:D.pl,pg:D.pg,pf:D.pf,cz:D.cz,hu:D.hu,wkc:D.wkc,rm:D.rm,L:D.L})}catch(e){return false}};
Object.keys(LV).forEach(n=>LV[n].ok&&setLevel(+n));CUR=0;D.r=D.w=D.c=D.vw=D.h=D.vn=D.cw=D.ct=D.nt=D.fc=null;
