---
id: PROP-036
kind: proposal
status: proposed
updated: 2026-12-05
by: PAST
aliases: ["past-t-q1-don-vi-ke", "Q1 theo đơn vị kể"]
touches: ["[[PAST.T.Q1]]", "[[PAST.T.Q2]]", "[[PAST.T-009]]", "[[B.thuyen-029]]"]
sources:
  - "tác giả 5/12: \"đề xuất các node cụm của q1 và event nhỏ trong đấy sử dụng trạng thái nền. có thể thiết kế event cụ thể nếu cần thiết, chẳng hạn như event cho pivot\""
  - "[[PROP-033]] bản 2 (đơn vị kể, `Seed`, `GEN.form`, `GEN.montage`, `GEN.link`; proposed)"
  - "[[PAST.T.Q1]] mục `baseline` (tác giả duyệt 5/12) và các trao đổi 5/12: gộp nền mầm non → hết lớp 2; giữ em ra đời; bơ, coi thường, một chút lợi dụng; trẻ con lợi dụng theo cái muốn trước mắt; không có tiền tiêu vặt, bánh kẹo thì có; pivot là [[B.thuyen-029]] ở lớp 7 ([[PAST]] R5 sửa 5/12)"
  - "[[PROP-032]] bản 3 (lá lớp 2, lớp 1, ràng buộc K1–K13); [[PROP-034]], [[PROP-003]] (chất liệu)"
---
# PROP-036 · Q1 theo đơn vị kể: hai node cụm, bảy event cụ thể, và event pivot

## summary

Dựng [[PAST.T.Q1]] theo mô hình đơn vị kể của [[PROP-033]]: **hai node cụm** (mảnh mờ, kể tuyến tính) và **bảy event cụ thể** ngang hàng với chúng, cộng **event pivot** ở đầu [[PAST.T.Q2]] (lớp 7). Không ghi file nào; đề xuất chờ [[PROP-033]] và tác giả.

| Đơn vị | Loại | Khoảng | Chốt | Góp mảnh |
| --- | --- | --- | --- | --- |
| `PAST.T.Q1.NEN` · *Thằng bé cột điện* | cụm | 2007 → hè 2012 | [[B.thuyen-038]] (`ngo-nhan` sớm, chặng mầm) | 029, 024, 030, C7 |
| `PAST.T.Q1-001` · *Cái cổng* | cụ thể | 11/2010 | [[B.thuyen-001]] (`origin`) | C7 |
| `PAST.T.Q1-002` · *Bánh thứ mười hai* | cụ thể | Tết 2012 | [[B.thuyen-001]] (upgrade: lời không có giá) | 024 |
| `PAST.T.Q1-003` · *Giỏ cam* | cụ thể | 3–6/2012 | [[B.thuyen-001]] (upgrade: nhà có thì không được đau) | 038, 029 |
| `PAST.T.Q1.KIN` · *Hộp bút sắt* | cụm | 9/2012 → 5/2015 | không chốt; nuôi các event lớp 3–5 | 002, 004, 024, 030, 029, C7 |
| `PAST.T.Q1-004` · *Mười hai ngày* | cụ thể | 1–3/2013 | [[B.thuyen-002]] | 024 |
| `PAST.T.Q1-005` · *Mi nói đi* | cụ thể | 12/2013 | [[B.thuyen-033]] (`origin`) | [[B.thuyen-004]] |
| `PAST.T.Q1-006` · *Bản kiểm điểm* | cụ thể | 3–5/2014 | [[B.thuyen-033]] (upgrade: chỗ đứng) | 038, 029 |
| `PAST.T.Q1-007` · *Có tờ mới thì ra* | cụ thể | 1–6/2015 | [[B.thuyen-024]] | 030 |
| `PAST.T.Q2-…` · *Cây roi gãy* (pivot) | cụ thể | lớp 7 | [[B.thuyen-029]] (`ngo-nhan`, `locked 28/10`) | — |

