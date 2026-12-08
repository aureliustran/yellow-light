---
id: STO.display-blocks
kind: store
status: locked
updated: 2026-11-19
aliases: [khối hiển thị, bảng khối]
sources:
  - "_archive/nguon-v2/01c-rules-thanh-phan.md (chuyển 19/11)"
---
# STO.display-blocks · Bảng khối hiển thị

Bảng tra: loại tài liệu nhân vật nhìn thấy nguyên văn → khối viết trên trang → giao diện trang đọc dựng. Luật buộc dùng khối: [[LAW.display.blocks]]. Quy trình chuyển chương cũ (`npm run blocks`, `translations`, `chats`, `import`) vẫn ở `_archive/nguon-v2/01c-rules-thanh-phan.md`.

## 1. Khối

| Tài liệu | Khối | Giao diện |
| --- | --- | --- |
| Tin nhắn | `:::chat` (dòng `^ Tên: câu` để trả lời một tin) | Bong bóng chat |
| Email có nội dung đầy đủ | `:::email` | Hộp thư: chủ đề, Từ/Đến/Cc, thân thư |
| Soạn thảo văn bản (Notepad, Docs, file .md) | `:::editor Tên_file.md` | Cửa sổ editor, số dòng, font mono |
| IDE, terminal, code | `:::ide Tên_file.py` hoặc `:::ide Terminal` | Cửa sổ tối, số dòng, `$` cho lệnh |
| Bảng tính | `:::sheet Tên_file` + bảng Markdown | Bảng có cột A B C, số hàng |
| Ghi chú viết tay, danh sách, biên bản giấy | `:::note Tiêu đề` | Giấy kẻ dòng, chữ viết tay |
| Ghi chú lề (viết bên lề giáo trình) | `:::note ink Tiêu đề` | Giấy kẻ dòng, mực tím |
| Tiếng Anh, giọng Hà Tĩnh | `[[en: gốc \|\| dịch]]`, `[[ht: gốc \|\| dịch]]` | Gạch chân, chạm để đổi |

## 2. Quy ước từng loại

- **Bảng tính:** bảng là bảng. Danh sách việc cần làm, đồ cần mua, biên bản không phải bảng tính: dùng `:::note`. Đầu dòng `[x]` tô xanh (xong), `[~]` tô vàng (chờ), `[!]` tô đỏ (có vấn đề). Ô trống viết `(trống)`. Cột số căn phải bằng `---:`.
- **Ghi chú tay:** mỗi dòng danh sách là một gạch đầu dòng. Tiêu đề bỏ trống thì giấy không có tiêu đề.
- **Email:** các dòng đầu dạng `Từ:`, `Đến:`, `Cc:`, `Chủ đề:`, hết phần đầu bằng một dòng trống. Thân thư viết như văn bản thường. Email chỉ nhắc tới hay trích một câu thì không cần khối.
- **Editor:** mỗi dòng của file là một dòng trong khối. Tên file thêm ` @20` nếu đoạn này bắt đầu ở dòng 20 của file. Dòng tiếng Anh vẫn dùng được `[[en: … || …]]`.
- **IDE và terminal:** dòng lệnh bắt đầu bằng `$ `. Lệnh dài viết đủ như nhân vật gõ (`git commit -m "…"`), không tóm tắt.
- **Bản dịch trong khối:** `[[en: || ]]` và `[[ht: || ]]` dùng bình thường bên trong chat, email, editor, ghi chú. Không dùng chú thích cuối trang cho tiếng Anh hay Hà Tĩnh nữa.
