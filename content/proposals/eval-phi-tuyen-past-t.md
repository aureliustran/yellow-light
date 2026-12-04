---
id: PROP-026
kind: proposal
status: proposed
updated: 2026-12-04
by: PAST
aliases: ["eval-phi-tuyen-past-t", "đánh giá kể phi tuyến"]
touches: ["[[PAST.T]]", "[[PAST]]"]
sources:
  - "tác giả 4/12: đề xuất lồng PAST.T vào các storyline khác (MĐ → GĐ1), cảnh hiện tại khai báo niềm tin, interlude giải thích; \"m hãy làm phần evaluation này. còn việc xử lý toàn bộ past.t lồng ghép vào storyline khác t nghĩ sẽ để session khác làm\""
  - "[[assets/samples/mau-phi-tuyen-033-006|assets/samples/mau-phi-tuyen-033-006.md]] (văn bản thử)"
---
# PROP-026 · Đánh giá: Claude có viết PAST.T lồng ghép phi tuyến được không

## summary

Bài thử nhỏ: hai cụm (cảnh hiện tại khai báo niềm tin → interlude giải thích), kể ngược thứ tự sống (lớp 7 trước, lớp 4 sau), một câu móc ở cụm trước trả ở cụm sau. Một người đọc độc lập (một agent mới, không có ngữ cảnh phiên, không đọc repo, chỉ đọc văn bản theo thứ tự kể) báo lại.

**Kết quả:** phần đáng lo nhất (người đọc theo được dòng thời gian, móc câu, quan hệ nhân quả khi kể ngược) **đạt** ở quy mô này. Lỗi tìm thấy là lỗi viết (giải thích quá tay, chốt bài học nhiều lần, xưng hô không thống nhất, giọng già hơn tuổi), không phải lỗi theo dõi. Quy mô thử quá nhỏ để kết luận cho cả PAST.T; điều kiện để mở rộng ở mục *recommendation*.

## options

Thiết kế bài thử:

| Mục | Chọn |
| --- | --- |
| Chuỗi niềm tin | [[B.thuyen-033]] (lớp 4) là cha của [[B.thuyen-006]] *Cãi thì tốn, lách thì không* (lớp 7, đêm bẻ roi) |
| Thứ tự sống | lớp 4 (cho xem bài, bản kiểm điểm) → lớp 7 (bẻ roi) |
| Thứ tự kể | cụm 1: cảnh hiện tại (quán lẩu, Phong nói sai con số, anh không cãi, gửi đường dẫn cho Nhi lúc nửa đêm) → interlude lớp 7; cụm 2: cảnh hiện tại (lab, sửa lỗi cho chị Thảo, ghi *fix typo*, thầy khen chị) → interlude lớp 4 |
| Móc câu | cụm 1: "Anh biết điều đó từ năm lớp bốn, từ một tờ giấy có chữ ký của mẹ." → cụm 2 trả: mẹ ký bản kiểm điểm mà không đọc |
| Nguồn | lá chưa duyệt của [[PROP-025]]; bản nháp *Hai nửa* (`claude/ban-nhap/thu-v5/mau-ch06-hai-nua.md`); cảnh hiện tại là giả định (ROM.TN, THR.LAB chưa có lá) |
| Người đọc | một agent mới, chỉ nhận văn bản theo thứ tự kể, trả lời bảy câu (dòng thời gian, móc câu, hồi tưởng có giải thích hiện tại không, cụm sau đổi cách hiểu cụm trước ra sao, chỗ giải thích quá tay, cảm xúc, góp ý) |

## recommendation

### Kết quả theo câu hỏi

| Câu | Kết quả | Trích báo cáo |
| --- | --- | --- |
| Dòng thời gian | **đạt**: dựng lại đúng thứ tự 8 tuổi → lớp 4 → lớp 7 → hiện tại | "Nhìn chung tôi theo được." |
| Móc câu | **đạt**: móc không gây khó chịu, trả trọn | "'từ một tờ giấy có chữ ký của mẹ' là một móc câu tốt… Cụm 2 trả lời trọn và thỏa" |
| Hồi tưởng giải thích hiện tại | **đạt** ở cụm 1; **nửa** ở cụm 2 | cụm 1: "rất khớp"; cụm 2: không rõ *fix typo* là cam chịu hay một nước cờ |
| Kể ngược làm sâu hay mâu thuẫn | **làm sâu** | "'Người lớn không hỏi cô' giờ có gốc… 'Ừ, nhanh thật' thành họ hàng với bản kiểm điểm 'câu nào cũng tròn'" |
| Giải thích quá tay | **lỗi** | cụm 2 chốt bài học ba lần; đoạn đêm lớp 7 có ba câu cùng một ý; câu giải thích trước "Cãi thì tốn" |
| Cảm xúc | **đạt** ở hồi tưởng; **không** ở cảnh lab | thương nhất ở "Anh vỗ tay."; cảnh lab "lạnh, kỹ thuật" |
| Giọng hợp tuổi | **lỗi** một chỗ | "Có những đường đi tới cùng một chỗ…" là giọng người 20 tuổi |

