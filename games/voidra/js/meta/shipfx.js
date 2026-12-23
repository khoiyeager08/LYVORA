// ===== Vẽ phi thuyền: SVG (bộ sưu tập) + hiệu ứng Canvas (trong trận, trang chi tiết) =====
const SHIPFX=(()=>{
const sh=(h,f)=>{if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1),16),t=f<0?0:255,k=Math.abs(f);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(t-v)*k).toString(16).padStart(2,'0')).join('')};
const rgb=h=>{const n=parseInt(sh(h,0).slice(1),16);return(n>>16)+','+(n>>8&255)+','+(n&255)};
function coreSvg([k,y,r],g,d){
  const P=p=>`<polygon points="${p}" fill="${g}" stroke="${d}" stroke-width="2.5"/>`,C=(rr,f,s='none',w=0)=>`<circle cx="0" cy="${y}" r="${rr}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const poly=(n,rr,off=0)=>Array.from({length:n},(_,i)=>{const a=off+i/n*6.2832;return(Math.cos(a)*rr).toFixed(1)+','+(y+Math.sin(a)*rr).toFixed(1)}).join(' ');
  const hi=C(r*.38,'#fff');
  if(k==='diamond')return P(`0,${y-r*1.4} ${r},${y} 0,${y+r*1.4} ${-r},${y}`)+hi;
  if(k==='square')return P(`${-r},${y-r} ${r},${y-r} ${r},${y+r} ${-r},${y+r}`)+hi;
  if(k==='hex')return P(poly(6,r))+P(poly(6,r*.55,.52))+hi;
  if(k==='star')return P(Array.from({length:10},(_,i)=>{const a=-1.5708+i*.6283,q=i%2?r*.45:r*1.15;return(Math.cos(a)*q).toFixed(1)+','+(y+Math.sin(a)*q).toFixed(1)}).join(' '))+hi;
  if(k==='slit')return`<ellipse cx="0" cy="${y}" rx="${r*.5}" ry="${r*1.5}" fill="${g}" stroke="${d}" stroke-width="2.5"/><ellipse cx="0" cy="${y}" rx="${r*.14}" ry="${r}" fill="#fff"/>`;
  if(k==='eye')return`<ellipse cx="0" cy="${y}" rx="${r*1.15}" ry="${r*.75}" fill="${g}" stroke="${d}" stroke-width="2.5"/><ellipse cx="0" cy="${y}" rx="${r*.22}" ry="${r*.65}" fill="${d}"/>${`<circle cx="${-r*.4}" cy="${y-r*.25}" r="${r*.18}" fill="#fff"/>`}`;
  if(k==='gear')return P(Array.from({length:24},(_,i)=>{const a=i/24*6.2832,q=(i>>1)%2?r*.75:r;return(Math.cos(a)*q).toFixed(1)+','+(y+Math.sin(a)*q).toFixed(1)}).join(' '))+C(r*.42,d)+hi;
  if(k==='reactor')return C(r,d,g,3)+C(r*.68,'none',g,2.5)+`<path d="M0 ${y-r}V${y+r}M${-r} ${y}H${r}" stroke="${g}" stroke-width="2"/>`+C(r*.42,g)+hi;
  if(k==='hole')return C(r*1.2,'none',g,3)+C(r*.82,'#000','#fff',1.5);
  if(k==='orb')return C(r,g,d,2.5)+`<circle cx="${-r*.3}" cy="${y-r*.3}" r="${r*.32}" fill="#fff"/>`;
  return C(r,g,d,2.5)+hi}
function svg(t){
  const[c,d,g]=t.c,u=t.id,tier=RORD.indexOf(t.rar);
  const F={w:`fill="url(#${u}w)" stroke="${sh(c,.15)}" stroke-width="2"`,h:`fill="url(#${u}h)" stroke="${sh(d,-.55)}" stroke-width="2.5"`,p:`fill="url(#${u}p)" stroke="${sh(d,-.3)}" stroke-width="1.5"`,a:`fill="${g}" fill-opacity=".82" stroke="#fff" stroke-opacity=".65" stroke-width="1.2"`,l:`fill="none" stroke="${g}" stroke-width="3" stroke-linecap="round"`};
  const body=t.art.split(';').map(s=>`<path d="${s.slice(2)}" ${F[s[0]]} stroke-linejoin="round"/>`).join('');
  const noz=t.eng.map(([x,y,r])=>`<ellipse cx="${x}" cy="${y-3}" rx="${r}" ry="${r*.55}" fill="${sh(d,-.4)}" stroke="${g}" stroke-width="2"/>`).join('');
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-105 -105 210 210" width="210" height="210"><defs>
<linearGradient id="${u}h" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${sh(c,.55)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${sh(c,-.55)}"/></linearGradient>
<linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${sh(c,-.15)}"/><stop offset=".55" stop-color="${d}"/><stop offset="1" stop-color="${sh(d,-.4)}"/></linearGradient>
<linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="${sh(c,.35)}"/><stop offset="1" stop-color="${sh(c,-.2)}"/></linearGradient></defs>
<g>${noz}${body}</g><g transform="scale(-1,1)">${body}</g>${coreSvg(t.core,g,sh(d,-.4))}</svg>`}
const URL_=t=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(t));

