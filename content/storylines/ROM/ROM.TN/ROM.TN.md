---
id: ROM.TN
kind: node
parent: "[[ROM]]"
status: proposed
updated: 2026-11-28
participants: ["[[CH.thuyen]]", "[[CH.nhi]]"]
axes: [AX3, AX7, AX1, AX8]
beliefs: ["[[B.thuyen-030]]", "[[B.thuyen-021]]", "[[B.thuyen-005]]", "[[B.thuyen-034]]", "[[B.thuyen-029]]", "[[B.thuyen-024]]", "[[B.thuyen-001]]", "[[B.thuyen-036]]", "[[B.thuyen-017]]", "[[B.thuyen-014]]", "[[B.nhi-003]]", "[[B.nhi-001]]", "[[B.nhi-006]]"]
weight: {OPEN: B, P1: SS+, P2: SSS, BREAK: SS+, AFTER: S}
style: {OPEN: REG.doi-thuong, P1: REG.doi-thuong, BREAK: REG.so-cai, AFTER: REG.day}
aliases: [RM.TN, tuyến Thuyên – Nhi]
sources:
  - "hội thoại 10/11 (cái cân, lâu đài, hai cái vạch, cú giao nhau)"
  - "_archive/tuyen/romance/thuyen-nhi.md (chuyển T4, 10/11)"
  - "_archive/nguon-v2/03-kho-nhi-thich-thuyen.md (chẻ 15/11: luật, giọng, đối chiếu, seed; khuôn E2, E3 sang lib/patterns)"
---
# ROM.TN · Thuyên – Nhi

**Khung, dựng dở** (T4, 10/11). Đã chuyển hết `_archive/tuyen/romance/thuyen-nhi.md`: lõi gương (`mirror`), register mặc định (`style`), hai lá tình tiết mẫu 05/11 (`events`). Cung, mục tiêu, quan hệ, trạng thái chờ chuyển từ BRIEF, KHO, RR (`gaps`).

**Header `beliefs`** `proposed 28/11`: niềm tin node chạy trên đó, gom từ `mirror` › `pairs` và `relation` (giải thích ở hai mục ấy; danh sách máy đọc ở header, [[docs/framework/relationships|relationships]]).

**Mục:** `mirror` · `nac-thich` · `relation` (một dòng) · `voice` · `weight` · `style` · `laws` · `seed` · `events` · `gaps` (khi chuyển đủ thêm: `arc` · `goals` · `state`).

## mirror

Lõi gương của quan hệ. **Phụ thuộc một chiều:** gương đọc niềm tin và hàm của hai bên, không bên nào trỏ ngược lại gương (`schemas/node.md`, mục `mirror`). Sửa niềm tin thì sửa ở gói nhân vật; gương chỉ ghép.

**Tiền đề** `locked 10/11`: cả hai sinh ra với sự bất mãn về cách người khác nhìn mình, gần như đối lập nhau; cả hai bỏ cây thước người khác đặt lên mình và đo mình bằng cái cân tự làm (cùng cơ chế, [[ART.AX3]]); cả hai lớn lên thành người đủ sức mạnh để không để sự công nhận của người khác định nghĩa mình. Vạch trên cây thước là tiêu chuẩn sống.

### pairs `locked 10/11`

| Chiều | Thuyên | Nhi |
| --- | --- | --- |
| cây thước bị bỏ | vạch luôn **trên** anh, dời lên mỗi lần anh chạm tới, luôn trả "chưa đủ" ([[B.thuyen-030]]) | vạch luôn **dưới** cô nhờ lâu đài, luôn trả "đủ" ([[B.nhi-003]]) |
| vì sao bỏ | một cây thước lúc nào cũng nói một câu thì không đo được gì về người bị đo | như bên trái, ở chiều ngược lại |
| cái cân đo gì | năng lực: lập luận, dữ kiện, lời giải tối ưu ([[B.thuyen-021]]) | con mắt: cái đẹp, gu, độ thật – giả ([[B.nhi-001]]) |
| điều kiện đo sạch | hai tờ nháp ([[B.thuyen-005]]) | ẩn danh tính: K17, hàng thứ hai, cửa hàng |
| giá bỏ thước | đau (roi, sổ hai cột): cái cân vững mà đắt | rẻ: cái cân nhẹ, vui, chưa từng bị thử |
| vạch tự vẽ (lực kéo) | [[B.thuyen-034]]: cột mốc trong quá trình dài hạn; mơ hồ; *vertical scaling*, độ khó tăng dần; trải nghiệm tiêu cực | [[B.nhi-006]]: hoàn thành quá trình ngắn hạn; rõ ràng; *horizontal scaling*, độ khó dễ đều; trải nghiệm tích cực |
| lực đẩy | [[B.thuyen-029]]: sợ lại thành người đau cho lợi ích kẻ khác | sợ mình chỉ có giá trị nhờ lâu đài |
| người khác | không được có quyền phán xét anh (tấm khiên, [[B.thuyen-024]]) | phải phán xét thật (cô chờ người nói thật) |
| được nghe | bị trừ độ tin cậy vì người nói là anh ([[B.thuyen-001]]) | được cộng độ tin cậy vì người nói là cô ([[B.nhi-003]]); cùng tham chiếu Fricker |
| chuyển hóa (AX3.4) | lực đẩy góp tay đặt vạch đích; áp mục tiêu của mình lên người khác | cây thước lâu đài sống tiếp ở chỗ cô đo người mình muốn (gia thế) |
| chối (GĐ1) `proposed 14/11` | chối **kín** bằng lập luận: "Nhi không có lý do gì để thích mình" ([[B.thuyen-036]]); anh tin điều mình nói, nên người ngoài không bắt được | chối **lộ**: lời chối với hội đồng, hành vi không giấu được (nấc 4, `nac-thich`) |

### meeting

Mỗi người là người đầu tiên đo người kia **bằng cái cân, không bằng thước**: Thuyên chê thật, cãi thật, vì anh không biết lâu đài tồn tại ([[SEC-001]]); Nhi, ở nhu cầu thật (gu ẩn), nhìn thấy bộ óc của anh, không thấy cái vạch "chưa đủ". Thuyên là người nói thật mà Nhi chờ, nhưng chỉ nói thật về cô, không bao giờ về mình. Nhi là sự phán xét thật mà Thuyên cần mà sợ: cô gọi tên cảm xúc của anh. Chỗ hai cái vạch gặp nhau: hợp tác cửa hàng (anh làm mẫu, ảnh sống).

### crossing

