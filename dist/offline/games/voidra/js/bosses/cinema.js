// ===== Hoạt cảnh xuất hiện / bị hạ riêng cho từng boss + hiệu ứng chiến trường của Frost Tyrant =====
const BOSSFX=(()=>{
const TAU=Math.PI*2,IN=4.2,DIE=4.2,CW=640,CH=520,CX=320,CY=260;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,seg=(s,a,b)=>cl((s-a)/(b-a)),eo=x=>1-(1-x)**3,ei=x=>x*x*x,lerp=(a,b,t)=>a+(b-a)*t;
const rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
let BC,BG_,TC,TG,SC,SG;
const bufs=()=>{if(!BC){[BC,BG_]=mk(CW,CH);[TC,TG]=mk(CW,CH);[SC,SG]=mk(150,122)}};
const key=b=>b.vo?'vorath':b.pu?'puppet':b.fr?'frost':b.b.nlb?'null':b.an?'abyss':'tricli';
const glow=(g,x,y,r,col,a=1)=>{if(r<=0||a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${Math.min(1,a)})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const ring=(g,x,y,r,col,w,a,sy=1)=>{if(a<=0||r<=0)return;g.strokeStyle=`rgba(${col},${a})`;g.lineWidth=Math.max(.5,w);g.beginPath();g.ellipse(x,y,r,r*sy,0,0,TAU);g.stroke()};
const poly=(g,p,f,s,w=2)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
let OX=0,OY=0;
const dim=(g,a,col='2,3,14')=>{if(a>0){g.fillStyle=`rgba(${col},${a})`;g.fillRect(-W,-H,W*3,H*3)}};
const flash=(g,s,at,col='255,255,255',dur=.35)=>{const k=(s-at)/dur;if(k>=0&&k<1){g.fillStyle=`rgba(${col},${(1-k)*.85})`;g.fillRect(-W,-H,W*3,H*3)}};
const add=(g,fn)=>{g.save();g.globalCompositeOperation='lighter';fn();g.restore()};

// vẽ thân boss (sạch, không hiệu ứng chết) lên bộ đệm, tâm ở (CX,CY)
function paint(b){bufs();const g=BG_;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,CW,CH);g.imageSmoothingEnabled=false;
  const v={x:CX,y:CY,phase:b.phase,age:b.age,flash:0,dead:0,intro:0};
  if(b.fr)FTY.draw(g,Object.assign(v,{fr:{}}),tick);
  else if(b.b.nlb)NO.draw(g,Object.assign(v,{nl:{},cd:null}),tick);
  else if(b.an)AN.draw(g,Object.assign(v,{fr:{}}),tick,{x:CX,y:CY+420});
  else if(b.pu)PUP.paint(g,CX,CY,b.phase);
  else if(b.tri)TRI.draw(g,CX,CY,tick,{phase:b.phase,look:[0,.7]});
  else{const im=SPRI['b'+G.bossId];if(im&&im.width){const k=Math.max(3,Math.round(210/im.width)),w=im.width*k,h=im.height*k;g.drawImage(im,CX-w/2,CY-h/2,w,h)}}
  return BC}
const put=(g,c,x,y,sc=1,rot=0,a=1)=>{if(a<=0||sc<=0)return;g.save();g.globalAlpha=cl(a);g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.drawImage(c,-CX,-CY);g.restore()};
function tinted(c,col,alphaFill=1,yFrom=0){const g=TG;g.globalCompositeOperation='copy';g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=alphaFill;g.fillStyle=col;g.fillRect(0,yFrom,CW,CH-yFrom);g.globalAlpha=1;g.globalCompositeOperation='source-over';return TC}
function title(g,name,sub,k,fill,edge,style){if(PLUS){PLUS();PLUS=null}if(k<=0)return;g.save();g.textAlign='center';g.textBaseline='middle';
  const y=392,sp=(1-eo(k))*40;g.globalAlpha=cl(k*2.5);
  const band=g.createLinearGradient(0,0,W,0);band.addColorStop(0,'rgba(0,0,0,0)');band.addColorStop(.5,'rgba(2,3,14,.82)');band.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=band;g.fillRect(0,y-42,W,92);
  g.font='700 46px "Chakra Petch",sans-serif';g.letterSpacing=(6+sp)+'px';g.shadowColor=edge;g.shadowBlur=24;g.fillStyle=fill;
  if(style==='glitch'){const j=Math.random()<.25?6:2;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,40,200,.8)';g.fillText(name,W/2-j,y-6);g.fillStyle='rgba(40,230,255,.8)';g.fillText(name,W/2+j,y-6);g.fillStyle='#fff'}
  g.fillText(name,W/2,y-6);g.globalCompositeOperation='source-over';g.shadowBlur=0;g.letterSpacing='2px';g.font='600 17px "Be Vietnam Pro",sans-serif';g.fillStyle=edge;g.fillText(sub,W/2,y+30);
  g.strokeStyle=edge;g.lineWidth=2;const L=230*eo(k);for(const d of[-1,1]){g.beginPath();g.moveTo(W/2+d*40,y+46);g.lineTo(W/2+d*(40+L),y+46);g.stroke()}
  g.letterSpacing='0px';g.restore()}

// ---------------- TRICLI: ba con mắt, tam giác ----------------
const TC3=['255,70,90','255,205,60','190,110,255'];
const tri=(i,r,rot=0,x=W/2,y=150)=>{const a=-Math.PI/2+i*TAU/3+rot;return[x+Math.cos(a)*r,y+Math.sin(a)*r]};
function eye(g,x,y,open,col,sc=1){if(open<=0)return;add(g,()=>{glow(g,x,y,44*sc,col,.8*open)});g.save();g.translate(x,y);g.scale(sc,sc*open);
  g.beginPath();g.moveTo(-30,0);g.quadraticCurveTo(0,-24,30,0);g.quadraticCurveTo(0,24,-30,0);g.fillStyle=`rgb(${col})`;g.fill();g.fillStyle='#10021a';g.beginPath();g.ellipse(0,0,4,12,0,0,TAU);g.fill();g.restore()}
const tricli={
 intro(g,b,s){dim(g,.72*(1-seg(s,2.5,3.2)));
  const home=[[150,120],[750,120],[450,480]];
  if(s<2.5)for(let i=0;i<3;i++){const open=seg(s,.15+i*.28,.4+i*.28),go=ei(seg(s,1.15,2.4));
    const rot=go*7,r=lerp(1,0,go),[tx,ty]=tri(i,lerp(190,0,go),rot);
    const x=lerp(tx,home[i][0],r*(1-seg(s,1.15,1.6))),y=lerp(ty,home[i][1],r*(1-seg(s,1.15,1.6)));
    if(go>0)add(g,()=>{for(let j=1;j<14;j++){const q=ei(seg(s-j*.03,1.15,2.4)),[px,py]=tri(i,lerp(190,0,q),q*7),m=1-seg(s-j*.03,1.15,1.6);glow(g,lerp(px,home[i][0],(1-q)*m),lerp(py,home[i][1],(1-q)*m),26-j*1.5,TC3[i],.7-j*.045)}});
    eye(g,x,y,open,TC3[i],1+.3*go)}
  if(s>1.3&&s<2.6)add(g,()=>{const rot=ei(seg(s,1.15,2.4))*7;for(let k=0;k<2;k++){poly(g,[0,1,2].map(i=>tri(i,190*(1-ei(seg(s,1.3,2.45)))+30+k*24,k?-rot*.6+1.05:rot)),null,`rgba(255,200,120,${.8*seg(s,1.3,1.7)})`,3-k)}ring(g,W/2,150,225*(1-seg(s,1.6,2.45))+40,'255,120,90',2,.6)});
  if(s>=2.45){const c=paint(b),m=eo(seg(s,2.45,3.1));
    if(m<1){add(g,()=>{for(let i=0;i<3;i++){const[x,y]=tri(i,190*(1-m));put(g,tinted(c,`rgb(${TC3[i]})`,.85),x,y,1+(1-m)*.3,0,.75)}})}
    if(m>.7)put(g,c,W/2,150,1+.12*Math.sin(seg(s,3,3.5)*Math.PI),0,seg(m,.7,1));
    add(g,()=>{for(let k=0;k<3;k++){const q=seg(s,2.5+k*.16,3.5+k*.16);if(q>0&&q<1)poly(g,[0,1,2].map(i=>tri(i,40+q*460,k*.5)),null,`rgba(${TC3[k]},${1-q})`,8*(1-q)+1)}})}
  flash(g,s,2.45);
  if(s>2.9){add(g,()=>{for(let i=0;i<3;i++){const q=seg(s,2.9+i*.1,3.15+i*.1),x=W/2-90+i*70;g.strokeStyle=`rgba(${TC3[i]},${.9*(1-seg(s,3.6,4.2))})`;g.lineWidth=7;g.beginPath();g.moveTo(x+60,330);g.lineTo(x+60-90*q,330+125*q);g.stroke()}});
    title(g,'TRICLI','◈  BỘ BA BA MẮT  ◈',seg(s,2.9,3.4),'#fff3d0','#ffb347')}},
 die(g,b,s){const c=paint(b);
  if(s<1.3){const sh=s*7;put(g,c,W/2+(Math.random()-.5)*sh,150+(Math.random()-.5)*sh);
    add(g,()=>{for(let i=0;i<3;i++){const q=eo(seg(s,.15+i*.3,.55+i*.3));if(!q)continue;const[x,y]=tri(i,135*q,Math.PI/3);g.strokeStyle=`rgba(255,255,255,${.95})`;g.lineWidth=5;g.beginPath();g.moveTo(W/2,150);g.lineTo((W/2+x)/2+(rn(i)-.5)*30,(150+y)/2);g.lineTo(x,y);g.stroke();
      const[ex,ey]=tri(i,58);const k=seg(s,.3+i*.3,.9+i*.3);if(k>0&&k<1){glow(g,ex,ey,30+110*k,TC3[i],1-k);ring(g,ex,ey,10+90*k,TC3[i],7*(1-k),1-k);for(let j=0;j<12;j++){const a=j/12*TAU,d=20+110*eo(k);g.fillStyle=`rgba(${TC3[i]},${1-k})`;g.fillRect(ex+Math.cos(a)*d-3,ey+Math.sin(a)*d-3,6,6)}}}})}
  else if(s<3.45){const out=eo(seg(s,1.3,2.5)),back=ei(seg(s,2.7,3.45)),d=250*out*(1-back),sc=1-.75*back;
    add(g,()=>{poly(g,[0,1,2].map(i=>tri(i,40+d,back*4)),null,`rgba(255,200,130,${.7*seg(s,2.3,2.8)})`,3)});
    for(let i=0;i<3;i++){const mid=-Math.PI/2+Math.PI/3+i*TAU/3;
      for(let j=4;j>=0;j--){const o=eo(seg(s-j*.07,1.3,2.5))*(1-ei(seg(s-j*.07,2.7,3.45))),x=W/2+Math.cos(mid)*250*o,y=150+Math.sin(mid)*(Math.sin(mid)<0?40:170)*o,rot=o*(i-1||1.4)*2.2+back*6;
        g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.beginPath();g.moveTo(0,0);g.arc(0,0,380,mid-Math.PI/3,mid+Math.PI/3);g.closePath();g.clip();g.globalAlpha=j?.14:1;g.drawImage(j?tinted(c,`rgb(${TC3[i]})`):c,-CX,-CY);
        if(!j){g.globalAlpha=1;g.strokeStyle=`rgb(${TC3[i]})`;g.lineWidth=4;for(const e of[-1,1]){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(mid+e*Math.PI/3)*110,Math.sin(mid+e*Math.PI/3)*110);g.stroke()}}g.restore()}}}
  else{const k=seg(s,3.45,4.2);add(g,()=>{glow(g,W/2,150,60+240*k,'255,230,180',1-k);for(let i=0;i<3;i++){poly(g,[0,1,2].map(j=>tri(j,20+eo(k)*(300+i*90),i*.6+k)),null,`rgba(${TC3[i]},${1-k})`,10*(1-k)+1)}for(let j=0;j<60;j++){const a=rn(j)*TAU,d=eo(k)*(80+rn(j+9)*330);g.fillStyle=`rgba(${TC3[j%3]},${1-k})`;g.fillRect(W/2+Math.cos(a)*d,150+Math.sin(a)*d+k*k*60,5,5)}})}
  flash(g,s,1.3,'255,220,200',.25);flash(g,s,3.45)}};

// ---------------- FROST TYRANT: khối băng khổng lồ ----------------
const snowflake=(g,x,y,r,rot,col,w=2)=>{g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let i=0;i<6;i++){g.rotate(TAU/6);g.moveTo(0,0);g.lineTo(r,0);for(const q of[.45,.72]){g.moveTo(r*q,0);g.lineTo(r*(q+.18),r*.18);g.moveTo(r*q,0);g.lineTo(r*(q+.18),-r*.18)}}g.stroke();g.restore()};
const spike=(g,x,y,w,h,lean=0)=>{const tip=y-h;const q=g.createLinearGradient(x,tip,x,y);q.addColorStop(0,'#fff');q.addColorStop(.35,'#a8e4ff');q.addColorStop(1,'rgba(50,110,220,.75)');poly(g,[[x-w/2,y],[x+lean,tip],[x+w/2,y]],q,'rgba(10,30,90,.8)',1.5);poly(g,[[x-w/2,y],[x+lean,tip],[x-w*.05,y]],'rgba(255,255,255,.3)')};
const blizzard=(g,n,a,speed=1)=>{g.strokeStyle=`rgba(225,244,255,${a})`;g.lineWidth=2;g.beginPath();for(let i=0;i<n;i++){const x=W+60-((tick*(420+rn(i)*400)*speed+rn(i+3)*1400)%(W+200)),y=(rn(i+7)*H+tick*90*speed)%H;g.moveTo(x,y);g.lineTo(x+22+rn(i)*26,y-6)}g.stroke()};
function edgeFrost(g,k){if(k<=0)return;for(let i=0;i<22;i++){const x=i*W/21,h=(30+rn(i)*95)*eo(k);spike(g,x,H+4,26+rn(i+2)*22,h,(rn(i+5)-.5)*30);spike(g,x+18,-4,20+rn(i+8)*18,-h*.6,(rn(i+1)-.5)*24)}
  for(let i=0;i<9;i++){const y=60+i*60,L=(20+rn(i+30)*70)*eo(k);for(const d of[0,1]){g.save();g.translate(d?W+4:-4,y+d*25);g.rotate(d?-Math.PI/2:Math.PI/2);spike(g,0,0,30,L,(rn(i)-.5)*26);g.restore()}}
  const v=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);v.addColorStop(0,'rgba(150,215,255,0)');v.addColorStop(1,`rgba(190,235,255,${.55*k})`);g.fillStyle=v;g.fillRect(0,0,W,H)}