**Sợi chính chạy qua Q1:** [[B.thuyen-029]] không chốt ở Q1, nhưng năm đơn vị Q1 góp mảnh cho nó (nhường mà vẫn đau). Pivot ở lớp 7 nhặt các mảnh ấy qua một tay cầm của `NEN`: *thằng bé đứng tựa cột điện*. Đây là chỗ mô hình nhiều-nhiều chạy thật: Q1 kể *thằng bé ấy là ai*, pivot trả lời bằng câu "ghét thằng bé cột điện" đã có trong lá [[PAST.T-009]].

## options

| Cách chia cụm | Được | Mất | Chọn |
| --- | --- | --- | --- |
| A. Một cụm nền (mầm non → lớp 2), lớp 3–5 toàn event cụ thể | Ít node | Lớp 3–5 chỉ còn biến cố; mất đời sống thường ngày giữa các biến cố, và mất chỗ gieo 029, 004 | không |
| **B. Hai cụm: `NEN` (nền) và `KIN` (đời sống hai lớp, lớp 3–5)** | Mỗi quãng có nền; mảnh của 029 rải đều tới pivot | Thêm một node | **có** |
| C. Ba cụm, mỗi chặng niềm tin một cụm | Đều | Cụm thành vỏ bọc của event cụ thể, trùng việc | không |

## recommendation

Định dạng theo [[PROP-033]]: mảnh có `span` và `belief-out (piece)`; đơn vị đỉnh có `handles`, `link`. Ràng buộc lớp 1 là K1–K13 của [[PROP-032]], cộng **K14** (đề xuất 5/12): anh không có tiền ăn sáng, tiền tiêu vặt; tiền chỉ có lì xì mẹ cất hộ; thứ trẻ con lấy của anh là bánh kẹo, đồ biếu.

### `PAST.T.Q1.NEN` · *Thằng bé cột điện* (cụm, 2007 → hè 2012)

- **arc:** từ một đứa trẻ người ta chỉ biết là "con ông này bà kia", tới một đứa trẻ tự đứng ở mép mọi cuộc chơi, kể cả cuộc chơi diễn ra trên sân nhà mình.
- **belief-out:** [[B.thuyen-038]] `(new, ngo-nhan)` ở dạng mầm: *người ta tìm đến cái vỏ, không tìm đến mình* (file `proposed`; hiện `age` ghi lớp 6–8, cần dời mầm xuống, câu 4). Các mảnh góp `(piece)` cho [[B.thuyen-029]], [[B.thuyen-024]], [[B.thuyen-030]], C7.
- **handles:** *cái cột điện đầu ngõ* (chỗ anh đứng nhìn bọn trẻ xóm chơi; đề xuất một file `OBJ` mới), *cái điều khiển không còn xe* (`OBJ` mới).
- **style:** `REG.hoi-tuong`; kể lặp ("thường", "có lần", "năm nào cũng"; gap `lib/`, [[PROP-033]] §7). **voice:** cảm xúc tràn ra cơ thể, đoán nguyên nhân kiểu trẻ con.

