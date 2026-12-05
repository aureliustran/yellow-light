---
id: PROP-032
kind: proposal
status: proposed
updated: 2026-12-05
by: PAST
aliases: ["past-t-q1-la-niem-tin", "lá Q1 theo niềm tin", "Q1 hai lớp"]
touches: ["[[PAST.T.Q1]]", "[[PAST.T]]", "[[PAST]]"]
sources:
  - "tác giả 4/12 ([[PROP-026]] `decisions 4/12`): viết storylines PAST.T đầy đủ trước, tập trung vào niềm tin, giảm số lượng; blueprint chèn sau"
  - "tác giả 5/12 (không duyệt bản 1): \"q1 này là để viết theo mạch tuyến tính, mục đích của q1 viết theo phi tuyến thì focus mạnh hơn tới niềm tin mà nó thể hiện và sự liên kết theo mạch nhân-quả giữa các sự kiện yếu hơn (event sau k bắt buộc mqh này với event trước, nhưng những ràng buộc về mặt logic giữa 2 sự kiện vẫn có. nhân quả là optional). thiết kế theo mạch tuyến tính để đảm bảo sự nhất quán trong past.t, nhưng cách kể phi tuyến thì cần nội dung event khác.\"; duyệt hướng tách hai lớp"
  - "[[PROP-003]] (xương sống chuyển tiếp `locked 28/11`; bản Q1 28/11 chưa duyệt, dùng làm chất liệu)"
  - "[[PROP-025]] (bản 1/12 không duyệt; chất liệu)"
  - "chương đã đăng: 00 *Cô tịch*, 03 *Áo sơ mi trắng*, 05 *Sân khấu*, 05b *Sợ*, 05c *Tiếc nuối*; bible §8.2 (lịch GĐ1)"
---
# PROP-032 · PAST.T.Q1 hai lớp: tuyến tính để nhất quán, phi tuyến để kể

## summary

Chặng 1 của việc lồng [[PAST.T]] vào các storyline hiện tại (MĐ → GĐ1), bản 2. Bản 1 (tám lá chuyển tiếp, commit `ca529ef`) tác giả không duyệt 5/12: nó thiết kế để kể tuyến tính, mỗi lá tựa vào lá trước.

Bản này tách hai lớp:

- **Lớp 1 · tuyến tính, để nhất quán.** Một bảng theo thời gian sống: sự việc, tuổi, trạng thái vật, nhãn, anh biết gì, niềm tin ở chặng nào; và danh sách **ràng buộc logic** giữa các sự việc. Lớp này không phải là lá, không kể ra trang, không cần nhân quả.
- **Lớp 2 · nội dung event cho lối kể phi tuyến.** Mỗi lá **tự đứng**: phần cược, chỗ vỡ và kết luận nằm gọn trong một interlude. Mỗi lá có **một niềm tin chủ**, và vần với một **cảnh hiện tại** ở MĐ → GĐ1 khai báo đúng niềm tin ấy. `caused-by` chỉ khai khi thật có nhân quả (tùy chọn); ràng buộc thì lớp 1 giữ.

**Đề xuất lớp 2: sáu lá.** Hai lá đã đăng (*Sợ*, *Tiếc nuối*), bốn lá mới: *Giỏ cam*, *Khúc giữa*, *Tờ giấy có chữ ký của mẹ*, *Có tờ mới thì ra*. Ba lá mới vần với cảnh đã đăng hoặc đã có trên lịch GĐ1:

- *Khúc giữa* với cuộc gọi của mẹ và chiếc áo sơ mi trắng (ch.3, ch.5);
- *Tờ giấy có chữ ký của mẹ* với lab sửa lỗi cho chị Thảo;
- *Có tờ mới thì ra* với hai giây vỗ tay tính sẵn ở summit (ch.5) và bài thử ở tất niên.

Lá thứ tư, *Giỏ cam*, chưa chốt cảnh hiện tại (câu 4).

Lồng phi tuyến vẫn đụng bốn luật `locked` (mục *Mở khóa*, không đổi so với bản 1).

## options

### Đánh giá bản 1 (tóm tắt, 5/12)

