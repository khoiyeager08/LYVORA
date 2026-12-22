// ===== Thành phần giao diện dùng chung: biểu tượng, thẻ thống kê, khung màn hình làm bài =====
const sv=d=>`<svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC={
 flame:sv('<path d="M12 2.5c.6 3.2 5 5.2 5 9.7a5 5 0 0 1-10 0c0-1.9.9-3.2 1.9-4.3.3 1.2 1 1.9 1.8 2.1C10.3 7 10.7 4.6 12 2.5z"/>'),
 checkc:sv('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16 9.5"/>'),
 xc:sv('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'),
 target:sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
 bars:sv('<path d="M5 20v-8M12 20V4M19 20v-5"/>'),
 clock:sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 list:sv('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'),
 done:sv('<path d="M9 6h11M9 12h11M9 18h11M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>'),
 bulb:sv('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'),
 spk:sv('<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM16 9a4.2 4.2 0 0 1 0 6M18.7 6.5a8 8 0 0 1 0 11"/>'),
 back:sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
 bolt:sv('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
 clip:sv('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>'),
 book:sv('<path d="M6 3h12v18l-6-4-6 4z"/>'),
 kb:sv('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/>'),
 chat:sv('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
 ck:sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 x:sv('<path d="M6 6l12 12M18 6L6 18"/>'),
 cards:sv('<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v10"/>'),
 pen:sv('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>')
};
// Thẻ thống kê: biểu tượng + nhãn + số lớn. cls: "" | "lg" | "hot"
const stat=(ic,l,v,u,h,x,cls)=>`<div class="sx hc ${cls||""}" style="--h:${h}"${/\bhot\b/.test(cls||"")?` data-fl="${flameState()}"`:""}><span class="sx-i">${IC[ic]}</span><div class="sx-t"><small>${l}</small><b>${v}${u?`<u>${u}</u>`:""}</b>${x||""}</div></div>`;
const sbar=p=>`<span class="sx-bar"><i style="width:${p}%"></i></span>`;
const fmtT=ms=>{const s=Math.max(0,Math.floor(ms/1e3)),h=Math.floor(s/3600),p=n=>String(n).padStart(2,"0");return(h?p(h)+":":"")+p(Math.floor(s%3600/60))+":"+p(s%60)};
const MSG=p=>p>=90?"Tuyệt vời!":p>=60?"Sắp tới đích rồi!":p>=25?"Cố lên nào!":"Bắt đầu thôi!";
// Đầu trang làm bài: biểu tượng tròn + tiêu đề + dòng phụ + lời động viên
const qHead=(ic,t,s,p)=>`<div class="qh"><span class="qh-i">${IC[ic]}</span><div class="qh-t"><h1>${t}</h1><p>${s}</p></div>${p==null?"":`<span class="qh-m">${MSG(p)}</span>`}</div>`;
// Thanh tiến độ: nhãn · thanh · % · chỉ số giữa · đồng hồ
const qProg=(lab,pct,mid)=>`<div class="qp"><span class="qp-l">${IC.list}${lab}</span><span class="qp-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></span><b class="qp-pc">${pct}%</b><span class="qp-d"></span><span class="qp-s ok">${mid}</span><span class="qp-d"></span><span class="qp-s">${IC.clock}<b id="tm" class="tm">00:00</b></span></div>`;
// Bảng bên phải: Tổng quan phiên + Điều hướng câu hỏi
const qOver=(rows,nv,lab)=>`<div class="qo" role="complementary" aria-label="Tổng quan phiên"><div class="qo-h">${IC.bars}Tổng quan phiên</div><div class="qo-r">${rows.map(([ic,l,v,c])=>`<div class="qo-i ${c}"><span class="qo-ic">${IC[ic]}</span><span class="qo-l">${l}</span><b>${v}</b></div>`).join("")}</div><div class="qo-h2">${lab||"Điều hướng câu hỏi"}</div>${nv}</div>`;
// Các ô số: st(j) trả về "", "ok", "no" hoặc "dn" (đã trả lời, chưa chấm). Quá 30 mục thì chỉ hiện cửa sổ 20 ô quanh mục hiện tại.
function qNav(n,cur,st,click,w){
 w=w||"Câu";let a=0,b=n;if(n>30){a=Math.max(0,Math.min(cur-9,n-20));b=a+20}
 let h="";
 for(let j=a;j<b;j++){const s=st(j),c=`qn-c ${s} ${j==cur?"cur":""}`,mk=s=="no"?IC.x:s?IC.ck:"";
  h+=click?`<button class="${c}" aria-label="${w} ${j+1}" ${j==cur?'aria-current="true"':""} onclick="${click(j)}">${j+1}<i>${mk}</i></button>`
   :`<span class="${c}" role="img" aria-label="${w} ${j+1}${s=="ok"?", đúng":s=="no"?", sai":""}">${j+1}<i>${mk}</i></span>`}
 return `<div class="qn">${h}</div>${n>30?`<p class="qn-r">Đang hiện ${w.toLowerCase()} ${a+1}–${b} trong ${n}</p>`:""}`}
// Chân trang: nút thoát bên trái, ghi chú bên phải
const qBot=(onx,l,r)=>`<div class="qb"><button class="qb-x" onclick="${onx}">${IC.back}${l}</button><span class="qb-s">${r}</span></div>`;
// Bảng gợi ý màu xanh dương nhạt
const qHint=(body,extra)=>`<div class="qhn"><span class="qhn-i">${IC.bulb}</span><div class="qhn-t"><b>Gợi ý</b>${body}</div>${extra||""}</div>`;
// Thẻ kết quả: vòng tròn % + số câu đúng + lời nhận xét + nút
const resCard=(ok,n,pc,msg,acts)=>`<section class="rs hc" style="--h:${pc>=80?150:pc>=50?38:355};--m:${pc}"><div class="rs-ring"><span><b>${pc}%</b><small>chính xác</small></span></div><div class="rs-t"><div class="rs-big">${ok}<small>/${n}</small></div><p>${msg}</p><div class="acts">${acts}</div></div></section>`;
// Đọc to phần tiếng Anh của câu hỏi (nếu có)
function qSay(q){
 const m=String(q).match(/“([^”]+)”/),t=(m?m[1]:String(q)).replace(/<[^>]+>/g,"").replace(/_{2,}|\.{3}|…/g," blank ").trim();
 return /[àáạảãăâđêôơưèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(t)?"":t}
const spBtn=t=>t?`<button class="qc-sp" aria-label="Nghe phát âm" data-t="${esc(t)}" onclick="say(this.dataset.t)">${IC.spk}</button>`:"";
