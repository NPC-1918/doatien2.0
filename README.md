# Tu Tiên Lộ

Game tu tiên dạng text chạy trên trình duyệt. **Code nằm ở thư mục gốc, toàn bộ ảnh nằm trong thư mục `img/`.**

## Căn cơ và tu luyện

Linh căn, thể chất, xuất thân, căn cốt, khí huyết, khí vận, thần thức: sửa trong `data-char.js`, logic ở `systems-char.js`.
Tu luyện tính theo từng ngày, tự xuất quan khi chạm bình cảnh.

## 5 tab trong game

| Tab | Nội dung |
|---|---|
| Tu luyện | Tu luyện 7 ngày, bế quan 30 ngày, đột phá |
| Túi đồ | Xem hành trang, dùng đan dược |
| Lịch luyện | Thám hiểm, săn yêu thú (đánh nhau sẽ ra chiến trường) |
| Lục nghệ | Luyện đan, luyện phù, luyện khí, thuần hóa, toán |
| Tông môn | Nhiệm vụ, mua linh thảo, Tàng Kinh Các |

## Tính năng mới

- Nút đỏ **Thiên Cơ** ở góc khung cảnh: ngày tháng năm, thời tiết (debuff kéo dài nhiều ngày), sức khỏe.
- Chiến trường có model nhân vật, yêu thú và hiệu ứng đánh.

## Danh sách file (34 file)

**Ảnh (7 file, trong `img/`)**: `hero-nam.png`, `hero-nu.png`, `bg-dong-phu-nam.jpg`, `bg-dong-phu-nu.jpg`, `bg-chien-truong.jpg`, `bg-tong-mon.jpg`, `bg-luyen-dan.jpg`

| Muốn sửa | Mở file |
|---|---|
| Trang chính | `index.html` |
| Font / màu / bố cục / nút | `fonts.css`, `theme.css`, `layout.css`, `components.css` |
| Thời tiết | `data-weather.js` |
| Nút Thiên Cơ | `systems-status.js`, `status.css` |
| Chiến trường | `systems-battle.js`, `battle.css`, `data-models.js` |
| Cảnh giới, yêu thú | `data-realms.js` |
| Sự kiện thám hiểm, tâm ma | `data-events.js` |
| Đan dược, bùa, pháp kiếm | `data-items.js` |
| Tên ảnh nền, vị trí cắt ảnh | `data-assets.js` |
| Tu luyện, đột phá | `systems-cultivate.js` |
| Thám hiểm, chiến đấu | `systems-explore.js` |
| Luyện đan, dùng đan | `systems-alchemy.js` |
| Luyện phù, luyện khí, thuần hóa, toán | `systems-arts.js` |
| Tông môn | `systems-sect.js` |
| Túi đồ | `systems-bag.js` |
| Giao diện, thanh tab | `core-ui.js` |
| Lưu game | `core-save.js` |
| Chỉ số khởi đầu, công thức | `core-state.js` |
| Menu và 5 tab | `main.js` |

Quy ước tên: `core-` là lõi, `data-` là dữ liệu, `systems-` là tính năng, `bg-` là ảnh nền.

## Đăng lên GitHub (điện thoại)

1. Giải nén file zip, được các file nằm chung một chỗ.
2. Vào GitHub, tạo repo mới (ví dụ `tu-tien-loc`).
3. Chọn **Add file, Upload files**, chọn hết file code; ảnh up vào thư mục `img/`. Nếu chọn một lần không hết, up làm 2 đợt rồi Commit từng đợt.
4. Commit lên nhánh `main`.
5. Vào **Settings, Pages**, chọn nhánh `main`, thư mục `/ (root)`, Save.
6. Chờ khoảng 1 phút rồi mở link GitHub Pages để chơi.

Lỗi hay gặp: ảnh không hiện thì kiểm tra tên file (GitHub phân biệt chữ hoa, chữ thường) và chắc chắn đã up đủ 7 ảnh vào `img/`.

## Chạy thử trên máy

Game dùng ES module nên không mở trực tiếp bằng `file://` được. Chạy `python -m http.server` rồi mở `http://localhost:8000`.

## Đổi ảnh nền

Up ảnh mới **cùng tên** vào thư mục `img/`, đè lên ảnh cũ là xong. Muốn đổi tên ảnh thì sửa trong `data-assets.js`.

## Thêm tính năng

Tạo file `systems-ten.js`, `import` trong `main.js`, rồi thêm nút trong `tabMenu()`.
