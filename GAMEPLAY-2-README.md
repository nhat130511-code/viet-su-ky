# VIỆT SỬ KÝ – Gameplay Upgrade 2.0

## Cài đặt trên Windows / VS Code
1. Cài Node.js 18+ từ nodejs.org.
2. Giải nén ZIP, mở thư mục `viet-su-ky` bằng VS Code.
3. Mở Terminal > New Terminal.
4. Chạy `npm start`.
5. Mở http://localhost:3000 rồi nhấn Bắt đầu hành trình.
6. Nếu cổng 3000 đang được sử dụng: Ctrl+C ở terminal đang chạy server cũ.

## Gameplay mới
- Combo 3 đòn liên tiếp: tấn công nhanh trước khi hết 0,9 giây, đòn 2/3 tăng sát thương.
- Chí mạng: có cơ hội gây thêm sát thương, tăng theo Tập trung.
- Né chuẩn thời điểm: dùng Space ngay trước khi nhận đòn, được cộng Tập trung và thể lực.
- Bộc phát: tích 100 Tập trung, nhấn T để tăng sức mạnh 9 giây và hồi thể lực.
- Chuỗi hạ gục: mỗi 5 kẻ địch hạ liên tiếp nhận tiền và XP thưởng.
- Địch tinh nhuệ: có hào quang vàng, máu/sát thương cao hơn, rơi nhiều tài nguyên hơn.
- Thử thách theo đợt: gần vị trí xuất phát của khu vực, nhấn G, tiêu diệt các địch được triệu hồi để nhận thưởng.
- HUD mới: combo, chuỗi hạ gục, thanh Tập trung, số địch còn lại.

## Điều khiển
WASD: di chuyển | Chuột trái: đánh | Space: né | Q/E/R: kỹ năng | T: bộc phát | G: thử thách | F: NPC/cổng | H: hồi máu | Tab: túi đồ | M: bản đồ | J: nhiệm vụ | 1/2/3: vũ khí.

## Lưu game
Dùng localStorage `vsk-save` phiên bản 1 tương thích với bản HD-2D trước. Các chỉ số combo và thử thách được làm mới khi tải trang.

## Phạm vi
Bản này là gameplay nâng cấp trên HTML Canvas + Node.js, không phải multiplayer hay Phaser 3. Cần kiểm thử thủ công các tình huống thực tế trong trình duyệt.
