---
id: PROP-033
kind: proposal
status: proposed
updated: 2026-12-05
by: PAST
aliases: ["past-don-vi-ke-thuat-toan", "đơn vị kể", "thuật toán mảnh và chốt"]
touches: ["[[PAST]]", "[[PAST.T.Q1]]", "[[SCH.event]]", "[[SCH.node]]", "[[SCH.belief]]"]
sources:
  - "tác giả 5/12: \"niềm tin có thể là được chốt qua nhiều sự kiện, cũng như 1 sự kiện có thể làm biểu hiện hoặc nguyên nhân cho nhiều niềm tin … điểm chốt để đọc ra niềm tin k nhất thiết phải ở past.t\""
  - "tác giả 5/12: \"chỉ cần gom cụm lại và kể theo 1 mạch tuyến tính với độ dài từ ngắn đến trung bình … các niềm tin được kể ở tình tiết sau ở mạch hiện tại cũng k cần kể event past.t mờ đã đc kể, chỉ cần nhắc lại\""
  - "tác giả 5/12: \"có thể cụm bằng node con của node (q1, q2,...) và dùng cấu trúc của node để vận hành cụm\"; \"để event cụ thể cùng cấp với node của event mờ\"; \"mục đích tối thượng của cụm event mờ và event cụ thể đều giống nhau\""
  - "tác giả 5/12 (bản 2.1 của [[PROP-032]]): không ép ghép lá với cảnh hiện tại; notify khi mạch hiện tại có event phù hợp; lúc nối phải bảo đảm logic"
  - "tác giả 5/12: cho phép xóa chương đã đăng cùng blueprint và event của nó"
  - "scripts/canon-check.mjs, `LAW.check.causal` (cạnh `caused-by` … `via`, mục *Gợi ý* của `_views/causal.md`)"
---
# PROP-033 · Đơn vị kể của PAST: mô hình dữ liệu và thuật toán kiểm

## summary

Gom các quyết định hướng đi trong phiên 5/12 về quá khứ của Thuyên thành một mô hình dữ liệu và tám thuật toán cho `canon:check` và các view. Ở mức đề xuất: chưa sửa schema, luật hay code.

Mô hình, tóm một câu: quá khứ được kể bằng **đơn vị kể**. Một đơn vị là một **event cụ thể** (một cảnh, `date`) hoặc một **node cụm** (nhiều event mờ kể tuyến tính, `span`). Hai loại cùng một hợp đồng: làm cho niềm tin đọc ra được, để lại tay cầm cho hiện tại nhắc lại. Niềm tin và đơn vị nối **nhiều-nhiều**: đơn vị *chốt* niềm tin này và góp *mảnh* cho niềm tin khác. Điểm chốt có thể nằm ở mạch hiện tại. Thứ tự kể đọc từ blueprint; giữa các đơn vị là phi tuyến, bên trong một interlude thì theo thời gian sống.

Các thuật toán chia ba nhóm:

- **Không cần blueprint** (làm được ngay): A2, A3, A5, A6, A7, A8.
- **Mở rộng cái đã có:** A1 (gợi ý nối, tức "notify").
- **Cần blueprint:** A4 (thứ tự kể, móc, hạn chót).

## options

| Cách | Được | Mất | Chọn |
| --- | --- | --- | --- |
| A. Mỗi lá PAST chốt một niềm tin, đủ vòng (hiện tại, `locked 28/11`) | Đơn giản, máy đã kiểm | Không kể được quãng yên bình không có event; ép mỗi lá một bài học | không |
| B. Đơn vị kể, nhiều-nhiều, chốt có thể ở hiện tại (tác giả 5/12) | Có trạng thái nền; niềm tin dàn trải; nối hiện tại linh hoạt | Cần thêm trường và thuật toán thứ tự kể | **có** |
| B′. Như B nhưng ghi `formed`, `tell-by` bằng tay | Ít code | Hai nơi giữ cùng một sự thật, sẽ lệch | không: sinh tự động (A8, A4c) |

## recommendation

### 1. Mô hình dữ liệu

**D1 · Đơn vị kể.** Là một event hoặc một node trong cây `PAST` có `belief-out`.

- **Đơn vị đỉnh:** con trực tiếp của một node quãng (`PAST.T.Q1` …). Ví dụ: `PAST.T.Q1-001` (event cụ thể), `PAST.T.Q1.NEN` (node cụm).
- **Mảnh:** event nằm trong node cụm.

