---
id: PROP-033
kind: proposal
status: proposed
updated: 2026-12-10
by: PAST
aliases: ["past-don-vi-ke-thuat-toan", "đơn vị kể", "thuật toán mảnh và chốt"]
touches: ["[[PAST]]", "[[PAST.T.Q1]]", "[[OP]]", "[[SCH.event]]", "[[SCH.node]]", "[[SCH.belief]]", "[[SCH.generator]]", "[[PROP-037]]", "[[FN.thuyen.nhuong]]", "[[FN.thuyen.ung-pho]]"]
sources:
  - "tác giả 5/12: \"niềm tin có thể là được chốt qua nhiều sự kiện, cũng như 1 sự kiện có thể làm biểu hiện hoặc nguyên nhân cho nhiều niềm tin … điểm chốt để đọc ra niềm tin k nhất thiết phải ở past.t\""
  - "tác giả 5/12: \"chỉ cần gom cụm lại và kể theo 1 mạch tuyến tính với độ dài từ ngắn đến trung bình … các niềm tin được kể ở tình tiết sau ở mạch hiện tại cũng k cần kể event past.t mờ đã đc kể, chỉ cần nhắc lại\""
  - "tác giả 5/12: \"có thể cụm bằng node con của node (q1, q2,...) và dùng cấu trúc của node để vận hành cụm\"; \"để event cụ thể cùng cấp với node của event mờ\"; \"mục đích tối thượng của cụm event mờ và event cụ thể đều giống nhau\""
  - "tác giả 5/12 (bản 2.1 của [[PROP-032]]): không ép ghép lá với cảnh hiện tại; notify khi mạch hiện tại có event phù hợp; lúc nối phải bảo đảm logic"
  - "tác giả 5/12: cho phép xóa chương đã đăng cùng blueprint và event của nó"
  - "tác giả 5/12: \"m có đang dùng engine cho thuật toán?\" → \"Merge và viết lại\" (bản 2 viết theo engine)"
  - "[[docs/framework/workflow|docs/framework/workflow.md]] (operator, generator, service, `agreed 01/12`); [[OP]]; [[GEN.reveal]]; [[GEN.embed]]"
---
# PROP-033 · Đơn vị kể của PAST: model, engine và kiểm

## bản 3 · `Switch` (10/12, [[PROP-037]] §4.1)

Bổ sung cho pivot đã ráp; chưa sửa schema, engine hay code.

- **operator `Switch(from FN, to FN)`**, slot `act` của `GEN.form`: từ đơn vị chứa Switch trở đi, `move` của Thuyên là `to`. Cặp duy nhất hiện có: `Switch(`[[FN.thuyen.nhuong]]`, `[[FN.thuyen.ung-pho]]`)`, ở *Cách ngắn* ([[PAST.T-008]], lớp 6). `pre`: các dữ kiện nuôi [[B.thuyen-021]] đã có trước `ctx.Date`. `effect`: lần đầu anh đếm, soát lại các cặp dữ kiện cũ; 021 ráp; 029 vế a–d thành `ngo-nhan`.
- **slot `Turn` của các đơn vị Q1 là `none`**: Q1 chỉ dựng nền, không sinh niềm tin ([[PAST.T.Q1]] G1 sửa 10/12). `Turn` đầu tiên của tuyến là ở Switch; `Turn` của 029 vế e ở đêm bẻ roi ([[PAST.T-009]]).

## summary

Bản 2. Bản 1 (`c5d46d1`) viết mọi thứ thành luật kiểm của `canon:check`, vì nhánh khi ấy chưa có engine. Bản này tách theo [[docs/framework/workflow|workflow]]: **model** (dữ liệu tĩnh), **engine** (operator, generator, service tạo ra event), **kiểm** (chỉ cho bất biến của model). Ở mức đề xuất: chưa sửa schema, luật, engine hay code.

