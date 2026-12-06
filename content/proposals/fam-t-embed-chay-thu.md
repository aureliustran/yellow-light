---
id: PROP-026
kind: proposal
status: proposed
updated: 2026-12-01
by: arch
aliases: [chạy thử GEN.embed, embed FAM.T]
touches: ["[[GEN.embed]]", "[[FAM.T]]", "[[CH.thuyen]]", "B.thuyen-004 (xóa 6/12)", "[[FN.thuyen.lang-kinh]]", "[[FN.thuyen.thieu]]"]
sources:
  - "[[PROP-025]] bước 2: chạy thử GEN.embed"
  - "tác giả 01/12: chạy thử GEN.embed, agent đề xuất danh sách tình tiết"
  - "assets/legacy/11-dan-y-phan-1.md ch.40–41 (giỗ ông, Casio, mâm toàn món anh thích): chất liệu, bản v1"
  - "01-mach-truyen-v2.md §4.2 (giỗ ông 26/6 với lời khoe 50 triệu, nguyên liệu), §4.4 (trị liệu gia đình, nguyên liệu)"
---
# PROP-026 · Chạy thử GEN.embed trên FAM.T

## summary

Lần chạy đầu của [[GEN.embed]]: agent đề xuất 12 tình tiết kinh điển, tách cơ chế và style của từng cái, loại 9, và embed 3 cái còn lại vào hai slot của [[FAM.T]]: giỗ ông 26/6/2027 (P2, mức S) và buổi trị liệu gia đình Tết 2028 (AFTER, mức SS). Kết quả: một phương án cho mỗi slot, một phương án thay thế cho slot giỗ, 3 gap style, và các câu hỏi cho tác giả. Chưa có lá nào được tạo; mọi thứ ở đây là `proposed`.

## run

**Node:** FAM.T. Lý do chọn: chưa có lá ở hiện tại, có ô P2 mức S và AFTER mức SS cần tình tiết nặng, không thuộc PAST (đang ở phiên khác).

**Hiệu quả:**
- **S1, giỗ ông (P2):** đỉnh của sự biến chất trong nhà. Người đọc thấy tình thương của bố mẹ mà Thuyên không đọc ra, và thấy anh dùng chính cây thước anh ghét để đánh lại.
- **S2, trị liệu gia đình (AFTER):** cái lăng kính đọc người của anh bị chính bố anh làm sai, và anh phải tự sửa phán xét của mình.

**Ctx** (đọc, không sửa): [[FAM.T]] (R3: không câu nào nói mẹ thương ai hơn; R4: giáp nói, cái cần giấu, mẹ có cái ấm kín, người kể chỉ đặt việc); ô style P2 `R1 chua · R9`, AFTER `R7 → thoại gọi tên`; B.thuyen-004 (xóa 6/12) (`seen: khong`); [[FN.thuyen.lang-kinh]] (khách quan với lập luận, mù với lòng người); [[FN.thuyen.thieu]] (thước di động); quan hệ với Khánh (FAM.T `relation`).

**Tách đầu vào:**

| Đầu vào | Loại | Dùng thế nào |
| --- | --- | --- |
| FAM.T R3, R4; B.thuyen-004; quan hệ đã `locked` | decision | ràng buộc trong `Ctx` |
| Ngày giỗ 26/6/2027, ghế 50 triệu dự tính 16/7 | decision (`chốt` ở `00-quyet-dinh-v2.md`) | ràng buộc |
| Bản phác ch.40–41 cũ: ghế bác Hùng trống, "may mà con không như thằng Nam", câu 120 triệu, mẹ đặt bát, "Mi nói xong chưa?", Casio để lại, túi giò nem | material | tham số ứng viên: giữ, nâng hoặc loại từng cái |
| "Lời khoe 50 triệu" ở giỗ | material | tham số ứng viên |

## refs

Agent đề xuất 12 tình tiết, tóm tắt bằng lời của mình, không trích. `Extract` tách cơ chế (Reveal: điều nó cho thấy về con người) và style (Shape, Grain, Moves); `Cast` thử gán vai vào FAM.T.

