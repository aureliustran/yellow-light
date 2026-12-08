---
id: PAST.N
kind: node
parent: "[[PAST]]"
status: agreed
updated: 2026-11-14
participants: ["[[CH.nhi]]"]
axes: [AX7, AX3]
weight: {OPEN: C, P1: B, P2: B, BREAK: B, AFTER: A}
aliases: [QK.N, Quá khứ Nhi]
sources:
  - "_archive/tuyen/README.md §4"
  - "_archive/tuyen/qua-khu/nhi.md (chuyển T3, 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
---
# PAST.N · Quá khứ Nhi

Bảng neo của Nhi, độ **mỏng**: chỉ những mảnh sinh niềm tin mà hiện tại dùng, kể bằng POV Nhi hoặc interlude (`locked 26/10`, Q-025). Khuôn neo: [[PAST]] (năm trường). Chuyển từ `_archive/tuyen/qua-khu/nhi.md` (T3, 10/11). Phần lõi nhân vật (cửa hàng, ranh con, màu hồng, gu tự khai, gu đồ uống, lâu đài) đã ở gói [[CH.nhi]], [[CH.nhi.beliefs]], [[CH.nhi.voice]] và các hàm `FN.nhi.*`; node này không chép lại.

**Mục:** `goals` · `scope` · `weight` · `laws` · `events` · `beliefs` · `pages` · `dropped` · `handoffs` · `gaps`.

## goals

### PAST.N.G1

- **statement:** quá khứ của Thuyên là cỗ máy sinh nỗi đau cho một người siêu thông minh. Quá khứ của Nhi có mục tiêu khác: làm ra con người, cái gu, sự khéo và sự đanh đá của cô, và cho cô một ván riêng để cô không chỉ là "người yêu Thuyên" (vết xe đổ v1).
- **serves:** [[PAST]] PAST.G1 · AX7, AX3, AX6
- **status:** `locked 30/10` (hướng)

## scope

- **Phạm vi:** gia đình (bố, mẹ, Khải), sự khéo và sự đanh đá, shop và KOC, hội đồng thời trước 10/2024 (PAST.N.HD, §4). Thảo và người yêu cũ: **bỏ** (chốt 31/10); Misha thay vai người yêu cũ (§5).
- `locked 29/10` **Nhi luôn 19 tuổi ở hiện tại. Hiện tại là 2024, nên Nhi sinh 2005.**

  | Lớp | Năm học |
  | --- | --- |
  | 1 | 2011–12 |
  | 7 | 2017–18 |
  | 8 | 2018–19 |
  | 9 | 2019–20 |
  | 10 | 2020–21 |
  | 11 | 2021–22 |
  | 12 | 2022–23 |
  | RMIT | từ 9/2023; hiện tại là năm 2 |

- `locked 30/10` Nhi cao 1m62. Thuyên cao 1m83.
- `locked 29/10` Mọi mốc quá khứ của Nhi trên trang cũ (viết theo năm sinh 2007) **lùi 2 năm**. Thứ trong tuần kiểm bằng code khi sửa.
- **Ranh dưới 18 tuổi** `locked 23/10, bible §4.2`: không có yếu tố gợi dục nào trong mảnh quá khứ. `locked 31/10` Ảnh tự làm mẫu ở quá khứ **có tả cơ thể** (dáng, vóc, tư thế, cách đồ rơi trên người), trong đúng ranh trên: không có yếu tố gợi dục khi cô dưới 18 tuổi.
- **Register** `locked 31/10`: mảnh PAST.N viết bằng register ấm và sắc (R1, R2, R6 nhẹ), không R8. Điền ô "chờ" của PAST.N ở `rules/registers.md` §3 khi tác giả duyệt.

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R6 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
| R6 theo giọng POV | chờ | chờ | chờ | chờ |

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| C | B | B | B | A |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## laws

### PAST.N.R1
Không có yếu tố gợi dục nào khi Nhi dưới 18 tuổi; ảnh tự làm mẫu ở quá khứ có tả cơ thể (dáng, vóc, tư thế, cách đồ rơi trên người) trong đúng ranh ấy `locked 23/10, 31/10`.

### PAST.N.R2
Register ấm và sắc (R1, R2, R6 nhẹ), không R8 `locked 31/10`.

