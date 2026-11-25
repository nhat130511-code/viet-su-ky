# VIỆT SỬ KÝ – Combat 4.1

## Sửa lỗi
- Chuột trái: nhấp theo nhịp để thực hiện chuỗi 3 đòn. Nhấp trong lúc đòn trước đang diễn ra sẽ được lưu vào bộ đệm và tự thực hiện khi có thể.
- Combo 1: chém ngang màu vàng nhạt; combo 2: chém ngược màu xanh; combo 3: kết thúc bằng vòng chém vàng cam lớn, có đẩy lùi và hiệu ứng trúng đòn.
- Dash: WASD + Space (hoặc Shift) để lướt theo hướng đang di chuyển; Space khi đứng yên lướt theo hướng chuột. Dash nhanh hơn, hồi chiêu 1.35 giây, tốn 20 thể lực.
- Không còn tự động đánh liên tục khi giữ chuột trái: nhấp từng lần để nối combo.

## Chạy
Cài Node.js 18+; mở thư mục này trong VS Code, chạy `npm start` rồi truy cập http://localhost:3000. Nếu đã chạy server cũ, nhấn Ctrl+C trước, sau đó Ctrl+Shift+R để xóa cache trang.

## Ghi chú
Bản này giữ nguyên định dạng lưu game `vsk-save` và toàn bộ chức năng từ Combat 4. Các hiệu ứng là Canvas VFX; chưa phải sprite-sheet animation đa khung hình. Kiểm tra cú pháp JavaScript và HTTP không thay thế kiểm thử gameplay thực tế trong trình duyệt.
