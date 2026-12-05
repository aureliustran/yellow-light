---
id: REN.prose
kind: renderer
status: proposed
updated: 2026-12-01
effect: "the words carry the beat's meaning without naming it, through an association the POV could make, in compound words that belong to that association"
params: "b Beat"
sources:
  - "[[PROP-030]]"
  - "[[PROP-031]] (devices are operators; Harvest)"
  - "tác giả 01/12: thuật toán sử dụng từ phức và biện pháp nghệ thuật; cần có sự liên tưởng, có thể vượt ra phạm vi event (bởi event là dữ liệu raw)"
---
# REN.prose

Renderer of a beat: the event is raw data; this decides the words. It **associates** outward in rings, beyond the event, filters by the POV, lets the kind of relation choose the device, then chooses compound words that carry the association's field. Word operators: [[OP]] *On words*; devices: [[OP]] *Devices*; harvest: [[OP]] *On sources*. Rationale, ring examples and a worked run on [[FAM.T-001]]: [[PROP-030]].

Called by the playbook `write-scene` for the sentences that carry a beat's meaning; the rest is written plainly.

## signature

```go
func render(ctx Ctx, b Beat) (Prose, Trace)
```

## pre

- `b.Meaning` is set, or the sentence is written plainly without this renderer.
- `ctx.POV()` is set; `ctx.Fields()` holds at least the POV's own fields.

## rings

Association sources, from near to far. Each is resolved into `ctx.Fields()` / `ctx.Images()` from existing models; nothing is written by hand.

| Ring | Source (models) | Fits |
| --- | --- | --- |
| 0 · scene | things, sounds, senses present; the TECs in `st` (for example the colour table of [[TEC.narration.color]]) | detail, metonymy |
| 1 · the narrator's head | the POV's `lexicon`, trade, age stage (`CH.<name>.voice`) | metaphor, simile inside the character's field |
| 2 · the thread | objects with `meaning`, beliefs, other leaves of the node | symbol, metonymy |
| 3 · the story | themes, axes, images already on the page (`ctx.Images()`) | motif, repetition across chapters, inversion |
| 4 · outside | culture, folk sayings, the land, other works (our words) | cultural association, antithesis; only what the POV could know |

The farther the ring, the heavier the image and the easier the writer's hand shows.

## body

```go
law, st := ctx.Law(), ctx.Style()               // extract

anchor := Anchor(ctx, b)                         // a concrete thing + the POV's state + the meaning to carry
var cands []Assoc
for ring := 0; ring <= 4; ring++ {
    cands = append(cands, Associate(ctx, anchor, ring)...)   // each tagged with ring, source, relation
}
cands = povGate(ctx.POV(), law, st, cands)       // keep only what the POV could think; laws and st.Reg filter

var vs []Variant
for _, a := range cands {
    for _, dev := range DevicesFor(a.Relation) { // slot: every device in [[OP]] Devices whose relation matches, in parallel
        if !dev.Pre(ctx, a) { continue }         // a failed pre goes to the trace, not to the page
        vs = append(vs, Lexicalize(ctx, a, dev)) // slot: the four word candidates per content word
    }
}
best, alt := pick(law, vs)                       // lexicographic, below; alt from another ring
Thread(ctx, best)                                // an image used again adds exactly one meaning
return best.Prose, trace(vs, best, alt)

// after the author keeps a variant (not inside the render call):
//   words, usage, hits := Harvest(ctx, kept)     // → STO.tu-phuc, style samples, device samples
```

**povGate** drops an association when: it is outside the fields the POV owns (near POV) or outside the story's fields (distant narrator); the POV's age stage lacks it; the voice's `forbidden` excludes it; a register law forbids it (R8: no adjectives of pain or colour; R7: few adjectives); or it would become a back door for something a naming law keeps hidden.

**Lexicalize**, per content word, among single word, Sino-Vietnamese compound, native compound and reduplicative (*từ láy*), in order:
1. **carries the field:** the compound that belongs to the association's field wins (*quỹ đạo*, *điều kiện dừng*);
2. **temperature:** Sino-Vietnamese is cold and exact (contempt, R8, design text); native compounds are near and everyday; reduplicatives are senses and sound (hurt, warmth, longing), read from `st`;
3. **rhythm kept:** change the words, not the beat count of a short register;
4. **single word on purpose:** the punch line, a cut beat, a curse, a filler, the value-system words used verbatim; recorded in the trace.

**pick**, lexicographic, no score: (1) carries `b.Meaning` without naming it; (2) true to the POV, the POV's own ring first; (3) fresh, not a stock comparison unless stock speech is part of the voice; (4) the writer's hand shows least: on a tie the nearer ring wins. `alt` is the best surviving variant from another ring.

## post

- The meaning reaches the reader; no sentence names what a law keeps hidden.
- One field per paragraph; no mixed metaphors.
- Compound words are the majority of content words in narration and monologue ([[TEC.lexicon.compound]]), as a result of Lexicalize, not as a target; every single word left has a recorded purpose.
- An image that returns adds exactly one meaning or is inverted openly.
- The dose below holds, counted with `Recognize` over the rendered scene, not estimated.

## dose

Ceilings, not quotas, read from `st.Reg`:

| Unit | Default |
| --- | --- |
| scene | **one leading image** threaded through; the other sentences use ring-0 detail or metonymy |
| paragraph | one field of association |
| strong metaphor or simile (rings 1–4) | R7, R8: 0–1 per scene · R1, R2: 2–3 · an R9 monologue block may flood, one field |
| ring-3 image (story motif) | only on the beat that carries the leaf's effect |

## log

none
