# VIỆT SỬ KÝ 4.0 – Combat & Dash Fix

## Sửa lỗi
- Space: lướt theo WASD, hoặc hướng con trỏ nếu không giữ WASD. Sửa lỗi hướng di chuyển khi dx/dy bằng 0.
- Lướt 0.24 giây, 20 thể lực, hồi chiêu 1.7 giây; có bóng mờ, hạt sáng và cửa sổ né.
- Chuột trái: combo 3 đòn liên tiếp trong 1.15 giây, mỗi đòn có hiệu ứng vòng kiếm riêng; đòn thứ ba nổi bật.
- Thêm vệt chém, ánh sáng, rung màn hình, âm thanh, chữ thông báo.

## Chạy
Cài Node.js 18+, mở thư mục trong VS Code, chạy `npm start`, vào http://localhost:3000.
Nếu cổng 3000 đang dùng, dừng server cũ bằng Ctrl+C.
Dữ liệu lưu ở localStorage khóa `vsk-save`; bản này giữ nguyên khóa và định dạng.

## Kiểm tra thủ công
1. Vào game, giữ W rồi Space: dash lên trên.
2. Không giữ WASD, hướng chuột sang phải và Space: dash sang phải.
3. Nhấn chuột trái 3 lần liên tiếp theo nhịp: combo 1, 2, 3.
4. Giữ chuột trái: tự động đánh theo nhịp; quan sát vệt chém.
5. Kiểm tra khi hết thể lực hoặc đang hồi chiêu.
