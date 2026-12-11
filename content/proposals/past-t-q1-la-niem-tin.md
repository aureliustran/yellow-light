---
id: PROP-032
kind: proposal
status: proposed
updated: 2026-12-11
by: PAST
aliases: ["past-t-q1-la-niem-tin", "lá Q1 theo niềm tin", "Q1 hai lớp"]
touches: ["[[PAST.T.Q1]]", "[[PAST.T]]", "[[PAST]]"]
sources:
  - "tác giả 4/12 ([[PROP-035]] `decisions 4/12`): viết storylines PAST.T đầy đủ trước, tập trung vào niềm tin, giảm số lượng; blueprint chèn sau"
  - "tác giả 5/12 (không duyệt bản 1): \"q1 này là để viết theo mạch tuyến tính, mục đích của q1 viết theo phi tuyến thì focus mạnh hơn tới niềm tin mà nó thể hiện và sự liên kết theo mạch nhân-quả giữa các sự kiện yếu hơn (event sau k bắt buộc mqh này với event trước, nhưng những ràng buộc về mặt logic giữa 2 sự kiện vẫn có. nhân quả là optional). thiết kế theo mạch tuyến tính để đảm bảo sự nhất quán trong past.t, nhưng cách kể phi tuyến thì cần nội dung event khác.\"; duyệt hướng tách hai lớp"
  - "tác giả 5/12 (bản 2): \"Phần vũ trụ nên để ở phần nhận job ở lab (liên quan đến vệ tinh). can nhắc sự kiện về vũ trụ nên để sớm, bởi vì phần đấy làm base cho nhiều sự kiện ở hiện tại. Nhân-quả của các event past.t với nhau có thể k cần quá mạnh, nhưng tính logic giữa event được kể trong past.t và event ở hiện tại nên có\""
  - "tác giả 5/12 (bản 2.1): \"chưa ép buộc cần cảnh ở storyline hiện tại để gán với event trong past.t. mục tiêu tối thượng là thiết kể past.t phù hợp và sau đấy trong quá trình phát triển storyline ở hiện tại thì sẽ notify khi … event phù hợp xuất hiện, và lúc link giữa 2 event cần đảm bảo tính logic\"; Claude thêm điều kiện nối và hạn chót kể; tác giả: \"Yes, revise\""
  - "posts/legacy/13-chuong-10-nguoi-duoc-moi.md (cảnh nhận lời mời của lab, bản cũ); assets/legacy/11-dan-y-phan-1.md (manh mối \"Chọn lab vì dữ liệu vệ tinh, vì những trang tinh vân\")"
  - "[[PROP-003]] (xương sống chuyển tiếp `locked 28/11`; bản Q1 28/11 chưa duyệt, dùng làm chất liệu)"
  - "[[PROP-034]] (bản 1/12 không duyệt; chất liệu)"
  - "chương đã đăng: 00 *Cô tịch*, 03 *Áo sơ mi trắng*, 05 *Sân khấu*, 05b *Sợ*, 05c *Tiếc nuối*; bible §8.2 (lịch GĐ1)"
---
# PROP-032 · PAST.T.Q1 hai lớp: tuyến tính để nhất quán, phi tuyến để kể

## summary

Chặng 1 của việc lồng [[PAST.T]] vào các storyline hiện tại, bản 3. Lịch sử: bản 1 (tám lá chuyển tiếp, `ca529ef`) không duyệt; bản 2 (hai lớp, `4f5bcb7`) và bản 2.1 (logic lá ↔ hiện tại, vũ trụ ↔ nhận lab, `446e16d`) được sửa theo góp ý 5/12.

**Bản 3 không ép ghép lá với cảnh hiện tại** (tác giả 5/12). Mục tiêu là thiết kế PAST.T cho đúng. Mạch hiện tại phát triển tới đâu thì lá được nối tới đó, khi xuất hiện một event phù hợp; lúc nối phải bảo đảm logic. Vì vậy mỗi lá mang ba thứ:

1. **Nội dung tự đứng:** cược, vỡ, kết luận của một niềm tin chủ nằm gọn trong lá.
2. **Điều kiện nối:** event hiện tại phải thỏa gì về logic để khai `caused-by` về lá, và không được trái điều gì.
3. **Hạn chót kể:** pha muộn nhất lá phải lên trang. Có hạn chót thì mỗi lần dựng blueprint của một pha đều thấy lá nào sắp quá hạn mà chưa có chỗ kể, không phải chờ tới GĐ BREAK.

Hai lớp giữ nguyên:

- **Lớp 1 · tuyến tính, để nhất quán:** dòng thời gian và mười ba ràng buộc logic. Không phải lá, không kể ra trang.
- **Lớp 2 · lá kể cho lối phi tuyến:** sáu lá. Hai lá đã đăng (*Sợ*, *Tiếc nuối*), bốn lá mới: *Giỏ cam*, *Mi nói đi*, *Tờ giấy có chữ ký của mẹ*, *Có tờ mới thì ra*.

