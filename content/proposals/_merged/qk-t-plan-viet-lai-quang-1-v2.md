---
id: PROP-013
kind: proposal
status: superseded
superseded-by: "[[PROP-014]]"
updated: 2026-11-19
touches: []
aliases: ["qk-t-plan-viet-lai-quang-1-v2", "de-xuat/qk-t-plan-viet-lai-quang-1-v2"]
---
# Plan viết lại QK.T quãng 1 (mầm non → hết cấp 2) và ch.0 · bản 2

Oct 28, 2026 · @aureliustran. **Trạng thái: [đề xuất].** Thay `qk-t-plan-viet-lai-quang-1.md` (bản 1, giữ để đối chiếu). Bản nháp thử `claude/ban-nhap/thu-v3/02`, `03` viết theo bản 1, nay là kho cảnh.

**Quyền tác giả cho đợt này (28/10):** đổi số chương và tên chương; **mức can thiệp cao nhất: viết lại toàn bộ tình tiết.** Bản nháp cũ (`claude/ban-nhap/02z`, `02`–`06`, `05a`) và các dòng `[trang]` của quãng 1 trong `thuyen.md` không còn là ràng buộc. Chúng là kho: cảnh nào giữ là vì nó phục vụ cỗ máy tốt nhất, không vì nó đã có.

**Thứ vẫn ràng buộc:**
- **Đầu ra niềm tin:** các NT mà hiện tại tiêu thụ (NT-01 đến NT-10, NT-21, NT-22, NT-24, NT-25) phải vẫn sinh ra, ở đúng nấc. Tình tiết sinh ra chúng được đổi.
- **Vật cầu mà các tuyến khác gọi lại:** tinh vân con cua (TH.DR, arcade vũ trụ), tủ kính, cái gối, roi và cái đinh, bể nước, xương cá, Casio dây rộng, Sao Hôm.
- **Cỗ máy và trục:** `thuyen-co-may.md` (giai đoạn máy theo nấc, TB-1 đến TB-16, khoảnh khắc ba linh kiện), `goc.md` (H3, H7, H9 đã chốt 28/10).
- **Văn phong:** `registers.md` (ô QK.T × MĐ; §2.1 R8; §2.2 R9; §2.4 thiết bị; §2.5 hệ giác quan và cảm xúc), rules `01`, `01c`, `01d`.

**Node QK.T, giai đoạn MĐ, mức SSS:** theo `_archive/nguon-v2/quy-trinh.md` 4.3, cần phản biện độc lập trước khi viết.

---

## 0. Vì sao viết lại toàn bộ tình tiết

Bản 1 giữ gần hết cảnh cũ và chỉ đổi giọng. Đặt cạnh hướng của tác giả, cảnh cũ thiếu ở bốn chỗ:

1. **Độ dày của bạo lực và quát mắng.** Tác giả: "trong tâm trí của anh, tuổi thơ k có gì đáng nhớ ngoài những đòn roi, lời quát mắng và sự vô dụng của bản thân", và "mức độ nghiêm trọng lớn hơn nhiều so với những thứ đã có". Bản cũ có ba trận đòn rời rạc trong chín năm, đọc như tai nạn. Cần đọc như **một chế độ**.
2. **Không ai dìu dắt.** Bản cũ chưa có cảnh nào đứa trẻ xin được chỉ mà bị gạt, nên chưa thấy nó tự học mọi thứ một mình.
3. **Người ngoài mù với cái thiếu** ("họ nghĩ anh đủ đầy, k thiếu thốn gì"). Bản cũ chưa có điệp khúc "sướng" xuyên chương. Điệp khúc này là H3 trên trang.
4. **Con quái vật (H9).** Bản cũ chưa có khoảnh khắc người ngoài đổi giọng: đứa trẻ bị đánh không ai thương, đến lúc nó mạnh lên thì người ta sợ nó.

## 1. Khung

### 1.1 Cấu trúc: bảy chương quá khứ

Mỗi chương là **một giai đoạn của cỗ máy** (`thuyen-co-may.md` §4) và có **một khoảnh khắc ba linh kiện**.

| Ch. mới | Tên | Thời kỳ | Nấc-HS | Giai đoạn máy | H nặng | NT xuất ra |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | *Cô tịch* (giữ) | Đáy, ngoài dòng thời gian | 9 | Hết nhiên liệu | H5, H3, H4 | — |
| 1 | *Đèn vàng* (ngoài phạm vi) | Hiện tại | — | — | — | — |
| 2 | *Cái đinh* | Lớp 1 → 2 | 1 | Đầu vào: chế độ | H3, H7 | NT-01; NT-24 (mầm); NT-26 (mới) |
| 3 | *Tinh vân* | Lớp 3 | 1 → 2 | Đầu vào: thứ mình yêu | H2, H3 | NT-02 |
| 4 | *Ruột phích* | Lớp 4 → 5 | 2 | Bộ chuyển đổi lắp xong | H3, H7 | NT-03, NT-04, NT-24 |
| 5 | *Tờ nháp* | Lớp 6 | 3 | Động cơ nổ: cái tôi lành | H3, H4 | NT-05, NT-21; NT-25 (mầm) |
| 6 | *Hai nửa* | Lớp 7 | 3 | Thắng mà không có gì đến; mắt người ngoài đổi | H9, H1, H4 | NT-06, NT-10; NT-27 (mới) |
| 7 | *Tủ kính* | Lớp 8 | 4 | Nhiên liệu lần đầu; khóa chặt hơn | H5, H3, H7 | NT-07 |
| 8 | *Ước mơ của em* | Lớp 9 | 4 → mép 5 | Hệ thống phủ nhận hoàn chỉnh | H3, H4, H6 | NT-22, NT-08, NT-09 |

**Kéo theo:** chương đại học (quãng 3) thành ch.9; summit và mọi chương mạch chính sau đó dời theo. Interlude *Hồng phấn* (POV Nhi) đứng sau ch.8.

**Tên chương:** đồ vật, đúng luật mạch chính. *Cái đinh*: cái roi mây treo trên cái đinh sau cửa bếp, có mặt từ trang đầu. *Hai nửa*: hai nửa cây roi đặt song song trên mâm như đôi đũa.

