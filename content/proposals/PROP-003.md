---
id: PROP-003
kind: proposal
status: proposed
updated: 2026-12-11
by: PAST
aliases: [past-t-khung-viet-lai, khung PAST.T, bảng khung PAST.T]
touches: ["[[PAST.T]]", "[[CH.thuyen.beliefs]]", "[[CH.thuyen.values]]", "[[FAM.T]]", "[[CH.thuyen]]", "[[rules/registers|registers.md]]"]
sources:
  - "hội thoại 14–19/11 (phiên viết lại PAST.T)"
  - "[[storylines/PAST/PAST.T/PAST.T|PAST.T]] direction, hướng 15/11"
---
# PROP-003 · Khung viết lại PAST.T

## summary

Khung node và lá cho PAST.T viết lại theo hướng 15/11 (phản anh hùng tới lớp 11, cú gãy, hòa khí). Năm quãng, mỗi quãng một mục tiêu; lá cũ PAST.T-001…027 được giữ, đổi nghĩa hoặc thay. Kèm hai đề xuất đi theo: bộ kỹ thuật nội tâm mượn từ truyện khác (style) và nguồn mượn tình tiết cho quãng trước lớp 6. Toàn bộ là đề xuất; chưa lá nào được tạo.

## options

| Mức | Cách tổ chức | Được | Mất |
| --- | --- | --- | --- |
| nhẹ | Một node PAST.T, năm mục tiêu G1–G5, lá đánh số tiếp từ PAST.T-028 (đúng quyết định 14/11) | Không đụng id; không cần thư mục con | Một node gánh khoảng năm mươi lá; `style` và `weight` theo quãng phải ghi bằng tay trong từng lá |
| vừa | Năm node con `PAST.T.Q1`…`Q5`, lá mang id node con (`PAST.T.Q2-003`) | Mỗi quãng có `style`, `weight`, `laws` riêng; khớp schema (lá thuộc node có mục tiêu nó phục vụ) | Thay quyết định "đánh số tiếp từ 028" (14/11); lá cũ ở PAST.T phải `superseded` sang id mới |

## recommendation

**Mức vừa.** Hướng 15/11 đổi register theo quãng (Q2, Q3 R10 cộng bộ kỹ thuật mới; Q4 đảo tỷ lệ; Q1 R6 với R10 ở nhịp tiêu cực), nên style cần ở mức node. Cần tác giả quyết, vì nó thay quyết định 14/11.

### Năm quãng

| Node | Quãng | Mục tiêu |
| --- | --- | --- |
| Q1 · Nạn | mầm non → lớp 5 | Lời anh không có giá, thứ anh trân trọng thành cái cớ, không có đường kêu cứu; con nhà có điều kiện nên không ai đồng cảm |
| Q2 · Lên | lớp 6 → lớp 9 | Quyền lực mềm rồi cứng; bộ luật riêng ([[B.thuyen-037]], [[V.thuyen-013]]); đàn áp bố mẹ bằng bộ phòng thủ |
| Q3 · Đỉnh | lớp 10 → 2/2021 | Bất bại ở đấu trường mới; định nghĩa "kẻ đè người" nở ra; phá luật |
| Q4 · Gãy | 3/2021 → hết lớp 12 | Kiểm kê, đổi định nghĩa kẻ mạnh, bố mẹ lấy lại thế trên |
| Q5 · Hòa | đại học → 9/2024 | Bộ phòng thủ mở ra cho mọi người; niềm tin gốc vẫn nguyên |

*Đề xuất sự kiện cho Q1–Q5 xóa 28/11 (tác giả); Q1 viết lại ở mục* Q1 · Đề xuất sự kiện. *Q2–Q5 không làm tiếp cho tới khi tác giả mở lại.*

### Mượn từ truyện khác: tình tiết

Chỉ mượn cơ chế; tên tác phẩm chỉ ở tài liệu, không lên trang. Mô tả theo trí nhớ của Claude, chưa đối chiếu nguyên tác.

| Nguồn | Mượn |
| --- | --- |
| Renard, *Cà Rốt* | nhà tử tế, đủ đầy; một đứa con bị chọn để làm khổ bằng việc nhỏ, đều đặn, trước mặt cả nhà; mẩu ngắn, khô |
| *Người đua diều* | con nhà có của xin một cái gật của bố; bố quý đứa trẻ khác vì nó giỏi và gan hơn |
| *My Hero Academia* (Todoroki) | bố có tiếng; chuyện trong nhà không ai tin vì hình ảnh bên ngoài quá đẹp |
| *Sky Castle* | "bố mẹ lo cho mi từng ấy mà còn kêu"; thành tích là nghĩa vụ trả nợ |
| *A Silent Voice* | bắt nạt tiểu học, cả lớp im, giáo viên đẩy trách nhiệm |
| *Kaguya-sama* (Ishigami) | làm đúng, bị phạt, không chịu xin lỗi, bị cô lập |
| *Oyasumi Punpun* | đứa trẻ nói chuyện với người tưởng tượng khi nhà cãi nhau |
| *Ender's Game* | hạ một lần cho xong hẳn |
| *Classroom of the Elite* | để nội quy trừng phạt thay mình |
| *Kuroko no Basket* (Aomine) | "chỉ tôi thắng được tôi"; chán khi không còn đối thủ |
| *Haikyuu* (Kageyama) | giỏi nhất đội mà đội thua, rồi học chuyền |
| *Death Note* (Light) | định nghĩa "kẻ đáng phạt" nở dần |

### Mượn từ truyện khác: nội tâm (đề xuất đưa vào style)

Nền là [[REG.noi-tam]] (R10). Mỗi dòng thành một `TEC.interiority.*` (`grain: move`, `force: tuy-chon`), gắn vào `style` của Q2, Q3 (Q4 dùng *Hình ảnh xâm nhập*, đảo tỷ lệ theo luật 7 của R10); bảng nguồn vào `registers.md` §2 cùng khuôn với R8, R9.

| Kỹ thuật | Mượn từ | Cơ chế nội tâm | Dùng ở |
| --- | --- | --- | --- |
| Giấu nước cờ | *Classroom of the Elite* | đọc đối phương kỹ, cắt cảnh trước bước lập kế; người đọc biết kế khi thấy kết quả. Giấu bằng cắt cảnh, không nói dối người đọc ([[TEC.mystery.fair-play]]) | ba lần gài thế |
| Lời kể đồng lõa | Highsmith, *Ripley* | lời kể bám việc cần giải quyết, không chữ đạo đức nào; người đọc lo giùm anh rồi mới nhận ra mình cổ vũ | Q2, Q3 |
| Độc thoại biện minh | *Death Note* | từ ngữ của lẽ phải làm vỏ cho thứ anh muốn; người đọc thấy khe hở anh không thấy | 037 diễn giải; GĐ2 |
| Châm ngôn tự chế | *Oregairu* (Hachiman) | từ một lần đau rút ngay ra quy luật về con người; tổng quát hóa quá tay là chỗ lộ vết thương | 038, các chặng ngộ nhận Q2 (ranh giới với mục `existential` của [[CH.thuyen.voice]] chưa định) |
| Tính lạnh, dội sau | *Ender's Game* | lúc hạ người chỉ có phép tính; xong việc mới dội lại, và dội là sợ mình giống kẻ mình ghét | Q2-3; sổ hai cột |
| Hụt sau khi thắng | *Kuroko no Basket* | câu dài, dồn lúc săn; đối thủ buông thì câu rơi, khối nội tâm cạn giữa chừng | Q3-5, *Trống rỗng* |
| Hình ảnh xâm nhập | *Haikyuu* | một hình ảnh lặp chen vào thay lời giải thích (quả chuyền mà sau lưng không ai nhảy) | Q4-4, Q4-5 |
| Đặt cạnh, không định nghĩa | tác giả 18/11 | hai thứ đặt cạnh nhau rồi tự loại nhau; câu cụt, không đúc kết | [[B.thuyen-039]] |

Cái thích (`seen: khong`) không được gọi tên trong R10; nó chỉ hiện trong nhịp câu (dài, dồn, tính trúng: luật 6 và 8 của R10).

### Khuôn (hướng 16, 18, 19 của tác giả, 19/11; cách hình thức hóa là đề xuất)

**Ba nhịp `PAT.pain-salt`** (đề xuất: `mac-dinh` cho nhịp tiêu cực ở Q1, `tuy-chon` nơi khác):

