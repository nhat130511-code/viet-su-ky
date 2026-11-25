# VIỆT SỬ KÝ 5.5 — Combat & Exploration

Nâng cấp từ bản 5.0 ổn định; giữ nguyên hệ thống lưu `vsk-save`, nhiệm vụ, NPC, Boss, Arena, skill tree và vũ khí.

## Tính năng mới
- **Perfect Parry:** nhấn `E` trong khoảng 0,23 giây trước khi trúng đòn. Phản đòn gây sát thương lên kẻ địch gần, hồi 12 thể lực và cộng 18 Tập trung. Nếu không canh chuẩn, vẫn giữ khả năng thủ thế cũ.
- **Rương cổ:** 4 rương tại mỗi khu vực, tổng 12 rương. Nhận 65 đồng, 8 nguyên liệu và 55 XP mỗi rương; lưu trạng thái mở để không thể farm lại sau khi tải game.
- HUD hiển thị số Parry và tiến trình mở rương.
- Giữ hệ thống combo 3 đòn ổn định từ bản 5.0 (chưa phải combo 5 đòn hoặc sprite-sheet animation).

## Chạy trong VS Code
1. Cài Node.js 18+ và mở thư mục dự án.
2. Terminal: `npm start`
3. Mở http://localhost:3000
4. Dừng server cũ trước khi chạy; nhấn Ctrl+Shift+R nếu trình duyệt cache JS.

## Điều khiển
WASD di chuyển; chuột trái đánh/combo; Space hoặc Shift lướt; E thủ thế/Perfect Parry; Q/R kỹ năng; F NPC; Tab túi đồ; K cây kỹ năng; L cổ vật; B truy nã; G Arena; M bản đồ; F3 debug.

## Lưu ý
Đây là bản nâng cấp tăng gameplay trên Canvas hiện tại, không phải chuyển sang Phaser 3. Hãy sao lưu dữ liệu trình duyệt nếu muốn bảo toàn tiến trình.
