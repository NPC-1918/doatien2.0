// DỮ LIỆU: công pháp (160 cái: 10 hệ x 3 loại x 5 phẩm + 10 công pháp đặc biệt).
// Muốn đổi tên, chỉnh chỉ số hay thêm công pháp: sửa các bảng NAMES / BONUS / SPECIAL bên dưới, phần dưới tự dựng lại.
// Icon nằm ở img/congphap/<id>.png, ví dụ img/congphap/kim_tam_1.png.

export const ELEM_ORDER = ['kim', 'moc', 'thuy', 'hoa', 'tho', 'loi', 'phong', 'bang', 'quang', 'am'];
export const ELEM_NAME = {
  kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ',
  loi: 'Lôi', phong: 'Phong', bang: 'Băng', quang: 'Quang', am: 'Ám', dacbiet: 'Đặc biệt',
};
export const TYPES = ['tam', 'cong', 'thu'];
export const TYPE_NAME = { tam: 'Tâm pháp', cong: 'Công pháp', thu: 'Thủ pháp', dacbiet: 'Đặc biệt' };
export const TIER_NAME = ['', 'Hoàng phẩm', 'Huyền phẩm', 'Địa phẩm', 'Thiên phẩm', 'Tiên phẩm'];

// Chỉ số theo phẩm (index 0 = ★1 ... index 4 = ★5)
// tam  -> tuvi: % tu vi nhận thêm khi tu luyện
// cong -> atk:  điểm công kích cộng thêm
// thu  -> def:  % phòng thủ cộng thêm
export const BONUS_KEY = { tam: 'tuvi', cong: 'atk', thu: 'def' };
export const BONUS = {
  tam:  [5, 10, 18, 30, 50],
  cong: [8, 20, 50, 110, 240],
  thu:  [3, 6, 10, 15, 22],
};
export const BONUS_LABEL = { tuvi: 'Tu vi', atk: 'Công kích', def: 'Phòng thủ' };