1. **Hành động:** việc gây đau, sự việc trần, không tính từ (R8).
2. **Trong tâm trí người chịu:** nỗi đau gọi tên thẳng, mãnh liệt, kèm kết luận non nớt của đứa trẻ (luật 28/10 cho quãng 1; nhịp tiêu cực R10).
3. **Muối:** người xung quanh vẫn sống như không có gì xảy ra. Nhịp 3 luôn đứng sau nhịp 2; không câu giải thích; dòng cuối là hành động của người vô cảm, không phải phản ứng của anh. Người rắc muối thấy mình bình thường, tử tế (R8 luật 6).

Dạng muối: sinh hoạt tiếp tục; biến thành chuyện cười; khen người gây đau; bắt nạn nhân xin lỗi, cảm ơn; an ủi sai chỗ; hỏi sang chuyện khác.

**Dùng ngược** ở Q2, Q3, GĐ2: Thuyên là người rắc muối cho nỗi đau của người khác (chỗ ngồi trống hôm sau, anh hỏi bạn cùng bàn chuyện bài tập); biến chất hiện ra qua đúng cái khuôn từng làm anh đau ([[AX9]]).

**Mẫu thử (chuỗi kêu cứu):**

> Roi thứ sáu thì anh thôi đếm.
>
> Không phải vì đau. Vì anh vừa hiểu ra. Chiều nay anh đã đứng trước bàn cô, đã kể hết, đã tin rằng người lớn biết chuyện thì mọi thứ sẽ dừng lại. Và nó dừng thật: bọn kia sẽ không cần giấu cặp anh nữa, vì từ tối nay người làm anh đau là bố. Nỗi tủi nhục dâng lên tận cổ họng, nóng rát hơn cả lằn roi trên lưng.
>
> Ngoài hiên, mẹ vẫn ngồi nhặt rau. Khánh vặn to tiếng tivi. Lúc anh đi ngang qua, mẹ không ngẩng lên, chỉ dặn: "Lần sau có chuyện chi thì về nói với mẹ, đừng để cô gọi cho bố."
>
> Bữa tối có cá kho. Mẹ gỡ cho anh khúc giữa.

**Lời nói đủ sức xây niềm tin** khi có ít nhất hai trong năm điều kiện: đúng lúc anh vừa mở lòng; có người xem; từ người có quyền; kèm hậu quả thật; lặp lại. Thiếu thì hạ thành nhịp bên trong lá khác.

**Hai thái cực:**

| Bên trong | Bên ngoài | Niềm tin |
| --- | --- | --- |
| Mỏng manh, muốn biến mất | Bị phơi trước đám đông | 038 mầm, 022 |
| Kêu cứu | Bị đổ lỗi, bị trả đũa nặng hơn vì đã kêu | 001, niềm tin "con nhà có điều kiện" |
| Yêu một thứ | Thứ ấy thành cái cớ để làm nhục, rồi bị hủy | 002 |
| Nói thật | Bị phạt vì nói | 033 |
| Cố gắng | Bị so sánh và phủ nhận | 024, 030 |
| Cần được ôm | Được cho đồ | 004, C7 |
| Tin một người | Người ấy đem bí mật đi kể | 014 mầm |

### Dựng lại từ xương sống niềm tin (19/11)

Tác giả 19/11: khả năng khung sự kiện cũ không còn phù hợp. Các bảng Q1–Q5 ở trên (dựng từ lá cũ PAST.T-001…027) chỉ còn là chất liệu thô; sự kiện được dựng lại theo thứ tự **chuyển tiếp niềm tin trước, sự kiện sau** (tác giả 19/11: niềm tin có thể xuất hiện trước làm cơ sở cho niềm tin khác; các chặng hình thành phải thể hiện sự chuyển tiếp giữa các niềm tin).

**Lá chuyển tiếp làm ba việc:** niềm tin cũ cầm lái (đứa trẻ hành động tự tin theo nó) → kết quả đánh đúng vào niềm tin ấy (muối rơi đúng chỗ niềm tin vừa hứa) → kết luận mới mang dấu vết cái cũ. Ghi bằng `beliefs` (bị tiêu thụ) và `belief-out` (sinh ra) của lá, `parent` của file niềm tin.

**Niềm tin ngây thơ:** đứa trẻ quãng 1 có niềm tin ngây thơ (khẳng định có thể sai, ví dụ "người lớn biết chuyện thì sẽ giúp"); value của nó sinh từ đó. Q1 phá các niềm tin ấy. Đề xuất: mỗi niềm tin ngây thơ thành file `B.thuyen-0xx` riêng, cụm theo câu hỏi nó trả lời. Lá PAST ở Q1 nhờ vậy có `values` hợp schema.

**Luật đề xuất `LAW.check.belief-order`** (`planned`): niềm tin con không hình thành trước niềm tin cha (so `formed` của hai bên).

#### Xương sống chuyển tiếp

| Chặng        | Từ                                    | Sang                                                                                                                |
| ------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Q1 lớp 1–2   | (ngây thơ) Nói đúng thì người ta tin  | [[B.thuyen-001]] Lời mình không được tin                                                                            |
| Q1 lớp 2     | (ngây thơ) Người lớn biết thì sẽ giúp | 001 nâng cấp; niềm tin "con nhà có điều kiện"                                                                       |
| Q1 lớp 3     | (ngây thơ) Thứ mình yêu là tốt        | [[B.thuyen-002]] Thứ vô ích thì bị vứt                                                                              |
| Q1 lớp 4     | 001                                   | [[B.thuyen-033]] Đúng mà vẫn bị phạt; cái đúng cần chỗ cao                                                          |
| Q1 lớp 4–5   | (ngây thơ) Cố thì được khen           | [[B.thuyen-024]] Công nhận thuộc về đứa khớp thước                                                                  |
| Q2 lớp 6     | 024 (thước của người khác)            | [[B.thuyen-021]] Cái cân của mình đo được thước của họ                                                              |
| Q2 lớp 7     | 033 + 021                             | [[B.thuyen-029]] ngộ nhận: Yếu là có tội                                                                            |
| Q2 lớp 6 → 7 | 029                                   | [[B.thuyen-037]] Kẻ đè người chỉ dừng khi bị hạ                                                                     |
| Q2 cấp 2 → 15–16 tuổi | 024 | [[B.thuyen-038]] Người ta đối xử với cái vỏ (hai bậc: cấp 2 đỡ béo, người ta đổi thái độ một phần; 15–16 tuổi cao lớn hẳn, đổi trọn) |
| Q2 lớp 7–8 | 029 + 037 | [[B.thuyen-027]] Sợ còn hơn thương |
| Q2 lớp 8–9   | 001 + 038                             | [[B.thuyen-022]] Mình vốn là đất                                                                                    |
| Q2 lớp 9     | 022                                   | [[B.thuyen-014]] Lộ ra thì người ta đi (dự đoán)                                                                    |
| Q3 lớp 10–11 | 021, 029, 037                         | khuếch đại: bất bại; định nghĩa "kẻ đè người" nở ra                                                                 |
| Q3 lớp 11    | 014 + 038                             | 014 xác nhận; [[B.thuyen-039]] mầm                                                                                  |
| Q4 lớp 11    | 021, 024, 023                         | 021 nứt; "không được công nhận là kẻ mạnh thì không còn gì"; [[B.thuyen-023]] lật                                   |
| Q4 lớp 11    | 029 ngộ nhận                          | 029 diễn giải: chọn cái đau lời nhất (canon: hình thành ở lớp 11, tức sau cú gãy: đổi định nghĩa kẻ mạnh, hướng 10) |
| Q4 hè 2021   | 029 + Vũ, anh Long                    | [[B.thuyen-016]] Mạnh là nâng người khác lên                                                                        |
| Q4 hè 2021   | 002                                   | [[B.thuyen-018]] Có một nơi không có bảng xếp hạng                                                                  |
| Q5           | 022 + 038 + 039 mầm                   | 039 diễn giải                                                                                                       |

Sửa kèm khi duyệt: `age` và chặng ngộ nhận của [[B.thuyen-037]] (đang ghi lớp 6–7, đứng trước cha 029).

#### Neo giữ lại

Từ 28/11 (tác giả: cho phép sửa ở mức cao nhất, kể cả cảnh đã đăng) neo không còn bắt buộc về người và bối cảnh; đổi một neo nằm trong niềm tin `locked` vẫn phải trình trước khi ghi.

Chỉ giữ sự kiện đã nằm trong định nghĩa của niềm tin `locked` hoặc hướng đã khóa (đổi chúng là đổi niềm tin). Phần còn lại của lá cũ (đếm bánh, tủ kính, phiếu khảo sát, giấy khen 47 lượt thích, Casio, hackathon…) không được bảo đảm chỗ: phục vụ một chuyển tiếp thì quay lại, không thì bỏ.

