// ===== Âm thanh 8-bit bằng Web Audio API (không dùng file ngoài) =====
// SFX.play(tên) · SFX.music('menu' | 'battle' | null) · SFX.set({music,sfx,mute})
const SFX=(()=>{
const KEY='lingora_audio',MUSIC_MIX=.25,SFX_MIX=1.7;               // nhạc nền luôn nhỏ hơn hiệu ứng
let cfg={music:.6,sfx:.8,mute:false};
try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
let ac=null,master,sfxBus,musicBus,noiseBuf,song=null,want=null,timer=null;
function init(ctx){
  if(ac&&!ctx)return ac;
  const C=window.AudioContext||window.webkitAudioContext;if(!ctx&&!C)return null;
  ac=ctx||new C();
  const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
  master=ac.createGain();master.connect(comp);sfxBus=ac.createGain();sfxBus.connect(master);musicBus=ac.createGain();musicBus.connect(master);
  verb=null;noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  apply();return ac}
function apply(){if(!ac)return;master.gain.value=cfg.mute?0:1;sfxBus.gain.value=cfg.sfx*SFX_MIX;musicBus.gain.value=cfg.music*MUSIC_MIX*dk}
let dk=1;function duck(v,sec=1){dk=v;if(!ac)return;const g=musicBus.gain,t=ac.currentTime,to=Math.max(.0001,cfg.music*MUSIC_MIX*v);g.cancelScheduledValues(t);g.setValueAtTime(Math.max(.0001,g.value),t);g.linearRampToValueAtTime(to,t+sec)}   // hạ nhạc nền từ từ, vẫn theo thanh âm lượng
function set(o){Object.assign(cfg,o);apply();try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}}
let amp=1;const BOOST={ice_rock:2.4,tri_shot:1.8,ab_eye:1.6,storm:1.3,click:1.8,shoot:2,hit:1.8,explode:1.2,hurt:1.6,block:1.4,armor:1.5,chrono:1.2};
function env(g,t,v,dur,atk=.008){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+atk);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
// nốt: tần số f (trượt tới to), dài dur giây, sau trễ at
function tone(f,dur,{type='square',v=.2,to=0,at=0,atk=.008,bus=sfxBus,t=ac.currentTime+at}={}){
  const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
  env(g,t,v*amp,dur,atk);o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.02)}
// tiếng ồn qua bộ lọc (nổ, gió, sét)
function noise(dur,{v=.3,f=1500,to=0,type='lowpass',at=0,bus=sfxBus,t=ac.currentTime+at}={}){
  const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;
  fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+dur);env(g,t,v*amp,dur);s.connect(fl);fl.connect(g);g.connect(bus);s.start(t);s.stop(t+dur+.02)}
