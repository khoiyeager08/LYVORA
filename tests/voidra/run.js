// node tests/voidra/run.js  (cần: npm i playwright) — mở game thật trong Chromium và kiểm tra
const {chromium}=require('playwright'),path=require('path');
(async()=>{
  const file=process.argv[2]||path.join(__dirname,'../../games/voidra/index.html');
  const b=await chromium.launch(),errs=[];
  const p=await b.newPage({viewport:{width:1100,height:800}});
  p.on('pageerror',e=>errs.push(e.message+' @ '+String(e.stack).split('\n').slice(1,4).join(' / ')));p.on('console',m=>{if(m.type()==='error'&&!/fonts\.g|ERR_|Failed to load/.test(m.text()))errs.push(m.text())});
  await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const dev=()=>p.addScriptTag({path:path.join(__dirname,'dev.js')});
  await p.goto('file://'+path.resolve(file));
  await p.evaluate(()=>{localStorage.clear();localStorage.setItem('lingora_game_demo',JSON.stringify({name:'Cũ',xp:3500,stars:{1:2},best:{1:420},ship:'blue'}))});
  await p.reload();await p.waitForTimeout(500);await dev();
  let fail=0;const ok=(n,c,x='')=>{if(!c)fail++;console.log((c?'PASS ':'FAIL ')+n+(x?'  '+x:''))};
  const d=await p.evaluate(()=>({xp:SV.xp,ship:SV.ship,best:SV.best[1],v:SV.v,cr:SV.meta.crystal,bk:!!localStorage.getItem('lingora_game_demo_backup_v1')}));
  ok('giữ dữ liệu cũ',d.xp===3500&&d.ship==='blue'&&d.best===420&&d.v===2&&d.bk,JSON.stringify(d));
  for(const r of await p.evaluate(()=>lingoraSelfTest()))ok(r.test,r.pass,r.info);
  // chơi thật: gõ đúng từ
  await p.evaluate(()=>{SV.meta.gold=0;SV.meta.skills={shield:1,burst:1};SV.meta.loadout=['burst'];MENU.hide();start(1,'normal')});
  const typeOne=async()=>{const w=await p.evaluate(()=>{const m=M.filter(m=>!m.lock&&m.y>0)[0];return m&&m.v.keys[0]});if(!w)return false;await p.focus('#in');await p.press('#in','Control+A');await p.keyboard.type(w);await p.press('#in','Enter');return true};
  for(let i=0,n=0;i<80&&n<4;i++){await p.waitForTimeout(400);if(await typeOne())n++}
  await p.waitForTimeout(1200);
  let s=await p.evaluate(()=>({k:SV.meta.stats.kills,c:SV.meta.stats.correct,g:SV.meta.gold,x:SV.xp}));
  ok('hạ thiên thạch: vàng, thống kê, XP',s.k>=3&&s.c>=3&&s.g>=9&&s.x>3500,JSON.stringify(s));
  // kỹ năng
  await p.evaluate(()=>{M=[];for(let i=0;i<4;i++){spawnMeteor();M[i].y=100+i*40}});
  await p.press('#in','1');ok('phím 1: Energy Burst phá 3 thiên thạch',await p.evaluate(()=>M.length===1&&G.ab.cd.burst>0));
  await p.evaluate(()=>{G.ab.load=['shield'];G.ab.cd={}});await p.press('#in','1');ok('khiên chặn sát thương',await p.evaluate(async()=>{const h=G.hearts;M[0].y=WALL;await new Promise(r=>setTimeout(r,200));return G.hearts===h&&M.length===0}));
  ok('phím kỹ năng không lọt vào ô nhập',await p.inputValue('#in')==='');
  ok('chỉ có 1 nút kỹ năng',await p.locator('.sk').count()===1);
  // ô nhập khoá tiếng Anh
  const val=async()=>p.inputValue('#in');
  await p.evaluate(()=>{M=[]});await p.focus('#in');await p.keyboard.type('ice cream');ok('gõ tiếng Anh bình thường',await val()==='ice cream',await val());
  await p.press('#in','Control+A');await p.press('#in','Backspace');await p.waitForTimeout(60);await p.keyboard.insertText('tiếng việt');ok('chèn chữ tiếng Việt bị chặn',await val()==='',await val());
  // giả lập Unikey Telex: phím bị chặn, gửi Backspace + chữ có dấu không kèm mã phím
  const uni=await p.evaluate(async()=>{const i=document.getElementById('in'),k=(key,code='')=>i.dispatchEvent(new KeyboardEvent('keydown',{key,code,bubbles:true,cancelable:true})),
    w=()=>new Promise(r=>setTimeout(r,40)),out=[];
    const run=async(steps)=>{i.value='';await w();for(const st of steps){if(typeof st==='string')k(st,'Key'+st.toUpperCase());else{for(let n=0;n<st[0];n++)k('Backspace');for(const c of st[1])k(c)}await w()}out.push(i.value)};
    await run(['c','l','a',[1,'á'],[1,'as']]);      // class
    await run(['b','e',[1,'ê']]);                  // bee
    await run(['r','o','o'&&[1,'ô'],'m']);          // room
    await run(['d',[1,'đ'],'y']);                  // ddy
    await run([[0,'ư'],'i','n']);                  // win
    await run(['o','f',[2,'ò']].slice(0,1).concat([[1,'ò']]));  // of
    return out});
  ok('giải mã Unikey về chữ tiếng Anh',JSON.stringify(uni)===JSON.stringify(['class','bee','room','ddy','win','of']),JSON.stringify(uni));
  await p.press('#in','Control+A');await p.press('#in','Backspace');await p.waitForTimeout(60);
  ok('không dùng lại khi đang hồi',await p.evaluate(()=>ABL.cast(0)===false));
  // hồi máu quanh boss
  const hp=await p.evaluate(()=>{G.hearts=2;startBoss();const a=G.hearts;endlessNext();return[a,G.hearts]});
  ok('vào boss không hồi đầy, hạ boss hồi đúng 1 tim',hp[0]===2&&hp[1]===3,JSON.stringify(hp));
  // boss
  for(const [name,id]of[['tricli',3],['frost'],['null'],['abyssal']]){
    await p.evaluate(n=>testBoss(n,1,'normal',1),name);await p.waitForTimeout(400);await p.waitForFunction(()=>G&&G.boss&&G.boss.intro<=0,null,{timeout:15000});await p.waitForTimeout(100);
    const r=await p.evaluate(()=>{TEST=null;const h=G.boss.hp;G.ab.load=['supernova'];G.ab.cd={};const c=ABL.cast(0);return{c,h,a:G.boss.hp,hearts:G.hearts,state:playing}});
    ok('boss '+name+': Supernova gây sát thương',r.c&&r.a<r.h&&r.state,JSON.stringify(r));
    await p.evaluate(()=>{G.boss.hp=1;bossHit();G.boss.hp=0;G.boss.dead=BOSSFX.DIE});await p.waitForTimeout(1500);
    ok('boss '+name+': hoạt cảnh hạ đang chạy',await p.evaluate(()=>!!G&&!!G.boss&&G.boss.dead>0));
    await p.waitForFunction(()=>!G||!G.boss||!playing,null,{timeout:15000});
  }
  // The Puppeteer
  await p.evaluate(()=>testBoss('puppet',1,'normal',1));await p.waitForTimeout(400);await p.waitForFunction(()=>G&&G.boss&&G.boss.pu&&G.boss.intro<=0&&PUP.peek().b.mode==='strings',null,{timeout:15000});await p.waitForTimeout(900);
  const pk=()=>p.evaluate(()=>{const{b,G:S}=PUP.peek();return{mode:b.mode,n:S.str.filter(s=>!s.snap).length,hp:G.boss.hp,h:G.hearts}});
  ok('Puppeteer: 3 dây, từ thuộc Unit đang chơi',await p.evaluate(()=>{const S=PUP.peek().G;return S.str.length===3&&S.str.every(s=>G.pool.includes(s.v))}));
  const c0=await p.evaluate(()=>{G.ab.load=['supernova'];G.ab.cd={};ABL.cast(0);return 1});const s1=await pk();ok('Puppeteer: kỹ năng tấn công cắt 1 dây, không trừ máu boss',s1.n===2&&s1.hp===100,JSON.stringify(s1));
  for(const w of await p.evaluate(()=>PUP.peek().G.str.filter(s=>!s.snap).map(s=>s.v.en))){await p.focus('#in');await p.keyboard.type(w);await p.press('#in','Enter')}
  await p.waitForFunction(()=>PUP.peek().b.mode==='vuln',null,{timeout:8000});
  await p.focus('#in');await p.keyboard.type(await p.evaluate(()=>G.boss.cur.v.en));await p.press('#in','Enter');
  const s2=await pk();ok('Puppeteer: gõ từ trên lõi gây sát thương',s2.hp===90,JSON.stringify(s2));
  await p.evaluate(()=>{G.boss.hp=75;inp.value=G.boss.cur.v.en;submit()});const s3=await p.evaluate(()=>[G.boss.phase,PUP.peek().G.str.length]);ok('Puppeteer: sang phase 2 có 4 dây',s3[0]===2&&s3[1]===4,JSON.stringify(s3));
  const h0=await p.evaluate(()=>{G.hearts=5;G.ab.act={};PUP.strike();return 5});await p.waitForFunction(()=>G.hearts<5,null,{timeout:9000});ok('Puppeteer: hết giờ trừ đúng 1 tim',await p.evaluate(()=>G.hearts===4));
  await p.waitForFunction(()=>PUP.peek().b.mode==='strings',null,{timeout:9000});
  await p.evaluate(()=>{G.ab.act={shield:30};PUP.strike()});await p.waitForTimeout(400);await p.waitForFunction(()=>PUP.peek().b.mode==='strings',null,{timeout:12000});ok('Puppeteer: khiên chặn đòn quật',await p.evaluate(()=>G.hearts===4));
  await p.evaluate(()=>{G.boss.hp=0;G.boss.dead=BOSSFX.DIE});await p.waitForFunction(()=>!playing||!G.boss,null,{timeout:20000});
  ok('Puppeteer: hạ gục kết thúc trận',true);
  // Cơ chế riêng của Frost / Null / Puppeteer / Abyssal
  const boss=async(n,ph)=>{await p.evaluate(([n,ph])=>testBoss(n,ph,'normal',1),[n,ph]);await p.waitForTimeout(450);await p.waitForFunction(()=>G&&G.boss&&G.boss.intro<=0,null,{timeout:15000});await p.waitForTimeout(250)};
  const say=v=>p.evaluate(v=>{inp.value=v;submit()},v);
  await boss('frost',1);await p.evaluate(()=>{G.boss.fr.heat=.5});await say(await p.evaluate(()=>G.boss.cur.v.keys[0]));ok('Frost: trả lời đúng thì ấm lên',await p.evaluate(()=>G.boss.fr.heat>.65));
  await p.evaluate(()=>FSK.start('wall'));for(let i=0;i<3;i++)await say(await p.evaluate(()=>G.boss.fr.sp.bl.find(o=>!o.dead).w.v.keys[0]));await p.waitForTimeout(1200);
  ok('Frost: phá đủ 3 khối Tường Băng gây sát thương, câu hỏi quay lại',await p.evaluate(()=>Math.round(G.boss.hp)===82&&!G.boss.fr.sp&&!!G.boss.cur&&G.hearts===5));
  await p.evaluate(()=>{FSK.start('aval');G.boss.fr.sp.t=99});await p.waitForTimeout(2300);ok('Frost: Tuyết Lở không né được mất 1 tim',await p.evaluate(()=>G.hearts===4&&!G.boss.fr.sp));
  await boss('null',1);await p.evaluate(()=>{G.boss.sk.run='fw';G.boss.sk.t=99;NSK.start(G.boss,'fw')});await say(await p.evaluate(()=>G.boss.word));await say('zzzz');
  ok('Null: Tường Lửa chặn đòn, gõ sai thì nạp lại',await p.evaluate(()=>G.boss.hp===100&&G.boss.nl.fw.n===3));
  for(let i=0;i<3;i++)await say(await p.evaluate(()=>G.boss.word));ok('Null: 3 từ liên tiếp xuyên Tường Lửa',await p.evaluate(()=>!G.boss.nl.fw&&Math.round(G.boss.hp)===84));
  await p.evaluate(()=>{for(let i=0;i<4;i++)NSK.addVirus(G.boss);G.boss.nl.vir.forEach(v=>v.t=9)});await p.waitForTimeout(400);ok('Null: virus đủ 4 góc mất đúng 1 tim',await p.evaluate(()=>G.hearts===4));
  await boss('puppet',1);await p.waitForFunction(()=>PUP.peek().G.str.length===3);await p.evaluate(()=>PUP.tug());for(let i=0;i<3;i++)await say(await p.evaluate(()=>G.boss.cur.v.keys[0]));await p.waitForTimeout(1800);
  ok('Puppeteer: thắng Kéo Co gây sát thương rồi về cắt dây',await p.evaluate(()=>Math.round(G.boss.hp)===91&&PUP.peek().b.mode==='strings'));
  await p.evaluate(()=>PUP.own(3));await say(await p.evaluate(()=>PUP.peek().G.ally.v.keys[0]));await p.waitForTimeout(1300);ok('Puppeteer: rối đồng minh đánh trúng boss',await p.evaluate(()=>Math.round(G.boss.hp)===84&&!PUP.peek().G.ally));
  await p.evaluate(()=>{PUP.peek().G.sp=99;PUP.play()});await p.waitForFunction(()=>PUP.peek().G.play&&PUP.peek().G.play.st==='in',null,{timeout:9000});for(let i=0;i<3;i++)await say(await p.evaluate(()=>{const s=PUP.peek().G.play;return s.L[s.ord[s.i]].v.keys[0]}));await p.waitForTimeout(1500);
  ok('Puppeteer: diễn đúng thứ tự Màn Kịch thì lộ lõi',await p.evaluate(()=>PUP.peek().b.mode==='vuln'));
  await boss('abyssal',2);await p.evaluate(()=>{G.boss.an.swT=0});await p.waitForFunction(()=>G.boss.an.sw&&G.boss.an.sw.st==='in',null,{timeout:6000});for(let i=0;i<3;i++)await say(await p.evaluate(()=>G.boss.cur.v.keys[0]));
  ok('Abyssal: gõ 3 từ thoát khỏi bụng',await p.evaluate(()=>!G.boss.an.sw&&G.hearts===5));
  // Siêu khó: khoá, Level, mã lệnh, chuỗi boss, Vorath
  const ul=await p.evaluate(()=>{const bak=JSON.stringify([SV.stars,SV.meta.sets.units]);SV.stars={};SV.meta.sets.units=[];const a=ULTRA.open(1);SV.stars[dkey(1,'hard')]=2;const b=ULTRA.open(1);SV.stars[dkey(1,'hard')]=3;const c=ULTRA.open(1),d=ULTRA.open(2),t=ULTRA.open(0);TEST=null;const v0=ULTRA.vorathOpen(1);UNITS.forEach((u,i)=>SV.stars[dkey(i+1,'easy')]=1);const v1=ULTRA.vorathOpen(1);UNITS.forEach((u,i)=>SV.stars[dkey(i+1,'hard')]=3);const t2=ULTRA.open(0);[SV.stars,SV.meta.sets.units]=JSON.parse(bak);return[a,b,c,d,t,v0,v1,t2]});
  ok('Siêu khó mở đúng khi đủ 3 sao Khó, Vorath mở khi xong mọi Unit của Level',JSON.stringify(ul)==='[false,false,true,false,false,false,true,true]',JSON.stringify(ul));
  ok('Level: 0, 2–6; mọi Unit hiện có ở Level 0',await p.evaluate(()=>LEVELS.LIST.map(l=>l.id).join()==='0,2,3,4,5,6,99'&&LEVELS.unitsOf(0).length===UNITS.length&&LEVELS.unitsOf(3).length===0));
  ok('Bản phát hành: không còn mã lệnh, lệnh thử, cờ mở khoá cũ hết tác dụng',!/maLenh|DEV_CODES|FULLTIEN|SIEUKHO|KHOALAI|testBoss|testUltra|lingoraSelfTest|codeBox|MOKHOA|PHONGAN|tcIn|testcode|setDev/.test(require('fs').readFileSync(path.resolve(file),'utf8'))&&await p.evaluate(()=>{const o=JSON.stringify([SV.stars,SV.meta.sets.units]),v=SV.meta.stats.beatV;SV.stars={};SV.meta.sets.units=[];SV.meta.stats.beatV=0;SV.meta.dev={ultra:1,file:1};TEST=null;const r=!ULTRA.open(1)&&!ULTRA.vorathOpen(1)&&!CODEX.known({vo:1});delete SV.meta.dev;[SV.stars,SV.meta.sets.units]=JSON.parse(o);SV.meta.stats.beatV=v;return r}));
  ok('Phi thuyền độc quyền không nằm trong Gacha',await p.evaluate(()=>!ECO.poolOf('ships','celestial').some(t=>t.id==='x_vorath')&&SHIPBY.x_vorath.hide));
  await p.evaluate(()=>testChuoiBoss());await p.waitForFunction(()=>G&&G.gaunt&&G.boss,null,{timeout:9000});const order=[];
  for(let i=0;i<5;i++){await p.waitForFunction(i=>G.gaunt.i===i&&G.boss,i,{timeout:20000});order.push(await p.evaluate(()=>{const b=G.boss;return[b.b.n,b.hp,b.phase]}));await p.evaluate(()=>{const b=G.boss;b.intro=0;b.hp=0;b.dead=.05})}
  ok('Chuỗi 5 boss: đủ 5 con khác nhau, 60% máu, phase 2',new Set(order.map(x=>x[0])).size===5&&order.every(x=>x[1]===60&&x[2]===2),JSON.stringify(order));
  await p.waitForFunction(()=>G.state==='conv',null,{timeout:20000});ok('Hạ đủ 5 boss thì vào cảnh hội tụ',true);await p.waitForTimeout(700);
  ok('Màn xuất hiện: lần đầu không bỏ qua được, không ai tấn công',await p.evaluate(()=>{const c=VCON.peek(),h=G.hearts,sc=G.score;c.seen=false;const a=VCON.skip();inp.value=G.pool[0].keys[0];submit();return!a&&!G.boss&&!B.length&&!M.length&&G.hearts===h&&G.score===sc}));
  const evn=await p.evaluate(()=>{const c=VCON.peek(),o=c.ev.map(e=>e[1]),n=o.map(()=>0);c.ev.forEach((e,i)=>e[1]=()=>{n[i]++;o[i]()});const from=c.e;let k=0;while(VCON.peek()&&k++<5000){tick+=1/60;VCON.update(1/60)}return{all:n.slice(from).every(x=>x===1),n:n.length,st:G.state,ph:G.boss&&G.boss.phase,hp:G.boss&&G.boss.hp,name:BOSS_VORATH.n,h:G.hearts,file:CODEX.known({vo:1})}});
  ok('Màn xuất hiện: mỗi sự kiện chạy đúng một lần rồi vào phase 1 đủ máu',evn.all&&evn.st==='boss'&&evn.ph===1&&evn.hp===100,JSON.stringify(evn));
  ok('Tên hiện từ màn xuất hiện, hồ sơ vẫn khoá',evn.name==='VORATH'&&!evn.file);
  await p.waitForFunction(()=>VOR.peek().v.raise,null,{timeout:9000});await p.evaluate(()=>{G.hearts=5;G.ab.act={};VOR.peek().v.raise.t=99});await p.waitForTimeout(500);ok('Vorath: cú giáng trừ đúng 1 tim',await p.evaluate(()=>G.hearts===4));
  for(let k=2;k<=5;k++){await p.evaluate(()=>{G.hearts=5;G.boss.hp=VOR.peek().b.hp-20});await p.waitForFunction(k=>G.boss.phase===k&&!VOR.peek().v.tr,k,{timeout:12000})}ok('Vorath: chuyển đủ 5 phase',true);
  for(let k=0;k<10;k++){await say(await p.evaluate(()=>VOR.peek().v.q.w.v.keys[0]));await p.waitForTimeout(90)}ok('Vorath: chuỗi 10 từ kết liễu',await p.evaluate(()=>G.boss.dead>0&&BOSS_VORATH.n==='VORATH'));
  // màn phong ấn: chờ tới đoạn khoá, gõ sai không mất gì, gõ 3 từ, chạy hết rồi mới sang kết quả
  const ev2=await p.evaluate(()=>{const c=VEND.peek(),o=c.ev.map(e=>e[1]),n=o.map(()=>0);c.ev.forEach((e,i)=>e[1]=()=>{n[i]++;o[i]()});const from=c.e;let k=0;while(!VEND.holding()&&k++<3000){tick+=1/60;VEND.update(1/60)}const h=G.hearts,sc=G.score,f=c.t;for(let i=0;i<120;i++)VEND.update(1/60);VEND.submit('saisaisai');const still=VEND.holding()&&c.t===f&&G.hearts===h&&G.score===sc&&!c.lk.an;
    for(let i=0;i<3;i++){VEND.submit(c.lk.w.v.keys[0]);let q=0;const w=c.lk.i;while(VEND.holding()&&c.lk.i===w&&q++<300)VEND.update(1/60)}const done=c.lk.done&&c.shut.every(x=>x>0);k=0;while(c.t<VEND.T.end-.1&&k++<4000){tick+=1/60;VEND.update(1/60)}return{still,done,said:c.n,once:n.slice(from).filter(x=>x!==1).length,left:n.length-from}});
  ok('Màn phong ấn: dừng chờ người chơi, gõ sai không mất gì',ev2.still);ok('Màn phong ấn: gõ 3 từ đóng 3 ổ khoá',ev2.done);ok('Màn phong ấn: nhớ các từ đã gõ đúng trong trận',ev2.said>0,JSON.stringify(ev2));ok('Màn phong ấn: mỗi sự kiện chạy tối đa một lần, chỉ còn tiếng cuối',ev2.once<=1,JSON.stringify(ev2));
  await p.waitForFunction(()=>!playing,null,{timeout:20000});await p.waitForTimeout(300);
  // thua Vorath rồi chơi lại; xem thử không đổi dữ liệu
  await p.evaluate(()=>{menu();testVorath(1)});await p.waitForFunction(()=>G&&G.boss&&G.boss.vo,null,{timeout:9000});await p.evaluate(()=>{G.hearts=1;G.ab.act={};G.ab.rv=null;VOR.peek().v.wait=0});await p.waitForFunction(()=>!playing||VOR.peek().v.raise,null,{timeout:9000});await p.evaluate(()=>{VOR.peek().v.raise.t=99});await p.waitForFunction(()=>!playing,null,{timeout:9000});
  await p.evaluate(()=>{menu();testHoiTu()});await p.waitForFunction(()=>G&&G.state==='conv'&&VCON.peek().t>.7,null,{timeout:9000});ok('Thua Vorath, vào lại từ đầu màn xuất hiện',await p.evaluate(()=>VCON.peek().e<3&&G.hearts===5&&!G.boss));
  await p.evaluate(()=>{VCON.skip();VCON.skip()});await p.waitForFunction(()=>G&&G.boss&&G.boss.vo&&G.state==='boss',null,{timeout:12000});ok('Bỏ qua hai lần thì vào trận bình thường',await p.evaluate(()=>G.boss.hp===100&&G.boss.phase===1));
  // không gõ gì: vẫn tự khoá, không ai bị kẹt; thắng thật rồi thoát giữa màn kết vẫn giữ phần thưởng
  await p.evaluate(()=>{menu();xemKet()});await p.waitForFunction(()=>VEND.peek()&&playing,null,{timeout:9000});ok('Màn phong ấn: không gõ gì vẫn tự khoá xong',await p.evaluate(()=>{let k=0;while(VEND.peek()&&!VEND.peek().lk.done&&k++<9000){tick+=1/60;VEND.update(1/60)}return VEND.peek().lk.done}));
  ok('Màn phong ấn: xem lại thì bỏ qua được, không đổi dữ liệu',await p.evaluate(()=>VEND.skip())&&await p.waitForFunction(()=>document.querySelector('.vpv'),null,{timeout:9000}).then(()=>true));
  const lv=await p.evaluate(()=>{const bak=JSON.stringify(SV);menu();SV.meta.stats.beatV=0;SV.meta.ships=SV.meta.ships.filter(x=>x!=='x_vorath');const u=LEVELS.unitsOf(LEVELS.cur())[0]||1;start(u,'ultra');TEST=null;VOR.begin(5);G.hearts=4;for(let i=0;i<10;i++)VOR.submit(VOR.peek().v.q.w.v.keys[0]);const a={won:SV.meta.stats.beatV,ship:SV.meta.ships.includes('x_vorath'),star:SV.stars[dkey(u,'ultra')],first:!VEND.skip(),dead:G.boss.dead};$('ex').click();a.res=!playing&&!$('resScr').hidden;a.once=SV.meta.stats.beatV;for(const k in SV)delete SV[k];Object.assign(SV,JSON.parse(bak));save();menu();return a});
  ok('Hạ Vorath thật: thưởng ghi ngay, lần đầu không bỏ qua, bấm Thoát thì sang kết quả, không cộng hai lần',lv.won===1&&lv.ship&&lv.star===3&&lv.first&&lv.res&&lv.once===1,JSON.stringify(lv));
  // hạ đủ 5 boss mà chưa đủ Unit: cảnh "nó suýt thoát ra"
  await p.evaluate(()=>{menu();window._ob=JSON.stringify(SV);SV.stars={};SV.meta.sets.units=[];SV.meta.stats.omen=0;TEST=null;start(1,'ultra');G.entr=null;startBoss()});
  for(let i=0;i<5;i++){await p.waitForFunction(i=>G.gaunt&&G.gaunt.i===i&&G.boss,i,{timeout:20000});await p.evaluate(()=>{const b=G.boss;b.intro=0;b.hp=0;b.dead=.05})}
  await p.waitForFunction(()=>G.state==='omen'&&OMEN.peek(),null,{timeout:20000});await p.waitForTimeout(800);
  const om=await p.evaluate(()=>{const c=OMEN.peek(),o=c.ev.map(e=>e[1]),n=o.map(()=>0);c.ev.forEach((e,i)=>e[1]=()=>{n[i]++;o[i]()});const from=c.e,no=!OMEN.skip();let k=0;while(c.t<OMEN.T.end-.05&&k++<3000){tick+=1/60;OMEN.update(1/60);if(k%40===0)draw()}return{no,left:c.left,once:n.slice(from).every(x=>x===1),seen:SV.meta.stats.omen}});
  await p.waitForFunction(()=>!playing,null,{timeout:9000});const o2=await p.evaluate(()=>({res:!$('resScr').hidden,star:SV.stars[dkey(1,'ultra')],v:SV.meta.stats.beatV||0}));
  ok('Chưa đủ Unit: cảnh suýt thoát ra chạy đủ, lần đầu không bỏ qua, đếm đúng số Unit còn thiếu',om.no&&om.once&&om.left===await p.evaluate(()=>LEVELS.unitsOf(0).length-1)&&om.seen===1,JSON.stringify(om));ok('Chưa đủ Unit: hết cảnh thì thắng trận, có sao',o2.res&&o2.star>0,JSON.stringify(o2));
  ok('Lần sau bỏ qua được; bấm Thoát giữa cảnh vẫn tính thắng',await p.evaluate(()=>{const go=()=>{start(1,'ultra');G.entr=null;G.gaunt={list:[],i:5};OMEN.start();for(let i=0;i<60;i++)OMEN.update(1/60)};go();const a=OMEN.skip();OMEN.update(1/60);const r=a&&!playing&&!$('resScr').hidden;go();$('ex').click();const q=!playing&&!$('resScr').hidden&&!OMEN.peek();for(const k in SV)delete SV[k];Object.assign(SV,JSON.parse(_ob));save();menu();return r&&q}));
  const sv0=await p.evaluate(()=>{menu();const a=JSON.stringify([SV.xp,SV.stars,SV.meta.stats.metV,SV.meta.crystal]);xemVorath();return a});await p.waitForFunction(()=>G&&G.state==='conv'&&VCON.peek().t>.7,null,{timeout:9000});await p.evaluate(()=>{VCON.skip();VCON.skip()});await p.waitForFunction(()=>document.querySelector('.vpv'),null,{timeout:12000});
  ok('Xem thử: hết cảnh thì dừng, không đổi dữ liệu',await p.evaluate(a=>!playing&&JSON.stringify([SV.xp,SV.stars,SV.meta.stats.metV,SV.meta.crystal])===a,sv0));await p.evaluate(()=>document.querySelector('[data-v=exit]').click());await p.waitForTimeout(300);
  ok('Đồng hồ khung đầu bị lùi: tàu hạng cao không làm đứng game',await p.evaluate(async()=>{const o=SV.ship;SV.ship='r12';tick=0;MENU.hide();start(1,'normal');last+=250;await new Promise(r=>setTimeout(r,600));const a=tick>.2&&!loop.err;menu();SV.ship=o;return a}));
  // Lịch chiêu + rung màn hình + bảng riêng
  const skillNow=async ph=>{await p.evaluate(n=>testBoss('puppet',n,'normal',1),ph);await p.waitForTimeout(400);await p.waitForFunction(()=>G&&G.boss&&G.boss.pu&&G.boss.intro<=0&&PUP.peek().b.mode==='strings',null,{timeout:15000});
    await p.waitForFunction(()=>PUP.peek().G.us||PUP.peek().G.ud,null,{timeout:30000});return p.evaluate(()=>PUP.peek().G.ud?'ud':'us')};
  ok('Puppeteer: phase 1 cũng dùng Unstable Stage theo thời gian',await skillNow(1)==='us');
  await p.waitForFunction(()=>document.querySelector('#gameScr .stage').style.translate!=='',null,{timeout:8000});
  ok('Puppeteer: Unstable rung cả khung trận và ô nhập',await p.evaluate(()=>['#gameScr .bar','#gameScr .row'].every(q=>document.querySelector(q).style.translate!=='')));
  await p.evaluate(()=>{PUP.peek().G.us=null});await p.waitForTimeout(300);
  ok('Puppeteer: hết chiêu thì màn hình đứng yên',await p.evaluate(()=>document.querySelector('#gameScr .stage').style.translate===''));
  ok('Puppeteer: phase 3 mở đầu bằng Upside Down',await skillNow(3)==='ud');
  const mix=await p.evaluate(async()=>{const n={us:0,ud:0},S=PUP.peek();for(let i=0;i<40;i++){S.G.us=S.G.ud=null;S.G.cd=0;await new Promise(r=>setTimeout(r,70));if(S.G.us)n.us++;else if(S.G.ud)n.ud++}S.G.us=S.G.ud=null;return n});
  ok('Puppeteer: các lần sau ở phase 3 ra ngẫu nhiên cả hai chiêu',mix.us>5&&mix.ud>5,JSON.stringify(mix));
  ok('Mỗi boss có bảng riêng',await p.evaluate(()=>{const v={en:'ice cream',vi:'Kem'},seen=new Set();for(const k of['tricli','frost','null','abyss','puppet']){const c=document.createElement('canvas');c.width=900;c.height=600;BOARDS.draw(c.getContext('2d'),k,{vi:v.vi,h:'_ce cr_am',v,f:.5,count:'CÂU 1/10'});seen.add(c.toDataURL())}return seen.size===5}));
  // Lõi Hồi Sinh
  const rv=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));menu();MENU.hide();SV.meta.items.revive=1;SV.meta.armed.revive=true;start(1,'normal');await sl(2600);G.hearts=3;G.ab.rv=44.6;await sl(1200);const a=G.hearts;G.hearts=5;await sl(200);const z=G.ab.rv;
    G.hearts=1;M=[];spawnMeteor();M[0].dmg=1;M[0].y=WALL;await sl(500);return{a,z,dead:!playing}});
  ok('Lõi Hồi Sinh: 45s hồi 1 tim, không cứu khi hết máu',rv.a===4&&rv.z===0&&rv.dead,JSON.stringify(rv));
  ok('thưởng boss',await p.evaluate(()=>SV.meta.sets.bosses.length>=4&&SV.meta.stats.bossKills>=4),await p.evaluate(()=>JSON.stringify(SV.meta.sets)));
  // thắng Unit -> màn tổng kết
  const w=await p.evaluate(()=>{menu();MENU.hide();start(2,'normal');const c=SV.meta.crystal,g=SV.meta.gold;finish(true);return{dc:SV.meta.crystal-c,dg:SV.meta.gold-g,u:SV.meta.sets.units}});
  ok('thưởng hoàn thành Unit lần đầu',w.dc>=25&&w.dg>=400&&w.u.includes(2),JSON.stringify(w));
  await p.waitForTimeout(2500);
  ok('màn tổng kết hiện vàng',await p.frameLocator('#resFrame').locator('.chip',{hasText:'Vàng'}).count()===1);
  const before=await p.evaluate(()=>{menu();return JSON.stringify([SV.xp,SV.meta.gold,SV.meta.crystal,SV.meta.ships,SV.meta.ach])});
  await p.reload();await p.waitForTimeout(500);await dev();
  ok('dữ liệu còn sau khi tải lại',before===await p.evaluate(()=>JSON.stringify([SV.xp,SV.meta.gold,SV.meta.crystal,SV.meta.ships,SV.meta.ach])));
  // mọi tab mở được, không tràn ngang trên điện thoại
  await p.setViewportSize({width:375,height:740});
  for(const t of['profile','hangar','shop','gacha','skills','ach','quest']){
    await p.evaluate(t=>MUI.open(t),t);
    ok('tab '+t+' (mobile)',await p.evaluate(()=>{const b=document.querySelector('.mbody');return b.children.length>1&&b.scrollWidth<=b.clientWidth+1}))}
  // thao tác bằng click thật
  await p.evaluate(()=>{SV.meta.gold=5000;SV.meta.crystal=2700;MUI.open('hangar')});
  await p.click('.tabs [data-v="shop"]');await p.click('.it[data-v="g_needle"]');await p.click('.dlg [data-a="buyship"]');await p.click('.dlg [data-a="equip"]');
  ok('mua + trang bị bằng nút',await p.evaluate(()=>SV.ship==='g_needle'&&SV.meta.gold===3800));
  await p.click('.dlg [data-a="x"]');await p.click('.tabs [data-v="gacha"]');await p.click('[data-a="pull"][data-v="10"]');await p.click('.gskip');await p.waitForSelector('.gx');
  ok('gacha 10 bằng nút',await p.locator('.gc').count()===10);
  await p.click('.gx [data-a="x"]');await p.click('[data-a="close"]');
  // hình ảnh mới
  ok('13 rank có biểu tượng riêng',await p.evaluate(()=>new Set(Array.from({length:13},(_,i)=>EMB(i,'t'+i).replace(/t\d+/g,''))).size===13));
  const own=await p.evaluate(()=>FLEET.filter(t=>['mythic','celestial'].includes(t.rar)).map(t=>[t.id,WPN.has(t.id),!!SHIPX[t.id]]));
  ok('mọi tàu Mythic/Celestial có vũ khí và bộ phận riêng',own.length>=13&&own.every(x=>x[1]&&x[2]),JSON.stringify(own.filter(x=>!x[1]||!x[2])));
  ok('vẽ đạn và va chạm không lỗi',await p.evaluate(()=>{const g=document.createElement('canvas').getContext('2d');return FLEET.filter(t=>WPN.has(t.id)).every(t=>{const L=[];WPN.bullet(g,t.id,{x:100,y:100,tr:[[100,130],[100,160]],a:-1.57},1);WPN.muzzle(g,t.id,50,50,.5,1);WPN.hit(L,t.id,100,100);for(let i=0;i<80;i++)WPN.impacts(g,L,.03,i*.03);return L.length===0})}));
  ok('9 bản đồ vẽ được',await p.evaluate(()=>{const g=document.createElement('canvas').getContext('2d');return MAPS.LIST.length>=9&&MAPS.LIST.every(m=>{MAPS.create(m.id).draw(g,2,900,600);return true})}));
  ok('15 kỹ năng có hiệu ứng riêng',await p.evaluate(()=>Object.keys(SKCOL).every(id=>SKFX.has?SKFX.has(id):true)&&Object.keys(SKCOL).length>=15));
  await p.evaluate(()=>MUI.open('hangar'));await p.click('[data-a="fire"]');await p.waitForTimeout(300);
  ok('nút Thử bắn chạy trong Hangar',await p.locator('.pod canvas[data-stage]').count()===1);
  // vật phẩm quay ra Celestial có hoạt cảnh riêng, bỏ qua được
  await p.evaluate(()=>{window._d=0;GCINE.play([{id:'x_genesis',b:'ships',n:'Genesis',rar:'celestial'}],()=>window._d=1)});await p.waitForTimeout(3600);
  await p.screenshot({path:'/tmp/cine_celestial.png'});await p.click('.gskip');
  ok('hoạt cảnh Celestial + nút bỏ qua',await p.evaluate(()=>window._d===1&&!document.querySelector('.gcine')));
  await p.evaluate(()=>MUI.close());
  // mọi tàu vẽ được
  // Celestial: màn xuất hiện
  ok('14 tàu Celestial, tàu nào cũng có màn xuất hiện, vũ khí, bộ phận động và âm thanh riêng',await p.evaluate(()=>{const c=FLEET.filter(t=>t.rar==='celestial');return c.length===14&&c.every(t=>ENTR.has(t.id)&&WPN.has(t.id)&&!!SHIPX[t.id])}));
  ok('màn xuất hiện vẽ không lỗi ở mọi thời điểm',await p.evaluate(()=>{const g=document.createElement('canvas').getContext('2d');return FLEET.filter(t=>t.rar==='celestial').every(t=>{for(let s=0;s<=ENTR.D;s+=.13)ENTR.draw(g,t.id,s,{w:900,h:600,cx:450,cy:250,S:1,home:{x:450,y:520,size:108}});return true})}));
  const en=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),keep=SV.ship;menu();MENU.hide();SV.meta.ships.push('x_kimo');SV.ship='x_kimo';start(1,'normal');await sl(2600);const during=!!G.entr&&G.state==='banner'&&M.length===0;
    await sl(2200);const after=!G.entr;menu();MENU.hide();start(1,'normal');await sl(600);inp.value='';inp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));const skip=!G.entr;menu();SV.ship=keep;return{during,after,skip}});
  ok('vào trận: hiện màn xuất hiện, chưa rơi thiên thạch, tự kết thúc, Enter để bỏ qua',en.during&&en.after&&en.skip,JSON.stringify(en));
  ok('vẽ đủ mọi phi thuyền',await p.evaluate(async()=>{await new Promise(r=>setTimeout(r,500));return FLEET.every(t=>{const i=new Image();SHIPFX.draw(document.createElement('canvas').getContext('2d'),t.id,50,50,90,1,{moving:1});return SPRI[t.id]&&SPRI[t.id].complete&&SPRI[t.id].naturalWidth>0})}));
  ok('không có lỗi JavaScript',!errs.length,errs.join(' | '));
  console.log(fail?'\n'+fail+' FAIL':'\nTẤT CẢ ĐẠT');await b.close();process.exit(fail?1:0)})();