Hai điểm đã cố định, không chờ ghép: lá vũ trụ (*Tiếc nuối*) kể sớm và nối với cảnh nhận lab (tác giả 5/12); *Sợ* đã là một cụm.

Đổi so với bản 2.1: không ép ghép thì phích vỡ trở về làm lá của 033 (*Mi nói đi*, thay *Khúc giữa*). Khúc cá (B.thuyen-004 (xóa 6/12)) thành một nhịp trong lá ấy.

Lồng phi tuyến vẫn đụng bốn luật `locked` (mục *Mở khóa*).

## options

### Cách nối lá với hiện tại

| Cách | Được | Mất | Chọn |
| --- | --- | --- | --- |
| A. Ghép trước mỗi lá với một cảnh hiện tại (bản 2, 2.1) | Biết ngay chỗ kể | Phải hoạch định cảnh hiện tại chưa có; dễ chọn nội dung lá theo vần, làm méo mạch hiện tại | không |
| **B. Lá mở, nối khi mạch hiện tại có event phù hợp** (tác giả 5/12) | PAST.T thiết kế theo chất lượng; mạch hiện tại linh hoạt | Muốn biết lá nào thiếu chỗ kể thì phải viết tới GĐ BREAK | **có**, cộng hạn chót kể để bù chỗ mất |

### Công cụ đã có, và phần thêm

| Việc | Công cụ | Trạng thái |
| --- | --- | --- |
| Báo khi có event hiện tại hợp với lá | `content/_views/causal.md`, mục *Gợi ý*: lá PAST sinh B × event ngoài PAST dùng B, chưa có cạnh | đã có (4/12) |
| Kiểm cạnh: event hiện tại có dùng niềm tin `via` không | `LAW.check.causal` (warn) | đã có |
| Niềm tin sinh ở PAST mà chưa nối ra ngoài | `LAW.check.causal` (info, PAST.R2) | đã có |
| Điều kiện nối (logic, không được trái) | mục `link` trong thân lá; người khai cạnh đọc | **thêm**, không cần trường mới |
| Hạn chót kể | một dòng `tell-by: <pha>` trong mục `link`; mỗi lần dựng blueprint của một pha thì đọc. Khi có nhiều lá: đề xuất `LAW.check.tell-by` (`planned`): pha X đã có blueprint mà lá có `tell-by: X` chưa có vai `recalls` → warn | **thêm**; luật để `planned` |
| Event hiện tại dùng một niềm tin chưa có lá PAST nào sinh | [[PAST]] R3; thêm một dòng vào view nhân quả | đề xuất (`planned`) |

### Tiêu chí lá lớp 2

| # | Tiêu chí | Nguồn |
| --- | --- | --- |
| P1 | Tự đứng: đọc riêng vẫn hiểu niềm tin; cược, vỡ, kết luận ở trong lá | tác giả 5/12 |
| P2 | Một niềm tin chủ, đủ vòng `values` → `belief-out` | [[PAST]] R1, [[SCH.event]] |
| P3 | Có điều kiện nối và hạn chót kể; điều kiện nối viết sao cho người khai cạnh kiểm được logic | tác giả 5/12 |
| P4 | Không chịu trận: tự diễn giải → hành động; đọc lệch thì chỉ ra dữ kiện thiếu | [[PAST]] R5, [[FN.thuyen.lang-kinh]] |
| P5 | Sự thật không nặng ký (quả cân vỡ), không khung công lý | [[LAW.truth.thuyen]] C1, C2 |
| P6 | Có một vật mà cụm khác hoặc cảnh hiện tại nhặt lại được | luật viết cho cụm ([[PROP-035]]) |
| P7 | Không phạm ràng buộc lớp 1; chương đã đăng thắng | GUIDE luật 8 |

### Ứng viên lá lớp 2 và quyết định

