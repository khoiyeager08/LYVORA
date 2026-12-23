// ===== Đợt v31: bộ phận động, đạn riêng và màn xuất hiện của 6 tàu Mythic + 3 tàu Celestial mới (chỉ hình ảnh) =====
(()=>{
const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,seg=(s,a,b)=>cl((s-a)/(b-a)),eo=v=>1-(1-cl(v))**3,ei=v=>cl(v)**3,lerp=(a,b,k)=>a+(b-a)*k;
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const glow=(g,x,y,r,col,a=1)=>{if(r<=0||a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${cl(a)})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const line=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=Math.max(.3,w);g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const poly=(g,p,f,s,w=1.5)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const dot=(g,x,y,r,f)=>{if(r<=0)return;g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const ring=(g,x,y,r,c,w,sy=1)=>{if(r<=0||w<=0)return;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,r*sy,0,0,TAU);g.stroke()};
const star=(g,x,y,n,r1,r2,rot,f)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,r=i%2?r2:r1;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()};
const add=(g,f)=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
const mirror=(g,f)=>{f(-1);g.save();g.scale(-1,1);f(1);g.restore()};
const ribbon=(g,tr,col,w,off=0,freq=0,t=0,a=.8)=>{for(let i=1;i<tr.length;i++){const k=i/tr.length,o=p=>off*Math.sin(p*freq+t*14)*(1-p/tr.length*.3);line(g,[[tr[i-1][0]+o(i-1),tr[i-1][1]],[tr[i][0]+o(i),tr[i][1]]],`rgba(${col},${a*k})`,w*k)}};
const each=(tr,f)=>tr.forEach(([x,y],i)=>f(x,y,(i+1)/tr.length,i));
// hình nhỏ dùng lại
const flutter=(g,x,y,s,t,col,edge)=>{const f=.55+.45*Math.abs(Math.sin(t));g.save();g.translate(x,y);g.scale(s,s);for(const d of[-1,1]){g.save();g.scale(d*f,1);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(8,-18,24,-16,19,-3);g.quadraticCurveTo(14,2,0,2);g.bezierCurveTo(18,4,16,18,7,15);g.quadraticCurveTo(1,9,0,2);g.fillStyle=col;g.fill();g.strokeStyle=edge;g.lineWidth=1.2;g.stroke();g.restore()}line(g,[[0,-7],[0,10]],edge,2.4);g.restore()};
const lacBird=(g,x,y,a,s,col)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);line(g,[[6,0],[34,-2]],col,2.2);poly(g,[[8,-4],[-6,-5],[-22,-1],[-34,-9],[-30,0],[-36,8],[-20,3],[-4,6],[8,2]],col);poly(g,[[0,-3],[-14,-22],[-18,-12],[-24,-16],[-10,-1]],col);line(g,[[4,-4],[-2,-12]],col,1.6);dot(g,6,-1,1.3,'#3a2408');g.restore()};
const piece=(g,x,y,k,s,col)=>{g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';const base=()=>poly(g,[[-9,12],[9,12],[7,7],[-7,7]],col,'#2a1c4a',1.4);
  if(k===0){poly(g,[[-4,7],[4,7],[2,-4],[-2,-4]],col,'#2a1c4a');dot(g,0,-8,5,col)}else if(k===1)poly(g,[[-7,7],[-7,-8],[-4,-8],[-4,-4],[-1.5,-4],[-1.5,-8],[1.5,-8],[1.5,-4],[4,-4],[4,-8],[7,-8],[7,7]],col,'#2a1c4a');
  else poly(g,[[-6,7],[-4,-1],[-10,-2],[-8,-7],[0,-13],[3,-17],[5,-11],[8,-4],[6,7]],col,'#2a1c4a');base();g.restore()};
