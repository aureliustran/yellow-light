---
id: SCH.renderer
kind: schema
entity: renderer
status: proposed
updated: 2026-12-01
required: [id, kind, status, updated, effect]
aliases: [schema.renderer]
sources:
  - "[[PROP-030]]"
  - "[[docs/framework/workflow|docs/framework/workflow.md]]"
---
# schema · renderer

A typed function that turns a beat of an event (raw data) into prose, by calling the word operators of [[OP]] on associations drawn from models **outside** the event (the POV's fields, objects with meaning, images already on the page, the story's themes). The view layer of the engine: a generator decides what happens; a renderer decides the words. Run per beat by the playbook `write-scene`.

**Location:** `engine/REN.<target>.md`. **Id:** `REN.<target>` (English, lower case: `REN.prose`).

**Layer:** `engine/` depends on L0 only. A renderer names kinds (`Beat`, `Field`, `Image`, `CH`), never instances.

## Header

| Field | Meaning |
| --- | --- |
| `effect` | what the words must do for the reader, one line |
| `params` | parameter list with kinds |

## Sections

`signature` · `pre` · `body` (code block; `slot:` comments name what may be swapped) · `post` · `dose` (ceilings per register, never quotas) · `log` (runs, variants the author kept, which ring produced them; `none` until the first run).

## Rules

1. Laws and style are extracted from the context, as in generators ([[SCH.generator]] rule 1).
2. Association sources come from `ctx.Fields()` and `ctx.Images()`, resolved from existing models; a renderer never invents a field the POV does not own.
3. A ratio rule of the style (for example [[TEC.lexicon.compound]]) is a `post` of the renderer, never its method.
4. A new renderer is `proposed` until the author keeps one of its variants.
