// Vẽ giao diện và khởi động
function render(){
 document.querySelectorAll("nav button").forEach(b=>{const on=b.dataset.v==V;b.classList.toggle("on",on);on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")});
 const hub=V=="hub",ok=!hub&&LV[CUR].ok;
 const qz=!hub&&ok&&!!(S||(V=="voc"&&VS)||(V=="fc"&&FS));   // đang làm bài: ẩn thanh level, dùng nền pastel
 document.body.classList.toggle("hubv",hub);document.body.classList.toggle("qv",qz);$("lvh").innerHTML=hub||qz?"":lvbar();
 $("mu").textContent=D.mute?"🔇":"🔊";themeBtn();
 $("me").innerHTML=pfMe();
 document.title=hub?"Lyvora · Learn smart. Grow further.":"Level "+CUR+" · Lyvora";
 $("m").innerHTML=hub?hubView():!ok?empty():S?quiz():({home,ref,voc,flash,test,note,weak,plan})[V=="fc"?"flash":V]();
 tickAll();noteFab();motionRender();
 if(V=="voc"&&VS)vFocus();
 if(V=="weak"&&!S&&!hub&&ok)wkCount();
}
pfInit();render();if(!D.name)askName(0);
