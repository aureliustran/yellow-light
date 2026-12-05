---
id: SPEC.workflow
kind: spec
status: agreed
updated: 2026-12-01
sources:
  - "[[PROP-025]]"
  - "[[PROP-029]]"
  - "[[PROP-031]]"
  - "tác giả 01/12: cần Style và law làm parameter"
  - "tác giả 01/12: cân nhắc extract law và style từ context làm parameter, k cần pass parameter vào"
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
 → load       Ctx: state-in, published chapters around the date, law (rules-for view), style (node cell)
 → service    enumerate parameter sets → call the generator → select
 → validate   laws filter inside compose; canon:check after writing
 → save       chosen events (proposed); dropped and trace in the proposal
```

**Decisions vs materials.** Both are models. A decision is what the author settled: recorded verbatim (`record-decision`), it becomes a constraint carried in `ctx.Law()`, never varied. A material is an idea, a reference or a suggestion: it is a candidate parameter, which the service may keep, upgrade, merge, invert or drop.

## Context, parameters, beats

**Style and law are parameters extracted from the context** `agreed 01/12` (tác giả: *cần Style và law làm parameter*; then *extract law và style từ context làm parameter, k cần pass parameter vào*). They are resolved once per request, from `Node`, `Date` and `Phase`, so they travel in `Ctx` and are not passed as arguments. A tool that reads them **extracts what it reads in its first lines**, `law := ctx.Law()`, `st := ctx.Style()`, and from there on they are ordinary parameters of the body: the dependency is visible at the top of the tool, the trace records which style and which laws a candidate was built with, and signatures stay short. A tool never reads them anywhere but that first line.

How the service varies them: derived contexts, never arguments.

- **`law` is always complete.** `ctx.Law()` is the full rules-for view; the service never enumerates over laws or leaves one out. The only change allowed is `ctx.WithOverride(l, reason)`, and it shows in the trace.
- **`st` is enumerable.** `ctx.Style()` defaults to the style of the node cell for the phase. The service tries other styles by calling the generator with `ctx.WithStyle(st, src)`: a style the cell allows, one from a material or of its own, or one a tool returns (`MatchStyle` in [[GEN.embed]]). A style outside the cell needs a reason in `src`.

```go
type Ctx struct {        // resolved by tooling and injected; a generator never looks things up
    Node    node
    Date    date
    Phase   phase
    StateIn state        // folded from earlier events (SELF, relations, who knows what)
    law     Laws         // resolved rules-for view; read only through Law()
    style   Style        // resolved node-cell style; read only through Style()
    pov     CH           // renderers: who is associating
    fields  []Field      // renderers: association fields, resolved from voice lexicon, objects, settings, axes, themes
    images  []Image      // renderers: images already on the page, with the meanings they carried
}

func (c Ctx) Law() Laws                              // extract: the first line of a tool that reads laws
func (c Ctx) Style() Style                           // extract: the first line of a tool that reads style
func (c Ctx) WithStyle(st Style, src string) Ctx     // derived context: a style variant (service, GEN.embed)
func (c Ctx) WithOverride(l LAW, reason string) Ctx  // derived context: the only way law changes
func (c Ctx) POV() CH; func (c Ctx) Fields() []Field; func (c Ctx) Images() []Image   // read by renderers

type Laws []LAW         // the rules-for view at Node, Date; filters in compose