const IMG={};
function img(id){if(!IMG[id]){const i=new Image();i.src=SPRD[id];IMG[id]=i}return IMG[id]}

// ---- hiệu ứng động cơ: mỗi loại một cách vẽ riêng ----
function engine(g,fx,x,y,r,t,col,i,boost){
  const L=r*(3.2+Math.sin(t*23+i*2)*.5)*boost,c=a=>`rgba(${col},${a})`;
  const grad=(len,a=.95)=>{const q=g.createLinearGradient(0,y,0,y+len);q.addColorStop(0,'rgba(255,255,255,'+a+')');q.addColorStop(.3,c(a*.85));q.addColorStop(1,c(0));return q};
  const cone=(w,len,a)=>{g.fillStyle=grad(len,a);g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.8,y+len*.45,x,y+len);g.quadraticCurveTo(x+w*.8,y+len*.45,x+w,y);g.fill()};
  const dot=(px,py,s,a,cc)=>{g.fillStyle=cc||c(a);g.beginPath();g.arc(px,py,s,0,6.283);g.fill()};
  const ph=k=>(t*1.8+k/6+i*.17)%1;
  if(fx==='flame')cone(r,L,.95);
  else if(fx==='ion'){cone(r*.45,L*1.7,.9);for(let k=0;k<3;k++){const p=ph(k*2);g.fillStyle=c(1-p);g.fillRect(x-r*.7,y+p*L*1.5,r*1.4,1.5)}}
  else if(fx==='plasma'){cone(r*.8,L*.8,.8);for(let k=0;k<4;k++){const p=ph(k*1.5);dot(x+Math.sin(t*9+k*2)*r*.4,y+p*L*1.3,r*.55*(1-p),1-p)}}
  else if(fx==='ring'){cone(r*.6,L*.6,.7);g.lineWidth=2;for(let k=0;k<3;k++){const p=ph(k*2);g.strokeStyle=c(1-p);g.beginPath();g.ellipse(x,y+p*L*1.4,r*(.6+p),r*(.25+p*.3),0,0,6.283);g.stroke()}}
  else if(fx==='spiral'){cone(r*.35,L,.8);for(let k=0;k<6;k++){const p=ph(k);dot(x+Math.sin(p*11-t*8)*r*1.1,y+p*L*1.4,r*.28*(1-p)+.5,1-p)}}
  else if(fx==='star'){cone(r*.7,L*.85,.85);for(let k=0;k<4;k++){const p=ph(k*1.5),px=x+Math.sin(k*9+i*3)*r*1.5*p,py=y+p*L*1.6,s=r*.55*(1-p);g.fillStyle=`rgba(255,255,255,${1-p})`;g.fillRect(px-s,py-.6,s*2,1.2);g.fillRect(px-.6,py-s,1.2,s*2)}}
  else if(fx==='ember'){cone(r*1.15,L,.95);cone(r*.6,L*1.35,.7);for(let k=0;k<5;k++){const p=ph(k*1.2);dot(x+Math.sin(k*7+t*6)*r*1.4*p,y+L*.3+p*L*1.4,r*.22*(1-p)+.4,1,`rgba(255,${200-p*150|0},60,${1-p})`)}}
  else if(fx==='void'){g.save();g.globalCompositeOperation='source-over';for(let k=0;k<5;k++){const p=ph(k*1.2);dot(x+Math.sin(t*5+k*3)*r*.8,y+p*L*1.5,r*(.5+p*.8),0,`rgba(20,4,35,${.55*(1-p)})`)}g.restore();cone(r*.6,L*.9,.8)}
  else if(fx==='bolt'){cone(r*.6,L*.7,.9);g.lineWidth=1.6;g.strokeStyle=c(.95);for(let k=0;k<2;k++){g.beginPath();let px=x,py=y;g.moveTo(px,py);for(let s=1;s<=4;s++){px=x+rnd(-r*1.2,r*1.2);py=y+s*L*.33;g.lineTo(px,py)}g.stroke()}}
  else if(fx==='crystal'){cone(r*.6,L*.8,.8);for(let k=0;k<4;k++){const p=ph(k*1.5),px=x+Math.sin(k*5+i)*r*1.2*p,py=y+p*L*1.6,s=r*.6*(1-p);g.fillStyle=c(1-p);g.beginPath();g.moveTo(px,py-s*1.6);g.lineTo(px+s*.7,py);g.lineTo(px,py+s*1.6);g.lineTo(px-s*.7,py);g.fill()}}
  else if(fx==='prism'){const h=(t*90+i*40)%360;const q=g.createLinearGradient(0,y,0,y+L*1.3);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.3,`hsla(${h},100%,70%,.85)`);q.addColorStop(.65,`hsla(${(h+90)%360},100%,65%,.5)`);q.addColorStop(1,`hsla(${(h+180)%360},100%,60%,0)`);g.fillStyle=q;g.beginPath();g.moveTo(x-r,y);g.lineTo(x,y+L*1.4);g.lineTo(x+r,y);g.fill();for(let k=0;k<3;k++){const p=ph(k*2);dot(x+Math.sin(k*4+t*3)*r*1.3,y+p*L*1.7,r*.2,0,`hsla(${(h+k*120)%360},100%,75%,${1-p})`)}}
  else if(fx==='time'){cone(r*.5,L,.8);g.lineWidth=1.4;for(let k=0;k<2;k++){const p=ph(k*3),py=y+p*L*1.4;g.strokeStyle=c(1-p);g.beginPath();g.arc(x,py,r*.9,0,6.283);g.moveTo(x,py);g.lineTo(x+Math.cos(t*6)*r*.8,py+Math.sin(t*6)*r*.8);g.stroke()}}
}
// ---- hào quang tàu cấp cao ----
function aura(g,T,R,t,front){
  const tier=RORD.indexOf(T.rar),col=rgb(T.c[2]);if(tier<3)return;
  if(!front){const q=g.createRadialGradient(0,0,R*.15,0,0,R*(1.05+.06*Math.sin(t*3)));q.addColorStop(0,`rgba(${col},${.16+tier*.04})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,R*1.15,0,6.283);g.fill()}
  if(tier>=4&&!SHIPX[T.id]){ // vòng quỹ đạo: nửa sau vẽ trước thân, nửa trước vẽ đè lên
    g.lineWidth=1.6;g.strokeStyle=`rgba(${col},.65)`;g.beginPath();g.ellipse(0,R*.1,R*1.05,R*.3,-.25,front?0:3.1416,front?3.1416:6.2832);g.stroke();
    for(let k=0;k<(tier===5?5:3);k++){const a=t*1.7+k*6.283/(tier===5?5:3);if((Math.sin(a)>0)!==front)continue;const x=Math.cos(a)*R*1.05,y=Math.sin(a)*R*.3,cs=Math.cos(-.25),sn=Math.sin(-.25);
      g.fillStyle='#fff';g.beginPath();g.arc(x*cs-y*sn,x*sn+y*cs+R*.1,2.6,0,6.283);g.fill();g.fillStyle=`rgba(${col},.45)`;g.beginPath();g.arc(x*cs-y*sn,x*sn+y*cs+R*.1,6,0,6.283);g.fill()}}
  if(tier===5&&!front&&!SHIPX[T.id]){g.save();g.rotate(t*.35);g.strokeStyle=`rgba(${col},.4)`;g.lineWidth=1.2;for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<=8;i++){const a=i*2.3562+k*.3927;g.lineTo(Math.cos(a)*R*.98,Math.sin(a)*R*.98)}g.stroke();g.rotate(-t*.7)}g.restore()}
}
// ---- lớp riêng của bậc Celestial: vầng nhật hoa ngũ sắc, hai vòng ấn ký, bụi sao, nhịp xung ----
const IRI=['127,249,255','255,226,150','255,150,230','190,160,255'];
function celestial(g,R,t,front){
  const star=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const a=i*.7854,q=i%2?r*.22:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};
  if(front){for(let i=0;i<7;i++){const p=(t*(.55+i*.04)+i*.37)%1,a=i*2.4+Math.floor(t*(.55+i*.04)+i*.37)*1.9;star(Math.cos(a)*R*(.3+(i%3)*.3),Math.sin(a)*R*(.3+(i%4)*.22),R*.11*Math.sin(p*3.14),`rgba(255,255,255,${Math.sin(p*3.14)})`)}
    const q=(t*.42)%1;if(q<.3){const y=R*(.9-q/.3*1.8),gr=g.createLinearGradient(0,y-R*.14,0,y+R*.14);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(220,245,255,.22)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(0,y,R*.62*Math.sin(q/.3*3.14),R*.14,0,0,6.283);g.fill()}return}
  g.save();g.rotate(t*.22);for(let i=0;i<12;i++){g.rotate(.5236);const L=R*(1.34+.2*Math.sin(t*2.4+i*1.9)),gr=g.createLinearGradient(0,0,0,-L);gr.addColorStop(0,`rgba(${IRI[i%4]},.3)`);gr.addColorStop(1,`rgba(${IRI[i%4]},0)`);g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(-R*.085,-L);g.lineTo(R*.085,-L);g.fill()}g.restore();
  for(const[r,d,n]of[[1.14,.5,24],[1.3,-.3,12]]){g.save();g.rotate(t*d);for(let i=0;i<4;i++){g.strokeStyle=`rgba(${IRI[i]},.62)`;g.lineWidth=Math.max(1,R*.018);g.beginPath();g.arc(0,0,R*r,i*1.5708+.12,i*1.5708+1.45);g.stroke()}g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<n;i++){const a=i*6.283/n;g.save();g.translate(Math.cos(a)*R*r,Math.sin(a)*R*r);g.rotate(a);g.fillRect(-R*.035,-R*.007,R*(i%3?.05:.09),Math.max(1,R*.015));g.restore()}g.restore()}
  const p=(t*.8)%1;g.strokeStyle=`rgba(${IRI[Math.floor(t*.8)%4]},${.55*(1-p)})`;g.lineWidth=Math.max(1,R*.05*(1-p));g.beginPath();g.arc(0,0,R*(.6+p),0,6.283);g.stroke()}
// size = đường kính hiển thị. opt: {tilt, moving, appear(0..1), boost}
function draw(g,id,x,y,size,t,opt={}){t=Math.max(0,t);
  const T=SHIPBY[id];if(!T)return;const s=size/210,R=size/2,ap=opt.appear==null?1:Math.max(0,Math.min(1,opt.appear));
  g.save();g.translate(x,y);g.rotate(opt.tilt||0);
  const im=T.art?img(id):SPRI[id];
  if(ap<1){ // warp xuất hiện
    g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(${rgb(T.c[2])},${1-ap})`;g.lineWidth=3;
    g.beginPath();g.arc(0,0,R*(2-ap*1.4),0,6.283);g.stroke();
    for(let i=0;i<10;i++){const px=Math.sin(i*7.3)*R*(1-ap*.6);g.beginPath();g.moveTo(px,R*.4+(1-ap)*i*9);g.lineTo(px,R*.4+(1-ap)*(i*9+R*2));g.stroke()}
    g.globalCompositeOperation='source-over';g.translate(0,(1-ap)*(1-ap)*R*2.2);g.scale(.4+ap*.6,1+(1-ap)*.8);g.globalAlpha=ap}
  g.globalCompositeOperation='lighter';const cel=T.rar==='celestial';
  if(cel){celestial(g,R,t,false); // bóng ảnh ngũ sắc khi lướt
    if(opt.moving>.12&&im&&im.complete&&im.width){const dir=-Math.sign(opt.tilt||0),a0=g.globalAlpha;for(let i=3;i>0;i--){g.globalAlpha=a0*opt.moving*.22*(1-i/4);g.drawImage(im,-R+dir*i*size*.11,-R+i*3,size,size)}g.globalAlpha=a0}}
  aura(g,T,R,t,false);
  const X=SHIPX[id];if(X){g.save();g.globalCompositeOperation='source-over';X(g,R,t,false);g.restore()}
  const boost=(opt.boost||1)*(1+(opt.moving||0)*.45)*(cel?1.3:1);
  if(T.eng)T.eng.forEach(([ex,ey,er],i)=>engine(g,T.fx,ex*s,(ey-4)*s,Math.max(2,er*s),t,rgb(T.c[2]),i,boost));
  else engine(g,'flame',0,R*.45,size*.07,t,'255,150,60',0,boost);
  // vệt đầu cánh khi lướt ngang (tàu từ Epic)
  if(opt.moving>.15&&RORD.indexOf(T.rar)>=2){g.strokeStyle=`rgba(${rgb(T.c[2])},${Math.min(.8,opt.moving)})`;g.lineWidth=2;for(const k of[-1,1]){g.beginPath();g.moveTo(k*R*.7,R*.15);g.lineTo(k*R*.7,R*(.15+opt.moving));g.stroke()}}
  g.globalCompositeOperation='source-over';
  if(im&&im.complete&&im.width){g.imageSmoothingEnabled=!!T.art;
    if(T.art)g.drawImage(im,-R,-R,size,size);
    else{const w=size*.78,h=w*im.height/im.width;g.drawImage(im,-w/2,-h/2,w,h)}}
  if(T.art){g.globalCompositeOperation='lighter';const[,cy,cr]=T.core,p=.3+.3*Math.sin(t*4);const q=g.createRadialGradient(0,cy*s,0,0,cy*s,cr*s*2.4);q.addColorStop(0,`rgba(${rgb(T.c[2])},${p})`);q.addColorStop(1,`rgba(${rgb(T.c[2])},0)`);g.fillStyle=q;g.beginPath();g.arc(0,cy*s,cr*s*2.4,0,6.283);g.fill();
    aura(g,T,R,t,true)}
  if(X){g.globalCompositeOperation='lighter';X(g,R,t,true)}
  if(cel){g.globalCompositeOperation='lighter';celestial(g,R,t,true)}
  g.restore()}
// đăng ký ảnh cho toàn bộ game (menu, màn tổng kết dùng chung)
for(const t of FLEET)if(t.art){SPRD[t.id]=URL_(t);SPRI[t.id]=img(t.id)}
return{draw,svg,rgb}})();
