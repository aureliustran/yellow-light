---
id: FAM.N
kind: node
parent: "[[FAM]]"
status: proposed
updated: 2026-11-15
participants: ["[[CH.nhi]]", "[[CH.khai]]"]
axes: [AX6]
weight: {OPEN: C, P1: A, P2: A, BREAK: SS, AFTER: S, POST: pending}
aliases: [GD.N, Nhà Nhi]
sources:
  - "_archive/tuyen/README.md §4 (chuyển 10/11)"
  - "[[proposals/_merged/cay-tuyen|proposals/_merged/cay-tuyen.md]]"
  - "[[proposals/ho-me-dam-cuoi-chinh-tri|PROP-002]] (tác giả chốt 13/11: liên minh kinh doanh, họ Lý, họ Tô)"
---
# FAM.N · Nhà Nhi

Chủ tịch, danh sách mai mối, prom date do hai nhà xếp, Khải là anh, Melbourne dịp Tết, Nhi rời đi để trốn danh sách, hội đồng thật của gia đình sau sân bay. Lâu đài: [[CH.nhi]] (`identity`).

**Khung** (T2, 10/11): `weight`; từ 13/11 có `identity`, `members` (định nghĩa nhà Nhi). Mục khác chờ chuyển.

**Mục:** `identity` · `members` · `weight` · `gaps`.

## identity

| Khóa               | Giá trị                                                                                                                                                                                                                                                                                                             | Trạng thái                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| hôn nhân của bố mẹ | đám cưới **liên minh kinh doanh** của hai gia tộc địa vị ngang nhau: nhà nội họ **Lý** (Astrea), nhà ngoại họ **Tô**. Là gốc của việc Nhi thành quân cờ: bố mẹ là sản phẩm của liên minh hôn nhân và coi nó là bình thường, nên sứ mệnh "lấy được chồng tử tế" và hai lượt mai mối ([[SEC-002]]) lặp lại mô hình ấy | `locked 13/11`                                                                                      |
| họ của con         | con trai đầu theo họ bố (kế vị Astrea): **Lý Quang Khải**; con gái theo họ mẹ (giữ dòng nhà ngoại): **Tô Mẫn Nhi**. Hợp pháp (BLDS 2015 Điều 26: họ cha hoặc họ mẹ theo thỏa thuận). Hai anh em khác họ là lớp che ngoài công ty của [[SEC-001]]                                                                    | họ `locked 13/11` · thỏa thuận lúc cưới hay sau khi Nhi sinh: `proposed` (PROP-002 câu 5)           |
| nhà ngoại họ Tô    | gia tộc vốn cũ, quyền lực ở lĩnh vực kín (đất đai, vốn, thế lực ở tỉnh), không công khai trong giới công nghệ, để họ Tô không thành manh mối. **Đối tác của Astrea**, nên kết luận "con nhà đối tác" của Thuyên đúng một nửa (bên ngoại). Chuỗi nhà hàng đứng tên mẹ (K4) là phần nổi | liên minh kinh doanh, đối tác Astrea `locked 13–14/11` · lĩnh vực (vốn cũ, đất đai, thế lực ở tỉnh) `locked 14/11` |
| mẹ                 | hôn nhân liên minh là nguyên nhân của "một nghề dang dở"; mẹ là người bị giữ trong lâu đài. **Mẹ không muốn Nhi thành mẹ thứ hai**, nhưng phải chấp nhận lượt 2 mai mối: bề ngoài theo gia đình (và phản đối lựa chọn của Nhi), bên trong ủng hộ Nhi. Mẹ muốn Nhi được sống, tự chọn người mình yêu, điều mẹ không làm được; mẹ không vui khi gia đình chọn Phong, người Nhi không thích | `locked 14/11` (tác giả) · chi tiết cài cắm: `proposed`, xem dưới |

**Chi tiết cài cắm cho mẹ** `proposed` (người đọc thấy, Nhi chưa đọc ra):
- câu nửa chừng ở lượt 2 ("…lần sau thì đừng để nó biết", [[SEC-002]]) là phần bề ngoài: mẹ nói theo; nhịp liền sau cho một dấu bên trong (mẹ lặng đi, hoặc một việc nhỏ trái với câu vừa nói);
- ở bữa có nhà Phong, mẹ là người duy nhất không cười vào câu ghép đôi; mẹ đổi chỗ, đổi món, đổi chủ đề một cách vô tình;
- mẹ trao cho Nhi những thứ của "nghề dang dở" (cuộn bản vẽ, máy ảnh phim): thứ duy nhất mẹ tự chọn, đưa cho con như một lối ra;
- phản đối Thuyên bằng lời đúng khuôn gia đình, nhưng hành động thì mở cửa (không ngăn, không báo, để Nhi đi).

## members

| Người    | Họ tên            | Vai                                                | Tên quốc tế ở tập đoàn ([[PROP-001]]) | Trạng thái                       |
| -------- | ----------------- | -------------------------------------------------- | ------------------------------------- | -------------------------------- |
| bố       | họ Lý             | Chủ tịch tập đoàn Astrea; người sở hữu lâu đài     | —                                     | họ `locked 13/11`                |
| mẹ       | họ Tô             | người trao con mắt; nghề dang dở                   | —                                     | họ `locked 13/11`                |
| anh trai | **Lý Quang Khải** | gói [[CH.khai]] (tách 15/11): Tổng giám đốc; người kế vị | **Adrian**                            | `locked 13/11` |
| Nhi      | **Tô Mẫn Nhi**    | gói [[CH.nhi]]                                     | **Daphne**                            | `locked 13/11`                   |

Mọi thành viên có thẻ `CH.<id>` (`locked 15/11`, `schemas/character.md` luật 5); danh tính nằm ở thẻ, bảng này chỉ giữ vai trong nhà. Khải đã tách 15/11; bố, mẹ: đợt 2.

## style

Chuyển 14/11 từ `rules/registers.md` §3 (ma trận node × giai đoạn). Mỗi ô: **mặc định** · *được thêm*; R8, R9 ngoài ô cần tác giả duyệt; ô có R8 hoặc R9 không nhãn là `chốt 28/10 · ủy quyền`, còn lại `đề xuất`. Ô trống: node không có mặt. Kế thừa R1 từ node cha; map `style` ở đầu file chỉ ghi giai đoạn có register mặc định khác cha (lấy register đầu tiên của ô). Va chạm ở giao điểm, luật chuyển, liều: `rules/registers.md` §3–5.

| OPEN | P1 | P2 | BREAK | AFTER |
| --- | --- | --- | --- | --- |
| chờ | chờ | chờ | chờ | chờ |

## weight

| OPEN | P1 | P2 | BREAK | AFTER | POST |
| --- | --- | --- | --- | --- | --- |
| C | A | A | SS | S | chờ |

Từ ma trận `_archive/tuyen/README.md` §4. Dấu `†`: mức tác giả đặt (25/10); ô không có `†`: Claude gán, chốt 26/10 (Q-028). Cột POST (hậu sân bay) `pending` tới khi "Phần" được định nghĩa (Q-043). Bảng được kiểm bằng `LAW.check.level-parent` (node con không vượt mức cha).

## gaps

- `arc`, `goals`, `relation`, `state`, `style`, `voice`, `laws`, tình tiết: chờ chuyển.
- Tên bố, mẹ; nhà ngoại làm gì cụ thể; quy ước họ là thỏa thuận lúc cưới hay sau khi Nhi sinh ([[PROP-002]] câu 3, 5).
