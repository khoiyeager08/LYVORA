const $=id=>document.getElementById(id),rnd=(a,b)=>a+Math.random()*(b-a);
const cv=$('c'),ctx=cv.getContext('2d'),W=900,H=600,WALL=H-62,DPR=Math.min(2,window.devicePixelRatio||1);
cv.width=W*DPR;cv.height=H*DPR;
const inp=$('in'),ov=$('ov');
// ===== Trạng thái =====
let BO=[],SH={x:W/2,y:WALL-36,tx:W/2},BG,FT=[],G=null,M=[],B=[],P=[],RG=[],stars,aim=-Math.PI/2,shake=0,last=0,playing=false,tick=0,ZQ=[];
stars=Array.from({length:130},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(.4,1.9),l:Math.floor(rnd(0,3))}));
