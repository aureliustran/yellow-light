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
  - "tác giả 5/12 (bản 2): \"q1 chỉ có 4 event/cụm. Có thể thể hiện nhiều niềm tin trong 1 event/cụm\""
  - "[[PROP-033]] bản 2 (đơn vị kể, `Seed`, `GEN.form`, `GEN.montage`, `GEN.link`; proposed)"
  - "[[PAST.T.Q1]] mục `baseline` (tác giả duyệt 5/12) và các trao đổi 5/12: gộp nền mầm non → hết lớp 2; giữ em ra đời; bơ, coi thường, một chút lợi dụng; trẻ con lợi dụng theo cái muốn trước mắt; không có tiền tiêu vặt, bánh kẹo thì có; pivot là [[B.thuyen-029]] ở lớp 7 ([[PAST]] R5 sửa 5/12)"
  - "[[PROP-032]] bản 3 (lá lớp 2, lớp 1, ràng buộc K1–K13); [[PROP-034]], [[PROP-003]] (chất liệu)"
---
# PROP-036 · Q1 trong bốn đơn vị kể, và event pivot

## summary

Bản 2. [[PAST.T.Q1]] chỉ có **bốn đơn vị đỉnh**: hai node cụm và hai event cụ thể. Mỗi đơn vị chốt hoặc góp mảnh cho nhiều niềm tin. Bảy event cụ thể của bản 1 được gộp: năm cái thành mảnh hoặc cảnh kết trong cụm; hai cái còn lại vẫn là event cụ thể vì ch.0 và cảnh nhận lab đã cố định chúng. Event pivot ở đầu [[PAST.T.Q2]] (lớp 7) giữ nguyên. Chưa ghi file node hay event nào; đề xuất chờ [[PROP-033]] và tác giả.

| # | Đơn vị | Loại | Khoảng | Chốt | Góp mảnh |
| --- | --- | --- | --- | --- | --- |
| 1 | `PAST.T.Q1.NEN` · *Thằng bé cột điện* | cụm, kết bằng cảnh *Giỏ cam* | 2007 → 6/2012 | [[B.thuyen-001]] (`origin` và hai chặng nâng cấp), [[B.thuyen-038]] (mầm) | 029, 024, 030, C7 |
| 2 | `PAST.T.Q1-001` · *Mười hai ngày* | cụ thể | 1–3/2013 | [[B.thuyen-002]] | 024, 001 |
| 3 | `PAST.T.Q1-002` · *Mi nói đi* | cụ thể | 12/2013 | [[B.thuyen-033]] (`origin`) | 004, 029 |
| 4 | `PAST.T.Q1.KIN` · *Hộp bút sắt* | cụm, kết bằng cảnh *Có tờ mới thì ra* | 3/2013 → 6/2015 | [[B.thuyen-033]] (nâng cấp: chỗ đứng), [[B.thuyen-024]] | 002, 004, 030, 029, 038, C7 |
| — | `PAST.T.Q2-…` · *Cây roi gãy* (pivot) | cụ thể | lớp 7 | [[B.thuyen-029]] (`ngo-nhan`, `locked 28/10`) | 038 |

**Ma trận niềm tin × đơn vị** (● chốt, ○ mảnh):

| Niềm tin | NEN | Q1-001 | Q1-002 | KIN | pivot |
| --- | --- | --- | --- | --- | --- |
| 001 | ●●● | ○ | | | |
| 002 | | ● | | ○ | |
| 033 | | | ● | ● | |
| 024 | ○ | ○ | | ● | |
| 004 | | | ○ | ○ | |
| 030 | ○ | | | ○ | |
| 038 | ● (mầm) | | | ○ | ○ |
| 029 | ○ | | ○ | ○ | ● |
| C7 | ○ | | | ○ | |

**Sợi chính:** [[B.thuyen-029]] không chốt ở Q1. Ba trong bốn đơn vị góp mảnh cho nó, cùng một ý: nhường mà vẫn đau. Pivot ở lớp 7 nhặt các mảnh ấy qua tay cầm *thằng bé đứng tựa cột điện* của `NEN`, và trả lời bằng câu "ghét thằng bé cột điện" đã có trong lá [[PAST.T-009]].