### PAST.N.R3
Mọi mốc quá khứ của Nhi trên trang cũ (viết theo năm sinh 2007) lùi 2 năm; thứ trong tuần kiểm bằng code khi sửa `locked 29/10`.

### PAST.N.R4
Mỗi mảnh là một lần cô chọn công cụ: khéo hay đanh đá ([[FN.nhi.cong-cu]]).

### PAST.N.R5
Ở phần mở đầu chỉ có mảnh vụn trong các interlude 1b–5b; không kể trọn neo nào. Quá khứ thật của Nhi, từ N.4, để sang GĐ1, sau giao điểm đề "boyfriend" 8/12 (cũ X-05) `locked 31/10` (Q-050).

### PAST.N.R6
Kênh K17 (Q-001) `locked 29/10`: Tài khoản và shop không bao giờ có gia đình, nhà riêng, sự kiện của Astrea; handle không dùng "Sóc". Thuyên thấy: giàu, hot mạng, khớp K3. Dòng đầy đủ: `proposals/_merged/q-001-thuyen-biet-than-phan-nhi.md` §4.

## events

Bảng sinh tay tạm, cho tới khi `canon:check` sinh từ các lá:

| Lá | Mốc cũ | Thời điểm | Sự kiện | Trạng thái |
| --- | --- | --- | --- | --- |
| [[PAST.N-001]] | N.1 | 8 tuổi, 2013 (cũ 2015) | Màu be | `page` |
| [[PAST.N-002]] | N.3 | cấp 2 (2017–20) | Lần đầu đanh đá trước người lớn | `agreed` |
| [[PAST.N-003]] | N.4 | 16 tuổi, 2021 | Lượt 1 mai mối, tắt bằng sự khéo | `agreed` |
| [[PAST.N-004]] | N.4b | 2021 → 10/2024 | Lượt 2 mai mối, ngầm | `agreed` |
| [[PAST.N-005]] | N.6 | lớp 12 (2022–23), 3/2023 | Hồng | `page` |
| [[PAST.N-006]] | N.7 | lớp 10 (2020) → đại học | Cửa hàng lớn lên | `agreed` |

Bỏ: N.2 (motif chỗ ngồi đã có ở hiện tại, 3b *Màu giấy can*) `locked 31/10`; N.5 gộp vào N.7 `locked 31/10`. Các interlude Nhi ở hiện tại (*Hồng cánh sen*, *Xanh cổ vịt*, *Ánh xanh màn hình*, *Nâu cà phê*…) không thuộc PAST.N; chỉ trích khi chúng gọi lại một neo.

## beliefs

Bản chính ở [[CH.nhi.beliefs]] (khuôn hai lớp). Bảng dưới giữ nguồn và chỗ tiêu thụ theo bảng cũ. Mã theo nhân vật (`B.nhi-<số>`, 11/11); niềm tin đi theo người mang nó, không theo node, nên PAST.N.HD không có dải riêng.

**Mã** (11/11): `B.nhi-001` … `B.nhi-006` (cũ BL-040 … BL-045).

| NT | Niềm tin (lời Nhi) | Sinh ở | Tiêu thụ ở hiện tại |
| --- | --- | --- | --- |
| B.nhi-001 | *Thứ mình chọn thì đẹp thật, kể cả khi không ai biết mình là con ai.* | N.6, N.7 | Shop, KOC; vì sao cô ghét bị nhìn là "con ai"; hợp tác shop với Thuyên; Phần 3 |
| B.nhi-002 | *Làm gì cũng có người dọn.* | Khải thu xếp những việc nhỏ suốt từ bé; N.7 (dòng gộp từ N.5) | Ch.1 và ch.5: Thuyên đọc trúng bề mặt mà sai ("chưa phải tự trả tiền sửa xe bao giờ", "chưa từng phải làm gì để có cái ghế ấy"); 4b: Khải dọn tấm thiệp, "Lần này đừng để anh phải dọn", ngực cô co lại; 5b: việc dọn ấy cho cô cái ghế hàng hai; nấc 6 thẻ Nhi: lần đầu không có ai dọn (ngày gãy); Phần 4 |
| B.nhi-003 | *Người ta gật vì cái họ. Muốn được nghe thì phải giành.* | N.1, N.3; nửa H7 của Nhi | 1b: ghi chú *Những lần mình đúng mà không ai nhường*; 3b: câu cô nói "đứng lại giữa miệng và bàn ăn"; 5b, ch.5: MC gọi cô vì thấy tên trong danh sách khách mời, cô dùng nó để giành micro; khéo và đanh đá; danh sách mai mối; vì sao cô thích người dám cãi mình; Phần 4 |
| B.nhi-004 `locked 30/10` | *Mình kén.* (cách cô gán sai nỗi khó chịu) | N.4 nhịp 6 | Cô vẫn khai gu như cũ; hội đồng trêu cô kén; bị Thuyên hút dù anh trượt cái thước gia thế, và sự dịu dàng của anh ở dạng ngầm nên cô không nhận ra ngay |
| B.nhi-005 `locked 30/10` | *Mình đã thắng ván ấy. Không ai xếp người cho mình được nữa.* (niềm tin sai) | N.4 nhịp 6 | Không nghi Phong, không nghi gala; bị đánh úp khi lượt 2 lộ ra; rời đi |

