// DỮ LIỆU: công pháp, chia theo CHỦNG TỘC (Nhân / Yêu / Ma) và LINH CĂN (Ngũ linh / Chân linh / Thiên linh / Biến dị).
//   - Nhân  : 10 hệ x 3 loại x 5 phẩm = 150 (id cũ giữ nguyên, ví dụ kim_tam_1, nên bản lưu cũ vẫn chạy)
//   - Yêu   : 150 cái, id dạng yeu_kim_tam_1  (phòng thủ cao, tu vi thấp hơn)
//   - Ma    : 150 cái, id dạng ma_kim_tam_1   (công cao, tu vi cao, phòng thủ thấp)
//   - Căn pháp: 4 linh căn x 3 loại x 5 phẩm = 60, id dạng can_thien_cong_3 (chỉ dùng được khi đúng linh căn)
//   - Đặc biệt: 10 cái (chung cho mọi tộc, riêng Ma Công / Huyết Hải Ma Kinh thuộc Ma, Vạn Cổ Độc Kinh thuộc Yêu)
// Muốn đổi tên, chỉnh chỉ số hay thêm công pháp: sửa các bảng NAMES / BONUS / SPECIAL bên dưới, phần dưới tự dựng lại.
// Icon nằm ở img/congphap/<id>.png, ví dụ img/congphap/kim_tam_1.png.

