---
id: GEN.embed
kind: generator
status: proposed
updated: 2026-12-01
effect: "a classic incident from another work, with its depth and human weight, lives inside the story with our people and our words"
params: "ref Ref, cast []CH, belief B, fn FN, obj ...OBJ"
sources:
  - "[[PROP-025]]"
  - "[[PROP-029]]"
  - "[[PROP-031]] (Harvest after Extract; Moves typed as []Hit)"
  - "tác giả 01/12: dùng một tình tiết kinh điển gây ấn tượng ở truyện khác, về chiều sâu và giá trị nhân sinh, để sinh một tình tiết tương tự; cơ chế phải lấy được cả style; bản chất giống embed tình tiết vào truyện hơn sinh tình tiết mới"
---
# GEN.embed

Trial generator. Embeds an incident from another work: keeps its mechanism **and** its style, rebinds its roles to our characters and objects, writes it in our words. Like vendoring a component with an adapter. The `Ref` model and its operators (`Extract`, `Cast`, `MatchStyle`) are in [[OP]].

## signature

```go
func embed(ctx Ctx, ref Ref, cast []CH, belief B, fn FN, obj ...OBJ) (Event, []Gap, error)
```

## pre

- `ref` is a summary in our own words: no quoted dialogue or prose from the source.
- Everyone in `cast` is present at `ctx.Date`; `belief` is formed; `fn` belongs to someone in `cast`.

## body

```go
st := ctx.Style()                                         // extract only what the body reads; laws filter in MatchStyle and compose

mech, rs := Extract(ref)                                  // rs.Moves []Hit, recognized with Recognize
words, usage, hits := Harvest(ctx, ref)                   // side output, proposed: STO.tu-phuc, style samples, device samples
if mech.Reveal == "" { return Event{}, nil, ErrNoDepth }   // shock without saying anything about people: drop

bind, err := Cast(ctx, mech.Roles, cast)                  // slot: different role bindings
if err != nil { return Event{}, nil, err }

src, gaps, err := MatchStyle(ctx, rs)                      // the source's style becomes the event's style
if err != nil { return Event{}, gaps, err }                 // a source style that breaks a law: drop
ctx = ctx.WithStyle(src, "embed " + ref.ID + " over " + st.Reg.ID) // derived context; law unchanged

beats := []Beat{}
for _, b := range rs.Shape {                              // rebuild on the source's own beats
    beat, err := seat(ctx, b, bind, belief, fn, obj)      // each beat calls the operators (Call, Recur…) on its bearer
    if err != nil { return Event{}, gaps, err }
    beats = append(beats, beat)
}
turn, err := Turn(ctx, belief, beats[len(beats)-1])      // the source's Reveal reaches the reader through our belief
if err != nil { return Event{}, gaps, err }
return compose(ctx, append(beats, turn)), gaps, nil
```

Slots: faithful and `Invert` run in parallel, neither preferred (log runs 1–3: `Invert` won twice, faithful once); `Push` only on request. Moves of refs that fail `Cast` are kept and tried as a `Merge` slot (service step E3, E6).

## post

- **Mechanism kept:** every role borne; pressure → choice → cost; `mech.Reveal` still reaches the reader.
- **Style kept:** scene beats follow `Shape`; register and moves follow `MatchStyle`; every `Gap` is reported, not filled with an existing style for convenience.
- **Our words:** no dialogue or sentence of the source; names, settings and objects are the story's own.
- **Human value** comes through the characters' choice and belief, not through a lesson.
- Fits `StateIn` and the published chapters; every law passes (a source style overrides style only, never a law).

**Extra output from `Harvest`:** `words`, `usage`, `hits`, reported with the run (dropped words too), reviewed by the author in batches ([[PROP-031]]).

**Extra output `[]Gap`:** source style the library lacks, each a new PAT or TEC, `proposed`. Each run may enrich `lib/`.

**Service:** `ref` is a material, so `enumerate` runs over several reference incidents and several role bindings. An incident that fails `ErrNoDepth`, cannot be cast, or whose style clashes with a law goes to `dropped` with a reason.

## log

| Lần | Node | Ref giữ / đề xuất | Ứng viên chọn / tổng | Slot sinh ra ứng viên được chọn | Tác giả giữ |
| --- | --- | --- | --- | --- | --- |
| 01/12 · [[PROP-026]] | FAM.T | 3 / 12 | 2 (+1 thay thế) / 8 | `Invert` lời tự xưng; `Invert` giá + nước đi gộp | c2 → [[FAM.T-001]]; c7 chờ |
| 01/12 · [[PROP-027]] | ROM.TN | 3 / 12 (lọc vai: 4) | 1 (+1 thay thế) / 6 | trung thành | c1 → [[ROM.TN-003]] |
| 01/12 · [[PROP-028]] (full content) | THR.LAB | 3 / 12 (lọc vai: 4; ErrNoDepth: 1) | 1 (+1 thay thế) / 6 | `Invert` ở kết, nước đi từ ref trượt lọc | c2 → [[THR.LAB-001]] |