Mô hình, tóm một câu: quá khứ được kể bằng **đơn vị kể**, là một **event cụ thể** (một cảnh, `date`) hoặc một **node cụm** (nhiều mảnh mờ kể tuyến tính, `span`). Hai loại cùng một hợp đồng: làm niềm tin đọc ra được, để lại tay cầm cho hiện tại nhắc lại. Niềm tin và đơn vị nối nhiều-nhiều (chốt hoặc góp mảnh). Điểm chốt có thể ở hiện tại.

Phần engine:

| Việc | Công cụ | Mới hay có |
| --- | --- | --- |
| Góp mảnh cho một niềm tin, không kết luận | operator `Seed` | **mới** |
| Chốt niềm tin | operator `Turn` | có; làm rõ `pre` theo chặng |
| Hiện tại nhắc lại một đơn vị | `Recur` (vật), `Callback` (câu trên trang đã đăng) | có |
| Sai, chậm hợp lệ (R5) | `Misfire` của lăng kính | có |
| Dựng event cụ thể | `GEN.form` | **mới** |
| Dựng node cụm | `GEN.montage` | **mới** |
| Nối cảnh hiện tại vào đơn vị (notify, logic) | `GEN.link`; mục `link` của đơn vị thành `pre` | **mới** |
| Gợi ý nối, hạn chót | service: E1 gieo từ state, select hạng 2 | sửa nhỏ |

Phần kiểm còn lại là bất biến của model: hợp đồng đơn vị, khép niềm tin, dòng thời gian, thứ tự kể theo blueprint.

## options

| Cách | Được | Mất | Chọn |
| --- | --- | --- | --- |
| Bản 1: mọi thứ thành luật `canon:check` | Ít khái niệm | Dùng model như checklist (trái quy tắc 5, 6 của workflow); kiểm nội dung bằng luật thay vì `post` | không |
| **Bản 2: model + engine + kiểm bất biến** | Đúng tầng: tạo bằng generator, chấm bằng `post`, máy chỉ kiểm dữ liệu | Thêm ba generator, một operator | **có** |
| Chỉ dùng `GEN.embed` cho mọi đơn vị | Không thêm generator | `embed` cần một tình tiết tham chiếu; quãng nền không có ref, và hiệu ứng khác | không; `embed` vẫn là một slot của `GEN.form` khi có ref |

## recommendation

### 1. Model (dữ liệu tĩnh)

**D1 · Đơn vị kể.** Event hoặc node trong cây `PAST` có `belief-out`. *Đơn vị đỉnh* là con trực tiếp của node quãng (`PAST.T.Q1-001`, `PAST.T.Q1.NEN`); *mảnh* là event trong node cụm.

**D2 · `belief-out`.** Thêm thao tác `piece` cạnh `new`, `upgrade` (gọi chung là *chốt*), kèm chặng tùy chọn: `"[[B.thuyen-001]] (piece)"`, `"[[B.thuyen-029]] (new, dien-giai)"`. Mặc định `ngo-nhan` ở PAST, `dien-giai` ở hiện tại. Event PAST vẫn có ≥1 `belief-out` (giữ số lượng `locked 28/11` của [[SCH.event]]).

**D3 · Node trong `PAST`.** Khai được `belief-out` và `span`. Header `beliefs` giữ nghĩa: niềm tin đang dùng.

**D4 · Tay cầm `handles`.** Ở đơn vị đỉnh: `[[OBJ-…]]` (hiện tại gọi `Recur`) hoặc một câu trong ngoặc kép (hiện tại gọi `Callback` lên chương đã đăng chứa câu ấy).

**D5 · Điều kiện nối `link`.** Mục trong thân đơn vị đỉnh: `must`, `must-not`, `tell-by` (tùy chọn). Là `pre` của `GEN.link`.

**D6 · Event hiện tại chốt.** Event ngoài `PAST` được khai `belief-out` `(new, dien-giai)` khi chạy đủ vòng.

**D7 · Móc.** Cảnh nhắc một đơn vị trước khi đơn vị ấy được kể thì khai trong mục `hooks` của blueprint.

### 2. Operator (thêm vào [[OP]], *On one model*)