## pages `locked 31/10`

Phần PAST.N cần có trong từng interlude Nhi ở phần mở đầu. Interlude Nhi là việc của ROM; mục này chỉ ghi phần quá khứ. Không phải blueprint.

Nguồn: bốn interlude Nhi v1 (`content/posts/legacy/05b-hong-phan.md`, `06b-mau-giay-can.md`, `09b-kem-vien-nhu-vang.md`, `10b-hong-dat.md`) đối chiếu với thu-v6 ch.1–5 và plan `proposals/qk-t-plan-ch1-het-cap-2.md`. Interlude Nhi là việc của RM (`[giao RM]` ở plan PAST.T §1); mục này chỉ ghi phần PAST.N cần có trong từng interlude. Luật đặt tên: một màu có sắc độ, mở bằng một dòng ghi chú trong điện thoại cô ([[TEC.structure.chapter-types]]). Register ấm và sắc (§0).

**Bản nháp** `[31/10]`: đã viết đủ năm interlude theo mục này, ở `claude/ban-nhap/thu-v6/01b-hong-phan.md`, `02b-xanh-matcha.md`, `03b-mau-giay-can.md`, `04b-kem-vien-nhu-vang.md`, `05b-hong-dat.md`. Chờ tác giả đọc.

#### 8.1 Thứ tự và lịch

Lịch v1 (2026) dời về 2024, thứ trong tuần đã kiểm bằng code.

| Chỗ | Interlude | Ngày (cũ → mới) | Đứng giữa | Nguồn |
| --- | --- | --- | --- | --- |
| 1b | *Hồng phấn* | T7 3/10/2026 → **T7 5/10/2024** | ch.1 *Đèn vàng* → ch.2 *Cái đinh* | v1, sửa |
| 2b | *Xanh matcha* | **CN 6/10/2024**, sáng | ch.2 → ch.3 *Áo sơ mi trắng* | mới `locked 31/10` |
| 3b | *Màu giấy can* | T3 6/10/2026 → **T3 8/10/2024** | ch.3 → ch.4 *Sợi dây thẻ* | v1, sửa |
| 4b | *Kem viền nhũ vàng* | T6 9/10/2026 → **T6 11/10/2024**, tối | ch.4 (tổng duyệt, cùng ngày) → ch.5 *Sân khấu* | v1, sửa |
| 5b | *Hồng đất* | T7 10/10/2026 → **T7 12/10/2024** | ch.5 → ch.6 *Đèn sân không tắt* | v1, sửa |

- Sau ch.6 là chuỗi 16 interlude PAST.T, không có Nhi (khoảng 40.000 chữ). Năm interlude này là toàn bộ phần Nhi người đọc mang theo qua chuỗi, nên chúng phải dựng đủ: ranh con, khéo, shop, gia đình xếp chỗ, và câu hỏi ở summit.
- Nhịp: mỗi chương Thuyên trước summit có một interlude Nhi đi sau. Cả hai cùng đi về summit, mỗi người từ một phía của cùng một tuần.
- Nếu ngân sách chật: gộp phần shop của 2b vào chiều của 1b và bỏ 2b. Không bỏ 5b.

#### 8.2 Từng interlude

