---
id: SCH.operator
kind: schema
entity: operator
status: proposed
updated: 2026-12-01
required: [id, kind, status, updated]
aliases: [schema.operator]
sources:
  - "[[docs/framework/workflow|docs/framework/workflow.md]]"
---
# schema · operator

The smallest tool of the engine: a function that takes models as parameters and returns a beat.

**Location:** one file, `engine/OP.md`, a table per input (one model, a reference, beats). **Id:** the file is `OP`; an operator is named by its function name, linked as `[[OP]]` + name (`Turn` in [[OP]]).

**Row:** operator · signature · does · `pre` · `post`.

## Rules

1. An operator belongs to the engine, never to a model's schema. A schema holds the model's shape and its invariants; an operator's `post` judges what a beat achieves with the model.
2. A `post` never repeats a model invariant.
3. Laws and style are parameters extracted from the context (`agreed 01/12`): never passed as arguments; an operator extracts what it reads in its first line (`ctx.Law()`, `ctx.Style()`) and never changes either.
