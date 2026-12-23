const BOSS_NULL={id:7,n:'Null Overlord',t:'Chúa tể hư vô',nlb:true};
const NO=(()=>{
const TAU=Math.PI*2,K=3,R=(a,c)=>a+Math.random()*(c-a),S={},DEAD=2.2;
const cfg={cloneScale:[.58,.82],cd:{ph:15,ov:12},ovDur:26};                      // đặt [1,1] nếu muốn bản sao to bằng boss thật (khó hơn)
const clamp=(v,a,c)=>Math.max(a,Math.min(c,v)),lerp=(a,c,t)=>a+(c-a)*t;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const poly=(g,p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const ell=(g,x,y,rx,ry,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()};
const ln=(g,a,b,c,w=1.2)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
const lg=(g,x0,y0,x1,y1,s)=>{const r=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>r.addColorStop(i/(s.length-1),c));return r};
const mir=(g,w,fn)=>{fn();g.save();g.translate(w,0);g.scale(-1,1);fn();g.restore()};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function pix(c,g){const w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data;
 for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
 const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]===255,o=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x+1,y)||A(x-1,y)||A(x,y+1)||A(x,y-1)))o.push((y*w+x)*4);
 o.forEach(i=>{d[i]=7;d[i+1]=2;d[i+2]=20;d[i+3]=255});g.putImageData(im,0,0);return c}
const glowDot=(c,x,y,r,c0,c1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};

/* ---------- sprite ---------- */
function mkBody(){const[c,g]=mk(64,70);
 poly(g,[[20,34],[44,34],[57,46],[63,69],[1,69],[7,46]],lg(g,0,34,0,70,['#43208e','#26105a','#0f0627']));
 poly(g,[[27,34],[37,34],[40,69],[24,69]],'#150833');
 g.fillStyle='#8a4fe8';for(let y=44;y<68;y+=6){g.fillRect(29,y,6,1);g.fillRect(29,y,1,3);g.fillRect(34,y+3,1,3)}
 mir(g,64,()=>{ln(g,[19,40],[12,69],'rgba(160,100,255,.35)',1);ln(g,[15,47],[5,69],'rgba(160,100,255,.25)',1);
  ln(g,[20,34],[7,46],'#9a5bff',1.6);ln(g,[7,46],[1,69],'#7b3fe4',1.4);
  ell(g,13,40,10,6,lg(g,3,34,23,46,['#6a34cc','#1d0c45']));
  g.strokeStyle='#c49bff';g.lineWidth=1;g.beginPath();g.moveTo(7,38);g.lineTo(17,38);g.lineTo(17,43);g.lineTo(10,43);g.lineTo(10,40.5);g.lineTo(14,40.5);g.stroke()});
 const hood=[[32,0],[44,7],[50,20],[48,34],[16,34],[14,20],[20,7]];
 poly(g,hood,lg(g,0,0,0,34,['#552aa8','#2d1368','#190a3d']));
 g.strokeStyle='#8a4fe8';g.lineWidth=1;g.beginPath();hood.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();
 const face=[[32,8],[42,14],[44,24],[40,33],[24,33],[20,24],[22,14]];
 poly(g,face,'#04010a');g.strokeStyle='#6b35c9';g.beginPath();face.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();
 mir(g,64,()=>{poly(g,[[23,20],[30,23],[30,25],[23,22.5]],'#f6d2ff');poly(g,[[25,21.2],[29.5,23.2],[29.5,24],[25,22.4]],'#fff')});
 poly(g,[[32,41],[38,48],[32,58],[26,48]],'#2a0f5e');poly(g,[[32,43],[36,48],[32,55],[28,48]],'#d9a8ff');poly(g,[[32,45],[34,48],[32,52],[30,48]],'#fff');
 g.globalCompositeOperation='destination-out';
 for(let x=1;x<63;x+=7)poly(g,[[x,70],[x+3.5,63+((x*7)%5)],[x+7,70]],'#000');
 g.globalCompositeOperation='source-over';
 return pix(c,g)}
function mkCrown(){const[c,g]=mk(36,18);
 [6,9,13,9,6].forEach((h,i)=>{const x0=3+i*6;poly(g,[[x0,14],[x0+3,14-h],[x0+6,14]],lg(g,0,14-h,0,14,['#fff','#cdb4ff']))});
 poly(g,[[2,14],[34,14],[34,17.5],[2,17.5]],lg(g,0,14,0,17.5,['#fff','#b99cf0']));
 g.fillStyle='#e040fb';g.fillRect(17,15,2,2);g.fillStyle='#8fe6ff';g.fillRect(8,15,2,2);g.fillRect(26,15,2,2);
 return pix(c,g)}
function mkHand(){const[c,g]=mk(28,32);
 poly(g,[[6,16],[22,16],[24,28],[4,28]],lg(g,0,16,0,28,['#f1e6ff','#b59af0']));
 [[5,10],[10,14],[15,12],[20,8]].forEach(([x,h])=>{g.fillStyle='#efe3ff';g.fillRect(x,16-h,4,h);g.fillStyle='#9b7be0';g.fillRect(x+3,16-h,1,h);g.fillStyle='#fff';g.fillRect(x,16-h,2,1)});
 poly(g,[[6,21],[1,15],[3,13],[8,18]],'#e0d0ff');
 g.fillStyle='#3a1d80';g.fillRect(9,28,10,4);
 return pix(c,g)}
const sp=()=>S.body?S:Object.assign(S,{body:mkBody(),crown:mkCrown(),hand:mkHand()});

/* ---------- buffers ---------- */
const BW=560,BH=460,AX=280,AY=190,B=[],F=[];
const buf=i=>B[i]||(B[i]=mk(BW,BH));
const full=(i,w,h)=>{let f=F[i];if(!f||f[0].width!==w||f[0].height!==h)f=F[i]=mk(w,h);return f};
const env=co=>co?Math.max(0,Math.min(1,co.t/.4,(co.limit-co.t)/.25)):0;
const burst=t=>(Math.sin(t*7.3)+Math.sin(t*13.1+1.3)+Math.sin(t*3.1))>2.1?1:0;

/* ---------- helpers vẽ ---------- */
function halo(g,cx,cy,tick,q,layer){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 for(let j=0;j<q;j++){const rx=165+j*24,ry=34+j*10,spd=(j%2?1:-1)*(.7+j*.25);
  for(let k=0;k<3;k++){const a0=tick*spd+k*TAU/3+j,N=22;
   for(let i=0;i<N;i++){const a=a0+i/N*2,d=Math.sin(a);if((layer==='front')!==(d>=0))continue;
    const al=(1-Math.abs(i/N*2-1)*.8)*(layer==='front'?1:.6),a2=a+2/N;
    g.strokeStyle=`rgba(195,125,255,${al})`;g.lineWidth=2+al*4;g.beginPath();g.moveTo(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry);g.lineTo(cx+Math.cos(a2)*rx,cy+Math.sin(a2)*ry);g.stroke()}}}
 g.restore()}
