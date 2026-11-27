---
id: ROM.TD
kind: node
parent: "[[ROM]]"
status: proposed
updated: 2026-11-15
participants: ["[[CH.thuyen]]", "[[CH.diep-anh]]"]
axes: [AX5, AX6]
weight: {OPEN: B, P1: S, P2: C, BREAK: B, AFTER: C}
style: {BREAK: REG.dau-tri, AFTER: REG.day}
aliases: [RM.TD, Thuyên – Diệp Anh]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
---
# ROM.TD · Thuyên – Diệp Anh

Fan service tháng 11–12, 31/12, dừng thân mật, đổi phe. Nửa romance; nửa liên minh ở `THR.LM` (`proposals/_merged/cay-tuyen.md`).

**Khung** (T2, 10/11): chỉ có `weight`; mọi mục khác chờ chuyển.

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R2 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
| R2 | R2, R4 | R2, R3, R4 | R4 · *R8* | R7 |

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| B | S | C | B | C |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## gaps

- `arc`, `goals`, `relation`, `state`, `style`, `voice`, `laws`, tình tiết: chờ chuyển.
