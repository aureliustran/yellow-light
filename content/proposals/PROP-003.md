---
id: PROP-003
kind: proposal
status: proposed
updated: 2026-11-28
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
| Q1 · Nạn | mầm non → lớp 5 | Lời anh không có giá, thứ anh yêu thành cái cớ, không có đường kêu cứu; con nhà có điều kiện nên không ai đồng cảm |
| Q2 · Lên | lớp 6 → lớp 9 | Quyền lực mềm rồi cứng; bộ luật riêng ([[B.thuyen-037]], [[V.thuyen-013]]); đàn áp bố mẹ bằng bộ phòng thủ |
| Q3 · Đỉnh | lớp 10 → 2/2021 | Bất bại ở đấu trường mới; định nghĩa "kẻ đè người" nở ra; phá luật |
| Q4 · Gãy | 3/2021 → hết lớp 12 | Kiểm kê, đổi định nghĩa kẻ mạnh, bố mẹ lấy lại thế trên |
| Q5 · Hòa | đại học → 9/2024 | Bộ phòng thủ mở ra cho mọi người; niềm tin gốc vẫn nguyên |

Nguồn: **C** lá cũ giữ, **Đ** lá cũ đổi nghĩa, **M** mới.

### Q1 · Nạn

| # | Sự kiện | Niềm tin ra | Nguồn |
| --- | --- | --- | --- |
| 1 | Đếm bánh chưng, đếm đúng mà không ai tin | 001 | C ([[PAST.T-001]]) |
| 2 | Tủ kính: tờ của chị họ đẩy tờ của anh vào trong | 030 mầm | C ([[PAST.T-002]]) |
| 3 | Kể về hệ Mặt Trời trước lớp; bị đặt biệt danh ghép thân hình với vũ trụ | 002 chặng công khai | M |
| 4 | Bị giấu cặp, ném sách; về kể thì bị hỏi "mi làm răng người ta mới rứa" | 001 nâng | M |
| 5 | Cuốn sách vũ trụ vào xe rác; cắn gối khóc | 002 | C ([[PAST.T-003]]) |
| 6 | Phích vỡ: đúng mà vẫn bị phạt | 033 ngộ nhận | C ([[PAST.T-004]]) |
| 7 | Mẹ gỡ xương cá; anh không ghi nhận | 004 | C ([[PAST.T-005]]) |
| 8 | Mẹ khen Nam; đêm ấy hỏi gối | 024 ngộ nhận | C ([[PAST.T-006]]) |
| 9 | Hỏi thì bị mắng; tự đọc mà tìm ra câu trả lời | 026 | M |
| 10 | Kể chuyện bị trêu với một người lớn ngoài nhà; người ấy cười: con ông ấy mà ai dám trêu | niềm tin mới (xem dưới) | M |
| 11 | Cô giáo báo chuyện ở lớp cho bố thay vì xử lý; tối ấy anh bị phạt vì làm bố mất mặt | niềm tin mới | M |
| 12 | Một đứa bạn nhà nghèo bị bố đánh, cả xóm thương; anh bị đánh cùng tuần ấy, không ai hỏi | niềm tin mới | M |

**Niềm tin mới đề xuất (C3, anh em với 001, chưa tạo file):** lời kêu đau của anh không được tính vì anh "sướng". Trẻ con làm anh đau vì thân hình; người lớn gạt nỗi đau vì gia cảnh. Cách viết để thắng chính niềm tin này ở người đọc: cho thấy cái đau trước, sự đủ đầy sau; đồ tiện nghi là dụng cụ (luật R8: người gây đau thấy mình tử tế); người kể không xin thương. Chỗ tiêu thụ tiềm năng: mục `mirror` của [[ROM.TN]] (Nhi cũng là con nhà có điều kiện).

### Q2 · Lên

| # | Sự kiện | Niềm tin ra | Nguồn |
| --- | --- | --- | --- |
| 1 | Cô Toán cầm bài ngắn nhất lớp lên | 021, 034 mầm | C ([[PAST.T-008]]) |
| 2 | Hai tờ nháp: một cho người chấm, một của mình | 008 mầm | C ([[PAST.T-007]]) |
| 3 | Lần hạ đầu tiên bằng lời: đọc trúng điểm yếu của kẻ trêu mình trước lớp, cả lớp cười nó, nó dừng. Vũ là đứa không sợ | 037 ngộ nhận | M |
| 4 | Bài chín điểm, cãi đến cùng, bẻ roi; sổ hai cột | 029 ngộ nhận | C ([[PAST.T-009]]) |
| 5 | Hè lớp 7: cao vọt; khai giảng, những đứa cũ tránh đường | 038 ngộ nhận, 027 | M |
| 6 | Nghe Khánh kể, rồi dùng điều nghe được để dắt em | 031, 009 | M (canon có ý) |
| 7 | Giấy khen 47 lượt thích; mẹ biết qua mạng, không qua anh | 030, 007 | Đ ([[PAST.T-010]]) |
| 8 | Gài thế lần một: kẻ lớp trên đang đè đứa khác bị dồn tới chỗ tự phạm luật trước thầy | 037 diễn giải | M (đấu trường chưa có) |
| 9 | Bài văn *Ước mơ của em* 6,5; họp phụ huynh, "cục đất" | 022 ngộ nhận | C ([[PAST.T-011]]) |
| 10 | Phiếu khảo sát tâm lý: trả lời thật, không ai gọi | 008, 014 dự đoán | C ([[PAST.T-012]]) |
| 11 | Đỗ chuyên thứ tư; anh quyết mẹ có được khoe hay không | 030 | Đ ([[PAST.T-013]]) |

### Q3 · Đỉnh

| # | Sự kiện | Niềm tin ra | Nguồn |
| --- | --- | --- | --- |
| 1 | Sân trọ: còn gà, anh Long, tập mà chưa thách ai | chọn trận (C5) | C ([[PAST.T-014]]) |
| 2 | Luyện ám ảnh: 5 giờ sáng, vở giáo án | 021 khuếch đại | C ([[PAST.T-015]]) |
| 3 | Gài thế lần hai: hủy diệt kẻ sĩ gái trên sân, trash talk, nhận cú đấm, nó bị truất quyền | 029 (chọn cái đau) | M (mẫu của tác giả) |
| 4 | Nhất tỉnh, đứng đầu đội tuyển; đàn em tìm đến vì bài | 023 | C ([[PAST.T-016]]) |
| 5 | Gài thế lần ba, hỏng: mục tiêu không đấm, chỉ sụp; hôm sau chỗ ngồi trống | mặt kia của 037 | M |
| 6 | Bố mẹ gạt "Tin thì được cái chi" | 007 | Đ ([[PAST.T-017]]) |
| 7 | Cô bạn mập mờ: hai món trang sức; ảnh chụp chung, anh đếm lượt thích. Cô thấy anh buồn, anh dập bằng "Tao số một tỉnh"; cô chưa từng đè ai: anh phá luật. Cô rời đi, nỗi buồn không đến | 014 xác nhận, 038 diễn giải, [[B.thuyen-039]] mầm | Đ ([[PAST.T-017]]) |
| 8 | Phòng thi quốc gia: khinh bài dễ, dồn giờ cho bài khó | (đóng quãng) | C ([[PAST.T-018]]) |

### Q4 · Gãy

| # | Sự kiện | Niềm tin ra | Nguồn |
| --- | --- | --- | --- |
| 1 | 13/3/2021, giữa tiết Hóa: không giải | 021 nứt | C ([[PAST.T-018]]) |
| 2 | Kiểm kê: thứ hạng trung bình; câu chế giễu của anh quay lại; đàn em vẫn hỏi bài, một đứa có giải nhờ bài dễ | 024 chặng lớp 11, 023 lật, 022 đổ vỡ | M |
| 3 | Bố mẹ: thi rứa là được rồi. Anh không về | (thế trên bắt đầu đổi) | M |
| 4 | Vũ đến phòng trọ: "Chơi không? Thiếu một."; trận ghi nhiều điểm nhất mà đội thua | mặt kia của 038 | C ([[PAST.T-019]]) |
| 5 | Anh Long: "Giờ học chuyền"; xem lại video; bảng số liệu du học | 016, 018 | C ([[PAST.T-020]]) |
| 6 | Lớp 12: chia giáo án, chuyền, đội thắng | 029 chặng lớp 12 | C ([[PAST.T-021]]) |
| 7 | Thư nhận từ Mỹ, bị gạt, lần cãi hai, "lần sau không hỏi ai nữa" | 018 hoãn | C ([[PAST.T-021]]) |

