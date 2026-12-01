---
id: PROP-028
kind: proposal
status: proposed
updated: 2026-12-01
by: arch
aliases: [chạy thử GEN.embed lần 3, embed THR.LAB danh sách]
touches: ["[[GEN.embed]]", "[[OP]]", "[[THR.LAB]]", "[[CH.thuyen]]", "[[ROM.TN-003]]"]
sources:
  - "tác giả 01/12: chạy thử GEN.embed, full content cho embed"
  - "[[PROP-027]] câu 3: người bị gạt ở lab cần một lá ở tuyến lab"
  - "proposals/th-mang-luoi-loi-ich.md TC6, TC8 (PROP-021, proposed)"
  - "assets/legacy/02-mach-truyen.md 'Luật chơi tầng 17' (email production 17/5/2027; ai bị bắt đang tranh thì mất trước; Hà My thua vì luật này ở ch.36 cũ): chất liệu v1"
  - "01-mach-truyen-v2.md §4.2 (thích nghi → thao túng → thủ đoạn chủ động; ván tầng 17 chuyển sang tấn công)"
---
# PROP-028 · Chạy thử GEN.embed lần 3: THR.LAB, ván danh sách (full content)

## summary

Lần chạy thứ ba, ghi **đủ giá trị ở mọi bước** của [[GEN.embed]]: model `Ref` đầy đủ, kết quả `Extract`, `Cast`, `MatchStyle` của [[OP]], từng beat sau khi `seat`, và event ráp xong như sẽ lưu. Slot: [[THR.LAB]], P2 (mức SSS), ván danh sách nhân sự vận hành (TC6). Lá này cũng là gốc cho câu Nhi hỏi ở [[ROM.TN-003]]. 12 tình tiết, lọc vai còn 4, `Extract` loại thêm 1; 6 ứng viên, chọn c2 (*Dế Mèn phiêu lưu ký*, đoạn Dế Choắt, đảo ở kết), giữ c3 (*The Social Network*) làm thay thế. Chưa tạo lá.

## 1 · run

**Slot:** THR.LAB, P2, khoảng từ email production (17/5/2027) đến hạn nộp danh sách (15/6/2027).

**Hiệu quả:** người đọc thấy trò chơi của Thuyên làm một người yếu hơn trả giá thay, và anh không học được gì: anh đếm cái dòng vừa trống. Đỉnh của "thủ đoạn chủ động" trước điểm gãy, và là lý do để cú phạt sau này thành thích đáng.

**Ctx:**

| Trường | Giá trị |
| --- | --- |
| `Node` | [[THR.LAB]] (chưa có `goals`, `laws`; cha [[THR]]) |
| `Date` | 17/5 – 15/6/2027 |
| `Phase` | P2 |
| `Style` | ô P2 của THR.LAB: **R4** · **R8** (áp chế: Thuyên gây đau) · *R9* (độc thoại cái tôi độc) `chốt 28/10` |
| `Laws` | [[LAW.default]]; [[THR]] `game` `locked 19/10`: Thuyên nghĩ mình là bàn cờ, thật ra là lá bài; luật tầng 17 (chất liệu v1): được tranh nhưng không được để bị thấy đang tranh, ai bị bắt quả tang thì mất trước |
| `StateIn` | Thuyên viết nháp danh sách, anh Tuấn ký; khối kinh doanh (anh Đông) muốn cài người vào hai dòng business; người tranh: Hà My (truyền thông), chị Phương (dữ liệu), chị Hạnh và Trâm (đầu mối đối tác), anh Kiên; hội kỹ sư không bị đe dọa |
| beliefs đang chạy | [[B.thuyen-031]] (biết người ta thích gì thì dắt được, không cần thương) · [[B.thuyen-023]] (người ta tìm anh vì anh giải được việc; anh đối xử với người khác cũng vậy) · [[B.thuyen-037]] (kẻ mạnh đè người phải bị hạ) |
| FN | [[FN.thuyen.quan-su]] · [[FN.thuyen.lang-kinh]] (chế độ TÊN LỬA) |

