---
id: CH.thuyen.voice
kind: character
status: locked
updated: 2026-12-11
aliases: [giọng Thuyên, giọng nền Thuyên, SCALE.exl, EXL, Nấc-HS, thang hiện sinh]
exports: []
parent: "[[CH.thuyen]]"
sources:
  - "_archive/nguon-v2/01-rules-viet.md (Giọng của Thuyên theo đối tượng; Tự thoại hiện sinh, chốt 18/10; Lời kể biểu cảm có chủ đích, chốt 18/10; Văn phong trần tục, chốt 19/10; Cảm xúc chuyển dạng, chốt 18/10, chuyển 14/11)"
  - "_archive/tuyen/qua-khu/thuyen-cai-toi-doc-co-che.md §4.6"
  - "[[rules/registers|rules/registers.md]]"
  - "_archive/core/SCALE.exl.md (chuyển 13/11)"
---
# CH.thuyen.voice · Giọng nền của Thuyên

Tầng thấp nhất của chuỗi giọng: tình tiết > node × giai đoạn > `SELF.thuyen` × giai đoạn > **giọng nền (file này)**. Giọng với từng người cụ thể (Nhi, Vũ, Diệp Anh, lab) là của node quan hệ, không ở đây. Kỹ thuật viết chi tiết sẽ thành `TEC.*` ở `lib/` (B4–B7); file này chỉ tả giọng.

**Mục:** `dialogue` · `address` · `narration` · `existential` · `lexicon` · `forbidden`.

## dialogue

**Nền: tinh ý thì không lạnh** `locked`. Không bao giờ lạnh lùng hay cộc; nói vừa đủ.

- Mỗi lượt thoại hai lớp: phần cần nói + một lớp người (đồng cảm: nói trúng điều đối phương chưa nói ra; hoặc chọc ngoáy: một câu trêu, một cú mỉa nhẹ). Thường một đến ba câu ngắn.
- Tránh câu trơ trọi một chữ ("Ừ.", "Không.") đứng một mình, trừ khi có chủ đích (né, căng, giấu, nhịp hài) và cảnh cho thấy chủ đích ấy.
- Né tránh không đồng nghĩa với cộc: né tránh bằng câu đùa, trả lời một nửa, chuyển hướng đề tài nhẹ nhàng; chỉ người tinh ý mới nhận ra đó là né tránh.
- Tin nhắn: viết tắt, không dấu câu chuẩn, nhưng không trả lời như bot.
- Kiểm nhanh: bỏ câu này đi, người đối diện có thấy anh lạnh không? Có thì thêm lớp người. Quá ba câu mà không giảng bài, không cãi thì cắt.
- Ngoại lệ có chủ đích: giai đoạn biến chất (cụt dần với người thân), trầm cảm (nói ít vì cạn), lúc cố tình làm đau. Khi đó cụt là tín hiệu.

**Âm đệm** `locked 10/10` (chuyển 28/11 từ `01d` §1; bảng chung: [[TEC.dialogue.natural]]): không react trong lời nói; "ơ", "này", "hả", "á", "trời" gần như không bao giờ có. Âm đệm của anh chỉ là ngập ngừng để nghĩ phải nói gì ("Thì…", "Ừm…", "Kiểu…", dừng giữa câu, tự sửa), dày hơn với Vũ, Nhi, Diệp Anh; kéo chữ khi nũng. Ở tầng mười bảy và với người lớn thì gần như không có. Tin nhắn: không gửi tiếng bật bằng chữ, nhưng được gửi "??" hoặc một tin chỉ có emoji ([[TEC.dialogue.chat]]).

**Theo loại người** (đổi giọng theo người là cách người đọc thấy năng lực đọc người, không cần kể):

