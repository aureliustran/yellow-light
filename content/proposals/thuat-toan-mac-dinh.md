---
id: PROP-029
kind: proposal
status: agreed
updated: 2026-12-01
by: arch
aliases: [thuật toán mặc định, enumerate select, bước 2 PROP-025]
touches: ["[[SPEC.workflow]]", "[[OP]]", "[[GEN.embed]]", "[[GEN.reveal]]", "[[PROP-025]]"]
sources:
  - "tác giả 01/12: cần tạo thuật toán generate event mặc định như đã thống nhất; đề xuất các thuật toán mặc định"
  - "[[PROP-025]] bước 2: định nghĩa enumerate, select; field generated-by; check"
  - "[[GEN.embed]] log 3 lần chạy 01/12 ([[PROP-026]], [[PROP-027]], [[PROP-028]])"
---
# PROP-029 · Thuật toán mặc định của service: dispatch, enumerate, select

## summary

Bước 2 của [[PROP-025]]. Định nghĩa thân của các hàm mà `run` trong [workflow](../../docs/framework/workflow.md) mới chỉ khai báo: `dispatch` (chọn generator theo hiệu quả), `enumerate` (một cái phễu, lọc rẻ trước, đắt sau), `select` (luật cứng → post → xếp theo thứ tự ưu tiên, không cộng điểm → chọn một và một thay thế khác hẳn). Mọi quy tắc đều lấy từ log 3 lần chạy `GEN.embed`. Con số chỉ là **mặc định**, lấy từ log, sửa được qua log; không con số nào là quota.

## Từ log tới quy tắc

| Quan sát (log) | Lần | Quy tắc mặc định |
| --- | --- | --- |
| 4/9 ref bị loại ở `Cast`, 3/9 vì trùng nhịp | 1 | E3: lọc vai trước `Extract`; E5: gộp theo nhịp |
| Lọc vai trước: `Extract` chạy 4 thay vì 12 | 2, 3 | phễu: lọc rẻ trước, đắt sau |
| Bản trung thành hỏng `pre` (lần 1); thắng (lần 2); `Invert` thắng (lần 3) | 1–3 | E6: trung thành và `Invert` chạy **song song**, không bên nào ưu tiên |
| Ref trượt lọc vai vẫn góp một nước đi (F, G) | 1, 3 | E3: ref trượt không bị vứt, nước đi của nó vào kho `moves` |
| c2 lấy con cá của c1; c7 = c6 + Casio | 1 | S4: `Merge` và nâng là bước của `select`, không phải ngoại lệ |
| Nước đi tự nghĩ sinh ra khi đặt cơ chế vào luật của node | 2 | E1: nguồn `own` là bắt buộc, ít nhất một bộ |
| Thiếu operator cho tin qua người thứ ba | 3 | dispatch: thiếu tool → báo gap, không tự chế lặng lẽ |
| Mỗi lần: 12 ref → 3–4 → 6–8 ứng viên → 1 + 1 thay thế | 1–3 | ngân sách mặc định (bảng cuối) |

## design

### 0 · run (không đổi khung, chỉ thêm vòng sửa)

```go
func run(ctx Ctx, req Request) ([]Event, []Drop, Trace) {
    gens, gaps := dispatch(ctx, req.Effect)              // 1
    var cands []Cand; var dropped []Drop
    for _, gen := range gens {
        c, d := enumerate(ctx, gen, req.Materials)        // 2: phễu, trả ứng viên đã gọi generator
        cands, dropped = append(cands, c...), append(dropped, d...)
    }
    chosen, more := select(ctx, cands, req.Slots)         // 3
    return chosen, append(append(dropped, more...), gaps...), trace(cands, chosen)
}
```

Một vòng là mặc định. Vòng hai chỉ khi tác giả bác hết: lời sửa của tác giả đổi tham số, slot hoặc generator (rule 4 của workflow), rồi chạy lại; không thêm bảng chấm.

### 1 · dispatch: chọn generator theo hiệu quả

```go
func dispatch(ctx Ctx, effect string) ([]Generator, []Drop) {
    gens := match(engine.Generators, effect)   // so effect của yêu cầu với field effect của từng GEN
    if len(gens) == 0 {
        return nil, []Drop{Gap{"generator", effect}}   // không có tool: đề xuất GEN mới (proposed), không viết tay lặng lẽ
    }
    return preferFromLog(gens), nil            // generator có ứng viên được tác giả giữ ở node cùng loại lên trước
}
```

- Nhiều generator khớp thì chạy hết; `select` so ứng viên của chúng với nhau.
- Generator mà log ghi nhiều lần không được giữ thì vẫn chạy, nhưng đánh dấu trong trace (ứng viên để loại, theo "Generators improve too").
- **Không có generator mặc định cho mọi việc.** Một yêu cầu không khớp hiệu quả nào thì trả về gap; viết một GEN mới khi cùng một hiệu quả lặp lại ở hai yêu cầu.

### 2 · enumerate: cái phễu

