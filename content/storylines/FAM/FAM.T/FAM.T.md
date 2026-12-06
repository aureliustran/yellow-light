---
id: FAM.T
kind: node
parent: "[[FAM]]"
status: proposed
updated: 2026-11-14
participants: ["[[CH.thuyen]]"]
axes: [AX3, AX8]
weight: {OPEN: A, P1: C, P2: S, BREAK: B, AFTER: SS}
style: {OPEN: REG.hoi-tuong, BREAK: REG.so-cai, AFTER: REG.day}
aliases: [GD.T, Nhà Thuyên]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "_archive/tuyen/qua-khu/thuyen.md §6.9 (chuyển 11/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
  - "tác giả 11/11 (FAM.T định nghĩa, nối PAST.T qua giao điểm)"
---
# FAM.T · Nhà Thuyên

Cuộc gọi bốn phút mười hai giây, áo sơ mi trắng, giỗ ông và lời khoe 50 triệu, chiến tranh lạnh, trị liệu gia đình (`proposals/_merged/cay-tuyen.md`).

Nhà Thuyên: mẹ, bố, em trai Khánh, và Thuyên là con cả. Thuộc tính tĩnh của từng người ở gói [[CH.thuyen]] (mục *gia đình*, *em trai Khánh*) và các hàm [[FN.thuyen.thieu]] (thước di động), [[FN.thuyen.quan-su]] (thao túng em, nguồn thứ hai). Node này **định nghĩa quan hệ** trong nhà; tình tiết quá khứ của nhà là lá của [[PAST.T]], đọc định nghĩa ở đây qua giao điểm [[X-019]] `proposed 11/11`.

**Mục:** `weight` · `laws` · `relation` · `handoffs` · `gaps`.

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R1 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
| R6 · *R8* (qua PAST.T) | R1 (cuộc gọi tám giờ) | R1 chua · *R9* (giỗ ông, khoe 50 triệu) | **R8** `chốt 28/10` | R7 → thoại gọi tên (trị liệu) |

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| A | C | S | B | SS |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## laws

### FAM.T.R1
FAM.T không có node con `proposed 11/11`.

### FAM.T.R2
Quá khứ của nhà (trước hiện tại) **chỉ định nghĩa**, không sinh lá ở FAM.T `proposed 11/11`. Hồi tưởng về nhà phục vụ mục tiêu của [[PAST.T]] nên là lá của PAST.T; PAST.T đọc `relation`, `laws` của FAM.T qua `share` của giao điểm [[X-019]]. Tình tiết gia đình ở hiện tại (từ tuần summit trở đi) là lá của FAM.T.

### FAM.T.R3
Không câu nào của người kể (hoặc của mẹ) nói mẹ thương ai hơn `locked 30/10`.

### FAM.T.R4 · Giáp nói, cần giấu `locked 30/10 đêm`
- **Giáp** (định kiến, cay đắng, khinh về người nhà) được nói, trong giọng đứa trẻ hoặc cái tôi độc (Ngạo); có logic, có chỗ sai (khái quát quá đà); người kể không xác nhận.
- **Cái cần** (được ôm, được nhìn): quãng 1 gọi tên bằng chữ trẻ con theo đường mất lời; từ quãng 2 chỉ hành vi. Nói giáp, giấu cái cần.
- Cạnh giáp đặt được một chi tiết người kể thấy mà đứa trẻ không đọc ra (vết nứt). **Mẹ có cái ấm kín** `locked 14/11` (tác giả): mẹ có làm những việc tử tế cho anh (gỡ xương cá); đứa trẻ thấy việc nhưng nỗi uất hận đè lên, nên không ghi nhận ([[FN.thuyen.gat-tinh-thuong]], tầng nhỏ tuổi; trước 6/12 là B.thuyen-004). Người kể chỉ đặt việc, không gọi tên cái tử tế, không nói mẹ thương ai hơn (R3).
- Trước summit không có giáp nói về nhà: chỉ cảm xúc không chủ. Ở hiện tại giáp hiện qua Ngạo, tếu, không qua tuyên bố.
- Cấm: người kể đồng tình với giáp; câu nói mẹ thương ai hơn (kể cả trong ngoặc kép); gọi tên "thiếu thốn" từ quãng 2.

## relation

Luật nền (tác giả, 23:30–23:51 ngày 30/10): con đầu bị nghiêm khắc, con một được thương hơn. Giữ sự mất cân bằng cảm xúc của Thuyên (anh gánh quá nhiều vai), nên em không phải chỗ dựa. Luật canon vẫn đứng: không câu nào của người kể (hoặc của mẹ) nói mẹ thương ai hơn.

Giai đoạn: OPEN gồm cả quá khứ (mầm non → hết thực tập). Các giai đoạn P1 → AFTER: chưa định nghĩa (gaps).