**Tách đầu vào:**

| Đầu vào | Loại | Dùng |
| --- | --- | --- |
| `game` của THR, ô style P2, ngày gãy 16/7 và ghế 50 triệu (`chốt`) | decision | ràng buộc |
| TC6, TC8 (PROP-021, `proposed`); luật tầng 17, Hà My thua ở ch.36 (v1) | material | tham số ứng viên |
| câu hỏi Nhi ở [[ROM.TN-003]] ("một người bị gạt khỏi danh sách") | decision (lá `agreed`) | ràng buộc: lá này phải có một người bị gạt mà Thuyên có tay trong |

## 2 · refs

**Lọc vai.** Cần: (1) Thuyên ở vai người có nước đi gây ra cú ngã; (2) một người yếu hơn trả giá; (3) khoảnh khắc cái giá rơi vào một người cụ thể; (4) hợp P2 (biến chất, R8 gây đau).

| # | Tình tiết (tóm bằng lời mình) | Lọc | Lý do |
| --- | --- | --- | --- |
| A | *Dế Mèn phiêu lưu ký* (Tô Hoài), đoạn Dế Choắt | **qua** | kẻ kiêu ngạo trêu kẻ mạnh từ chỗ nấp, kẻ yếu lãnh đòn |
| B | *Of Mice and Men* (Steinbeck), con chó của Candy | **qua** | lý lẽ hiệu quả biến việc bỏ một người thành lòng tốt |
| C | *The Social Network* (Sorkin/Fincher), Eduardo bị pha loãng cổ phần | **qua** | người đang lên gạt người từng đỡ mình bằng một điều khoản trên giấy |
| D | *Glengarry Glen Ross* (Mamet), cuộc thi bán hàng | **qua** | một danh sách xếp hạng người, kẻ thua bị đuổi |
| E | *Animal Farm*, Boxer bị bán | trượt | Thuyên không phải người cầm quyền; anh Tuấn mới ký |
| F | *Lord of the Flies*, Piggy | trượt | Thuyên không phải người ra tay; cú ngã là bạo lực thân thể |
| G | *The Death of Ivan Ilyich*, đồng nghiệp tính chuyện thăng chức | trượt | Thuyên không gây ra cú ngã; **giữ một nước đi** (cú ngã của người khác thành phép tính) cho slot `Invert` ở kết của A |
| H | *Macbeth*, Banquo | trượt | giết người; quá liều cho tuyến lab |
| I | *Julius Caesar*, Brutus | trượt | phản bội người mạnh, không có người yếu trả giá |
| J | *Đời thừa* (Nam Cao) | trượt | không có người thứ hai trả giá |
| K | *Rashomon* | trượt | cấu trúc nhiều lời khai, không có vai người gây ngã |
| L | *Dead Poets Society*, Neil | trượt | người gây ngã là người cha, không phải người cùng tầng |

### Model `Ref` đầy đủ (4 cái qua lọc)

**A · *Dế Mèn phiêu lưu ký*, chương 1 (đoạn Dế Choắt)**
- **what:** Dế Mèn trẻ, khỏe, tự mãn, khinh anh hàng xóm Dế Choắt ốm yếu. Choắt xin Mèn đào thông hang sang để có đường chạy khi bị bắt nạt; Mèn từ chối, chê bai. Rồi Mèn bày trò trêu chị Cốc (mạnh hơn cả hai) bằng một câu hát chọc, nói xong chui tọt vào hang sâu. Cốc tưởng Choắt chọc mình, mổ Choắt. Mèn nằm trong hang nghe hết. Choắt hấp hối, khuyên Mèn bỏ thói hung hăng không suy nghĩ vì nó sẽ mang vạ cho chính mình. Mèn chôn Choắt, ân hận: bài học đầu đời.
- **roles:** kẻ kiêu ngạo (Mèn) · kẻ yếu nhờ giúp (Choắt) · kẻ mạnh bị trêu (Cốc) · chỗ nấp (hang sâu) · lời cuối (lời khuyên của Choắt).
- **style:** ngôi một hồi tưởng, người kể là chính Mèn lúc đã lớn; đoạn tự tả cơ thể đầy tự mãn; nhịp kể nhanh, câu ngắn ở cú đánh; người kể **nghe** cú đánh từ chỗ nấp, không thấy; lời trăng trối gọn; kết bằng tự trách.
- **lands:** cái giá của trò đùa rơi vào người không chơi; người gây ra nghe được, không thấy được; lời dạy đến từ nạn nhân.

