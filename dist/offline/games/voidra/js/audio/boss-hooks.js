// ===== Âm thanh boss: chỉ đọc trạng thái trận đấu, không đổi luật hay hình =====
// Nhạc theo boss: im trong lúc cảnh báo / boss gục, giai đoạn 3 dồn dập hơn
function bossSong(b){return b.vo?VOR.song():b.dead!==0||b.intro>.7?null:b.phase===3?'boss3':'boss'}
(function(){
const after=(name,fn)=>{const f=window[name];window[name]=function(...a){const pre=fn(...a),r=f.apply(this,a);if(pre)pre();return r}};
// Đạn lửa / đạn băng (luật chung)
after('fireBolts',x=>{SFX.play(G.boss.fr?'ice_shot':x?'tri_burst':'tri_shot')});
// Abyssal: vào chiêu, bị phá xúc tu / mục tiêu, chuẩn bị ra đòn
after('anEnter',n=>{SFX.play(['ab_veil','ab_drain','ab_realm'][n-1])});
after('anSubmit',()=>{const a=G.boss.an,n=a.n,q=G.boss.phase;return()=>{if(a.n>n&&q>1)SFX.play(q===2?'ab_tent':'ab_eye')}});
after('anStrike',()=>{const a=G.boss.an,s=a.strike;return()=>{if(a.strike!==s)SFX.play('ab_warn')}});
let b=null,s={};
(function watch(){
  requestAnimationFrame(watch);
  const c=G&&G.boss;if(c!==b){b=c;s={phase:c&&c.phase,dead:{}}}
  if(!b||!playing||b.vo)return;
  const now=performance.now(),once=(k,cond,name)=>{if(cond&&!s[k])SFX.play(name);s[k]=cond},
    every=(k,ms,name)=>{if(now-(s[k]||0)>ms){s[k]=now;SFX.play(name)}};
  once('in',b.intro>0,'intro_'+BOSSFX.key(b));once('die',b.dead>0,'die_'+BOSSFX.key(b));
  if(b.phase>s.phase)SFX.play('phase');s.phase=b.phase;
  if(b.intro>0||b.dead!==0||b.hp<=0)return;
  const f=b.fr,nl=b.nl,a=b.an;
  if(f){
    once('br',f.br>0,'ice_charge');once('blast',f.br>0&&f.hit,'ice_blast');
    if(b.phase===2)every('wind',2600,'storm');
    if(b.phase===2&&M.length>(s.m||0))SFX.play('ice_rock');s.m=M.length;
    const z=f.az;
    if(z){once('frz',z.st==='freeze','az_freeze');once('brk',z.st==='break','az_break');if(z.ci>(s.ci||0)&&z.ci<3)SFX.play('az_chain');s.ci=z.ci;s.az=z;s.hp=b.hp}
    else if(s.az){SFX.play(b.hp<s.hp?'az_counter':'az_fail');s.az=null;s.ci=0;s.frz=s.brk=false}
  }
  if(nl){
    once('co',!!nl.co,'nl_corrupt');once('ph',!!nl.ph,'nl_phantom');
    if(nl.ov)s.ovLeft=nl.ov.left;else if(s.ov)SFX.play('nl_end');once('ov',!!nl.ov,'nl_overload');
    if(nl.ov&&nl.ov.rs.n>(s.tp||0))SFX.play('nl_tp');s.tp=nl.ov?nl.ov.rs.n:0;
    for(const e of [...(nl.ph?nl.ph.list:[]),...(nl.ov?nl.ov.list:[])]){if(e.dead&&!e.was)SFX.play('nl_clone');e.was=e.dead}
    for(const x of nl.shots||[])if(!x.snd){x.snd=1;SFX.play('nl_shot')}
    if(G.hearts>s.h)SFX.play('heal');s.h=G.hearts;          // diệt hết bản sao được hồi máu
  }
  if(a){
    if(a.sd&&a.sd.tents.some(t=>!t.dead))every('pulse',900,'ab_pulse');
    for(const t of a.tg)if(!t.snd){t.snd=1;SFX.play('ab_spawn')}
    const k=a.strike;if(k.t>=.8&&k.t<1.5&&s.hitOf!==k){s.hitOf=k;SFX.play(['ab_claw','ab_beam','ab_laser'][k.p-1])}
    if(s.en>0&&s.en<40&&a.en===100&&b.phase===2&&s.ph===2)SFX.play('ab_empty');s.en=a.en;s.ph=b.phase;
  }
})();
})();