| Bản 1 | Vấn đề khi kể phi tuyến | Bản 2 |
| --- | --- | --- |
| Chọn lá để lấp chặng chuyển tiếp của xương sống | Xương sống là công cụ nhất quán, không phải tiêu chí chọn nội dung | Xương sống xuống lớp 1; lớp 2 chọn theo cảnh hiện tại |
| `caused-by` giữa các lá làm cột sống | Lá sau không bắt buộc liên hệ lá trước | Nhân quả tùy chọn; ràng buộc ghi ở lớp 1 |
| Lá "upgrade", "kết tinh" | Đòi người đọc đã biết bản gốc | Mỗi lá chứa trọn một vòng niềm tin |
| Hai niềm tin một lá (Tết: 001 + 024; phích: 033 + 004) | Cảnh hiện tại khai một niềm tin, interlude giải thích hai thì mờ | Một niềm tin chủ mỗi lá |
| Dữ kiện thiếu trả theo thời gian sống ("đã đủ từ Q1-002") | Kể phi tuyến trả theo thứ tự kể | Mỗi lá ghi dữ kiện nó có thể lộ cho cụm khác |
| Q1-008 *Hàng ngoài cùng*: lá khép vật | Không tự đứng, khóa thứ tự kể | Gộp vào *Có tờ mới thì ra* |

### Tiêu chí lá lớp 2

| # | Tiêu chí | Nguồn |
| --- | --- | --- |
| P1 | Tự đứng: đọc riêng vẫn hiểu niềm tin; cược, vỡ, kết luận ở trong lá | tác giả 5/12 |
| P2 | Một niềm tin chủ, đủ vòng `values` → `belief-out` | [[PAST]] R1, [[SCH.event]] |
| P3 | Vần với một cảnh hiện tại MĐ → GĐ1 khai báo niềm tin ấy bằng hành động | tác giả 4/12; [[PAST]] R2, R3 |
| P4 | Không chịu trận: tự diễn giải → hành động; đọc lệch thì chỉ ra dữ kiện thiếu | [[PAST]] R5, [[FN.thuyen.lang-kinh]] |
| P5 | Sự thật không nặng ký (quả cân vỡ), không khung công lý | [[LAW.truth.thuyen]] C1, C2 |
| P6 | Có một vật nối được cảnh hiện tại hoặc một cụm khác | luật viết cho cụm ([[PROP-026]]) |
| P7 | Không phạm ràng buộc lớp 1; chương đã đăng thắng | GUIDE luật 8 |

### Ghép niềm tin ↔ cảnh hiện tại (ứng viên)

Cảnh lấy từ chương đã đăng và lịch GĐ1 (bible §8.2). Phần lớn node hiện tại chưa có lá, nên ghép ở mức cảnh; bản đồ ghép đầy đủ ở chặng 2.

