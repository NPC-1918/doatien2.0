// DỮ LIỆU: căn cơ nhân vật. w = độ hay gặp (số lớn gặp nhiều).
export const LINH_CAN = [
  { id: 'thien', w: 3,  name: 'Thiên Linh Căn',   speed: 1.8, brk: 0.10 },
  { id: 'di',    w: 7,  name: 'Dị Linh Căn (Lôi)', speed: 1.5, brk: 0.05, atk: 1.1 },
  { id: 'song',  w: 20, name: 'Song Linh Căn',    speed: 1.25, brk: 0.03 },
  { id: 'tam',   w: 35, name: 'Tam Linh Căn',     speed: 1.0 },
  { id: 'tu',    w: 22, name: 'Tứ Linh Căn',      speed: 0.85 },
  { id: 'ngu',   w: 13, name: 'Ngũ Hành Tạp Căn', speed: 0.7 },
];
// atk / hp / def / speed = hệ số nhân; antiWeather = không bị thời tiết bào máu
export const THE_CHAT = [
  { id: 'pham',  w: 50, name: 'Phàm Thể',      desc: 'Không có gì đặc biệt.' },
  { id: 'kiem',  w: 12, name: 'Kiếm Thể',      desc: 'Công kích +15%.', atk: 1.15 },
  { id: 'ba',    w: 12, name: 'Bá Thể',        desc: 'HP +25%, phòng ngự +10%.', hp: 1.25, def: 1.1 },
  { id: 'linh',  w: 10, name: 'Tiên Linh Thể', desc: 'Tốc độ tu luyện +20%.', speed: 1.2 },
  { id: 'doc',   w: 10, name: 'Vạn Độc Thể',   desc: 'Thời tiết không bào mòn HP.', antiWeather: true },
];
// start = cộng vào hành trang lúc khởi đầu; stat = cộng vào chỉ số bản thân
export const XUAT_THAN = [
  { id: 'nong',  w: 3, name: 'Nông Gia',         desc: 'Linh thảo +6, khí huyết +1.', start: { herb: 6 }, stat: { khihuyet: 1 } },
  { id: 'thuong',w: 2, name: 'Thương Hộ',        desc: 'Linh thạch +120.', start: { stone: 120 } },
  { id: 'tuong', w: 2, name: 'Tướng Môn',        desc: 'Khoáng thạch +6, căn cốt +1.', start: { ore: 6 }, stat: { cancot: 1 } },
  { id: 'tong',  w: 2, name: 'Đệ Tử Tông Môn',   desc: 'Cống hiến +25.', start: { contrib: 25 } },
  { id: 'co',    w: 1, name: 'Cô Nhi',           desc: 'Khí vận +3.', stat: { khivan: 3 } },
];
export const STATS = {
  cancot:   { name: 'Căn cốt',  desc: 'tốc độ tu luyện, đột phá' },
  khihuyet: { name: 'Khí huyết', desc: 'HP tối đa, hồi phục' },
  khivan:   { name: 'Khí vận',  desc: 'ngộ đạo, cơ duyên, đột phá' },
  thanthuc: { name: 'Thần thức', desc: 'né đòn, giữ tâm cảnh, lục nghệ, chống tâm ma' },
};