Phiên bản lý tưởng của Thuyên nằm **bên trong lâu đài** của Nhi. Ở GĐ2 lực kéo đưa anh tới cái ghế ở tập đoàn, đúng lúc cô đang bước ra: hai người đi ngược chiều qua cùng một cánh cửa. Gốc của câu "Dạo này anh nói chuyện như người đang thắng": cô thấy anh đang thành người chủ lâu đài.

### breaks

Ở điểm gãy cả hai quay về đo nhau bằng cây thước cũ mình tưởng đã bỏ: anh đo cô bằng lâu đài ("em giấu anh chín tháng", đêm 15/7), cô đo anh bằng hình bóng bố và Khải. Cái cân của Thuyên vẫn đúng mà hết nhiên liệu; cái cân của Nhi lần đầu bị thử khi không có ai dọn.

### contrasts `proposed` · chuyển 15/11

Nhi đặt Thuyên cạnh ba người đàn ông cô biết (`03-kho` §0, §2 F). Câu khóa: **Phong quan tâm bằng câu hỏi, Thuyên quan tâm bằng đáp án** (đã ở [[FN.nhi.thich]]). Gu lòng của cô không sai; cô chỉ hình dung sai hình dạng của nó. Thuyên mang vỏ đúng gu mắt (và đúng thứ hội đồng sợ), bên trong là gu lòng ở hình dạng cô không nhận ra ngay, cộng gu ẩn cô chưa biết mình có. Đối chiếu đi qua thẻ, không qua [[ROM.PN]] (node không đọc node khác). Người yêu cũ (Misha) chưa có thẻ (đợt 5).

| Người | Tia lửa (cãi, witty) | Quan tâm | Đầu óc dùng cho cô | Khi đặt cạnh Thuyên |
| --- | --- | --- | --- | --- |
| người yêu cũ | có | không | không | Thuyên trông giống, làm khác; mỗi lần giống ở bề ngoài là cơ hội cho chỗ khác lộ ra |
| [[CH.phong]] | không: dịu dàng nhưng phẳng | có, nói thành lời | bình thường | cùng một tình huống, Phong hỏi "Cậu muốn gì?", Thuyên đã làm xong; cô thích câu trả lời hơn câu hỏi |
| [[CH.khai]] | không | có, kiểu dọn hộ | có, nhưng làm thay cô, rồi chống cô | cả hai giúp bằng đầu óc; Khải làm thay, Thuyên chỉ cách |
| **Thuyên** | có | có, giấu sau câu đùa | có: chỉ mấu chốt, để cô tự làm | — |
| [[CH.diep-anh]] (đối chiếu phía Thuyên) | | | | Diệp Anh biết anh ủ rũ vì ván nào; Nhi không biết gì, chỉ kéo anh đi |

### past `locked 31/10`

Gương quá khứ có sẵn trên trang Thuyên (thu-v6) và ở [[PAST.N]] (chuyển từ `_archive/tuyen/qua-khu/nhi.md` §1.8, T3 10/11). Cột giữa đọc từ lá của [[PAST.N]]; không lá nào trỏ ngược lại.

| PAST.T (thu-v6, plan phần mở đầu) | PAST.N | Dùng ở |
| --- | --- | --- |
| "Đến năm mười lăm tuổi, anh chưa từng mặc một thứ gì do mình chọn" (ch.4); anh chọn đồ cho cả thiên hạ (Vũ, Hưng); ở summit anh mặc polo, không mặc sơ mi trắng mạ gửi (ch.5) | Váy be bị đổi (N.1); váy be còn nguyên mác cuối tủ, bộ vest be mẹ may cô cất đi, mặc áo len hồng (v1 *Hồng phấn*, *Kem viền nhũ vàng*); cô dựng shop để tự chọn | Ở summit có hai người không mặc thứ người ta chọn cho mình, chưa ai biết điều đó về người kia. Hợp tác shop: anh chọn đồ nam (plan PAST.T §5 đã giao RM cảnh "anh giúp Nhi ở cửa hàng quần áo") |
| Luôn đứng sau máy, ít ảnh có mặt mình, tấm nào cũng tự dựng khung; tấm ảnh chào cờ là "tấm duy nhất một người khác nhìn anh" (*Tủi hổ*) | Cô đứng trước máy, tự làm mẫu, có con mắt chụp; anh 1m85 tạo dáng đúng từng chữ nên ảnh chết (N.4 nhịp 4) | Thuyên làm mẫu cho shop: tấm thứ hai có người khác nhìn anh, và ảnh sống. Payoff RM `[giao RM]` |
| Mở IG cô bạn cũ, không follow, không xem story vì "story để lại tên" (ch.2, *Tủi hổ*) | Cô là KOC, đọc được danh sách người xem story | Lần đầu anh xem story của Nhi là lần đầu anh để lại tên `[giao RM]` |
| Mạ gỡ xương cá (1.4) | Mẹ Nhi gỡ xương cá (v1 *Hồng phấn*; tấm ảnh trong cuộn phim đầu, *Hồng*) | `locked 31/10` giữ làm gương có chủ ý: hai bà mẹ thương bằng vật |
| Vũ lật cớ "môn đăng hộ đối" (plan PAST.T §4, GĐ1) | Gu tự khai §1.6, Nhi nói ra ở X-05 | Vũ chỉ đánh trúng được nếu Nhi đã nói câu ấy trước mặt Thuyên |
| Bài phát biểu là "phiên bản ba mươi giây", nụ cười tập trước gương | Khéo là công cụ của cô (§1.2), cô từng kết thúc lượt 1 bằng một màn khéo (N.4 nhịp 5) | Khéo nhận ra khéo: vì sao cô đếm được chỗ anh dừng cho người ta cười (§8, 5b) |

- **Cầu nối có sẵn trên trang:** máy ảnh phim và ảnh daily (*Hồng*); tên interlude là tên phim (*Portra 400*, *Quầng cam Cinestill*); nơ là motif của cô; Thuyên có "ảnh aesthetic" (bible §4.1); Phong có máy ảnh, cuộn phim chưa tráng (Q-019).

### samples

- Thuyên, câu mẫu tự thoại (`_archive/nguon-v2/01-rules-viet.md`): *"Liệu khán giả muốn nghe chuyện thật. Có thể. Không, chắc chắn là không: chuyện thật không có tiếng vỗ tay. Vì vậy, anh gõ lại câu ấy."*
- Nhi ở summit (thẻ v1, ch.8 cũ): *"Bài nói rất hay. Anh có tin câu nào trong đó không?"*: cô nghe ra một bài nói được viết cho tiếng vỗ tay; tự thoại của cô (B.nhi-006) muốn đúng điều ngược lại: tiếng vỗ tay mà sự thật giành được.