### Q5 · Hòa

Giữ [[PAST.T-022]]…[[PAST.T-027]] (Hà Nội, sân khu tập thể với Vũ, hackathon, đề tài nghiên cứu, thư mục *sau-nay*, thực tập); đọc lại: hòa khí là bộ phòng thủ đem dùng với mọi người. Niềm tin ra: 032, 022 diễn giải, 035. Thêm hai lá cho [[B.thuyen-039]]:

| # | Sự kiện | Niềm tin ra | Nguồn |
| --- | --- | --- | --- |
| a | Một bạn nữ trong CLB tỏ tình; anh đọc ra lý do toàn là vỏ, từ chối gọn; đêm ấy gõ *Soulless man.* | 039 diễn giải | M |
| b | Vũ hỏi sao không yêu ai; anh đáp bằng giọng đùa, Vũ không cười tiếp | 039 lên thoại | M |

### Mượn từ truyện khác: tình tiết

Chỉ mượn cơ chế; tên tác phẩm chỉ ở tài liệu, không lên trang. Mô tả theo trí nhớ của Claude, chưa đối chiếu nguyên tác.

| Nguồn | Mượn | Dùng ở |
| --- | --- | --- |
| Renard, *Cà Rốt* | nhà tử tế, đủ đầy; một đứa con bị chọn để làm khổ bằng việc nhỏ, đều đặn, trước mặt cả nhà; mẩu ngắn, khô | Q1, đau ở nhà |
| *Người đua diều* | con nhà có của xin một cái gật của bố; bố quý đứa trẻ khác vì nó giỏi và gan hơn | Q1-8 (Nam) |
| *My Hero Academia* (Todoroki) | bố có tiếng; chuyện trong nhà không ai tin vì hình ảnh bên ngoài quá đẹp | Q1-10, Q1-11 |
| *Sky Castle* | "bố mẹ lo cho mi từng ấy mà còn kêu"; thành tích là nghĩa vụ trả nợ | thoại họ hàng, hàng xóm |
| *A Silent Voice* | bắt nạt tiểu học, cả lớp im, giáo viên đẩy trách nhiệm | Q1-3, Q1-4 |
| *Kaguya-sama* (Ishigami) | làm đúng, bị phạt, không chịu xin lỗi, bị cô lập | Q1-6, Q2-4 |
| *Oyasumi Punpun* | đứa trẻ nói chuyện với người tưởng tượng khi nhà cãi nhau | sợi cái gối |
| *Ender's Game* | hạ một lần cho xong hẳn | Q2-3, Q2-8 |
| *Classroom of the Elite* | để nội quy trừng phạt thay mình | ba lần gài thế |
| *Kuroko no Basket* (Aomine) | "chỉ tôi thắng được tôi"; chán khi không còn đối thủ | motif bất bại, Q3-5 |
| *Haikyuu* (Kageyama) | giỏi nhất đội mà đội thua, rồi học chuyền | Q4-4…Q4-6 |
| *Death Note* (Light) | định nghĩa "kẻ đáng phạt" nở dần | cung của [[B.thuyen-037]] |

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

### Q1 viết lại: năm chuỗi và tình tiết mượn (chờ tác giả chọn)

Mỗi chuỗi hai đến ba lá leo thang, lá cuối có thân thể hoặc vật chất. Lá chỉ có lời nói (đếm bánh, hỏi bị mắng) thành nhịp bên trong.

| Chuỗi | Lá đề xuất | Mượn từ (cơ chế, theo trí nhớ của Claude) |
| --- | --- | --- |
| 1 · Thứ mình yêu (002, 038) | kể hệ Mặt Trời, bị đặt biệt danh; sách bị xé vứt nhà vệ sinh; mẹ bắt vứt hẳn vào xe rác. Nói ước mơ làm nhà thiên văn, bố cấm, lén xem bị nhốt ngoài sân, đếm sao cho hết sợ. Bản đồ hệ Mặt Trời tặng bố thành giấy lót nồi | *A Silent Voice*; *My Hero Academia* (Tenko); *Người đua diều* |
| 2 · Kêu cứu (001, niềm tin mới) | kể với cô, bị bắt bắt tay làm lành trước lớp, chiều bị chặn đường vì "mách lẻo"; bố tài trợ quỹ lớp, cô gọi bố thay vì xử, tối bị đánh vì làm bố mất mặt; rác dưới gầm bàn không phải của anh, không mách, bị phạt trước lớp rồi ở nhà; người ngoài cười "con ông ấy mà ai dám trêu" | *Now Is Everything* (Amy Giles); *Daddy's Rules* (Rachel Sontag); *Black Boy* (Richard Wright) |
| 3 · Cần được ôm (004, 017, C7) | phích vỡ, roi; sáng hôm sau bố mua giày mới, không nói gì; đứng nhắc lại câu nhận lỗi trước bàn thờ, Khánh liếc rồi xem tivi tiếp; bị sai ra vườn giữa đêm mất điện "béo thế mà nhát", cả nhà cười, mẹ kể lại ở giỗ; bạn nhà nghèo bị đánh cả xóm thương, anh có giày mới nên "sướng" | *A Child Called "It"* (chỉ nghi thức, không mức độ); *Cà Rốt* (Renard) |
| 4 · Thân hình, cố gắng (024, 030, 038) | giờ thể dục bị kéo áo trước lớp, cô bảo "tập cho gầy đi"; ngày giỗ đưa giấy khen, mẹ khen Nam, tờ giấy nằm cạnh đĩa xôi hết bữa | *Thanh gươm diệt quỷ* (Gyutaro) |
| 5 · Lời ngọt mà độc, tin một người (014 mầm) | bà bác hỏi trước mâm "có muốn được như anh Nam không", cả mâm cười, anh khóc trong nhà vệ sinh; kể với đứa bạn duy nhất chuyện nói chuyện với cái gối, hôm sau cả lớp biết | *Những ngày thơ ấu* (Nguyên Hồng) |

**Lá thầy tử vi (Q1, lớp 4–5; vật: [[OBJ-001]]):** mẹ cầm lá số đi hỏi thầy vì "thằng ni sao cứ rứa"; thầy phán mệnh tốt, quý nhân, văn tinh đủ cả, ly hương lập nghiệp, *Vũ Tham bất phát thiếu niên nhân*, *tiên bần hậu phú*, cha mẹ con cái khắc nhau mà tiền không thiếu. Mẹ kể lại ở mâm giỗ: "tốt mà học như rứa?", "thằng ni mà phú à"; cả mâm cười. Ba nhịp: hành động (lời phán đọc to trước họ hàng) → trong anh (lần đầu đời mình được đọc to, và chỉ phần buồn cười được nhớ) → muối (mỗi người nghe phần của mình; không ai nghe văn tinh). Niềm tin: [[B.thuyen-001]] ở tầng siêu hình; mẹ có lý do sẵn (hướng 19). Không gọi lại (tác giả 19/11).

**Tầng xã hội thêm:** thầy tử vi (logic số mệnh): Q1 cho bố mẹ lời giải thích sẵn; Q2–Q3 công của anh thuộc về lá số ("số nó thế"); sau cú gãy mẹ đem lá số đi hỏi lại ("bất phát thiếu niên nhân").

Không mượn: bỏ đói, tra tấn (phá khung "gia đình tử tế bề ngoài", quá LAW.harm.pain); chi tiết riêng của người thật.

### Dựng lại từ xương sống niềm tin (19/11)

Tác giả 19/11: khả năng khung sự kiện cũ không còn phù hợp. Các bảng Q1–Q5 ở trên (dựng từ lá cũ PAST.T-001…027) chỉ còn là chất liệu thô; sự kiện được dựng lại theo thứ tự **chuyển tiếp niềm tin trước, sự kiện sau** (tác giả 19/11: niềm tin có thể xuất hiện trước làm cơ sở cho niềm tin khác; các chặng hình thành phải thể hiện sự chuyển tiếp giữa các niềm tin).

**Lá chuyển tiếp làm ba việc:** niềm tin cũ cầm lái (đứa trẻ hành động tự tin theo nó) → kết quả đánh đúng vào niềm tin ấy (muối rơi đúng chỗ niềm tin vừa hứa) → kết luận mới mang dấu vết cái cũ. Ghi bằng `beliefs` (bị tiêu thụ) và `belief-out` (sinh ra) của lá, `parent` của file niềm tin.

