---
id: FN.thuyen.hai-to-nhap
kind: function
status: proposed
updated: 2026-12-10
parent: "[[CH.thuyen.mechanics]]"
type: method
from:
  - "[[V.thuyen-006]]"
aliases: [fn.thuyen.hai-to-nhap, hai tờ nháp]
sources:
  - "tác giả 13/11 (tactics của value tạo ra method; migrate từ gói niềm tin)"
  - "[[world/characters/thuyen/CH.thuyen.beliefs]]"
---
# FN.thuyen.hai-to-nhap

Làm hai sản phẩm: một bản để nộp, một bản để giữ.

```
in        phải nộp một thứ cho người chấm theo chuẩn của họ: một bài làm, một câu trả lời, một cảm xúc
when      từ lớp 6 (*Cách ngắn*, [[PAST.T.PV-001]]: cách sách cho người chấm, cách ngắn của mình); áp cho cảm xúc từ lớp 9 (phiếu khảo sát, [[PAST.T-012]])
body      làm bản trình nộp theo chuẩn của người chấm → giữ bản thật theo chuẩn của mình
          → với cảm xúc: đưa câu trả lời khớp barem, giữ sự thật bên trong lại
out       hai sản phẩm; người chấm chỉ thấy một
effects   lần duy nhất anh nói thật nhu cầu là với một cái phiếu, và không ai đọc
uses      B.thuyen-021
render    none
```

## notes

- 10/12 (tác giả): B.thuyen-005, B.thuyen-008 xóa; chúng là cách đối phó, cách giải quyết vấn đề thông minh mà Claude đã đọc từ sự kiện rồi gán thành niềm tin. Hàm này là chỗ duy nhất giữ hành vi. Hình tượng hai tờ nháp (sự kiện lớp 6) bỏ, thay bằng *Cách ngắn* ([[PROP-037]] §4.1); id giữ để liên kết cũ còn dùng. Chữ "tờ thứ hai" giữ (tác giả 10/12): ở mạch hiện tại, anh gọi bản giữ lại là tờ thứ hai.
- Migrate 13/11 từ B.thuyen-005 (toàn bộ) và phần cách đối phó của B.thuyen-008. Thân hàm do Claude dựng từ định nghĩa niềm tin, chờ tác giả.