```go
func enumerate(ctx Ctx, gen Generator, mats []Material) ([]Cand, []Drop) {
    pool  := seed(ctx, gen, mats)        // E1
    pool, d1 := typecheck(ctx, gen, pool) // E2
    pool, moves, d2 := castFilter(ctx, gen, pool) // E3
    pool, d3 := deepen(ctx, gen, pool)   // E4 (Extract, MatchStyle: bước đắt)
    pool, d4 := dedupe(pool)             // E5
    cands, d5 := callSlots(ctx, gen, pool, moves) // E6
    return cands, concat(d1, d2, d3, d4, d5)
}
```

| Bước | Làm gì | Hỏng thì |
| --- | --- | --- |
| **E1 seed** | Gom tham số từ ba nguồn, mỗi cái ghi nguồn: **state** (mạch đang mở ở `StateIn`: belief đã formed chưa Turn, secret chưa ai biết hết, vật tới lúc quay lại, chương đã đăng trong tầm callback), **material** (của tác giả, đã tách khỏi decision), **own** (agent tự nghĩ; ít nhất một bộ không có nguồn nào gợi ý). Với `GEN.embed`: ref là material hoặc own. | — |
| **E2 typecheck** | Kiểu tham số khớp signature; `pre` rẻ (ngày, có mặt, đã formed, chưa biết). | `dropped` · `pre` hỏng nào |
| **E3 castFilter** | Thử `Cast` vai lên người của node, **trước** khi tách kỹ. Bộ trượt không bị vứt: nếu nó có một nước đi (`Moves`) dùng được, nước đi vào kho `moves`. | `dropped` · vai nào không có người mang; nước đi giữ lại ghi kèm |
| **E4 deepen** | Bước đắt, chỉ trên bộ còn lại: `Extract`, `MatchStyle`. | `ErrNoDepth`, style va luật → `dropped` |
| **E5 dedupe** | Hai bộ cùng `Shape` hoặc cùng cơ chế: giữ bộ khớp `StateIn` hơn, bộ kia **gộp vào** (ghi "gộp vào X"). | `dropped` · gộp vào đâu |
| **E6 callSlots** | Mỗi bộ × các slot của generator. Mặc định của mọi generator: **trung thành ∥ `Invert`** chạy song song; slot khác do generator khai báo. Nước đi trong kho `moves` được thử như một slot `Merge` trên bộ hợp nhịp nhất. Mỗi lời gọi lỗi → `dropped`. | `dropped` · lỗi của lời gọi |

Thứ tự rẻ → đắt là toàn bộ "thuật toán" của phễu; con số ở mỗi tầng là kết quả, không phải chỉ tiêu.

### 3 · select: luật cứng, post, thứ tự ưu tiên, đa dạng

```go
func select(ctx Ctx, cands []Cand, slots []Slot) ([]Event, []Drop) {
    cands, d1 := hard(ctx, cands)        // S1
    cands, d2 := posts(ctx, cands)       // S2 (có một lần sửa)
    var chosen []Event; var d3 []Drop
    for _, s := range slots {
        ranked := rank(ctx, forSlot(cands, s))   // S3
        best   := mergeUp(ranked)                 // S4
        alt    := mostDifferent(ranked, best)     // S5
        chosen = append(chosen, best.Event)
        d3 = append(d3, keepAsAlt(alt), dropRest(ranked, best, alt)...)
    }
    return chosen, concat(d1, d2, d3)
}
```

- **S1 hard.** Mọi LAW trong `Ctx` qua; ràng buộc từ decision của tác giả giữ nguyên. Hỏng → loại, ghi luật nào. Không sửa.
- **S2 posts.** Post của operator và của generator: đạt / hỏng từng cái. Hỏng một post → **một lần sửa**: đổi đúng slot hoặc tham số gây hỏng, gọi lại. Còn hỏng → loại, ghi post nào.
- **S3 rank: thứ tự từ điển, không cộng điểm.** So hai ứng viên ở tiêu chí đầu; hòa mới xuống tiêu chí sau:
  1. **Gánh hiệu quả** của yêu cầu ở ô phase này (ví dụ "đỉnh biến chất" ở FAM.T P2). Không gánh thì không lên được, dù đẹp.
  2. **Trả mạch có sẵn hơn là đẻ mạch mới:** dùng nhiều tham số nguồn `state` hơn (belief, vật, chương đã đăng đang chờ).
  3. **Nối:** gây ra hoặc gọi lại lá khác (`causes`, callback) — như Casio nối c2 và c7, THR.LAB-001 gây ra ROM.TN-003.
  4. **Ít đổi canon:** ít entity mới, ít đổi status, không cần sự kiện lớn (cái chết, nhân vật mới).

  Bốn tiêu chí là thứ tự, không phải danh sách để tick: ứng viên không cần đạt cả bốn, chỉ cần hơn ở tiêu chí đầu tiên mà hai bên khác nhau. Trace ghi tiêu chí nào quyết định.