| Loại | Giọng |
| --- | --- |
| đàn em | dịu dàng, nâng đỡ, góp ý cụ thể |
| bạn thân con trai | chửi thẳng, thân, lầy bựa; không mỉa |
| con trai chưa thân | thẳng, nhẹ hơn một nấc |
| người lạ làm anh không vừa ý | mỉa, cay ngầm, đủ chích mà không đủ để đối phương nổi khùng |
| người lớn | lễ phép, kiên nhẫn, chịu nghe |
| chỗ làm | mỗi người một giọng: ngọt với sếp, sắc và hùa theo với đồng nghiệp |
| khi vụng việc nhỏ | tự giễu, đùa cho qua |

**Meme trẻ con** với người thân: "six seven", "aura farming", gọi người khác là "kid", vuốt xương hàm tự nhận "sigma", "gg fvcking ez".

**Giọng trong đầu của cái tôi độc** (thằng bé ở cột lớp một, gọi nó là *mày*): thuộc [[FN.thuyen.phong-kin]], không phải giọng nền.

## address `locked 15/10` · chuyển 14/11

Xưng hô của Thuyên theo quan hệ, và cách người kể POV Thuyên gọi nhân vật ([[LAW.address.relation]]). Chuyển nguyên từ `_archive/nguon-v2/01-rules-viet.md` *Xưng hô* (tác giả 14/11: vào gói giọng).

| Quan hệ | Xưng hô |
| --- | --- |
| Con trai chưa thân | tôi – ông |
| Con trai thân | tao – mày (thoại), t – m (tin nhắn) |
| Đàn em | anh – em |
| Người lớn | cháu – bác, lễ phép |
| Diệp Anh (năm tư, hơn Thuyên một khóa) | Từ chương 12 (sau khi biết anh năm ba): Diệp Anh xưng **chị**, gọi Thuyên là **em**; lúc trêu hoặc lúc yêu gọi **bé**. Thuyên xưng **em**, gọi cô là **chị**; lúc nũng (sau khi yêu, chương 21 trở đi) gọi **chị bé**. Tin nhắn: Diệp Anh viết "Chị", "em" có chữ hoa đầu câu; Thuyên viết "e", "c" hoặc "em", "chị" thường. |
| Đồng nghiệp ở lab | Thuyên là **người nhỏ tuổi nhất phòng** (sinh viên năm ba, trường hợp đặc biệt: hiếm khi sinh viên được ký hợp đồng chính thức). Gọi mọi người là anh/chị (anh Tuấn, anh Bảo, anh Kiên, chị Quỳnh, chị Hạnh, chị Phương, chị Ngân, chị Trâm, chị My, chị Ly — Ly là thực tập sinh năm cuối, hơn anh một tuổi), xưng em. Mọi người gọi anh là em, đôi khi "em út", "thằng bé". |
| Thảo (bằng tuổi Thuyên, năm ba Kinh tế Quốc dân) | Thuyên: **tớ – cậu**. Thảo: **mình – cậu** (giữ khoảng cách, ít nói). Không dùng anh – em. |
| Nhi (năm hai, nhỏ hơn) | anh – em |

**Người kể gọi nhân vật (POV Thuyên, chốt 15/10).** Người kể gọi theo cách Thuyên gọi trong đầu, và đổi khi Thuyên đổi:

- **Tuấn:** "anh Tuấn" từ ch.14 đến hết buổi review tầng 18 ở ch.32. Từ câu *"Lão đứng được là nhờ ai."* (ch.32) trở đi, lời kể gọi **"lão"** (đầu câu "Lão"). Giữ "anh Tuấn" trong thoại của Thuyên và người khác, tên hiển thị trong tin nhắn, tên người gọi đến trên màn hình điện thoại, email. Câu ở ch.35 "Một người trong phòng sếp gọi *anh*. Một người ngồi ở bàn nhựa gọi *lão*." là nhận xét của chính Thuyên về hai giọng, giữ nguyên.
- **Khải:** **"anh Khải"** (đầu câu "Anh Khải"); lần đầu ở ch.16 là "Người tên Khải". "Anh ta" làm đại từ thay thế để tránh lặp. Chữ ký email giữ "Khải".
- Interlude POV Nhi: Nhi gọi Khải là "anh trai" / "anh". Interlude POV Khải (*Quân trắng*, *Quân đen*): theo luật riêng khi viết.