const LETTERS='ABCDEFGHIJKLMNOPQRSTUVWXYZ',glyph=(g,ch,x,y,s,col)=>{g.font=`700 ${s}px "Chakra Petch",serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(ch,x,y)};
const seal=(g,x,y,s,a)=>{g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha*=a;g.fillStyle='#d8321f';g.fillRect(-10,-10,20,20);line(g,[[-6,-5],[6,-5]],'#ffe8d8',2);line(g,[[0,-5],[0,6]],'#ffe8d8',2);line(g,[[-6,1],[6,1]],'#ffe8d8',2);line(g,[[-6,6],[6,6]],'#ffe8d8',2);g.restore()};
const enso=(g,x,y,r,a0,len,w,col)=>{for(let i=0;i<26;i++){const k=i/26;g.strokeStyle=col;g.lineWidth=Math.max(.4,w*(1-k*.85));g.beginPath();g.arc(x,y,r,a0+k*len,a0+(k+1/22)*len);g.stroke()}};
// mặt trống đồng: mặt trời 14 cánh, vành răng cưa, vành chấm, đàn chim Lạc
function drumFace(g,R,t,a,unfold=4,birds=6){const c=k=>`rgba(255,216,144,${k*a})`;g.save();
  if(unfold>0){g.save();g.rotate(t*.25);star(g,0,0,14,R*.34*cl(unfold),R*.14*cl(unfold),0,c(.55));ring(g,0,0,R*.38*cl(unfold),c(.9),R*.018);g.restore()}
  const u2=cl(unfold-1);if(u2){g.save();g.rotate(-t*.35);ring(g,0,0,R*.52*u2,c(.8),R*.012);for(let i=0;i<40;i++){g.rotate(TAU/40);poly(g,[[R*.53*u2,-R*.03],[R*.62*u2,0],[R*.53*u2,R*.03]],c(.5))}ring(g,0,0,R*.64*u2,c(.8),R*.012);g.restore()}
  const u3=cl(unfold-2);if(u3){ring(g,0,0,R*.93*u3,c(.75),R*.015);for(let i=0;i<birds;i++){const an=t*.7+i*TAU/birds;lacBird(g,Math.cos(an)*R*.8*u3,Math.sin(an)*R*.8*u3,an+Math.PI/2,R*.0042*u3,c(.95))}}
  const u4=cl(unfold-3);if(u4){g.save();g.rotate(t*.18);for(let i=0;i<64;i++){const an=i*TAU/64;dot(g,Math.cos(an)*R*u4,Math.sin(an)*R*u4,R*.012,c(.8))}ring(g,0,0,R*1.06*u4,c(.9),R*.022);g.restore()}g.restore()}

// ---------------- bộ phận động quanh tàu: (g,R,t,front) ----------------
Object.assign(SHIPX,{
x_lantern(g,R,t,front){const horse=(x,y,z,al,flip)=>{g.save();g.translate(x,y);g.scale(z*flip,z);const k=Math.sin(t*9+x*.1);poly(g,[[-14,-2],[-6,-8],[6,-7],[10,-18],[14,-19],[19,-12],[13,-10],[11,0],[-10,1]],`rgba(40,8,4,${al})`,`rgba(255,200,110,${al})`,1.2);
    for(const[lx,d]of[[-10,1],[-5,-1],[6,1],[10,-1]])line(g,[[lx,0],[lx+d*k*5,8],[lx+d*k*8,13]],`rgba(40,8,4,${al})`,2.6);line(g,[[-14,-2],[-22,3+k*3]],`rgba(40,8,4,${al})`,3);dot(g,-1,-13,3.2,`rgba(40,8,4,${al})`);line(g,[[-1,-11],[1,-7],[9,-19]],`rgba(40,8,4,${al})`,2);g.restore()};
  if(!front)add(g,()=>{glow(g,0,0,R*1.55,'255,170,70',.38+.05*Math.sin(t*7));for(let i=0;i<10;i++){const a=t*.5+i*TAU/10;g.fillStyle='rgba(255,210,120,.09)';g.beginPath();g.moveTo(0,0);g.arc(0,0,R*1.5,a,a+.26);g.fill()}});
  for(let i=0;i<6;i++){const a=t*.9+i*TAU/6,x=Math.cos(a)*R*1.14,y=Math.sin(a)*R*.42+R*.08;if((Math.sin(a)>0)!==front)continue;const z=R*.0095*(1+.22*Math.sin(a));glow(g,x,y-4,R*.3,'255,190,90',.75);horse(x,y,z,1,Math.sin(a)>0?-1:1)}
  if(front)add(g,()=>{for(let i=0;i<7;i++){const p=(t*.22+i/7)%1,x=Math.sin(i*3.3+t)*R*1.05,y=R*(1-p*2.1);g.fillStyle=`rgba(255,${150+i*12},60,${Math.sin(p*3.14)*.85})`;g.beginPath();g.ellipse(x,y,R*.045,R*.06,0,0,TAU);g.fill();glow(g,x,y,R*.11,'255,180,80',Math.sin(p*3.14)*.6)}})},
x_moth(g,R,t,front){if(front){add(g,()=>{for(let i=0;i<14;i++){const p=(t*.28+rn(i))%1,d=i%2?1:-1;star(g,d*R*(.25+rn(i+3)*.8)+Math.sin(t*2+i)*R*.07,-R*.4+p*R*1.6,4,R*.04*Math.sin(p*3.14),R*.008,0,`rgba(255,240,170,${Math.sin(p*3.14)})`)}});return}
  g.save();g.translate(0,-R*.55);add(g,()=>{glow(g,0,0,R*.9,'255,224,122',.25)});g.fillStyle='rgba(255,236,170,.75)';g.beginPath();g.arc(0,0,R*.62,Math.PI*.85,Math.PI*2.15);g.quadraticCurveTo(0,-R*.3,-Math.cos(Math.PI*.15)*R*.62,Math.sin(Math.PI*.15)*R*.62);g.fill();g.restore();
  const flap=Math.sin(t*3.4)*.14;mirror(g,()=>{g.save();g.rotate(flap);g.beginPath();g.moveTo(-R*.1,-R*.2);g.bezierCurveTo(-R*.7,-R*1.25,-R*1.3,-R*.85,-R*1.14,-R*.25);g.quadraticCurveTo(-R*.9,R*.1,-R*.1,R*0);g.fillStyle='rgba(150,255,190,.22)';g.fill();g.strokeStyle='rgba(220,255,200,.7)';g.lineWidth=1.3;g.stroke();
    for(let i=0;i<5;i++)line(g,[[-R*.12,-R*.14],[-R*(.7+i*.09),-R*(.85-i*.2)]],'rgba(255,240,170,.35)',1);g.beginPath();g.moveTo(-R*.4,R*.5);g.quadraticCurveTo(-R*.62,R*1.05+Math.sin(t*3)*R*.08,-R*.35+Math.sin(t*2.4)*R*.1,R*1.4);g.strokeStyle='rgba(180,255,190,.8)';g.lineWidth=R*.04;g.stroke();g.restore()})},
x_ink(g,R,t,front){if(front){g.save();g.translate(R*.86,-R*.42+Math.sin(t*2)*R*.05);g.rotate(Math.sin(t*1.3)*.1);seal(g,0,0,R*.014,1);g.restore();
    for(let i=0;i<6;i++){const p=(t*.4+i/6)%1;g.fillStyle=`rgba(232,228,218,${.85*(1-p)})`;g.beginPath();g.ellipse(Math.sin(i*4.1)*R*.55,R*(.55+p*.9),R*.028*(1-p*.5),R*.06*(1-p*.5),0,0,TAU);g.fill()}return}
  glow(g,0,0,R*1.25,'232,228,218',.14);enso(g,0,0,R*1.02,t*.6,5.4,R*.15,'rgba(232,228,218,.7)');enso(g,0,0,R*.82,-t*.45+2,3.6,R*.055,'rgba(255,74,58,.75)');
  mirror(g,()=>{g.strokeStyle='rgba(232,228,218,.55)';g.lineCap='round';for(let i=0;i<3;i++){const s=Math.sin(t*2.2+i*1.7)*R*.1;g.lineWidth=R*(.07-i*.018);g.beginPath();g.moveTo(-R*.3,R*(.3+i*.1));g.bezierCurveTo(-R*.8,R*(.3+i*.2)+s,-R*.9,R*(.9+i*.1),-R*(1.15+i*.08)+s,R*(.7+i*.22));g.stroke()}})},
x_pixel(g,R,t,front){const px=(x,y,s,c)=>{g.fillStyle=c;g.fillRect(Math.round(x/s)*s,Math.round(y/s)*s,s,s)},C=['#4ae8ff','#ff4ad8','#ffe44a','#7dff6a'];
  if(!front){add(g,()=>{for(let i=0;i<26;i++){const p=(t*.8+rn(i))%1;g.globalAlpha=1-p;px((rn(i+2)-.5)*R*.9,R*.55+p*R*.95,R*.09*(1-p*.5),C[i%4])}g.globalAlpha=1});}
  const SHP=[[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]]];
  for(let k=0;k<4;k++){const a=Math.floor((t*.7+k*.25)*16)/16*TAU,x=Math.cos(a)*R*1.14,y=Math.sin(a)*R*.55;if((Math.sin(a)>0)!==front)continue;const s=R*.085;for(const[i,j]of SHP[k]){g.fillStyle=C[k];g.fillRect(x+i*s-s,y+j*s-s,s*.9,s*.9);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(x+i*s-s,y+j*s-s,s*.9,s*.22)}}
  if(front&&Math.floor(t*9)%11===0)for(let i=0;i<3;i++){const y=(rn(Math.floor(t*9)+i)-.5)*R*1.6;g.fillStyle=C[i];g.globalAlpha=.6;g.fillRect(-R*.8+(i-1)*R*.1,y,R*1.6,R*.035);g.globalAlpha=1}},
x_chess(g,R,t,front){if(!front){g.save();g.translate(0,R*.62);g.scale(1,.34);g.rotate(t*.3);const s=R*.34;for(let i=-3;i<3;i++)for(let j=-3;j<3;j++){const d=Math.hypot(i+.5,j+.5);if(d>3)continue;g.fillStyle=(i+j)&1?`rgba(255,200,74,${.5*(1-d/3.4)})`:`rgba(120,80,220,${.5*(1-d/3.4)})`;g.fillRect(i*s,j*s,s,s)}g.restore();add(g,()=>glow(g,0,0,R*1.1,'255,200,74',.14))}
  for(let k=0;k<5;k++){const a=t*.75+k*TAU/5,x=Math.cos(a)*R*1.18,y=Math.sin(a)*R*.5-R*.05;if((Math.sin(a)>0)!==front)continue;piece(g,x,y+Math.sin(t*3+k)*R*.04,k%3,R*.011*(1+.18*Math.sin(a)),k%2?'#8a6ad0':'#f4e8c8')}},
x_lion(g,R,t,front){if(front){const blink=Math.sin(t*1.6)>.93;mirror(g,()=>{if(blink){dot(g,-R*.24,-R*.48,R*.15,'#c4201a');line(g,[[-R*.36,-R*.47],[-R*.12,-R*.47]],'#ffd23a',R*.035)}g.strokeStyle='#fff6e8';g.lineWidth=R*.03;g.lineCap='round';for(let i=0;i<5;i++){g.beginPath();g.moveTo(-R*.45,-R*(.66-i*.07));g.quadraticCurveTo(-R*.62,-R*(.72-i*.1)+Math.sin(t*5+i)*R*.03,-R*(.66+i*.03),-R*(.56-i*.12)+Math.sin(t*4+i)*R*.05);g.stroke()}});
    add(g,()=>{for(let i=0;i<10;i++){const p=(t*.9+rn(i))%1;star(g,(rn(i+5)-.5)*R*2.1,R*.9-p*R*1.9,4,R*.07*Math.sin(p*3.14),R*.014,p*3,i%2?'#ffd23a':'#ff6a4a')}});return}
  add(g,()=>glow(g,0,-R*.1,R*1.3,'255,90,40',.24));mirror(g,()=>{for(let i=0;i<2;i++){g.beginPath();g.moveTo(-R*.25,R*(.15+i*.2));const P=[];for(let j=1;j<=10;j++)P.push([-R*.25-j*R*(.085+i*.012),R*(.15+i*.2)+j*R*(.03+i*.07)+Math.sin(t*5-j*.6+i*2)*R*.022*j]);line(g,[[-R*.25,R*(.15+i*.2)],...P],i?'rgba(255,210,58,.85)':'rgba(255,58,58,.85)',R*.085)}});
  const beat=(t*1.8)%1;ring(g,0,0,R*(.75+beat*.55),`rgba(255,210,58,${.6*(1-beat)})`,R*.05*(1-beat))},
x_drum(g,R,t,front){if(front){const b=(t*1.1)%1;add(g,()=>ring(g,0,0,R*(.2+b*1.2),`rgba(111,255,216,${.55*(1-b)})`,R*.03*(1-b)));return}
  add(g,()=>glow(g,0,0,R*1.5,'255,190,90',.22));drumFace(g,R*1.18,t,.9,4,6)},
x_book(g,R,t,front){if(front){add(g,()=>{for(let i=0;i<9;i++){const a=t*.8+i*TAU/9,x=Math.cos(a)*R*1.14,y=Math.sin(a)*R*.62+Math.sin(t*2+i)*R*.08;if(Math.sin(a)<0)continue;glow(g,x,y,R*.12,'255,212,90',.55);glyph(g,LETTERS[(i*3+Math.floor(t*1.5))%26],x,y,R*.17,'#fff8e0')}});return}
  add(g,()=>{glow(g,0,-R*.1,R*1.35,'255,220,140',.28);for(let i=0;i<9;i++){const a=t*.8+i*TAU/9;if(Math.sin(a)>=0)continue;glyph(g,LETTERS[(i*3+Math.floor(t*1.5))%26],Math.cos(a)*R*1.14,Math.sin(a)*R*.62,R*.13,'rgba(255,232,170,.75)')}});
  mirror(g,()=>{for(let i=0;i<5;i++){const p=(t*.5+i/5)%1,a=-1.25+p*1.9,L=R*(1.34-Math.abs(p-.5)*.5),al=Math.sin(p*3.14);g.save();g.rotate(a*.55);g.beginPath();g.moveTo(-R*.08,-R*.36);g.quadraticCurveTo(-L*.6,-R*.78-p*R*.1,-L,-R*.42);g.lineTo(-L*.92,R*.16);g.quadraticCurveTo(-L*.5,-R*.06,-R*.08,R*.24);g.fillStyle=`rgba(255,246,224,${.3*al})`;g.fill();g.strokeStyle=`rgba(255,212,90,${.85*al})`;g.lineWidth=1.3;g.stroke();for(let j=0;j<4;j++)line(g,[[-L*.78,-R*(.38-j*.11)],[-L*.3,-R*(.34-j*.11)]],`rgba(190,160,255,${.6*al})`,1.2);g.restore()}})},
x_tide(g,R,t,front){if(front){add(g,()=>{for(let i=0;i<9;i++){const p=(t*.35+rn(i))%1,x=(rn(i+4)-.5)*R*2+Math.sin(t*3+i)*R*.05,y=R*(.95-p*2),r=R*(.02+rn(i+1)*.045);ring(g,x,y,r,`rgba(200,250,255,${Math.sin(p*3.14)})`,1.2);dot(g,x-r*.3,y-r*.3,r*.3,`rgba(255,255,255,${Math.sin(p*3.14)})`)}});
    for(let i=0;i<16;i++){const a=t*1.1+i*TAU/16,x=Math.cos(a)*R*1.16,y=Math.sin(a)*R*.4+R*.12+Math.sin(a*3+t*4)*R*.07;if(Math.sin(a)>0)dot(g,x,y,R*.035*(1+Math.sin(a)*.6),'rgba(150,240,255,.9)')}return}
  add(g,()=>{glow(g,0,0,R*1.4,'58,255,216',.2);for(let i=0;i<16;i++){const a=t*1.1+i*TAU/16;if(Math.sin(a)<=0)dot(g,Math.cos(a)*R*1.16,Math.sin(a)*R*.4+R*.12+Math.sin(a*3+t*4)*R*.07,R*.025,'rgba(150,220,255,.7)')}
    mirror(g,()=>{for(let k=0;k<3;k++){const P=[];for(let j=0;j<=16;j++){const u=j/16;P.push([-R*(.15+u*1.2),-R*(.1+k*-.22)-Math.sin(u*2.4)*R*(.55-k*.2)+Math.sin(t*3.2-u*7+k)*R*.11*u])}line(g,P,`rgba(${k?'58,190,255':'190,250,255'},${.75-k*.15})`,R*(.085-k*.018));dot(g,P[16][0],P[16][1],R*.05,'rgba(230,255,255,.9)')}})})},
});

// ---------------- đạn, đuôi, chớp nòng, va chạm ----------------
WPN.add({
x_lantern:{name:'Hoa Đăng',desc:'Đèn lồng xoay toả nan sáng, khi trúng bung đèn hoa đăng bay lên.',col:'255,170,70',
 trail(g,tr,t){ribbon(g,tr,'255,110,40',18,0,0,t,.4);ribbon(g,tr,'255,240,170',3,14,.8,t,.95);each(tr,(x,y,k,i)=>{if(i%2){const px=x+Math.sin(i*5+t*6)*20;glow(g,px,y,9*k+2,'255,190,90',k*.9);g.fillStyle=`rgba(255,220,140,${k})`;g.fillRect(px-2*k,y-3*k,4*k,6*k)}})},
 shot(g,t){glow(g,0,0,36,'255,170,70',.75);for(let i=0;i<8;i++){const a=t*5+i*TAU/8;line(g,[[Math.cos(a)*16,Math.sin(a)*16],[Math.cos(a)*29,Math.sin(a)*29]],'rgba(255,220,130,.8)',2)}g.beginPath();g.ellipse(0,0,13,17,0,0,TAU);g.fillStyle='#ff6a2a';g.fill();for(const k of[-.6,0,.6])line(g,[[k*13,-14],[k*17,0],[k*13,14]],'#ffe27a',1.6);for(const y of[-18,18]){g.fillStyle='#ffd23a';g.fillRect(-9,y-2.5,18,5)}line(g,[[0,20],[Math.sin(t*16)*4,31]],'#ff3a2a',3);dot(g,0,0,4.5,'#fffbe0')},
 muzzle(g,k){for(let i=0;i<8;i++){const a=i*TAU/8+k*2;line(g,[[0,-8],[Math.cos(a)*44*(1.2-k),-8+Math.sin(a)*44*(1.2-k)]],`rgba(255,200,100,${k})`,4*k)}},
 hit(g,k,t,s){const a=1-k,e=eo(k*1.4);glow(g,0,0,30+e*36,'255,180,80',a);for(let i=0;i<10;i++){const an=i*TAU/10+k*2.2,d=20+e*44;line(g,[[Math.cos(an)*d*.4,Math.sin(an)*d*.4],[Math.cos(an)*d*1.5,Math.sin(an)*d*1.5]],`rgba(255,220,130,${a*.7})`,7*a+.5)}for(let i=0;i<8;i++){const x=(rn(i+s)-.5)*120*e,y=(rn(i+s+3)-.3)*46*e-k*k*90*(.5+rn(i));g.fillStyle=`rgba(255,${120+i*14},50,${a})`;g.beginPath();g.ellipse(x,y,7,9,0,0,TAU);g.fill();g.fillStyle=`rgba(255,240,180,${a})`;g.fillRect(x-4,y-11,8,3)}ring(g,0,0,e*76,`rgba(255,230,150,${a})`,4*a)}},
x_moth:{name:'Phấn Nguyệt',desc:'Đàn bướm đêm bay xoắn, khi trúng nở đôi cánh trăng.',col:'184,240,176',
 trail(g,tr,t){each(tr,(x,y,k,i)=>{const o=Math.sin(i*1.3-t*12)*18*(1.1-k);star(g,x+o,y,4,5*k+1,1,t*3+i,`rgba(255,235,150,${k})`);dot(g,x-o,y+4,2.5*k,`rgba(170,255,200,${k*.8})`)})},
 shot(g,t){glow(g,0,0,30,'190,255,180',.6);flutter(g,0,0,1.15,t*26,'rgba(190,255,200,.92)','#ffe07a');for(const s of[-1,1])flutter(g,s*22,13+Math.sin(t*14+s)*4,.55,t*31+s*2,'rgba(210,180,255,.9)','#fff0b0')},
 muzzle(g,k){for(let i=0;i<5;i++){const a=-1.57+(i-2)*.55;flutter(g,Math.cos(a)*38*(1.2-k),Math.sin(a)*38*(1.2-k),.6*k+.15,k*9+i,'rgba(200,255,200,.9)','#ffe07a')}},
 hit(g,k,t,s){const a=1-k,o=Math.sin(Math.min(1,k*2)*1.57);g.save();g.scale(1.4+o*1.6,1.4+o*1.6);g.globalAlpha=a;flutter(g,0,0,1,1.57+Math.sin(k*9)*.3,'rgba(150,255,190,.45)','#fff0a0');g.restore();for(let i=0;i<16;i++){const an=i*TAU/16+s,d=o*(40+rn(i)*44);star(g,Math.cos(an)*d,Math.sin(an)*d+k*k*40,4,8*a,1.6,k*6,`rgba(255,235,150,${a})`)}ring(g,0,0,o*62,`rgba(190,255,200,${a})`,2.5*a)}},
x_ink:{name:'Nhất Bút',desc:'Một nét bút phóng thẳng, khi trúng vung vòng mực và đóng ấn son.',col:'232,228,218',
 trail(g,tr,t){ribbon(g,tr,'232,228,218',24,0,0,t,.5);ribbon(g,tr,'255,255,250',9,5,.6,t,.95);each(tr,(x,y,k,i)=>{if(i%2===0)dot(g,x+Math.sin(i*5.3)*19,y+Math.cos(i*3.1)*7,3.2*(1-k)+1,`rgba(232,228,218,${k})`)})},
 shot(g,t){glow(g,0,0,26,'255,90,70',.4);g.beginPath();g.moveTo(0,-30);g.bezierCurveTo(16,-10,13,6,4,12);g.quadraticCurveTo(9,22,2+Math.sin(t*20)*4,34);g.quadraticCurveTo(-4,18,-7,12);g.bezierCurveTo(-15,2,-13,-12,0,-30);g.fillStyle='#f4f1e8';g.fill();line(g,[[0,-22],[0,4]],'#1a1620',3);seal(g,0,9,.5,1)},
 muzzle(g,k){enso(g,0,-8,30*(1.3-k),-2+k*4,4.8,11*k,`rgba(232,228,218,${k})`)},
 hit(g,k,t,s){const a=1-k,q=Math.min(1,k*2.6);enso(g,0,0,46+k*16,s,TAU*.92*q,17*a+2,`rgba(232,228,218,${a})`);for(let i=0;i<14;i++){const an=rn(i)*TAU,d=eo(k*1.4)*(34+rn(i+9)*56);dot(g,Math.cos(an)*d,Math.sin(an)*d,(2+rn(i+4)*5)*a,`rgba(232,228,218,${a})`)}line(g,[[-50*q,18],[50*q,-20]],`rgba(255,250,240,${a})`,8*a);g.globalCompositeOperation='source-over';seal(g,0,0,1.5+Math.max(0,.6-k*3)*2,Math.min(1,a*1.8))}},
x_pixel:{name:'Combo x99',desc:'Đạn khối vuông, khi trúng vỡ thành pixel và nhảy điểm.',col:'74,232,255',
 trail(g,tr,t){const C=['74,232,255','255,74,216','255,228,74'];each(tr,(x,y,k,i)=>{const s=4+Math.round(k*3)*3;g.fillStyle=`rgba(${C[(i+Math.floor(t*12))%3]},${k*.75})`;g.fillRect(Math.round((x+((i%3)-1)*11)/4)*4-s/2,Math.round(y/4)*4-s/2,s,s)})},
 shot(g,t){glow(g,0,0,26,'74,232,255',.55);const M=['...#...','..###..','.##o##.','##ooo##','.#o#o#.','..#.#..'],s=5;M.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;g.fillStyle=c==='o'?'#fff':Math.floor(t*14)%2?'#4ae8ff':'#ff4ad8';g.fillRect((i-3.5)*s,(j-3)*s,s,s)}))},
 muzzle(g,k){g.fillStyle=`rgba(255,228,74,${k})`;const d=Math.round((1-k)*6)*5+10;for(let i=0;i<8;i++){const a=i*TAU/8;g.fillRect(Math.cos(a)*d-4,Math.sin(a)*d-12,8,8)}},
 hit(g,k,t,s){const a=1-k,C=['#4ae8ff','#ff4ad8','#ffe44a','#7dff6a'];g.globalAlpha=a;for(let i=0;i<34;i++){const an=rn(i)*TAU,d=Math.floor(eo(k)*(20+rn(i+7)*70)/6)*6,z=4+Math.floor(rn(i+2)*3)*3;g.fillStyle=C[i%4];g.fillRect(Math.cos(an)*d-z/2,Math.sin(an)*d-z/2+k*k*46,z,z)}glyph(g,'+99',0,-24-k*34,22,'#fff');if(k<.25){g.fillStyle='#fff';g.fillRect(-26,-6,52,12);g.fillRect(-6,-26,12,52)}g.globalAlpha=1}},
x_chess:{name:'Chiếu Tướng',desc:'Quân cờ lao đi theo nước mã, khi trúng mở bàn cờ và khoá mục tiêu.',col:'255,200,74',
 trail(g,tr,t){ribbon(g,tr,'150,110,240',16,0,0,t,.45);each(tr,(x,y,k,i)=>{if(i%2)return;const s=9*k+2;g.save();g.translate(x+(i%4?15:-15),y);g.rotate(.785+t*4);g.fillStyle=`rgba(255,200,74,${k})`;g.fillRect(-s/2,-s/2,s,s);g.restore()})},
 shot(g,t){glow(g,0,0,30,'255,200,74',.6);piece(g,0,0,Math.floor(t*6)%3,1.7,'#fff3cc');ring(g,0,14,17,'rgba(255,220,120,.9)',2,.3)},
 muzzle(g,k){g.save();g.translate(0,-10);g.rotate(k*1.6);const s=12*(1.6-k);for(let i=-2;i<2;i++)for(let j=-2;j<2;j++)if((i+j)&1){g.fillStyle=`rgba(255,200,74,${k*.8})`;g.fillRect(i*s,j*s,s,s)}g.restore()},
 hit(g,k){const a=1-k,o=eo(k*2.4),s=18;g.save();g.rotate(.785*(1-o));for(let i=-3;i<3;i++)for(let j=-3;j<3;j++){if(Math.hypot(i+.5,j+.5)>3.3*o)continue;g.fillStyle=(i+j)&1?`rgba(255,200,74,${a*.75})`:`rgba(130,90,230,${a*.55})`;g.fillRect(i*s,j*s,s,s)}g.restore();g.globalAlpha=Math.min(1,a*1.7);piece(g,0,-70+ei(k*3.2)*70,2,2.6,'#fff3cc');g.globalAlpha=1;ring(g,0,0,24+k*56,`rgba(255,230,150,${a})`,4*a)}},
x_lion:{name:'Pháo Hội',desc:'Ngọc lửa kéo dải lụa, khi trúng nổ pháo hoa và xác pháo đỏ.',col:'255,90,50',
 trail(g,tr,t){ribbon(g,tr,'255,58,58',9,17,.8,t,.95);ribbon(g,tr,'255,210,58',7,-17,.8,t,.95);each(tr,(x,y,k,i)=>{if(i%2)star(g,x+Math.sin(i*7+t*20)*22,y,4,6*k,1.2,i,`rgba(255,240,170,${k})`)})},
 shot(g,t){glow(g,0,0,32,'255,120,40',.75);dot(g,0,0,13,'#ff3a2a');ring(g,0,0,13,'#ffd23a',2.5);for(let i=0;i<3;i++){g.strokeStyle='#ffd23a';g.lineWidth=2.5;g.beginPath();g.arc(0,0,7,t*12+i*2.1,t*12+i*2.1+1.3);g.stroke()}for(const s of[-1,1])line(g,[[s*10,4],[s*20,14+Math.sin(t*16+s)*4],[s*14,26]],'#ff3a2a',4)},
 muzzle(g,k){star(g,0,-8,9,46*(1.2-k),12*k,k*3,`rgba(255,200,60,${k})`);star(g,0,-8,6,26*(1.2-k),6,-k*3,`rgba(255,70,50,${k})`)},
 hit(g,k,t,s){const a=1-k,e=eo(k*1.6);for(let b=0;b<3;b++){const q=cl(k*1.9-b*.34),x=[0,-36,34][b],y=[0,-22,14][b];if(!q||q>=1)continue;for(let i=0;i<16;i++){const an=i*TAU/16+b,d=eo(q)*46;line(g,[[x+Math.cos(an)*d*.6,y+Math.sin(an)*d*.6+q*q*16],[x+Math.cos(an)*d,y+Math.sin(an)*d+q*q*22]],i%2?`rgba(255,210,58,${1-q})`:`rgba(255,70,60,${1-q})`,3)}glow(g,x,y,30,'255,220,150',1-q*2)}for(let i=0;i<18;i++){const an=rn(i+s)*TAU,d=e*(30+rn(i)*60);g.save();g.translate(Math.cos(an)*d,Math.sin(an)*d+k*k*70);g.rotate(k*9+i);g.fillStyle=`rgba(230,40,40,${a})`;g.fillRect(-5,-2,10,4);g.restore()}}},
x_drum:{name:'Hồi Trống Lạc',desc:'Mặt trống xoay kèm chim Lạc, khi trúng gióng ba hồi sóng âm.',col:'255,216,144',
 trail(g,tr,t){ribbon(g,tr,'255,190,90',14,0,0,t,.45);for(const s of[-1,1])ribbon(g,tr,'111,255,216',2.5,s*17,.7,t+s,.85);each(tr,(x,y,k,i)=>{if(i%3===0)ring(g,x,y,13*k+3,`rgba(255,216,144,${k*.75})`,1.5,.4)})},
 shot(g,t){glow(g,0,0,34,'255,200,100',.65);drumFace(g,19,t*5,1,4,0);for(const s of[-1,1])lacBird(g,s*25,10+Math.sin(t*14+s)*3,-1.57,.55,'rgba(255,232,180,.95)')},
 muzzle(g,k){for(let i=0;i<3;i++)ring(g,0,-6,(14+i*14)*(1.5-k),`rgba(255,216,144,${k*(1-i*.25)})`,3*k,.55)},
 hit(g,k,t){const a=1-k;g.globalAlpha=Math.min(1,a*1.5);drumFace(g,34+eo(k*2)*34,t*2,1,1+k*7,8);g.globalAlpha=1;for(let i=0;i<3;i++){const q=cl(k*1.8-i*.28);if(q&&q<1)ring(g,0,0,q*120,`rgba(111,255,216,${1-q})`,7*(1-q))}}},
x_book:{name:'Vạn Ngữ',desc:'Trang sách ánh sáng kéo theo chữ cái, khi trúng chữ bay xoáy thành vòng.',col:'255,212,90',
 trail(g,tr,t){ribbon(g,tr,'190,160,255',18,0,0,t,.35);each(tr,(x,y,k,i)=>{if(i%2===0)glyph(g,LETTERS[(i*5+Math.floor(t*10))%26],x+Math.sin(i*2.2+t*8)*19,y,11+k*9,`rgba(255,236,170,${k})`)})},
 shot(g,t){glow(g,0,0,32,'255,212,90',.6);const f=Math.sin(t*22)*5;for(const s of[-1,1]){g.beginPath();g.moveTo(0,-13);g.quadraticCurveTo(s*11,-22-f,s*21,-13-f);g.lineTo(s*21,12-f);g.quadraticCurveTo(s*11,4-f,0,13);g.fillStyle='#fff6e0';g.fill();g.strokeStyle='#ffd45a';g.lineWidth=1.8;g.stroke();for(let j=0;j<3;j++)line(g,[[s*5,-9+j*6-f*.4],[s*16,-10+j*6-f]],'#6a50b0',1.2)}line(g,[[0,-15],[0,15]],'#ffd45a',3);glyph(g,'A',0,-27,15,'#fff')},
 muzzle(g,k){for(let i=0;i<7;i++){const a=-1.57+(i-3)*.42;glyph(g,LETTERS[(i*7)%26],Math.cos(a)*40*(1.25-k),Math.sin(a)*40*(1.25-k),18*k+4,`rgba(255,236,170,${k})`)}},
 hit(g,k,t,s){const a=1-k,e=eo(k*1.5);glow(g,0,0,40,'255,240,190',a);for(let i=0;i<18;i++){const an=i*TAU/18+k*3.4+s,d=e*(i%2?70:46);glyph(g,LETTERS[(i*11+Math.floor(s))%26],Math.cos(an)*d,Math.sin(an)*d,13+a*9,`rgba(${i%3?'255,236,170':'200,175,255'},${a})`)}ring(g,0,0,e*86,`rgba(255,212,90,${a})`,3*a);for(const d of[-1,1])poly(g,[[0,0],[d*60*e,-30*e],[d*56*e,10*e]],`rgba(255,246,224,${a*.35})`)}},
x_tide:{name:'Sóng Triều',desc:'Giọt biển xoáy kéo theo sóng, khi trúng dựng cột nước vương miện.',col:'58,255,216',
 trail(g,tr,t){ribbon(g,tr,'40,150,255',22,0,0,t,.4);ribbon(g,tr,'190,250,255',5,15,.75,t,.95);ribbon(g,tr,'58,255,216',5,-15,.75,t,.95);each(tr,(x,y,k,i)=>{if(i%2)ring(g,x+Math.sin(i*9+t*7)*22,y,4*(1.2-k)+1,`rgba(210,250,255,${k})`,1.3)})},
 shot(g,t){glow(g,0,0,34,'58,220,255',.65);g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(8,-12,17,-2,14,8);g.bezierCurveTo(10,22,-10,22,-14,8);g.bezierCurveTo(-17,-2,-8,-12,0,-26);const q=g.createLinearGradient(0,-26,0,18);q.addColorStop(0,'#e8feff');q.addColorStop(1,'#1a78e8');g.fillStyle=q;g.fill();line(g,[[-9,6],[-4,0],[2,6],[8,1]],'#d8fdff',2);dot(g,-5,-6,3,'#fff');ring(g,0,4,23,'rgba(160,240,255,.85)',1.8,.34)},
 muzzle(g,k){for(let i=0;i<9;i++){const a=-1.57+(i-4)*.32,d=40*(1.25-k);dot(g,Math.cos(a)*d,Math.sin(a)*d+(1-k)*(1-k)*26,4*k+1,`rgba(190,248,255,${k})`)}ring(g,0,0,30*(1.3-k),`rgba(58,255,216,${k})`,3*k,.35)},
 hit(g,k){const a=1-k,h=Math.sin(Math.min(1,k*1.5)*Math.PI);for(let i=-5;i<=5;i++){const x=i*11,H_=(62-Math.abs(i)*7+(i&1?14:0))*h;poly(g,[[x-7,12],[x+i*3,12-H_],[x+7,12]],`rgba(150,235,255,${a*.8})`);dot(g,x+i*(3+k*7),12-H_-7-h*9,3.5*a,'#e8feff')}for(let i=0;i<3;i++){const q=cl(k*1.7-i*.2);if(q&&q<1)ring(g,0,12,q*104,`rgba(58,255,216,${1-q})`,5*(1-q),.3)}glow(g,0,-6,44,'200,250,255',a)}},
});

// ---------------- màn xuất hiện của 3 tàu Celestial mới ----------------
const AT=ENTR.AT,SZ=300;
const ship=(g,id,t,{x=0,y=0,size=SZ,a=1,sx=1,sy=1}={})=>{if(a<=0||size<=0)return;g.save();g.translate(x,y);g.scale(sx,sy);g.globalAlpha*=cl(a);SHIPFX.draw(g,id,0,0,size,t,{});g.restore()};
ENTR.add({
x_drum:{col:'255,216,144',motto:'HỒN THIÊNG LẠC VIỆT',draw(g,s,id,t){
  const unfold=seg(s,.35,.8)+seg(s,.8,1.2)+seg(s,1.2,1.5)+seg(s,1.5,1.72),gone=seg(s,2.5,3.3),R=250*(1+.5*gone);
  add(g,()=>{glow(g,0,0,400,'200,130,40',.35*seg(s,.2,1.8)*(1-gone));for(const at of[.35,.8,1.2,1.5,1.72,1.9]){const q=seg(s,at,at+.8);if(q>0&&q<1){ring(g,0,0,40+q*520,`rgba(255,216,144,${1-q})`,14*(1-q));ring(g,0,0,20+q*430,`rgba(111,255,216,${(1-q)*.8})`,5*(1-q))}}
    g.save();g.rotate(ei(seg(s,1.6,AT))*3);drumFace(g,R,t+ei(seg(s,1,AT))*4,1-gone,unfold,10);g.restore();
    for(let i=0;i<14;i++){const k=eo(seg(s,1.65+i*.025,AT));if(!k)continue;const an=i*TAU/14+k*3,d=lerp(470,30,k);lacBird(g,Math.cos(an)*d,Math.sin(an)*d*.75,an+Math.PI*.75,1.3,`rgba(255,236,190,${1-seg(s,AT,AT+.2)})`)}
    for(let i=0;i<70;i++){const p=(t*.25+rn(i))%1;dot(g,(rn(i+1)-.5)*760,330-p*660,1.5+rn(i+2)*2.5,`rgba(255,200,100,${Math.sin(p*3.14)*seg(s,.4,1.2)*(1-gone)})`)}});
  if(s>1.85&&s<AT)ship(g,id,t,{a:seg(s,1.85,AT),size:SZ*(1.6-.6*eo(seg(s,1.85,AT)))})}},
x_book:{col:'255,212,90',motto:'VẠN NGỮ KHAI MỞ',draw(g,s,id,t){
  const inK=eo(seg(s,.1,.55)),open=eo(seg(s,.65,1.3)),gone=seg(s,2.3,2.9),a=inK*(1-gone);
  add(g,()=>{glow(g,0,30,380*open+40,'255,200,90',.55*open*(1-gone));for(let i=0;i<13;i++){const an=-Math.PI/2+(i-6)*.2;line(g,[[0,60],[Math.cos(an)*560*open,60+Math.sin(an)*560*open]],`rgba(255,226,140,${.11*(1-gone)})`,20)}});
  if(a>0){g.save();g.translate(0,110+(1-inK)*220);g.globalAlpha=a;const w=190*Math.max(.04,open);
    for(const d of[-1,1]){poly(g,[[0,-20],[d*(w+14),-52*open-10],[d*(w+14),74],[0,100]],'#3a2470','#ffd45a',4);poly(g,[[0,-32],[d*w,-64*open-12],[d*w,56],[0,82]],'#fff6e0','#c9a24a',2);
      for(let j=0;j<6;j++)line(g,[[d*w*.14,-14+j*14-open*4],[d*w*.86,-44*open+j*14]],'rgba(90,64,160,.6)',3)}
    if(open<.1){glyph(g,'✦',0,34,52,'#ffd45a')}line(g,[[0,-32],[0,90]],'#ffd45a',5);
    for(let i=0;i<7;i++){const p=seg(s,1+i*.13,1.5+i*.13);if(p>0&&p<1){const an=Math.PI*(1-p),x=Math.cos(an)*w,y=-Math.sin(an)*150-30;poly(g,[[0,-32],[x,y],[x*.96,y+112],[0,82]],'rgba(255,250,232,.92)','#c9a24a',1.5)}}g.restore()}
  add(g,()=>{const fade=1-seg(s,AT,AT+.6);for(let i=0;i<110;i++){const up=eo(seg(s,.9+rn(i)*.6,1.6+rn(i)*.6)),back_=ei(seg(s,1.75,AT+.05));if(!up)continue;const an=rn(i+1)*TAU+t*1.4+back_*4,r=lerp(10,90+rn(i+2)*330,up)*(1-back_*.95),x=Math.cos(an)*r,y=lerp(90,Math.sin(an)*r*.7-30,up)*(1-back_);
      glyph(g,LETTERS[i%26],x,y,15+rn(i+3)*26,`rgba(${['255,236,170','200,175,255','150,240,255'][i%3]},${fade})`)}
    const after=seg(s,AT,3.4);if(after>0)for(let i=0;i<26;i++){const an=i*TAU/26+t*.5;glyph(g,LETTERS[i],Math.cos(an)*(190+after*140),Math.sin(an)*(190+after*140),26,`rgba(255,236,170,${1-seg(s,3,3.7)})`)}});
  if(s>1.85&&s<AT)ship(g,id,t,{a:seg(s,1.85,AT),sx:Math.max(.04,eo(seg(s,1.85,AT)))})}},
x_tide:{col:'58,255,216',motto:'ĐẠI DƯƠNG TRONG MỘT GIỌT NƯỚC',dark:.9,draw(g,s,id,t){
  const fade=1-seg(s,2.8,3.5),hitT=.75,fall=ei(seg(s,.15,hitT)),rise=eo(seg(s,1,1.75)),crash=ei(seg(s,1.8,AT));
  add(g,()=>{const sea=seg(s,hitT,1.2)*fade;glow(g,0,130,420,'20,110,200',.55*sea);
    for(let l=0;l<5;l++){const P=[];for(let x=-460;x<=460;x+=20)P.push([x,150+l*30+Math.sin(x*.02+t*3+l)*(8+l*3)+Math.sin(x*.047-t*4)*5]);line(g,P,`rgba(${l%2?'58,255,216':'70,160,255'},${sea*(.8-l*.11)})`,3)}
    for(let i=0;i<4;i++){const q=seg(s,hitT+i*.14,hitT+1+i*.14);if(q>0&&q<1)ring(g,0,150,q*430,`rgba(190,250,255,${1-q})`,7*(1-q),.26)}
    const sp=seg(s,hitT,hitT+.7);if(sp>0&&sp<1)for(let i=0;i<34;i++){const an=-Math.PI/2+(rn(i)-.5)*2.2,v=200+rn(i+2)*260;dot(g,Math.cos(an)*v*sp,150+Math.sin(an)*v*sp+420*sp*sp,4+rn(i+3)*5,`rgba(200,250,255,${1-sp})`)}});
  if(s<hitT){const y=lerp(-420,150,fall);add(g,()=>{glow(g,0,y,70,'120,230,255',.8);line(g,[[0,y-120*fall-30],[0,y-20]],'rgba(160,230,255,.45)',7)});g.beginPath();g.moveTo(0,y-40);g.bezierCurveTo(20,-6+y,28,y+26,0,y+28);g.bezierCurveTo(-28,y+26,-20,y-6,0,y-40);g.fillStyle='#d8fbff';g.fill()}
  if(rise>0&&s<AT+.3){const H_=360*rise*(1-crash*.75),a=1-seg(s,AT,AT+.3);for(const d of[-1,1]){const x0=d*lerp(470,40,crash);g.save();g.translate(x0,200);g.scale(d,1);
      const q=g.createLinearGradient(0,0,0,-H_);q.addColorStop(0,`rgba(6,48,106,${.92*a})`);q.addColorStop(1,`rgba(58,200,240,${.85*a})`);
      g.beginPath();g.moveTo(240,30);g.lineTo(150,-H_*.55);g.bezierCurveTo(90,-H_*1.12,-30,-H_*1.08,-48,-H_*.72);g.bezierCurveTo(-18,-H_*.86,28,-H_*.78,26,-H_*.56);g.bezierCurveTo(10,-H_*.2,-20,0,-70,30);g.fillStyle=q;g.fill();g.strokeStyle=`rgba(220,255,255,${a})`;g.lineWidth=5;g.stroke();
      add(g,()=>{for(let i=0;i<16;i++)dot(g,-46+Math.sin(t*5+i)*26+i*7,-H_*(.74+Math.sin(i*1.7)*.16)+Math.cos(t*4+i)*9,3+rn(i)*5,`rgba(230,255,255,${a*.85})`)});g.restore()}}
  add(g,()=>{const q=seg(s,AT-.05,AT+.9);if(q>0&&q<1){for(let i=0;i<60;i++){const an=rn(i+10)*TAU,d=eo(q)*(90+rn(i+11)*380);ring(g,Math.cos(an)*d,Math.sin(an)*d+q*q*90,3+rn(i+12)*8,`rgba(200,250,255,${1-q})`,1.8)}}});
  if(s>1.95&&s<AT)ship(g,id,t,{y:lerp(150,0,eo(seg(s,1.95,AT))),a:seg(s,1.95,AT),size:SZ*(.4+.6*eo(seg(s,1.95,AT)))})}},
});
})();
