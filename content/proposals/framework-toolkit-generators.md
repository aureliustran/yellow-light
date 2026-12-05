---
id: PROP-025
kind: proposal
status: agreed
updated: 2026-12-01
by: arch
aliases: [toolkit không phải checklist, generators, GEN, toán tử entity]
touches: ["[[GUIDE.main]]", "[[SPEC.framework]]", "[[SPEC.model]]", "[[SPEC.library]]", "[[SPEC.skills]]", "[[GUIDE.task.propose-options]]", "[[GUIDE.task.add-event]]", "[[GUIDE.task.plan-chapter]]", "[[GUIDE.task.write-scene]]", "[[GUIDE.task.record-decision]]"]
sources:
  - "tác giả 30/11: \"framework là cung cấp toolkit, không phải mỗi criteria (khi sử dụng công cụ có tiêu chuẩn để đánh giá kết quả, bản chất vẫn là tool với guidelines chứa criterias)\""
  - "tác giả 30/11: \"claude đang sử dụng data t đưa như criteria hơn là 1 bộ công cụ mà có thể nâng cấp hay loại bỏ\""
  - "hội thoại 01/12 (phiên arch): so sánh với codebase monolith; thuật toán là function có tham số là entity; toán tử define và call trong function"
---
# PROP-025 · Framework là bộ công cụ: toán tử, generator, service

## summary

Agent đang dùng framework như một endpoint CRUD: nhận đầu vào của tác giả, ánh xạ một đổi một vào entity, chỉ chạy validator (LAW, tiêu chí). Đề xuất thêm phần còn thiếu là service layer: **toán tử** (method của từng kind, trả về beat), **generator** `GEN.<effect>` (hàm có kiểu, tham số là entity, trả về event), và **service** (`enumerate` sinh nhiều tổ hợp, `select` chọn bằng postcondition, báo phần đã loại). Tiêu chí trở thành postcondition của toán tử và generator; LAW và style là context được inject, không phải tham số.

## options

| Mức | Làm gì | Được | Mất |
| --- | --- | --- | --- |
| nhẹ | Rule 10 trong GUIDELINES + sửa playbook `propose-options`, `add-event`, `plan-chapter` (bản đề xuất đầu) | diff nhỏ, không đổi schema | phương pháp rải ở nhiều playbook; vẫn là lời dặn, agent không có gì để "gọi" |
| vừa | nhẹ + `docs/framework/workflow.md` (Ctx, toán tử, generator, `enumerate`, `select`, trace) + mục `## Operators` trong schema của các kind làm nguyên liệu | phương pháp có một chỗ giữ; tiêu chí gắn vào toán tử của chính kind | generator chỉ là ví dụ trong spec, chưa có nơi lưu, chưa truy vết được |
| mạnh | vừa + kind mới `generator` (`GEN.<effect>`, schema `generator.md`, layer `engine/`) + field event `generated-by` + check `LAW.check.gen-call` (planned) | generator thành entity dùng lại được, nâng cấp hoặc loại được; event truy được lời gọi sinh ra nó; lỗi ánh xạ một đổi một đo được | thêm một kind; cần chạy thử trước khi khóa schema |

## recommendation

**Mức mạnh, theo hai bước.**
1. Bây giờ: mọi thứ của mức vừa + layer `engine/` + schema `generator` + hai generator: `GEN.reveal` (mẫu cách viết) và `GEN.embed` (chạy thử), tất cả `proposed`.
2. Sau khi chạy thử `GEN.embed` trên dữ liệu thật: định nghĩa thuật toán của `enumerate` và `select` (đề xuất riêng), thêm `generated-by` vào schema event, viết check. Không thêm field vào event trước khi biết generator dùng được.

**Tác giả duyệt 01/12, bước 1 đã làm** (01/12): `docs/framework/workflow.md`, `schemas/generator.md`, `engine/GEN.reveal.md`, `engine/GEN.embed.md`, mục `## Operators` trong schema belief, function, object, secret, chapter; rule 10 GUIDELINES; README, model, ids, layout, library, skills; playbook propose-options, add-event, plan-chapter, write-scene, record-decision; `engine` trong `LAYERS` của `canon-check.mjs`. **Bước 2 đã làm** (01/12, [[PROP-029]], tác giả duyệt mức A): thuật toán mặc định ở mục Service của workflow.md, field `generated-by` (tùy chọn) trong schema event, check `LAW.check.generated-by` (warning).