| # | Tình tiết | Reveal | Style (Shape · Grain · Moves) | Kết luận | Lý do |
| --- | --- | --- | --- | --- | --- |
| A | *Vợ nhặt* (Kim Lân): bữa cháo cám, bà mẹ gọi món đắng bằng một cái tên vui và nói chuyện tương lai | thương đôi khi nói bằng một lời vui che cái khổ; vị đắng thì cả nhà cùng nuốt | nói vui → dọn món → gọi tên đẹp → miếng đầu → vị đắng, im → âm thanh ngoài cắt cảnh · ngôi ba gần, lời quê, không bình luận · đồ ăn mang điều không nói, cảm giác thay cho gọi tên cảm xúc | **giữ** (S1, phương án thay thế) | khớp R4 gần như nguyên dạng: chỉ đặt việc, không gọi tên cái tử tế |
| B | *Lão Hạc* (Nam Cao): ông lão bán chó, gửi tiền và mảnh vườn cho con, xin bả chó; người kể đọc sai ông là sa đọa cho tới khi thấy ông chết | người giỏi đọc người đọc sai nhất khi cái khổ che mất cái tốt của người ta | người già tới nói chuyện vui khác thường, gửi gắm → người đọc hiểu nửa vời → tin đồn qua người thứ ba → phán xét → sự thật thấy tận mắt → tự sửa phán xét · ngôi một người quan sát, đoạn suy ngẫm xen, thoại giọng quê · cảnh gửi gắm làm mồi, tin đồn nuôi phán xét, đoạn tự sửa | **giữ** (S2) | vai người quan sát đọc sai rơi đúng vào [[FN.thuyen.lang-kinh]] |
| C | *Death of a Salesman* (Miller): người con giật đổ giấc mơ thành đạt của bố, khóc; người bố đọc nước mắt thành "nó thương mình" | cha mẹ có thể thương con trọn vẹn bằng một cây thước sai; người nghe nghe ra điều vết thương của mình cần | bữa gia đình, lời đo công khai → con đưa bằng chứng → lời tự xưng → vỡ ra → người kia đọc sai → hệ quả của cách đọc sai · kịch, thoại chồng nhau, leo thang · vật làm bằng chứng, lời tự xưng đảo, đọc sai một dấu hiệu | **giữ** (S1) | khớp [[FN.thuyen.thieu]] (thước di động) và chất liệu ch.41 cũ |
| D | *King Lear*: phép thử tình thương trước triều, người con thật nhất không chịu nói | | | loại, **gộp vào C** | cùng nhịp "đo con trước đám đông"; C có cú đọc sai, khớp lăng kính hơn |
| E | *Those Winter Sundays* (Hayden): người con lớn lên mới hiểu những buổi sáng bố đốt lò | | | loại, **gộp vào B** | cùng nhịp "hiểu muộn sự chăm sóc không được cảm ơn"; lời hồi tưởng gọi tên cái tử tế va R4 |
| F | *Chiếc lược ngà* (Nguyễn Quang Sáng): đứa con không nhận bố, gọi "ba" lúc chia tay; chiếc lược làm cho con được người khác mang tới | | | loại; **lấy một nước đi** sang S2 | cùng nhịp B; trọn cơ chế cần một người cha chết (đổi canon quá lớn cho lần thử). Nước đi "vật làm cho người đã từ chối, tới tay sau" gắn vào cái Casio |
| G | *Tokyo Story* (Ozu): con ruột bận, người con dâu góa là người tử tế nhất | | | loại | đụng việc đang chờ tác giả: "Vũ có là con nhà khác biết thương người" (FAM.T `handoffs`). Đề nghị đưa vào câu hỏi đó làm chất liệu |
| H | *Gift of the Magi* (O. Henry): hai người cùng hy sinh thứ quý nhất cho nhau | | | loại | `Cast` hỏng: cần hai phía cùng hy sinh; ở P2 Thuyên không yêu người nhà (`locked 30/10`), không có lý do trong `StateIn` |
| I | *Atonement* (McEwan): đứa trẻ đọc sai một cảnh, lời buộc tội phá đời người khác | | | loại | cơ chế hình thành niềm tin thời nhỏ: thuộc PAST.T, ngoài node. Chuyển cho phiên PAST làm chất liệu |
| J | *The Remains of the Day* (Ishiguro): người quản gia vẫn phục vụ khi cha hấp hối trên gác | | | loại | bản trung thành cần một cái chết trong nhà ở hiện tại; bản đảo trùng nhịp với C |
| K | *Hai đứa trẻ* (Thạch Lam): chờ chuyến tàu đêm và ánh đèn | | | loại | có chiều sâu nhưng `Cast` hỏng: không có vai xung đột trong nhà |
| L | *Ikiru* (Kurosawa): người sắp chết làm một sân chơi | | | loại | `Cast` hỏng: không có nhân vật sắp chết trong FAM.T |

