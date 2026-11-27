# Checklist B4: chuyển tuyến sang khung mới

Cập nhật 14/11/2026. `[x]` đã giải quyết (cách giải quyết, commit); `[ ]` còn mở (ai quyết). Commit ghi 7 ký tự đầu; chưa push.

## A. Đã giải quyết

### Gốc, trục, hiến pháp
- [x] **Cây thước và lăng kính mâu thuẫn.** Mô hình thước và cân (AX3): hai cây thước (bố mẹ: vạch dời, luôn "chưa đủ"; lâu đài: vạch luôn dưới chân, luôn "đủ"); Thuyên và Nhi đều bỏ cây thước áp lên mình, đo bằng cái cân của mình; phép đo khách quan, chủ quan nằm ở vạch đích. Thành tố ghi ở `ART.AX3` (`locked 10/11`).
- [x] **Lực kéo, lực đẩy.** Kéo là phiên bản lý tưởng (B.thuyen-034), đẩy là nỗi sợ từ quá khứ (B.thuyen-029); đẩy chỉ yếu khi bình yên; trong phần đang plan, kéo luôn cao. Ghi ở `SELF.thuyen`, cụm C5 (987548e).
- [x] **Vạch của hai người.** Thuyên: cột mốc dài hạn, vertical scaling, tiêu cực; Nhi: hoàn thành ngắn hạn, horizontal scaling, tích cực (9df3707).
- [x] **Hiến pháp.** ART.0 sáu điều (tác giả sửa) và ART.AX3 bốn điều được duyệt; câu gốc viết lại theo luật từ phức, giữ bản cũ ở mục `moved`.
- [x] **Chín trục và thang** chuyển vào `core/axes/AX1…AX9`, `core/SCALE.exl` (T1, 5b62b65).

### Niềm tin
- [x] **Khuôn hai lớp.** `definition` (dùng được quote) và `monologue` (công cụ thiết kế, giọng thiết kế, không phải giọng nhân vật, lên trang tùy chọn); `seen` chỉ là nhân vật thấy, người đọc vẫn có thể được kể; giai đoạn `ngo-nhan`, `dien-giai`; `ref`; cụm (062460c, 377e126).
- [x] **Gom niềm tin Thuyên thành 7 cụm** (C1 Công nhận … C7 Tình thương); gộp, chuyển B.thuyen-003, 012, 013, 015, 019 (c5c2076, 55d0626).
- [x] **Chỗ trống C1**: lúc đầu để trống có chủ đích với cảnh báo `LAW.check.gap` (8657981); 11/11 tác giả xóa hẳn vì sai định nghĩa: lời hứa đêm say là tình tiết đẩy tuyến ở giao điểm X-011, không phải niềm tin; niềm tin sinh từ nó (nếu có) ghi số mới.
- [x] **B.thuyen-024**: sườn bài văn *Ước mơ của em*; công nhận là bảo hộ chủ kiến, nối thước đo; cấp 2 giành công nhận bằng cái cân của mình; tình thương `seen: khong` (05a73d1, 73275b6, 7352c1e).
- [x] **Từ vựng Thuyên.** "bố mẹ" (bỏ bọ, mạ), "công nhận, thừa nhận" thay "khen", Khánh là "nó" (f503e3f, b0225e5).
- [x] **Niềm tin Nhi**: cụm C1 Lâu đài (gốc B.nhi-006, độc thoại của tác giả), C2; không ghi niềm tin Thuyên vào gói Nhi (7914591, 7f97924).
- [x] **Lâu đài** định nghĩa sáu phần trong `CH.nhi` (c13a526).
- [x] **Gương Thuyên – Nhi** đặt ở mục `mirror` của ROM.TN, phụ thuộc một chiều vào niềm tin (e49737f); thêm gương quá khứ (bcb96db).
- [x] **X-011 (đêm say)**: mục tiêu riêng X-011.G1 (tác giả 11/11): khuếch đại các niềm tin liên quan để biến chất GĐ2 ở lab xảy ra; lời hứa thành lá X-011-001.
- [x] **X-011-001 (lời hứa)** duyệt 11/11, gồm các niềm tin khuếch đại B.thuyen-024, 034, 030; thêm B.thuyen-029 (vạch đã nâng lên: ghế 50 triệu).
- [x] **Mã niềm tin** (tác giả 11/11): `B.<id nhân vật>-<số>`, đếm riêng từng nhân vật; cũ BL-001…035 → `B.thuyen-001…035` (giữ số), BL-040…045 → `B.nhi-001…006`, BL-050 → `B.vu-001`; PAST.N.HD không có dải riêng.
- [x] **B.thuyen-034** (11/11): vạch dời theo mục tiêu của anh; phiên bản lý tưởng là ảo tưởng về mình lúc đạt mục tiêu; ref Markus và Nurius (possible selves), Higgins (self-discrepancy); expression theo mục tiêu từng chặng; behavior từ nghiên cứu chủ nghĩa hoàn hảo.
- [x] **Bỏ "giỏi thì được thương"** (tác giả 11/11, cách a): gỡ khỏi B.thuyen-024 (tầng không thấy, alias), B.thuyen-004, C7, B.thuyen-030, FN.thuyen.phuong-trinh (bộ chuyển đổi còn "thiếu = khuyết chưa sửa"), sơ đồ cỗ máy, CH.thuyen, CH.vu, rules/naming/goi-ten-cam-xuc §8, PAST.T.G1, AX7 (on-page, components).
- [x] **AX7 câu gốc** dựng lại (sự công nhận làm tấm khiên, không gọi tên vòng tay mình thiếu) và **PAST.T.G1** câu chữ mới: duyệt 11/11.
- [x] **B.thuyen-034** (11/11): bắt đầu từ lúc anh nhận ra mình có năng lực; `seen: khong`; độc thoại theo khuôn giả định "Nếu tao …, thì tao …" (không ghi ví dụ); gốc ở PAST.T-008 (lớp 6).
- [x] **B.thuyen-026 viết lại** (11/11): không ngại hỏi, không ngại bị mắng, chỉ cần câu trả lời; tự tìm là ưu tiên (năng lực tự phát); bộ lọc chọn người giữ câu trả lời và định hình trước chuỗi câu hỏi, không hạn chế hỏi. Bản đầu của diễn giải trong PAST.T là lời tác giả ("Họ chửi mình, vì họ không có câu trả lời…"), có thể đổi. Dạng diễn giải áp dụng toàn bộ truyện.
- [x] **Đối chiếu mechanics ↔ beliefs** (11/11, duyệt): B.thuyen-007 viết lại (vạch chuyển theo mục tiêu, bỏ "một vòng tay"; sang C2, con của B.thuyen-034); cái tôi độc đo bằng ánh nhìn người phán xét; nhiên liệu tách lớp 8–10 / từ C6b, uses B.thuyen-029, 034, 024; lăng kính luôn sáng, tếu là chỗ không hệ thống hóa; điểm mù theo B.thuyen-030; cái gối mở độc thoại cảm xúc; thước di động: chủ là FN.thuyen.thieu, FAM.T giữ quan hệ; sửa uses của quan-su, nang-khieu, phong-kin (B.thuyen-032), phuong-trinh, luoi-co-chon-loc, lang-kinh.
- [x] **Cái tôi độc** (11/11): không phải tiền mua tình thương; sự công nhận làm khiên bác bỏ mọi lời phán xét, ở GĐ2 để được thương Nhi trọn vẹn (anh đã biết mình có nó). Nối B.thuyen-024 (amplified), B.thuyen-030, B.thuyen-034, B.thuyen-029, C7, X-011-001; FN.thuyen.cai-toi, sơ đồ cỗ máy.
- [x] **B.thuyen-030** (11/11): nối nghiên cứu chủ nghĩa hoàn hảo: nguồn gốc (tình cảm có điều kiện, Assor và Tal), ref Shafran (dời vạch), other-face *socially prescribed* lộ lại ở đêm say.
- [x] **B.thuyen-029, các chặng** (tác giả 11/11): dạng diễn giải hình thành ở lớp 11; kéo mọi lúc, đẩy lúc cực đoan, nên biểu hiện dàn trải cả truyện, mức luôn cao: lớp 11 thô, trực tiếp → lớp 12 biến động, nhận ra thấu cảm → ĐH–GĐ1 hòa khí → GĐ2–gãy tinh vi, thao túng.
- [x] **Khuếch đại lớn nhất ở X-011-001** (tác giả 11/11): niềm tin có sẵn của C7 Tình thương (có Nhi thì có cái ôm), không sinh niềm tin mới; niềm tin mù, lên trang chỉ bằng cảm xúc và hồi tưởng lúc đau; kỹ thuật: hơi ấm khi ôm, skinship về sau; mở luật cho C7 có độc thoại cảm xúc, không nhận thức.
- [x] **B.thuyen-022, chặng đổ vỡ lớp 11**: sự kiện làm chủ là thất bại HSG quốc gia lớp 11 và quá trình vực dậy (tác giả 11/11); lá chưa định nghĩa, ghi ở gaps của PAST.T.
- [x] **Vũ, Nhi** nâng theo khuôn hai lớp và luật từ phức (7107865).