| Ứng viên | Quyết | Lý do |
| --- | --- | --- |
| *Sợ* (cái cổng, xe đạp, đếm bánh, tủ kính, Sao Hôm) | **giữ một lá** | Đã đăng, đã là cụm; niềm tin chủ 001 (đếm bánh nói rõ nhất; `origin` cái cổng giữ, `locked 28/11`) |
| *Tiếc nuối* (sửa phần mua sách theo [[OBJ-002]]) | **giữ** | Tự đứng; 002; nền của nhiều cảnh hiện tại |
| Giỏ cam (tiền ăn sáng → kể → giỏ cam → cái mương) | **giữ** | Tự đứng; cược trong lá (anh có bằng chứng, tin người lớn sẽ giúp) |
| Phích vỡ, kể cho 033 (*Mi nói đi*) | **giữ** (đổi lại 5/12) | Bản 2 chuyển nó sang 004 vì vần với áo sơ mi trắng; bỏ ép ghép thì 033 là niềm tin nó nói rõ nhất: được mời nói, rồi bị phạt vì nói. Neo `origin` của 033 |
| Khúc cá (004) thành lá riêng | **không**; nhịp cuối của *Mi nói đi* | 004 `seen: khong`, không có kết luận nhận thức, nên không tranh bài học với 033 |
| Cho xem bài + bản kiểm điểm (*Tờ giấy có chữ ký của mẹ*) | **giữ** | Tự đứng; chặng "chỗ đứng" của 033, khác *Mi nói đi* (phát ngôn bị phạt) |
| Violympic + lá số + hàng ngoài cùng (*Có tờ mới thì ra*) | **gộp một lá** | Một vòng 024: cược, thua, đọc ra thước, đổi, được |
| Nhịp 004 lặp sau mỗi lá | **loại** | Lỗi giải thích quá tay ([[PROP-035]]) |
| A0, A1, A2, A3, A5, B3, C1, C2, D3, E0, chặng 0, các lá mới của [[PROP-034]] | **loại** hoặc **đảo sang Q2** | Như bảng ứng viên của bản 1 (`ca529ef`) |

## recommendation

### Lớp 1 · Dòng thời gian và ràng buộc (không phải lá)

Đề xuất ghi vào [[PAST.T.Q1]] một mục mới `timeline` (`proposed`). Lá lớp 2 trỏ tới hàng của nó. Ngày theo lịch `locked 31/10` (anh sinh 2004; lớp 1 = 2010–11).

| Thời gian | Tuổi | Sự việc (kể hay không) | Trạng thái sau (vật, nhãn, người, anh biết) | Niềm tin, chặng |
| --- | --- | --- | --- | --- |
| 2009 | 5 | Khánh ra đời | nhà có em; "lớn rồi" | — |
| 11/2010, lớp 1 | 6 | Cái cổng (*Sợ*) | khóc thì ở ngoài; từ đêm ấy anh khóc không thành tiếng | 001 sinh (`origin` `locked 28/11`) |
| hè 2011 | 7 | Xe đạp (*Sợ*) | tự đi, không ai giữ | — |
| 1/2012, Tết lớp 2 | 7 | Đếm bánh; tủ kính: tờ tiên tiến bị đẩy vào trong (*Sợ*) | bố đã mang bánh thứ 12 sang nhà bác Hùng; anh đếm trong đầu; **tủ kính: tờ chị họ ở ngoài** | 001; 024 mầm |
| 3–6/2012, lớp 2 | 7–8 | Cường lấy tiền; kể; giỏ cam; cái mương; Ty bị đánh | Cường bị bố đánh (lằn roi); nhãn "con nhà có" từ xóm; anh không kể nữa | 001 nâng cấp (gộp "con nhà có điều kiện", `locked 28/11`) |
| hè 2012 | 8 | Sao Hôm (*Sợ*) | bố từng bị ông nội đánh (người kể không nối) | — |
| 1–3/2013, lớp 3 | 8 | Ông kỹ sư, bản photo, mười hai ngày, xe rác ([[OBJ-002]]) | ông đi, không quay lại; ba tờ pơ-luya trong hộp bút; **từ trước 3/2013 anh không khóc khi bị đánh** (*Tiếc nuối*) | 002 sinh |
| 12/2013, lớp 4 | 9 | Phích vỡ: "Mi nói đi"; năm cộng ba roi; bể nước sáng hôm sau; cá kho khúc giữa | **mẹ đã thấy Khánh làm vỡ** (giấu); anh biết giá câu nói là ba roi | 033 sinh (`origin` phích vỡ); 004 sinh |
| 3–5/2014, lớp 4 | 9–10 | Cho xem bài; bản kiểm điểm mẹ ký không đọc; hạnh kiểm Khá | học bạ ghi "gian lận"; lớp trưởng con cô hiệu phó; **mất giấy khen năm lớp 4** | 033: chỗ đứng quyết định |
| 1–3/2015, lớp 5 | 10 | Violympic vòng huyện; Nam giải Văn huyện; ảnh Facebook | tờ Violympic không vào tủ kính | 024 kết tinh |
| 4–6/2015, lớp 5 | 10–11 | Lá số ([[OBJ-001]]); nghỉ Toán thầy Lộc, học Văn; HSG | **tủ kính: tờ của anh ra hàng ngoài**; lần đầu mẹ đăng giấy khen của anh; anh giữ Toán trong đầu | 024 (đổi được, giá là thứ mình thích) |

**Ràng buộc logic** (chặn mâu thuẫn giữa hai sự việc bất kể thứ tự kể; cảnh hiện tại nhắc tới quá khứ cũng phải theo):