### Cấu trúc
- Thuyên là **con cả, có một em trai** `locked 30/10`. Tuổi chênh: 5 (chốt ở [[CH.thuyen]]); em ra đời khi anh học mầm non lớn; 15 tuổi ở summit; tên Khánh.
- Em **quậy, nghịch, năng động**; người ta khen "nghịch mà khôn" `locked 30/10`. Cùng loại lỗi, em được tha ("trẻ con mà"), anh bị dạy.
- Em **ích kỉ vô tư**: không lấy đồ của anh, nhưng "phần ai người nấy lấy". Bố mẹ ép chia thì anh chia, em im và vui vẻ nhận thêm `locked 30/10`. Không thù, không cảm ơn.
- Thuyên **không yêu người nhà, kể cả em, dù em không có lỗi**. Em khuấy động mọi người nhưng với anh nhà càng u ám hơn `locked 30/10`. Anh lạnh với em và **không trách mắng em khi em làm điều tương tự** `locked 30/10`: không dạy tức là không đầu tư, mẹ đọc ra là "không thương em"; đồng thời anh không lặp lại cách của mẹ.
- Mỗi quãng cần một khoảnh khắc nhỏ để người đọc thấy anh *có thể* yêu (em chia kẹo, gọi "anh ơi"); anh đáp "ừ" như đáp một việc `proposed`.

- Tên và tuổi đã chốt ở [[CH.thuyen]]: em trai **Khánh**, sinh 2009, kém Thuyên 5 tuổi. Trong lời kể POV Thuyên, Khánh là "nó".

### Thuyên → Khánh: trách nhiệm con cả và thao túng
- Em là **người đầu tiên anh thao túng** `locked 30/10`: anh quan sát, biết em thích gì ghét gì, "tương đối đơn giản"; ví dụ bằng chứng em trốn xem điện thoại để ép em làm theo yêu cầu của anh.
- Cơ chế `proposed`: em khóc là lỗi của anh, nên anh không quát, không đánh, phải làm cho em nghe mà không khóc. Anh **không bao giờ mách** (bài học *nói thật mới bị*): thứ anh trao đổi là *khả năng* mách, im lặng là tiền. Đổi chác nhẹ, em luôn nhận lại một thứ; anh không đắc ý (B.thuyen-031).
- Đây là **gốc của "đọc người để thắng"** (GĐ2 mất dòng 4), của B.thuyen-015, và của nguồn thứ hai tài quân sư (biết người ta thiếu gì).
- **Hòa khí học sau, từ Vũ vực anh dậy** (4–5/2021; bản cũ ghi nhầm 2023) `locked 30/10`. Em dạy anh đọc, Vũ cho anh lý do đọc để làm gì (chuyền thay vì thắng) `proposed`.

### Mẹ, bố → Thuyên: cây thước di động (AX3)
- Cơ chế thước di động (so sánh có chọn lọc, cãi cùn khi anh vượt, thằng Lâm): chủ là [[FN.thuyen.thieu]] (11/11); FAM.T chỉ giữ quan hệ.
- Mẹ chê anh không biết thương người trong khi mẹ không ôm anh: người đọc tự thấy vòng, người kể không chỉ ra.
- Tối đa ba tên lặp lại `proposed`: Nam (giỏi chung), Lâm (Toán), một đứa biết thương người.

## handoffs

Chỗ đặt trong interlude, cho lần viết lại [[PAST.T]]. Mỗi việc thành một lá PAST.T khi viết lại (đọc FAM.T qua [[X-019]]).

| Việc | Interlude | Ghi chú |
| --- | --- | --- |
| Chia (kẹo lạc của bác gái) | *Nhục nhã* | Sau cái phích; kẹo lạc đã có ở ch.4; chia lần 2 ở lớp 7, lần 3 khi lớn về quê |
| Thao túng em lần đầu | *Hả hê* | Lớp 7, em khoảng lớp 2–3; thiếu bằng chứng điện thoại thì thay bằng bí mật khác |
| Lâm và cãi cùn | *Hả hê* | Gộp vào cảnh cãi mẹ đã có ở ch.5 v4, không thêm cảnh |
| "Tin thì được cái chi" | *Tủi hổ* | Lần thứ hai thước dịch; anh đoán trước và vẫn thua (lần cãi 1) |
| Mẹ khen Nam / so sánh | *Tiếc nuối*, *Nhục nhã* | Đã có 1.4b |
| Vũ có là "con nhà khác biết thương người" | — | Chờ tác giả; cảnh Vũ thăm bố mẹ đã có sẵn |
| Cảnh người vượt thước của anh, anh định nói "nó khác" | GĐ1 hoặc HP | Giao RM/TH: Q-056 |

