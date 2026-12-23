// ===== HƯ MÔN: phi thuyền độc quyền khi hạ Vorath (chỉ hình ảnh) =====
(()=>{
const{TAU,cl,lerp,eo,ei,seg,rn,add,glow,ring,poly,LET}=VART,SOUL=['140,255,100','160,228,255','224,92,255','63,240,208','255,90,112'],G='255,207,138';
const line=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=Math.max(.3,w);g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
// vết rách không gian: hai mép răng cưa sáng, bên trong là vực sao
const tear=(g,x,y,L,w,rot,t,a,seed=0)=>{if(a<=0||w<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha*=a;const P=[];for(let i=0;i<=10;i++){const u=i/10;P.push([lerp(-L,L,u),-Math.sin(u*Math.PI)*w*(.7+rn(i+seed)*.6)])}for(let i=10;i>=0;i--){const u=i/10;P.push([lerp(-L,L,u),Math.sin(u*Math.PI)*w*(.7+rn(i+seed+20)*.6)])}
  g.shadowColor='#ffcf8a';g.shadowBlur=14;poly(g,P,'#030106','#fff1d2',2.4);g.shadowBlur=0;for(let i=0;i<9;i++){g.fillStyle=`rgba(255,240,215,${.4+.6*Math.sin(t*6+i)})`;g.fillRect((rn(i+seed)-.5)*L*1.3,(rn(i+seed+4)-.5)*w,2,2)}g.restore()};
SHIPX.x_vorath=(g,R,t,front)=>{const S=R/100;
  if(!front){add(g,()=>glow(g,0,0,R*1.7,G,.26));VART.hole(g,0,-R*.02,R*.5,t,.95);
    // vành cổng chạm chữ
    g.save();g.rotate(t*.22);for(const[w,c]of[[R*.13,'#0b0712'],[R*.02,'#e8b45e']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,R*1.12,.32,Math.PI-.32);g.stroke();g.beginPath();g.arc(0,0,R*1.12,Math.PI+.32,TAU-.32);g.stroke()}g.font=`700 ${R*.1}px "Chakra Petch",serif`;g.textAlign='center';g.textBaseline='middle';for(let i=0;i<26;i++){const a=i*TAU/26;if(Math.abs(Math.sin(a))<.33)continue;g.save();g.rotate(a);g.fillStyle=`rgba(255,222,160,${.55+.45*Math.sin(t*3+i)})`;g.fillText(LET[i],0,-R*1.12);g.restore()}g.restore();
    // hai bàn tay khổng lồ bấu vành cổng
    for(const d of[-1,1])VART.hand(g,d*R*1.02,R*.1+Math.sin(t*1.6+d)*R*.03,S*.42,d*1.05,.42+.08*Math.sin(t*2+d),t+d,{flip:d<0,arm:0,hot:.25+.2*Math.sin(t*3)});
    for(let i=0;i<5;i++){const a=t*1.1+i*TAU/5;if(Math.sin(a)<0){const x=Math.cos(a)*R*1.32,y=Math.sin(a)*R*.42;add(g,()=>glow(g,x,y,R*.15,SOUL[i],.7))}}return}
  // khe sáng giữa thân + 5 linh hồn quay quanh
  add(g,()=>{line(g,[[0,-R*.8],[Math.sin(t*9)*R*.012,-R*.2],[0,R*.62]],`rgba(255,236,190,${.7+.3*Math.sin(t*4)})`,R*.022);for(let i=0;i<5;i++){const a=t*1.1+i*TAU/5;if(Math.sin(a)<0)continue;for(let j=5;j>=0;j--){const b=a-j*.11;glow(g,Math.cos(b)*R*1.32,Math.sin(b)*R*.42,R*(.19-j*.022),SOUL[i],.85-j*.14)}glow(g,Math.cos(a)*R*1.32,Math.sin(a)*R*.42,R*.06,'255,255,255',1)}
    for(let i=0;i<8;i++){const p=(t*.4+rn(i))%1,x=(rn(i+3)-.5)*R*1.7*(1-p),y=lerp(R*1.1,0,p);g.fillStyle=`rgba(255,226,160,${Math.sin(p*3.14)})`;g.font=`700 ${R*.11}px "Chakra Petch",serif`;g.textAlign='center';g.fillText(LET[(i*7+Math.floor(t))%26],x,y)}})};
WPN.add({x_vorath:{name:'Liệt Giới',desc:'Vuốt hư không xé rách đường bay, khi trúng mở một khe cổng và năm linh hồn cùng giáng xuống.',col:G,
 trail(g,tr,t){for(let i=1;i<tr.length;i++){const k=i/tr.length,j=(rn(i+Math.floor(t*22))-.5)*9;line(g,[[tr[i-1][0]+j,tr[i-1][1]],[tr[i][0]-j,tr[i][1]]],`rgba(255,196,110,${.5*k})`,22*k);line(g,[[tr[i-1][0]+j,tr[i-1][1]],[tr[i][0]-j,tr[i][1]]],`rgba(255,252,238,${k})`,5*k)}tr.forEach(([x,y],i)=>{const k=(i+1)/tr.length;if(i%2)glow(g,x+Math.sin(i*2+t*12)*19,y,11*k+2,SOUL[i%5],k*.9)})},
 shot(g,t){glow(g,0,0,38,G,.8);for(const d of[-1,0,1]){poly(g,[[d*15-4,17+Math.abs(d)*5],[d*19,-27+Math.abs(d)*9],[d*15+4,17+Math.abs(d)*5]],'#fff6e2','#e8b45e',1.5)}for(let i=0;i<3;i++){g.strokeStyle=`rgba(${i%2?'255,255,255':G},.95)`;g.lineWidth=2.6;g.beginPath();g.ellipse(0,9,20-i*4,8-i*1.6,-.12,t*14+i*2,t*14+i*2+3);g.stroke()}},
 muzzle(g,k){for(let i=0;i<3;i++)ring(g,0,-6,(12+i*14)*(1.6-k),i%2?'255,255,255':G,4*k,k,.45);for(let i=0;i<5;i++){const a=-1.57+(i-2)*.5;glow(g,Math.cos(a)*42*(1.25-k),Math.sin(a)*42*(1.25-k),15*k+2,SOUL[i],k)}},
 hit(g,k,t,s){const a=1-k,o=Math.sin(Math.min(1,k*1.5)*Math.PI),r=(s%6)-3;g.save();g.globalCompositeOperation='source-over';tear(g,0,0,64+22*k,21*o,r*.35,t,Math.min(1,a*1.6),s|0);g.restore();for(let i=0;i<5;i++){const an=i*TAU/5+r,u=cl(k*2.2-i*.07),d=(1-ei(u))*120;if(u<1)for(let j=0;j<4;j++)glow(g,Math.cos(an)*(d+j*9),Math.sin(an)*(d+j*9),17-j*3,SOUL[i],.9-j*.2);else{const e=cl((k-.45)*2.4);ring(g,0,0,e*(56+i*9),SOUL[i],4*(1-e),1-e)}}for(let i=0;i<12;i++){const an=i*TAU/12+s,d=eo(k)*(44+rn(i)*50);g.fillStyle=`rgba(255,230,170,${a})`;g.font='700 14px "Chakra Petch",serif';g.fillText(LET[(i*5+(s|0))%26],Math.cos(an)*d,Math.sin(an)*d)}ring(g,0,0,eo(k)*88,G,5*a,a)}}});
const AT=ENTR.AT,SZ=300;
ENTR.add({x_vorath:{col:G,motto:'CÁNH CỔNG GIỜ THUỘC VỀ BẠN',dark:.96,draw(g,s,id,t){
  const dotK=eo(seg(s,.05,.6)),grip=eo(seg(s,.55,1.05)),pull=ei(seg(s,1.35,AT)),out=seg(s,AT,3.1),w=lerp(14,64,grip)+pull*330;
  add(g,()=>{glow(g,0,0,180+260*pull,G,.55*dotK*(1-out*.6));for(let i=0;i<70;i++){const u=1-((t*(.4+rn(i)*.6)+rn(i+2))%1),an=rn(i+1)*TAU+(1-u)*3,d=30+u*420;g.fillStyle=`rgba(255,232,190,${(1-u)*.8*dotK*(1-pull)})`;g.fillRect(Math.cos(an)*d,Math.sin(an)*d,3,3)}});
  if(s<AT){VART.hole(g,0,0,(18+62*grip)*dotK*(1-pull*.4),t,1-pull);
    if(s>1.3){const p=[];for(let i=0;i<=16;i++){const u=i/16;p.push([(Math.sin(u*Math.PI)*w*.62)*-1+(rn(i)-.5)*22,lerp(-330,330,u)])}for(let i=16;i>=0;i--){const u=i/16;p.push([Math.sin(u*Math.PI)*w*.62+(rn(i+30)-.5)*22,lerp(-330,330,u)])}g.save();g.globalAlpha=seg(s,1.3,1.5);g.shadowColor='#ffcf8a';g.shadowBlur=30;poly(g,p,'#05020a','#fff1d2',4);g.shadowBlur=0;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(let i=0;i<90;i++){g.fillStyle=`rgba(255,240,220,${.3+.7*rn(i)})`;g.fillRect((rn(i+3)-.5)*560,(rn(i+5)-.5)*660,2.2,2.2)}g.restore()}
    if(grip>0)for(const d of[-1,1])VART.hand(g,d*(48+w*.6+(1-grip)*-46)+(Math.random()-.5)*7*seg(s,1.05,1.4)*(1-pull),0,.95*grip,d*1.42,lerp(0,.5,grip),t+d,{flip:d<0,arm:0,hot:.6})}
  add(g,()=>{for(let i=0;i<5;i++){const u=seg(s,1.45+i*.07,AT+.08),a0=-Math.PI/2+(i-2)*.85;if(u<=0||u>=1)continue;for(let j=0;j<8;j++){const q=ei(cl(u-j*.04)),an=a0+q*2.6,d=lerp(430,24,q);glow(g,Math.cos(an)*d,Math.sin(an)*d,44-j*4,SOUL[i],.85-j*.1)}}
    if(s>=AT)for(let i=0;i<5;i++){const q=cl(out*1.4-i*.08);if(q>0&&q<1)ring(g,0,0,eo(q)*(330+i*46),SOUL[i],13*(1-q),1-q)}
    for(let i=0;i<30;i++){const q=seg(s,AT,3.5);if(q<=0)break;const an=rn(i)*TAU,d=eo(q)*(130+rn(i+1)*330);g.font=`700 ${15+rn(i+2)*18}px "Chakra Petch",serif`;g.textAlign='center';g.fillStyle=`rgba(255,226,165,${1-q})`;g.fillText(LET[i%26],Math.cos(an)*d,Math.sin(an)*d)}});
  if(s>1.75&&s<AT){const a=seg(s,1.75,AT);g.save();g.globalAlpha*=a;SHIPFX.draw(g,id,0,0,SZ*(.25+.75*eo(a)),t,{});g.restore()}}}});
})();
