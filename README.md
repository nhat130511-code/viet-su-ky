# VIỆT SỬ KÝ — Huyền Thoại Lạc Hồng

Một game phiêu lưu hành động lấy cảm hứng từ lịch sử Việt Nam, chạy bằng HTML5 Canvas + JavaScript, kèm server Node.js không cần cài thư viện.

## Cài đặt nhanh (Windows / VS Code)

1. Cài **Node.js 18 trở lên** từ https://nodejs.org/ (nếu chưa có).
2. Giải nén ZIP, mở thư mục `viet-su-ky` trong Visual Studio Code.
3. Mở **Terminal > New Terminal** và nhập:

   ```bash
   npm start
   ```
4. Mở trình duyệt tại **http://localhost:3000**.

Không cần `npm install` vì server chỉ dùng module có sẵn của Node.js. Có thể dùng `node server.js` thay `npm start`.

## Cách chơi

- WASD / mũi tên: di chuyển.
- Chuột trái: đánh theo hướng con trỏ.
- 1 / 2 / 3: chuyển vũ khí đã mở khóa.
- Space: lướt né; Q: trảm diện rộng; E: thủ; R: chiến ý.
- F: tương tác NPC hoặc cổng chuyển vùng.
- H: dùng bình hồi phục; Tab: túi đồ; M: bản đồ; J: nhiệm vụ; Esc: tạm dừng.

## Nội dung đã có

- 3 khu vực lớn: Làng Văn Lang, Rừng Lạc Việt, Di tích Cổ Loa.
- 3 vũ khí, 4 kỹ năng, 5 loại kẻ địch bao gồm Boss 2 giai đoạn.
- NPC và 5 câu hỏi lịch sử, thưởng XP/tiền; sổ tay kiến thức.
- Hệ thống nhiệm vụ, cấp độ, tiền, nguyên liệu, nâng cấp trang bị, hồi phục.
- Hiệu ứng chiến đấu, camera, cảnh nền tạo theo thuật toán, âm thanh tổng hợp.
- Lưu game tự động trong localStorage; bảng xếp hạng lưu trên server.

## Cấu trúc

- `server.js`: server HTTP và API bảng xếp hạng.
- `public/index.html`: giao diện game.
- `public/css/style.css`: thiết kế giao diện.
- `public/js/game.js`: game loop, bản đồ, AI, chiến đấu, NPC, nhiệm vụ.
- `data/scores.json`: điểm của người chơi (tạo khi có người gửi điểm).

## Lưu ý quan trọng

- Đây là **playable prototype**, không phải sản phẩm AAA hoàn thiện. Nhân vật và phong cảnh hiện dùng đồ họa vector vẽ bằng Canvas, chưa phải sprite HD-2D tùy chỉnh.
- **Chưa có multiplayer hoặc nhiều server thực**. Có thể triển khai nhiều instance HTTP phía sau load balancer, nhưng bảng xếp hạng hiện lưu file cục bộ nên cần database dùng chung khi triển khai nhiều instance. Để thêm co-op cần thiết kế đồng bộ trạng thái và WebSocket/Socket.IO riêng.
- Một số nhân vật, nhiệm vụ và quái vật là hư cấu; nỏ thần là truyền thuyết. Không xem game như tài liệu sử học duy nhất.
- Game chơi tốt nhất bằng chuột + bàn phím trên máy tính.
- Font Google có thể không tải khi offline; game vẫn hoạt động với font dự phòng.

## Triển khai server khác

Đặt biến môi trường `PORT` để đổi cổng (mặc định 3000). Ví dụ trên macOS/Linux: `PORT=8080 npm start`. Trên PowerShell: `$env:PORT=8080; npm start`.
