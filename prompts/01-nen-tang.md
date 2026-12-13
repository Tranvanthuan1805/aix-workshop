# Kho prompt AIX · ## 01. Nền tảng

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
