---
id: PROP-031
kind: proposal
status: agreed
updated: 2026-12-01
by: arch
aliases: [harvest, kho từ phức, biện pháp là operator, nhận diện biện pháp]
touches: ["[[OP]]", "[[REN.prose]]", "[[GEN.embed]]", "[[TEC.lexicon.compound]]", "[[STY.default]]", "[[SPEC.workflow]]"]
sources:
  - "tác giả 01/12: đề xuất kho biện pháp nghệ thuật trong ngữ văn và kho từ phức (hoặc link đến kho từ phức) extracted từ các tình tiết được tham khảo và collect trên mạng; có thể build thuật toán cho việc này"
  - "tác giả 01/12: không làm thuật toán generator; các generator có thể sử dụng harvest, ít nhất là đẩy cách sử dụng từ (từ phức) vào STO và STY và nhận diện biện pháp nghệ thuật phù hợp; số lượng biện pháp kiểu gì cũng hardcode nên đẩy ra khỏi STO, tìm entity phù hợp hơn"
  - "tác giả 01/12: biện pháp là operator; viết PROP-031"
  - "[[PROP-030]] (REN.prose: liên tưởng theo vòng, Device(relation), Lexicalize)"
---
# PROP-031 · Harvest và biện pháp là operator

## summary

Ba chỗ cho ba loại thứ. **Biện pháp nghệ thuật** là tập đóng, nên là code: mỗi biện pháp một operator trong [[OP]], có chiều sinh và chiều nhận diện. **Từ phức** là dữ liệu lớn dần: store `STO.tu-phuc`, kèm link tra từ điển bên ngoài. **Cách dùng từ của truyện này** là kỹ thuật: style (mẫu của [[TEC.lexicon.compound]], `TEC.lexicon.*` mới, preset [[STY.default]]). Nối ba chỗ là operator `Harvest`, do các generator và renderer gọi khi chúng đọc nguồn. Không có generator riêng cho việc thu thập.

## 1 · Biện pháp là operator (mục `Devices` trong OP)

Mỗi hàng có hai chiều: **sinh** (một liên tưởng thành một câu) và **nhận diện** (tìm biện pháp này trong một đoạn văn). `relation` là khóa nối với bước liên tưởng của [[REN.prose]]: `Device(relation)` không còn là hàm riêng, mà chọn mọi operator có `relation` khớp và chạy chúng như các slot.

```go
Simile(ctx, a Assoc) Variant          // sinh
RecognizeSimile(text string) []Hit    // nhận diện: cùng hàng, chiều ngược
```

Cột: biện pháp · `relation` · sinh · nhận diện (dấu hiệu) · `pre` · `post` · rủi ro.

| Biện pháp | relation | Dấu hiệu nhận diện | pre | post | Rủi ro |
| --- | --- | --- | --- | --- | --- |
| `Simile` so sánh | giống, nói ra | hai vế nối bằng *như, tựa, giống, hơn, bằng, là* | hai vế khác loại | vế so sánh nằm trong trường của POV | sáo ("nhanh như chớp") |
| `Metaphor` ẩn dụ (hình thức, cách thức, phẩm chất, chuyển đổi cảm giác) | giống, không nói | một sự vật được gọi bằng tên sự vật khác cùng nét giống; vế được so vắng | có một nét giống đọc ra được | người đọc tự dựng lại vế vắng | trộn hai trường trong một đoạn |
| `Metonymy` hoán dụ (bộ phận–toàn thể, vật chứa–vật bị chứa, dấu hiệu–sự vật, cụ thể–trừu tượng) | gần | một sự vật được gọi bằng tên sự vật đi liền với nó | quan hệ gần có thật trong cảnh hoặc trong tuyến | thay được mà không mất nghĩa | ít; hợp R7, R8 |
| `Personify` nhân hóa | giống (người) | vật được gọi, tả, hoặc nói như người | POV có thể nhìn vật như người | không biến cảnh thành ngụ ngôn | va giọng lạnh (R8) |
| `Repeat` điệp (từ, ngữ, cấu trúc; nối tiếp, cách quãng, vòng) | lặp | một từ, ngữ hay cấu trúc lặp lại có chủ đích | lần lặp dồn hoặc đổi nghĩa | mỗi lần lặp nặng hơn lần trước | lặp vì thiếu từ |
| `Motif` biểu tượng xuyên chương | lặp (xuyên lá) | một vật hay hình ảnh trong `Images` quay lại | có trong `ctx.Images()` | thêm đúng một nghĩa (post của `Thread`) | dùng ở beat không gánh hiệu quả |
| `Enumerate` liệt kê | lặp (cùng loại) | chuỗi từ hoặc cụm cùng chức năng | các vế cùng loại | chuỗi dồn tới một vế chốt | thành danh sách khô (trừ R8, nơi khô là chủ đích) |
| `Contrast` đối, tương phản | ngược | hai vế đối nghịch đặt cạnh nhau, cân về cấu trúc | có hai điều nghịch nhau đang có mặt | người đọc thấy khoảng cách mà không cần ai giảng | lộ tay khi quá cân |
| `Hyperbole` nói quá | ngược (phóng lên) | mức độ vượt xa thực tế | register cho phép (hài, R1) | người đọc biết là quá | va R7, R8 |
| `Understate` nói giảm, nói tránh | ngược (nén xuống) | điều nặng được nói bằng chữ nhẹ hoặc vòng | điều nặng có mặt | sức nặng tới người đọc qua cái được giấu | thành né tránh hẳn |
| `Pun` chơi chữ | âm | một chữ hay âm mang hai nghĩa cùng lúc | hai nghĩa đều có trong cảnh | cả hai nghĩa đọc được | gượng |
| `Rhetorical` câu hỏi tu từ | ngược (hỏi để khẳng định) | câu hỏi không chờ trả lời | POV có thói quen ấy | câu hỏi tự trả lời được | va `forbidden` của Thuyên (câu hỏi lớn thay chi tiết) |
| `Invert` đảo ngữ | nhịp | thành phần câu đổi chỗ để nhấn | có thành phần cần nhấn | nhấn đúng chỗ, không thành văn cổ | kiểu cách |
| `Reduplicate` từ láy làm hình | âm | từ láy gánh hình ảnh hoặc âm thanh của cảnh | chi tiết giác quan có mặt | âm khớp nhiệt độ của trạng thái ([[TEC.narration.color]]) | láy dồn thành rườm |

