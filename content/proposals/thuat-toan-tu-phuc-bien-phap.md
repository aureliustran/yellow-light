---
id: PROP-030
kind: proposal
status: agreed
updated: 2026-12-01
by: arch
aliases: [thuật toán từ phức, biện pháp nghệ thuật, liên tưởng, renderer]
touches: ["[[SPEC.workflow]]", "[[OP]]", "[[TEC.lexicon.compound]]", "[[TEC.narration.color]]", "[[CH.thuyen.voice]]", "[[GUIDE.task.write-scene]]"]
sources:
  - "tác giả 01/12: đề xuất thuật toán sử dụng từ phức và biện pháp nghệ thuật; cần có sự liên tưởng, có thể vượt ra phạm vi event (bởi event là dữ liệu raw)"
  - "[[PROP-029]] (khung service: phễu, chọn theo thứ tự, trace)"
  - "tác giả 01/12: cần Style và law làm parameter; extract từ context, không pass vào"
---
# PROP-030 · Thuật toán từ phức và biện pháp nghệ thuật: liên tưởng theo vòng

## summary

Event là dữ liệu thô: chuyện gì xảy ra, ai, giá gì. Câu chữ là **lớp hiển thị** (render) của dữ liệu ấy, và chất liệu để render nằm **ngoài** event: giọng và nghề của người kể, vật đã mang nghĩa, hình ảnh đã lên trang, chủ đề của cả truyện. Đề xuất một renderer `REN.prose`: từ một beat, nó **liên tưởng** ra ngoài theo các vòng xa dần, lọc theo POV, chọn biện pháp theo kiểu quan hệ, rồi chọn từ phức chở được trường liên tưởng ấy. Luật từ phức ([[TEC.lexicon.compound]]) không đổi, nhưng thôi là cách làm: nó thành postcondition (kết quả phải là đa số từ phức), còn cách làm là liên tưởng.

## Vấn đề

- Luật hiện có là **tỉ lệ** ("từ phức là đa số"). Agent đáp ứng một tỉ lệ bằng cách thay từ đơn bằng từ đồng nghĩa dài hơn: đủ tỉ lệ mà không thêm nghĩa. Đây đúng là kiểu dùng tiêu chí thay cho công cụ mà tác giả nói ngày 30/11.
- Biện pháp nghệ thuật chưa có chỗ nào trong framework. [[TEC.narration.color]] có bảng màu giác quan (nguồn cho vòng gần), lexicon của [[CH.thuyen.voice]] có các trường (thiên văn, lập trình, hệ giá trị, đồ vật quá khứ), object có `meaning`. Đủ nguyên liệu, nhưng thiếu thuật toán nối chúng lại.
- Nếu chỉ nhìn trong event, hình ảnh sẽ là hình ảnh của cảnh: ghế, bát, mâm. Hình ảnh có sức nặng là hình ảnh **đã có lịch sử** (cái Casio từ ch.5) hoặc **đến từ đầu người kể** (vòng lặp không có điều kiện dừng).

## design

### Model mới trong Ctx (không phải kind mới)

```go
type Field struct {           // một trường liên tưởng
    ID     string             // "thien-van", "lap-trinh", "he-gia-tri", "que-ha-tinh", "den-vang"
    Ring   int                // khoảng cách tới beat (dưới)
    Owner  ID                 // ai được dùng: CH (POV), node, hay cả truyện
    Terms  []string           // từ, cụm từ phức của trường
    Source ID                 // lấy từ đâu: CH.thuyen.voice#lexicon, OBJ-001#meaning, chương đã đăng
}

type Image struct {           // một hình ảnh đã lên trang
    What    string            // "cái Casio dây kim loại"
    First   POST              // lần đầu
    Carried []string          // các nghĩa đã chở, theo thứ tự
}

// thêm vào Ctx, tooling resolve từ model có sẵn, không viết tay:
//   Fields []Field   // từ voice.lexicon của POV, OBJ.meaning, SET, node, axis, chủ đề
//   Images []Image   // từ chương đã đăng và các lá có changes trên OBJ
//   POV    CH        // ai đang liên tưởng
```

Không tạo kind mới: `Field` gom từ những gì đã có (lexicon, object, setting, axis); `Image` gom từ chương đã đăng.