| Neo | Nằm trong |
| --- | --- |
| Bản photo cuốn sách vũ trụ vào xe rác (cuốn gốc ở hiệu sách, không bán; tác giả 22/11) | [[B.thuyen-002]], [[OBJ-002]] |
| Phích vỡ: đúng mà vẫn bị phạt | [[B.thuyen-033]] |
| Mẹ gỡ xương cá | B.thuyen-004 (xóa 6/12) (`locked 14/11`) |
| Hơn Lâm về điểm mà vẫn bị chê kém | [[B.thuyen-030]] |
| Cô Toán và bài giải ngắn nhất (lớp 6) | [[B.thuyen-034]] (`locked 11/11`) |
| Đêm bẻ roi (lớp 7) | [[B.thuyen-029]] ngộ nhận (`locked 28/10`) |
| "Cục đất" | [[B.thuyen-022]] |
| Cô bạn mập mờ (lớp 11) | [[B.thuyen-014]], [[B.thuyen-039]] |
| Không giải quốc gia, 13/3/2021 | hướng 27/10 mục 20 |
| Vũ: "Chơi không? Thiếu một." | [[SOL.VU]] (`locked 30/10`) |
| Nam làm đối chứng | hướng 27/10 mục 14 |
| Mẹ đi xem tử vi | [[OBJ-001]] (`locked 19/11`) |

**Cách dựng một chuỗi (tám bước):** chọn đích (niềm tin, chặng) → cặp thái cực → cơ chế mượn (bỏ bối cảnh gốc) → đặt vào thế giới của Thuyên (Hà Tĩnh 2010–2015, nhà có chức, phương ngữ, mâm giỗ) → leo thang hai đến ba lá, lá cuối có hậu quả vật chất hoặc thân thể → mỗi lá ba nhịp trên trang và vòng năm trường của schema → kiểm (năm điều kiện của lời nói, muối sau nỗi đau, bố mẹ là người thường, lịch và tuổi, chỗ tiêu thụ) → nối ra ngoài (`formed`, vị trí lên trang, `canon:check`). Neo được đặt vào chuyển tiếp của nó trước; sự kiện mới lấp chỗ trống. Làm Q1 trước, từng chuỗi, chuỗi kêu cứu và chuỗi cần được ôm đầu tiên (gánh hướng 19).

### Q1 · Đề xuất sự kiện (viết lại 28/11, `proposed`, chờ duyệt)

Tác giả 28/11: xóa mọi đề xuất sự kiện cũ của Q1–Q5 (chữ cũ ở git, commit `b9dc4e7`); viết lại cho Q1; cần thay đổi, mở rộng lượng người và sự việc; được sửa cả cảnh đã đăng. Khung giữ nguyên: xương sống chuyển tiếp (`locked 28/11`), [[OBJ-001]], [[OBJ-002]], hướng 19, hướng 21.

**Học liệu** (tác giả 28/11: dùng sự kiện tương tự ở truyện khác, mục đích trong cốt truyện cùng kỹ thuật viết): [[assets/kho/hoc-lieu-q1|assets/kho/hoc-lieu-q1.md]].

**Vì sao bản cũ nhẹ (chẩn đoán 28/11):** lá và niềm tin lệch nhau; niềm tin ngây thơ chưa được đặt cược; một người lớn ở một lần không đủ để đứa trẻ khái quát thành "người lớn"; các tầng xã hội chỉ làm muối dửng dưng; mọi lá cùng một cơ chế (người nhà phạt, người ngoài dửng dưng); giá thấp, đứa trẻ bị động.

**Luật dựng chặng:**

1. **Cược:** mở chặng bằng một nhịp niềm tin ngây thơ đúng một lần.
2. **Đồng ca:** mỗi chặng có ít nhất ba thành phần của bản đồ giọng xã hội; mỗi bên phán theo logic riêng, cùng ra một phán quyết.
3. **Nhãn đi qua các tầng:** một phán quyết sinh ở tầng này (một cái nhãn, một câu chuyện) được mang sang tầng khác bởi người quen chung (cô giáo là hàng xóm, họ hàng ngồi cùng mâm với người nhờ việc bố). Đây là cơ chế cho phép đứa trẻ khái quát: không phải nhiều người tình cờ nghĩ giống nhau, mà là một kết luận đi trước anh vào mọi phòng.
4. ~~**Lựa chọn:** ở mỗi lá, chính việc anh làm theo niềm tin ngây thơ (nói, kể, khoe, đưa bằng chứng) bị trả giá.~~ bỏ 28/11 (đề xuất sự kiện đã xóa).
5. ~~**Lá cuối:** người ngoài nhà; giá vật chất hoặc thân thể; anh áp dụng bài học sai lần đầu và **được thưởng** vì thế. Phần thưởng đóng niềm tin lại.~~ bỏ 28/11 (đề xuất sự kiện đã xóa).
6. **Mỗi chặng một cơ chế khác:** lời bị trừ giá (A), kêu cứu bị trả đũa (B), thứ mình yêu thành trò cười rồi tự tay hủy (C), đúng có bằng chứng thua chỗ đứng (D), cố gắng bị đo bằng thước người khác (E).

**Cảnh đã đăng:** cái cổng, xe đạp (*Sợ*) trở thành nhịp C7 (cảm xúc, không sinh niềm tin đánh số; luật của gói `locked 10/11`); đếm bánh thành nhịp xác nhận của chặng A. *Tiếc nuối* viết lại phần mua sách theo [[OBJ-002]] (đang trái hướng 22/11).

**Người mới** (tên đã tránh trùng canon): ông Bính (buôn gỗ, hay nhờ việc bố) và thằng Hòe (cháu ông, hơn anh một tuổi); chị Quyên (chị họ bên nội); cô Thu (chủ nhiệm lớp 2, nhà cùng xóm); cô Lài (y tế trường); bà Lựu (tạp hóa đầu chợ huyện); Cường (lớp 5, xóm bên) và bố mẹ Cường; thằng Ty (nhà nghèo cuối xóm); cô Vân (tổng phụ trách Đội); lớp trưởng lớp 4 (con cô hiệu phó); ông Quế (cán bộ xã, hay đến nhà); thầy Lộc (dạy Toán lớp 5). Lịch: anh sinh 2004; lớp 1 = 2010–11, lớp 2 = 2011–12 (Tết 23/1/2012), lớp 3 = 2012–13, lớp 4 = 2013–14, lớp 5 = 2014–15.

#### Chặng 0 · mầm non (2007–2010): gốc của tự diễn giải

Tác giả 28/11: sự tự diễn giải có thể khởi đầu từ các sự kiện bộc lộ cảm xúc mà không ai quan tâm; tự quan sát từ bé ([[PAST]] R5, mục *Gốc*). Đây là **nhịp mầm**, không phải neo: không xuất niềm tin đánh số (cảm xúc thuộc C7, `seen: khong` với nhu cầu), mà xuất một thói quen: không ai đáp thì tự đọc người lớn, tự đoán, tự làm. Nó nuôi khả năng đọc người bẩm sinh của [[FN.thuyen.lang-kinh]] và là lý do ở chặng A anh đã có diễn giải riêng trước khi hành động. Giọng: [[CH.thuyen.voice]] mầm non – lớp 5 (tràn ra cơ thể; đoán nguyên nhân kiểu trẻ con rồi ngủ thiếp đi). Lời kể không tả hành vi quan sát: hiện bằng kết luận và việc anh làm.

| Nhịp | Thời gian | Cảm xúc bộc lộ | Không ai quan tâm (ai, vì sao theo logic của họ) | Anh tự quan sát, tự diễn giải | Anh làm gì | Mất gì |
| --- | --- | --- | --- | --- | --- | --- |
| 0a · Con dế | hè 2008, gần 4 tuổi | sướng: bắt được con dế đầu tiên, chạy vào khoe | bố đang tiếp người nhờ việc; mẹ rót nước, "ra ngoài chơi" (khách là việc của bố) | khách cười thì bố cười; khách về thì bố mệt; có một lúc giữa hai cái ấy người lớn nghe được | đứng ngoài hiên chờ đúng lúc ấy | lúc khách về, con dế đã chết trong lòng bàn tay |
| 0b · Em ra đời | 2009, 5 tuổi | sợ, ghen: khóc đòi mẹ bế như bế em | cả nhà xoay quanh em; bà ngoại: "lớn rồi mà còn đòi"; khách đến thăm em, khen em, không ai nhìn anh | em khóc thì mẹ chạy tới; mình khóc thì bị bảo lớn rồi; vậy khóc chỉ có tác dụng với em bé | thôi khóc trước mặt người lớn; khóc thì vào buồng | chỗ trong lòng mẹ |
| 0c · Chiều không ai đón | 2009–10, mầm non lớn | sợ: lớp về hết, chỉ còn anh | mẹ bận em, đón muộn; cô trông lớp dỗ một câu rồi nghe điện thoại (hết giờ làm) | đếm xe máy qua cổng; tiếng xe mẹ khác các xe khác, nghe ra từ đầu ngõ; đếm thì thời gian đi nhanh | đếm, không khóc; lần sau tự đứng ra cổng trước khi mẹ tới | (thói quen đếm: gốc của motif đếm ở *Sợ*) |
| 0d · Thiệp 8/3 | 3/2010 | tự hào: thiệp tự vẽ tặng mẹ ở lớp mầm non | mẹ cảm ơn, để lên nóc tủ lạnh; tuần sau thiệp nằm trong sọt rác cùng giấy gói quà khách tặng (dọn nhà đón khách) | thứ mẹ giữ là thứ có chữ của cô giáo, có dấu đỏ (giấy khen chị họ trong tủ kính); thứ mình làm thì không | vào lớp 1, anh muốn có một tờ có dấu đỏ | tấm thiệp (mầm của [[B.thuyen-024]] `ngo-nhan` lớp 1, cầu sang tủ kính ở *Sợ*) |