## candidates

| # | Slot | Ref · slot của generator | Tham số (nguồn) | Post | Kết luận | Lý do |
| --- | --- | --- | --- | --- | --- | --- |
| c1 | S1 | A · trung thành | mẹ, Thuyên, Khánh làm người chứng (tự nghĩ); món cá gỡ xương (state: B.thuyen-004) | đạt hết | loại (tác giả 01/12) | êm hơn, không gánh đỉnh biến chất; món cá được giữ như một beat trong c2 |
| c2 | S1 | C · `Invert` ở lời tự xưng (khoe thay vì nhận mình chẳng là gì) | mẹ, bố, Thuyên, Nam (material); lăng kính chế độ TÊN LỬA, thước di động (state); con cá đã gỡ xương trong bát (tự nghĩ, nối A) | đạt hết | **chọn** | gánh đỉnh biến chất; nâng chất liệu ch.41 bằng cơ chế đọc sai |
| c3 | S1 | Merge(A, C) | | style A và C đá nhau | loại | hai Shape, hai Grain trong một cảnh: hỏng post "giữ style" |
| c4 | S1 | C · trung thành | | `pre` hỏng | loại | ở P2 Thuyên đang ở đỉnh tự mãn, không có lý do nhận mình chẳng là gì |
| c5 | S1 | B nửa đầu (gửi gắm ở giỗ) | | đạt | loại, **gộp vào c7** | nửa đầu của B chỉ có nghĩa khi có nửa sau; để trọn ở S2 |
| c6 | S2 | B · trung thành, giá đảo (không chết) | bố, Thuyên, Khánh làm người đưa tin (tự nghĩ); thứ bố bán (tự nghĩ) | đạt | loại, **nâng thành c7** | thiếu vật mang nghĩa; c7 thêm Casio |
| c7 | S2 | B · giá đảo + nước đi của F | như c6 + Casio của bố (material ch.40–41) | đạt hết | **chọn** | Reveal của B đi qua lăng kính; Casio thêm đúng một nghĩa mới |
| c8 | S2 | C · `Invert` (lần này bố đọc đúng nước mắt) | | đạt | loại | cùng nhịp vỡ ra ở buổi trị liệu với c7; c7 gánh thêm `Turn` của B.thuyen-004 |

## chosen

### S1 · c2: Bữa giỗ (embed *Death of a Salesman*, lời tự xưng đảo)

**Gán vai:** người sống bằng thước → mẹ (thước di động); đứa con bị đo → Thuyên; người che → bố; "con nhà người ta" → Nam (con bác Hùng); đứa con được tha → Khánh.

**Beat** (theo Shape của gốc):
1. **Lời đo công khai.** Mâm giỗ trưa 26/6/2027, ba mâm họ hàng, ghế bác Hùng trống. Mẹ: "Thôi, may mà con không như thằng Nam." `fn.Call` [[FN.thuyen.thieu]]: anh nghe ra cây thước, thành công của anh vẫn được đo bằng con nhà bác Hùng.
2. **Bằng chứng.** Anh mở điện thoại: email về ghế nhân sự vận hành, ngày nhận dự tính 16/7. (Gốc: vật làm bằng chứng; ở đây là bằng chứng của thắng, không phải của thua.)
3. **Lời tự xưng, đảo.** Gốc: người con nói mình chẳng là gì. Ở đây: "Năm mươi triệu một tháng." Rồi câu lấy từ ch.41 cũ: "Giờ mạ đi hỏi xem con nhà bác Hùng được bao nhiêu đi." `fn.Call` [[FN.thuyen.lang-kinh]], chế độ TÊN LỬA: lập luận khách quan có chọn lọc, kéo đối tượng xuống.
4. **Vỡ ra.** Mẹ đặt bát mạnh, canh sóng ra mâm. Bố đặt đũa: "Mi nói xong chưa?" (giữ từ ch.41).
5. **Đọc sai** (cốt của gốc). Anh đọc cái đặt bát là mẹ tức vì mất mặt với họ hàng. Người đọc có một dấu hiệu khác, đặt từ đầu bữa và không ai gọi tên: con cá trong bát anh đã được gỡ xương, trước khi anh khoe. "May mà" có thể là nhẹ nhõm, không phải cây thước; người kể không xác nhận bên nào (R3, R4: vết nứt). `belief.Turn` B.thuyen-004 (xóa 6/12), tầng diễn giải: nếu có nghĩ tới con cá, anh gọi nó là thói quen.
6. **Hệ quả của cách đọc sai.** Anh gọi nhà xe lấy chuyến giường nằm 20h, nói bằng giọng Hà Nội. Cái Casio của bố để lại trên bàn học. Mẹ ra đầu ngõ dúi túi giò, nem; anh cầm mà không nhìn.