## nac-thich `proposed` · chuyển 13/11

Nhi thích Thuyên tới đâu: tiến trình của quan hệ, nên ở node quan hệ (tác giả 13/11; trước là thang `SCALE.rom`, cũ `Nấc-RM`, nằm trong [[FN.nhi.thich]]). Đây là tập giá trị của thuộc tính `nac-thich` của [[CH.nhi]]; node chủ là ROM.TN, giá trị theo giai đoạn ghi ở `state` khi chuyển B4c.

| Nấc | Tên |
| --- | --- |
| 0 | ấn tượng |
| 1 | để ý |
| 2 | phục |
| 3 | rung |
| 4 | thích mà chối |
| 5 | thừa nhận với mình |
| 6 | chủ động |
| 7 | hiểu sai |
| 8 | biết anh cũng có gì đó |

**Luật nấc:** `ROM.TN.R1` (mục `laws`). Khuếch đại chạy song song từ nấc 4: profile và ngoại hình được lãng mạn hóa ("Người này làm cái gì cũng thấy đẹp trai", canon).

**Thang gợi theo toàn truyện** `agreed 28/11` (chuyển từ `brief-tinh-cam-thuyen-nhi.md` §5e):

Độ gợi tăng dần trên cả quá trình viết, không phải trong một cảnh. Trong một cảnh, nấc đứng yên; thứ được phép tăng trong cảnh là hành động của nhân vật.

**Cơ chế:** Thuyên không đọc được Nhi, nhưng hành vi của cô đổi theo mức thích: ngồi gần hơn, chạm nhiều hơn, mặc cho anh xem, nhìn lâu hơn. Kích thích tăng thì suy nghĩ của anh chạy xa hơn. Độ gợi trong đầu Thuyên thành **nhiệt kế ngầm** cho người đọc, đo cảm xúc của Nhi, thứ chính Thuyên không đo được. Chiều POV Nhi áp ngược lại: độ gợi trong interlude của cô tăng theo mức Thuyên thích cô (dâng mạnh sau đêm 31/12).

| Nấc | Nhi thích Thuyên đến đâu | Suy nghĩ của Thuyên |
| --- | --- | --- |
| 1 | Tò mò, "thấy đẹp trai chứ không thích" | Ba giây, chi tiết nhỏ (môi, gáy), cắt ngay |
| 2 | Bắt đầu thích, chưa nhận | Ý nghĩ đi nửa câu: da lún dưới ngón tay, vệt quai túi trên vai |
| 3 | Biết mình thích, cố giấu | Ý nghĩ đi trọn câu về chạm: eo, hông, đùi; cơ thể anh phản ứng rõ |
| 4 (tối đa) | Thích đến mức không giấu được | Ý nghĩ ham muốn đi hết câu, dừng lâu, chi tiết thân mật nhất rules cho phép; dừng ở ngưỡng hành vi |

**Đặt vào timeline:** buổi 1 nấc 1 → ngoại khóa chụp ảnh, mưa nấc 2 → arcade, đêm trốn nhà nấc 2–3 → tháng 1–3 (Nhi mập mờ từ phía cô) nấc 3 → đêm say cuối giai đoạn 1 nấc 4, viết bằng sự kiểm soát (không cắt phăng) → giai đoạn 2 nấc 4 tối đa ở các cảnh tỉnh, cả hai chiều.

**Cách viết** (theo *3107*, [[TEC.intimacy.scene]]): giác quan cụ thể kể cả vị và nhiệt; phản ứng lan trên da; đo bằng đơn vị rất nhỏ (một phân, hai đốt ngón tay, năm giây); ẩn dụ từ chữ và giấy; câu ngắn đứng riêng một dòng để dừng nhịp; một vật làm trật tự giữa lúc rối (tấm sticker, cốc đá, đống xu). Giới hạn và cách viết cảnh thân mật theo `_archive/nguon-v2/01-rules-viet.md`, mục "Cảnh nóng và fan service".

- Nấc 2 (phục) là chỗ cái thước của cô bắt đầu lung lay: lối nhận ra đi từ cái thước (gia thế) tới cái lõi (thực lực) `locked 31/10`.
- Nấc 6 trở đi: hành vi chủ động kiểu Marin (đầu ra của [[FN.nhi.thich]]).
- Nguồn: `_archive/nguon-v2/03-kho-nhi-thich-thuyen.md` §1 (chưa chốt); thang trong thẻ Nhi cũ xây quanh Thảo đã mất gốc (Thảo bỏ 31/10).

## relation

Mới có một dòng (14/11); phần còn lại chờ B4c.

| Chiều | Giai đoạn | Là gì với nhau | Niềm tin, hàm đang chạy | Trạng thái |
| --- | --- | --- | --- | --- |
| Thuyên → Nhi | GĐ1, tới đêm say | thích mà chối bằng lập luận: mọi dấu hiệu cô thích anh được giải thích lại (lịch sự, thói quen, gia sư, đối thủ); ai đem khoảng cách gia thế ra đánh anh (so với Phong, môn đăng hộ đối) thì anh đồng ý, và lấy chính sự đồng ý làm bằng chứng mình không thích. Lời kể không gọi tên "anh thích cô" (`rules/naming/goi-ten-cam-xuc.md` §2) | [[B.thuyen-036]], [[B.thuyen-017]], [[B.thuyen-014]]; khóa 1 của [[FN.thuyen.cai-goi]]; câu đùa, câu mỉa của [[FN.thuyen.teu]] (giọng đùa cho chỗ chối) | `proposed 14/11` |

## voice

**Thuyên → Nhi: dịu dàng không thừa nhận** `locked 19/10` (chuyển 14/11 từ `_archive/nguon-v2/01-rules-viet.md`; kho hành động cụ thể: `brief-tinh-cam-thuyen-nhi.md` §5d):

