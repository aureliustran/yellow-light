---
id: SOL.VU
kind: node
parent: "[[SOL]]"
status: proposed
updated: 2026-11-14
participants: ["[[CH.thuyen]]", "[[CH.vu]]"]
axes: [AX2, AX1, AX3, AX7]
weight: {OPEN: B, P1: A, P2: S, BREAK: C, AFTER: S}
style: {AFTER: REG.day}
aliases: [SL.VU, Vũ và khu tập thể]
sources:
  - "_archive/tuyen/README.md §4"
  - "_archive/tuyen/sl/vu.md (chuyển T5, 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
  - "[[proposals/qk-t-plan-ch1-het-cap-2|proposals/qk-t-plan-ch1-het-cap-2.md §4]]"
---
# SOL.VU · Vũ và khu tập thể

Cột rổ, "Thích thì nói mẹ nó đi", "Mày đang lùi đấy à?", rạn nứt, sáng sớm làm lành. Thiết kế lại Vũ `locked 30/10` (buổi thảo luận QK); thẻ nhân vật ở gói [[CH.vu]] (ngoại hình, nguồn gốc, lõi *yêu bằng hành động*, cách đối xử với Thuyên, trao đổi), niềm tin ở [[CH.vu.beliefs]], hàm [[FN.vu.thuong-bang-hanh-dong]], [[FN.vu.lat]]. Node không chép lại thẻ.

**Mục:** `weight` · `events` · `lines` · `handoffs` · `gaps`. Chuyển từ `_archive/tuyen/sl/vu.md` (T5, 10/11).

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R1 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
| R1 | R1 | R1 chua · *R9* (câu cố tình làm đau, rạn nứt) | *R8* | R7 → R1 |


### Hài: Thuyên – Vũ (chửi thương, song tấu đổi vai) `proposed`

**Quan hệ ẩn dụ:** hai ông già cãi nhau ở quán nước, hoặc vợ chồng già. Mỗi người nhìn người kia qua lăng kính ấy.

**Đổi vai theo chiến trường:**

| Chiến trường | Người gây chuyện | Người nhìn | Ai thắng |
| --- | --- | --- | --- |
| Sân bóng | Thuyên (meme, khiêu khích) | Vũ (chửi bằng hình ảnh, tố với khán giả) | Thuyên thắng bóng, Vũ thắng câu chửi |
| Quần áo, cái tôi bề ngoài | Vũ (áo hoa) rồi Thuyên (cổ áo) | Đổi lượt | Mỗi người thắng một lượt |
| Tình cảm | Thuyên (tự lừa mình) | Vũ (người duy nhất nói thẳng) | Vũ thắng lý, Thuyên vẫn không làm |

**Máy chạy:**
1. Vũ hạ Thuyên bằng một hình ảnh lệch từ đời sống của Vũ ("Mặt mày như tờ A4 đi ký hợp đồng"). Leo theo ba mức của `rules/swearing/chui-bay-thiet-ke.md`.
2. Thuyên đáp lạnh, chính xác, kèm mỉa. Không đáp bằng độ dày của chữ tục.
3. **Hành động đi ngược lời chửi:** gật đầu duyệt, mua áo, bao bữa. Đây là chỗ lành của vi phạm.

**Trò chạy dài đã có:** "Biết hết mà vẫn thua" (ch.9, ch.23); "idol" (ch.1 → ch.34); "bàn là của mẹ tao".

**Ranh:** Vũ không lấy thân hình làm trò cười trên trang (thẻ Vũ). Vũ biết sự việc, không biết bên trong. Câu chửi không chạm cái gối, những đêm khóc (TB-1, TB-7).

Nguồn: `assets/kho/hai-ky-thuat.md` §3.1 (nghiên cứu 05/11, chuyển 19/11). Kỹ thuật chung: `lib/humor/`.

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| B | A | S | C | S |  |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## events

Tình tiết quá khứ của quan hệ thuộc [[PAST.T]], node này chỉ trỏ:

| Lá | Thời điểm | Vai của Vũ |
| --- | --- | --- |
| [[PAST.T-019]] | 4–5/2021, *Biết ơn* | Mốc L2: sau lần trượt quốc gia, Vũ đến phòng trọ, "Chơi không? Thiếu một." Nói **một lần** `locked 30/10`; thay Tú; Hiếu giữ L1, anh Long giữ vai thầy |
| [[PAST.T-023]] | đại học (2022–23) | Sân khu tập thể. Ở đại học **không lặp** câu "Chơi không? Thiếu một." (ch.7 v1 bỏ) `locked 30/10` |

Tình tiết hiện tại: chưa có lá.

## lines `proposed; giao ROM`

Dòng của Vũ ở GĐ1 (cơ chế: [[FN.vu.lat]]):
- Lật cớ "môn đăng hộ đối" và những lần Nhi bật đèn xanh mà Thuyên hiểu nghĩa đen: *"Nó bật đèn xanh, mày lại đứng chờ đèn vàng."* (AX1). Chỉ đánh trúng nếu Nhi đã nói câu gu ấy trước mặt Thuyên ([[ROM.TN]] mirror, `past`).
- Lật tim đen: *"Mày thấy mày không đủ với chính mày, hay mày sợ mày không đủ với người ta?"* Ứng viên câu trên trang của AX3.
- AFTER: ứng viên mạnh nhất cho người ôm anh (người đã thấy van xả, TB-8).

**Cách tiếp cận con gái của Thuyên (nguồn: Vũ):** Thuyên làm quân sư giỏi cho người khác, mù cho chính mình, vì ba lẽ: (1) hòa khí; (2) anh thuộc hình dạng cái thiếu của mình dù không thừa nhận nên thấy người khác thiếu ở đâu (áp cho mình là thừa nhận, B.thuyen-025); (3) cách hỏi han, tiếp cận do Vũ dạy. Cơ chế: [[FN.thuyen.quan-su]]; chi tiết: `proposals/qk-t-plan-ch1-het-cap-2.md` §4.

## handoffs

Cần sửa ở nơi khác (chưa làm):

| Nơi | Sửa | Trạng thái |
| --- | --- | --- |
| `content/posts/vercel/01-chuong-01-den-vang.md` | Vũ "người Hà Nội gốc, nhà ở chính cái khu tập thể", "bạn thân từ năm nhất" → ở nhờ nhà bác trong khu tập thể, bạn từ cấp hai | Đã sửa 13/11 (Q-052 phần 1) |
| `canon/bible-v2.md`, `01-mach-truyen-v2.md` §2.5 | "Ghen tị khi gái nhắn Thuyên" → không ghen, cười nhạo; thân hình, nguồn gốc theo [[CH.vu]] | Q-051 |
| `qua-khu/thuyen-hai-cai-toi.md` §8.2 L2 | Tú → Vũ | Đã sửa 30/10 |
| Kho v1 ch.7 | Bỏ câu lặp "Chơi không? Thiếu một." ở sân đại học | Khi viết lại ch.7 |

Mốc L2 trong `_archive/tuyen/sl/vu.md` ghi nhầm 4–5/2023; theo lịch `locked 31/10` là 4–5/2021 (đã sửa ở [[CH.vu]], 10/11).