function bits(g,X,Y,tick,q,layer){const n=8+q*3;g.save();g.font='bold 15px monospace';
 for(let i=0;i<n;i++){const a=tick*(.5+i%3*.15)+i*TAU/n,d=Math.sin(a);if((layer==='front')!==(d>=0))continue;
  const x=X+Math.cos(a)*(120+(i%4)*38),y=Y-30+d*(50+(i%3)*14)+Math.sin(tick*2+i)*10,sz=4+(i%3)*2;
  if(i%3===0){g.fillStyle=`rgba(225,190,255,${.55+.4*d})`;g.fillText(((i*7+Math.floor(tick*3))%2)+'',x,y)}
  else{g.fillStyle=i%2?'#b57cff':'#e8dcff';g.fillRect(Math.round(x/2)*2,Math.round(y/2)*2,sz,sz)}}
 g.restore()}
function dissolve(g,p){g.globalCompositeOperation='destination-out';g.fillStyle='#000';const n=(p*1800)|0;
 for(let i=0;i<n;i++)g.fillRect(((Math.random()*BW)/12|0)*12,((Math.random()*BH)/12|0)*12,12,12);g.globalCompositeOperation='source-over'}
function popRing(c,x,y,k,col){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=col||`rgba(225,160,255,${1-k})`;c.lineWidth=5*(1-k)+1;
 c.beginPath();c.arc(x,y,30+k*90,0,TAU);c.stroke();
 for(let i=0;i<8;i++){const a=i*TAU/8+k;c.fillStyle=`rgba(240,200,255,${1-k})`;const r=30+k*90;c.fillRect(Math.round((x+Math.cos(a)*r)/2)*2-3,Math.round((y+Math.sin(a)*r)/2)*2-3,6,6)}
 c.restore()}
function bar(c,x,y,w,r,fl){c.save();c.fillStyle='#08030f';c.fillRect(x-w/2-2,y-2,w+4,12);c.fillStyle='#3a0b25';c.fillRect(x-w/2,y,w,8);
 const g=c.createLinearGradient(0,y,0,y+8);g.addColorStop(0,'#ff6a8a');g.addColorStop(1,'#d0143c');c.fillStyle=fl>0?'#fff':g;c.fillRect(x-w/2,y,w*Math.max(0,r),8);
 c.strokeStyle='#efe3ff';c.lineWidth=2;c.strokeRect(x-w/2-2,y-2,w+4,12);c.restore()}

/* ---------- render 1 thực thể (boss thật hoặc bản sao) ---------- */
function render(c,x,y,tick,o){
 const s=sp(),q=o.q||1,sc=o.sc||1,t=o.age||0,sd0=o.seed||0;
 const[BF,g]=buf(0);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,BW,BH);g.imageSmoothingEnabled=false;
 const cast=o.cast||0,X=AX,Y=AY+Math.sin(t*2+sd0)*5;
 halo(g,X,Y-40,tick,sd0?1:q,'back');bits(g,X,Y,tick,q,'back');
 const spread=172+q*10;
 for(const sd of[-1,1]){g.save();g.translate(X+sd*spread+Math.sin(t*1.7+sd)*6,Y+26+Math.sin(t*2.6+sd*1.7)*9-cast*46);
  g.rotate(sd*(.34-cast*.3)+Math.sin(t*3+sd)*.06);g.scale(sd*K,K);
  g.save();g.globalCompositeOperation='lighter';glowDot(g,0,-2,20,`rgba(190,120,255,${.35+cast*.4})`,'rgba(100,40,220,0)');g.restore();
  g.drawImage(s.hand,-14,-22);g.restore()}
 g.save();g.translate(X,Y+16);g.scale(.86,.86);NSK.body(g,0,0,tick,q,t,sd0);g.restore();
 const cy=Y-(q===3?124:130)+Math.sin(t*3)*2;g.drawImage(s.crown,X-(q===3?18:15)*K,cy,36*K,18*K);
 halo(g,X,Y-40,tick,sd0?1:q,'front');bits(g,X,Y,tick,q,'front');
 g.save();g.globalCompositeOperation='lighter';
 const pu=.75+.25*Math.sin(tick*(4+q*2)+sd0),er=8+q*2;
  if(q>=2)glowDot(g,X,cy+22,36+q*8,'rgba(210,170,255,.5)','rgba(120,60,255,0)');
 for(let i=0;i<6;i++){const sx=X+Math.sin(i*12.9)*95,sy=Y+Math.cos(i*7.7)*90,a=Math.max(0,Math.sin(tick*3+i*2)),r=2+a*6;
  g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(sx-r,sy-1,r*2,2);g.fillRect(sx-1,sy-r,2,r*2)}
 g.restore();
 const atop=col=>{g.globalCompositeOperation='source-atop';g.fillStyle=col;g.fillRect(0,0,BW,BH);g.globalCompositeOperation='source-over'};
 if(o.tint)atop(o.tint);
 if(o.flash>0)atop(`rgba(255,235,255,${Math.min(1,o.flash)*.85})`);
 if(o.melt>0)dissolve(g,o.melt);
 const al=(o.alpha==null?1:o.alpha)*(o.melt>.7?(1-o.melt)/.3:1),G=o.glitch||0,lim=o.form!=null&&o.form<1?Math.max(0,o.form):1;
 if(al<=0)return;
 c.save();c.translate(x,y);c.scale(sc,sc);c.imageSmoothingEnabled=false;
 if(G>.25){const[TB,tg]=buf(1);
  for(const[col,sx]of[['#ff2bd6',-1],['#2bf0ff',1]]){tg.globalCompositeOperation='copy';tg.drawImage(BF,0,0);tg.globalCompositeOperation='source-atop';tg.fillStyle=col;tg.fillRect(0,0,BW,BH);tg.globalCompositeOperation='source-over';
   c.globalCompositeOperation='lighter';c.globalAlpha=al*.6*G;c.drawImage(TB,-AX+sx*12*G,-AY)}
  c.globalCompositeOperation='source-over'}
 c.globalAlpha=al*(lim<1?(Math.random()<.3?.5:.9):1);
 if(G<=0&&lim>=1)c.drawImage(BF,-AX,-AY);
 else{const n=23,hh=BH/n;for(let i=0;i<n;i++){const sy=i*hh;if(sy>lim*BH)break;const dx=G>0&&Math.random()<G*.55?R(-1,1)*50*G:0;c.drawImage(BF,0,sy,BW,hh,-AX+dx,-AY+sy,BW,hh)}}
 if(lim<1){c.globalCompositeOperation='lighter';c.globalAlpha=1;c.fillStyle='rgba(245,160,255,.95)';c.fillRect(-AX+50,-AY+lim*BH-2,BW-100,4)}
 c.restore();
 if(o.qm){c.save();const txt=Math.sin(tick*23)>.92?'#?!':'???',px=x,py=y+40*sc;
  c.font=`bold ${54*sc|0}px "Courier New",monospace`;c.textAlign='center';c.textBaseline='middle';c.globalAlpha=Math.min(1,o.qm*1.5);
  c.lineWidth=8*sc;c.lineJoin='round';c.strokeStyle='#05020c';c.strokeText(txt,px,py);c.fillStyle='#fff';c.fillText(txt,px,py);
  c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,40,220,.6)';c.fillText(txt,px-4,py);c.fillStyle='rgba(40,240,255,.6)';c.fillText(txt,px+4,py);c.restore()}
}