- Độc miệng là mặc định, dịu dàng là hành động: anh chê, cợt nhả, nói móc; sự chăm sóc nằm ở việc tay anh làm, không ở lời.
- Không bao giờ gọi tên việc mình làm: mỗi cử chỉ đi kèm một câu che ("tiện tay", "tiện đường", "thừa", "đặt nhầm") hoặc một câu độc miệng ("Ăn đi rồi chữa. Đói thì viết như người say."). Câu che là lúc **tự làm**; bị hỏi thẳng thì anh nhận, không chối (15/11, `ROM.TN.R4`).
- Giọng chỉ đổi khi cô dỗi hoặc buồn: câu ngắn lại, chữ "kid" mềm đi, không đùa; hết dỗi là độc miệng lại ngay.
- Đọc trước nhu cầu: kỹ năng đọc người theo chiều ngược với ở lab; anh làm trước khi cô kịp nói, nên phần lớn cô không thấy.
- Ai thấy: phần lớn là hội đồng, Vũ, Linh và người đọc; Nhi thấy ít hơn họ. Lời kể POV Thuyên chỉ tả hành động, không giải thích động cơ (phần cần giấu).
- Tỉ lệ: khoảng bốn phần độc miệng, một phần dịu dàng.
- Anh chê cô được, người khác thì không; trước người lạ, anh che chở cô bằng hành động, không bằng lời.
- Gương với Diệp Anh: với Diệp Anh, sự chu đáo đúng chuẩn, hợp lý (đặt xe vì an toàn, đúng giờ); với Nhi, nó là đọc trước rồi giấu đi.
- Biến chất (GĐ2): khi anh bắt đầu tính toán, cử chỉ thành có chủ đích, câu đùa thưa dần; Nhi cảm được trước tiên.
- Cơ chế của mục này: [[FN.thuyen.diu-dang]] (15/11). Kho cử chỉ: mục `seed`.

**Thuyên → Nhi: tật và câu né** `proposed` (chuyển 15/11 từ `03-kho` §2 A, H):

- Bị bắt quả tang thì không khựng, mắt không né: anh dò lại, nhận, rồi dồn ngược ([[PAT.caught-caring]]). Tật "hai giây, gõ tay hai lần" của khuôn chối cũ (`03-kho` E2, *ch.13 cũ*) bỏ cùng khuôn ấy 15/11.
- Luật "quay đi trước là thua" (lời anh dặn Hưng, *ch.13 cũ*): với mọi người anh thắng các cuộc nhìn nhau; với Nhi lần nào anh cũng thua bằng cách quay đi.
- Câu né mẫu: "Tiện tay." · "Khuyến mãi." · "Đang test." · "Kid." · "Quán bật điều hòa mười tám độ." (*ch.13 cũ*) · "Trí nhớ người làm dữ liệu." · "Crocs không chạy được." · "Chuyện nhảm thôi."
- Câu chọc mẫu (canon): "Kid nhảy cóc. Người lớn đi đường thẳng." · "Nói chuyện như mười hai." Câu của cô: "Cuộc đời anh chưa bao giờ thiếu bình phong."

**Nhi → Thuyên: câu tự chối theo nấc** `proposed` (chuyển 15/11 từ `03-kho` §1, §2 G; gán sai nguyên nhân, [[FN.nhi.cam]]). Hội đồng là khán giả của các câu này; biên bản của Minh Châu đếm số lần.

| Nấc | Câu mẫu |
| --- | --- |
| 0 | "Thấy đẹp trai chứ không thích." (canon) · "Thuê vì 8.0. Thế thôi." |
| 1 | "Lạ thôi." |
| 2 | "Mình ghét anh ta. Nhưng anh ta đúng." · "Mình chỉ phục năng lực." |
| 3 | câu tự chối bật ra chậm, hoặc không bật ra |
| 4 | "Mình chỉ đói." · "Tại trời lạnh." · "Mình quen rồi thôi." · "Tại anh ta dạy giỏi." · "Mình thích giọng lúc anh ta không đổi giọng. Giọng thôi." · "Đồ khuyến mãi thôi mà." |
| 5 | "Mình thích anh ấy." (nguyên liệu 31b cũ) |
| 7 | "Thế thì thôi." (rồi không thôi) |

**Nhi → Thuyên: nói thẳng, rồi ngượng trong interlude** `proposed`: cô khen hoặc chê ngoại hình anh ngay trước mặt, nửa câu còn lại để ở interlude. Mẫu bản cũ: *"Tay anh dài nhỉ… Anh chơi đàn à?" / "Chơi bóng."* · *"Anh ngoài đời đẹp trai hơn trên sân khấu. Trên sân khấu trông giả."* · *"Anh đeo kính trông như đang chán đời."* (nửa câu giữ lại: đẹp trai đến mức đáng ghét).

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| B | SS+† | SSS† | SS+† | S |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R2 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
| R1, R2 | **R1, R2** (ngôn tình, rom-com) | **R2, R3** · nốt lạnh | **R8** (anh định nghĩa Nhi là nguồn tin) · *R9* (đêm buộc tội) `chốt 28/10` | R7 → R2 |

Kỹ thuật hài rút từ hai cảnh mẫu: [[TEC.humor.want-clash]]. Khuôn cảnh (15/11, rút từ bản tác giả của [[ROM.TN-001]], [[ROM.TN-002]]): [[PAT.caught-caring]] (Nhi xâu chuỗi những việc anh để ý; anh nhận rồi dồn ngược). [[PAT.permission-flip]] không còn hiệu lực. Muốn thử một kỹ thuật hài thì chọn tình tiết ít liên kết cốt truyện; tình tiết nối nhiều tuyến sẽ kéo cảnh ra khỏi phạm vi bài thử (tác giả, 05/11).


### Hài: Thuyên – Nhi (oan gia, "cuộc chiến vui") `proposed`

**Quan hệ ẩn dụ:** thầy chấm bài và học sinh cãi điểm. Anh có thước, cô có sự thật.

**Máy chạy (khuôn E2 của KHO, nhìn bằng kỹ thuật hài):**
1. Nhi mở đòn bằng câu khẳng định, không ngẩng lên. **Dựng.**
2. Thuyên chối bằng cách chứng minh cô sai, đều như đọc đáp án. **Anh nắm vị thế lý.**
3. Nhi đáp bằng sự thật hoặc hành động, không bằng lý lẽ. **Cô đổi chiến trường.**
4. Anh tìm phản ví dụ, không tìm được. **Vị thế lật.**
5. Cô đặt một bẫy tự khai. **Đảo.**
6. Kết bằng một vật hoặc âm thanh. **Nút chặn.**

**Luật:**
- **Phải có thiện ý bên dưới.** Câu chọc chỉ thành đối đáp duyên khi hai người, ở một mức nào đó, thích nhau. Thiếu cái đó thì câu chọc thành xúc phạm, hoặc thành bất cân quyền lực.
- **Tự giễu để được chọc người:** người chỉ biết chọc người khác thì khó mến. Thuyên phải được thua, và thua bằng chính logic của mình.
- **Leo theo quan hệ:** giai đoạn đầu chơi chữ trong sáng; khi quan hệ chín thì sang câu nước đôi, và dùng câu nước đôi để thăm dò phản ứng của người kia. Khớp chốt 26/10: fan service GĐ2 bạo hơn, Thuyên chọc để thách Nhi skinship (`proposals/_merged/rm-x11-dem-say.md` §1).
- **Thành thật bất ngờ** là bản lề tiến quan hệ: một câu thật giữa trận cãi.

