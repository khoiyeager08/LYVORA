// ===== Lưu trữ có version, ví tiền, cửa hàng, gacha, thành tựu, nhiệm vụ =====
const SAVE_KEY='lingora_game_demo',SAVE_V=2;
const isObj=o=>o&&typeof o==='object'&&!Array.isArray(o);
const num=(x,d=0)=>Number.isFinite(x)&&x>=0?x:d;
const newMeta=()=>({gold:0,crystal:0,shard:0,ships:[],skills:{shield:1},loadout:['shield'],passive:{},items:{},armed:{},ach:{},stats:{},sets:{units:[],bosses:[],firstBoss:[]},history:[],pity:{ships:{l:0,m:0,c:0},skills:{l:0,m:0,c:0}},rankPaid:0,miles:{},daily:null,weekly:null,login:'',bossDay:{d:'',n:0}});
// Chuyển dữ liệu cũ sang schema mới: GIỮ mọi trường cũ (xp, stars, best, ship, name, bw…), chỉ bổ sung phần thiếu.
function migrate(old){
  const s=isObj(old)?old:{};
  s.name=typeof s.name==='string'?s.name:'';s.xp=num(s.xp);
  if(!isObj(s.stars))s.stars={};if(!isObj(s.best))s.best={};if(typeof s.ship!=='string')s.ship='yellow';
  const d=newMeta(),m=isObj(s.meta)?s.meta:{};
  for(const k in d){const v=m[k];
    if(v===undefined||v===null)m[k]=d[k];
    else if(typeof d[k]==='number')m[k]=num(v,d[k]);
    else if(Array.isArray(d[k])){if(!Array.isArray(v))m[k]=d[k]}
    else if(isObj(d[k])){if(!isObj(v))m[k]=d[k];else for(const j in d[k])if(v[j]===undefined)v[j]=d[k][j]}}
  if(!m.skills.shield)m.skills.shield=1;
  m.loadout=m.loadout.filter(id=>SKILLBY[id]&&m.skills[id]).slice(0,1);
  s.meta=m;s.v=SAVE_V;return s}

