// ===== Âm thanh =====
let AC;
const tone=(f,t,d,ty,v)=>{if(D.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume();
 const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=ty||"sine";o.frequency.setValueAtTime(f,s);
 g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.1,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);
 o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d+.05)}catch(e){}};
const sfx={ok(){[[784,0],[1047,.09],[1319,.18]].forEach(([f,t])=>tone(f,t,.4,"sine",.1))},   // ting-ting-ting đi lên
 no(){tone(311,0,.3,"triangle",.16);tone(220,.15,.5,"triangle",.16)},                       // bu-bum trầm đi xuống
 tap(){tone(660,0,.08,"sine",.05)},hi(){tone(523,0,.3);tone(784,.1,.4)},
 win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.11,.55,"sine",.09))}};