## options

| Cách gộp về bốn | Được | Mất | Chọn |
| --- | --- | --- | --- |
| **A. Hai cụm, mỗi cụm kết bằng một cảnh chốt; *Mười hai ngày* và *Mi nói đi* là event cụ thể** | Hai event cụ thể là hai cái ch.0 đã cố định chi tiết (mười hai ngày, tám tuổi, ngôi sao đã chết; "Mi nói đi", bể nước tháng mười hai); cảnh kết cụm dùng đúng slot `Turn` của `GEN.montage` | *Cái cổng* và *Bánh thứ mười hai* thành mảnh, ngắn hơn bản 1; `GEN.montage` phải cho `Turn` ở một mảnh giữa cụm (xem impact) | **có** |
| B. *Giỏ cam* là event cụ thể, *Mi nói đi* thành mảnh của `KIN` | Lớp 1–2 có một cảnh dày | "Mi nói đi" là `origin` của 033 và có nhiều chi tiết ch.0 phải giữ; làm mảnh thì chật | không |
| C. Ba cụm và một event (*Mười hai ngày*) | Ít event cụ thể nhất | Hai `origin` (001, 033) đều thành mảnh; cụm thành vỏ bọc của các cảnh chốt | không |

## recommendation

Định dạng theo [[PROP-033]]: mảnh có `span` và `belief-out (piece)`; đơn vị đỉnh có `handles`, `link`. Một đơn vị chốt nhiều niềm tin thì mục `link` tách theo từng niềm tin (impact). Ràng buộc lớp 1 là K1–K13 của [[PROP-032]], cộng **K14** (đề xuất 5/12): anh không có tiền ăn sáng, tiền tiêu vặt; tiền chỉ có lì xì mẹ cất hộ; thứ trẻ con lấy của anh là bánh kẹo, đồ biếu.

### 1 · `PAST.T.Q1.NEN` · *Thằng bé cột điện* (cụm, 2007 → 6/2012)

- **arc:** từ một đứa trẻ người ta chỉ biết là "con ông này bà kia", tới một đứa trẻ tự đứng ở mép mọi cuộc chơi, giữ cảm xúc trong, đếm trong đầu, và không kêu.
- **belief-out:** [[B.thuyen-001]] `(new)` ở N5, `(upgrade)` ở N9 và cảnh kết; [[B.thuyen-038]] `(new, ngo-nhan)` ở dạng mầm (file `proposed`; `age` hiện ghi lớp 6–8, câu 4). Mảnh `(piece)` cho [[B.thuyen-029]], [[B.thuyen-024]], [[B.thuyen-030]], C7.
- **handles:** *cái cột điện đầu ngõ* (`OBJ` mới), *cái điều khiển không còn xe* (`OBJ` mới), *cái cổng*, *giỏ cam*.
- **style:** `REG.hoi-tuong`; kể lặp ("thường", "có lần", "năm nào cũng"; gap `lib/`, [[PROP-033]] §7). **voice:** cảm xúc tràn ra cơ thể, đoán nguyên nhân kiểu trẻ con.

