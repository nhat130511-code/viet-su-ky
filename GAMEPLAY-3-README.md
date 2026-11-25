# VIỆT SỬ KÝ 3.0 — RPG EXPANSION

## Cài đặt
1. Cài Node.js 18+ từ nodejs.org.
2. Mở thư mục `viet-su-ky-gameplay-3` bằng VS Code.
3. Terminal: `npm start`
4. Truy cập http://localhost:3000
5. Nếu cổng 3000 bận, dừng server cũ bằng Ctrl+C.

Không cần npm install (không có dependencies ngoài).

## Gameplay mới
- K: cây kỹ năng 3 nhánh, mỗi nhánh 5 cấp; nhận điểm khi lên cấp.
- L: 4 cổ vật có hiệu ứng; rơi từ địch tinh nhuệ/Boss; chỉ trang bị 1.
- B: nhiệm vụ truy nã lặp lại; thưởng vàng và XP.
- G: đấu trường nhiều đợt; hoàn thành đợt 5 có cổ vật.
- Các chức năng cũ: di chuyển, combo, né chuẩn, Bộc phát, NPC lịch sử, 3 khu vực, nhiệm vụ, nâng cấp, leaderboard, lưu game.

## Lưu game
Sử dụng cùng khóa localStorage `vsk-save` version 1 để tương thích dữ liệu cũ. Không đổi origin localhost:3000 nếu muốn giữ tiến trình. Sao lưu localStorage trước khi đổi phiên bản nếu cần.

## Lưu ý
Đây là phiên bản single-player. Server Node.js phục vụ game và bảng xếp hạng, chưa có multiplayer. Cổ vật và kẻ địch thần thoại là sáng tạo trò chơi, không phải hiện vật/sự kiện đã được xác thực.