- **S4 mergeUp.** Trước khi chốt, thử `Merge` ứng viên đứng đầu với từng ứng viên thua cùng slot: nếu một beat của bên thua làm bên thắng tốt hơn mà không phá `Shape` (con cá của c1 vào c2), gộp và ghi "lấy beat X của cN". Hai `Shape` đá nhau thì không gộp (c3 lần 1).
- **S5 thay thế khác hẳn.** Phương án thay thế không phải hạng hai, mà là ứng viên còn sống **khác nhiều nhất** với cái được chọn (khác ref, khác slot trung thành/`Invert`, hoặc khác giọng: êm/vỡ). Để tác giả có một lựa chọn thật, như c1/c2 lần 1.
- Phần còn lại vào `dropped` với lý do; cả bảng vào `trace`.

### 4 · Ngân sách mặc định (từ log, sửa được)

| Tầng | Mặc định | Từ |
| --- | --- | --- |
| E1 tham số đầu vào (ref với `GEN.embed`) | khoảng 12, ít nhất 1 `own` | 3/3 lần |
| sau E3–E5 | 3–4 | 3/3 lần |
| ứng viên sau E6 | 6–8 | 3/3 lần |
| kết quả mỗi slot | 1 chọn + 1 thay thế | 3/3 lần |
| vòng | 1 (+1 khi tác giả bác hết) | — |

Ngân sách là trần cho chi phí, không phải sàn: phễu ra 2 ứng viên tốt thì trình 2, không đẻ thêm cho đủ 6. Sửa con số khi log của một generator cho thấy khác (ví dụ ref lọt E3 luôn 1 thì giảm E1).

### 5 · generated-by và check (phần còn lại của bước 2)

- **Field event `generated-by`** (tùy chọn, không bắt buộc): `"GEN.embed(ref: Death of a Salesman; slot: Invert lời tự xưng) · [[PROP-026]] c2"`. Thay dòng "**Sinh bởi:** … Field `generated-by` chờ bước 2" ở ba lá hiện có.
- **Check (warning, không error):** event có `generated-by` thì proposal được trỏ tới phải có mục `dropped` và `trace` (hoặc `candidates`). Đúng rule 6 của workflow: check quá trình, không check nội dung.
- **OP:** thêm `Hearsay(ctx, fact, via CH, to CH) Beat` (câu 3 của [[PROP-028]]): lần đầu `dispatch`/`seat` gặp thiếu tool, và quy tắc "thiếu tool → gap" áp ngay.

## options

| Mức | Làm gì | Được | Mất |
| --- | --- | --- | --- |
| A · phễu + thứ tự từ điển (đề xuất ở trên) | 4 tiêu chí xếp theo thứ tự, không điểm | giải thích được từng lần chọn bằng một câu; khớp cả 3 lần chạy; không thành bảng chấm | tiêu chí 1 vẫn là phán đoán, không đo được |
| B · cộng điểm có trọng số | mỗi ứng viên một điểm 0–10 trên vài trục | trông khách quan | đúng cái tác giả phản đối 30/11: tiêu chí thành checklist; trọng số không ai kiểm được |
| C · đấu cặp | so từng cặp ứng viên, thắng nhiều nhất lên | bắt được ưu thế khó gọi tên | 6–8 ứng viên là 15–28 lần so; trace dài; không thêm gì so với A ở cả 3 log |

## recommendation

**Tác giả 01/12: duyệt A, áp luôn.** Đã làm cùng ngày: mục Service của [[SPEC.workflow]]; `generated-by` trong [[SCH.event]] và ba lá [[FAM.T-001]], [[ROM.TN-003]], [[THR.LAB-001]]; `LAW.check.generated-by` trong `canon-check.mjs` và `docs/framework/tooling.md`; `Hearsay` trong [[OP]]; slot của [[GEN.embed]]; bước 3 của playbook `propose-options`. Câu 2–4 dưới đây chưa được trả lời riêng: áp theo bản đề xuất (thứ tự S3 như viết, thay thế là cái khác nhiều nhất, `Hearsay` làm luôn); đổi được bất cứ lúc nào.

**A.** Áp ngay cho `GEN.embed` (đã có dữ liệu), `GEN.reveal` dùng chung khi chạy lần đầu. Khi duyệt: viết mục `Service` của workflow.md theo phần design (bỏ dòng "The algorithm is not defined yet"), thêm `generated-by` vào schema event (tùy chọn), check warning trong `canon-check.mjs`, `Hearsay` vào [[OP]]; sửa ba lá thay dòng "Sinh bởi".

## impact

- [[SPEC.workflow]] mục Service: `agreed 01/12` "chưa định nghĩa thuật toán" được thay bằng thuật toán này nếu duyệt.
- [[PROP-025]]: bước 2 xong khi đề xuất này được làm.
- Không đổi canon, không đổi status entity nào. `generated-by` tùy chọn nên không làm lá cũ hỏng check.

## questions

1. ~~Duyệt mức A?~~ Tác giả 01/12: **duyệt A, áp luôn**.
2. Tiêu chí S3: thứ tự 1 → 4 đúng ý chưa? (Có thể tác giả muốn "nối" đứng trên "trả mạch có sẵn".)
3. Phương án thay thế: "khác nhiều nhất" (S5) hay "hạng hai"?
4. Làm luôn `Hearsay` trong lần sửa này, hay tách?