### Luật viết
- [x] **Luật từ phức** cho toàn truyện: đa số từ phức; thoại miễn trừ trừ người thông minh hoặc giải thích chuyện phức tạp; độc thoại áp đủ; "không viết quá máy móc" (01-rules-viet, registers §6.3; 06aef59).
- [x] **Quét từ phức** cho world, storylines, core, lib (session khác, 10/11 sáng: 7066b28 … 754992a).

### Chuyển `tuyen/` sang `storylines/` (T1–T6)
- [x] **T1** gốc và trục (5b62b65). **TREE** nhận mọi chức năng của tuyen (687a902).
- [x] **T2** node gốc THR, SOL, FAM; 21 node khung có `weight`; cây quyết định (2c1e004).
- [x] **T3a** PAST, PAST.N (lá PAST.N-001…006), PAST.N.HD (bcb96db). **T3b** phần còn lại của sáu file Thuyên vào PAST.T (5a90288).
- [x] **T4** ROM.TN: lá ROM.TN-001, 002; bản nháp sang `claude/ban-nhap/rom-tn/`; bài học sang `lib/humor/TEC.humor.want-clash` (db02d53).
- [x] **T5** SOL.VU; mốc L2 sửa 2023 → 2021 (bde552d).
- [x] **T6** `tuyen/` dời vào `_archive/tuyen/`, chỉ đọc; sửa đường dẫn ở 184 file (a121e03).

### Cấu trúc khung
- [x] **Node là thư mục**: `<id>/<id>.md`, node con là thư mục con, lồng không giới hạn tầng; tình tiết là file lá (d4bc392).
- [x] **THR.MD trùng tên với THR.md trên Windows** → đổi `THR.MODEL`, mã cũ làm alias; tác giả giữ tên này (11/11).
- [x] **Giao điểm**: id riêng `X-NNN`, khóa ngoại ở `nodes` (≥2), một tập node một giao điểm; X-005 gộp hai cuộc gặp cũ X-005, X-006; cuộc gặp cũ ở mục `seed` (100f5f5).
- [x] **Luật sở hữu tình tiết**: thuộc mục tiêu nó phục vụ; node nếu là một phần mục tiêu của node, giao điểm nếu giao điểm có mục tiêu riêng; bỏ kind `occasion`, trường `x`, `beat` (100f5f5).
- [x] **Đọc chéo node** chỉ qua `share` của giao điểm (70c6439).
- [x] **FAM.T** định nghĩa nhà Thuyên (cấu trúc, thao túng Khánh, thước di động, giáp nói); không node con; quá khứ chỉ định nghĩa, hồi tưởng là lá PAST.T đọc qua X-019; tình tiết hiện tại là lá FAM.T (70c6439, 100f5f5).
- [x] **Bỏ kind group**: hội đồng Nhi vào SOL.HD (`identity`, `members`, `rules`); PAST.N.HD đọc qua X-020; quần chúng là dòng `members` của node (00de60a).

