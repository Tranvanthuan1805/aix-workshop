# Kho prompt AIX Workshop · 13.12.2026

30 prompt mẫu. Thay mọi chỗ trong `[NGOẶC VUÔNG]` bằng thông tin của bạn.

Công thức 5 phần: Vai trò → Bối cảnh → Nhiệm vụ → Ràng buộc → Đầu ra.

Bản xem online: https://tranvanthuan1805.github.io/aix-workshop/prompts/


## 01. Nền tảng

Công thức chung để mọi prompt khác đều tốt hơn.

### P01 · Khung prompt 5 phần (điền vào chỗ trống)

_Khi nào dùng:_ Dùng cho bất kỳ việc gì: code, thiết kế, viết, báo cáo.

```text
Bạn là [VAI TRÒ: designer web / lập trình viên Java / chuyên viên marketing...].

Bối cảnh: [AI sẽ dùng, mục đích là gì, bạn đang ở giai đoạn nào].

Nhiệm vụ: [Việc cụ thể cần làm, liệt kê từng phần nếu có].

Ràng buộc:
- [Phong cách, màu sắc, ngôn ngữ]
- [Công nghệ bắt buộc hoặc không được dùng]
- [Độ dài, giới hạn, thiết bị]

Đầu ra: [Định dạng: một file HTML / bảng / đoạn code / 5 gạch đầu dòng...].
```

### P02 · Để AI hỏi lại trước khi làm

_Khi nào dùng:_ Khi bạn chưa rõ mình muốn gì, hoặc việc lớn dễ hiểu sai.

```text
Mình muốn [MÔ TẢ NGẮN Ý TƯỞNG].

Trước khi làm, hãy hỏi mình tối đa 5 câu để hiểu rõ yêu cầu (người dùng là ai, cần những phần nào, phong cách ra sao, ràng buộc kỹ thuật). Mỗi câu kèm 2–3 lựa chọn gợi ý để mình chọn nhanh. Chỉ bắt đầu làm sau khi mình trả lời.
```

### P03 · Nhờ AI chấm điểm và viết lại prompt của bạn

_Khi nào dùng:_ Khi kết quả chưa như ý và bạn muốn biết prompt thiếu gì.

```text
Đây là prompt mình vừa viết:
"""
[DÁN PROMPT CỦA BẠN]
"""

Hãy chấm prompt này theo 5 phần: Vai trò, Bối cảnh, Nhiệm vụ, Ràng buộc, Đầu ra (mỗi phần 0–2 điểm). Chỉ ra phần nào thiếu hoặc mơ hồ, rồi viết lại một phiên bản tốt hơn mà mình có thể dùng ngay.
```


## 02. Dựng giao diện và web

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


## 03. App nhỏ có tương tác

Claude viết cả logic, không chỉ giao diện.

### P11 · App quản lý chi tiêu cá nhân (Demo 2)

_Khi nào dùng:_ Ví dụ đầu tiên để thấy AI viết cả phần xử lý.

```text
Dựng app quản lý chi tiêu cá nhân:
- Nhập khoản chi: tên, số tiền, danh mục (Ăn uống, Đi lại, Học tập, Giải trí, Khác), ngày.
- Hiển thị tổng chi theo tháng, biểu đồ tròn theo danh mục, danh sách khoản chi có nút xoá.
- Lưu dữ liệu ngay trong trình duyệt để tải lại trang không mất.
Giao diện tối giản, tiếng Việt, đơn vị đồng có dấu chấm ngăn cách hàng nghìn. Một file HTML duy nhất.
```

### P12 · Bảng công việc kiểu Kanban cho nhóm

_Khi nào dùng:_ Quản lý việc của nhóm đồ án, CLB, team nhỏ.

```text
Dựng bảng công việc kiểu Kanban với 4 cột: Cần làm, Đang làm, Chờ duyệt, Xong.
Mỗi thẻ có: tên việc, người phụ trách, hạn chót, mức ưu tiên (màu và chữ). Kéo thả thẻ giữa các cột, lọc theo người phụ trách, thẻ quá hạn được đánh dấu "Quá hạn". Lưu trong trình duyệt. Tiếng Việt. Một file HTML duy nhất.
```

### P13 · App học từ vựng bằng flashcard và quiz

