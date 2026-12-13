# AIX Workshop — Trang đăng ký (GitHub Pages + Google Sheet/Drive)

- **Giao diện:** `index.html`, chạy trên GitHub Pages → `https://tranvanthuan1805.github.io/aix-workshop/`
- **Dữ liệu:** Google Sheet "AIX Workshop - Danh sách đăng ký" (tab `DangKy` + `ThongKe`)
- **Ảnh minh chứng:** Google Drive → `AIX Workshop 13-12-2026/Ảnh minh chứng` (riêng tư, chỉ anh xem được)
- **Backend:** Google Apps Script (`apps-script/Code.gs`), miễn phí, chạy dưới tài khoản Google của anh

## Bước 1 — Bật backend Apps Script (5 phút)

1. Mở Google Sheet → **Tiện ích mở rộng → Apps Script**.
2. Xoá code mặc định, dán toàn bộ `apps-script/Code.gs` → Lưu.
3. **Triển khai → Tùy chọn triển khai mới** → biểu tượng bánh răng → **Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
4. Cấp quyền (Nâng cao → Đi tới dự án → Cho phép). Copy **URL ứng dụng web** (đuôi `/exec`).
5. Dán URL đó vào `config.js` ở dòng `SCRIPT_URL`.

> Sửa code Apps Script sau này: **Triển khai → Quản lý các lần triển khai → Sửa → Phiên bản mới**, URL giữ nguyên.

## Bước 2 — Lên GitHub Pages

1. Đẩy thư mục này lên repo **public** `aix-workshop` trên GitHub.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
3. Sau 1–2 phút có link: `https://tranvanthuan1805.github.io/aix-workshop/`

## Quản trị (ngay trong Google Sheet)

Mở lại Sheet sẽ có menu **AIX Workshop**:
- **Duyệt tất cả người đã follow GitHub.** Cột *Follow GitHub* được kiểm tra tự động qua GitHub API khi các bạn đăng ký.
- **Kiểm tra lại follow GitHub.** Dùng cho những bạn đăng ký trước rồi mới follow.
- **Gửi link Google Meet cho người đã duyệt.** Anh dán link Meet, script gửi email cho từng người và tick ô *Đã gửi link*. Gmail cá nhân gửi được khoảng 100 email/ngày.

Tab `ThongKe` có các số: tổng, chờ duyệt, đã duyệt, đã gửi link, còn chỗ, và danh sách email cần gửi để copy vào BCC.

## Cấu hình

- Hạn đăng ký và số chỗ nằm trong `CONFIG` ở `Code.gs` (mặc định đóng 20:00 12/12/2026, 100 chỗ) và `DEADLINE` trong `config.js`.
- (Tuỳ chọn) Thêm GitHub token: Apps Script → Cài đặt dự án → Thuộc tính tập lệnh → `GITHUB_TOKEN`.

## Kho prompt workshop

30 prompt mẫu dùng trong buổi 13.12 nằm ở thư mục [`prompts/`](prompts/):
- Trang xem và copy: `https://tranvanthuan1805.github.io/aix-workshop/prompts/`
- Tải trọn bộ: [`prompts/AIX-Prompt-Kit.md`](prompts/AIX-Prompt-Kit.md)
