// Lần đầu mở bản 1.31.0: giữ một bản sao nguyên văn tiến độ trước khi bản mới ghi gì đó. Chỉ thêm khóa mới, không sửa hay xóa khóa cũ.
try{
 const k="lyvora_backup_1.31.0",raw=localStorage.getItem("lyvora2");
 if(raw!==null&&localStorage.getItem(k)===null)localStorage.setItem(k,raw)
}catch(e){console.warn("Không tạo được bản sao trước nâng cấp",e)}