const seq=(notes,step,o={})=>notes.forEach((f,i)=>f&&tone(f,o.len||step*1.6,{...o,at:(o.at||0)+i*step}));
const crk=(n,v)=>{for(let i=0;i<n*2;i++){noise(.05,{v,f:5200-i*380,type:'bandpass',at:i*.055});tone(2900-i*240,.07,{type:'triangle',v:v*.3,to:1300,at:i*.055})}tone(70,.6,{type:'sine',v:v*1.2,to:34})};
const pul=k=>{noise(.5,{v:.42*k,f:2600*k,to:130});tone(84*k,.8,{type:'sawtooth',v:.26*k,to:27});tone(60,.7,{type:'sine',v:.55*k,to:24});for(let i=0;i<4;i++)noise(.05,{v:.25*k,f:4600-i*500,type:'bandpass',at:.05+i*.05})};
// ---- Hiệu ứng: [nhãn, hàm phát] ----
const S={
  click:   ['Nhấn nút',()=>{tone(660,.06,{v:.16});tone(990,.07,{v:.12,at:.04})}],
  wrong:   ['Gõ sai',()=>{tone(180,.14,{type:'sawtooth',v:.22,to:120});tone(130,.18,{type:'sawtooth',v:.22,to:80,at:.1})}],
  shoot:   ['Bắn đạn',()=>{tone(1100,.12,{v:.13,to:220});noise(.06,{v:.1,f:5000,type:'highpass'})}],
  hit:     ['Đạn trúng',()=>{tone(320,.08,{v:.22,to:110});noise(.07,{v:.2,f:2500})}],
  explode: ['Nổ',()=>{noise(.4,{v:.45,f:2400,to:90});tone(150,.3,{type:'triangle',v:.4,to:40})}],
  hurt:    ['Mất máu',()=>{tone(440,.35,{type:'sawtooth',v:.3,to:70});noise(.25,{v:.3,f:900,to:120})}],
  heal:    ['Thiên thạch hồi máu',()=>seq([523,659,784,1047],.08,{type:'triangle',v:.35})],
  freeze:  ['Thiên thạch đóng băng',()=>{seq([2093,1760,2349,1976,2637],.06,{type:'sine',v:.16,len:.3});noise(.6,{v:.14,f:7000,to:2500,type:'highpass'})}],
  bomb:    ['Thiên thạch bom',()=>{tone(90,.8,{type:'sine',v:.6,to:28});noise(.9,{v:.6,f:3500,to:60});noise(.3,{v:.3,f:800,at:.18})}],
  thunder: ['Thiên thạch sét',()=>{noise(.09,{v:.45,f:3000,type:'highpass'});noise(.35,{v:.35,f:6000,to:200,at:.05});tone(1800,.18,{type:'sawtooth',v:.14,to:60})}],
  chrono:  ['Thiên thạch làm chậm',()=>{tone(880,.7,{type:'sine',v:.3,to:165});seq([1200,900,700,520,400],.12,{v:.08,len:.07})}],
  guardian:['Thiên thạch khiên',()=>{tone(220,.45,{type:'triangle',v:.35,to:660});tone(330,.5,{type:'sine',v:.22,to:990,at:.05})}],
  block:   ['Khiên chặn',()=>{tone(1400,.18,{type:'triangle',v:.3,to:900});tone(2100,.12,{type:'sine',v:.14})}],
  armor:   ['Vỡ giáp',()=>{noise(.16,{v:.35,f:2200,type:'bandpass'});tone(520,.14,{v:.18,to:190});tone(1370,.2,{type:'triangle',v:.2})}],
  mirror:  ['Phản chiếu',()=>{tone(1568,.14,{type:'sine',v:.28});tone(2093,.22,{type:'sine',v:.22,at:.07});tone(700,.2,{v:.1,to:1900,at:.02})}],
  wave:    ['Qua wave',()=>seq([392,523,659,0,784],.09,{v:.17})],
  rankup:  ['Lên rank',()=>{seq([523,659,784,1047,784,1047,1319],.11,{v:.18});seq([262,330,392,523],.22,{type:'triangle',v:.3,len:.5});noise(.8,{v:.08,f:8000,type:'highpass',at:.66})}],
  win:     ['Thắng (tổng kết)',()=>{seq([523,523,523,659,0,587,659,784],.14,{v:.19});seq([262,0,330,0,392,0,523],.16,{type:'triangle',v:.3,len:.5})}],
  lose:    ['Thua (tổng kết)',()=>{seq([392,370,349,330],.28,{type:'triangle',v:.35,len:.45});tone(165,1.1,{type:'sawtooth',v:.14,to:80,at:1.1})}],
  // ---- Boss chung ----
  warning: ['Boss · còi WARNING',()=>{[0,.55,1.1].forEach((at,k)=>{const T=ac.currentTime+at,len=k===2?.9:.42;
    [38,45,50].forEach(n=>voice(N(n),T,len,{v:.038,atk:.06,cut:220,cutTo:1500,bus:sfxBus}));taiko(T,.18,sfxBus);if(k===2)crash(T,.05,sfxBus)})}],
  bossin:  ['Boss · xuất hiện',()=>{tone(45,1.4,{type:'sawtooth',v:.3,to:140});noise(1.4,{v:.25,f:200,to:1400})}],
  phase:   ['Boss · chuyển giai đoạn',()=>{tone(110,.9,{type:'sawtooth',v:.28,to:880});seq([220,233,247,262],.12,{v:.18});noise(.5,{v:.35,f:3000,to:100,at:.55})}],
  bosshit: ['Boss · trúng đòn',()=>{tone(220,.16,{v:.3,to:70});noise(.14,{v:.35,f:1800,to:300})}],
  bossdie: ['Boss · bị hạ',()=>{for(let i=0;i<7;i++){noise(.35,{v:.4,f:2600-i*250,to:80,at:i*.24});tone(200-i*20,.3,{type:'triangle',v:.35,to:30,at:i*.24})}tone(55,1.2,{type:'sine',v:.5,to:25,at:1.6})}],
  // ---- Xuất hiện / bị hạ riêng từng boss ----
  intro_tricli:['Tricli · xuất hiện',()=>{[.15,.43,.71].forEach((at,i)=>{const f=[392,311,247][i];tone(f,.9,{type:'triangle',v:.4,at});tone(f*2.76,.5,{type:'sine',v:.18,at});noise(.08,{v:.2,f:5000,type:'highpass',at})});
    tone(80,1.3,{type:'sawtooth',v:.22,to:640,at:1.15});noise(1.3,{v:.18,f:300,to:5000,type:'bandpass',at:1.15});[196,247,311,392].forEach(f=>tone(f,1.3,{type:'square',v:.13,at:2.45}));tone(70,1.2,{type:'sine',v:.6,to:30,at:2.45});noise(.5,{v:.4,f:3000,to:100,at:2.45})}],
  die_tricli:['Tricli · bị hạ',()=>{[.3,.6,.9].forEach((at,i)=>{noise(.18,{v:.4,f:4000,type:'bandpass',at});tone([784,622,494][i],.3,{v:.25,to:100,at})});tone(120,.5,{type:'sawtooth',v:.3,to:900,at:1.3});
    tone(1200,.8,{type:'sine',v:.25,to:100,at:2.65});noise(.8,{v:.25,f:200,to:6000,at:2.65});tone(60,.7,{type:'sine',v:.6,to:28,at:3.45});noise(.7,{v:.55,f:5000,to:80,at:3.45});[392,494,622].forEach(f=>tone(f,.8,{type:'triangle',v:.2,at:3.5}))}],
  intro_frost:['Frost Tyrant · xuất hiện',()=>{noise(2.2,{v:.3,f:500,to:2600,type:'bandpass'});noise(1.6,{v:.18,f:1800,to:400,type:'bandpass',at:.5});tone(1500,.9,{type:'sine',v:.2,to:220,at:.9});
    tone(55,.9,{type:'sine',v:.7,to:25,at:1.8});noise(.6,{v:.55,f:900,to:60,at:1.8});[2.05,2.25,2.42,2.56,2.68,2.77].forEach((at,i)=>{noise(.05,{v:.4,f:3500+i*500,type:'highpass',at});tone(2200+i*260,.07,{type:'triangle',v:.2,at})});
    noise(.8,{v:.5,f:8000,to:1500,type:'highpass',at:2.85});[2093,2637,3136,3951,2349].forEach((f,i)=>tone(f,.9,{type:'sine',v:.14,at:2.86+i*.04}));tone(95,1.1,{type:'sawtooth',v:.32,to:190,at:3.05});tone(98,1.1,{type:'sawtooth',v:.28,to:140,at:3.05});noise(1.1,{v:.3,f:700,to:250,at:3.05})}],
  die_frost:['Frost Tyrant · bị hạ',()=>{seq([1047,1175,1319,1480,1661,1865,2093,2349],.16,{type:'sine',v:.18,len:.45});noise(1.4,{v:.16,f:6000,to:9000,type:'highpass'});[1.35,1.6,1.8].forEach(at=>{noise(.09,{v:.5,f:2800,type:'highpass',at});tone(160,.12,{v:.3,to:60,at})});
    noise(1.3,{v:.65,f:9000,to:900,type:'highpass',at:2});tone(70,.8,{type:'sine',v:.6,to:30,at:2});for(let i=0;i<14;i++)tone(1800+(i*617)%2600,.25,{type:'triangle',v:.13,at:2.05+i*.09});[523,784,1047,1568].forEach((f,i)=>tone(f,1.5,{type:'sine',v:.2,at:2.6+i*.12}))}],
  intro_null:['Null Overlord · xuất hiện',()=>{for(let i=0;i<16;i++)tone(200+((i*977)%1900),.05,{type:'square',v:.16,at:i*.07});[.1,.36,.62,.88].forEach(at=>{tone(880,.08,{v:.22,at});tone(622,.1,{v:.22,at:at+.09})});
    tone(1600,1.4,{type:'sawtooth',v:.16,to:40,at:1});noise(1.4,{v:.22,f:4000,to:120,type:'bandpass',at:1});for(let i=0;i<22;i++)tone(120*(1+(i%7)),.045,{type:'square',v:.15,at:1.75+i*.058});tone(48,1.2,{type:'square',v:.35,to:40,at:3.05});noise(.25,{v:.5,f:2000,at:3.05});[233,247,466].forEach(f=>tone(f,.9,{type:'sawtooth',v:.12,at:3.1}))}],
  die_null:['Null Overlord · bị hạ',()=>{for(let i=0;i<9;i++){tone(1400,.06,{v:.16,at:.25+i*.22});tone(300+((i*563)%900),.07,{type:'sawtooth',v:.14,at:.36+i*.22})}for(let i=0;i<20;i++)noise(.035,{v:.3,f:500+((i*1291)%5000),type:'bandpass',at:1.9+i*.05});
    tone(2400,.55,{type:'sawtooth',v:.28,to:30,at:3});noise(.3,{v:.35,f:8000,to:200,at:3});tone(9000,.5,{type:'sine',v:.05,to:4000,at:3.2});tone(52,.35,{type:'sine',v:.6,to:30,at:3.68});tone(1047,.15,{v:.2,at:3.9})}],
  intro_abyss:['Abyssal · xuất hiện',()=>{tone(62,3.2,{type:'sine',v:.45,to:48});tone(66,3.2,{type:'sine',v:.35,to:52});[0,.74,1.48,2.22].forEach(at=>{tone(75,.16,{type:'sine',v:.6,to:40,at});tone(65,.2,{type:'sine',v:.45,to:36,at:at+.2})});
    tone(220,1.5,{type:'sine',v:.3,to:410,at:.8});tone(410,1.1,{type:'sine',v:.25,to:130,at:1.9});noise(1.6,{v:.2,f:150,to:900,at:.4});for(let i=0;i<9;i++)tone(300+i*47,.09,{type:'sine',v:.2,to:700+i*60,at:2.4+i*.09});[147,156,208,294].forEach(f=>tone(f,1.3,{type:'sawtooth',v:.11,at:2.9}))}],
  die_abyss:['Abyssal · bị hạ',()=>{[330,415,523].forEach((f,i)=>tone(f,1.6,{type:'sine',v:.2,to:f*2,at:i*.25}));tone(700,1.9,{type:'sawtooth',v:.18,to:55,at:1.3});tone(712,1.9,{type:'sine',v:.3,to:60,at:1.3});noise(1.8,{v:.3,f:2500,to:90,type:'bandpass',at:1.4});
    for(let i=0;i<12;i++)tone(500-i*28,.1,{type:'sine',v:.18,to:900-i*40,at:1.7+i*.11});tone(50,.9,{type:'sine',v:.6,to:30,at:3.12});[523,659,784,988,1319].forEach((f,i)=>tone(f,1.4,{type:'triangle',v:.17,at:3.15+i*.1}))}],
  // ---- The Puppeteer ----
  ent_r12:['Chí Tôn · xuất hiện',()=>{[523,659,784,988,1175,1319,1568,1760,2093,2349].forEach((f,i)=>tone(f,.7,{type:'sine',v:.14,at:.5+i*.14}));tone(65,2,{type:'sawtooth',v:.2,to:131,at:.2});noise(.6,{v:.3,f:300,to:5000,type:'bandpass',at:2.2});[262,392,523,784].forEach(f=>tone(f,1.3,{type:'triangle',v:.13,at:2.22}))}],
  ent_x_monarch:['Monarch · xuất hiện',()=>{noise(1,{v:.3,f:200,to:900,at:.5});for(let i=0;i<12;i++)tone(1400+i*60,.12,{type:'square',v:.07,to:500,at:1+i*.07});[[392,.0],[392,.22],[392,.42],[523,.62]].forEach(([f,at])=>{tone(f,.34,{type:'sawtooth',v:.17,at:1.55+at});tone(f*1.5,.34,{type:'square',v:.06,at:1.55+at})});[523,659,784,1047].forEach(f=>tone(f,1.5,{type:'sawtooth',v:.08,at:2.22}))}],
  ent_x_genesis:['Khởi Nguyên · xuất hiện',()=>{[0,.34,.6,.78,.9].forEach(at=>tone(52,.14,{type:'sine',v:.6,to:40,at}));noise(1.6,{v:.55,f:3000,to:60,at:1});tone(40,1.8,{type:'sine',v:.6,to:24,at:1});tone(110,1.1,{type:'sawtooth',v:.16,to:880,at:1.2});[330,415,494,659,988].forEach((f,i)=>tone(f,1.4,{type:'sine',v:.12,at:2.2+i*.05}))}],
  ent_x_yggdrasil:['Thế Giới Thụ · xuất hiện',()=>{noise(1.6,{v:.18,f:250,to:700,type:'bandpass',at:.2});[196,247,294,370,440,494,587].forEach((f,i)=>tone(f,.8,{type:'triangle',v:.15,at:.3+i*.2}));for(let i=0;i<8;i++)tone(2000+((i*613)%1200),.09,{type:'sine',v:.07,to:3400,at:1.5+i*.15});[294,370,440,587].forEach(f=>tone(f,1.5,{type:'sine',v:.14,at:2.2}))}],
  ent_x_tenki:['Thiên Cơ · xuất hiện',()=>{for(let i=0;i<14;i++){tone(180+i*24,.06,{type:'square',v:.14,at:.45+i*.085});noise(.05,{v:.2,f:5000,at:.45+i*.085})}for(let i=0;i<6;i++){tone(1800,.18,{type:'sawtooth',v:.1,to:200,at:1.4+i*.1});noise(.09,{v:.3,f:1500,at:1.62+i*.1})}[349,523,698,1047].forEach(f=>tone(f,1,{type:'square',v:.09,at:2.22}));tone(70,.8,{type:'sine',v:.5,to:35,at:2.22})}],
  ent_x_kimo:['Kim Ô · xuất hiện',()=>{tone(45,1.7,{type:'sawtooth',v:.28,to:90,at:.1});noise(1.3,{v:.2,f:200,to:2500,type:'bandpass',at:.4});tone(2093,.5,{type:'sine',v:.2,at:1.32});[.0,.22,.4].forEach(d=>tone(1250,.16,{type:'sawtooth',v:.16,to:700,at:1.75+d}));noise(1.5,{v:.5,f:2600,to:120,at:2.2});[220,277,330,440].forEach(f=>tone(f,1.4,{type:'sawtooth',v:.08,at:2.22}))}],
  ent_x_hac:['Thiên Hạc · xuất hiện',()=>{[.55,1.05,1.5,1.95].forEach((at,i)=>{noise(.16,{v:.35,f:3500,to:1200,type:'bandpass',at});tone(587*Math.pow(1.19,i),.5,{type:'triangle',v:.18,at:at+.04})});for(let i=0;i<14;i++)noise(.05,{v:.1,f:2400,type:'bandpass',at:1+i*.13});[587,880,1175,1760].forEach((f,i)=>tone(f,1.4,{type:'sine',v:.13,at:2.22+i*.07}))}],
  ent_x_ouro:['Vô Cực Xà · xuất hiện',()=>{noise(1.5,{v:.28,f:6000,to:2500,type:'bandpass',at:.2});for(let i=0;i<10;i++)tone(110*Math.pow(1.12,i),.26,{type:'sawtooth',v:.12,at:.25+i*.15});tone(900,.9,{type:'sine',v:.2,to:90,at:1.5});noise(.3,{v:.45,f:900,at:2.18});[208,311,415,622].forEach(f=>tone(f,1.5,{type:'triangle',v:.13,at:2.22}))}],
  ent_x_kinh:['Vạn Hoa Kính · xuất hiện',()=>{for(let i=0;i<9;i++)tone(2400+((i*877)%1900),.07,{type:'square',v:.08,at:.15+i*.08});noise(.45,{v:.55,f:6500,to:2500,type:'bandpass',at:1});for(let i=0;i<16;i++)tone(1568+((i*431)%1500),.3,{type:'sine',v:.08,at:1.05+i*.07});[554,698,831,1109].forEach((f,i)=>tone(f,1.3,{type:'sine',v:.13,at:2.22+i*.06}))}],
  nl_virus:['Null · cài virus',()=>{for(let i=0;i<6;i++)tone(500+i*130,.07,{v:.14,at:i*.07});tone(90,.5,{type:'sawtooth',v:.2,to:200,at:.4})}],
  nl_crash:['Null · nhiễm đủ 4 góc',()=>{tone(180,1.1,{type:'square',v:.3,to:40});noise(.8,{v:.4,f:3000,to:200});[880,880,440].forEach((f,i)=>tone(f,.16,{v:.2,at:.3+i*.2}))}],
  nl_wall:['Null · Tường Lửa',()=>{noise(1,{v:.35,f:300,to:3500});[220,330,440].forEach((f,i)=>tone(f,.5,{type:'sawtooth',v:.18,to:f*1.5,at:i*.14}))}],
  nl_crackle:['Null · nứt Tường Lửa',()=>{noise(.2,{v:.35,f:4000,type:'bandpass'});tone(700,.2,{type:'triangle',v:.25,to:300})}],
  nl_break:['Null · phá Tường Lửa',()=>{noise(.6,{v:.5,f:6000,to:400});[523,784,1047,1568].forEach((f,i)=>tone(f,.4,{type:'triangle',v:.16,at:i*.05}))}],
  nl_restore:['Null · Khôi Phục',()=>{[262,330,392,523,659].forEach((f,i)=>tone(f,.3,{type:'sine',v:.2,at:i*.12}));tone(70,1.4,{type:'sawtooth',v:.16,to:140})}],
  nl_heal:['Null · hồi xong',()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.5,{type:'sine',v:.2,at:i*.07}))}],
  v_charge:['Vorath · 5 boss hợp lực',()=>{[55,82,110].forEach((f,i)=>tone(f,2.5,{type:'sawtooth',v:.13,to:f*4,atk:1.4,at:i*.05}));noise(2.5,{v:.14,f:200,to:4200,type:'bandpass'})}],
  v_slow:['Vorath · thời gian chậm lại',()=>{tone(320,3,{type:'sine',v:.3,to:30});tone(324,3,{type:'triangle',v:.14,to:31});noise(3,{v:.2,f:3600,to:50})}],
  v_crack0:['Vorath · vết nứt đầu tiên',()=>crk(1,.3)],
  v_crack1:['Vorath · vết nứt lan ra',()=>crk(2,.36)],
  v_crack2:['Vorath · không gian rạn vỡ',()=>crk(4,.42)],
  v_open:['Vorath · hố đen mở',()=>{tone(1200,.35,{type:'sine',v:.2,to:40});tone(34,3.8,{type:'sawtooth',v:.32,to:58,atk:.5,at:.25});tone(35,3.8,{type:'sine',v:.5,to:29,atk:.5,at:.25});noise(3.6,{v:.24,f:90,to:640,at:.2});[311,330,466].forEach((f,i)=>tone(f,3,{type:'sine',v:.05,to:f*.5,atk:1,at:.5+i*.1}))}],
  v_pulse:['Vorath · nhịp hố đen',()=>{tone(64,.9,{type:'sine',v:.6,to:27});noise(.5,{v:.12,f:300,to:60})}],
  v_eye:['Vorath · con mắt mở ra',()=>{noise(.8,{v:.2,f:500,to:1500,type:'bandpass'});[92,98,139].forEach(f=>tone(f,2.2,{type:'triangle',v:.16,to:f*.94,atk:.7}))}],
  v_growl:['Vorath · tiếng gầm từ bên kia',()=>{for(let i=0;i<9;i++)tone(52-i*1.6,.16,{type:'sawtooth',v:.3+.02*i,to:34,at:i*.075});tone(38,1.3,{type:'sawtooth',v:.32,to:26,at:.1});noise(1.1,{v:.24,f:260,to:90})}],
  v_reach:['Vorath · bàn tay thò ra',()=>{noise(.85,{v:.26,f:160,to:900,type:'bandpass'});tone(44,.9,{type:'sawtooth',v:.24,to:78,atk:.2});for(let i=0;i<4;i++)noise(.05,{v:.2,f:1900-i*250,type:'bandpass',at:.16+i*.13})}],
  v_crush:['Vorath · siết chặt',()=>{noise(.2,{v:.62,f:1400,to:110});tone(105,.7,{type:'sine',v:.85,to:26});for(let i=0;i<5;i++)noise(.045,{v:.34,f:3200-i*420,type:'bandpass',at:.02+i*.035})}],
  v_yank:['Vorath · kéo về',()=>{tone(210,.62,{type:'sawtooth',v:.2,to:44});noise(.62,{v:.28,f:400,to:4200,type:'bandpass'})}],
  v_gulp:['Vorath · nuốt một boss',(n=0)=>{const f=[196,185,165,147,110][n]||150;tone(f*1.5,.28,{type:'sine',v:.5,to:f*.25});tone(f,1.3,{type:'triangle',v:.16,to:f*.5,at:.08});tone(46,.8,{type:'sine',v:.6,to:25,at:.05})}],
  v_res0:['Tricli · chống cự',()=>[880,1175,1568].forEach((f,i)=>tone(f,.32,{type:'square',v:.08,to:f*.5,at:i*.05}))],
  v_res1:['Frost · chống cự',()=>{[1760,2217,2637].forEach((f,i)=>tone(f,.4,{type:'sine',v:.1,at:i*.05}));noise(.35,{v:.12,f:6000,to:3000,type:'highpass'})}],
  v_res2:['Null · chống cự',()=>{for(let i=0;i<6;i++)tone([1400,300,2100,520,900,180][i],.045,{type:'square',v:.12,at:i*.045})}],
  v_res3:['Abyssal · chống cự',()=>{tone(130,.55,{type:'sawtooth',v:.18,to:300});tone(620,.6,{type:'sine',v:.12,to:260})}],
  v_res4:['Puppeteer · chống cự',()=>[1318,1175,1047,988,784].forEach((f,i)=>tone(f,.13,{type:'triangle',v:.16,to:f*1.3,at:i*.07}))],
  v_pull0:['Vorath · giật lần một',()=>pul(1)],
  v_pull1:['Vorath · giật lần hai',()=>pul(1.25)],
  v_pull2:['Vorath · giật lần ba',()=>pul(1.5)],
  v_step:['Vorath · bước tới',(n=0)=>{tone(92-n*10,1.2,{type:'sine',v:.8,to:21});noise(.75,{v:.5,f:900+n*400,to:50});tone(41-n*4,1.4,{type:'sawtooth',v:.26,to:24});noise(.3,{v:.18,f:3000,to:900,type:'bandpass',at:.05})}],
  v_inhale:['Vorath · hít vào',()=>{noise(.7,{v:.42,f:200,to:5200,type:'bandpass'});tone(60,.7,{type:'sawtooth',v:.24,to:240,atk:.5})}],
  v_orb:['Vorath · hấp thụ linh hồn',(n=0)=>{const f=[294,349,415,494,587][n]||294;tone(f,.7,{type:'triangle',v:.2,to:f*.5});tone(f*2,.4,{type:'sine',v:.09})}],
  v_letter:['Vorath · chữ giáng xuống',(n=0)=>{const f=[73.4,77.8,73.4,69.3,65.4,55][n]||73;tone(f,.42,{type:'sawtooth',v:.34,to:f*.7});noise(.1,{v:.4,f:2600,to:300});tone(f*4,.2,{type:'square',v:.05})}],
  v_name:['Vorath · xưng danh',()=>{[36.7,55,73.4,87.3,110,146.8].forEach((f,i)=>tone(f,3,{type:i<3?'sawtooth':'triangle',v:.24,to:f*.98}));noise(1.8,{v:.4,f:5200,to:80});tone(1175,2.4,{type:'sine',v:.07,to:1109})}],
  v_whisper:['Vorath · thì thầm',()=>{for(let i=0;i<9;i++)noise(.09,{v:.15,f:1500+((i*7)%5)*620,to:900,type:'bandpass',at:i*.12});tone(62,1.2,{type:'sawtooth',v:.13,to:52,atk:.2})}],
  v_riser:['Vorath · dồn vào trận',()=>{noise(1.85,{v:.3,f:250,to:7800,type:'bandpass'});[73.4,110,146.8].forEach(f=>tone(f,1.85,{type:'sawtooth',v:.12,to:f*2,atk:1.2}))}],
  v_seg:['Vorath · thanh máu ghép lại',(n=0)=>{tone([147,175,208,247,294][n]||147,.22,{type:'square',v:.12});tone(80,.2,{type:'sine',v:.4,to:40});noise(.06,{v:.2,f:4200,type:'bandpass'})}],
  v_drop:['Vorath · vào trận',()=>{tone(130,1.5,{type:'sine',v:.95,to:24});noise(1.4,{v:.5,f:7000,to:90});[73.4,110,146.8,174.6].forEach(f=>tone(f,1.4,{type:'sawtooth',v:.15}))}],
  v_grip:['Vorath · bấu mép cổng',()=>{[0,.5].forEach(at=>{noise(.35,{v:.6,f:500,to:70,at});tone(70,.8,{type:'sine',v:.8,to:28,at})});noise(1.6,{v:.2,f:3500,to:5500,type:'bandpass',at:.9})}],
  v_tear:['Vorath · xé không gian',()=>{noise(2.4,{v:.8,f:9000,to:120});tone(55,2.6,{type:'sawtooth',v:.6,to:24});for(let i=0;i<14;i++)noise(.09,{v:.4,f:5000-i*260,type:'bandpass',at:i*.085});tone(1300,1.8,{type:'square',v:.1,to:50})}],
  v_roar:['Vorath · gầm',()=>{[46,49,69,73].forEach((f,i)=>tone(f*1.5,3,{type:'sawtooth',v:.3,to:f*.6,at:i*.03}));noise(3,{v:.45,f:240,to:1300});tone(980,2.2,{type:'sine',v:.08,to:240})}],
  v_raise:['Vorath · giơ tay',()=>{tone(60,1.1,{type:'sawtooth',v:.24,to:180});noise(.9,{v:.2,f:200,to:1600,type:'bandpass'})}],
  v_slam:['Vorath · giáng xuống',()=>{tone(120,1.1,{type:'sine',v:.9,to:24});noise(1,{v:.65,f:2400,to:60})}],
  v_parry:['Vorath · đẩy lùi',()=>{[784,1175,1568].forEach((f,i)=>tone(f,.4,{type:'triangle',v:.2,at:i*.03}));noise(.24,{v:.4,f:5200,to:900,type:'bandpass'})}],
  v_eat:['Vorath · nuốt chữ',()=>{tone(420,.2,{type:'sine',v:.2,to:70});noise(.12,{v:.16,f:1400,to:200})}],
  v_total:['Vorath · Nhật Thực Toàn Phần',()=>{tone(520,1.6,{type:'sine',v:.3,to:40});tone(110,2.2,{type:'sawtooth',v:.26,to:36})}],
  v_beam:['Vorath · tia nhật hoa',()=>{tone(220,.9,{type:'sawtooth',v:.4,to:60});noise(.9,{v:.5,f:6000,to:300});tone(1800,.5,{type:'square',v:.1,to:200})}],
  v_break:['Vorath · vỡ bộ phận',()=>{noise(.8,{v:.6,f:7000,to:200});[330,262,196,131].forEach((f,i)=>tone(f,.5,{type:'sawtooth',v:.2,at:i*.09}))}],
  v_spit:['Vorath · phun chữ',()=>{tone(140,.4,{type:'sawtooth',v:.28,to:420});noise(.3,{v:.25,f:700,to:2400})}],
  v_mute:['Vorath · Câm Lặng',()=>{tone(1500,1.4,{type:'sine',v:.26,to:30});noise(1.2,{v:.25,f:5000,to:80})}],
  v_shift:['Vorath · đổi hình dạng',()=>{noise(2,{v:.5,f:200,to:7000});tone(40,1.3,{type:'sawtooth',v:.5,to:330});tone(150,1.6,{type:'sine',v:.9,to:26,at:1.3});noise(1,{v:.7,f:6000,to:90,at:1.3})}],
  v_soul:['Linh hồn được giải thoát',()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,.9,{type:'sine',v:.18,at:i*.07}));noise(.5,{v:.2,f:3000,to:8000,type:'highpass'})}],
  // ---- Vorath: màn phong ấn ----
  e_freeze:['Phong ấn · nó khựng lại',()=>{noise(.5,{v:.7,f:8000,to:90});tone(90,2.6,{type:'sine',v:.9,to:22});tone(2600,3,{type:'sine',v:.05,to:2500,atk:.4,at:.2})}],
  e_free:['Phong ấn · linh hồn thoát ra',(n=0)=>{const f=[392,440,523,587,784][n]||392;noise(.5,{v:.5,f:6000,to:250});tone(75,.9,{type:'sine',v:.8,to:28});[1,1.5,2].forEach((k,i)=>tone(f*k,1.5,{type:'triangle',v:.17/(i+1),at:.05+i*.06}))}],
  e_burst:['Phong ấn · con mắt vỡ',()=>{for(let i=0;i<12;i++)noise(.12,{v:.4,f:7000-i*420,type:'bandpass',at:i*.05});tone(48,3,{type:'sawtooth',v:.45,to:26});tone(120,1.6,{type:'sine',v:.95,to:22})}],
  e_words:['Phong ấn · từ vựng trỗi dậy',()=>{[294,370,440,587,740,880,1175].forEach((f,i)=>tone(f,1.6,{type:'sine',v:.12,at:i*.16}));noise(2.4,{v:.12,f:800,to:6500,type:'bandpass'})}],
  e_chain:['Phong ấn · xích quất ra',(n=0)=>{noise(.32,{v:.42,f:700+n*120,to:5200,type:'bandpass'});for(let i=0;i<7;i++){noise(.03,{v:.3,f:4200+((i*37+n*11)%9)*260,type:'bandpass',at:.05+i*.042});tone(1500+((i*53+n*17)%7)*190,.07,{type:'triangle',v:.09,at:.05+i*.042})}tone(130-n*6,.5,{type:'sine',v:.7,to:40,at:.34});noise(.12,{v:.45,f:2600,to:300,at:.34})}],
  e_rattle:['Phong ấn · nó giật xích',()=>{for(let i=0;i<9;i++)noise(.035,{v:.26,f:3300+((i*41)%8)*330,type:'bandpass',at:i*.05});tone(58,.8,{type:'sawtooth',v:.3,to:34})}],
  e_tight:['Phong ấn · xích siết căng',()=>{tone(70,1.3,{type:'sawtooth',v:.35,to:210});for(let i=0;i<12;i++)noise(.03,{v:.3,f:5200-i*210,type:'bandpass',at:i*.03});tone(150,1.2,{type:'sine',v:.9,to:30,at:.36});noise(.5,{v:.5,f:3000,to:120,at:.36})}],
  e_lock:['Phong ấn · khoá sập',(n=0)=>{noise(.07,{v:.8,f:3800,type:'bandpass'});noise(.4,{v:.6,f:1600,to:80});tone(110,1.4,{type:'sine',v:1,to:28});[[220,277,330],[247,311,370],[294,370,440,587]][n].forEach((f,i)=>tone(f*2,1.8,{type:'triangle',v:.16,at:.05+i*.03}));tone(880+n*110,2.2,{type:'sine',v:.1,at:.08})}],
  e_dash:['Phong ấn · phi thuyền lao lên',()=>{noise(.6,{v:.6,f:500,to:9000,type:'bandpass'});tone(120,.6,{type:'sawtooth',v:.35,to:1500})}],
  e_slash:['Phong ấn · nhát chém',()=>{noise(.16,{v:.9,f:9000,to:2500,type:'highpass'});tone(3200,1.1,{type:'sine',v:.16,to:3100});tone(4180,.9,{type:'sine',v:.08})}],
  e_suck:['Phong ấn · cổng sập dần',()=>{noise(2.9,{v:.5,f:6500,to:120,type:'bandpass'});tone(260,2.8,{type:'sawtooth',v:.24,to:30});tone(40,2.8,{type:'sine',v:.7,to:58})}],
  e_shut:['Phong ấn · cổng đóng',()=>{tone(95,3.4,{type:'sine',v:1,to:18});noise(2.8,{v:.85,f:7000,to:50});tone(47,2.8,{type:'sawtooth',v:.5,to:22});[110,165,220].forEach(f=>tone(f,3.2,{type:'triangle',v:.15,to:f*.98}))}],
  e_gather:['Phong ấn · tụ lại',()=>{noise(2.2,{v:.28,f:180,to:7200,type:'bandpass'});[110,146.8,220].forEach(f=>tone(f,2.2,{type:'sawtooth',v:.08,to:f*2,atk:1.4}));for(let i=0;i<14;i++)tone(880*Math.pow(2,(i%7)/7),.16,{type:'sine',v:.07,at:2.1-Math.pow(1-i/14,1.8)*2.1})}],
  e_stamp:['Phong ấn · ấn giáng xuống',()=>{tone(120,2.2,{type:'sine',v:1,to:22});noise(1.2,{v:.7,f:4500,to:60});[146.8,220,293.7,370,440,587.3].forEach((f,i)=>tone(f,3,{type:i<2?'sawtooth':'triangle',v:.13}))}],
  e_bell:['Phong ấn · chuông dài',()=>[[587,.2],[1174,.1],[1763,.05],[2370,.03]].forEach(([f,v])=>tone(f,3.4,{type:'sine',v}))],
  e_dawn:['Phong ấn · trả lại vạn ngữ',()=>{[293.7,370,440,554.4,587.3,740,880,1174.7].forEach((f,i)=>tone(f,3.4,{type:'sine',v:.13,at:i*.13}));noise(3,{v:.08,f:4000,to:9000,type:'highpass'})}],
  ultra_unlock:['Siêu khó · xích đứt',()=>{[0,.18,.32].forEach(at=>{noise(.3,{v:.5,f:5200,to:500,at});tone(900,.35,{type:'square',v:.13,to:180,at})});tone(55,2,{type:'sawtooth',v:.4,to:32,at:.35})}],
  ultra_deny:['Siêu khó · còn khoá',()=>{noise(.16,{v:.4,f:2600,type:'bandpass'});tone(110,.4,{type:'sawtooth',v:.3,to:70})}],
  ultra_open:['Siêu khó · mở màn chọn',()=>{tone(48,3,{type:'sawtooth',v:.32,to:38});tone(51,3,{type:'sawtooth',v:.24,to:41});noise(2.6,{v:.18,f:120,to:900})}],
  ultra_go:['Siêu khó · bước vào',()=>{noise(1.4,{v:.6,f:6000,to:80});tone(220,1.6,{type:'sawtooth',v:.4,to:28});[880,932].forEach(f=>tone(f,1.2,{type:'sine',v:.16,to:f*.5}))}],
  ultra_tick:['Hồ sơ boss · đổi phase',()=>{tone(620,.06,{type:'triangle',v:.2,to:880})}],
  heartbeat:['Nhịp tim',()=>{tone(62,.16,{type:'sine',v:.6,to:38});tone(56,.18,{type:'sine',v:.45,to:34,at:.2})}],
  pu_tug:['Puppeteer · Kéo Co',()=>{tone(80,1,{type:'sawtooth',v:.3,to:190});noise(.6,{v:.25,f:500,to:1800,type:'bandpass'});[392,370,392].forEach((f,i)=>tone(f,.2,{type:'triangle',v:.18,at:.2+i*.16}))}],
  pu_yank:['Puppeteer · giật dây',()=>{noise(.16,{v:.4,f:900,to:2800,type:'bandpass'});tone(160,.22,{type:'triangle',v:.4,to:420})}],
  pu_play:['Puppeteer · Màn Kịch',()=>{noise(.8,{v:.25,f:500,to:2500});[523,659,784,659,880].forEach((f,i)=>tone(f,.26,{type:'triangle',v:.18,at:.1+i*.13}))}],
  pu_spot:['Puppeteer · đèn rọi',()=>{tone(1200,.05,{v:.2});noise(.05,{v:.3,f:3000});tone(587,.4,{type:'sine',v:.2,at:.05})}],
  pu_wrong:['Puppeteer · sai thứ tự',()=>{tone(220,.3,{type:'sawtooth',v:.25,to:130});tone(207,.35,{type:'sawtooth',v:.22,to:110,at:.12})}],
  pu_ally:['Puppeteer · có rối đồng minh',()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,.35,{type:'triangle',v:.18,at:i*.07}))}],
  pu_dash:['Puppeteer · rối đồng minh lao tới',()=>{tone(300,.5,{type:'sawtooth',v:.22,to:1500});noise(.5,{v:.3,f:700,to:5000,type:'bandpass'})}],
  fr_wall:['Frost · Tường Băng',()=>{noise(.9,{v:.45,f:300,to:3000});tone(70,.9,{type:'sine',v:.6,to:140});[0,.12,.24].forEach((at,i)=>tone(1300+i*300,.4,{type:'triangle',v:.16,to:2200,at:.2+at}))}],
  fr_aval:['Frost · Tuyết Lở',()=>{noise(2,{v:.4,f:120,to:600});tone(42,2,{type:'sawtooth',v:.3,to:66});tone(988,.14,{v:.16,at:.2});tone(988,.14,{v:.16,at:.45})}],
  fr_slide:['Frost · tuyết đổ xuống',()=>{noise(1.5,{v:.65,f:2600,to:90});tone(110,1.3,{type:'sine',v:.65,to:28})}],
  fr_crack:['Frost · băng vỡ',()=>{noise(.28,{v:.45,f:6000,to:900,type:'bandpass'});[2300,1800,2700].forEach((f,i)=>tone(f,.2,{type:'triangle',v:.16,to:f*.6,at:i*.04}))}],
  ab_gulp:['Abyssal · nuốt chửng',()=>{tone(130,1.6,{type:'sawtooth',v:.35,to:35});noise(1.2,{v:.4,f:900,to:90});tone(60,.6,{type:'sine',v:.7,to:30,at:1.55});noise(.4,{v:.5,f:500,to:60,at:1.55})}],
  ab_mirage:['Abyssal · ảo ảnh',()=>{[622,740,932,1109].forEach((f,i)=>tone(f,.7,{type:'sine',v:.13,to:f*.97,at:i*.11}));noise(.8,{v:.12,f:2500,to:600,type:'bandpass'})}],
  ent_x_vorath:['Hư Môn · xuất hiện',()=>{tone(36,1.6,{type:'sawtooth',v:.4,to:90,at:.1});[.7,.95].forEach(at=>{noise(.3,{v:.5,f:700,to:80,at});tone(80,.5,{type:'sine',v:.6,to:30,at})});noise(1,{v:.65,f:8000,to:160,at:1.35});[196,294,392,587,784].forEach((f,i)=>tone(f,1.5,{type:'triangle',v:.15,at:2.2+i*.05}))}],
  ent_x_drum:['Trống Đồng · xuất hiện',()=>{[.35,.8,1.2,1.5,1.72,1.9,2.2].forEach((at,i)=>{tone(i>5?55:82,i>5?1.6:.45,{type:'sine',v:.65,to:40,at});noise(.12,{v:.35,f:900,to:150,at})});[294,392,440,587].forEach((f,i)=>tone(f,1.3,{type:'triangle',v:.14,at:2.2+i*.06}))}],
  ent_x_book:['Thiên Thư · xuất hiện',()=>{noise(.3,{v:.3,f:1500,to:4000,type:'bandpass',at:.4});for(let i=0;i<16;i++){noise(.06,{v:.22,f:3500,type:'bandpass',at:.7+i*.075});tone(523*Math.pow(1.122,i%8),.3,{type:'sine',v:.12,at:.8+i*.08})}[392,494,587,784].forEach(f=>tone(f,1.4,{type:'triangle',v:.15,at:2.2}))}],
  ent_x_tide:['Giọt Đại Dương · xuất hiện',()=>{tone(1200,.18,{type:'sine',v:.35,to:300,at:.75});noise(1.4,{v:.4,f:200,to:2200,at:1.1});tone(70,1.5,{type:'sine',v:.45,to:45,at:1.2});noise(.8,{v:.55,f:4000,to:300,at:2.15});[659,880,1175].forEach((f,i)=>tone(f,1,{type:'sine',v:.14,at:2.3+i*.12}))}],
  ent_x_cam:['Thiên Cầm · xuất hiện',()=>{[262,330,392,494,523,659,784].forEach((f,i)=>{tone(f,1.1,{type:'triangle',v:.22,at:.55+i*.18});tone(f*2,.5,{type:'sine',v:.08,at:.55+i*.18})});[262,330,392,523,659,988].forEach(f=>tone(f,1.7,{type:'sine',v:.11,at:2.22}))}],
  intro_puppet:['Puppeteer · xuất hiện',()=>{[880,988,1047,988,880,698,740].forEach((f,i)=>tone(f,.5,{type:'triangle',v:.2,at:i*.22}));tone(55,2.4,{type:'sawtooth',v:.22,to:41});noise(1.4,{v:.16,f:300,to:2400,type:'bandpass',at:.3});
    noise(.5,{v:.4,f:3200,to:200,at:2.3});tone(82,1.6,{type:'sawtooth',v:.3,to:55,at:2.3});[294,349,415,554].forEach(f=>tone(f,1.4,{type:'square',v:.07,at:2.35}))}],
  die_puppet:['Puppeteer · bị hạ',()=>{for(let i=0;i<9;i++){tone(1400-i*110,.12,{type:'sawtooth',v:.16,to:300,at:.1+i*.15});noise(.06,{v:.18,f:4000,at:.1+i*.15})}tone(660,1.6,{type:'sine',v:.2,to:110,at:.8});
    noise(1.1,{v:.45,f:2000,to:80,at:2.35});tone(48,1.2,{type:'sine',v:.6,to:28,at:2.35});[880,740,698,587,440].forEach((f,i)=>tone(f,.9,{type:'triangle',v:.15,at:2.8+i*.24}))}],
  pu_weave:['Puppeteer · đan dây',()=>{[392,494,587,740].forEach((f,i)=>tone(f,.22,{type:'triangle',v:.12,to:f*1.04,at:i*.06}))}],
  pu_snap:['Puppeteer · đứt dây',()=>{tone(1500,.16,{type:'sawtooth',v:.2,to:180});noise(.1,{v:.3,f:3500,to:900,type:'bandpass'})}],
  pu_break:['Puppeteer · vỡ phòng thủ',()=>{noise(.7,{v:.4,f:5000,to:300});[523,784,1047,1568].forEach((f,i)=>tone(f,.5,{type:'triangle',v:.14,at:i*.05}))}],
  pu_charge:['Puppeteer · ngưng tụ',()=>{tone(60,1.9,{type:'sawtooth',v:.3,to:420});noise(1.9,{v:.22,f:120,to:2600,type:'bandpass'})}],
  pu_slam:['Puppeteer · quật xuống',()=>{tone(130,.8,{type:'sine',v:.7,to:30});noise(.8,{v:.55,f:2600,to:90});tone(900,.3,{type:'square',v:.12,to:80})}],
  pu_quake:['Puppeteer · rung sân khấu',()=>{tone(45,2.2,{type:'sawtooth',v:.28,to:70});noise(2.2,{v:.25,f:90,to:500});[1.7,2.4,3.1].forEach(at=>{tone(95,.3,{type:'square',v:.25,to:40,at});noise(.25,{v:.3,f:900,to:120,at})})}],
  pu_flip:['Puppeteer · đảo ngược',()=>{tone(220,1.3,{type:'sine',v:.3,to:1100,at:1.6});tone(233,1.3,{type:'sine',v:.22,to:70,at:1.6});noise(1.3,{v:.25,f:200,to:3000,type:'bandpass',at:1.6})}],
  // ---- Tricli ----
  tri_beam:['Tricli · mắt đỏ tụ lực',()=>{tone(90,1.6,{type:'sawtooth',v:.22,to:420});tone(96,1.6,{type:'sawtooth',v:.16,to:450});noise(1.2,{v:.12,f:300,to:3000,type:'bandpass'})}],
  tri_laser:['Tricli · tia huỷ diệt',()=>{tone(880,1.3,{type:'sawtooth',v:.3,to:110});tone(440,1.3,{type:'square',v:.18,to:70});noise(1.3,{v:.4,f:2500,to:200})}],
  tri_cut:['Tricli · bị cắt chiêu',()=>{noise(.3,{v:.4,f:5000,type:'highpass'});[523,784,1047].forEach((f,i)=>tone(f,.3,{type:'triangle',v:.3,at:i*.07}))}],
  tri_spore:['Tricli · phun bào tử',()=>{[0,.18,.36].forEach(at=>{tone(180,.22,{type:'sine',v:.35,to:520,at});noise(.12,{v:.2,f:700,type:'bandpass',at})})}],
  tri_splat:['Tricli · bào tử vỡ',()=>{noise(.3,{v:.4,f:900,to:150});tone(260,.25,{type:'sine',v:.3,to:60})}],
  tri_hyp:['Tricli · thôi miên',()=>{[0,.25,.5,.75,1].forEach((at,i)=>{tone(i%2?415:311,.5,{type:'sine',v:.26,to:i%2?311:415,at});tone(i%2?419:315,.5,{type:'sine',v:.18,at})})}],
  tri_judge:['Tricli · tam nhãn phán quyết',()=>{[0,.22,.44].forEach((at,i)=>tone([196,247,294][i],1,{type:'sawtooth',v:.22,at}));tone(60,1.4,{type:'sine',v:.5,at:.6});noise(.6,{v:.3,f:400,at:.6})}],
  tri_shard:['Tricli · vỡ đỉnh tam giác',()=>{noise(.2,{v:.4,f:6000,type:'highpass'});tone(1318,.3,{type:'triangle',v:.3,to:659})}],
  tri_fail:['Tricli · trúng chiêu',()=>{tone(150,.7,{type:'sawtooth',v:.35,to:40});noise(.6,{v:.4,f:600,to:80})}],
  tri_shot:['Tricli · bắn cầu lửa',()=>{tone(520,.25,{v:.22,to:130});noise(.25,{v:.25,f:1200,to:300})}],
  tri_burst:['Tricli · loạt đạn phụ',()=>{[0,.09,.18].forEach(at=>tone(700,.1,{v:.22,to:200,at}))}],
  // ---- Frost Tyrant ----
  ice_shot:['Frost · đạn băng',()=>{tone(1600,.22,{type:'triangle',v:.3,to:500});noise(.2,{v:.2,f:6000,type:'highpass'})}],
  ice_charge:['Frost · Ice Breath tụ lực',()=>{tone(300,.45,{type:'sine',v:.3,to:1800});noise(.45,{v:.2,f:1000,to:7000,type:'highpass'})}],
  ice_blast:['Frost · Ice Breath phun',()=>{noise(1,{v:.45,f:5000,to:900,type:'bandpass'});seq([2400,2000,2600,1900],.09,{type:'sine',v:.12})}],
  storm:   ['Frost · Frozen Storm (gió)',()=>{noise(2.6,{v:.2,f:400,to:1300,type:'bandpass'});noise(1.6,{v:.12,f:2200,to:600,type:'bandpass',at:1})}],
  ice_rock:['Frost · thiên thạch bão tuyết',()=>{tone(900,.3,{type:'sine',v:.2,to:300})}],
  az_freeze:['Frost · Absolute Zero đóng băng',()=>{tone(1400,1.3,{type:'triangle',v:.3,to:90});seq([2637,2349,2093,1760,1568,1319],.14,{type:'sine',v:.18,len:.4});noise(1.4,{v:.2,f:8000,to:1000,type:'highpass'})}],
  az_break:['Frost · băng nứt, phá băng',()=>{[0,.13,.21,.4].forEach(at=>noise(.07,{v:.45,f:3500,type:'bandpass',at}));tone(200,.4,{v:.2,to:500,at:.4})}],
  az_chain:['Frost · phá băng đúng 1 từ',()=>{noise(.12,{v:.35,f:4500,type:'highpass'});tone(1047,.2,{type:'triangle',v:.3,to:1568})}],
  az_counter:['Frost · phản công',()=>{noise(.6,{v:.5,f:5000,to:200});seq([523,784,1047,1568],.07,{v:.2})}],
  az_fail: ['Frost · phá băng thất bại',()=>{noise(.7,{v:.5,f:2500,to:100});seq([392,311,233],.14,{type:'sawtooth',v:.22})}],
  // ---- Null Overlord ----
  nl_corrupt:['Null · Data Corruption',()=>{for(let i=0;i<14;i++)tone(150+((i*733)%1900),.05,{v:.18,at:i*.055});noise(.8,{v:.15,f:3000,type:'bandpass'})}],
  nl_phantom:['Null · Phantom Copy',()=>{tone(300,.7,{type:'sine',v:.28,to:900});tone(311,.7,{type:'sine',v:.28,to:870,at:.08});tone(1200,.5,{v:.08,to:300,at:.3})}],
  nl_overload:['Null · System Overload',()=>{tone(60,1.6,{type:'sawtooth',v:.3,to:600});for(let i=0;i<10;i++)tone(i%2?1400:900,.06,{v:.16,at:.3+i*(.16-i*.008)});noise(.6,{v:.35,f:6000,to:200,at:1.3})}],
  nl_tp:   ['Null · dịch chuyển',()=>{tone(1800,.11,{v:.18,to:200});tone(200,.1,{v:.15,to:1600,at:.09})}],
  nl_clone:['Null · bản sao tan biến',()=>{for(let i=0;i<6;i++)tone(1500-i*220,.07,{v:.2,at:i*.04});noise(.25,{v:.2,f:2000,type:'bandpass'})}],
  nl_shot: ['Null · bắn trả',()=>{tone(90,.3,{type:'sawtooth',v:.25,to:700});tone(1300,.15,{v:.14,to:100,at:.05})}],
  nl_end:  ['Null · hết Overload',()=>{tone(700,.8,{type:'sawtooth',v:.25,to:40})}],
  // ---- Abyssal Nightmare ----
  ab_veil: ['Abyssal · Shadow Veil',()=>{noise(1.6,{v:.3,f:100,to:900});tone(70,1.6,{type:'sine',v:.45,to:45});tone(74,1.6,{type:'sine',v:.35,to:48})}],
  ab_drain:['Abyssal · Soul Drain',()=>{tone(900,1.2,{type:'sine',v:.3,to:110});tone(915,1.2,{type:'sine',v:.3,to:118});noise(1.2,{v:.2,f:3000,to:200,type:'bandpass'})}],
  ab_pulse:['Abyssal · đang hút năng lượng',()=>{tone(260,.3,{type:'sine',v:.22,to:130});tone(520,.25,{type:'sine',v:.1,to:260,at:.12})}],
  ab_tent: ['Abyssal · đứt xúc tu',()=>{noise(.2,{v:.35,f:900,to:200});tone(400,.25,{type:'triangle',v:.3,to:900,at:.05})}],
  ab_empty:['Abyssal · cạn năng lượng',()=>{seq([440,370,294,220],.1,{type:'sawtooth',v:.22})}],
  ab_realm:['Abyssal · Nightmare Realm',()=>{[55,58,82].forEach(f=>tone(f,2.2,{type:'sawtooth',v:.2,to:f*1.5}));noise(.7,{v:.35,f:4000,to:100,at:.1})}],
  ab_spawn:['Abyssal · ác mộng xuất hiện',()=>{tone(180,.4,{type:'triangle',v:.28,to:520});tone(190,.4,{type:'sine',v:.2,to:460,at:.06})}],
  ab_eye:  ['Abyssal · diệt ác mộng',()=>{tone(1500,.3,{type:'sawtooth',v:.16,to:120});noise(.18,{v:.25,f:1500})}],
  ab_warn: ['Abyssal · sắp ra đòn (!)',()=>{tone(988,.12,{v:.22});tone(988,.12,{v:.22,at:.2});tone(150,.8,{type:'sawtooth',v:.18,to:500})}],
  ab_claw: ['Abyssal · đòn vuốt bóng tối',()=>{noise(.25,{v:.45,f:5000,to:300,type:'bandpass'});tone(120,.35,{type:'sine',v:.5,to:35,at:.08})}],
  ab_beam: ['Abyssal · đòn tia hút hồn',()=>{tone(220,.7,{type:'sawtooth',v:.28,to:180});tone(227,.7,{type:'sawtooth',v:.28,to:172});noise(.7,{v:.2,f:5000,type:'highpass'})}],
  ab_laser:['Abyssal · đòn tia mắt',()=>{[0,.04,.08,.12,.16].forEach((at,i)=>tone(2200-i*200,.3,{v:.12,to:180,at}))}],
  // ---- Kỹ năng chủ động: mỗi kỹ năng một chất âm ----
  sk_shield:['Kỹ năng · Plasma Shield',()=>{tone(220,.5,{type:'sine',v:.3,to:880});seq([1319,1568,2093],.07,{type:'triangle',v:.18,len:.3});noise(.4,{v:.12,f:800,to:5000,type:'bandpass'})}],
  sk_repair:['Kỹ năng · Repair',()=>{seq([523,659,784,1047,1319],.09,{type:'sine',v:.26,len:.28});noise(.5,{v:.08,f:6000,type:'highpass'})}],
  sk_freeze:['Kỹ năng · Time Freeze',()=>{tone(2400,.9,{type:'triangle',v:.2,to:200});seq([3136,2637,2093,2637,1760],.08,{type:'sine',v:.14,len:.4});noise(.8,{v:.22,f:9000,to:2500,type:'highpass'})}],
  sk_burst:['Kỹ năng · Energy Burst',()=>{tone(90,.5,{type:'sine',v:.55,to:35});noise(.45,{v:.45,f:3000,to:150});seq([330,494,740],.04,{type:'sawtooth',v:.16})}],
  sk_cannon:['Kỹ năng · Photon Cannon',()=>{tone(200,.3,{type:'sawtooth',v:.2,to:1800});tone(1800,.8,{type:'sawtooth',v:.24,to:120,at:.27});noise(.7,{v:.35,f:6000,to:600,type:'bandpass',at:.27})}],
  sk_quantum:['Kỹ năng · Quantum Shift',()=>{for(let i=0;i<10;i++)tone(400+((i*911)%1600),.045,{type:'square',v:.1,at:i*.028});tone(160,.5,{type:'sine',v:.2,to:1200})}],
  sk_pulse:['Kỹ năng · Pulse Wave',()=>{[0,.16,.32].forEach(at=>tone(120,.35,{type:'sine',v:.45,to:300,at}));noise(1,{v:.25,f:200,to:2200,type:'bandpass'})}],
  sk_midas:['Kỹ năng · Midas Field',()=>{seq([1568,2093,1760,2349,2093,2637,3136],.055,{type:'triangle',v:.2,len:.22})}],
  sk_storm:['Kỹ năng · Meteor Storm',()=>{noise(1.4,{v:.3,f:300,to:2600,type:'bandpass'});[.2,.55,.9].forEach(at=>{tone(130,.25,{type:'sine',v:.45,to:45,at});noise(.2,{v:.25,f:900,at})})}],
  sk_oracle:['Kỹ năng · Word Oracle',()=>{[659,988,1319,1661].forEach((f,i)=>tone(f,1,{type:'sine',v:.13,at:i*.1}));tone(330,1.1,{type:'triangle',v:.16,to:660})}],
  sk_hole:['Kỹ năng · Black Hole',()=>{tone(400,1.4,{type:'sawtooth',v:.2,to:30});tone(55,1.6,{type:'sine',v:.5,to:28});noise(1.2,{v:.2,f:2000,to:80})}],
  sk_overdrive:['Kỹ năng · Aegis Overdrive',()=>{seq([262,392,523,784,1047],.06,{type:'sawtooth',v:.2,len:.3});noise(.5,{v:.3,f:5000,type:'highpass',at:.25});tone(70,.7,{type:'sine',v:.4,to:140})}],
  sk_rewind:['Kỹ năng · Chrono Rewind',()=>{for(let i=0;i<12;i++)tone(1800-i*110,.05,{type:'triangle',v:.16,at:i*(.11-i*.006)});tone(150,1,{type:'sine',v:.3,to:900,at:.2})}],
  sk_phoenix:['Kỹ năng · Phoenix Protocol',()=>{noise(1.1,{v:.4,f:500,to:4000,type:'bandpass'});seq([440,554,659,880,1109,1319],.07,{type:'sawtooth',v:.17,len:.4})}],
  sk_supernova:['Kỹ năng · Supernova',()=>{tone(100,.55,{type:'sine',v:.3,to:1600});noise(1.8,{v:.55,f:7000,to:80,at:.55});tone(65,1.6,{type:'sine',v:.6,to:25,at:.55});[523,659,784,1047].forEach(f=>tone(f,1.4,{type:'triangle',v:.12,at:.58}))}],
  sk_end:['Kỹ năng · hết hiệu lực',()=>{tone(880,.22,{type:'sine',v:.14,to:330});noise(.18,{v:.08,f:3000,type:'bandpass'})}],
  // ---- Giao diện & gacha ----
  upgrade:['Nâng cấp thành công',()=>{seq([523,784,1047,1568],.07,{type:'triangle',v:.28,len:.3});tone(130,.5,{type:'sine',v:.3,to:390});noise(.4,{v:.14,f:7000,type:'highpass',at:.2})}],
  gacha_open:['Gacha · mở khoang',()=>{tone(180,.35,{type:'sine',v:.3,to:700});noise(.3,{v:.2,f:1200,to:5000,type:'bandpass'})}],
  gacha_item:['Gacha · lật thẻ',()=>{tone(1175,.12,{type:'triangle',v:.2,to:1568})}],
  gacha_mythic:['Gacha · Mythic',()=>{tone(80,1.5,{type:'sawtooth',v:.2,to:640});noise(1.4,{v:.18,f:300,to:4000,type:'bandpass'});tone(60,1,{type:'sine',v:.55,to:30,at:1.55});noise(.8,{v:.4,f:5000,to:200,at:1.55});[392,494,587,784].forEach(f=>tone(f,1.3,{type:'triangle',v:.16,at:1.6}))}],
  gacha_celestial:['Gacha · Celestial',()=>{tone(45,3,{type:'sine',v:.5,to:90});tone(110,3,{type:'sawtooth',v:.12,to:880,at:.2});noise(2.8,{v:.16,f:200,to:7000,type:'bandpass',at:.2});
    [0,.55,1.05,1.5,1.9,2.2,2.45,2.65,2.82].forEach((at,i)=>tone(523*Math.pow(2,i/6),.3,{type:'sine',v:.14,at}));
    tone(55,1.8,{type:'sine',v:.65,to:25,at:3.05});noise(1.6,{v:.45,f:8000,to:150,at:3.05});[262,330,392,523,659,784].forEach(f=>tone(f,2.2,{type:'triangle',v:.12,at:3.15}));[1568,2093,2637,3136,2637,3136].forEach((f,i)=>tone(f,.6,{type:'sine',v:.13,at:3.45+i*.11}))}],
};
const GAP={bosshit:.1,tri_shot:.1,ice_shot:.1,nl_shot:.12,nl_tp:.2,nl_clone:.08,explode:.08,hit:.05,shoot:.05,click:.05,hurt:.15,wrong:.1},last={},log=[];
function play(name,n){
  log.push(name);if(log.length>200)log.shift();
  if(!S[name]||!ac||cfg.mute||(ac.state!=='running'&&!ac.startRendering))return;
  if(ac.currentTime-(last[name]??-9)<(GAP[name]||0))return;last[name]=ac.currentTime;amp=BOOST[name]||1;S[name][1](n);amp=1}