/* ---------- BOSS THẬT ---------- */
function draw(c,b,tick){if(b.dead<0)return;
 const nl=b.nl||{},q=b.phase||1,co=env(nl.co),ent=nl.ent>0?1-nl.ent/1.3:1,G=Math.max(co,burst(tick)*[.18,.32,.6][q-1],ent<1?(1-ent)*.9:0),
  melt=b.dead>0?1-b.dead/DEAD:0,x=Math.round(b.x),y=Math.round(b.y),ga=b.ga==null?1:b.ga;
 if(nl.cast>0){const k=1-nl.cast/.6;popRing(c,x,y+20,k);popRing(c,x,y+20,Math.max(0,k-.2))}
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=ga;
 glowDot(c,x,y,150+q*16+Math.sin(tick*(2+q))*10,`rgba(${130+q*20},60,255,${.2+q*.06})`,'rgba(80,30,200,0)');c.restore();
 render(c,x,y,tick,{q,age:b.age,flash:b.flash,glitch:G,cast:Math.max(nl.cast>0?Math.min(1,nl.cast/.6):0,b.cd!=null&&b.cd<.8?1-b.cd/.8:0),melt,form:ent,alpha:ga,qm:co>.25?co:0,seed:0});
 if(nl.ent>0)appear(c,x,y,1,ent,tick,0);
 if(melt>0){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<36;i++){const u=(tick*(.5+i%3*.25)+i*.37)%1;
  c.fillStyle=`rgba(${i%2?'230,200,255':'190,120,255'},${(1-u)*melt})`;c.fillRect(Math.round((x+Math.sin(i*12.9)*130)/4)*4,Math.round((y+90-u*260)/4)*4,6,6)}c.restore()}
 if(!(b.dead>0))charge(c,b,1,nl,q,tick);
 const ov=nl.ov;
 if(ov){if(ov.rs.st==='in')appear(c,x,y,1,1-ov.rs.t/.2,tick,0);
  if(b.hp!=null&&!(b.dead>0))bar(c,x,y-138,150,b.hp/(b.maxhp||100),b.flash)}}

/* ---------- BẢN SAO (Phantom Copy + System Overload) ---------- */
const QC=['190,120,255','255,60,220','255,50,80'];
function charge(c,e,sc,nl,q,tick){if(e.cd==null||e.cd>.8||!nl.sh)return;const u=1-e.cd/.8,x=e.x,y=e.y+40*sc,P=nl.sh,col=QC[q-1];c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<3;i++){const r=(1-((u*1.5+i/3)%1))*70*sc+8;c.strokeStyle=`rgba(${col},${.3+.5*u})`;c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
 glowDot(c,x,y,(14+30*u)*sc,`rgba(255,255,255,${.5+.4*u})`,`rgba(${col},0)`);
 c.setLineDash([10,8]);c.strokeStyle=`rgba(${col},${.15+.5*u})`;c.lineWidth=1+2*u;c.beginPath();c.moveTo(x,y);c.lineTo(P.x,P.y-12);c.stroke();c.setLineDash([]);
 const r2=50-30*u;c.strokeStyle=`rgba(${col},${.4+.5*u})`;c.lineWidth=2;c.beginPath();c.arc(P.x,P.y-12,r2,0,TAU);c.stroke();
 for(let i=0;i<4;i++){const a=i*TAU/4+tick*3;c.beginPath();c.moveTo(P.x+Math.cos(a)*(r2-8),P.y-12+Math.sin(a)*(r2-8));c.lineTo(P.x+Math.cos(a)*(r2+8),P.y-12+Math.sin(a)*(r2+8));c.stroke()}
 if(q>=2)for(let i=0;i<8;i++){const a=i*TAU/8+tick*5,d=(1-u)*90*sc+10;c.fillStyle=`rgba(${col},.9)`;c.fillRect(x+Math.cos(a)*d-2,y+Math.sin(a)*d-2,4,4)}
 c.restore()}
function drawImp(c,nl){const cw=c.canvas.width,ch=c.canvas.height;for(const m of nl.imp){const k=m.t/.7,f=1-k,col=QC[m.q-1],n=14+m.q*6;c.save();c.globalCompositeOperation='lighter';
 glowDot(c,m.x,m.y,50+k*110,`rgba(${col},${.8*f})`,`rgba(${col},0)`);c.strokeStyle=`rgba(255,255,255,${f})`;c.lineWidth=8*f+1;c.beginPath();c.arc(m.x,m.y,k*(150+m.q*70),0,TAU);c.stroke();
 for(let i=0;i<n;i++){const a=i*TAU/n,d=k*(120+(i%4)*60);c.fillStyle=`rgba(${i%2?'127,255,240':'255,255,255'},${f})`;c.fillRect(m.x+Math.cos(a)*d,m.y+Math.sin(a)*d,5,5)}
 if(m.q>=2){c.fillStyle=`rgba(${col},${.18*f})`;c.fillRect(0,0,cw,ch);for(let i=0;i<5;i++){c.fillStyle=`rgba(${i%2?'255,60,220':'40,240,255'},${.5*f})`;c.fillRect(R(-30,30)*f,m.y-80+i*40,cw,6)}}
 if(m.q===3){c.fillStyle=`rgba(255,255,255,${.5*Math.max(0,1-k*5)})`;c.fillRect(0,0,cw,ch)}
 c.restore()}}