**Sửa 01/12 (tác giả):** "cần Style và law làm parameter". Sửa tiếp cùng ngày: "cân nhắc extract law và style từ context làm parameter, k cần pass parameter vào". Chốt: law và style nằm trong `Ctx` (resolve một lần theo node, ngày, phase), tool lấy ra ở dòng đầu (`ctx.Law()`, `ctx.Style()`) rồi dùng như tham số; chữ ký chỉ có `ctx` và model ([[SPEC.workflow]] mục *Context, parameters, beats*). `law` luôn đủ, chỉ đổi qua `ctx.WithOverride`; style liệt kê được qua `ctx.WithStyle`, ngoài ô phase thì cần lý do. Các chỗ trong đề xuất này và trong [[PROP-029]] còn ghi "LAW, style là context trong `Ctx`" là bản trước lần sửa.

**Sửa 01/12 (tác giả):** "entities are models (static factors), tools are engine that create things"; operator dời từ mục `## Operators` của 5 schema sang [[OP]] (`engine/OP.md`, schema `operator`); tiêu chí tách thành invariant của model (ở schema) và postcondition của tool (ở engine). Các chỗ trong đề xuất này còn gọi entity là tool, hoặc viết toán tử dạng method (`belief.Turn`), là bản trước lần sửa.

**Tác giả trả lời 01/12:** (1) generator ở layer riêng `engine/`; (2) generator chạy thử: dùng một tình tiết kinh điển gây ấn tượng ở truyện khác, về chiều sâu và giá trị nhân sinh, để sinh một tình tiết tương tự; bổ sung cùng ngày: cơ chế phải lấy được cả style, bản chất là embed tình tiết vào truyện (`GEN.embed`); (3) thuật toán chưa được định nghĩa: không khóa con số nào cho `enumerate`, `select`.

## design

### Ba tầng

```
toán tử    method của một kind            belief.Turn() · fn.Call() · obj.Recur()   → Beat
generator  hàm theo hiệu quả, GEN.<effect> reveal(), confront(), callback()          → Event
service    enumerate + select              nhiều tổ hợp tham số, chọn, báo phần loại → []Event, []Drop
```

| Vai trò | Entity | Tương đương trong code |
| --- | --- | --- |
| nguyên liệu, có toán tử | belief, FN, OBJ, SEC, chương đã đăng, chất liệu của tác giả | hàm domain |
| context định hình (inject) | style: PAT nhịp, REG liều, TEC cách làm | config, template |
| context lọc (inject) | LAW | constraint, guard |
| tiêu chí | postcondition của toán tử và generator | unit test |

### Context

```go
type Ctx struct {          // tooling resolve rồi inject; generator không tự tìm
    Node    node           // node chủ của event
    Date    date
    Phase   phase
    StateIn state          // fold từ các event trước (SELF, quan hệ, ai biết gì)
    Laws    []LAW          // rules-for view: lọc trong compose
    Style   style          // REG / PAT / TEC đã resolve: định hình beat
}

type Beat struct {
    What    string         // chuyện gì xảy ra (tiếng Việt)
    Uses    []ID           // entity đã dùng
    Cost    string         // giá, nếu có
    Meaning string         // nghĩa thêm vào, nếu có
}
```

### Toán tử (định nghĩa trong schema của kind, mục `## Operators`)

| Kind | Toán tử | pre | post (tiêu chí) |
| --- | --- | --- | --- |
| belief | `Turn(ctx, situation) Beat` | đã `formed` trước `ctx.Date` | đủ ba phần: đúng một nửa / che cái gì / giá |
| FN | `Call(ctx, trigger) Beat` · `Misfire(ctx, trigger) Beat` | `when` đúng với `StateIn` | `in/when/body/out` chạy; Misfire: gãy ở đúng một chỗ, nói được chỗ nào |
| OBJ | `Recur(ctx, at) Beat` | vật tồn tại, đang ở tay một người có mặt | thêm đúng một nghĩa mới so với các lần trước |
| SEC | `Leak(ctx, to, via) Beat` · `Reveal(ctx, to) Beat` | `to` chưa biết ở `ctx.Date` | biết phần nào, sai hoặc thiếu phần nào; qua luật disclosure |
| chương đã đăng | `Callback` · `Invert` · `Raise` | chương đã đăng trước `ctx.Date` | không mâu thuẫn ngầm với trang; Invert, Raise nói rõ đổi cái gì |
| style, LAW | không có toán tử | | là context: style chấm câu văn bằng dials/fails, LAW lọc trong `compose` |