Lỗi khác: lời kể gọi "mạ" ở cụm 1, "mẹ" ở cụm 2, nên người đọc tưởng là hai người (nguồn: bản nháp *Hai nửa* dùng "Mạ", *Sợ* đã đăng dùng "mẹ"; chương đã đăng thắng). Chi tiết "ngôi sao đã tắt" treo, không đóng. Rủi ro do thứ tự kể: bài học lớp 4 (cam chịu) đến sau bài học lớp 7 (đi đường vòng), nên cảnh lab dễ đọc như một bước lùi.

### Đối chiếu với tự đánh giá trước bài thử

Trước bài thử Claude nêu bốn rủi ro: bỏ sót ràng buộc, không có trí nhớ giữa phiên, lộ sớm hoặc nhắc thứ chưa kể, giải thích quá tay. Bài thử xác nhận **giải thích quá tay**, và thêm **xưng hô không thống nhất** (một dạng bỏ sót ràng buộc). Không thấy lộ sớm hay nhắc thứ chưa kể. Hai rủi ro còn lại (trí nhớ giữa phiên, ràng buộc ở quy mô lớn) bài thử này không đo được.

### Giới hạn của bài thử

- Nhỏ: hai cụm, khoảng chín trăm sáu mươi chữ, một quan hệ cha con niềm tin, một móc câu.
- Hai cụm đứng sát nhau; trong truyện thật giữa hai cụm có nhiều chương, và trí nhớ của người đọc phai: chưa đo.
- Người đọc cùng họ mô hình với người viết: độc lập về ngữ cảnh, không độc lập về khẩu vị.
- Claude biết đây là bài thử và viết cẩn thận hơn mức thường.
- Chưa có sổ "người đọc đã biết gì" và phép kiểm tự động; bài thử nhỏ nên theo dõi bằng tay được, quy mô PAST.T thì không.

### Kết luận

Có thể viết lồng ghép phi tuyến, **với điều kiện**:

1. **Thiết kế tuyến tính, kể phi tuyến:** lá PAST.T thiết kế theo thời gian sống với `causes` và chặng niềm tin; blueprint giữ thứ tự kể.
2. **Bản tóm cho từng cụm:** cần người đọc đã biết gì, lộ gì, giấu gì (`must-show`, `must-hide`; ba mức khoảng hở của [[TEC.interiority.self-inference]]).
3. **Sổ người đọc biết gì** sinh từ blueprint, và **một phép kiểm** trong `canon:check`: cụm nhắc lá chưa kể thì báo lỗi, trừ khi đánh dấu "biết sau" hoặc chỉ gợi.
4. **Luật viết cho cụm**, rút từ bài thử: mỗi cụm chốt bài học **một lần** (ưu tiên kết bằng hành động, như "Anh vỗ tay."); câu kết luận trong hồi tưởng giữ giọng đúng tuổi, phần khái quát chuyển sang cảnh hiện tại; cụm kể sau mà là gốc của cụm kể trước thì mở bằng một vật nối hai cụm (ví dụ "Tờ giấy có chữ ký của mẹ là bản kiểm điểm năm lớp bốn."); cảnh hiện tại có một nhịp cho thấy hành vi là lựa chọn (*fix typo* là nước đi, không phải buông xuôi); xưng hô trong lời kể theo chương đã đăng.
5. **Bài thử thứ hai trước khi làm cả PAST.T:** bốn đến năm cụm, có chương hiện tại thật ở giữa, có ít nhất hai quan hệ cha con niềm tin; tác giả đọc cùng người đọc độc lập.

Việc lồng toàn bộ PAST.T vào các storyline khác: tác giả giao cho một session khác (4/12).

## decisions 4/12

- **Điều kiện 1 (tác giả):** viết storylines đầy đủ của PAST.T trước, đủ mọi event, tập trung hơn vào niềm tin và giảm số lượng; sau đó blueprint chèn event PAST.T vào chỗ phù hợp theo thứ tự phi tuyến.
- **Điều kiện 3 (tác giả):** blueprint đã ghi event nào được viết hoặc đã hoạch định vị trí cụ thể trong truyện (vai `shows`, `mentions`, `recalls` theo từng chương); **không cần sổ riêng**. Người đọc biết gì tới chương N đọc thẳng từ các blueprint 1…N.
- **Điều kiện 2:** tác giả yêu cầu kiểm entity của event (lá) đã đủ thông tin chưa (kết quả trong hội thoại 4/12).
- **Điều kiện 4, 5:** tác giả chưa hiểu; Claude giải thích lại (4/12).

- **Mạng nhân quả `locked 4/12` (tác giả: "chốt đi, và commit"):** quan hệ nhân quả là mạng có hướng, nhiều-nhiều, giữa event và node bất kể storyline, mang `via` niềm tin. Claude chốt các chỗ còn mở theo đề xuất: tên trường `caused-by`, khai ở phía kết quả (phía `causes` sinh tự động), phép kiểm `LAW.check.causal` (mục *Causal network* của `docs/framework/relationships.md`), view gợi ý `content/_views/causal.md`. Thay trường `causes` cũ (chưa file nào dùng).

## questions

1. Kết luận trên có đủ để giao việc lồng ghép cho session khác không, hay cần bài thử thứ hai trước?
2. Năm luật viết cho cụm (mục 4 của kết luận): ghi thành style trong `lib/` không?
3. Xưng hô trong lời kể quá khứ: "mẹ" (theo *Sợ*) cho mọi interlude?