### 1.2 Hai NT mới `[đề xuất]`

| NT | Niềm tin | Sinh ở | Tiêu thụ |
| --- | --- | --- | --- |
| NT-26 | **Muốn biết thì tự học; hỏi là bị mắng** | Ch.2 (xe đạp), ch.3, ch.4 | Anh thành người chỉ cho người khác mà mình chưa từng có: giáo án Tin (*Phẫn uất*), dạy Nhi, quân sư cho Phong, trả lời Khôi K72. Nối H9: "người mạnh nhất sân là người làm bốn người kia mạnh lên" |
| NT-27 | **Yếu thì bị đánh mà không ai thương; mạnh lên thì người ta sợ** | Ch.6 | H9 trên trang lần đầu. Tiêu thụ ở *Tủi hổ* (cô bạn mập mờ sợ), GĐ2 (bị coi là đáng sợ, đáng ghét) |

### 1.3 Khung hiện tại: đêm thứ Bảy và một ngày Chủ nhật

Khung soạn bài phát biểu summit. Ngày theo luật dời mốc, đã kiểm bằng code: T7 5/10/2024, CN 6/10/2024; summit T7 12/10/2024.

| Ch. | Giờ khung | Tác nhân giác quan (§2.5 lớp B) | Đóng khung |
| --- | --- | --- | --- |
| 2 | T7 5/10, gần nửa đêm | Cái móc áo gõ vào cái đinh trên tường phòng trọ | Gõ câu xã giao, xóa |
| 3 | CN 6/10, 6 giờ sáng | Tiếng kẻng xe rác | Xách rác xuống bốn tầng; bảy mươi hai bậc |
| 4 | CN, 9 giờ sáng | Nhóm đề tài đổ lỗi; ấm siêu tốc kêu *tách* | **Khối R9** "sướng" → lõi phủ nhận → xóa → "Em xin cảm ơn gia đình đã luôn là chỗ dựa cho em." |
| 5 | CN, 3 giờ chiều | Ảnh tờ nháp gạch chéo của Khôi K72 | Trả lời Khôi; gõ "Năm lớp sáu, em…", xóa |
| 6 | CN, gần 7 giờ tối, quán bún chả đầu ngõ | Bàn bên: một ông bố đập đũa xuống mâm, cái bát nảy lên | Không quay sang; ăn hết; về |
| 7 | CN, 8 giờ tối | Cuộc gọi của mạ; mùi lạc rang từ quán dưới ngõ | **Khối R9** "Hắn có gọi về lần mô mô" → lõi phủ nhận → xóa |
| 8 | CN, gần nửa đêm | Tin nhắn áo sơ mi trắng, bỏ khuyên tai | *Câu hỏi có thể gặp*: tám câu hỏi, bảy câu trả lời; "Ba năm cấp ba, em…" xóa; tháo Casio |

Cung R9 ở khung: ch.2 câu xã giao bị xóa (nhẹ) → ch.4 lần đầu cơn hằn → ch.7 đỉnh → ch.8 không còn cơn hằn, chỉ còn barem và một ô trống.

### 1.4 Ba sợi chạy xuyên bảy chương

**Sợi chế độ (R8, TB-2).** Bạo lực là một lịch, không phải tai nạn. Mỗi chương có **một dòng sổ năm**: *Năm lớp hai, cái roi rời cái đinh mười chín lần. Anh đếm.* Con số đổi theo năm và có lý do kèm (điểm, làm vỡ, nói leo, khóc khi bị đánh). Cảnh đòn đầy đủ chỉ ở ch.3, ch.4, ch.6; các năm khác chỉ có dòng sổ. Đây là cách nói "cả tuổi thơ là đòn roi" mà không biến chương thành chuỗi cảnh đánh.

| Ch. | Dòng sổ năm (số là đề xuất) |
| --- | --- |
| 2 | Lớp một: mười một. Lớp hai: mười chín |
| 3 | Lớp ba: hai mươi ba, một lần bằng thắt lưng |
| 4 | Lớp bốn: mười bốn. Lớp năm: chín |
| 5 | Lớp sáu: bốn. Lần nào cũng vì cãi |
| 6 | Lớp bảy: một. Cây roi gãy ở lần ấy |
| 7, 8 | Không còn dòng sổ. Cái đinh trống |

**Sợi điệp khúc người ngoài (H3).** Người ngoài nói "sướng" ở mỗi dịp, mỗi chương nhiều nhất một lần, mỗi lần một người khác. Đỉnh là câu của bác gái ngay sau trận roi; sau đó điệp khúc đổi chiều.

| Ch. | Ai | Câu (đề xuất) |
| --- | --- | --- |
| 2 | Cô Hoa, Tết | "[[ht: Thằng ni sướng, Tết nhất bánh trái đủ cả. \|\| Thằng này sướng, Tết nhất bánh trái đủ cả.]]" |
| 3 | Cô giáo lớp ba | "Nhà em có điều kiện mà chữ như gà bới." |
| 4 | Bác gái, ở cổng, vừa chứng kiến trận roi | "[[ht: Nhà mi sướng rứa còn chi nữa. \|\| Nhà cháu sướng thế còn gì nữa.]]" |
| 5 | Mẹ của một bạn cùng lớp học thêm | "Con nhà có điều kiện, học thêm cả chục chỗ, giỏi là phải." |
| 6 | **Đổi chiều.** Cô Hoa nói với con mình, đủ to cho anh nghe | "[[ht: Tránh xa thằng nớ ra. Hắn dữ lắm. \|\| Tránh xa thằng đó ra. Nó dữ lắm.]]" |
| 7 | Bác Hùng, bình luận Facebook | "Con bác năm ngoái giải tỉnh rồi đó, cháu cố lên." |

**Sợi cái gối (TB-14, TB-15, TB-16).**