const MONO=[[0,-190],[86,-120],[132,10],[104,150],[30,188],[-62,176],[-128,96],[-118,-48],[-66,-140]];
function cracks(g,x,y,k,R,seed=0){g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=2.5;for(let i=0;i<9;i++){let a=i*TAU/9+rn(i+seed)*.5,px=x,py=y;g.beginPath();g.moveTo(px,py);const n=Math.ceil(k*7);for(let j=0;j<n;j++){a+=(rn(i*9+j+seed)-.5)*1.1;px+=Math.cos(a)*R/7;py+=Math.sin(a)*R/7;g.lineTo(px,py);if(j%3===1){g.lineTo(px+Math.cos(a+1)*R/9,py+Math.sin(a+1)*R/9);g.moveTo(px,py)}}g.stroke()}}
const frost={
 intro(g,b,s){dim(g,.5*(1-seg(s,2.9,3.6)),'4,14,44');
  edgeFrost(g,seg(s,0,1.3)*(1-seg(s,3.5,4.2)));blizzard(g,Math.round(160*seg(s,0,1)),.7*(1-.6*seg(s,3.3,4.2)),1.5);
  if(s<1.3)add(g,()=>{const k=seg(s,.2,1.3);snowflake(g,W/2,150,190*eo(k),s*1.2,`rgba(180,235,255,${.8*(1-seg(s,1,1.3))})`,3)});
  const fall=ei(seg(s,.9,1.8)),y=lerp(-330,175,fall);
  if(s>.9&&s<2.9){const c=paint(b);g.save();g.translate(W/2,y);
    const q=g.createLinearGradient(-130,-190,130,190);q.addColorStop(0,'rgba(232,250,255,.96)');q.addColorStop(.45,'rgba(110,190,255,.85)');q.addColorStop(1,'rgba(36,70,180,.95)');poly(g,MONO,q,'#e8f8ff',4);
    g.save();g.beginPath();MONO.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.clip();g.globalAlpha=.25+.5*seg(s,2,2.85);g.drawImage(tinted(c,'#1b3f9e',.75-.6*seg(s,2.2,2.85)),-CX,-CY-25);g.globalAlpha=1;
    poly(g,[[-66,-140],[-20,-40],[-70,120],[-128,96],[-118,-48]],'rgba(255,255,255,.2)');poly(g,[[0,-190],[30,-20],[10,188],[30,188],[46,-10]],'rgba(255,255,255,.13)');
    if(s>2)cracks(g,6,-20,seg(s,2,2.8),230);g.restore();
    add(g,()=>{glow(g,0,-25,200,'150,220,255',seg(s,2.3,2.9)*.7)});g.restore();
    if(fall<1)add(g,()=>{for(let i=0;i<5;i++){g.strokeStyle='rgba(190,235,255,.5)';g.lineWidth=10-i;g.beginPath();g.moveTo(W/2-100+i*50,y-190);g.lineTo(W/2-100+i*50,y-190-160-rn(i)*90);g.stroke()}})}
  if(s>=1.8){const k=seg(s,1.8,2.6);add(g,()=>{ring(g,W/2,365,40+520*eo(k),'200,240,255',14*(1-k),1-k,.22);ring(g,W/2,365,30+350*eo(k),'255,255,255',6*(1-k),1-k,.22)});
    for(let i=0;i<13;i++){const x=W/2+(i-6)*52,h=(150-Math.abs(i-6)*14+rn(i)*30)*eo(seg(s,1.8+Math.abs(i-6)*.035,2.15+Math.abs(i-6)*.035))*(1-seg(s,3.3,4.1));if(h>2)spike(g,x,500,40,h,(i-6)*9)}}
  if(s>=2.85){const k=seg(s,2.85,3.9),c=paint(b),pop=1+.25*(1-eo(seg(s,2.85,3.35)));put(g,c,W/2,150,pop);
    for(let i=0;i<48;i++){const a=rn(i)*TAU,v=160+rn(i+1)*520,x=W/2+Math.cos(a)*v*k,py=160+Math.sin(a)*v*k+520*k*k,r=8+rn(i+2)*26;if(k<1){g.save();g.translate(x,py);g.rotate(a+k*9*(rn(i+3)-.5));g.globalAlpha=1-k;poly(g,[[-r,-r*.4],[r*.9,-r*.15],[-r*.1,r]],i%3?'rgba(170,220,255,.9)':'#fff','rgba(20,60,150,.8)',1.5);g.restore()}}
    add(g,()=>{for(let i=0;i<3;i++){const q=seg(s,3+i*.18,3.8+i*.18);if(q>0&&q<1)ring(g,W/2,150,60+430*q,'190,235,255',9*(1-q),1-q)}})}
  flash(g,s,1.8,'215,240,255',.25);flash(g,s,2.85,'235,250,255',.45);
  if(s>3.1)title(g,'FROST TYRANT','❄  BẠO CHÚA BĂNG GIÁ  ❄',seg(s,3.1,3.6),'#eafaff','#7fd8ff')},
 die(g,b,s){dim(g,.35*seg(s,0,1)*(1-seg(s,3.4,4.2)),'4,14,44');const c=paint(b),cy=150;
  if(s<2){const k=seg(s,0,1.4),line=CY+170-eo(k)*340,x=W/2+(s>1.5?(Math.random()-.5)*7:0);
    put(g,tinted(c,'#bfe9ff',.82,Math.max(0,line)),x,cy);
    add(g,()=>{if(k<1){g.fillStyle='rgba(220,248,255,.8)';g.fillRect(x-210,cy+line-CY,420,3);for(let i=0;i<26;i++)snowflake(g,x+(rn(i)-.5)*420,cy+line-CY+Math.sin(tick*6+i)*14,4+rn(i+4)*7,tick*3+i,'rgba(235,250,255,.9)',1.2)}glow(g,x,cy,220,'140,210,255',.45*k)});
    if(s>1.35){g.save();g.beginPath();g.ellipse(x,cy,175,140,0,0,TAU);g.clip();cracks(g,x-8,cy-12,seg(s,1.35,1.95),230,7);g.restore()}}
  else{const k=seg(s,2,3.9);
    const NX=8,NY=6,w=480,h=320,P=(i,j)=>[CX-w/2+i*w/NX+(i%NX?(rn(i*31+j)-.5)*34:0),CY-h/2+j*h/NY+(j%NY?(rn(i*7+j*53)-.5)*30:0)];
    const ice=tinted(c,'#bfe9ff',.82);
    if(k<1)for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)for(let t=0;t<2;t++){const id=i*19+j*5+t,T=t?[P(i+1,j),P(i+1,j+1),P(i,j+1)]:[P(i,j),P(i+1,j),P(i,j+1)];
      const mx=(T[0][0]+T[1][0]+T[2][0])/3,my=(T[0][1]+T[1][1]+T[2][1])/3,d=Math.max(0,k-rn(id)*.16),vx=(mx-CX)*(1.2+rn(id+1)*1.6),vy=(my-CY)*1.4-90-rn(id+2)*120;
      g.save();g.globalAlpha=1-seg(d,.6,.85);g.translate(W/2+mx-CX+vx*d,cy+my-CY+vy*d+620*d*d);g.rotate((rn(id+3)-.5)*9*d);g.translate(-mx,-my);g.beginPath();g.moveTo(...T[0]);g.lineTo(...T[1]);g.lineTo(...T[2]);g.closePath();g.clip();g.drawImage(ice,0,0);
      if(d>0){g.strokeStyle='rgba(235,252,255,.75)';g.lineWidth=2.5;g.stroke()}g.restore()}
    add(g,()=>{const q=seg(s,2,2.9);if(q<1){glow(g,W/2,cy,90+320*q,'200,240,255',1-q);ring(g,W/2,cy,40+480*eo(q),'200,240,255',12*(1-q),1-q)}
      for(let i=0;i<70;i++){const a=rn(i+40)*TAU,d=eo(k)*(60+rn(i+41)*420);snowflake(g,W/2+Math.cos(a)*d,cy+Math.sin(a)*d*.8+k*k*90,3+rn(i+42)*8,tick*2+i,`rgba(225,246,255,${1-k})`,1.3)}
      const au=Math.sin(seg(s,2.4,4.2)*Math.PI);for(let n=0;n<4;n++){g.strokeStyle=`rgba(${['90,255,200','90,200,255','170,130,255','120,255,240'][n]},${.22*au})`;g.lineWidth=34-n*5;g.beginPath();for(let x=-20;x<=W+20;x+=30){const y=80+n*34+Math.sin(x*.011+tick*1.6+n)*38;x<0?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}
      snowflake(g,W/2,cy,150*eo(seg(s,2.3,3.1))*(1+.1*seg(s,3.1,4.2)),s*.7,`rgba(235,250,255,${1-seg(s,3.3,4.1)})`,4)})}
  flash(g,s,2,'230,248,255',.4)}};