**1b *Hồng phấn*** (giữ khung v1)
- Giữ: ghi chú *Những lần mình đúng mà không ai nhường* (B.nhi-003); vết xước cô bảo là có "vì muốn xem anh ta có cúi xuống không" (đây chính là ranh con, §1.2); Vespa Khải tặng hôm có giấy báo đỗ, nơ đỏ (khớp N.6); mẹ gỡ xương cá (gương với mạ, §1.8); mẹ "có đi xe đâu… ngồi đằng sau" (mẹ và nghề dang dở); váy be còn nguyên mác cuối tủ (vật cầu của N.1).
- Sửa theo chốt:
  - Bỏ "Thích màu hồng, và không thấy cần xin lỗi vì thích. Nghĩ gì nói nấy từ bé, nên nhiều người bảo cô vô duyên" (trái §1.2, §1.5). Thay: cô biết làm khách của bố quý mình chỉ bằng một câu; ở ngã tư cô không buồn dùng cách ấy.
  - Tủ quần áo: bỏ "ngăn trái và ngăn giữa gần như toàn hồng"; thay bằng tủ đi theo concept (vintage, retro, đồ chụp cho shop), hồng chỉ ở một số bộ. Giữ váy be ở cuối ngăn phải.
  - Mốc trong ghi chú: *Tháng 5/2025 IELTS 6.5* → **5/2023**; *Tháng 8/2025 đỗ RMIT* → **8/2023**; *Đèn vàng, sáng 3/10* → **5/10**.
  - Thêm shop: buổi chiều, thay một phần bài Marketing bằng việc cô sửa ảnh, trả lời đơn của shop. Một hai dòng là đủ; shop được dựng kỹ ở 2b.

**2b *Xanh matcha*** (mới, khoảng 1.800 chữ)
- Dòng mở: ghi chú việc của shop, có giọng ranh con (ví dụ: *Chụp lô nơ len. Concept vintage, không hồng. Trả lời chị khách hỏi giá lần ba (đừng cáu).*).
- Hiện tại: một buổi chụp sáng Chủ nhật cho lô đồ handmade. Cô tự làm mẫu, máy compact và máy chụp lấy ngay, phối với phố, ánh sáng, hệ màu vintage. Concept không phối được hồng, nên hôm ấy không có hồng (§1.5). Ly matcha ở quán (§1.9).
- **Khéo khi có lợi:** cô xin được góc chụp ở một quán không cho chụp, hoặc xử lý một khách mặc cả, bằng đúng sự khéo Khải dạy. Đây là nét thứ hai bản rà soát PAST.T đòi cho nữ chính (`qk-t-ra-soat-thu-v6.md` §3.7), và là đối chứng với cách cô không khéo với Thuyên ở ch.1.
- **Hội đồng** (SOL.HD, nhẹ): nhóm chat HĐQT 🎀 nghe chuyện "anh phanh gấp" và trêu cô kén (B.nhi-004 ở dạng bề mặt, không giải thích).
- **Mảnh *Màu be*** (N.1, một đoạn): concept cần một chiếc váy be; tay cô dừng trên móc. Bảy con tôm, "Váy hồng đẹp hơn", "Lời đúng đắn thì để dành". Cô chọn màu khác. Không kể trọn N.1.
- Đặt ngay trước ch.3 *Áo sơ mi trắng*: anh sắp nhận cái áo mạ chọn, cô vừa gạt chiếc váy người lớn chọn. Người đọc thấy gương, hai người thì chưa.
- Gài cho RM: cô đọc danh sách người xem story sau mỗi lần đăng (§1.8, gương story). Hôm ấy không có ai lạ.

**3b *Màu giấy can*** (giữ khung v1)
- Giữ: bàn ăn dài, bốn người ngồi một đầu, Nhi cạnh Khải (motif chỗ ngồi); bố liếc khi cô gắp nem trước; câu cô nói "đứng lại ở đâu đó giữa miệng và bàn ăn" (B.nhi-003); Khải là người nghe cô kể hết, hỏi "Tên gì?" (Khải đề phòng, khớp dòng Khải biết lượt 2 ở §1.7 và Q-001 §3); ống bản vẽ của mẹ (mẹ là nguồn của cái gu); "Món mẹ thích: (chưa biết)".
- Sửa: "Cuối tuần sau cái summit" → "Thứ Bảy này" (T3 8/10 → T7 12/10).
- **Thay nhịp *Thảo (8A)*** (bỏ Thảo 31/10): ngón cái dừng ở *Gấu* (Misha, N.4). Không bấm, không kéo đi; màn hình tự tối sau ba mươi giây. Gài B.nhi-004: một cái tên lưu bằng biệt danh hiền lành, không có gì bên dưới; người đọc chưa biết Gấu là ai cho đến N.4 ở GĐ1.

