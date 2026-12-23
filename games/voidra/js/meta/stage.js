// ===== Sân khấu trưng bày phi thuyền: dùng đúng hàm vẽ tàu, đạn và va chạm của trận đấu =====
const STAGE=(()=>{
const W=360,H=470,SX=180,SY=370,TY=86,SPEED=760;
function rock(g,x,y,r,a){g.save();g.translate(x,y);g.rotate(a);g.beginPath();for(let i=0;i<10;i++){const an=i*.628,q=r*(.82+((i*37)%10)/36);g.lineTo(Math.cos(an)*q,Math.sin(an)*q)}g.closePath();const f=g.createRadialGradient(-r*.4,-r*.4,2,0,0,r*1.2);f.addColorStop(0,'#8a80b8');f.addColorStop(1,'#1b1638');g.fillStyle=f;g.fill();g.strokeStyle='rgba(180,170,255,.45)';g.lineWidth=1.5;g.stroke();g.fillStyle='rgba(8,6,22,.5)';for(const[px,py,s]of[[8,-6,6],[-10,8,4],[4,12,3]]){g.beginPath();g.arc(px,py,s,0,6.283);g.fill()}g.restore()}
// Màn Celestial trong khung trưng bày: thu nhỏ cho vừa bề ngang, mép mờ dần thay vì bị cắt
let ec=null,eg=null;
function entrance(g,id,s,y,size){if(!ec){ec=document.createElement('canvas');ec.width=W*2;ec.height=H*2;eg=ec.getContext('2d')}
  eg.setTransform(2,0,0,2,0,0);eg.globalCompositeOperation='source-over';eg.globalAlpha=1;eg.clearRect(0,0,W,H);
  ENTR.draw(eg,id,s,{w:W,h:H,cx:SX,cy:H*.44,S:.4,titleS:.6,titleY:H*.76,home:{x:SX,y,size},dim:false});
  eg.save();eg.globalCompositeOperation='destination-in';
  for(const[x0,y0,x1,y1,m]of[[0,0,W,0,.11],[0,0,0,H,.09]]){const q=eg.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(m,'#000');q.addColorStop(1-m,'#000');q.addColorStop(1,'rgba(0,0,0,0)');eg.fillStyle=q;eg.fillRect(0,0,W,H)}
  eg.restore();g.drawImage(ec,0,0,W,H)}
function create({target=true,auto=1.35,size=168,y=SY}={}){
  const S={id:null,B:[],fx:[],rings:[],born:0,next:0,mz:0,last:0,burstAt:-9,hitAt:-9,shots:0,hits:0};
  S.set=(id,t)=>{if(S.id!==id){S.id=id;S.B=[];S.fx=[];S.rings=[];S.born=t;S.next=t+.9}};
  S.fire=t=>{if(S.B.length>6)return;S.B.push({x:SX,y:y-size*.36,tr:[],a:-Math.PI/2});S.mz=.12;S.shots++;SFX.play('shoot')};
  S.burst=t=>{S.burstAt=t};
  S.step=(g,t)=>{
    const dt=Math.min(.05,Math.max(0,t-(S.last||t)));S.last=t;const id=S.id,own=WPN.has(id),T=SHIPBY[id];
    for(let i=0;i<34;i++){const py=(i*53+t*(12+i%3*16))%H;g.fillStyle='rgba(220,225,255,'+(.14+i%5*.09)+')';g.fillRect((i*97)%W,py,1.5,1.5+i%3)}
    // bệ đỡ ánh sáng
    const col=SHIPFX.rgb(T.c[2]),q=g.createRadialGradient(SX,y+size*.45,4,SX,y+size*.45,size*.75);q.addColorStop(0,`rgba(${col},.42)`);q.addColorStop(1,`rgba(${col},0)`);g.save();g.translate(SX,y+size*.45);g.scale(1,.28);g.translate(-SX,-(y+size*.45));g.fillStyle=q;g.beginPath();g.arc(SX,y+size*.45,size*.75,0,6.283);g.fill();g.strokeStyle=`rgba(${col},.6)`;g.lineWidth=3;g.beginPath();g.arc(SX,y+size*.45,size*.55+Math.sin(t*2)*4,0,6.283);g.stroke();g.restore();
    // Hangar / trang chi tiết: phát màn xuất hiện khi vừa chọn tàu Celestial (không phủ nền để khỏi lộ mép khung)
    if(target&&ENTR.has(id)&&t-S.born<ENTR.D){if(S.snd!==S.born){S.snd=S.born;ENTR.sound(id)}S.next=S.born+ENTR.D;S.B=[];entrance(g,id,t-S.born,y,size);return}
    if(target){const shake=t-S.hitAt<.25?Math.sin(t*90)*5:0;rock(g,SX+shake,TY+Math.sin(t*1.3)*4,30,t*.3)}
    if(auto&&t>=S.next){S.next=t+auto;S.fire(t)}
    for(let i=S.B.length-1;i>=0;i--){const b=S.B[i];b.tr.push([b.x,b.y]);if(b.tr.length>8)b.tr.shift();b.y-=SPEED*dt;
      if(target&&b.y<=TY+16){S.B.splice(i,1);S.hitAt=t;S.hits++;if(own)WPN.hit(S.fx,id,SX,TY);else S.rings.push({t});continue}
      if(b.y<-40)S.B.splice(i,1)}
    SHIPFX.draw(g,id,SX,y+Math.sin(t*2)*5,size,t,{appear:Math.min(1,(t-S.born)/.8),moving:.2+.16*Math.sin(t*.9)});
    if(own){for(const b of S.B)WPN.bullet(g,id,b,t);if(S.mz>0)WPN.muzzle(g,id,SX,y-size*.4,S.mz/.12,t);WPN.impacts(g,S.fx,dt,t)}
    else{const fr=Math.floor(t*18)%16,im=SPRI.bullet;g.save();g.globalCompositeOperation='lighter';if(S.mz>0){const m=g.createRadialGradient(SX,y-size*.4,0,SX,y-size*.4,26);m.addColorStop(0,'rgba(185,198,255,.95)');m.addColorStop(1,'rgba(111,91,255,0)');g.fillStyle=m;g.beginPath();g.arc(SX,y-size*.4,26,0,6.283);g.fill()}
      for(const b of S.B){b.tr.forEach(([x,py],i)=>{const k=(i+1)/(b.tr.length+1),z=10+24*k;g.globalAlpha=k*.5;g.drawImage(im,fr*40,0,40,40,x-z/2,py-z/2,z,z)});g.globalAlpha=1;g.drawImage(im,fr*40,0,40,40,b.x-19,b.y-19,38,38)}
      for(let i=S.rings.length-1;i>=0;i--){const k=(t-S.rings[i].t)/.4;if(k>=1){S.rings.splice(i,1);continue}const z=26+k*110;g.globalAlpha=1-k;g.drawImage(im,Math.floor(k*15)*40,0,40,40,SX-z/2,TY-z/2,z,z);g.globalAlpha=1}g.restore()}
    S.mz=Math.max(0,S.mz-dt);
    const k=(t-S.burstAt)/.9;if(k>=0&&k<1){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(${col},${1-k})`;g.lineWidth=12*(1-k)+1;for(const r of[60,100]){g.beginPath();g.arc(SX,y,r+k*120,0,6.283);g.stroke()}for(let i=0;i<20;i++){const a=i*.314;g.fillStyle=`rgba(255,255,255,${1-k})`;g.fillRect(SX+Math.cos(a)*(40+k*160),y+Math.sin(a)*(40+k*160),4,4)}g.restore()}
  };
  return S}
return{create,W,H}})();