| Operator | Signature | Does | pre | post |
| --- | --- | --- | --- | --- |
| `Seed` | `Seed(ctx, b B, at Beat) Beat` | một beat mang một mảnh của niềm tin, không nói ra kết luận | `b` chưa được chốt ở chặng này trước `ctx.Date` | khi người đọc tới điểm chốt, mảnh này nhận ra được là một phần của `b`; beat đứng như đời sống, không như bài học; có một vật cụ thể |

**`Turn`, làm rõ `pre`** (không đổi chữ ký): chốt chặng `ngo-nhan` thì không cần `b` có trước; chốt chặng `dien-giai` thì chặng `ngo-nhan` của `b` đã hình thành trước `ctx.Date`. Bản hiện tại ("`b` formed before `ctx.Date`") đúng cho trường hợp thứ hai và cho mọi lần dùng niềm tin ở hiện tại.

**Dùng lại, không đổi:** `Call` / `Misfire` của lăng kính ([[FN.thuyen.lang-kinh]]); `Misfire` là thất bại hợp lệ *chậm* hoặc *sai* của [[PAST]] R5 (gãy ở đúng một điểm). `Recur`, `Callback` cho tay cầm. `Merge` để gộp hai mảnh cùng nhịp.

### 3. Generator

#### `GEN.form` · event cụ thể

- **effect:** "một niềm tin thành hình trong một cảnh: đứa trẻ tự đọc tình huống, tự chọn, trả giá, và người đọc thấy kết luận mà không ai nói ra bài học"
- **params:** `b B, lens FN, move FN, pressure Beat, obj ...OBJ, pieces ...B`

```go
func form(ctx Ctx, b B, lens FN, move FN, pressure Beat, obj ...OBJ, pieces ...B) (Event, error) {
    st := ctx.Style()                                   // register hồi tưởng, giọng đúng tuổi (node cell)

    read, err := Call(ctx, lens, pressure)             // slot: Call | Misfire  (R5: đọc đúng | chậm, sai do thiếu dữ kiện)
    if err != nil { return Event{}, err }
    act, err := Call(ctx, move, read)                  // slot: Call | Switch(FN.thuyen.nhuong, FN.thuyen.ung-pho)  (R5 sửa 10/12: trước Switch lớp 6 là nhường; sau là tự chọn phần thiệt)
    if err != nil { return Event{}, err }
    beats := []Beat{read, act}
    for _, p := range pieces {                          // nhiều-nhiều: góp mảnh cho niềm tin khác
        if s, err := Seed(ctx, p, act); err == nil { beats = append(beats, s) }   // slot: Seed | Merge(act, Seed)
    }
    turn, err := Turn(ctx, b, beats[len(beats)-1])     // slot: Turn | Collide(Turn, Turn của niềm tin khác)
    if err != nil { return Event{}, err }
    return compose(ctx, append(beats, turn))            // belief-out: b (new|upgrade), pieces (piece)
}
```

- **pre:** `move` và `lens` là hàm của người kể; `pressure` nằm trong lớp 1 của node quãng (không trái ràng buộc K).
- **post:** vòng R5 chạy đủ trong cảnh (đọc → chọn → giá → kết luận); chốt bài học một lần, kết bằng hành động ([[proposals/eval-phi-tuyen-past-t|luật viết cho cụm]]); ít nhất một vật trong `obj` thành tay cầm.
- **slot thêm:** `GEN.embed` thay cho `read, act` khi service có một ref hợp (`embed` vẫn giữ `Turn` của nó).

#### `GEN.montage` · node cụm

- **effect:** "một quãng sống không có biến cố hiện ra qua nhiều mảnh ngắn kể theo thời gian; niềm tin đọc ra qua cả quãng"
- **params:** `span Span, lock []B, seeds []Material, obj ...OBJ`

