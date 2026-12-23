// ===== Bảng từ riêng cho từng boss (chỉ vẽ, không đổi luật) =====
const BOARDS=(()=>{
const TAU=Math.PI*2,VI='"Be Vietnam Pro",sans-serif',PX=150,PY=298,PW=600,PH=112;
const path=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
const fill=(g,p,f,s,w=2)=>{path(g,p);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const grad=(g,y0,y1,...cs)=>{const q=g.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
const dot=(g,x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const halo=(g,x,y,r,col,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
function text(g,t,x,y,size,col,max,font=VI,weight=700){g.font=`${weight} ${size}px ${font}`;while(size>11&&g.measureText(t).width>max)g.font=`${weight} ${--size}px ${font}`;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
// gợi ý -> từng ô chữ, gom theo từ
function words(h,v){return v.en.replace(/[^A-Za-z0-9]/g,'').length<=8?h.split(/\s{3}/).map(w=>w.split(' ')):h.split(' ').map(w=>[...w])}
function tiles(g,h,v,cx,cy,max,draw){const W_=words(h,v),n=W_.reduce((a,w)=>a+w.length,0),gap=W_.length-1,s=Math.min(34,max/(n+gap*.6));let x=cx-(n+gap*.6)*s/2,i=0;
  for(const w of W_){for(const ch of w){draw(x+s/2,cy,s,ch,i++);x+=s}x+=s*.6}}
const letter=(g,ch,x,y,s,col,font='"Courier New",monospace')=>{g.font=`700 ${Math.round(s*.68)}px ${font}`;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,x,y+1)};
const low=f=>f<.35;

// ---------- Tricli: khối sinh chất ba mắt ----------
function blob(g,x,y,w,h,t,a){g.beginPath();const N=48;for(let i=0;i<=N;i++){const u=i/N*TAU,c=Math.cos(u),s=Math.sin(u),k=1+Math.sin(u*7+t*3)*a;
  const px=x+Math.sign(c)*Math.pow(Math.abs(c),.28)*w/2*k,py=y+Math.sign(s)*Math.pow(Math.abs(s),.42)*h/2*k;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}
function tricli(g,o){const t=tick,cx=450,cy=PY+PH/2;
  halo(g,cx,cy,330,'90,255,130',.14);
  for(let i=0;i<7;i++){const x=PX+60+i*80,L=10+Math.abs(Math.sin(t*1.3+i*2.1))*16;g.strokeStyle='#2ebd4e';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(x,PY+PH-6);g.lineTo(x,PY+PH+L*.6);g.stroke();dot(g,x,PY+PH+L*.6+2,5,'#59e86f')}
  blob(g,cx,cy,PW+14,PH+10,t,.012);g.fillStyle=grad(g,PY,PY+PH,'rgba(30,110,48,.97)','rgba(6,34,20,.97)');g.fill();g.lineWidth=5;g.strokeStyle='#62f07a';g.stroke();
  blob(g,cx,cy,PW-6,PH-10,t+1,.01);g.lineWidth=1.5;g.strokeStyle='rgba(200,255,190,.35)';g.stroke();
  [[-52,'#ff4a5a'],[0,'#ffd23f'],[52,'#c07aff']].forEach(([dx,col],i)=>{const x=cx+dx,y=PY-8-(i===1?10:0),blink=Math.sin(t*1.7+i*2.3)>.96?.15:1,
      a=Math.atan2(SH.y-y,SH.x-x);g.strokeStyle='#2ebd4e';g.lineWidth=8;g.beginPath();g.moveTo(cx+dx*.5,PY+6);g.quadraticCurveTo(x,PY-2,x,y);g.stroke();
    g.save();g.translate(x,y);g.scale(1,blink);dot(g,0,0,i===1?17:13,'#0a2412');dot(g,0,0,i===1?14:10,'#f4fff0');dot(g,Math.cos(a)*4,Math.sin(a)*4,i===1?7:5.5,col);dot(g,Math.cos(a)*5,Math.sin(a)*5,2.6,'#10021a');g.restore()});
  text(g,o.vi,cx,PY+32,24,'#f1ffe9',430);
  tiles(g,o.h,o.v,cx,PY+68,520,(x,y,s,ch,i)=>{const r=s*.46,dy=Math.sin(t*3+i*.7)*1.5;dot(g,x,y+dy,r,ch==='_'?'rgba(4,28,14,.95)':'#b8ff9a');g.lineWidth=2;g.strokeStyle='#62f07a';g.stroke();
    if(ch==='_'){g.fillStyle='#62f07a';g.fillRect(x-r*.45,y+dy+r*.3,r*.9,2.5)}else letter(g,ch,x,y+dy,s,'#08331a')});
  for(let k=0;k<3;k++){const x=cx-228+k*154,u=Math.max(0,Math.min(1,o.f*3-k));g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,PY+93,148,8);g.fillStyle=low(o.f)?'#ff5a4a':['#ff4a5a','#ffd23f','#c07aff'][k];g.fillRect(x,PY+93,148*u,8)}
  text(g,o.count,PX+52,PY+18,13,'#b8ff9a',90)}

// ---------- Frost Tyrant: phiến băng cắt giác ----------
function flake(g,x,y,r,rot,col){g.strokeStyle=col;g.lineWidth=2;g.lineCap='round';for(let i=0;i<6;i++){const a=rot+i*TAU/6,c=Math.cos(a),s=Math.sin(a);g.beginPath();g.moveTo(x,y);g.lineTo(x+c*r,y+s*r);for(const d of[-1,1]){g.moveTo(x+c*r*.6,y+s*r*.6);g.lineTo(x+Math.cos(a+d*.5)*r*.9,y+Math.sin(a+d*.5)*r*.9)}g.stroke()}}
function frost(g,o){const t=tick,x=PX,y=PY,w=PW,h=PH,cx=450,hot=o.alert;
  halo(g,cx,y+h/2,340,'130,210,255',.18);
  for(let i=0;i<19;i++){const ix=x+30+i*30,L=8+((i*37)%19)+Math.sin(t*2+i)*1.5;fill(g,[[ix-7,y+h-4],[ix+7,y+h-4],[ix+1,y+h+L]],grad(g,y+h,y+h+30,'#dff6ff','rgba(120,190,255,.15)'))}
  for(const[dx,s]of[[-170,20],[-120,13],[120,13],[170,20]])fill(g,[[cx+dx-12,y+4],[cx+dx+12,y+4],[cx+dx+dx*.04,y-s]],'#cfeeff','#4d8fe0',1.5);
  const P=[[x+28,y],[x+w-28,y],[x+w,y+24],[x+w-10,y+h-22],[x+w-34,y+h],[x+34,y+h],[x+10,y+h-22],[x,y+24]];
  fill(g,P,grad(g,y,y+h,'rgba(74,140,215,.96)','rgba(20,52,112,.97)','rgba(12,30,78,.98)'),hot?'#ffd0d0':'#d8f4ff',4);
  fill(g,[[x+28,y+3],[x+190,y+3],[x+90,y+h-3],[x+34,y+h-3],[x+12,y+h-22],[x+3,y+24]],'rgba(255,255,255,.09)');
  fill(g,[[x+w-28,y+3],[x+w-150,y+3],[x+w-96,y+48],[x+w-4,y+26]],'rgba(255,255,255,.13)');
  for(const sx of[x+4,x+w-4]){halo(g,sx,y+h/2,34,'190,240,255',.8);flake(g,sx,y+h/2,22,t*(sx<cx?.6:-.6),'#f4fcff')}
  text(g,o.vi,cx,y+32,24,'#fff',390);
  tiles(g,o.h,o.v,cx,y+68,500,(tx,ty,s,ch)=>{const a=s*.43;fill(g,[[tx-a+4,ty-a],[tx+a-4,ty-a],[tx+a,ty-a+4],[tx+a,ty+a-4],[tx+a-4,ty+a],[tx-a+4,ty+a],[tx-a,ty+a-4],[tx-a,ty-a+4]],ch==='_'?'rgba(6,20,58,.75)':grad(g,ty-a,ty+a,'#ffffff','#a8dcff'),'#8fd0ff',1.5);
    if(ch==='_'){g.fillStyle='#bfe9ff';g.fillRect(tx-a*.55,ty+a*.45,a*1.1,2.5)}else letter(g,ch,tx,ty,s,'#0b2a66')});
  const bx=x+60,bw=w-120;g.fillStyle='rgba(2,10,34,.7)';g.fillRect(bx,y+93,bw,9);g.fillStyle=low(o.f)?'#ff7a8a':grad(g,y+93,y+102,'#ffffff','#4fc3ff');g.fillRect(bx,y+93,bw*o.f,9);
  const e=bx+bw*o.f;if(o.f>0){halo(g,e,y+97,16,'220,250,255',.9);dot(g,e,y+104+((t*40)%14),2,'#dff6ff')}
  text(g,o.count,x+62,y+17,13,'#d8f4ff',100)}

// ---------- Null Overlord: cửa sổ lệnh bị nhiễu ----------
function nul(g,o){const t=tick,x=PX,y=PY-4,w=PW,h=PH+6,cx=450,gl=Math.sin(t*5.3)+Math.sin(t*13.7)>1.55,j=gl?(Math.random()-.5)*9:0;
  halo(g,cx,y+h/2,330,'220,60,255',.14);
  for(const[dx,col]of[[-4,'rgba(255,43,214,.75)'],[4,'rgba(43,240,255,.75)']]){g.strokeStyle=col;g.lineWidth=2;g.strokeRect(x+dx+j,y+(dx>0?3:-1),w,h)}
  g.fillStyle='rgba(9,3,24,.97)';g.fillRect(x,y,w,h);
  g.fillStyle=grad(g,y,y+22,'#7d2ae8','#3b1274');g.fillRect(x,y,w,22);
  ['#ff5a7a','#ffd23f','#5cffd0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(x+w-52+i*15,y+7,9,9)});
  g.textAlign='left';g.textBaseline='middle';g.font='700 13px "Courier New",monospace';g.fillStyle='#f0dcff';g.fillText('NULL://QUERY_'+o.count.replace(/[^0-9/]/g,'')+'.exe',x+10,y+12);
  g.fillStyle='rgba(160,110,255,.08)';for(let k=y+24;k<y+h;k+=4)g.fillRect(x,k,w,1.5);
  g.fillStyle='rgba(120,255,240,.12)';g.fillRect(x,y+22+(t*46)%(h-26),w,4);
  if(gl){for(let i=0;i<3;i++){g.fillStyle=i%2?'rgba(255,43,214,.45)':'rgba(43,240,255,.45)';g.fillRect(x-12+Math.random()*w,y+24+Math.random()*(h-30),30+Math.random()*90,3)}}
  text(g,'> '+o.vi,cx+j,y+43,22,'#fff',540);
  tiles(g,o.h,o.v,cx,y+77,520,(tx,ty,s,ch,i)=>{if(ch==='_'){g.fillStyle=Math.floor(t*3+i*.5)%4?'#c05cff':'#ff2bd6';g.fillRect(tx-s*.36,ty+s*.28,s*.72,4)}
    else{g.fillStyle='rgba(127,255,240,.14)';g.fillRect(tx-s*.42,ty-s*.44,s*.84,s*.88);letter(g,ch,tx+2,ty,s*1.08,'rgba(255,43,214,.7)');letter(g,ch,tx,ty,s*1.08,'#8ffff0')}});
  const n=36,on=Math.ceil(o.f*n),bx=x+18,sw=(w-36)/n;for(let i=0;i<n;i++){g.fillStyle=i<on?(low(o.f)?(Math.floor(t*8)%2?'#ff3b6b':'#ffd0dc'):i%2?'#e040fb':'#a855f7'):'rgba(120,80,180,.22)';g.fillRect(bx+i*sw,y+h-14,sw-2,8)}}

// ---------- Abyssal Nightmare: miệng vực có xúc tu ----------
function tentacle(g,x,y,dir,up,t,len){let px=x,py=y,a=up;for(let i=0;i<16;i++){a+=dir*(.1+i*.022)+Math.sin(t*2+i*.6)*.05;const nx=px+Math.cos(a)*len,ny=py+Math.sin(a)*len;g.strokeStyle=i%3?'#4a1a86':'#6a28b4';g.lineWidth=Math.max(1.5,17-i);g.lineCap='round';g.beginPath();g.moveTo(px,py);g.lineTo(nx,ny);g.stroke();if(i%2&&i<13)dot(g,nx,ny,Math.max(1,4-i*.25),'#ff8ae0');px=nx;py=ny}}
function abyssShape(g,cx,cy,w,h,t){g.beginPath();const N=64;for(let i=0;i<=N;i++){const u=i/N*TAU,c=Math.cos(u),s=Math.sin(u),k=1+Math.sin(u*9-t*2)*.012+Math.sin(u*4+t*1.3)*.012;const x=cx+Math.sign(c)*Math.pow(Math.abs(c),.35)*w/2*k,y=cy+Math.sign(s)*Math.pow(Math.abs(s),.55)*h/2*k;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}
function abyss(g,o){const t=tick,cx=450,cy=PY+PH/2;
  halo(g,cx,cy,340,'130,40,220',.3);
  for(const s of[-1,1]){const x=cx+s*(PW/2-14);tentacle(g,x,PY+PH-14,s*.95,-Math.PI/2+s*1.1,t+s,9);tentacle(g,x,PY+18,-s*.9,-Math.PI/2+s*.2,t*1.2,7)}
  abyssShape(g,cx,cy,PW+18,PH+20,t);g.fillStyle=grad(g,PY,PY+PH,'rgba(44,10,82,.98)','rgba(8,2,26,.98)','rgba(3,0,12,.99)');g.fill();g.lineWidth=4;g.strokeStyle='#a23ce8';g.stroke();
  abyssShape(g,cx,cy,PW-10,PH-6,t+2);g.lineWidth=1.5;g.strokeStyle='rgba(63,240,208,.45)';g.stroke();
  const blink=Math.sin(t*1.4)>.95?.12:1;g.save();g.translate(cx,PY-6);g.scale(1,blink);halo(g,0,0,40,'255,70,200',.8);
  g.beginPath();g.moveTo(-34,0);g.quadraticCurveTo(0,-25,34,0);g.quadraticCurveTo(0,25,-34,0);g.fillStyle='#ff4ac8';g.fill();g.strokeStyle='#12002a';g.lineWidth=3;g.stroke();
  const lx=Math.max(-9,Math.min(9,(SH.x-cx)/30));dot(g,lx,0,11,'#ffd0f2');g.fillStyle='#10001c';g.beginPath();g.ellipse(lx,0,3,10,0,0,TAU);g.fill();g.restore();
  for(let i=0;i<14;i++){const p=(t*.25+i*.137)%1;dot(g,PX+30+(i*97)%(PW-60),PY+PH-8-p*(PH-20),1.5+(i%3)*.6,`rgba(63,240,208,${.5*(1-p)})`)}
  text(g,o.vi,cx,PY+32,24,'#f6e4ff',420);
  tiles(g,o.h,o.v,cx,PY+68,500,(x,y,s,ch,i)=>{const dy=Math.sin(t*2.4+i*.9)*2.5;halo(g,x,y+dy,s*.7,ch==='_'?'150,60,230':'63,240,208',.55);
    if(ch==='_'){g.strokeStyle='#c78aff';g.lineWidth=2.5;g.beginPath();g.arc(x,y+dy+2,s*.26,.15*Math.PI,.85*Math.PI);g.stroke()}else letter(g,ch,x,y+dy,s*1.1,'#d5fff6')});
  const bx=PX+70,bw=PW-140,by=PY+94;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(bx,by,bw,9);g.save();g.beginPath();g.rect(bx,by,bw*o.f,9);g.clip();g.fillStyle=low(o.f)?'#ff4678':'#2fd8c0';g.beginPath();g.moveTo(bx,by+9);for(let k=0;k<=bw;k+=8)g.lineTo(bx+k,by+2+Math.sin(k*.09+t*5)*2);g.lineTo(bx+bw,by+9);g.fill();g.restore();
  text(g,o.count,PX+58,PY+19,13,'#b9f8ec',90)}

// ---------- The Puppeteer: biển gỗ treo dây trong rạp hát ----------
function wood(g,x,y,w,h){g.fillStyle=grad(g,y,y+h,'#b9783a','#7a4418','#4e2a0e');g.fillRect(x,y,w,h);g.strokeStyle='rgba(40,18,4,.35)';g.lineWidth=1.2;for(let k=y+5;k<y+h;k+=7){g.beginPath();for(let i=0;i<=w;i+=20)g.lineTo(x+i,k+Math.sin(i*.05+k)*2);g.stroke()}}
function puppet(g,o){const t=tick,sw=Math.sin(t*1.6)*.008,x=-PW/2,y=-PH/2,cx=450;
  g.save();g.translate(cx,PY+PH/2);
  for(const s of[-1,1]){g.strokeStyle='rgba(224,24,50,.35)';g.lineWidth=5;g.beginPath();g.moveTo(s*150,-PY-PH/2+215);g.lineTo(s*240,y+4);g.stroke();g.strokeStyle='#ffd0d0';g.lineWidth=1.4;g.stroke()}
  g.rotate(sw);
  halo(g,0,0,330,'224,24,50',.16);
  wood(g,x-10,y-6,PW+20,PH+12);g.strokeStyle='#ffd36a';g.lineWidth=2.5;g.strokeRect(x-10,y-6,PW+20,PH+12);
  g.fillStyle=grad(g,y,y+PH,'#6e0c1e','#35040f','#1c0208');g.fillRect(x+6,y+8,PW-12,PH-16);g.strokeStyle='#c9972f';g.lineWidth=2;g.strokeRect(x+6,y+8,PW-12,PH-16);
  g.fillStyle='#b5152c';for(let i=0;i<15;i++){const vx=x+6+i*(PW-12)/15,vw=(PW-12)/15;g.beginPath();g.moveTo(vx,y+8);g.lineTo(vx+vw,y+8);g.quadraticCurveTo(vx+vw/2,y+22,vx,y+8);g.fill();dot(g,vx+vw/2,y+17,1.8,'#ffd36a')}
  for(const[px,py]of[[x-10,y-6],[-x+10,y-6],[x-10,-y+6],[-x+10,-y+6]]){dot(g,px,py,9,'#ffd36a');dot(g,px,py,5,'#7a4418');dot(g,px-1,py-1,2,'#fff2c0')}
  text(g,o.vi,0,y+35,23,'#ffe9c4',410);
  tiles(g,o.h,o.v,0,y+68,520,(tx,ty,s,ch,i)=>{const a=s*.43;g.save();g.translate(tx,ty);g.rotate(Math.sin(t*2+i*1.7)*.07);
    g.fillStyle=ch==='_'?'#2a0d10':'#f0c687';g.fillRect(-a,-a,a*2,a*2);g.strokeStyle=ch==='_'?'#c9972f':'#6a3a12';g.lineWidth=2;g.strokeRect(-a,-a,a*2,a*2);
    if(ch==='_'){g.fillStyle='#c9972f';g.fillRect(-a*.55,a*.45,a*1.1,2.5)}else letter(g,ch,0,0,s,'#4a1008','Georgia,serif');g.restore()});
  // dây cháy đếm giờ
  const bx=x+40,bw=PW-80,by=y+97;g.lineCap='round';g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=7;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+bw,by);g.stroke();
  if(o.f>0){g.strokeStyle=low(o.f)?'#ff5a4a':'#e8c48a';g.lineWidth=5;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+bw*o.f,by);g.stroke();const e=bx+bw*o.f;halo(g,e,by,18,'255,160,60',.95);for(let i=0;i<4;i++)dot(g,e+Math.sin(t*23+i*2)*6,by-((t*50+i*7)%14),1.6,'#ffd36a')}
  text(g,o.count,x+52,y+31,13,'#ffd36a',80,'Georgia,serif');
  g.restore()}

const MAIN={tricli,frost,null:nul,abyss,puppet};
function draw(g,theme,o){g.save();o.f=Math.max(0,Math.min(1,o.f||0));MAIN[theme](g,o);g.restore()}

// ---------- nhãn nhỏ trên chiến trường (con rối, xúc tu, mục tiêu) ----------
// thẻ gỗ của con rối: vẽ ô chữ, viền sáng khi đang gõ đúng phần đầu
function woodTag(g,x,y,h,v,on,alert,max=160){const W_=words(h,v);const lines=W_.length>1&&W_.reduce((a,w)=>a+w.length,0)>9?[W_.slice(0,Math.ceil(W_.length/2)),W_.slice(Math.ceil(W_.length/2))]:[W_];
  const count=l=>l.reduce((a,w)=>a+w.length,0)+(l.length-1)*.6,s=Math.min(20,(max-14)/Math.max(...lines.map(count))),tw=Math.max(...lines.map(l=>count(l)*s))+14,th=lines.length*22+8;
  x=Math.max(tw/2+4,Math.min(900-tw/2-4,x));const top=y-th/2;
  g.save();if(on){g.shadowColor='#ffd36a';g.shadowBlur=18}wood(g,x-tw/2,top,tw,th);g.shadowBlur=0;g.strokeStyle=on?'#fff2c0':alert?'#ff5a6a':'#d9a441';g.lineWidth=on?3:2;g.strokeRect(x-tw/2,top,tw,th);
  for(const d of[-1,1]){dot(g,x+d*(tw/2-5),top+5,2,'#ffd36a')}
  lines.forEach((l,k)=>{let px=x-count(l)*s/2;const cy=top+15+k*22;for(const w of l){for(const ch of w){g.fillStyle='rgba(28,4,6,.88)';g.fillRect(px+1,cy-10,s-2,20);
        if(ch==='_'){g.fillStyle='#c9972f';g.fillRect(px+3,cy+5,s-6,2)}else letter(g,ch,px+s/2,cy,Math.min(22,s*1.2),'#ffe9c4');px+=s}px+=s*.6}});g.restore()}
// thẻ vực sâu của Abyssal: word = chuỗi đã xếp sẵn, typed = số ký tự đã gõ
function abyssTag(g,x,y,word,typed,col){g.save();g.font='700 17px "Courier New",monospace';const tw=g.measureText(word).width+26,t=tick;
  halo(g,x,y,tw*.75,'150,40,230',.45);abyssShape(g,x,y,tw,32,t+x);g.fillStyle='rgba(14,2,36,.96)';g.fill();g.lineWidth=2.5;g.strokeStyle=col;g.stroke();
  for(const s of[-1,1]){g.strokeStyle=col;g.lineWidth=2.5;g.lineCap='round';g.beginPath();g.moveTo(x+s*(tw/2-2),y+4);g.quadraticCurveTo(x+s*(tw/2+16),y+6+Math.sin(t*4+x)*4,x+s*(tw/2+10),y-9);g.stroke()}
  g.textBaseline='middle';g.textAlign='left';const x0=x-g.measureText(word).width/2,a=word.slice(0,typed);g.fillStyle='#3ff0d0';g.fillText(a,x0,y+1);g.fillStyle='#f6e4ff';g.fillText(word.slice(typed),x0+g.measureText(a).width,y+1);g.restore()}
return{draw,woodTag,abyssTag}})();