| # | span | Mảnh | Sắc thái | piece |
| --- | --- | --- | --- | --- |
| N1 | mầm non | Cô hỏi một câu; anh nghĩ lâu quá, cô hỏi bạn khác. Cô bảo mẹ: "Cháu ngoan, mỗi tội hơi chậm." | nhãn | 029 (chậm vì nghĩ quá nhiều) |
| N2 | mầm non | Giờ chơi, anh đứng ở mép tấm thảm nghĩ câu xin vào chơi; nghĩ xong thì chuông đã reo | bơ | C7 |
| N3 | mầm non → lớp 1 | Người lớn gặp anh: "Con ông … đó à?", rồi quay sang nói với mẹ chuyện của bố. Chưa ai hỏi tên anh | vỏ | 038 |
| N4 | 2009 | Khánh ra đời. Anh đòi mẹ bế, bị bảo "lớn rồi mà còn đòi" | mất chỗ | C7 |
| N5 | ở nhà, thường | Bố mẹ tiếp khách. Anh ngồi ở bậc cầu thang tự kể chuyện cho mình, tự đóng cả hai vai | mộng tưởng | (mầm cái gối) |
| N6 | lớp 1–2, chiều | Bọn trẻ xóm chơi ở bãi đất đầu ngõ. Anh đứng tựa cột điện nhìn; có hôm được gọi vào đứng gôn, có hôm không ai gọi | bơ | 029 (đứng nhìn là nhường chỗ), **tay cầm** |
| N7 | Tết 2011 | Nhà được biếu chiếc xe điều khiển. Bọn trẻ xóm kéo sang, chuyền điều khiển cho nhau, không chuyền cho anh. Xe gãy bánh, cả bọn về; mẹ: "Đồ người ta biếu mà để hỏng." Anh cất cái điều khiển vào ngăn kéo | lợi dụng nhẹ, bơ, coi thường | 038, 029 (đưa thì được ở trong đám; vẫn mất) |
| N8 | lớp 1–2 | Mẹ nói điện thoại với bác, khen điểm của chị họ. Anh ở phòng bên nghe hết | so sánh | 024, 030 |
| N9 | lớp 1–2 | Đứa lanh lẹ nhất lớp trả lời, cả lớp cười. Anh nhắc lại câu ấy trong đầu, tập nói nhanh như nó | ngưỡng mộ | 024 |

- **link · must:** cảnh hiện tại có người tìm đến anh vì thứ anh có (chức, tiền, điểm, sản phẩm), và anh thấy điều đó mà không nói ra.
- **link · must-not:** anh không kể chuyện hồi nhỏ của mình như một nạn nhân; người lớn trong cụm không ác (hướng 19).
- **tell-by:** trước event pivot ở lớp 7 (tay cầm cột điện phải có trước câu "ghét thằng bé cột điện"); nếu pivot kể sau GĐ2 thì theo hạn mặc định của Q1, hết P1.

### `PAST.T.Q1.KIN` · *Hộp bút sắt* (cụm, 9/2012 → 5/2015)

- **arc:** sau cuốn sách, anh sống hai lớp: ngoài là đứa ngoan, trung bình khá, biết nhường; trong là bầu trời giấu trong hộp bút và những cuộc nói chuyện với cái gối.
- **belief-out:** không chốt. Mảnh góp `(piece)` cho [[B.thuyen-002]], [[B.thuyen-004]], [[B.thuyen-024]], [[B.thuyen-030]], [[B.thuyen-029]], C7. Cụm này là nền nối các event lớp 3–5, nên `GEN.montage` gọi với `lock` rỗng (slot `none`).
- **handles:** *hộp bút sắt có ba tờ pơ-luya* ([[OBJ-002]]); *cái gối* (đề xuất `OBJ` mới, nối [[FN.thuyen.cai-goi]] về sau).

| # | span | Mảnh | Sắc thái | piece |
| --- | --- | --- | --- | --- |
| K1 | sau 3/2013, thường | Đêm, anh lấy ba tờ pơ-luya trong hộp bút ra soi dưới đèn bàn, rồi cất lại dưới lớp bút chì | giấu | 002 |
| K2 | lớp 3–5, thường | Anh nằm ôm gối, hỏi gối những câu không hỏi ai được; gối không trả lời | mộng tưởng | C7 |
| K3 | lớp 3–5 | Khánh làm đổ, làm hỏng; người lớn bảo "em còn nhỏ". Anh dọn | nhường | 029, 004 |
| K4 | lớp 3–5, mâm cơm | Chuyện ở mâm là anh Nam, giải huyện, giấy khen. Anh ăn nhanh cho xong | so sánh | 024, 030 |
| K5 | lớp 3–5 | Mẹ gắp cho anh miếng ngon nhất, cùng lúc hỏi điểm. Anh trả lời câu hỏi, không nhìn miếng ăn | tử tế không nhận | 004 (`seen: khong`) |
| K6 | lớp 4–5 | Chia nhóm, đứa lanh lẹ nhận phần trình bày; anh làm phần viết, tên anh đứng cuối tờ | nhường, coi thường | 029, 038 |