**Niềm tin ngây thơ:** đứa trẻ quãng 1 có niềm tin ngây thơ (khẳng định có thể sai, ví dụ "người lớn biết chuyện thì sẽ giúp"); value của nó sinh từ đó. Q1 phá các niềm tin ấy. Đề xuất: mỗi niềm tin ngây thơ thành file `B.thuyen-0xx` riêng, cụm theo câu hỏi nó trả lời. Lá PAST ở Q1 nhờ vậy có `values` hợp schema.

**Luật đề xuất `LAW.check.belief-order`** (`planned`): niềm tin con không hình thành trước niềm tin cha (so `formed` của hai bên).

#### Xương sống chuyển tiếp

| Chặng        | Từ                                    | Sang                                                                                                                | Lá chuyển tiếp (gợi ý)                                                                           |
| ------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Q1 lớp 1–2   | (ngây thơ) Nói đúng thì người ta tin  | [[B.thuyen-001]] Lời mình không được tin                                                                            | ~~đếm bánh~~ cái cổng (lớp 1, *Sợ*), `locked 28/11`; đếm bánh thành nhịp xác nhận                 |
| Q1 lớp 2     | (ngây thơ) Người lớn biết thì sẽ giúp | 001 nâng cấp; niềm tin "con nhà có điều kiện"                                                                       | chuỗi kêu cứu                                                                                    |
| Q1 lớp 3     | (ngây thơ) Thứ mình yêu là tốt        | [[B.thuyen-002]] Thứ vô ích thì bị vứt                                                                              | sách vũ trụ                                                                                      |
| Q1 lớp 4     | 001                                   | [[B.thuyen-033]] Đúng mà vẫn bị phạt; cái đúng cần chỗ cao                                                          | phích vỡ                                                                                         |
| Q1 lớp 4–5   | (ngây thơ) Cố thì được khen           | [[B.thuyen-024]] Công nhận thuộc về đứa khớp thước                                                                  | mẹ khen Nam; lá số ([[OBJ-001]])                                                                 |
| Q2 lớp 6     | 024 (thước của người khác)            | [[B.thuyen-021]] Cái cân của mình đo được thước của họ                                                              | cô Toán                                                                                          |
| Q2 lớp 7     | 033 + 021                             | [[B.thuyen-029]] ngộ nhận: Yếu là có tội                                                                            | đêm bẻ roi                                                                                       |
| Q2 lớp 6 → 7 | 029                                   | [[B.thuyen-037]] Kẻ đè người chỉ dừng khi bị hạ                                                                     | lần hạ đầu tiên (lớp 6: làm mà chưa rút ra gì; lớp 7, sau đêm bẻ roi, mới hiểu việc mình đã làm) |
| Q2 cấp 2 → 15–16 tuổi | 024 | [[B.thuyen-038]] Người ta đối xử với cái vỏ (hai bậc: cấp 2 đỡ béo, người ta đổi thái độ một phần; 15–16 tuổi cao lớn hẳn, đổi trọn) | đỡ béo; rồi dậy thì, khai giảng (hướng 20, 22/11) |
| Q2 lớp 7–8 | 029 + 037 | [[B.thuyen-027]] Sợ còn hơn thương | ánh mắt đổi chiều: người ta sợ đầu óc và cái miệng của anh, chưa sợ thân hình (hướng 20) |
| Q2 lớp 8–9   | 001 + 038                             | [[B.thuyen-022]] Mình vốn là đất                                                                                    | "cục đất"                                                                                        |
| Q2 lớp 9     | 022                                   | [[B.thuyen-014]] Lộ ra thì người ta đi (dự đoán)                                                                    | phiếu khảo sát                                                                                   |
| Q3 lớp 10–11 | 021, 029, 037                         | khuếch đại: bất bại; định nghĩa "kẻ đè người" nở ra                                                                 | gài thế lần hai, ba                                                                              |
| Q3 lớp 11    | 014 + 038                             | 014 xác nhận; [[B.thuyen-039]] mầm                                                                                  | cô bạn mập mờ (hai món trang sức)                                                                |
| Q4 lớp 11    | 021, 024, 023                         | 021 nứt; "không được công nhận là kẻ mạnh thì không còn gì"; [[B.thuyen-023]] lật                                   | không giải, kiểm kê                                                                              |
| Q4 lớp 11    | 029 ngộ nhận                          | 029 diễn giải: chọn cái đau lời nhất (canon: hình thành ở lớp 11, tức sau cú gãy: đổi định nghĩa kẻ mạnh, hướng 10) | vực dậy                                                                                          |
| Q4 hè 2021   | 029 + Vũ, anh Long                    | [[B.thuyen-016]] Mạnh là nâng người khác lên                                                                        | học chuyền                                                                                       |
| Q4 hè 2021   | 002                                   | [[B.thuyen-018]] Có một nơi không có bảng xếp hạng                                                                  | bảng số liệu du học                                                                              |
| Q5           | 022 + 038 + 039 mầm                   | 039 diễn giải                                                                                                       | *Soulless man*                                                                                   |

Sửa kèm khi duyệt: `age` và chặng ngộ nhận của [[B.thuyen-037]] (đang ghi lớp 6–7, đứng trước cha 029).

#### Neo giữ lại

Chỉ giữ sự kiện đã nằm trong định nghĩa của niềm tin `locked` hoặc hướng đã khóa (đổi chúng là đổi niềm tin). Phần còn lại của lá cũ (đếm bánh, tủ kính, phiếu khảo sát, giấy khen 47 lượt thích, Casio, hackathon…) không được bảo đảm chỗ: phục vụ một chuyển tiếp thì quay lại, không thì bỏ.

| Neo | Nằm trong |
| --- | --- |
| Bản photo cuốn sách vũ trụ vào xe rác (cuốn gốc ở hiệu sách, không bán; tác giả 22/11) | [[B.thuyen-002]], [[OBJ-002]] |
| Phích vỡ: đúng mà vẫn bị phạt | [[B.thuyen-033]] |
| Mẹ gỡ xương cá | [[B.thuyen-004]] (`locked 14/11`) |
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

### Q1 · Chuỗi cần được ôm (28/11, `proposed`, chờ duyệt)

Đích: thái cực *cần được ôm* ↔ *được cho đồ*; chặng [[B.thuyen-033]] (dòng "Q1 lớp 4" của xương sống) và neo [[B.thuyen-004]]; cuối chuỗi là đứa trẻ không nhận được cái tử tế, gốc xa của [[B.thuyen-017]] và cụm C7. Bốn lá, hai cặp: lớp 1 (xin ôm → bị đẩy ra; không xin → được đồ thay bàn tay), lớp 4 (nói thật → bị phạt; được đồ và cái tử tế → không ghi nhận được).

**Neo bị bỏ sót trong danh sách neo:** cái cổng và xe đạp (lớp 1) đã đăng ở *Sợ* (05b), và [[FN.thuyen.phong-kin]] `locked 01/11` lấy số liệu từ đó ("bốn bài, ba cái, lần thứ mười hai"). Đề xuất thêm hai neo này; hai lá đầu dùng nguyên sự việc đã đăng.

