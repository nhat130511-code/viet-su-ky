# VIỆT SỬ KÝ 5.0 – Foundation & Gameplay Stabilization

## Cài đặt
1. Cài Node.js 18 trở lên.
2. Mở thư mục này bằng VS Code.
3. Mở Terminal và chạy `npm start` (không cần npm install vì không có dependencies).
4. Vào http://localhost:3000 và nhấn Bắt đầu.
5. Nếu vẫn thấy hình cũ, Ctrl+Shift+R.

## Sửa lỗi đồ họa
- Đã loại bỏ `grass0/1/2.png` vì các ảnh chứa chi tiết không phải tile seamless, gây ra hiện tượng lặp nhà/NPC và phủ màu.
- `public/js/renderer.js` là module vẽ nền deterministic, chỉ vẽ các tile nằm trong camera.
- Giữ Canvas transform reset mỗi frame và giữ riêng hiệu ứng màn hình.

## Tính năng bổ sung 5.0
- Minimap hiển thị vị trí nhân vật, NPC và kẻ địch.
- Thanh máu Boss và thông tin giai đoạn.
- F3 bật/tắt overlay hiệu năng và tọa độ để hỗ trợ báo lỗi.
- Tách nền terrain khỏi logic game, giữ save v1, quests, NPC quiz, combat combo, dash, arena, relics, talent tree và leaderboard.
- Đường dẫn JS có version query để giảm cache cũ.

## Điều khiển
WASD: di chuyển | Space/Shift: Dash | Chuột trái: tấn công 3 đòn | Q/E/R: skill | T: Bộc phát | F: NPC | G: Arena | K: Talent | L: Relic | B: Contract | Tab: Túi đồ | M: Bản đồ | J: Nhiệm vụ | F3: Debug | Esc: Pause.

## Lưu ý
Đây là bản nâng cấp nền tảng dựa trên 4.3, không phải viết lại bằng Phaser hoặc multiplayer. Các hệ thống cũ vẫn chạy trên Canvas/Node. Lưu game tại localStorage `vsk-save`. Có thể backup trước khi thay đổi.