### Trục, niềm tin, value system (13/11)
- [x] **`_archive/nguon-v2/M-he-gia-tri.md` ghi đè theo niềm tin** (13/11, tác giả): 16 chỗ lệch được ghi đè theo [[CH.thuyen.beliefs]] (động cơ hai lực 034 và 029; điểm mù theo 030; vạch do cái cân đặt; tình thương bằng vật theo 004 và 017; giấu năng lực theo 005, 002, 018; im lặng là lựa chọn theo 022, 008, 014). Mỗi chỗ mang nhãn `ghi đè 13/11`. §8.2 điểm 1 (đổ vỡ: "cái cân lộ ra") chờ tác giả xem lại.
- [x] **PAST hiện tại sẽ bỏ** (13/11, tác giả): PAST được viết lại từ đầu; nội dung PAST hiện có không sửa tiếp, giữ tới khi bản mới thay.
- [x] **Trục → niềm tin → value system** `locked 13/11` (tác giả): trục do tác giả định nghĩa; niềm tin thiết kế từ trục theo cá tính và mục đích dựng nhân vật; value system là thế giới quan hình thành từ niềm tin, dùng khi nhân vật quay ra ngoài; niềm tin dùng để độc thoại, tự soi. Vòng: niềm tin → value → hành động → kết quả → tự soi → niềm tin mới, nâng cấp hoặc đổi. Ranh giới theo vị trí trong vòng, ba phép thử. Ghi ở `docs/framework/model.md`, `schemas/value.md` (mới), `schemas/belief.md`, `schemas/event.md` (bốn trường của vòng), `PAST.G1`. Mã `V.<id>-NNN`. Luật `LAW.check.value-from`, `LAW.check.belief-value`.
- [x] **Gói value của Thuyên** `CH.thuyen.values` (13/11): một hệ, chín tiêu chí (001–007 `agreed`, 008–009 `proposed`); tách phần value khỏi B.thuyen-035, 020, 016 (giữ số); mẹo hai tờ nháp (005) thành `tactics`; B.thuyen-004 vẫn là niềm tin.
- [x] **Method** `locked 13/11` (tác giả): `tactics` của value tạo ra method (hàm, tư duy đối phó, hành động) cho từng case; hàm `FN` có hai kiểu `innate` và `method`, method trỏ về value (`LAW.check.method-from`); một hành động trong vòng được dựng từ nhiều hàm, ghi ở `calls`. Migrate từ gói niềm tin của Thuyên: 004, 005, 011, 025 thành method trọn (giữ số); 006, 008, 009, 022, 026, 031, 032 tách phần cách đối phó. Năm hàm mới (`hai-to-nhap`, `di-vong`, `hoi-chon-loc`, `vo-cam`, `gat-tinh-thuong`, `proposed`); ba value mới 010–012 (`proposed`).
- [x] **Bỏ loại `scale`** `locked 13/11` (tác giả): niềm tin và value system mô tả tiến trình nội tâm tốt hơn một thang số. `SCALE.exl`: mối lo và tiến trình thành trường `age` của niềm tin; dạng câu theo tuổi thành mục `existential` của `CH.thuyen.voice` (alias `SCALE.exl`, `EXL`); ba luật viết thành `rules/hien-sinh.md`; bản cũ ở `_archive/core/`. `SCALE.pride`: không tạo file, đọc từ `cai-toi-doc` và `amplified`. `SCALE.rom`: thành mục `nac-thich` của ROM.TN. Bỏ trường `level` của lá và thuộc tính `exl` (SELF.thuyen ghi chặng theo giai đoạn bằng một dòng).
- [x] **R10 Nội tâm** (tác giả chấp nhận 13/11): bản `chốt 04/11` chỉ có trong Project (`docs/rules/registers.md`), chưa từng vào repo. Đã gộp vào `rules/registers.md` (§0.6, §1, §2.6 với §2.6.1–2.6.3, §3, §4.2, §4.3, §5, §6.2, §7, §8), giữ các sửa 10/11 và 13/11 của repo; kèm các sửa 01/11 cùng bản (quãng 3 đại học của R9, luật chữ tục). Mục thư viện theo khuôn mới: `lib/registers/REG.noi-tam.md` (alias R10). Trỏ R10 ở `goi-ten-cam-xuc.md` (quãng 2, §5, §6) và `_archive/nguon-v2/01-rules-viet.md` (ngoại lệ R9, R10 của *Tự thoại hiện sinh*); `TEC.interiority.ideal-self` `serves` nay là link.
- [x] **Tách belief và value thành file riêng** (13/11): mỗi niềm tin một file `world/characters/<id>/beliefs/B.<id>-NNN.md` (36 niềm tin: Thuyên 29, Nhi 6, Vũ 1, trừ năm số đã gộp hoặc chuyển), mỗi value một file `values/V.<id>-NNN.md` (12). `CH.<id>.beliefs.md` và `CH.<id>.values.md` giữ làm mục lục (cụm, `members`, system/measure/blind/rank/gaps, các số đã gộp). `cluster`, `axis`, `status`, `from` nằm ở frontmatter. Link `[[CH.x.beliefs#B.x-NNN]]` đổi thành `[[B.x-NNN]]` ở 48 file. Luật mới `LAW.check.entity-file`; `value-from`, `belief-value`, `method-from` đọc theo file. Nhi, Vũ chưa có `axis` (cảnh báo).
- [x] **Law và style** `locked 13/11` (tác giả): law trả lời *được viết gì, không được viết gì* (giữ tên `law`, `rules/` là thư mục; mục luật của node đổi tên `laws`); style trả lời *viết thế nào*, gộp register, pattern, technique thành một kind (`grain`: bundle, shape, move; `force`: bat-buoc, mac-dinh, tuy-chon). Hai bộ mặc định: [[STY.default]] (cứng: từ phức, thoại tự nhiên, cảnh hiện tại không tóm tắt, luật chuyển chung; mềm: R0 [[REG.default]] và sáu technique mặc định) và [[LAW.default]] (cứng: tám luật theo ART.0.1–0.6, 0.8, 0.9; mềm: gọi tên cảm xúc, người kể không biết hơn POV, chửi ba mức). R0 chỉ cho tình huống ít ảnh hưởng; rơi về R0 thì `LAW.check.default-style` báo theo mức của node (C, D ghi chú; A, B cảnh báo; S trở lên lỗi). Style mặc định theo tuyến: PAST R6, ROM R2, THR R4, SOL R1, FAM R1. R1–R9 có file `REG.*` (chép dòng bảng §1). `registers.md` §0.1 và `storylines/README.md` bước 7 sửa theo.