// Tên công pháp (chép theo chữ trên icon). Mỗi mảng gồm 5 tên, từ ★1 đến ★5.
const NAMES = {
  kim: {
    tam:  ['Kim Cương Dưỡng Khí Quyết', 'Canh Kim Tụ Thần Pháp', 'Bạch Hổ Luyện Kim Kinh', 'Thái Bạch Kim Tinh Điển', 'Hỗn Nguyên Kim Thân Tiên Kinh'],
    cong: ['Phá Kim Chỉ', 'Liệt Kim Trảm', 'Ngự Kiếm Thiên Lý Quyết', 'Vạn Kiếm Quy Tông', 'Tru Tiên Kiếm Trận'],
    thu:  ['Thiết Bố Sam', 'Kim Chung Tráo', 'Bất Hoại Kim Thân', 'Kim Giáp Thiên Thần Thuật', 'Vạn Kiếp Bất Diệt Kim Thân'],
  },
  moc: {
    tam:  ['Xuân Hồi Dưỡng Khí Quyết', 'Thanh Mộc Trường Sinh Công', 'Cửu Diệp Linh Chi Kinh', 'Thái Ất Mộc Linh Điển', 'Tạo Hóa Sinh Cơ Tiên Kinh'],
    cong: ['Mộc Thích Thuật', 'Thanh Đằng Triền Phược', 'Vạn Mộc Hóa Long Quyết', 'Thiên Địa Cổ Thụ Chú', 'Thế Giới Thụ Phán Phạt'],
    thu:  ['Mộc Giáp Thuật', 'Hồi Xuân Thuật', 'Cổ Thụ Hộ Thể', 'Bất Tử Thụ Tâm Pháp', 'Sinh Mệnh Chi Thụ Tiên Thể'],
  },
  thuy: {
    tam:  ['Thanh Tuyền Dẫn Khí Quyết', 'Huyền Thủy Tụ Linh Công', 'Bích Hải Triều Sinh Kinh', 'Thái Âm Thủy Tinh Điển', 'Thiên Hải Nhược Thủy Tiên Kinh'],
    cong: ['Thủy Tiễn Thuật', 'Liên Hoàn Thủy Long', 'Đảo Hải Phiên Giang', 'Cửu Thiên Ngân Hà Quyết', 'Nhược Thủy Diệt Thế Ba'],
    thu:  ['Thủy Mạc Hộ Thân', 'Lưu Vân Thủy Bộ', 'Huyền Quy Thủy Giáp', 'Thủy Nguyệt Kính Hoa Thuật', 'Vô Hình Đạo Thủy Thể'],
  },
  hoa: {
    tam:  ['Xích Viêm Dưỡng Khí Quyết', 'Liệt Dương Tôi Luyện Công', 'Chu Tước Niết Bàn Kinh', 'Thái Dương Chân Hỏa Điển', 'Tam Muội Thiên Hỏa Tiên Kinh'],
    cong: ['Hỏa Cầu Thuật', 'Phần Thiên Chưởng', 'Xích Viêm Phi Long', 'Hỗn Độn Nghiệp Hỏa', 'Tam Muội Chân Hỏa Diệt Thế'],
    thu:  ['Hỏa Giáp Thuật', 'Viêm Dục Độn', 'Chu Tước Hộ Thể', 'Bất Tử Phượng Hoàng Thân', 'Niết Bàn Trùng Sinh Thể'],
  },
  tho: {
    tam:  ['Hậu Thổ Ngưng Khí Quyết', 'Huyền Hoàng Tụ Địa Công', 'Thái Sơn Trấn Nhạc Kinh', 'Địa Mẫu Nguyên Linh Điển', 'Tức Nhưỡng Tạo Hóa Tiên Kinh'],
    cong: ['Thạch Mâu Thuật', 'Địa Liệt Trảm', 'Sơn Hà Áp Đỉnh', 'Ngũ Hành Sơn Trấn Ma', 'Bất Chu Sơn Hủy Thiên Kích'],
    thu:  ['Nham Giáp Thuật', 'Thổ Độn Thuật', 'Huyền Vũ Trọng Giáp', 'Địa Long Bất Động Thân', 'Tức Nhưỡng Vạn Nhân Thành'],
  },
  loi: {
    tam:  ['Dẫn Lôi Nhập Thể Quyết', 'Tử Điện Luyện Thần Công', 'Cửu Tiêu Lôi Đình Kinh', 'Thái Thanh Thần Lôi Điển', 'Hỗn Nguyên Lôi Đế Tiên Kinh'],
    cong: ['Thiên Lôi Chỉ', 'Ngũ Lôi Chính Pháp', 'Tử Tiêu Thần Lôi', 'Cửu Thiên Diệt Thế Lôi Kiếp', 'Lôi Đế Chấp Pháp'],
    thu:  ['Lôi Quang Hộ Thể', 'Điện Quang Thần Hành', 'Lôi Giáp Chiến Thần', 'Lôi Linh Bất Hoại Thể', 'Lôi Kiếp Dung Thân'],
  },
  phong: {
    tam:  ['Thanh Phong Dưỡng Khí Quyết', 'Phiêu Miểu Tụ Phong Công', 'Cửu Thiên Cương Phong Kinh', 'Thái Hư Ngự Phong Điển', 'Tiêu Dao Thái Vô Tiên Kinh'],
    cong: ['Phong Nhẫn Thuật', 'Toái Không Phong Trảm', 'Long Quyển Phong Bạo', 'Thiên Phong Diệt Địa', 'Cương Phong Thiên Ngoại Phá'],
    thu:  ['Khinh Thân Thuật', 'Phi Vân Bộ', 'Phiêu Miểu Huyễn Ảnh Bộ', 'Súc Địa Thành Thốn', 'Tiêu Dao Du Thái Hư'],
  },
  bang: {
    tam:  ['Hàn Sương Dưỡng Khí Quyết', 'Huyền Băng Tĩnh Tâm Công', 'Tuyết Sơn Ngưng Hàn Kinh', 'Thái Âm Băng Phách Điển', 'Cực Hàn Vô Cực Tiên Kinh'],
    cong: ['Băng Trụy Thuật', 'Hàn Băng Chưởng', 'Tuyết Phong Thiên Lý', 'Cửu U Huyền Băng Phong', 'Vĩnh Đông Tuyệt Giới'],
    thu:  ['Băng Giáp Thuật', 'Hàn Thiên Trảo', 'Huyền Băng Ngọc Thể', 'Băng Phách Bất Diệt Thân', 'Vạn Cổ Băng Tâm Thể'],
  },
  quang: {
    tam:  ['Huỳnh Quang Dưỡng Khí Quyết', 'Thanh Tịnh Linh Quang Công', 'Phật Quang Phổ Chiếu Kinh', 'Thái Dương Thánh Quang Điển', 'Vô Lượng Quang Minh Tiên Kinh'],
    cong: ['Quang Trảm Thuật', 'Tịch Tà Thần Quang', 'Thánh Quang Phán Quyết', 'Nhật Luân Thiên Phạt', 'Khai Thiên Tích Địa Quang'],
    thu:  ['Quang Tráo Thuật', 'Tịnh Hóa Thuật', 'Kim Quang Hộ Thể', 'Thánh Linh Bất Diệt Thân', 'Quang Minh Tiên Thể'],
  },
  am: {
    tam:  ['U Minh Dưỡng Khí Quyết', 'Hắc Ám Ngưng Hồn Công', 'Cửu U Luyện Hồn Kinh', 'Thái Âm U Tinh Điển', 'Vô Gián Hắc Ám Tiên Kinh'],
    cong: ['Ám Ảnh Thứ', 'Phệ Hồn Thuật', 'Cửu U Quỷ Trảo', 'Hắc Ám Hồn Thiên', 'Vĩnh Dạ Diệt Thế'],
    thu:  ['Ẩn Thân Thuật', 'Ảnh Độn Thuật', 'U Minh Hộ Thân', 'Quỷ Thần Bất Diệt Thân', 'Vô Hình Hư Vô Thể'],
  },
};