_Khi nào dùng:_ Ôn TOEIC, IELTS hoặc từ vựng chuyên ngành.

```text
Dựng app học từ vựng gồm 2 chế độ:
1. Flashcard: lật thẻ xem nghĩa, đánh dấu "Đã nhớ" / "Chưa nhớ".
2. Quiz: 10 câu trắc nghiệm 4 đáp án lấy ngẫu nhiên, chấm điểm cuối bài, xem lại câu sai.
Dữ liệu từ vựng: [DÁN DANH SÁCH: từ - nghĩa - ví dụ] (nếu chưa có, tạo sẵn 20 từ TOEIC chủ đề [CHỦ ĐỀ]). Lưu tiến độ trong trình duyệt. Một file HTML duy nhất.
```

### P14 · Máy tính chia tiền nhóm

_Khi nào dùng:_ Đi chơi, ăn uống chung, quỹ lớp.

```text
Dựng app chia tiền nhóm: thêm thành viên, thêm khoản chi (ai trả, bao nhiêu, chia cho những ai). App tính mỗi người đang dư hay nợ bao nhiêu và đề xuất số lần chuyển khoản ít nhất để cân bằng. Có nút sao chép kết quả dạng tin nhắn để gửi vào nhóm chat. Đơn vị đồng, tiếng Việt. Một file HTML duy nhất.
```

### P15 · App điểm danh cho lớp hoặc CLB

_Khi nào dùng:_ Điểm danh buổi sinh hoạt, buổi học.

```text
Dựng app điểm danh: dán danh sách thành viên (mỗi dòng một tên), tạo buổi mới theo ngày, bấm để đánh dấu Có mặt / Vắng / Có phép. Thống kê tỉ lệ chuyên cần của từng người, ai vắng quá [SỐ] buổi được đánh dấu "Cần nhắc". Xuất toàn bộ ra file CSV để mở bằng Excel. Lưu trong trình duyệt. Một file HTML duy nhất.
```


## 04. Chỉnh sửa sau bản nháp

Bước tạo khác biệt: góp ý cụ thể, mỗi vòng 1–2 thay đổi.

### P16 · Sửa theo ảnh chụp có khoanh đỏ

_Khi nào dùng:_ Nhanh hơn mô tả bằng chữ rất nhiều.

```text
[ĐÍNH KÈM ẢNH CHỤP MÀN HÌNH ĐÃ KHOANH / VẼ MŨI TÊN]

Mình đã khoanh đỏ những chỗ cần sửa:
1. [Chỗ 1]: [muốn đổi thành gì]
2. [Chỗ 2]: [muốn đổi thành gì]
Chỉ sửa những chỗ đã khoanh, giữ nguyên mọi phần khác.
```

### P17 · Chỉ sửa một phần, giữ nguyên phần còn lại

_Khi nào dùng:_ Tránh việc AI làm lại cả trang khi bạn chỉ muốn sửa một chỗ.

```text
Giữ nguyên toàn bộ bố cục, màu sắc và nội dung hiện tại. Chỉ thay đổi phần [TÊN PHẦN, VD: form đăng ký]:
- [Thay đổi 1, VD: thêm ô chọn "Bạn là sinh viên năm mấy"]
- [Thay đổi 2, VD: nút gửi chuyển sang màu đỏ, bo tròn]
Sau khi sửa, liệt kê chính xác những dòng đã thay đổi.
```

### P18 · Thử 3 phong cách thiết kế khác nhau

_Khi nào dùng:_ Chưa chắc hướng thiết kế, muốn có lựa chọn để so sánh.

```text
Giữ nguyên nội dung và cấu trúc trang hiện tại, làm 3 phiên bản phong cách khác nhau để mình so sánh:
1. Tối giản, nhiều khoảng trắng, chữ đen trên nền sáng.
2. Hiện đại tối màu, điểm nhấn neon.
3. [PHONG CÁCH BẠN MUỐN, VD: retro 8-bit / báo chí / dễ thương].
Mỗi phiên bản ghi 1 câu: hợp với đối tượng nào.
```

### P19 · Rà soát lỗi hiển thị và trải nghiệm

_Khi nào dùng:_ Trước khi gửi link cho người khác xem.