- [x] **AX9, họ Nhi, trường Vũ** (13/11, tác giả): AX9 nhận đề xuất `thuyen-lang-kinh.md` §7 (kẻ mạnh kéo người từng làm mình đau xuống thành kẻ yếu để đè nén), đã sửa `root`; họ Nhi và Khải là **Tô** (`CH.nhi`, `SEC-001`; cùng ngày sửa lại: Nhi họ Tô theo mẹ, Khải họ Lý theo bố, xem dòng dưới); Vũ học Đại học Kinh tế, ĐHQGHN (UEB; `CH.vu`).
- [x] **K10 bỏ câu Thảo** (13/11, tác giả): `q-001` §4 K10 và L3, gaps của `SEC-001`.
- [x] **Hai lớp che tên Nhi** (13/11, tác giả): ở công ty, tên quốc tế ([[PROP-001]] phương án B: Aurelius, Adrian, Daphne); ngoài công ty, Nhi họ mẹ do bố mẹ cưới theo liên minh kinh doanh ([[PROP-002]] phương án A; Tô Mẫn Nhi, Lý Quang Khải; định nghĩa nhà Nhi ở [[FAM.N]]); Trần Thuyên; IG ribbonhi, aurelthyn; kênh nhắn tin [[SET.nhan-tin]].
- [x] **Zalo** (13/11, tác giả): mở rộng thành học tập, người nhà, bạn cùng quê, nhóm ngoài giờ ở lab; khớp ch.04 và bible cũ ([[SET.nhan-tin]]).
- [x] **Hội đồng: motif, vai, cách đối đầu** (14/11, tác giả): nhà mẹ đẻ tự chọn, phòng tác chiến; Minh Châu tham mưu, Bảo Ngọc tình báo và đối đầu trực tiếp, An Nhiên lính; đánh gián tiếp bằng khoảng cách gia thế ([[SOL.HD]]).
- [x] **Mẹ Nhi, nhà ngoại** (14/11, tác giả): mẹ không muốn Nhi thành mẹ thứ hai nhưng phải chấp nhận lượt 2; bề ngoài theo gia đình, bên trong ủng hộ Nhi; không vui khi gia đình chọn Phong. Nhà ngoại họ Tô là đối tác Astrea ([[FAM.N]], [[SEC-002]]). Chi tiết cài cắm cho mẹ `proposed`.
- [x] **Tuyến tình cảm riêng của hội đồng** (14/11, tác giả): Minh Châu – Đức ([[ROM.CD]]), Bảo Ngọc – anh Long ([[ROM.NL]]), An Nhiên – Vũ ([[ROM.VA]]); xây cho tương lai, chưa yêu nhau trong phần hoạch định, chỉ nhấp nhả, người yêu không tham gia chiến dịch; chi tiết, tình tiết `proposed`.
- [x] **B.thuyen-036** duyệt (14/11, tác giả); **B.thuyen-004** `seen: khong` (14/11): thấy việc mẹ làm, cái tử tế bị nỗi uất hận đè nén; bỏ độc thoại lớp 4 cũ; [[FN.thuyen.gat-tinh-thuong]] là dạng lớn của cùng sự mù.
- [x] **Vũ ở ch.01** (13/11, tác giả): sửa theo ch.04 (ở nhờ nhà bác, bạn từ cấp hai), cả vercel và rookies.vn; Q-052 phần 1.
- [x] **Hướng viết lại PAST.T** `locked 15/11` (tác giả): lore phản anh hùng tới lớp 11; bị bắt nạt trước lớp 6 kể trực tiếp; từ lớp 6 quyền lực mềm và cứng, đánh vào danh dự, không cần bạo lực; người đọc nể, không phán xét đạo đức; motif bất bại; cú trượt quốc gia là lần gãy, anh đổi định nghĩa kẻ mạnh; bố mẹ bị đàn áp rồi lấy lại thế trên, không trách; PAST thao túng dưới quyền lực đã có, LAB thao túng để có quyền lực. Ghi ở [[PAST.T]] `direction`; đề xuất của Claude kèm theo còn `proposed`. Việc kế: bảng khung ba quãng (niềm tin × chặng × lá từ PAST.T-028).

## B. Còn mở: cần tác giả quyết

### Niềm tin

### Nhân vật, bí mật