```go
func montage(ctx Ctx, span Span, lock []B, seeds []Material, obj ...OBJ) (Unit, error) {
    st := ctx.Style()                                   // register hồi tưởng; lối kể lặp ("thường", "có lần")

    sort.By(seeds, time)                                // trong cụm kể tuyến tính
    var parts []Event
    for _, m := range seeds {
        bs := []Beat{}
        for _, b := range m.Beliefs { bs = append(bs, Seed(ctx, b, m.Beat)) }   // một mảnh mang mảnh của nhiều niềm tin
        parts = append(parts, compose(ctx, bs))         // mỗi mảnh là một event (span), belief-out: (piece)
    }
    end, err := closing(ctx, lock, parts)               // slot: none (bức tranh tự rõ) | Turn(lock[0], mảnh cuối)
    if err != nil { return Unit{}, err }
    return unit(ctx, span, parts, end, lock)            // node cụm: belief-out lock (new), handles từ obj
}
```

- **pre:** mỗi `seed` có `span` nằm trong `span` của cụm; mỗi niềm tin trong `lock` có ít nhất một `seed` mang nó.
- **post:** mỗi niềm tin trong `lock` đọc ra được qua cả cụm, không mảnh nào nói ra bài học; thứ tự thời gian tăng dần; độ dài ngắn đến trung bình; có ít nhất một tay cầm.
- **Đổi schema generator:** kết quả là `Unit` (một node kèm các event con), không chỉ `Event`. Xem câu hỏi 3.

#### `GEN.link` · nối cảnh hiện tại vào một đơn vị

- **effect:** "một cảnh hiện tại đứng trên một quá khứ đã kể; người đọc nhận ra quá khứ ấy từ một tay cầm, không phải nghe kể lại"
- **params:** `u Unit, b B, situation Beat`

```go
func link(ctx Ctx, u Unit, b B, situation Beat) (Event, error) {
    st := ctx.Style()

    if !u.Link.Must(situation) || u.Link.MustNot(situation) { return Event{}, ErrLogic }   // logic nối (tác giả 5/12)
    h, err := grip(ctx, u.Handles, situation)           // slot: Recur(obj) | Callback(post, câu)
    if err != nil { return Event{}, err }
    t, err := Turn(ctx, b, h)                           // slot: Turn (dùng b) | Turn chặng dien-giai (chốt ở hiện tại, D6)
    if err != nil { return Event{}, err }
    return compose(ctx, []Beat{h, t})                  // ghi caused-by: u, via b
}
```

- **pre:** `b` thuộc `belief-out` của `u`; `u.link` thỏa (đọc bằng người, ở bước E2 của service); `u` đã được kể trước cảnh này, hoặc cảnh khai móc (D7).
- **post:** không kể lại đơn vị quá một tay cầm; hành vi trong cảnh là lựa chọn (luật viết cho cụm); cạnh `caused-by` có `via`.

### 4. Service (sửa [[docs/framework/workflow|workflow]], không thêm bước)

- **E1 seed, nguồn state:** thêm "đơn vị PAST có `belief-out` B mà node đang chạy dùng B, chưa có cạnh tới node". Đây là **notify** trong lúc chạy: tham số cho `GEN.link`. Mục *Gợi ý* của `_views/causal.md` là notify khi không chạy (đọc thụ động), mở rộng để đọc `belief-out` của node và phân loại chốt hay mảnh.
- **E2 typecheck:** `pre` của `GEN.link` (mục `link`) đọc ở đây; trượt thì `dropped` kèm vế nào trượt.
- **select, hạng 2 "pays existing threads":** khi hòa, đơn vị gần hạn chót hơn đứng trước. Hạn chót: `tell-by` nếu có; không thì pha của điểm chốt mà đơn vị góp mảnh; không thì pha cuối có `weight` của node.
- **dispatch:** ba effect mới khớp ba generator.

### 5. Kiểm (chỉ bất biến của model; `canon:check` và view)