Tên `Invert` đã dùng cho operator gọi lại chương đã đăng. Biện pháp đảo ngữ nên đổi tên, ví dụ `Hyperbaton`, khi thêm vào [[OP]].

**`Recognize(ctx, text) []Hit`** chạy chiều nhận diện của mọi hàng. Gọi ở ba chỗ:
- trong `Extract` của [[GEN.embed]]: `RefStyle.Moves` có kiểu là `[]Hit`, thay cho chữ tự do;
- trong `Harvest` (dưới);
- trong `post` của [[REN.prose]]: đếm liều thật theo bảng `dose`, không ước.

**Cái không nằm trong operator:** cách dùng riêng của truyện (liều theo register, cấm theo luật, mẫu đã giữ). Phần ấy là style: khi một biện pháp có cách dùng riêng đủ rõ, đề xuất một TEC trong `lib/`. Harvest đổ mẫu vào TEC đó.

## 2 · Harvest là operator (mục `On sources` trong OP)

```go
func Harvest(ctx Ctx, src Source) (words []WordRow, usage []Sample, hits []Hit)
// Source: Ref | POST | Variant | WebPage
```

Generator và renderer gọi `Harvest` khi chúng đã đọc một nguồn, rồi trả kết quả phụ như `[]Gap` của [[GEN.embed]]. Mọi dòng thu được đều `proposed`; tác giả duyệt theo lô.

| Ai gọi | Lúc nào | Nguồn |
| --- | --- | --- |
| [[GEN.embed]] | sau `Extract(ref)` | tình tiết tham khảo |
| [[REN.prose]] | sau khi tác giả giữ một biến thể | câu của mình |
| playbook `write-scene` | sau khi chương đăng | chương đã đăng |
| playbook nhỏ, tác giả đưa link | theo yêu cầu | trang web (không có generator nào đọc) |

### Thân hàm

1. **Đọc theo trường.** Chỉ xét những gì thuộc một `Field` đang có trong `ctx.Fields()`. Từ không có trường nào thì không thu.
2. **Nhận diện:** `Recognize(ctx, text)` → `hits`.
3. **Tách từ phức:** từ ghép Hán Việt, ghép thuần Việt, láy (toàn, bộ phận); gắn trường và nhiệt độ (lạnh/chính xác, gần/đời thường, giác quan/âm thanh).
4. **Kiểm từ:** tra ở tầng link (dưới). Không có trong nguồn tra thì loại, ghi `dropped`.
5. **Tách cách dùng:** từ nào, ở register nào, với trạng thái nào, gánh biện pháp nào → `usage` (một mẫu).
6. **Lời của mình:** mẫu và `hits` chỉ giữ từ đơn lẻ và tóm tắt bằng lời của mình; không giữ câu của tác phẩm hay của trang web.
7. **Gộp trùng:** từ đã có thì thêm nguồn; mẫu cùng cách dùng thì giữ mẫu gần truyện hơn (chương của mình → ref → web).

## 3 · Ba đích

| Đầu ra | Đích | Vì sao |
| --- | --- | --- |
| `words` | **`STO.tu-phuc`** (mới) | dữ liệu tra thuần ([[SCH.store]]): từ · loại · trường (link về model sở hữu) · nhiệt độ · ai dùng được (POV, chặng tuổi) · nguồn · link tra · status từng dòng |
| `usage` | **style** | cách dùng là kỹ thuật: điền `samples` của [[TEC.lexicon.compound]] (hiện `none`); khi một cách dùng lặp lại ở ba mẫu được giữ, đề xuất `TEC.lexicon.<tên>`; nếu nó nên luôn bật, đề xuất thêm vào [[STY.default]] |
| `hits` | mẫu của biện pháp | thành mẫu trong TEC của biện pháp đó (nếu có), hoặc ghi vào log của generator đã gọi |