| Niềm tin | Cảnh hiện tại khai báo | Pha | Chọn | Lý do |
| --- | --- | --- | --- | --- |
| [[B.thuyen-001]] | đêm sân sau summit, khung của *Sợ* (đã đăng) | MĐ | **giữ** (đã là cụm) | |
| | cuộc gọi bốn phút, "Mỗi chữ anh nói ra là một cái gật đầu mà mẹ không thấy" (ch.3) | MĐ | phụ | vần, nhưng cảnh này hợp 004 hơn |
| [[B.thuyen-001]] nâng cấp (kêu thì bị trả đũa; nhà có thì không được đau) | Ngoại khóa 4 *Trốn nhà đi đêm* (20/12): Nhi, con nhà có, kể chuyện nhà; anh không đáp kiểu "nhà em có thì đau chi" | GĐ1 | **đề xuất** | dùng ngược: anh biết câu ấy làm gì với người nghe |
| | lab: model hỏng, anh không báo ai, gánh một mình | GĐ1 | dự phòng | THR.LAB chưa có lá |
| [[B.thuyen-002]] | khung của *Tiếc nuối* (sách bọc nilon, đã đăng); gọi lại ở Ngoại khóa 3 *arcade vũ trụ* (7/12) | MĐ, GĐ1 | **giữ** (đã là cụm) | |
| [[B.thuyen-033]] | lab: sửa lỗi cho chị Thảo, ghi *fix typo*, thầy khen chị (đã thử ở [[PROP-026]]) | GĐ1 (từ Buổi 3, 28/11) | **đề xuất** | vần trọn với lớp trưởng giữ công |
| | quán lẩu: Phong nói sai con số, anh không cãi ([[PROP-026]]) | GĐ1 | loại cho Q1 | là [[B.thuyen-006]] lớp 7 (Q2) |
| [[B.thuyen-024]] | summit: "để tràng vỗ tay kéo dài thêm hai giây, đúng như đã tính" (ch.5, đã đăng) | MĐ | **đề xuất** | đưa người ta đúng thứ họ công nhận |
| | tất niên: bài thử system architect (16–18/1) | GĐ1 | nơi đặt cụm | cảnh khai báo trong GĐ1, gần chỗ chèn |
| [[B.thuyen-004]] | mẹ nhắn "Mac ao so mi trang", anh gõ "Con cảm ơn mẹ", rồi mặc polo lên summit (ch.3, ch.5, đã đăng) | MĐ | **đề xuất** | thấy cái tử tế bằng vật, không nhận |
| | Tết (30/1–6/2): Nhi đi Melbourne, anh ở lại OT; mẹ gửi đồ ra | GĐ1 | nơi đặt cụm | cần tác giả: mẹ gửi gì |
| | gương "mẹ Nhi gỡ xương cá" ([[ROM.TN]] `past` `locked 31/10`) | GĐ1 | gọi lại | |

### Ứng viên lá lớp 2 và quyết định

| Ứng viên | Quyết | Lý do |
| --- | --- | --- |
| *Sợ* (cái cổng, xe đạp, đếm bánh, tủ kính, Sao Hôm) | **giữ một lá** | Đã đăng, đã là cụm; niềm tin chủ 001 (đếm bánh nói rõ nhất; `origin` cái cổng giữ, `locked 28/11`) |
| *Tiếc nuối* (sửa phần mua sách theo [[OBJ-002]]) | **giữ** | Tự đứng; 002 |
| Giỏ cam (tiền ăn sáng → kể → giỏ cam → cái mương) | **giữ** | Tự đứng khi bỏ câu "lần này người lớn tin" (câu ấy cần 001 đã kể); mở bằng cược trong lá: anh có bằng chứng (đi chân đất về), tin là người lớn sẽ giúp |
| Phích vỡ, kể cho 033 | **loại** ở 033 | Vần yếu với lab (phạt vì nói ≠ người khác giữ công); giữ làm `origin` của 033 ở lớp 1 |
| Phích vỡ, kể cho 004 (*Khúc giữa*) | **giữ** | Phạt rồi cá kho trong cùng một tối: cái tử tế đến từ người vừa đánh mình, đúng định nghĩa 004 (`locked 14/11`); vần với chiếc áo sơ mi trắng |
| Cho xem bài + bản kiểm điểm (*Tờ giấy có chữ ký của mẹ*) | **giữ** | Tự đứng; vần với *fix typo* |
| Violympic (*Có tờ mới thì ra*, phần thua) | **gộp** | Riêng nó chỉ là nửa vòng |
| Lá số → học Văn → hàng ngoài cùng | **gộp** với Violympic | Cùng một vòng 024: cược, thua, đọc ra thước, đổi, được |
| Nhịp 004 lặp sau mỗi lá | **loại** | Lỗi giải thích quá tay ([[PROP-026]]) |
| A0, A1, A2, A3, A5, B3, C1, C2, D3, E0, chặng 0, các lá mới của [[PROP-025]] | **loại** hoặc **đảo sang Q2** | Như bảng ứng viên của bản 1 (commit `ca529ef`); không ứng viên nào vần với cảnh hiện tại tốt hơn sáu lá trên |

## recommendation

### Lớp 1 · Dòng thời gian và ràng buộc (không phải lá)

