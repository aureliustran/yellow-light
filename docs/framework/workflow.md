---
id: SPEC.workflow
kind: spec
status: agreed
updated: 2026-12-01
sources:
  - "[[PROP-025]]"
  - "tác giả 30/11: \"framework là cung cấp toolkit, không phải mỗi criteria (khi sử dụng công cụ có tiêu chuẩn để đánh giá kết quả, bản chất vẫn là tool với guidelines chứa criterias)\""
---
# Workflow: operators, generators, service

How an agent turns a request into events. Entities are **tools**, not conditions: the framework gives them operators, generators combine operators into an event, and a service runs generators, chooses, and reports what it dropped. Criteria are the postconditions of the operators and generators used; they judge the result and never replace the tool.

In codebase terms the rest of the framework is models, constraints, read models and views; this page is the service layer.

## Three groups `agreed 01/12`

| Group | Holds | Folders |
| --- | --- | --- |
| definitions | what *can* be | `world/`, `rules/`, `lib/` |
| state | what *is*, over time | `storylines/` |
| procedures | how to *produce* the new | `engine/` |

A generator names **kinds**, never instances: `engine/` depends on L0 only. Instances, laws, style and state arrive as parameters and context at call time. Nothing reads `engine/` except playbooks and skills that run the service.

## Request lifecycle

```
author input
 → route      placement + goal tree: which node, goal, phase
 → handle     split the input into decisions and materials (below)
 → load       Ctx: state-in, laws, resolved style, published chapters around the date
 → service    enumerate parameter sets → call the generator → select
 → validate   laws filter inside compose; canon:check after writing
 → save       chosen events (proposed); dropped and trace in the proposal
```

**Decisions vs materials.** A decision is what the author settled: recorded verbatim (`record-decision`), it becomes a constraint in `Ctx`. A material is an idea, a reference or a suggestion: it is a candidate parameter, which the service may keep, upgrade, merge, invert or drop.

## Context and beats

```go
type Ctx struct {        // resolved by tooling and injected; a generator never looks things up
    Node    node
    Date    date
    Phase   phase
    StateIn state        // folded from earlier events (SELF, relations, who knows what)
    Laws    []LAW        // rules-for view: filters in compose
    Style   style        // resolved REG / PAT / TEC: shapes beats
}

type Beat struct {
    What    string       // what happens (Vietnamese)
    Uses    []ID         // entities used
    Cost    string       // the price, if any
    Meaning string       // meaning added, if any
}
```

## Roles of entities

| Role | Entities | Codebase analogue |
| --- | --- | --- |
| material with operators | belief, function, object, secret, published chapter, reference, author material | domain functions |
| shaping context (injected) | style: PAT beats, REG dose, TEC moves | config, templates |
| filtering context (injected) | LAW | constraints, guards |
| criteria | postconditions of operators and generators | unit tests |

## Operators

An operator is a method of a kind and returns a `Beat`. Each kind defines its operators in its schema, section `## Operators`, with `pre` and `post`. The `post` of an operator is the criterion of that tool.

| Kind | Operators | Defined in |
| --- | --- | --- |
| belief | `Turn` | `schemas/belief.md` |
| function | `Call`, `Misfire` | `schemas/function.md` |
| object | `Recur` | `schemas/object.md` |
| secret | `Leak`, `Reveal` | `schemas/secret.md` |
| post (published chapter) | `Callback`, `Invert`, `Raise` | `schemas/chapter.md` |
| reference `Ref` | `Extract`, `Cast`, `MatchStyle` | below, until an asset schema exists |
| style, law | none: they are context | |

**Combinators** work on beats and belong to no kind:

| Combinator | Does |
| --- | --- |
| `Collide(x, y)` | puts two contradicting things into one choice |
| `Merge(x, y)` | joins two beats on the same beat of the pattern |
| `Push(x)` | takes a material further than it was given |
| `Transpose(x, to)` | moves a beat to another character or time |

### Reference `Ref`