export const ELEM_ORDER = ['kim', 'moc', 'thuy', 'hoa', 'tho', 'loi', 'phong', 'bang', 'quang', 'am'];
export const ELEM_NAME = {
  kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ',
  loi: 'Lôi', phong: 'Phong', bang: 'Băng', quang: 'Quang', am: 'Ám', dacbiet: 'Đặc biệt', can: 'Căn pháp',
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

// ---- 8 Ô TRANG BỊ: 4 ô đầu mở sẵn (giữ key cũ để bản lưu cũ chạy), 4 ô phụ mở dần theo cảnh giới ----
// unlock = chỉ số cảnh giới cần đạt (0 = Luyện Khí). Nếu game có ít cảnh giới hơn thì ô tự mở ở cảnh giới cuối.
export const SLOT_DEFS = [
  { id: 'tam',      type: 'tam',     label: 'Tâm pháp',        unlock: 0 },
  { id: 'cong',     type: 'cong',    label: 'Công pháp',       unlock: 0 },
  { id: 'thu',      type: 'thu',     label: 'Thủ pháp',        unlock: 0 },
  { id: 'dacbiet',  type: 'dacbiet', label: 'Đặc biệt',        unlock: 0 },
  { id: 'tam2',     type: 'tam',     label: 'Tâm pháp phụ',    unlock: 1 },
  { id: 'cong2',    type: 'cong',    label: 'Công pháp phụ',   unlock: 2 },
  { id: 'thu2',     type: 'thu',     label: 'Thủ pháp phụ',    unlock: 3 },
  { id: 'dacbiet2', type: 'dacbiet', label: 'Đặc biệt phụ',    unlock: 4 },
];

// ---- CHỦNG TỘC ----
export const RACES = ['nhan', 'yeu', 'ma'];
// Tỉ lệ random chủng tộc khi tạo nhân vật / trắc lại / luân hồi (w càng cao càng dễ ra)
export const RACE_ROLL = [{ id: 'nhan', w: 70 }, { id: 'yeu', w: 18 }, { id: 'ma', w: 12 }];
export const RACE_NAME = { nhan: 'Nhân tộc', yeu: 'Yêu tộc', ma: 'Ma tộc', chung: 'Chung' };
export const RACE_ICON = { nhan: '🧑', yeu: '🐺', ma: '👹', chung: '🌟' };
// Hệ số chỉ số gốc của công pháp theo tộc (đã tính sẵn vào bonus lúc dựng bảng)
export const RACE_MUL = {
  nhan: { tuvi: 1,   atk: 1,    def: 1 },
  yeu:  { tuvi: 0.9, atk: 1.1,  def: 1.3 },
  ma:   { tuvi: 1.2, atk: 1.25, def: 0.8 },
};
// Dùng công pháp khác tộc với mình: chỉ nhận bấy nhiêu phần chỉ số
export const CROSS_RACE_MUL = 0.5;

// Tên công pháp Yêu / Ma (dùng chung cho cả 10 hệ, hậu tố là tên hệ)
const RACE_TPL = {
  yeu: {
    tam:  ['Yêu Nguyên Dưỡng Khí Quyết', 'Huyết Mạch Thức Tỉnh Công', 'Bản Mệnh Yêu Đan Kinh', 'Vạn Yêu Triều Bái Điển', 'Thái Cổ Yêu Hoàng Tiên Kinh'],
    cong: ['Yêu Trảo Thuật', 'Phệ Huyết Liệp Sát', 'Bách Thú Cuồng Bạo Quyết', 'Yêu Vương Phá Thiên', 'Thái Cổ Hung Thú Diệt Thế'],
    thu:  ['Yêu Lân Hộ Thể', 'Cốt Giáp Thuật', 'Huyền Vũ Yêu Giáp', 'Yêu Hoàng Bất Diệt Thân', 'Thái Cổ Thần Thú Thể'],
  },
  ma: {
    tam:  ['Ma Khí Dưỡng Nguyên Quyết', 'Huyết Luyện Ma Công', 'Cửu U Ma Tâm Kinh', 'Thiên Ma Thôn Nguyên Điển', 'Hỗn Độn Ma Tôn Tiên Kinh'],
    cong: ['Ma Trảo Thuật', 'Huyết Ma Trảm', 'Thiên Ma Loạn Vũ', 'Ma Tôn Diệt Thế Quyết', 'Hỗn Độn Ma Thần Chấn'],
    thu:  ['Ma Khí Hộ Thể', 'Huyết Ma Giáp', 'Thiên Ma Bất Hoại Thân', 'Ma Tôn Kim Thân', 'Hỗn Độn Ma Thần Thể'],
  },
};

// ---- LINH CĂN: 4 loại, mỗi loại có bộ công pháp riêng (căn pháp) ----
// mul = hệ số chỉ số của căn pháp; priceMul = hệ số giá.
// Ngũ linh tu chậm nên căn pháp bù mạnh vào tu vi; Thiên linh thiên về công kích; Biến dị đều và mạnh nhất.
export const ROOT_CLASSES = {
  ngu:    { name: 'Ngũ Linh Căn',    mul: { tuvi: 1.6, atk: 1,   def: 1 },   priceMul: 1,
            desc: 'Ngũ hành tạp loạn, tu chậm nhưng căn pháp bù mạnh vào tu vi.' },
  chan:   { name: 'Chân Linh Căn',   mul: { tuvi: 1.2, atk: 1.2, def: 1.2 }, priceMul: 1,
            desc: 'Song hoặc tam linh hợp nhất, căn pháp cân bằng.' },
  thien:  { name: 'Thiên Linh Căn',  mul: { tuvi: 1.1, atk: 1.5, def: 1.1 }, priceMul: 1.5,
            desc: 'Đơn linh căn thuần túy, căn pháp thiên về công kích.' },
  bienDi: { name: 'Biến Dị Linh Căn', mul: { tuvi: 1.3, atk: 1.3, def: 1.3 }, priceMul: 2,
            desc: 'Linh căn dị biến (Băng, Lôi, Phong...), căn pháp mạnh toàn diện.' },
};
export const ROOT_ORDER = ['ngu', 'chan', 'thien', 'bienDi'];

// Phân loại linh căn của nhân vật. Ưu tiên trường `cls` nếu data-char.js có khai báo
// ('ngu' | 'chan' | 'thien' | 'bienDi'), nếu không thì đoán theo id/tên.
export function rootClassOf(lc) {
  if (!lc) return 'ngu';
  if (lc.cls && ROOT_CLASSES[lc.cls]) return lc.cls;
  const t = `${lc.id || ''} ${lc.name || ''}`.toLowerCase();
  if (/biến dị|bien di|biendi|bien_di/.test(t)) return 'bienDi';
  if (/thiên|thien/.test(t)) return 'thien';
  if (/chân|chan/.test(t)) return 'chan';
  return 'ngu';
}

const ROOT_NAMES = {
  ngu: {
    tam:  ['Ngũ Hành Tạp Khí Quyết', 'Ngũ Hành Điều Hòa Công', 'Ngũ Hành Tương Sinh Kinh', 'Ngũ Hành Quy Nhất Điển', 'Hỗn Nguyên Ngũ Hành Tiên Kinh'],
    cong: ['Ngũ Hành Chưởng', 'Ngũ Hành Liên Châu', 'Ngũ Hành Tương Khắc Quyết', 'Ngũ Hành Sơn Hà Ấn', 'Ngũ Hành Diệt Thế Luân'],
    thu:  ['Ngũ Hành Hộ Thể', 'Ngũ Hành Luân Chuyển Thuẫn', 'Ngũ Hành Tuần Hoàn Giáp', 'Ngũ Hành Bất Diệt Thân', 'Ngũ Hành Hỗn Nguyên Thể'],
  },
  chan: {
    tam:  ['Chân Nguyên Dưỡng Khí Quyết', 'Song Linh Hợp Nhất Công', 'Chân Linh Ngưng Tụ Kinh', 'Chân Linh Thuần Thể Điển', 'Thái Thượng Chân Linh Tiên Kinh'],
    cong: ['Chân Nguyên Chỉ', 'Song Linh Hợp Kích', 'Chân Linh Thần Chưởng', 'Chân Linh Phá Thiên Quyết', 'Chân Linh Chấn Thế Ấn'],
    thu:  ['Chân Nguyên Hộ Thể', 'Song Linh Hộ Tráo', 'Chân Linh Kim Thân', 'Chân Linh Bất Động Thể', 'Chân Linh Vạn Pháp Bất Xâm'],
  },
  thien: {
    tam:  ['Thiên Linh Dẫn Khí Quyết', 'Thuần Linh Tụ Thần Công', 'Thiên Linh Quán Đỉnh Kinh', 'Thiên Địa Cộng Minh Điển', 'Thiên Đạo Thân Hòa Tiên Kinh'],
    cong: ['Thiên Linh Chỉ', 'Thuần Linh Trảm', 'Thiên Linh Phá Không Quyết', 'Thiên Uy Thần Kích', 'Thiên Đạo Tru Diệt'],
    thu:  ['Thiên Linh Hộ Thể', 'Thuần Linh Thanh Tráo', 'Thiên Linh Bảo Thể', 'Thiên Đạo Bất Hủ Thân', 'Thiên Đạo Chí Tôn Thể'],
  },
  bienDi: {
    tam:  ['Dị Linh Dưỡng Khí Quyết', 'Biến Dị Dung Linh Công', 'Dị Căn Tạo Hóa Kinh', 'Hỗn Độn Dị Biến Điển', 'Vô Cực Dị Biến Tiên Kinh'],
    cong: ['Dị Biến Chỉ', 'Dị Linh Phệ Thuật', 'Biến Dị Thần Thông', 'Dị Biến Diệt Pháp', 'Hỗn Độn Dị Biến Diệt Thế'],
    thu:  ['Dị Biến Hộ Thân', 'Dị Linh Biến Ảo Bộ', 'Biến Dị Thích Ứng Giáp', 'Dị Biến Bất Diệt Thể', 'Hỗn Độn Dị Biến Thân'],
  },
};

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
  { id: 'ma', race: 'ma',    name: 'Thôn Thiên Ma Công',     tier: 4, bonus: { atk: 60, tuvi: 15 } },
  { id: 'que',   name: 'Đại Diễn Thiên Cơ Thuật', tier: 4, bonus: { tuvi: 20 } },
  { id: 'luan',  name: 'Luân Hồi Chuyển Sinh Kinh', tier: 5, bonus: { tuvi: 35, def: 10 } },
  { id: 'lien',  name: 'Hỗn Độn Thanh Liên Công', tier: 5, bonus: { tuvi: 40, atk: 100 } },
  { id: 'the',   name: 'Bát Cửu Huyền Công',     tier: 3, bonus: { def: 12 } },
  { id: 'tinh',  name: 'Thái Thượng Vong Tình Quyết', tier: 4, bonus: { tuvi: 12 } },
  { id: 'huyet', race: 'ma', name: 'Huyết Hải Ma Kinh',      tier: 4, bonus: { atk: 80 } },
  { id: 'co', race: 'yeu',    name: 'Vạn Cổ Độc Kinh',        tier: 3, bonus: { atk: 40 } },
  { id: 'dao',   name: 'Âm Dương Đại Đạo Quyết', tier: 5, bonus: { tuvi: 45, atk: 150, def: 12 } },
  { id: 'kiem',  name: 'Kiếm Tâm Thông Minh Quyết', tier: 4, bonus: { atk: 120 } },
];