**4b *Kem viền nhũ vàng*** (giữ khung v1)
- Giữ: Khải gọi một cuộc chưa đến hai mươi giây, "Lần này đừng để anh phải dọn", ngực cô co lại, cô quyết định đó là biết ơn (cảnh tiêu thụ chính của B.nhi-002 ở phần mở đầu); bộ vest be mẹ may, cô đẩy vào sát chiếc váy be còn nguyên mác (*Màu be* ở hiện tại); phát hiện người đèn vàng là diễn giả.
- Sửa:
  - Ghi chú mở: *Summit 10/10* → **12/10**.
  - "Đống hồng cao ngang lưng" → đống đồ nhiều màu (§1.5).
  - Lúc chọn ba bộ, cho thấy con mắt của người bán đồ: chất len dưới đèn sân khấu, cửa gió, màu nào lên ảnh. Đó là sự hiểu nghề của KOC, không phải ám ảnh màu.
  - Hóa đơn trà sữa → matcha (§1.9).

**5b *Hồng đất*** (giữ khung v1, sửa nhiều nhất)
- Giữ: ghế số ba cạnh bố, thiệp cấp lại, lỗi dữ liệu, Khải đeo khẩu trang ngồi cạnh cô, "dễ thở hơn hẳn" (§1.8); "Hôm nay, lần đầu tiên, cô đúng là một trong số họ"; MC thấy tên cô trong danh sách (B.nhi-003); bố "Để ý nó", quai hàm Khải siết lại, email gửi phòng nhân sự (móc TH, Q-001); "Áo len hồng. Không mặc bộ be mẹ may à?" / "Ừ. Đúng là em."; ghi chú, gõ rồi xóa *đẹp trai*.
- Sửa theo chốt:
  - **Bỏ** "Nhi nói những gì mình nghĩ, từ bé đã thế, không cân, không đo…" và "lần đầu tiên trong đời, mình phải nghĩ xem mình sắp nói gì" (trái §1.2). Thay: với người ngoài cô luôn cân câu (khéo là công cụ); trước anh, giữa một hội trường có bố ngồi hàng trước, miệng cô lần đầu chạy trước sự khéo, và cô phải tự chặn.
  - **Khéo nhận ra khéo:** đoạn cô đếm ba chỗ anh dừng cho người ta cười. Gốc của thói đếm ("từ năm lớp chín, mỗi khi có ai cười với cô quá lâu hay khen cô quá đúng lúc") đổi sang B.nhi-003 (người ta cười vì cái họ), không dựa vào Thảo hay người yêu cũ. Thêm một nhịp: cô đếm được vì chính cô biết cách dựng những khoảng dừng ấy (bữa tiệc của bố; N.4 nhịp 5). Câu hỏi "Anh có tin câu nào trong đó không?" là câu của người biết diễn, không chỉ của người nói thật.
  - **Thêm Sao Hôm:** ch.5 thu-v6 có câu hỏi của Tiến và đoạn Sao Hôm sau câu hỏi của cô; v1 *Hồng đất* chưa có. Cô thấy mắt anh cay ở chữ *vỡ*; nụ cười lần này không in từ bản gốc. Cô vỗ tay, hai tay vẫn trong ống tay áo len. Tác giả quyết cô vỗ hay không; nếu vỗ thì đây là lần đầu cô vỗ cho anh.
  - **Áo:** "cổ áo sơ mi trắng" → cổ áo polo (ch.5 thu-v6 anh mặc polo). `locked 31/10` Thêm một dòng cô nhận ra cả hội trường sơ mi trắng mà anh thì không: hai người không mặc thứ người ta chọn cho mình (§1.8, gương).
  - Mốc: *10/10* → **12/10**; ghi chú *Đèn vàng, sáng 3/10* → **5/10**.