Combinator dùng chung (trong workflow, không thuộc kind nào): `Collide(x, y)` đặt hai thứ mâu thuẫn vào một lựa chọn · `Merge(x, y)` gộp hai beat cùng nhịp · `Push(x)` đẩy xa hơn đầu vào · `Transpose(x, to)` chuyển sang nhân vật hoặc thời điểm khác.

### Generator mẫu: `GEN.reveal`

Minh họa cách viết, không đề xuất tình tiết. Generator chỉ nêu **kiểu** tham số, không nêu entity cụ thể: file trong `engine/` chỉ phụ thuộc L0 (các kind trong `schemas/`); mọi thứ khác (entity, LAW, style, state) tới qua tham số và `Ctx` lúc gọi.

```go
// GEN.reveal: một bí mật tới tay một người, và việc người đó làm tiếp theo đổi đi
func reveal(ctx Ctx, learner CH, sec SEC, via OBJ, lens FN, belief B, echo ...POST) (Event, error) {
    clue, err := via.Recur(ctx, ctx.Style.Pat.Beat(1))   // vật chứng xuất hiện, mang thêm một nghĩa
    if err != nil { return Event{}, err }

    read, err := lens.Call(ctx, clue)                    // slot: lens.Call | lens.Misfire
    if err != nil { return Event{}, err }

    leak, err := sec.Leak(ctx, learner, read)            // slot: sec.Leak | sec.Reveal
    if err != nil { return Event{}, err }

    turn, err := belief.Turn(ctx, leak)                  // slot: belief.Turn | Collide(belief.Turn, belief khác)
    if err != nil { return Event{}, err }

    beats := []Beat{clue, read, leak, turn}
    for _, p := range echo {                             // không bắt buộc; mỗi echo phải qua post của Callback
        if b, err := p.Callback(ctx); err == nil { beats = append(beats, b) }
    }
    return compose(ctx, beats)                           // ráp event, ctx.Laws lọc, post của reveal chấm
}
```

- **pre:** `learner` chưa biết `sec` ở `ctx.Date`; `via` tồn tại và ở gần `learner`; `lens` là FN của `learner`.
- **post:** `changes` có một bước tri thức của `learner`; `turn` đạt post của `Turn`; `clue` đạt post của `Recur`; việc `learner` làm ngay sau đó khác với khi chưa biết; mọi LAW disclosure qua.
- **slot:** mỗi `slot` là chỗ service được thay toán tử, nên một bộ tham số có thể cho tới 2 × 2 × 2 phương án.

Ví dụ một lời gọi (chỉ để thấy kiểu, không phải đề xuất cốt truyện):

```go
reveal(ctx, CH.thuyen, SEC-001, OBJ-002, FN.thuyen.lang-kinh, B.thuyen-029)
```

### Generator chạy thử: `GEN.embed`

**Hiệu quả:** đưa một tình tiết kinh điển ở truyện khác (có chiều sâu và giá trị nhân sinh) **vào** Đèn Vàng, giữ cả cơ chế lẫn style của nó. Tác giả 01/12: bản chất giống *embed* một tình tiết vào truyện hơn là sinh tình tiết mới. Trong code, việc này giống vendor một component kèm adapter: component giữ nguyên hình dạng và cách vận hành, adapter nối các vai của nó vào entity của mình.

Kiểu tham số mới `Ref`: một tình tiết tham khảo, do agent hoặc tác giả tóm tắt **bằng lời của mình** (không chép nguyên văn lời thoại hay đoạn văn), gồm: tác phẩm nguồn · chuyện gì xảy ra · các vai · style của đoạn đó · vì sao nó đánh trúng người đọc. Nơi lưu: `assets/` dưới id `AST.<name>`, hoặc đưa thẳng vào như material.

`ref.Extract()` trả về hai nửa, bỏ một nửa là hỏng:

```go
type Mechanism struct {
    Roles    []Role   // các vai: người chọn, người trả giá, người chứng, vật…
    Pressure, Choice, Cost string
    Reveal   string   // điều nó cho thấy về con người, một câu
}
type RefStyle struct {
    Shape    []Beat   // nhịp cảnh: thứ tự, chỗ trì hoãn, chỗ đảo, chỗ im lặng  → so với PAT
    Grain    string   // dấu hiệu văn: nhịp câu, độ dài, người kể, khoảng cách, liều cảm xúc → so với REG
    Moves    []string // thủ pháp cụ thể: vật thay lời, cắt trước cao trào, lặp…       → so với TEC
}
```

