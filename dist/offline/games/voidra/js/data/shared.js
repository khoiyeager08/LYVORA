// ===== Dữ liệu dùng chung với website LYVORA: tên người học và kho từ vựng =====
// Trong Game Hub: đọc trực tiếp từ window.parent.LyvoraHost. Mở riêng file game: thử đọc data/levelN của web, không có thì chỉ còn Level 0.
const HOST=(()=>{try{const h=window.parent!==window&&window.parent.LyvoraHost;return h&&h.api>=1?h:null}catch(e){return null}})();
const SHARED=(()=>{
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");
const letters=s=>s.replace(/[^a-z0-9]/gi,'').length;
// Từ gõ được trong trận: bỏ mẫu câu, chỗ trống "...", danh xưng; "a / b" thành nhiều đáp án; bỏ mạo từ đầu
function playable(w,max=18){
  if(w.kind!=='word'||w.type==='danh xưng'||/\.\.\.|one's|\(/.test(w.en))return null;
  let a=plain(w.en).split(' / ').map(s=>s.trim().replace(/^(a|an|the) /,''));
  if(a.length>1){const n=a[0].split(' '),last=a[a.length-1].split(' ');
    if(n[0]==='go'&&last.length>1)return null;                                   // "go up / down the stairs"
    if(last.length<n.length)a=a.map((x,i)=>i?n.slice(0,n.length-x.split(' ').length).concat(x).join(' '):x);   // "take a picture / photo"
    else if(last.length>n.length&&n.length===1&&/ (train|bus)$/.test(a[a.length-1]))a[0]+=' '+last[last.length-1]}
  if(a.some(x=>letters(x)<2)||letters(a[0])>max)return null;
  let vi=w.vi.replace(/\s*\([^)]*\)/g,'').trim();
  if(vi.length>34)vi=vi.split(/[,;]| hoặc /)[0].trim();
  return vi&&vi.length<=40?[a.join(' / '),vi]:null}
function fromWeb(){   // mở thẳng games/lyvora/index.html trên máy chủ
  const get=u=>{const x=new XMLHttpRequest();x.open('GET','../../'+u,false);x.send();if(x.status!==200)throw Error(u);return JSON.parse(x.responseText)};
  const reg=get('registry.json');
  return Object.entries(reg.levels).map(([id,f])=>{const u=get(f.units),v=get(f.vocab);
    return{id:+id,units:u.names.map((name,i)=>({unit:i+1,name,words:v.items.filter(p=>p[0]===i+1).map(p=>({en:p[1],vi:p[2],type:p[3]||'',kind:/^Mẫu câu|quốc gia/.test((v.sections[p[0]-1]||[])[p[4]]||'')?'phrase':'word'}))}))}})}
function levels(){
  try{if(HOST)return HOST.getVocab();if(/^https?:$/.test(location.protocol)&&/\/games\/[^/]+\//.test(location.pathname))return fromWeb()}
  catch(e){console.warn('Không đọc được kho từ chung',e)}
  return[]}
function units(){   // [{n, lv, no, w:[[en, vi]]}]
  return levels().flatMap(L=>L.units.map(u=>{const seen=new Set(),w=[];
    u.words.forEach(x=>{const p=playable(x);if(!p)return;const k=p[0].split(' / ')[0].toLowerCase();if(!seen.has(k)){seen.add(k);w.push(p)}});
    return{n:u.name,lv:L.id,no:u.unit,w}})).filter(u=>u.w.length>=6&&u.lv>=2&&u.lv<=6)}
// "Từ của tôi" (Từ vựng → Nhập từ của tôi trên website): một bộ gồm mọi từ, rồi mỗi chủ đề một bộ. Cần ít nhất MY_MIN từ gõ được.
const MY_MIN=6,info={total:0,used:0};
function mine(){
  let l=[];try{if(HOST&&HOST.getMyWords)l=HOST.getMyWords()}catch(e){console.warn('Không đọc được Từ của tôi',e)}
  const seen=new Map();info.total=l.length;
  l.forEach(x=>{const p=playable({en:String(x.en||''),vi:String(x.vi||''),type:'',kind:'word'},26);if(!p)return;const k=p[0].toLowerCase();if(!seen.has(k))seen.set(k,{p,t:x.topic||''})});
  const all=[...seen.values()],by={};info.used=all.length;all.forEach(x=>{if(x.t)(by[x.t]=by[x.t]||[]).push(x.p)});
  if(all.length<MY_MIN)return[];
  return[{n:'Tất cả từ của tôi',w:all.map(x=>x.p)},...Object.entries(by).filter(([,w])=>w.length>=MY_MIN).slice(0,98).map(([n,w])=>({n,w}))]}
return{units,mine,info,MY_MIN}})();
