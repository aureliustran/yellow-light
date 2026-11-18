---
id: THR.DR
kind: node
parent: "[[THR]]"
status: proposed
updated: 2026-11-14
participants: ["[[CH.thuyen]]"]
axes: [AX2, AX6]
weight: {P1: B, P2: A, BREAK: B, AFTER: B, POST: pending}
aliases: [TH.DR, Drone]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
---
# THR.DR · Drone

Sinh từ đồ ăn đặt cho Nhi (chốt 23/10), cắm cờ, bị gạt đúng, luận văn Phần Lan, startup Phần 3, Khải nhảy vào Phần 4 (`proposals/_merged/cay-tuyen.md`).

**Khung** (T2, 10/11): chỉ có `weight`; mọi mục khác chờ chuyển.

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R4 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
|  | R4, R1 | R4 | R4 | R4 |

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
|  | B | A | B | B | chờ |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## gaps

- `arc`, `goals`, `relation`, `state`, `style`, `voice`, `laws`, tình tiết: chờ chuyển.