Nguồn: `assets/kho/hai-ky-thuat.md` §3.2 (nghiên cứu 05/11, chuyển 19/11). Kỹ thuật chung: `lib/humor/`.

## laws

Chuyển 15/11 từ `03-kho` (cả file `đề xuất` trừ dòng ghi chốt). Cộng thêm vào [[LAW.default]] cho mọi lá của node.

### ROM.TN.R1
Nấc đi tuần tự: được lùi (một lần anh vô tâm thật, cô tụt về nấc 4 với một cái cớ mới), không nhảy cóc; không tự thừa nhận (nấc 5) trước khi có ít nhất một khoảnh khắc nấc 3 `proposed`.

### ROM.TN.R2
Việc thuộc về Nhi (IELTS, chuyện du học, chuyện gia đình) thì Thuyên không làm hộ: một câu chỉ mấu chốt, rồi đổi chuyện, cô tự làm, anh không nhận công ("Em làm mà."). Việc kỹ thuật vặt thì anh làm phát một, cũng không nhận công. Làm hộ là thành bố và Khải `proposed`.

### ROM.TN.R3
Mỗi câu chọc của Thuyên với Nhi chứa **một quan sát đúng về cô**: người ngoài nghe ra cái mỉa, Nhi (nhờ thấu cảm) nghe ra cái anh đã nhìn thấy. Cô thắng một phần các trận cãi, và không trận nào giống trận nào `proposed`.

### ROM.TN.R4
Thuyên **được thừa nhận** việc mình làm `locked 15/11` (tác giả; thay luật "không bao giờ tự thừa nhận, phủ nhận rồi chứng minh" từ `03-kho` E2, `chốt 23/10`). Lúc tự làm, cử chỉ vẫn đi kèm câu che ([[FN.thuyen.diu-dang]], `voice` `locked 19/10`; giữ câu che `locked 15/11`); bị Nhi bắt quả tang thì anh không chối, không khựng: dò lại, nhận, rồi dồn ngược để cô phải nói câu tiếp theo ([[PAT.caught-caring]]). Cách nhận đọc theo `proposed`.

### ROM.TN.R5
Kết của [[PAT.caught-caring]] theo vị trí: kết **lùi** (đổi mặt, "Cứ cho là vậy đi") chỉ ở tình tiết có liên kết cốt truyện trên đường tới *Mixue* ([[ROM.TN-001]]); cảnh tầng thấp dùng kết **nhẹ** ([[ROM.TN-002]]). Nấc 7 cô thôi hỏi: sự im lặng là dấu hiệu cô đang hiểu sai `proposed`.

### ROM.TN.R6
Tuyến mập mờ, **không quan hệ tình dục** `chốt 23/10`. Trước mập mờ: chỉ ánh nhìn và trêu; khi mập mờ: đụng chạm nhẹ. Nhi cố tình cho nhìn là một dạng chủ động kiểu Marin: cô dùng việc anh ngượng làm trò chơi, và thắng.

### ROM.TN.R7 · Ghép nhịp buổi học `agreed 28/11`
Chuyển từ `brief-tinh-cam-thuyen-nhi.md` §1 (tác giả cho chuyển 28/11).

Bản brief trước gom nhịp theo ngày, nên một buổi học chứa những nhịp không liên quan nhau. Luật mới:

1. **Mỗi buổi học có một chiến trường:** một kỹ năng hoặc một dạng đề IELTS. Cả buổi là một cuộc cãi quanh chiến trường đó.
2. **Một nhịp cũ chỉ vào buổi nếu nó đánh nhau trên chiến trường ấy.** Ví dụ: chữ *kid* vào buổi 1, vì nó bật ra đúng lúc anh gạch ý thừa của cô. Lời chê và câu "Đừng khen em" vào buổi Writing, vì đó là buổi bài bị gạch đỏ.
3. **Nhịp nào không phải chuyện học thì ra hoạt động ngoại khóa,** không nhét vào buổi học.
4. **Mỗi buổi để lại một hệ quả cho buổi sau:** một đồ vật, một thói quen, một câu được gọi lại. Nối các buổi bằng nhân quả, không bằng lịch.
5. Buổi học kết thúc bằng một **hiệp phụ** (có hoặc không). Hiệp phụ "có" thường thành hoạt động ngoại khóa.

### ROM.TN.R8 · Hoạt động ngoại khóa `agreed 28/11`
Chuyển từ `brief-tinh-cam-thuyen-nhi.md` §2.

- **Tên do Nhi đặt:** "hoạt động ngoại khóa". Cô đánh số (*Hoạt động ngoại khóa số 1*) và gửi lịch trong tin nhắn như một thông báo nhà trường.
- **Mỗi buổi ngoại khóa có một cái cớ IELTS:** chụp ảnh là *describe a photograph*, mall là từ vựng mua sắm, phim là bài review. Thuyên biết đó là cớ, vẫn đi, vẫn chấm điểm từ vựng của cô giữa đường.
- **Nguồn:** hình mẫu Marin (sổ quyết định mục 2). Cô cảm được anh ủ rũ, không hỏi vì sao, kéo anh đến chỗ *cô* thích, và trân trọng đúng cái đam mê "vô dụng" của anh.
- **Luật trớ trêu** (kho, mục "Cảnh trớ trêu"):
  - Lỗi khởi đầu nhỏ và là lỗi của chính nhân vật.
  - Thế giới chặn ba lớp.
  - Cuối buổi, quan hệ khác đi một nấc.
- **Thuyên ở ngoại khóa là thoải mái nhất** (mục 5): cợt nhả, không tính. Đây là chỗ cử chỉ dịu dàng không thừa nhận rơi ra nhiều nhất.
- **Khán giả:** hội đồng chen vào bằng kế hoạch "tình cờ" và thường phản tác dụng (kho: "Kế hoạch hội đồng phản tác dụng"). Phong được hội đồng sắp đặt cho có mặt. Vũ là người Thuyên kể lại sau.

## seed

Chất liệu chưa có ngày, chưa có mục tiêu (`schemas/node.md` `seed`, 15/11). Lá nào dùng một dòng thì ghi dòng đó vào `sources` của lá và gạch dòng ở đây. Nguồn: `03-kho` §2 (chữ nghiêng: nguyên liệu bản cũ). Kho hành động `brief-tinh-cam-thuyen-nhi.md` §5d chưa chép (B4c).