| Ch. | Cái gối | Cuộc cãi |
| --- | --- | --- |
| 2 | Lần đầu ôm. Gối nói: *Mười một lần. Con ngã mười một lần mà vẫn đứng dậy.* | Chưa có |
| 3 | Cắn, rồi ôm. Gối nói: *Mười hai ngày. Con đọc được mười hai ngày.* | Chưa có |
| 4 | Gối kê dưới ngực sau roi: *Bảy cái. Con nói thật mà.* Đêm Nam được xoa đầu: anh hỏi *Nếu con giỏi như anh Nam thì…*, gối không trả lời | Chưa có |
| 5 | Vẫn ôm; gối không nói nữa | Bắt đầu: *Chắc là quen tay* |
| 6 | Kéo vào ngực, không nhận là đang ôm | Im |
| 7 | Cắn; vỏ gối, bẫy chuột; **đêm được khen thông minh thì không tìm gối** | Lý luận hóa: cột sống |
| 8 | Không có cảnh gối (lớp 9 là kiệt, im) | — |
| 0 | Ôm, chờ, *Mi nói đi* | Sập |

## 2. Luật chung cho đợt viết

- **Register theo ô** (QK.T × MĐ): R6 nền; R8 tối đa ba mảnh mỗi chương (dòng sổ năm tính là một mảnh); R9 chỉ ở khung ch.4, ch.7; ít nhất một mảnh ấm thật mỗi chương.
- **Thiết bị bắt buộc:** TB-1, 2, 5 (lớp 8–9), 13, 14, 15 (cài), 16 (bậc 1); khoảnh khắc ba linh kiện.
- **Hệ giác quan** (§2.5):
  - ký ức đau bật vào khung qua một tác nhân, thành mảnh vụn, không mốc thời gian;
  - ký ức ấm qua mùi hoặc ánh sáng ở xa, có thời gian, nơi chốn;
  - mỗi đỉnh đau có một chi tiết lóe;
  - đêm khóc dùng khuôn tràn;
  - luật đủ: R9 chỉ đứng sau khi R8 đặt đủ sự việc.
- **Luật khóa (TB-1):** không người lớn nào nói với Thuyên một câu thuộc bộ chịu đựng. Bộ ấy chỉ cái gối dùng.
- **Không phán xét bố mẹ; người gây đau thấy mình tử tế.** Mỗi chương có ít nhất một hành vi thương bằng vật mà phương trình không đếm được (xe đạp mới, xương cá, phần cơm dưới lồng bàn, chai nước ấm, Casio).
- **Chuyển dạng theo tuổi:** ch.2–4 cảm xúc tràn ra cơ thể, đoán nguyên nhân kiểu trẻ con; ch.5–8 lý luận hóa, dò → lật sai; mỗi chương nhiều nhất một chuỗi đi đến "Vì vậy".
- **Ranh an toàn:** Thuyên dưới 18 tuổi suốt quãng này. Khuôn tràn chỉ dùng phần cấu trúc và chi tiết của chính cơn khóc. Cảnh đòn giữ R8: khoảng cách xa, không thẩm mỹ hóa vết thương.
- **Hà Tĩnh:** thoại người lớn bọc `[[ht: … || …]]`; nhờ người Hà Tĩnh đọc lại.
- **Không phụ thuộc năm (Q-049):** không tình tiết nào neo vào sự kiện có thật gắn năm (bỏ đợt nghỉ dịch, trận V-League). Mốc năm trong lời kể để `[[CẦN CHỐT: năm]]` đến khi Q-049 chốt.

## 3. Từng chương

Mã tình tiết `QT-xx`. Nhãn: **(mới)** tình tiết mới; **(giữ)** lấy từ kho, có thể viết lại giọng; **(đổi)** giữ lõi, đổi sự việc.

### Ch.0 · *Cô tịch*

- **Ngày:** CN 27/7/2025 (luật dời mốc; chờ Q-004 nếu ngày gãy đổi). **Register:** R7 đáy sâu nhất, khuôn tràn. **Độ dài:** khoảng 2.000 chữ.
- **Giữ:** nước máy ấm; tin nhắn *Rang khong nghe may*; Jägermeister; tấm thiệp; video summit; thuốc lá; đèn vàng nhấp nháy; sáu giờ nước nguội; đèn chuyển vàng, một chiếc xe bóp phanh.
- **Đổi:**
  1. Mười một mail viết như sổ cái: đếm, không bình.
  2. "Từ nhỏ em đã…" thành chuỗi sổ, mỗi dòng là lời hứa với một chương: *ngã xe mười một lần. Xóa. / đếm đúng mười một cái bánh chưng. Xóa. / nói thật về một cái phích. Xóa. / bẻ một cây roi. Xóa.*
  3. Tin nhắn cho mạ: gõ "Mạ ơi con", xóa từng chữ cái từ phải sang trái.
  4. Một giờ sáng, khuôn tràn: hòn bi trong cổ → *Giá mà lúc này có ai—* → "Không. Không có ai cả. Không cần." → tràn → kéo cái gối vào ngực, bấu đến trắng đốt tay → *Mi nói đi. Mười một lần. Mười hai ngày. Bảy cái. Mi nói đi.* → gối im.
  5. Cắt câu đúc kết "'Cả đời' ngắn hơn anh tưởng".
- **Khoảnh khắc ba linh kiện:** thiếu (mười một mail, *đã có người*) · cần (ôm gối, "Mi nói đi") · phủ nhận sập ("Không cần", bị cơ thể lật ngay sau đó).

### Ch.2 · *Cái đinh* (lớp 1 → 2)

