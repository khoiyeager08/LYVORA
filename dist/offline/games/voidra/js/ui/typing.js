// ===== Ô nhập trong trận: khoá ở tiếng Anh =====
// Ô được đặt readonly nên bộ gõ của hệ điều hành/điện thoại không kích hoạt; chữ do game tự ghi từ phím bấm.
// Unikey/EVKey chặn phím ở cấp hệ thống (gửi Backspace + chữ có dấu) nên được "dịch ngược" về phím đã gõ.
const TYPING=(()=>{
const inp=document.getElementById('in'),touch=matchMedia('(pointer:coarse)').matches,MAX=40;
inp.readOnly=true;inp.lang='en';inp.setAttribute('inputmode','none');
let shadow='',seen='',bs=0,syn='',timer=0;          // shadow = chuỗi mà bộ gõ ngoài tưởng đang có
const set=v=>{inp.value=v.slice(0,MAX);seen=inp.value;inp.dispatchEvent(new Event('input'))};
const sync=()=>{if(inp.value!==seen){seen=inp.value;shadow=inp.value}};
function selected(){const a=inp.selectionStart,b=inp.selectionEnd;if(a===b)return false;set(inp.value.slice(0,a)+inp.value.slice(b));shadow=inp.value;return true}
function add(c){if(inp.disabled)return;sync();selected();set(inp.value+c);shadow+=c}
function back(n){sync();if(selected())return;set(inp.value.slice(0,Math.max(0,inp.value.length-n)));shadow=shadow.slice(0,Math.max(0,shadow.length-n))}
const MARK={'\u0301':'s','\u0300':'f','\u0309':'r','\u0303':'x','\u0323':'j','\u0306':'w','\u031b':'w'};
const base=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
function infer(R,S){
  if(!R&&/^[ưƯ]$/.test(S))return'w';
  const a=base(R),b=base(S);if(b.length>a.length)return b.slice(-1);
  for(let i=0;i<S.length;i++){const x=R[i]||'',y=S[i];if(x===y)continue;
    if(/[đĐ]/.test(y))return'd';
    const had=x.normalize('NFD').slice(1),now=[...y.normalize('NFD').slice(1)].find(m=>!had.includes(m));
    if(now)return now==='\u0302'?base(y):MARK[now]||'';
    return'z'}
  return''}
function flush(){clearTimeout(timer);timer=0;if(!bs&&!syn)return;sync();
  if(!syn)back(bs);
  else{const R=bs?shadow.slice(-bs):'',k=infer(R,syn),keep=shadow.slice(0,shadow.length-bs)+syn;
    if(k&&!inp.disabled){selected();set(inp.value+k.toLowerCase())}shadow=keep}
  bs=0;syn=''}
const wait=()=>{clearTimeout(timer);timer=setTimeout(flush,14)};
inp.addEventListener('keydown',e=>{
  if(inp.disabled)return;
  if(e.ctrlKey&&!e.altKey||e.metaKey){if(e.key.toLowerCase()==='a'){e.preventDefault();inp.select()}return}
  const k=e.key,code=e.code||'';
  if(k==='Enter'){flush();return}
  if(k==='Backspace'){e.preventDefault();if(syn)flush();bs++;wait();return}
  if(k==='Delete'){e.preventDefault();flush();set('');shadow='';return}
  // chữ do bộ gõ ngoài bơm vào (không có mã phím)
  if(!code&&k.length===1&&(k.charCodeAt(0)>127&&/\p{L}/u.test(k)||bs&&/[a-z]/i.test(k))){e.preventDefault();syn+=k;wait();return}
  let c=/^[a-zA-Z' \-]$/.test(k)?k:/^Key[A-Z]$/.test(code)?code[3].toLowerCase():'';
  if(c){e.preventDefault();flush();add(c)}
  else if(k.length===1||k==='Process'||k==='Dead')e.preventDefault();
},true);
for(const ev of['paste','drop','compositionstart','beforeinput'])inp.addEventListener(ev,e=>e.preventDefault());

// ---- bàn phím tiếng Anh trong game cho màn hình cảm ứng ----
let kb=null;
function build(){
  kb=document.createElement('div');kb.id='kbd';kb.setAttribute('aria-label','Bàn phím tiếng Anh');
  kb.innerHTML=['qwertyuiop','asdfghjkl','⇥zxcvbnm⌫',"'- ⏎"].map(r=>'<div>'+[...r.replace('⇥','')].map(c=>`<button type="button" data-k="${c}" class="${c===' '?'sp':c==='⏎'?'go':c==='⌫'?'del':''}">${c===' '?'dấu cách':c}</button>`).join('')+'</div>').join('');
  document.querySelector('#gameScr .row').after(kb);
  kb.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();if(inp.disabled)return;const c=b.dataset.k;
    if(c==='⌫')back(1);else if(c==='⏎'){seen=inp.value;submit()}else add(c)});
  document.body.classList.add('touchkb')}
if(touch)build();
return{touch,build,infer}})();