Toán tử của `Ref` (chưa có schema `asset`; định nghĩa trong `workflow.md` cho tới khi có):

| Toán tử | Làm gì | post |
| --- | --- | --- |
| `Extract() (Mechanism, RefStyle)` | tách tình tiết thành cơ chế và style | `Reveal` là một câu về con người, không về cốt truyện; `Shape` có đủ nhịp để dựng lại cảnh mà không cần đọc bản gốc |
| `Cast(ctx, roles, cast) Binding` | gán mỗi vai cho một nhân vật, vật của mình | mỗi vai có đúng một người gánh; việc gánh vai khớp `StateIn` (người đó có lý do để ở đúng chỗ ấy) |
| `MatchStyle(ctx, RefStyle) (style, []Gap)` | ánh xạ style của gốc vào thư viện: PAT, REG, TEC sẵn có | phần nào không có trong `lib/` thì thành `Gap`: một PAT hoặc TEC mới, `proposed` |

```go
// GEN.embed: đưa một tình tiết kinh điển vào truyện, giữ cơ chế và style, đổi người và chữ
func embed(ctx Ctx, ref Ref, cast []CH, belief B, fn FN, obj ...OBJ) (Event, []Gap, error) {
    mech, rs := ref.Extract()
    if mech.Reveal == "" { return Event{}, nil, ErrNoDepth }   // chỉ gây sốc, không cho thấy gì về con người: loại

    bind, err := ref.Cast(ctx, mech.Roles, cast)              // slot: các cách gán vai khác nhau
    if err != nil { return Event{}, nil, err }

    st, gaps := ref.MatchStyle(ctx, rs)                       // style của gốc thành override của event
    ctx = ctx.WithStyle(st, "embed " + ref.ID)                // override có lý do (LAW.check.override-reason); LAW vẫn lọc như cũ

    beats := []Beat{}
    for _, b := range rs.Shape {                              // dựng lại theo đúng nhịp của gốc
        beat, err := b.Seat(ctx, bind, belief, fn, obj)       // mỗi nhịp gọi toán tử của entity gánh vai đó
        if err != nil { return Event{}, gaps, err }
        beats = append(beats, beat)
    }
    turn, err := belief.Turn(ctx, beats[len(beats)-1])        // Reveal của gốc tới qua belief của người mình
    if err != nil { return Event{}, gaps, err }
    return compose(ctx, append(beats, turn)), gaps, nil
}
```

- **pre:** `ref` là bản tóm tắt bằng lời của mình; `cast` có mặt ở `ctx.Date`; `belief` đã formed; `fn` thuộc một người trong `cast`.
- **post:**
  - giữ cơ chế: đủ vai, sức ép → lựa chọn → giá, và `mech.Reveal` vẫn tới được người đọc;
  - giữ style: nhịp cảnh theo `Shape`; register, thủ pháp theo `MatchStyle`; các `Gap` được nêu ra, không lấp bằng style sẵn có cho xong;
  - chữ là của mình: không chép lời thoại hay câu văn của gốc; tên, bối cảnh, vật là của Đèn Vàng;
  - khớp `StateIn` và các chương đã đăng; mọi LAW qua (style của gốc chỉ override style, không bao giờ override LAW).
- **trả về thêm `[]Gap`:** style của gốc mà thư viện chưa có. Đây là cách embed làm giàu `lib/`: mỗi lần chạy có thể đề xuất PAT, TEC mới (`proposed`, tác giả duyệt).
- **service:** `ref` là material, nên `enumerate` chạy trên nhiều tình tiết tham khảo và nhiều cách gán vai. Tình tiết bị `ErrNoDepth`, không gán vai được, hoặc style xung đột với LAW vào `dropped` kèm lý do.
- **`Push`, `Invert`:** không còn là slot mặc định (embed ưu tiên trung thành); chỉ là biến thể service được thử khi bản trung thành không khớp `StateIn`.

### Service