| Lá (id dự kiến) | Thời gian | `values` (lựa chọn) | `event` | `outcome` (muối, tầng xã hội) | `reflect` | `belief-out` |
| --- | --- | --- | --- | --- | --- | --- |
| PAST.T.Q1-001 · Cái cổng (neo, *Sợ*) | lớp 1, tối cuối tháng 11/2010 | value ngây thơ (cần tạo): nói ra mình sợ đáng hơn giữ trong lòng; từ niềm tin ngây thơ "mẹ thấy con sợ thì mẹ ôm" | bị đánh vì chữ "bà", khóc, xin "Mẹ ôm con" | mẹ dắt ra cổng, cài then; bốn bài karaoke nhà bên; người đàn ông nhà bên nhìn, dụi thuốc, quay vào (xóm); mẹ mở cổng, không nói gì (bố mẹ) | "Khóc thì mẹ đếm lại. Khóc nữa thì ở ngoài. Vậy thì nín. Nín thì được vô nhà." (đã đăng) | [[B.thuyen-001]] `(new)`, ngộ nhận lớp 1–2 ("nói ra không nhằm mục đích được hiểu… ý của mình chỉ có giá trị ở bên trong đầu mình"); cái gối nói lần đầu ([[FN.thuyen.cai-goi]]). ~~niềm tin mới `B.thuyen-040`~~ thay 28/11 (tác giả: "dùng niềm tin có sẵn") |
| PAST.T.Q1-002 · Xe đạp (neo, *Sợ*) | hè lớp 1, 2011 | 001: không kêu đáng hơn được đỡ (value cần tạo hoặc chọn) | bố dựng xe mới giữa sân, "Tự đi", vào xem bóng đá; anh ngã mười hai lần, không kêu | bố ra xoa vết trầy trên xe, "Tám trăm nghìn"; tối anh tự đi được, sướng, không ai để kể; trong nhà ti vi đọc tin (bố mẹ; xóm: đèn nhà ai hắt ra) | "Muốn biết đi thì tự đi. Không ai giữ yên cho mình đâu." (đã đăng) | [[B.thuyen-026]] `(new)`, ngộ nhận quãng 1 (026 đã ghi xe đạp ở `origin`) |
| PAST.T.Q1-003 · Phích vỡ (neo 033) | lớp 4, 2013–14 | [[B.thuyen-001]] cầm lái: lời mình không được tin, nên phải có bằng chứng | Khánh (4–5 tuổi) làm vỡ phích; anh không chỉ nói mà đưa bằng chứng (ruột phích ở chỗ em đứng, nước dưới chân em) | mẹ tin bằng chứng, và vẫn phạt anh: lớn mà không trông em, còn "đổ cho em"; năm roi theo luật nhà cộng phần "nói leo"; anh không khóc. Sáng ra phải đứng nhắc câu nhận lỗi trước bàn thờ, Khánh liếc rồi xem tivi (bố mẹ); bà nội hoặc cô Hoa nghe chuyện: "lớn rồi mà đổ cho em" (họ nội) | lời đúng, có bằng chứng, vẫn thua: cái phạt không cân đúng sai, cân chỗ đứng (đúng nửa của 033, phép lật của `TEC.event.belief-negative`) | [[B.thuyen-033]] `(new)`, ngộ nhận lớp 4 |
| PAST.T.Q1-004 · Giày mới, xương cá (neo 004) | lớp 4, cùng tuần | 001 cộng 033: im đáng hơn nói | sáng hôm sau bố đặt đôi giày mới ở chân giường, không nói gì; tối, mẹ gỡ khúc giữa cá kho vào bát anh; anh "dạ", ăn, không ngẩng lên | người đến nhà nhờ việc bố khen giày: "bố thương nhất nhà" (người dựa vào chức bố); ở mâm giỗ cô Hoa: "bố mạ thương rứa còn đòi chi" (họ nội); đôi giày còn nguyên giấy lót gót | không có độc thoại nhận thức (`seen: khong`): anh thấy việc; nỗi uất đè lên cái tử tế; người kể không gọi tên cái tử tế, không xác nhận cái uất | [[B.thuyen-004]] `(new)` |

**Kiểm (bước 7):**

- **Lời nói đủ sức xây niềm tin:** lá 001 có ba điều kiện (vừa mở lòng, người có quyền, hậu quả thật); lá 003 có hai (người có quyền, hậu quả thật). Lá 002, 004 không dựa vào lời nói mà vào vật (xe, giày, cá).
- **Muối sau nỗi đau:** mỗi lá, dòng cuối là việc của người vô cảm (quay vào, ti vi, xem tivi, khen giày).
- **Tầng xã hội:** chuỗi có ba tầng ngoài trường (xóm, họ nội, người dựa vào chức bố) và bố mẹ; mỗi lá chuyển tiếp có ít nhất hai tầng.
- **Bố mẹ là người thường:** phạt theo luật nhà, bù bằng đồ và cá; không bạo lực vô cớ.
- **Lịch và tuổi:** lớp 1 năm 2010–11, lớp 4 năm 2013–14 (khớp lá cũ [[PAST.T-004]], [[PAST.T-005]]); Khánh sinh 2009.
- **Chỗ tiêu thụ:** 001 (chặng cái cổng) → giáo lý kẻ mạnh của [[FN.thuyen.phong-kin]] (giọng thằng bé ở cột lớp một), [[FN.thuyen.vo-cam]]; 033 → chuỗi tên lửa, THR.LAB; 004 → [[ROM.TN]] (dịu dàng là hành động).

**Chỗ cần tác giả quyết:**

1. ~~**Niềm tin mới `B.thuyen-040`** (lá 001).~~ Tác giả 28/11: **"dùng niềm tin có sẵn"**. Đối chiếu (Claude, `proposed`): [[B.thuyen-001]] khớp nhất. Chặng ngộ nhận của nó ghi "lớp 1–2", `age` "mầm non đến lớp 3", và độc thoại ("nói ra không nhằm mục đích được hiểu, vì không ai đang lắng nghe; ý của mình chỉ có giá trị ở bên trong đầu mình") là bản nói rõ của "nín thì được vô nhà". Loại: [[B.thuyen-033]] (chặng đầu đã `locked` ở phích vỡ, lớp 4), [[B.thuyen-014]], [[B.thuyen-022]] (hình thành lớp 8–11, sẽ đứng trước cha).
2. **Hệ quả cho xương sống đã duyệt:** dòng "Q1 lớp 1–2 → 001, lá đếm bánh" đổi lá thành **cái cổng** (lớp 1). Đếm bánh (Tết lớp 2, đã đăng) không sinh chặng mới: thành nhịp xác nhận 001, đúng luật "lá chỉ có lời nói thành nhịp bên trong" ở trên; câu cô Hoa "Thằng ni sướng" ở đó là chất liệu sẵn cho chặng nâng cấp 001 của chuỗi kêu cứu. `origin` của 001 (đang ghi đếm bánh, file `locked`) phải sửa theo. Thứ tự của [[B.thuyen-026]] tự hết lỗi: cha 001 hình thành ở cái cổng (11/2010), trước xe đạp (hè 2011). ~~Chờ tác giả duyệt đổi dòng xương sống và câu chữ sửa `origin`.~~ Tác giả 28/11: **"Đồng ý đổi"** (dòng xương sống `locked 28/11`). ~~Còn chờ: câu chữ sửa `origin` của 001.~~ Đã ghi 28/11 (tác giả: "Ghi vào 001").
3. **Bỏ khỏi chuỗi 3 cũ:** "sai ra vườn giữa đêm mất điện, béo thế mà nhát" va với *Sợ*: mất điện ở quê nội là kỷ niệm đẹp duy nhất với bố (Sao Hôm). Đề xuất bỏ, hoặc dời sang chuỗi thân hình với bối cảnh khác. "Bạn nhà nghèo bị đánh, cả xóm thương" thuộc chuỗi kêu cứu (chặng nâng cấp 001, lớp 2), không ở đây.
4. **Ai cầm roi:** *Sợ* cho mẹ đánh ở lớp 1; *Tiếc nuối* cho bố dùng thắt lưng ở lớp 3. Lá 003 đề xuất mẹ phạt, bố bù bằng giày (bố không nói, mẹ không ôm).

### Q1 dựng lại: mở rộng người và sự việc (28/11, `proposed`, chờ duyệt)

Tác giả 28/11: các lá cũ bị giữ trong phạm vi người và sự việc cũ, trong khi cần **thay đổi, mở rộng lượng người và sự việc**; **cho phép sửa ở mức cao nhất, kể cả cảnh đã đăng**. Bản này thay chuỗi *cần được ôm* ở trên (giữ chữ cũ để đối chiếu).

**Chẩn đoán (Claude, 28/11):** sự kiện thiếu sức nặng vì (1) lá và niềm tin lệch nhau (cái cổng không phải chuyện "không được tin"; xe đạp không có câu hỏi nào); (2) niềm tin ngây thơ chưa được đặt cược trước khi vỡ; (3) một lần, một người lớn không đủ để đứa trẻ khái quát thành "người lớn", "người ta"; các tầng xã hội chỉ làm muối dửng dưng, không tuyên phán quyết; (4) bốn lá cùng một cơ chế, lá cuối là quà nên chuỗi xẹp; (5) giá thấp, đứa trẻ bị động.

**Luật dựng chặng (đề xuất):**

