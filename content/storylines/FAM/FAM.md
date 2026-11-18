---
id: FAM
kind: node
parent: "[[TREE]]"
status: proposed
updated: 2026-11-10
participants: []
axes: [AX3, AX6, AX8]
weight: {OPEN: A, P1: A, P2: S, BREAK: SS, AFTER: SS}
style: {default: REG.doi-thuong}
aliases: [GD, Tuyến gia đình]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
---
# FAM · Tuyến gia đình

Gốc của các node `FAM.*`. Khung (T2, 10/11): chỉ có `weight` và `children`; mọi mục khác chờ chuyển.

**Gia đình ở trục hiện tại** (2024–2025 trở đi), tách khỏi `PAST` (quá khứ); giao `THR` rất nặng (`proposals/_merged/cay-tuyen.md`).

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| A | A | S | SS | SS |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## style `proposed 13/11`

Style mặc định của tuyến: **[[REG.doi-thuong]]** (R1 Đời thường), rút từ ma trận `rules/registers.md` §3 (cột mặc định của các node con). Mọi node con và tình tiết kế thừa, trừ khi node khai register khác (mục `style` của node). Phần cứng của [[STY.default]] luôn áp. Luật: [[LAW.default]] cộng mục `laws` của từng node.

## children

[[FAM.T]] · [[FAM.N]]

## gaps

- `arc`, `goals`, `style`, `voice`, `laws`: chờ chuyển.