type Style struct {      // what shapes beats and words
    Reg  REG             // register: dose, grain
    Pats []PAT           // beat shapes
    Tecs []TEC           // moves
    Src  string          // where it came from: inherited (node cell) · material · own · ref · override (reason)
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
| model, shaping parameter | style: PAT beats, REG dose, TEC moves | in `Ctx`, extracted as `st`; shapes beats and words; varied by `WithStyle` | config, templates |
| model, filtering parameter | LAW | in `Ctx`, extracted as `law`; always complete; filters in `compose` | constraints, guards |
| tool | operators [[OP]], generators `GEN.*` | create beats and events | service functions |
| tool criterion | `post` of an operator or a generator | judges the result | unit tests |

**Two kinds of criteria, two owners.** A **model invariant** says what a model must be (a belief has a half-true part, a cover and a cost); it lives in the model's schema and is checked by `canon:check` or by reading. A **tool postcondition** says what a beat must achieve with that model (the reader sees the three parts without a lesson); it lives in the operator or generator. A post never repeats an invariant.

## Operators

The smallest tools: functions in [[OP]] that take models and return a `Beat`, with `pre` and `post`. Grouped by input: one model (`Turn`, `Call`, `Misfire`, `Recur`, `Leak`, `Reveal`, `Hearsay`, `Callback`, `Invert`, `Raise`), a reference `Ref` (`Extract`, `Cast`, `MatchStyle`), beats (combinators `Collide`, `Merge`, `Push`, `Transpose`), and words (`Anchor`, `Associate`, `Lexicalize`, `Thread`, used by renderers). Style and law have no operators of their own: the operators that read them extract them from `ctx`.

## Generators

A generator `GEN.<effect>` is a typed function: parameters are kinds, the result is an event. It is named by its **effect**, and lives in `engine/GEN.<effect>.md` (schema `schemas/generator.md`).

```go
func <effect>(ctx Ctx, <param> <Kind>, ...) (Event, error)   // body starts: law, st := ctx.Law(), ctx.Style()
```

- **pre:** conditions for a valid call (a belief already formed, a function's `when` true, a secret not yet known). A failed `pre` is an `error`, and the call goes to `dropped`.
- **body:** calls operators ([[OP]]), then `compose(ctx, beats)`, where laws filter.
- **slot:** a place where the service may swap the operator (`Turn | Collide`), so one parameter set can yield several candidates.
- **post:** the generator's own criteria, on top of the posts of the operators it called.

A generator that changes style inside the event (as in `GEN.embed`) derives `ctx = ctx.WithStyle(st, reason)` and passes that context on; it never changes `law`.

Current generators: [[GEN.reveal]] (sample), [[GEN.embed]] (trial).

## Renderers `agreed 01/12`

An event is raw data; prose is its view. A renderer `REN.<target>` (schema `schemas/renderer.md`) turns a beat into words: it associates outward in rings beyond the event (scene, the narrator's head, the thread, the story, outside), filters by the POV, lets the relation choose the device, and chooses compound words that carry the association's field. Ratio rules of the style become its postconditions. It reads `law`, `st`, `POV`, `Fields`, `Images` from the context like any tool, and reports a trace (ring, source, relation, device, chosen and alternative variant). Current renderer: [[REN.prose]] ([[PROP-030]]).

**Devices and harvest** `agreed 01/12` ([[PROP-031]]). Literary devices are a closed set, so they are operators ([[OP]] *Devices*), each with a make and a recognize direction; a renderer picks them by `relation`. `Harvest` ([[OP]] *On sources*) is not a generator: generators and renderers call it when they read a source (a ref after `Extract`, a kept variant, a published chapter) and report its results as `proposed` side outputs: compound words to [[STO.tu-phuc]], word usage to style, device hits to samples. Sources no tool reads (web pages the author gives) go through the playbook `harvest-sources`.

## Service `agreed 01/12`

Default algorithm ([[PROP-029]], drawn from the three trial runs of [[GEN.embed]]). The numbers are defaults read from generator logs, never quotas.

```go
func run(ctx Ctx, req Request) ([]Event, []Drop, Trace) {
    gens, gaps := dispatch(ctx, req.Effect)
    var cands []Cand; var dropped []Drop
    for _, gen := range gens {
        c, d := enumerate(ctx, gen, req.Materials)
        cands, dropped = append(cands, c...), append(dropped, d...)
    }
    chosen, more := select(ctx, cands, req.Slots)
    return chosen, append(append(dropped, more...), gaps...), trace(cands, chosen)
}
```

One round by default. A second round only when the author rejects every candidate: the correction changes parameters, slots or the generator (rule 4 below), then the service runs again.

### dispatch

Match the request's effect against the `effect` of each generator; run every match, preferring generators whose candidates the author kept on nodes of the same kind (log). No match → a `Gap{generator}` in `dropped`: propose a new `GEN` (`proposed`) once the same effect comes up in a second request; never write the event by hand without saying so. A missing operator inside a generator is reported the same way.

### enumerate: a funnel, cheap filters first

| Step | Does | On failure |
| --- | --- | --- |
| **E1 seed** | parameters from three sources, each tagged: **state** (open threads in `StateIn`: formed beliefs not yet turned, secrets not fully known, objects due to recur, published chapters in callback range), **material** (the author's, after splitting off decisions), **own** (at least one set no input suggested). **Style** is seeded the same way: the node cell (state), a style the author named (material), one the agent proposes (own); each seeded style becomes a derived `ctx.WithStyle`; law is never seeded | — |
| **E2 typecheck** | kinds match the signature; cheap `pre` (dates, presence, formed, not known); `ctx.Style()` inside the cell or carrying a reason | `dropped`: which `pre` |
| **E3 castFilter** | try `Cast` on the node's people **before** deep work. A set that fails keeps its usable moves in a `moves` pool | `dropped`: which role has no bearer; kept moves noted |
| **E4 deepen** | the costly operators (`Extract`, `MatchStyle`) on survivors only | `ErrNoDepth`, style against a law → `dropped` |
| **E5 dedupe** | sets with the same `Shape` or mechanism: keep the one that fits `StateIn` better; the other is merged into it | `dropped`: "merged into X" |
| **E6 callSlots** | each set × the generator's slots × the seeded styles (the cell style always; another only when it changes the beats, not just the words). Every generator has **faithful ∥ `Invert`** run in parallel, neither preferred; a move from the pool is tried as a `Merge` slot on the set it fits best | `dropped`: the call's error |

### select

1. **Hard.** Every LAW in `ctx.Law()` and every author decision holds. Failure drops, with the law; no repair.
2. **Posts.** Operator and generator posts, met or missed. A missed post gets **one repair**: change the slot or parameter that broke it and call again. Still missed → drop, with the post.
3. **Rank, lexicographic, no score.** Compare on the first criterion; only a tie goes to the next:
   1. carries the requested **effect** in this phase cell;
   2. **pays existing threads** rather than opening new ones (more `state` parameters);
   3. **connects** to other leaves (`causes`, callbacks);
   4. **changes canon least** (fewer new entities, no status changes, no large events).

   An order, not a list to tick: the trace records which criterion decided.
4. **Merge up.** Before choosing, try `Merge` of the leader with each loser in the slot: take a loser's beat when it improves the leader without breaking its `Shape`. Two clashing `Shape`s never merge.
5. **Alternative.** Alongside the choice, keep the surviving candidate **most different** from it (another ref, the other of faithful/`Invert`, another tone), not the runner-up, so the author has a real choice.

Everything else goes to `dropped` with its reason.

### Default budget

| Stage | Default |
| --- | --- |
| E1 inputs (refs for `GEN.embed`) | about 12, at least one `own` |
| after E3–E5 | 3–4 |
| candidates after E6 | 6–8 |
| per slot | 1 chosen + 1 alternative |
| rounds | 1 (+1 when the author rejects all) |

A ceiling on cost, not a floor: two good candidates are presented as two. Each generator's log updates its own numbers.

### generated-by

A chosen event records the call in the optional field `generated-by`: `"GEN.embed(ref: …; slot: …) · [[PROP-NNN]] cN"`. `LAW.check.generated-by` warns when the proposal it points to has no `dropped` and no `trace`/`candidates` section: the check is on the process, not the content.

### Trace

One row per candidate, written into the proposal the service produces:

| Candidate | Generator · slot | Parameters (source: state / material / own) | Style (source) · law overrides | Posts met, missed | Verdict | Reason |
| --- | --- | --- | --- | --- | --- | --- |

## Rules against the checklist

1. **No parameter "to be complete".** An author material becomes a parameter only when `enumerate` picks it for a set; otherwise it goes to `dropped` with a reason. A parameter passed but unused by the generator is reported like an unused variable.
2. **Decisions are not materials** (above).
3. **A generator need not call every operator** of its parameters.
4. **Corrections change the work.** When the author corrects a result, change the generator, its parameters or the choice; do not turn the corrections into a scoring table.
5. **Models are not checklists.** A model is never ticked off; it is passed to a tool or left out, and left-out materials are reported.
6. **Checks are on the process, not the content:** a trace exists and `dropped` exists. Content is judged by postconditions, not by new checklists.

## Generators improve too

Each generator has a `log` section: which run, which candidates the author kept, which slot produced them. Parameters and preferred slots are upgraded from the log; a generator whose candidates the author never keeps over several runs is proposed for removal.