const ECO=(()=>{
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const M=()=>SV.meta;
const rank=()=>rankOf(SV.xp);
const ownsShip=id=>{const t=SHIPBY[id];if(!t)return false;if(t.src==='xp')return SV.xp>=t.xp;if(t.src==='rank')return rank()>=t.rank;return M().ships.includes(id)};
const ownedShips=()=>FLEET.filter(t=>ownsShip(t.id));
const lv=id=>M().passive[id]||0;
const pay=(cur,n)=>{if(!(n>=0)||M()[cur]<n)return false;M()[cur]-=n;return true};
const stat=(k)=>{
  if(k==='rank')return rank();if(k==='owned')return ownedShips().length;
  if(k==='ultraOpen')return UNITS.filter((u,i)=>ULTRA.hard3(i+1)).length;if(k==='vorUnits')return(M().sets.vor||[]).filter(m=>LEVELS.of(m)===0).length;
  if(k==='unitsDistinct')return M().sets.units.length;if(k==='bossTypes')return M().sets.bosses.length;
  if(k==='gLegend'||k==='gMythic'){const min=RORD.indexOf(k==='gLegend'?'legendary':'mythic');return M().ships.filter(id=>SHIPBY[id]&&SHIPBY[id].src==='gacha'&&RORD.indexOf(SHIPBY[id].rar)>=min).length}
  return M().stats[k]||0};
const bump=(k,n=1)=>{M().stats[k]=(M().stats[k]||0)+n};
const peak=(k,v)=>{if(v>(M().stats[k]||0))M().stats[k]=v};
let notify=()=>{};
// Mở khoá thành tựu + trả thưởng rank/cột mốc (mỗi thứ đúng một lần)
function check(){
  let ch=false;const m=M();
  for(const a of ACHS){if(!m.ach[a.id]&&stat(a.stat)>=a.goal){m.ach[a.id]={at:Date.now(),claimed:false};ch=true;notify('ach',a)}}
  const r=rank();
  while(m.rankPaid<r){m.rankPaid++;m.crystal+=BAL.rankCrystal;ch=true;notify('msg','Rank '+RANKS[m.rankPaid][0]+': nhận phi thuyền rank và +'+BAL.rankCrystal+' 💎')}
  for(const[s,g,c]of BAL.milestones){const key=s+g;if(!m.miles[key]&&stat(s)>=g){m.miles[key]=1;m.crystal+=c;ch=true;notify('msg','Cột mốc tiến trình: +'+c+' 💎')}}
  if(ch)save();return ch}
function claim(id){const a=ACHS.find(x=>x.id===id),s=a&&M().ach[id];if(!s||s.claimed)return false;s.claimed=true;M().gold+=a.gold;M().crystal+=a.crystal;save();return true}
// ---- nhiệm vụ ngày / tuần + rương hoàn thành + quà đăng nhập ----
const weekId=()=>{const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};   // ngày thứ Hai của tuần
const LISTS={daily:[DAILY,today,'d'],weekly:[WEEKLY,weekId,'w']};
function quests(kind){const m=M(),[list,key,f]=LISTS[kind],id=key();
  if(!m[kind]||m[kind][f]<id)m[kind]={[f]:id,base:list.map(x=>m.stats[x[0]]||0),done:{}};
  const q=m[kind];list.forEach((x,i)=>{if(!Number.isFinite(q.base[i]))q.base[i]=m.stats[x[0]]||0});   // nhiệm vụ mới thêm: tính từ bây giờ
  return list.map(([k,goal,n,gold,crystal],i)=>({i,n,goal,gold,crystal,p:Math.max(0,Math.min(goal,(m.stats[k]||0)-q.base[i])),claimed:!!q.done[i]}))}
const daily=()=>quests('daily'),weekly=()=>quests('weekly');
function claimQuest(kind,i){const q=quests(kind)[i];if(!q||q.claimed||q.p<q.goal)return false;M()[kind].done[i]=1;M().gold+=q.gold;M().crystal+=q.crystal;save();return true}
const claimDaily=i=>claimQuest('daily',i),claimWeekly=i=>claimQuest('weekly',i);
function chest(kind){const q=quests(kind);return{...QCHEST[kind],n:q.filter(x=>x.claimed).length,all:q.length,claimed:!!M()[kind].chest}}
function claimChest(kind){const c=chest(kind);if(c.claimed||c.n<c.all)return false;M()[kind].chest=1;M().gold+=c.gold;M().crystal+=c.crystal;save();return true}
// số phần thưởng nhiệm vụ đang chờ nhận
const questReady=()=>['daily','weekly'].reduce((a,k)=>{const q=quests(k),c=chest(k);return a+q.filter(x=>!x.claimed&&x.p>=x.goal).length+(!c.claimed&&c.n>=c.all?1:0)},0);
const crystalBonus=n=>Math.round(n*(1+.05*lv('crystal')));
function claimLogin(){const m=M(),d=today();if(m.login&&m.login>=d)return false;m.login=d;const c=crystalBonus(BAL.login.crystal);m.gold+=BAL.login.gold;m.crystal+=c;save();return{gold:BAL.login.gold,crystal:c}}
// ---- cửa hàng ----
function buyShip(id){const t=SHIPBY[id];if(!t||t.src!=='gold'||ownsShip(id)||!pay('gold',t.price))return false;M().ships.push(id);check();save();return true}
function exchangeShip(id){const t=SHIPBY[id];if(!t||t.src!=='gacha'||!BAL.exchange[t.rar]||ownsShip(id)||!pay('shard',BAL.exchange[t.rar]))return false;M().ships.push(id);check();save();return true}
function exchangeSkill(id){const s=SKILLBY[id];if(!s||!s.gacha||!BAL.exchange[s.rar]||M().skills[id]||!pay('shard',BAL.exchange[s.rar]))return false;M().skills[id]=1;save();return true}
function equipShip(id){if(!ownsShip(id))return false;SV.ship=id;save();return true}
function buyPassive(id){const l=lv(id);if(!PASSIVES.some(p=>p.id===id)||l>=PCOST.length||!pay('gold',PCOST[l]))return false;M().passive[id]=l+1;save();return true}
function buySkill(id){const s=SKILLBY[id];if(!s||s.gacha||M().skills[id]||!pay('gold',s.price))return false;M().skills[id]=1;save();return true}
const upCost=s=>{const l=M().skills[s.id]||0;if(!l||l>=3)return null;return s.gacha?{cur:'shard',n:Math.round(BAL.upBase[s.rar]*.6*l)}:{cur:'gold',n:Math.max(1000,s.price)*l}};
function upSkill(id){const s=SKILLBY[id],c=s&&upCost(s);if(!c||!pay(c.cur,c.n))return false;M().skills[id]++;save();return true}
function toggleSkill(id){const l=M().loadout,i=l.indexOf(id);if(i>=0)l.splice(i,1);else{if(!M().skills[id])return false;l.splice(0,l.length,id)}save();return true}
function buyItem(id){const it=ITEMS.find(x=>x.id===id);if(!it||(M().items[id]||0)>=9||!pay('gold',it.price))return false;M().items[id]=(M().items[id]||0)+1;save();return true}
function armItem(id){M().armed[id]=!M().armed[id]&&(M().items[id]||0)>0;save()}
// ---- gacha (roll thuần: không đụng dữ liệu lưu, dùng được để test) ----
// Celestial: tỷ lệ gốc, hoặc chắc chắn ở lượt thứ BAL.pity.celestial kể từ lần ra gần nhất.
// Bảo hiểm Legendary / Mythic chỉ nâng tối đa tới Mythic.
function roll(p,rnd=Math.random){
  const u=rnd(),cut=1-BAL.rates.celestial/100;let rar='celestial';
  if(u<cut&&(p.c||0)+1<BAL.pity.celestial){
    let min=null;if(p.m+1>=BAL.pity.mythic)min='mythic';else if(p.l+1>=BAL.pity.legendary)min='legendary';
    const pool=Object.entries(BAL.rates).filter(([k])=>k!=='celestial'&&(!min||RORD.indexOf(k)>=RORD.indexOf(min)));
    let x=u/cut*pool.reduce((a,e)=>a+e[1],0);rar=pool[pool.length-1][0];
    for(const[k,w]of pool){if(x<w){rar=k;break}x-=w}}
  const i=RORD.indexOf(rar);
  p.l=i>=RORD.indexOf('legendary')?0:p.l+1;p.m=i>=RORD.indexOf('mythic')?0:p.m+1;p.c=rar==='celestial'?0:(p.c||0)+1;
  return rar}
const poolOf=(banner,rar)=>banner==='ships'?FLEET.filter(t=>t.src==='gacha'&&t.rar===rar):SKILLS.filter(s=>s.gacha&&s.rar===rar);
function pull(banner,n,rnd=Math.random){
  if(banner!=='ships'&&banner!=='skills')return null;if(n!==1&&n!==10)return null;
  if(!pay('crystal',n===10?BAL.cost10:BAL.cost1))return null;
  const m=M(),out=[];
  for(let i=0;i<n;i++){
    const rar=roll(m.pity[banner],rnd),pool=poolOf(banner,rar),it=pool[Math.floor(rnd()*pool.length)];
    const dup=banner==='ships'?m.ships.includes(it.id):!!m.skills[it.id];
    if(dup)m.shard+=BAL.dupe[rar];else if(banner==='ships')m.ships.push(it.id);else m.skills[it.id]=1;
    const r={b:banner,id:it.id,n:it.n,rar,dup,shard:dup?BAL.dupe[rar]:0,at:Date.now()};out.push(r);m.history.unshift(r)}
  m.history.length=Math.min(m.history.length,200);bump('pulls',n);save();check();return out}
return{today,rank,ownsShip,ownedShips,lv,stat,bump,peak,check,claim,daily,claimDaily,claimLogin,crystalBonus,weekly,claimWeekly,chest,claimChest,questReady,buyShip,exchangeShip,exchangeSkill,equipShip,buyPassive,buySkill,upCost,upSkill,toggleSkill,buyItem,armItem,roll,poolOf,pull,set notify(f){notify=f}}})();
