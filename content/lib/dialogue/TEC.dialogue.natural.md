---
id: TEC.dialogue.natural
kind: style
grain: move
status: locked
updated: 2026-11-28
aspect: dialogue
force: bat-buoc
applies-to: "*"
effective: "OPEN → POST"
check: human
sources:
  - "_archive/nguon-v2/01-rules-viet.md, Lời thoại"
  - "_archive/nguon-v2/01d-rules-thoai-than-mat.md §1, §2 (chốt 10/10; chuyển 28/11)"
---
# TEC.dialogue.natural · Thoại tự nhiên

Lời thoại viết như người nói thật. Thuộc [[STY.default]], luôn bật ở mọi register, kể cả R0; chỉ nới bằng `except` kèm lý do.

## steps

1. Tự nhiên, có thể lan man, ngắt quãng; có âm đệm (ừm, à, ơ, haha, ơ hay…).
2. Thoại nói viết đầy đủ, không viết tắt ("mày", "tao", "không"); chữ tục theo `LAW.swearing.levels` (trên site viết đủ, trong `:::chat` viết tắt; chốt 01/11, thay luật viết tắt cũ).
3. Viết tắt (t, m, k…) chỉ dùng trong tin nhắn; tin nhắn viết như chat thật, mỗi tin một dòng.
4. **Âm đệm và chỗ ngắt** `locked 10/10`: người thật không nói câu nào cũng trọn vẹn.

| Loại | Ví dụ |
| --- | --- |
| Âm đệm đầu câu | "Ừm.", "À…", "Ơ…", "Thì…", "Ờ thì…", "Kiểu…" |
| Thán từ | "Ơ hay.", "Trời.", "Ôi dào.", "Hừm.", "Chậc.", "Xì.", "Hứ." |
| Đuôi câu | "nhỉ", "nhé", "á", "cơ", "đấy", "hả?", "hử?" |
| Bỏ lửng | "Em định nói là…", "Chị không… thôi." |
| Bị cắt ngang | "Em chỉ—" / "Biết rồi." |
| Tự sửa | "Ở lại… à không, chắc là ở lại." |
| Lặp để nghĩ | "Đi. Đi chứ." |
| Cười lẫn vào câu | "haha", "hì", "phì" |
| Kéo chữ khi chọc, nũng | "thôi điii", "chịii", "sao cơơ" |

5. **Âm thanh trên trang** `locked 10/10`: ký hiệu `…` hụt hơi, bỏ lửng; `~` kéo dài, lên giọng; `—` bị cắt ngang; lặp âm đầu ("e… em") khi run. Mỗi âm thanh đi kèm một vế lời kể (cao hơn nửa nốt, nghẹn trong cổ, bật qua mũi).

| Trạng thái | Âm |
| --- | --- |
| Ngại | "um…", "ừm…", "ơ…" |
| Thở | "hah…", "hà…", "hự" (bất ngờ), "phù…" |
| Rên, nén | "ưm~", "ah~", "hn…", "ưm—" |
| Nhột, giật mình | "á!", "hí…" |
| Cười giữa chừng | "hì", "phì", "ha…" |
| Nấc | "hức" (chỉ ở chỗ yếu nhất) |
| Đáp | "ừ…", "dạ…" |

   Kéo chữ ba đến bốn chữ ("chịiii~"); có "~" khi còn nghịch, bỏ "~" khi đã yếu; không kéo chữ khi đang thú nhận hay khóc.

## dials

- **Mật độ** `locked 10/10`: thoại thường khoảng một trong ba, bốn lượt có âm đệm hoặc chỗ ngắt; lúc căng, ngượng, cãi thì dày hơn; lúc thân mật câu nào cũng có. Mỗi câu ngắt tối đa hai lần; không chuỗi dấu ba chấm.
- **Âm đệm là thước đo nhân vật và quan hệ:** mỗi người một kiểu, ghi ở `dialogue` trong giọng của người ấy ([[CH.thuyen.voice]], [[CH.nhi.voice]], [[CH.vu.voice]], [[CH.diep-anh]], [[CH.khai]]). Người lớn quê Thuyên: âm đệm theo giọng Hà Tĩnh ("rứa", "mô", "nờ", [[LAW.dialect.ha-tinh]]).
- Tin nhắn: [[TEC.dialogue.chat]].

## fails

none

## samples

none