Đề xuất ghi vào [[PAST.T.Q1]] một mục mới `timeline` (`proposed`). Lá lớp 2 chỉ trỏ tới hàng của nó. Ngày theo lịch `locked 31/10` (anh sinh 2004; lớp 1 = 2010–11).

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

**Ràng buộc logic** (chặn mâu thuẫn giữa hai sự việc bất kể thứ tự kể):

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

### Lớp 2 · Lá kể

Id đặt khi tạo file, theo thời gian sống: `PAST.T.Q1-001`…`006`. Mỗi lá trỏ tới hàng lớp 1 của nó; `caused-by` chỉ ghi khi có nhân quả thật.

| Lá | Hàng lớp 1 | Niềm tin chủ | Cảnh hiện tại vần | Trang |
| --- | --- | --- | --- | --- |
| Q1-001 *Sợ* | 11/2010 → hè 2012 | 001 | đêm sân sau summit | đã đăng |
| Q1-002 *Giỏ cam* | 3–6/2012 | 001 nâng cấp | Ngoại khóa 4 *Trốn nhà đi đêm* (đề xuất) | mới |
| Q1-003 *Mười hai ngày* | 1–3/2013 | 002 | khung *Tiếc nuối*; arcade vũ trụ | đã đăng, sửa phần mua sách |
| Q1-004 *Khúc giữa* | 12/2013 | 004 | áo sơ mi trắng (ch.3, ch.5); Tết GĐ1 | mới |
| Q1-005 *Tờ giấy có chữ ký của mẹ* | 3–5/2014 | 033 | lab: *fix typo* | mới |
| Q1-006 *Có tờ mới thì ra* | 1–6/2015 | 024 | summit, hai giây vỗ tay; tất niên | mới |

Chỉ có một cạnh nhân quả giữa các lá được giữ: Q1-006 `caused-by` Q1-001 (via [[B.thuyen-024]]), vì câu "Có tờ mới thì ra" ở tủ kính là lời hứa anh cầm suốt ba năm. Đây là cạnh, không phải điều kiện thứ tự kể: Q1-006 tự dựng lại câu ấy ở đoạn mở. Các lá khác chỉ dùng ràng buộc của lớp 1.

#### Q1-001 · *Sợ* (đã đăng)

Giữ nguyên. Niềm tin chủ 001: "Mình đếm đúng cũng không ai tin. Người lớn nói là đúng." Cái cổng là `origin` (`locked 28/11`), nhưng đọc riêng thì cảnh ấy cho thấy nhu cầu C7 (khóc thì ở ngoài) rõ hơn 001; đếm bánh mới gánh 001 (câu 2). Vật: tủ kính, cái gối "Bốn bài" (ch.0).

#### Q1-002 · *Giỏ cam*

- **Cược (trong lá):** Cường chặn ở đường tắt: "nhà mi giàu, nộp thuế". Anh giấu tiền trong giày; bị hỏi thì nghĩ câu trả lời quá lâu (*chậm*), chúng lột giày. Anh về chân đất và tính: lời không đủ, nhưng hai bàn chân là bằng chứng; người lớn biết thì sẽ giúp. **values:** *Có chuyện thì kể với người lớn.*
- **Vỡ:** người lớn tin, và chuyện thành chuyện của bố. Bố mẹ Cường mang giỏ cam sang xin lỗi bố; anh bưng nước; bố cười "trẻ con có chi mô". Một tuần sau, ở cái mương, anh thấy hai bắp chân Cường đầy lằn roi rồi bị đẩy xuống. Anh về nói mình trượt chân; mẹ phạt vì rách áo, khen trước khách "lớn rồi, biết tự lo"; bữa sau mẹ bóc cam trong giỏ cho anh. Nhịp *nhà có*: Cường đánh Ty, cả xóm kéo sang đòi; bà hàng xóm: "mi thì sướng rồi, bố mi lo hết".
- **Kết luận (đọc khớp, có dữ kiện lằn roi):** *Kêu thì cái roi đi qua lưng nhà khác rồi quay về mình, nặng hơn. Nhà mình có, nên mình không được đau.* (câu chữ chặng nâng cấp của [[B.thuyen-001]], file `locked`: trình trước khi ghi.)
- **belief-out:** [[B.thuyen-001]] (chặng nâng cấp). **Vật:** giỏ cam. **Dữ kiện có thể lộ ở cụm khác:** không.
- **Vần hiện tại (đề xuất):** Ngoại khóa 4: Nhi kể chuyện nhà, và anh không trả lời bằng câu người ta từng trả lời anh. Hành vi ấy là lựa chọn, không phải vô tình (luật cụm).