Kiểm: mỗi nhịp có cảm xúc bộc lộ thật → người lớn bận theo logic bình thường của họ (hướng 19: ác mà không ai nhận, [[PAST]] R6, sửa 11/12) → anh tự quan sát, tự kết luận kiểu trẻ con → hành động theo kết luận (R5) → mất một thứ nhỏ. Đến lớp 1, khi anh xin "Mẹ ôm con" ở cái cổng, đó là lần anh **bỏ** thói quen tự đọc để thử lại cách cũ, và bị đẩy ra: cái cổng thành chỗ thói quen ấy khóa lại.

#### Chặng A · [[B.thuyen-001]] · lớp 1–2: người ta kết luận trước khi mình mở lời

Ngây thơ: *nói ra sự thật thì người ta tin.* Cơ chế: lời bị trừ giá vì người nói là anh; nhãn "nói điêu" đi từ họ sang xóm sang trường.

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| A0 · Cái ví (cược) | 4/2011 | Người lạ ngoài chợ | Anh nhặt được cái ví ở cổng chợ huyện, đứng chờ đến khi người đánh rơi quay lại; người ấy đếm tiền, đủ, xoa đầu anh trước mấy người bán hàng: "thằng ni thật thà" | (không) | Nói thật thì được tin |
| A1 · Phong bì ở tiệc mừng thọ (lá chính) | 8/2011, hè sau lớp 1 | Họ nội, thể diện; người nhờ việc bố | Tiệc mừng thọ bà nội ở quê. Anh thấy thằng Hòe rút một phong bì trên mâm lễ nhét vào túi quần. **Tự diễn giải (sai):** nói riêng với bố thì bố bảo trẻ con nói bậy; nói trước mâm thì nhiều người làm chứng, phải có người bảo Hòe lộn túi. Anh nói to trước mâm. Ông Bính cười: "trẻ con nói bậy"; không ai bảo Hòe lộn túi. Bố bắt anh khoanh tay xin lỗi ông Bính trước cả họ. Tối, sau khi khách về, bố đánh vì "làm bố mất mặt với người ta" | roi; xin lỗi trước họ | Người lớn đã có câu trả lời trước khi kiểm |
| A2 · Nhãn "nói điêu" | 9–10/2011, đầu lớp 2 | Họ nội → xóm → trường | Chị Quyên kể chuyện ở xóm; trẻ con gọi anh "thằng nói điêu". Anh báo cô Thu là bị lấy hộp bút; cô Thu (nghe chuyện ở xóm): "nghe nói em hay bịa, có thật không?", không cho lục cặp ai | hộp bút | Câu chuyện về mình đến trước mình |
| A3 · Khám sức khỏe | 10/2011 | Y tế, sức khỏe | Cô Lài ghi "béo phì", nói với mẹ trước hàng. Anh nói thật mình ăn ít hơn anh Nam; cô cười: "béo rứa mà ăn ít". **Tự diễn giải (sai):** cái cân là bằng chứng, cân xuống thì cô phải tin. Anh bỏ ăn sáng hai tuần, đổ phần xôi cho chó nhà bác Thành, xin cô cân lại. Cô Lài bận, không cân, báo với mẹ là anh "bỏ bữa để đối phó". Mẹ cắt cơm tối, cả nhà ăn trước mặt anh nhiều tuần | đói hai tuần, rồi bữa tối | Cái thân hình đã trả lời thay anh; bằng chứng của mình không ai cân |
| A4 · Đếm bánh (nhịp, *Sợ*, giữ) | Tết lớp 2, 1/2012 | Họ nội | Như đã đăng; thêm một câu: bác Hùng "thằng ni có tiếng rồi" (cái nhãn ngồi cùng mâm) | xấu hổ | "Ngài lớn nói thì nghe" |
| A5 · Hàng bà Lựu (cuối) | 2/2012 | Người lạ ngoài chợ; "nhà ấy có" | Bà Lựu thối thiếu. Anh đếm hai lần, **không nói gì** (áp dụng bài học), cầm tiền về, tự lấy tiền mừng tuổi bù vào. Mẹ đếm, đủ, khen: "biết điều, không như hồi trước"; bà Lựu cho cái kẹo vì "thằng ni ngoan, không nhiều chuyện" | tiền mừng tuổi của mình | Im thì được khen; đếm trong đầu |

Đổi so với `locked`: `origin` của 001 hiện ghi cái cổng (28/11); bản này đề xuất A1 làm lá hình thành (cái cổng về C7). File `locked`: trình câu chữ trước khi ghi.

#### Chặng B · [[B.thuyen-001]] nâng cấp · lớp 2: kêu cứu thì bị trả đũa; nhà có thì không được đau

Ngây thơ: *người lớn biết thì sẽ giúp.* Cơ chế: nỗi đau bị đổi chủ (thành chuyện thể diện của bố), rồi bị trả đũa nặng hơn; gia cảnh là lý do anh bị bắt nạt và cũng là lý do không ai thương.

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| B1 · Tiền ăn sáng | 3/2012 | Bạn lớn tuổi; "nhà mi giàu" | Cường và hai đứa lớp 5 chặn ở đường tắt sau trường, lấy tiền ăn sáng: "nhà mi giàu, nộp thuế". **Tự diễn giải:** đổi đường thì chúng chờ ở đường khác; giấu tiền trong giày thì chúng lục cặp không thấy. Hôm bị chặn, Cường hỏi tiền đâu; anh nghĩ một câu trả lời quá lâu (**chậm**) và cúi nhìn xuống chân. Chúng lột giày, lấy tiền, ném giày lên mái nhà kho | tiền; đôi giày; đi chân đất về | Chỗ giấu của mình bị đọc ra trước khi mình kịp nói |
| B2 · Kể với mẹ (cược vỡ) | 4/2012 | Mẹ; bố, thể diện | Anh kể. Mẹ: "đưa tiền cho người ta là mi ngu". Bố sang nhà Cường, không mắng ai: ông có chức không chấp trẻ con. Hôm sau bố mẹ Cường mang giỏ cam sang xin lỗi **bố**; bố bắt anh bưng nước, cười "trẻ con có chi mô" | đứng bưng nước | Chuyện của anh thành chuyện của bố |
| B3 · Cô Vân | 4/2012 | Đội; thi đua | Anh lên phòng Đội kể. Cô Vân: "ngoài cổng trường không phải việc của trường; em là con chú X thì phải biết làm gương, đừng làm to" | (không) | Trường cần hồ sơ sạch |
| B4 · Thằng Ty | 4/2012 | Xóm; "nhà ấy sướng" | Cùng tuần, Cường đánh Ty chảy máu mũi; cả xóm kéo sang nhà Cường đòi lẽ, mẹ Ty được cho gạo. Anh đứng ở cổng; bà hàng xóm: "mi thì sướng rồi, bố mi lo hết" | (không) | Đau của nhà có thì không tính |
| B5 · Cái mương (cuối) | 5/2012 | Bạn lớn tuổi; mẹ | Cường trả đũa vì "mách bố": đẩy anh xuống mương, ném cặp theo, xé áo đồng phục. **Anh không kể** (áp dụng bài học): về nói mình trượt chân. Mẹ phạt vì làm rách áo, ướt sách; rồi khen trước khách: "lớn rồi, biết tự lo, không mè nheo" | áo, sách, roi | Không kể thì chỉ đau một lần, lại được khen |

Độc thoại đề xuất cho chặng nâng cấp (trình trước khi ghi): *Người lớn có nghe. Nhưng câu trả lời có sẵn trước khi mình kể: thằng ni sướng, bố làm to, thì đau chi mà kêu. Kêu thì người làm mình đau đổi thành người khác, và đau gấp đôi. Nhà mình có, nên mình không được đau.*

