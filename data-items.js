// DỮ LIỆU: đan dược, bùa, pháp kiếm.
export const PILLS = {
  hoi: { name: 'Hồi Khí Đan',  desc: 'Hồi 40% máu tối đa',              herb: 2 },
  tu:  { name: 'Tụ Linh Đan',  desc: 'Nhận tu vi bằng 3 tuần tu luyện', herb: 3 },
  co:  { name: 'Phá Cảnh Đan', desc: '+25% khi đột phá cảnh giới',      herb: 5 },
};
// Bùa: herb = linh thảo, stone = linh thạch gốc (nhân 3 mỗi cảnh giới)
export const TALISMANS = {
  ward: { name: 'Hộ Thân Phù',   desc: 'Giảm 60% sát thương 1 lượt',  herb: 1, stone: 5 },
  fire: { name: 'Hỏa Diễm Phù',  desc: 'Gây sát thương gấp 3 ngay',   herb: 1, stone: 8 },
};
export const HERB_PRICE = 6; // giá gốc 1 linh thảo, nhân 3 mỗi cảnh giới
// Pháp kiếm rèn bằng khoáng thạch (ore) + linh thạch (stone)
export const SWORDS = [
  { name: 'Phàm Thiết Kiếm',   atk: 0,   ore: 0,   stone: 0 },
  { name: 'Thanh Phong Kiếm',  atk: 10,  ore: 5,   stone: 30 },
  { name: 'Xích Diễm Kiếm',    atk: 40,  ore: 15,  stone: 200 },
  { name: 'Huyết Nguyệt Kiếm', atk: 120, ore: 40,  stone: 1500 },
  { name: 'Thiên Tru Kiếm',    atk: 300, ore: 100, stone: 10000 },
];
