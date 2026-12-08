# Thực đơn tuần

App lập thực đơn dinh dưỡng cả tuần cho gia đình Việt: chọn số người, số bữa, số món mặn, canh, rau mỗi bữa (hoặc gộp canh rau) và số đĩa; app tự xếp món Việt và món Tây quen thuộc cho 7 ngày, tránh lặp món ở 2 bữa liền nhau và cân đối dầu mỡ, kèm danh sách đi chợ, bảng dinh dưỡng và hướng dẫn nấu từng món.

- Mỗi món được phân loại đạm (lợn, gà, bò, cá, hải sản, trứng, đậu phụ, chay) tự động theo nguyên liệu.
- Chọn chủ đề món chính: cân bằng, mỗi ngày một loại thịt, ưu tiên gà, cá và hải sản, ít thịt đỏ, thanh đạm, đậm đà, hoặc tự chọn loại thịt.
- Đánh dấu món yêu thích trong mục Món ăn; món yêu thích xuất hiện nhiều hơn.
- Lưu thực đơn từng tuần; tuần sau tự tránh trùng món với tuần đã lưu gần nhất.
- Bữa đã có 2 món thịt, cá thì canh và rau sẽ là món thuần rau.
- Luôn áp dụng: bữa trưa, tối có món thịt hoặc cá, ngày nào cũng có thịt lợn, gà hoặc bò; không lặp ở 2 bữa liền nhau; mỗi bữa tối đa 1 món nhiều dầu mỡ.

Mở `index.html` trong trình duyệt là dùng được, không cần cài đặt.

- `index.html`: giao diện
- `data.js`: kho 135 món (có 22 món luộc, hấp) và bảng dinh dưỡng nguyên liệu
- `app.js`: tạo thực đơn, tính nguyên liệu, dinh dưỡng

Số liệu dinh dưỡng là ước tính theo Bảng thành phần thực phẩm Việt Nam (Viện Dinh dưỡng) và USDA.
