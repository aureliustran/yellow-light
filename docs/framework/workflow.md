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

How an agent turns a request into events. **Entities are models**: static factors of the story (definitions, state, laws, style, published chapters, references, the author's materials). They do nothing by themselves and are never a checklist. **Tools are the engine** (`engine/`): operators and generators that take models as parameters and create things (beats, events). A service runs generators, chooses, and reports what it dropped. Criteria belong to tools, as postconditions; they judge the result and never replace the tool.

*Tác giả, 01/12:* entities are models (static factors), tools are engine that create things.

In codebase terms the rest of the framework is models, constraints, read models and views; this page is the service layer.

## Three groups `agreed 01/12`

| Group | Holds | Folders |
| --- | --- | --- |
| definitions | what *can* be | `world/`, `rules/`, `lib/` |
| state | what *is*, over time | `storylines/` |
| procedures | how to *produce* the new | `engine/` |

Operators and generators name **kinds**, never instances: `engine/` depends on L0 only. Models (instances, laws, style, state) arrive as parameters and context at call time. Nothing reads `engine/` except playbooks and skills that run the service.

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

**Decisions vs materials.** Both are models. A decision is what the author settled: recorded verbatim (`record-decision`), it becomes a constraint in `Ctx`. A material is an idea, a reference or a suggestion: it is a candidate parameter, which the service may keep, upgrade, merge, invert or drop.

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

## Models and tools

| Side | What | Role in a run | Codebase analogue |
| --- | --- | --- | --- |
| model, parameter | belief, function, object, secret, published chapter, reference, author material | passed to operators | domain model |
| model, shaping context | style: PAT beats, REG dose, TEC moves | injected in `Ctx`; shapes beats | config, templates |
| model, filtering context | LAW | injected in `Ctx`; filters in `compose` | constraints, guards |
| tool | operators [[OP]], generators `GEN.*` | create beats and events | service functions |
| tool criterion | `post` of an operator or a generator | judges the result | unit tests |

**Two kinds of criteria, two owners.** A **model invariant** says what a model must be (a belief has a half-true part, a cover and a cost); it lives in the model's schema and is checked by `canon:check` or by reading. A **tool postcondition** says what a beat must achieve with that model (the reader sees the three parts without a lesson); it lives in the operator or generator. A post never repeats an invariant.

## Operators

The smallest tools: functions in [[OP]] that take models and return a `Beat`, with `pre` and `post`. Grouped by input: one model (`Turn`, `Call`, `Misfire`, `Recur`, `Leak`, `Reveal`, `Callback`, `Invert`, `Raise`), a reference `Ref` (`Extract`, `Cast`, `MatchStyle`), and beats (combinators `Collide`, `Merge`, `Push`, `Transpose`). Style and law have no operators: they are context.

## Generators

A generator `GEN.<effect>` is a typed function: parameters are kinds, the result is an event. It is named by its **effect**, and lives in `engine/GEN.<effect>.md` (schema `schemas/generator.md`).

```go
func <effect>(ctx Ctx, <param> <Kind>, ...) (Event, error)
```

- **pre:** conditions for a valid call (a belief already formed, a function's `when` true, a secret not yet known). A failed `pre` is an `error`, and the call goes to `dropped`.
- **body:** calls operators ([[OP]]), then `compose(ctx, beats)`, where laws filter.
- **slot:** a place where the service may swap the operator (`Turn | Collide`), so one parameter set can yield several candidates.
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
5. **Models are not checklists.** A model is never ticked off; it is passed to a tool or left out, and left-out materials are reported.
6. **Checks are on the process, not the content:** a trace exists and `dropped` exists. Content is judged by postconditions, not by new checklists.

## Generators improve too

Each generator has a `log` section: which run, which candidates the author kept, which slot produced them. Parameters and preferred slots are upgraded from the log; a generator whose candidates the author never keeps over several runs is proposed for removal.