### Năm vòng liên tưởng (vượt ra ngoài event)

| Vòng | Lấy từ | Ví dụ (giỗ ông, POV Thuyên) | Biện pháp hợp nhất |
| --- | --- | --- | --- |
| **0 · cảnh** | vật, âm thanh, giác quan có mặt; bảng màu [[TEC.narration.color]] | canh sóng ra mâm nhôm, chảy vào khe giữa đĩa giò và đĩa nem | chi tiết, hoán dụ |
| **1 · đầu người kể** | lexicon, nghề, tuổi của POV ([[CH.thuyen.voice]] `lexicon`, chặng `existential`) | điệp khúc "vẫn là thằng Nam" như một vòng lặp không có điều kiện dừng | ẩn dụ, so sánh trong trường của nhân vật |
| **2 · tuyến** | object có `meaning`, niềm tin, lá khác của node | cái Casio: thứ anh bỏ lại | biểu tượng, hoán dụ |
| **3 · truyện** | chủ đề, trục, hình ảnh đã lên trang (`Ctx.Images`) | đèn vàng: anh chỉ tiến khi đã đọc trước kết quả; ghế đỏ thành cây thước | motif, điệp xuyên chương, đảo nghĩa |
| **4 · ngoài truyện** | văn hóa, ca dao, đất Hà Tĩnh, tác phẩm khác (lời của mình) | mâm giỗ ba tầng như thứ bậc họ hàng | liên tưởng văn hóa, đối |

Vòng càng xa thì sức nặng càng lớn nhưng càng dễ lộ tay người viết. Vòng 4 chỉ được dùng khi POV có thể biết điều đó.

### Pipeline `REN.prose`

```go
func render(ctx Ctx, b Beat) (Prose, Trace) {
    law, st := ctx.Law(), ctx.Style()            // extract: tham số lấy từ context, không truyền vào
    anchor := Anchor(b)                          // L1: vật cụ thể + trạng thái POV + nghĩa cần chở (b.Meaning)
    var cands []Assoc
    for ring := 0; ring <= 4; ring++ {
        cands = append(cands, Associate(ctx, anchor, ring)...) // L2: liên tưởng, mỗi cái ghi vòng và nguồn
    }
    cands = povGate(law, st, cands)              // L3: chỉ giữ cái POV nghĩ ra được; law và luật của st.Reg lọc
    var vs []Variant
    for _, a := range cands {
        dev := Device(a.Relation)                // L4: kiểu quan hệ → biện pháp
        vs = append(vs, Lexicalize(ctx, a, dev)) // L5: chọn từ phức chở trường của a
    }
    best := pick(law, vs)                            // L6: chọn theo thứ tự (dưới); giữ một bản khác vòng
    ctx.Images.Thread(best)                      // L7: hình ảnh dùng lại phải thêm một nghĩa
    return best.Prose, trace(vs, best)
}
```

**L1 · Anchor (neo).** Mỗi câu quan trọng có ba thứ: một **vật cụ thể**, **trạng thái** của POV (tên trạng thái trong bảng màu, chỉ để người viết dùng, không lên trang) và **nghĩa phải chở** (`Beat.Meaning`). Biện pháp tồn tại để chở nghĩa ấy mà không gọi tên nó. Câu không có nghĩa phải chở thì không cần biện pháp: viết thẳng.

**L2 · Associate.** Từ vật neo, đi theo bốn kiểu quan hệ, mỗi vòng một lần:

| Quan hệ | Hỏi | Ra biện pháp |
| --- | --- | --- |
| **giống** | cái này giống cái gì trong trường X? | so sánh (nói ra), ẩn dụ (không nói) |
| **gần** | cái này nằm cạnh, chứa, thuộc về, thay cho cái gì? | hoán dụ, chi tiết đại diện |
| **lặp** | cái này đã xuất hiện ở đâu, mang nghĩa gì? | điệp (trong cảnh), motif (xuyên chương), đảo nghĩa |
| **ngược** | cái này đối nghịch với cái gì đang có mặt? | đối, tương phản, nói giảm |

Thêm hai biện pháp riêng của tiếng Việt, xét ở L5: **âm** (từ láy, điệp âm, vần lưng) và **nhịp** (câu dài dồn, câu cụt).

