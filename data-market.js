// DỮ LIỆU: chợ búa. Chỉnh giá, tỉ lệ, lịch đấu giá ở đây; logic ở systems-market.js.
// Giá hàng = base x 3^cảnh giới x biến động tuần x hệ số nơi bán (cùng cách tính với luyện phù ở systems-arts.js).

// buy = hệ số khi MUA ở đó, sell = hệ số khi BÁN ở đó, techSell = hệ số khi bán công pháp (so với giá Tàng Kinh Các)
// days = số ngày đi đường mỗi lần vào, goods = món có giao dịch (null = tất cả)
export const VENUES = {
  lang:   { id: 'lang',   name: 'Làng',      icon: '🏘️', days: 0, buy: 1.15, sell: 0.55, techSell: 0,
            goods: ['herb', 'ore', 'hoi'],
            desc: 'Làng nhỏ ven núi. Không mất ngày đi đường, chỉ thu mua và bán đồ thường, giá thấp.' },
  thanh:  { id: 'thanh',  name: 'Trấn thành', icon: '🏙️', days: 1, buy: 1.0,  sell: 0.8,  techSell: 0.4,
            goods: null,
            desc: 'Phố xá đông đúc, đủ loại hàng, giá công bằng. Đi đường mất 1 ngày.' },
  choden: { id: 'choden', name: 'Chợ đen',    icon: '🕶️', days: 1, buy: 1.4,  sell: 1.1,  techSell: 0.55,
            goods: null,
            desc: 'Thu mua giá cao, bán công pháp hiếm giá hời nhưng có hàng giả, và dễ bị cướp trên đường.' },
};

// Giá gốc linh thảo lấy từ HERB_PRICE (data-items.js)
export const ORE_BASE = 15;
// Tên và giá gốc đan dược (khóa trùng state.pills). Sửa cho khớp data-items.js nếu tên khác.
export const PILLS = {
  hoi: { name: 'Hồi đan',      base: 25 },
  tu:  { name: 'Tụ khí đan',   base: 60 },
  co:  { name: 'Cơ duyên đan', base: 150 },
};

export const PRICE_SWING = 0.2;   // giá mỗi món dao động ±20% theo tuần
export const ROB_BASE = 0.12;     // xác suất bị cướp khi vào chợ đen (giảm theo thần thức)
export const ROB_LOSS = 0.1;      // mất bao nhiêu phần linh thạch khi bị cướp
export const FAKE_CHANCE = 0.12;  // xác suất công pháp chợ đen là hàng giả
export const BM_ITEMS = 6;        // số công pháp chợ đen mỗi tuần

export const AUC_EVERY = 15;      // cứ bao nhiêu ngày có một phiên đấu giá
export const AUC_OPEN = 3;        // phiên mở cửa mấy ngày
export const AUC_FEE = 0.1;       // phí ký gửi
export const AUC_LOTS = 5;        // số lô mỗi phiên (3 công pháp + 2 vật phẩm)

export const CONTRIB_PER_VALUE = 0.2;   // cống hiến vật phẩm: 1 cống hiến / 5 thạch giá trị
export const CONTRIB_PER_STONE = 0.125; // quyên góp linh thạch: 1 cống hiến / 8 thạch
export const SECT_EXCHANGE = 0.25;      // đổi đồ: cống hiến = giá / 4
export const BIG_DONATE = 5000;         // quyên góp từ ngần này x 3^cảnh giới thạch thì được khí vận (luck)
