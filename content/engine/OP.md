---
id: OP
kind: operator
status: proposed
updated: 2026-12-01
sources:
  - "[[PROP-025]]"
  - "[[PROP-029]] (Hearsay, từ [[PROP-028]] câu 3)"
  - "tác giả 01/12: cần Style và law làm parameter"
  - "tác giả 01/12: entities are models (static factors), tools are engine that create things; operator vào engine"
---
# OP · Operators

The smallest tools of the engine. An operator takes models as parameters and returns a `Beat` ([[docs/framework/workflow|workflow]]). Models (beliefs, functions, objects, secrets, published chapters, references) do nothing by themselves; an operator does something **with** them.

- **pre:** when a call is valid; a failed `pre` is an error and the call goes to `dropped`.
- **law, st:** laws and style are parameters (`agreed 01/12`, [[docs/framework/workflow|workflow]]): every operator that returns a beat from a model takes `law Laws, st Style` right after `ctx`. `st` shapes the beat (which PAT beat, which REG dose, which TEC move); `law` filters it. An operator never changes `law`.
- **post:** the criterion of the tool: what the beat must achieve with the model it used. A post never repeats a model invariant (those live in the model's schema and are checked there).

Generators ([[GEN.reveal]], [[GEN.embed]]) call operators; a generator need not call every operator its parameters allow.

## On one model

| Operator | Signature | Does | pre | post |
| --- | --- | --- | --- | --- |
| `Turn` | `Turn(ctx, law, st, b B, situation Beat) Beat` | a wound or a result turns into this belief's conclusion, in a new situation | `b` formed before `ctx.Date` | the reader can see what is half true, what it covers and what it costs, without a lesson |
| `Call` | `Call(ctx, law, st, f FN, trigger Beat) Beat` | the character acts through this function | the trigger matches `f.in`; `f.when` holds in `StateIn` | `in`, `when`, `body`, `out` all run in the scene |
| `Misfire` | `Misfire(ctx, law, st, f FN, trigger Beat) Beat` | the function is called and fails | as `Call` | it breaks at exactly one point, and the beat shows where |
| `Recur` | `Recur(ctx, law, st, o OBJ, at Beat) Beat` | the object appears again | `o` exists at `ctx.Date`, in the hands of someone present | it adds exactly one meaning not carried before |
| `Leak` | `Leak(ctx, law, st, s SEC, to CH, via Beat) Beat` | part of the truth reaches `to` | `to` does not know `s` at `ctx.Date` | shows which part `to` now knows and which part is wrong or missing; disclosure laws pass |
| `Reveal` | `Reveal(ctx, law, st, s SEC, to CH) Beat` | the whole truth reaches `to` | as `Leak` | `changes` records `to` as a holder; disclosure laws pass |
| `Hearsay` | `Hearsay(ctx, law, st, fact Beat, via CH, to CH) Beat` | a fact reaches `to` through a third person `via`, true as an event and wrong in meaning, and feeds `to`'s judgement | `via` could know `fact` at `ctx.Date`; `to` did not witness it | `to` takes the wrong meaning and the beat shows where it diverges from the fact; the narrator does not correct it |
| `Callback` | `Callback(ctx, law, st, p POST, moment) Beat` | a moment of a published chapter returns | `p` published before `ctx.Date` | honours what the page showed |
| `Invert` | `Invert(ctx, law, st, p POST, moment) Beat` | the moment returns turned around | as `Callback` | says what is turned; never a silent contradiction of the page |
| `Raise` | `Raise(ctx, law, st, p POST, moment) Beat` | the moment returns at a higher stake | as `Callback` | says what is raised |

## On a reference

A reference `Ref` is a model: an incident from another work, summarised in our own words (no quoted dialogue or prose), stored as `AST.<name>` or passed in as material. Fields: source · what happens · roles · style of the passage · why it lands.

| Operator | Signature | Does | post |
| --- | --- | --- | --- |
| `Extract` | `Extract(r Ref) (Mechanism, RefStyle)` | splits the incident into `Mechanism {Roles, Pressure, Choice, Cost, Reveal}` and `RefStyle {Shape, Grain, Moves}` | `Reveal` is one sentence about people, not about plot; `Shape` has enough beats to rebuild the scene without reading the source |
| `Cast` | `Cast(ctx, roles []Role, cast []CH) Binding` | binds each role to one character or object of ours | every role has exactly one bearer; each bearer has a reason, in `StateIn`, to be there |
| `MatchStyle` | `MatchStyle(ctx, law Laws, rs RefStyle) (Style, []Gap, error)` | maps the source style onto `lib/` (Shape → PAT, Grain → REG, Moves → TEC) | what `lib/` lacks is returned as a `Gap` (a new PAT or TEC, `proposed`), never papered over with an existing style; a mapped style that breaks a law in `law` is an error, not an override |

## On beats (combinators)

| Operator | Signature | Does |
| --- | --- | --- |
| `Collide` | `Collide(x, y Beat) Beat` | puts two contradicting things into one choice |
| `Merge` | `Merge(st Style, x, y Beat) Beat` | joins two beats on the same beat of the pattern |
| `Push` | `Push(ctx, law, st, x Beat) Beat` | takes a material further than it was given |
| `Transpose` | `Transpose(x Beat, to CH) Beat` | moves a beat to another character or time |

## Adding an operator

One row in the table of its input; `proposed` until a generator that calls it produces a candidate the author keeps.