```go
func run(ctx Ctx, gen Generator, materials []Material, slots int) ([]Event, []Drop, Trace) {
    var cands []Event
    var dropped []Drop
    for args := range enumerate(ctx, gen.Params, materials) {   // tổ hợp từ StateIn, material và tự nghĩ
        for _, variant := range gen.Slots(args) {                             // thay toán tử ở các slot
            e, err := gen.Call(ctx, args, variant)
            if err != nil { dropped = append(dropped, Drop{args, variant, err}); continue }
            cands = append(cands, e)
        }
    }
    chosen, more := select(cands, slots, gen.Post)   // giữ · nâng · ghép · đảo · loại
    return chosen, append(dropped, more...), trace(cands, chosen)
}
```

**Thuật toán chưa định nghĩa** (tác giả 01/12). `enumerate` và `select` mới là giao diện: vào, ra, và việc phải ghi `dropped`, `trace`. Cách liệt kê tổ hợp, số ứng viên, cách chấm và số vòng sẽ là một đề xuất riêng, sau khi chạy thử `GEN.embed`. Trong lúc chờ, chỉ giữ hai điều: nhiều ứng viên hơn số slot, và có ứng viên mang tham số tự nghĩ; không con số nào bị khóa.

**Trace** (vào proposal mà service viết ra), một dòng mỗi ứng viên:

| Ứng viên | Generator · slot | Tham số (nguồn: state / material / invent) | Post đạt, trượt | Kết luận | Lý do |
| --- | --- | --- | --- | --- | --- |

### Hai luật chống quay về checklist

1. **Không truyền tham số "cho đủ".** Đầu vào của tác giả thành tham số chỉ khi `enumerate` chọn nó cho một tổ hợp; còn lại vào `dropped` kèm lý do. Tham số đã truyền mà generator không dùng thì báo như biến không dùng.
2. **Quyết định khác chất liệu.** Handler tách đầu vào thành `decisions` (tác giả đã chốt: ghi nguyên văn qua `record-decision`, là ràng buộc của `Ctx`) và `materials` (ý, tham khảo, gợi ý: là tham số ứng viên, được nâng, đảo hoặc loại).

### Phần động: generator cũng là công cụ

Mỗi generator có mục `log`: lần chạy nào, tác giả giữ ứng viên nào, ứng viên đó do slot nào sinh ra. Tham số (`n`, slot nào ưu tiên) được nâng theo log; generator không ai giữ ứng viên của nó qua nhiều lần chạy thì được đề xuất loại.

## impact

Không đổi canon, không đổi status entity nào. Các file sửa (docs và guidelines viết bằng tiếng Anh):

| File | Sửa |
| --- | --- |
| `content/GUIDELINES.md` | rule 10 (dưới đây); rule 8 thêm: "They are also tools: call back, invert or raise what they show." |
| `docs/framework/README.md` | principle 9 "Toolkit, not checklist" (một câu, trỏ `workflow.md`); thêm dòng `workflow.md` vào bảng Contents |
| `docs/framework/workflow.md` (mới) | phần *design* của đề xuất này, bằng tiếng Anh: Ctx, Beat, toán tử, combinator, generator, service, trace, hai luật, log |
| `docs/framework/model.md` | bảng Layers: dòng mới `L1.5 engine` · `engine/` · generators `GEN` (thủ tục, có kiểu theo kind) · tham chiếu: L0 (chỉ kind); bảng Kinds: dòng `generator` · `GEN.<effect>` · `engine/GEN.<effect>.md` · `schemas/generator.md`; một câu: ba nhóm định nghĩa (`world/`, `rules/`, `lib/`) · trạng thái (`storylines/`) · thủ tục (`engine/`) |
| `docs/framework/layout.md`, `docs/framework/ids.md` | thêm thư mục `engine/`; thêm kind code `GEN`; kiểu `Ref` (tình tiết tham khảo, lưu như asset `AST.<name>`) và toán tử `Extract`, `Cast`, `MatchStyle` của nó |
| `scripts/canon-check.mjs` | thêm `engine: 'engine'` vào `LAYERS` (một dòng; ngoài danh sách phạm vi ban đầu, cần tác giả đồng ý) |
| `docs/framework/library.md` | một câu dưới bảng Boundary: "A style is context injected into generators: it shapes beats and its dials and fails judge the prose; it is not a list to tick." |
| `docs/framework/skills.md` | rule 9: "A skill that produces story material runs the service in `workflow.md`: generators, more candidates than slots, dropped items reported." |
| `guidelines/tasks/propose-options.md` | Steps viết lại (dưới đây); Checks thêm: trace có, `dropped` có (hoặc nói vì sao không loại gì), có ứng viên mang tham số tự nghĩ |
| `guidelines/tasks/add-event.md` | Input: "what happens, or the effect wanted"; bước 0: "Not designed yet → run a generator through the service (`workflow.md`); file only the chosen candidate." |
| `guidelines/tasks/plan-chapter.md` | bước 2: "State the chapter's effect. Events due are candidates, not a quota: run `select` over them with the pattern's beats, merge events on the same beat, move some to another chapter; list what was left out and why in `notes`." |
| `guidelines/tasks/write-scene.md` | bước 2: "follow the laws in the kit (they must hold); use its register, pattern and techniques as tools, judged by their dials and fails" |
| `guidelines/tasks/record-decision.md` | Input thêm: "Only decisions are recorded verbatim; ideas and references the author gives for design are materials (`workflow.md`)." |
| schemas `belief`, `function`, `object`, `secret`, `chapter` | mục `## Operators` theo bảng toán tử ở trên (đề xuất, không đổi trường bắt buộc) |
| `schemas/generator.md` (mới) | shape: `effect` · `params` (kiểu) · `pre` · `body` (gọi toán tử, `slot`) · `post` · `log` |
| `schemas/proposal.md` | section tùy chọn `dropped` và `trace` |
| `schemas/plan.md` | cột "events due" đổi thành "events due (candidates)" |
| `schemas/event.md` | bước 2 mới làm: field tùy chọn `generated-by: GEN.<effect>(<ids>)` |