#### 8.3 Ranh

- Không trả lời gì của PAST.T trước chuỗi: các interlude Nhi không biết, không đoán về quá khứ Thuyên.
- Không kể trọn neo nào của PAST.N ở phần mở đầu; chỉ vật cầu (váy be, vest be, ống bản vẽ) và mảnh vụn (2b). N.4 để sang GĐ1.
- Q-001: Nhi không biết Thuyên đã đọc được gì về gia thế cô; giữ đúng các kênh K1, K2 ở ch.5.

## dropped

Tác giả, 30/10: tác động của Thảo lên cốt truyện và bài học cho Nhi không lớn (chỉ là xin lỗi hoặc không, không có hậu quả nặng, không có bài học đắt giá như PAST.T). Phần người yêu cũ và Thảo có thể cân nhắc bỏ.

`locked 31/10` **Bỏ Thảo** khỏi PAST.N.

`locked 31/10` **Bỏ người yêu cũ, dùng Misha thay thế** (§5.2).

| Mảnh | Nguồn | Kéo theo nếu bỏ |
| --- | --- | --- |
| **Thảo** (*Đỏ sẫm*, lớp 7–8) · **đã bỏ 31/10** | `content/posts/legacy/24b-do-sam.md` (không lấy sang v2); phương án B hết hiệu lực | Thang nấc trong thẻ Nhi xây quanh Thảo (lần 1, 2, 3, tấm thiệp essay): session RM cần thang khác (ứng viên: Thuyên, Khải, hội đồng, shop). Thảo ở lab vẫn còn (THR.LAB); chỉ mất sợi nối với Nhi: X-04 "tên Thảo", *Ánh xanh màn hình*, K10. Câu hỏi gộp An Nhiên và trùng tên Minh Thư – Minh Châu tự hết |
| **Người yêu cũ** (Đăng; *Vàng kim*, lớp 10–11) · **đã bỏ 31/10** | `content/posts/legacy/26b-vang-kim.md` (không lấy sang v2); `_archive/nguon-v2/02-hoi-dong-nhi.md` §1 (chốt 23/10) | Gốc "muốn mày không khổ" (chốt 19/10) và bài học sai "người không có tiền sẽ ăn tiền của mày" mất chỗ dựa; bảng "Hai cách sa ngã" (chốt 23/10) cần người khác làm gương với Thuyên (Nam con bác Hùng đã có tuyến bi-a đánh độ). Canon "Thuyên là người đầu tiên từ chối tiền của Nhi" vẫn đứng |

**Hệ quả của việc bỏ Thảo, cho tuyến khác** (ghi để các session tự đọc, PAST.N không sửa hộ):
- RM: thang nấc trong thẻ Nhi (lần 1, 2, 3, tấm thiệp essay) cần thang khác; interlude *Ánh xanh màn hình* (v1 `21b`) và mọi nhịp "tên Thảo" ở X-04, K10 mất sợi nối với Nhi.
- TH: Thảo ở lab (THR.LAB) vẫn còn, chỉ không còn là bạn cũ của Nhi.
- Kiến trúc: câu hỏi gộp An Nhiên và trùng tên Minh Thư – Minh Châu tự đóng.
- Phần mở đầu: nhịp danh bạ *Thảo (8A)* ở 3b *Màu giấy can* thay bằng *Gấu* (§8).

#### 5.2 Misha thay vai người yêu cũ

`locked 31/10` Misha (N.4, lượt 1 mai mối) là người đứng ở chỗ người yêu cũ từng đứng: người trước Thuyên, người hội đồng từng xúi. Khác căn bản: Đăng cãi Nhi, ăn tiền Nhi, ngã; Misha chiều Nhi, không lấy gì của cô, không có gì sai. Vì vậy Misha không thể gánh nguyên các vai cũ; bảng dưới ghi vai nào chuyển, vai nào đổi, vai nào bỏ. Cả bảng `locked 31/10`.