| # | span | Mảnh | Sắc thái | belief-out |
| --- | --- | --- | --- | --- |
| N1 | mầm non | Cô hỏi một câu; anh nghĩ lâu quá, cô hỏi bạn khác. Cô bảo mẹ: "Cháu ngoan, mỗi tội hơi chậm." | nhãn | 029 (piece: chậm vì nghĩ quá nhiều) |
| N2 | mầm non | Giờ chơi, anh đứng ở mép tấm thảm nghĩ câu xin vào chơi; nghĩ xong thì chuông đã reo | bơ | C7 (piece) |
| N3 | mầm non → lớp 1 | Người lớn gặp anh: "Con ông … đó à?", rồi quay sang nói với mẹ chuyện của bố. Chưa ai hỏi tên anh | vỏ | 038 (piece) |
| N4 | 2009 | Khánh ra đời. Anh đòi mẹ bế, bị bảo "lớn rồi mà còn đòi" | mất chỗ | C7 (piece) |
| N5 | 11/2010 | Lớp 1, khóc ở trường về; anh xin "Mẹ ôm con" (lần đầu thử với tới, R5). Mẹ đẩy anh ra cổng: khóc thì đứng ngoài. Anh thôi khóc thành tiếng | chốt | **001 (new)** (`origin`, `locked 28/11`) |
| N6 | lớp 1–2, chiều | Bọn trẻ xóm chơi ở bãi đất đầu ngõ. Anh đứng tựa cột điện nhìn; có hôm được gọi vào đứng gôn, có hôm không ai gọi | bơ | 029 (piece: đứng nhìn là nhường chỗ), **tay cầm** |
| N7 | Tết 2011 | Nhà được biếu chiếc xe điều khiển. Bọn trẻ xóm kéo sang, chuyền điều khiển cho nhau, không chuyền cho anh. Xe gãy bánh, cả bọn về; mẹ: "Đồ người ta biếu mà để hỏng." Anh cất cái điều khiển vào ngăn kéo | lợi dụng nhẹ, bơ, coi thường | 038, 029 (piece: đưa thì được ở trong đám; vẫn mất) |
| N8 | lớp 1–2 | Mẹ nói điện thoại với bác, khen điểm của chị họ. Anh ở phòng bên nghe hết | so sánh | 024, 030 (piece) |
| N9 | Tết 2012 | Anh đếm đúng mười hai cái bánh; bố đã mang một cái sang nhà bác Hùng. Anh nói số đúng, bị bảo "nói điêu". Từ đó anh đếm trong đầu | chốt | **001 (upgrade: lời không có giá)**; 024 (piece: tủ kính) |
| **kết** | 3–6/2012 | *Giỏ cam.* Cường và đám bạn lục cặp lấy bánh kẹo đồ biếu: "nhà mi lắm kẹo" (K14). Anh nghĩ câu trả lời quá lâu (`Misfire`: chậm), rồi kể với người lớn, có cái cặp bị lục làm bằng chứng. Giỏ cam mang sang nhà Cường; Cường bị bố đánh; cái mương | cảnh chốt (ngắn đến trung bình) | **001 (upgrade: kêu thì roi quay về mình nặng hơn; nhà có thì không được đau)**, câu chữ `locked`, trình trước khi ghi; 038, 029 (piece) |

Bỏ so với bản 1: N5 cũ (bậc cầu thang tự kể chuyện; mầm cái gối đã có ở K2) và N9 cũ (tập nói như đứa lanh lẹ; 024 đã có ở N8, N9), để cụm giữ độ dài ngắn đến trung bình.

**link** (mỗi niềm tin chốt một dòng):

| Niềm tin | must | must-not | tell-by |
| --- | --- | --- | --- |
| 001 | anh giữ cảm xúc trong, không xin; hoặc không báo người có quyền về cái đau của mình, và đã tính giá của việc báo | anh không kể chuyện hồi nhỏ như một nạn nhân; người lớn trong cụm không ác (hướng 19) | hết P1 |
| 038 | có người tìm đến anh vì thứ anh có (chức, tiền, điểm, sản phẩm), và anh thấy điều đó mà không nói ra | như trên | trước pivot lớp 7 (tay cầm cột điện phải có trước câu "ghét thằng bé cột điện"); nếu pivot kể sau GĐ2 thì hết P1 |

### 2 · `PAST.T.Q1-001` · *Mười hai ngày* (cụ thể, 1–3/2013)

```go
form(ctx /* tám tuổi, REG.hoi-tuong */, b002, lens=FN.thuyen.lang-kinh, move=<nhường>,
     pressure=ông kỹ sư bảo photo cuốn sách, obj=OBJ-002, pieces=[B.thuyen-024, B.thuyen-001])
```