| # | Chất liệu | Dùng cho | Nguồn · trạng thái |
| --- | --- | --- | --- |
| S1 | Thuyên im lặng ngắm cơ thể cô; cô **cố tình cho nhìn** (không che, không quay đi, có khi đổi tư thế); anh ngắm thêm một lúc rồi ngượng quay đi. Biến thể: cô nghiêng sang xem bài, gần thêm một chút; anh đọc tiếp đúng một dòng rồi đứng dậy rót nước. Cô hỏi thẳng thì sang [[PAT.caught-caring]] | [[TEC.intimacy.gaze]] | A · `chốt 23/10` (tác giả đưa) |
| S2 | Chi tiết cơ thể cô qua mắt anh: má phồng khi uống; môi lúc tập âm *th*; gáy dưới nơ nhung khi cúi nhặt bút; đầu gối co lên ghế; đùi trên ghế nhung (*ch.13 cũ*); cardigan trượt một bên vai; tóc ướt dính má dưới mưa phùn; mắt to sau kính gọng tròn | [[TEC.intimacy.gaze]] | A · *kho cũ* |
| S3 | Chi tiết anh qua mắt cô: áo combat lộ eo khi anh vươn người; áo ướt mồ hôi buổi sáng ở cột rổ; yết hầu khi ngửa cổ uống nước; cẳng tay xắn áo với cái Casio; giọng trầm khi nói nhỏ; trùm hoodie "tỏa bá khí" ("trông như trộm xe đạp") | [[TEC.intimacy.gaze]] (female gaze) | A · `proposed` |
| S4 | Một câu chẩn đoán: anh nói đúng gốc vấn đề bằng một câu khó nghe (*"Em nói chuyện như bị đao"*); ghét rồi phục | nấc 2 | B · `proposed` |
| S5 | Làm phát một việc kỹ thuật vặt: Excel, đồ thị cung cầu trên khăn giấy, sửa máy, một ô công thức cả nhóm kẹt hai ngày; "Giáo trình của em viết đấy." | `ROM.TN.R2` | B · `proposed` |
| S6 | Đọc ra điều cô chưa nói; nói về vũ trụ, bản đồ mái nhà, thứ năm năm sau: cô không mê đầu óc, cô mê **cái anh mơ** | gu ẩn ([[FN.nhi.thich]]) | B · `proposed` |
| S7 | Ô nghiêng, ướt nửa người: "Áo này thấm nước tốt, đang test." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S8 | Đói thì đặt đồ ăn, đúng món cô nhắc **một lần**: "Anh đói, đặt thừa một suất." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S9 | Dỗi thì dỗ, không xin lỗi bằng lời, làm một việc: "Tiện đường." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S10 | Mua đúng loại cô hay dùng (kẹp tóc, bút mực tím): "Khuyến mãi, mua một tặng một." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S11 | Buồn thì thủ thỉ, không hỏi vì sao, nói khẽ về Sao Hôm, tinh vân: "Chuyện nhảm thôi." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S12 | Nhớ chi tiết một lần (món, màu, giờ, bài nhạc): "Trí nhớ người làm dữ liệu." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S13 | Đi chậm lại, khớp bước cô (giày đế cao): "Crocs không chạy được." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S14 | Cầm hộ rồi chê, xách túi chê nặng: "Mang cả cái tủ à." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S15 | Che khỏi người khác, đứng chắn khi có ai nhìn cô quá lâu: "Đứng đây thoáng." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S16 | Đưa về, dắt Vespa chết máy trong mưa phùn (*A7 cũ*): "Tập thể lực." | [[FN.thuyen.diu-dang]] | C · `proposed` |
| S17 | **Ý tưởng drone, bản đồ mái nhà ra đời từ S8**: anh đặt đồ ăn cho cô, nhìn chấm xanh của tài xế lạc trong ngõ, lần đầu nghĩ đến tấm bản đồ nhận diện từng mái nhà (thay bản cũ: đặt matcha cho Diệp Anh, *ch.28–29 cũ*). Hệ quả `proposed`: cái cờ drone, và sản phẩm giao nhận chặng cuối phe Thuyên – Diệp Anh dựa vào, có gốc từ một lần chăm sóc Nhi; Diệp Anh không biết. Mốc cần đặt lại (sản phẩm phải có trước để liên minh có việc thật) | [[FN.thuyen.diu-dang]]; nối [[THR.DR]] | C · ý gốc `chốt 23/10` |
| S18 | Kéo anh đi chơi khi anh ủ rũ, không hỏi vì sao (khung "hiệp phụ") | nấc 6, [[FN.nhi.thich]] (Marin) | E · `proposed` |
| S19 | Trân trọng đúng thứ bố anh từng vứt: vũ trụ, mắt chụp ảnh | nấc 6; [[B.thuyen-002]] | E · `proposed` |
| S20 | Cài Locket vào máy anh, dạy anh chụp ảnh daily (*ch.23 cũ*) | nấc 6 | E · `proposed` |

### seed từ BRIEF `agreed 28/11`

Chuyển 28/11 từ `brief-tinh-cam-thuyen-nhi.md` §2b, §5c, §5d, §5f. Cùng luật dùng dòng như bảng trên; mục nào được một lá dùng thì ghi vào `sources` của lá và gạch ở đây.

#### Ngoại khóa là cách Thuyên tự học từ nhỏ (§2b)

- Thuyên học tiếng Anh bằng chính thứ mình thích, không bằng giáo trình [nguyên liệu: ch.2 và ch.4 cũ, bible cũ mục "Nền tiếng Anh"]:
  - Video vũ trụ tiếng Anh, phụ đề tự động, Google Dịch, trên cái máy tính bố mẹ mua "để học tiếng Anh online".
  - Video phân tích bóng rổ bật tốc độ 0.75, tua đi tua lại.
  - Tài liệu lập trình.
- Vì vậy ngoại khóa không chỉ là cái cớ của Nhi. **Nó đúng phương pháp của anh**: học bằng trải nghiệm thật.
- **Cách lộ ra:**
  - Ở hiệp phụ buổi 1, Nhi hỏi anh học từ đâu. Anh trả lời nửa đùa: "Từ mấy ông già đứng giữa sa mạc chỉ lên trời."
  - Đến ngoại khóa số 1, anh mới nói thật: học bằng thứ mình thích thì không quên.
  - Từ đó, cô đặt tên cho các buổi ngoại khóa. Anh thì lén biến chúng thành giáo trình: mỗi buổi chuẩn bị sẵn một danh sách từ vựng, không cho cô biết.
