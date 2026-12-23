// ===== Nối âm thanh vào game (chỉ nghe sự kiện, không đổi luật chơi) =====
(function(){
const wrap=(name,before)=>{const f=window[name];window[name]=function(...a){before(...a);return f.apply(this,a)}};
const id=i=>document.getElementById(i);
// Nút bấm (kể cả nút ở màn tổng kết, báo qua message)
addEventListener('click',e=>{if(e.target.closest('button,[role="button"]'))SFX.play('click')},true);
addEventListener('message',e=>{const m=e.data&&e.data.rz;if(e.source===id('resFrame').contentWindow&&m&&m!=='ready')SFX.play('click')});
// Gõ sai: mọi đường trả lời sai đều gắn class "bad" vào ô nhập
new MutationObserver(()=>{if(id('in').classList.contains('bad'))SFX.play('wrong')}).observe(id('in'),{attributes:true,attributeFilter:['class']});
// Lên rank (màn thăng hạng ở menu, và thăng hạng giữa trận)
new MutationObserver(()=>{const go=id('pPromo').classList.contains('go');if(go&&!wrap.go)SFX.play('rankup');wrap.go=go}).observe(id('pPromo'),{attributes:true,attributeFilter:['class']});
{const f=window.gainXP;window.gainXP=function(n){const r=rankOf(SV.xp);f(n);if(rankOf(SV.xp)>r)SFX.play('rankup')}}
// Thiên thạch trúng đạn / loại kỹ năng
wrap('power',m=>{if(m.kind==='n')SFX.play('explode');else{SFX.play('hit');SFX.play(SFX.list.some(x=>x[0]===m.kind)?m.kind:'explode')}});
wrap('zap',z=>{if(M.includes(z.o)&&z.o.hp<=1)SFX.play('explode')});
wrap('shellBreak',o=>SFX.play(o.kind==='armor'?'armor':'mirror'));
wrap('boom',()=>SFX.play('explode'));
wrap('bossHit',()=>SFX.play('bosshit'));
{const f=MX.shieldAbsorb;MX.shieldAbsorb=(...a)=>{SFX.play('block');return f(...a)}}
wrap('finish',win=>SFX.play(win?'win':'lose'));
// Theo dõi trạng thái mỗi khung hình: đạn mới, mất máu, qua wave, chọn nhạc
let g=null,hearts=5,wave=1,endAt=0;
(function watch(){
  if(G!==g){g=G;if(G){hearts=G.hearts;wave=G.wave}}
  for(const b of B)if(!b.snd){b.snd=1;SFX.play('shoot')}
  if(G){if(G.hearts<hearts)SFX.play('hurt');hearts=G.hearts;if(G.wave>wave)SFX.play('wave');wave=G.wave}
  const res=!id('resScr').hidden;if(!res)endAt=0;else if(!endAt)endAt=performance.now();
  // màn tổng kết: chờ hết nhạc thắng/thua rồi mới vào lại nhạc menu
  SFX.music(playing?(G&&(G.state==='conv'||G.state==='omen')?(G.state==='omen'?OMEN:VCON).song():window.bossSong&&G&&G.boss?bossSong(G.boss):'battle'):res&&performance.now()-endAt<3500?null:'menu');
  requestAnimationFrame(watch)})();
// Cài đặt âm thanh + nút tắt nhanh trong trận
const vm=id('sndMusic'),vs=id('sndSfx'),mu=id('sndMute'),hb=id('mute');
const show=()=>{vm.value=SFX.cfg.music*100;vs.value=SFX.cfg.sfx*100;mu.checked=SFX.cfg.mute;hb.textContent=SFX.cfg.mute?'🔇':'🔊'};
vm.oninput=()=>SFX.set({music:vm.value/100});
vs.oninput=()=>SFX.set({sfx:vs.value/100});vs.onchange=()=>SFX.play('hit');
mu.onchange=()=>{SFX.set({mute:mu.checked});show()};
hb.onclick=()=>{SFX.set({mute:!SFX.cfg.mute});show();if(playing)id('in').focus()};
show();
})();
