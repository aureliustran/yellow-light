---
id: SCH.generator
kind: schema
entity: generator
status: proposed
updated: 2026-12-01
required: [id, kind, status, updated, effect]
aliases: [schema.generator]
sources:
  - "[[PROP-025]]"
  - "[[docs/framework/workflow|docs/framework/workflow.md]]"
---
# schema · generator

A typed function that produces an event for one **effect**, by calling operators ([[OP]]) on the models passed to it. Run by the service in [[docs/framework/workflow|workflow]]; never called to fill a template.

**Location:** `engine/GEN.<effect>.md`. **Id:** `GEN.<effect>` (the effect as a verb or noun, English, lower case: `GEN.reveal`, `GEN.embed`).

**Layer:** `engine/` depends on L0 only. A generator names kinds of models (`B`, `FN`, `OBJ`, `SEC`, `POST`, `Ref`), never instances, and holds no story facts.

## Header

| Field | Meaning |
| --- | --- |
| `effect` | what the reader should feel or learn, one line |
| `params` | parameter list with kinds, e.g. `learner CH, sec SEC, via OBJ` |

## Sections

- `signature`: the function signature in a code block.
- `pre`: conditions for a valid call; a failed one is an error and goes to `dropped`.
- `body`: operator and combinator calls, in a code block; each `slot:` comment names the operators the service may swap.
- `post`: the generator's own criteria, on top of the posts of the operators it calls.
- `log`: runs, candidates the author kept, the slot that produced them. `none` until the first run.

## Rules

1. Laws and style are parameters extracted from the context (`agreed 01/12`): the signature takes only `ctx` and models; the body extracts what it reads in its first lines (`law := ctx.Law()`, `st := ctx.Style()`). `law` is always complete and never changed; style changes only through a derived `ctx.WithStyle(st, reason)`.
2. Operators are defined in [[OP]], never inside a generator or a model's schema.
3. A new generator is `proposed` until the author keeps one of its candidates.
