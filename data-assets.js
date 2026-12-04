// DỮ LIỆU: ảnh nền. Tất cả ảnh nằm trong thư mục img/
// Muốn đổi ảnh: up ảnh mới cùng tên vào img/ đè lên, hoặc sửa tên file ở đây.
export const IMAGES = {
  tuluyen_nam: 'img/bg-dong-phu-nam.jpg',   // động phủ + nhân vật nam
  tuluyen_nu:  'img/bg-dong-phu-nu.jpg',    // động phủ + nhân vật nữ
  lichluyen:   'img/bg-chien-truong.jpg',   // chiến trường
  tongmon:     'img/bg-tong-mon.jpg',       // tông môn
  lucnghe:     'img/bg-luyen-dan.jpg',      // phòng luyện đan
};
// Vị trí cắt ảnh trong khung cảnh (% theo chiều dọc)
export const FOCUS = { tuluyen: 89, lichluyen: 40, tongmon: 45, lucnghe: 48 };
// Tab nào dùng ảnh nào (Túi đồ dùng chung ảnh động phủ)
export const TAB_SCENE = { tuluyen: 'tuluyen', tuido: 'tuluyen', caidat: 'tuluyen', lichluyen: 'lichluyen', lucnghe: 'lucnghe', tongmon: 'tongmon' };
// Cho bản demo: nếu có, thay đường dẫn ảnh bằng dữ liệu nhúng sẵn
export const EMBED = {};