Ông kỹ sư bảo anh photo cuốn sách ([[OBJ-002]]); mười hai ngày. Anh kể với ba người, không ai nghe (001 piece: lời không có giá, lần này về thứ anh yêu). Xe bố thủng săm (`Misfire`: sai do thiếu dữ kiện). Bố: "Thi có ra không?" (024 piece: cái thước). Anh tự tay đưa bản photo ra xe rác, giữ ba tờ pơ-luya.

- **belief-out:** [[B.thuyen-002]] `(new)`; 024, 001 `(piece)`.
- **handles:** hộp bút sắt, ngôi sao đã chết.
- **link · must:** đã cố định, cảnh nhận lab (tác giả 5/12).

### 3 · `PAST.T.Q1-002` · *Mi nói đi* (cụ thể, 12/2013)

```go
form(ctx /* lớp 3 */, b033, lens=FN.thuyen.lang-kinh, move=<nói khi được mời>,
     pressure=Khánh làm vỡ phích, obj=cái bể nước, pieces=[B.thuyen-004, B.thuyen-029])
```

Khánh làm vỡ phích; mẹ: "Mi nói đi, ai làm vỡ?" Anh chỉ mảnh ruột phích dưới chân em (read: bằng chứng không nói điêu; thiếu dữ kiện: mẹ đã thấy, K10). Năm roi cộng ba roi (029 piece: nói thật cũng là không nhường, và đau hơn). Sáng ra anh vốc nước bể tháng mười hai. Tối, mẹ gỡ khúc giữa con cá cho anh (004 piece, `seen: khong`, không câu kết).

- **belief-out:** [[B.thuyen-033]] `(new)` (câu chữ `locked` dùng "lẽ phải", đổi theo [[LAW.truth.thuyen]] C1 khi tác giả duyệt); 004, 029 `(piece)`.
- **handles:** "Mi nói đi"; cái bể nước; khúc cá.
- **link · must:** anh được mời nói thật và chọn không nói, hoặc chỉ nói khi đã tính được giá.

### 4 · `PAST.T.Q1.KIN` · *Hộp bút sắt* (cụm, 3/2013 → 6/2015)

- **arc:** sau cuốn sách, anh sống hai lớp: ngoài là đứa ngoan, trung bình khá, biết nhường; trong là bầu trời giấu trong hộp bút và những cuộc nói chuyện với cái gối. Cụm kết khi lớp ngoài nhận lấy một môn không phải của anh.
- **belief-out:** [[B.thuyen-033]] `(upgrade)` ở K6; [[B.thuyen-024]] `(new)` ở cảnh kết. Mảnh `(piece)` cho [[B.thuyen-002]], [[B.thuyen-004]], [[B.thuyen-030]], [[B.thuyen-029]], [[B.thuyen-038]], C7.
- **handles:** *hộp bút sắt có ba tờ pơ-luya* ([[OBJ-002]]); *cái gối* (`OBJ` mới, nối [[FN.thuyen.cai-goi]] về sau); *hàng ngoài cùng tủ kính*; *tờ giấy có chữ ký của mẹ*.
- **Chồng thời gian:** khoảng của cụm chứa *Mi nói đi* (12/2013). Cụm không kể lại cái phích; K6 đứng sau nó trong lớp 1, nên chốt 033 ở K6 là nâng cấp.

