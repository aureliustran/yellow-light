---
id: OP
kind: operator
status: proposed
updated: 2026-12-01
sources:
  - "[[PROP-025]]"
  - "[[PROP-029]] (Hearsay, từ [[PROP-028]] câu 3)"
  - "tác giả 01/12: cần Style và law làm parameter; extract từ context, không pass vào"
  - "tác giả 01/12: entities are models (static factors), tools are engine that create things; operator vào engine"
---
# OP · Operators

The smallest tools of the engine. An operator takes models as parameters and returns a `Beat` ([[docs/framework/workflow|workflow]]). Models (beliefs, functions, objects, secrets, published chapters, references) do nothing by themselves; an operator does something **with** them.

- **pre:** when a call is valid; a failed `pre` is an error and the call goes to `dropped`.
- **law, st:** parameters extracted from the context (`agreed 01/12`, [[docs/framework/workflow|workflow]]): an operator starts by extracting what it reads, `law := ctx.Law()`, `st := ctx.Style()`; they are not passed as arguments. `st` shapes the beat (which PAT beat, which REG dose, which TEC move); `law` filters it. An operator never changes either.
- **post:** the criterion of the tool: what the beat must achieve with the model it used. A post never repeats a model invariant (those live in the model's schema and are checked there).

Generators ([[GEN.reveal]], [[GEN.embed]]) call operators; a generator need not call every operator its parameters allow.

## On one model

| Operator | Signature | Does | pre | post |
| --- | --- | --- | --- | --- |
| `Turn` | `Turn(ctx, b B, situation Beat) Beat` | a wound or a result turns into this belief's conclusion, in a new situation | `b` formed before `ctx.Date` | the reader can see what is half true, what it covers and what it costs, without a lesson |
| `Call` | `Call(ctx, f FN, trigger Beat) Beat` | the character acts through this function | the trigger matches `f.in`; `f.when` holds in `StateIn` | `in`, `when`, `body`, `out` all run in the scene |
| `Misfire` | `Misfire(ctx, f FN, trigger Beat) Beat` | the function is called and fails | as `Call` | it breaks at exactly one point, and the beat shows where |
| `Recur` | `Recur(ctx, o OBJ, at Beat) Beat` | the object appears again | `o` exists at `ctx.Date`, in the hands of someone present | it adds exactly one meaning not carried before |
| `Leak` | `Leak(ctx, s SEC, to CH, via Beat) Beat` | part of the truth reaches `to` | `to` does not know `s` at `ctx.Date` | shows which part `to` now knows and which part is wrong or missing; disclosure laws pass |
| `Reveal` | `Reveal(ctx, s SEC, to CH) Beat` | the whole truth reaches `to` | as `Leak` | `changes` records `to` as a holder; disclosure laws pass |
| `Hearsay` | `Hearsay(ctx, fact Beat, via CH, to CH) Beat` | a fact reaches `to` through a third person `via`, true as an event and wrong in meaning, and feeds `to`'s judgement | `via` could know `fact` at `ctx.Date`; `to` did not witness it | `to` takes the wrong meaning and the beat shows where it diverges from the fact; the narrator does not correct it |
| `Callback` | `Callback(ctx, p POST, moment) Beat` | a moment of a published chapter returns | `p` published before `ctx.Date` | honours what the page showed |
| `Invert` | `Invert(ctx, p POST, moment) Beat` | the moment returns turned around | as `Callback` | says what is turned; never a silent contradiction of the page |
| `Raise` | `Raise(ctx, p POST, moment) Beat` | the moment returns at a higher stake | as `Callback` | says what is raised |

## On a reference

A reference `Ref` is a model: an incident from another work, summarised in our own words (no quoted dialogue or prose), stored as `AST.<name>` or passed in as material. Fields: source · what happens · roles · style of the passage · why it lands.

| Operator | Signature | Does | post |
| --- | --- | --- | --- |
| `Extract` | `Extract(r Ref) (Mechanism, RefStyle)` | splits the incident into `Mechanism {Roles, Pressure, Choice, Cost, Reveal}` and `RefStyle {Shape, Grain, Moves}` | `Reveal` is one sentence about people, not about plot; `Shape` has enough beats to rebuild the scene without reading the source |
| `Cast` | `Cast(ctx, roles []Role, cast []CH) Binding` | binds each role to one character or object of ours | every role has exactly one bearer; each bearer has a reason, in `StateIn`, to be there |
| `MatchStyle` | `MatchStyle(ctx, rs RefStyle) (Style, []Gap, error)` | maps the source style onto `lib/` (Shape → PAT, Grain → REG, Moves → TEC) | what `lib/` lacks is returned as a `Gap` (a new PAT or TEC, `proposed`), never papered over with an existing style; a mapped style that breaks a law in `ctx.Law()` is an error, not an override |

## On words

Used by renderers ([[REN.prose]]): they work on a beat's wording, not on what happens. `Field` and `Image` are resolved into the context (`ctx.Fields()`, `ctx.Images()`) from existing models.

| Operator | Signature | Does | post |
| --- | --- | --- | --- |
| `Anchor` | `Anchor(ctx, b Beat) Anchor` | picks the concrete thing, the POV's state and the meaning to carry | a concrete thing exists; the meaning is `b.Meaning`, never invented |
| `Associate` | `Associate(ctx, a Anchor, ring int) []Assoc` | finds associations in the fields of one ring, by four relations: like, near, again, against | each association records its ring, its source (`Field.Source`) and its relation |
| `Lexicalize` | `Lexicalize(ctx, a Assoc, d Device) Variant` | writes the sentence, choosing compound words that carry `a`'s field | every compound chosen belongs to the field or has a temperature reason; every single word left has a recorded purpose |
| `Thread` | `Thread(ctx, v Variant) Image` | records an image that reached the page, or its return | a return adds exactly one meaning, or inverts openly |

## On beats (combinators)

| Operator | Signature | Does |
| --- | --- | --- |
| `Collide` | `Collide(x, y Beat) Beat` | puts two contradicting things into one choice |
| `Merge` | `Merge(ctx, x, y Beat) Beat` | joins two beats on the same beat of the pattern |
| `Push` | `Push(ctx, x Beat) Beat` | takes a material further than it was given |
| `Transpose` | `Transpose(x Beat, to CH) Beat` | moves a beat to another character or time |

## Adding an operator

One row in the table of its input; `proposed` until a generator that calls it produces a candidate the author keeps.