**B · *Of Mice and Men*, con chó của Candy**
- **what:** Con chó già của ông Candy hôi và yếu. Carlson thuyết phục bằng lý lẽ: bắn đi là thương nó, bắn sau gáy nó không biết gì. Mọi người im, Candy đồng ý. Phát súng vang ngoài trời; trong lán mọi người ngồi im nghe. Sau đó Candy nói lẽ ra ông nên tự tay làm, không để người lạ làm.
- **roles:** người lý lẽ (Carlson) · kẻ già vô dụng (con chó) · người gắn bó (Candy) · khán giả im lặng.
- **style:** thoại trần, ít tả; một quãng im lặng dài trong lán; âm thanh xảy ra ngoài cảnh.
- **lands:** lý lẽ hiệu quả làm cái ác nghe như lòng tốt; người chịu mất là người không được tự quyết.

**C · *The Social Network*, Eduardo bị pha loãng**
- **what:** Eduardo, người góp tiền đầu tiên và bạn thân của Mark, ký giấy tờ tái cấu trúc mà không đọc kỹ. Khi tới văn phòng mới, anh biết cổ phần mình bị pha loãng còn một phần nhỏ; tên anh bị bỏ khỏi trang đầu. Anh đập laptop của Mark, nói anh từng là bạn duy nhất của Mark.
- **roles:** người đang lên (Mark) · người từng đỡ (Eduardo) · người thứ ba đẩy (Sean) · giấy tờ (điều khoản).
- **style:** thoại nhanh, chồng lời; cảnh hiện tại xen cảnh lấy lời khai; đỉnh cảm xúc nổ trong không gian công sở.
- **lands:** sự phản bội được làm bằng giấy, không bằng lời; người bị gạt biết qua một con số.

**D · *Glengarry Glen Ross*, cuộc thi bán hàng**
- **what:** Văn phòng bất động sản mở cuộc thi: nhất được xe, nhì được dao, còn lại bị đuổi. Người bán già tuyệt vọng tìm cách lấy danh sách khách tốt, đến mức trộm.
- **roles:** người đặt luật (Blake) · người bán đang thua · danh sách khách.
- **style:** thoại tục, nhịp gắt, độc thoại áp chế.
- **lands:** hệ thống biến đồng nghiệp thành con mồi của nhau.

## 3 · Extract (đầy đủ)

