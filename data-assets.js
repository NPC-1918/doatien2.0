// DỮ LIỆU: ảnh nền. Tất cả ảnh để cùng chỗ với index.html (không có thư mục).
// Muốn đổi ảnh: up ảnh mới cùng tên đè lên, hoặc sửa tên file ở đây.
export const IMAGES = {
  tuluyen_nam: 'bg-dong-phu-nam.jpg',   // động phủ + nhân vật nam
  tuluyen_nu:  'bg-dong-phu-nu.jpg',    // động phủ + nhân vật nữ
  lichluyen:   'bg-chien-truong.jpg',   // chiến trường
  tongmon:     'bg-tong-mon.jpg',       // tông môn
  lucnghe:     'bg-luyen-dan.jpg',      // phòng luyện đan
};
// Vị trí cắt ảnh trong khung cảnh (% theo chiều dọc)
export const FOCUS = { tuluyen: 89, lichluyen: 40, tongmon: 45, lucnghe: 48 };
// Tab nào dùng ảnh nào (Túi đồ dùng chung ảnh động phủ)
export const TAB_SCENE = { tuluyen: 'tuluyen', tuido: 'tuluyen', lichluyen: 'lichluyen', lucnghe: 'lucnghe', tongmon: 'tongmon' };
// Cho bản demo: nếu có, thay đường dẫn ảnh bằng dữ liệu nhúng sẵn
export const EMBED = {};