| Vai của người yêu cũ | Sau khi thay |
| --- | --- |
| Người trước Thuyên | Misha. Chưa thành yêu: vài buổi đi chơi, một buổi chụp, kết thúc khéo (N.4). Nhi 16 tuổi: hồn nhiên, không có yếu tố gợi dục |
| Hội đồng xúi vì "trông sang" | Hội đồng chấm Misha 10/10 vì đạt đủ gu Nhi tự khai (§4) |
| Gốc "muốn mày không khổ" (chốt 19/10) | Đổi gốc: hội đồng tin Misha là người không bao giờ làm Nhi khổ, và Nhi đã bỏ. Thuyên trượt mọi ô mà Misha đạt: nghèo, cãi, chọc, không chiều. "Bọn tao chỉ muốn mày không khổ" nghĩa là: lần trước mày bỏ người tốt nhất, lần này mày chọn người tệ nhất |
| Bài học sai "người không có tiền sẽ ăn tiền của mày" | Không còn ai chứng kiến tận mắt. Thành lời dạy của nhà mỗi người (bố Châu ở ngân hàng, nhà Ngọc làm bất động sản, mẹ An Nhiên là luật sư). Hội đồng sợ một thứ chưa từng thấy, nên giọng hài hơn và dễ lung lay hơn |
| Hội đồng cùng có lỗi, phản đối để chuộc lỗi | Bỏ. Thay: hội đồng từng sai về Misha (chấm 10/10 một người Nhi không yêu nổi) mà không biết mình sai; với Thuyên họ sai lần hai theo chiều ngược lại |
| Thuyên khớp khuôn sang chấn (cãi, chọc, bề ngoài hơi bad) | Đảo chiều: Thuyên là âm bản của Misha. Thứ làm Nhi chán ở Misha ("Ừ, em nói đúng", tạo dáng đúng từng chữ) là thứ Thuyên không có. Người đọc thấy; hội đồng và Nhi chưa thấy |
| Radar hỏng ở chỗ tưởng người dám cãi là thật lòng | Bỏ. Radar gốc B.nhi-003 (§4). Bài học sai mới: Nhi biết người chỉ biết "ừ" thì nhạt, nhưng gán nỗi chán cho mình (B.nhi-004 *Mình kén.*) |
| Khải dọn hậu quả (trả nợ, làm hắn biến mất) | Bỏ. B.nhi-002 vẫn đứng nhờ những việc nhỏ Khải dọn từ bé và tấm thiệp ở 4b |
| Canon "Thuyên là người đầu tiên từ chối tiền của Nhi" | Giữ (ch.1: "Hay anh cần tiền sửa biển số không? Em gửi anh."). Không còn đối chứng với Đăng |
| Bảng "Hai cách sa ngã" (chốt 23/10) | Mất người đối chứng. Chuyển cho Nam con bác Hùng (bi-a đánh độ): việc của session PAST.T, SL hoặc kiến trúc |
| Hội đồng sau 16/7 "sợ anh thành hắn" | Đổi: "Đã bảo mà. Misha thì không bao giờ thế." |
| Gương với Diệp Anh (hai nhà giàu cùng ngã) | Mất. Diệp Anh còn gương với Nhi ở §1.8 (motif chỗ ngồi) |
| Hắn có thể quay lại ở Phần 4 (tùy chọn) | Thay bằng Misha ở hiện tại (dưới) |

**Misha ở hiện tại** `locked 31/10`:
- Vẫn là bạn (N.4 nhịp 5); trong danh bạ là *Gấu*; từng được tag trong bài cảm ơn của shop.
- Một lần xuất hiện ở GĐ1 `[giao RM]`: hội đồng dắt Misha đến (cùng kiểu "dắt Phong đến đúng giờ học" ở `_archive/nguon-v2/02-hoi-dong-nhi.md` §6) để Thuyên thấy "gu thật" của Nhi bằng xương bằng thịt: 1m85, đẹp, chiều. Lớp nghi ngờ của Thuyên (§1.4) có thêm một bằng chứng sai: đây là người cô chọn được, còn mình thì không giống chỗ nào.
- Misha không phải đối thủ tình cảm và không làm gì xấu. Cái đáng sợ của Misha với Thuyên là cậu không có lỗi.