function drawShots(c,nl){for(const s of nl.shots){const k=s.t/s.dur,q=s.q||1;c.save();c.globalCompositeOperation='lighter';
 if(q===1){const x=lerp(s.x,s.tx,k),y=lerp(s.y,s.ty,k);
  for(let i=8;i>=0;i--){const kk=Math.max(0,k-i*.035);glowDot(c,lerp(s.x,s.tx,kk)+R(-5,5),lerp(s.y,s.ty,kk)+R(-5,5),12-i,`rgba(190,120,255,${.5-i*.05})`,'rgba(100,40,220,0)')}
  glowDot(c,x,y,22,'rgba(245,200,255,.95)','rgba(150,60,255,0)');c.font='bold 14px monospace';
  for(let i=0;i<8;i++){c.fillStyle=i%2?'#7ffff0':'#ff6ae6';c.fillText(Math.random()<.5?'0':'1',x+R(-26,26),y+R(-26,26))}
  c.fillStyle='#fff';c.fillRect(Math.round(x/2)*2-5,Math.round(y/2)*2-5,10,10)}
 else if(q===2){const k2=Math.min(1,k*1.4),x=lerp(s.x,s.tx,k2),y=lerp(s.y,s.ty,k2),ang=Math.atan2(s.ty-s.y,s.tx-s.x),L=Math.min(260,Math.hypot(x-s.x,y-s.y));
  for(const[col,o]of[['255,60,220',-7],['40,240,255',7],['255,255,255',0]]){c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=lg(c,-L,0,0,0,[`rgba(${col},0)`,`rgba(${col},${o?.8:.95})`]);c.fillRect(-L,o-(o?3:1.5),L,o?6:3);
   c.fillStyle=`rgba(${col},.9)`;c.beginPath();c.moveTo(16,o);c.lineTo(-6,o-8);c.lineTo(-6,o+8);c.fill();c.restore()}
  for(let i=0;i<10;i++){const d=R(0,L);c.fillStyle=i%2?'#7ffff0':'#ff6ae6';c.fillRect(x-Math.cos(ang)*d+R(-14,14),y-Math.sin(ang)*d+R(-14,14),4,4)}}
 else for(let j=0;j<5;j++){const d=j*.1,kk=clamp((k-d)/(1-d*1.2),0,1);if(kk<=0)continue;
  for(let i=6;i>=0;i--){const k3=Math.max(0,kk-i*.03);glowDot(c,lerp(s.x,s.tx,k3)+(j-2)*60*(1-k3),lerp(s.y,s.ty,k3),11-i,`rgba(255,${80+i*20},120,${.55-i*.07})`,'rgba(255,0,60,0)')}
  glowDot(c,lerp(s.x,s.tx,kk)+(j-2)*60*(1-kk),lerp(s.y,s.ty,kk),18,'rgba(255,255,255,.95)','rgba(255,40,100,0)')}
 c.restore()}}
function clones(c,b,tick,layer){const nl=b.nl;if(!nl)return;if(layer==='front'){if(nl.shots)drawShots(c,nl);if(nl.imp)drawImp(c,nl)}
 const L=[];if(nl.ph)L.push(...nl.ph.list);if(nl.ov)L.push(...nl.ov.list);
 L.sort((p,q)=>p.y-q.y);
 for(const e of L){if((e.y>b.y)!==(layer==='front'))continue;if(e.dead&&e.melt>=1)continue;
  const x=Math.round(e.x),y=Math.round(e.y);
  
  render(c,x,y,tick,{cast:(e.cd!=null&&e.cd<.8)?1-e.cd/.8:0,q:b.phase||1,age:e.age,flash:e.flash,glitch:e.gl,sc:e.sc,alpha:e.a*.9*(Math.sin(tick*40+e.seed*9)>.93?.55:1),tint:e.tint,form:e.form,melt:e.melt,seed:e.seed});
  if(e.st==='in')appear(c,x,y,e.sc,1-e.t/.2,tick,(e.seed*3)|0);else if(e.form<1&&!e.dead)appear(c,x,y,e.sc,e.form,tick,e.seed|0);
  if(!e.dead&&e.st==='idle')charge(c,e,e.sc,nl,b.phase||1,tick);
  if(e.bar&&!e.dead)bar(c,x,y-121*e.sc-24,86*e.sc+20,e.hp/e.max,e.flash)}}

function appear(c,x,y,sc,k,tick,seed){const f=1-k,gy=y+130*sc;c.save();c.globalCompositeOperation='lighter';
 const w=(60+40*f)*sc*(k<.15?k/.15:1),pg=c.createLinearGradient(x-w,0,x+w,0);pg.addColorStop(0,'rgba(190,120,255,0)');pg.addColorStop(.5,`rgba(235,200,255,${.55*Math.min(1,f*2.2)})`);pg.addColorStop(1,'rgba(190,120,255,0)');c.fillStyle=pg;c.fillRect(x-w,0,w*2,gy);
 c.font='bold 14px monospace';for(let i=0;i<14;i++){const yy=(tick*500+i*83+seed*40)%(gy+60);c.fillStyle=`rgba(240,220,255,${.8*f})`;c.fillText((i+seed)%2?'1':'0',x+R(-w*.8,w*.8),yy)}
 for(let i=0;i<2;i++){const u=Math.max(0,k*1.3-i*.25);if(u>1)continue;c.strokeStyle=`rgba(225,170,255,${1-u})`;c.lineWidth=6*(1-u)+1;c.beginPath();c.ellipse(x,gy,u*260*sc+10,u*60*sc+4,0,0,TAU);c.stroke()}
 for(let i=0;i<26;i++){const a=i*2.4+seed,d=f*f*(180+i%5*40)*sc,z=4+i%3*2;c.fillStyle=i%3?`rgba(190,130,255,${f+.2})`:`rgba(127,255,240,${f+.2})`;c.fillRect(Math.round((x+Math.cos(a)*d)/2)*2,Math.round((y+Math.sin(a)*d*.8)/2)*2,z,z)}
 if(k<.35)glowDot(c,x,y,(140-k*150)*sc+40,`rgba(255,255,255,${.7*(1-k/.35)})`,'rgba(200,120,255,0)');
 c.fillStyle=`rgba(255,255,255,${.6*f})`;c.fillRect(x-170*sc,y-120*sc+k*250*sc,340*sc,3);c.restore()}
function hint(c,b,tick){if(b.dead!==0&&!(b.dead>0))return;const x=b.x,y=b.y-10,w=125,h=150,l=22;c.save();c.strokeStyle='#7ffff0';c.globalAlpha=.6+.4*Math.sin(tick*8);c.lineWidth=3;
 for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){c.beginPath();c.moveTo(x+sx*w,y+sy*(h-l));c.lineTo(x+sx*w,y+sy*h);c.lineTo(x+sx*(w-l),y+sy*h);c.stroke()}
 c.font='bold 13px monospace';c.fillStyle='#7ffff0';c.textAlign='center';c.fillText('REAL',x,y-h-8);c.restore()}