// ---- Nhạc nền lặp ----
const N=n=>440*Math.pow(2,(n-69)/12);                // số nốt MIDI -> Hz
// ---- Dàn nhạc chiến trận ----
// giọng dày: 2 sóng răng cưa lệch nhau, bộ lọc mở dần để đỡ chói
function voice(f,t,len,{type='sawtooth',v=.1,atk=.01,cut=1500,cutTo=0,det=9,bus}){
  const g=ac.createGain(),fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(cut,t);if(cutTo)fl.frequency.exponentialRampToValueAtTime(cutTo,t+Math.min(len,.25));
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+atk);g.gain.setTargetAtTime(v*.7,t+atk,.12);g.gain.setTargetAtTime(.0001,t+len,.05);
  fl.connect(g);g.connect(bus);
  for(const c of[-det,det]){const o=ac.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=c;o.connect(fl);o.start(t);o.stop(t+len+.35)}}
const kick=(t,v,bus)=>{tone(160,.2,{type:'sine',v,to:42,t,bus});noise(.02,{v:v*.3,f:3000,t,bus})};
const snare=(t,v,bus)=>{noise(.17,{v,f:2000,type:'bandpass',t,bus});tone(200,.11,{type:'triangle',v:v*.8,to:130,t,bus})};
const hat=(t,v,bus)=>noise(.035,{v,f:8000,type:'highpass',t,bus});
const taiko=(t,v,bus,f=95)=>{tone(f,.34,{type:'sine',v,to:f*.5,t,bus});noise(.12,{v:v*.5,f:500,to:100,t,bus})};
const crash=(t,v,bus)=>noise(1.3,{v,f:6000,to:2500,type:'highpass',t,bus});
const bass=(n,t,len,v,bus)=>{voice(N(n),t,len,{v:v*.6,cut:700,cutTo:300,det:5,bus});tone(N(n-12),len,{type:'sine',v,t,bus})};
const brass=(n,t,len,v,bus)=>{voice(N(n),t,len,{v,atk:.025,cut:700,cutTo:2600,bus});voice(N(n-12),t,len,{v:v*.55,atk:.025,cut:500,cutTo:1400,bus})};
const pad=(c,t,len,v,bus,cut=1100)=>c.forEach(n=>voice(N(n),t,len,{v,atk:len*.25,cut,det:14,bus}));
// giai điệu: [bước 1/16, nốt MIDI, độ dài]
const score=list=>{const m={};for(const[s,n,l]of list)m[s]=[n,l];return m};
const HERO=score([[0,64,6],[6,71,9],[16,69,4],[20,67,4],[24,69,8],[32,67,6],[38,72,10],[48,71,8],[56,67,8],
  [64,71,6],[70,74,10],[80,72,4],[84,71,4],[88,67,8],[96,69,6],[102,74,10],[112,69,8],[120,66,8],
  [128,76,8],[136,74,4],[140,72,4],[144,74,12],[156,76,4],[160,79,12],[172,78,4],[176,76,15],
  [192,72,8],[200,76,8],[208,79,8],[216,76,8],[224,78,8],[232,81,8],[240,83,12],[252,78,4]]);