1. **Cược:** mở chặng bằng một nhịp niềm tin ngây thơ *đúng* một lần (có người tin, có người ôm, có người khen).
2. **Đồng ca:** hai đến bốn lá từ **ít nhất ba thành phần** của bản đồ giọng xã hội, mỗi thành phần phán theo logic riêng của họ, cùng ra **một phán quyết**. Lặp lại qua nhiều người là thứ cho phép khái quát.
3. **Lựa chọn:** ở mỗi lá đứa trẻ chọn làm một việc theo niềm tin ngây thơ (nói, kể, khóc, đưa bằng chứng) và chính lựa chọn ấy bị trả giá.
4. **Lá cuối:** người ngoài nhà gây ra; có hậu quả vật chất hoặc thân thể; ở lá cuối anh **áp dụng** bài học mới lần đầu (nín, không kể, tự vứt) và được thưởng vì thế. Phần thưởng cho bài học sai là thứ đóng niềm tin lại.
5. **Neo đã đăng** không còn cố định: giữ, sửa, dời hoặc hạ thành nhịp, chọn theo chặng.

Người mới (tên đã tránh trùng canon): chị Quyên (chị họ bên nội, hơn anh ba tuổi), cô Thơm (chủ nhiệm lớp 1), cô Lài (y tế trường), bà Lựu (hàng tạp hóa đầu chợ huyện), ông Quế (người hay đến nhờ việc bố), Cường và mẹ Cường (kẻ bắt nạt lớp 2, nhà buôn vật liệu), thằng Ty (nhà nghèo cuối xóm), cô hiệu phó, cô Nguyệt (chủ nhiệm lớp 4), chị lao công xe rác. Lịch: anh sinh 2004; lớp 1 = 2010–11, Tết lớp 2 = 23/1/2012, lớp 3 = 2012–13, lớp 4 = 2013–14, lớp 5 = 2014–15.

#### Chặng 1 · [[B.thuyen-022]] chặng mới `ngo-nhan` · lớp 1: để lộ ra thì bị đẩy ra, giấu đi thì được nhận vào

Niềm tin ngây thơ: *nói ra mình sợ thì được dỗ.* Cụm C4 (Mặt nạ). Phần "cần được ôm" của các lá thuộc C7, chỉ lên trang bằng cảm xúc (luật của gói `locked 10/11`).

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| a · Cổng trường (cược) | 5/9/2010 | Bà nội | Ngày khai giảng, anh khóc ở cổng trường, nói "con sợ"; bà nội ôm, xoa lưng như xoa mèo, dỗ đến khi anh vào lớp | (không) | Nói ra thì được ôm |
| b · Tiêm ở trạm xá | 10/2010 | Y tế, người dưng | Đợt tiêm ở trạm xá phường; anh khóc thành tiếng, xin mẹ bế. Cô y tá: "to xác rứa mà khóc như con gái"; hàng người xếp chờ cười theo; mẹ véo bắp tay, về nhà không cho ăn kẹo như em | véo, mất phần kẹo | Khóc trước người ngoài thì mẹ mất mặt |
| c · Cái cổng (neo *Sợ*, giữ) | cuối 11/2010 | Mẹ, luật nhà; xóm | Như đã đăng. Sửa thêm: sáng hôm sau ông Tài kể ở quán nước đầu ngõ "thằng con ông X đứng ngoài cổng hết bốn bài"; người nghe cười "béo rứa mà khóc" | lạnh, bốn bài | Khóc thì ở ngoài; nín thì được vào |
| d · Buồng tối nhà thờ họ (cuối) | giỗ tháng Chạp, 1/2011 | Họ nội, thể diện; trẻ con trong họ | Trước đó anh đã thú với chị Quyên là anh sợ ma cây mít. Ở giỗ, chị kể cho cả mâm cười. Chiều, đám anh chị họ nhốt anh vào buồng tối sau nhà thờ họ "cho hết sợ". **Lần này anh không kêu** (áp dụng bài học cái cổng): ngồi hai tiếng, cắn tay áo, tê chân. Lúc người lớn mở cửa, bác Hùng cười: "Thằng ni lì ghê, rứa mới là con trai" | hai tiếng trong buồng tối; môi cắn rách | Nói ra thì thành trò cười; giấu đi thì được khen |

Độc thoại đề xuất (chặng mới của 022, trình trước khi ghi vì file `locked`): *Khóc thì bị đếm lại, khóc trước người ta thì mẹ xấu hổ, nói mình sợ thì cả mâm cười. Đến lúc mình không kêu thì được khen. Vậy cái gì ở bên trong thì giữ ở bên trong. Không có tiếng thì không tính.* Chặng lớp 9 ("cục đất") thành chặng nâng cấp: cái nhãn đặt tên cho chiến lược đã có từ lớp 1.

#### Chặng 2 · [[B.thuyen-001]] `ngo-nhan` · lớp 1–2: người ta kết luận trước khi mình mở lời

Niềm tin ngây thơ: *nói đúng thì người ta tin.*

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| a · Cô Thơm viết nhầm (cược) | 3/2011 | Trường | Anh giơ tay nói cô cộng nhầm trên bảng; cô kiểm, sửa, khen trước lớp "Thuyên đếm giỏi" | (không) | Nói đúng thì được tin |
| b · Khám sức khỏe | 9/2011, đầu lớp 2 | Y tế, sức khỏe | Cô Lài cân, ghi "béo phì", nói với mẹ trước hàng. Anh nói thật: con ăn ít hơn anh Nam. Cô cười "béo rứa mà ăn ít"; mẹ cắt cơm tối, cả nhà ăn trước mặt anh | bữa tối, nhiều tuần | Cái thân hình đã trả lời thay anh |
| c · Đếm bánh (neo *Sợ*, giữ) | Tết lớp 2, 1/2012 | Họ nội, thể diện | Như đã đăng ("Ngài lớn nói thì nghe!"; "Thằng ni sướng") | xấu hổ trước họ | Người lớn nói là đúng |
| d · Tiền thối ở hàng bà Lựu (cuối) | 2/2012 | Người lạ ngoài chợ; "nhà ấy có" | Mẹ sai đi mua nước mắm; bà Lựu thối thiếu năm nghìn. Anh đếm hai lần, nói bà thối thiếu. Bà: "con nít biết chi, nhà mi rứa mà còn tính từng đồng với bà". Mẹ đến, không đếm lại, bắt anh khoanh tay xin lỗi giữa chợ; bà cho cái kẹo. Về nhà mẹ trừ năm nghìn vào phong bao. **Lần sau anh đếm trong đầu** (câu đã đăng ở đếm bánh dời về đây) | năm nghìn; xin lỗi giữa chợ | Đếm đúng cũng không ai đếm lại |

Sửa cảnh đã đăng: câu "Lần sau, anh vẫn đếm. Anh đếm trong đầu." ở *Sợ* chuyển sang sau lá d (hoặc giữ ở đếm bánh và thêm lá d vào interlude sau). `origin` của 001 về lại đếm bánh, cộng lá b và d (đảo phần sửa 28/11 sáng; lý do sửa khi ấy là thứ tự với 026, nay giải bằng cách khác, xem chặng 2b).

#### Chặng 2b · [[B.thuyen-026]]: hạ xe đạp thành mầm

Xe đạp (hè 2011, *Sợ*, giữ nguyên) không có câu hỏi nào, nên không sinh 026: nó là nhịp C7 (không ai giữ yên, sướng mà không có ai để kể) và mầm "tự đi". 026 hình thành ở lá sau 001 mà file 026 đã ghi: "ba lần xin người nghe" (QT-12), "bài toán không ai chỉ" (QT-27). Thứ tự cha trước con được giữ.

#### Chặng 3 · [[B.thuyen-001]] nâng cấp · lớp 2: kêu cứu thì bị trả đũa nặng hơn; con nhà có điều kiện thì không ai đồng cảm