/* ---------- SKILL 1: DATA CORRUPTION ---------- */
function corrupt(c,b,tick,W,H,keep){const e=env(b.nl&&b.nl.co);if(!(e>0))return;
 const cv=c.canvas,w=cv.width,h=cv.height,DS=w/W,[T,tg]=full(0,w,h),[M,mg]=full(1,w,h);
 tg.globalCompositeOperation='copy';tg.drawImage(cv,0,0);tg.globalCompositeOperation='source-over';
 const r=rng(Math.floor(tick*14)*7919+13);
 c.save();c.imageSmoothingEnabled=false;
 let y=0;while(y<H){const hh=6+r()*34;if(r()<.4*e){const sx=(r()-.5)*120*e;c.drawImage(T,0,y*DS,w,hh*DS,sx,y,W,hh)}y+=hh}
 const dx=(4+10*e)*(.5+r());
 for(const[col,s]of[['#ff00e0',-1],['#00f0ff',1]]){mg.globalCompositeOperation='copy';mg.drawImage(T,0,0);mg.globalCompositeOperation='multiply';mg.fillStyle=col;mg.fillRect(0,0,w,h);mg.globalCompositeOperation='source-over';
  c.globalCompositeOperation='lighter';c.globalAlpha=.5*e;c.drawImage(M,0,0,w,h,s*dx,0,W,H)}
 c.globalCompositeOperation='source-over';
 const pal=['#b07cff','#ffffff','#05020c','#7b3fe4','#e040fb'];
 for(let i=0;i<(16*e)|0;i++){c.globalAlpha=.3+r()*.5;c.fillStyle=pal[(r()*5)|0];c.fillRect(r()*W,r()*H,20+r()*160,4+r()*26)}
 c.globalAlpha=.7*e;c.fillStyle='#d9b8ff';c.font='bold 14px monospace';const GL='01#@%$?!<>/\\{}';
 for(let i=0;i<(46*e)|0;i++)c.fillText(GL[(r()*GL.length)|0],r()*W,r()*H);
 c.globalAlpha=.16*e;c.fillStyle='#000';for(let yy=0;yy<H;yy+=4)c.fillRect(0,yy,W,1);
 c.globalAlpha=Math.min(1,e*1.6);c.fillStyle='#ff5ad8';c.font='bold 13px monospace';c.fillText('ERR::0x'+((r()*65535)|0).toString(16).toUpperCase()+'  DATA_CORRUPTED',14,H-8-(keep?0:0));
 c.globalAlpha=1;c.globalCompositeOperation='source-over';
 if(keep){c.drawImage(T,keep[0],keep[1],keep[2],keep[3],keep[0],keep[1],keep[2],keep[3]);
  c.strokeStyle=`rgba(190,140,255,${.5+.3*Math.sin(tick*10)})`;c.lineWidth=2;c.setLineDash([6,4]);c.strokeRect(keep[0]+1,keep[1]+1,keep[2]-2,keep[3]-2)}
 c.restore()}

/* ---------- SKILL 3: SYSTEM OVERLOAD (hiệu ứng toàn màn hình) ---------- */
function overload(c,b,tick,W,H,layer,WALL){const ov=b.nl&&b.nl.ov;if(!ov)return;const a=Math.min(1,ov.age/.6);c.save();
 if(layer==='back'){
  c.fillStyle=`rgba(40,0,70,${.38*a})`;c.fillRect(0,0,W,H);
  c.globalCompositeOperation='lighter';const cx=b.x,cy=b.y+30;c.lineCap='round';
  for(let arm=0;arm<5;arm++){for(const[lw,al]of[[10,.12],[3,.4]]){c.strokeStyle=`rgba(175,95,255,${al*a})`;c.lineWidth=lw;c.beginPath();
    for(let i=0;i<60;i++){const u=i/59,ang=arm*TAU/5+u*5-tick*1.6,rr=u*400;const x=cx+Math.cos(ang)*rr,y=cy+Math.sin(ang)*rr*.55;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}}
  c.globalCompositeOperation='source-over';c.font='bold 14px monospace';
  for(let i=0;i<28;i++){const x=i*W/28+7,y0=(tick*(200+(i%5)*70)+i*97)%(H+200);
   for(let k=0;k<6;k++){c.fillStyle=`rgba(200,150,255,${(1-k/6)*.5*a})`;c.fillText(((i*7+k*3+Math.floor(tick*6))%2)+'',x,y0-100-k*16)}}}
 else{
  const g=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.85);g.addColorStop(0,'rgba(255,40,140,0)');g.addColorStop(1,`rgba(255,40,140,${(.16+.14*Math.sin(tick*8))*a})`);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='rgba(224,64,251,.6)';for(let x=-48+(tick*40)%48;x<W;x+=48){c.beginPath();c.moveTo(x,0);c.lineTo(x+24,0);c.lineTo(x+12,8);c.lineTo(x-12,8);c.fill()}
  {const bw=360,bx=W/2-bw/2,by=(WALL||538)+30,u=Math.max(0,ov.left/ov.dur),urg=ov.left<5;c.globalAlpha=1;c.fillStyle='rgba(8,2,20,.85)';c.fillRect(bx-3,by-3,bw+6,16);
   c.fillStyle=urg?(Math.floor(tick*8)%2?'#ff3b6b':'#ffd0dc'):'#e040fb';c.fillRect(bx,by,bw*u,10);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;c.strokeRect(bx-3,by-3,bw+6,16);
   c.font='bold 13px "Courier New",monospace';c.textAlign='center';c.textBaseline='bottom';c.fillStyle='#ffd0f4';c.fillText('BOSS NẠP ĐẠN · '+Math.max(0,ov.left).toFixed(1)+'s · hết giờ sẽ bắn 1 phát',W/2,by-6)}
} c.restore()}

/* ---------- từ vựng + logic trợ giúp (tuỳ chọn – game có thể tự viết) ---------- */
cfg.pool=`dragon|con rồng
apple|quả táo
bridge|cây cầu
castle|lâu đài
doctor|bác sĩ
engine|động cơ
forest|khu rừng
garden|khu vườn
hammer|cái búa
island|hòn đảo
jungle|rừng rậm
kitchen|nhà bếp
lantern|đèn lồng
mirror|cái gương
night|đêm tối
ocean|đại dương
pencil|bút chì
queen|nữ hoàng
river|dòng sông
shadow|bóng tối
thunder|sấm sét
umbrella|cái ô
village|ngôi làng
window|cửa sổ
yellow|màu vàng
zebra|ngựa vằn
banana|quả chuối
candle|ngọn nến
dream|giấc mơ
eagle|đại bàng
flower|bông hoa
harbor|bến cảng
knight|hiệp sĩ
ladder|cái thang
market|khu chợ
number|con số
orange|quả cam
planet|hành tinh
rocket|tên lửa
silver|màu bạc
tunnel|đường hầm
valley|thung lũng
winter|mùa đông
young|trẻ tuổi`.split('\n').map(s=>s.split('|'));
function targets(b){const nl=b.nl||{},L=[];if(!b.dead)L.push(b);
 if(nl.vir)L.push(...nl.vir.filter(e=>!e.dead));if(nl.ph)L.push(...nl.ph.list.filter(e=>!e.dead&&e.form>=.5));if(nl.ov)L.push(...nl.ov.list.filter(e=>!e.dead&&e.form>=.5));return L}
function roll(b,e){const used=new Set(targets(b).filter(o=>o!==e&&o.word).map(o=>o.word[0]));
 let p=cfg.pool.filter(([en])=>!used.has(en[0])&&en!==e.word);if(!p.length)p=cfg.pool;
 const[en,vi]=p[(Math.random()*p.length)|0];e.word=en;e.vi=vi;e.lf=.4;{const n=en.length,k=new Set([0]);const need=Math.max(1,Math.ceil(n*.4));let g=0;while(k.size<need&&g++<99)k.add(1+Math.floor(Math.random()*(n-1)));e.hint=k}}
function match(b,buf){buf=(buf||'').toLowerCase();const L=targets(b).filter(e=>e.word);
 return{full:buf?L.find(e=>e.word===buf)||null:null,part:buf?L.filter(e=>e.word.startsWith(buf)):L}}