const DOOM=score([[0,50,6],[6,51,2],[8,50,8],[16,53,6],[22,51,2],[24,50,8],[32,58,12],[44,57,4],[48,57,8],[56,61,8],
  [64,62,6],[70,63,2],[72,62,8],[80,65,6],[86,63,2],[88,62,8],[96,65,8],[104,70,8],[112,69,16],
  [128,67,12],[140,70,4],[144,67,16],[160,70,6],[166,68,2],[168,67,8],[176,63,16],[192,65,12],[204,69,4],[208,74,16],[224,73,8],[232,76,8],[240,69,16]]);
const HC={Em:[52,55,59],C:[48,52,55],G:[55,59,62],D:[50,54,57],Am:[45,48,52],B:[47,51,54],Dm:[50,53,57],Bb:[46,50,53],A:[45,49,52],Gm:[43,46,50],Eb:[51,55,58]};
const bars=s=>s.split(' ').map(k=>HC[k]);
const FIGHT=bars('Em Em C C G G D D C D Em Em Am C D B'),WAR=bars('Dm Dm Bb A Dm Dm Bb A Gm Gm Eb Eb Dm Dm A A');
function bossStep(i,t,d,bus,rage){
  const s=i%256,j=i%16,c=WAR[(s>>4)%16];
  if(j===0)pad(c.map(n=>n+12),t,d*16,.028,bus,rage?1600:1000);
  // bass dồn: móc kép, nhấn lên quãng tám
  if(rage||j%2===0||j===7||j===15)bass(c[0]-12+([6,7,14].includes(j)?12:0),t,d*.8,j%4?.2:.3,bus);
  if([0,3,6,8,11,14].includes(j))taiko(t,j%8?.26:.42,bus,j>=8?80:100);
  if(j===0||j===8||(rage&&j===10))kick(t,.45,bus);
  if(j===4||j===12)snare(t,.2,bus);
  if(rage)hat(t,j%2?.03:.06,bus);else if(j%2===0)hat(t,.035,bus);
  if(j===0&&s%64===0)crash(t,.1,bus);
  if(s%64>=60)snare(t,.07+(s%4)*.035,bus);                      // dồn trống cuối đoạn
  const m=DOOM[s];if(m){brass(m[0],t,d*m[1]*.95,.085,bus);if(rage)brass(m[0]+12,t,d*m[1]*.95,.035,bus)}}