## narration

Người kể đi theo Thuyên bằng gián tiếp tự do. Ba lớp:

1. **Tự thoại hiện sinh** `locked 18/10`, chỉ của Thuyên. Một đến ba câu; câu hỏi không có trả lời hoặc mệnh đề trần; ngầm trả lời *mình đáng giá bao nhiêu khi…*; trục: đủ · thước · chạy · rỗng · vô hình · thời gian. Đứng trên một chi tiết cụ thể vừa xảy ra. Vênh với lời kể: lời kể khô, tự thoại lộ chỗ đau, không bao giờ ngược lại. Tới gần chỗ thương thân thì "chắc ai cũng thế" cắt ngang. Đặt ở cảnh rảnh, ngay sau thắng, đêm muộn, lúc vừa rời đám đông; không giữa cảnh đấu trí, hài, thân mật. Mật độ: mạch hiện tại tối đa một đến hai câu một chương; chương quá khứ ba đến năm câu.
2. **Lời kể biểu cảm có chủ đích** `locked 18/10`: được ngập ngừng như người nói, nhưng mỗi lần phải dẫn cảm xúc người đọc đi đâu đó. Sáu thao tác: *dò* · *lật* (cú lật đắt nhất là cú lật sai) · *tự sửa* · *bỏ lửng* · *dồn* · *rơi*. Không quá hai dấu chấm lửng một đoạn.
3. **Văn phong trần tục** `locked 19/10`, gốc từ bài văn *Ước mơ của em* (lớp 9): câu khẳng định, không rào, không than; từ nhà trường phẳng (*công nhận, kết quả, hiệu quả*); chuỗi tiền đề chung → trường hợp của mình → hệ quả; tự đặt mình vào như một dữ kiện; kết bằng *Vì vậy* + một quyết định ngược với điều mình muốn; nỗi đau nằm trong logic.
4. **Cảm xúc chuyển dạng, không gọi tên** `locked 18/10` (còn hiệu lực ở các ngoại lệ §4 của `rules/naming/goi-ten-cam-xuc.md`: R8, R9, lớp quá khứ PAST.T; ngoài đó, luật gọi tên 26/10 thay): cảm xúc của anh không bao giờ biến mất khỏi trang và không bao giờ được người kể gọi tên; nó chuyển dạng theo tuổi, càng lớn càng nhiều lớp. Chuỗi thay cho tên gọi: hành vi hoặc cơ thể → anh **đoán nguyên nhân** bằng giọng mình, có thể lệch (người kể không xác nhận) → anh **xử lý** (gạt đi, gọi bằng tên khác, chuyển việc) → dấu vết. Ví dụ: *Anh khóc. Chắc là vì không ai đứng về phía mình, anh đoán thế, rồi thấy cái đoán ấy nghe như một đứa trẻ đi mách, nên thôi không đoán nữa. Anh lật gối sang mặt khô.* Màu của câu chữ: [[TEC.narration.color]].