Niềm tin ngây thơ: *người lớn biết thì sẽ giúp.* Gộp vào 001 theo quyết định 28/11.

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| a · Kể với cô (mẫu thử ở trên) | 3/2012 | Trường; bố | Cường và hai đứa giấu cặp anh nhiều tuần. Anh kể hết với cô chủ nhiệm. Cô gọi cho bố; tối đó bố đánh, roi thứ sáu thì anh thôi đếm; mẹ: "lần sau có chuyện chi thì về nói với mẹ, đừng để cô gọi cho bố" | lưng; tủi | Kể thì người làm mình đau đổi thành bố |
| b · Mẹ Cường mang quà | cùng tuần | Bố mẹ kẻ bắt nạt; giữ quan hệ với ông có chức | Mẹ Cường mang giỏ cam sang xin lỗi **bố**; bố bắt anh bưng nước, cười "trẻ con có chi mô"; không ai hỏi anh | đứng bưng nước | Chuyện của anh là chuyện của bố |
| c · Cô hiệu phó | 4/2012 | Ban giám hiệu; thi đua | Cô hiệu phó gọi anh lên phòng: "chuyện trẻ con, đừng làm to, lớp đang thi đua"; cho anh và Cường bắt tay trước cờ | bắt tay trước cờ | Trường cần hồ sơ sạch hơn cần sự thật |
| d · Thằng Ty (muối có phán xét) | 4/2012 | Xóm; "nhà ấy sướng" | Cùng tuần, thằng Ty bị bố nó đánh; cả xóm sang can, mang cơm, xoa đầu nó. Anh đứng ở cổng nhìn; bà hàng xóm: "mi thì sướng rồi, nhà có chi mô mà buồn" | (không) | Đau của nhà có thì không tính |
| e · Cái cặp dưới ao (cuối) | 5/2012 | Bạn cùng lứa; mẹ | Cường trả đũa: ném cặp xuống ao sau trường, sách vở ướt hết. **Lần này anh không kể** với ai (áp dụng bài học); về nhà nói mình làm rơi, bị năm roi theo luật "làm hỏng đồ", phơi sách trên mái tôn | năm roi; vở ướt cả học kỳ | Không kể thì chỉ đau một lần |

Độc thoại đề xuất (chặng nâng cấp của 001, trình trước khi ghi): *Người lớn có nghe. Nhưng câu trả lời có sẵn trước khi mình kể: thằng ni sướng, bố làm to, thì đau chi mà kêu. Kêu thì người làm mình đau đổi thành bố. Nhà mình có, nên mình không được đau.*

#### Chặng 4 · [[B.thuyen-002]] `ngo-nhan` · lớp 3: thứ vô ích thì bị vứt, người yêu nó phải tự tay vứt

Niềm tin ngây thơ: *thứ mình yêu là tốt.* Theo hướng 22/11 ([[OBJ-002]]): chủ hiệu không bán, ông kỹ sư cho photo.

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| a · Ông kỹ sư (cược) | sau Tết 2013 | Người lạ có học | Đứng đọc ở hiệu nhiều buổi; ông hỏi anh thích trang nào, nghe anh nói về ngôi sao đã chết, bảo anh photo | (không) | Thứ mình yêu được một người lớn coi trọng |
| b · Cô thu bản photo | 3/2013 | Trường | Anh đọc bản photo trong giờ Tiếng Việt; cô thu, đọc to chữ "tinh vân" trước lớp, cả lớp cười "thằng béo đọc sao"; ghi sổ đầu bài | bị ghi sổ | Thứ không có trong chương trình là thứ để cười |
| c · Mâm cơm | cùng tháng | Họ nội; thể diện | Mẹ kể ở mâm: "đọc sao với trăng mà Tiếng Việt sáu điểm"; bác Hùng: "ngắm sao thì ra đồng mà ngắm" | (không) | Yêu thứ vô ích là chuyện đáng xấu hổ |
| d · Xe rác (cuối, neo) | 4/2013 | Mẹ; chị lao công | Mẹ bắt **anh tự tay** mang bản photo ra xe rác đầu ngõ. Chị lao công nhìn xấp giấy, "giấy ni bán ve chai được đó", ném lên xe. Anh **giấu ba tờ pơ-luya** trong hộp bút (chi tiết đã đăng) | bản photo; cuốn gốc theo ông đi công tác | Muốn giữ thì phải giấu |

Sửa cảnh đã đăng: *Tiếc nuối* (05c) đang cho anh **mua** cuốn sách bằng tiền mừng tuổi; trái hướng 22/11 từ trước bản này. Viết lại phần mua sách theo [[OBJ-002]]; giữ hộp bút, ba tờ pơ-luya, con thạch sùng, ngôi sao đã chết. Bố dùng thắt lưng ở lớp 3 (đã đăng) giữ, đặt sau lá d.

#### Chặng 5 · [[B.thuyen-033]] `ngo-nhan` · lớp 4: đúng mà vẫn bị phạt; cái đúng cần chỗ cao

Đầu vào: 001 (lời mình không được tin, nên phải có bằng chứng).

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| a · Phích vỡ (neo, sửa) | 9/2013 | Mẹ; bà nội hoặc cô Hoa | Khánh làm vỡ phích; anh đưa bằng chứng (ruột phích chỗ em đứng, nước dưới chân em). **Sửa:** mẹ không nhìn bằng chứng ("mi lớn mà để em làm vỡ") rồi phạt thêm vì "đổ cho em", "nói leo". Bỏ bản mẹ tin bằng chứng mà vẫn phạt: bản ấy cho người đọc đứng về phía mẹ, làm lá nhẹ đi | năm roi cộng ba; đứng nhận lỗi trước bàn thờ | Bằng chứng của đứa thấp không ai nhìn |
| b · Cho xem bài (tác giả 28/11 thay bản "tố quay cóp"; khuôn `PAT.scapegoat-true-fragment`) | 11/2013 | Trường; ban giám hiệu, thi đua; bạn cùng lứa | **Dụ:** lớp trưởng (con cô hiệu phó) hay cho anh vào đội đá cầu giờ ra chơi; giờ kiểm tra Toán cậu quay xuống xin xem câu cuối. **Mảnh thật:** anh nghiêng bài sang. **Hậu quả:** cô Nguyệt thấy, thu cả hai bài. **Chậm:** lớp trưởng nói trước, chắc giọng: "Bạn Thuyên cứ nghiêng sang, con không xem" (phản xạ tự vệ, không mưu: hướng 21, đề xuất). Anh đưa bằng chứng: tờ nháp có lời giải, và cách làm anh tự nghĩ ra mà bài lớp trưởng chép nguyên. Cô: "giống nhau thì ai chép ai cô biết mô"; anh giải thích thêm, "còn cãi". **Đóng sổ:** cô hiệu phó cho cả hai không điểm; lớp trưởng được kiểm tra lại "vì em chưa vi phạm lần nào"; anh không, mời phụ huynh, sổ ghi "gian lận" | không điểm; mời phụ huynh; sổ ghi gian lận | Cùng việc, cùng bằng chứng, chỗ đứng quyết định ai được làm lại; lời giải thích đọc thành chối |
| c · Ông Quế | 12/2013 | Người dựa vào chức bố | Ông Quế đến nhà nhờ việc, kể sai chuyện trong xóm; anh cải chính đúng; bố quát "người lớn nói chuyện, chen vô chi"; ông Quế cười, xoa đầu, dúi kẹo | (không) | Lời đúng của mình là hỗn; lời sai của người có thế là chuyện |
| d · Học bạ (cuối) | 5/2014 | Trường; họ nội | Học kỳ II, hạnh kiểm của anh xếp **Khá** vì "gian lận" (lá b); ở nhà mẹ: "cho chép cũng là gian", mất giấy khen học sinh tiên tiến; ở giỗ cô Hoa: "học được mà hạnh kiểm khá". Lần này anh không giải thích với ai | mất giấy khen, dòng trong học bạ | Muốn bình yên thì im, kể cả khi đúng |

#### Chặng 6 · [[B.thuyen-004]] · lớp 4: cái tử tế đến từ người luôn gây vấn đề thì không được ghi nhận

004 cần tích lũy ("người *luôn* mang lại vấn đề"), nên không đứng một lá; nó là **nhịp lặp** sau các lá của chặng 5, và đồng ca dùng chính cái tử tế làm bằng chứng chống anh. Đó là lý do ghi nhận cái tử tế tức là chấp nhận phán quyết.

| Nhịp | Sau lá | Cái tử tế | Thành phần dùng nó làm bằng chứng |
| --- | --- | --- | --- |
| giày mới ở chân giường | 5a | bố | ông Quế khen giày: "bố thương nhất nhà" |
| khúc giữa cá kho | 5b | mẹ | cô Nguyệt, buổi họp phụ huynh: "mẹ em lo cho em rứa mà em…" |
| áo ấm mới mùa đông | 5c | mẹ | cô Hoa ở giỗ: "bố mạ thương rứa còn đòi chi" |

