// DỮ LIỆU: cảnh giới và yêu thú. Muốn thêm yêu thú: thêm 1 dòng vào monsters.
// Yêu thú xếp từ yếu đến mạnh; tầng càng cao càng gặp yêu thú mạnh.
export const REALMS = [
  { name: 'Luyện Khí', expBase: 120, monsters: [
    { name: 'Sói Hoang',  hp: 40, atk: 8,  exp: 12, stone: 5 },
    { name: 'Xà Độc',     hp: 55, atk: 11, exp: 18, stone: 8 },
    { name: 'Hổ Núi',     hp: 80, atk: 14, exp: 28, stone: 14 } ] },
  { name: 'Trúc Cơ', expBase: 600, monsters: [
    { name: 'Hắc Báo Yêu',   hp: 250, atk: 38, exp: 60,  stone: 15 },
    { name: 'Thạch Giáp Quy', hp: 350, atk: 30, exp: 90,  stone: 25 },
    { name: 'Phong Lang',     hp: 300, atk: 46, exp: 140, stone: 40 } ] },
  { name: 'Kim Đan', expBase: 3000, monsters: [
    { name: 'Hỏa Giao',    hp: 900,  atk: 80, exp: 300, stone: 45 },
    { name: 'Băng Phượng', hp: 1200, atk: 70, exp: 450, stone: 75 },
    { name: 'Lôi Hổ',      hp: 1000, atk: 95, exp: 700, stone: 120 } ] },
  { name: 'Nguyên Anh', expBase: 15000, monsters: [
    { name: 'Huyết Mãng',  hp: 2500, atk: 150, exp: 1500, stone: 135 },
    { name: 'Cửu Vĩ Hồ',   hp: 3200, atk: 130, exp: 2250, stone: 225 },
    { name: 'Hắc Long',    hp: 2800, atk: 170, exp: 3500, stone: 360 } ] },
  { name: 'Hóa Thần', expBase: 75000, monsters: [
    { name: 'Ma Viên',       hp: 7000, atk: 230, exp: 7500,  stone: 400 },
    { name: 'Thiên Kiếp Điểu', hp: 8500, atk: 210, exp: 11000, stone: 700 },
    { name: 'Hư Không Thú',  hp: 7500, atk: 260, exp: 17000, stone: 1100 } ] },
];

// Tu vi cần để lên tầng kế tiếp (tối đa 9 tầng mỗi cảnh giới).
export function expNeed(realm, stage) {
  return Math.floor(REALMS[realm].expBase * (1 + (stage - 1) * 0.35));
}