| Mã | Ràng buộc |
| --- | --- |
| K1 | Luật nhà (đã đăng): dưới bảy thiếu mấy điểm mấy roi; vỡ đồ năm roi; nói leo ba roi; khóc thì thêm. Mọi cảnh phạt trong Q1 tính theo bảng này |
| K2 | Từ đêm cái cổng anh không khóc thành tiếng trước người lớn; từ trước 3/2013 không khóc khi bị đánh. Phích vỡ (12/2013): không khóc |
| K3 | Tủ kính: 2012 → 4/2015 hàng ngoài là tờ của chị họ; không tờ nào của anh ra ngoài trước lá số |
| K4 | Khánh kém anh năm tuổi; cảnh Khánh làm vỡ đồ sớm nhất từ 2013 |
| K5 | Lời kể gọi "mẹ" (theo *Sợ*); phương ngữ trong thoại theo `STO.ha-tinh` |
| K6 | Lớp 1: cái roi rời cái đinh mười một lần; lớp 2: mười chín (*Sợ*). Số khác cho lớp 3–5 không mâu thuẫn hai con số này |
| K7 | Cuốn sách: bản photo, mười hai ngày, năm tám tuổi (ch.0, *Tiếc nuối*, [[OBJ-002]]); ông kỹ sư không quay lại |
| K8 | Thầy Lộc dạy Toán lớp 5 tới 4/2015; trước lớp 6, anh chạy theo thước của người khác ([[B.thuyen-024]] `locked 10/11`), không lách |
| K9 | Bố mẹ là người thường, phạt theo luật nhà; không lời bào chữa trên trang (hướng 19). Hậu chấn thương của bố mẹ: chưa chốt, chưa dùng |
| K10 | Mẹ đã thấy Khánh làm vỡ phích: `must-hide` suốt Phần 1 |
| K11 | Ở mọi interlude Q1 anh biết đúng những gì cột *Trạng thái* ghi tới thời điểm ấy (lăng kính chỉ lệch khi thiếu dữ kiện) |
| K12 | Sau xe rác, Q1 không có cảnh anh công khai yêu vũ trụ; thói quen học tiếng Anh bằng video vũ trụ trên máy tính "để học tiếng Anh online" ([[ROM.TN]] seed) ~~bắt đầu ở Q2~~ (sửa 11/12, tác giả: máy tính từ đầu lớp 3; xem trộm từ *Mười hai ngày*, [[PAST.T.Q1-001]]; từ khóa từ bài đăng ở pivot, [[PAST.T.PV.NEN-016]]; vẫn không công khai, chỉ xem trộm). Ghi chú: cảnh Violympic ở quán net, nếu dùng lại, cần lý do ra quán net khi nhà đã có máy (ví dụ bố mẹ chỉ cho dùng máy trong giờ học). Q1-006 dùng quán net cho Toán, không trái điều này |
| K13 | Mọi cảnh hiện tại nhớ về cuốn sách theo canon mới: **bản photo** vào xe rác, ba tờ pơ-luya tinh vân con cua trong hộp bút sắt, người bắt vứt là bố. Cảnh nhận lab của ch.10 cũ ("cuốn sách vũ trụ bìa xanh trong cái bao giấy vụn", "trang tinh vân xé vội… dưới đáy ngăn kéo") phải sửa theo khi viết lại |

### Lớp 2 · Lá kể

Id đặt khi tạo file, theo thời gian sống: `PAST.T.Q1-001`…`006`. Mỗi file lá có một mục `link` (điều kiện nối, `tell-by`).

**Hạn chót kể mặc định:** hết P1 (trước GĐ2). Lý do: hướng của PAST.R4 đang `locked` là kể xong quá khứ trước GĐ2; GĐ2 là nơi các niềm tin Q1 thành vũ khí (tên lửa của 033, ghế 50 triệu), nên người đọc cần thấy gốc trước. Lá nào có lý do sớm hơn thì ghi riêng.

| Lá | Hàng lớp 1 | Niềm tin chủ | `tell-by` | Trang |
| --- | --- | --- | --- | --- |
| Q1-001 *Sợ* | 11/2010 → hè 2012 | 001 | đã kể (MĐ) | đã đăng |
| Q1-002 *Giỏ cam* | 3–6/2012 | 001 nâng cấp | P1 | mới |
| Q1-003 *Mười hai ngày* | 1–3/2013 | 002 | đã kể (MĐ, Đêm thứ 2); nối nhận lab (tác giả 5/12) | đã đăng, sửa phần mua sách |
| Q1-004 *Mi nói đi* | 12/2013 | 033 (phát ngôn bị phạt); 004 làm nhịp | P1 | mới |
| Q1-005 *Tờ giấy có chữ ký của mẹ* | 3–5/2014 | 033 (chỗ đứng) | P1 | mới |
| Q1-006 *Có tờ mới thì ra* | 1–6/2015 | 024 | trước đêm say ([[X-011-001]], cuối P1) | mới |