**Post:**
- **Cơ chế:** đủ vai; sức ép (lời đo) → lựa chọn (khoe) → giá (bữa giỗ vỡ, anh bỏ đi trong đêm); Reveal của gốc tới người đọc từ cả hai phía: mẹ thương bằng cây thước sai, anh nghe bằng vết thương.
- **Style:** Shape của gốc giữ đủ 6 nhịp. Grain → [[REG.dang]] (R9), đã được phép ở ô P2 nên không cần override. Nước đi "đọc sai một dấu hiệu" đã có trong luật: R4 "vết nứt" + [[TEC.show.default]]. Shape chưa có PAT tương ứng → **Gap 1**.
- **Chữ là của mình:** không lời nào của Miller; tên, nơi, vật là của Đèn Vàng.
- **Turn của B.thuyen-004:** đúng một nửa (mẹ vẫn đo, thước di động là thật) · che (tình thương không tính được thì thành nợ, B.thuyen-017 (xóa 6/12)) · giá (anh mang theo túi giò mà không nhìn).
- **LAW:** R3 (không câu nào nói mẹ thương ai hơn); R4 (giáp nói qua Ngạo; cái tử tế chỉ là việc).

### S2 · c7: Cái Casio (embed *Lão Hạc*, giá đảo, thêm nước đi của *Chiếc lược ngà*)

**Gán vai:** người già hy sinh lặng lẽ → bố; người đọc người đọc sai → Thuyên ([[FN.thuyen.lang-kinh]]); người đưa tin đồn → Khánh (tự nghĩ: đứa em vô tư kể chuyện không biết là chuyện gì); vật gửi lại → tiền + cái Casio.

**Beat:**
1. **Gửi gắm, vui khác thường.** Sau 16/7 (anh bị đuổi việc, theo khung §4.4), bố gọi điện, nói chuyện tếu hơn mọi khi, hỏi số tài khoản "để mạ gửi ít đồ". Một khoản tiền tới, không lời nhắn.
2. **Hiểu nửa vời.** Lăng kính đọc ra: bố muốn anh về quê, tiền là dây buộc.
3. **Tin đồn qua người thứ ba.** Khánh nhắn chuyện khác, tiện thể: "Bố đi xe đạp ra chợ, ông bảo tập thể dục."
4. **Phán xét.** Ngạo: sĩ diện xong lại đến tiếc tiền; anh không trả lời.
5. **Sự thật thấy tận mắt** (buổi trị liệu, Tết 2028). Bố đặt cái Casio lên bàn: ông mang nó từ nhà ra (nước đi của *Chiếc lược ngà*: vật làm cho người đã từ chối, tới tay sau). Mẹ nói, ở ô AFTER thoại được gọi tên: chiếc xe bố bán từ tháng Tám. Bố không nói vì sao.
6. **Tự sửa phán xét.** Đoạn nội tâm duy nhất: lăng kính quay lại chính bước 2 và 4, và thấy mình đọc đúng mọi lập luận mà sai về một con người. `belief.Turn` B.thuyen-004 (xóa 6/12): lần đầu cái tử tế được thấy (đề xuất đổi `seen` từ `khong` sang `nua` ở AFTER).