function consume(b,e,dmg){const real=e===b;e.flash=1;
 if(!real){if(e.bar){e.hp=Math.max(0,e.hp-(dmg||1));if(e.hp<=0)e.dead=1}else e.dead=1}
 if(real||!e.dead)roll(b,e);
 if(b.nl&&b.nl.ph&&!e.dead&&e.cdMax){e.cd=e.cdMax}   // Phantom Copy: gõ đúng con nào thì đếm ngược con đó tính lại từ đầu
 return real}
function pop(b){const n=b.nl;if(!n||!n.events)return[];const r=n.events;n.events=[];return r}
const newCl=(x,y,sc,seed,bar,tint)=>({x,y,sc,seed,age:R(0,5),form:0,melt:0,a:1,gl:.1,flash:0,hp:60,max:60,bar,dead:0,st:'idle',t:R(.3,1.2),tint,word:null,vi:'',cd:null});
function pickPos(W,avoid,y0,y1){let x,y,n=0;do{x=R(120,W-120);y=R(y0,y1)}while(avoid&&Math.hypot(x-avoid.x,y-avoid.y)<130&&++n<8);return[x,y]}
function start(b,k,W,dur){const nl=b.nl||(b.nl={});nl.cast=.6;
 if(k==='co')nl.co={t:3,limit:3};
 if(k==='ph'||k==='ov'){b.cd=null}
 if(k==='ph'){nl.ov=null;nl.ph={age:0,list:[0,1].map(i=>newCl(b.x+(i?1:-1)*235,b.y+36,.74,i+1,true,i?'rgba(60,220,255,.18)':'rgba(255,60,220,.2)'))}}
 if(k==='ov'){nl.ph=null;const list=[];for(let i=0;i<8;i++){const[x,y]=pickPos(W,b,115,340);const e=newCl(x,y,R(cfg.cloneScale[0],cfg.cloneScale[1]),i+1,false,i%2?'rgba(60,220,255,.18)':'rgba(255,60,220,.2)');e.t=R(0,1);list.push(e)}
  nl.ov={age:0,period:1,dur:dur||cfg.ovDur,left:dur||cfg.ovDur,list,rs:{x:b.x,y:b.y,a:1,st:'idle',t:.9,age:0,n:0}}}}
function enter(b){(b.nl||(b.nl={})).ent=1.3}
function stop(b,k){if(b.nl)b.nl[k]=null}
function fire(b,e,SH){const nl=b.nl,sc=e===b?1:e.sc,q=b.phase||1;nl.shots.push({x:e.x,y:e.y+40*sc,tx:SH.x,ty:SH.y-12,t:0,dur:[.6,.45,.8][q-1],q});roll(b,e);if(e.cdMax)e.cd=e.cdMax}   // bắn xong thì đổi từ, tính lại giờ
function update(b,dt,W,H,SH){const nl=b.nl;if(!nl)return;b.ga=1;SH=SH||{x:W/2,y:H-100};nl.shots=nl.shots||[];nl.events=nl.events||[];nl.imp=nl.imp||[];nl.sh=SH;if(nl.ent>0)nl.ent-=dt;
 if(nl.cast>0)nl.cast-=dt;
 if(nl.co){nl.co.t-=dt;if(nl.co.t<=0){nl.co=null;if(!(nl.ph||nl.ov)&&!(b.dead>0))fire(b,b,SH)}}
 const ph=nl.ph;
 if(ph){ph.age+=dt;ph.list.forEach((e,i)=>{e.age+=dt;e.form=Math.min(1,e.form+dt*1.4);e.flash=Math.max(0,e.flash-dt*4);if(e.dead)e.melt=Math.min(1,e.melt+dt/.8);
   const side=i%2?1:-1,tx=clamp(b.x+side*(235+(i>>1)*100),110,W-110),ty=b.y+36+Math.sin(ph.age*1.6+i*2)*10;
   e.x=lerp(e.x,tx,Math.min(1,dt*5));e.y=lerp(e.y,ty,Math.min(1,dt*5));
   e.gl=(Math.sin(ph.age*9+i*3)+Math.sin(ph.age*17+i))>1.5?.7:.08});
  if(!ph.healed&&ph.list.length&&ph.list.every(e=>e.dead)){ph.healed=true;nl.events.push({type:'heal'})}
  ph.list=ph.list.filter(e=>e.melt<1);if(!ph.list.length)nl.ph=null}
 const ov=nl.ov;
 if(ov){ov.age+=dt;ov.period=Math.max(.4,1-ov.age*.04);const per=ov.period;      // càng lâu càng teleport nhanh
  for(const e of ov.list){e.age+=dt;e.t-=dt;e.form=Math.min(1,e.form+dt*2);e.flash=Math.max(0,e.flash-dt*4);
   if(e.dead){e.melt=Math.min(1,e.melt+dt/.8);e.rt=(e.rt||0)+dt;
    if(e.rt>2.5){e.dead=0;e.melt=0;e.rt=0;e.hp=e.max;e.st='out';e.t=.01;e.a=0;e.form=0;e.word=null;e.cd=null}continue}
   if(e.st==='idle'){if(e.t<=0){e.st='out';e.t=.2}}
   else if(e.st==='out'){e.a=Math.max(0,e.t/.2);e.gl=1;if(e.t<=0){const[x,y]=pickPos(W,ov.rs,115,340);e.x=x;e.y=y;e.sc=R(cfg.cloneScale[0],cfg.cloneScale[1]);e.st='in';e.t=.2}}
   else{e.a=Math.min(1,1-e.t/.2);e.gl=.9*e.t/.2+.1;if(e.t<=0){e.st='idle';e.t=R(.45,1)*per;e.gl=.1;e.a=1}}}
  ov.left-=dt;b.cdMax=ov.dur;b.cd=Math.max(0,ov.left);
  if(ov.left<=0&&!(b.dead>0)){fire(b,b,SH);b.cd=null;b.cdMax=null;nl.ov=null;nl.events.push({type:'ovend'})}
  const r=ov&&ov.rs;if(r){r.age+=dt;r.t-=dt;
  if(r.st==='idle'){if(r.t<=0){r.st='out';r.t=.2}}
  else if(r.st==='out'){r.a=Math.max(0,r.t/.2);if(r.t<=0){const[x,y]=pickPos(W,null,175,265);r.x=x;r.y=y;r.st='in';r.t=.2}}
  else{r.a=Math.min(1,1-r.t/.2);if(r.t<=0){r.st='idle';r.t=R(.8,1.4)*per;r.a=1;r.n++;
    if(r.n%2===0&&!nl.busy&&b.word){const L=ov.list.filter(e=>!e.dead&&e.word&&e.form>=.5);   // hoán đổi từ: boss thật <-> 1 bản sao
     if(L.length){const e=L[(Math.random()*L.length)|0];[b.word,e.word]=[e.word,b.word];[b.vi,e.vi]=[e.vi,b.vi];[b.hint,e.hint]=[e.hint,b.hint];b.lf=e.lf=.5}}}}
  b.x=r.x+Math.sin(ov.age*1.4)*12;b.y=r.y+Math.sin(ov.age*2)*6;b.ga=r.a}}
 const T0=targets(b);
 T0.forEach(e=>{e.lf=Math.max(0,(e.lf||0)-dt);if(!e.word)roll(b,e)});const T=T0.filter(e=>!e.vir);
 // đếm ngược & bắn trả
 if(!(nl.ph||nl.ov)){T.forEach(e=>e.cd=null);if(nl.co&&nl.co.t<.8)b.cd=nl.co.t}
 else if(nl.ov){T.forEach(e=>{if(e!==b)e.cd=null})}
 else{const cdm=cfg.cd.ph;
  T.forEach(e=>{if(e.cd==null){e.cdMax=cdm;e.cd=R(.7,1)*cdm}e.cd-=dt;if(e.cd<=0){fire(b,e,SH);e.cdMax=cdm;e.cd=cdm}})}
 for(let i=nl.shots.length-1;i>=0;i--){const s=nl.shots[i];s.t+=dt;if(s.t>=s.dur){nl.events.push({type:'hit',q:s.q});nl.imp.push({x:s.tx,y:s.ty,t:0,q:s.q});nl.shots.splice(i,1)}}
 for(let i=nl.imp.length-1;i>=0;i--){nl.imp[i].t+=dt;if(nl.imp[i].t>.7)nl.imp.splice(i,1)}}