Nhân quả giữa các lá: chỉ giữ Q1-006 `caused-by` Q1-001 (via [[B.thuyen-024]]): câu "Có tờ mới thì ra" là lời hứa anh cầm ba năm. Q1-006 tự dựng lại câu ấy, nên đây không là điều kiện thứ tự kể. Còn lại dùng ràng buộc lớp 1.

#### Q1-001 · *Sợ* (đã đăng)

Giữ nguyên. Niềm tin chủ 001: "Mình đếm đúng cũng không ai tin. Người lớn nói là đúng." Cái cổng là `origin` (`locked 28/11`), nhưng đọc riêng thì cảnh ấy cho thấy nhu cầu C7 rõ hơn 001; đếm bánh mới gánh 001 (câu 2). Vật: tủ kính, cái gối "Bốn bài" (ch.0).

- **link · phải:** hành động hiện tại cho thấy anh giữ ý trong đầu thay vì nói để được hiểu (đếm trong đầu, "Dạ" thay cho câu trả lời).
- **link · không được trái:** K1, K2, K6.

#### Q1-002 · *Giỏ cam*

- **Cược:** Cường chặn ở đường tắt: "nhà mi giàu, nộp thuế". Anh giấu tiền trong giày; bị hỏi thì nghĩ câu trả lời quá lâu (*chậm*), chúng lột giày. Anh về chân đất và tính: lời không đủ, nhưng hai bàn chân là bằng chứng; người lớn biết thì sẽ giúp. **values:** *Có chuyện thì kể với người lớn.*
- **Vỡ:** người lớn tin, và chuyện thành chuyện của bố. Bố mẹ Cường mang giỏ cam sang xin lỗi bố; anh bưng nước; bố cười "trẻ con có chi mô". Một tuần sau, ở cái mương, anh thấy hai bắp chân Cường đầy lằn roi rồi bị đẩy xuống. Anh về nói mình trượt chân; mẹ phạt vì rách áo, khen trước khách "lớn rồi, biết tự lo"; bữa sau mẹ bóc cam trong giỏ cho anh. Nhịp *nhà có*: Cường đánh Ty, cả xóm kéo sang đòi; bà hàng xóm: "mi thì sướng rồi, bố mi lo hết".
- **Kết luận (đọc khớp, có dữ kiện lằn roi):** *Kêu thì cái roi đi qua lưng nhà khác rồi quay về mình, nặng hơn. Nhà mình có, nên mình không được đau.* (câu chữ chặng nâng cấp của [[B.thuyen-001]], file `locked`: trình trước khi ghi.)
- **belief-out:** [[B.thuyen-001]] (chặng nâng cấp). **Vật:** giỏ cam.
- **link · phải:** event hiện tại có một cái đau hoặc một sự bất công mà anh **không báo lên người có quyền** và tự gánh. Cảnh phải cho thấy anh đã tính giá của việc báo (lựa chọn, không phải sợ). Hoặc: có người coi nỗi đau của anh là không đáng vì anh "có điều kiện", và anh không cãi.
- **link · không được trái:** anh không đi mách hay kêu cứu người có quyền trong cùng hoàn cảnh mà không có lý do mới (lý do mới thì phải lên trang).
- **Gợi ý (không ràng buộc):** lab, khi bị gài (manh mối cũ: script không ký tên trong file của Thảo); cuộc gọi của mẹ ở ch.3 ("Cúp máy xong, anh muốn khóc").
- **tell-by:** P1.

#### Q1-003 · *Mười hai ngày* (*Tiếc nuối*, sửa)

Giữ khung đã đăng: mười hai ngày, kể ba người, không ai nghe, xe rác, hai mươi ba bước, tự tay đưa, "con bổ xe", ba tờ pơ-luya, trang ngôi sao đã chết ([[OBJ-002]] trang 1). Sửa phần mua sách theo [[OBJ-002]] `locked 22/11`: ông kỹ sư, bản photo. Hai chỗ đọc lệch, mỗi chỗ một dữ kiện thiếu: xe bố thủng săm (không có tiếng máy); bố xét giấy bằng câu "thi có ra không", không bằng dáng vẻ. **belief-out:** [[B.thuyen-002]].