**Rule 10 (GUIDELINES):**

> 10. **Toolkit, not checklist.** Every entity, every published chapter and every idea or reference the author gives you is a tool, not a condition. Entities offer operators; generators (`GEN.<effect>`) combine them into an event; laws and style are injected context; criteria are the postconditions of the operators you used. Work through the service in [`workflow.md`](../docs/framework/workflow.md): effect first → generate more candidates than you need, some from no input → judge by postconditions → keep, upgrade, merge, invert or drop → report what you dropped and why. Mapping inputs one to one, keeping everything, or pouring the author's words into a template is the failure this rule stops. When the author corrects you, change the work, not a scoring table.
> *Tác giả, 30/11:* "framework là cung cấp toolkit, không phải mỗi criteria"

**propose-options, Steps:**

> 1. Write the effect in one or two lines before reading material.
> 2. Read the entities, published chapters and author inputs it touches. Split the inputs into decisions (verbatim, `record-decision`) and materials (generator parameters).
> 3. Pick or draft a generator for the effect (`engine/`; a new one is `proposed`). Run the service: more candidates than slots, some with parameters no input suggested. No fixed numbers until the service algorithm is defined.
> 4. Write `PROP-NNN`: options (intervention level stays one axis), recommendation, `dropped`, `trace`, questions as new `Q-`.

## dropped

| Ý | Lý do loại |
| --- | --- |
| Mục "as a tool: làm gì / đánh giá bằng gì" trong mỗi schema (bản đề xuất đầu) | thay bằng `## Operators`: cùng chỗ, nhưng là thứ gọi được, tiêu chí thành post |
| Bảng "Entities as tools" trong `model.md` | trùng với mục Operators trong schema; giữ một chỗ |
| Kind `algorithm` / `ALG.*` với vòng sinh nằm trong từng thuật toán | vòng sinh chọn chỉ viết một lần trong service; generator chỉ lo hiệu quả của nó |
| Check tự động trên nội dung ứng viên | sẽ thành checklist mới; chỉ kiểm quy trình (có trace, có `dropped`) |
| `GEN.transplant` (chỉ mượn cơ chế, bỏ style, mặc định đẩy hoặc lật) | tác giả 01/12: phải lấy cả style; bản chất là embed, nên thay bằng `GEN.embed` (trung thành trước, đẩy hoặc lật chỉ là biến thể) |
| Thêm dòng vào bảng playbook | rule 10 đã trỏ vào workflow; không có task mới |

## questions

Đã trả lời 01/12: vị trí generator (`engine/`), generator chạy thử (`GEN.embed`), con số mặc định (không khóa: thuật toán chưa định nghĩa).

1. Chạy thử `GEN.embed` với tình tiết tham khảo nào: tác giả chọn một vài, hay agent đề xuất một danh sách (nhiều hơn số cần, kèm phần loại) để tác giả lọc?
2. Chạy thử trên node nào: đầu vào cũ của PAST.T (đang thuộc phiên khác), hay một node khác?