// 10 công pháp đặc biệt (hàng cuối của ảnh). Chỉ số tự đặt, sửa thoải mái.
const SPECIAL = [
  { id: 'ma',    name: 'Thôn Thiên Ma Công',     tier: 4, bonus: { atk: 60, tuvi: 15 } },
  { id: 'que',   name: 'Đại Diễn Thiên Cơ Thuật', tier: 4, bonus: { tuvi: 20 } },
  { id: 'luan',  name: 'Luân Hồi Chuyển Sinh Kinh', tier: 5, bonus: { tuvi: 35, def: 10 } },
  { id: 'lien',  name: 'Hỗn Độn Thanh Liên Công', tier: 5, bonus: { tuvi: 40, atk: 100 } },
  { id: 'the',   name: 'Bát Cửu Huyền Công',     tier: 3, bonus: { def: 12 } },
  { id: 'tinh',  name: 'Thái Thượng Vong Tình Quyết', tier: 4, bonus: { tuvi: 12 } },
  { id: 'huyet', name: 'Huyết Hải Ma Kinh',      tier: 4, bonus: { atk: 80 } },
  { id: 'co',    name: 'Vạn Cổ Độc Kinh',        tier: 3, bonus: { atk: 40 } },
  { id: 'dao',   name: 'Âm Dương Đại Đạo Quyết', tier: 5, bonus: { tuvi: 45, atk: 150, def: 12 } },
  { id: 'kiem',  name: 'Kiếm Tâm Thông Minh Quyết', tier: 4, bonus: { atk: 120 } },
];

export const IMG_DIR = 'img/congphap/';
export const iconOf = (id) => `${IMG_DIR}${id}.png`;

export function bonusText(b) {
  return Object.keys(b).map((k) => `${BONUS_LABEL[k]} +${b[k]}${k === 'atk' ? '' : '%'}`).join(', ');
}

export const CONGPHAP = [];
for (const elem of ELEM_ORDER) {
  for (const type of TYPES) {
    NAMES[elem][type].forEach((name, i) => {
      const tier = i + 1, id = `${elem}_${type}_${tier}`;
      const bonus = { [BONUS_KEY[type]]: BONUS[type][i] };
      CONGPHAP.push({
        id, name, elem, type, tier, img: iconOf(id), bonus,
        desc: `${ELEM_NAME[elem]} hệ · ${TYPE_NAME[type]} · ${TIER_NAME[tier]}. ${bonusText(bonus)}.`,
      });
    });
  }
}
for (const s of SPECIAL) {
  const id = `dacbiet_${s.id}`;
  CONGPHAP.push({
    id, name: s.name, elem: 'dacbiet', type: 'dacbiet', tier: s.tier, img: iconOf(id), bonus: s.bonus,
    desc: `${TYPE_NAME.dacbiet} · ${TIER_NAME[s.tier]}. ${bonusText(s.bonus)}.`,
  });
}

export const CONGPHAP_BY_ID = Object.fromEntries(CONGPHAP.map((c) => [c.id, c]));
export const congPhapOf = (id) => CONGPHAP_BY_ID[id];
// Lọc theo hệ / loại / phẩm, ví dụ filterCongPhap({ elem: 'hoa', type: 'cong' })
export const filterCongPhap = (f = {}) =>
  CONGPHAP.filter((c) => (!f.elem || c.elem === f.elem) && (!f.type || c.type === f.type) && (!f.tier || c.tier === f.tier));