**Post:**
- **Cơ chế:** đủ vai; giá đảo từ cái chết sang chiếc xe và sự đi lại của bố (`Invert` ở giá, vì bản trung thành là một cái chết). Reveal của gốc giữ nguyên.
- **Style:** Grain → [[REG.day]] (R7, mặc định ô AFTER) cho phần trị liệu. Đoạn tự sửa cần [[REG.noi-tam]] (R10) → **override có lý do** "embed *Lão Hạc*: đoạn tự sửa phán xét". Bước 6 map vào [[TEC.interiority.self-inference]]. Hai Gap: Shape "gửi gắm → tin đồn → phán xét → thấy tận mắt → tự sửa" (**Gap 2**), nước đi "tin đồn qua người thứ ba nuôi phán xét" (**Gap 3**).
- **Chữ là của mình:** không lời nào của Nam Cao, kể cả câu nổi tiếng của người kể về việc hiểu người.
- **Vật:** Casio thêm đúng một nghĩa mới: ở S1 là thứ anh bỏ lại; ở S2 là thời gian bố trả lại cho anh, không kèm lời.
- **LAW:** R3 giữ (mẹ nói việc, không nói thương ai hơn); R4 ở AFTER: thoại gọi tên được, người kể vẫn không gọi tên thay.

## gaps

Style của các tình tiết gốc mà `lib/` chưa có. Đề xuất, `lib/` ở phiên khác nên chưa tạo file:

| Gap | Đề xuất | Từ |
| --- | --- | --- |
| 1 | `PAT.misread-boast`: đo công khai → bằng chứng → lời tự xưng → vỡ → đọc sai → hệ quả | C |
| 2 | `PAT.delayed-verdict`: gửi gắm → hiểu nửa vời → tin đồn → phán xét → thấy tận mắt → tự sửa | B |
| 3 | `TEC.mystery.hearsay`: một mẩu tin qua người thứ ba, đúng sự kiện mà sai nghĩa, nuôi phán xét của POV | B |

## dropped

Đã nằm trong hai bảng trên: 9 tình tiết tham khảo (D–L) và 6 ứng viên (c1 giữ làm thay thế; c3, c4, c5, c6, c8). Chất liệu ch.40–41 không đưa vào: chương 40 (Nam nợ 120 triệu, sân thượng chỗ bố chỉ Sao Hôm), vì không thuộc hai slot. Câu "120 triệu" chỉ dùng ở dạng câu hỏi của Thuyên; tin đồn quán nước về Nam để lại cho chương 40.

## recommendation

Chọn c2 cho S1 và c7 cho S2: hai tình tiết nối nhau bằng cái Casio, và cùng xoay quanh một cơ chế (đọc người đúng mà sai về con người), lần lượt ở chiều xuống và chiều lên. Nếu tác giả muốn giỗ êm hơn, thay c2 bằng c1.

## log (cho GEN.embed)

Lần chạy 01/12: 12 ref → 3 giữ; 8 ứng viên → 2 chọn, 1 thay thế. Slot sinh ra ứng viên được chọn: `Invert` ở lời tự xưng (c2), `Invert` ở giá + Merge một nước đi (c7). Nhận xét cho bước định nghĩa thuật toán:
- phần lớn ref bị loại ở `Cast` (4/9) và vì trùng nhịp (3/9): `enumerate` nên lọc theo vai trước khi `Extract` kỹ;
- bản trung thành thường hỏng `pre` ở node hiện tại (c4, J): `Invert` nên là slot được thử sớm, không phải chỉ khi trung thành hỏng.

## questions

1. ~~S1: c2 hay c1?~~ Tác giả 01/12: **c2, vỡ**. Thành lá [[FAM.T-001]] (`agreed`); c1 vào `dropped`.
2. S2: thứ bố bán là chiếc xe (đề xuất), hay một thứ khác của riêng ông?
3. B.thuyen-004 (xóa 6/12): cho phép `seen` đổi từ `khong` sang `nua` ở AFTER (bước 6 của c7)? Đây là đổi canon.
4. Cái Casio của bố thành một object (`OBJ-NNN`)? `world/` ở phiên khác.
5. Ba gap style: tạo khi phiên `lib/` rảnh?
6. Chuyển G (*Tokyo Story*) vào câu hỏi "Vũ có là con nhà khác biết thương người", và I (*Atonement*) cho phiên PAST.T?
