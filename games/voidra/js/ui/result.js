// ===== Màn tổng kết (trang riêng nhúng bằng iframe, giao tiếp qua postMessage) =====
const RZ={ready:false,pend:null,mode:0,diff:'normal'};
function resSend(d){$('resFrame').contentWindow.postMessage({rzShow:d},'*')}
function showResult(d){
  $('gameScr').hidden=true;$('resScr').hidden=false;
  if(RZ.ready)resSend(d);else RZ.pend=d;
  setTimeout(()=>$('resFrame').focus(),60);
}
window.addEventListener('message',e=>{
  const f=$('resFrame');if(e.source!==f.contentWindow)return;const m=e.data||{};
  if(m.rz==='ready'){RZ.ready=true;if(RZ.pend){resSend(RZ.pend);RZ.pend=null}}
  else if(m.rz==='again')start(RZ.mode,RZ.diff);
  else if(m.rz==='next')start(RZ.mode+1,RZ.diff);
  else if(m.rz==='menu')menu();
});
$('resFrame').src='result/index.html';