An incident from another work, summarised **in your own words** (no quoted dialogue or prose): source · what happens · roles · the style of the passage · why it lands. Stored as an asset `AST.<name>` or passed in as material.

| Operator | Returns | post |
| --- | --- | --- |
| `Extract() (Mechanism, RefStyle)` | `Mechanism {Roles, Pressure, Choice, Cost, Reveal}` and `RefStyle {Shape, Grain, Moves}` | `Reveal` is one sentence about people, not about plot; `Shape` has enough beats to rebuild the scene without reading the source |
| `Cast(ctx, roles, cast) Binding` | each role bound to one character or object of ours | every role has exactly one bearer; each bearer has a reason, in `StateIn`, to be there |
| `MatchStyle(ctx, RefStyle) (style, []Gap)` | the source style mapped onto `lib/` (Shape → PAT, Grain → REG, Moves → TEC) | what `lib/` lacks is returned as a `Gap` (a new PAT or TEC, `proposed`), never papered over with an existing style |

## Generators

A generator `GEN.<effect>` is a typed function: parameters are kinds, the result is an event. It is named by its **effect**, and lives in `engine/GEN.<effect>.md` (schema `schemas/generator.md`).

```go
func <effect>(ctx Ctx, <param> <Kind>, ...) (Event, error)
```

- **pre:** conditions for a valid call (a belief already formed, a function's `when` true, a secret not yet known). A failed `pre` is an `error`, and the call goes to `dropped`.
- **body:** calls operators and combinators, then `compose(ctx, beats)`, where laws filter.
- **slot:** a place where the service may swap the operator (`belief.Turn | Collide(…)`), so one parameter set can yield several candidates.
- **post:** the generator's own criteria, on top of the posts of the operators it called.

Laws and style are **context, not parameters**: a generator is shaped by them but does not choose them. An event-level style change (as in `GEN.embed`) is an `override` with a reason.

Current generators: [[GEN.reveal]] (sample), [[GEN.embed]] (trial).

## Service

```go
func run(ctx Ctx, gen Generator, materials []Material, slots int) ([]Event, []Drop, Trace) {
    var cands []Event
    var dropped []Drop
    for args := range enumerate(ctx, gen.Params, materials) {   // from state-in, materials, and your own
        for _, variant := range gen.Slots(args) {
            e, err := gen.Call(ctx, args, variant)
            if err != nil { dropped = append(dropped, Drop{args, variant, err}); continue }
            cands = append(cands, e)
        }
    }
    chosen, more := select(cands, slots, gen.Post)   // keep · upgrade · merge · invert · drop
    return chosen, append(dropped, more...), trace(cands, chosen)
}
```

**The algorithm is not defined yet** `agreed 01/12`. `enumerate` and `select` are interfaces: input, output, and the duty to report `dropped` and `trace`. How sets are enumerated, how many candidates, how they are scored and how many rounds will be a separate proposal after the first trial run. Until then only two things hold: more candidates than slots, and some candidates carrying parameters no input suggested. No number is fixed.

**Trace**, one row per candidate, written into the proposal the service produces:

| Candidate | Generator · slot | Parameters (source: state / material / own) | Posts met, missed | Verdict | Reason |
| --- | --- | --- | --- | --- | --- |

## Rules against the checklist

1. **No parameter "to be complete".** An author material becomes a parameter only when `enumerate` picks it for a set; otherwise it goes to `dropped` with a reason. A parameter passed but unused by the generator is reported like an unused variable.
2. **Decisions are not materials** (above).
3. **A generator need not call every operator** of its parameters.
4. **Corrections change the work.** When the author corrects a result, change the generator, its parameters or the choice; do not turn the corrections into a scoring table.
5. **Checks are on the process, not the content:** a trace exists and `dropped` exists. Content is judged by postconditions, not by new checklists.

## Generators are tools too

Each generator has a `log` section: which run, which candidates the author kept, which slot produced them. Parameters and preferred slots are upgraded from the log; a generator whose candidates the author never keeps over several runs is proposed for removal.
