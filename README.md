# Tu Tiên Lộ

Game tu tiên chạy trên trình duyệt, chia file theo chức năng.

| Muốn sửa | Mở file |
|---|---|
| Font / màu / bố cục / nút | `css/fonts.css`, `theme.css`, `layout.css`, `components.css` |
| Cảnh giới | `js/data/realms.js` |
| Sự kiện lịch luyện | `js/data/events.js` |
| Đan dược, công thức | `js/data/items.js` |
| Ảnh nền | `js/data/assets.js` + `assets/images/` |
| Tu luyện, đột phá | `js/systems/cultivate.js` |
| Lịch luyện | `js/systems/explore.js` |
| Luyện đan | `js/systems/alchemy.js` |
| Giao diện chữ | `js/core/ui.js` |
| Lưu game | `js/core/save.js` |

Game dạng text: lời kể + nút lựa chọn. Thêm tính năng: tạo file trong `js/systems/`, rồi import ở `js/main.js`.
Chạy thử: `python -m http.server`. GitHub Pages: Settings → Pages → nhánh `main`.