#### Chặng C · [[B.thuyen-002]] · lớp 3: thứ vô ích thì bị vứt

Ngây thơ: *thứ mình yêu là tốt.* Cơ chế: thứ mình yêu thành cái cớ để làm nhục (cái nhãn ghép thân hình với vũ trụ), rồi anh tự tay hủy và được khen. Giữ khung [[OBJ-002]] (`locked 22/11`): chủ hiệu không bán, ông kỹ sư cho photo, ông đi và không quay lại.

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| C0 · Ông kỹ sư (cược) | sau Tết 2013 | Người lạ có học | Như [[OBJ-002]]: đứng đọc ở hiệu, ông hỏi, nghe, bảo photo | (không) | Có người lớn coi trọng thứ mình yêu |
| C1 · Tranh "Ước mơ của em" | 3/2013 | Đội; thi đua | Cuộc thi vẽ của Đội. Anh vẽ tinh vân con cua và mình đứng cạnh kính thiên văn, dưới tranh chú thích về sao neutron ở tâm. Cô Vân khen trước lớp: ước mơ đẹp, bay cao; dặn có ước mơ thì phải hành động vì nó, rồi cho anh giải thích ([[FN.thuyen.adhd]]: cược thấp, đang hứng, nói một mạch). Tranh treo ở bảng tin. Bọn lớp trên đọc chú thích, đặt tên "thằng neutron, một thìa nặng bằng quả núi". Trước đêm sau trận đòn: là một bằng chứng anh dùng để gạt ([[PAST.T.PV.NEN]]) (sửa 11/12, tác giả; lời người kể giữ chữ "neutron"; bản trước: cô chê "vẽ chi đen xì", tranh treo cùng bức bị loại, nhãn "sao béo") | cái tên | Người lớn khen ước mơ, dặn phải làm vì nó |
| C2 · Mâm giỗ | 3/2013 | Họ nội; thể diện | Chị Quyên kể chuyện cái tên; mẹ thêm: "đọc sao với trăng mà Tiếng Việt sáu điểm"; bác Hùng: "ngắm sao thì ra đồng mà ngắm"; cả mâm cười | (không) | Yêu thứ vô ích là chuyện để cười |
| C3 · Ông đi | 4/2013 | (vắng) | Hiệu sách đóng cửa; ông mang cuốn gốc đi công tác ([[OBJ-002]]). Anh đứng trước cửa cuốn ba buổi chiều | người nghe duy nhất | (không ai thay chỗ) |
| C4 · Xe rác (cuối) `superseded 11/12` bởi [[PAST.T.Q1-001]] (bố giằng bản photo) | 4/2013 | Mẹ; lao công; trẻ con xóm | Mẹ bắt **anh tự tay** mang bản photo ra xe rác đầu ngõ, trước bọn trẻ đang hô "neutron". **Tự diễn giải (đúng, lần đầu):** vứt nhanh, không khóc thì mẹ yên lòng, sẽ không lục hộp bút; ba tờ pơ-luya là của mình vẽ, không phải của sách. Anh vứt, không khóc, giấu ba tờ pơ-luya trong hộp bút (chi tiết đã đăng); mẹ không lục. Chị lao công: "giấy ni bán ve chai được đó". Cuối kỳ Tiếng Việt lên tám; mẹ khen ở mâm: "bỏ cái của nợ đi là học lên liền" | bản photo | Bỏ thứ mình yêu thì được khen; muốn giữ thì giấu (diễn giải đúng đầu tiên dạy anh cách giấu) |

#### Chặng D · [[B.thuyen-033]] · lớp 4: sự thật có bằng chứng vẫn bị phạt; cần chỗ cao

Đầu vào: 001 (lời mình không được tin, nên phải có bằng chứng). Cơ chế: có bằng chứng vẫn thua chỗ đứng; dê tế thần trên mảnh thật.

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| D1 · Phích vỡ (neo trong 033) | 9/2013 | Mẹ; luật nhà | Khánh (bốn tuổi) làm vỡ phích; anh đưa bằng chứng (ruột phích chỗ em đứng, nước dưới chân em). Mẹ **không nhìn**: "lớn mà để em làm vỡ", phạt thêm vì "đổ cho em", "nói leo"; sáng ra đứng nhận lỗi trước bàn thờ | năm cộng ba roi | Bằng chứng của đứa thấp không ai nhìn |
| D2 · Cho xem bài (tác giả 28/11; `PAT.scapegoat-true-fragment`) | 11/2013 | Trường; ban giám hiệu; bạn cùng lứa | Dụ: lớp trưởng (con cô hiệu phó) hay cho anh vào đội đá cầu; giờ kiểm tra Toán quay xuống xin xem câu cuối. Mảnh thật: anh nghiêng bài. Cô thu cả hai. Lớp trưởng nói trước, chắc giọng: "bạn cứ nghiêng sang, con không xem" (phản xạ, không mưu). Anh đưa tờ nháp và cách giải riêng mà bài kia chép nguyên; cô: "giống nhau thì ai chép ai cô biết mô"; anh nói tiếp: "còn cãi". Cả hai không điểm; lớp trưởng được làm lại "vì chưa vi phạm lần nào"; anh không, sổ ghi "gian lận" | không điểm; mời phụ huynh | Cùng việc, cùng bằng chứng, chỗ đứng quyết định |
| D3 · Ông Quế | 12/2013 | Người dựa vào chức bố | Ông Quế kể sai chuyện họp xã (anh có mặt, nhớ rõ); anh cải chính. Bố: "người lớn nói chuyện, chen vô chi". Ông Quế cười, xoa đầu, dúi kẹo: "thằng ni giống bố, cãi hay" | (không) | Lời đúng của mình là hỗn |
| D4 · Lễ tổng kết (cuối) | 5/2014 | Trường; họ nội | Hạnh kiểm Khá vì "gian lận", mất giấy khen; lễ tổng kết không gọi tên anh, mẹ ngồi hàng phụ huynh. Giỗ, cô Hoa: "học được mà hạnh kiểm khá". Anh không giải thích với ai. Học kỳ sau anh không nói một câu nào trong lớp ngoài trả bài; hạnh kiểm Tốt trở lại, cô chủ nhiệm nhận xét "em đã ngoan hơn" | giấy khen; dòng học bạ | Im thì yên, kể cả khi đúng |

#### Nhịp lặp · B.thuyen-004 (xóa 6/12) · lớp 4: cái tử tế không được ghi nhận

Không đứng một lá: sau mỗi lá chặng D có một cái tử tế, và một thành phần xã hội dùng chính cái tử tế ấy làm bằng chứng chống anh. Ghi nhận cái tử tế tức là chấp nhận phán quyết. `seen: khong`; người kể không gọi tên cái tử tế, không xác nhận cái uất.

| Sau | Cái tử tế | Người dùng nó làm bằng chứng |
| --- | --- | --- |
| D1 | bố đặt đôi giày mới ở chân giường, không nói gì | ông Quế khen giày: "bố thương nhất nhà" |
| D2 | mẹ gỡ khúc giữa cá kho (neo trong 004) | cô chủ nhiệm ở buổi họp phụ huynh: "mẹ lo cho em rứa mà em…" |
| D4 | mẹ mua áo ấm mới | cô Hoa ở giỗ: "bố mạ thương rứa còn đòi chi" |

#### Chặng E · [[B.thuyen-024]] kết tinh · lớp 4–5: công nhận thuộc về đứa khớp thước

Ngây thơ: *cố thì được khen.* Cơ chế: cố gắng thật bị đo bằng thước của người cầm; thứ được công nhận là thứ đo được theo thước ấy.

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| E0 · Bài toán một tháng (cược) | 10/2014 | Thầy Lộc | Anh tự giải một bài khó suốt một tháng; thầy chấm mười, khen trước lớp | (không) | Cố thì được khen |
| E1 · Violympic | 1–3/2015 | Mẹ; họ nội | Anh tự luyện giải Toán qua mạng ở quán net, vào vòng huyện. Mẹ: "thi trên máy là chơi game"; cùng tháng anh Nam được giải Văn huyện, mẹ kể ở mâm, giấy của Nam được chụp ảnh | (không) | Thứ không có trên thước của mẹ thì không phải thành tích |
| E2 · Facebook | 3/2015 | Mạng xã hội | Mẹ đăng ảnh giấy khen của Nam và Khánh, khen cả hai; dưới ảnh cả nhà có anh, một người họ bình luận về cân nặng; mẹ thả tim | (không) | Cái được khoe là cái đo được |
| E3 · Lá số (cuối, [[OBJ-001]]) | 4/2015 | Thầy tử vi; số mệnh; người quen của bố | Như [[OBJ-001]] (mâm giỗ cười "thằng ni mà phú à"). Theo lời thầy "văn tinh", mẹ cho anh nghỉ lớp thầy Lộc để học thêm Văn. **Tự diễn giải:** mẹ cần thấy điểm Văn, không cần biết anh học gì thêm; Văn lên thì Toán là chuyện của mình. Anh học Văn đủ để lên tám, và lấy tiền ăn sáng ra quán net luyện Toán. Chủ quán là người quen của bố, kể lại; mẹ thu tiền ăn sáng, khóa máy tính ở nhà. Cuối năm Văn tám điểm, mẹ đăng Facebook lần đầu ảnh giấy khen của anh | lớp Toán; tiền ăn sáng; máy tính | Mình chưa chạm vạch; đây là một bài toán |