**Tầng link tra từ:** `STO.tu-phuc` có một bảng nguồn tra, chỉ tên và link, không chép định nghĩa: Wiktionary tiếng Việt (CC BY-SA), bộ từ điển trong thư viện `underthesea`, từ điển Hoàng Phê (tra tay). Giấy phép kiểm lại khi dựng.

**Không vào `STO.tu-phuc`:** từ Hà Tĩnh (đã có `STO.ha-tinh`); từ hệ giá trị của nhân vật (*khuyết, sửa, đủ*: nằm trong lexicon của giọng, trường trỏ về đó).

**Phạm vi:** `lib/` (TEC, STY) đang ở phiên khác. Harvest chỉ trả đề xuất cho `lib/` ở dạng gap; phiên `lib/` hoặc tác giả ghi vào.

## 4 · Vòng nâng cấp và loại bỏ

- Log của [[REN.prose]] ghi biến thể nào được giữ, với biện pháp nào, từ nào.
- Dòng của `STO.tu-phuc` được giữ ở ba lần chạy → đề xuất `chốt`; chưa được chọn sau năm lần chạy có trường của nó → đề xuất xóa.
- Một biện pháp không bao giờ qua `pre` ở register nào của truyện → ghi chú ở hàng của nó, không xóa (danh mục là đóng).

Các con số trên là mặc định, sửa được qua log, như ngân sách của [[PROP-029]].

## options

| Mức | Làm gì | Được | Mất |
| --- | --- | --- | --- |
| A | mục `Devices` trong [[OP]] + `Recognize`; REN.prose chọn biện pháp qua `relation` | danh mục có một chỗ, nhận diện được; không thêm store | từ phức và cách dùng vẫn không có chỗ lớn dần |
| **B** | A + `Harvest` (mục `On sources`) + `STO.tu-phuc` (bảng nguồn tra + bảng từ theo trường) + GEN.embed, REN.prose gọi Harvest + playbook nhỏ cho link web | đủ ba đích; kho lớn lên theo mỗi lần chạy | thêm một store; ghi vào `lib/` phải qua phiên khác |
| C | B + tải danh sách từ về máy để `canon:check` kiểm từ trong `STO.tu-phuc` tự động | bắt được từ bịa | phải tải file ngoài (cần tác giả cho phép, kiểm giấy phép) |

## recommendation

**Tác giả 01/12: duyệt B, áp luôn.** Đã làm cùng ngày: [[OP]] mục *Devices* (14 hàng; đảo ngữ tên `Hyperbaton`) và *On sources* (`Recognize`, `Harvest`), `RefStyle.Moves []Hit`; [[REN.prose]] chọn biện pháp theo `relation`, gọi `Harvest` sau khi tác giả giữ, `post` đếm liều bằng `Recognize`; [[GEN.embed]] gọi `Harvest` sau `Extract`; [[STO.tu-phuc]] (bảng nguồn tra, ba trường đầu từ lexicon của [[CH.thuyen.voice]], mọi dòng `tra: chưa`); playbook `harvest-sources` và dòng route trong GUIDELINES; đoạn *Devices and harvest* trong [[SPEC.workflow]]; bước 2 của `write-scene`. Câu 2–4 chưa trả lời riêng: giữ như đề xuất.

**B.** Khi duyệt:
- [[OP]]: thêm hai mục `Devices` (14 hàng, đổi tên đảo ngữ để không trùng `Invert`) và `On sources` (`Harvest`, `Recognize`);
- [[REN.prose]]: bỏ hàm `Device`, chọn operator theo `relation`, gọi `Harvest` sau khi tác giả giữ; `post` đếm liều bằng `Recognize`;
- [[GEN.embed]]: `RefStyle.Moves` thành `[]Hit`, gọi `Harvest` sau `Extract`;
- tạo `storage/STO.tu-phuc.md` với bảng nguồn tra và các trường đầu tiên (lấy từ lexicon có sẵn của [[CH.thuyen.voice]]: thiên văn, lập trình, đồ vật quá khứ);
- [[SPEC.workflow]]: một đoạn về `Harvest`;
- một playbook nhỏ `harvest-sources` cho link web.

## impact

- Không đổi canon, không đổi status entity nào.
- [[PROP-030]]: `Device(relation)` được thay bằng việc chọn operator theo `relation`.
- `lib/`: chỉ nhận đề xuất dạng gap, không bị ghi thẳng.

## questions

1. ~~Duyệt mức B?~~ Tác giả 01/12: **duyệt B, áp luôn**.
2. Danh mục 14 hàng: thêm hay bớt biện pháp nào (ví dụ dòng ý thức, gián cách của văn xuôi hiện đại)?
3. Ngưỡng nâng cấp, loại bỏ (ba lần giữ, năm lần không chọn) có hợp không?
4. Nguồn tra từ: có nguồn nào tác giả muốn dùng ngoài Wiktionary, `underthesea`, Hoàng Phê?
