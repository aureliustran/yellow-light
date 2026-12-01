---
id: ROM.TN-003
kind: event
parent: "[[ROM.TN]]"
status: agreed
updated: 2026-12-01
span: "GĐ2, sau giỗ ông 26/6, trước 16/7/2027"
phase: P2
event: "Buổi IELTS Speaking: Nhi hỏi thẳng, đội lốt câu hỏi Part 3, việc anh có gạt một người ở lab không; anh trả lời 'không' bằng một bài band 9 không chỗ hở, cô tin và nói 'Dạo này anh nói chuyện như người đang thắng'. Anh ra ngoài nghe điện thoại của lab; qua cửa kính, Nhi nhận ra cái dáng cô đã thấy từ bé ở nhà mình."
participants: ["[[CH.thuyen]]", "[[CH.nhi]]"]
calls: ["[[FN.thuyen.hai-to-nhap]] (bản nộp: câu trả lời band 9)"]
beliefs: ["[[B.thuyen-037]]", "[[B.thuyen-008]]", "[[B.nhi-001]]"]
must-show: "lời nói dối là một bài Part 3 hoàn chỉnh; nhịp cuối không thoại, ở POV Nhi, sau cửa kính"
must-hide: "mọi chữ làm lộ SEC-001 (tên, chức danh, tập đoàn của nhà Nhi)"
fuel: "câu hỏi thật đội lốt bài tập: Nhi hỏi được vì đang ở vai giám khảo"
cost: "Nhi tin anh, và chính vì tin nên lần đầu cô đo anh bằng cây thước cũ (mầm của breaks)"
aliases: [cửa kính, người đang thắng, buổi Speaking]
sources:
  - "tác giả 01/12: chọn c1 (cửa kính) của [[PROP-027]]"
  - "[[PROP-027]] c1: GEN.embed(The Godfather, cảnh cuối; trung thành)"
  - "[[ROM.TN]] mirror › crossing"
  - "assets/legacy/11-dan-y-phan-1.md ch.42 (buổi IELTS, câu của Nhi, 'anh cười cho qua'): chất liệu v1"
---
# ROM.TN-003 · Cửa kính

Cú giao nhau của mirror: anh đi lên tới cái ghế đúng lúc Nhi đi ra khỏi lâu đài, và cô là người thấy trước tiên. Chọn hướng `locked 01/12` (tác giả: c1); chi tiết beat là đề xuất.

**Sinh bởi:** `GEN.embed(The Godfather cảnh cuối, cast: người thành thứ mình thề không thành→Thuyên, người hỏi thẳng→Nhi, những người tới tôn→người ở lab, cánh cửa→cửa kính quán học; slot: trung thành)`. Field `generated-by` chờ bước 2 của [[PROP-025]].

**Bản nháp:** `claude/ban-nhap/rom-tn/cua-kinh.md` (`proposed 01/12`, Claude viết thử theo 6 beat).

**Mục tiêu:** chưa nối vào goal của node (ROM.TN chưa có `goals`). **Register:** kế thừa ô P2 (R2, R3 · nốt lạnh); nhịp 6 là nốt lạnh, không phải override.

**Nối:** [[ROM.TN-001]] (lần đầu anh đeo mặt tầng 17 với Nhi) → lá này (mặt tầng 17 không còn chỗ hở) → `breaks` (Nhi đo anh bằng cây thước cũ).

## beats `proposed`

1. **Chiến trường (R7).** Speaking Part 2: *Describe a successful person you know*. Nhi nói về một người không nêu tên; Thuyên chấm bằng giọng giám khảo, chuẩn, lạnh hơn mọi buổi. Nhịp hài theo [[PAT.caught-caring]] mở ra rồi tắt sớm: anh không để bị bắt.
2. **Câu hỏi thẳng.** Đổi vai, cô làm giám khảo Part 3: *Do successful people have to be ruthless?* Rồi một câu không có trên thẻ, về một người bị gạt khỏi danh sách nhân sự vận hành ở lab: "Anh có làm thế không?"
3. **Lời dối bình thản.** Một bài Part 3 band 9: mở ý, ví dụ, phản đề, kết. Câu trả lời là "không".
4. **Cô tin.** Cô cười, ghi điểm lên giấy nháp. "Dạo này anh nói chuyện như người đang thắng." Anh cười cho qua.
5. **Người ta tới.** Điện thoại sáng: người ở lab, lần hai, lần ba. Anh ra ngoài nghe, giọng làm việc.
6. **Cửa khép** (POV Nhi, như [[ROM.TN-001]]). Qua cửa kính: dáng đứng, cái gật đầu, cách anh để người kia nói hết rồi mới quyết. Cô đã thấy dáng ấy từ bé, ở những bữa cơm trong nhà mình. Cửa kính đóng lại sau một người khách đi ra; cô cúi xuống tờ giấy nháp có con số band 9 cô vừa cho anh.

## open

- SEC-001: POV Nhi ở P2 được nghĩ tới "những bữa cơm trong nhà mình" chưa ([[PROP-027]] câu 2).
- Việc ở lab: [[THR.LAB-001]] (Hà My bị gạt khỏi danh sách), gây ra lá này.
- Pattern của cảnh: gap `PAT.closing-door` chưa có trong `lib/`.
- Bảng `events` trong [[ROM.TN]] chưa thêm dòng này (file node đang có thay đổi của phiên khác).
