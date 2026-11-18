---
id: THR.T18
kind: node
parent: "[[THR]]"
status: proposed
updated: 2026-11-14
participants: ["[[CH.thuyen]]"]
axes: [AX6]
weight: {OPEN: C, P1: A, P2: S, BREAK: SSS, AFTER: A}
style: {BREAK: REG.so-cai}
aliases: [TH.T18, Tầng 18]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
---
# THR.T18 · Tầng 18

Khải truy dấu vết, Morpheus (*khách*, bay sang Mỹ), lật bài 15/7 (`proposals/_merged/cay-tuyen.md`).

**Khung** (T2, 10/11): chỉ có `weight`; mọi mục khác chờ chuyển.

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R4 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
|  | R4 | R4 | **R8** (blacklist, bảng giá người) `chốt 28/10` · R5 cho interlude Khải | R4 |

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| C | A | S | SSS | A |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## gaps

- `arc`, `goals`, `relation`, `state`, `style`, `voice`, `laws`, tình tiết: chờ chuyển.