#### Q1-003 · *Mười hai ngày* (*Tiếc nuối*, sửa)

Giữ khung đã đăng: mười hai ngày, kể ba người, không ai nghe, xe rác, hai mươi ba bước, tự tay đưa, "con bổ xe", ba tờ pơ-luya, trang ngôi sao đã chết ([[OBJ-002]] trang 1). Sửa phần mua sách theo [[OBJ-002]] `locked 22/11`: ông kỹ sư, bản photo. Hai chỗ đọc lệch, mỗi chỗ một dữ kiện thiếu: xe bố thủng săm (không có tiếng máy); bố xét giấy bằng câu "thi có ra không", không bằng dáng vẻ. **belief-out:** [[B.thuyen-002]].

#### Q1-004 · *Khúc giữa*

- **Cược:** Khánh làm vỡ phích. Mẹ hỏi: "Mi nói đi, ai làm vỡ?" Lời mời nói. Anh tính: lời mình không ai tin, nhưng mảnh ruột phích thì không nói điêu; anh chỉ chỗ mảnh vỡ và vũng nước dưới chân em.
- **Vỡ:** năm roi vì "lớn mà để em làm vỡ", ba roi vì "đổ cho em" (K1). Anh không khóc (K2). Sáng ra đứng nhận lỗi trước bàn thờ, vốc nước bể tháng mười hai cho đến khi cái buốt lên tận răng. Tối, cá kho: mẹ gỡ cho anh khúc giữa.
- **Kết luận:** 004 `seen: khong`, nên không có câu kết nhận thức. Chỉ có việc anh làm: anh ăn khúc giữa, hoặc để nó lại trong bát (chọn khi viết). Người kể không gọi tên cái tử tế, không xác nhận cái uất. Câu đã được kiểm "năm roi là giá cái phích, ba roi là giá câu nói" giữ làm nhịp phụ của 033, không chốt bài học.
- **belief-out:** [[B.thuyen-004]] (chủ); [[B.thuyen-033]] có `origin` ở hàng này của lớp 1, nhưng lá không kể nó thành bài học.
- **Vật:** khúc cá; trả hai móc ch.0: *"Mi nói đi."*, *"cái bể nước… một tháng mười hai nào đó"*. **Dữ kiện có thể lộ ở cụm khác:** mẹ đã thấy (K10; lộ ở hồi phục nếu tác giả chọn).
- **Vần hiện tại:** áo sơ mi trắng: mẹ nhắn, anh gõ "Con cảm ơn mẹ", treo áo lên cái đinh, rồi mặc polo lên summit. Cụm đặt ở GĐ1 thì mở bằng vật nối, ví dụ một món mẹ gửi ra dịp Tết (câu 5).

#### Q1-005 · *Tờ giấy có chữ ký của mẹ*