**L3 · povGate.** Loại liên tưởng mà POV không thể có:
- **trường của ai:** gần POV thì liên tưởng phải nằm trong `Fields` có `Owner` là POV. Người kể xa được dùng trường của truyện (vòng 3), nhưng không được dùng trường riêng của nhân vật khác;
- **tuổi, chặng:** Thuyên lớp 3 không có trường lập trình;
- **`forbidden` của giọng:** với Thuyên, không thuật ngữ tâm lý, không câu hỏi lớn thay cho chi tiết, không tả hành vi quan sát khi đọc người;
- **luật register:** R8 không tính từ chỉ đau và màu, R7 ít tính từ, R9 cho phép dồn;
- **luật gọi tên** (R4 của FAM.T và các luật tương tự): biện pháp không được thành cửa sau để gọi tên điều phải giấu.

**L4 · Device.** Biện pháp là **hệ quả** của kiểu quan hệ ở L2, không chọn trước. Không bao giờ bắt đầu từ "cảnh này cần một ẩn dụ".

**L5 · Lexicalize: từ phức đi theo trường.** Đây là chỗ hai việc gặp nhau. Với mỗi từ nội dung, xét bốn ứng viên (từ đơn, ghép Hán Việt, ghép thuần Việt, từ láy) và chọn theo thứ tự:
1. **Chở trường:** từ phức nào thuộc trường của liên tưởng thì thắng. Ví dụ "quỹ đạo", "điều kiện dừng": một từ mang cả nghĩa câu lẫn giọng người nghĩ ra nó. Từ ghép mà không thuộc trường nào thì chỉ là từ đồng nghĩa dài hơn.
2. **Hợp nhiệt độ:** Hán Việt lạnh, chính xác, đo đếm (hợp khinh, R8, tài liệu thiết kế); ghép thuần Việt gần, đời thường; từ láy là giác quan và âm thanh (hợp tủi, ấm, mong). Bảng màu của [[TEC.narration.color]] cho biết trạng thái nào cần nhiệt độ nào.
3. **Giữ nhịp:** đổi từ, không đổi số nhịp của câu ngắn (R3, R7, R8).
4. **Từ đơn có chủ đích:** câu chốt, nhịp cụt, chửi, âm đệm, từ vựng hệ giá trị dùng nguyên văn (*khuyết, sửa, đủ, chấm*). Từ đơn ở đây là một lựa chọn, ghi vào trace.

Tỉ lệ "từ phức là đa số" tự đạt khi mỗi từ phức được chọn vì nó chở một trường. Tỉ lệ giữ làm **post**, kiểm sau; không dùng làm cách làm.

**L6 · pick.** Với câu quan trọng, mỗi vòng có thể cho một bản. Chọn theo thứ tự từ điển, như `select` của [[PROP-029]]:
1. **chở nghĩa mà không gọi tên** (`Beat.Meaning` tới được người đọc);
2. **đúng POV** (đã qua L3, ưu tiên vòng của chính POV);
3. **mới:** không phải so sánh có sẵn ("nhanh như chớp"), trừ khi nhân vật nói sáo là một nét của giọng;
4. **ít lộ tay:** hòa thì vòng gần thắng vòng xa.

Giữ một bản khác vòng làm thay thế khi tác giả soát.

**L7 · Thread (xâu hình ảnh).** Liên tưởng đã lên trang thì thành `Image`. Lần dùng sau phải **thêm đúng một nghĩa** (post của `Recur`) hoặc đảo nghĩa có nói rõ (`Invert`). Đây là chỗ thuật toán vượt khỏi event: hình ảnh sống qua nhiều lá. Ví dụ Casio: ch.5 là món quà bố mua năm anh đỗ chuyên; giỗ ông là thứ anh bỏ lại; buổi trị liệu (c7) là thời gian bố trả lại.

### Style và law là tham số

Theo [workflow](../../docs/framework/workflow.md) (`agreed 01/12`, tác giả: *cần Style và law làm parameter*, rồi *extract từ context, k cần pass parameter vào*), `render` lấy `law` và `st` ra từ `ctx` ở dòng đầu, như mọi tool khác; operator `Associate`, `Lexicalize` cũng tự lấy `st` từ `ctx`. Ở tầng câu chữ, hai tham số này quyết định nhiều hơn ở tầng event:

- **`st` định hình liên tưởng.** `st.Tecs` là nguồn của vòng 0 (bảng màu của [[TEC.narration.color]] là một TEC), `st.Reg` cho liều và nhiệt độ từ ở L5 (R8 lạnh, liệt kê; R9 dồn), `st.Pats` cho biết beat nào là beat gánh hiệu quả (nơi được dùng hình ảnh vòng 3).
- **`st` liệt kê được.** Với câu gánh nghĩa, service có thể render cùng beat với hai context `ctx.WithStyle(…)` mà ô phase cho phép (ví dụ R1 chua và khối R9 ở FAM.T P2) và so; style ngoài ô cần lý do.
- **`law` luôn đủ, không đổi.** `law` lọc ở L3 (luật gọi tên, luật register, giọng địa phương) và ở L6; một biện pháp không được thành cửa sau cho điều luật bắt giấu.
- **[[TEC.lexicon.compound]] là một TEC trong `st`** (thuộc [[STY.default]], luôn bật): `render` đọc nó như tham số, và tỉ lệ của nó là post của L5.

### Liều (trần, không phải chỉ tiêu)

| Mức | Mặc định |
| --- | --- |
| một cảnh | **một hình ảnh chủ đạo** xâu suốt cảnh; các câu còn lại dùng chi tiết hoặc hoán dụ vòng 0 |
| một đoạn | một trường liên tưởng (không trộn ẩn dụ của hai trường trong một đoạn) |
| ẩn dụ, so sánh mạnh (vòng 1–4), theo `st.Reg` | R7, R8: 0–1 mỗi cảnh · R1, R2: 2–3 · R9 khối độc thoại: được dồn, một trường |
| hình ảnh vòng 3 (motif của truyện) | chỉ ở beat gánh hiệu quả của lá |

### Toán tử mới cho [[OP]], mục "On words"

| Operator | Signature | post |
| --- | --- | --- |
| `Anchor` | `Anchor(b Beat) Anchor` | có vật cụ thể; nghĩa phải chở lấy từ `b.Meaning`, không tự đặt |
| `Associate` | `Associate(ctx, a Anchor, ring int) []Assoc` | mỗi liên tưởng ghi vòng, nguồn (`Field.Source`) và kiểu quan hệ |
| `Lexicalize` | `Lexicalize(ctx, a Assoc, d Device) Variant` | mỗi từ phức được chọn hoặc thuộc trường của `a`, hoặc có lý do nhiệt độ; mỗi từ đơn có chủ đích được ghi lại |
| `Thread` | `Thread(img Image, v Variant) Image` | lần quay lại thêm đúng một nghĩa, hoặc đảo nghĩa có nói rõ |

### Ví dụ chạy trên câu R9 của bản nháp giỗ ông

**Beat 3** của [[FAM.T-001]]. Nghĩa phải chở: *thành công của anh vẫn được đo bằng con nhà bác Hùng*. Vật neo: cái ghế nhựa đỏ trống.

| Vòng | Liên tưởng | Quan hệ → biện pháp | Câu (từ phức theo trường) | Kết quả |
| --- | --- | --- | --- | --- |
| 0 | ghế trống ở mâm trên | gần → hoán dụ | "mạ đo con bằng cái ghế đỏ kia, bằng cái người không có mặt" | **giữ** (bản nháp đang dùng) |
| 1 | điệp khúc "vẫn là thằng Nam" ~ vòng lặp | giống → ẩn dụ, trường lập trình | "hai mươi năm chạy một vòng lặp không có điều kiện dừng, biến so sánh chưa bao giờ đổi tên" | thay thế: mới, đúng giọng kỹ sư; nhưng trộn với trường "thước" trong cùng khối R9 nên để ở câu cuối khối |
| 2 | cây thước di động ([[FN.thuyen.thieu]]) | lặp → điệp | "cái vạch vẫn là thằng Nam" ×3 | **giữ** (đã có) |
| 3 | đèn vàng: anh chỉ tiến khi đọc trước kết quả | ngược → tương phản | anh rút điện thoại *trước* khi biết mẹ sẽ phản ứng thế nào | để dành: motif của truyện chỉ dùng ở beat gánh hiệu quả; beat 3 đã gánh bằng lời khoe |
| 4 | mâm ba tầng ~ thứ bậc họ hàng | giống → ẩn dụ văn hóa | "năm ngoái anh còn ngồi mâm dưới" | **giữ** (đã có ở dạng chi tiết, không nói ra) |