// ---------------- NULL OVERLORD: lỗi hệ thống ----------------
function tear(g,a,n){if(a<=0)return;const cv=g.canvas,k=cv.width/W;for(let i=0;i<n;i++){const t=Math.floor(tick*14)+i*13,y=rn(t)*H,h=4+rn(t+1)*30,dx=(rn(t+2)-.5)*130*a;g.drawImage(cv,0,y*k,cv.width,h*k,dx-OX,y-OY,W,h)}}
const GL='01<>/\\[]{}#$%&ΞЖ∅';
const digits=(g,n,fx,fy,pull,a)=>{g.font='700 15px "Courier New",monospace';g.textAlign='center';for(let i=0;i<n;i++){const t=(tick*(.35+rn(i)*.5)+rn(i+1))%1,x0=rn(i+2)*W,y0=rn(i+3)*H,x=lerp(x0,fx,t*pull),y=lerp(y0,fy,t*pull);g.fillStyle=i%4?`rgba(180,110,255,${a*(1-t*.6)})`:`rgba(90,255,230,${a})`;g.fillText(GL[(i+Math.floor(tick*9))%GL.length],x,y)}};
function blocks(g,c,x,y,k,size=20){for(let j=0;j<CH/size;j++)for(let i=0;i<CW/size;i++){const id=i*37+j*11,d=eo(cl(k*1.7-rn(id)*.7));if(d<=0)continue;const sx=i*size,sy=j*size,a=rn(id+1)*TAU,off=(1-d)*(220+rn(id+2)*420);g.drawImage(c,sx,sy,size,size,x-CX+sx+Math.cos(a)*off,y-CY+sy+Math.sin(a)*off,size,size)}}
const nul={
 intro(g,b,s){dim(g,.62*(1-seg(s,3,3.7)),'6,0,16');
  digits(g,Math.round(150*seg(s,0,1)),W/2,150,ei(seg(s,1,2.6)),1-seg(s,3,3.8));
  if(s<1.5)for(let i=0;i<9;i++){const at=.1+i*.13;if(s<at)continue;const x=40+rn(i+60)*(W-240),y=50+rn(i+61)*(H-180);g.fillStyle='rgba(20,0,30,.92)';g.fillRect(x,y,180,62);g.fillStyle='#ff2bd6';g.fillRect(x,y,180,16);g.strokeStyle='#ff2bd6';g.lineWidth=2;g.strokeRect(x,y,180,62);g.textAlign='left';g.font='700 12px "Courier New",monospace';g.fillStyle='#10001a';g.fillText('!! FATAL ERROR',x+6,y+12);g.fillStyle='#ffd0f5';g.fillText('0x'+Math.floor(rn(i)*1e8).toString(16).toUpperCase()+' NULL_PTR',x+8,y+34);g.fillText('memory corrupted',x+8,y+50)}
  const open=eo(seg(s,.9,1.7)),shut=seg(s,3,3.6);
  if(open>0&&shut<1){const R=190*(1-ei(shut));g.save();g.translate(W/2,150);g.scale(1,lerp(.02,.82,eo(seg(s,1.3,1.9))));
    g.fillStyle='#02000a';g.beginPath();g.arc(0,0,R*open,0,TAU);g.fill();
    add(g,()=>{for(let i=0;i<7;i++){g.strokeStyle=i%2?'rgba(255,60,220,.75)':'rgba(140,90,255,.85)';g.lineWidth=7-i*.6;const a=tick*(3-i*.3)*(i%2?1:-1);g.beginPath();g.arc(0,0,R*open*(1+i*.07),a,a+2.4+rn(i));g.stroke()}glow(g,0,0,R*1.4*open,'130,50,255',.3)});g.restore()}
  if(s>=1.7){const c=paint(b),k=seg(s,1.7,3.05);if(k<1)blocks(g,c,W/2,150,k);else{const j=1-seg(s,3.05,3.7);add(g,()=>{if(j>0){put(g,tinted(c,'#ff2bd6'),W/2-18*j,150,1,0,.8*j);put(g,tinted(c,'#2bf0ff'),W/2+18*j,150,1,0,.8*j)}});put(g,c,W/2,150)}}
  tear(g,Math.max(1-seg(s,.3,1.4),.8*(1-Math.abs(s-3.05)*3)),14);
  flash(g,s,3.05,'200,150,255',.3);
  if(s>2.9){title(g,'NULL OVERLORD','SYSTEM BREACH // CHÚA TỂ HƯ VÔ',seg(s,2.9,3.35),'#fff','#c58bff','glitch')}},
 die(g,b,s){dim(g,.5*seg(s,0,.6)*(1-seg(s,3.6,4.2)),'6,0,16');const c=paint(b);
  if(s<3){const px=1+Math.floor(ei(seg(s,.2,2))*11)*2,sw=Math.ceil(150),sh=Math.ceil(122);
    let src=c;if(px>2){const w=Math.ceil(CW/px),h=Math.ceil(CH/px);if(SC.width!==w||SC.height!==h){SC.width=w;SC.height=h}SG.clearRect(0,0,w,h);SG.imageSmoothingEnabled=false;SG.drawImage(c,0,0,w,h);TG.globalCompositeOperation='copy';TG.imageSmoothingEnabled=false;TG.drawImage(SC,0,0,w,h,0,0,CW,CH);TG.globalCompositeOperation='source-over';src=TC}
    const peel=seg(s,1.9,2.9),n=26,hh=CH/n;
    for(let i=0;i<n;i++){const d=ei(cl(peel*1.8-rn(i+70)*.8)),jit=Math.random()<.12?(Math.random()-.5)*60*seg(s,0,1.5):0;g.globalAlpha=1-d;g.drawImage(src,0,i*hh,CW,hh,W/2-CX+jit+(i%2?1:-1)*d*520,150-CY+i*hh,CW,hh-(d>0?3:0))}g.globalAlpha=1;
    const p=seg(s,.25,2.3),bx=W/2-170,by=318;g.fillStyle='rgba(10,0,20,.92)';g.fillRect(bx,by,340,62);g.strokeStyle='#ff2bd6';g.lineWidth=2;g.strokeRect(bx,by,340,62);g.textAlign='left';g.font='700 14px "Courier New",monospace';g.fillStyle='#ffd0f5';g.fillText('DELETING null_overlord.exe',bx+14,by+22);g.textAlign='right';g.fillText(Math.floor(p*100)+'%',bx+326,by+22);for(let i=0;i<30;i++){g.fillStyle=i<p*30?(p>=1?'#5affe6':'#ff2bd6'):'rgba(255,255,255,.12)';g.fillRect(bx+14+i*10.4,by+34,8,14)}
    digits(g,60,W/2,-200,.8,.6);tear(g,seg(s,.4,2),9)}
  else{const k=seg(s,3,3.35),k2=seg(s,3.35,3.7);add(g,()=>{const w=W*(k<1?eo(k):1-eo(k2)),h=k<1?lerp(260,4,eo(k)):4;if(k2<1){g.fillStyle=`rgba(235,220,255,.95)`;g.fillRect(W/2-w/2,150-h/2,w,h);glow(g,W/2,150,120,'190,130,255',1-k2)}
      const d=seg(s,3.68,4.2);if(d>0&&d<1){glow(g,W/2,150,40*(1-d),'255,255,255',1);ring(g,W/2,150,20+280*eo(d),'200,150,255',4*(1-d),1-d);for(let i=0;i<40;i++){const a=rn(i+80)*TAU,r=eo(d)*(60+rn(i+81)*260);g.fillStyle=`rgba(${i%2?'180,110,255':'90,255,230'},${1-d})`;g.fillRect(W/2+Math.cos(a)*r,150+Math.sin(a)*r,7,7)}}});
    g.textAlign='center';g.font='700 22px "Courier New",monospace';g.fillStyle=`rgba(90,255,230,${seg(s,3.4,3.6)*(1-seg(s,4,4.2))})`;g.fillText('> OBJECT NOT FOUND: 0x00000000',W/2,335)}
  flash(g,s,3,'255,255,255',.2)}};

