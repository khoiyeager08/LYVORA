// ===== CHẾ ĐỘ SIÊU KHÓ: điều kiện mở khoá, chuỗi 5 boss, đường tới boss cuối =====
const ULTRA=(()=>{
const S=()=>SV.meta.stats;
const units=lv=>LEVELS.unitsOf(lv);
const hard3=m=>(SV.stars[dkey(m,'hard')]||0)>=3;
// Unit: 3 sao độ Khó. Tổng ôn: mọi Unit của Level đang chọn đều 3 sao độ Khó.
function open(mode){if(mode)return hard3(mode);const u=units(LEVELS.cur());return u.length>0&&u.every(hard3)}
const won=m=>SV.meta.sets.units.includes(m)||['easy','normal','hard','ultra'].some(d=>(SV.stars[dkey(m,d)]||0)>0);
// Boss cuối: đã thắng mọi Unit của Level đó (độ khó nào cũng được)
function progress(lv){const u=units(lv);return{n:u.filter(won).length,all:u.length}}
const levelOf=mode=>mode?LEVELS.of(mode):LEVELS.cur();
// trận này đang chơi Unit nào thì coi như Unit đó đã xong khi hạ đủ 5 boss
function vorathOpen(mode){if(TEST)return true;const u=units(levelOf(mode));return u.length>0&&u.every(m=>m===mode||won(m))}
function begin(){G.gaunt={list:BOSSES.slice().sort(()=>Math.random()-.5),i:0,t0:tick};if(!TEST){ECO.bump('ultraWaves');ECO.check()}}
const boss=()=>{if(!G.gaunt)begin();return G.gaunt.list[G.gaunt.i]};
// gọi khi màn hạ gục của một boss trong chuỗi kết thúc
function next(){
  const g=G.gaunt;g.i++;G.boss=null;M=[];B=[];BO=[];ZQ=[];G.freeze=G.slow=G.azf=G.reload=G.tslow=G.shield=G.white=0;G.hearts=Math.min(5,G.hearts+1);gainXP(100);inp.value='';
  float('HẠ BOSS '+g.i+'/5 · +1 máu',W/2,H/2-40,'#ffc24b');hud();
  if(g.i<g.list.length){startBoss();return}
  if(!TEST){ECO.bump('gauntlet');ECO.check();save()}
  if(vorathOpen(G.mode)){VCON.start();return}
  OMEN.start();   // chưa đủ Unit: nó suýt thoát ra rồi bị ép trở lại (js/bosses/vorath-omen.js)
}
// ---- kỷ lục hạ boss cho Hồ sơ boss ----
function record(id,sec){const r=SV.meta.boss||(SV.meta.boss={}),x=r[id]||(r[id]={n:0,best:0});x.n++;if(sec>0&&(!x.best||sec<x.best))x.best=Math.round(sec);save()}
return{open,progress,levelOf,vorathOpen,boss,next,record,hard3,won}})();

// xem lại màn phong ấn (nút trong Hồ sơ boss)
function xemKet(){playing=false;setTimeout(()=>{TEST={run:'end',phase:5};MENU.hide();start(1,'ultra')},60)}
// hết cảnh xem lại: hỏi xem lần nữa hay thoát
function replayDone(title,again){draw();playing=false;ov.innerHTML='<div class="vpv"><h3>'+title+'</h3><button type="button" data-v="again">Xem lại</button><button type="button" data-v="exit">Thoát</button></div>';ov.classList.remove('hide');
  ov.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ov.classList.add('hide');ov.innerHTML='';if(b.dataset.v==='exit')menu();else again()})}
// xem lại màn xuất hiện của boss cuối (nút trong Hồ sơ boss, sau khi đã hạ nó)
function xemVorath(){playing=false;setTimeout(()=>{TEST={run:'preview',phase:1};MENU.hide();start(1,'ultra')},60)}
