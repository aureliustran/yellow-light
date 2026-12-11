---
id: SOL.DT
kind: node
parent: "[[SOL]]"
status: proposed
updated: 2026-11-14
participants: ["[[CH.thuyen]]"]
axes: []
weight: {OPEN: A, P1: B, P2: A, BREAK: C, AFTER: S}
style: {BREAK: REG.day, AFTER: REG.day}
aliases: [SL.DT, Đời sống Thuyên]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
---
# SOL.DT · Đời sống Thuyên

Phòng trọ, bún riêu (đơn vị tiền), Casio, Crocs, ảnh aesthetic, Locket; phần hiện tại của ch.1–6; *Nước lạnh*; câu đùa thưa dần, thôi quy ra bún riêu; chẩn đoán (node chủ của tình tiết hiện sinh không có cảnh riêng, Q-029).

**Khung** (T2, 10/11): chỉ có `weight`; mọi mục khác chờ chuyển.

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R1 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
| R1, R6 | R1 | R1 thưa dần | **R7, R8** `chốt 28/10` | **R7** (registers.md §2.3 ở đáy) → R1 |

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| A | B | A | C | S |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## seed

| Chất liệu | Nuôi | Nguồn | Trạng thái |
| --- | --- | --- | --- |
| Triển lãm thiên văn / kính thiên văn, P1: anh đi một mình, cuối tuần, chụp ảnh (ảnh aesthetic, Locket). Ở đó có bản in đẹp của cuốn tinh vân ([[OBJ-002]]), lật đến cuối thì thiếu bài đăng, chỉ có tên thật người dịch → mở hồi tưởng của [[PAST.T.PV]]. Về sau đi cùng Nhi, anh thuộc lối đi và góc chụp đẹp (buổi ấy ở storyline riêng, không thuộc PAST.T; tác giả 11/12) | [[PAST.T.PV]] `entry` | tác giả 10/12; [[PROP-037]] §4.8 | `proposed` (P1 tác giả chọn 10/12; cảnh chưa chốt) |

## gaps

- `arc`, `goals`, `relation`, `state`, `style`, `voice`, `laws`, tình tiết: chờ chuyển.
