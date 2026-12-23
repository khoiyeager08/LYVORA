// ===== 13 biểu tượng rank: mỗi bậc một thiết kế riêng, không khung nền =====
// Dùng chung cho menu, HUD, màn tổng kết. EMB(bậc, tiền tố id)
const EMB=(()=>{
const P=(d,f,s='none',w=2,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
const C=(cx,cy,r,f,s='none',w=2,x='')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const M=s=>s+`<g transform="matrix(-1 0 0 1 240 0)">${s}</g>`;
const rot=(dur,dir=1,cx=120,cy=120)=>`<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="${360*dir} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
const G_=(s,a)=>`<g>${s}${a}</g>`;
const pulse=(a,b,dur,at='opacity')=>`<animate attributeName="${at}" values="${a};${b};${a}" dur="${dur}s" repeatCount="indefinite"/>`;
const star=(cx,cy,n,r1,r2,off=-Math.PI/2)=>{let d='';for(let i=0;i<n*2;i++){const a=off+i*Math.PI/n,r=i%2?r2:r1;d+=(i?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}return d+'Z'};
const grad=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c,i)=>`<stop offset="${(i/(stops.length-1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const halo=(id,c,r,op)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const spark=(x,y,s,dur)=>`<path d="${star(x,y,4,s,s*.22)}" fill="#fff">${pulse(0,1,dur)}</path>`;
const D=[
// 0 Đồng — khiên bánh răng đồng đúc, đinh tán
u=>{const m=`url(#${u}a)`,k='#3d1c0a';
 return[['#ffd9b0','#d9854a','#7a3d18'],
 G_(P(star(120,120,14,100,88),m,k,4),rot(60))+C(120,120,74,'#4a220e',k,3)+P('M120 56L172 78V126Q168 166 120 188Q72 166 68 126V78Z',m,k,5)+P('M120 70L160 86V124Q156 156 120 174Q84 156 80 124V86Z','none','#ffe0bd',2)+P('M88 104L120 128L152 104V122L120 148L88 122Z','#ffe3c2',k,3)+[[120,62],[74,84],[166,84],[76,134],[164,134],[120,182]].map(p=>C(p[0],p[1],5,'#ffcf9a',k,2)).join('')]},
// 1 Bạc — cánh kiếm bạc bắt chéo
u=>{const m=`url(#${u}a)`,k='#2b3350';
 return[['#ffffff','#c4d0e6','#66749a'],
 M(P('M104 112L8 62L40 100L16 100L56 128L36 134L104 150Z',m,k,3))+M(P('M112 132L58 204L62 212L74 208L126 142Z','#dfe7f7',k,3)+P('M50 190L86 214L80 222L44 198Z',m,k,3))+P('M120 36L156 104L120 196L84 104Z',m,k,5)+P('M120 36L120 196L84 104Z','#fff','none',0,'opacity=".28"')+P('M120 76L140 112L120 152L100 112Z','#5a6a96','#fff',2)+spark(120,112,13,2.4)]},
// 2 Vàng — vành nguyệt quế, nhật quang và vương miện
u=>{const m=`url(#${u}a)`,k='#6b3f00';let leaf='';for(let i=0;i<8;i++){const a=(100+i*19)*Math.PI/180,x=120+Math.cos(a)*86,y=122+Math.sin(a)*82;leaf+=P(`M0 -18Q11 0 0 18Q-11 0 0 -18Z`,m,k,2,`transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*180/Math.PI+40).toFixed(0)})"`)}
 let ray='';for(let i=0;i<16;i++)ray+=P('M117 60L120 24L123 60Z','#ffe9a8','none',0,`transform="rotate(${i*22.5} 120 124)" opacity="${i%2?.4:.8}"`);
 return[['#fff6c4','#ffc24b','#a8620a'],
 G_(ray,rot(80))+M(leaf)+C(120,128,52,m,k,5)+C(120,128,40,'#7a4a00','#ffe9a8',2)+P(star(120,128,5,34,14),m,'#fff4c0',2)+P('M76 76L82 34L102 58L120 24L138 58L158 34L164 76Z',m,k,4)+C(82,32,6,'#fff6c4',k)+C(120,22,7,'#ff5a5a',k)+C(158,32,6,'#fff6c4',k)+spark(156,110,10,2)]},
// 3 Bạch Kim — lõi lục giác công nghệ, vòng phân đoạn
u=>{const m=`url(#${u}a)`,k='#063e3a';
 return[['#eafffb','#5fe3d3','#127a74'],
 G_(C(120,120,102,'none','#5fe3d3',5,'stroke-dasharray="46 22 8 22" opacity=".85"'),rot(24))+G_(C(120,120,88,'none','#eafffb',2,'stroke-dasharray="3 9"'),rot(30,-1))+P(star(120,120,3,104,44),'none','#5fe3d3',2,'opacity=".6"')+P(star(120,120,3,74,74,-Math.PI/2),m,k,5)+P(star(120,120,3,54,54,Math.PI/6),'#0c2f36','#aafcf0',3)+P('M120 82L146 120L120 158L94 120Z',m,'#fff',2)+P('M120 82V158L94 120Z','#fff','none',0,'opacity=".35"')+C(120,120,9,'#fff')+[0,120,240].map(a=>P('M112 8H128L120 26Z','#eafffb',k,2,`transform="rotate(${a} 120 120)"`)).join('')]},
// 4 Kim Cương — viên đá đa diện và mảnh vỡ lơ lửng
u=>{const k='#0d3566';
 const facet=(d,c)=>P(d,c,k,2.5);
 return[['#f2fdff','#5ab8ff','#1b5fae'],
 C(120,120,110,`url(#${u}h)`)+M(G_(facet('M34 72L52 52L62 80L48 96Z','#8fd4ff')+facet('M22 148L46 134L52 158L38 172Z','#5ab8ff')+facet('M62 192L76 176L86 198Z','#bfe9ff'),`<animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="3s" repeatCount="indefinite"/>`))+facet('M82 50H158L194 96L120 210L46 96Z','#3f97e8')+facet('M82 50L102 96H46Z','#bfe9ff')+facet('M82 50H158L138 96H102Z','#e8fbff')+facet('M158 50L194 96H138Z','#7ac8ff')+facet('M46 96H102L120 210Z','#63b8ff')+facet('M102 96H138L120 210Z','#a6e2ff')+facet('M138 96H194L120 210Z','#2a74c4')+spark(98,76,18,1.8)+spark(158,128,12,2.6)+spark(84,128,8,3.1)]},
// 5 Tinh Anh — con mắt sao trong cặp sừng chạm khắc
u=>{const m=`url(#${u}a)`,k='#1d1060';
 return[['#e8e4ff','#8b85ff','#3a2bb0'],
 C(120,120,112,`url(#${u}h)`)+M(P('M108 188C40 176 14 120 34 40C46 92 66 104 92 108C68 118 70 156 112 164Z',m,k,4)+P('M100 62C76 52 68 34 74 14C86 34 100 38 112 40Z',m,k,3)+P('M46 62C48 120 74 160 104 176','none','#e2d8ff',2))+G_(P(star(120,116,8,62,34),'none','#cfc4ff',2,'opacity=".8"'),rot(26))+P('M64 116Q120 56 176 116Q120 176 64 116Z',m,k,5)+C(120,116,28,'#170c48','#e8e4ff',3)+P(star(120,116,4,26,7),'#fff')+C(120,116,7,'#c9a8ff')+P('M120 186L130 204L120 224L110 204Z',m,k,3)+spark(120,42,10,2)]},
// 6 Huyền Thoại — cánh lông năng lượng ôm cầu pha lê
u=>{const m=`url(#${u}a)`,k='#47106e';let f='';for(let i=0;i<6;i++){const a=-38+i*17,l=104-i*9;f+=P(`M0 0Q${-l*.55} -16 ${-l} -3Q${-l*.6} 8 0 9Z`,m,k,2,`transform="translate(100 ${108+i*9}) rotate(${a*-1*-1})"`)}
 return[['#fbe8ff','#d46bff','#6a1fae'],
 C(120,120,116,`url(#${u}h)`)+M(G_(f,`<animateTransform attributeName="transform" type="rotate" values="0 100 130;-6 100 130;0 100 130" dur="3s" repeatCount="indefinite"/>`))+G_(C(120,118,54,'none','#f4c8ff',2,'stroke-dasharray="14 8"'),rot(18))+C(120,118,40,m,'#fff',3)+C(120,118,40,`url(#${u}w)`)+P(star(120,118,4,34,9),'#fff')+P('M88 62L98 34L110 52L120 18L130 52L142 34L152 62Q120 50 88 62Z',m,k,3)+P('M104 164L120 214L136 164Q120 176 104 164Z',m,k,3)+spark(182,58,11,2.2)+spark(56,184,9,1.7)]},
// 7 Siêu Huyền Thoại — ba tầng sao tám cánh quay ngược nhau
u=>{const m=`url(#${u}a)`,k='#5a0c3a';
 let orbit='';for(let i=0;i<8;i++){const a=i*Math.PI/4;orbit+=C((120+Math.cos(a)*108).toFixed(1),(120+Math.sin(a)*108).toFixed(1),i%2?4:7,'#ffd1ee','#ff5fa8',2)}
 return[['#ffe4f3','#ff5fa8','#a3165e'],
 C(120,120,118,`url(#${u}h)`)+G_(orbit,rot(20))+G_(P(star(120,120,8,104,58),`url(#${u}d)`,'#ff9ccc',3),rot(34))+G_(P(star(120,120,8,82,46,-Math.PI/2+Math.PI/8),m,k,3),rot(22,-1))+P('M120 50L181 156H59Z','none','#fff',2,'opacity=".75"')+P('M120 190L59 84H181Z','none','#fff',2,'opacity=".75"')+C(120,120,36,'#3c0a28','#ffd1ee',3)+G_(P(star(120,120,6,30,13),m,'#fff',2),rot(9))+C(120,120,8,'#fff',"none",0,pulse(6,11,1.4,'r'))]},
// 8 Cao Thủ — mũi giáo mạch điện, vệ tinh quay quanh
u=>{const m=`url(#${u}a)`,k='#04402c';
 const orb=(rx,ry,ang,dur)=>`<g transform="rotate(${ang} 120 120)"><ellipse cx="120" cy="120" rx="${rx}" ry="${ry}" fill="none" stroke="#7dffcb" stroke-width="1.6" opacity=".7"/><circle r="6" fill="#fff" stroke="#2fe3a0" stroke-width="3"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M${120-rx} 120a${rx} ${ry} 0 1 0 ${rx*2} 0a${rx} ${ry} 0 1 0 ${-rx*2} 0"/></circle></g>`;
 return[['#e4fff4','#2fe3a0','#0a7a52'],
 C(120,120,116,`url(#${u}h)`)+orb(112,34,-24,4)+M(P('M112 70L54 112L30 190L70 152L76 176L112 140Z',m,k,4)+P('M100 92L66 120L52 152','none','#bfffe4',3)+C(52,152,4,'#fff'))+P('M120 8L150 78L134 84V150L152 168L120 224L88 168L106 150V84L90 78Z',m,k,5)+P('M120 24V206','none','#eafff6',3)+P('M120 92L142 116L120 140L98 116Z','#052a1e','#aaffda',3)+C(120,116,8,'#7dffcb',"none",0,pulse(1,.25,1.2))+orb(104,26,32,5.4)]},
// 9 Đại Cao Thủ — phượng hoả, lửa bập bùng
u=>{const m=`url(#${u}a)`,k='#6b1a00';
 const flame=(d,c,dur)=>`<path fill="${c}" d="${d[0]}"><animate attributeName="d" values="${d[0]};${d[1]};${d[0]}" dur="${dur}s" repeatCount="indefinite"/></path>`;
 return[['#fff0a8','#ffa43d','#c2360a'],
 C(120,124,118,`url(#${u}h)`)+M(flame(['M110 150C50 160 8 110 26 40C40 82 52 80 62 70C54 104 76 112 90 108Z','M110 150C46 156 12 100 14 30C36 78 56 72 56 58C56 100 74 108 90 108Z'],'#e8480c',1.1)+P('M112 140C62 148 30 112 40 70C54 104 72 104 80 98C76 118 92 126 108 120Z',m,k,3)+P('M108 164C76 186 70 204 72 224C86 196 100 196 112 180Z',m,k,2))+flame(['M120 6C142 40 162 58 150 90H90C78 58 104 46 120 6Z','M120 0C134 42 166 52 150 90H90C76 54 112 50 120 0Z'],'#ffb020',.9)+P('M120 46L150 96L142 160L120 208L98 160L90 96Z',m,k,5)+P('M120 70L136 104L120 150L104 104Z','#7a1500','#ffe08a',3)+C(120,106,11,'#fff6c4',"none",0,pulse(9,13,.9,'r'))+P('M106 128L120 142L134 128','none','#fff0a8',4)]},
// 10 Chiến Tướng — đôi rìu chiến và mũ giáp sừng
u=>{const m=`url(#${u}a)`,k='#3a0208';
 return[['#ffc4bc','#ff3b4e','#8a0616'],
 C(120,120,118,`url(#${u}h)`)+M(P('M178 40L190 48L78 218L66 210Z','#5a4048',k,2)+P('M168 22C206 18 232 50 226 96C214 74 198 66 180 70L156 58C164 48 170 38 168 22Z',m,k,4)+P('M180 34C204 36 218 54 218 74','none','#ffe0dc',3))+M(P('M92 92C50 88 30 56 38 18C52 52 74 60 104 64Z','#e8e0d8',k,4))+P('M120 46Q176 52 172 122L156 170L136 160L120 196L104 160L84 170L68 122Q64 52 120 46Z',m,k,6)+P('M84 108L112 116L106 130L84 122ZM156 108L128 116L134 130L156 122Z','#1a0004','#ffb0a0',2)+P('M88 111L110 118L105 127L88 121ZM152 111L130 118L135 127L152 121Z','#ffdd55',"none",0,pulse(1,.45,1.6))+P('M120 50L132 96L120 180L108 96Z','#ffd8a8',k,2)]},
// 11 Chiến Thần — thánh kiếm xuyên hào quang vàng, đại cánh
u=>{const m=`url(#${u}a)`,k='#5c3500';let w='';for(let i=0;i<7;i++){const l=112-i*10;w+=P(`M0 0Q${-l*.6} -24 ${-l} -16Q${-l*.7} 2 0 13Z`,i%2?'#fff4c0':m,k,2,`transform="translate(104 ${96+i*13}) rotate(${22-i*11})"`)}
 let ray='';for(let i=0;i<24;i++)ray+=P('M118 46L120 0L122 46Z','#ffe27a','none',0,`transform="rotate(${i*15} 120 104)" opacity="${i%3?.3:.85}"`);
 return[['#fffbe0','#ffd24a','#a86a00'],
 C(120,120,120,`url(#${u}h)`)+G_(ray,rot(48,1,120,104))+M(w)+C(120,84,56,'none',m,9)+C(120,84,56,'none','#fff6c4',2)+P('M120 236L106 196V104H134V196Z','#fdfdf4',k,4)+P('M120 110V220','none','#e0a020',4)+P('M70 104L106 92H134L170 104L134 116H106Z',m,k,4)+P('M110 92V60H130V92Z',m,k,3)+P('M120 26L136 52L120 66L104 52Z','#ff4a4a',k,3)+C(120,104,9,'#ff5a3a','#fff',2)+spark(188,44,14,1.6)+spark(48,56,10,2.3)+spark(172,180,8,1.9)]},
// 12 Thách Đấu — vương miện vũ trụ, vành quỹ đạo, lõi sao đổi màu
u=>{const m=`url(#${u}x)`,k='#1a0850';
 const ring=(ang,rx,dur,c)=>`<g transform="rotate(${ang} 120 126)"><ellipse cx="120" cy="126" rx="${rx}" ry="28" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="90 18 30 18"><animate attributeName="stroke-dashoffset" from="0" to="312" dur="${dur}s" repeatCount="indefinite"/></ellipse><circle r="6" fill="#fff"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M${120-rx} 126a${rx} 28 0 1 0 ${rx*2} 0a${rx} 28 0 1 0 ${-rx*2} 0"/></circle></g>`;
 let sp='';for(const[x,y,s,d]of[[24,40,9,1.3],[214,34,11,1.9],[18,188,7,2.4],[222,184,9,1.6],[60,222,6,2.1],[190,222,7,1.4],[120,10,8,2.7]])sp+=spark(x,y,s,d);
 return[['#e8dcff','#c58bff','#5a1fd0'],
 C(120,120,120,`url(#${u}h)`)+G_(P(star(120,126,12,116,62),'none',m,2,'opacity=".7"'),rot(40))+ring(-18,114,5,'#7ff9ff')+M(P('M104 120L4 46L40 98L2 96L46 130L12 142L58 152L34 182L106 158Z',m,'#fff',2)+P('M98 128L40 100M98 140L40 140M100 150L60 168','none','#fff',2))+P('M120 58L166 96L154 172L120 212L86 172L74 96Z',`url(#${u}d)`,m,6)+P('M120 80L148 104L140 160L120 186L100 160L92 104Z',m,'#fff',2)+G_(P(star(120,130,8,38,13),'#fff','#7ff9ff',2),rot(12,1,120,130))+P('M70 66L64 16L94 42L120 0L146 42L176 16L170 66Q120 46 70 66Z',m,'#fff',3)+C(120,36,9,'#7ff9ff','#fff',2,pulse(1,.4,1))+ring(22,104,6.4,'#ff8af0')+sp]}
];
return(i,u)=>{i=Math.max(0,Math.min(12,i));const[c,body]=D[i](u);
 const holo=i===12?`<linearGradient id="${u}x" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7df9ff"/><stop offset=".35" stop-color="#b48bff"/><stop offset=".65" stop-color="#ff7ad8"/><stop offset="1" stop-color="#ffe27a"/><animateTransform attributeName="gradientTransform" type="rotate" from="0 .5 .5" to="360 .5 .5" dur="6s" repeatCount="indefinite"/></linearGradient>`:'';
 return`<svg class="emb emb${i}" viewBox="-6 -6 252 252" xmlns="http://www.w3.org/2000/svg" style="overflow:visible"><defs>${grad(u+'a',c,.35,1)}${grad(u+'d',[c[2],'#0d0722'])}${grad(u+'w',['rgba(255,255,255,.55)','rgba(255,255,255,0)'])}${halo(u+'h',c[1],0,i<8?.38:.55)}${holo}</defs>${body}</svg>`}})();
