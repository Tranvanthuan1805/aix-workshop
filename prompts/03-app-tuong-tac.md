# Kho prompt AIX · ## 03. App nhỏ có tương tác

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
