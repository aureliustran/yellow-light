---
id: FAM.T-001
kind: event
parent: "[[FAM.T]]"
status: agreed
updated: 2026-12-01
date: "2027-06-26"
phase: P2
event: "Ở mâm giỗ ông, mẹ nói 'may mà con không như thằng Nam'; Thuyên khoe ghế năm mươi triệu và hỏi ngược con nhà bác Hùng được bao nhiêu. Mẹ đặt bát mạnh, bố hỏi 'Mi nói xong chưa?'; anh đọc đó là mẹ tức vì mất mặt, lấy chuyến xe đêm ra Hà Nội, để lại cái Casio của bố."
participants: ["[[CH.thuyen]]"]
calls: ["[[FN.thuyen.thieu]]", "[[FN.thuyen.lang-kinh]] (TÊN LỬA)"]
beliefs: ["[[B.thuyen-004]] (dien-giai)", "[[B.thuyen-017]]"]
must-show: "con cá trong bát anh đã được gỡ xương từ đầu bữa, trước lời khoe; không ai gọi tên nó"
must-hide: "mọi câu gọi tên cái tử tế của mẹ, hoặc nói mẹ thương ai hơn (FAM.T R3, R4)"
fuel: "cây thước di động: thành công của anh vẫn được đo bằng con nhà bác Hùng"
cost: "bữa giỗ vỡ; anh bỏ đi trong đêm, cầm túi giò nem mà không nhìn; cái Casio ở lại"
register: "[[REG.dang]]"
aliases: [giỗ ông, bữa giỗ, khoe năm mươi triệu]
sources:
  - "tác giả 01/12: chọn c2 (vỡ) của [[PROP-026]]"
  - "[[PROP-026]] c2: GEN.embed(Death of a Salesman, Invert ở lời tự xưng)"
  - "assets/legacy/11-dan-y-phan-1.md ch.41 (chất liệu v1: ghế bác Hùng trống, đặt bát, 'Mi nói xong chưa?', Casio, túi giò nem)"
  - "01-mach-truyen-v2.md §4.2 (giỗ ông 26/6 với lời khoe 50 triệu)"
---
# FAM.T-001 · Bữa giỗ

Đỉnh của sự biến chất trong nhà: anh dùng chính cây thước anh ghét để đánh lại người cầm nó, và đọc sai một tín hiệu thương mà người đọc thấy rõ. Chọn hướng `locked 01/12` (tác giả: c2); chi tiết beat là đề xuất.

**Sinh bởi:** `GEN.embed(Death of a Salesman, cast: mẹ→người sống bằng thước, Thuyên→đứa con bị đo, bố→người che, Nam→con nhà người ta; slot: Invert ở lời tự xưng)`. Field `generated-by` chờ bước 2 của [[PROP-025]].

**Bản nháp:** `claude/ban-nhap/fam-t/gio-ong.md` (`proposed 01/12`, Claude viết thử theo 6 beat).

**Mục tiêu:** chưa nối vào goal của node (FAM.T chưa có `goals`).

**Register:** R9 là register *được thêm* ở ô P2 của FAM.T (giỗ ông), nên ghi ở event; không phải override.

## beats `proposed`

1. **Lời đo công khai.** Ba mâm họ hàng, ghế bác Hùng trống. Mẹ: "Thôi, may mà con không như thằng Nam." Anh nghe ra cây thước.
2. **Bằng chứng.** Anh mở điện thoại: email về ghế nhân sự vận hành, ngày nhận dự tính 16/7.
3. **Lời tự xưng, đảo.** "Năm mươi triệu một tháng." Rồi: "Giờ mạ đi hỏi xem con nhà bác Hùng được bao nhiêu đi." Lăng kính ở chế độ TÊN LỬA: lập luận khách quan có chọn lọc, kéo người kia xuống.
4. **Vỡ ra.** Mẹ đặt bát mạnh, canh sóng ra mâm. Bố đặt đũa: "Mi nói xong chưa?"
5. **Đọc sai.** Anh đọc cái đặt bát là mẹ tức vì mất mặt với họ hàng. Con cá đã gỡ xương nằm trong bát anh từ đầu bữa; người kể đặt nó, không xác nhận "may mà" là nhẹ nhõm hay là thước (vết nứt của R4).
6. **Hệ quả.** Anh gọi nhà xe lấy chuyến giường nằm 20h, nói bằng giọng Hà Nội. Cái Casio của bố để lại trên bàn học. Mẹ ra đầu ngõ dúi túi giò, nem; anh cầm mà không nhìn.

## open

- Cái Casio thành object `OBJ-NNN`? ([[PROP-026]] câu 4; `world/` ở phiên khác.)
- Lá trả của cái Casio: c7 (buổi trị liệu, Tết 2028) vẫn `proposed` ([[PROP-026]] câu 2, 3).
- Pattern của cảnh: gap `PAT.misread-boast` chưa có trong `lib/`.