Duyệt là xong:
- [x] **Hội đồng: tên và cá tính ba người** (`proposed`; cá tính dựng lại 14/11, [[SOL.HD]] `members`); nhịp lẻ của An Nhiên, thứ tự đổi ý.
- [x] **Nhà ngoại họ Tô**, lĩnh vực: gia tộc vốn cũ, quyền lực ở lĩnh vực kín, chuỗi nhà hàng đứng tên mẹ là phần nổi ([[FAM.N]], PROP-002 câu 3); chi tiết cài cắm cho mẹ ([[FAM.N]]).
- [x] **Cách Thuyên chọc "Mĩ Nhân"**: nhận ý tưởng; câu chọc cụ thể để lúc viết.

Cần chọn đáp án:
- [x] **Quy ước họ của con**: thỏa thuận lúc cưới hay quyết định sau khi Nhi sinh? (PROP-002 câu 5: lúc cưới)

SEC-001 (Q-001 §7, gaps của [[SEC-001]]):
- [x] **Câu 1:** duyệt bản dàn xếp (ba phép thử, bốn lớp, sổ kênh K1–K17). Duyệt 14/11.
- [x] **Câu 2:** duyệt lớp L4: Khải chủ động giữ rồi chọn đêm lật (Claude khuyến nghị có). Duyệt 14/11.
- [x] **Câu 3:** gộp đêm 15/7 với tiệc Nhi đạt aim ở nhà Nhi (khuyến nghị có). Duyệt 14/11.
- [x] **Câu 5:** chuỗi nhà hàng đứng tên mẹ Nhi, K4 (khuyến nghị có). Duyệt 14/11.
- [x] **Câu 6:** câu cửa miệng ở nhịp P4 (khuyến nghị có). Duyệt 14/11, đổi thành "Lời đúng đắn thì để dành. Thời điểm cần thiết mới nói ra.", sửa cả 02b.
- [x] **Câu 7:** nguyên tắc "Thuyên sai do dàn xếp khách quan, không do lơ đãng" cho mọi lần anh đọc sai trong truyện (thành Q-021). Duyệt 14/11.

### Nhà Thuyên (FAM.T)
- [ ] Em có bị đánh không; Lâm là bạn cùng lớp hay con nhà quen; "con nhà biết thương người" là Vũ hay đứa riêng; vết nứt của mẹ (đã có một phần: mẹ có cái ấm kín, `locked 14/11`, FAM.T.R4; còn: vết nứt là gì); Vũ có thăm bố mẹ không.

### Sửa trang đã đăng (canon cứng)
- [ ] **Bible**: Vũ (Q-051; Q-052 phần 2–3). Phần ch.01 đã xong (mục A).
- [ ] **ch.6**: "một tháng ôn không lười" → ôn theo đường ngắn nhất.
- [ ] **ch.3**: cảnh mẹ khen Nam; câu gối nói ở ch.2–3.

## C. Còn mở: Claude làm khi tác giả bảo

- [ ] **Law và style, việc còn lại** (13/11): tác giả duyệt câu chữ ART.0.7, 0.8, 0.9 (Claude soạn; LAW.harm.pain, LAW.intimacy.limits, LAW.pov.narrator-knowledge, LAW.swearing.levels `proposed` theo); style mặc định của SELF; ~~chuyển ma trận `registers.md` §3 vào mục `style` của từng node~~ (xong 14/11); tách luật POV Thuyên ở `goi-ten-cam-xuc.md` thành luật `mem` có `supersedes` [[LAW.naming.emotion]]; tách phần còn lại của `registers.md` thành law và style (`_archive/nguon-v2/01-rules-viet.md` xong 14/11); PAST.N.R2 (register ấm, không R8) là style, chuyển sang mục `style` của PAST.N; `LAW.check.reg-conflict`.
- [ ] **Register còn lại**: ô R10 cho tuyến ngoài QK.T (§2.6.2) chờ duyệt; soát *Sợ*, *Tiếc nuối* theo §2.6.3; hai chỗ `_archive/nguon-v2/01-rules-viet.md` (*Nguyên tắc chung*, *Nhịp kể*) mà bản 04/11 nói đã trỏ về R10 nhưng repo chưa có câu chữ.
- [ ] **Value system, việc còn lại**: `rank` của Thuyên; duyệt V.thuyen-008…012 và thân năm hàm method mới (`proposed`); xếp kiểu cho thieu, phuong-trinh, cai-toi, nhien-lieu; tách tên lửa, khí thải, răn khỏi lang-kinh; xếp kiểu hàm của Nhi, Vũ; phần khẳng định riêng của B.thuyen-020; điền `design` và `formed` cho từng niềm tin (làm cùng lúc viết lại PAST); gói value cho Nhi, Vũ; view `axis-trace` (trục → niềm tin → value → node tiêu thụ).
- [ ] **Viết lại PAST** (13/11: bỏ PAST hiện tại, viết lại theo mục tiêu "PAST dựng niềm tin để nhân vật dùng ở hiện tại"). Ghi chú cũ cho PAST.T: rà TB-16 / DV-016, DV-009, PAST.T-006 theo việc bỏ phương trình; (tác giả sẽ viết lại): thêm lá theo bảng `handoffs` của FAM.T; gọn 987 dòng văn bản chuyển nguyên.
- [ ] **FAM.T**: tạo hai lá hiện tại (cuộc gọi bốn phút mười hai giây, áo sơ mi trắng); P1 → AFTER (giỗ ông và lời khoe 50 triệu, chiến tranh lạnh, trị liệu gia đình) chưa có nguồn.
- [ ] **ROM.TN B4c**: chuyển BRIEF, RR (KHO xong 15/11); tách Phong sang ROM.PN, Diệp Anh sang ROM.TD; đánh lại số lá theo ngày; nối `goal`.
- [ ] **Node khung**: THR.*, SOL.SAN, SOL.DT, FAM.N, PAST.DA, PAST.K.
- [ ] **Thẻ cho mọi nhân vật** (`locked 15/11`, tác giả): có CH.thuyen, CH.nhi, CH.vu; đợt 1 xong 15/11: [[CH.phong]], [[CH.diep-anh]], [[CH.khai]] (file chính; nối participants ở ROM.PN, ROM.TD, THR.LM, PAST.DA, PAST.K, FAM.N, `contrasts` của ROM.TN). Còn thiếu: bố, mẹ Thuyên; bố, mẹ Nhi; Minh Châu, Bảo Ngọc, An Nhiên; Đức; anh Long; lão Tuấn; chị Hạnh; Ngọc Anh; Thảo; Morpheus. Tối thiểu file chính có `identity`, `purpose` ([[schemas/character]] luật 5). Gỡ tắc cho `M-cai-nhau-bo-me` (giọng bố mẹ vào `CH.<id>.voice`).
- [ ] **Giao điểm**: đặt mục tiêu riêng cho các giao điểm có `seed`, rồi tạo lá.
- [ ] **canon-check**: không hai giao điểm cùng tập node; `goal` của lá giao điểm phục vụ mục tiêu riêng của giao điểm; node chỉ đọc node khác qua `share`.
- [ ] **Quét từ phức lần hai** cho văn bản chuyển sau 10/11 sáng (PAST.T `story`/`pages`, PAST.N, SOL.HD, FAM.T).

