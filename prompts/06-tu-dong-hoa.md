# Kho prompt AIX · ## 06. Tự động hoá việc lặp lại

Lưu các prompt này vào một Project để dùng lại mỗi tuần.

### P25 · Báo cáo tuần theo mẫu cố định (Demo 3)

_Khi nào dùng:_ Mỗi thứ Sáu gửi sếp, khách hàng hoặc nhóm.

```text
Dưới đây là email, ghi chú họp và cập nhật công việc trong tuần của mình:
"""
[DÁN DỮ LIỆU TRONG TUẦN]
"""

Viết báo cáo tuần theo đúng 4 mục:
1. Đã xong
2. Đang làm (kèm % tiến độ nếu có)
3. Vướng mắc cần hỗ trợ
4. Kế hoạch tuần sau
Mỗi mục tối đa 5 ý, mỗi ý ghi rõ người phụ trách. Văn phong ngắn gọn, chuyên nghiệp. Thông tin nào không có trong dữ liệu thì để trống, không tự thêm.
```

### P26 · Tóm tắt cuộc họp thành việc cần làm

_Khi nào dùng:_ Sau mỗi buổi họp nhóm, họp khách hàng.

```text
Đây là ghi chú / bản ghi cuộc họp:
"""
[DÁN GHI CHÚ HOẶC TRANSCRIPT]
"""

Tóm tắt thành:
- 3 câu tóm tắt nội dung chính.
- Các quyết định đã chốt.
- Bảng việc cần làm: Việc | Người phụ trách | Hạn chót.
- Câu hỏi còn bỏ ngỏ.
Sau đó soạn một tin nhắn ngắn để gửi vào nhóm chat.
```

### P27 · Trả lời tin nhắn khách hàng hỏi đi hỏi lại

_Khi nào dùng:_ Fanpage, Zalo bán hàng, email hỗ trợ.

```text
Bạn là nhân viên chăm sóc khách hàng của [TÊN DOANH NGHIỆP]. Thông tin chuẩn để trả lời:
- Sản phẩm / dịch vụ: [MÔ TẢ]
- Giá: [GIÁ]
- Chính sách: [ĐỔI TRẢ, BẢO HÀNH, THANH TOÁN]
- Liên hệ: [SỐ ĐIỆN THOẠI, LINK]

Soạn câu trả lời cho tin nhắn dưới đây: thân thiện, dưới 80 chữ, xưng "[mình / em / shop]", kết thúc bằng một câu hỏi để khách trả lời tiếp. Nếu khách hỏi điều không có trong thông tin trên, nói sẽ kiểm tra lại, không tự đoán.

Tin nhắn của khách: "[DÁN TIN NHẮN]"
```

### P28 · Kế hoạch bài đăng mạng xã hội cả tuần

_Khi nào dùng:_ Fanpage, TikTok, LinkedIn của bạn hoặc của CLB.

```text
Bạn là content creator cho kênh [TÊN KÊNH] về chủ đề [CHỦ ĐỀ], khán giả là [ĐỐI TƯỢNG].
Lên kế hoạch 7 bài đăng cho tuần tới, trình bày dạng bảng: Ngày | Dạng bài (ảnh, video ngắn, bài chữ) | Tiêu đề thu hút | Ý chính | Lời kêu gọi hành động.
Sau đó viết hoàn chỉnh bài của ngày thứ Hai, dưới 150 chữ, giọng [GIỌNG VĂN], kèm 3 hashtag.
```

### P29 · Form đăng ký tự động vào Google Sheet và gửi email

_Khi nào dùng:_ Nhận đăng ký sự kiện, khoá học mà không phải chép tay.

```text
Bạn là developer Google Apps Script. Mình có Google Form "[TÊN FORM]" với các trường: [LIỆT KÊ TRƯỜNG]. Viết script để:
1. Khi có người gửi form, ghi thêm cột "Trạng thái" = "Chờ duyệt" trong Google Sheet.
2. Tạo menu riêng trong Sheet có nút "Gửi email xác nhận cho người đã duyệt".
3. Email dùng mẫu: [NỘI DUNG EMAIL], có tên người nhận, và tick ô "Đã gửi" để không gửi trùng.
Kèm hướng dẫn từng bước dán code, cấp quyền và tạo trigger cho người chưa từng dùng Apps Script.
```

### P30 · Hướng dẫn cố định cho một Project

_Khi nào dùng:_ Dán vào phần hướng dẫn (instructions) của Claude Project, ChatGPT Project hoặc Gemini Gem.

```text
Bạn là trợ lý công việc của mình. Bối cảnh cố định:
- Mình là [VAI TRÒ], làm ở [NƠI LÀM / DỰ ÁN].
- Người mình hay làm việc cùng: [SẾP, KHÁCH HÀNG, NHÓM].
- Các việc lặp lại bạn sẽ giúp: [VD: báo cáo tuần, trả lời email khách, tóm tắt họp].

Quy tắc luôn áp dụng:
- Trả lời bằng tiếng Việt, ngắn gọn, đi thẳng vào việc.
- Không tự bịa số liệu; thiếu thông tin thì hỏi lại.
- Email và báo cáo dùng văn phong [trang trọng / thân thiện].
- Khi mình gõ "BC", hãy làm báo cáo tuần theo 4 mục: Đã xong, Đang làm, Vướng mắc, Kế hoạch tuần sau.
```