| | A · Dế Mèn | B · Candy | C · Eduardo | D · Glengarry |
| --- | --- | --- | --- | --- |
| **Roles** | kẻ kiêu ngạo · kẻ yếu từng nhờ · kẻ mạnh bị trêu · chỗ nấp · lời cuối | người lý lẽ · kẻ bị bỏ · người gắn bó · khán giả im | người đang lên · người từng đỡ · người đẩy · giấy | người đặt luật · người thua · danh sách |
| **Pressure** | tự mãn cần chỗ thể hiện | sự khó chịu của tập thể | công ty cần nhà đầu tư mới | doanh số |
| **Choice** | trêu kẻ mạnh từ chỗ an toàn | thuyết phục bằng lý lẽ thương hại | để điều khoản làm việc thay lời nói | trộm danh sách |
| **Cost** | kẻ yếu chết thay | người gắn bó mất quyền tự tay | tình bạn, bằng một con số | công việc, tự trọng |
| **Reveal** | cái giá của trò chơi rơi vào người không chơi, và kẻ gây ra chỉ nghe thấy nó | lý lẽ hiệu quả làm việc bỏ một người nghe như lòng tốt | người đang lên gạt người đỡ mình bằng giấy, để khỏi phải nói | — (`ErrNoDepth`: Reveal nói về hệ thống, không về con người) |
| **Shape** | 1 kẻ yếu nhờ, bị từ chối · 2 tự mãn · 3 trêu kẻ mạnh rồi nấp · 4 kẻ mạnh đánh nhầm, kẻ gây ra nghe · 5 lời cuối của kẻ yếu · 6 ân hận | 1 khó chịu · 2 lý lẽ · 3 im lặng · 4 âm thanh ngoài cảnh · 5 lời hối của người gắn bó | 1 ký không đọc · 2 phát hiện qua con số · 3 nổ ở nơi công sở · 4 câu "từng là bạn" | |
| **Grain** | ngôi một hồi tưởng, tự tả tự mãn, câu ngắn ở cú đánh | thoại trần, im lặng dài | thoại nhanh, chồng lời | |
| **Moves** | nghe cú đánh từ chỗ nấp · lời dạy từ nạn nhân · tự tả cơ thể để lộ kiêu | âm thanh ngoài cảnh thay cho cảnh | một con số thay cho câu phản bội | |
| **Kết luận** | **giữ** | **giữ** | **giữ** | loại (`ErrNoDepth`) |

## 4 · candidates

| # | Ref · slot | Tham số (nguồn) | Post | Kết luận | Lý do |
| --- | --- | --- | --- | --- | --- |
| c1 | A · trung thành (kết ân hận) | | `pre` hỏng | loại | ở P2 Thuyên không ân hận (đỉnh biến chất); ân hận là việc của AFTER |
| c2 | A · `Invert` ở kết: ân hận → phép tính (nước đi của G) | Hà My làm kẻ yếu (material v1); khối kinh doanh, người của anh Đông, làm kẻ mạnh (material TC6); dòng ghi chú trong bản nháp làm câu trêu (tự nghĩ); phòng họp kính tầng 17 làm chỗ nấp (tự nghĩ) | đạt | **chọn** | trọn Reveal của A; kết đảo cho thấy anh không học (đúng ô P2); nối thẳng tới câu Nhi hỏi ở [[ROM.TN-003]] |
| c3 | C · trung thành | anh Kiên làm người từng đỡ (material TC6: đổi sự trung thành lấy một dòng); bản nháp danh sách làm giấy (material) | đạt; `pre` cần kiểm: anh Kiên thuộc hội kỹ sư, "không bị đe dọa" | **thay thế** | Reveal mạnh; nhưng đổi một quan hệ chưa có trên trang (Kiên là người từng đỡ Thuyên) |
| c4 | B · trung thành | chị Phương làm người gắn bó; đội gán nhãn tay làm kẻ bị bỏ (material TC2) | đạt; thời điểm lệch | loại | TC2 nổ ở GĐ1, không phải P2; cùng nhịp "lý lẽ gạt người" với c3 |
| c5 | Merge(A, C) | | style đá nhau | loại | hồi tưởng ngôi một với thoại chồng lời trong một cảnh |
| c6 | A · `Transpose` (kẻ yếu là Thảo thay Hà My) | Thảo (tự nghĩ) | đạt | loại | Thảo đã bị bỏ khỏi tuyến tình cảm (31/10) và đang ở đội chị Phương, ngoài dòng tranh; kéo Thảo vào làm đổi một quyết định khác |

## 5 · chosen c2: đầy đủ các bước

### 5.1 `Cast` → Binding

| Vai của gốc | Người gánh | Lý do có mặt (`StateIn`) |
| --- | --- | --- |
| kẻ kiêu ngạo | Thuyên | người viết nháp danh sách; đang ở chế độ TÊN LỬA |
| kẻ yếu từng nhờ | Hà My | tranh dòng truyền thông; người mượn, không có khối đứng sau; đã nhờ Thuyên một lần (beat 1) |
| kẻ mạnh bị trêu | khối kinh doanh, qua người của anh Đông | muốn cài người vào hai dòng business |
| chỗ nấp | bản nháp: Thuyên viết, anh Tuấn ký; Thuyên không đứng tên trên tờ nào | luật tầng 17: không được để bị thấy đang tranh |
| lời cuối | Hà My, ngày dọn bàn | luật tầng 17: ai bị bắt đang tranh thì mất trước |

