const BOSSES=[BOSS_TRICLI,BOSS_FROST,BOSS_NULL,BOSS_ABYSS,BOSS_PUPPET];
function pickBoss(){SV.bw=SV.bw||{};const w=BOSSES.map(b=>Math.min(4,SV.bw[b.id]||1)),tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot,i=0;
  while(i<w.length-1&&r>=w[i]){r-=w[i];i++}
  const bd=BOSSES[i];BOSSES.forEach((b,k)=>{SV.bw[b.id]=b===bd?1:Math.min(4,w[k]+1)});save();return bd}
// Tổng ôn: hạ boss xong thì chơi tiếp wave sau