// Vorath: hợp xướng trầm giọng thứ, chuông tang, trống nghi lễ; phase 5 thì dồn dập
const VCH=[[38,41,45],[38,41,46],[36,39,43],[37,41,44],[34,38,41],[33,37,40],[38,41,45],[33,37,43]];
const VML=score([[0,62,14],[16,65,8],[24,64,8],[32,60,14],[48,61,14],[64,58,12],[78,62,2],[80,61,14],[96,69,16],[112,67,8],[120,64,8]]);
function vorStep(i,t,d,bus,rage){const s=i%128,j=i%16,c=VCH[(s>>4)%8];
  if(j===0){pad(c.map(n=>n+12),t,d*16,.036,bus,rage?1500:900);pad(c.map(n=>n+24),t,d*16,.014,bus,1900);[c[0]+48,c[0]+48.12,c[0]+60.3].forEach((n,k)=>tone(N(n),d*13,{type:'sine',v:.1/(k+1),t,bus}));taiko(t,.55,bus,64)}
  if(j===8)taiko(t,.4,bus,74);if(j===11||j===14)taiko(t,.26,bus,88);if(rage){if(j%4===0)kick(t,.45,bus);if(j%8===4)snare(t,.2,bus);hat(t,j%2?.03:.05,bus);bass(c[j>>2&1?1:0]-12+(j%4===3?12:0),t,d*.8,.24,bus)}
  else if(j%4===0)bass(c[0]-12,t,d*3,.3,bus);if(s%64===0)crash(t,.12,bus);
  const m=VML[s];if(m){brass(m[0],t,d*m[1]*.95,rage?.08:.06,bus);voice(N(m[0]+12),t,d*m[1]*.95,{v:.024,atk:.12,cut:2600,det:18,bus})}}