- **Nấc 1 · H3, H7 · giai đoạn máy: đầu vào.** Khung T7 5/10, gần nửa đêm. **Độ dài:** khoảng 2.400 chữ.
- **Tình tiết:**
  1. **QT-01 Khung mở (đổi):** mail thầy Bình, ba dòng tiểu sử "không dòng nào sai" (giữ). Tác nhân mới: anh treo áo khoác lên cái đinh trên tường phòng trọ, cái móc gõ vào đinh một tiếng → mảnh vụn không mốc thời gian: *Cái đinh sau cửa bếp. Cái roi mây. Bụi trắng ở mắt mây.*
  2. **QT-02 Kiểm kê nhà (mới, R8):** mở quá khứ bằng kiểm kê: ti vi, tủ lạnh, tủ kính dưới bàn thờ, xe máy, cái roi mây trên cái đinh. *Nhà đủ cả.* Rồi luật nhà, như một bảng tính đứa trẻ tự lập: điểm dưới bảy, một roi mỗi điểm thiếu; làm vỡ đồ, năm roi; nói leo, ba roi; khóc khi đang bị đánh, thêm. Đứa trẻ học chế độ như học cửu chương. Dòng sổ năm: *Lớp một: mười một. Lớp hai: mười chín.*
  3. **QT-03 Vô dụng (đổi, R6 + sổ mắng R8):** chữ xấu, cô xé trang bắt viết lại; hát lạc; đá bóng "cột điện"; quét nhà tính đường ngắn nhất đến lúc mạ về vẫn chưa quét. Sổ mắng một tuần: "ngu" bốn lần, "ăn hại" hai lần, "lì" một lần; tuần sau mười một; tuần sau nữa anh thôi đếm, vì đếm không làm con số nhỏ đi.
  4. **QT-04 Xe đạp (mới; NT-26; R6, TB-2):** bố mua chiếc xe đạp mới, dựng giữa sân: "[[ht: Tự đi. || Tự đi.]]" Không ai giữ yên. Anh ngã mười một lần, đếm. Lần thứ mười hai xe trầy một vệt sơn. Bố chửi vì vết trầy trên xe, không nhìn đầu gối. Tối, khi cả nhà xem thời sự, anh dắt xe ra ngõ, tự đi được một vòng, không ai thấy. Thương bằng vật (chiếc xe mới) đứng sát lời chửi; cây thước đo vết trầy, không đo đầu gối (H3).
  5. **QT-05 Tết, bánh chưng (giữ; NT-01):** rửa lá dong theo đường tắt rồi phải rửa lại; mười một cái; "Người lớn nói thì nghe!"; cả phòng cười; lẻn vào đếm lại, vệt lạt đỏ; "Lần sau, anh vẫn đếm. Anh đếm trong đầu." Cái bánh thứ mười hai đã sang nhà bác Hùng. Điệp khúc người ngoài lần một: cô Hoa, "Thằng ni sướng, Tết nhất bánh trái đủ cả."
  6. **QT-06 Tủ kính (giữ; NT-24 mầm):** tờ *tiên tiến*; tờ của chị họ đẩy vào trong; "Có tờ mới thì ra."
  7. **QT-07 Đêm đầu ôm gối (mới; khuôn tràn, TB-14, TB-15 cài):** đêm sau ngày xe đạp. Đầu gối rát, chăn cọ vào. Khóc, cắn gối cho không thành tiếng; hết nấc thì ôm gối vào ngực, áp mặt vào chỗ khô. Gối nói, giọng giống mạ mà nhỏ hơn, chậm hơn: *Mười một lần. Con ngã mười một lần mà vẫn đứng dậy.*
  8. **QT-08 Sao Hôm (giữ, mảnh ấm; R6, lớp B):** hè lớp hai về quê nội; bảy cây số; bà nội kể chuyện học đèn dầu (mùi khói đèn dầu); đêm mất điện trên bờ ruộng, tiếng ếch, chấm sáng; "Về muộn là ông nội đánh cho." Có thời gian, nơi chốn. Cây roi đi qua ba thế hệ, và đứa trẻ nghe nó như nghe bố khoe (H3: cây thước của thế hệ trước).
  9. **QT-09 Khung đóng (giữ):** gõ câu xã giao, bôi đen, xóa.
- **Khoảnh khắc ba linh kiện:** thiếu (chế độ; vết trầy được đo, đầu gối không) · cần (gối nói lần đầu) · chưa có cái tôi; mầm: "đếm trong đầu", tự đi xe một mình.
- **Bỏ khỏi kho:** đoạn hộp bút sắt và ba tờ pơ-luya chuyển sang ch.3.

### Ch.3 · *Tinh vân* (lớp 3)

- **Nấc 1 → 2 · H2, H3 · giai đoạn máy: đầu vào, thứ mình yêu.** Khung CN 6/10, 6 giờ sáng. **Độ dài:** khoảng 2.400 chữ.
- **Tình tiết:**
  1. **QT-10 Khung mở (đổi):** không ngủ được; hộp bút sắt in siêu nhân, ba tờ pơ-luya tinh vân con cua lệch một cái càng (giữ).
  2. **QT-11 Cuốn sách mười hai ngày (giữ):** ba buổi chiều trước tủ kính hiệu sách; kế hoạch que kem; ngôi sao đã chết mà ánh sáng còn đang bay tới; đồ tinh vân ba lần; lá bàng khô ở trang lỗ đen.
  3. **QT-12 Ba lần xin người nghe (mới; NT-26, NT-02):** anh kể chuyện ngôi sao đã chết cho ba người, mỗi người một câu gạt.
     - Mạ, đang nấu cơm: "[[ht: Học bài chưa? || Học bài chưa?]]"
     - Cô giáo, sau giờ: "Em lo học cho chữ đẹp đã. Nhà em có điều kiện mà chữ như gà bới." (điệp khúc người ngoài lần hai)
     - Bố, đang xem thời sự: không quay sang.
     Không ai hỏi tiếp. Anh thôi kể.
  4. **QT-13 Thắt lưng (đổi, R8):** bố về sớm, thủng săm, dắt bộ, không có tiếng xe; cuốn sách mở trên bàn; "Thi có ra không?"; "Bọ có đọc mô mà biết không ra."; bố rút thắt lưng mất một giây, khóa sắt; một, hai, ba, đến ba thì cái đau đến nhanh hơn những con số; đếm tiếp để có việc; chín; mắt để trên cái vòng xoáy tím, nó vẫn tím (chi tiết lóe). Câu kết là một dòng sổ sách. Dòng sổ năm: *Lớp ba: hai mươi ba. Một lần bằng thắt lưng.*
  5. **QT-14 Xe rác (giữ, R6):** kẻng; mạ xách bao tải ra cổng; nắm song cửa sổ sắt gỉ; "Chạy xuống. Lấy lại. Bây giờ."; chân không đi; chữ "mai".
  6. **QT-15 Đêm khóc (giữ, khuôn tràn):** nước mũi, giọt lăn, ngực co, cắn gối, ướt lan bằng bàn tay. Hết nấc: ôm gối, áp mặt vào chỗ khô; gối nói: *Mười hai ngày. Con đọc được mười hai ngày.* Tinh vân sau mí mắt không ướt. Rút đoạn "Mất rồi mà vẫn còn nhìn thấy thì có phải là mất chưa" còn một câu.
  7. **QT-16 Bể nước (giữ):** nước bể tháng hai lạnh buốt đến tận răng; đi học như mọi ngày; "Không ai hỏi gì cả."
  8. **QT-17 Khung đóng (đổi):** kẻng xe rác ở đầu ngõ Xuân Thủy (tác nhân) → mảnh vụn: *Keng. Keng. Cái bao lăn một vòng.* → anh buộc túi rác, xách xuống bốn tầng, đưa chị lao công; xe đi; lên lại, đếm bậc, bảy mươi hai.
