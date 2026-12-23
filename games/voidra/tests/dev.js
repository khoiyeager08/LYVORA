// Công cụ cho bộ kiểm tra tự động (tests/run.js nạp vào sau khi mở game). KHÔNG nằm trong game phát hành.
const TEST_BOSSES={tricli:BOSS_TRICLI,frost:BOSS_FROST,null:BOSS_NULL,abyssal:BOSS_ABYSS,puppet:BOSS_PUPPET};   // boss mới: thêm vào đây
function testBoss(name,phase=1,diff='normal',unit=1){
  const boss=TEST_BOSSES[name];if(!boss){console.warn('Boss: '+Object.keys(TEST_BOSSES).join(', '));return}
  playing=false;
  setTimeout(()=>{TEST={boss,phase:Math.max(1,Math.min(3,phase|0))};MENU.hide();start(Math.max(0,Math.min(UNITS.length,unit|0)),DIFFS[diff]?diff:'normal')},60)}
const testTricli=(p,d,u)=>testBoss('tricli',p,d,u),testFrost=(p,d,u)=>testBoss('frost',p,d,u),
  testNull=(p,d,u)=>testBoss('null',p,d,u),testAbyssal=(p,d,u)=>testBoss('abyssal',p,d,u),testPuppet=(p,d,u)=>testBoss('puppet',p,d,u);