| Tuổi | Cảm xúc đi ra bằng | Anh xử lý bằng | Độ phức tạp |
| --- | --- | --- | --- |
| mầm non – lớp 5 | tràn thẳng ra cơ thể: khóc, chạy, nắm chặt, trốn | đoán nguyên nhân kiểu trẻ con, rồi ngủ thiếp đi | một lớp |
| lớp 6–9 | cơ thể và lời cãi | lý luận hóa: biến thành bài toán để gạt đi | hai lớp cùng lúc (vừa cay vừa sướng) |
| lớp 10–12 | khinh, học, thi, chữ "khuyết" | gọi bằng tên khác: buồn thành "mệt", ghen thành "chưa đủ", nhục thành "một khuyết" | nhiều lớp, lẫn vào nhau |
| đại học → lab | vai trò, kiểm soát, nhịp làm việc | không chạm tới; chỉ lộ qua cơ thể và quyết định | lớp chồng lớp, xa hành vi nhất |
| đổ vỡ | các lớp bong ra; cái thô quay lại | không còn cách xử lý nào chạy | thô như hồi bé, không còn ngây thơ |
| hồi phục | học nói ra bằng thoại (bác sĩ, Vũ, bố) | — | anh tự nói tên trong **thoại**; lời kể vẫn không gọi tên |

   Ranh: không thay tên cảm xúc bằng tính từ màu ("buồn bã", "u ám"); phủ định của chính anh ("Không buồn.") được giữ, vì là hành vi gạt đi trong gián tiếp tự do; thoại được nói tên; lời kể biểu cảm (dò, lật) dẫn tới chỗ anh đoán nguyên nhân, không tới tên cảm xúc; ngoại lệ là tiêu đề interlude của Thuyên.

   `proposed 09/12` ([[PROP-037]]): điều kiện gọi tên ở lời kể POV Thuyên theo [[LAW.naming.pov-thuyen]] (theo thời điểm: nhận diện rõ, xen lẫn, đỉnh suy luận); cách viết ở [[TEC.interiority.reasoning-chain]]. Cột *Anh xử lý bằng*, dòng lớp 6–9 (lý luận hóa để gạt đi): chỉ khi cảm xúc đi trước suy nghĩ; khi suy luận đi trước, cảm xúc được xác nhận (S7).

**Theo giai đoạn** (giá trị theo giai đoạn thuộc `SELF.thuyen`, B3c): tự thoại từ hỏi ngây thơ về vũ trụ (lớp 3–7) → lần đầu hỏi về cây thước (lớp 11) → lời thề lạnh (lớp 12) → vô hình giữa đám đông (đại học) → tự đẻ việc (P1) → thưa dần, thay bằng danh sách (P2) → quay lại dồn dập (đổ vỡ). Dò/lật: nhiều và ngây thơ (mầm non – lớp 5) → lý luận (lớp 6–9) → ít dò, *À.* (lớp 10–12) → cú lật biến mất (đại học → lab) → dò quay lại mà không có *Hóa ra* nào đến (đổ vỡ).

**Dò, lật theo tuổi** `agreed 28/11` (chuyển từ `_archive/nguon-v2/M-dien-bien-cam-xuc.md` §2.3; đi cùng `narration` 2, 4):

| Giai đoạn | Dò | Lật | Ví dụ hướng |
| --- | --- | --- | --- |
| Mầm non – lớp 5 | nhiều, ngây thơ: *Hay là…? Liệu bố có…?* | *À. Hóa ra…*, nhận ra kiểu trẻ con, thường sai | *Hay là bố không thích sao. À. Hóa ra sách nào thi không ra thì là sách xấu.* |
| Lớp 6–9 | thành lý luận: *Nếu vì…, thì…* | lật lạnh hơn, kèm kết luận thành quy tắc | *À. Không phải sai. Là chọn sai lúc.* |
| Lớp 10–12 | ít dò; tự sửa nhiều | lật rất ngắn: *À.* | *Không. Không phải ghen. Là chưa đủ.* |
| Đại học → lab | gần như không dò; anh nghĩ mình đã biết hết | cú lật biến mất: đó là triệu chứng | — |
| Đáy | dò quay lại, dồn dập, không lật được | không có *Hóa ra* nào đến | *Liệu từ đầu… Hay là… Không.* |

## existential `locked 28/10` · chuyển 13/11