- **Khoảnh khắc ba linh kiện:** thiếu (ba lần xin người nghe; thắt lưng) · cần (gối nói) · chưa có cái tôi.
- **Mảnh ấm:** cuốn sách trong mười hai ngày.

### Ch.4 · *Ruột phích* (lớp 4 → 5)

- **Nấc 2 · H3, H7 · giai đoạn máy: bộ chuyển đổi lắp xong.** Khung CN, 9 giờ sáng. **Độ dài:** khoảng 2.700 chữ (dày nhất quãng).
- **Tình tiết:**
  1. **QT-18 Khung mở (giữ):** nhóm đề tài đổ lỗi cho module của anh; anh lặng lẽ sửa phần của Đức; "chắc đêm qua server lag"; "ừ". NT-03 ở hiện tại.
  2. **QT-19 Cái cốc thứ nhất (giữ):** thí nghiệm lén, giấu, không ai biết.
  3. **QT-20 Cái phích (giữ, R8):** người cầm roi là mạ; nằm sấp trước mặt bác Thành, bác gái, thằng Bo; năm cộng hai; chi tiết lóe là mảnh ruột phích dưới chân tủ bát; "Lì như cục đất."
  4. **QT-21 "Nhà mi sướng" (mới, R8):** bác gái nói ở cổng lúc ra về, vừa chứng kiến trận roi. Kiểm kê: nhà có ti vi, có tủ lạnh, có cá kho, có cái roi mây trên cái đinh. "Cảm ơn bác đi." Thuyên cảm ơn bác. Điệp khúc người ngoài lần ba, đỉnh.
  5. **QT-22 Đêm sau roi:** nằm sấp, gối kê dưới ngực; dò → lật sai *Nói ra mới bị* (rút gọn); gối nói: *Bảy cái. Con nói thật mà.*
  6. **QT-23 Mạ khen anh Nam (mới; 1.4b; NT-24 kết tinh):** bác Hùng dắt anh Nam sang, anh Nam cầm giấy khen gấp đôi; mạ đọc, cười cao hơn một nấc, xoa đầu anh Nam hai cái, khen một câu anh Nam nghe được. Anh đứng cạnh tủ kính, vở Văn bảy điểm trong cặp, đếm cái xoa đầu. *Chắc tại anh Nam giỏi.* Cái bánh chưng thứ mười hai cũng sang nhà ấy. Không phán xét mạ.
  7. **QT-24 Hỏi gối (mới; TB-16 bậc 1):** đêm ấy không khóc. Ôm gối: *Nếu con giỏi như anh Nam thì…* Gối không trả lời. Khớp nối quan trọng nhất của cỗ máy: cái tôi sinh ra từ một câu hỏi gửi cái gối.
  8. **QT-25 Xương cá (giữ, mảnh ấm; NT-04):** mạ gỡ xương cá đối kho vào bát anh. *Chắc mạ tiện tay.*
  9. **QT-26 "Văn mà bảy"; xé ba trang tàu vũ trụ (giữ).**
  10. **QT-27 Bài toán không ai chỉ (mới; NT-26):** lớp năm, một bài Toán anh không làm ra; hỏi bố: "[[ht: Hỏi chi, tự nghĩ. || Hỏi gì, tự nghĩ.]]"; mạ đăng ký học thêm nhà thầy Thịnh "cho bằng người ta". Dòng sổ năm: *Lớp bốn: mười bốn. Lớp năm: chín.*
  11. **QT-28 Khung đóng (đổi):** ấm siêu tốc kêu *tách* → *Tách. Nước sôi. Mảnh bạc dưới chân tủ bát. Một. Hai.* → mở file bài phát biểu, gõ **khối R9** "sướng" (lõi phủ nhận: "Mà con có thiếu gì đâu. Con có đề tài cấp quốc gia, có bài nói mười phút, có ba dòng tiểu sử không dòng nào sai.") → bôi đen, xóa → "Em xin cảm ơn gia đình đã luôn là chỗ dựa cho em." → đặt cốc thủy tinh xuống, lấy cốc sứ.
- **Khoảnh khắc ba linh kiện:** thiếu (bảy roi; bác gái nói "sướng"; anh Nam được xoa đầu hai cái) · cần (gối nói; hỏi gối) · phương trình kết tinh ("chắc tại anh Nam giỏi").

### Ch.5 · *Tờ nháp* (lớp 6)