- **link · must:** anh giữ một thứ mình yêu ở chỗ kín, hoặc trình nó dưới một công dụng; một người thân làm việc tử tế bằng vật mà anh thấy việc, không nhận.
- **link · must-not:** K7, K12 (trước GĐ2 anh không công khai say mê vũ trụ mà không có câu che); không lộ K10.
- **tell-by:** hết P1.

### Event cụ thể

Mỗi event theo `GEN.form` ([[PROP-033]] §3): `lens` = [[FN.thuyen.lang-kinh]]; `move` là cách anh chọn (trước pivot: nhường); slot `Call | Misfire` cho thất bại hợp lệ. Câu chữ niềm tin `locked` giữ nguyên; chỗ cần sửa câu chữ ghi rõ.

| Event | pressure → read → act → cost | Chốt | piece | handles | link · must |
| --- | --- | --- | --- | --- | --- |
| **Q1-001** *Cái cổng* (11/2010) | Lớp 1, khóc ở trường về; anh xin "Mẹ ôm con" (lần đầu thử với tới, R5) → bị đẩy ra cổng: khóc thì ở ngoài → anh thôi khóc thành tiếng | 001 `origin` (`locked 28/11`) | C7 | cái cổng | anh giữ cảm xúc trong, không xin |
| **Q1-002** *Bánh thứ mười hai* (Tết 2012) | Anh đếm đúng mười hai cái bánh; bố đã mang một cái sang nhà bác Hùng; anh nói số đúng (read đúng, thiếu dữ kiện) → "nói điêu" → anh đếm trong đầu từ đó | 001 upgrade: lời không có giá | 024 (tủ kính, tờ *tiên tiến* bị đẩy vào trong) | tủ kính | anh giữ ý trong đầu thay vì nói để được hiểu |
| **Q1-003** *Giỏ cam* (3–6/2012) | Cường và đám bạn lục cặp lấy bánh kẹo đồ biếu: "nhà mi lắm kẹo" (K14); anh nghĩ câu trả lời quá lâu (`Misfire`: chậm) → anh kể với người lớn, có cái cặp bị lục làm bằng chứng → giỏ cam, Cường bị bố đánh, cái mương | 001 upgrade: kêu thì roi quay về mình nặng hơn; nhà có thì không được đau (câu chữ `locked`, trình trước khi ghi) | 038, 029 | giỏ cam | anh không báo người có quyền về cái đau của mình, và đã tính giá của việc báo |
| **Q1-004** *Mười hai ngày* (1–3/2013) | Ông kỹ sư bảo anh photo cuốn sách ([[OBJ-002]]); mười hai ngày; kể ba người, không ai nghe; xe bố thủng săm (`Misfire`: sai do thiếu dữ kiện) → bố: "Thi có ra không?" → anh tự tay đưa bản photo ra xe rác, giữ ba tờ pơ-luya | 002 | 024 (thước "thi có ra không") | hộp bút sắt, ngôi sao đã chết | nối đã cố định: cảnh nhận lab (tác giả 5/12) |
| **Q1-005** *Mi nói đi* (12/2013) | Khánh làm vỡ phích; mẹ: "Mi nói đi, ai làm vỡ?" → anh chỉ mảnh ruột phích dưới chân em (read: bằng chứng không nói điêu; thiếu dữ kiện: mẹ đã thấy, K10) → năm roi cộng ba roi; sáng ra vốc nước bể tháng mười hai; tối mẹ gỡ khúc giữa con cá | 033 `origin` (câu chữ `locked` dùng "lẽ phải", đổi theo [[LAW.truth.thuyen]] C1 khi tác giả duyệt) | 004 (`seen: khong`, không câu kết) | "Mi nói đi"; cái bể nước; khúc cá | anh được mời nói thật và chọn không nói, hoặc chỉ nói khi đã tính được giá |
| **Q1-006** *Bản kiểm điểm* (3–5/2014) | Lớp trưởng (con cô hiệu phó) chép bài, bị cô bắt, chối hoảng, đổ cho anh vì anh là đứa dễ đổ nhất (coi thường; trẻ con chối theo phản xạ) → anh đưa tờ nháp có cách giải riêng (sự thật có bằng chứng) → cô tin lớp trưởng; học bạ ghi anh "gian lận"; bản kiểm điểm mẹ ký không đọc → anh gấp làm tư, nộp đúng hạn | 033 upgrade: chỗ đứng nặng hơn sự thật | 038, 029 | tờ giấy có chữ ký của mẹ | anh có sự thật mà để người có chỗ đứng giữ phần được nhận, như một nước đi |
| **Q1-007** *Có tờ mới thì ra* (1–6/2015) | Ba năm không có tờ mới (K3); anh tự luyện Violympic ở phòng máy của trường giờ ra chơi (K14; không ra net) → vào vòng huyện; mẹ: "thi trên máy là chơi game"; Nam được khen ở mâm → đọc ra thước; lá số ([[OBJ-001]]) "văn tinh" → học Văn, tờ học sinh giỏi lên hàng ngoài tủ kính; anh đếm trong đầu các bài Toán còn nhớ | 024 | 030 | hàng ngoài cùng tủ kính | anh đưa người chấm đúng thứ họ công nhận, giữ phần thật cho mình |