- **Cược:** lớp trưởng (con cô hiệu phó) hay cho anh vào đội đá cầu; giờ kiểm tra Toán quay xuống xin xem câu cuối. Anh tính: nghiêng bài không phải nói, lại được chơi (bạn cùng lứa đơn giản, hướng 21).
- **Vỡ:** cô thu cả hai bài (tác giả 28/11). Lớp trưởng nói trước, chắc giọng: "bạn cứ nghiêng sang, con không xem". Anh đưa tờ nháp có cách giải riêng mà bài kia chép nguyên: sự thật có bằng chứng. "Giống nhau thì ai chép ai cô biết mô"; "còn cãi". Lớp trưởng được làm lại "vì chưa vi phạm lần nào"; học bạ ghi anh "gian lận". Cô bắt viết bản kiểm điểm; anh viết nhận chép bài, câu nào cũng tròn; mẹ ký mà không đọc.
- **Kết luận (đọc khớp):** lời nói dối trơn tru có chữ ký, sự thật có tờ nháp thì không. *Chỗ đứng nặng hơn sự thật* ([[LAW.truth.thuyen]] C2). Kết bằng hành động: anh gấp bản kiểm điểm làm tư, nộp đúng hạn.
- **belief-out:** [[B.thuyen-033]] (chặng "cần chỗ cao"; câu chữ `locked` dùng khung "lẽ phải", đổi khi tác giả duyệt).
- **Vật:** tờ giấy có chữ ký của mẹ (vật nối đã thử ở [[PROP-026]]).
- **Vần hiện tại:** lab: anh sửa lỗi cho chị Thảo, ghi *fix typo*, thầy khen chị. Cảnh hiện tại phải cho thấy *fix typo* là nước đi (luật cụm; lỗi đo ở [[PROP-026]]): ví dụ anh giữ bản sửa đầy đủ trong nhánh riêng.

#### Q1-006 · *Có tờ mới thì ra*

- **Cược:** mở bằng câu ở tủ kính, dựng lại trong lá: "Có tờ mới thì ra." Ba năm không có tờ mới (K3). Anh tự luyện Toán qua mạng ở quán net bằng tiền ăn sáng, vào vòng huyện Violympic, mang tờ chứng nhận về đặt cạnh tủ kính. **values:** *Cố hết sức.*
- **Vỡ:** mẹ: "thi trên máy là chơi game". Cùng tháng, giấy khen Văn huyện của anh Nam được chụp, kể ở mâm; ảnh cả nhà trên Facebook có người họ bình luận cân nặng của anh, mẹ thả tim. Tờ của anh nằm trong cặp.
- **Đọc ra thước (dữ kiện vừa đủ):** "tờ mới" là tờ có trên thước của mẹ. *Mình chưa chạm vạch; đây là một bài toán* ([[B.thuyen-024]] `ngo-nhan` lớp 4–5).
- **Lời giải (trước lớp 6 anh chạy theo vạch, K8):** lá số ([[OBJ-001]]), chữ "văn tinh"; mẹ cho nghỉ Toán thầy Lộc, học Văn. Anh học Văn thật. Cuối năm, tờ học sinh giỏi của anh vào hàng ngoài cùng tủ kính; tờ chị họ lùi vào trong; lần đầu mẹ đăng giấy khen của anh. Anh đứng trước tủ kính, nhìn tờ của mình, và đếm trong đầu các bài Toán của thầy Lộc mà anh còn nhớ.
- **belief-out:** [[B.thuyen-024]] (kết tinh: công nhận theo thước người cầm, đổi được, giá là thứ mình thích). **caused-by:** Q1-001 (via [[B.thuyen-024]]).
- **Vật:** hàng ngoài cùng của tủ kính.
- **Vần hiện tại:** summit, hai giây vỗ tay tính sẵn (đã đăng); cụm đặt ở tất niên, bài thử system architect: anh nộp đúng thứ hội đồng chấm muốn thấy, giữ bản thiết kế thật cho mình.

### Kiểm (bằng đọc)

- **Xương sống `locked 28/11`:** đủ năm chặng Q1 ở lớp 1. Lớp 2 kể bốn niềm tin (001, 002, 033, 024) và 004; chặng nâng cấp của 001 có lá riêng.
- **Tự đứng (P1):** sáu lá đều có cược, vỡ, kết luận trong lá. Q1-006 cần câu tủ kính: lá tự dựng lại câu ấy, không cần *Sợ* kể trước.
- **R5:** *chậm* ở Q1-002; *sai do thiếu dữ kiện* ở Q1-003 (thủng săm), Q1-004 (mẹ đã thấy). Các lựa chọn im ở Q1-002, Q1-005 có lý do riêng.
- **Hướng 19:** không lời bào chữa trên trang (K9).
- **`canon:check`:** lớp 2 chưa có file, nên chưa kiểm được bằng máy.

### Q2–Q5