Trace ghi lại vì sao vòng 3 bị để dành: thuật toán làm cho việc *không dùng* một hình ảnh cũng có lý do.

## options

| Mức | Làm gì | Được | Mất |
| --- | --- | --- | --- |
| A · nhẹ | thêm mục "On words" (4 toán tử) vào [[OP]] + một bước trong playbook `write-scene` | không thêm file, không thêm khái niệm | liên tưởng vẫn là lời dặn; `Fields`, `Images` không có ai gom, agent tự nhớ |
| **B · vừa** | A + `engine/REN.prose.md` (renderer, pipeline L1–L7) + `Fields`, `Images` vào `Ctx` trong [workflow](../../docs/framework/workflow.md) + bản nháp ghi trace hình ảnh ở "Ghi chú cho tác giả" | có tool gọi được; trường liên tưởng lấy từ model có sẵn; hình ảnh có lịch sử trong ghi chú | `Images` vẫn gom tay từ ghi chú bản nháp |
| C · mạnh | B + view sinh tự động `_views/images.md` (hình ảnh đã lên trang, lần nào, chở nghĩa gì) + check: hình ảnh quay lại mà không thêm nghĩa thì cảnh báo | hình ảnh xuyên chương được kiểm như belief usage | cần đánh dấu hình ảnh trong chương đã đăng; `posts/` ở phiên khác |

## recommendation

**Tác giả 01/12: duyệt B.** Đã làm cùng ngày: kind `renderer` ([[SCH.renderer]]; `ids.md`, `model.md`, `layout.md`, README); [[REN.prose]] (pipeline L1–L7, vòng, liều); mục *On words* trong [[OP]]; `POV`, `Fields`, `Images` trong `Ctx` và mục *Renderers* của [[SPEC.workflow]]; bước 2 của playbook `write-scene`. Câu 2–4 chưa trả lời riêng: giữ như bản đề xuất (năm vòng, một hình ảnh chủ đạo mỗi cảnh, vòng 4 không trích nguyên văn). Còn: chạy thử trên hai bản nháp.

**Sửa 01/12 ([[PROP-031]]):** `Device(relation)` thay bằng các operator của mục *Devices* trong [[OP]], chọn theo `relation`; `REN.prose` gọi `Harvest` sau khi tác giả giữ một biến thể.

**B, rồi chạy thử.** Chạy `REN.prose` trên hai bản nháp đã có ([[ROM.TN-003]] cửa kính, [[FAM.T-001]] giỗ ông). Mỗi câu quan trọng có trace vòng → biện pháp → từ; tác giả so với bản cũ. Làm C khi một hình ảnh đã quay lại qua ba lá.

**Phạm vi:** `lib/` (nơi có [[TEC.lexicon.compound]], [[TEC.narration.color]]) đang ở phiên khác. Đề xuất này không sửa `lib/`: luật từ phức giữ nguyên chữ; `REN.prose` ghi rằng tỉ lệ là post của nó. Nếu tác giả muốn, thêm một dòng vào `steps` của [[TEC.lexicon.compound]] trỏ tới `REN.prose`, nhưng việc ấy để phiên `lib/` làm.

## impact

- Không đổi canon, không đổi status entity nào.
- [[TEC.lexicon.compound]] (`locked`): không đổi chữ; đổi vai trò, từ cách làm thành post.
- Playbook `write-scene` bước 2: gọi `REN.prose` cho các câu gánh nghĩa; phần còn lại viết thẳng.

## questions

1. ~~Mức B?~~ Tác giả 01/12: **duyệt B**.
2. Năm vòng: có thiếu nguồn nào tác giả muốn agent liên tưởng tới không (ví dụ thời sự 2027, mạng xã hội, ngôn ngữ của lab)?
3. Liều: "một hình ảnh chủ đạo mỗi cảnh" có quá chặt với R1 hài không?
4. Vòng 4 (ngoài truyện): có cho phép trích ca dao, tục ngữ nguyên văn không? Đây là văn hóa chung, khác với lời của một tác phẩm.