`caused-by` giữa event Q1 chỉ giữ một cạnh: Q1-007 → Q1-002 (via [[B.thuyen-024]], câu "Có tờ mới thì ra"). Còn lại theo lớp 1.

### Event pivot · *Cây roi gãy* (lớp 7, đầu [[PAST.T.Q2]])

Thay thân lá [[PAST.T-009]] (agreed; giữ chất liệu: bài chín điểm, cãi đến cùng, bẻ roi, sổ hai cột, ghét thằng bé cột điện). Đặt ở Q2 vì lớp 7 thuộc quãng *Lên*; nó là điểm chốt của các mảnh 029 rải từ Q1.

```go
form(ctx /* lớp 7, REG.hoi-tuong */, b029, lens=FN.thuyen.lang-kinh, move=<chọn cái đau>, pressure=bài chín điểm,
     obj=cây roi, pieces=[B.thuyen-038 (piece)])
```

| Nhịp | Nội dung | Operator |
| --- | --- | --- |
| 1. Nhường lần cuối | Bài kiểm tra Toán chín điểm; cô chấm sai một câu anh làm đúng. Anh tính: cãi cô thì không được gì, như mọi lần. Anh không cãi. Đứa ngồi cạnh cãi, được cô cộng điểm | `Call(lens)` → `Call(nhường)` |
| 2. Vẫn đau | Về nhà, chín điểm vẫn bị phạt theo luật nhà. Anh nói sự thật: cô chấm sai. "Còn cãi." Thêm roi | `Misfire`: anh tưởng sự thật đổi được giá (thiếu dữ kiện: luật nhà không cân sự thật) |
| 3. Chọn cái đau | Anh cãi tiếp, đến cùng; số roi tăng theo từng câu. Khi cây roi giơ lên lần nữa, anh giật lấy và bẻ gãy. Trận đòn sau đó nặng hơn, và anh biết trước như thế | `Call(chọn cái đau)` |
| 4. Kết luận (đêm) | Anh kẻ một trang sổ làm hai cột. Anh nhớ ra thằng bé đứng tựa cột điện đầu ngõ, đứng nhìn, đưa điều khiển, đứng gôn, nhường, và vẫn bị đánh. Anh ghét nó. *Yếu là có tội. Thằng bé ấy không có gì để người ta sợ, nên người ta đánh.* | `Recur(cột điện)` → `Turn(029, ngo-nhan)` |