| # | span | Mảnh | Sắc thái | belief-out |
| --- | --- | --- | --- | --- |
| K1 | sau 3/2013, thường | Đêm, anh lấy ba tờ pơ-luya trong hộp bút ra soi dưới đèn bàn, rồi cất lại dưới lớp bút chì | giấu | 002 (piece) |
| K2 | lớp 3–5, thường | Anh nằm ôm gối, hỏi gối những câu không hỏi ai được; gối không trả lời | mộng tưởng | C7 (piece) |
| K3 | lớp 3–5 | Khánh làm đổ, làm hỏng; người lớn bảo "em còn nhỏ". Anh dọn | nhường | 029, 004 (piece) |
| K4 | lớp 3–5, mâm cơm | Chuyện ở mâm là anh Nam, giải huyện, giấy khen. Anh ăn nhanh cho xong | so sánh | 030 (piece) |
| K5 | lớp 3–5 | Mẹ gắp cho anh miếng ngon nhất, cùng lúc hỏi điểm. Anh trả lời câu hỏi, không nhìn miếng ăn | tử tế không nhận | 004 (piece, `seen: khong`) |
| K6 | 3–5/2014 | Lớp trưởng (con cô hiệu phó) chép bài, bị cô bắt, chối hoảng, đổ cho anh vì anh là đứa dễ đổ nhất (coi thường; trẻ con chối theo phản xạ). Anh đưa tờ nháp có cách giải riêng. Cô tin lớp trưởng; học bạ ghi "gian lận"; mẹ ký bản kiểm điểm không đọc. Anh gấp làm tư, nộp đúng hạn | chốt | **033 (upgrade: chỗ đứng nặng hơn sự thật)**; 038, 029 (piece) |
| K7 | lớp 4–5 | Chia nhóm, đứa lanh lẹ nhận phần trình bày; anh làm phần viết, tên anh đứng cuối tờ | nhường, coi thường | 029, 038 (piece) |
| **kết** | 1–6/2015 | *Có tờ mới thì ra.* Ba năm không có tờ mới (K3). Anh tự luyện Violympic ở phòng máy của trường giờ ra chơi (K14), vào vòng huyện; mẹ: "thi trên máy là chơi game". Ở mâm, Nam được khen (`Recur` K4). Lá số ([[OBJ-001]]) "văn tinh": anh học Văn, tờ học sinh giỏi lên hàng ngoài tủ kính. Anh đếm trong đầu các bài Toán còn nhớ | cảnh chốt (ngắn đến trung bình) | **024 (new)**; 030 (piece) |

**link:**

| Niềm tin | must | must-not | tell-by |
| --- | --- | --- | --- |
| 033 | anh có sự thật mà để người có chỗ đứng giữ phần được nhận, như một nước đi | K7, K12 (trước GĐ2 anh không công khai say mê vũ trụ mà không có câu che); không lộ K10 | hết P1 |
| 024 | anh đưa người chấm đúng thứ họ công nhận, giữ phần thật cho mình | như trên | hết P1 |

### Cạnh `caused-by`

- `KIN` → `NEN` (via [[B.thuyen-024]]: tủ kính ở N9, hàng ngoài cùng tủ kính ở cảnh kết).
- `Q1-002` → `NEN` (via [[B.thuyen-001]]: lời không có giá là lý do anh chỉ bằng chứng thay vì nói).
- Còn lại theo lớp 1.

### Event pivot · *Cây roi gãy* (lớp 7, đầu [[PAST.T.Q2]])

Không đổi so với bản 1. Thay thân lá [[PAST.T-009]] (agreed; giữ chất liệu: bài chín điểm, cãi đến cùng, bẻ roi, sổ hai cột, ghét thằng bé cột điện).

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
- **pre:** các mảnh 029 của `NEN` (N1, N6, N7, cảnh kết), `Q1-002`, `KIN` (K3, K6, K7) có trong lớp 1 trước lớp 7; tay cầm *cột điện* đã kể trước pivot trong thứ tự kể (hoặc pivot khai móc).
- **post:** người đọc thấy pivot là kết luận của những lần nhường đã kể, không cần ai nói ra; nhịp 3 là lựa chọn, không phải nổi nóng (R5); cái giá của lựa chọn hiện trên trang.
- **handles:** cây roi gãy (đã có trong lá cũ); sổ hai cột.
- **Ràng buộc:** nhịp 2 phải khớp luật nhà K1 (số roi theo điểm và theo "cãi"); nếu tác giả bỏ K1 cùng chương *Sợ* thì đặt lại luật nhà ở [[FAM.T]] trước khi viết.

### Kiểm (bằng đọc)