- **Nấc 3 · H3, H4 · giai đoạn máy: động cơ nổ, cái tôi lành.** Khung CN, 3 giờ chiều. **Độ dài:** khoảng 2.300 chữ.
- **Tình tiết:**
  1. **QT-29 Khung mở (giữ):** ảnh tờ nháp gạch chéo của Khôi K72; "Cách ấy đúng. Gọn hơn lời giải trong file đáp án."
  2. **QT-30 Cảnh 0, tờ nháp gạch chéo (giữ; TB-13):** tổng n số lẻ; hình vuông và chữ L; gáy nóng (dấu cái tôi lành: nhìn bài); "Chưa ai từng bảo anh rằng cái anh nghĩ ra là đúng"; bảy đường gạch; "Dạ… em không biết làm ạ."
  3. **QT-31 Thầy Thịnh vẽ chữ L lên bảng (giữ):** đúng mà không ai biết là của mình; lật: "Không phải mình sai. Là mình gạch trước khi ai kịp bảo mình sai."
  4. **QT-32 Hai tờ nháp (giữ; NT-05, NT-21):** tờ của mình, tờ nộp đủ "Ta có"; barem đầu tiên; cái cân.
  5. **QT-33 Cảnh 1, khai sinh cái tôi lành (mới; 1.6; TB-13, TB-3, TB-6):** ở trường, cô Toán cầm bài ngắn nhất lớp lên: "Cả lớp xem bạn Thuyên giải." Cùng loại giấy kẻ ô với cảnh 0, lần này không gạch. Anh nhìn bài mình trên tay cô trước, rồi mới nhìn lớp. Tai nóng, tay run; đêm ấy nhớ từng chữ cô nói. Liều đầu kéo giãn.
  6. **QT-34 Cùng tuần, ở nhà (mới; áp suất chênh lệch):** bài kiểm tra Văn bảy điểm; "Văn mà bảy." Không ai hỏi bài Toán. Lời kể đặt hai câu cạnh nhau: câu của cô ở trường, câu của mạ ở nhà. Điệp khúc người ngoài lần bốn: mẹ một bạn học thêm, "Con nhà có điều kiện, học thêm cả chục chỗ, giỏi là phải."
  7. **QT-35 Gối, cuộc cãi bắt đầu (NT-25 mầm):** vẫn ôm gối; *Chắc là quen tay.* Gối không nói nữa; anh cũng thôi chờ nó nói. Dòng sổ năm: *Lớp sáu: bốn. Lần nào cũng vì cãi.*
  8. **QT-36 Cãi thành phản xạ (giữ, rút gọn):** "Đầu gối thì mạ nói chi hắn cũng gật"; luồng nóng lên vành tai; lưỡi tê như liếm cục pin; máy tính tắt đúng chín giờ, bật lại mười giờ; các môn học thuộc trôi như cái lá trên mặt bể.
  9. **QT-37 Khung đóng (giữ):** trả lời Khôi: "đúng là đúng em. k cần giống ai / cách của em còn gọn hơn cách của a / lần sau đừng gạch. để nguyên, sai thì a bảo"; gõ "Năm lớp sáu, em…", xóa. Anh cho Khôi đúng câu anh chưa từng được nghe, bằng bộ kết quả; NT-26 lộn thành việc anh làm cho người khác.
- **Khoảnh khắc ba linh kiện:** thiếu (đúng mà không ai biết là của mình; "Văn mà bảy" cùng tuần với lời khen ở trường) · cần (gối) · cái tôi lành sinh ra và lần phủ nhận đầu.
- **Không cảnh đòn.** Mảnh ấm: cảnh 1.

### Ch.6 · *Hai nửa* (lớp 7)

- **Nấc 3 · H9, H1, H4 · giai đoạn máy: thắng mà không có gì đến; mắt người ngoài đổi chiều.** Khung CN, gần 7 giờ tối, quán bún chả. **Độ dài:** khoảng 2.500 chữ.
- **Tình tiết:**
  1. **QT-38 Khung mở (mới):** ăn một mình; bàn bên một ông bố đập đũa xuống mâm, cái bát nảy lên, thằng bé ngồi im. Anh không quay sang. Mảnh vụn: *Bát nước mắm nảy lên. Vệt nâu. Ai dạy mi—* Cắt. Chi tiết gieo cho GĐ2: người đọc sẽ nhớ cảnh này khi chính anh nói "Sướng thế mà còn sai à?".
  2. **QT-39 Bài chín điểm, trận cãi, bẻ roi (giữ gần nguyên; NT-06, NT-10):** Lâm bảy rưỡi; "Cá không ăn muối"; "Tau là bọ mi!"; dự báo thời tiết 36 độ; bố lấy roi khỏi cái đinh, bụi trắng ở mắt mây; anh cầm đầu roi, bố buông, anh bẻ; hai nửa song song như đôi đũa; bố ra sân; anh ăn hết cơm nguội; sáng hôm sau bếp có mùi mây cháy. Dòng sổ năm: *Lớp bảy: một. Cây roi gãy ở lần ấy.*
  3. **QT-40 Ba ngày (giữ, mảnh ấm):** mạ vẫn để phần cơm dưới lồng bàn, cá kho đông mỡ trắng; anh ăn hết, rửa bát của mình; ngày thứ tư "Xuống ăn cơm". "Chỉ có cái đinh sau cửa bếp là trống."
  4. **QT-41 Mắt người ngoài đổi chiều (mới; H9; NT-27):** mạ kể chuyện bẻ roi ở chợ. Trong một tuần, cách người ta nói về anh đổi hẳn: "hỗn", "dữ", "mắt hắn dữ". Cô Hoa kéo con mình lại, nói đủ to cho anh nghe: "Tránh xa thằng nớ ra. Hắn dữ lắm." Anh vẫn là đứa trẻ bàn cuối, vẫn chữ xấu, chỉ cao hơn một cái đầu. Sổ: *Bảy năm, không ai nói câu nào về những trận roi. Một tuần, cả xóm nói về một cây roi gãy.* Không bình. Đây là câu gốc H9 trên trang lần đầu: người ta bắt nạt một thứ yếu đuối, rồi kinh hãi nó khi nó mạnh lên.
  5. **QT-42 Đêm bẻ roi (đổi, gọn khoảng 40%):** nằm ngửa được; vệt đỏ mảnh trong lòng bàn tay. Sổ: *Chín. Cao nhất lớp. Bảy rưỡi thì được khen. / Một cây roi, hai nửa. Một cái đinh trống.* Một cụm dò → lật duy nhất: chỗ trống cạnh con mười ("Cái chỗ trống ấy, mình đi bao nhiêu cũng không đến"). Nằm chờ cái nóng của người thắng, không có gì đến. Kéo gối vào ngực, không nhận là đang ôm. *Câu nào cũng có lỗ. Kể cả câu của mình.*
  6. **QT-43 Khung đóng:** ăn hết bát bún; bàn bên đã về; trả tiền; về. Không bình.