- **Nối đã cố định (tác giả 5/12):** cảnh **nhận lab**. Trong tập lời mời anh rút tờ Astrea (ảnh vệ tinh); thầy Bình hỏi "Vì sao?", anh nói "Lương cao nhất ạ". Logic: thứ mình yêu thì giấu, hoặc cho nó một công dụng; ảnh vệ tinh là bầu trời có công dụng ([[B.thuyen-002]] `dien-giai` đại học: biến nó thành sản phẩm). Câu "Thi có ra không?" của bố là câu anh đáp trước khi ai kịp hỏi. Thứ tự: interlude (Đêm thứ 2) trước, cảnh hiện tại sau.
- **Lá vũ trụ là nền:** các cảnh hiện tại dưới đây dùng dữ kiện của lá. Lá phải đặt đủ những dữ kiện ấy, và các cảnh ấy không được trái lá:

| Cảnh hiện tại | Pha | Dữ kiện từ lá |
| --- | --- | --- |
| ch.0: ngôi sao đã chết, "cuốn sách sống được mười hai ngày", "từ năm tám tuổi" | (AFTER, kể trước) | trang ngôi sao đã chết; mười hai ngày; tám tuổi |
| nhận lab; MUN (anh nói về vệ tinh) | MĐ | anh yêu vũ trụ; giấu hoặc cho công dụng |
| [[ROM.TN]] Buổi 1, ngoại khóa: học tiếng Anh từ video vũ trụ | MĐ, GĐ1 | vũ trụ là thứ anh tự học (bắt đầu ở Q2, K12) |
| arcade vũ trụ; S11 "Chuyện nhảm thôi."; S19 Nhi trân trọng thứ bố anh từng vứt | GĐ1 | tinh vân con cua, ba tờ pơ-luya; người bắt vứt là bố; "chuyện nhảm" là câu che |
| Tết OT, Thiên Nhãn; drone ([[THR.DR]]) | GĐ1, GĐ2 | bầu trời thành sản phẩm |

- **link · phải** (cho các cảnh khác muốn nối): anh giấu thứ mình yêu, hoặc trình nó dưới một công dụng; nói về nó thì kèm một câu che.
- **link · không được trái:** K7, K12, K13; trước GĐ2 anh không công khai say mê vũ trụ mà không có câu che. Không thêm gì về vệ tinh vào lá (nối lab là việc của cảnh hiện tại).
- **Ông kỹ sư** chưa ghi ngành; câu 4.

#### Q1-004 · *Mi nói đi*

- **Cược:** Khánh làm vỡ phích. Mẹ hỏi: "Mi nói đi, ai làm vỡ?" Lời mời nói. Anh tính: lời mình không ai tin, nhưng mảnh ruột phích thì không nói điêu; anh chỉ chỗ mảnh vỡ và vũng nước dưới chân em.
- **Vỡ:** năm roi vì "lớn mà để em làm vỡ", ba roi vì "đổ cho em" (K1). Anh không khóc (K2). Sáng ra đứng nhận lỗi trước bàn thờ, vốc nước bể tháng mười hai cho đến khi cái buốt lên tận răng.
- **Kết luận:** anh làm phép tính: năm roi là giá cái phích, ba roi là giá câu nói. *Hình phạt không đến từ việc mình nghĩ sai, mà từ việc mình phát ngôn* ([[B.thuyen-033]] `ngo-nhan` lớp 4). Đọc lệch một chỗ: anh tưởng mẹ không tin bằng chứng. Dữ kiện thiếu: mẹ đã thấy (K10). Người ta không cân sự thật ([[LAW.truth.thuyen]] C2).
- **Nhịp cuối, 004:** tối, cá kho, mẹ gỡ cho anh khúc giữa. Người kể không gọi tên cái tử tế, không xác nhận cái uất; không có câu kết nhận thức (`seen: khong`).
- **belief-out:** [[B.thuyen-033]] (chủ, `origin`); B.thuyen-004 (xóa 6/12) (nhịp).
- **Vật:** mảnh ruột phích, khúc cá. Trả hai móc ch.0: *"Mi nói đi."*, *"cái bể nước… một tháng mười hai nào đó"*. **Dữ kiện có thể lộ ở cụm khác:** mẹ đã thấy (lộ ở hồi phục nếu tác giả chọn).
- **link · phải (033):** anh được mời nói thật, và chọn không nói, hoặc chỉ nói khi đã tính được giá. **(004):** một người thân làm cho anh một việc tử tế bằng vật (cá, áo, đồ gửi), và anh thấy việc mà không nhận.
- **link · không được trái:** K1, K2, K4, K10; trên trang hiện tại không ai nói mẹ đã thấy.
- **Gợi ý (không ràng buộc):** 004: áo sơ mi trắng (ch.3, ch.5), Tết GĐ1; 033: buổi hỏi đáp, khi một người có quyền hỏi thẳng anh.
- **tell-by:** P1.

#### Q1-005 · *Tờ giấy có chữ ký của mẹ*

