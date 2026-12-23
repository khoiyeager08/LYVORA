// ===== Nối với Game Hub: báo đang trong trận, báo đã sẵn sàng =====
window.GAME_BUSY=()=>playing;
// Thoát giữa trận từ Game Hub: giữ XP, vàng, thống kê đã kiếm được, giống nút Thoát trong game
window.GAME_SAVE=()=>{if(playing&&G&&!TEST){ECO.check();save()}};
addEventListener('pagehide',window.GAME_SAVE);
if(HOST)requestAnimationFrame(()=>requestAnimationFrame(()=>HOST.ready()));
