# VIỆT SỬ KÝ – HD-2D Art Upgrade 1.1

## Yêu cầu
- Node.js 18 trở lên
- Visual Studio Code và trình duyệt Chrome/Edge
- Không cần `npm install` vì server chỉ sử dụng module có sẵn của Node.js.

## Chạy
1. Giải nén ZIP.
2. Mở thư mục `viet-su-ky` trong VS Code.
3. Chọn **Terminal > New Terminal**.
4. Nhập `npm start`.
5. Mở `http://localhost:3000`.
6. Nếu trước đó đã chạy bản cũ, nhấn Ctrl+C trong Terminal rồi chạy lại; trong trình duyệt nhấn Ctrl+Shift+R.

Nếu cổng 3000 đã được dùng, trong PowerShell nhập `$env:PORT=3001; npm start` rồi mở `http://localhost:3001`.

## Nội dung được giữ nguyên
3 bản đồ, hệ thống nhiệm vụ, 5 câu hỏi NPC, kiếm/giáo/cung, kỹ năng, quái và boss, điểm kinh nghiệm, túi đồ, nâng cấp, bảng xếp hạng API, lưu tiến trình localStorage. Save version 1 tương thích bản trước.

## Cải tiến đồ họa
- 13 sprite PNG riêng cho nhân vật, NPC, địch, cây, nhà và đạo cụ.
- 3 texture cỏ riêng cho từng khu vực.
- Lớp hiệu ứng ánh sáng/vignette và hạt sáng chuyển động.
- Nhân vật có nhịp bước chân, nhấp nháy khi trúng đòn, hiệu ứng kỹ năng.
- Các hình vẽ Canvas cũ vẫn được giữ làm fallback nếu tải ảnh thất bại.

## Giới hạn
Đây là bản **nâng cấp hình ảnh thực tế trên engine Canvas hiện tại**, chưa phải bản chuyển đổi Phaser 3 hoặc hệ thống sprite-sheet animation nhiều frame. Multiplayer chưa có; server Node.js hiện phục vụ trang và API bảng xếp hạng. Sprite PNG do mã Python tạo, không dùng tài nguyên thương mại.

## Tệp quan trọng
- `public/js/game.js`: logic gameplay và render.
- `public/assets/`: sprite PNG và texture.
- `public/css/style.css`: giao diện.
- `server.js`: server HTTP và API.
- `data/`: dữ liệu bảng xếp hạng.