const SEALCH=[[38,45,50,53],[34,41,50,53],[41,48,53,57],[36,43,52,55],[38,45,50,53],[34,41,50,53],[43,46,50,55],[45,49,52,57]];
const SEALM=score([[0,62,6],[6,65,2],[8,69,8],[16,70,6],[22,69,2],[24,65,8],[32,69,6],[38,72,2],[40,77,8],[48,76,6],[54,74,2],[56,72,8],[64,74,6],[70,77,2],[72,81,8],[80,82,6],[86,81,2],[88,77,8],[96,79,8],[104,82,8],[112,81,8],[120,85,8]]);
const DAWN=score([[0,74,3],[3,76,1],[4,78,4],[8,76,3],[11,74,1],[12,71,4],[16,74,3],[19,78,1],[20,81,4],[24,79,2],[26,78,2],[28,76,4]]);
function sealStep(i,t,d,bus){const s=i%128,j=i%16,c=SEALCH[(s>>4)%8],hi=i>=64;if(j===0){pad(c.map(n=>n+12),t,d*16,.034,bus,hi?1900:1300);pad(c.slice(1).map(n=>n+24),t,d*16,.016,bus,2600);if(s%64===0)crash(t,.13,bus)}
  if(j%4!==1)bass(c[0]-(c[0]>40?12:0),t,d*.8,j%4?.15:.26,bus);if([0,3,6,10,12,14].includes(j))taiko(t,j%8?.28:.5,bus,j>9?82:68);if(j===0||j===8)kick(t,.4,bus);if(j===4||j===12)snare(t,.16,bus);if(j%2===0)hat(t,.03,bus);
  const m=SEALM[s];if(m){brass(m[0],t,d*m[1]*.95,.085,bus);if(hi)voice(N(m[0]+12),t,d*m[1]*.95,{v:.032,atk:.08,cut:3200,det:18,bus})}}