Cách làm giống Q1: lớp 1 từ xương sống `locked 28/11` (mười ba chặng) và các neo `locked`; lớp 2 chọn lá theo cảnh hiện tại. Chờ tác giả mở lại (quyết định 28/11).

## Mở khóa (phải có lời tác giả trước chặng 3)

| Luật | Đang `locked` | Đề xuất |
| --- | --- | --- |
| [[PAST]] R4, đoạn *Chuỗi hồi tưởng* (30/10) | Đơn vị chèn là chuỗi; không xen chương hiện tại | Đoạn đầu R4 giữ. Thay đoạn 30/10 bằng: *Đơn vị chèn là **cụm**: một cảnh hiện tại khai báo niềm tin (nhân vật hành động theo nó, lăng kính đọc ra) và một interlude giải thích niềm tin ấy. Thứ tự kể đọc từ blueprint (`shows`, `mentions`, `recalls`), không theo thời gian sống. Giữa hai cụm được có chương hiện tại của mọi mạch. Interlude đứng ngoài lịch và mở bằng một câu anh viết dở.* |
| [[PAST]] R4, đoạn *Luật khung* (30/10) | Khung chỉ chứa nhịp QK và SL | Bỏ: cảnh khai báo của cụm có thể là nhịp ROM.TN hay THR.LAB |
| [[PAST.T]] R1 | Quãng 2 cùng chuỗi với quãng 1, chèn một lần sau đêm sân | *Interlude quãng 1 và quãng 2 chèn theo cụm ([[PAST]] R4), bắt đầu từ đêm sân sau summit; *Sợ*, *Tiếc nuối* là hai cụm đầu.* Sửa kèm dòng "lên trang" của G1, G2 |
| [[PAST.T]] R2 | Cuối quãng 1 có dòng "Ba năm cấp ba, em…" bị xóa | *Cụm quãng 1 **kể sau cùng*** có dòng ấy |
| Chuỗi mười ba interlude ([[PROP-003]] câu 10) | Thứ tự *Sợ* → … → *Phẫn uất* | Giải chuỗi; tên cảm xúc giữ làm tên cụm (tùy tác giả) |

## impact

- **Sau khi duyệt:** mục `timeline` ở [[PAST.T.Q1]] (lớp 1); bốn file lá mới và hai file lá cho cảnh đã đăng (`PAST.T.Q1-001`…`006`, `proposed`); niềm tin ngây thơ và value đi kèm (câu 6 bản 1). Lá cũ [[PAST.T-001]]…[[PAST.T-006]] chuyển `superseded`.
- **File `locked` cần trình câu chữ:** [[B.thuyen-001]] (chặng nâng cấp); [[B.thuyen-033]], [[B.thuyen-024]] (đổi chữ theo [[LAW.truth.thuyen]] C1); bốn luật ở mục *Mở khóa*.
- **Chương đã đăng:** *Tiếc nuối*, phần mua sách. Không sửa ch.0, ch.3, ch.5, *Sợ*.
- **Chặng 2 (bản đồ ghép):** nhận bảng *Ghép niềm tin ↔ cảnh hiện tại* làm đầu vào.

## questions

1. Duyệt hai lớp: bảng lớp 1 cùng mười một ràng buộc, và sáu lá lớp 2?
2. 001 trên trang: *Sợ* gánh 001 bằng đếm bánh, cái cổng giữ `origin`. Giữ thế, hay đổi `origin` của 001 sang đếm bánh (file `locked`)?
3. *Khúc giữa* chọn 004 làm niềm tin chủ, còn phích vỡ giữ `origin` của 033 nhưng không kể thành bài học của 033. Đồng ý?
4. *Giỏ cam* vần với Ngoại khóa 4 (*Trốn nhà đi đêm*), dùng ngược: được không, hay chọn cảnh lab?
5. Cụm *Khúc giữa* đặt ở Tết GĐ1: mẹ gửi gì ra Hà Nội?
6. Mở khóa bốn luật theo câu chữ trên?
7. Mẹ đã thấy em làm vỡ phích: giữ làm sự thật giấu? Có lộ ở hồi phục không?