- **belief-out:** [[B.thuyen-029]] `(new, ngo-nhan)` (câu chữ `locked 28/10`, giữ nguyên); [[B.thuyen-038]] `(piece)`.
- **pre:** các mảnh 029 của `NEN`, `KIN`, Q1-003, Q1-006 có trong lớp 1 trước lớp 7; tay cầm *cột điện* đã kể trước pivot trong thứ tự kể (hoặc pivot khai móc).
- **post:** người đọc thấy pivot là kết luận của những lần nhường đã kể, không cần ai nói ra; nhịp 3 là lựa chọn, không phải nổi nóng (R5); cái giá của lựa chọn hiện trên trang.
- **handles:** cây roi gãy (đã có trong lá cũ); sổ hai cột.
- **Ràng buộc:** nhịp 2 phải khớp luật nhà K1 (số roi theo điểm và theo "cãi"); nếu tác giả bỏ K1 cùng chương *Sợ* thì đặt lại luật nhà ở [[FAM.T]] trước khi viết.

### Kiểm (bằng đọc)

- **`done-when` của Q1:** 001, 002, 033, 024 đều có điểm chốt trong Q1; 004 là mảnh (`seen: khong`, đúng bản chất niềm tin); 038 có mầm ở `NEN`; 029 có mảnh ở năm đơn vị, chốt ở pivot.
- **R5:** trước pivot, mọi `move` là nhường sau khi tính (N6, N7, K3, K6, Q1-003, Q1-005, Q1-006); thất bại hợp lệ là `Misfire` (Q1-003 chậm; Q1-004, Q1-005 sai do thiếu dữ kiện).
- **Trẻ con lợi dụng:** N7 (xe), Q1-003 (bánh kẹo), Q1-006 (chối theo phản xạ): động cơ trước mắt; phần nặng do người lớn.
- **Hướng 19:** người lớn bận, không ác; không lời bào chữa trên trang.
- **ch.0:** giữ "Mi nói đi", bể nước tháng mười hai, mười hai ngày, tám tuổi, ngôi sao đã chết.

## impact

- **Sau khi duyệt (và sau [[PROP-033]]):** hai node `PAST.T.Q1.NEN`, `PAST.T.Q1.KIN` kèm 15 mảnh; bảy event `PAST.T.Q1-001`…`007`; thân mới cho [[PAST.T-009]] (hoặc chuyển nó sang `PAST.T.Q2`); ba `OBJ` mới (cột điện, cái điều khiển, cái gối); mục `baseline` của [[PAST.T.Q1]] chuyển vào `NEN`.
- **File `locked` cần trình câu chữ:** [[B.thuyen-001]] (hai chặng nâng cấp), [[B.thuyen-033]] (đổi chữ theo [[LAW.truth.thuyen]] C1); [[B.thuyen-038]] (`proposed`, dời mầm).
- **Ràng buộc mới:** K14.
- **Gap:** một `FN` cho "nhường" (cách chọn trước pivot, tắt ở lớp 7) để `GEN.form` có `move`; TEC kể lặp.
- **Bỏ:** [[PROP-032]] lớp 2 (sáu lá) được thay bằng bảng này; *Sợ*, *Tiếc nuối* theo quyền xóa 5/12.

## questions

1. Chia hai cụm `NEN` và `KIN`? Tên hai cụm?
2. `KIN` không chốt niềm tin nào (chỉ làm nền): giữ thế, hay cho nó chốt [[B.thuyen-004]] qua K3, K5?
3. Pivot: nhịp 1 (nhường cô lần cuối, đứa ngồi cạnh cãi thì được) có đúng ý tác giả? Pivot giữ id [[PAST.T-009]] hay chuyển sang `PAST.T.Q2`?
4. [[B.thuyen-038]]: dời mầm xuống `NEN` (mầm non → lớp 2), giữ `ngo-nhan` chính ở lớp 6–8?
5. Q1-006 theo phương án (b) (lớp trưởng chép rồi đổ cho anh) thay cho "cho xem bài"?
6. K14 (không tiền tiêu vặt) và Violympic ở phòng máy trường?