### 5.2 `MatchStyle` → style, gaps

| Phần của gốc | Map vào `lib/` | Ghi chú |
| --- | --- | --- |
| Grain: tự tả tự mãn, ngôi một | [[REG.dang]] (R9, độc thoại cái tôi độc) | có trong ô P2, *được thêm*; ghi ở event |
| Grain: bày trò, tính nước | [[REG.dau-tri]] (R4) | mặc định của ô |
| Grain: cú đánh, hậu quả | [[REG.so-cai]] (R8, áp chế: Thuyên gây đau) | có trong ô P2 |
| Move: nghe cú đánh từ chỗ nấp | **Gap 1** | chưa có TEC |
| Move: lời dạy từ nạn nhân | [[TEC.show.default]] + luật hiện hành (người kể không xác nhận) | không phải gap |
| Shape: nhờ → từ chối → trêu từ chỗ nấp → đánh nhầm → lời cuối → kết | **Gap 2** | chưa có PAT |

Không cần override: cả ba register đều nằm trong ô P2 của THR.LAB.

### 5.3 Beats sau `seat`

| # | Nhịp gốc | `What` | `Uses` | `Cost` | `Meaning` | Register |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | kẻ yếu nhờ, bị từ chối | Hà My nhờ Thuyên giải thích lõi mô hình bằng lời thường, để cô viết phần truyền thông cho khách; đó là cách duy nhất cô có để giữ dòng. Anh bảo cô đọc tài liệu, "việc của chị mà". | `Call` [[FN.thuyen.lang-kinh]] (đọc ra cô cần anh hơn anh cần cô) · [[B.thuyen-023]] | cô đi về bàn với tài liệu mười hai trang | — | R4 |
| 2 | tự mãn | Độc thoại cái tôi độc: không ai thay được anh, hai tầng phiên dịch chỉ anh đứng được ở cả hai (luận điểm có sẵn ở chất liệu v1); anh nhìn bản đồ mũi tên của tầng 17 như nhìn một bàn cờ. | [[B.thuyen-037]] (đảo: anh đang là kẻ mạnh mà anh từng thề hạ) · `game` của THR (anh tưởng mình là bàn cờ) | — | người đọc thấy anh là lá bài, anh không thấy | R9 |
| 3 | trêu kẻ mạnh rồi nấp | Trong bản nháp gửi anh Tuấn, Thuyên thêm một dòng ghi chú nhỏ dưới dòng *truyền thông*: "đề xuất ưu tiên người hiểu sản phẩm từ GĐ1". Câu ấy nhắm vào người khối định cài (người mới, không hiểu sản phẩm). Anh Tuấn ký, chuyển lên. Tên Thuyên không có trên tờ nào. | `Call` [[FN.thuyen.quan-su]] (để người khác tin mong muốn là của họ) · [[B.thuyen-031]] | — | ghi chú là câu hát trêu; chữ ký của anh Tuấn là cái hang | R4 |
| 4 | kẻ mạnh đánh nhầm; kẻ gây ra nghe | Khối đọc dòng ghi chú là có người trong lab đang tranh dòng truyền thông. Người duy nhất ở dòng ấy từ GĐ1 là Hà My. Theo luật tầng 17, người bị thấy đang tranh mất trước: tên cô biến khỏi bản chuyển lên tầng 18. Thuyên biết chuyện qua một email chuyển tiếp có chữ "điều chỉnh nhẹ", không có mặt khi nó xảy ra. | không operator nào khớp: tin đến qua người thứ ba (thiếu operator, xem §9; nối Gap 3 của [[PROP-026]]) | Hà My mất dòng, hết dự án thì bị trả về khối cũ | email "điều chỉnh nhẹ" là tiếng mổ anh nghe từ trong hang | R8 |
| 5 | lời cuối của kẻ yếu | Ngày Hà My dọn bàn, cô trả anh tập tài liệu mười hai trang, gạch chân kín. Cô nói: hôm đó chỉ cần anh nói với cô mười phút. Cô không biết dòng ghi chú; cô nghĩ anh chỉ không muốn giúp. | [[TEC.show.default]] | — | lời dạy đến từ người không biết mình là nạn nhân của anh | R8 |
| 6 | kết, **đảo**: ân hận → phép tính | Tối đó anh mở lại bản đồ mũi tên, xóa cái chấm của Hà My, và thấy dòng truyền thông giờ trống: một suất có thể đổi lấy ghế quản lý dự án của chị Hạnh khi tranh ghế 50 triệu (TC8). Anh tính xong trước khi kịp nghĩ tới tập tài liệu. | `Invert` ở kết (nước đi của G: cú ngã của người khác thành phép tính) · [[B.thuyen-031]] | anh mất đúng thứ Dế Mèn có được: bài học | phép tính thay chỗ ân hận; mầm của cú phạt ở điểm gãy | R9 → R8 |

