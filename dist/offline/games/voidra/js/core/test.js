// TEST khác null: trận không lưu XP, điểm, sao, phần thưởng. Trong game chỉ dùng cho "Xem lại màn xuất hiện".
// {free:1}: chơi bằng Từ của tôi, không tính XP, vàng, sao, nhiệm vụ, thành tựu.
let TEST=null;
const FREE=()=>!!(TEST&&TEST.free);