const SONGS={
  menu:  {bpm:92,cut:8000,div:30,step(i,t,d,bus){const c=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]][(i>>3)%4];
            tone(N(c[[0,1,2,1,0,2,1,2][i%8]]+12),d*.9,{type:'triangle',v:.28,t,bus});if(i%8===0)tone(N(c[0]-12),d*7,{type:'triangle',v:.5,t,bus})}},
  battle:{bpm:132,cut:5000,div:15,wet:.22,step(i,t,d,bus){
            const s=i%256,j=i%16,c=FIGHT[(s>>4)%16],b=s>=128;
            if(j===0)pad(c.map(n=>n+12),t,d*16,.024,bus);
            if(j%4!==1)bass(c[0]-12,t,d*.8,j%4?.17:.28,bus);            // nhịp phi nước đại
            if(j===0||j===8||j===10||(b&&j===6))kick(t,.45,bus);
            if(j===4||j===12)snare(t,.2,bus);
            if(j%2===0)hat(t,j%4?.055:.03,bus);
            if(b&&(j===0||j===6||j===12))c.forEach(n=>voice(N(n+12),t,d*2.5,{v:.028,cut:2400,cutTo:900,bus}));
            if(s%128===0){crash(t,.11,bus);taiko(t,.4,bus)}
            if(s%128>=124)taiko(t,.3,bus,160-(s%4)*22);
            const m=HERO[s];if(m)brass(m[0],t,d*m[1]*.95,.075,bus)}},
  boss:  {bpm:126,cut:4500,div:15,wet:.3,step(i,t,d,bus){bossStep(i,t,d,bus,false)}},
  vorath:{bpm:104,cut:4200,div:15,wet:.42,step(i,t,d,bus){vorStep(i,t,d,bus,false)}},
  vorath5:{bpm:138,cut:5600,div:15,wet:.36,step(i,t,d,bus){vorStep(i,t,d,bus,true)}},
  omen:{bpm:60,cut:2200,div:30,wet:.6,step(i,t,d,bus){if(i%8===0)[26,33,38].forEach(n=>voice(N(n),t,d*8,{v:.07,atk:1.4,cut:420,det:16,bus}));if(i%4===0){taiko(t,.5,bus,62);taiko(t+.22,.34,bus,54)}if(i%16===6)voice(N(74),t,d*3,{v:.02,atk:.6,cut:1800,bus})}},
  // màn phong ấn: hợp xướng dâng dần rồi vỡ oà; dawn: bình minh giọng trưởng
  seal:{bpm:116,cut:5600,div:15,wet:.42,step(i,t,d,bus){sealStep(i,t,d,bus)}},
  dawn:{bpm:76,cut:6500,div:30,wet:.6,step(i,t,d,bus){const c=[[50,57,62,66],[47,54,59,62],[43,50,59,62],[45,52,61,64]][(i>>3)%4],j=i%8;if(j===0){pad(c,t,d*8,.034,bus,1500);tone(N(c[0]-12),d*7.5,{type:'sine',v:.3,t,bus})}tone(N(c[[0,2,3,2,1,3,2,3][j]]+12),d*2.6,{type:'sine',v:.15,t,bus});const m=DAWN[i%32];if(m)voice(N(m[0]),t,d*m[1],{v:.05,atk:.16,cut:2600,det:12,bus})}},
  boss3: {bpm:148,cut:5500,div:15,wet:.3,step(i,t,d,bus){bossStep(i,t,d,bus,true)}},
};
// độ vang tạo bằng tiếng ồn tắt dần
let verb=null;
function hall(){if(verb)return verb;const len=ac.sampleRate*1.6|0,b=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
  verb=ac.createConvolver();verb.buffer=b;verb.connect(musicBus);return verb}