/* ---------- NHÃN TỪ (nghĩa tiếng Việt dưới chân) ---------- */
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
function labels(c,b,tick,W,H,buf,GROUND){buf=(buf||'').toLowerCase();const nl=b.nl||{},co=env(nl.co),L=[],lim=GROUND||538;
 c.save();c.textBaseline='middle';c.textAlign='center';c.font='bold 17px system-ui,sans-serif';
 for(const e of targets(b)){if(!e.word)continue;const real=e===b,sc=real?1:e.sc,a=real?(b.ga==null?1:b.ga):e.a*Math.min(1,e.form*1.5);
  L.push({e,w:Math.max(c.measureText(e.vi).width+24,e.word.length*12+28,76),h:46,x:e.x,bx:e.x,by:e.y+132*sc,y:e.y+132*sc+10,a})}
 L.sort((p,q)=>p.x-q.x);
 for(let i=0;i<L.length;i++){const p=L[i];p.x=clamp(p.x,p.w/2+4,W-p.w/2-4);
  for(let pass=0;pass<4;pass++)for(let j=0;j<i;j++){const o=L[j];if(Math.abs(p.x-o.x)<(p.w+o.w)/2+4&&Math.abs(p.y-o.y)<p.h+4)p.y=o.y+o.h+4}
  p.y=Math.min(p.y,lim-p.h-4)}
 for(const p of L){const e=p.e,w=p.w,h=p.h,x=p.x-w/2,y=p.y,mt=buf&&e.word.startsWith(buf),fl=(e.lf||0)>0,jx=fl?R(-2,2):0;
  c.globalAlpha=p.a*(buf&&!mt?.4:1);
  if(Math.abs(y-(p.by+10))>10||Math.abs(p.x-p.bx)>10){c.strokeStyle='rgba(190,140,255,.45)';c.lineWidth=1;c.beginPath();c.moveTo(p.bx,p.by);c.lineTo(p.x,y);c.stroke()}
  // cửa sổ lệnh thu nhỏ: viền lệch màu, thanh tiêu đề, vạch quét
  c.lineWidth=2;c.strokeStyle='rgba(255,43,214,.75)';c.strokeRect(x-3+jx,y-7,w,h+6);c.strokeStyle='rgba(43,240,255,.75)';c.strokeRect(x+3+jx,y-4,w,h+6);
  c.fillStyle='rgba(9,3,24,.97)';c.fillRect(x+jx,y-6,w,h+7);c.fillStyle=mt?'#ffd23f':fl?'#fff':'#7d2ae8';c.fillRect(x+jx,y-6,w,7);
  c.fillStyle='#f0dcff';for(let k=0;k<3;k++)c.fillRect(x+jx+w-7-k*7,y-4,4,3);c.fillStyle='rgba(160,110,255,.12)';for(let k=y+4;k<y+h;k+=4)c.fillRect(x+jx,k,w,1.5);
  c.font='bold 17px system-ui,sans-serif';
  if(co>.2){c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,40,220,.7)';c.fillText(e.vi,p.x-2+jx,y+15);c.fillStyle='rgba(40,240,255,.7)';c.fillText(e.vi,p.x+2+jx,y+15);c.globalCompositeOperation='source-over'}
  c.fillStyle='#fff';c.fillText(e.vi,p.x+jx,y+15);
  c.font='bold 15px "Courier New",monospace';const n=e.word.length,x0=p.x-(n-1)*6+jx;
  for(let i=0;i<n;i++){const ty=mt&&i<buf.length;const hv=!ty&&e.hint&&e.hint.has(i);c.fillStyle=ty?'#7ffff0':hv?'#ffe9a8':'#a99bd6';c.fillText(ty||hv?e.word[i].toUpperCase():'_',x0+i*12,y+32)}
  if(e.cd!=null&&e.cdMax){const r=Math.max(0,e.cd/e.cdMax),urg=e.cd<1.6;c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x+8,y+h-7,w-16,3);
   c.fillStyle=urg?(Math.floor(tick*10)%2?'#ff3b6b':'#ffd0dc'):r<.35?'#ff7a5a':'#b57cff';c.fillRect(x+8,y+h-7,(w-16)*r,3)}}
 c.restore()}

return{shoot:(b,SH)=>fire(b,b,SH),sprite:()=>{const[c,g]=mk(200,220);g.drawImage(NSK.face(),0,0);g.fillStyle='#ff46dc';g.fillRect(79,75,26,26);g.fillStyle='#fff';g.fillRect(84,80,16,16);g.fillStyle='#12001e';g.fillRect(89,80,6,16);return c},enter,draw,clones,overload,corrupt,labels,hint,update,start,stop,match,consume,pop,targets,cfg}})();
SPRD.b7=NO.sprite().toDataURL();SPRI.b7=new Image();SPRI.b7.src=SPRD.b7;