Độc thoại hiện sinh theo tuổi: chuyển từ thang `SCALE.exl` (cũ, `Nấc-HS`, bỏ 13/11, tác giả). Bốn mối lo lớn theo Yalom (chết, tự do, cô đơn, vô nghĩa) là bản đồ, không dùng chữ ấy trên trang. Chuỗi đi hai chiều: từ vật cụ thể sang khái niệm, từ thế giới bên ngoài sang chính mình. Cột "Dạng câu" là phần của giọng; mối lo và tiến trình nay nằm ở niềm tin (trường `age` và các chặng của từng niềm tin). Số chặng giữ nguyên số nấc cũ để tra lại các lá PAST cũ (`EXL n`) tới khi PAST viết lại xong. Luật viết đi kèm: `rules/hien-sinh.md`.

| Chặng | Tuổi | Mối lo (bản đồ) | Dạng câu | Niềm tin chạy ở chặng |
| --- | --- | --- | --- | --- |
| 1 | Mầm non đến lớp 3 | Vô nghĩa (sơ khai), qua bầu trời | Câu hỏi trẻ con về vật cụ thể, không trả lời | nền: dữ kiện, không niềm tin (001, 002 rút ra ở chặng 3; sửa 10/12) |
| 2 | Lớp 3 đến 5 | Cô đơn: không ai nghe | Hỏi về tình thương có điều kiện, rất cụ thể | [[B.thuyen-024]], [[B.thuyen-026]] (033, 002 rút ra ở chặng 3; sửa 10/12) |
| 3 | Lớp 6 đến 7 | Công bằng, cây thước (mầm) | Lý luận kiểu bài toán, bế tắc | [[B.thuyen-021]], [[B.thuyen-001]], [[B.thuyen-002]], [[B.thuyen-033]], [[B.thuyen-029]], [[B.thuyen-026]], [[B.thuyen-006]] |
| 4 | Lớp 8 đến 9 | Vô nghĩa, cô đơn | Trốn vào câu hỏi lớn; câu "chắc ai cũng thế" cắt ngang | [[B.thuyen-007]], [[B.thuyen-009]], [[B.thuyen-022]] |
| 5 | Lớp 10 đến 11 | Tự do (giả), cây thước | Mệnh đề lạnh; lần đầu hỏi ai đặt thước nhưng không đi tiếp | [[B.thuyen-009]], [[B.thuyen-011]] |
| 6 | Hè lớp 11 đến lớp 12 | Tự do (thật, lần đầu) | Một mong muốn không để thắng | [[B.thuyen-018]] |
| 7 | Đại học | Cô đơn giữa đám đông | Hài hước khô, đứng ngoài nhìn mình | [[B.thuyen-023]] |
| 8 | Lab giai đoạn 2 | Vắng mặt | Câu hỏi bị thay bằng danh sách; không còn hỏi | none |
| 9 | Đáy | Cả bốn, dồn lại | Vòng lặp không có điều kiện dừng; câu của nấc 1 quay lại ở dạng người lớn | none |

Cột cuối sinh từ trường `age` của [[CH.thuyen.beliefs]] (13/11); niềm tin trải nhiều chặng đứng ở mỗi chặng nó đi qua.

## lexicon