**Hệ quả cho tuyến khác** (PAST.N không sửa hộ):
- `_archive/nguon-v2/02-hoi-dong-nhi.md`: §0 (radar sau vụ năm lớp 9; gương "lớp 7–8 cô dùng gia thế hạ Thảo"), §1 toàn bộ, các dòng "năm xưa" ở §2–4, bảng §5 và đoạn sau 16/7: viết lại theo §4 và §5.2 ở đây. Thuộc RM hoặc SOL.HD.
- Bible và `01-mach-truyen-v2.md`: mọi chỗ nhắc người yêu cũ, Đăng, *Vàng kim*.
- `_archive/nguon-v2/03-kho-nhi-thich-thuyen.md` §0: gốc gu mắt và gu lòng đã chốt đổi sang lời tự khai năm 16 tuổi (§1.6); giờ có thêm Misha là bằng chứng sống của gu ấy.

## handoffs

- **RM:** `proposals/_merged/rm-handoff.md` §9 trỏ về file này; session RM đọc thẳng `_archive/tuyen/qua-khu/nhi.md` cho mọi chất liệu về Nhi. §9 chỉ giữ việc riêng của RM: lớp nghi ngờ, hợp tác shop, tuyến Phong, gương ở hiện tại.
- **Q-001:** dòng K17 `locked 29/10`; §3 thêm dòng Khải biết kế hoạch lượt 2 nên càng đề phòng Thuyên (cho session TH).
- **Kiến trúc, Q-049:** đã đóng 31/10 (lịch 2024–2025). Ch.1 thu-v6 đã ghi T7 5/10/2024, *Summit 2024*; trang phục ch.1 (cardigan hồng nhạt, váy trắng, Vespa hồng) khớp §1.5. Interlude Nhi v1 còn ghi năm 2026: lịch mới ở §8.
- **Plan phần mở đầu PAST.T, Q-050** `locked 31/10`: ở phần mở đầu PAST.N chỉ có mảnh vụn trong các interlude 1b–5b (§8). Phần quá khứ thật của Nhi, từ N.4, để sang GĐ1, sau X-05. Vì vậy mức S của PAST.N nên đặt ở GĐ1, không ở phần mở đầu.

- **Lớp nghi ngờ của Thuyên** (thuộc ROM.TN, ghi để lần ngược) `locked 29/10, hướng`: Tiểu thư nhà giàu, hot Instagram, TikTok mà thích mình thì quá vô lý: thêm một lớp lý do hợp lý để anh tin Nhi không thích anh. Cô đanh đá với anh, nên anh càng tin. Triển khai: `proposals/_merged/rm-handoff.md` §9.2.

## gaps

Tác giả chốt toàn bộ đề xuất ngày 31/10. Còn lại:

1. "Năm 2019 khiến cả hội cười" (phạm vi cũ ở README §5): bỏ, hoặc xác định là cảnh nào.
2. Nửa H7 của Nhi: chờ Q-048 (session RM). PAST.N đã chốt phía mình là B.nhi-003.
3. Hợp tác shop: cách trả công không phá chốt "Thuyên từ chối tiền của Nhi" (session RM, tác giả).
4. NT của PAST.N.HD (dải B.nhi-006..49): chưa có.
5. Viết cảnh cụ thể cho N.3, N.4, N.4b, N.7 khi tới lượt (GĐ1).
6. Sửa canon theo §1.2, §1.5, §5 (không sửa hộ; "tone hồng" trong lõi giữ nguyên): thẻ Nhi (§1 chiến lược sống, §5 giọng, nấc 0, §8, thang nấc quanh Thảo); BRIEF §3 "cãi là mặc định" thành "đanh đá khi giành quyền lợi hoặc bị chọc cay quá"; `_archive/nguon-v2/02-hoi-dong-nhi.md` theo §5.2; bible và mạch về Đăng; khi viết lại chương cũ sang v2, giảm "hồng" ở đồ mặc, không gian cô chọn và tên interlude.
7. Mức đỉnh của PAST.N có nên nâng khỏi A (session kiến trúc); PAST.N đề nghị mức S ở GĐ1 (§6).
8. Lấy dần các neo `page · chờ duyệt`: đọc lại nguyên văn, chốt nấc.
9. Bảng chỗ đọc của plan PAST.T phần mở đầu (`proposals/qk-t-plan-ch1-het-cap-2.md` §1) mới có 1b và 2b; thêm 3b, 4b, 5b là việc của session PAST.T hoặc kiến trúc.
10. Năm interlude 1b–5b: đã có bản nháp 31/10 (§8), chờ tác giả đọc.
