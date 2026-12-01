---
id: THR
kind: node
parent: "[[TREE]]"
status: proposed
updated: 2026-11-28
participants: []
axes: [AX4, AX5, AX6, AX3]
weight: {OPEN: A, P1: SS+, P2: SSS, BREAK: SSS, AFTER: A}
style: {default: REG.dau-tri}
aliases: [TH, Tuyến thriller, đấu trí]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
---
# THR · Tuyến thriller, đấu trí

Gốc của các node `THR.*`. Khung (T2, 10/11): chỉ có `weight` và `children`; mọi mục khác chờ chuyển.

## game `locked 19/10` · chuyển 28/11

Cờ và bài: ai tưởng mình là gì, thật ra là gì. Chuyển từ `00-quyet-dinh-v2.md` §6. Phần của từng người cũng ghi ở thẻ ([[CH.khai]] `purpose`, [[CH.diep-anh]] `purpose`).

- `locked` Thuyên **nghĩ mình là bàn cờ**. Thực chất anh là **một lá bài tự vận hành, tự biến mình thành át chủ bài**.
- `locked` **Khải là người chơi.**
- `locked` **Morpheus là át chủ bài một cách tự nguyện, cho Khải.**
- `locked` **Diệp Anh nghĩ mình là người chơi, cầm lá bài Thuyên.**
- `proposed` Bảng nhận thức: Thuyên tưởng mình là bàn cờ, thật ra là lá bài; Diệp Anh tưởng mình là người chơi, thật ra là lá bài trong tay Khải; Morpheus và Khải biết đúng mình là gì, và cả hai thắng ở Phần 1.
- `proposed` Hai trò chơi: Thuyên chơi cờ (thông tin công khai, đọc thế); trò thật là bài (lá úp, chọn lúc đánh). Chữ "lật bài" vốn đã là ngôn ngữ của bài.
- `proposed` Át chủ bài chỉ đánh được một lần: Khải đánh lá Thuyên để hạ lão Tuấn; blacklist là bỏ lá đã dùng.
- `proposed` Từ vựng: POV Thuyên dùng từ của cờ (bàn cờ, quân, nước đi, thế); *Đen* dùng từ của bài (lá, tay bài, úp, đánh, át), không một chữ "cờ".
- `proposed` Morpheus chọn Khải vì Khải không dùng cạn lá của mình. Phần 1 vẫn ẩn danh tính; trong *Đen* chỉ nhắc "lá át" một lần.
- `proposed` Phần 4: cặp Khải – Morpheus (gắn bằng tính toán) đối đầu cặp Nhi – Thuyên (gắn bằng lòng tin). Nhi đối mặt Khải; Thuyên đối mặt Morpheus, CTO với CTO. Arc của Thuyên: từ lá bài không biết mình là bài đến át chủ bài tự nguyện.

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| A | SS+† | SSS† | SSS† | A |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## style `proposed 13/11`

Style mặc định của tuyến: **[[REG.dau-tri]]** (R4 Đấu trí), rút từ ma trận `rules/registers.md` §3 (cột mặc định của các node con). Mọi node con và tình tiết kế thừa, trừ khi node khai register khác (mục `style` của node). Phần cứng của [[STY.default]] luôn áp. Luật: [[LAW.default]] cộng mục `laws` của từng node.

## children

[[THR.MO]] · [[THR.LAB]] · [[THR.MODEL]] · [[THR.LM]] · [[THR.T18]] · [[THR.DR]]

## gaps

- `arc`, `goals`, `style`, `voice`, `laws`: chờ chuyển.