- **Cược:** lớp trưởng (con cô hiệu phó) hay cho anh vào đội đá cầu; giờ kiểm tra Toán quay xuống xin xem câu cuối. Anh tính: nghiêng bài không phải nói, lại được chơi (bạn cùng lứa đơn giản, hướng 21).
- **Vỡ:** cô thu cả hai bài (tác giả 28/11). Lớp trưởng nói trước, chắc giọng: "bạn cứ nghiêng sang, con không xem". Anh đưa tờ nháp có cách giải riêng mà bài kia chép nguyên: sự thật có bằng chứng. "Giống nhau thì ai chép ai cô biết mô"; "còn cãi". Lớp trưởng được làm lại "vì chưa vi phạm lần nào"; học bạ ghi anh "gian lận". Cô bắt viết bản kiểm điểm; anh viết nhận chép bài, câu nào cũng tròn; mẹ ký mà không đọc.
- **Kết luận (đọc khớp):** lời nói dối trơn tru có chữ ký, sự thật có tờ nháp thì không. *Chỗ đứng nặng hơn sự thật* ([[LAW.truth.thuyen]] C2). Kết bằng hành động: anh gấp bản kiểm điểm làm tư, nộp đúng hạn.
- **belief-out:** [[B.thuyen-033]] (chặng "cần chỗ cao"; câu chữ `locked` dùng khung "lẽ phải", đổi khi tác giả duyệt).
- **Vật:** tờ giấy có chữ ký của mẹ (vật nối đã thử ở [[PROP-035]]).
- **link · phải:** anh có sự thật (bằng chứng, công sức) mà để người có chỗ đứng hơn giữ phần được nhận, và cảnh cho thấy đó là nước đi (anh giữ bản thật, chờ đủ cao).
- **link · không được trái:** anh không tranh công công khai khi chưa có chỗ đứng.
- **Gợi ý (không ràng buộc):** lab, *fix typo* cho chị Thảo (đã thử ở [[PROP-035]]).
- **tell-by:** P1.

#### Q1-006 · *Có tờ mới thì ra*

- **Cược:** mở bằng câu ở tủ kính, dựng lại trong lá: "Có tờ mới thì ra." Ba năm không có tờ mới (K3). Anh tự luyện Toán qua mạng ở quán net bằng tiền ăn sáng, vào vòng huyện Violympic, mang tờ chứng nhận về đặt cạnh tủ kính. **values:** *Cố hết sức.*
- **Vỡ:** mẹ: "thi trên máy là chơi game". Cùng tháng, giấy khen Văn huyện của anh Nam được chụp, kể ở mâm; ảnh cả nhà trên Facebook có người họ bình luận cân nặng của anh, mẹ thả tim. Tờ của anh nằm trong cặp.
- **Đọc ra thước:** "tờ mới" là tờ có trên thước của mẹ. *Mình chưa chạm vạch; đây là một bài toán* ([[B.thuyen-024]] `ngo-nhan` lớp 4–5).
- **Lời giải (K8):** lá số ([[OBJ-001]]), chữ "văn tinh"; mẹ cho nghỉ Toán thầy Lộc, học Văn. Anh học Văn thật. Cuối năm, tờ học sinh giỏi của anh vào hàng ngoài cùng tủ kính; tờ chị họ lùi vào trong; lần đầu mẹ đăng giấy khen của anh. Anh đứng trước tủ kính và đếm trong đầu các bài Toán của thầy Lộc mà anh còn nhớ.
- **belief-out:** [[B.thuyen-024]] (kết tinh). **caused-by:** Q1-001 (via [[B.thuyen-024]]).
- **Vật:** hàng ngoài cùng của tủ kính.
- **link · phải:** anh đưa người chấm đúng thứ họ công nhận, và giữ phần thật cho mình.
- **link · không được trái:** trước lớp 6 anh không lách thước (K8); cảnh hiện tại nhắc tới tủ kính phải theo K3.
- **Gợi ý (không ràng buộc):** summit, hai giây vỗ tay tính sẵn (đã đăng); tất niên, bài thử system architect.
- **tell-by:** trước đêm say ([[X-011-001]]): ở đó 024 mở rộng thành tấm khiên cho tình yêu, nên người đọc cần thấy gốc trước.

### Kiểm (bằng đọc)

- **Xương sống `locked 28/11`:** đủ năm chặng Q1 ở lớp 1. Lớp 2 kể 001 (hai lá), 002, 033 (hai lá), 024; 004 là nhịp.
- **Tự đứng (P1):** sáu lá đều có cược, vỡ, kết luận trong lá.
- **R5:** *chậm* ở Q1-002; *sai do thiếu dữ kiện* ở Q1-003 (thủng săm), Q1-004 (mẹ đã thấy). Các lựa chọn im ở Q1-002, Q1-005 có lý do riêng.
- **Hướng 19:** không lời bào chữa trên trang (K9).
- **`canon:check`:** lớp 2 chưa có file, nên chưa kiểm được bằng máy.

