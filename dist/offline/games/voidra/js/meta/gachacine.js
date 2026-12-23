// ===== Hoạt cảnh mở Gacha: Rare/Epic · Legendary · Mythic · Celestial =====
// GCINE.play(kếtQuả, khiXong) — luôn gọi khiXong đúng một lần (kể cả khi bỏ qua).
const GCINE=(()=>{
const TAU=6.283185307;let cur=null;
const hash=(a,b=0)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
const clamp=v=>v<0?0:v>1?1:v,ease=v=>1-Math.pow(1-clamp(v),3),back=v=>{v=clamp(v)-1;return 1+v*v*(2.7*v+1.7)};
const glow=(g,x,y,r,col,a=1)=>{if(r<=0||a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const line=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const ring=(g,x,y,r,c,w)=>{if(r<=0)return;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()};
const rgbOf=h=>{const n=parseInt(h.slice(1),16);return(n>>16)+','+(n>>8&255)+','+(n&255)};
const ICONS={};
function skillImg(id){if(!ICONS[id]){const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ICON(id).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" style="color:'+SKCOL[id]+'" ').replace(/currentColor/g,SKCOL[id]));ICONS[id]=i}return ICONS[id]}
const DUR={rare:[1.35,0],epic:[1.5,0],legendary:[1.9,0],mythic:[1.55,2.1],celestial:[3.05,4.2]};
function stars(g,w,h,t,speed,a){for(let i=0;i<110;i++){const x=hash(i)*w,y=(hash(i,2)*h+t*speed*(.3+hash(i,3)))%h;g.fillStyle=`rgba(215,225,255,${a*(.25+hash(i,4)*.7)})`;g.fillRect(x,y,1.5,1.5+speed*.03*hash(i,3))}}
// khoang chứa bay vào, tích năng lượng rồi nứt
function capsule(g,cx,cy,u,t,col,k){const enter=back(k/.45),sh=k>.55?(k-.55)*18:0,x=cx+Math.sin(t*60)*sh,y=cy+(1-enter)*u*7;
  g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const p=(t*(.6+hash(i))+hash(i,3))%1,an=hash(i,7)*TAU,r=u*(4.6*(1-p)+1);line(g,[[x+Math.cos(an)*r,y+Math.sin(an)*r],[x+Math.cos(an)*(r+u*.5*p),y+Math.sin(an)*(r+u*.5*p)]],`rgba(${col},${p*clamp(k*2)})`,2)}
  glow(g,x,y,u*(2.2+k*2.4),col,.35+.45*k);for(let i=0;i<3;i++){g.save();g.translate(x,y);g.rotate(t*(i%2?-2:1.6)+i);g.strokeStyle=`rgba(${col},.8)`;g.lineWidth=2;g.beginPath();g.ellipse(0,0,u*(1.9+i*.35),u*(.55+i*.12),0,0,TAU);g.stroke();g.restore()}
  g.globalCompositeOperation='source-over';g.save();g.translate(x,y);g.scale(u/60,u/60);const q=g.createLinearGradient(-60,-90,60,90);q.addColorStop(0,'#dfe6ff');q.addColorStop(.35,'#4a5290');q.addColorStop(1,'#0d1030');g.fillStyle=q;g.strokeStyle=`rgb(${col})`;g.lineWidth=4;
  g.beginPath();g.moveTo(0,-92);g.bezierCurveTo(62,-60,62,60,0,92);g.bezierCurveTo(-62,60,-62,-60,0,-92);g.fill();g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(-44,-12);g.lineTo(44,-12);g.moveTo(-44,16);g.lineTo(44,16);g.stroke();g.globalCompositeOperation='lighter';glow(g,0,2,26+k*18,col,1);
  if(k>.6){const c=(k-.6)/.4;for(let i=0;i<7;i++){const an=i*.9+.3;line(g,[[0,0],[Math.cos(an)*30*c+(hash(i)-.5)*26,Math.sin(an)*42*c],[Math.cos(an)*70*c,Math.sin(an)*105*c]],`rgba(255,255,255,${c})`,3)}}g.restore()}
// Mythic: không gian bị xé toạc
function rift(g,w,h,cx,cy,u,t,k){const col='255,45,100';g.globalCompositeOperation='lighter';
  glow(g,cx,cy,u*9*ease(k),col,.35);const L=h*.46*ease(k/.5),gap=u*1.7*ease((k-.35)/.6);
  const side=s=>{const p=[];for(let i=0;i<=16;i++){const y=cy-L+L*2*i/16,q=Math.sin(Math.PI*i/16);p.push([cx+s*gap*q+(hash(i,s+3)-.5)*u*.8*q,y])}return p};
  const A=side(-1),B=side(1);g.fillStyle=`rgba(90,0,45,${.85*k})`;g.beginPath();A.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));B.reverse().forEach(([x,y])=>g.lineTo(x,y));g.fill();
  for(const p of[A,B]){line(g,p,`rgba(${col},.65)`,u*.35);line(g,p,'rgba(255,230,240,.95)',3)}
  const s=Math.floor(t*18);for(let i=0;i<7;i++){const an=hash(s,i)*TAU,r=u*(2+hash(s,i+9)*4)*k;line(g,[[cx,cy],[cx+Math.cos(an)*r*.5+(hash(s,i+2)-.5)*u,cy+Math.sin(an)*r*.5],[cx+Math.cos(an)*r,cy+Math.sin(an)*r]],`rgba(255,110,150,${k})`,2.5)}
  for(let i=0;i<30;i++){const p=(t*.8+hash(i))%1;g.save();g.translate(cx+(hash(i,4)-.5)*u*14*p,cy+(hash(i,5)-.5)*u*10*p);g.rotate(t*3+i);g.fillStyle=`rgba(255,${80+i*4},130,${(1-p)*k})`;g.beginPath();g.moveTo(0,-u*.35*p-3);g.lineTo(u*.14,0);g.lineTo(0,u*.35*p+3);g.lineTo(-u*.14,0);g.fill();g.restore()}}
// Celestial: tối lặng → hội tụ tinh tú → khoá năm vòng ấn → cột sáng
function sigil(g,w,h,cx,cy,u,t,k){g.globalCompositeOperation='lighter';
  for(let i=0;i<170;i++){const p=clamp(k*1.7-hash(i)*.7),an=hash(i,2)*TAU+p*p*5,r=(1-ease(p))*Math.max(w,h)*.62+u*(.4+hash(i,3)*.5),x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r*.82,hu=['127,249,255','255,226,150','220,170,255','255,255,255'][i%4];
    line(g,[[x,y],[cx+Math.cos(an-.09)*(r+10+p*22),cy+Math.sin(an-.09)*(r+10+p*22)*.82]],`rgba(${hu},${clamp(p*3)*.85})`,1.6);}
  const pal=['127,249,255','220,170,255','255,226,150','255,160,230','255,255,255'];
  for(let i=0;i<5;i++){const s=.18+i*.13,v=clamp((k-s)/.1);if(!v)continue;const R=u*(1.3+i*.72)*(1.6-.6*back(v)),n=3+i,rot=t*(i%2?-.7:.55)+i;g.save();g.translate(cx,cy);g.rotate(rot);ring(g,0,0,R,`rgba(${pal[i]},${v*.9})`,1.5+(i===4?1.5:0));g.setLineDash([3,9]);ring(g,0,0,R+u*.16,`rgba(${pal[i]},${v*.6})`,3);g.setLineDash([]);
    g.strokeStyle=`rgba(${pal[i]},${v*.55})`;g.lineWidth=1.2;g.beginPath();for(let j=0;j<=n;j++){const an=j*TAU*(n>4?2:1)/n;g.lineTo(Math.cos(an)*R,Math.sin(an)*R)}g.stroke();
    for(let j=0;j<n;j++){const an=j*TAU/n,x=Math.cos(an)*R,y=Math.sin(an)*R;glow(g,x,y,u*.32,pal[i],v);g.fillStyle='#fff';g.beginPath();g.arc(x,y,3,0,TAU);g.fill()}g.restore();
    if(v<1)ring(g,cx,cy,R+v*u*1.5,`rgba(${pal[i]},${1-v})`,6*(1-v))}
  glow(g,cx,cy,u*(.6+k*k*2.6)*(1+.06*Math.sin(t*16)),'255,252,235',.25+.75*k);
  const p=clamp((k-.8)/.2);if(p){const ww=u*(.15+p*p*2.2);const q=g.createLinearGradient(cx-ww,0,cx+ww,0);q.addColorStop(0,'rgba(127,249,255,0)');q.addColorStop(.5,`rgba(255,255,255,${p})`);q.addColorStop(1,'rgba(255,160,240,0)');g.fillStyle=q;g.fillRect(cx-ww,0,ww*2,h)}}
function tunnel(g,cx,cy,w,h,t,a,cols){const R=Math.hypot(w,h)/2;for(let i=0;i<90;i++){const an=hash(i)*TAU,p=(t*(.5+hash(i,2))+hash(i,3))%1,r=p*p*R;line(g,[[cx+Math.cos(an)*r,cy+Math.sin(an)*r],[cx+Math.cos(an)*(r+R*.14*p),cy+Math.sin(an)*(r+R*.14*p)]],`rgba(${cols[i%cols.length]},${a*p})`,2)}}
// màn ra mắt vật phẩm hiếm
function reveal(g,w,h,cx,cy,u,t,T,item,idx,count){
  const r=item.rar,cel=r==='celestial',col=rgbOf(RAR[r][1]),pal=cel?['127,249,255','255,226,150','220,170,255','255,160,230']:[col,'255,170,190'];
  if(item.b==='ships'&&ENTR.has(item.id)&&T<ENTR.AT+.45){ENTR.draw(g,item.id,T,{w,h,cx,cy,S:Math.min(w,h*1.1)/640,title:false,fade:false});return}
  g.globalCompositeOperation='lighter';tunnel(g,cx,cy,w,h,t,cel?.8:.45,pal);
  g.save();g.translate(cx,cy);for(let i=0;i<(cel?24:14);i++){g.save();g.rotate(i*TAU/(cel?24:14)+t*(cel?.22:-.3));const L=Math.max(w,h)*.6*ease(T/.6);g.fillStyle=`rgba(${pal[i%pal.length]},${cel?.11:.09})`;g.beginPath();g.moveTo(0,0);g.lineTo(-u*.45,-L);g.lineTo(u*.45,-L);g.fill();g.restore()}g.restore();
  glow(g,cx,cy,u*5,pal[0],.45);for(let i=0;i<3;i++){const p=clamp((T-i*.18)/1.1);ring(g,cx,cy,p*Math.max(w,h)*.55,`rgba(${pal[i%pal.length]},${1-p})`,(cel?14:8)*(1-p))}
  if(cel){g.save();g.translate(cx,cy);for(const[R,d,n]of[[3.6,.3,7],[4.3,-.2,11]]){g.save();g.rotate(t*d);ring(g,0,0,u*R,'rgba(255,240,200,.35)',1.2);for(let j=0;j<n;j++){const an=j*TAU/n;glow(g,Math.cos(an)*u*R,Math.sin(an)*u*R,u*.25,pal[j%4],.9)}g.restore()}g.restore()}
  const s=back(T/.55),size=u*5*s,bob=Math.sin(t*2)*u*.12;
  g.globalCompositeOperation='source-over';
  if(item.b==='ships'){SHIPFX.draw(g,item.id,cx,cy+bob,Math.max(1,size),t,{appear:clamp(T/.7)});
    const sh=T-1.1;if(sh>0&&WPN.has(item.id)){for(let n=0;n<3;n++){const p=(sh-n*.28)/.55;if(p<0||p>1)continue;const y=cy-size*.45-p*h*.42,tr=[];for(let i=7;i>0;i--)tr.push([cx,y+i*u*.22]);WPN.bullet(g,item.id,{x:cx,y,tr,a:-Math.PI/2},t)}}}
  else{const im=skillImg(item.id);g.globalCompositeOperation='lighter';glow(g,cx,cy+bob,u*3,rgbOf(SKCOL[item.id]),.6);g.globalCompositeOperation='source-over';
    g.save();g.translate(cx,cy+bob);g.scale(s,s);g.fillStyle='rgba(10,12,36,.9)';g.strokeStyle=SKCOL[item.id];g.lineWidth=4;g.beginPath();for(let i=0;i<6;i++){const an=i*TAU/6-Math.PI/2;g.lineTo(Math.cos(an)*u*2,Math.sin(an)*u*2)}g.closePath();g.fill();g.stroke();if(im.complete&&im.width)g.drawImage(im,-u*1.2,-u*1.2,u*2.4,u*2.4);g.restore()}
  // chữ: độ hiếm + tên
  g.textAlign='center';g.textBaseline='middle';
  const a1=ease((T-.35)/.4),a2=ease((T-.55)/.5),ty=cy+u*3.9;
  g.globalAlpha=a1;g.font=`700 ${u*.5}px "Chakra Petch",sans-serif`;const lab=(cel?'✦✦✦✦✦✦  CELESTIAL  ✦✦✦✦✦✦':'★★★★★  MYTHIC  ★★★★★');g.fillStyle=RAR[r][1];g.shadowColor=RAR[r][1];g.shadowBlur=18;g.fillText(lab,cx,Math.max(u*.8,cy-u*4.2));
  g.globalAlpha=a2;let fs=u*1.05;g.font=`700 ${fs}px "Chakra Petch",sans-serif`;const name=item.n.toUpperCase();while(g.measureText(name).width>w*.92&&fs>12){fs-=2;g.font=`700 ${fs}px "Chakra Petch",sans-serif`}
  if(cel){const q=g.createLinearGradient(cx-u*5,0,cx+u*5,0),o=(t*.5)%1;['#7ff9ff','#ffe29a','#ff9ce6','#7ff9ff'].forEach((c,i)=>q.addColorStop(i/3,c));g.fillStyle=q}else g.fillStyle='#fff';
  g.fillText(name,cx,ty+(1-a2)*u);g.shadowBlur=0;g.font=`600 ${u*.36}px "Be Vietnam Pro",sans-serif`;g.fillStyle='#c9d2f2';g.fillText(item.dup?'Đã có sẵn · đổi thành +'+item.shard+' Astral Shard':'Mới sở hữu'+(item.b==='ships'?' · phi thuyền':' · kỹ năng'),cx,ty+u*.9);
  if(count>1){g.fillStyle='#8c95bd';g.fillText((idx+1)+' / '+count,cx,ty+u*1.5)}g.globalAlpha=1}
function play(res,done){
  stop();
  const rank=r=>RORD.indexOf(r.rar),best=res.reduce((a,r)=>rank(r)>rank(a)?r:a,res[0]).rar;
  const heroes=res.filter(r=>rank(r)>=4).sort((a,b)=>rank(b)-rank(a));
  const [build,show]=DUR[best]||DUR.rare,total=build+(heroes.length?heroes.length*show:.45);
  const o=document.createElement('div');o.className='gcine r-'+best;o.innerHTML='<canvas></canvas><button type="button" class="gskip">Bỏ qua ›</button>';document.body.appendChild(o);
  const cv=o.querySelector('canvas'),g=cv.getContext('2d');heroes.forEach(x=>x.b==='skills'&&skillImg(x.id));
  SFX.play(best==='celestial'?'gacha_celestial':best==='mythic'?'gacha_mythic':'gacha_open');
  const t0=performance.now();let raf=0,played=new Set(),ended=false;
  const finish=()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);o.remove();cur=null;done&&done()};
  o.querySelector('.gskip').onclick=finish;
  const draw=(T)=>{
    const dpr=Math.min(2,devicePixelRatio||1),w=o.clientWidth,h=o.clientHeight;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
    g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;
    const cx=w/2,cy=h*.46,u=Math.min(w/11,h/12),t=T,col=rgbOf(RAR[best][1]);
    const bg=g.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.7);const tint={celestial:'#141a40',mythic:'#2a0618',legendary:'#241804',epic:'#1a0a34',rare:'#071a38'}[best];bg.addColorStop(0,T<build&&best==='celestial'?'#05060f':tint);bg.addColorStop(1,'#02030a');g.fillStyle=bg;g.fillRect(0,0,w,h);
    stars(g,w,h,t,T<build?18:90,best==='celestial'&&T<build?clamp(T/1.2):1);
    if(T<build){const k=T/build;if(best==='celestial')sigil(g,w,h,cx,cy,u,t,k);else if(best==='mythic')rift(g,w,h,cx,cy,u,t,k);else{capsule(g,cx,cy,u,t,col,k);if(best==='legendary'){g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const an=i*TAU/14+t*.6;line(g,[[cx+Math.cos(an)*u*2.6,cy+Math.sin(an)*u*2.6],[cx+Math.cos(an)*u*(3+4*k),cy+Math.sin(an)*u*(3+4*k)]],`rgba(255,200,70,${k*.7})`,4)}}}
      g.globalCompositeOperation='lighter';const f=clamp((k-.93)/.07);if(f){g.fillStyle=`rgba(255,255,255,${f})`;g.fillRect(0,0,w,h)}}
    else{const R=T-build;
      if(heroes.length){const i=Math.min(heroes.length-1,Math.floor(R/show)),local=R-i*show;if(!played.has(i)){played.add(i);if(heroes[i].b==='ships'&&ENTR.has(heroes[i].id))ENTR.sound(heroes[i].id);else if(i)SFX.play(heroes[i].rar==='celestial'?'rankup':'gacha_item')}reveal(g,w,h,cx,cy,u,t,local,heroes[i],i,heroes.length)}
      else{g.globalCompositeOperation='lighter';const p=clamp(R/.45);glow(g,cx,cy,u*(3+p*6),col,1-p);ring(g,cx,cy,p*u*8,`rgba(${col},${1-p})`,12*(1-p)+1)}
      const since=heroes.length?R%show:R,f=clamp(1-since/(best==='celestial'?.5:.3));if(f){g.globalCompositeOperation='source-over';g.fillStyle=`rgba(255,255,255,${f})`;g.fillRect(0,0,w,h)}}
  };
  const loop=now=>{const T=(now-t0)/1000;if(T>=total){finish();return}draw(T);raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);
  cur={finish,draw,total,build,el:o};return cur}
function stop(){if(cur)cur.finish()}
return{play,stop,get current(){return cur}}})();