## D. Migration còn lại (quét 14/11)

Quét `content/` đối chiếu `proposals/kien-truc-framework.md` §13–14 (B0–B8) và đếm entity mới trích mỗi file cũ trong `sources`. Mức "một phần" là ước lượng. Theo bước: B0–B3 xong; B4 làm dở (ROM.TN B4c, X-09); B5 (hiến pháp đủ chín chương: mới ART.0, ART.AX3), B6, B7, B8 chưa bắt đầu.

### Một phần
- [x] **`_archive/nguon-v2/01-rules-viet.md`** (14/11): tách xong; mỗi mục có dòng trỏ tới entity đích, file giữ làm nguồn và mẫu. Mới: [[TEC.narration.color]], [[TEC.mystery.fair-play]], [[TEC.intimacy.scene]], [[TEC.intimacy.gaze]], [[TEC.character.grey]], [[TEC.structure.chapter-types]], [[LAW.harm.depression]]; thêm `narration` 4 (cảm xúc chuyển dạng) ở [[CH.thuyen.voice]], mục `voice` (dịu dàng không thừa nhận) ở [[ROM.TN]], C5 (đồng thuận, tỉnh táo) ở [[LAW.intimacy.limits]]. Bảng *Xưng hô* vào [[CH.thuyen.voice]] `address` (14/11, tác giả).
- [ ] **Style mới từ `_archive/nguon-v2/01-rules-viet.md`**: [[TEC.narration.color]] đã vào [[STY.default]] `defaults` (14/11, tác giả); các TEC mới khác để `force: tuy-chon`. Còn: `TEC.structure.chapter-types` đã đối chiếu trang đăng (14/11): chỗ kể quá khứ, summit ch.5, tên interlude Thuyên; còn nội dung từng interlude chờ viết lại PAST.
- [x] **`rules/registers.md` §3** (14/11): ma trận vào mục `style` và map `style` ở đầu 19 node; §3 giữ con trỏ và luật va chạm.
- [x] **File luật cũ song song `LAW.*`** (14/11): dời vào thư mục khía cạnh, giữ làm phần chi tiết của luật: `rules/naming/goi-ten-cam-xuc.md`, `rules/swearing/chui-bay-thiet-ke.md`, `rules/dialect/tu-dien-ha-tinh.md`; sửa đường dẫn ở 17 file. `rules/hien-sinh.md` (ba luật) và `registers.md` để ở gốc `rules/`: chưa có khía cạnh riêng.
- [x] **`_archive/nguon-v2/03-kho-nhi-thich-thuyen.md`** (15/11): chẻ hết, mỗi mục có dòng trỏ. Mới: [[FN.thuyen.diu-dang]] (C, method từ [[V.thuyen-010]]); [[ROM.TN]] thêm `laws` R1–R6, `seed` S1–S20, `mirror` › `contrasts`, câu né, câu tự chối theo nấc ở `voice`; luật gọi tên bộ phận cơ thể vào [[TEC.intimacy.gaze]]. Schema node thêm mục `seed` (`proposed 15/11`). Kho chất liệu không cần kiểu entity riêng. Khuôn E2, E3 bỏ 15/11 (tác giả: Thuyên được thừa nhận việc mình làm): [[PAT.caught-caring]] viết lại từ bản tác giả của ROM.TN-001, ROM.TN-002; [[PAT.permission-flip]] `superseded`.
- [ ] **`brief-tinh-cam-thuyen-nhi.md`**: §5d kho hành động vào `seed` của ROM.TN; §7 lịch buổi học thành lá `ROM.TN-NNN` (trùng mục C *ROM.TN B4c*).
- [ ] **`canon/bible-v2.md`, `01-mach-truyen-v2.md`**: tách vào entity, sinh lại `bible.md`.
- [x] **`_archive/nguon-v2/02-hoi-dong-nhi.md` §5–6** (14/11): vào mục `relation` của SOL.HD (bảng theo giai đoạn, "bàn cào móng", câu sau 16/7, đòn mẫu; đòn cũ của An Nhiên thay bằng nhịp lẻ).
- [ ] **`proposals/q-001-…`**: X-13, mẫu `lib/patterns/`. Q-001 §7 đã duyệt 14/11: làm được rồi.