- **Khoảnh khắc ba linh kiện:** thiếu (chín mà bị chửi; cả xóm gọi là dữ) · cần (gối, không nhận) · cái tôi thắng mà không có gì đến.
- **Tùy chọn (cần tác giả gật):** **QT-44 Hạt mầm khí thải.** Một buổi, trong lớp, anh bóc lời giải sai của Lâm bằng một câu sắc trước cả lớp; Lâm cúi đầu; cái nóng ở vành tai giống hệt lúc câu vặn trúng ở mâm cơm, và trong một giây anh thấy nhẹ (liều sớm nhất của thuốc giảm đau, mầm H9 phía tối). Người kể không bình. Tác giả đã làm mềm phần cấp 3 (bỏ "thị uy"), nên dòng này để tác giả quyết.

### Ch.7 · *Tủ kính* (lớp 8)

- **Nấc 4 · H5, H3, H7 · giai đoạn máy: nhiên liệu lần đầu; khóa chặt hơn.** Khung CN, 8 giờ tối. **Độ dài:** khoảng 2.700 chữ.
- **Tình tiết:**
  1. **QT-45 Khung mở (giữ):** cuộc gọi bốn phút mười hai giây; "Mạ gửi cho bác Hùng"; "Hắn có gọi về lần mô mô."
  2. **QT-46 Khối R9 (đổi):** ngay sau cuộc gọi; giọng quê bật lại lúc gõ; lõi phủ nhận ("Con không cần ai hỏi. Con có giải huyện, có bốn mươi bảy lượt thích, có…"); bôi đen, xóa; "Em xin cảm ơn bố mẹ đã luôn dõi theo em." Luật đủ: khối đứng sau chuỗi sự việc của ch.2–6.
  3. **QT-47 Nhà nguội (giữ):** thời sự nói thay ba người; cái muôi treo lên cái đinh rồi tháo xuống; bát canh nguội từ ngoài vào trong.
  4. **QT-48 Giải huyện, học ít (mới; thang bằng chứng):** học ít mà vẫn có giải; thầy cô bảo thông minh; anh sướng. **Đêm ấy anh không tìm gối.** Thân biết trước (§2.5 lớp C): đêm ấy không có hòn bi trong cổ. Lời kể đặt hai con số cạnh nhau, không bình.
  5. **QT-49 Anh Nam đối chứng (mới):** giỗ ông, cả họ ở nhà bác Hùng; bác Hùng khen anh Nam một câu, anh Nam không ngẩng khỏi điện thoại. Lời khen với anh Nam như thời tiết.
  6. **QT-50 Ô trống (đổi; thay đợt nghỉ dịch):** hè lớp tám, ba tháng không có lịch; video vũ trụ tiếng Anh, *Nebula*; "Ở nhà ăn rồi nằm"; thứ Năm không có gì để chấm, chân rung; tự chép đề, tự chấm, khoanh vòng tròn; *Ô trống là chỗ mình hỏng.*
  7. **QT-51 Bóng đá với bố, đĩa lạc (đổi, mảnh ấm; lớp B):** một tối hè, bố xem bóng đá, đĩa lạc giữa bàn; anh ngồi mép ghế; bố đẩy đĩa lạc sang một chút, mắt vẫn nhìn tivi; hai vỏ lạc trong túi quần đến sáng. Không neo trận có thật.
  8. **QT-52 Giấy khen, bốn mươi bảy lượt thích (giữ; NT-07):** mạ xếp ra ngoài cùng tủ kính, tờ chị họ lùi vào; bác Hùng bình luận (điệp khúc người ngoài lần sáu); "Lên chín thi chuyên mới biết"; câu vặn nuốt xuống như viên thuốc không có nước; đứng trước tủ kính chờ, "Không có gì đến." Payoff của "Có tờ mới thì ra" (ch.2).
  9. **QT-53 Vỏ gối (giữ từ 05a; R8 tự phản, TB-5):** vết răng; mạ bảo nhà có chuột; bảy đêm có bẫy; "Cả nhà ba người, một cái gối, bảy đêm có bẫy, không ai biết." Từ đêm thứ tám, cắn vào ruột bông, chỗ không ai thấy.
  10. **QT-54 Đêm khóc (giữ, khuôn tràn, lý luận hóa):** năm mươi lượt thích; tìm lỗi như trong bài làm; tràn; hít bốn, thở sáu; vai không được rung. Lời cãi: ôm gối là vì nằm nghiêng cho thẳng cột sống. "Nếu vũ trụ đang to ra thì nó to ra vào cái gì." Sáng: bể nước; "Rửa mặt chi mà lâu rứa." "Dạ, nóng ạ."
  11. **QT-55 Khung đóng (giữ):** đọc chữ *diễn giả*, chờ; không có gì đến. Mùi lạc rang từ quán dưới ngõ, để chương khép bằng một mảnh ấm có thời gian và nơi chốn.
- **Khoảnh khắc ba linh kiện:** thiếu (47 lượt thích, không ai hỏi) · cần (vỏ gối, bẫy chuột) · phủ nhận lý luận hóa (cột sống) và liều đầu của thuốc (đêm không tìm gối).
- **Nếu vượt độ dài:** rút QT-50.

### Ch.8 · *Ước mơ của em* (lớp 9)

