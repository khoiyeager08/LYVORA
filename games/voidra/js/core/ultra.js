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
  G.state='omen';G.omen=0;inp.placeholder='...';   // chưa đủ Unit: khe nứt chỉ hé mở rồi khép lại
}
function omen(dt){G.omen+=dt;if(G.omen>.6&&G.omen<3.4)shake=Math.max(shake,3);if(G.omen>=5){draw();finish(true)}}
function drawOmen(g){if(!G||G.state!=='omen')return;const t=G.omen,k=Math.sin(Math.min(1,t/4.2)*Math.PI),x=W/2,y=190;g.save();g.fillStyle=`rgba(0,0,0,${.7*k})`;g.fillRect(-20,-20,W+40,H+40);
  g.beginPath();for(let i=0;i<=20;i++){const u=i/20;g.lineTo(x-200*k+400*k*u,y-(Math.sin(u*Math.PI)*34+Math.sin(i*2.7)*8)*k)}for(let i=20;i>=0;i--){const u=i/20;g.lineTo(x-200*k+400*k*u,y+(Math.sin(u*Math.PI)*34+Math.sin(i*3.1)*8)*k)}g.closePath();
  g.shadowColor='#ffcf8a';g.shadowBlur=40;g.fillStyle='#000';g.fill();g.strokeStyle='#ffe9c0';g.lineWidth=3;g.stroke();g.shadowBlur=0;
  const pr=progress(levelOf(G.mode)),left=pr.all-pr.n;g.textAlign='center';g.globalAlpha=k;g.fillStyle='#ffe9c0';g.font='700 24px "Chakra Petch",sans-serif';g.fillText('Có thứ gì đó đang nhìn bạn...',x,330);
  g.font='600 15px "Be Vietnam Pro",sans-serif';g.fillStyle='#c9b8a0';g.fillText('Hoàn thành thêm '+Math.max(1,left)+' Unit của '+LEVELS.name(levelOf(G.mode))+' để nó bước ra',x,362);g.restore()}
// ---- kỷ lục hạ boss cho Hồ sơ boss ----
function record(id,sec){const r=SV.meta.boss||(SV.meta.boss={}),x=r[id]||(r[id]={n:0,best:0});x.n++;if(sec>0&&(!x.best||sec<x.best))x.best=Math.round(sec);save()}
return{open,progress,levelOf,vorathOpen,boss,next,omen,drawOmen,record,hard3,won}})();

// xem lại màn xuất hiện của boss cuối (nút trong Hồ sơ boss, sau khi đã hạ nó)
function xemVorath(){playing=false;setTimeout(()=>{TEST={run:'preview',phase:1};MENU.hide();start(1,'ultra')},60)}
