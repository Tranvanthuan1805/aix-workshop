# Kho prompt AIX · ## 05. Đưa lên sản phẩm thật và học code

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