### 5.4 `compose` → event (bản sẽ lưu nếu tác giả duyệt)

```yaml
id: THR.LAB-001
kind: event
parent: "[[THR.LAB]]"
status: proposed
span: "GĐ2, từ email production 17/5 tới hạn danh sách 15/6/2027"
phase: P2
event: "Thuyên từ chối giải thích mô hình cho Hà My; trong bản nháp danh sách anh thêm một dòng ghi chú nhắm vào người khối kinh doanh định cài. Khối đọc ra có người trong lab đang tranh dòng truyền thông, và tên Hà My bị gạt. Ngày cô dọn bàn, anh nhận lại tập tài liệu; tối đó anh tính xem dòng trống đổi được gì."
participants: ["[[CH.thuyen]]"]
calls: ["[[FN.thuyen.lang-kinh]] (TÊN LỬA)", "[[FN.thuyen.quan-su]]"]
beliefs: ["[[B.thuyen-031]]", "[[B.thuyen-023]]", "[[B.thuyen-037]]"]
must-show: "Thuyên không có mặt khi cú gạt xảy ra: anh biết qua email 'điều chỉnh nhẹ'; tập tài liệu mười hai trang gạch chân"
must-hide: "lời người kể xác nhận Thuyên có lỗi; Hà My biết dòng ghi chú"
fuel: "tự mãn: không ai thay được anh"
cost: "Hà My mất dòng; Thuyên mất bài học (kết đảo)"
register: "[[REG.dang]]"
causes: ["[[ROM.TN-003]]"]
```

**Body:** Sinh bởi `GEN.embed(Dế Mèn phiêu lưu ký đoạn Dế Choắt, cast: kẻ kiêu ngạo→Thuyên, kẻ yếu→Hà My, kẻ mạnh→khối kinh doanh, chỗ nấp→bản nháp do anh Tuấn ký; slot: Invert ở kết)`. Beats như 5.3.

### 5.5 Post