- **Lớp ngầm:**
  - Đó là cách học của một đứa trẻ không ai dạy. Nhi đang trả tiền, gấp đôi, để học cách ấy.
  - Marin: cô trân trọng đúng cái đam mê "vô dụng" (vũ trụ) đã dạy anh tiếng Anh. Đó là cái mà bố anh từng vứt.
- **Số buổi học và ngoại khóa không giới hạn.** Chỉ cần mỗi buổi có một chiến trường hoặc một trải nghiệm riêng, và đổi quan hệ đi một nấc.

#### Sticker *18 MONTH WARRANTY* (§5c, giữ từ ch.13 cũ)

- **Nguyên liệu:**
  - Nhi cãi rằng quán bật điều hòa mười tám độ, để chứng minh tai anh đỏ không phải vì nóng.
  - Sticker trên máy là *18 MONTH WARRANTY*: bảo hành 18 tháng, không phải 18 độ.
  - Bản cũ ghi *month*, không phải *year*.
  - Trong lúc cô cãi với tờ sticker, tai anh kịp nguội. "Cuộc đời anh chưa bao giờ thiếu bình phong."
- **Vị trí:** buổi 1, ở quán học cố định, ngay sau đoạn tập âm *th*. Đây cũng là lần đầu anh thấy cô ngậm một câu lại.
- **Gọi lại:**
  - Quán ấy thành "căn cứ". Mỗi lần ngồi dưới máy điều hòa, cô liếc lên tờ sticker.
  - Tối 16/7 là khoảng chín tháng sau buổi 1: "bảo hành mười tám tháng" thành một câu đau, Nhi nói hoặc nghĩ. Hoặc để dành đến Phần Lan.

#### Dịu dàng không thừa nhận: kho hành động (§5d; cơ chế ở [[FN.thuyen.diu-dang]])

Luật viết: mục `voice` của node này. Kho dưới đây dùng dần; mỗi cử chỉ đi kèm một câu độc miệng che lại.

#### Ăn uống, sức khỏe
- **Học sinh nộp bài lúc khuya → anh tự đặt ship đồ ăn đến nhà cô.**
  - Cô chưa nói đói. Anh biết giờ cô nộp bài là giờ cô bỏ bữa.
  - Tin nhắn: "ăn đi rồi chữa."
  - Thứ có giá trị với cô không phải tiền mà là việc anh biết giờ. Anh vẫn nhẩm ra bún riêu.
- Gọi sẵn đồ uống trước khi cô đến quán học: đúng món, đúng lượng đá. Trời lạnh thì tự đổi sang đồ nóng.
- Để dành quả dâu trên bánh cho cô (gọi lại quả dâu ở ch.13): "anh không ăn dâu."
- Buổi học câm sau đêm mưa: trên bàn đã có kẹo ngậm và một cốc trà gừng, không ai nhắc.
- Đêm trước thi thử: "ngủ đi. đề mai anh đoán rồi, không có gì mới."

#### Thời tiết, đi đường
- Đi bộ thì luôn đứng phía ngoài lòng đường, đổi bên khi qua đường mà không nói.
- Ô nghiêng về phía cô, vai mình ướt (A3). Khoác áo bomber cho cô trong đêm lạnh.
- Chỉnh quai mũ tai mèo cho cô: "cài thế này rơi đầu thì mất học phí."
- Sau vụ Vespa chết máy: thứ Hai nào cũng nhắn "đổ xăng chưa", giả vờ là nhắc lịch học.
- Mang sạc dự phòng ở ngoại khóa chụp ảnh, vì biết máy cô hay hết pin.
- Những tối về muộn: chạy xe sau Vespa của cô đến đầu ngõ rồi rẽ. Cô không biết; hội đồng ngồi trong xe đi sau thì thấy.

#### Học
- **Tôn trọng câu "Đừng khen em":** anh thôi khen bằng lời, chuyển sang đánh một ngôi sao nhỏ ở lề, không chữ, cạnh câu hay. Cô phát hiện ra sau vài tuần.
- Chấm bài bằng mực tím, theo đúng quy ước của cô, không phải của anh.
- Chấm lúc 2 giờ sáng nhưng hẹn giờ gửi lúc 7 giờ, vì biết cô sẽ thức chờ.
- Soạn đề đúng chỗ yếu cũ của cô. In đề trên giấy hồng: "hết giấy trắng."
- Ở ngoại khóa: lén chuẩn bị danh sách từ vựng cho từng buổi, để quên trong túi áo cô.

#### Để ý chi tiết
- Cô kể lặt vặt một bộ phim muốn xem. Hai tuần sau, ngoại khóa ở mall có vé đúng phim ấy. "Tiện có vé."
- Thấy cô xoa tay vì điều hòa (dưới tấm sticker *18 MONTH WARRANTY*), anh đổi chỗ với cô: "chỗ này nhìn bảng rõ hơn."
- Kính trượt khỏi mũi cô thì anh đẩy giấy về phía cô, để cô khỏi phải cúi.
- Ngoại khóa chụp ảnh: chụp cô ở góc đẹp, gửi đúng ba tấm đẹp nhất, xóa những tấm xấu trước khi cô kịp thấy.

#### Che chở trước người khác
- **Anh chê cô được, người khác thì không.** Ở sân pickup, một người lạ cười cú ném của cô. Anh vẫn ít nói, nhưng pha sau anh cô lập đúng người ấy.
- Ai nhắc đến gia thế của cô (Phong, hội đồng, người ở sân), anh lái câu chuyện đi.
  - Trớ trêu: ở cảnh "thầy thì nghèo quá", chính anh phạm luật này.
- Đêm nhậu: ngồi lại đến khi hội đồng đến, áo trên vai cô, ghế kéo ra một khoảng.

#### Khi cô dỗi, buồn
- Giọng đổi: "kid" mềm đi, câu ngắn, không đùa.
- Không hỏi vì sao (gương của Nhi khi thấy anh ủ rũ). Anh đẩy hộp giấy ăn sang, rồi ngồi im.
- Để cô đấm, lần này đưa vai ra trước.
- Kéo đi ăn kem (Mixue), hoặc chạy đi mua đúng món cô hay ăn khi buồn.
- Sau cảnh "thầy thì nghèo quá", cô không đấm. Tối đó anh nhắn một tin không có câu đùa nào, lần đầu tiên.

#### Câu độc miệng đi kèm (mẫu)
- "Ăn đi rồi chữa. Đói thì viết như người say."
- "Che ô cho học phí, không phải cho em."
- "Ngồi chỗ anh đi, chỗ này lạnh, anh cần bộ não tỉnh."

#### Kho chi tiết gợi cảm (§5f; dùng theo thang gợi ở `nac-thich`)