#### Kiểm

- **Đồng ca:** A (người lạ, họ nội, người nhờ việc bố, xóm, trường, y tế); B (bạn lớn tuổi, bố mẹ kẻ bắt nạt, Đội, xóm); C (người lạ có học, Đội, họ nội, lao công, trẻ con xóm); D (trường, ban giám hiệu, người dựa vào chức bố, họ nội); E (thầy, họ nội, mạng xã hội, thầy tử vi).
- **Nhãn đi qua các tầng:** "nói điêu" (họ → xóm → trường), "thằng neutron" (Đội → trẻ con → mâm giỗ; người lớn ở mâm giỗ nói thành "hố đen", vì không biết neutron là gì; sửa 11/12), "gian lận" (lớp → học bạ → mâm giỗ).
- **Lá cuối được thưởng:** A5 (khen biết điều), B5 (khen biết tự lo), C4 (khen học lên), D4 (hạnh kiểm Tốt), E3 (ảnh lần đầu lên Facebook).
- **Bố mẹ là người thường:** phạt theo luật nhà; xã hội đứng về phía họ (hướng 19, [[PAST]] R6). Không bỏ đói kéo dài, không tra tấn.
- **[[PAST]] R5 (không chịu trận, 28/11):** mỗi lá có nhịp tự diễn giải trước hành động. Kiểu *sai*: A1, A3, D1; kiểu *chậm*: B1, D2; diễn giải đúng mà vẫn mất hoặc chỉ cứu được một phần: C4, E3; lá cuối A5, B5, D4 là lựa chọn im có lý do riêng. Nhịp 004 miễn (`seen: khong`).
- **Bạn cùng lứa:** đơn giản, không mưu (hướng 21): Hòe, Cường, lớp trưởng làm đau vì lợi, vì sợ, vì vui.
- **Chưa kiểm:** các chương đã đăng ngoài *Sợ*, *Tiếc nuối*; khớp với [[FAM.T]] (chức danh của bố, câu 11); mật độ (khoảng hai mươi sáu lá); vị trí lên trang trong chuỗi interlude (câu 10).

#### Chỗ cần tác giả quyết

1. Luật dựng chặng (sáu điều).
2. Từng chặng: giữ, bỏ, đổi lá nào.
3. Hai file `locked`: `origin` của [[B.thuyen-001]] (A1 thay cái cổng) và chặng nâng cấp của 001 (độc thoại ở chặng B).
4. Mức sửa *Sợ* (thêm câu ở đếm bánh) và *Tiếc nuối* (phần mua sách).
5. Mật độ: đủ lá, hay mỗi chặng hai lá lên trang, còn lại nén thành câu.

### Bản đồ giọng xã hội (19/11)

Tác giả 19/11: gần như toàn bộ sự kiện không đi xa hơn phạm trù học đường; không chỉ mở rộng bối cảnh mà mở rộng phạm trù xét: ý kiến phải đến từ nhiều thành phần trong xã hội. Ở Q2–Q3 anh vẫn vấp phải sự phán xét; khác ở cách đối phó.

Mỗi thành phần phán xét theo logic riêng, mạch lạc và bình thường với chính họ; gộp lại thì không còn lối nào cho đứa trẻ. Cú gãy lớp 11 không phải lúc phán xét quay lại (nó chưa từng đi); thứ mất đi là công cụ để đối phó.

| Thành phần                    | Logic                       | Q1: phán xét                                                                          | Q2–Q3: phán xét mới                    | Q2–Q3: anh đối phó                                  | Sau cú gãy                                                |
| ----------------------------- | --------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------- | --------------------------------------------------------- |
| Họ nội (giỗ, nhà thờ họ)      | thể diện dòng họ            | "kém anh Nam"; chuyện anh sợ ma kể cho cả mâm cười                                    | "giỏi mà mất nết, không biết thưa gửi" | lễ phép đúng khuôn, không cho một kẽ hở             | hỏi thăm Nam, không nhắc anh                              |
| Xóm                           | "nhà ấy sướng"              | thương đứa nhà nghèo bị đánh, không ai hỏi anh                                        | "con ông ấy thì giỏi là phải"          | không đáp; để thành tích đến tai họ qua người khác  | "con nhà ông ấy trượt rồi đó"                             |
| Người dựa vào chức của bố     | nịnh người có quyền         | "cháu sướng, bố làm to"; xoa đầu, dúi kẹo                                             | nịnh, sau lưng bảo "nhờ bố"            | nhận quà, nhớ tên, không nợ ai                      | bớt đến, rồi lại đến khi bố còn ghế                       |
| Bố mẹ của kẻ bắt nạt          | giữ quan hệ với ông có chức | mang quà đến xin lỗi bố, không xin lỗi anh; bố bắt anh bưng nước, "trẻ con có chi mô" | "thằng đó dữ, tránh xa"                | để con họ tự phạm luật trước mặt họ                 | hả hê ra mặt                                              |
| Thầy tử vi                    | số mệnh                     | lá số khen anh, cả mâm cười; mẹ có lý do sẵn ([[OBJ-001]])                            | "số nó thế": công thuộc về lá số       | không tin bói toán                                  | mẹ đem lá số đi hỏi lại                                   |
| Y tế (khám ở trường, trạm xã) | sức khỏe                    | nói "béo phì" trước mặt mẹ; mẹ cắt cơm, cả nhà ăn trước mặt anh                       | khen "phát triển tốt"                  | không cần đối phó                                   | (không)                                                   |
| Ban giám hiệu, Đội            | thành tích thi đua          | ém vụ bắt nạt cho hồ sơ trường sạch                                                   | "học giỏi nhưng khó bảo"               | cãi bằng điểm số, lập luận, đúng quy chế            | gỡ ảnh anh khỏi bảng vàng                                 |
| Người lạ ngoài chợ            | trêu cho vui                | "thằng béo nhà ông X ăn khỏe rứa"                                                     | ngại, đoán "con nhà ai"                | không cần đối phó                                   | (không)                                                   |
| Mạng xã hội                   | khoe và xem khoe            | họ hàng bình luận về cân nặng dưới ảnh mẹ đăng                                        | khen giấy khen, nhưng khen mẹ          | siết tin: mẹ biết qua người khác                    | trang cá nhân của mẹ im lặng                              |
| Chủ trọ, sân trọ (cấp 3)      | người dưng                  | (không)                                                                               | nể "thằng chuyên Tin"                  | (không)                                             | hỏi tiền trọ tháng sau còn ở không                        |
| Bố mẹ                         | (xem [[FAM.T]])             | đánh, so sánh                                                                         | "Tin thì được cái chi"                 | chế độ phòng thủ: vắng mặt, nắm thể diện (hướng 15) | không trách, không thừa nhận; lấy lại thế trên (hướng 11) |

**Luật đề xuất:** mỗi chuỗi Q1 có giọng từ ít nhất ba tầng ngoài trường; mỗi lá chuyển tiếp có phán xét từ ít nhất hai tầng.

**Hệ quả:** muối có nhiều nguồn (một sự việc ở trường bị phán xét lại ở mâm cơm, ngoài chợ, trên mạng); [[B.thuyen-038]] có bằng chứng ở mọi tầng; bộ luật của [[B.thuyen-037]] áp được cho cả kẻ mạnh là người lớn, bằng chế độ phòng thủ.

### Cuốn sách vũ trụ và chủ hiệu sách (22/11)

Vật: [[OBJ-002]] (bài văn *Cái giá của bầu trời* chốt 22/11). Tác giả 22/11: nên có cuộc hội thoại giữa chủ hiệu sách và Thuyên. Đề xuất hai lần gặp ở Q1, lớp 3:

2. **Sau xe rác:** ~~quay lại xin mua cuốn khác~~ thay 22/11 (tác giả): chủ hiệu **không bán**, Thuyên đứng đọc ở hiệu nhiều lần, hội thoại sâu dần; anh photo lại cuốn sách, bản photo bị bỏ vào xe rác, cuốn gốc ở lại hiệu. Mạch hội thoại phác: sao chết mà đẹp; không bán, muốn đọc thì đến; ông chưa thấy tinh vân thật, né vì sao; ông thấy vết roi hoặc nghe chuyện bị đổ lỗi, không can thiệp, nói một câu về cái giá; "cảm ơn Tự nhiên" nghĩa là gì (ông giải thích nửa này, đứa trẻ nhớ nửa kia); sau lệnh cấm hoặc sau xe rác, ông vẫn giữ cuốn sách. Tác giả 22/11: người trông hiệu là **kỹ sư về quê chơi, trông hiệu sách giúp nhà**; ông bảo Thuyên photo, rồi đi công tác và mang cuốn sách theo (độc bản; bản photo trắng đen trông bẩn nên người lớn vứt được, sách màu thì xót tiền không vứt) ([[OBJ-002]]). Hội thoại vì vậy dồn vào một lần ông về quê. Tác giả 22/11: ông không quay lại; cuốn sách là bản dịch của ông từ sách nước ngoài, phần bài văn là bản in, nên chiều sâu của ông thể hiện ở các cuộc nói chuyện với Thuyên. Các cuộc hội thoại mang trọng lượng nặng; bản phác sáu lần nói chuyện ngày 22/11 không được duyệt vì tác giả chưa đưa bối cảnh; chờ tác giả (22/11). Tác giả 22/11: **các cuộc hội thoại giữa ông và Thuyên mang trọng lượng nặng**; sáu lần nói chuyện Claude phác trong hội thoại (ánh sáng cũ, sao lùn, bụi sao, nghề làm cầu, "cảm ơn Tự nhiên", ngày ông đi) **không được duyệt** và không ghi vào đây. Chủ hiệu sách là tấm gương của Thuyên về sau: người cất giấc mơ trong tủ kính thay vì sống nó (thư mục *sau-nay*).

Chủ hiệu sách là ngoại lệ trong bản đồ giọng xã hội: người duy nhất lắng nghe; vì vậy mất cuốn sách là mất cả người nghe. Ông không làm gì được cho anh (không còn sách, không có quyền với bố mẹ anh): không phải lối thoát.

### Bạn bè cùng lứa (hướng 21, 27/11)

Tác giả 27/11: bạn bè nghiêng về suy nghĩ đơn giản của lứa tuổi, không phải bạn giả, bạn thật. Thay chuỗi "bạn giả" bàn trong phiên (chưa từng ghi vào repo).

**Ba nguyên tắc:**

1. **Trẻ con làm đau mà không cần mưu tính.** Chúng vừa là bạn vừa tàn nhẫn trong cùng một ngày, và không thấy hai việc ấy mâu thuẫn.
2. **Chúng quên, anh thì không** ([[AX9]]: người ta bắt nạt, rồi quên). Không cần ai ác; chỉ cần một bên nhớ, một bên quên.
3. **Niềm tin là cách anh đọc, không phải ý đồ của bọn trẻ.** Anh soi trò vô tâm của trẻ con bằng lăng kính người lớn và rút ra kết luận cỡ người lớn ([[B.thuyen-023]], [[B.thuyen-014]] mầm). Đúng một nửa: nỗi đau là thật, ý đồ anh gán cho chúng thì không. Người đọc thấy cả hai.

### Dê tế thần trên mảnh thật (`PAT.scapegoat-true-fragment`, đề xuất)

Năm nhịp: **dụ** (anh được kéo vào nhóm qua nhu cầu được có bạn) → **mảnh thật** (anh làm một việc sai nhỏ, có thật, không gây hậu quả) → **hậu quả** (kẻ khác gây chuyện lớn) → **chậm** (người nói trước, nói chắc thắng; anh đứng hình hoặc còn đang nghĩ) → **đóng sổ** (người lớn ghép mảnh thật với hậu quả vì tiện, rồi êm chuyện; mọi lời giải thích sau đó đọc thành chối). Ở Q1 nhịp "dụ" là trẻ con rủ chơi, không có mưu (hướng 21). Dùng ngược ở Q2 (anh dựng câu chuyện trên mảnh thật của kẻ đè người: mẫu gài thế) và ở GĐ2 (thao túng). Nửa sự thật là phong cách của anh: anh nhận nó từ vị trí nạn nhân rồi lật lại (tác giả 19/11).

| Nguyên mẫu | Cơ chế (mượn, không đưa tên lên trang) |
| --- | --- |
| Dickens, *Oliver Twist* | bị kéo vào nhóm; kẻ móc túi thoát, Oliver chạy và bị bắt; trước tòa không nói nổi tên mình |
| *A Silent Voice* | cả lớp và giáo viên dồn lỗi cho một người có tham gia thật; lời khai đồng lõa của cậu thành chối tội |
| Kore-eda, *Monster* (2023) | một sự việc thật bị đọc thành tội; nhà trường cần dàn xếp, không cần minh oan |
| McEwan, *Chuộc tội* | lời buộc tội dựng trên một vật thật và một cảnh hiểu sai |
| *Jagten* (phim) | lời nói dối của trẻ dựng trên mảnh thật; cả cộng đồng tin |
| *Người đua diều* | gài tang vật để đẩy người kia đi |

### Sự kiện là âm bản của niềm tin (`TEC.event.belief-negative`, đề xuất)

Tác giả 19/11: dựng sự kiện đi ngược niềm tin, để khi nhân vật tư duy ngược thì ra đúng niềm tin đã có trong gói. Sự kiện cung cấp nửa đúng của niềm tin dưới dạng điều xảy ra với nhân vật; trường `reflect` là bước nhân vật lật ngược nó; `belief-out` là niềm tin đã có. Ở Q1 phép lật theo logic của đứa trẻ (chặng ngộ nhận); bản lập luận chặt (diễn giải) chỉ về sau. Áp cho mọi lá chuyển tiếp ở PAST.

### Q2: leo có thua, nhiều đấu trường (đề xuất 22/11)

Tác giả 22/11: Thuyên đạt mọi thứ quá sớm; mọi thứ xoay quanh học hành thì nhàm. (Đề xuất sự kiện xóa 28/11; Q2 chưa làm tiếp.)

## impact

- Quyết định 14/11 "lá mới đánh số tiếp từ PAST.T-028" bị thay nếu chọn mức vừa.
- ~~Mục tiêu PAST.T.G1–G3 (ranh giới quãng cũ: lớp 9, lớp 12) không còn khớp; thay bằng mục tiêu của năm quãng.~~ Sửa 28/11: ranh giới vẫn khớp (Q1+Q2 = G1 đến lớp 9, Q3+Q4 = G2 đến hết lớp 12, Q5 = G3), nên G1–G3 giữ và mỗi node con có một goal inline phục vụ goal tương ứng. Năm node đã tạo 28/11 (`proposed`): [[PAST.T.Q1]] … [[PAST.T.Q5]].
- Chuỗi mười ba interlude (`locked 30/10`, [[PAST]] R4) xếp theo quãng cũ; cần xếp lại theo Q2–Q4.
- Sửa kèm: [[CH.thuyen]] (thân thể hồi bé), [[FAM.T]] (chức danh của bố, bố mẹ bị đàn áp, cơ chế thể diện; bảng `handoffs` chưa đối chiếu), [[B.thuyen-022]], [[B.thuyen-027]], [[B.thuyen-029]]; chặng mới cho [[B.thuyen-021]], [[B.thuyen-024]], [[B.thuyen-023]].

## decisions 28/11

Tác giả trả lời các câu chặn:

- **Câu 1 `locked 28/11`:** mức vừa, năm node con `PAST.T.Q1`…`Q5`. Thay quyết định 14/11 ("đánh số tiếp từ PAST.T-028"; hướng cũ đã bị thay, chữ cũ giữ nguyên ở mục `options`). Lá cũ PAST.T-001…027 chuyển `superseded` sang id mới khi được dùng lại.
- **Câu 9 `locked 28/11`:** duyệt nguyên bản xương sống chuyển tiếp và danh sách neo; niềm tin ngây thơ thành file riêng; sửa `age` và chặng ngộ nhận của [[B.thuyen-037]] (trình câu chữ trước khi ghi, file đang `locked`); luật `LAW.check.belief-order` (`planned`).
- **Câu 2 (tác giả 28/11): "đã có niềm tin với vai trò tương tự, recheck".** Kết quả đối chiếu (Claude, `proposed`): không có niềm tin nào nói đúng "lời kêu đau không được tính vì anh sướng", nhưng ba niềm tin phủ phần lớn vai trò. [[B.thuyen-001]] là nửa "không được nghe": người lớn có kết luận trước khi anh mở lời, và "sướng, bố làm to" chính là kết luận có sẵn ấy. [[B.thuyen-033]] là vị thế (cái đúng cần chỗ cao). [[B.thuyen-038]] đã gồm gia thế trong "cái vỏ". Nên đề xuất **không tạo niềm tin C3 mới**: ba lá Q1-10…12 giữ, nhưng làm chặng nâng cấp của 001 (đúng như dòng "Q1 lớp 2" của xương sống: "001 nâng cấp"), thêm vào `ngo-nhan` lớp 2 phần lý do của kết luận có sẵn (gia cảnh). 001 đang `locked`: chờ tác giả duyệt hướng này và câu chữ.
  - **`locked 28/11` (tác giả): "Gộp vào 001".** Không tạo niềm tin C3 mới; ba lá Q1-10…12 thuộc chặng nâng cấp của 001. Còn chờ: câu chữ chặng mới của 001 (trình trước khi ghi, file `locked`).

- **Mở rộng Q1 (tác giả 28/11):** lá cũ bị giữ trong phạm vi người và sự việc cũ; cần thay đổi, mở rộng lượng người và sự việc; **cho phép sửa ở mức cao nhất, kể cả cảnh đã đăng**. Bản dựng lại: mục *Q1 dựng lại* (`proposed`).

- **Phạm vi (tác giả 28/11):** "Không duyệt Q2–Q5. Tập trung vào Q1." Các node [[PAST.T.Q2]]…[[PAST.T.Q5]] và mục Q2–Q5 ở trên giữ `proposed`, không làm tiếp cho tới khi tác giả mở lại.
- **Lá 5b (tác giả 28/11):** "Cho lớp trưởng xem bài xong cả 2 bài bị thu"; thay bản tố quay cóp. Câu chữ lá là đề xuất của Claude.

- **Đề xuất sự kiện (tác giả 28/11):** xóa mọi đề xuất sự kiện cho các Q; viết lại cho Q1 (mục *Q1 · Đề xuất sự kiện*). Giữ: hướng của tác giả, khuôn, bản đồ giọng xã hội, xương sống niềm tin, danh sách neo, quyết định.

- **[[PAST]] R5 `locked 28/11` (tác giả):** "không phải nằm im chịu trận và làm theo luật ngay từ đầu; cân nhắc hành động sau khi bản thân tự diễn giải; theo luật hay lời người khác hay không cũng theo sự tự diễn giải đó; ban đầu có thể fail vì overthinking không làm kịp hoặc suy luận sai." Ghi ở cấp PAST. Kèm: lăng kính mở cho cấp 1 nhưng vẫn sợ khi dùng sai, vì chưa nhận thức được góc nhìn chủ quan của người xung quanh ([[FN.thuyen.lang-kinh]]); duyệt nguyên đề xuất hai tốc độ ([[FN.thuyen.adhd]]), ngoại lệ C7, cân với hướng 19. Năm lá A1, A3, B1, C4, E3 sửa theo R5.

- **Gốc tự diễn giải (tác giả 28/11):** "sự tự diễn giải có thể khởi đầu từ các sự kiện bộc lộ cảm xúc nhưng không ai quan tâm, tự quan sát từ bé." Ghi vào [[PAST]] R5 (mục *Gốc*); thêm Chặng 0 · mầm non (`proposed`).

- **Kế hoạch sự kiện Q1 (tác giả 28/11: "từ đấy, plan event cho Q1"):** [[PROP-034]] (`proposed`).

- **Nội dung sách làm giá trị trừu tượng (tác giả 28/11):** khái niệm và ý nghĩa phải nối với một giá trị hiện sinh, như bài văn. Trong năm trang Claude đề xuất, **chỉ duyệt trang 1** (ngôi sao đã chết → [[AX1]]), vì nó nối chương 0. Ghi ở [[OBJ-002#pages]]. Bốn trang còn lại không duyệt.

- **Sự thật (tác giả 28/11):** "đừng dùng từ lẽ phải, đúng, công lý. dùng từ sự thật, và về sau thuyên coi sự thật như 1 công cụ hơn là tham số cho cán cân công lý." Không duyệt hình tượng (trang Galileo, Sao Diêm Vương); giữ quan niệm, làm thành luật: [[LAW.truth.thuyen]] (căn cứ [[ART.0]] điều 0.10, câu chữ `proposed`).

- **Q1 là cuộc chơi (tác giả 28/11):** "về Q1, có thể viết theo form đọc người từ sớm, sử dụng lăng kính, nhưng dữ liệu quá ít nên đưa ra kết quả như đã thống nhất. Anh phải liên tục predict, outmaneuver bởi vì quyết định và hành động của người khác khiến anh cảm thấy không an toàn, ngoài việc không ai quan tâm ra. Đặt anh vào cuộc chơi từ lúc bé, bắt buộc anh phải chống đối, qua quá trình đấu tranh hình thành niềm tin và tư duy từ niềm tin sớm (trong vòng lặp)." Cách áp vào kế hoạch: chờ duyệt ([[PROP-034]]).

- **Lăng kính (tác giả 28/11):** "Lăng kính khách quan không có mù. Chỉ có thiếu dữ kiện mới làm lăng kính lệch." Ghi vào [[FN.thuyen.lang-kinh]], thay "mù với lòng người" (04/11).

- **Bỏ luật, nguyên tắc (tác giả 28/11):** "Bỏ về luật, nguyên tắc. Chỉ có sự thật do anh đọc ra, dùng làm công cụ." Bản bàn cờ bằng mười bộ luật không viết bỏ; [[PROP-034]] mục 1b viết lại thành sự thật anh đọc ra về từng người.

- **Bản viết lại theo bộ công cụ (tác giả 1/12):** [[PROP-034]] bản 1/12 **không duyệt**. Tác giả: khả năng cần đi sâu vào các nhân vật phụ trong PAST.T; trước mắt tác giả đề xuất một số bệnh tâm lý cho bố mẹ Thuyên.

## questions

1. ~~Năm node con (mức vừa) hay một node với G1–G5 (mức nhẹ)?~~ đã chốt 28/11: mức vừa.
2. Niềm tin "con nhà có điều kiện thì không ai đồng cảm" và ba lá Q1-10…12: tạo không? (28/11: recheck, đã chốt 28/11: gộp vào 001, không tạo niềm tin mới; xem `decisions 28/11`)
3. Bộ kỹ thuật nội tâm: tạo bảy `TEC.interiority.*` không? Có cần tra lại nguyên tác trước?
4. Đấu trường của Q2-8 (cấp 2, anh chưa giỏi thể thao).
5. Kẻ chế giễu sau cú trượt: có mặt người hay tiếng xì xào; anh Long thuộc nhóm nào; Hiếu giữ, bỏ hay đổi vai.
6. Hướng 28/10 "mẹ thương con theo cách của mẹ" và B.thuyen-004 (xóa 6/12): ghi đè theo hướng 19 (PAST.T, đề xuất 19/11)?
7. ~~Chọn lá cho năm chuỗi Q1 (thay bằng câu 9: dựng lại từ xương sống).~~ bỏ 28/11 (đề xuất sự kiện đã xóa).
8. Vị trí đoạn *Soulless man* (interlude đại học trước ch.5 thì R8 được phép; chỗ khác thì giọng phòng kín).
9. ~~Duyệt xương sống chuyển tiếp và danh sách neo; niềm tin ngây thơ thành file riêng; cách sửa thứ tự [[B.thuyen-037]]; luật `belief-order`.~~ đã chốt 28/11 (còn lại: câu chữ sửa 037, trình trước khi ghi).
10. Mở khóa chuỗi mười ba interlude (`locked 30/10`) để xếp lại theo xương sống mới.
11. Bản đồ giọng xã hội: duyệt; chức danh cụ thể của bố; thêm hoặc bớt thành phần.
12. Người trông hiệu sách ([[OBJ-002]]): lớp giấu có bao giờ lộ ra không; tấm gương "tủ kính" còn đứng không; [[B.thuyen-018]] và cuốn sách: bên nào thắng ở chặng nào; bối cảnh các cuộc hội thoại (chờ tác giả).
13. ~~Chuỗi bạn bè cùng lứa (sáu lá) và lá 6: anh có đi chơi tiếp không.~~ bỏ 28/11 (đề xuất sự kiện đã xóa).
14. Tạo `PAT.scapegoat-true-fragment` và `TEC.event.belief-negative` thành style?
15. ~~Q2: chọn đấu trường giữ lại; mức "leo có thua".~~ bỏ 28/11 (đề xuất sự kiện đã xóa).