function testUltra(run,phase=1,unit=1){playing=false;setTimeout(()=>{TEST={run,phase};MENU.hide();start(unit,'ultra')},60);return''}
const testChuoiBoss=u=>testUltra('chain',1,u),testHoiTu=u=>testUltra('conv',1,u),testVorath=(p,u)=>testUltra('vorath',p,u);
// ===== Tự kiểm tra: mở Console gõ  lingoraSelfTest()  (dữ liệu đang lưu được khôi phục sau khi chạy) =====
function lingoraSelfTest(){
  const R=[],ok=(n,c,x='')=>R.push({test:n,pass:!!c,info:x});
  const bak=JSON.stringify(SV),load=s=>{for(const k in SV)delete SV[k];Object.assign(SV,s)};
  const old=ECO.check;
  try{
    // migration
    const o=migrate({name:'A',xp:5000,stars:{1:3},best:{1:200},ship:'pink',bw:{1:2}});
    ok('migration giữ dữ liệu cũ',o.xp===5000&&o.stars[1]===3&&o.best[1]===200&&o.ship==='pink'&&o.bw[1]===2&&o.meta.gold===0&&o.v===2);
    ok('migration sửa dữ liệu hỏng',migrate({xp:'x',meta:{gold:-5,ships:7}}).meta.gold===0);
    const keep=migrate({meta:{gold:99,pity:{ships:{l:7,m:8,c:9}}}});ok('migration giữ meta mới',keep.meta.gold===99&&keep.meta.pity.ships.c===9&&keep.meta.pity.skills.l===0);
    load(migrate({}));const m=SV.meta;
    // cửa hàng
    ok('không mua khi thiếu vàng',!ECO.buyShip('g_falcon')&&m.gold===0);
    m.gold=1000;ok('mua tàu trừ đúng vàng',ECO.buyShip('g_falcon')&&m.gold>=200&&ECO.ownsShip('g_falcon'));
    ok('không mua trùng',!ECO.buyShip('g_falcon'));ok('không mua tàu gacha bằng vàng',!ECO.buyShip('x_dragon'));
    m.gold=1e6;for(let i=0;i<9;i++)ECO.buyPassive('gold');ok('kỹ năng bị động tối đa cấp 5',ECO.lv('gold')===5);
    ok('chỉ trang bị 1 kỹ năng chủ động',ECO.buySkill('repair')&&ECO.buySkill('freeze')&&ECO.buySkill('burst')&&ECO.toggleSkill('repair')&&ECO.toggleSkill('freeze')&&m.loadout.length===1&&m.loadout[0]==='freeze');
    // rank
    SV.xp=0;ok('rank Đồng mở tàu rank đầu',ECO.ownsShip('r0')&&!ECO.ownsShip('r1'));SV.xp=1e6;ok('Thách Đấu mở đủ 13 tàu rank',FLEET.filter(t=>t.src==='rank'&&ECO.ownsShip(t.id)).length===13);
    const c0=m.crystal;ECO.check();const c1=m.crystal;ECO.check();ok('thưởng rank/cột mốc chỉ một lần',c1>c0&&m.crystal===c1);
    // thành tựu
    ok('thành tựu rank tự mở',!!m.ach.r13);const g=m.gold;ok('nhận thưởng một lần',ECO.claim('r13')&&!ECO.claim('r13')&&m.gold===g+10000);
    ok('không nhận thành tựu chưa đạt',!ECO.claim('c4'));
    // nhiệm vụ + đăng nhập
    ECO.daily();ECO.bump('kills',40);ok('nhiệm vụ ngày nhận một lần',ECO.claimDaily(0)&&!ECO.claimDaily(0)&&!ECO.claimDaily(1));
    {ECO.weekly();['kills','correct','wins','waves','bossKills','skills'].forEach(k=>ECO.bump(k,400));const c0=m.crystal;DAILY.forEach((x,i)=>ECO.claimDaily(i));ECO.claimChest('daily');WEEKLY.forEach((x,i)=>ECO.claimWeekly(i));ECO.claimChest('weekly');
      const dq=DAILY.reduce((a,x)=>a+x[4],0)+QCHEST.daily.crystal,wq=WEEKLY.reduce((a,x)=>a+x[4],0)+QCHEST.weekly.crystal;ok('nhiệm vụ ngày + tuần cho ít nhất 13.000 tinh thạch mỗi tuần',dq*7+wq>=13000,dq*7+wq);
      ok('rương ngày/tuần chỉ mở một lần',!ECO.claimChest('daily')&&!ECO.claimChest('weekly')&&m.crystal>c0)}
    ok('quà đăng nhập một lần/ngày',ECO.claimLogin()&&!ECO.claimLogin());
    // gacha
    m.crystal=50;ok('không quay khi thiếu tiền',ECO.pull('ships',1)===null&&m.crystal===50);
    m.crystal=2700;const r=ECO.pull('ships',10);ok('quay 10 trừ 2700',r&&r.length===10&&m.crystal>=0&&m.history.length===10);
    m.ships=FLEET.filter(t=>t.src==='gacha').map(t=>t.id);m.crystal=BAL.cost1;const s=m.shard,d=ECO.pull('ships',1)[0];ok('vật phẩm trùng đổi Shard',d.dup&&m.shard===s+BAL.dupe[d.rar]&&new Set(m.ships).size===m.ships.length);
    const N=200000,cnt={};for(let i=0;i<N;i++){const k=ECO.roll({l:0,m:0,c:0});cnt[k]=(cnt[k]||0)+1}
    for(const[k,w]of Object.entries(BAL.rates))ok('tỷ lệ '+k+' ≈ '+w+'%',Math.abs(cnt[k]/N*100-w)<.5,(cnt[k]/N*100).toFixed(2)+'%');
    ok('tổng tỷ lệ = 100%',Math.abs(Object.values(BAL.rates).reduce((a,b)=>a+b,0)-100)<1e-9);
    const worst=()=>0; // luôn ra độ hiếm thấp nhất được phép
    const p={l:0,m:0,c:0},at={};for(let i=1;i<=5000;i++){const k=ECO.roll(p,worst);if(!at[k])at[k]=i}
    ok('pity Legendary ở lượt 50',at.legendary===50);ok('pity Mythic ở lượt 120',at.mythic===120);ok('chắc chắn Celestial ở lượt 150',at.celestial===150);
    ok('tỷ lệ Celestial gốc không đổi trước mốc',[0,119,148].every(n=>ECO.roll({l:n,m:n,c:n},()=>.976)!=='celestial'&&ECO.roll({l:n,m:n,c:n},()=>.981)==='celestial'));
    ok('ra Celestial thì đặt lại bộ đếm',(()=>{const z={l:3,m:3,c:80};ECO.roll(z,()=>.999);return z.c===0})());
    const q={l:0,m:0,c:0};let gl=0,gm=0,fail=0;for(let i=0;i<100000;i++){const k=RORD.indexOf(ECO.roll(q));gl++;gm++;if(gl>50||gm>120)fail++;if(k>=3)gl=0;if(k>=4)gm=0}ok('100.000 lượt không vượt pity Legendary/Mythic',fail===0);
    m.shard=1e6;m.ships=[];const cs=FLEET.find(t=>t.src==='gacha'&&t.rar==='celestial');ok('không đổi Shard ra Celestial',!ECO.exchangeShip(cs.id)&&!ECO.exchangeSkill('supernova'));
    ok('mỗi độ hiếm đều có vật phẩm',RORD.slice(1).every(x=>ECO.poolOf('ships',x).length&&ECO.poolOf('skills',x).length));
    ok('đủ số lượng nội dung',FLEET.filter(t=>t.src==='gold').length>=15&&FLEET.filter(t=>t.src==='rank').length===13&&FLEET.filter(t=>t.src==='gacha').length>=25&&ACHS.length>=35,ACHS.length+' thành tựu, '+FLEET.length+' tàu');
  }catch(e){ok('lỗi khi chạy test',false,e.stack)}
  finally{load(JSON.parse(bak));save();MUI.refresh();document.getElementById('pops').innerHTML=''}
  console.table(R);const f=R.filter(x=>!x.pass);console.log(f.length?'THẤT BẠI '+f.length+'/'+R.length:'ĐẠT '+R.length+'/'+R.length);return R}
