# Kho prompt AIX · ## 02. Dựng giao diện và web

Từ một mô tả ra trang chạy được ngay trong Claude.

### P04 · Landing page đăng ký sự kiện (Demo 1)

_Khi nào dùng:_ Trang đăng ký workshop, hội thảo, sự kiện CLB.

```text
Bạn là designer web. Dựng landing page đăng ký workshop "[TÊN WORKSHOP]" cho cộng đồng [TÊN CỘNG ĐỒNG]:
- Bên trái: tiêu đề lớn, một đoạn mô tả 2 câu, nút "Đăng ký giữ chỗ" và dòng "còn [SỐ] chỗ".
- Bên phải: thẻ vé màu đỏ, hơi nghiêng, ghi ngày [NGÀY], giờ [GIỜ], hình thức [ONLINE/OFFLINE].
- Bên dưới: 3 lợi ích khi tham gia, lịch trình buổi học, form đăng ký (họ tên, email, số điện thoại).
Nền trắng ngà, chữ đen đậm, điểm nhấn đỏ cam, font Be Vietnam Pro. Chạy tốt trên điện thoại. Xuất ra một file HTML duy nhất.
```

### P05 · Portfolio cá nhân cho sinh viên IT

_Khi nào dùng:_ Trang giới thiệu bản thân để gửi nhà tuyển dụng.

```text
Bạn là designer web chuyên làm portfolio cho developer. Dựng trang portfolio một trang cho mình:
- Tên: [HỌ TÊN], vị trí mong muốn: [VD: Fullstack Developer Intern].
- Phần giới thiệu ngắn 3 câu, kỹ năng chia nhóm (Frontend, Backend, Công cụ).
- 3 dự án nổi bật, mỗi dự án: tên, mô tả 1 câu, công nghệ, kết quả có số liệu, nút xem demo và GitHub.
- Thành tích, liên hệ (email, GitHub, LinkedIn).
Phong cách [tối giản / retro 8-bit / tối màu hiện đại]. Chạy tốt trên điện thoại. Một file HTML duy nhất, có hiệu ứng xuất hiện nhẹ khi cuộn.

Thông tin của mình: [DÁN CV HOẶC GẠCH ĐẦU DÒNG]
```

### P06 · Landing page bán khoá học hoặc sản phẩm số

_Khi nào dùng:_ Trang bán hàng có bảng giá và câu hỏi thường gặp.

```text
Bạn là designer web kiêm copywriter. Dựng landing page bán [TÊN KHOÁ HỌC / SẢN PHẨM] cho [ĐỐI TƯỢNG].
Các phần: tiêu đề nêu kết quả người học đạt được, 3 vấn đề họ đang gặp, lộ trình [SỐ] tuần, giới thiệu người dạy, bảng giá 2 gói (gói [TÊN 1] [GIÁ 1], gói [TÊN 2] [GIÁ 2]), 5 câu hỏi thường gặp dạng mở/đóng, nút đăng ký cố định ở cuối màn hình trên điện thoại.
Giọng văn thân thiện, tiếng Việt, không phóng đại. Một file HTML duy nhất.
```

### P07 · Trang giới thiệu công ty hoặc dịch vụ

_Khi nào dùng:_ Website cho công ty nhỏ, cửa hàng, dịch vụ outsourcing.

```text
Bạn là designer web cho doanh nghiệp B2B. Dựng trang giới thiệu cho [TÊN CÔNG TY], lĩnh vực [LĨNH VỰC].
Các phần: hero với 1 câu giá trị cốt lõi, các dịch vụ chính ([DỊCH VỤ 1], [DỊCH VỤ 2], [DỊCH VỤ 3]), quy trình làm việc 4 bước, dự án tiêu biểu dạng thẻ, khách hàng nói gì (để trống chỗ cho mình tự điền, không tự bịa), form liên hệ.
Tông màu [MÀU THƯƠNG HIỆU], chuyên nghiệp, đáng tin cậy. Một file HTML duy nhất.
```

### P08 · Dashboard quản trị

_Khi nào dùng:_ Trang admin xem số liệu, đơn hàng, người dùng.

```text
Bạn là UI designer cho phần mềm quản trị. Dựng dashboard admin cho [HỆ THỐNG, VD: website bán khoá học]:
- Thanh menu bên trái: Tổng quan, [MỤC 2], [MỤC 3], Cài đặt.
- Hàng thẻ số liệu: [VD: doanh thu tháng, học viên mới, tỉ lệ hoàn thành].
- Biểu đồ đường theo 12 tháng và bảng [VD: 10 đơn hàng gần nhất] có ô tìm kiếm, lọc theo trạng thái.
Dùng dữ liệu giả hợp lý để minh hoạ. Tiếng Việt, đơn vị đồng. Một file HTML duy nhất.
```

### P09 · Dựng lại giao diện từ ảnh chụp màn hình

_Khi nào dùng:_ Bạn có ảnh một thiết kế, bản phác tay hoặc trang tham khảo.

```text
[ĐÍNH KÈM ẢNH]

Hãy dựng lại giao diện trong ảnh thành một file HTML chạy được: giữ bố cục, khoảng cách và thứ bậc chữ; màu sắc lấy gần đúng từ ảnh. Thay toàn bộ chữ và logo bằng nội dung của mình: [NỘI DUNG]. Chỗ nào trong ảnh không rõ, hãy chọn phương án hợp lý và liệt kê lại cho mình ở cuối.
```

### P10 · Làm trang chạy tốt trên điện thoại

_Khi nào dùng:_ Trang đã có nhưng vỡ bố cục trên màn hình nhỏ.

```text
Đây là trang hiện tại của mình: [DÁN CODE HOẶC ĐÍNH KÈM FILE]

Hãy làm trang này hiển thị tốt trên điện thoại (màn hình 375px) mà không đổi giao diện trên máy tính: cột xếp chồng, chữ không tràn, nút đủ lớn để bấm bằng ngón tay, ảnh co theo màn hình, menu thu gọn thành nút. Liệt kê những gì bạn đã đổi.
```