| # | Kiểm | Mức |
| --- | --- | --- |
| K-a | Đơn vị đỉnh có ≥1 `belief-out` và ≥1 `handles`; mảnh có ≥1 `belief-out` | error / warn |
| K-b | Niềm tin có mảnh mà chưa có chốt | info |
| K-c | Node cụm chốt B mà không event con nào mang B | warn |
| K-d | Niềm tin được dùng ở hiện tại mà không có đơn vị PAST nào sinh (R3) | warn |
| K-e | `date` của event nằm ngoài `span` của node cha | error |
| K-f | Thứ tự kể từ blueprint: mảnh kể sau điểm chốt; nhắc trước khi kể mà không khai móc; trong một interlude thời gian không tăng; quá hạn kể | warn |
| K-g | Event hiện tại khai chốt mà thiếu `values`, `outcome`, `reflect` | warn |
| view | `_views/belief-usage.md` thêm cột chốt / mảnh, sinh từ `belief-out`; `formed` viết tay thôi dùng cho đơn vị mới | — |

Gợi ý tên: `LAW.check.past-unit` (K-a … K-e, K-g), `LAW.check.narration` (K-f). Theo quy tắc 6 của workflow, nội dung (niềm tin có đọc ra không, mảnh có quá mờ không) do `post` của generator chấm, không do luật kiểm.

### 6. Thứ tự làm (khi tác giả duyệt)

1. Model: D2 (trình câu chữ, [[SCH.event]] `locked`), D3, D4, D5, D6; [[SCH.belief]] (`formed` sinh tự động); [[SCH.generator]] (kết quả `Unit`).
2. Luật: [[PAST]] R1 ("xuất niềm tin hoặc mảnh"), R4 (đơn vị kể; phi tuyến giữa đơn vị, tuyến tính trong interlude; nhắc qua tay cầm), R5 (vòng đủ ở điểm chốt; `Misfire` là thất bại hợp lệ).
3. Engine: `Seed` và chú thích `Turn` vào [[OP]]; `GEN.form`, `GEN.montage`, `GEN.link` (`proposed` tới khi tác giả giữ một ứng viên); service E1, select.
4. Kiểm: K-a … K-e, K-g, view; sau đó K-f khi có blueprint.
5. Chạy thử: `GEN.montage` dựng `PAST.T.Q1.NEN` từ các mảnh nền đã duyệt 5/12, kèm trace và `dropped`.
6. Xóa chương đã đăng, blueprint, event cũ sau cùng (tác giả cho phép 5/12; hỏi lại trước khi gỡ khỏi trang đang chạy).

### 7. Gap của `lib/`

Lối kể lặp ("thường", "có lần", "năm nào cũng") cho `GEN.montage` chưa có TEC trong `lib/`. Đề xuất một `TEC` mới (`proposed`) khi chạy thử lần đầu, theo cách `[]Gap` của [[GEN.embed]].

## impact

- **Model:** [[SCH.event]] (`locked`), [[SCH.node]], [[SCH.belief]], [[SCH.generator]].
- **Engine:** [[OP]] (`Seed`, chú thích `Turn`); ba file `engine/GEN.form.md`, `GEN.montage.md`, `GEN.link.md`; [[docs/framework/workflow|workflow]] (service E1, select).
- **Luật:** [[PAST]] R1, R4, R5. R4 đoạn 30/10 là một trong bốn luật ở mục *Mở khóa* của [[PROP-032]].
- **Code:** `scripts/canon-check.mjs` (hai luật mới, `LAW.check.causal` đọc `belief-out` của node); `_views/causal.md`, `_views/belief-usage.md`.
- **Nội dung:** [[PAST.T.Q1]] (mục `baseline` thành node cụm `PAST.T.Q1.NEN`); [[PROP-032]] lớp 2 viết lại theo đơn vị kể.

## questions

1. Có cần ghi chặng (`ngo-nhan` / `dien-giai`) trong `belief-out`?
2. Tay cầm là câu thoại: chấp nhận `Callback` lên chương chứa câu ấy (cần chương đã đăng trước cảnh nhắc), hay chỉ cho tay cầm là vật?
3. Generator trả về `Unit` (node kèm event): sửa [[SCH.generator]], hay để `GEN.montage` trả `[]Event` và node cụm do service tạo?
4. Hạn chót: lấy theo thứ tự ở mục 4 (`tell-by` → điểm chốt → `weight`), hay chỉ một nguồn?