**D2 · Thao tác của `belief-out`.** Thêm `piece` vào `new`, `upgrade`. Cho phép kèm chặng: `"[[B.thuyen-001]] (piece)"`, `"[[B.thuyen-029]] (new, dien-giai)"`. Không ghi chặng thì mặc định `ngo-nhan` ở PAST, `dien-giai` ở hiện tại.

- `new`, `upgrade` gọi chung là **chốt**.
- Event PAST vẫn có ≥1 `belief-out` (giữ số lượng `locked 28/11` của [[SCH.event]]): mảnh khai `(piece)`.

**D3 · Node trong `PAST`.** Được khai `belief-out` (cùng định dạng với event) và `span` (khoảng thời gian). Header `beliefs` giữ nghĩa cũ: niềm tin đang dùng.

**D4 · Tay cầm.** Trường `handles` cho đơn vị đỉnh: danh sách `[[OBJ-…]]` hoặc một câu trong ngoặc kép. Tay cầm là vật thì phải là file `OBJ` trong `world/objects`: hiện tại nhắc vật mà không trỏ vào node PAST (luật 4 của [[SCH.node]]).

**D5 · Móc.** Một cảnh hiện tại nhắc đơn vị trước khi đơn vị ấy được kể thì khai trong mục `hooks` của blueprint (mục đã có). Ví dụ ch.0 nhắc "Mi nói đi".

**D6 · Event hiện tại chốt.** Event ngoài `PAST` được khai `belief-out` `(new, dien-giai)`, với điều kiện chạy đủ vòng (`values` → `event` → `outcome` → `reflect` → `belief-out`).

### 2. Ký hiệu

- `U` là tập đơn vị (đỉnh và mảnh).
- `Lock(B)` là các đơn vị hoặc event chốt `B`; `Piece(B)` là các đơn vị góp mảnh cho `B`.
- `Use(B)` là các event ngoài `PAST` có `B` trong `beliefs`, `values`, hoặc trong `via` của một cạnh `caused-by`.
- `time(x)` là `date`, hoặc đầu `span`.
- `narr(x)` là vị trí kể đầu tiên: (thứ tự chương theo blueprint, số cảnh) của cảnh đầu tiên có vai `shows` trỏ tới `x`. Với node cụm thì `narr(n) = min narr(con)`. Chưa có thì là `∞`.
- `phase(x)` là pha của chương chứa `narr(x)`.

### 3. Thuật toán

#### A1 · Gợi ý nối (notify) · mở rộng mục *Gợi ý* của `_views/causal.md`

```
for B in beliefs:
  for u in Lock(B) ∪ Piece(B), u trong PAST:
    for e in Use(B), e ngoài PAST, không có cạnh e caused-by u:
      emit (u, e, B, kind = chốt|mảnh, ok = narr(u) < narr(e))
sort: chốt trước mảnh; ok trước; theo narr(e)
```

- **Đổi so với bản đang chạy:** đọc thêm `belief-out` của node; phân loại chốt hay mảnh; in kèm mục `link` (điều kiện nối) của `u` để người khai cạnh kiểm logic.
- **Mức:** view, không phải lỗi.

#### A2 · Lỗ hổng ngược ([[PAST]] R3)

```
for B in beliefs with Use(B) ≠ ∅:
  if Lock(B) = ∅ and Piece(B) = ∅: warn "B được dùng ở hiện tại mà chưa có gốc trong PAST"
```

#### A3 · Khép niềm tin

```
for B:
  if Piece(B) ≠ ∅ and Lock(B) = ∅:           info "B có mảnh, chưa có điểm chốt"
for node cụm n, for B in belief-out(n) với thao tác chốt:
  if không event con nào của n có B: warn "n chốt B mà không có mảnh"
```

#### A4 · Thứ tự kể · cần blueprint

```
(a) mảnh trước chốt
for B, for p in Piece(B), l = Lock(B) cùng chặng với narr nhỏ nhất:
  if narr(p) > narr(l): warn "mảnh p kể sau điểm chốt l"

(b) nhắc trước khi kể
for cảnh s có vai mentions|recalls trỏ tới u (hoặc tới một handle của u):
  if narr(s) < narr(u) and u không có trong hooks của blueprint: warn "nhắc u trước khi kể, chưa khai móc"

(c) hạn chót
deadline(u) = min( tell-by(u) nếu có,
                   pha cuối có weight của u nếu là node,
                   min phase(l) với l = điểm chốt mà u góp mảnh )
nếu pha sau deadline(u) đã có blueprint và narr(u) = ∞: warn "u quá hạn kể"

(d) trong một interlude
for blueprint b, các đơn vị PAST mà b shows, theo thứ tự cảnh:
  if time không tăng dần: warn "trong interlude phải kể theo thời gian sống"
```