### Q2–Q5

Cách làm giống Q1: lớp 1 từ xương sống `locked 28/11` (mười ba chặng) và các neo `locked`; lớp 2 gồm lá tự đứng, điều kiện nối, hạn chót kể. Chờ tác giả mở lại (quyết định 28/11).

## Mở khóa (phải có lời tác giả trước chặng 3)

| Luật | Đang `locked` | Đề xuất |
| --- | --- | --- |
| [[PAST]] R4, đoạn *Chuỗi hồi tưởng* (30/10) | Đơn vị chèn là chuỗi; không xen chương hiện tại | Đoạn đầu R4 giữ. Thay đoạn 30/10 bằng: *Đơn vị chèn là **cụm**: một cảnh hiện tại khai báo niềm tin (nhân vật hành động theo nó, lăng kính đọc ra) và một interlude giải thích niềm tin ấy. Thứ tự kể đọc từ blueprint (`shows`, `mentions`, `recalls`), không theo thời gian sống. Giữa hai cụm được có chương hiện tại của mọi mạch. Interlude đứng ngoài lịch và mở bằng một câu anh viết dở. Mỗi lá có hạn chót kể (`tell-by`); quá khứ của Thuyên tới hết cấp 3 kể xong trước GĐ2.* |
| [[PAST]] R4, đoạn *Luật khung* (30/10) | Khung chỉ chứa nhịp QK và SL | Bỏ: cảnh khai báo của cụm có thể là nhịp ROM.TN hay THR.LAB |
| [[PAST.T]] R1 | Quãng 2 cùng chuỗi với quãng 1, chèn một lần sau đêm sân | *Interlude quãng 1 và quãng 2 chèn theo cụm ([[PAST]] R4), bắt đầu từ đêm sân sau summit; *Sợ*, *Tiếc nuối* là hai cụm đầu.* Sửa kèm dòng "lên trang" của G1, G2 |
| [[PAST.T]] R2 | Cuối quãng 1 có dòng "Ba năm cấp ba, em…" bị xóa | *Cụm quãng 1 **kể sau cùng*** có dòng ấy |
| Chuỗi mười ba interlude ([[PROP-003]] câu 10) | Thứ tự *Sợ* → … → *Phẫn uất* | Giải chuỗi; tên cảm xúc giữ làm tên cụm (tùy tác giả) |

## impact

- **Sau khi duyệt:** mục `timeline` ở [[PAST.T.Q1]] (lớp 1); bốn file lá mới và hai file lá cho cảnh đã đăng (`PAST.T.Q1-001`…`006`, `proposed`), mỗi file có mục `link`; niềm tin ngây thơ và value đi kèm. Lá cũ [[PAST.T-001]]…[[PAST.T-006]] chuyển `superseded`.
- **Tooling (`planned`, không làm trong bản này):** `LAW.check.tell-by`; dòng "niềm tin được dùng ở hiện tại mà chưa có lá PAST sinh" trong `_views/causal.md`. Ghi vào `docs/framework/tooling.md` khi tác giả duyệt.
- **File `locked` cần trình câu chữ:** [[B.thuyen-001]] (chặng nâng cấp); [[B.thuyen-033]], [[B.thuyen-024]] (đổi chữ theo [[LAW.truth.thuyen]] C1); bốn luật ở mục *Mở khóa*.
- **Chương đã đăng:** *Tiếc nuối*, phần mua sách. Không sửa ch.0, ch.3, ch.5, *Sợ*.
- **Chặng 2 cũ (bản đồ ghép) bỏ** như một bước riêng: việc ghép diễn ra khi mạch hiện tại có event, qua view gợi ý và điều kiện nối.

## questions

1. Duyệt bản 3: lớp 1 (mười ba ràng buộc), sáu lá lớp 2, mục `link` (điều kiện nối, `tell-by`)?
2. 001 trên trang: *Sợ* gánh 001 bằng đếm bánh, cái cổng giữ `origin`. Giữ thế, hay đổi `origin` của 001 sang đếm bánh (file `locked`)?
3. 033 có hai lá (*Mi nói đi*: phát ngôn bị phạt; *Tờ giấy có chữ ký của mẹ*: chỗ đứng). Giữ cả hai, hay gộp?
4. Ông kỹ sư ở hiệu sách: để ngành mơ hồ, hay cho ông làm ngành gần bầu trời có công dụng (trắc địa, viễn thám)?
5. Hạn chót mặc định "hết P1" cho mọi lá Q1: đồng ý? Có lá nào tác giả muốn để muộn hơn (GĐ2, hồi phục)?
6. Mở khóa bốn luật theo câu chữ trên?
7. Mẹ đã thấy em làm vỡ phích: giữ làm sự thật giấu? Có lộ ở hồi phục không?
