// DỮ LIỆU: sự kiện thám hiểm và tâm ma.
// herb/stone/exp = [nhỏ nhất, lớn nhất]; hurtPct/healPct = % máu tối đa.
// w = độ hay gặp (số lớn gặp nhiều). fight:true = gặp yêu thú.
export const EVENTS = [
  { w: 3, text: 'Bạn tìm thấy một khóm linh thảo bên suối.', herb: [1, 3] },
  { w: 3, text: 'Nhặt được túi linh thạch của một tu sĩ vô danh.', stone: [5, 15] },
  { w: 2, text: 'Đào được một mạch khoáng thạch.', ore: [1, 3] },
  { w: 1, text: 'Cơ duyên! Bạn nhặt được một quyển tàn kinh cổ.', exp: [40, 80] },
  { w: 2, text: 'Ngộ ra một đoạn kinh văn khắc trên vách đá.', exp: [10, 25] },
  { w: 2, text: 'Dẫm phải bẫy độc, mất máu.', hurtPct: 0.12 },
  { w: 2, text: 'Gặp một dòng suối linh khí, vết thương lành hẳn.', healPct: 0.3 },
  { w: 1, text: 'Đi hết một ngày, không gặp gì đặc biệt.' },
  { w: 4, text: 'Yêu thú chặn đường!', fight: true },
];

// Tâm ma khi đột phá cảnh giới. good:true = trả lời đúng tâm, tăng tỉ lệ thành công.
export const TAMMA = [
  { text: 'Tâm ma hiện ra hình bóng người thân đã mất, cầu xin bạn dừng lại.',
    options: [ { label: 'Giữ vững đạo tâm', good: true }, { label: 'Dừng lại ôm lấy', good: false } ] },
  { text: 'Tâm ma thì thầm: "Ngươi chỉ là kẻ yếu, đột phá cũng vô ích."',
    options: [ { label: 'Cười lớn, tiếp tục', good: true }, { label: 'Hoài nghi bản thân', good: false } ] },
  { text: 'Tâm ma dâng lên vô vàn linh thạch, đổi lấy việc bạn bỏ cuộc.',
    options: [ { label: 'Từ chối, thủ đạo tâm', good: true }, { label: 'Nhận lấy', good: false } ] },
  { text: 'Tâm ma hóa thành chính bạn, vung kiếm tấn công.',
    options: [ { label: 'Đối mặt, chém tan', good: true }, { label: 'Bỏ chạy', good: false } ] },
];