```text
Đóng vai một QA tester khó tính. Rà soát trang này và liệt kê lỗi theo 4 nhóm: hiển thị trên điện thoại, độ tương phản và cỡ chữ dễ đọc, nút và form (thiếu kiểm tra dữ liệu, thông báo lỗi), nội dung (lỗi chính tả, chữ giữ chỗ còn sót). Xếp theo mức độ nghiêm trọng, sau đó sửa tất cả lỗi mức Cao.
```


## 05. Đưa lên sản phẩm thật và học code

Từ bản dựng trong chat tới dự án Next.js + Supabase + Vercel.

### P20 · Chuyển trang HTML thành dự án Next.js

_Khi nào dùng:_ Khi bản nháp đã ổn và bạn muốn làm thành sản phẩm.

```text
Bạn là senior frontend developer. Chuyển trang HTML dưới đây thành dự án Next.js (App Router) dùng TypeScript và Tailwind CSS:
- Tách thành các component rõ ràng, mỗi component một file, đặt tên theo chức năng.
- Dữ liệu (danh sách dự án, bảng giá...) tách ra file riêng để dễ sửa.
- Đưa ra cây thư mục trước, sau đó là code từng file, cuối cùng là lệnh để chạy thử.
Code tuân thủ Clean Code, có kiểu dữ liệu đầy đủ.

[DÁN CODE HTML]
```

### P21 · Thiết kế database trên Supabase

_Khi nào dùng:_ App cần lưu dữ liệu thật và đăng nhập.

```text
Bạn là backend engineer. Mình đang làm [MÔ TẢ APP], người dùng có thể [CÁC HÀNH ĐỘNG CHÍNH].
Hãy thiết kế database trên Supabase (PostgreSQL):
1. Danh sách bảng, cột, kiểu dữ liệu, khoá chính, khoá ngoại (trình bày dạng bảng).
2. Câu lệnh SQL tạo bảng.
3. Chính sách Row Level Security để mỗi người chỉ xem và sửa dữ liệu của mình.
4. Đoạn code TypeScript mẫu để đọc và ghi dữ liệu từ Next.js.
```

### P22 · Hướng dẫn đưa dự án lên Vercel từng bước

_Khi nào dùng:_ Lần đầu deploy, muốn có link chia sẻ cho người dùng thật.

```text
Mình là người mới, có dự án Next.js trên máy, dùng Supabase. Hướng dẫn mình từng bước đưa dự án lên Vercel: đẩy code lên GitHub, kết nối Vercel, khai báo biến môi trường của Supabase, gắn tên miền riêng [TÊN MIỀN, nếu có]. Mỗi bước ghi rõ bấm vào đâu, gõ lệnh gì, và cách kiểm tra bước đó đã thành công. Cuối cùng liệt kê 5 lỗi người mới hay gặp và cách sửa.
```

### P23 · Giải thích code như giảng viên

_Khi nào dùng:_ AI viết code bạn chưa hiểu. Đây là cách học nhanh nhất.

```text
Giải thích đoạn code dưới đây cho một sinh viên năm [SỐ] ngành phần mềm:
1. Đoạn code này làm gì, trong 2 câu.
2. Giải thích từng khối, dùng ví dụ đời thường nếu khái niệm khó.
3. Có chỗ nào chưa tốt (bảo mật, hiệu năng, khó đọc) không, và nên sửa thế nào.
4. Cho mình 2 câu hỏi để tự kiểm tra xem đã hiểu chưa.

[DÁN CODE]
```

### P24 · Tìm và sửa lỗi (debug)

_Khi nào dùng:_ Code báo lỗi hoặc chạy sai mà chưa rõ vì sao.

```text
Code của mình đang gặp lỗi.
- Mong muốn: [điều lẽ ra phải xảy ra]
- Thực tế: [điều đang xảy ra]
- Thông báo lỗi: [DÁN NGUYÊN VĂN]
- Mình đã thử: [những gì đã làm]

[DÁN ĐOẠN CODE LIÊN QUAN]

Hãy nêu 2–3 nguyên nhân có khả năng nhất, xếp theo xác suất, cách kiểm tra từng nguyên nhân, rồi đưa ra bản sửa cho nguyên nhân có khả năng nhất. Giải thích vì sao bản sửa đó đúng.
```


## 06. Tự động hoá việc lặp lại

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