// ---------------- ABYSSAL NIGHTMARE: vực sâu ----------------
function inkSea(g,k){if(k<=0)return;for(let l=0;l<3;l++){const top=H+40-eo(k)*(H+90)*(1-l*.12);g.fillStyle=['rgba(16,2,38,.55)','rgba(10,0,28,.6)','rgba(3,0,14,.65)'][l];g.beginPath();g.moveTo(-10,H+10);for(let x=-10;x<=W+10;x+=20)g.lineTo(x,top+Math.sin(x*.017+tick*(1.5+l)+l*2)*(16+l*6)+l*38);g.lineTo(W+10,H+10);g.fill()}
  add(g,()=>{for(let i=0;i<40;i++){const y=H-((tick*(40+rn(i)*90)+rn(i+2)*H)%H);if(y>H-eo(k)*H)ring(g,rn(i+1)*W+Math.sin(tick*2+i)*9,y,2+rn(i+3)*6,'150,255,230',1.2,.5)}})}
function tentacle(g,x0,y0,len,ang,phase,w,col){let x=x0,y=y0,a=ang;const n=16;g.lineCap='round';for(let i=0;i<n;i++){a+=Math.sin(tick*2.6+phase+i*.5)*.17;const nx=x+Math.cos(a)*len/n,ny=y+Math.sin(a)*len/n;g.strokeStyle=col;g.lineWidth=w*(1-i/n)+2;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();if(i%2){g.fillStyle='rgba(190,120,255,.7)';g.beginPath();g.arc(x,y,Math.max(1,w*.12*(1-i/n)),0,TAU);g.fill()}x=nx;y=ny}}
function bigEye(g,x,y,open,sc){if(open<=0||sc<=0)return;g.save();g.translate(x,y);g.scale(sc,sc);const lid=()=>{g.beginPath();g.moveTo(-230,0);g.quadraticCurveTo(0,-180*open,230,0);g.quadraticCurveTo(0,180*open,-230,0);g.closePath()};
  add(g,()=>glow(g,0,0,300,'190,30,90',.45*open));lid();g.fillStyle='#14001e';g.fill();g.save();lid();g.clip();const lx=Math.sin(tick*2.3)*40,q=g.createRadialGradient(lx,0,8,lx,0,108);q.addColorStop(0,'#fff0b0');q.addColorStop(.25,'#ff7a3c');q.addColorStop(.65,'#b0105a');q.addColorStop(1,'#2a0038');g.fillStyle=q;g.beginPath();g.arc(lx,0,108,0,TAU);g.fill();
  g.strokeStyle='rgba(255,190,150,.45)';g.lineWidth=2;for(let i=0;i<40;i++){const a=i/40*TAU;g.beginPath();g.moveTo(lx+Math.cos(a)*40,Math.sin(a)*40);g.lineTo(lx+Math.cos(a+.08)*102,Math.sin(a+.08)*102);g.stroke()}
  g.fillStyle='#05000a';g.beginPath();g.ellipse(lx,0,13+6*Math.sin(tick*5),86,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(lx-34,-34,11,0,TAU);g.fill();g.restore();
  lid();g.strokeStyle='#c22ad8';g.lineWidth=7;g.stroke();g.restore()}
function vortex(g,x,y,R,k,col){if(k<=0)return;g.save();g.translate(x,y);g.scale(1,.34);g.fillStyle=`rgba(1,0,8,${.95*k})`;g.beginPath();g.arc(0,0,R*.7*k,0,TAU);g.fill();add(g,()=>{for(let i=0;i<9;i++){g.strokeStyle=`rgba(${i%2?col:'90,255,220'},${.7*k})`;g.lineWidth=9-i*.7;const a=tick*(5-i*.3)+i*1.9;g.beginPath();g.arc(0,0,R*k*(.35+i*.09),a,a+2.6);g.stroke()}});g.restore()}
const abyss={
 intro(g,b,s){const gone=seg(s,3.3,4.2);dim(g,.6*seg(s,0,.8)*(1-gone),'3,0,14');g.save();g.globalAlpha=1-gone;inkSea(g,seg(s,0,1.6));g.restore();
  const beat=Math.max(0,Math.sin(s*TAU*1.35))**10*(1-seg(s,2.6,3));if(beat>0){const v=g.createRadialGradient(W/2,H/2,150,W/2,H/2,540);v.addColorStop(0,'rgba(200,20,90,0)');v.addColorStop(1,`rgba(200,20,90,${.55*beat})`);g.fillStyle=v;g.fillRect(0,0,W,H)}
  const open=eo(seg(s,.8,1.4))*(1-ei(seg(s,2.25,2.55)));bigEye(g,W/2,215,open,1+.08*seg(s,.8,2.2));
  const rise=eo(seg(s,.9,2))*(1-ei(seg(s,3.3,4.1)));if(rise>0)for(let i=0;i<8;i++){const L=i<4,n=i%4;tentacle(g,L?20+n*52:W-20-n*52,H+30,(330-n*45)*rise,-Math.PI/2+(L?.3:-.3),i*1.7,30-n*4,'#2a0a52')}
  vortex(g,W/2,400,330,eo(seg(s,2.2,2.7))*(1-gone),'200,60,230');
  if(s>=2.45){const c=paint(b),k=eo(seg(s,2.45,3.5)),y=lerp(640,150,k);g.save();g.beginPath();g.rect(0,0,W,k<.92?430:H);g.clip();put(g,c,W/2+Math.sin(s*9)*14*(1-k),y,.75+.25*k);g.restore();
    add(g,()=>{for(let i=0;i<4;i++){const q=seg(s,2.6+i*.2,3.6+i*.2);if(q>0&&q<1)ring(g,W/2,400,60+420*q,'130,255,225',5*(1-q),1-q,.26)}})}
  flash(g,s,2.5,'150,40,190',.35);
  if(s>3)title(g,'ABYSSAL NIGHTMARE','ÁC MỘNG VỰC SÂU',seg(s,3,3.5),'#ffd9f4','#e050c8')},
 die(g,b,s){dim(g,.55*seg(s,0,.5)*(1-seg(s,3.5,4.2)),'3,0,14');const c=paint(b),pull=seg(s,1.5,3.15),cy=150;
  vortex(g,W/2,400,300,eo(seg(s,.9,1.6))*(1-seg(s,3.1,3.5)),'200,60,230');
  const rays=seg(s,.1,1.5)*(1-pull),px=W/2+(s<1.5?(Math.random()-.5)*s*9:0);
  const beam=back=>add(g,()=>{for(let i=0;i<11;i++){const a=i*TAU/11+s*.5+rn(i),on=seg(rays,i/16,i/16+.2);if(!on||(i%2===0)!==back)continue;const L=170+rn(i+1)*260,w=.045+rn(i+2)*.04,q=g.createRadialGradient(px,cy,0,px,cy,L);q.addColorStop(0,`rgba(255,250,215,${.85*on})`);q.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=q;g.beginPath();g.moveTo(px,cy);g.arc(px,cy,L,a-w,a+w);g.fill()}});
  if(pull<1){beam(true);const e=ei(pull),sx=W/2+Math.sin(pull*11)*130*(1-pull)*pull*2,sy=lerp(cy,400,e);
    for(let j=5;j>=0;j--){const q=cl(pull-j*.045),ee=ei(q),x=W/2+Math.sin(q*11)*130*(1-q)*q*2+(q?0:px-W/2),y=lerp(cy,400,ee);if(j&&!pull)continue;put(g,j?tinted(c,'#7a2bd0'):c,x,y,1-.95*ee,ee*11,j?.16:1)}
    beam(false);add(g,()=>glow(g,sx,sy,150*(1-e),'255,240,200',seg(s,.4,1.5)*.6))}
  if(s>3.1){const k=seg(s,3.1,4.2),w=150*Math.sin(Math.min(1,k*1.15)*Math.PI);add(g,()=>{const q=g.createLinearGradient(W/2-w,0,W/2+w,0);q.addColorStop(0,'rgba(120,255,225,0)');q.addColorStop(.5,`rgba(235,255,250,${1-k*k})`);q.addColorStop(1,'rgba(200,120,255,0)');g.fillStyle=q;g.fillRect(W/2-w,0,w*2,410);ring(g,W/2,400,40+460*eo(k),'170,255,235',12*(1-k),1-k,.28);
      for(let i=0;i<30;i++){const t=seg(k,rn(i)*.3,.7+rn(i)*.3),x=W/2+(rn(i+1)-.5)*420*eo(t)+Math.sin(tick*3+i)*14,y=400-eo(t)*(220+rn(i+2)*220);if(t>0&&t<1){glow(g,x,y,13,i%3?'150,255,230':'255,190,240',1-t);g.fillStyle=`rgba(255,255,255,${1-t})`;g.beginPath();g.arc(x,y,2.6,0,TAU);g.fill()}}})}
  flash(g,s,3.12,'225,255,248',.4)}};

// ---------------- THE PUPPETEER: sân khấu rối ----------------
// phần bị hạ do puppeteer.js diễn; phần giới thiệu cùng khuôn với 4 boss kia
function velvet(g,side,k){const w=W/2+20;g.save();if(side){g.translate(W,0);g.scale(-1,1)}g.translate(-w*(1-k),0);
  const q=g.createLinearGradient(0,0,w,0);for(let i=0;i<=16;i++)q.addColorStop(i/16,i%2?'#7c0e22':'#2c0410');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(w,0);for(let y=0;y<=H;y+=30)g.lineTo(w-14+Math.sin(y*.04+tick*3)*9,y);g.lineTo(0,H);g.fill();
  g.strokeStyle='#d9a441';g.lineWidth=5;g.beginPath();for(let y=0;y<=H;y+=30){const x=w-14+Math.sin(y*.04+tick*3)*9;y?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore()}
const puppet={
 intro(g,b,s){dim(g,.74*(1-seg(s,3,3.7)),'12,2,8');
  const spot=seg(s,.5,1)*(1-seg(s,3.2,3.9));
  add(g,()=>{const q=g.createLinearGradient(0,0,0,430);q.addColorStop(0,`rgba(255,225,190,${.38*spot})`);q.addColorStop(1,'rgba(255,225,190,0)');g.fillStyle=q;g.beginPath();g.moveTo(W/2-36,-10);g.lineTo(W/2+36,-10);g.lineTo(W/2+230,430);g.lineTo(W/2-230,430);g.fill();glow(g,W/2,340,190,'224,24,50',.4*spot)});
  const rise=eo(seg(s,.9,2.3)),jerk=s<2.3?Math.floor(rise*7)/7*.55+rise*.45:1,y=lerp(560,150,jerk),sway=(1-seg(s,2.3,2.9))*Math.sin(s*7)*.09;
  if(s>.55){const drop=eo(seg(s,.55,1.25)),a=1-seg(s,3.4,4);
    add(g,()=>{for(let i=0;i<8;i++){const d=i-3.5,tx=W/2+d*34,x0=W/2+d*74,ey=s<.9?(y-60)*drop:y-60+Math.abs(d)*16;g.strokeStyle=`rgba(224,24,50,${.4*a})`;g.lineWidth=5;g.beginPath();g.moveTo(x0,-10);g.lineTo(tx,ey);g.stroke();g.strokeStyle=`rgba(255,230,230,${.95*a})`;g.lineWidth=1.3;g.stroke();if(drop>0&&s<2.3)glow(g,tx,ey,12,'255,90,110',.9)}})}
  if(s>.9){const c=paint(b),lit=seg(s,1.7,2.3);put(g,tinted(c,'#14040a',.95*(1-lit)),W/2,y,1+.14*(1-eo(seg(s,2.3,2.8)))*(s>=2.3?1:0),sway)}
  // màn nhung khép rồi giật mở
  const shut=eo(seg(s,0,.45))*(1-ei(seg(s,.85,1.6)));if(shut>0)for(const d of[0,1])velvet(g,d,shut);
  const edge=seg(s,.9,1.6)*(1-seg(s,3.4,4.1));if(edge>0)for(const d of[0,1])velvet(g,d,.2*edge);
  if(s>=2.3){const k=s-2.3;add(g,()=>{for(let i=0;i<3;i++){const q=seg(k,i*.14,.9+i*.14);ring(g,W/2,150,50+430*eo(q),['255,70,100','220,200,240','255,255,255'][i],10*(1-q),q>0&&q<1?1-q:0)}
      for(let i=0;i<18;i++){const an=i*TAU/18+.1,r0=90+eo(seg(k,0,.5))*60,r1=r0+eo(seg(k,0,.6))*(200+rn(i)*220);g.strokeStyle=`rgba(${i%3?'255,80,110':'255,255,255'},${.85*(1-seg(k,.3,1.1))})`;g.lineWidth=i%3?2:3.5;g.beginPath();g.moveTo(W/2+Math.cos(an)*r0,150+Math.sin(an)*r0);g.lineTo(W/2+Math.cos(an)*r1,150+Math.sin(an)*r1);g.stroke()}})}
  flash(g,s,2.3,'255,215,225',.35);
  if(s>2.75)title(g,'THE PUPPETEER','✂  KẺ ĐIỀU KHIỂN  ✂',seg(s,2.75,3.25),'#fff0e4','#ff5a6e')},
 die(){}};
const FX={tricli,frost,null:nul,abyss,puppet};
const SHAKE={puppet:{in:[[2.3,16]],die:[]},tricli:{in:[[2.45,14]],die:[[1.3,12],[3.45,18]]},frost:{in:[[1.8,18],[2.85,16]],die:[[2,18]]},null:{in:[[3.05,10]],die:[[3,12]]},abyss:{in:[[2.5,12]],die:[[3.12,16]]}};
// Hiệu ứng được dựng quanh điểm (W/2,150). Khi boss bị hạ, dời cả khung tới đúng chỗ boss đang đứng.
let PLUS=null;   // lớp trên được chèn ngay trước khi vẽ tên boss để không đè lên chữ
function run(g,b,kind,s){g.save();g.imageSmoothingEnabled=false;OX=OY=0;if(kind==='die'){OX=b.x-W/2;OY=b.y-150;g.translate(OX,OY)}const K=key(b);if(kind==='intro')BFX.under(g,b,K,kind,s);PLUS=()=>BFX.over(g,b,K,kind,s);FX[K][kind](g,b,s);if(PLUS){PLUS();PLUS=null}OX=OY=0;g.restore();BFX.post(g,b,K,kind,s)}
const intro=(g,b)=>run(g,b,'intro',IN-b.intro),die=(g,b)=>run(g,b,'die',DIE-Math.max(0,b.dead));
function tickShake(b,kind,s,dt){for(const[at,v]of SHAKE[key(b)][kind])if(s>=at&&s-dt<at)shake=Math.max(shake,v)}
// dọn mọi đòn đang bay khi boss gục
function clean(b){BO=[];M=[];ZQ=[];B=[];G.freeze=0;G.slow=0;G.azf=0;G.reload=0;b.banner=null;
  if(b.fr){b.fr.az=b.fr.sp=null;b.fr.br=0}if(b.nl){b.nl.co=b.nl.ph=b.nl.ov=null;b.nl.shots=[];b.nl.imp=[];NSK.clear(b)}if(b.an){b.an.sd=null;b.an.tg=[];b.an.mi=b.an.sw=null}TRI.clear(b)}

// ---------------- Frost Tyrant: hiệu ứng suốt trận ----------------
function frostBack(g,b){const q=b.phase,bx=b.x,by=b.y;add(g,()=>{
  for(let n=0;n<3;n++){g.strokeStyle=`rgba(${['90,255,210','100,190,255','180,140,255'][n]},${.1+q*.035})`;g.lineWidth=26-n*6;g.beginPath();for(let x=0;x<=W;x+=36){const y=96+n*30+Math.sin(x*.012+tick*(1+n*.4)+n*2)*(26+q*5);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  snowflake(g,bx,by,190+q*14,tick*.22,`rgba(150,215,255,${.2+q*.06})`,3);snowflake(g,bx,by,128+q*10,-tick*.35,`rgba(210,245,255,${.18+q*.05})`,2);
  ring(g,bx,by+6,206+q*12,'170,225,255',2,.45,.4);for(let i=0;i<6+q*2;i++){const a=tick*.6+i*TAU/(6+q*2),x=bx+Math.cos(a)*(206+q*12),y=by+6+Math.sin(a)*(206+q*12)*.4;glow(g,x,y,13,'190,240,255',.9);snowflake(g,x,y,7,tick*2+i,'rgba(255,255,255,.95)',1.2)}});
  for(const d of[0,1])for(let i=0;i<4;i++){const x=d?W-14-i*30:14+i*30;spike(g,x,WALL+4,30-i*3,(96-i*20)*(.75+q*.18)+Math.sin(tick*2+i)*3,(d?-1:1)*(10+i*4))}}
function frostFront(g,b){const q=b.phase,n=[36,70,100][q-1];g.save();
  for(let i=0;i<n;i++){const y=(tick*(35+rn(i)*75)*(1+q*.3)+rn(i+1)*H)%H,x=(rn(i+2)*W+Math.sin(tick+i)*24-tick*q*22)%W,xx=x<0?x+W:x;if(i%7===0)snowflake(g,xx,y,4+rn(i)*5,tick+i,'rgba(225,245,255,.6)',1);else{g.fillStyle=`rgba(235,248,255,${.3+rn(i+3)*.45})`;g.fillRect(xx,y,2+(i%3),2+(i%3))}}
  add(g,()=>{for(let i=0;i<6;i++){const t=(tick*.7+i/6)%1;glow(g,b.x+Math.sin(i*9+tick)*26*t,b.y+2+t*78,8+t*22,'190,235,255',.4*(1-t))}
    const f=b.fr;if(f.br>0&&f.br<.9&&G){const k=eo(seg(.9-f.br,0,.5));for(let i=-3;i<=3;i++){if(i)spike(g,SH.x+i*27,SH.y+34,20,(58-Math.abs(i)*9)*k,i*7)}}});
  if(b.banner){const k=seg(2.4-b.banner.l,0,.8);if(k<1)add(g,()=>{ring(g,b.x,b.y,40+520*eo(k),'200,240,255',16*(1-k),1-k);snowflake(g,b.x,b.y,90+320*eo(k),k*2,`rgba(225,248,255,${1-k})`,5*(1-k)+1)})}
  g.restore()}
function iceBolt(g,o){const a=Math.atan2(o.vy,o.vx);g.save();g.translate(o.x,o.y);g.rotate(a);
  add(g,()=>{for(let i=1;i<9;i++){glow(g,-i*11,Math.sin(tick*18+i)*4,17-i*1.5,'130,210,255',.7-i*.07)}glow(g,6,0,34,'170,230,255',.8)});
  poly(g,[[26,0],[2,-9],[-24,0],[2,9]],'#dff6ff','#2f63c9',2);poly(g,[[26,0],[2,-9],[-6,0]],'#fff');
  for(const d of[-1,1])poly(g,[[2,d*6],[-18,d*17],[-8,d*4]],'#9fdcff','#2f63c9',1.5);g.restore()}
return{IN,DIE,key,intro,die,tickShake,clean,frostBack,frostFront,iceBolt,paint}})();
