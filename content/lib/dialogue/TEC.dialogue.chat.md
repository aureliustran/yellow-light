---
id: TEC.dialogue.chat
kind: style
grain: move
status: locked
updated: 2026-11-28
aspect: dialogue
force: mac-dinh
applies-to: "khối :::chat"
effective: "OPEN → POST"
check: human
aliases: [emoji và tách tin, luật tin nhắn]
sources:
  - "_archive/nguon-v2/01d-rules-thoai-than-mat.md §5 (chốt 10/10; chuyển 28/11)"
---
# TEC.dialogue.chat · Tin nhắn: emoji và tách tin

Luật chung cho khối `:::chat` ([[STO.display-blocks]]). Kênh nào dùng cho việc gì: [[SET.nhan-tin]]. Viết tắt chỉ trong tin nhắn: [[TEC.dialogue.natural]] bước 3. Chi tiết từng nhân vật ở giọng của người ấy.

## steps

1. **Emoji có thể là một tin riêng.** Gửi riêng một dòng "😭😭😭" thì đọc như một tiếng kêu, mạnh hơn gắn đuôi câu.
2. **Giảm kết thúc câu bằng emoji.** Đuôi câu trơn là mặc định.
3. **Giảm tần suất emoji.** Trong một khối chat, đa số tin không có emoji; emoji xuất hiện ở chỗ cảm xúc bật lên, không rải đều.
4. **Vị trí linh hoạt** khi tin có emoji: cuối tin, chèn giữa tin ("chị 🙄 lại thế"), hoặc tách hẳn thành tin riêng.
5. **"?", "??", "…" cũng là một tin:** một phản ứng hoàn chỉnh (ngơ ngác, thách, hoặc chờ).
6. **Một ý chẻ thành nhiều tin** theo nhịp cảm xúc: tiếng bật đứng riêng, rồi nội dung, rồi phản ứng.

## dials

- Thuyên không gửi tiếng bật bằng chữ ("ơ", "hả"), nhưng được gửi "??" hoặc một tin chỉ có emoji ([[CH.thuyen.voice]]).

## fails

- Emoji ở cuối mọi tin; emoji rải đều cả khối.

## samples

```
:::chat
Chủ tọa: Học sinh có tán tỉnh bé k?
> ??
> vc chị nghĩ em là kiểu người thế à
> 😭😭😭
> e k dám
:::
```

Đọc nhịp: "??" là ngơ, câu tiếp theo là cãi, "😭😭😭" là nũng (một tin riêng, không gắn vào câu), "e k dám" để trơn, chốt lại. Chỉ có một tin emoji trong năm tin.