`seen: khong`: anh thấy việc, không ghi nhận; người kể không gọi tên cái tử tế, không xác nhận cái uất (giữ như bản cũ).

#### Chặng 7 · [[B.thuyen-024]] kết tinh · lớp 4–5: công nhận thuộc về đứa khớp thước

Niềm tin ngây thơ: *cố thì được khen.*

| Lá | Thời gian | Thành phần, logic | Sự việc, lựa chọn của anh | Giá | Phán quyết |
| --- | --- | --- | --- | --- | --- |
| a · Bài toán một tháng (cược) | 10/2014 | Thầy dạy toán | Anh tự giải một bài khó suốt một tháng; thầy khen trước lớp, chấm mười | (không) | Cố thì được khen |
| b · Mẹ khen Nam (neo) | Tết lớp 5, 2/2015 | Họ nội; mẹ | Như lá cũ ([[PAST.T-006]]): mẹ khen Nam trước họ; bài toán của anh không ai hỏi | (không) | Khen đi theo vạch của mẹ |
| c · Ảnh trên Facebook | 3/2015 | Mạng xã hội | Mẹ đăng ảnh giấy khen của Nam (cháu) và Khánh; họ hàng bình luận; dưới ảnh có anh, một người bình luận về cân nặng | (không) | Cái được khoe là cái đo được |
| d · Lá số (cuối, [[OBJ-001]]) | 4/2015 | Thầy tử vi; số mệnh | Như bản 19/11 (mâm giỗ cười "thằng ni mà phú à"). **Thêm giá:** theo lời thầy "học văn mới mở vận", mẹ cho anh nghỉ lớp học thêm Toán để học thêm Tiếng Việt. Anh không xin lại | mất lớp Toán | Mình chưa chạm vạch, vậy đây là một bài toán |

#### Cảnh đã đăng phải sửa

| Chương | Sửa | Vì |
| --- | --- | --- |
| *Sợ* (05b) | thêm câu ông Tài ở quán nước (1c); dời hoặc giữ câu "đếm trong đầu" (2d). Số liệu "bốn bài, ba cái, lần thứ mười hai" giữ nguyên nên [[FN.thuyen.phong-kin]] không đổi | chặng 1, 2 |
| *Tiếc nuối* (05c) | viết lại phần mua sách theo [[OBJ-002]] | chặng 4; đã trái hướng 22/11 |
| (chưa đăng) | phích vỡ: mẹ không nhìn bằng chứng | chặng 5 |

#### Kiểm (bước 7)

- **Đồng ca:** mỗi chặng có ít nhất ba thành phần ngoài nhà: 1 (y tế, xóm, họ nội), 2 (trường, y tế, họ nội, chợ), 3 (trường, bố mẹ kẻ bắt nạt, ban giám hiệu, xóm, bạn cùng lứa), 4 (người lạ, trường, họ nội, lao công), 5 (trường, ban giám hiệu, bạn cùng lứa, người dựa vào chức bố, họ nội), 7 (thầy, họ nội, mạng xã hội, thầy tử vi).
- **Cược trước vỡ:** chặng 1, 2, 4, 7 có nhịp cược; chặng 3 dùng chính lá a (anh tin cô sẽ giúp); chặng 5 nhận đầu vào từ 001.
- **Lá cuối:** người ngoài nhà, có giá vật chất hoặc thân thể, anh áp dụng bài học và được thưởng hoặc chỉ đau một lần: 1d, 2d, 3e, 4d, 5d, 7d.
- **Bố mẹ là người thường:** phạt theo luật nhà; xã hội đứng về phía họ (hướng 19).
- **Lịch:** theo bảng lịch trên; Khánh sinh 2009 (bốn tuổi ở phích vỡ).
- **Chưa kiểm:** đối chiếu với các chương đã đăng ngoài *Sợ*, *Tiếc nuối*; Q1 có vừa với mười ba interlude không (câu 10); tổng số lá Q1 (khoảng hai mươi tám) có quá nặng cho lượng chữ của PAST không.

#### Chỗ cần tác giả quyết

1. Duyệt luật dựng chặng (năm điều) và hướng chung.
2. Duyệt từng chặng, hoặc chỉ ra lá nào bỏ, đổi.
3. Đảo `origin` của 001 về đếm bánh (đảo phần ghi sáng 28/11), và thêm chặng lớp 1 cho 022: hai file `locked`, câu chữ trình trước khi ghi.
4. Mức sửa *Sợ* và *Tiếc nuối* (cảnh đã đăng).
5. Mật độ: giữ đủ lá như trên, hay mỗi chặng chỉ đưa lên trang hai lá, còn lại thành một câu trong lá khác.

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

1. **Mua sách:** đứa trẻ đứng đọc cuốn sách nhiều tuần; ông hỏi đọc tới đâu; đứa trẻ hỏi ông đã thấy tinh vân thật chưa; ông chưa, và không nói vì sao; ông dặn đọc hết trang cuối. Ông là người lớn duy nhất ở Q1 không phán xét thứ anh yêu: niềm tin ngây thơ "thứ mình yêu là tốt" được nâng lên trước khi bị phá.
2. **Sau xe rác:** ~~quay lại xin mua cuốn khác~~ thay 22/11 (tác giả): chủ hiệu **không bán**, Thuyên đứng đọc ở hiệu nhiều lần, hội thoại sâu dần; anh photo lại cuốn sách, bản photo bị bỏ vào xe rác, cuốn gốc ở lại hiệu. Mạch hội thoại phác: sao chết mà đẹp; không bán, muốn đọc thì đến; ông chưa thấy tinh vân thật, né vì sao; ông thấy vết roi hoặc nghe chuyện bị đổ lỗi, không can thiệp, nói một câu về cái giá; "cảm ơn Tự nhiên" nghĩa là gì (ông giải thích nửa này, đứa trẻ nhớ nửa kia); sau lệnh cấm hoặc sau xe rác, ông vẫn giữ cuốn sách. Tác giả 22/11: người trông hiệu là **kỹ sư về quê chơi, trông hiệu sách giúp nhà**; ông bảo Thuyên photo, rồi đi công tác và mang cuốn sách theo (độc bản; bản photo trắng đen trông bẩn nên người lớn vứt được, sách màu thì xót tiền không vứt) ([[OBJ-002]]). Hội thoại vì vậy dồn vào một lần ông về quê. Tác giả 22/11: ông không quay lại; cuốn sách là bản dịch của ông từ sách nước ngoài, phần bài văn là bản in, nên chiều sâu của ông thể hiện ở các cuộc nói chuyện với Thuyên. Các cuộc hội thoại mang trọng lượng nặng; bản phác sáu lần nói chuyện ngày 22/11 không được duyệt vì tác giả chưa đưa bối cảnh; chờ tác giả (22/11). Tác giả 22/11: **các cuộc hội thoại giữa ông và Thuyên mang trọng lượng nặng**; sáu lần nói chuyện Claude phác trong hội thoại (ánh sáng cũ, sao lùn, bụi sao, nghề làm cầu, "cảm ơn Tự nhiên", ngày ông đi) **không được duyệt** và không ghi vào đây. Chủ hiệu sách là tấm gương của Thuyên về sau: người cất giấc mơ trong tủ kính thay vì sống nó (thư mục *sau-nay*).

Chủ hiệu sách là ngoại lệ trong bản đồ giọng xã hội: người duy nhất lắng nghe; vì vậy mất cuốn sách là mất cả người nghe. Ông không làm gì được cho anh (không còn sách, không có quyền với bố mẹ anh): không phải lối thoát.

### Bạn bè cùng lứa (hướng 21, 27/11)

Tác giả 27/11: bạn bè nghiêng về suy nghĩ đơn giản của lứa tuổi, không phải bạn giả, bạn thật. Thay chuỗi "bạn giả" bàn trong phiên (chưa từng ghi vào repo).

**Ba nguyên tắc:**

1. **Trẻ con làm đau mà không cần mưu tính.** Chúng vừa là bạn vừa tàn nhẫn trong cùng một ngày, và không thấy hai việc ấy mâu thuẫn.
2. **Chúng quên, anh thì không** ([[AX9]]: người ta bắt nạt, rồi quên). Không cần ai ác; chỉ cần một bên nhớ, một bên quên.
3. **Niềm tin là cách anh đọc, không phải ý đồ của bọn trẻ.** Anh soi trò vô tâm của trẻ con bằng lăng kính người lớn và rút ra kết luận cỡ người lớn ([[B.thuyen-023]], [[B.thuyen-014]] mầm). Đúng một nửa: nỗi đau là thật, ý đồ anh gán cho chúng thì không. Người đọc thấy cả hai.