Vế thứ ba của (c) là `tell-by` tự suy ra: mảnh phải lên trang trước điểm chốt của nó.

#### A5 · Dòng thời gian

```
for event e có date, node cha n có span:   if date ∉ span: error
for hai node cụm anh em có span chồng nhau: info (cho phép, để tác giả nhìn)
```

Ràng buộc logic giữa sự việc (mục `timeline` của node quãng, ví dụ K1–K13) vẫn kiểm bằng đọc.

#### A6 · Hợp đồng đơn vị

```
for u đơn vị đỉnh:
  belief-out ≥ 1                 else error
  handles ≥ 1                    else warn
  goals serves goal của cha      (đã có: LAW.check.cardinality)
for m mảnh:
  belief-out ≥ 1                 else error   (giữ số lượng locked 28/11)
for e event ngoài PAST có belief-out chốt:
  đủ values, outcome, reflect    else warn
```

#### A7 · `done-when` của node quãng

```
for node quãng Q, for B in belief-out đích của Q:
  if không có u trong cây con của Q chốt B: info "Q chưa xong: B chưa có điểm chốt"
```

#### A8 · `formed` sinh tự động

Thêm cột *chốt / mảnh* cho mỗi niềm tin trong `_views/belief-usage.md`, sinh từ `Lock(B)` và `Piece(B)`. Trường `formed` viết tay trong file niềm tin thôi dùng cho đơn vị mới; giữ nguyên ở các file cũ cho tới khi viết lại.

### 4. Thứ tự làm (khi tác giả duyệt)

1. Schema: D2 (cần trình câu chữ, [[SCH.event]] `locked`), D3, D4, D6; [[SCH.belief]] (`formed` sinh tự động).
2. Luật: [[PAST]] R1 ("xuất niềm tin hoặc mảnh"), R4 (cụm, phi tuyến giữa các đơn vị, tuyến tính trong interlude, nhắc qua tay cầm), R5 (vòng đủ chỉ bắt buộc ở điểm chốt).
3. Code, theo thứ tự: A6, A3, A2, A5, A7, A8 (không cần blueprint) → A1 → A4.
4. Khuôn thử: dựng `PAST.T.Q1.NEN`, chạy kiểm, rồi dựng phần còn lại của Q1.
5. Xóa chương đã đăng, blueprint và event cũ sau cùng (tác giả cho phép 5/12; hỏi lại trước khi gỡ khỏi trang đang chạy).

### 5. Ngoài phạm vi máy

- Điều kiện nối (mục `link`) có thỏa về logic không.
- Pivot của R5 (nhường → chọn cái đau ở lớp 7).
- Giọng đúng tuổi; độ dài cụm (ngắn đến trung bình).

## impact

- **Schema:** [[SCH.event]] (`piece`, chặng; `locked`), [[SCH.node]] (`belief-out`, `span`, `handles` cho node PAST), [[SCH.belief]] (`formed` sinh tự động).
- **Luật:** [[PAST]] R1, R4, R5. R4 đoạn 30/10 là một trong bốn luật ở mục *Mở khóa* của [[PROP-032]].
- **Code:** `scripts/canon-check.mjs` (`LAW.check.causal` mở rộng; hai luật mới gợi ý tên `LAW.check.past-unit` cho A3, A6, A7 và `LAW.check.narration` cho A4, A5); `_views/causal.md`, `_views/belief-usage.md`.
- **Nội dung:** [[PAST.T.Q1]] (mục `baseline` chuyển thành node cụm `PAST.T.Q1.NEN`); [[PROP-032]] lớp 2 viết lại theo đơn vị kể.

## questions

1. Có cần ghi chặng (`ngo-nhan` / `dien-giai`) trong `belief-out`, hay chỉ cần `new` / `upgrade` / `piece`?
2. Tay cầm: dùng trường `handles` riêng, hay chỉ chấp nhận vật (`OBJ`) và để câu thoại trong `done-when`?
3. Hạn chót của đơn vị: lấy từ `weight` của node, từ trường `tell-by`, hay chỉ từ vị trí điểm chốt (A4c vế ba)?
4. Mức của các cảnh báo: A2, A4 để `warn` hay nâng lên `error` khi tới GĐ có blueprint đầy đủ?