- **Bốn đơn vị:** Q1 có đúng bốn đơn vị đỉnh; mỗi đơn vị chốt ít nhất một niềm tin và góp mảnh cho ít nhất hai niềm tin khác.
- **`done-when` của Q1:** 001, 002, 033, 024 đều có điểm chốt trong Q1; 004 chỉ là mảnh (`seen: khong`); 038 có mầm ở `NEN`; 029 có mảnh ở ba đơn vị, chốt ở pivot.
- **R5:** trước pivot, mọi `move` là nhường sau khi tính (N6, N7, kết `NEN`, K3, K6, K7); thất bại hợp lệ là `Misfire` (kết `NEN`: chậm; Q1-001, Q1-002: sai do thiếu dữ kiện).
- **Trẻ con lợi dụng:** N7 (xe), kết `NEN` (bánh kẹo), K6 (chối theo phản xạ): động cơ trước mắt; phần nặng do người lớn.
- **Hướng 19:** người lớn bận, không ác; không lời bào chữa trên trang.
- **ch.0:** giữ "Mi nói đi", bể nước tháng mười hai, mười hai ngày, tám tuổi, ngôi sao đã chết.

## impact

- **Sau khi duyệt (và sau [[PROP-033]]):** hai node `PAST.T.Q1.NEN` (9 mảnh và cảnh kết), `PAST.T.Q1.KIN` (7 mảnh và cảnh kết); hai event `PAST.T.Q1-001`, `PAST.T.Q1-002`; thân mới cho [[PAST.T-009]] (hoặc chuyển nó sang `PAST.T.Q2`); ba `OBJ` mới (cột điện, cái điều khiển, cái gối); mục `baseline` của [[PAST.T.Q1]] chuyển vào `NEN`.
- **Sửa [[PROP-033]] (hai chỗ nhỏ, do một đơn vị chốt nhiều niềm tin):**
  - D5: mục `link` khóa theo niềm tin chốt (`u.Link[b]`), khớp chữ ký sẵn có `GEN.link(ctx, u, b, situation)`.
  - `GEN.montage`: một mảnh được khai `lock` thì gọi `Turn` ngay ở mảnh ấy (N5, N9, K6), không chỉ ở cảnh kết; slot `closing` vẫn `none | Turn`. `pre` thêm: mỗi niềm tin trong `lock` có đúng một chỗ `Turn` trong cụm cho mỗi chặng.
- **`origin` trỏ vào node:** [[B.thuyen-001]] `origin` đổi từ event sang `PAST.T.Q1.NEN` (mảnh N5); [[B.thuyen-024]] sang `PAST.T.Q1.KIN`.
- **File `locked` cần trình câu chữ:** [[B.thuyen-001]] (hai chặng nâng cấp, trường `origin`), [[B.thuyen-033]] (đổi chữ theo [[LAW.truth.thuyen]] C1); [[B.thuyen-038]] (`proposed`, dời mầm).
- **Ràng buộc mới:** K14.
- **Gap:** một `FN` cho "nhường" (cách chọn trước pivot, tắt ở lớp 7) để `GEN.form` có `move`; TEC kể lặp.
- **Bỏ:** [[PROP-032]] lớp 2 (sáu lá) được thay bằng bảng này; *Sợ*, *Tiếc nuối* theo quyền xóa 5/12.

## questions

1. Cách A: hai cụm kết bằng *Giỏ cam* và *Có tờ mới thì ra*; *Mười hai ngày* và *Mi nói đi* là event cụ thể?
2. *Cái cổng* (`origin` của 001, `locked 28/11`) thành mảnh N5 của `NEN`: được không, hay cần nó dày hơn một mảnh?
3. Pivot: nhịp 1 (nhường cô lần cuối, đứa ngồi cạnh cãi thì được) có đúng ý tác giả? Pivot giữ id [[PAST.T-009]] hay chuyển sang `PAST.T.Q2`?
4. [[B.thuyen-038]]: dời mầm xuống `NEN`, giữ `ngo-nhan` chính ở lớp 6–8?
5. K6 theo phương án (b) (lớp trưởng chép rồi đổ cho anh) thay cho "cho xem bài"?
6. K14 (không tiền tiêu vặt) và Violympic ở phòng máy trường?