export const IMG_DIR = 'img/congphap/';
export const iconOf = (id) => `${IMG_DIR}${id}.png`;
// Yêu / Ma / Căn pháp chưa có icon riêng thì tạm dùng icon Nhân cùng hệ, loại, phẩm (căn pháp dùng icon đặc biệt)
export const fallbackIconOf = (c) => iconOf(c.base || 'dacbiet_dao');

export function bonusText(b) {
  return Object.keys(b).map((k) => `${BONUS_LABEL[k]} +${b[k]}${k === 'atk' ? '' : '%'}`).join(', ');
}

const scale = (base, mul) => Object.fromEntries(
  Object.entries(base).map(([k, v]) => [k, Math.max(1, Math.round(v * (mul[k] ?? 1)))]));

export const CONGPHAP = [];
// Nhân / Yêu / Ma x 10 hệ x 3 loại x 5 phẩm
for (const elem of ELEM_ORDER) {
  for (const type of TYPES) {
    for (const race of RACES) {
      const names = race === 'nhan'
        ? NAMES[elem][type]
        : RACE_TPL[race][type].map((n) => `${n} (${ELEM_NAME[elem]})`);
      names.forEach((name, i) => {
        const tier = i + 1, base = `${elem}_${type}_${tier}`;
        const id = race === 'nhan' ? base : `${race}_${base}`;
        const bonus = scale({ [BONUS_KEY[type]]: BONUS[type][i] }, RACE_MUL[race]);
        CONGPHAP.push({
          id, name, elem, type, tier, race, root: null, base, img: iconOf(id), bonus,
          desc: `${RACE_NAME[race]} · ${ELEM_NAME[elem]} hệ · ${TYPE_NAME[type]} · ${TIER_NAME[tier]}. ${bonusText(bonus)}.`,
        });
      });
    }
  }
}
// Căn pháp theo linh căn
for (const root of ROOT_ORDER) {
  for (const type of TYPES) {
    ROOT_NAMES[root][type].forEach((name, i) => {
      const tier = i + 1, id = `can_${root}_${type}_${tier}`;
      const bonus = scale({ [BONUS_KEY[type]]: BONUS[type][i] }, ROOT_CLASSES[root].mul);
      CONGPHAP.push({
        id, name, elem: 'can', type, tier, race: 'chung', root, base: null, img: iconOf(id), bonus,
        desc: `${ROOT_CLASSES[root].name} · ${TYPE_NAME[type]} · ${TIER_NAME[tier]}. ${bonusText(bonus)}.`,
      });
    });
  }
}
// Đặc biệt
for (const s of SPECIAL) {
  const id = `dacbiet_${s.id}`, race = s.race || 'chung';
  CONGPHAP.push({
    id, name: s.name, elem: 'dacbiet', type: 'dacbiet', tier: s.tier, race, root: null, base: null,
    img: iconOf(id), bonus: s.bonus,
    desc: `${TYPE_NAME.dacbiet} · ${RACE_NAME[race]} · ${TIER_NAME[s.tier]}. ${bonusText(s.bonus)}.`,
  });
}

export const CONGPHAP_BY_ID = Object.fromEntries(CONGPHAP.map((c) => [c.id, c]));
export const congPhapOf = (id) => CONGPHAP_BY_ID[id];

// Công pháp khác tộc với người chơi (công pháp "chung" không bao giờ bị tính là khác tộc)
export const isCrossRace = (c, race) => !!c.race && c.race !== 'chung' && c.race !== race;
// Chỉ số thực nhận của công pháp c khi người chơi thuộc tộc `race`
export const effBonus = (c, race = 'nhan') => (isCrossRace(c, race) ? scale(c.bonus, { tuvi: CROSS_RACE_MUL, atk: CROSS_RACE_MUL, def: CROSS_RACE_MUL }) : c.bonus);

// Lọc theo tộc / hệ / loại / phẩm / linh căn, ví dụ filterCongPhap({ race: 'ma', type: 'cong' })
export const filterCongPhap = (f = {}) =>
  CONGPHAP.filter((c) => (!f.race || c.race === f.race) && (!f.elem || c.elem === f.elem) &&
    (!f.type || c.type === f.type) && (!f.tier || c.tier === f.tier) && (!f.root || c.root === f.root));