Dùng theo thang ở mục 5e: cùng một chi tiết, nấc càng cao thì ý nghĩ của Thuyên càng đi xa. Giới hạn: [[LAW.intimacy.limits]]; cách viết: [[TEC.intimacy.gaze]], [[TEC.intimacy.scene]].

**Trục chính: tưởng gầy mà mềm.** Da cô lún xuống mỗi lần có gì chạm vào, rồi đầy dần lên lại, như mặt nệm sau khi người ta đứng dậy: ngón tay dưới cằm lúc chỉnh quai mũ, vệt quai túi trên vai, cạp quần cắt vào eo, má dưới ngón cái lúc lau nước mắt. Da cô giữ lại vết của mọi thứ đè lên nó đủ lâu.

**Nhịp một khoảnh khắc:** chạm tình cờ hoặc "tiện tay" → da lún rồi đầy lại, anh nhận ra cô mềm hơn vẻ gầy → ý nghĩ chạy (dài hay ngắn theo nấc) → một vật để bám vào cho tỉnh (tấm sticker, đống xu, khóa quai mũ) → câu độc miệng đóng lại, thường đổi lại một cú đấm.

| Chi tiết | Bối cảnh | Phản ứng của Thuyên |
| --- | --- | --- |
| Áo trễ vai: da mịn ở vai, hõm xương quai xanh, vệt quai túi, dây áo lót mảnh lộ một vệt | Buổi học dưới điều hòa | Nhìn lên sticker *18 MONTH WARRANTY*, đọc hai lần; tăng nhiệt độ điều hòa. "Em hở vai thế này mai lại mất giọng." Cô không kéo áo lên |
| Baby tee: vệt eo lộ khi cô vươn tay, đường hông, cạp quần cắt vào eo | Mall, arcade, máy gắp thú | Thắng máy gắp vì không dám nhìn sang. "Áo em co lại hay em lớn ra?" |
| Ngón tay dưới cằm lúc chỉnh quai mũ tai mèo | Mọi lần đi xe | Vệt hồng mờ hình đốt ngón tay. "Lần sau cài lệch thì tự chịu" |
| Váy ngắn, đùi lúc co chân lên ghế nhung | Buổi học | Ý nghĩ gối đầu lên đùi |
| Tóc ướt dính má và cổ, áo ướt bám vào người | Ngoại khóa chụp ảnh về dính mưa | Ba giây quay về; trùm áo khoác lên cô: "Che máy ảnh. Máy đắt hơn em." |
| Áo khoác của anh trùm quá gối, tay áo dài quá ngón | Đêm trốn nhà | Nhìn lâu nhất ở đêm này: cô trong áo của mình |
| Cắn dây chun khi buộc lại tóc, gáy lộ ra | Buổi học | Ý nghĩ về cái dây chun |
| Liếm môi khi nghĩ câu trả lời | Buổi học Speaking | Đổi chủ đề sang phát âm |
| Mắt cá chân, móng chân sơn hồng trong dép | Công viên, buổi học | Một giây, rồi chê màu sơn |
| Áo phông bị gió thổi dính vào người | Ngoại khóa ở bãi đá sông Hồng | Lùi ra sau chụp ảnh, nhìn qua ống kính cho an toàn |
| Môi bóng sau cốc trà sữa | Mọi buổi | Gọi lại môi lúc tập âm *th* ở buổi 1 |
| Cổ áo len trượt khi cô ngủ gật trên bàn | Buổi học khuya trước thi thử | Kéo cổ áo lên, rút tay ngay. Cô không biết |

**Chiều ngược lại, Nhi nhìn Thuyên** (độ gợi theo mức anh thích cô): cẳng tay lúc xắn tay áo, đường gân chạy đến cái Casio (A5); ở sân, áo ướt dính lưng, cơ bụng lộ khi lên rổ, giọt mồ hôi trượt xuống yết hầu [nguyên liệu ch.23]; kính nửa gọng lúc chấm bài; đỏ gáy khi bị cô bắt gặp đang nhìn. Nhi không có ba giây: nhìn bao lâu tùy thích, nói ra luôn, rồi ngượng trong interlude.

**Giai đoạn 2:** khi anh tự mãn và biết cô thích mình, ánh nhìn của anh không còn bị cắt; anh cho phép mình nhìn lâu. Nhi nhận ra, và đó là một dấu hiệu nhỏ của biến chất.


## events

Bảng sinh tay tạm, cho tới khi `canon:check` sinh từ các lá. Mã `TN-?` cũ: số lá đặt theo thứ tự chuyển, sẽ đánh lại theo ngày khi chuyển BRIEF.

| Lá | Thời điểm | Tình tiết | Giao điểm liên quan | Trạng thái |
| --- | --- | --- | --- | --- |
| [[ROM.TN-001]] | GĐ1, trước *Mixue* | Thuyên chọc Nhi với Phong; thắng lý, đổi sang mặt tầng 17, tự lùi | [[X-005]] (cũ `X-006`, quân sư bí mật) | `proposed` · bản nháp 05/11 |
| [[ROM.TN-002]] | GĐ1, buổi học bất kỳ | Cốc thừa: cold brew chanh, matcha | — | `proposed` · bản nháp 05/11 |

## gaps

- Chờ B4c (từ BRIEF, RR): `arc`, `goals`, `relation`, `state` (gồm giá trị `nac-thich` của Nhi theo giai đoạn; tập giá trị đã ở mục `nac-thich`, 13/11), các lá `ROM.TN-NNN` khác, kho hành động BRIEF §5d (vào `seed`), các dòng "cách anh cư xử trong quan hệ" đang chờ ở `CH.thuyen` (`moved`). KHO đã chẻ xong 15/11 (`laws`, `voice`, `mirror` `contrasts`, `seed`, [[FN.thuyen.diu-dang]]); khuôn E2, E3 của KHO bỏ, thay bằng [[PAT.caught-caring]] rút từ hai lá mẫu.
- Lời hứa đêm say ("…anh sẽ đường hoàng nâng niu bờ môi xinh đẹp này"): ứng viên tình tiết đẩy tuyến, thuộc giao điểm [[X-011]], không thuộc node.
- Từ `_archive/tuyen/romance/thuyen-nhi.md` §5: Toàn bộ phần chuyển từ BRIEF, KHO, RR (`rm-handoff.md` §1 bước 1); tách tình tiết của Phong sang `ROM.PN`, của Diệp Anh sang `ROM.TD`.
- Hai lá mẫu chưa có `goal` nối vào mục tiêu của node; đánh lại số theo ngày khi chuyển BRIEF.