function schedule(){
  if(!song)return;const s=SONGS[song.name],d=s.div/s.bpm;           // d = độ dài 1 bước
  if(song.t<ac.currentTime)song.t=ac.currentTime+.05;
  while(song.t<ac.currentTime+.3){s.step(song.i++,song.t,d,song.g);song.t+=d}}
function fadeOut(x){const t=ac.currentTime;x.g.gain.cancelScheduledValues(t);x.g.gain.setValueAtTime(x.g.gain.value,t);x.g.gain.linearRampToValueAtTime(0,t+1);setTimeout(()=>x.g.disconnect(),1600)}
function music(name){
  want=name;if(!ac||(ac.state!=='running'&&!ac.startRendering))return;
  if((song&&song.name)===name||(!song&&!name))return;
  if(song){fadeOut(song);song=null}
  if(!name){clearInterval(timer);timer=null;return}
  const g=ac.createGain(),t=ac.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+1);const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=SONGS[name].cut;g.connect(lp);lp.connect(musicBus);if(SONGS[name].wet){const w=ac.createGain();w.gain.value=SONGS[name].wet;lp.connect(w);w.connect(hall())}
  song={name,g,i:0,t:t+.05};schedule();if(!timer)timer=setInterval(schedule,100)}
// Trình duyệt chỉ cho phát tiếng sau thao tác đầu tiên
function unlock(){if(!init())return;if(ac.state==='suspended')ac.resume().then(()=>music(want));else music(want)}
['pointerdown','keydown'].forEach(e=>addEventListener(e,unlock,true));
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
return{duck,play,music,set,init,log,tick:schedule,list:Object.entries(S).map(([k,v])=>[k,v[0]]),get cfg(){return cfg},get song(){return want}};
})();