- **Nấc 4 → mép 5 · H3, H4, H6 · giai đoạn máy: hệ thống phủ nhận hoàn chỉnh.** Khung CN, gần nửa đêm. **Độ dài:** khoảng 2.600 chữ.
- **Tình tiết:**
  1. **QT-56 Khung mở (giữ):** tin nhắn áo sơ mi trắng, bỏ khuyên tai; cái áo sơ mi mạ là hai lần sáng thi chuyên.
  2. **QT-57 Barem Văn (giữ).**
  3. **QT-58 Bài văn *Ước mơ của em*, 6,5 (giữ nguyên bài văn):** ngòi bút dừng ở tinh vân trong xe rác (mảnh vụn, không mốc thời gian). Bài văn là minh chứng đầu tiên anh mạnh: trần trụi, thực tế, lập luận chặt.
  4. **QT-59 Họp phụ huynh, "cục đất" (giữ; NT-22):** thấy trước cả trận; im vì kiệt mà anh gọi là kiểm soát; *Mình vốn là đất.* "Cục đất" vang từ ch.4: lì đòn thành ù lì.
  5. **QT-60 Phiếu khảo sát (đổi; NT-08; NT-14 mầm dự đoán):** đường link cô gửi vào nhóm Zalo của lớp; trùm chăn; trả lời thật để thử người chấm; "Cảm ơn em đã phản hồi."; ba tuần không ai gọi; "Chắc ai cũng thế."; xóa lịch sử, đặt điện thoại đúng góc nghiêng. Lần duy nhất anh nói thật nhu cầu, với một cái phiếu.
  6. **QT-61 Phiếu thi chuyên (giữ; NT-09):** "Có rứa mới bằng con nhà người ta"; anh để bố mẹ tin đó là ý của họ.
  7. **QT-62 Ôn thi (đổi theo hướng học ít):** mỗi tối học hai tiếng, xong thì xem video vũ trụ.
  8. **QT-63 Ngày thi, ngày kết quả (giữ):** bố chở đi, chai nước ấm trong cốp; F5 mười một lần, anh đếm; đỗ thứ tư; mạ đi thẳng ra cổng gọi với sang nhà bác Hùng, cười cao hơn một nấc; trong ngực có cánh cửa sổ mở ra. Thầy Thịnh gặp mạ ở chợ: "[[ht: Thằng ni thông minh, học ít mà đỗ cao. || Thằng này thông minh, học ít mà đỗ cao.]]"
  9. **QT-64 Casio (giữ):** dây rộng, bố mua theo cổ tay của bố; định xuống nói cảm ơn, quay vào; ngủ với nó trên tay.
  10. **QT-65 Khung đóng (đổi):** *Câu hỏi có thể gặp*, có thêm câu *Kỷ niệm tuổi thơ đáng nhớ nhất của em là gì.* Gõ "Năm lớp…", xóa, chuyển xuống câu dưới. Mười hai giờ rưỡi: tám câu hỏi, bảy câu trả lời. Gõ được "Năm lớp chín, em đỗ vào lớp chuyên Toán của tỉnh." không xóa. Gõ "Ba năm cấp ba, em…", xóa (dấu lỗ hổng, luật QK.T 2). Tháo Casio; dây vẫn rộng.
- **Khoảnh khắc ba linh kiện:** thiếu ("cục đất"; phiếu không ai đọc) · cần (nói thật với một cái phiếu) · phủ nhận thành hệ thống: barem cho mọi thứ; ô trống.
- **Không R9, không cảnh khóc.**

## 4. Bảng kiểm cả đợt

| Ch. | R8 | R9 | Gối | Điệp khúc người ngoài | Mảnh ấm | Khuôn tràn | TB chính |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | mail | — | ôm, "Mi nói đi" | — | — | có | 2, 15 (nhắc), 16 (dạng sổ) |
| 2 | kiểm kê, luật nhà, sổ mắng | — | nói lần đầu | cô Hoa | Sao Hôm | có | 2, 14, 15 |
| 3 | thắt lưng | — | nói *Mười hai ngày* | cô giáo | cuốn sách | có | 2, 14, 15 |
| 4 | phích, "nhà mi sướng" | khung | nói *Bảy cái*; được hỏi | bác gái (đỉnh) | xương cá | — | 2, 14, 16 |
| 5 | dòng sổ năm | — | "chắc là quen tay" | mẹ bạn học thêm | cảnh 1 | — | 3, 6, 13 |
| 6 | sổ đêm bẻ roi | — | ôm, không nhận | đổi chiều: "dữ" | ba ngày | — | 2, 3 |
| 7 | vỏ gối | khung | cắn; cột sống; đêm không tìm gối | bác Hùng | đĩa lạc | có | 5, 6, 3 |
| 8 | — | — | — | — | Casio | — | 1, 2 |

**Đếm motif:** câu gối nói tổng cộng ba lần (ch.2, ch.3, ch.4); "Không có gì đến" tối đa một lần mỗi chương ở ch.6, ch.7; "bể nước" ở ch.3, ch.7 và ch.0; dòng sổ năm ở ch.2–6, mỗi lần một cú pháp khác.

**Ngân sách chữ:** bảy chương khoảng 17.600 chữ, ch.0 khoảng 2.000. Vượt mức 16.000 của rules cũ cho phần quá khứ; phần lab vẫn phải dài hơn (rules, *Tỷ lệ dung lượng*). Chờ Q-034 đến Q-036 nếu cần chốt cứng.

## 5. Ảnh hưởng ra ngoài quãng 1

- **`thuyen.md` §1:** viết lại bảng neo theo mã QT-; đánh dấu các dòng `[trang]` cũ là `[thay bởi plan bản 2]` khi tác giả duyệt.
- **NT-26, NT-27:** thêm vào `thuyen.md` §4 và `qua-khu/README.md`.
- **`thuyen-co-may.md` §6:** khoảnh khắc ba linh kiện theo số chương mới.
- **Đánh số lại:** chương đại học thành ch.9; `_archive/nguon-v2/danh-sach-chuong-mo-dau.md` và mọi chỗ trích số chương cũ.
- **Interlude quãng 2:** *Tủi hổ* tiêu thụ NT-27 (cô bạn mập mờ sợ anh). GĐ2: QT-38 (ông bố ở quán) và QT-41 (cả xóm gọi là dữ) là hai vang cho cảnh áp chế.

## 6. Quy trình

1. Tác giả duyệt plan, hai NT mới và QT-44 (tùy chọn).
2. Q-049 (năm): plan không phụ thuộc, nhưng cần chốt trước khi viết dòng mốc năm.
3. **Phản biện độc lập cho plan** (bắt buộc với mức SSS).
4. Viết theo `den-vang-pipeline`, qua cổng văn phong. Đợt 1: ch.0, ch.2, ch.3, ch.4 (nặng giọng nhất). Đợt 2: ch.5 đến ch.8.
5. Sau khi chốt: cập nhật các file ở mục 5.

## 7. Câu hỏi cho tác giả

1. Duyệt bảy chương, hai tên mới *Cái đinh*, *Hai nửa*?
2. Duyệt NT-26 (tự học, hỏi là bị mắng) và NT-27 (yếu thì bị đánh, mạnh thì bị sợ)?
3. QT-44 (hạt mầm khí thải ở lớp 7): dùng hay bỏ?
4. Số trong dòng sổ năm (11, 19, 23, 14, 9, 4, 1): giữ mức này, hay nặng hơn?