- **Hệ giá trị** (dùng thẳng, không paraphrase): *khuyết, sửa, sửa xong, đủ, chưa đủ, không bao giờ đủ, cây thước, chấm, kẻ thất bại, phía trước*.
- **Thiên văn:** quỹ đạo, ngôi sao đã chết, vũ trụ to ra vào cái gì, Sao Hôm không phải sao.
- **Lập trình:** vòng lặp không có điều kiện dừng, hàm không trả về gì, bài chạy quá một giây là không điểm, báo lỗi rồi đợi sửa.
- **Đồ vật của quá khứ:** tủ kính, vỏ gối, bể nước, cái Casio dây rộng.
- **Đơn vị bún riêu:** quy tiền ra bát bún riêu `proposed`.
- **Gọi Khánh là "nó"** `locked 10/11`: trong tự thoại và lời kể POV Thuyên, em trai là *nó*, không phải *em*.
- **Độ phức của chữ theo Switch** (tác giả 11/12): trước Switch, tự thoại và lời kể POV Thuyên dùng chữ cụ thể, chữ của đứa trẻ (kể cả các mảnh NEN của [[PAST.T.PV]]: đêm lớp 3 nghĩ bằng chữ "ác"). Từ Switch (*Cách ngắn*, [[PAST.T.PV-001]]) được dùng từ ngữ phức tạp (trừu tượng, Hán Việt, chữ của người lớn: *hoạch định*, *phương án dự phòng*, *tham vọng*), ở lời kể lẫn tự thoại.
- **Tham vọng thay ước mơ** (tác giả 11/12): từ đêm bẻ roi, mục tiêu của anh là *tham vọng*: ước mơ có chủ đích, có mục đích, có hình hài rõ ràng, xác định được lợi ích và mất mát, hoạch định được lộ trình và phương án dự phòng ([[B.thuyen-040]], tách từ [[B.thuyen-029]] *đánh đổi* 11/12). *Ước mơ* chỉ còn ở miệng người khác, ở bài văn nộp cho cô, và ở vũ trụ.
- **Bài đăng** (tác giả 11/12): trên trang, bài của người dịch trong [[OBJ-002]] gọi là *bài đăng* (có thể giới thiệu một lần là lời tự sự của người dịch); *bài văn* để dành cho bài văn ở trường (lớp 9, *Ước mơ của em*). Tài liệu thiết kế cũ còn chữ "bài văn" cho bài đăng; đọc theo nghĩa này.
- **Kiêu ngạo, ngạo mạn** (tác giả 11/12): *kiêu ngạo* cho anh (cái tôi cao có nền), *ngạo mạn* cho bọn trẻ có cái tôi cao mà mỏng manh ([[B.thuyen-041]]).
- **Công nhận, thừa nhận thay cho khen** `locked 10/11`: trong tự thoại và lời kể POV Thuyên, lời khen là *sự công nhận*, *sự thừa nhận*; *khen* là *công nhận*, *thừa nhận*.
- Hai bộ từ vựng (DV-001): **bộ kết quả** (giỏi, mười, giải, thứ mấy, khuyết, sửa, đủ, chấm) là tiếng của thế giới và cái tôi; **bộ chịu đựng** (cố, chịu, mấy cái…) bị khóa, chỉ cái gối dùng (xem [[FN.thuyen.cai-goi]]).

Câu hiện sinh của anh nghe như một kỹ sư nhìn lên trời, không như một triết gia.

## forbidden

- Thuật ngữ tâm lý, triết học trong lời kể, tự thoại: "hiện sinh", "vô nghĩa", "trống rỗng", "trầm cảm", "giá trị bản thân", "cầu toàn", "tự ti"; không trích triết gia. Tên bệnh để đến cuối Phần 1.
- Gọi tên tình cảm với Nhi hay Diệp Anh trong câu hiện sinh (phần cần giấu).
- Độc thoại dài, triết luận; câu hỏi lớn thay cho chi tiết.
- "Ngầu cụt lủn" kiểu nam chính lạnh lùng.
- Tả hành vi quan sát khi đọc người (tiếng dép, tiếng bát, nét mặt): năng lực chỉ lộ qua cái anh nói và cái anh nghe ra.
- **Khuôn thưởng phạt** `locked 19/10` (chuyển 28/11 từ `_archive/nguon-v2/M-dien-bien-cam-xuc.md` §2.4): không viết Thuyên như vật thí nghiệm, hành vi không bị phần thưởng hay đòn roi định hình; anh vẫn làm lại điều mình muốn, vẫn cãi, dù biết giá. Cái làm anh đổi là kết cục của những trận cãi đến cùng (không ai nhường, không ai thắng, không gì đổi). Mạch "làm tốt mà không vui" (lớp 6 lần đầu làm tốt; cuối lớp 8 tờ giấy khen ra ngoài cùng tủ kính mà "Không có gì đến"): không bao giờ viết ra lý do.