### Chưa migrate (không entity nào trích)
- [ ] **`00-quyet-dinh-v2.md`** → `canon/decisions.md`, đánh số `D-` (chưa có sổ `D-`).
- [ ] **`05-gala-va-quan-su-bi-mat.md`** → X-09, X-06.
- [ ] **`M-cai-nhau-bo-me.md`** → FAM.T.
- [ ] **`_archive/nguon-v2/M-cam-xuc-giac-quan.md`, `_archive/nguon-v2/M-tu-suy-dien.md`** → `lib/senses`, `lib/self-inference`.
- [ ] **`_archive/nguon-v2/M-dien-bien-cam-xuc.md`** → `core/` (phần thang; xem lại vì loại `scale` bỏ 13/11).
- [ ] **`canon/cau-hoi.md`** → `canon/questions.md`.
- [x] **`ghi-chu-nhan-vat-theo-chuong.md`**: dữ liệu v1, archive 28/11; ghi chú cho bản đăng phụ sẽ sinh từ thẻ `CH.*` khi cần.
- [x] **Archive thêm** (28/11, sau đối chiếu từng mục): `02-hoi-dong-nhi` (phủ hết bởi SOL.HD, PAST.N.HD; §1 bỏ 31/10), `01c-rules-thanh-phan` (*Quy trình* vào `docs/framework/tooling.md`), `04-rui-ro-tuyen-thuyen-nhi` (Q-003 đóng; R2 → Q-108, R4 → Q-109, 7b → Q-013; Q-020 bỏ).
- [x] **Archive đợt A** (28/11): dời vào `_archive/nguon-v2/` các file đã chuyển hết hoặc bị thay: `01-rules-viet`, `kien-truc`, `quy-trinh`, `03-kho-nhi-thich-thuyen`, `M-he-gia-tri`, `danh-sach-chuong-mo-dau`, `ghi-chu-nhan-vat-theo-chuong`, `characters.yaml`; viết lại chỗ trỏ ở 97 file. Đợt B (chuyển nốt rồi archive): `brief-tinh-cam-thuyen-nhi`, `M-cai-nhau-bo-me` (`01d` và ba module `M-` kỹ thuật xong 28/11). Đợt C (cần sổ hoặc quyết định): `00-quyet-dinh-v2`, `canon/cau-hoi`, `01-mach-truyen-v2`, `canon/bible-v2`, `05-gala-va-quan-su-bi-mat`.
- [x] **Sang `assets/` (chỉ dời, 14/11):** `assets/kho/` (kho bối cảnh romance, `hai.md`), `assets/samples/` (`mau-*.md`), `assets/legacy/` (`M-moi-tinh-vy` và `02-mach-truyen`, `11-dan-y-phan-1`, `handoff`, `lich-su-hoi-thoai`, `brief-giai-doan-2`, `brief-nhi-truong-quoc-te`, `chuc-nang-ban-le`, `tinh-tiet-moi-ban-le`, `phac-thao-cap-3`, `ban-dich-de-xuat`.

### Đối chiếu 9 file nguồn còn lại (28/11)

Tách phần đã có **bản nâng cấp** (thay bởi thứ tốt hơn, theo kế hoạch migrate và sổ thay thế: vòng niềm tin → giá trị của model, trường vòng của tình tiết, đề xuất `th-*`, [[X-011-001]], bible-v2 §10, `rm-handoff` §4) khỏi phần **còn thiếu thật**. Chỉ phần còn thiếu thật cần migrate; archive khi phần ấy xong.

| File | Đã có bản nâng cấp | Còn thiếu thật |
| --- | --- | --- |
| `_archive/nguon-v2/M-tu-suy-dien.md` | §0 → [[FN.thuyen.lang-kinh]], model luật 6; §5 điểm neo → lá PAST.T (nấc `ngo-nhan` / `dien-giai`); §5b → vòng của model, `rules/hien-sinh.md` (xoắn ốc); §5c → [[CH.thuyen.voice]] `narration` 3; luật 3, 5 → lăng kính, vòng | §1 bốn cơ chế kịch tính (mới có Hitchcock ở [[TEC.mystery.fair-play]]); §2 bảng lệch nhận thức; §3 cấu trúc nhịp suy diễn, ba mức khoảng hở; luật 1, 2, 4, 6. Chờ duyệt |
| `_archive/nguon-v2/M-dien-bien-cam-xuc.md` | §2 chuỗi tám mắt xích → trường vòng của tình tiết + `narration` 4 + `existential`; §2.1 → `reflect`, nấc `ngo-nhan`; §3 → `existential`, `hien-sinh`; §5 mật độ → `dose` của register; §6 → kế hoạch PAST.T | §1 ba cách đưa nội tâm, luật pha (R10 mới phủ gián tiếp tự do); §2.3 bảng dò, lật theo tuổi; §2.4 chống khuôn thưởng phạt; §4 mẫu → `assets/samples`. Chờ duyệt |
| `_archive/nguon-v2/M-cam-xuc-giac-quan.md` | §0 → [[TEC.intimacy.scene]]; nấc 1 → [[TEC.narration.color]]; §5 bảng áp cảnh → lá PAST.T | chín kênh; thang nấc 2–4 và hạ; luật 1, 2, 5, 6; hồ sơ giận, sụp, vỡ, thương ập tới, đáy; mẫu. Chờ duyệt |
| `M-cai-nhau-bo-me` | cây thước di động → [[FAM.T]] `relation`; "mẹ đem so" → [[FN.thuyen.thieu]]; cãi đến cùng cấp 2 → lá PAST.T | kho câu chửi, câu xương sống (→ giọng thẻ bố, mạ, đợt 2); nguyên tắc chuyển sân; trận bữa giỗ; các cuộc gọi đại học |
| `_archive/nguon-v2/01d-rules-thoai-than-mat.md` | §3 → [[TEC.intimacy.scene]] | §1 âm đệm, mật độ, âm đệm theo người; §2 âm thanh trên trang; §4 chương đặc biệt; §5 emoji, tách tin. [[TEC.dialogue.natural]], [[TEC.intimacy.scene]] còn trỏ về file này |
| `brief-tinh-cam-thuyen-nhi` | §3 → [[FN.nhi.phan-khang]]; §5d (cơ chế) → [[ROM.TN]] `voice`, [[FN.thuyen.diu-dang]]; đêm say → [[X-011-001]]; 31/12 → [[CH.diep-anh]], [[ROM.TD]]; lịch → 2024–2025 | §1 luật ghép nhịp; §2, 2b ngoại khóa; 5c sticker; cử chỉ cụ thể §5d (→ `seed`); 5e thang gợi (CH.thuyen ghi `moved` nhưng chưa có đích); §5f; §6–7 lịch, từng buổi (lá ROM.TN, `plans/`); §8–11 |
| `00-quyet-dinh-v2` | §2 → thẻ; §3 phe phái lab → `proposals/th-co-cau-nhan-su`, `th-mang-luoi-loi-ich`, `th-tai-cau-truc-lab` (còn `proposed`); Phong nhận giọng Thuyên, Gia Huy, drone từ matcha → bỏ hoặc thay (bible-v2 §10) | vai trò sổ `D-`; §6 cờ và bài phía Thuyên (bàn cờ ↔ lá bài tự vận hành); §7 hai sân (SOL.SAN khung); ghế 50 triệu và lời tỏ tình 16/7 ở node; Sóc lộ ở đêm say (Q-107 đóng, chưa có entity giữ) |
| `01-mach-truyen-v2` | §2 → thẻ; §3 → đề xuất `th-*`; mốc 2026/2027 → lịch 2024–2025 | §4 dòng thời gian Phần 1 thành lá (B4c); §5 Phần 2–4 (Q-043) |
| `05-gala-va-quan-su-bi-mat` | §5 đêm say → [[X-011-001]]; §2b → [[SEC-001]]; §4 → [[CH.phong]] `moved`; Morpheus → [[CH.khai]], [[THR.T18]] | §1 chốt 24/10 (sự kiện 2–3 ngày, Nhi và Phong không can thiệp lúc Thuyên làm consultant); §2 khung ba chương (`plans/`); §3 quân sư; §6 lá bài úp (Q-017); `goals` của X-009 |

- Phần lab của `00` và `01-mach` chỉ tính là đã thay khi các đề xuất `th-*` được duyệt và vào [[THR.LAB]].
- Gần xong: `_archive/nguon-v2/M-dien-bien-cam-xuc.md`, `00-quyet-dinh-v2` (thêm sổ `D-`).

- [x] **Làm 28/11: phần chỉ cần duyệt** (tác giả cho chuyển): `01d` → [[TEC.dialogue.natural]], [[TEC.dialogue.chat]] (mới), [[TEC.structure.chapter-types]], âm đệm vào giọng từng người; `M-tu-suy-dien` → [[TEC.interiority.self-inference]]; `M-dien-bien-cam-xuc` → [[TEC.interiority.modes]], [[CH.thuyen.voice]] (dò, lật theo tuổi; khuôn thưởng phạt), `assets/samples/mau-chuoi-cam-xuc-lop6.md`; `M-cam-xuc-giac-quan` → [[TEC.senses.intensity]], `assets/samples/mau-ket-qua-quoc-gia.md`. Bốn file này archive vào `_archive/nguon-v2/`. Thêm: brief §1, §2 → `ROM.TN.R7`, `ROM.TN.R8`; §2b, §5c, §5d, §5f → `seed` của ROM.TN; §5e → thang gợi ở `nac-thich`; `00` §5 → [[X-018]], §6 → [[THR]] `game`, §7 → [[SOL.SAN]] `identity`, Sóc → [[X-011]]; `05` §1 → [[X-009]].
- [ ] **Chờ thông tin trước khi làm** (giữ ở gốc `content/`): `M-cai-nhau-bo-me` (thẻ bố, mạ Thuyên, đợt 2); `brief` §6–11 (mục tiêu của ROM.TN để lịch thành lá); `00-quyet-dinh-v2` (schema và sổ `D-`; duyệt đề xuất `th-*` cho phần lab); `01-mach-truyen-v2` (B4c, Q-043); `05-gala` (mục tiêu của X-009, Q-002, Q-017; khung ba chương vào `plans/`).

### Đề xuất, node, thư mục
- [ ] **`proposals/` → `proposals/`**: `cay-tuyen`, `hop-nhat-*`, `handoff-kien-truc-*` sang `_merged/`; `th-*` vào node THR; `rm-*`, `qk-t-*` là nguồn B4c và viết lại PAST.
- [ ] **15 node chỉ có khung**: FAM.N (một phần), PAST.DA, PAST.K, ROM.LT, ROM.PN, ROM.TD, ROM.VA (một phần), SOL.DT, SOL.SAN, THR.DR, THR.LAB, THR.LM, THR.MO, THR.MODEL, THR.T18 (trùng mục C *Node khung*).
- [ ] **Thư mục chưa có**: `plans/`, `proposals/`, `canon/decisions.md`, `canon/questions.md`, `world/objects/`, `rules/dose/` (`lib/patterns/` có từ 15/11); `world/settings/` mới có SET.nhan-tin (bối cảnh bible §5, §7 chưa sang).

**Thứ tự đề xuất:** (1) ~~nhóm legacy sang `assets/`~~ xong 14/11; (2) `00-quyet-dinh-v2` thành sổ `D-`; (3) `05-gala` vào X-09, X-06.