**Chuỗi (Q1, lớp 3–5; viết lại động cơ theo logic trẻ con):**

| # | Sự kiện | Logic của bọn trẻ | Anh làm gì | Anh đọc ra (mầm) | Muối từ tầng xã hội |
| --- | --- | --- | --- | --- | --- |
| 1 | Chia tiền sân bóng mini, anh trả nhiều hơn | "Mày giàu thì trả", nói thẳng | Tính ra con số thật, vẫn trả | [[B.thuyen-023]]: người ta đến vì lợi | Về nhà xin thêm tiền, mẹ: "con nhà ni mà tiếc mấy đồng" |
| 2 | Rủ đi đá bóng, cả sân cười anh | Thằng béo chạy buồn cười | Cười theo, để tiếng cười thành của mình | Mầm của [[FN.thuyen.teu]] (tếu thật vẫn sinh ở lớp 10); [[B.thuyen-038]] | Người lớn đứng xem cũng cười |
| 3 | Vẽ lên mặt lúc anh ngủ (ngủ nhờ, đi chơi xa); chụp ảnh | Trò ai cũng làm | Ngủ trước vì tin | [[B.thuyen-014]] mầm: lơi lỏng thì bị dùng làm trò | Ảnh tới tay phụ huynh; mẹ mắng anh vì "để người ta làm rứa" |
| 4 | Lột quần trước đám đông | Buồn cười | Đứng hình (tật nghĩ chậm) | [[B.thuyen-022]] mầm: thứ mình để lộ bị dùng làm mình đau | Cô giáo: "trẻ con đùa"; người lớn phán xét anh |
| 5 | Cả nhóm phá phách; anh làm một phần nhỏ có thật; chuyện vỡ ra, cả nhóm đổ cho anh | Hoảng, đổ cho đứa chậm nhất; không có kế hoạch | Chậm, càng giải thích càng giống chối | [[B.thuyen-001]], [[B.thuyen-033]] nâng cấp; người nói trước và nói chắc thắng | Người lớn ghép mảnh thật với hậu quả vì tiện; bố lặng lẽ đền tiền cho nhà bị hại để giữ thể diện, rồi đánh anh ở nhà |
| 6 | Hôm sau chúng lại rủ anh đi chơi như chưa có gì | Đã quên | (lựa chọn của anh: đi, hay không) | gốc của nguyên tắc 2 | không ai nhắc lại |

Lá 5 khớp logic thể diện của bố: con có chức đi phá thì ông mất mặt, nên phạt con là bảo vệ thể diện; chức danh không còn là lối thoát (thay cho phiên bản "con bị bắt nạt công khai mà bố đứng yên", bị tác giả đánh giá phi lý 19/11).

**Điều kiện:** phần lỗi của anh ở lá 5 nhỏ và thật, không gây hậu quả; tật nghĩ chậm được cài trước ở một cảnh vô hại; người đọc thấy đủ sự thật; lá 4 viết ở mức nhục nhã trước đám đông, không tả thân thể, trang đứng về phía nạn nhân (LAW.harm.pain); động vào chức danh của bố: tiểu học, trẻ con chưa hiểu chức danh (hướng 4 dành cho cấp 2).

**Hệ quả cho Q2:** không có thân hình áp đảo (hướng 20), anh thắng nhờ dùng chiến lược người lớn với những đứa trẻ chỉ nghĩ đơn giản: lợi thế thật nhưng không hoàn toàn công bằng; người đọc vừa nể vừa gợn.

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

Tác giả 22/11: Thuyên đạt mọi thứ quá sớm; mọi thứ xoay quanh học hành thì nhàm. Sửa:

1. **Bất bại là đích của Q3, không phải điểm xuất phát của Q2.** Q2 là quãng leo có thua: mỗi đấu trường anh thắng được trả giá ở chỗ khác; có đấu trường anh thua thật (bị đứa lớn hơn hạ, bị lừa, bị bẫy ngược); có chỗ không thắng được bằng sức mạnh (nhà, tình cảm, việc thuộc về một nhóm).
2. **Nhiều đấu trường, học chỉ là một:**

| Đấu trường | Anh học được gì về quyền lực | Nối với |
| --- | --- | --- |
| Quán net, game online (xếp hạng, đội) | chiến thuật, đọc đối thủ, dẫn đội; thua đứa lớn hơn trước khi thắng | Tin học về sau |
| Buôn bán nhỏ (tài khoản game, thẻ cào, đổi chác) | giá, lời, lòng tham của người khác; bị lừa một lần rồi lừa lại | lá số Vũ Tham ([[OBJ-001]]); kinh doanh |
| Máy tính (cài máy, crack game cho cả xóm) | được cần đến; người lớn phải nhờ một đứa trẻ | công nghệ; [[B.thuyen-038]] |
| Mạng xã hội trường (confession, group lớp) | định hình góc nhìn đám đông bằng nửa sự thật | thao túng GĐ2 |
| Thế giới của bố (khách đến nhà, phong bì, việc họ, việc xã) | quyền lực người lớn vận hành ra sao | power-taking; chế độ phòng thủ |
| Thiên văn ([[OBJ-002]]) | thứ duy nhất anh không biến thành quyền lực, và giấu đi | [[B.thuyen-002]], [[B.thuyen-018]] |

Thể chất (đánh nhau giữa các xóm) bỏ khỏi cấp 2 theo hướng 20. Các neo học tập (cô Toán, đêm bẻ roi, HSG Tin, trượt quốc gia) giữ nhưng chỉ chiếm một phần các lá. Bỏ mô-típ chỉ bài lặp lại; bỏ nhân vật cô hoa khôi (tác giả 22/11).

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

## questions

1. ~~Năm node con (mức vừa) hay một node với G1–G5 (mức nhẹ)?~~ đã chốt 28/11: mức vừa.
2. Niềm tin "con nhà có điều kiện thì không ai đồng cảm" và ba lá Q1-10…12: tạo không? (28/11: recheck, đã chốt 28/11: gộp vào 001, không tạo niềm tin mới; xem `decisions 28/11`)
3. Bộ kỹ thuật nội tâm: tạo bảy `TEC.interiority.*` không? Có cần tra lại nguyên tác trước?
4. Đấu trường của Q2-8 (cấp 2, anh chưa giỏi thể thao).
5. Kẻ chế giễu sau cú trượt: có mặt người hay tiếng xì xào; anh Long thuộc nhóm nào; Hiếu giữ, bỏ hay đổi vai.
6. Hướng 28/10 "mẹ thương con theo cách của mẹ" và [[B.thuyen-004]]: ghi đè theo hướng 19 (PAST.T, đề xuất 19/11)?
7. Chọn lá cho năm chuỗi Q1 (thay bằng câu 9: dựng lại từ xương sống).
8. Vị trí đoạn *Soulless man* (interlude đại học trước ch.5 thì R8 được phép; chỗ khác thì giọng phòng kín).
9. ~~Duyệt xương sống chuyển tiếp và danh sách neo; niềm tin ngây thơ thành file riêng; cách sửa thứ tự [[B.thuyen-037]]; luật `belief-order`.~~ đã chốt 28/11 (còn lại: câu chữ sửa 037, trình trước khi ghi).
10. Mở khóa chuỗi mười ba interlude (`locked 30/10`) để xếp lại theo xương sống mới.
11. Bản đồ giọng xã hội: duyệt; chức danh cụ thể của bố; thêm hoặc bớt thành phần.
12. Người trông hiệu sách ([[OBJ-002]]): lớp giấu có bao giờ lộ ra không; tấm gương "tủ kính" còn đứng không; [[B.thuyen-018]] và cuốn sách: bên nào thắng ở chặng nào; bối cảnh các cuộc hội thoại (chờ tác giả).
13. Chuỗi bạn bè cùng lứa (sáu lá) và lá 6: anh có đi chơi tiếp không.
14. Tạo `PAT.scapegoat-true-fragment` và `TEC.event.belief-negative` thành style?
15. Q2: chọn đấu trường giữ lại; mức "leo có thua".