| Post | Kết quả |
| --- | --- |
| `Extract`: Reveal là một câu về con người | đạt: "cái giá của trò chơi rơi vào người không chơi, và kẻ gây ra chỉ nghe thấy nó" |
| `Cast`: mỗi vai một người gánh, có lý do trong `StateIn` | đạt (5.1); riêng Hà My: cần tác giả xác nhận cô có mặt ở bản v2 (câu hỏi 2) |
| `MatchStyle`: phần thiếu thành gap | đạt: 2 gap, không lấp bằng style sẵn có |
| `Call` lăng kính, quân sư: in/when/body/out chạy | đạt: beat 1 (đọc ra cô cần anh), beat 3 (để anh Tuấn tin mong muốn là của lão) |
| `Turn`: không dùng | lá ở hiện tại, không có niềm tin mới hình thành; B.thuyen-037 chỉ được **đảo** trên trang, không đổi |
| generator: giữ cơ chế | đạt: đủ 5 vai; trêu từ chỗ an toàn → kẻ yếu lãnh → lời cuối |
| generator: giữ style | đạt: Shape 6 nhịp; nhịp 6 đảo có chủ đích (slot `Invert`) |
| generator: chữ là của mình | đạt: không lời nào của Tô Hoài; không có câu hát, không có cái hang; lời khuyên của gốc thành tập tài liệu gạch chân |
| generator: giá trị nhân sinh qua lựa chọn, không qua lời giảng | đạt: người kể không xác nhận lỗi; Hà My không biết |
| LAW | `game` của THR giữ (anh tưởng mình đi cờ, thật ra là lá bài tự nộp dấu vết qua chữ ký của anh Tuấn, nối `proposals/th-tai-cau-truc-lab.md` câu 7: mỗi tờ anh Tuấn nộp đều có chữ ký của lão); luật tầng 17 giữ |

## 6 · gaps

| Gap | Đề xuất | Từ |
| --- | --- | --- |
| 1 | `TEC.mystery.overheard-strike`: người gây ra cú đánh không chứng kiến; nó đến với họ qua một âm thanh hoặc một mẩu tin nhẹ hơn sự việc thật | A |
| 2 | `PAT.misdirected-strike`: nhờ bị từ chối → tự mãn → trêu kẻ mạnh từ chỗ an toàn → kẻ mạnh đánh nhầm người yếu → lời cuối của người yếu → kết (ân hận, hoặc đảo thành phép tính) | A |

## 7 · dropped

Đã ghi trong các bảng: 8 tình tiết trượt lọc vai (E–L, giữ một nước đi của G), D loại ở `Extract` (`ErrNoDepth`), ứng viên c1, c4, c5, c6. Chất liệu v1 không dùng: Hà My thua ở ch.36 cũ vì bị bắt quả tang tự tranh (ở đây cô bị bắt vì một câu anh viết; giữ luật, đổi người gây ra).

## 8 · recommendation

Chọn c2. Nó gánh hiệu quả của ô P2 (Thuyên gây đau, cái tôi độc), dùng đúng luật tầng 17 làm cơ chế đánh nhầm, và cho [[ROM.TN-003]] một sự việc cụ thể để Nhi hỏi và để anh nói dối. Thay thế: c3, nếu tác giả muốn cú gạt nhắm vào một người từng đỡ Thuyên thay vì một người yếu.

## 9 · log (cho GEN.embed)

Lần 3, 01/12: 12 ref → 4 qua lọc vai → 3 qua `Extract` (1 `ErrNoDepth`); 6 ứng viên → 1 chọn, 1 thay thế. Slot của ứng viên chọn: `Invert` ở kết, mượn một nước đi từ một ref đã trượt lọc vai. Nhận xét cho thuật toán:
- ref trượt lọc vai vẫn có thể góp **một nước đi** (G ở lần này, F ở lần 1): `enumerate` nên giữ nước đi của ref trượt làm nguyên liệu cho slot;
- ghi đủ giá trị từng bước (lần này) làm lộ một lỗ của [[OP]]: không có operator cho "tin đến qua người thứ ba" (beat 4). Đề xuất thêm `Hearsay(ctx, fact, via CH) Beat`, nối gap `TEC.mystery.hearsay` của [[PROP-026]].

## 10 · questions

1. ~~c2 hay c3?~~ Tác giả 01/12: **c2, Hà My**. Thành lá [[THR.LAB-001]] (`agreed`); c3 vào `dropped`.
2. Hà My có mặt ở bản v2 không? (PROP-021 ghi: chỉ đến ở GĐ2 nếu giữ.)
3. ~~Thêm operator `Hearsay` vào [[OP]]?~~ Đã thêm 01/12 theo [[PROP-029]] (tác giả duyệt A).
4. ~~causes~~ Đã ghi `causes: [[ROM.TN-003]]` trong [[THR.LAB-001]].