(function(){const W0=72,H0=52,c=document.createElement('canvas');c.width=W0;c.height=H0;const g=c.getContext('2d');
const poly=(p,col)=>{g.fillStyle=col;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const ell=(x,y,rx,ry,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.283);g.fill()};
const ln=(a,b,col)=>{g.strokeStyle=col;g.lineWidth=1.2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
const side=()=>{
 poly([[29,21],[20,10],[9,4],[3,7],[6,15],[3,23],[9,27],[8,34],[16,31],[22,34],[27,29]],'#2f6fe0');
 poly([[29,21],[20,12],[10,7],[8,15],[11,22],[10,29],[17,28],[24,28]],'#4b93f5');
 ln([29,21],[5,6],'#d8f4ff');ln([29,21],[4,22],'#d8f4ff');ln([29,21],[9,33],'#d8f4ff');
 poly([[28,12],[23,3],[24,2],[31,9]],'#e8f8ff');
 poly([[26,22],[21,13],[19,12],[24,24]],'#bfe9ff');
 ell(25,36,5,4,'#3b7be0');poly([[21,38],[20,42],[23,39]],'#fff');poly([[24,39],[24,43],[27,40]],'#fff');
 ell(29,45,5,4,'#2f63c9');poly([[25,47],[24,50],[27,48]],'#fff');poly([[29,48],[29,51],[32,49]],'#fff')};
side();g.save();g.translate(W0,0);g.scale(-1,1);side();g.restore();
ell(36,31,11,12,'#2a5cc4');ell(36,35,6,8,'#9fe0ff');[31,34,37].forEach(y=>ln([31,y],[41,y],'#6cc0f0'));
ell(36,16,10,8,'#4b93f5');poly([[32,9],[34,1],[36,7],[38,1],[40,9]],'#d8f4ff');
ell(36,20,6,4,'#3b7be0');poly([[31,20],[41,20],[39,23],[33,23]],'#241048');
g.fillStyle='#fff';[32,35,37,40].forEach(x=>g.fillRect(x,20,1,2));
g.fillRect(29,13,4,3);g.fillRect(39,13,4,3);g.fillStyle='#00e5ff';g.fillRect(31,13,2,3);g.fillRect(39,13,2,3);
ln([28,11],[33,13],'#0a1030');ln([44,11],[39,13],'#0a1030');
const im=g.getImageData(0,0,W0,H0),d=im.data;
for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
const A=(x,y)=>x>=0&&y>=0&&x<W0&&y<H0&&d[(y*W0+x)*4+3]===255,out=[];
for(let y=0;y<H0;y++)for(let x=0;x<W0;x++)if(!A(x,y)&&(A(x+1,y)||A(x-1,y)||A(x,y+1)||A(x,y-1)))out.push((y*W0+x)*4);
out.forEach(i=>{d[i]=10;d[i+1]=16;d[i+2]=48;d[i+3]=255});
g.putImageData(im,0,0);SPRI.b6=c;SPRD.b6=c.toDataURL()})();

// ===== NULL OVERLORD =====
const NLREST=[7,5.5,4.5],NLCO=[6,7],NLPH=9;   // NLCO: nghỉ giữa 2 lần Data Corruption (Phase 1,2) · NLPH: nghỉ sau Phantom Copy
function nlStopAll(b){['co','ph','ov','fw','rs'].forEach(k=>NO.stop(b,k));b.sk.run=null}
const nlCast=(b,k)=>k==='fw'||k==='rs'?NSK.start(b,k):NO.start(b,k,W);
function nlTick(b,dt){
  const nl=b.nl,sk=b.sk,D=dif(),p=b.phase;
  if(!sk.in){sk.in=1;sk.coCd=11;sk.phCd=6;sk.p3=0}
  if(NSK.tick(b,dt))return;
  nl.busy=nz(inp.value).length>0;
  // chiêu kéo dài đang chạy (Phantom Copy / System Overload): hết giờ hoặc đã bị phá thì kết thúc
  if(sk.run){sk.t-=dt;if(sk.t<=0)NO.stop(b,sk.run);
    if(sk.t<=0||!nl[sk.run]){sk.phCd=NLPH*D.bossA+2;sk.coCd=Math.max(sk.coCd,6);sk.run=null}}
  if(p<3){
    // Phase 1-2: mỗi chiêu có đồng hồ hồi riêng (giống Frost Tyrant), Data Corruption có thể chạy chồng với Phantom Copy
    if(!nl.co&&!nl.fw){sk.coCd-=dt;if(sk.coCd<=0){NO.start(b,'co',W);sk.coCd=NLCO[p-1]*D.bossA}}
    if(!sk.run&&!nl.co){sk.phCd-=dt;if(sk.phCd<=0){const L=(p===1?['fw']:['ph','fw','rs']).filter(k=>p===1||k!==sk.last),k=L[Math.floor(Math.random()*L.length)];sk.last=k;nlCast(b,k);sk.run=k;sk.t=k==='ph'?18:99}}
  }else if(!sk.run&&!nl.co){
    // Phase 3: lần đầu luôn là System Overload; các lần sau chia đều cho 5 kỹ năng, không lặp chiêu vừa dùng
    sk.cd-=dt;if(sk.cd<=0){
    const L=['co','ph','ov','fw','rs'].filter(k=>k!==sk.last),k=sk.p3?L[Math.floor(Math.random()*L.length)]:'ov';sk.p3=1;sk.last=k;
    const od=26*(1+D.bossT)/2;k==='fw'||k==='rs'?NSK.start(b,k):NO.start(b,k,W,od);sk.cd=NLREST[2]*D.bossA+(k==='co'?3:0);if(k!=='co'){sk.run=k;sk.t=(k==='ph'?18:k==='ov'?od+.5:99)}}}
  NO.update(b,dt,W,H,SH);
  for(const ev of NO.pop(b)){if(ev.type==='heal'){if(G.hearts<5)G.hearts++;float('+1 máu',SH.x,SH.y-50,'#4cd197');hud();continue}
   if(ev.type==='ovend'){sk.run=null;continue}
   if(ev.type!=='hit'||ABL.guard())continue;G.hearts--;G.combo=0;G.flash=1;boom(SH.x,SH.y,true);float('-1 máu',SH.x,SH.y-50,'#ff6b6b');hud();
    if(G.hearts<=0&&!ABL.revive()){draw();finish(false);return}}}
function nlSubmit(v){const b=G.boss;if(b.intro>0||b.hp<=0||b.dead>0)return;
  const e=NO.match(b,v).full;
  if(!e){G.combo=0;b.wrong++;NSK.onWrong(b);hud();bad();inp.select();return}
  inp.value='';G.rec=1;G.mz=.12;
  const real=NO.consume(b,e,20);G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);
  if(!real){const p=5*mult();G.score+=p;gainXP(p);hud();if(e.vir){e.dead=.001;SFX.play('nl_clone')}else boom(e.x,e.y+40*(e.sc||1),false);return}
  NO.stop(b,'co');const dm=NSK.onReal(b);
  B.push({x:SH.x,y:SH.y-26,t:b,tr:[]});
  if(!dm){const p=8*mult();G.score+=p;gainXP(p);hud();return}
  b.hp-=100/b.Q*dm*ABL.bossMul();b.qi++;const p=15*mult();G.score+=p;G.kills++;gainXP(p);hud();
  if(b.hp<=0){nlStopAll(b);return}
  const np=ph(b.hp);
  if(np>b.phase){b.phase=np;nlStopAll(b);b.sk.cd=2.5;b.sk.p3=0;b.sk.coCd=9*dif().bossA;b.sk.phCd=3.5;shake=14;G.white=.7;
    b.banner={t:'PHASE '+np,s:np==2?'Bản sao xuất hiện!':'SYSTEM OVERLOAD!',l:2.4};
    for(let i=0;i<3;i++)RG.push({x:b.x,y:b.y,l:.5+i*.15,t:.5+i*.15,c:'200,120,255'})}}
